import { useEffect, useRef } from 'react';
import * as THREE from 'three';

const POSTER_WIDTH = 2.32;
const POSTER_HEIGHT = 3.2;
const SEGMENTS_X = 26;
const SEGMENTS_Y = 34;

function clamp(val, min, max) {
  return Math.max(min, Math.min(max, val));
}

function wrapOffset(rawOffset, count) {
  let d = ((rawOffset % count) + count) % count;
  if (d > count / 2) d -= count;
  return d;
}

function drawRoundedRectPath(ctx, x, y, w, h, r) {
  const radius = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.lineTo(x + w - radius, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + radius);
  ctx.lineTo(x + w, y + h - radius);
  ctx.quadraticCurveTo(x + w, y + h, x + w - radius, y + h);
  ctx.lineTo(x + radius, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - radius);
  ctx.lineTo(x, y + radius);
  ctx.quadraticCurveTo(x, y, x + radius, y);
  ctx.closePath();
}

function wrapLines(ctx, text, maxWidth, maxLines) {
  const words = (text || '').split(' ');
  const lines = [];
  let line = '';

  for (let i = 0; i < words.length; i += 1) {
    const testLine = line ? `${line} ${words[i]}` : words[i];
    if (ctx.measureText(testLine).width > maxWidth && line) {
      lines.push(line);
      line = words[i];
      if (lines.length >= maxLines) break;
    } else {
      line = testLine;
    }
  }
  if (line && lines.length < maxLines) {
    lines.push(line);
  }
  return lines;
}

