import { useLayoutEffect, useRef, useState } from 'react';
import type { CSSProperties } from 'react';
import { Link } from 'react-router';
import { dossierDetails } from '../../../data/explorer';
import { publicAsset } from '../../publicAsset';
import { gsap } from 'gsap';
import type { Project, ProjectCover } from '../../../data/types';
import { ProjectMedia } from '../ProjectMedia';
import { ProjectDemoLink } from '../ProjectDemoLink';
import { LineIcon } from '../LineIcon';
import { PaperMaterial } from './PaperMaterial';
import type { exhibitPose } from './exhibitPose';

export type PickupOrigin = ReturnType<typeof exhibitPose> & {
  trigger: HTMLButtonElement;
};

interface ReadingSample { id: string; label: string; media: readonly ProjectCover[] }

interface Props {
  project: Project;
  number: string;
  samples: readonly ReadingSample[];
  origin: PickupOrigin;
  onExit: (trigger: HTMLButtonElement) => void;
}

export function ArchiveReading({ project, number, samples, origin, onExit }: Props) {
  const dialog = useRef<HTMLDialogElement>(null);
  const sheet = useRef<HTMLDivElement>(null);
  const flight = useRef<HTMLDivElement>(null);
  const dismiss = useRef(() => {});
  const closeControl = useRef<HTMLButtonElement>(null);
  const [activeSample, setActiveSample] = useState(0);
  const sample = samples[activeSample];
  const details = dossierDetails[project.slug];
  const [playVideo, setPlayVideo] = useState(false);
  const turn = (offset: number) => setActiveSample((index) => (index + offset + samples.length) % samples.length);

  useLayoutEffect(() => {
    const modal = dialog.current!;
    const panel = sheet.current!;
    const layer = flight.current!;
    const source = origin.trigger.closest<HTMLElement>('.project-exhibit');
    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    let closed = false;
    let resized = false;
    const viewport = { width: innerWidth, height: innerHeight };
    const close = () => {
      if (closed) return;
      closed = true;
      modal.close();
      onExit(origin.trigger);
    };

    modal.showModal();
    closeControl.current?.focus({ preventScroll: true });

    const context = gsap.context(() => {
      if (!source || motion.matches) {
        modal.dataset.settled = 'true';
        dismiss.current = close;
        return;
      }

      const clone = source.cloneNode(true) as HTMLElement;
      for (const element of [clone, ...clone.querySelectorAll('[id], [aria-labelledby], [data-exhibit-id]')]) {
        element.removeAttribute('id');
        element.removeAttribute('aria-labelledby');
        element.removeAttribute('data-exhibit-id');
      }
      clone.removeAttribute('data-selected');
      layer.append(clone);

      const from = origin.bounds;
      const to = panel.getBoundingClientRect();
      const { width, height } = origin;
      const x = from.left + from.width / 2 - width / 2;
      const y = from.top + from.height / 2 - height / 2;
      const timeline = gsap.timeline({
        onComplete: () => {
          modal.dataset.settled = 'true';
          if (document.activeElement === modal || document.activeElement === document.body) {
            closeControl.current?.focus({ preventScroll: true });
          }
        },
        onReverseComplete: close,
      });
      timeline.set(clone, { width, height, x, y, scale: origin.scale, rotation: origin.angle });
      timeline.fromTo(layer, { autoAlpha: 1 }, { autoAlpha: 0, duration: 0.22, ease: 'power1.inOut' }, 0.26);
      const image = panel.querySelector('.reading-media')?.getBoundingClientRect() ?? to;
      timeline.to(clone, {
        x: image.left + image.width / 2 - width / 2, y: image.top + image.height / 2 - height / 2,
        rotation: 0, scale: Math.min(image.width / width, (image.height || to.height) / height),
        duration: 0.48, ease: 'power3.inOut',
      }, 0);
      timeline.fromTo(panel, {
        opacity: 0, x: (from.left + from.width / 2 - to.left - to.width / 2) * 0.22,
        y: (from.top + from.height / 2 - to.top - to.height / 2) * 0.22,
        scale: 0.94, rotation: origin.angle * 0.25,
      }, { opacity: 1, x: 0, y: 0, scale: 1, rotation: 0, duration: 0.31, ease: 'power2.out' }, 0.17);
      const content = panel.querySelector('.reading-content');
      timeline.fromTo(content, { opacity: 0, x: -8 },
        { opacity: 1, x: 0, duration: 0.26, ease: 'power2.out' }, 0.30);
      dismiss.current = () => {
        if (resized || motion.matches || timeline.progress() === 0) {
          close();
          return;
        }
        modal.querySelector('video')?.pause();
        delete modal.dataset.settled;
        timeline.reverse();
      };
      function settle() {
        if (innerWidth === viewport.width && innerHeight === viewport.height && !motion.matches) return;
        if (timeline.reversed()) close();
        else timeline.progress(1).pause();
        resized = true;
      }
      window.addEventListener('resize', settle);
      motion.addEventListener('change', settle);
      return () => {
        window.removeEventListener('resize', settle);
        motion.removeEventListener('change', settle);
      };
    }, modal);

    return () => {
      context.revert();
      layer.replaceChildren();
      if (modal.open) modal.close();
    };
  }, [onExit, origin]);

  return (
    <dialog className="archive-reading" ref={dialog} aria-labelledby="reading-title"
      onCancel={(event) => { event.preventDefault(); dismiss.current(); }}>
      <div className="reading-sheet" ref={sheet} style={{ '--reading-ratio': details?.ratio ?? 1.5 } as CSSProperties}>
        <PaperMaterial edge="print-trim" />
        <div className="reading-scroll">
          <div className="reading-imprint">
            <span className="reading-imprint-id"><span lang="en">Project archive / {number}</span><span>{project.category}</span></span>
            <span className="reading-imprint-page">{String(activeSample + 1).padStart(2, '0')} / {String(samples.length).padStart(2, '0')}</span>
            <button className="reading-close ui-button" ref={closeControl} type="button" onClick={() => dismiss.current()}>
              <LineIcon name="close" /> 关闭档案 <kbd>Esc</kbd>
            </button>
          </div>
          <div className="reading-spread">
            <figure className="reading-figure">
              <div className="reading-media" id="reading-sample" data-sequence={sample.media.length > 1 || undefined}>
                {sample.media.map((cover) => <ProjectMedia key={cover.src} cover={cover} eager preview />)}
              </div>
              <figcaption className="reading-sample-index">
                  <p aria-live="polite" aria-atomic="true">
                    <span className="reading-sample-number">Fig. {String(activeSample + 1).padStart(2, '0')}</span>
                    {sample.label}
                  </p>
                  {samples.length > 1 && <div className="reading-sample-controls" role="group" aria-label="切换项目样张"
                    onKeyDown={(event) => {
                      if (event.altKey || event.ctrlKey || event.metaKey) return;
                      if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
                        event.preventDefault();
                        turn(event.key === 'ArrowLeft' ? -1 : 1);
                      }
                    }}>
                    <button type="button" className="ui-button ui-icon-button" aria-label="上一张样张" data-tooltip="上一张样张" aria-controls="reading-sample" onClick={() => turn(-1)}><LineIcon name="previous" /></button>
                    <button type="button" className="ui-button ui-icon-button" aria-label="下一张样张" data-tooltip="下一张样张" aria-controls="reading-sample" onClick={() => turn(1)}><LineIcon name="next" /></button>
                  </div>}
                </figcaption>
              {samples.length > 1 && <ol className="reading-sample-strip" aria-label="图版索引">
                {samples.map((entry, index) => <li key={entry.id}>
                  <button type="button" aria-label={`图版 ${index + 1}：${entry.label}`}
                    className="ui-button" aria-controls="reading-sample"
                    aria-current={index === activeSample ? 'true' : undefined}
                    onClick={() => setActiveSample(index)}>
                    <ProjectMedia cover={entry.media[0]} preview />
                    <span aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
                  </button>
                </li>)}
              </ol>}
            </figure>
            <div className="reading-content">
              <h2 id="reading-title">{project.title}</h2>
              {details?.name && <p className="reading-subtitle">{details.name}</p>}
              <p className="reading-summary">{project.summary}</p>
              <dl className="reading-metadata">
                <div><dt>设计领域</dt><dd>{project.category}</dd></div>
                {details && <div><dt>呈现形式</dt><dd>{details.format}</dd></div>}
              </dl>
              {project.video && <div className="reading-video">
                {playVideo
                  ? <video controls playsInline autoPlay src={publicAsset(project.video.src)} aria-label={project.video.caption} />
                  : <button type="button" className="ui-button" onClick={() => setPlayVideo(true)}>播放动画短片</button>}
              </div>}
              <div className="reading-actions">
                <Link className="reading-case ui-button ui-primary" to={`/projects/${project.slug}`}>
                  查看完整案例 <LineIcon name="next" />
                </Link>
                <ProjectDemoLink demo={project.demo} primary={false} />
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="canvas-world pickup-flight" ref={flight} inert aria-hidden="true" />
    </dialog>
  );
}
