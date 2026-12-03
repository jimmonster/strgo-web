const MAX_SCALE = 8;
const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

export function bindPreviewGestures(viewport, image) {
  const pointers = new Map();
  let view = { scale: 1, x: 0, y: 0 };
  let pinch = null;

  function applyView({ scale, x, y }, { width, height } = viewport.getBoundingClientRect()) {
    if (!image.naturalWidth || !image.naturalHeight) return;
    // Match object-fit: contain so the pan limits follow the actual image edges.
    const fit = Math.min(width / image.naturalWidth, height / image.naturalHeight);
    const maxX = Math.max(0, (image.naturalWidth * fit * scale - width) / 2);
    const maxY = Math.max(0, (image.naturalHeight * fit * scale - height) / 2);
    view = { scale, x: clamp(x, -maxX, maxX), y: clamp(y, -maxY, maxY) };
    image.style.transform = `translate(${view.x}px, ${view.y}px) scale(${scale})`;
    viewport.classList.toggle('is-zoomed', scale > 1);
  }

  function zoomAt(targetScale, start, from, to = from) {
    const bounds = viewport.getBoundingClientRect();
    const scale = clamp(targetScale, 1, MAX_SCALE);
    const ratio = scale / start.scale;
    let x = start.x * ratio;
    let y = start.y * ratio;
    if (from) {
      // Keep the image point under the mouse or starting midpoint under the new midpoint.
      const centerX = bounds.left + bounds.width / 2;
      const centerY = bounds.top + bounds.height / 2;
      x += (from.x - centerX) * (1 - ratio) + to.x - from.x;
      y += (from.y - centerY) * (1 - ratio) + to.y - from.y;
    }
    applyView({ scale, x, y }, bounds);
  }

  function pinchPosition() {
    const [first, second] = pointers.values();
    return {
      x: (first.x + second.x) / 2,
      y: (first.y + second.y) / 2,
      distance: Math.hypot(first.x - second.x, first.y - second.y),
    };
  }

  viewport.addEventListener('wheel', event => {
    event.preventDefault();
    const unit = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? viewport.clientHeight : 1;
    const delta = clamp(event.deltaY * unit, -150, 150);
    zoomAt(view.scale * Math.exp(-delta * 0.002), view, { x: event.clientX, y: event.clientY });
    if (pinch) pinch = { anchor: pinchPosition(), view };
  }, { passive: false });

  viewport.addEventListener('pointerdown', event => {
    if (event.button !== 0 || !image.naturalWidth || pointers.size >= 2) return;
    viewport.setPointerCapture(event.pointerId);
    pointers.set(event.pointerId, { x: event.clientX, y: event.clientY });
    viewport.classList.add('is-dragging');
    if (pointers.size === 2) pinch = { anchor: pinchPosition(), view };
  });

  viewport.addEventListener('pointermove', event => {
    const previous = pointers.get(event.pointerId);
    if (!previous) return;
    const next = { x: event.clientX, y: event.clientY };
    pointers.set(event.pointerId, next);
    if (pinch) {
      const position = pinchPosition();
      if (pinch.anchor.distance) {
        zoomAt(pinch.view.scale * position.distance / pinch.anchor.distance, pinch.view, pinch.anchor, position);
      } else if (position.distance) {
        pinch = { anchor: position, view };
      }
    } else if (view.scale > 1) {
      applyView({ scale: view.scale, x: view.x + next.x - previous.x, y: view.y + next.y - previous.y });
    }
  });

  function releasePointer(event) {
    if (!pointers.delete(event.pointerId)) return;
    pinch = null;
    if (!pointers.size) viewport.classList.remove('is-dragging');
  }
  for (const type of ['pointerup', 'pointercancel', 'lostpointercapture']) {
    viewport.addEventListener(type, releasePointer);
  }

  viewport.addEventListener('keydown', event => {
    if (event.ctrlKey || event.metaKey || event.altKey) return;
    const pan = { ArrowLeft: [48, 0], ArrowRight: [-48, 0], ArrowUp: [0, 48], ArrowDown: [0, -48] }[event.key];
    if (pan) {
      event.preventDefault();
      applyView({ scale: view.scale, x: view.x + pan[0], y: view.y + pan[1] });
    } else if (['+', '=', '-'].includes(event.key)) {
      event.preventDefault();
      zoomAt(view.scale * (event.key === '-' ? 1 / 1.25 : 1.25), view);
    }
  });

  viewport.ownerDocument.defaultView.addEventListener('resize', () => {
    if (view.scale > 1) applyView(view);
    if (pinch) pinch = { anchor: pinchPosition(), view };
  });

  return function reset() {
    for (const id of pointers.keys()) {
      if (viewport.hasPointerCapture(id)) viewport.releasePointerCapture(id);
    }
    pointers.clear();
    pinch = null;
    view = { scale: 1, x: 0, y: 0 };
    image.style.removeProperty('transform');
    viewport.classList.remove('is-dragging', 'is-zoomed');
  };
}
