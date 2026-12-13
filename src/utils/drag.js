/**
 * Unified mouse + touch drag helper using Pointer Events.
 * Works inside a relative stage container or across the whole viewport.
 */
export function makeDraggable(el, options = {}) {
  const {
    stageEl = null,
    getScale = () => 1,
    lockX = false,
    lockY = false,
    onStart = null,
    onMove = null,
    onEnd = null
  } = options;

  el.style.touchAction = 'none';
  el.style.cursor = 'grab';

  let active = false;
  let startX = 0;
  let startY = 0;
  let baseLeft = 0;
  let baseTop = 0;
  let moved = false;

  const getPos = () => ({
    left: parseFloat(el.style.left || el.offsetLeft || 0),
    top: parseFloat(el.style.top || el.offsetTop || 0)
  });

  el.addEventListener('pointerdown', (e) => {
    if (e.button !== undefined && e.button !== 0) return;
    e.preventDefault();
    e.stopPropagation();

    active = true;
    moved = false;
    startX = e.clientX;
    startY = e.clientY;
    const pos = getPos();
    baseLeft = pos.left;
    baseTop = pos.top;

    el.style.cursor = 'grabbing';
    el.setPointerCapture?.(e.pointerId);
    onStart?.(el, e);
  });

  el.addEventListener('pointermove', (e) => {
    if (!active) return;
    const scale = getScale() || 1;
    const dx = (e.clientX - startX) / scale;
    const dy = (e.clientY - startY) / scale;
    if (Math.hypot(dx, dy) > 4) moved = true;

    let nextLeft = lockX ? baseLeft : baseLeft + dx;
    let nextTop = lockY ? baseTop : baseTop + dy;

    if (stageEl) {
      const maxL = Math.max(0, stageEl.offsetWidth - el.offsetWidth);
      const maxT = Math.max(0, stageEl.offsetHeight - el.offsetHeight);
      nextLeft = Math.max(-30, Math.min(maxL + 30, nextLeft));
      nextTop = Math.max(-30, Math.min(maxT + 30, nextTop));
    }

    el.style.left = `${nextLeft}px`;
    el.style.top = `${nextTop}px`;
    onMove?.(el, { left: nextLeft, top: nextTop, dx, dy, moved, event: e });
  });

  const finish = (e) => {
    if (!active) return;
    active = false;
    el.style.cursor = 'grab';
    el.releasePointerCapture?.(e.pointerId);
    onEnd?.(el, { moved, event: e, baseLeft, baseTop });
  };

  el.addEventListener('pointerup', finish);
  el.addEventListener('pointercancel', finish);
}

/**
 * Checks if two elements' bounding boxes overlap (with optional padding).
 */
export function isOverlapping(elA, elB, pad = 0) {
  if (!elA || !elB) return false;
  const a = elA.getBoundingClientRect();
  const b = elB.getBoundingClientRect();
  return !(
    a.right + pad < b.left ||
    a.left - pad > b.right ||
    a.bottom + pad < b.top ||
    a.top - pad > b.bottom
  );
}
