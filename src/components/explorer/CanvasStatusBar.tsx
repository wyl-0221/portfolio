import { Link } from 'react-router';
import { memo, useRef } from 'react';
import type { MouseEvent, PointerEvent } from 'react';
import { archiveRegion, archiveRegions, labRegion, paperItems, worldBounds } from '../../../data/explorer';
import type { WorldRect } from '../../../data/explorer';
import { projects } from '../../../data/projects';
import { clamp, maxZoom, minZoom, viewportRect, zoomBand } from './camera';
import type { Point } from './camera';
import type { CanvasController } from './useCamera';
import { LineIcon } from '../LineIcon';

function mapStyle(rect: WorldRect) {
  return {
    left: `${(rect.x - worldBounds.x) / worldBounds.width * 100}%`,
    top: `${(rect.y - worldBounds.y) / worldBounds.height * 100}%`,
    width: `${rect.width / worldBounds.width * 100}%`,
    height: `${rect.height / worldBounds.height * 100}%`,
  };
}

const mapMarkers = paperItems.map((item) => {
  const { x, y, width, height } = item.rect;
  const angle = item.angle * Math.PI / 180;
  const w = Math.abs(Math.cos(angle)) * width + Math.abs(Math.sin(angle)) * height;
  const h = Math.abs(Math.sin(angle)) * width + Math.abs(Math.cos(angle)) * height;
  return {
    id: item.id, paper: item.paper, projectId: 'slug' in item ? item.slug : item.projectId,
    style: mapStyle({ x: x + (width - w) / 2, y: y + (height - h) / 2, width: w, height: h }),
  };
});

const MapMarkers = memo(function MapMarkers({ projectId }: { projectId: string | null }) {
  return mapMarkers.map((item) => <span key={item.id} className="map-paper" data-paper={item.paper}
    data-map-id={item.id} data-highlighted={item.projectId === projectId || undefined} style={item.style} />);
});

function CanvasMiniMap({ controller, projectId }: { controller: CanvasController; projectId: string | null }) {
  const viewBox = useRef<HTMLSpanElement>(null);
  const gesture = useRef<{ id: number; x: number; y: number; center: Point } | null>(null);
  const dragged = useRef(false);

  function locate(event: MouseEvent<HTMLButtonElement>) {
    if (event.detail === 0) {
      controller.overview();
      return;
    }
    if (dragged.current) return;

    const button = event.currentTarget;
    const { left, top } = button.getBoundingClientRect();
    controller.locate({
      x: worldBounds.x + clamp((event.clientX - left - button.clientLeft) / button.clientWidth, 0, 1) * worldBounds.width,
      y: worldBounds.y + clamp((event.clientY - top - button.clientTop) / button.clientHeight, 0, 1) * worldBounds.height,
    });
  }

  function start(event: PointerEvent<HTMLButtonElement>) {
    if (!event.isPrimary || event.button !== 0) return;
    dragged.current = false;
    const rect = viewBox.current?.getBoundingClientRect();
    if (rect && event.clientX >= rect.left && event.clientX <= rect.right &&
      event.clientY >= rect.top && event.clientY <= rect.bottom) {
      gesture.current = { id: event.pointerId, x: event.clientX, y: event.clientY, center: controller.freeze() };
      event.currentTarget.setPointerCapture(event.pointerId);
    }
  }

  function move(event: PointerEvent<HTMLButtonElement>) {
    const start = gesture.current;
    if (!start || start.id !== event.pointerId) return;
    const dx = event.clientX - start.x;
    const dy = event.clientY - start.y;
    if (!dragged.current && Math.hypot(dx, dy) < 4) return;
    dragged.current = true;
    const { clientWidth, clientHeight } = event.currentTarget;
    controller.locate({
      x: start.center.x + dx / clientWidth * worldBounds.width,
      y: start.center.y + dy / clientHeight * worldBounds.height,
    }, 0);
  }

  function end(event: PointerEvent<HTMLButtonElement>) {
    if (gesture.current?.id === event.pointerId) gesture.current = null;
  }

  const current = viewportRect(controller.camera, controller.view);
  return (
    <div className="canvas-map-group" data-tooltip="小地图 · 点击或拖动定位">
      <button type="button" className="canvas-minimap" aria-label="画布小地图，点击定位或拖动视口，键盘激活时查看总览" onClick={locate}
        onPointerDown={start} onPointerMove={move} onPointerUp={end} onPointerCancel={end} onLostPointerCapture={end}>
        <MapMarkers projectId={projectId} />
        <span ref={viewBox} className="map-viewport" style={mapStyle(current)} />
      </button>
    </div>
  );
}

