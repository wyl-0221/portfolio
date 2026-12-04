import { useId, useState } from 'react';
import type { CaseVisual, WalkthroughStep } from '../../../data/types';
import { CaseImage } from './CaseImage';

export function InteractionWalkthrough({ steps, onExpand }: {
  steps: readonly WalkthroughStep[];
  onExpand: (visual: CaseVisual) => void;
}) {
  const [active, setActive] = useState(0);
  const panelId = useId();
  const step = steps[active];
  if (!step) return null;

  return (
    <div className="roam-walkthrough">
      <div className="roam-step-controls">
        <label>任务步骤 <select value={active} onChange={(event) => setActive(Number(event.target.value))} aria-controls={panelId}>
          {steps.map(({ title }, index) => <option value={index} key={title}>{index + 1}. {title}</option>)}
        </select></label>
        <div className="roam-step-paging" role="group" aria-label="翻阅交互步骤">
          <button type="button" onClick={() => setActive(active - 1)} disabled={active === 0}>上一步</button>
          <span role="status">{active + 1} / {steps.length}</span>
          <button type="button" onClick={() => setActive(active + 1)} disabled={active === steps.length - 1}>下一步</button>
        </div>
      </div>
      <div id={panelId}>
        <p>{step.task}{step.decision}</p>
        <div className="roam-image-pair roam-step-images">
          {step.visuals.map((visual) => <CaseImage key={visual.cover.src} visual={visual} onExpand={onExpand} eager />)}
        </div>
      </div>
    </div>
  );
}
