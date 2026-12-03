import { useId, useLayoutEffect, useRef, useState } from 'react';
import type { CaseVisual, WalkthroughStep } from '../../../data/types';
import { LineIcon } from '../LineIcon';
import { CaseImage } from './CaseImage';

export function InteractionWalkthrough({ steps, onExpand }: {
  steps: readonly WalkthroughStep[];
  onExpand: (visual: CaseVisual) => void;
}) {
  const [active, setActive] = useState(0);
  const panelId = useId();
  const rail = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    const controls = rail.current;
    const selected = controls?.querySelector('button[aria-pressed=true]');
    if (!controls || !selected) return;
    const bounds = controls.getBoundingClientRect();
    const choice = selected.getBoundingClientRect();
    if (choice.right > bounds.right) controls.scrollLeft += choice.right - bounds.right;
    else if (choice.left < bounds.left) controls.scrollLeft -= bounds.left - choice.left;
  }, [active]);
  const step = steps[active];
  if (!step) return null;

  function change(index: number) {
    setActive(Math.max(0, Math.min(steps.length - 1, index)));
  }

  return (
    <div className="editorial-walkthrough">
      <div className="editorial-step-list" ref={rail} role="group" aria-label="选择任务步骤">
        {steps.map(({ title }, index) => <button type="button" key={title} className="ui-button editorial-step"
          aria-pressed={index === active} aria-controls={panelId} onClick={() => change(index)}>
          <span>{String(index + 1).padStart(2, '0')}</span>{title}<LineIcon name="next" />
        </button>)}
      </div>
      <div className="editorial-step-panel" id={panelId}>
        <div className="editorial-step-description" key={active}>
          <p className="editorial-kicker" lang="en">Task {String(active + 1).padStart(2, '0')} / {String(steps.length).padStart(2, '0')}</p>
          <h3>{step.title}</h3>
          <p>{step.task}</p>
          <p className="editorial-step-decision">{step.decision}</p>
        </div>
        <div className="editorial-step-visuals" key={'visual-' + active}
          data-mixed={step.visuals.some(({ size }) => !!size && size[0] / size[1] > 0.7)}
          data-single={step.visuals.length === 1}>
          {step.visuals.map((visual) => <CaseImage key={visual.cover.src} visual={visual} onExpand={onExpand} eager />)}
        </div>
        <div className="editorial-step-paging" role="group" aria-label="上一步或下一步">
          <button type="button" className="ui-button" onClick={() => change(active - 1)} disabled={active === 0}><LineIcon name="previous" /> 上一步</button>
          <span role="status">{active + 1} / {steps.length}</span>
          <button type="button" className="ui-button" onClick={() => change(active + 1)} disabled={active === steps.length - 1}>下一步 <LineIcon name="next" /></button>
        </div>
      </div>
    </div>
  );
}
