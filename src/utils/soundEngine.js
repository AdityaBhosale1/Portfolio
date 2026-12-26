import glassClickUrl from '../assets/audio/glass-click.wav';
import navTapUrl from '../assets/audio/nav-tap.wav';
import brandChimeUrl from '../assets/audio/brand-chime.wav';
import cardPopUrl from '../assets/audio/card-pop.wav';

const SOUND_URLS = {
  click: glassClickUrl,
  nav: navTapUrl,
  brand: brandChimeUrl,
  card: cardPopUrl,
};

const SOUND_GAINS = {
  click: 0.34,
  nav: 0.28,
  brand: 0.36,
  card: 0.32,
};

const MIN_INTERVAL_MS = 65;
const MAX_ACTIVE_VOICES = 1;

const rawArrayBuffers = {};
const decodedBuffers = {};
const fallbackElements = {};

let preloadStarted = false;
let decodingStarted = false;
let audioCtx = null;
let masterGain = null;
let lastPlayedAt = 0;
let activeVoices = [];
let activeFallbackAudio = null;

function getAudioContextClass() {
  if (typeof window === 'undefined') return null;
  return window.AudioContext || window.webkitAudioContext || null;
}

/**
 * Fetches lightweight local WAV bytes into memory and prepares Audio elements
 * without creating an AudioContext ahead of user interaction (zero autoplay warnings).
 */
export function preloadSounds() {
  if (typeof window === 'undefined' || preloadStarted) return;
  preloadStarted = true;

  Object.entries(SOUND_URLS).forEach(([key, url]) => {
    try {
      const audio = new Audio(url);
      audio.preload = 'auto';
      audio.volume = 0.22;
      fallbackElements[key] = audio;
    } catch {
      // Ignore if Audio element construction is blocked
    }

    fetch(url)
      .then((res) => (res.ok ? res.arrayBuffer() : null))
      .then((buf) => {
        if (buf) {
          rawArrayBuffers[key] = buf;
          if (audioCtx && !decodedBuffers[key]) {
            decodeKey(key);
          }
        }
      })
      .catch(() => {
        // Ignore network errors cleanly
      });
  });
}

function decodeKey(key) {
  if (!audioCtx || decodedBuffers[key] || !rawArrayBuffers[key]) return;
  try {
    // Copy slice so decodeAudioData never detaches cached ArrayBuffer
    const copy = rawArrayBuffers[key].slice(0);
    audioCtx.decodeAudioData(
      copy,
      (decoded) => {
        decodedBuffers[key] = decoded;
      },
      () => {
        // Fallback element will handle playback if decode fails
      }
    );
  } catch {
    // Ignore decode failure gracefully
  }
}

function ensureAudioContextUnlocked() {
  const Ctx = getAudioContextClass();
  if (!Ctx) return null;

  if (!audioCtx) {
    audioCtx = new Ctx();
    const compressor = audioCtx.createDynamicsCompressor();
    compressor.threshold.setValueAtTime(-20, audioCtx.currentTime);
    compressor.knee.setValueAtTime(18, audioCtx.currentTime);
    compressor.ratio.setValueAtTime(6, audioCtx.currentTime);
    compressor.attack.setValueAtTime(0.002, audioCtx.currentTime);
    compressor.release.setValueAtTime(0.08, audioCtx.currentTime);

    masterGain = audioCtx.createGain();
    masterGain.gain.setValueAtTime(0.75, audioCtx.currentTime);

    compressor.connect(masterGain);
    masterGain.connect(audioCtx.destination);
    masterGain._inputNode = compressor;
  }

  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }

  if (!decodingStarted) {
    decodingStarted = true;
    Object.keys(SOUND_URLS).forEach((key) => decodeKey(key));
  }

  return audioCtx;
}

function stopFallbackAudio() {
  if (!activeFallbackAudio) return;
  try {
    activeFallbackAudio.pause();
    activeFallbackAudio.currentTime = 0;
  } catch {
    // Ignore reset errors
  }
  activeFallbackAudio = null;
}

function playFallbackAudio(key) {
  const baseEl = fallbackElements[key];
  if (!baseEl) return;
  stopFallbackAudio();
  try {
    baseEl.currentTime = 0;
    baseEl.volume = 0.2;
    activeFallbackAudio = baseEl;
    const promise = baseEl.play();
    if (promise && typeof promise.catch === 'function') {
      promise.catch(() => {});
    }
  } catch {
    // Respect browser autoplay policies silently
  }
}

/**
 * Plays a preloaded soft glassy click sound on genuine user gesture.
 * Guards against overlapping bursts and respects autoplay restrictions.
 */
export function playGlassSound(type = 'click') {
  if (typeof window === 'undefined') return;

  const resolvedType = SOUND_URLS[type] ? type : 'click';
  const now = performance.now();
  if (now - lastPlayedAt < MIN_INTERVAL_MS) return;
  lastPlayedAt = now;

  const ctx = ensureAudioContextUnlocked();
  const decoded = decodedBuffers[resolvedType];

  if (ctx && decoded && ctx.state === 'running') {
    stopFallbackAudio();

    // Keep overlapping clicks strictly prevented (max 1 voice at a time)
    while (activeVoices.length >= MAX_ACTIVE_VOICES) {
      const oldest = activeVoices.shift();
      try {
        oldest.gain.gain.cancelScheduledValues(ctx.currentTime);
        oldest.gain.gain.linearRampToValueAtTime(0.0001, ctx.currentTime + 0.008);
        oldest.src.stop(ctx.currentTime + 0.01);
      } catch {
        // Ignore stopped voice
      }
    }

    const src = ctx.createBufferSource();
    src.buffer = decoded;
    // Tiny subtle pitch humanization (±2.5%) so clicks never feel robotic
    src.playbackRate.value = 0.975 + Math.random() * 0.05;

    const gainNode = ctx.createGain();
    const targetGain = SOUND_GAINS[resolvedType] ?? 0.32;
    gainNode.gain.setValueAtTime(targetGain, ctx.currentTime);

    src.connect(gainNode);
    gainNode.connect(masterGain._inputNode || masterGain);

    const voice = { src, gain: gainNode };
    activeVoices.push(voice);

    src.onended = () => {
      activeVoices = activeVoices.filter((v) => v !== voice);
      try {
        src.disconnect();
        gainNode.disconnect();
      } catch {
        // Ignore cleanup
      }
    };

    src.start(0);
    return;
  }

  // Fallback for the very first gesture while AudioBuffer finishes decoding (<2ms)
  playFallbackAudio(resolvedType);
}
