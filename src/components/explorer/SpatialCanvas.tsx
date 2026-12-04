import { memo } from 'react';
import type { CSSProperties, MouseEvent, FocusEvent, KeyboardEvent, RefObject } from 'react';
import { exhibits, fragments, labRegion, previewMedia, overviewFragments } from '../../../data/explorer';
import type { WorldRect } from '../../../data/explorer';
import { projects } from '../../../data/projects';
import type { ProjectCover } from '../../../data/types';
import { ProjectMedia } from '../ProjectMedia';
import { ArchiveHeading } from './ArchiveHeading';
import { PaperMaterial } from './PaperMaterial';
import type { PaperEdge } from './PaperMaterial';
import { baseScale, clamp, zoomBand } from './camera';
import type { CanvasController } from './useCamera';

function placement(rect: WorldRect, angle: number, depth = 0): CSSProperties {
  return {
    '--paper-x': rect.x + 'px', '--paper-y': rect.y + 'px',
    '--paper-width': rect.width + 'px', '--paper-height': rect.height + 'px',
    '--paper-angle': angle + 'deg',
    '--paper-depth': depth,
  } as CSSProperties;
}

function ExhibitMedia({ media, eager = false }: { media: readonly ProjectCover[]; eager?: boolean }) {
  if (media.length === 1) {
    return <span className="exhibit-media"><ProjectMedia cover={media[0]} eager={eager} preview /></span>;
  }

  return (
    <span className="exhibit-media exhibit-sequence" style={{ gridTemplateColumns: `repeat(${media.length}, minmax(0, 1fr))` }}>
      {media.map((cover) => <span className="exhibit-frame" key={cover.src}><ProjectMedia cover={cover} eager={eager} preview /></span>)}
    </span>
  );
}

const fragmentEdges: Partial<Record<(typeof fragments)[number]['paper'], PaperEdge>> = {
  vellum: 'vellum-deckle',
  detail: 'study-curl',
  draft: 'draft-tear',
};

const PaperCollection = memo(function PaperCollection({ spatial, selected, related }: {
  spatial: boolean; selected: string | null; related?: string | null;
}) {
  return (
    <>
      {exhibits.map((item) => {
        const project = projects.find(({ slug }) => slug === item.slug);
        if (!project) return null;
        const preview = spatial ? previewMedia[item.slug] : undefined;
        const insets = spatial ? item.insetMedia ?? (item.variant === 'film-strip' ? preview?.slice(0, 2) : undefined) : undefined;

        const content = (
          <>
            <PaperMaterial edge="print-trim" />
            <ExhibitMedia media={item.media ?? [project.cover]} eager />
            {insets?.map((cover) => <span className="exhibit-inset" key={cover.src}><ProjectMedia cover={cover} preview /></span>)}
            <span className="exhibit-caption">
              {item.paper === 'proof' && <PaperMaterial edge="torn-slip" />}
              {item.paper === 'scene' && <PaperMaterial edge="folded-label" />}
              <span className="exhibit-number" aria-hidden="true">{item.number}</span>
              <span><strong id={item.id + '-title'}>{project.title}</strong><small>{project.category}</small></span>
            </span>
          </>
        );

        return (
          <article
            key={item.id} className="paper-item project-exhibit" data-paper={item.paper}
            data-variant={item.variant} data-exhibit-id={item.id} data-selected={selected === item.id}
            data-project-id={item.slug}
            data-preview={preview ? item.slug : undefined}
            data-opening-exhibit={item.opening === false ? undefined : ''}
            style={placement(item.rect, item.angle, item.depth)}
          >
            {preview && item.variant !== 'film-strip' && <span className="exhibit-preview" aria-hidden="true">
              {preview.map((cover) => <span className="exhibit-preview-print" key={cover.src}>
                <ProjectMedia cover={cover} preview />
              </span>)}
            </span>}
            {item.paper === 'specimen' && <PaperMaterial edge="print-trim" backing />}
            <button type="button" className="paper-face" aria-haspopup="dialog"
              aria-labelledby={item.id + '-title'} tabIndex={selected ? -1 : undefined}>{content}</button>
          </article>
        );
      })}
      {spatial && fragments.map((item) => (
        <figure
          key={item.id} className="paper-item archive-fragment" data-paper={item.paper} data-exhibit-id={item.id}
          data-overview={overviewFragments.has(item.id) || undefined} data-project-id={item.projectId} data-related={item.projectId === related}
          style={placement(item.rect, item.angle, item.depth)}
        >
          <div className="paper-face">
            {item.paper !== 'cutout' && <PaperMaterial edge={fragmentEdges[item.paper] ?? 'print-trim'} />}
            <ExhibitMedia media={item.media} />
            <figcaption className={item.paper === 'cutout' ? 'visually-hidden' : undefined}>
              {item.label}
              {item.source && <span className="fragment-source">{item.source}</span>}
            </figcaption>
          </div>
        </figure>
      ))}
    </>
  );
});