const bandLabels = { overview: '总览', explore: '探索', detail: '细节' };

function RegionPicker({ controller }: { controller: CanvasController }) {
  return (
    <details className="canvas-regions" onKeyDown={(event) => {
      if (event.key !== 'Escape' || !event.currentTarget.open) return;
      event.currentTarget.open = false;
      event.currentTarget.querySelector('summary')?.focus();
    }}>
      <summary className="ui-button ui-icon-button" aria-label="项目分区" data-tooltip="项目分区"><LineIcon name="index" /></summary>
      <ul>
        {archiveRegions.map((region) => (
          <li key={region.id}>
            <button type="button" className="ui-button" onClick={(event) => {
              const details = event.currentTarget.closest('details');
              if (details) {
                details.open = false;
                details.querySelector('summary')?.focus();
              }
              controller.visit(archiveRegion(region));
            }}>
              <span className="canvas-region-number" aria-hidden="true">{region.number}</span>
              {projects.find(({ slug }) => slug === region.id)?.title ?? labRegion.title}
            </button>
          </li>
        ))}
      </ul>
    </details>
  );
}

export function CanvasStatusBar({ controller, spatial, reset, projectId }: {
  controller: CanvasController;
  spatial: boolean;
  reset: () => void;
  projectId: string | null;
}) {
  const { zoom } = controller.camera;
  return (
    <footer className="canvas-status">
      {spatial && (
        <p id="canvas-keys" className="canvas-guide">
          <LineIcon name="move" />
          <span className="canvas-guide-pointer">拖动探索 <span>·</span> 滚轮缩放</span>
          <span className="canvas-guide-touch">拖动探索 <span>·</span> 双指缩放</span>
          <span className="visually-hidden">。键盘方向键平移，加减号缩放，Home 或数字零重置。</span>
        </p>
      )}
      <Link className="canvas-index ui-link" to="/index"><LineIcon name="grid" /> 作品索引</Link>
      {spatial && (
        <div className="canvas-tools">
          <div className="canvas-buttons" role="group" aria-label="画布定位">
            <RegionPicker controller={controller} />
            <button type="button" className="ui-button ui-icon-button" onClick={controller.overview} aria-label="全局总览" data-tooltip="全局总览"><LineIcon name="overview" /></button>
            <button type="button" className="ui-button ui-icon-button canvas-reset" aria-label="重置视图" data-tooltip="重置视图 · Home" onClick={reset}><LineIcon name="reset" /></button>
          </div>
          <div className="canvas-buttons" role="group" aria-label="画布缩放">
            <button type="button" className="ui-button ui-icon-button" aria-label="缩小" data-tooltip="缩小" disabled={zoom <= minZoom + 0.001} onClick={() => controller.zoomBy(1 / 1.2)}><LineIcon name="minus" /></button>
            <output className="canvas-zoom" aria-label="缩放比例" aria-live="off">{Math.round(zoom * 100)}% <span>{bandLabels[zoomBand(zoom)]}</span></output>
            <button type="button" className="ui-button ui-icon-button" aria-label="放大" data-tooltip="放大" disabled={zoom >= maxZoom - 0.001} onClick={() => controller.zoomBy(1.2)}><LineIcon name="plus" /></button>
          </div>
          <CanvasMiniMap controller={controller} projectId={projectId} />
        </div>
      )}
    </footer>
  );
}
