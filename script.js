(() => {
  const TOTAL_FRAMES = 238;
  const LERP_FACTOR = 0.08;

  const canvas = document.getElementById('canvas');
  const ctx = canvas.getContext('2d', { alpha: false });

  const images = new Array(TOTAL_FRAMES);
  let targetFraction = 0;
  let currentFraction = 0;
  let lastRenderedIndex = -1;

  function getFramePath(index) {
    const num = String(index + 1).padStart(3, '0');
    return `ezgif-frame-${num}.jpg?v=2k`;
  }

  function handleResize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const width = window.innerWidth;
    const height = window.innerHeight;

    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;

    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';

    if (lastRenderedIndex >= 0) {
      render(lastRenderedIndex);
    }
  }

  function getNearestLoadedFrame(preferredIndex) {
    if (images[preferredIndex] && images[preferredIndex].complete && images[preferredIndex].naturalWidth > 0) {
      return images[preferredIndex];
    }
    for (let offset = 1; offset < TOTAL_FRAMES; offset++) {
      const prev = preferredIndex - offset;
      if (prev >= 0 && images[prev] && images[prev].complete && images[prev].naturalWidth > 0) {
        return images[prev];
      }
      const next = preferredIndex + offset;
      if (next < TOTAL_FRAMES && images[next] && images[next].complete && images[next].naturalWidth > 0) {
        return images[next];
      }
    }
    return null;
  }

  function render(index) {
    const img = getNearestLoadedFrame(index);
    if (!img) return;

    const cWidth = canvas.width;
    const cHeight = canvas.height;
    const iWidth = img.naturalWidth || 2560;
    const iHeight = img.naturalHeight || 1440;

    const scale = Math.max(cWidth / iWidth, cHeight / iHeight);
    const drawWidth = iWidth * scale;
    const drawHeight = iHeight * scale;
    const offsetX = (cWidth - drawWidth) / 2;
    const offsetY = (cHeight - drawHeight) / 2;

    ctx.drawImage(img, 0, 0, iWidth, iHeight, offsetX, offsetY, drawWidth, drawHeight);
    lastRenderedIndex = index;
  }

  function updateScrollTarget() {
    const scrollTop = window.scrollY || document.documentElement.scrollTop || 0;
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    targetFraction = maxScroll > 0 ? Math.min(1, Math.max(0, scrollTop / maxScroll)) : 0;
  }

  function animationLoop() {
    const diff = targetFraction - currentFraction;
    if (Math.abs(diff) < 0.0001) {
      currentFraction = targetFraction;
    } else {
      currentFraction += diff * LERP_FACTOR;
    }

    const frameIndex = Math.min(
      TOTAL_FRAMES - 1,
      Math.max(0, Math.round(currentFraction * (TOTAL_FRAMES - 1)))
    );

    if (frameIndex !== lastRenderedIndex) {
      render(frameIndex);
    }

    requestAnimationFrame(animationLoop);
  }

  function preloadImages(initialIndex) {
    // 1. Prioritize initial frame for instantaneous rendering
    const firstImg = new Image();
    firstImg.src = getFramePath(initialIndex);
    images[initialIndex] = firstImg;
    firstImg.onload = () => {
      render(initialIndex);
    };

    // 2. Preload all remaining frames in parallel
    for (let i = 0; i < TOTAL_FRAMES; i++) {
      if (i === initialIndex) continue;
      const img = new Image();
      img.src = getFramePath(i);
      if (img.decode) {
        img.decode().catch(() => {});
      }
      images[i] = img;
    }
  }

  // Setup initial state
  handleResize();
  updateScrollTarget();
  currentFraction = targetFraction;
  const initialIndex = Math.min(
    TOTAL_FRAMES - 1,
    Math.max(0, Math.round(currentFraction * (TOTAL_FRAMES - 1)))
  );

  preloadImages(initialIndex);

  window.addEventListener('scroll', updateScrollTarget, { passive: true });
  window.addEventListener('resize', handleResize, { passive: true });

  requestAnimationFrame(animationLoop);
})();
