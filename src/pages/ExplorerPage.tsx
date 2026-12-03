import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import type { KeyboardEvent } from 'react';
import { archiveSamples, exhibits } from '../../data/explorer';
import type { WorldRect } from '../../data/explorer';
import { projects } from '../../data/projects';
import { ArchiveIntro } from '../components/explorer/ArchiveIntro';
import { ArchiveHeading } from '../components/explorer/ArchiveHeading';
import { ArchiveReading } from '../components/explorer/ArchiveReading';
import type { PickupOrigin } from '../components/explorer/ArchiveReading';
import { hasSeenArchiveIntro, introMotionQuery, markArchiveIntroSeen } from '../components/explorer/archiveIntroState';
import { CanvasStatusBar } from '../components/explorer/CanvasStatusBar';
import { SpatialCanvas } from '../components/explorer/SpatialCanvas';
import { useCamera } from '../components/explorer/useCamera';
import type { Camera } from '../components/explorer/camera';
import { exhibitPose } from '../components/explorer/exhibitPose';
import { PageMetadata } from '../components/PageMetadata';

const compactQuery = '(width < 56rem)';
type Exhibit = (typeof exhibits)[number];
type Focus = { item: Exhibit; origin: PickupOrigin };
type ExplorerMode = 'spatial' | 'sheet';
let savedMode: ExplorerMode | undefined;

export function ExplorerPage() {
  const [compact, setCompact] = useState(() => matchMedia(compactQuery).matches);
  const [mode, setMode] = useState<ExplorerMode | undefined>(() => savedMode);
  const [introActive, setIntroActive] = useState(() => !hasSeenArchiveIntro() && !matchMedia(introMotionQuery).matches);
  const stage = useRef<HTMLDivElement>(null);
  const archiveTitle = useRef<HTMLHeadingElement>(null);
  const enteredWithIntro = useRef(introActive);
  const finishIntro = useCallback(() => setIntroActive(false), []);

  useEffect(markArchiveIntroSeen, []);

  useLayoutEffect(() => {
    if (introActive || !enteredWithIntro.current) return;
    enteredWithIntro.current = false;
    archiveTitle.current?.focus({ preventScroll: true });
  }, [introActive]);

  const [focus, setFocus] = useState<Focus | null>(null);
  const [hovered, setHovered] = useState<string | null>(null);
  const [keyboardFocus, setKeyboardFocus] = useState<string | null>(null);
  const returnCamera = useRef<Camera | null>(null);
  const quietRestore = useRef(false);
  const restoreTrigger = useRef<HTMLButtonElement | null>(null);
  const spatial = mode ? mode === 'spatial' : !compact;
  const controller = useCamera(spatial);

  useEffect(() => {
    const media = matchMedia(compactQuery);
    const sync = () => setCompact(media.matches);
    media.addEventListener('change', sync);
    return () => media.removeEventListener('change', sync);
  }, []);

  function select(item: Exhibit, trigger: HTMLButtonElement) {
    const paper = trigger.closest<HTMLElement>('.project-exhibit');
    if (focus || !paper) return;
    if (spatial) returnCamera.current = controller.freeze();
    setFocus({ item, origin: { trigger, ...exhibitPose(paper) } });
  }

  const exitFocus = useCallback((trigger: HTMLButtonElement) => {
    restoreTrigger.current = trigger;
    setFocus(null);
  }, []);

  useLayoutEffect(() => {
    const trigger = restoreTrigger.current;
    if (focus || !trigger) return;
    restoreTrigger.current = null;
    if (returnCamera.current) {
      controller.goTo(returnCamera.current, 0);
      returnCamera.current = null;
    }
    quietRestore.current = true;
    (trigger.isConnected ? trigger : archiveTitle.current)?.focus({ preventScroll: true });
    quietRestore.current = false;
  });

  function reset() {
    controller.reset();
  }

  function switchMode() {
    setHovered(null);
    setKeyboardFocus(null);
    savedMode = spatial ? 'sheet' : 'spatial';
    setMode(savedMode);
  }

  function keyboard(event: KeyboardEvent<HTMLElement>) {
    if (event.target !== event.currentTarget || event.metaKey || event.ctrlKey || event.altKey) return;
    switch (event.key) {
      case 'ArrowLeft': controller.keyboardPan(-80, 0); break;
      case 'ArrowRight': controller.keyboardPan(80, 0); break;
      case 'ArrowUp': controller.keyboardPan(0, -80); break;
      case 'ArrowDown': controller.keyboardPan(0, 80); break;
      case '+': case '=': controller.zoomBy(1.2); break;
      case '-': controller.zoomBy(1 / 1.2); break;
      case 'Home': case '0': reset(); break;
      default: return;
    }
    event.preventDefault();
  }

  function reveal(rect: WorldRect) {
    if (!quietRestore.current && !focus) controller.reveal(rect);
  }

  const project = focus && projects.find(({ slug }) => focus.item.slug === slug);
  const related = spatial && !controller.dragging && !focus ? hovered ?? keyboardFocus : null;
  return (
    <>
      <PageMetadata />
      <div className="atlas-workbench" ref={stage} inert={introActive} data-intro-active={introActive || undefined} data-mode={spatial ? 'spatial' : 'sheet'}>
        <div className="archive-masthead">
          {!spatial && <ArchiveHeading headingRef={archiveTitle} />}
          <button type="button" className="archive-switch ui-button" onClick={switchMode}>{spatial ? '样张目录' : '空间探索'}</button>
        </div>
        <SpatialCanvas spatial={spatial} headingRef={archiveTitle} controller={controller} selected={focus?.item.id ?? null}
          related={related} onHover={setHovered} onKeyboardFocus={setKeyboardFocus}
          onSelect={select} onReveal={reveal} onKeyboard={keyboard} />
        <CanvasStatusBar controller={controller} spatial={spatial} reset={reset} projectId={focus?.item.slug ?? related} />
      </div>
      {focus && project && <ArchiveReading project={project} origin={focus.origin}
        number={focus.item.number} samples={archiveSamples(focus.item, project)} onExit={exitFocus} />}
      {introActive && <ArchiveIntro stage={stage} spatial={spatial} onComplete={finishIntro} />}
    </>
  );
}