function createPosterTexture(item, idx, maxAnisotropy, isLight = false) {
  const canvas = document.createElement('canvas');
  canvas.width = 840;
  canvas.height = 1160;
  const ctx = canvas.getContext('2d');

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = Math.min(8, maxAnisotropy || 4);

  let loadedImg = null;

  const paintPoster = () => {
    const W = canvas.width;
    const H = canvas.height;
    ctx.clearRect(0, 0, W, H);

    // Base transparent frosted silver glass surface (Dark vs Light Liquid Glass)
    const cardBg = ctx.createLinearGradient(0, 0, W, H);
    if (isLight) {
      cardBg.addColorStop(0, '#ffffff');
      cardBg.addColorStop(0.5, '#f5f7fb');
      cardBg.addColorStop(1, '#eaf0fa');
    } else {
      cardBg.addColorStop(0, '#141d2e');
      cardBg.addColorStop(0.45, '#0b101b');
      cardBg.addColorStop(1, '#080b12');
    }

    drawRoundedRectPath(ctx, 4, 4, W - 8, H - 8, 36);
    ctx.fillStyle = cardBg;
    ctx.fill();

    // Specular silver diagonal glass sheen
    const sheenGrad = ctx.createLinearGradient(0, 0, W * 0.9, H * 0.75);
    if (isLight) {
      sheenGrad.addColorStop(0, 'rgba(255, 255, 255, 0.9)');
      sheenGrad.addColorStop(0.32, 'rgba(255, 255, 255, 0.3)');
      sheenGrad.addColorStop(0.65, 'rgba(241, 243, 245, 0)');
    } else {
      sheenGrad.addColorStop(0, 'rgba(255, 255, 255, 0.16)');
      sheenGrad.addColorStop(0.32, 'rgba(255, 255, 255, 0.04)');
      sheenGrad.addColorStop(0.65, 'rgba(255, 255, 255, 0)');
    }
    ctx.fillStyle = sheenGrad;
    ctx.fill();

    // Thin outer silver border
    ctx.lineWidth = 3;
    const borderGrad = ctx.createLinearGradient(0, 0, W, H);
    if (isLight) {
      borderGrad.addColorStop(0, 'rgba(15, 23, 42, 0.14)');
      borderGrad.addColorStop(0.5, 'rgba(15, 23, 42, 0.08)');
      borderGrad.addColorStop(1, 'rgba(15, 23, 42, 0.16)');
    } else {
      borderGrad.addColorStop(0, 'rgba(56, 189, 248, 0.45)');
      borderGrad.addColorStop(0.5, 'rgba(148, 163, 184, 0.28)');
      borderGrad.addColorStop(1, 'rgba(0, 140, 255, 0.42)');
    }
    ctx.strokeStyle = borderGrad;
    ctx.stroke();

    // Top metadata header row (Index & Year/Tag)
    ctx.fillStyle = isLight ? 'rgba(15, 23, 42, 0.9)' : 'rgba(255, 255, 255, 0.92)';
    ctx.font = '700 22px Montserrat, Inter, system-ui, sans-serif';
    const indexStr = item.index || String(idx + 1).padStart(2, '0');
    ctx.fillText(indexStr, 46, 60);

    if (item.year) {
      ctx.save();
      ctx.textAlign = 'right';
      ctx.fillStyle = isLight ? 'rgba(51, 65, 85, 0.82)' : 'rgba(226, 232, 240, 0.78)';
      ctx.font = '600 20px Montserrat, Inter, system-ui, sans-serif';
      ctx.fillText(item.year, W - 46, 60);
      ctx.restore();
    }

    // Large Poster Image Frame proportioned cleanly for 4:3 Hackathon photos
    const imgX = 42;
    const imgY = 86;
    const imgW = W - 84;
    const imgH = 596;

    ctx.save();
    drawRoundedRectPath(ctx, imgX, imgY, imgW, imgH, 24);
    ctx.fillStyle = isLight ? '#e2e8f0' : '#080b12';
    ctx.fill();
    ctx.lineWidth = 2;
    ctx.strokeStyle = isLight ? 'rgba(15, 23, 42, 0.1)' : 'rgba(148, 163, 184, 0.26)';
    ctx.stroke();
    ctx.clip();

    if (loadedImg && loadedImg.naturalWidth > 0) {
      const ratio = Math.min(imgW / loadedImg.naturalWidth, imgH / loadedImg.naturalHeight);
      const dw = loadedImg.naturalWidth * ratio;
      const dh = loadedImg.naturalHeight * ratio;
      const dx = imgX + (imgW - dw) / 2;
      const dy = imgY + (imgH - dh) / 2;
      ctx.drawImage(loadedImg, dx, dy, dw, dh);
    }

    // Subtle glass reflection over the top corner of the poster image
    const imgSheen = ctx.createLinearGradient(imgX, imgY, imgX + imgW, imgY + imgH);
    imgSheen.addColorStop(0, 'rgba(255, 255, 255, 0.14)');
    imgSheen.addColorStop(0.35, 'rgba(255, 255, 255, 0.02)');
    imgSheen.addColorStop(1, 'transparent');
    ctx.fillStyle = imgSheen;
    ctx.fillRect(imgX, imgY, imgW, imgH);
    ctx.restore();

    // Bottom Typography Zone (Title, Event / Subtitle & Hint)
    const dividerY = 724;
    const lineGrad = ctx.createLinearGradient(46, dividerY, W - 46, dividerY);
    if (isLight) {
      lineGrad.addColorStop(0, 'rgba(15, 23, 42, 0.22)');
      lineGrad.addColorStop(0.65, 'rgba(15, 23, 42, 0.08)');
      lineGrad.addColorStop(1, 'transparent');
    } else {
      lineGrad.addColorStop(0, 'rgba(255, 255, 255, 0.45)');
      lineGrad.addColorStop(0.65, 'rgba(203, 213, 225, 0.16)');
      lineGrad.addColorStop(1, 'transparent');
    }
    ctx.strokeStyle = lineGrad;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(46, dividerY);
    ctx.lineTo(W - 46, dividerY);
    ctx.stroke();

    // Title
    ctx.fillStyle = isLight ? '#0f172a' : '#ffffff';
    ctx.font = '800 34px Montserrat, Inter, system-ui, sans-serif';
    const titleLines = wrapLines(ctx, item.badge, W - 92, 2);
    titleLines.forEach((lineText, lineIdx) => {
      ctx.fillText(lineText, 46, 782 + lineIdx * 42);
    });

    // Event / Context Line
    const subY = 782 + titleLines.length * 42 + 12;
    if (item.eventName) {
      ctx.fillStyle = isLight ? '#334155' : '#e2e8f0';
      ctx.font = '600 23px Plus Jakarta Sans, Inter, system-ui, sans-serif';
      ctx.fillText(item.eventName, 46, subY);
    }

    // Description preview
    ctx.fillStyle = isLight ? '#475569' : 'rgba(203, 213, 225, 0.78)';
    ctx.font = '400 22px Plus Jakarta Sans, Inter, system-ui, sans-serif';
    const descLines = wrapLines(ctx, item.description, W - 92, 3);
    const descStart = subY + (item.eventName ? 42 : 8);
    descLines.forEach((lineText, lineIdx) => {
      ctx.fillText(lineText, 46, descStart + lineIdx * 32);
    });

    // Footer micro hint
    ctx.fillStyle = isLight ? 'rgba(15, 23, 42, 0.62)' : 'rgba(226, 232, 240, 0.56)';
    ctx.font = '500 17px Montserrat, Inter, system-ui, sans-serif';
    ctx.fillText('CLICK TO UNFOLD POSTER →', 46, H - 46);

    texture.needsUpdate = true;
  };

  paintPoster();

  if (item.image) {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      loadedImg = img;
      paintPoster();
    };
    img.src = item.image;
  }

  return texture;
}

