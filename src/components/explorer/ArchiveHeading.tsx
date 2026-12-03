import type { CSSProperties, RefObject } from 'react';
import { archiveEdition, archiveHeadingRect } from '../../../data/explorer';
import { profile } from '../../../data/profile';

export function ArchiveHeading({ headingRef, spatial = false }: {
  headingRef: RefObject<HTMLHeadingElement | null>;
  spatial?: boolean;
}) {
  const style = spatial ? {
    '--archive-x': archiveHeadingRect.x + 'px',
    '--archive-y': archiveHeadingRect.y + 'px',
    '--archive-width': archiveHeadingRect.width + 'px',
  } as CSSProperties : undefined;

  return (
    <div className="archive-lead" style={style}>
      <div className="archive-imprint" lang="en">
        <span>Spatial Design Archive</span>
        <span>{archiveEdition.number} / {archiveEdition.year}</span>
      </div>
      <h1 id="archive-title" lang="en" tabIndex={-1} ref={headingRef}>Selected <em>Works</em></h1>
      <p className="archive-credit"><strong>{profile.name}</strong><span>{profile.headline}</span></p>
    </div>
  );
}
