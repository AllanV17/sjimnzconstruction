import { initPhotoViewerGestures } from './photo-viewer-gestures';

interface Photo {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export function fadePhotoChange(element: HTMLElement) {
  // The shared duration becomes zero when the visitor requests reduced motion.
  const style = getComputedStyle(element);
  const time = style.getPropertyValue('--transition-duration').trim();
  const duration = Number.parseFloat(time) * (time.endsWith('ms') ? 1 : 1000);
  if (!duration) return;

  element
    .getAnimations()
    .find((animation) => animation.id === 'photo-change')
    ?.cancel();
  element.animate([{ opacity: 0.72 }, { opacity: 1 }], {
    id: 'photo-change',
    duration,
    easing: style.getPropertyValue('--interaction-ease').trim(),
  });
}

export function initPhotoViewer(dialog: HTMLDialogElement, onClose?: (index: number) => void) {
  const stage = dialog.querySelector<HTMLElement>('.viewer-stage')!;
  const image = dialog.querySelector<HTMLImageElement>('.viewer-image')!;
  const position = dialog.querySelector<HTMLElement>('.viewer-position')!;
  const description = dialog.querySelector<HTMLElement>('.viewer-description')!;
  const steps = [...dialog.querySelectorAll<HTMLButtonElement>('[data-step]')];
  let photos: readonly Photo[] = [];
  let current = 0;
  let requested = 0;
  let revision = 0;
  const gestures = initPhotoViewerGestures(stage, image, move);

  function showPhoto(index: number) {
    gestures.reset();
    current = index;
    const photo = photos[current];
    image.width = photo.width;
    image.height = photo.height;
    image.src = photo.src;
    image.alt = photo.alt;
    position.textContent = `${current + 1} of ${photos.length}`;
    description.textContent = `${position.textContent}: ${image.alt}`;
  }

  async function move(step: number) {
    if (photos.length < 2) return;
    requested = (requested + step + photos.length) % photos.length;
    const index = requested;
    // Ignore late decodes after navigation, closing or opening another selection.
    const request = ++revision;
    if (index === current) return;

    const next = new Image();
    next.src = photos[index].src;
    try {
      await next.decode();
    } catch {
      if (request === revision) requested = current;
      return;
    }
    if (request !== revision || !dialog.open) return;
    showPhoto(index);
    fadePhotoChange(image);
  }

  steps.forEach((button) => {
    button.addEventListener('click', () => move(Number(button.dataset.step)));
  });
  dialog.addEventListener('keydown', (event) => {
    gestures.handleZoomKey(event);
    if (photos.length < 2 || (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight')) return;
    event.preventDefault();
    event.stopPropagation();
    move(event.key === 'ArrowLeft' ? -1 : 1);
  });
  dialog.addEventListener('close', () => {
    if (dialog.open) return;
    revision++;
    gestures.reset();
    photos = [];
    onClose?.(current);
  });

  return function open(collection: readonly Photo[], index: number, opener: HTMLElement) {
    if (dialog.open || !collection[index]) return;
    photos = collection;
    requested = index;
    revision++;
    steps.forEach((button) => {
      button.disabled = photos.length < 2;
    });
    image.getAnimations().forEach((animation) => animation.cancel());
    showPhoto(index);
    // The native dialog restores the focus it records when it opens.
    opener.focus({ preventScroll: true });
    dialog.showModal();
  };
}