export function CrumpleCarousel({
  items,
  selectedIndex,
  activeIndex,
  onActiveChange,
  onSelectItem,
  navRequest,
  theme = 'dark',
}) {
  const isLight = theme === 'light';
  const containerRef = useRef(null);
  const selectedIndexRef = useRef(selectedIndex);
  const activeIndexRef = useRef(activeIndex);
  const callbacksRef = useRef({ onActiveChange, onSelectItem });
  const targetJumpRef = useRef(null);

  useEffect(() => {
    selectedIndexRef.current = selectedIndex;
  }, [selectedIndex]);

  useEffect(() => {
    activeIndexRef.current = activeIndex;
  }, [activeIndex]);

  useEffect(() => {
    callbacksRef.current = { onActiveChange, onSelectItem };
  }, [onActiveChange, onSelectItem]);

  // Allow external Next/Prev buttons and dots to smoothly scroll the 3D carousel
  useEffect(() => {
    if (!navRequest) return;
    targetJumpRef.current = navRequest;
  }, [navRequest]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container || !items.length) return undefined;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    const count = items.length;
    const scene = new THREE.Scene();

    const width = Math.max(container.clientWidth, 320);
    const height = Math.max(container.clientHeight, 380);
    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 60);
    camera.position.set(0, 0, width < 760 ? 8.2 : 6.75);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
    const maxDpr = width <= 768 ? 1.5 : 2;
    const isMobileMesh = width <= 768;
    const segX = isMobileMesh ? 16 : SEGMENTS_X;
    const segY = isMobileMesh ? 22 : SEGMENTS_Y;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, maxDpr));
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);
    renderer.domElement.style.touchAction = 'pan-y';
    container.appendChild(renderer.domElement);

    const maxAnisotropy = renderer.capabilities.getMaxAnisotropy();

    // Cool silver & crisp white studio lighting to sculpt paper folds
    const ambientLight = new THREE.AmbientLight(0xffffff, 1.15);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0xffffff, 1.9);
    keyLight.position.set(3.5, 5.2, 7.5);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xe2e8f0, 1.1);
    rimLight.position.set(-5.5, -2.8, 4.5);
    scene.add(rimLight);

    const centerGlow = new THREE.PointLight(0xffffff, 1.35, 22);
    centerGlow.position.set(0, 1.2, 5.5);
    scene.add(centerGlow);

    // Build deformable poster meshes
    const posters = items.map((item, idx) => {
      const geometry = new THREE.PlaneGeometry(
        POSTER_WIDTH,
        POSTER_HEIGHT,
        segX,
        segY
      );
      const posAttr = geometry.attributes.position;
      const basePositions = Float32Array.from(posAttr.array);

      const texture = createPosterTexture(item, idx, maxAnisotropy, isLight);
      const material = isMobileMesh
        ? new THREE.MeshStandardMaterial({
            map: texture,
            roughness: 0.36,
            metalness: 0.08,
            side: THREE.DoubleSide,
            transparent: true,
            opacity: 1,
          })
        : new THREE.MeshPhysicalMaterial({
            map: texture,
            roughness: 0.34,
            metalness: 0.07,
            clearcoat: 0.38,
            clearcoatRoughness: 0.22,
            side: THREE.DoubleSide,
            transparent: true,
            opacity: 1,
          });

      const mesh = new THREE.Mesh(geometry, material);
      mesh.userData = { index: idx };
      scene.add(mesh);

      return {
        index: idx,
        mesh,
        geometry,
        material,
        texture,
        basePositions,
        dentStrength: 0,
        targetDentStrength: 0,
        dentU: 0,
        dentV: 0,
        unfoldPulse: 0,
        wasFlat: true,
      };
    });

    const meshes = posters.map((p) => p.mesh);
    const raycaster = new THREE.Raycaster();
    const pointerNDC = new THREE.Vector2(99, 99);

    // Physics state
    let scrollPos = 0;
    let targetPos = 0;
    let velocity = 0;
    let smoothVel = 0;
    let wheelBurst = 0;
    let expandBlend = selectedIndexRef.current !== null ? 1 : 0;
    let prevSelected = selectedIndexRef.current;

    let isDragging = false;
    let pointerDownId = null;
    let startX = 0;
    let startY = 0;
    let lastPointerX = 0;
    let dragDistance = 0;
    let lastTime = performance.now();
    let hoveredPosterIdx = -1;
    let rafId = 0;

    const updatePointerNDC = (clientX, clientY) => {
      const rect = renderer.domElement.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      pointerNDC.x = ((clientX - rect.left) / rect.width) * 2 - 1;
      pointerNDC.y = -((clientY - rect.top) / rect.height) * 2 + 1;
    };

    const handlePointerDown = (e) => {
      if (e.button !== undefined && e.button !== 0 && e.pointerType === 'mouse') {
        return;
      }
      isDragging = true;
      pointerDownId = e.pointerId;
      startX = e.clientX;
      startY = e.clientY;
      lastPointerX = e.clientX;
      dragDistance = 0;
      updatePointerNDC(e.clientX, e.clientY);
      renderer.domElement.setPointerCapture?.(e.pointerId);
    };

    const handlePointerMove = (e) => {
      if (!isVisibleInViewport && !isDragging) return;
      if (e.pointerType !== 'touch') {
        updatePointerNDC(e.clientX, e.clientY);
      }

      if (!isDragging || e.pointerId !== pointerDownId) return;
      if (selectedIndexRef.current !== null) return;

      const dx = e.clientX - lastPointerX;
      const totalDx = e.clientX - startX;
      const totalDy = e.clientY - startY;
      dragDistance = Math.hypot(totalDx, totalDy);
      lastPointerX = e.clientX;

      const deltaItems = -dx / 210;
      scrollPos += deltaItems;
      targetPos = scrollPos;
      velocity = velocity * 0.45 + deltaItems * 0.85;
    };

    const handlePointerUp = (e) => {
      if (!isDragging || e.pointerId !== pointerDownId) return;
      isDragging = false;
      pointerDownId = null;

      // Tap / Click detection when not dragging
      if (dragDistance < 8) {
        updatePointerNDC(e.clientX, e.clientY);
        raycaster.setFromCamera(pointerNDC, camera);
        const hits = raycaster.intersectObjects(meshes, false);
        if (hits.length > 0) {
          const hitIdx = hits[0].object.userData.index;
          if (selectedIndexRef.current === hitIdx) {
            callbacksRef.current.onSelectItem(null);
          } else {
            callbacksRef.current.onSelectItem(hitIdx);
          }
          return;
        }
      }

      if (selectedIndexRef.current === null) {
        targetPos = Math.round(scrollPos + velocity * 1.6);
      }
    };

    const handlePointerLeave = () => {
      hoveredPosterIdx = -1;
      pointerNDC.set(99, 99);
    };

    const handleWheel = (e) => {
      // When expanded, let page/info-sheet scroll naturally unless horizontal gesture
      if (selectedIndexRef.current !== null) return;

      const absX = Math.abs(e.deltaX);
      const absY = Math.abs(e.deltaY);
      const primaryDelta = absX > absY ? e.deltaX : e.deltaY;

      if (Math.abs(primaryDelta) < 0.5) return;

      // Release vertical scroll smoothly at boundaries so user can scroll page up/down
      const nearestIndex = ((Math.round(scrollPos) % count) + count) % count;
      const isHorizontalScroll = absX > absY || e.shiftKey;

      if (!isHorizontalScroll) {
        if (primaryDelta > 0 && nearestIndex >= count - 1 && scrollPos >= count - 1.15) {
          return;
        }
        if (primaryDelta < 0 && nearestIndex <= 0 && scrollPos <= 0.15) {
          return;
        }
      }

      e.preventDefault();
      const step = clamp(primaryDelta, -140, 140) / 480;
      targetPos = scrollPos + step * 2.1;
      velocity += step * 0.75;
      wheelBurst = Math.min(1, wheelBurst + Math.abs(step) * 3.5);
    };

    renderer.domElement.addEventListener('pointerdown', handlePointerDown);
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('pointerup', handlePointerUp, { passive: true });
    renderer.domElement.addEventListener('pointerleave', handlePointerLeave);
    renderer.domElement.addEventListener('wheel', handleWheel, { passive: false });

    const resizeObserver = new ResizeObserver((entries) => {
      const entry = entries[0];
      if (!entry) return;
      const w = Math.max(entry.contentRect.width, 320);
      const h = Math.max(entry.contentRect.height, 380);
      camera.aspect = w / h;
      camera.position.z = w < 760 ? 8.15 : 6.75;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    });
    resizeObserver.observe(container);

    let isDisposed = false;
    let isVisibleInViewport = true;
    let isPageVisible = document.visibilityState !== 'hidden';

    const shouldTick = () => !isDisposed && isVisibleInViewport && isPageVisible;

    let lastIdleRenderAt = 0;

    const animate = (now) => {
      rafId = 0;
      if (!shouldTick()) return;
      rafId = requestAnimationFrame(animate);

      const isIdleMobile =
        container.clientWidth <= 768 &&
        !isDragging &&
        Math.abs(smoothVel) < 0.002 &&
        wheelBurst < 0.002 &&
        Math.abs(targetPos - scrollPos) < 0.002 &&
        expandBlend < 0.01;
      if (isIdleMobile && lastIdleRenderAt && now - lastIdleRenderAt < 32) {
        return;
      }
      lastIdleRenderAt = now;

      const dt = Math.min((now - lastTime) / 1000, 0.05);
      const timeSec = now * 0.001;
      lastTime = now;

      // Consume external navigation jump (arrows / dots)
      if (targetJumpRef.current) {
        const req = targetJumpRef.current;
        targetJumpRef.current = null;
        if (typeof req.index === 'number') {
          const diff = wrapOffset(req.index - scrollPos, count);
          targetPos = scrollPos + diff;
          velocity += diff * 0.25;
        } else if (typeof req.delta === 'number') {
          targetPos = Math.round(scrollPos) + req.delta;
          velocity += req.delta * 0.22;
        }
      }

      const sel = selectedIndexRef.current;

      // Trigger paper unfold wave when opening/closing a poster
      if (sel !== prevSelected) {
        if (sel !== null && posters[sel]) {
          posters[sel].unfoldPulse = 1;
          const diff = wrapOffset(sel - scrollPos, count);
          targetPos = scrollPos + diff;
        } else if (prevSelected !== null && posters[prevSelected]) {
          posters[prevSelected].unfoldPulse = 0.7;
        }
        prevSelected = sel;
      }

      const targetExpand = sel !== null ? 1 : 0;
      expandBlend += (targetExpand - expandBlend) * (1 - Math.exp(-9.5 * dt));

      // Scroll spring & inertia
      if (!isDragging) {
        const diffToTarget = targetPos - scrollPos;
        if (Math.abs(diffToTarget) > 0.0004 || Math.abs(velocity) > 0.0004) {
          scrollPos += velocity * dt * 16;
          velocity += diffToTarget * 0.11;
          velocity *= Math.pow(0.84, dt * 60);
          scrollPos += diffToTarget * (1 - Math.exp(-7 * dt));
        }
      }

      smoothVel += (velocity - smoothVel) * (1 - Math.exp(-12 * dt));
      wheelBurst *= Math.pow(0.88, dt * 60);

      // Update active center index state cleanly
      const centerIdx = ((Math.round(scrollPos) % count) + count) % count;
      if (centerIdx !== activeIndexRef.current) {
        callbacksRef.current.onActiveChange(centerIdx);
      }

      // Pointer raycast for subtle cloth dent effect
      hoveredPosterIdx = -1;
      if (pointerNDC.x <= 1.1 && pointerNDC.y <= 1.1) {
        raycaster.setFromCamera(pointerNDC, camera);
        const hits = raycaster.intersectObjects(meshes, false);
        if (hits.length > 0 && hits[0].uv) {
          const hitPoster = posters[hits[0].object.userData.index];
          if (hitPoster && (sel === null || hitPoster.index === sel)) {
            hoveredPosterIdx = hitPoster.index;
            hitPoster.dentU = hits[0].uv.x * 2 - 1;
            hitPoster.dentV = hits[0].uv.y * 2 - 1;
          }
        }
      }
      renderer.domElement.style.cursor =
        hoveredPosterIdx !== -1 ? (isDragging ? 'grabbing' : 'pointer') : isDragging ? 'grabbing' : 'grab';

      const isCompact = container.clientWidth < 820;
      const spacingX = isCompact ? 1.62 : 2.38;
      const spacingY = isCompact ? 0.44 : 0.54;
      const spacingZ = isCompact ? 0.98 : 1.15;

      const motionMag = prefersReducedMotion
        ? 0
        : clamp(Math.abs(smoothVel) * 4.2 + wheelBurst * 0.65, 0, 1.35);
      const dirSign = smoothVel >= 0 ? 1 : -1;

      posters.forEach((p, idx) => {
        p.targetDentStrength = hoveredPosterIdx === idx ? 1 : 0;
        p.dentStrength += (p.targetDentStrength - p.dentStrength) * (1 - Math.exp(-12 * dt));
        p.unfoldPulse *= Math.pow(0.91, dt * 60);

        const offset = wrapOffset(idx - scrollPos, count);
        const isSelected = sel === idx;

        // Carousel baseline diagonal 3D transforms
        let tx = offset * spacingX;
        let ty = offset * spacingY + Math.sin(timeSec * 1.15 + idx * 1.1) * 0.04;
        let tz = -Math.abs(offset) * spacingZ;
        let rx = offset * 0.045 + clamp(smoothVel * 0.06, -0.1, 0.1);
        let ry = -offset * 0.24 - clamp(smoothVel * 0.2, -0.35, 0.35);
        let rz = -offset * 0.035;
        let scale = 1 - Math.min(0.24, Math.abs(offset) * 0.085);
        let opacity = Math.max(0.26, 1 - Math.abs(offset) * 0.22);

        if (expandBlend > 0.002) {
          if (isSelected) {
            // Unfold selected poster forward cleanly on left (desktop) or upper center (mobile)
            const expX = isCompact ? 0 : -1.72;
            const expY = isCompact ? 1.02 : 0;
            const expZ = isCompact ? 1.2 : 1.74;
            const expScale = isCompact ? 0.74 : 1.0;

            tx = THREE.MathUtils.lerp(tx, expX, expandBlend);
            ty = THREE.MathUtils.lerp(ty, expY, expandBlend);
            tz = THREE.MathUtils.lerp(tz, expZ, expandBlend);
            rx = THREE.MathUtils.lerp(rx, 0, expandBlend);
            ry = THREE.MathUtils.lerp(ry, 0, expandBlend);
            rz = THREE.MathUtils.lerp(rz, 0, expandBlend);
            scale = THREE.MathUtils.lerp(scale, expScale, expandBlend);
            opacity = 1;
          } else {
            // Push non-selected posters back into subtle frosted background elements
            tx += Math.sign(offset || 1) * 0.9 * expandBlend;
            tz -= 2.4 * expandBlend;
            scale = THREE.MathUtils.lerp(scale, 0.78, expandBlend);
            opacity = THREE.MathUtils.lerp(opacity, 0.13, expandBlend);
          }
        }

        p.mesh.position.set(tx, ty, tz);
        p.mesh.rotation.set(rx, ry, rz);
        p.mesh.scale.setScalar(scale);
        p.material.opacity = opacity;

        // Apply paper/cloth crumple + bend + twist + pointer cloth dent
        const localCrumple = prefersReducedMotion
          ? 0
          : (motionMag * (isSelected ? 1 - expandBlend * 0.85 : 1) +
              p.unfoldPulse * 0.72 * Math.sin(p.unfoldPulse * Math.PI));

        const dentMag = prefersReducedMotion ? 0 : p.dentStrength;

        if (localCrumple > 0.002 || dentMag > 0.002 || !p.wasFlat) {
          const posAttr = p.geometry.attributes.position;
          const arr = posAttr.array;
          const base = p.basePositions;
          const phase = idx * 1.7 + scrollPos * 2.2;
          const halfW = POSTER_WIDTH * 0.5;
          const halfH = POSTER_HEIGHT * 0.5;

          for (let vIdx = 0; vIdx < arr.length; vIdx += 3) {
            const bx = base[vIdx];
            const by = base[vIdx + 1];
            const u = bx / halfW;
            const v = by / halfH;

            let zOff = 0;
            let xPull = 0;
            let yPull = 0;

            if (localCrumple > 0.002) {
              // Sharp paper-like diagonal ridge folds + cloth bend & aerodynamic twist
              const creaseA = 1 - Math.abs(Math.sin(u * 3.8 + v * 2.9 + phase));
              const creaseB = Math.sin(u * 6.2 - v * 4.8 + phase * 1.35) * Math.cos(v * 3.4 + u * 1.9);
              const bow = (u * u * 0.28 + v * v * 0.18) * -dirSign;
              const twist = u * v * 0.24 * dirSign;

              zOff += (bow + twist + (creaseA * 0.34 + creaseB * 0.16)) * localCrumple;
              xPull = -u * 0.042 * localCrumple;
              yPull = -v * 0.028 * localCrumple;
            }

            if (dentMag > 0.002) {
              const du = u - p.dentU;
              const dv = v - p.dentV;
              const distSq = du * du + dv * dv;
              const dentDepth = -0.22 * dentMag * Math.exp(-distSq / 0.26);
              const clothRipple =
                0.028 *
                dentMag *
                Math.sin(Math.sqrt(distSq) * 14 - timeSec * 5.5) *
                Math.exp(-distSq / 0.42);
              zOff += dentDepth + clothRipple;
            }

            arr[vIdx] = bx + xPull;
            arr[vIdx + 1] = by + yPull;
            arr[vIdx + 2] = base[vIdx + 2] + zOff;
          }

          posAttr.needsUpdate = true;
          p.geometry.computeVertexNormals();
          p.wasFlat = localCrumple <= 0.002 && dentMag <= 0.002;
        }
      });

      renderer.render(scene, camera);
    };

    const syncCrumpleLoop = () => {
      if (shouldTick()) {
        if (!rafId) {
          lastTime = performance.now();
          rafId = requestAnimationFrame(animate);
        }
      } else if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    const viewportObserver =
      typeof IntersectionObserver !== 'undefined'
        ? new IntersectionObserver(
            (entries) => {
              isVisibleInViewport = entries.some((entry) => entry.isIntersecting);
              syncCrumpleLoop();
            },
            { rootMargin: '220px 0px' }
          )
        : null;

    if (viewportObserver) {
      viewportObserver.observe(container);
    }

    const handlePageVisibility = () => {
      isPageVisible = document.visibilityState !== 'hidden';
      syncCrumpleLoop();
    };
    document.addEventListener('visibilitychange', handlePageVisibility);

    syncCrumpleLoop();

    return () => {
      isDisposed = true;
      if (rafId) cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      if (viewportObserver) viewportObserver.disconnect();
      document.removeEventListener('visibilitychange', handlePageVisibility);
      renderer.domElement.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerup', handlePointerUp);
      renderer.domElement.removeEventListener('pointerleave', handlePointerLeave);
      renderer.domElement.removeEventListener('wheel', handleWheel);

      posters.forEach((p) => {
        p.geometry.dispose();
        p.material.dispose();
        p.texture.dispose();
      });
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [items, isLight]);

  return (
    <div
      ref={containerRef}
      className="crumple-canvas-host"
      aria-label="Interactive 3D achievements crumple carousel"
    />
  );
}
