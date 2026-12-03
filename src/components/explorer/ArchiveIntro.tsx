import { useLayoutEffect, useRef } from 'react';
import type { RefObject } from 'react';
import { gsap } from 'gsap';
import { archiveEdition as edition } from '../../../data/explorer';
import { profile } from '../../../data/profile';
import { introMotionQuery } from './archiveIntroState';
import { exhibitPose } from './exhibitPose';

function sheetFlight(source: HTMLElement, layer: HTMLElement) {
  const { bounds, width, height, scale, angle } = exhibitPose(source);
  const clone = source.cloneNode(true) as HTMLElement;

  clone.removeAttribute('data-exhibit-id');
  clone.dataset.introSheet = source.dataset.exhibitId;
  for (const element of clone.querySelectorAll('[id], [aria-labelledby], [href]')) {
    element.removeAttribute('id');
    element.removeAttribute('aria-labelledby');
    element.removeAttribute('href');
  }
  for (const image of clone.querySelectorAll('img')) image.alt = '';

  layer.append(clone);
  return {
    clone, source, scale, angle, width, height,
    centerX: bounds.left + bounds.width / 2,
    centerY: bounds.top + bounds.height / 2,
  };
}

function composeTimeline(root: HTMLElement, stage: HTMLElement, layer: HTMLElement, zone: DOMRect, onDone: () => void) {
  const papers = Array.from(stage.querySelectorAll<HTMLElement>('[data-opening-exhibit]'),
    (source) => sheetFlight(source, layer));
  const cx = zone.left + zone.width / 2;
  const cy = zone.top + zone.height / 2;
  const navigation = stage.closest('.explorer-frame')?.querySelector('.site-header');
  const chrome = [navigation, stage.querySelector('.archive-masthead'), stage.querySelector('.canvas-status')]
    .filter((element): element is Element => !!element);
  const desk = stage.querySelector('.spatial-canvas, .contact-sheet');
  const fold = root.querySelector('.intro-fold');
  const front = root.querySelector('.intro-pocket');
  const folder = root.querySelectorAll('.intro-envelope-piece');
  const backdrop = root.querySelector('.intro-backdrop');
  if (!desk || !fold || !front || !backdrop || !papers.length) return false;

  const desktop = layer.classList.contains('canvas-world');
  const boardHeight = zone.height;
  const poses = [
    { x: 0.11, y: -0.50, turn: 5, size: 0.36 },
    { x: -0.27, y: -0.33, turn: -13, size: 0.31 },
    { x: -0.05, y: -0.19, turn: -5, size: 0.31 },
    { x: 0.28, y: -0.28, turn: 13, size: 0.27 },
  ];

  const line = gsap.timeline({ onComplete: onDone, defaults: { ease: 'power2.inOut' } });
  line.fromTo(folder, { y: 12, opacity: 0, scale: 0.98 },
    { y: 0, opacity: 1, scale: 1, duration: 0.35, ease: 'power2.out' }, 0);
  line.to(fold, { rotationX: -171, duration: 0.66, ease: 'power2.inOut' }, 0.32);
  line.to(front, { y: 12, duration: 0.45, ease: 'power2.out' }, 0.72);
  line.to(folder, { y: 35, opacity: 0, duration: 0.50, ease: 'power2.in' }, 1.38);
  line.fromTo(desk, { scale: 1.06 }, { scale: 1, duration: 0.87, ease: 'power2.out' }, 1.23);
  line.to(backdrop, { clipPath: 'inset(0% 0% 100% 0%)', duration: 0.73, ease: 'power2.inOut' }, 1.28);
  line.fromTo(chrome, { y: 6, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.37, stagger: 0.035, ease: 'power2.out' }, 1.96);

  papers.forEach(({ clone, source, width, height, centerX, centerY, scale, angle }, index) => {
    const pose = poses[index % poses.length];
    const tucked = Math.min(zone.width * 0.29 / width, boardHeight * 0.28 / height);
    const lifted = Math.min(zone.width * pose.size / width, boardHeight * 0.51 / height);
    const start = 0.63 + index * 0.075;
    const release = 1.15 + index * 0.095;
    const to = (x: number, y: number) => ({ x: x - width / 2, y: y - height / 2 });

    gsap.set(clone, { width, height, ...to(cx + 5, cy + boardHeight * 0.23), scale: tucked, rotation: -3 + index * 2, opacity: 0 });
    line.set(clone, { opacity: 1 }, start);
    line.to(clone, { ...to(cx + zone.width * pose.x, cy + boardHeight * pose.y),
      rotation: pose.turn, scale: lifted, duration: 0.47, ease: 'power2.out' }, start);
    if (index === 0) {
      // Once the flap tilts back, the leading sheet sits between the flap and the pocket.
      line.set(clone, { zIndex: 5 }, 0.70);
      line.set(front, { zIndex: 6 }, 0.70);
      line.set(front, { clearProps: 'zIndex' }, release);
    }
    line.set(clone, { zIndex: index + 5 }, release);
    line.to(clone, { ...to(centerX, centerY), scale, rotation: desktop ? angle : 0,
      duration: 0.87, ease: 'power3.inOut' }, release);
    // Swap both copies on the same frame after the desk and the last sheet have settled.
    line.set(source, { visibility: 'visible' }, 2.34);
    line.set(clone, { visibility: 'hidden' }, 2.34);
  });

  return true;
}

