import { useEffect, useRef, useState } from 'react';
import type { RefObject } from 'react';
import type { EditorialChapter } from '../../../data/types';

export function CaseContents({ chapters, documentRef }: {
  chapters: readonly EditorialChapter[];
  documentRef: RefObject<HTMLElement | null>;
}) {
  const [reading, setReading] = useState({ id: chapters[0]?.id, percent: 0 });
  const disclosure = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    const article = documentRef.current;
    if (!article) return;
    const sections = chapters.flatMap(({ id }) => {
      const element = document.getElementById(id);
      return element ? [{ element, id }] : [];
    });
    let frame = 0;
    function schedule() {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        const header = document.querySelector('.site-header');
        const readingLine = (header?.getBoundingClientRect().bottom ?? 0) + 44;
        const bounds = article!.getBoundingClientRect();
        const travel = Math.max(1, bounds.height - innerHeight + readingLine);
        const percent = Math.round(Math.max(0, Math.min(1, (readingLine - bounds.top) / travel)) * 100);
        let id = sections[0]?.id;
        for (const section of sections) {
          if (section.element.getBoundingClientRect().top > readingLine) break;
          id = section.id;
        }
        setReading((prev) => prev.id === id && prev.percent === percent ? prev : { id, percent });
      });
    }
    const resize = new ResizeObserver(schedule);
    resize.observe(article);
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    schedule();
    return () => {
      resize.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, [chapters, documentRef]);

  const current = chapters.find(({ id }) => id === reading.id);
  function links(compact = false) {
    return <ol className="editorial-content-links">{chapters.map(({ id, title, number }) => (
      <li key={id}><a href={'#' + id} aria-current={id === reading.id ? 'location' : undefined}
        onClick={compact ? () => { if (disclosure.current) disclosure.current.open = false; } : undefined}>
        <span>{number}</span>{title}
      </a></li>
    ))}</ol>;
  }
  return (
    <nav className="editorial-contents" aria-label="案例章节">
      <div className="editorial-progress">
        <span lang="en">Contents</span><span>{reading.percent}%</span>
        <progress value={reading.percent} max={100} aria-label="案例阅读进度" />
      </div>
      <div className="editorial-content-desktop">{links()}</div>
      <details className="editorial-content-mobile" ref={disclosure}>
        <summary>章节目录 <span>{current?.number} {current?.title}</span></summary>
        {links(true)}
      </details>
    </nav>
  );
}
