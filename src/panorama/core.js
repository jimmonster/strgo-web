export const DEFAULT_VIEW = Object.freeze({ yaw: 0, pitch: 0, fov: 75 });
export const MIN_FOV = 35;
export const MAX_FOV = 100;
export const ORIGINAL_DOWNLOAD_TIMEOUT_MS = 60_000;
export const MAX_FILE_BYTES = 40 * 1024 * 1024;
const clamp = (n, min, max) => Math.max(min, Math.min(max, n));
const finite = (value, fallback) => Number.isFinite(value) ? value : fallback;

export function normalizeView(view) {
  const yaw = finite(view.yaw, 0);
  return { yaw: ((yaw % 360) + 360) % 360, pitch: clamp(finite(view.pitch, 0), -85, 85),
    fov: clamp(finite(view.fov, 75), MIN_FOV, MAX_FOV) };
}

export function dragView(view, dx, dy, height) {
  const sensitivity = view.fov / Math.max(1, height);
  return normalizeView({ ...view, yaw: view.yaw + dx * sensitivity, pitch: view.pitch + dy * sensitivity });
}

export function pinchView(view, previousDistance, distance) {
  return normalizeView({ ...view, fov: distance > 0 && previousDistance > 0 ? view.fov * previousDistance / distance : view.fov });
}

// Keep perspective edges from stretching excessively in wide fullscreen or near the poles.
export function panoramaCameraFov(view, aspect) {
  const angle = Math.abs(view.pitch);
  const blend = clamp((angle - 45) / 35, 0, 1);
  const polar = blend * blend * (3 - 2 * blend);
  const horizontal = 116 - 26 * polar;
  const horizontalToVertical = 2 * Math.atan(Math.tan(horizontal * Math.PI / 360) / Math.max(.05, aspect)) * 180 / Math.PI;
  return Math.min(view.fov, 100 - 42 * polar, horizontalToVertical);
}

export function viewDirection(view) {
  const yaw = view.yaw * Math.PI / 180, pitch = view.pitch * Math.PI / 180;
  return [-Math.cos(pitch) * Math.cos(yaw), Math.sin(pitch), Math.cos(pitch) * Math.sin(yaw)];
}

export function validateFile(file) {
  if (!file || !file.size || file.size > MAX_FILE_BYTES) throw new Error('图片需小于 40 MB。');
  const supported = ['image/jpeg', 'image/png', 'image/webp'];
  if (file.type ? !supported.includes(file.type) : !/\.(?:jpe?g|png|webp)$/i.test(file.name || '')) {
    throw new Error('请选择 JPG、PNG 或 WebP 图片。');
  }
}

export function validateDimensions(width, height) {
  if (!Number.isInteger(width) || !Number.isInteger(height) || width < 2 || height < 1) throw new Error('图片无法读取，请换一张图片。');
  if (width > 16384 || height > 16384 || width * height > 16384 * 8192) throw new Error('图片尺寸过大，请缩小后重试。');
}

export function textureDimensions(width, height, maximum) {
  const scale = Math.min(1, Math.max(2, maximum) / width, Math.max(2, maximum) / height);
  return { width: Math.max(1, Math.floor(width * scale)), height: Math.max(1, Math.floor(height * scale)) };
}

// A complete equirectangular sphere is 2:1. Center other image ratios on it
// without stretching, leaving the directions absent from the source blank.
export function panoramaTextureLayout(width, height, maximum) {
  const unscaledWidth = Math.max(width, height * 2);
  const textureWidth = Math.max(2, Math.floor(Math.min(unscaledWidth, Math.max(2, maximum)) / 2) * 2);
  const scale = textureWidth / unscaledWidth;
  const textureHeight = textureWidth / 2;
  const drawWidth = width * scale, drawHeight = height * scale;
  return { width: textureWidth, height: textureHeight,
    x: (textureWidth - drawWidth) / 2, y: (textureHeight - drawHeight) / 2, drawWidth, drawHeight };
}

export function aspectRatio(width, height) {
  let a = width, b = height;
  while (b) [a, b] = [b, a % b];
  return `${width / a}:${height / a}`;
}

export function requestedImage(search) {
  const value = new URLSearchParams(search).get('image');
  return /^[a-f0-9]{32}$/.test(value || '') ? value : null;
}

export function assetPath(id) {
  if (!/^[a-f0-9]{32}$/.test(id || '')) throw new Error('图片无法读取，请换一张图片。');
  return '/api/image/assets/' + id;
}

export function assetThumbnailPath(id) { return assetPath(id) + '/thumbnail'; }

// The newest selection wins, including when an older decode fails late.
export class SelectionVersion {
  value = 0;
  next() { return ++this.value; }
  isCurrent(version) { return this.value === version; }
}
