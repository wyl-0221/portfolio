import { initialFrame, worldBounds } from '../../../data/explorer';
import type { WorldRect } from '../../../data/explorer';

export interface Point { x: number; y: number }
export interface Viewport { width: number; height: number }
export interface Camera extends Point { zoom: number }

export const minZoom = 0.4;
export const maxZoom = 2.5;
export const initialCamera: Camera = { x: initialFrame.x + initialFrame.width / 2, y: initialFrame.y + initialFrame.height / 2, zoom: 1 };

export function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

export function baseScale(view: Viewport) {
  return Math.min(view.width / initialFrame.width, view.height / initialFrame.height) || 1;
}

export function viewportRect(camera: Camera, view: Viewport): WorldRect {
  const scale = baseScale(view) * camera.zoom;
  const width = view.width / scale;
  const height = view.height / scale;
  return { x: camera.x - width / 2, y: camera.y - height / 2, width, height };
}

function cameraLimits(camera: Camera, view: Viewport) {
  const { width, height } = viewportRect(camera, view);
  const x = Math.min(width * 0.3, worldBounds.width / 2);
  const y = Math.min(height * 0.3, worldBounds.height / 2);
  return { left: worldBounds.x + x, right: worldBounds.x + worldBounds.width - x,
    top: worldBounds.y + y, bottom: worldBounds.y + worldBounds.height - y };
}

export function constrain(camera: Camera, view: Viewport): Camera {
  const zoom = clamp(camera.zoom, minZoom, maxZoom);
  const { left, right, top, bottom } = cameraLimits({ ...camera, zoom }, view);
  return {
    x: clamp(camera.x, left, right),
    y: clamp(camera.y, top, bottom),
    zoom,
  };
}

export function panCamera(camera: Camera, view: Viewport, dx: number, dy: number): Camera {
  const scale = baseScale(view) * camera.zoom;
  const { left, right, top, bottom } = cameraLimits(camera, view);
  const resistance = (pixels: number, distance: number) => pixels * clamp(distance * scale / 56, 0.18, 1) / scale;
  return {
    ...camera,
    x: camera.x + resistance(dx, dx < 0 ? camera.x - left : right - camera.x),
    y: camera.y + resistance(dy, dy < 0 ? camera.y - top : bottom - camera.y),
  };
}

export function fitCamera(rect: WorldRect, view: Viewport): Camera {
  const zoom = Math.min(view.width / rect.width, view.height / rect.height) * 0.93 / baseScale(view);
  return constrain({ x: rect.x + rect.width / 2, y: rect.y + rect.height / 2, zoom }, view);
}

export function openingCamera(view: Viewport) {
  const width = initialFrame.width + (view.width / view.height > 1.55 ? 64 : 16);
  const height = initialFrame.height + 52;
  const scale = Math.min(view.width / width, view.height / height);
  return constrain({ x: initialCamera.x, y: initialCamera.y, zoom: scale / baseScale(view) }, view);
}

export function zoomBand(zoom: number) {
  return zoom < 0.82 ? 'overview' : zoom < 1.4 ? 'explore' : 'detail';
}

export function zoomAround(camera: Camera, view: Viewport, zoom: number, from: Point, to = from): Camera {
  const factor = baseScale(view);
  const next = clamp(zoom, minZoom, maxZoom);
  return {
    x: camera.x + (from.x - view.width / 2) / (factor * camera.zoom) - (to.x - view.width / 2) / (factor * next),
    y: camera.y + (from.y - view.height / 2) / (factor * camera.zoom) - (to.y - view.height / 2) / (factor * next),
    zoom: next,
  };
}

export function centerOf(view: Viewport): Point {
  return { x: view.width / 2, y: view.height / 2 };
}