interface Props {
  stage: RefObject<HTMLDivElement | null>;
  spatial: boolean;
  onComplete: () => void;
}

export function ArchiveIntro({ stage, spatial, onComplete }: Props) {
  const root = useRef<HTMLDivElement>(null);
  const layer = useRef<HTMLDivElement>(null);
  const envelope = useRef<HTMLDivElement>(null);
  const skip = useRef<HTMLButtonElement>(null);

  useLayoutEffect(() => {
    if (!root.current || !stage.current || !layer.current || !envelope.current) return;
    const overlay = root.current;
    const desk = stage.current;
    const flight = layer.current;
    const folder = envelope.current;
    const media = matchMedia(introMotionQuery);
    let context: ReturnType<typeof gsap.context> | undefined;
    let frame = requestAnimationFrame(() => {
      frame = requestAnimationFrame(() => {
        // The canvas first measures its actual viewport. Capture destinations after that paint.
        context = gsap.context(() => {
          if (!composeTimeline(overlay, desk, flight, folder.getBoundingClientRect(), onComplete)) onComplete();
        }, overlay);
      });
    });
    const finishForMotion = () => { if (media.matches) onComplete(); };
    const preventScroll = (event: WheelEvent) => { if (!event.ctrlKey && !event.metaKey) event.preventDefault(); };
    overlay.addEventListener('wheel', preventScroll, { passive: false });
    media.addEventListener('change', finishForMotion);
    const initialWidth = overlay.clientWidth;
    const initialHeight = overlay.clientHeight;
    const finishForResize = () => {
      if (overlay.clientWidth !== initialWidth || overlay.clientHeight !== initialHeight) onComplete();
    };
    window.addEventListener('resize', finishForResize);
    skip.current?.focus({ preventScroll: true });

    return () => {
      cancelAnimationFrame(frame);
      context?.revert();
      flight.replaceChildren();
      overlay.removeEventListener('wheel', preventScroll);
      media.removeEventListener('change', finishForMotion);
      window.removeEventListener('resize', finishForResize);
    };
  }, [onComplete, stage]);

  return (
    <div className="archive-intro" ref={root} role="dialog" aria-modal="true" aria-label="展开作品档案"
      onKeyDown={(event) => {
        if (event.key === 'Escape') onComplete();
        if (event.key === 'Tab') {
          event.preventDefault();
          skip.current?.focus();
        }
      }}>
      <div className="intro-backdrop" aria-hidden="true" />
      <div className="intro-envelope" ref={envelope} aria-hidden="true">
        <div className="intro-envelope-piece intro-envelope-back" />
        <div className="intro-envelope-piece intro-envelope-hinge"><div className="intro-fold" /></div>
        <div className="intro-envelope-piece intro-pocket">
          <div className="intro-imprint" lang="en"><span>Design Archive</span><span>{edition.year}</span></div>
          <div className="intro-cover-title">
            <p lang="en">Selected<br />Works</p>
            <span>{profile.name}</span>
          </div>
          <div className="intro-cover-index" lang="en"><span>Unfold the Archive</span><span>{edition.number}</span></div>
        </div>
      </div>
      <div className={spatial ? 'canvas-world intro-flight' : 'contact-sheet intro-flight'} ref={layer} inert aria-hidden="true" />
      <button className="intro-skip ui-button" type="button" ref={skip} onClick={onComplete}>跳过开屏</button>
    </div>
  );
}
