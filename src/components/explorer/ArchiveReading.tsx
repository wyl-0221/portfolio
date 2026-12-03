import { useLayoutEffect, useRef, useState } from 'react';
import { Link } from 'react-router';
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
      timeline.to(clone, {
        x: to.left + to.width / 2 - width / 2, y: to.top + to.height / 2 - height / 2,
        rotation: 0, scale: Math.min(to.width / width, to.height / height),
        duration: 0.48, ease: 'power3.inOut',
      }, 0);
      timeline.fromTo(panel, {
        autoAlpha: 0, x: (from.left + from.width / 2 - to.left - to.width / 2) * 0.22,
        y: (from.top + from.height / 2 - to.top - to.height / 2) * 0.22,
        scale: 0.94, rotation: origin.angle * 0.25,
      }, { autoAlpha: 1, x: 0, y: 0, scale: 1, rotation: 0, duration: 0.31, ease: 'power2.out' }, 0.17);
      const content = panel.querySelector('.reading-content');
      timeline.fromTo(content, { opacity: 0, x: -8 },
        { opacity: 1, x: 0, duration: 0.26, ease: 'power2.out' }, 0.30);
      dismiss.current = () => {
        if (resized || motion.matches || timeline.progress() === 0) {
          close();
          return;
        }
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
      <div className="reading-sheet" ref={sheet}>
        <PaperMaterial edge="print-trim" />
        <div className="reading-scroll">
          <div className="reading-imprint">
            <span lang="en">Project archive / {number}</span>
            <button className="reading-close ui-button" ref={closeControl} type="button" onClick={() => dismiss.current()}>
              <LineIcon name="close" /> 关闭档案 <kbd>Esc</kbd>
            </button>
          </div>
          <div className="reading-spread">
            <figure className="reading-figure">
              <div className="reading-media" id="reading-sample" data-sequence={sample.media.length > 1 || undefined}>
                {sample.media.map((cover) => <ProjectMedia key={cover.src} cover={cover} eager />)}
              </div>
              {samples.length > 1 && (
                <figcaption className="reading-sample-index">
                  <p aria-live="polite" aria-atomic="true">
                    <span className="reading-sample-number">{String(activeSample + 1).padStart(2, '0')} / {String(samples.length).padStart(2, '0')}</span>
                    {sample.label}
                  </p>
                  <div className="reading-sample-controls" role="group" aria-label="切换项目样张"
                    onKeyDown={(event) => {
                      if (event.altKey || event.ctrlKey || event.metaKey) return;
                      if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
                        event.preventDefault();
                        turn(event.key === 'ArrowLeft' ? -1 : 1);
                      }
                    }}>
                    <button type="button" className="ui-button ui-icon-button" aria-label="上一张样张" data-tooltip="上一张样张" aria-controls="reading-sample" onClick={() => turn(-1)}><LineIcon name="previous" /></button>
                    <button type="button" className="ui-button ui-icon-button" aria-label="下一张样张" data-tooltip="下一张样张" aria-controls="reading-sample" onClick={() => turn(1)}><LineIcon name="next" /></button>
                  </div>
                </figcaption>
              )}
            </figure>
            <div className="reading-content">
              <p className="reading-category">{project.category}</p>
              <h2 id="reading-title">{project.title}</h2>
              <p className="reading-summary">{project.summary}</p>
              <div className="reading-actions">
                <ProjectDemoLink demo={project.demo} />
                <Link className="reading-case ui-link" to={`/projects/${project.slug}`}>查看完整案例</Link>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="canvas-world pickup-flight" ref={flight} inert aria-hidden="true" />
    </dialog>
  );
}
