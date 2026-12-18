/**
 * 2-Phase Direct-Manipulation Gesture Controller (Track + Release Physics)
 * Follows Emil Kowalski's gesture principles:
 * - Track phase: 1:1 pointer mapping directly on element transform (no easing, no CSS vars on parent)
 * - Release phase: distance OR flick velocity unlock; snappy spring snap-back otherwise
 * - Multi-touch safe + click/tap/keyboard accessible fallback
 */

export function attachTearGesture({
  handleEl,
  trackEl,
  stripEl,
  linerEl,
  onProgress,
  onTick,
  onComplete,
}) {
  let activePointerId = null;
  let startX = 0;
  let startTime = 0;
  let maxTravel = 180;
  let currentX = 0;
  let didDrag = false;
  let lastTickStep = 0;
  let completed = false;

  const measureTravel = () => {
    const trackRect = trackEl.getBoundingClientRect();
    maxTravel = Math.max(120, trackRect.width - 42);
  };

  const applyProgress = (px, animate = false) => {
    const ratio = Math.max(0, Math.min(1, px / maxTravel));
    const transition = animate
      ? 'transform 260ms cubic-bezier(0.34, 1.38, 0.64, 1)'
      : 'none';
    stripEl.style.transition = transition;
    stripEl.style.transform = `translate3d(${px}px, 0, 0)`;

    if (linerEl) {
      linerEl.style.transition = animate
        ? 'clip-path 260ms cubic-bezier(0.23, 1, 0.32, 1)'
        : 'none';
      const rightInset = Math.max(0, 100 - ratio * 100);
      linerEl.style.clipPath = `inset(0 ${rightInset}% 0 0)`;
    }

    if (onProgress) onProgress(ratio);
  };

  const triggerOpen = () => {
    if (completed) return;
    completed = true;
    measureTravel();
    applyProgress(maxTravel + 24, true);
    if (onComplete) onComplete();
  };

  const reset = () => {
    completed = false;
    activePointerId = null;
    currentX = 0;
    lastTickStep = 0;
    applyProgress(0, false);
  };

  const onPointerDown = (e) => {
    if (completed || activePointerId !== null) return;
    if (e.button !== undefined && e.button !== 0) return;

    activePointerId = e.pointerId;
    startX = e.clientX;
    startTime = performance.now();
    currentX = 0;
    didDrag = false;
    lastTickStep = 0;
    measureTravel();

    try {
      handleEl.setPointerCapture(e.pointerId);
    } catch (_) {
      // Ignore synthetic events without pointer capture
    }
    handleEl.classList.add('is-dragging');
  };

  const onPointerMove = (e) => {
    if (completed || e.pointerId !== activePointerId) return;

    const rawDelta = e.clientX - startX;
    if (Math.abs(rawDelta) > 6) {
      didDrag = true;
    }

    // Rubber-band friction when pulled slightly backward or past end
    let nextX = rawDelta;
    if (rawDelta < 0) {
      nextX = rawDelta * 0.18;
    } else if (rawDelta > maxTravel) {
      nextX = maxTravel + (rawDelta - maxTravel) * 0.22;
    }

    currentX = nextX;
    applyProgress(currentX, false);

    // Tactile perforation ticks every 14% progress
    const progress = Math.max(0, Math.min(1, currentX / maxTravel));
    const step = Math.floor(progress * 7);
    if (step > lastTickStep) {
      lastTickStep = step;
      if (onTick) onTick(progress);
    }
  };

  const finishPointer = (e) => {
    if (completed || e.pointerId !== activePointerId) return;
    activePointerId = null;
    handleEl.classList.remove('is-dragging');

    const elapsed = Math.max(16, performance.now() - startTime);
    const velocity = currentX / elapsed; // px per ms
    const ratio = currentX / maxTravel;

    // Simple tap/click on the pull tab also opens gracefully
    if (!didDrag) {
      triggerOpen();
      return;
    }

    if (ratio >= 0.42 || (currentX > 36 && velocity > 0.35)) {
      triggerOpen();
    } else {
      currentX = 0;
      applyProgress(0, true);
    }
  };

  const onKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      triggerOpen();
    }
  };

  handleEl.addEventListener('pointerdown', onPointerDown);
  handleEl.addEventListener('pointermove', onPointerMove);
  handleEl.addEventListener('pointerup', finishPointer);
  handleEl.addEventListener('pointercancel', finishPointer);
  handleEl.addEventListener('keydown', onKeyDown);

  return {
    reset,
    triggerOpen,
    destroy() {
      handleEl.removeEventListener('pointerdown', onPointerDown);
      handleEl.removeEventListener('pointermove', onPointerMove);
      handleEl.removeEventListener('pointerup', finishPointer);
      handleEl.removeEventListener('pointercancel', finishPointer);
      handleEl.removeEventListener('keydown', onKeyDown);
    },
  };
}
