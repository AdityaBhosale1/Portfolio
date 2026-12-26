import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import gsap from 'gsap';
import portraitSrc from '../assets/aditya-portrait.png';
import '../styles/photo-fragmentation.css';

const CIRCLE_WORLD_DIAMETER = 3.55;
const SILVER_PARTICLE_COUNT = 220;

function createSeededRandom(seed = 84729) {
  let state = seed >>> 0;
  return () => {
    state = (state * 1664525 + 1013904223) >>> 0;
    return state / 4294967296;
  };
}

/**
 * Renders the portrait into a 1024x1024 circular-masked CanvasTexture
 * framing the complete face, hair, white shirt, tie, and blazer.
 */
function createCircularPortraitCanvas(image) {
  const size = 1024;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d', { willReadFrequently: true });

  ctx.clearRect(0, 0, size, size);
  ctx.save();
  ctx.beginPath();
  ctx.arc(size / 2, size / 2, size * 0.494, 0, Math.PI * 2);
  ctx.closePath();
  ctx.clip();

  const drawW = size * 0.88;
  const drawH = drawW * (image.height / image.width);
  const drawX = (size - drawW) * 0.5 - size * 0.015;
  const drawY = size * 0.045;

  ctx.drawImage(image, drawX, drawY, drawW, drawH);
  ctx.restore();

  return canvas;
}

/**
 * Generates a 156x156 (desktop) or 120x120 (mobile) grid of ultra-tiny fragments
 * clipped cleanly to the circular mask and visible portrait pixels.
 */
function buildUltraFineFragments(circularCanvas, divisions) {
  const sampleSize = Math.min(312, divisions * 2);
  const sampleCanvas = document.createElement('canvas');
  sampleCanvas.width = sampleSize;
  sampleCanvas.height = sampleSize;
  const sCtx = sampleCanvas.getContext('2d', { willReadFrequently: true });
  sCtx.drawImage(circularCanvas, 0, 0, sampleSize, sampleSize);
  const { data } = sCtx.getImageData(0, 0, sampleSize, sampleSize);

  const hasVisiblePixels = (nx0, ny0, nx1, ny1) => {
    const x0 = Math.max(0, Math.floor(nx0 * sampleSize));
    const x1 = Math.min(sampleSize - 1, Math.ceil(nx1 * sampleSize));
    const y0 = Math.max(0, Math.floor(ny0 * sampleSize));
    const y1 = Math.min(sampleSize - 1, Math.ceil(ny1 * sampleSize));
    for (let y = y0; y <= y1; y += 1) {
      for (let x = x0; x <= x1; x += 1) {
        if (data[(y * sampleSize + x) * 4 + 3] > 12) {
          return true;
        }
      }
    }
    return false;
  };

  const fragments = [];
  for (let r = 0; r < divisions; r += 1) {
    for (let c = 0; c < divisions; c += 1) {
      const nx0 = c / divisions;
      const nx1 = (c + 1) / divisions;
      const ny0 = r / divisions;
      const ny1 = (r + 1) / divisions;
      const cx = (nx0 + nx1) * 0.5;
      const cy = (ny0 + ny1) * 0.5;

      if (Math.hypot(cx - 0.5, cy - 0.5) > 0.496) continue;
      if (!hasVisiblePixels(nx0, ny0, nx1, ny1)) continue;

      fragments.push({ nx0, nx1, ny0, ny1, cx, cy });
    }
  }

  return fragments;
}

