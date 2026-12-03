import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import type { PointerEvent as ReactPointerEvent } from 'react';
import type { WorldRect } from '../../../data/explorer';
import { overviewBounds, worldBounds } from '../../../data/explorer';
import { centerOf, clamp, constrain, fitCamera, initialCamera, maxZoom, minZoom, openingCamera, panCamera, viewportRect, zoomAround } from './camera';
import type { Camera, Point, Viewport } from './camera';

type PointerSample = Point & { start: Point };
const threshold = 6;
const midpoint = (a: Point, b: Point) => ({ x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 });
const distance = (a: Point, b: Point) => Math.hypot(a.x - b.x, a.y - b.y);
const reducedMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

// This snapshot lives for the current document so navigation can leave and return to the same view.
let savedCamera: Camera | undefined;

export function useCamera(active: boolean) {
  const surface = useRef<HTMLElement>(null);
  const viewRef = useRef<Viewport>({ width: 1440, height: 750 });
  const measured = useRef(false);
  const cameraRef = useRef(initialCamera);
  const [view, setView] = useState(viewRef.current);
  const [camera, setCamera] = useState(initialCamera);
  const [dragging, setDragging] = useState(false);
  const pointers = useRef(new Map<number, PointerSample>());
  const moved = useRef(false);
  const blockClick = useRef(false);
  const velocity = useRef({ x: 0, y: 0, time: 0 });
  const paintFrame = useRef(0);
  const motionFrame = useRef(0);

  function commit(next: Camera) {
    cameraRef.current = constrain(next, viewRef.current);
    if (paintFrame.current) return;

    paintFrame.current = requestAnimationFrame(() => {
      paintFrame.current = 0;
      setCamera(cameraRef.current);
    });
  }

  function stop() {
    cancelAnimationFrame(motionFrame.current);
    motionFrame.current = 0;
  }

  function goTo(destination: Camera, duration = 420) {
    stop();
    const from = cameraRef.current;
    const target = constrain(destination, viewRef.current);
    if (reducedMotion() || duration === 0) {
      commit(target);
      return;
    }

    const start = performance.now();
    const update = (now: number) => {
      const progress = clamp((now - start) / duration, 0, 1);
      const blend = 1 - (1 - progress) ** 3;
      commit({
        x: from.x + (target.x - from.x) * blend,
        y: from.y + (target.y - from.y) * blend,
        zoom: from.zoom + (target.zoom - from.zoom) * blend,
      });
      motionFrame.current = progress < 1 ? requestAnimationFrame(update) : 0;
    };
    motionFrame.current = requestAnimationFrame(update);
  }

  function coast() {
    let { x, y, time } = velocity.current;
    if (reducedMotion() || performance.now() - time > 85 || Math.hypot(x, y) < 0.08) return;

    let last = performance.now();
    const update = (now: number) => {
      const age = now - last;
      const dt = clamp(age, 0, 32);
      last = now;
      const from = cameraRef.current;
      commit(panCamera(from, viewRef.current, -x * dt, -y * dt));
      const damping = Math.exp(-age / 145);
      x *= damping;
      y *= damping;
      const changed = from.x !== cameraRef.current.x || from.y !== cameraRef.current.y;
      motionFrame.current = changed && Math.hypot(x, y) > 0.025 ? requestAnimationFrame(update) : 0;
    };
    motionFrame.current = requestAnimationFrame(update);
  }

  useLayoutEffect(() => {
    const element = surface.current;
    if (!active || !element) return;

    const measure = () => {
      const { clientWidth: width, clientHeight: height } = element;
      if (!width || !height) return;
      viewRef.current = { width, height };
      setView(viewRef.current);
      if (!measured.current) {
        measured.current = true;
        commit(savedCamera ?? openingCamera(viewRef.current));
      } else commit(cameraRef.current);
    };

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(element);
    return () => {
      savedCamera = cameraRef.current;
      observer.disconnect();
      pointers.current.clear();
      stop();
      cancelAnimationFrame(paintFrame.current);
      paintFrame.current = 0;
      moved.current = false;
      blockClick.current = false;
      setDragging(false);
    };
  }, [active]);

  function localPoint(target: HTMLElement, point: { clientX: number; clientY: number }) {
    const rect = target.getBoundingClientRect();
    return { x: point.clientX - rect.left, y: point.clientY - rect.top };
  }

  useEffect(() => {
    const element = surface.current;
    if (!active || !element) return;

    let wheelTime = -Infinity;
    let wheelZoom = false;
    function onWheel(event: WheelEvent) {
      if (event.metaKey || pointers.current.size) return;
      const vertical = Math.abs(event.deltaY);
      const pinch = event.ctrlKey && event.deltaMode === 0 && !event.deltaX && vertical > 0 && vertical < 50;
      if (event.ctrlKey && !pinch) return;
      event.preventDefault();
      stop();
      const current = cameraRef.current;
      const viewport = viewRef.current;
      const step = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? viewport.height : 1;
      // Discrete wheel ticks zoom. Continuous, two-axis trackpad input pans.
      const discrete = event.deltaMode !== 0 || (event.deltaX === 0 &&
        [53, 79.5, 100, 120, 150, 180].some((tick) => vertical >= tick - 0.15 &&
          Math.abs(vertical - tick * Math.round(vertical / tick)) < 0.15));
      if (!event.ctrlKey && !event.altKey && !event.shiftKey) {
        if (event.timeStamp - wheelTime > 140 || event.deltaX) wheelZoom = discrete && !event.deltaX;
        wheelTime = event.timeStamp;
      }
      if (pinch || ((wheelZoom || event.altKey) && !event.shiftKey)) {
        const sensitivity = pinch ? 0.012 : 0.0018;
        commit(zoomAround(current, viewport, current.zoom * Math.exp(-event.deltaY * step * sensitivity), localPoint(element!, event)));
      } else {
        const horizontal = event.shiftKey && !event.deltaX ? event.deltaY : event.deltaX;
        const dy = event.shiftKey && !event.deltaX ? 0 : event.deltaY;
        commit(panCamera(current, viewport, horizontal * step, dy * step));
      }
    }

    element.addEventListener('wheel', onWheel, { passive: false });
    return () => element.removeEventListener('wheel', onWheel);
  }, [active]);

  function pointerDown(event: ReactPointerEvent<HTMLElement>) {
    if (event.button !== 0 || pointers.current.size >= 2) return;
    stop();
    if (!pointers.current.size) {
      moved.current = false;
      blockClick.current = false;
      velocity.current = { x: 0, y: 0, time: performance.now() };
    }

    const point = localPoint(event.currentTarget, event);
    pointers.current.set(event.pointerId, { ...point, start: point });
    if (pointers.current.size === 2) {
      moved.current = true;
      blockClick.current = true;
      setDragging(true);
      for (const id of pointers.current.keys()) event.currentTarget.setPointerCapture(id);
    }
  }

  function pointerMove(event: ReactPointerEvent<HTMLElement>) {
    const last = pointers.current.get(event.pointerId);
    if (!last) return;
    const point = localPoint(event.currentTarget, event);
    pointers.current.set(event.pointerId, { ...point, start: last.start });
    const current = cameraRef.current;
    const viewport = viewRef.current;
    const other = [...pointers.current.entries()].find(([id]) => id !== event.pointerId)?.[1];

    if (other) {
      const ratio = distance(point, other) / Math.max(distance(last, other), 1);
      commit(zoomAround(current, viewport, current.zoom * ratio, midpoint(last, other), midpoint(point, other)));
      return;
    }

    const origin = moved.current ? last : last.start;
    if (!moved.current) {
      if (distance(origin, point) < threshold) return;
      moved.current = true;
      blockClick.current = true;
      event.currentTarget.setPointerCapture(event.pointerId);
      setDragging(true);
    }

    const dx = point.x - origin.x;
    const dy = point.y - origin.y;
    commit(panCamera(current, viewport, -dx, -dy));
    const now = performance.now();
    const dt = Math.max(now - velocity.current.time, 8);
    velocity.current = {
      x: clamp(0.3 * velocity.current.x + 0.7 * dx / dt, -2.4, 2.4),
      y: clamp(0.3 * velocity.current.y + 0.7 * dy / dt, -2.4, 2.4),
      time: now,
    };
  }

  function pointerEnd(event: ReactPointerEvent<HTMLElement>, cancelled = false) {
    if (!pointers.current.delete(event.pointerId)) return;
    if (pointers.current.size) {
      velocity.current = { x: 0, y: 0, time: 0 };
      return;
    }
    setDragging(false);
    if (moved.current && !cancelled) coast();
  }

  function keyboardPan(dx: number, dy: number) {
    stop();
    commit(panCamera(cameraRef.current, viewRef.current, dx, dy));
  }

  function freeze() {
    stop();
    cancelAnimationFrame(paintFrame.current);
    paintFrame.current = 0;
    cameraRef.current = camera;
    return camera;
  }

  function zoomBy(factor: number) {
    const viewport = viewRef.current;
    const current = cameraRef.current;
    goTo(zoomAround(current, viewport, current.zoom * factor, centerOf(viewport)), 190);
  }

  function reveal(rect: WorldRect) {
    const current = cameraRef.current;
    const area = viewportRect(current, viewRef.current);
    if (rect.x >= area.x + 12 && rect.y >= area.y + 12 &&
      rect.x + rect.width <= area.x + area.width - 12 && rect.y + rect.height <= area.y + area.height - 12) return;
    goTo({ ...current, x: rect.x + rect.width / 2, y: rect.y + rect.height / 2 }, 0);
  }

  return {
    surface, view, camera, dragging, blockClick, cameraRef,
    pointerDown, pointerMove, pointerEnd, keyboardPan, zoomBy, reveal, goTo, freeze,
    reset: () => goTo(openingCamera(viewRef.current)),
    overview: () => goTo(fitCamera(overviewBounds, viewRef.current)),
    visit: (rect: WorldRect) => goTo(fitCamera(rect, viewRef.current)),
    locate: (point: Point, duration = 280) => goTo({ ...cameraRef.current, ...point }, duration),
  };
}

export type CanvasController = ReturnType<typeof useCamera>;
