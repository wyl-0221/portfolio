import type { CSSProperties } from 'react';
import { Link } from 'react-router';
import { archiveGroups } from '../../../data/contact-sheet';
import type { archiveEntries } from '../../../data/contact-sheet';
import { LineIcon } from '../LineIcon';
import { ProjectMedia } from '../ProjectMedia';

type Entry = (typeof archiveEntries)[number];

export function ContactSheetEntry({ entry, search, eager }: { entry: Entry; search: string; eager: boolean }) {
  const { project, group, number, layout } = entry;
  const id = 'archive-title-' + project.slug;
  return (
    <li className="archive-entry" data-entry={project.slug}
      style={{ '--plate-span': layout?.span ?? 4, '--plate-ratio': layout?.ratio ?? 1.6 } as CSSProperties}>
      <Link className="archive-case" aria-labelledby={id} to={{ pathname: '/projects/' + project.slug, search }}>
        <span className="archive-plate"><ProjectMedia cover={project.cover} eager={eager} preview /></span>
        <span className="archive-number">{number}</span>
        <h2 className="archive-entry-title" id={id}>{project.title}</h2>
        <span className="archive-discipline">
          <span className="archive-specialty">{project.category}</span>
          <span className="archive-domain">{archiveGroups[group].zh}</span>
        </span>
        <span className="archive-format" lang="en">{layout?.format}</span>
        <span className="archive-arrow"><LineIcon name="next" /></span>
      </Link>
      {project.demo && <a className="archive-demo ui-link" href={project.demo.url} target="_blank" rel="noopener noreferrer"
        aria-label={project.demo.label + '（新标签页）'}>{project.demo.label}<LineIcon name="external" /></a>}
    </li>
  );
}