const FRAGMENT_VERTEX_SHADER = /* glsl */ `
  attribute vec3 aStartPos;
  attribute vec3 aTargetPos;
  attribute vec3 aStartRot;
  attribute vec4 aTileUv;
  attribute vec2 aTiming;
  attribute float aSwirl;

  uniform float uProgress;
  uniform float uTime;

  varying vec2 vImageUv;
  varying vec2 vCirclePos;
  varying float vEdgeLight;
  varying float vRawT;

  mat3 eulerXYZ(vec3 r) {
    float cx = cos(r.x); float sx = sin(r.x);
    float cy = cos(r.y); float sy = sin(r.y);
    float cz = cos(r.z); float sz = sin(r.z);

    mat3 rx = mat3(1.0, 0.0, 0.0, 0.0, cx, -sx, 0.0, sx, cx);
    mat3 ry = mat3(cy, 0.0, sy, 0.0, 1.0, 0.0, -sy, 0.0, cy);
    mat3 rz = mat3(cz, -sz, 0.0, sz, cz, 0.0, 0.0, 0.0, 1.0);
    return rz * ry * rx;
  }

  void main() {
    float rawT = clamp((uProgress - aTiming.x) / aTiming.y, 0.0, 1.0);
    float ease = 1.0 - pow(1.0 - rawT, 3.6);
    vRawT = rawT;

    vec3 rot = aStartRot * (1.0 - ease);
    float fragScale = mix(0.45, 1.0, smoothstep(0.0, 0.85, ease));
    vec3 localPos = eulerXYZ(rot) * (position * fragScale);

    vec3 shardNormal = normalize(eulerXYZ(rot) * vec3(0.0, 0.0, 1.0));
    vec3 lightDir = normalize(vec3(-0.35, 0.75, 0.55));
    vEdgeLight = max(0.0, dot(shardNormal, lightDir)) * (1.0 - ease);

    float arc = sin(ease * 3.14159265) * (1.0 - ease);
    vec3 pos = mix(aStartPos, aTargetPos, ease);
    pos.x += cos(aSwirl + uTime * 0.75) * arc * 0.34;
    pos.y += sin(aSwirl + uTime * 0.75) * arc * 0.28;
    pos.z += arc * 0.42;

    vImageUv = vec2(
      aTileUv.x + uv.x * aTileUv.z,
      aTileUv.y + uv.y * aTileUv.w
    );
    vCirclePos = vImageUv - 0.5;

    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos + localPos, 1.0);
  }
`;

const FRAGMENT_FRAGMENT_SHADER = /* glsl */ `
  uniform sampler2D uMap;
  uniform float uShardAlpha;

  varying vec2 vImageUv;
  varying vec2 vCirclePos;
  varying float vEdgeLight;
  varying float vRawT;

  void main() {
    if (uShardAlpha <= 0.001) discard;

    float dist = length(vCirclePos);
    if (dist > 0.494) discard;

    vec4 tex = texture2D(uMap, vImageUv);
    if (tex.a < 0.03) discard;

    vec3 bw = clamp(tex.rgb + vec3(vEdgeLight * 0.26), 0.0, 1.0);
    float circleEdge = 1.0 - smoothstep(0.486, 0.494, dist);
    float gradualReveal = mix(0.16, 1.0, smoothstep(0.0, 0.2, vRawT));

    gl_FragColor = vec4(bw, tex.a * circleEdge * gradualReveal * uShardAlpha);
  }
`;

const SILVER_PARTICLE_VERTEX_SHADER = /* glsl */ `
  attribute float aSize;
  attribute float aPhase;
  attribute float aBrightness;

  uniform float uTime;
  uniform float uPixelRatio;

  varying float vAlpha;
  varying float vBrightness;

  void main() {
    vec3 pos = position;
    pos.x += sin(uTime * 0.42 + aPhase) * 0.08;
    pos.y += cos(uTime * 0.36 + aPhase * 1.25) * 0.08;

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    gl_PointSize = aSize * uPixelRatio * (175.0 / max(1.0, -mvPosition.z));
    gl_Position = projectionMatrix * mvPosition;

    vAlpha = 0.36 + 0.64 * sin(uTime * 1.2 + aPhase);
    vBrightness = aBrightness;
  }
`;

