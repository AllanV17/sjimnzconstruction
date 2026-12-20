export function photoSwipeStep(dx: number, dy: number) {
  return Math.abs(dx) >= 40 && Math.abs(dx) > Math.abs(dy) ? (dx < 0 ? 1 : -1) : 0;
}

export function listenForPhotoSwipe(surface: HTMLElement, move: (step: number) => void) {
  let start: { id: number; x: number; y: number } | undefined;
  let suppressClick = false;

  surface.addEventListener('pointerdown', (event) => {
    if (!event.isPrimary) return;
    suppressClick = false;
    if (event.pointerType === 'touch') {
      start = { id: event.pointerId, x: event.clientX, y: event.clientY };
    }
  });
  surface.addEventListener('pointermove', (event) => {
    if (start?.id !== event.pointerId) return;
    if (Math.hypot(event.clientX - start.x, event.clientY - start.y) >= 10) suppressClick = true;
  });
  surface.addEventListener('pointercancel', (event) => {
    if (start?.id !== event.pointerId) return;
    start = undefined;
    suppressClick = true;
  });
  surface.addEventListener('pointerup', (event) => {
    if (start?.id !== event.pointerId) return;
    const dx = event.clientX - start.x;
    const dy = event.clientY - start.y;
    start = undefined;
    if (Math.hypot(dx, dy) >= 10) suppressClick = true;
    // Vertical movement belongs to page scrolling.
    const step = photoSwipeStep(dx, dy);
    if (step) move(step);
  });

  // Keyboard and assistive technology activation can occur without a pointer.
  return (event: MouseEvent) => event.detail > 0 && suppressClick;
}
