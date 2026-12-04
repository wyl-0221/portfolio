import { useLayoutEffect, useRef } from 'react';
import type { CaseVisual } from '../../../data/types';
import { ProjectMedia } from '../ProjectMedia';
import { LineIcon } from '../LineIcon';

export function CaseImage({ visual, onExpand, eager = false }: {
  visual: CaseVisual; onExpand: (visual: CaseVisual) => void; eager?: boolean;
}) {
  if (visual.cover.status !== 'ready') return null;
  return (
    <figure className="case-image" data-format={visual.size && visual.size[0] > visual.size[1] ? 'horizontal' : undefined}>
      <button type="button" onClick={() => onExpand(visual)} aria-label={`放大查看：${visual.caption}`}>
        <ProjectMedia cover={visual.cover} size={visual.size} eager={eager} preview />
        <span aria-hidden="true"><LineIcon name="expand" /> 放大</span>
      </button>
      <figcaption>{visual.caption}</figcaption>
    </figure>
  );
}

export function ImageDialog({ visual, onClose }: { visual: CaseVisual; onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  useLayoutEffect(() => {
    const element = dialog.current;
    if (!element) return;
    const trigger = document.activeElement as HTMLElement | null;
    element.showModal();
    return () => {
      element.close();
      if (trigger?.isConnected) trigger.focus({ preventScroll: true });
    };
  }, []);
  return (
    <dialog className="case-image-dialog" ref={dialog} data-detail={visual.detail} data-format={visual.size && visual.size[0] > visual.size[1] ? 'horizontal' : undefined} aria-labelledby="enlarged-title"
      onCancel={(event) => { event.preventDefault(); onClose(); }}>
      <header><p id="enlarged-title">{visual.caption}</p><button className="ui-button" type="button" autoFocus onClick={onClose}><LineIcon name="close" /> 关闭</button></header>
      <ProjectMedia cover={visual.cover} size={visual.size} eager />
    </dialog>
  );
}