const SILVER_PARTICLE_FRAGMENT_SHADER = /* glsl */ `
  uniform float uParticleOpacity;
  varying float vAlpha;
  varying float vBrightness;

  void main() {
    float d = length(gl_PointCoord - 0.5);
    if (d > 0.5) discard;

    float soft = smoothstep(0.5, 0.02, d);
    vec3 silver = mix(vec3(0.75, 0.80, 0.88), vec3(1.0, 1.0, 1.0), vBrightness);

    gl_FragColor = vec4(silver, soft * vAlpha * 0.64 * uParticleOpacity);
  }
`;

export function PhotoFragmentation({ active = true, onAssembled = null }) {
  const containerRef = useRef(null);
  const canvasRef = useRef(null);
  const haloRef = useRef(null);
  const onAssembledRef = useRef(onAssembled);
  const [assembled, setAssembled] = useState(false);

  useEffect(() => {
    onAssembledRef.current = onAssembled;
  }, [onAssembled]);

  useEffect(() => {
    if (!active) return undefined;

    const container = containerRef.current;
    const canvas = canvasRef.current;
    const halo = haloRef.current;
    if (!container || !canvas || !halo) return undefined;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    const isMobile = window.innerWidth <= 768;
    const divisions = window.innerWidth <= 640 ? 120 : 156;

    let disposed = false;
    let frameId = 0;
    let tl = null;
    let resizeObserver = null;
    let isAssembledDone = false;

    const dpr = Math.min(window.devicePixelRatio || 1, isMobile ? 1.5 : 2);
    const renderer = new THREE.WebGLRenderer({
      canvas,
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance',
    });
    renderer.setPixelRatio(dpr);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.setClearColor(0x000000, 0);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      40,
      Math.max(1, container.clientWidth) / Math.max(1, container.clientHeight),
      0.1,
      100
    );
    camera.position.set(0, 0, 6.2);

    const portraitGroup = new THREE.Group();
    scene.add(portraitGroup);

    const disposables = [];
    const circleRadius = CIRCLE_WORLD_DIAMETER * 0.5;

    // Subtle silver particles around the circular outline
    const pRand = createSeededRandom(55103);
    const pPositions = new Float32Array(SILVER_PARTICLE_COUNT * 3);
    const pSizes = new Float32Array(SILVER_PARTICLE_COUNT);
    const pPhases = new Float32Array(SILVER_PARTICLE_COUNT);
    const pBrightness = new Float32Array(SILVER_PARTICLE_COUNT);

    for (let i = 0; i < SILVER_PARTICLE_COUNT; i += 1) {
      const isRing = i < SILVER_PARTICLE_COUNT * 0.62;
      const theta = pRand() * Math.PI * 2;
      const r = isRing
        ? circleRadius * (0.95 + pRand() * 0.22)
        : circleRadius * (0.35 + pRand() * 1.4);

      pPositions[i * 3] = Math.cos(theta) * r;
      pPositions[i * 3 + 1] = Math.sin(theta) * r;
      pPositions[i * 3 + 2] = (pRand() - 0.5) * 1.4;

      pSizes[i] = 0.065 + pRand() * 0.135;
      pPhases[i] = pRand() * Math.PI * 2;
      pBrightness[i] = pRand();
    }

    const particleGeom = new THREE.BufferGeometry();
    particleGeom.setAttribute('position', new THREE.BufferAttribute(pPositions, 3));
    particleGeom.setAttribute('aSize', new THREE.BufferAttribute(pSizes, 1));
    particleGeom.setAttribute('aPhase', new THREE.BufferAttribute(pPhases, 1));
    particleGeom.setAttribute('aBrightness', new THREE.BufferAttribute(pBrightness, 1));

    const particleUniforms = {
      uTime: { value: 0 },
      uPixelRatio: { value: dpr },
      uParticleOpacity: { value: prefersReducedMotion ? 1 : 0 },
    };

    const particleMat = new THREE.ShaderMaterial({
      uniforms: particleUniforms,
      vertexShader: SILVER_PARTICLE_VERTEX_SHADER,
      fragmentShader: SILVER_PARTICLE_FRAGMENT_SHADER,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });

    const silverParticles = new THREE.Points(particleGeom, particleMat);
    portraitGroup.add(silverParticles);
    disposables.push(particleGeom, particleMat);

    const updateSize = () => {
      if (!container) return;
      const w = Math.max(1, container.clientWidth);
      const h = Math.max(1, container.clientHeight);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
    };
    updateSize();

    resizeObserver = new ResizeObserver(updateSize);
    resizeObserver.observe(container);

    const buildSceneFromImage = (img) => {
      if (disposed) return;

      const circularCanvas = createCircularPortraitCanvas(img);
      const texture = new THREE.CanvasTexture(circularCanvas);
      texture.colorSpace = THREE.SRGBColorSpace;
      texture.minFilter = THREE.LinearFilter;
      texture.magFilter = THREE.LinearFilter;
      texture.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
      disposables.push(texture);

      const cleanGeom = new THREE.CircleGeometry(circleRadius * 0.99, 96);
      const cleanMat = new THREE.MeshBasicMaterial({
        map: texture,
        transparent: true,
        opacity: prefersReducedMotion ? 1 : 0,
        toneMapped: false,
        depthWrite: false,
      });
      const cleanMesh = new THREE.Mesh(cleanGeom, cleanMat);
      cleanMesh.position.z = 0.018;
      portraitGroup.add(cleanMesh);
      disposables.push(cleanGeom, cleanMat);

      if (prefersReducedMotion) {
        gsap.set(halo, { opacity: 1, scale: 1 });
        setAssembled(true);
        if (onAssembledRef.current) onAssembledRef.current();
        renderer.render(scene, camera);
        return;
      }

      const fragments = buildUltraFineFragments(circularCanvas, divisions);
      const count = fragments.length;
      const cellSize = CIRCLE_WORLD_DIAMETER / divisions;

      const baseGeom = new THREE.PlaneGeometry(cellSize, cellSize);
      const instancedGeom = new THREE.InstancedBufferGeometry();
      instancedGeom.index = baseGeom.index;
      instancedGeom.attributes.position = baseGeom.attributes.position;
      instancedGeom.attributes.uv = baseGeom.attributes.uv;
      instancedGeom.instanceCount = count;

      const aStartPos = new Float32Array(count * 3);
      const aTargetPos = new Float32Array(count * 3);
      const aStartRot = new Float32Array(count * 3);
      const aTileUv = new Float32Array(count * 4);
      const aTiming = new Float32Array(count * 2);
      const aSwirl = new Float32Array(count);

      const rand = createSeededRandom(202612);

      const instancedMat = new THREE.ShaderMaterial({
        uniforms: {
          uMap: { value: texture },
          uProgress: { value: 0 },
          uTime: { value: 0 },
          uShardAlpha: { value: 0 },
        },
        vertexShader: FRAGMENT_VERTEX_SHADER,
        fragmentShader: FRAGMENT_FRAGMENT_SHADER,
        transparent: true,
        depthWrite: false,
        side: THREE.DoubleSide,
      });

      const instancedMesh = new THREE.Mesh(instancedGeom, instancedMat);
      instancedMesh.frustumCulled = false;

      for (let i = 0; i < count; i += 1) {
        const f = fragments[i];
        const targetX = (f.cx - 0.5) * CIRCLE_WORLD_DIAMETER;
        const targetY = (0.5 - f.cy) * CIRCLE_WORLD_DIAMETER;

        const scatterAngle = rand() * Math.PI * 2;
        const scatterRadius = 1.65 + rand() * 2.35;
        const startX = targetX * 0.45 + Math.cos(scatterAngle) * scatterRadius;
        const startY = targetY * 0.45 + Math.sin(scatterAngle) * (scatterRadius * 0.85);
        const startZ = (rand() - 0.45) * 3.4;

        aStartPos[i * 3] = startX;
        aStartPos[i * 3 + 1] = startY;
        aStartPos[i * 3 + 2] = startZ;

        aTargetPos[i * 3] = targetX;
        aTargetPos[i * 3 + 1] = targetY;
        aTargetPos[i * 3 + 2] = 0;

        aStartRot[i * 3] = (rand() - 0.5) * Math.PI * 3.6;
        aStartRot[i * 3 + 1] = (rand() - 0.5) * Math.PI * 3.8;
        aStartRot[i * 3 + 2] = (rand() - 0.5) * Math.PI * 2.8;

        aTileUv[i * 4] = f.nx0;
        aTileUv[i * 4 + 1] = 1 - f.ny1;
        aTileUv[i * 4 + 2] = f.nx1 - f.nx0;
        aTileUv[i * 4 + 3] = f.ny1 - f.ny0;

        // Gradual wave spread: max(delay + duration) <= 0.96 < 1.0 so every tiny fragment settles cleanly
        const distFromFace = Math.min(1, Math.hypot(f.cx - 0.5, f.cy - 0.42) * 1.8);
        const angleNorm = (Math.atan2(f.cy - 0.5, f.cx - 0.5) + Math.PI) / (Math.PI * 2);
        const delay = distFromFace * 0.24 + angleNorm * 0.22 + rand() * 0.16;
        const duration = 0.26 + rand() * 0.08;

        aTiming[i * 2] = delay;
        aTiming[i * 2 + 1] = duration;
        aSwirl[i] = rand() * Math.PI * 2;
      }

      instancedGeom.setAttribute('aStartPos', new THREE.InstancedBufferAttribute(aStartPos, 3));
      instancedGeom.setAttribute('aTargetPos', new THREE.InstancedBufferAttribute(aTargetPos, 3));
      instancedGeom.setAttribute('aStartRot', new THREE.InstancedBufferAttribute(aStartRot, 3));
      instancedGeom.setAttribute('aTileUv', new THREE.InstancedBufferAttribute(aTileUv, 4));
      instancedGeom.setAttribute('aTiming', new THREE.InstancedBufferAttribute(aTiming, 2));
      instancedGeom.setAttribute('aSwirl', new THREE.InstancedBufferAttribute(aSwirl, 1));

      portraitGroup.add(instancedMesh);
      disposables.push(baseGeom, instancedGeom, instancedMat);
      portraitGroup.userData.fragmentUniforms = instancedMat.uniforms;

      // Slow, cinematic ~2.85s particle reconstruction inside the existing circle animation
      gsap.set(halo, { opacity: 0, scale: 0.94 });

      tl = gsap.timeline({
        onComplete: () => {
          instancedMesh.visible = false;
          isAssembledDone = true;
          setAssembled(true);
          if (onAssembledRef.current) onAssembledRef.current();
        },
      });

      tl.to(halo, {
        opacity: 1,
        scale: 1,
        duration: 0.45,
        ease: 'power2.out',
      })
        .to(
          [instancedMat.uniforms.uShardAlpha, particleUniforms.uParticleOpacity],
          {
            value: 1,
            duration: 0.4,
            ease: 'power2.out',
          },
          0
        )
        .to(
          instancedMat.uniforms.uProgress,
          {
            value: 1,
            duration: 2.85,
            ease: 'power1.inOut',
          },
          0.1
        )
        .to(
          cleanMat,
          {
            opacity: 1,
            duration: 0.45,
            ease: 'power1.out',
          },
          2.65
        );
    };

    const img = new Image();
    img.onload = () => buildSceneFromImage(img);
    img.src = portraitSrc;
    if (img.complete && img.naturalWidth > 0) {
      img.onload = null;
      buildSceneFromImage(img);
    }

    let targetRx = 0;
    let targetRy = 0;

    const handlePointerMove = (e) => {
      if (e.pointerType === 'touch') return;
      const rect = container.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
      targetRy = Math.max(-1, Math.min(1, nx)) * 0.12;
      targetRx = Math.max(-1, Math.min(1, ny)) * -0.09;
    };

    const handlePointerLeave = () => {
      targetRx = 0;
      targetRy = 0;
    };

    if (!prefersReducedMotion) {
      container.addEventListener('pointermove', handlePointerMove, { passive: true });
      container.addEventListener('pointerleave', handlePointerLeave);
    }

    const clock = new THREE.Clock();
    let isVisibleInViewport = true;
    let isPageVisible = document.visibilityState !== 'hidden';
    let lastRenderAt = 0;

    const shouldAnimate = () => !disposed && !prefersReducedMotion && isVisibleInViewport && isPageVisible;

    const renderLoop = (now = 0) => {
      frameId = 0;
      if (!shouldAnimate()) return;

      // Throttle post-assembly ambient orbit particles to ~30fps on mobile
      if (isMobile && isAssembledDone && now && lastRenderAt && now - lastRenderAt < 32) {
        frameId = window.requestAnimationFrame(renderLoop);
        return;
      }
      lastRenderAt = now || performance.now();

      const elapsed = clock.getElapsedTime();
      particleUniforms.uTime.value = elapsed;
      if (portraitGroup.userData.fragmentUniforms) {
        portraitGroup.userData.fragmentUniforms.uTime.value = elapsed;
      }

      portraitGroup.rotation.x += (targetRx - portraitGroup.rotation.x) * 0.06;
      portraitGroup.rotation.y += (targetRy - portraitGroup.rotation.y) * 0.06;
      silverParticles.rotation.z = elapsed * 0.025;

      renderer.render(scene, camera);
      frameId = window.requestAnimationFrame(renderLoop);
    };

    const syncRenderState = () => {
      if (shouldAnimate()) {
        if (!frameId) {
          clock.getDelta();
          frameId = window.requestAnimationFrame(renderLoop);
        }
      } else if (frameId) {
        window.cancelAnimationFrame(frameId);
        frameId = 0;
      }
    };

    const visibilityObserver =
      typeof IntersectionObserver !== 'undefined'
        ? new IntersectionObserver(
            (entries) => {
              isVisibleInViewport = entries.some((entry) => entry.isIntersecting);
              syncRenderState();
            },
            { rootMargin: '200px 0px' }
          )
        : null;

    if (visibilityObserver) {
      visibilityObserver.observe(container);
    }

    const handleDocumentVisibility = () => {
      isPageVisible = document.visibilityState !== 'hidden';
      syncRenderState();
    };
    document.addEventListener('visibilitychange', handleDocumentVisibility);

    if (!prefersReducedMotion) {
      syncRenderState();
    }

    return () => {
      disposed = true;
      if (frameId) window.cancelAnimationFrame(frameId);
      if (tl) tl.kill();
      if (resizeObserver) resizeObserver.disconnect();
      if (visibilityObserver) visibilityObserver.disconnect();
      document.removeEventListener('visibilitychange', handleDocumentVisibility);
      container.removeEventListener('pointermove', handlePointerMove);
      container.removeEventListener('pointerleave', handlePointerLeave);

      disposables.forEach((item) => {
        if (item && typeof item.dispose === 'function') item.dispose();
      });
      renderer.dispose();
    };
  }, [active]);

  return (
    <div
      ref={containerRef}
      className="photo-stage-wrapper"
      aria-label="3D circular portrait reconstruction of Aditya Bhosale"
    >
      <div
        ref={haloRef}
        className={`photo-circle-halo${assembled ? ' is-assembled' : ''}`}
        aria-hidden="true"
      />
      <canvas ref={canvasRef} className="photo-stage-canvas" />
    </div>
  );
}