type Exhibit = (typeof exhibits)[number];

interface Props {
  spatial: boolean;
  headingRef: RefObject<HTMLHeadingElement | null>;
  controller: CanvasController;
  selected: string | null;
  related: string | null;
  onHover: (projectId: string | null) => void;
  onKeyboardFocus: (projectId: string | null) => void;
  onSelect: (item: Exhibit, trigger: HTMLButtonElement) => void;
  onReveal: (rect: WorldRect) => void;
  onKeyboard: (event: KeyboardEvent<HTMLElement>) => void;
}

export function SpatialCanvas({ spatial, headingRef, controller, selected, related, onHover, onKeyboardFocus, onSelect, onReveal, onKeyboard }: Props) {
  const { camera, view, dragging, surface } = controller;

  function projectItem(target: EventTarget | null) {
    return target instanceof HTMLElement
      ? exhibits.find((item) => item.id === target.closest('.project-exhibit')?.getAttribute('data-exhibit-id'))
      : undefined;
  }

  function activate(event: MouseEvent<HTMLElement>) {
    if (spatial && controller.blockClick.current && event.detail > 0) {
      event.preventDefault();
      return;
    }
    const item = projectItem(event.target);
    const trigger = event.target instanceof HTMLElement ? event.target.closest('button') : null;
    if (item && trigger) onSelect(item, trigger);
  }

  function reveal(event: FocusEvent<HTMLElement>) {
    if (!(event.target instanceof HTMLElement) || !event.target.matches(':focus-visible')) return;
    const item = projectItem(event.target);
    if (item) {
      onReveal(item.rect);
      onKeyboardFocus(item.slug);
    }
  }

  if (!spatial) {
    return <section className="contact-sheet" aria-labelledby="archive-title" onClick={activate}>
      <PaperCollection spatial={false} selected={selected} />
    </section>;
  }

  const scale = baseScale(view) * camera.zoom;
  return (
    <section
      className="spatial-canvas" aria-labelledby="archive-title" aria-describedby="canvas-keys"
      ref={surface} tabIndex={0} data-dragging={dragging} data-focusing={!!selected}
      data-scale={zoomBand(camera.zoom)} style={{
        '--archive-context': clamp((camera.zoom - 0.74) / 0.18, 0, 1),
        '--archive-detail': clamp((camera.zoom - 1.38) / 0.22, 0, 1),
      } as CSSProperties}
      onClick={activate} onFocus={reveal} onKeyDown={onKeyboard}
      onBlur={() => onKeyboardFocus(null)}
      onPointerOver={(event) => {
        if (event.pointerType !== 'touch') onHover(projectItem(event.target)?.slug ?? null);
      }}
      onPointerDown={controller.pointerDown} onPointerMove={controller.pointerMove}
      onPointerUp={controller.pointerEnd} onPointerCancel={(event) => controller.pointerEnd(event, true)}
      onLostPointerCapture={(event) => controller.pointerEnd(event, true)}
      onPointerLeave={(event) => {
        onHover(null);
        if (!event.currentTarget.hasPointerCapture(event.pointerId)) controller.pointerEnd(event, true);
      }}
      onDragStart={(event) => event.preventDefault()}
    >
      <div className="canvas-world" style={{
        transform: `translate3d(${view.width / 2 - camera.x * scale}px, ${view.height / 2 - camera.y * scale}px, 0) scale(${scale})`,
      }}>
        <ArchiveHeading headingRef={headingRef} spatial />
        <PaperCollection spatial selected={selected} related={related} />
        <span className="canvas-lab-title" aria-hidden="true"
          style={{ left: labRegion.anchor.x, top: labRegion.anchor.y - 30 }}>{labRegion.title}</span>
      </div>
    </section>
  );
}
