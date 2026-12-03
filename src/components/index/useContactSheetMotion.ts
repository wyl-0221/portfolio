import { useLayoutEffect, useRef } from 'react';

const positions = (list: HTMLUListElement) => new Map(Array.from(list.children, (child) => {
  const item = child as HTMLElement;
  return [item.dataset.entry, { item, bounds: item.getBoundingClientRect() }] as const;
}));

export function useContactSheetMotion(layoutKey: string) {
  const list = useRef<HTMLUListElement>(null);
  const oldPositions = useRef<ReturnType<typeof positions>>(null);
  const animations = useRef<Animation[]>([]);

  function capture(nextSlugs: ReadonlySet<string>) {
    const sheet = list.current;
    if (!sheet || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    oldPositions.current = positions(sheet);
    for (const running of animations.current) running.cancel();
    animations.current = [];

    const outgoing = sheet.cloneNode(false) as HTMLElement;
    outgoing.classList.add('archive-exits');
    outgoing.inert = true;
    outgoing.setAttribute('aria-hidden', 'true');
    for (const [slug, { item, bounds }] of oldPositions.current) {
      if (!slug || nextSlugs.has(slug) || bounds.bottom <= 0 || bounds.top >= innerHeight) continue;
      const copy = item.cloneNode(true) as HTMLElement;
      for (const element of copy.querySelectorAll('[id]')) element.removeAttribute('id');
      Object.assign(copy.style, {
        position: 'absolute', margin: '0', left: bounds.left + 'px',
        top: bounds.top + 'px', width: bounds.width + 'px', height: bounds.height + 'px',
      });
      outgoing.append(copy);
    }
    if (!outgoing.childElementCount) return;
    sheet.after(outgoing);
    const fade = outgoing.animate([{ opacity: 1 }, { opacity: 0, transform: 'translateY(-5px)' }], {
      duration: 125, easing: 'ease-out',
    });
    fade.finished.then(() => outgoing.remove(), () => outgoing.remove());
    animations.current.push(fade);
  }

  useLayoutEffect(() => {
    const old = oldPositions.current;
    oldPositions.current = null;
    if (!old || !list.current || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    for (const [slug, { item, bounds }] of positions(list.current)) {
      const from = old.get(slug)?.bounds;
      if (from) {
        const dx = from.left - bounds.left;
        const dy = from.top - bounds.top;
        if (Math.abs(dx) + Math.abs(dy) < 1) continue;
        animations.current.push(item.animate(
          [{ transform: 'translate(' + dx + 'px,' + dy + 'px)' }, { transform: 'none' }],
          { duration: 240, easing: 'cubic-bezier(.2,.7,.2,1)' },
        ));
      } else {
        animations.current.push(item.animate(
          [{ opacity: 0, transform: 'translateY(7px)' }, { opacity: 1, transform: 'none' }],
          { duration: 200, easing: 'ease-out' },
        ));
      }
    }
  }, [layoutKey]);

  useLayoutEffect(() => () => {
    for (const running of animations.current) running.cancel();
  }, []);

  return { list, capture };
}
