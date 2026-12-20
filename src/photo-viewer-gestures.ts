import { photoSwipeStep } from './photo-swipe';

type Point = { x: number; y: number };

const MAX_SCALE = 4;
const DOUBLE_TAP_SCALE = 2.5;
const DRAG_THRESHOLD = 10;
const TAP_INTERVAL = 300;
const TAP_RADIUS = 24;

const pointOf = (event: MouseEvent): Point => ({ x: event.clientX, y: event.clientY });
const distance = (a: Point, b: Point) => Math.hypot(a.x - b.x, a.y - b.y);
const midpoint = (a: Point, b: Point): Point => ({ x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 });
const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));

export function initPhotoViewerGestures(
  stage: HTMLElement,
  image: HTMLImageElement,
  move: (step: number) => void,
) {
  const pointers = new Map<number, Point>();
  let scale = 1;
  let x = 0;
  let y = 0;
  let start: Point | undefined;
  let startedAt = 0;
  let dragged = false;
  let pinch: { distance: number; scale: number } | undefined;
  let pointerType = '';
  let lastTap: { point: Point; time: number } | undefined;

  const resizeObserver = new ResizeObserver(() => {
    if (scale > 1) setView(scale, x, y);
  });

  function setView(nextScale: number, nextX = 0, nextY = 0) {
    if (nextScale > 1 && scale === 1) {
      resizeObserver.observe(stage);
      resizeObserver.observe(image);
    } else if (nextScale === 1 && scale > 1) {
      resizeObserver.disconnect();
    }
    scale = nextScale;

    // The untransformed image box is the fitted photo, without the surrounding empty space.
    const maxX = Math.max(0, (image.offsetWidth * scale - stage.clientWidth) / 2);
    const maxY = Math.max(0, (image.offsetHeight * scale - stage.clientHeight) / 2);
    x = clamp(nextX, -maxX, maxX);
    y = clamp(nextY, -maxY, maxY);
    image.style.transform = scale === 1 ? '' : `translate(${x}px, ${y}px) scale(${scale})`;
    stage.toggleAttribute('data-zoomed', scale > 1);
  }

  function stageCenter(): Point {
    const rect = stage.getBoundingClientRect();
    return { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 };
  }

  function zoomAt(nextScale: number, from: Point, to = from) {
    if (!image.complete || !image.naturalWidth) return;
    const next = clamp(nextScale, 1, MAX_SCALE);
    if (next === 1) {
      setView(1);
      return;
    }
    // Keep the same point on the photo under the pinch midpoint as it moves.
    const center = stageCenter();
    const ratio = next / scale;
    setView(
      next,
      to.x - center.x - (from.x - center.x - x) * ratio,
      to.y - center.y - (from.y - center.y - y) * ratio,
    );
  }

  function toggleZoom(point: Point) {
    zoomAt(scale === 1 ? DOUBLE_TAP_SCALE : 1, point);
  }

  stage.addEventListener('pointerdown', (event) => {
    if (event.button !== 0 || pointers.size === 2) return;
    if (pointers.size && (pointerType !== 'touch' || event.pointerType !== 'touch')) return;

    const point = pointOf(event);
    if (!pointers.size) {
      start = point;
      startedAt = event.timeStamp;
      dragged = false;
      pinch = undefined;
      pointerType = event.pointerType;
      if (pointerType !== 'touch') lastTap = undefined;
    } else {
      const other = pointers.values().next().value!;
      pinch = { distance: Math.max(1, distance(point, other)), scale };
      lastTap = undefined;
    }
    pointers.set(event.pointerId, point);
    stage.setPointerCapture(event.pointerId);
  });

  stage.addEventListener('pointermove', (event) => {
    const previous = pointers.get(event.pointerId);
    if (!previous || !start) return;
    const point = pointOf(event);
    pointers.set(event.pointerId, point);

    if (pointers.size === 2 && pinch) {
      const other = [...pointers].find(([id]) => id !== event.pointerId)![1];
      zoomAt(
        pinch.scale * (distance(point, other) / pinch.distance),
        midpoint(previous, other),
        midpoint(point, other),
      );
      return;
    }

    if (!dragged && distance(start, point) < DRAG_THRESHOLD) return;
    const origin = dragged ? previous : start;
    dragged = true;
    if (scale > 1) setView(scale, x + point.x - origin.x, y + point.y - origin.y);
  });

  function finishPointer(event: PointerEvent) {
    if (!pointers.delete(event.pointerId)) return;
    if (pointers.size) {
      // Rebase the drag on the remaining finger after a pinch.
      start = pointers.values().next().value;
      dragged = false;
      return;
    }

    const origin = start;
    start = undefined;
    if (pinch || event.type !== 'pointerup' || event.pointerType !== 'touch' || !origin) {
      if (pinch && scale < 1.02) setView(1);
      pinch = undefined;
      lastTap = undefined;
      return;
    }

    const point = pointOf(event);
    if (dragged || distance(origin, point) >= DRAG_THRESHOLD) {
      lastTap = undefined;
      // A drag pans the zoomed image. Only an unzoomed swipe changes photographs.
      const step = scale === 1 && photoSwipeStep(point.x - origin.x, point.y - origin.y);
      if (step) move(step);
      return;
    }

    if (event.timeStamp - startedAt > TAP_INTERVAL) {
      lastTap = undefined;
    } else if (
      lastTap &&
      event.timeStamp - lastTap.time <= TAP_INTERVAL &&
      distance(lastTap.point, point) <= TAP_RADIUS
    ) {
      lastTap = undefined;
      toggleZoom(point);
    } else {
      lastTap = { point, time: event.timeStamp };
    }
  }

  stage.addEventListener('pointerup', finishPointer);
  stage.addEventListener('pointercancel', finishPointer);
  stage.addEventListener('lostpointercapture', finishPointer);
  stage.addEventListener('dblclick', (event) => {
    if (pointerType !== 'touch' && !dragged) toggleZoom(pointOf(event));
  });

  return {
    reset() {
      const active = [...pointers.keys()];
      pointers.clear();
      active.forEach((id) => {
        if (stage.hasPointerCapture(id)) stage.releasePointerCapture(id);
      });
      start = undefined;
      pinch = undefined;
      lastTap = undefined;
      setView(1);
    },
    handleZoomKey(event: KeyboardEvent) {
      if (event.altKey || event.ctrlKey || event.metaKey) return;
      if (event.key === '+') zoomAt(scale * 1.5, stageCenter());
      else if (event.key === '-') zoomAt(scale / 1.5, stageCenter());
      else if (event.key === '0') setView(1);
      else return;
      event.preventDefault();
    },
  };
}
