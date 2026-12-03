import { Link } from 'react-router';
import type { ReactNode } from 'react';
import type { CaseGallery, CaseStudy, CaseVisual, EditorialChapter, Project } from '../../../data/types';
import { LineIcon } from '../LineIcon';
import { CaseImage } from './CaseImage';

export type ExpandPlate = (visual: CaseVisual) => void;

export function ProjectMeta({ fields }: { fields: readonly { label: string; value?: string }[] }) {
  const confirmed = fields.filter(({ value }) => value?.trim());
  if (!confirmed.length) return null;
  return <dl className="editorial-project-meta">{confirmed.map(({ label, value }) => (
    <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
  ))}</dl>;
}

export function CaseHero({ project, chapter, archive, headline, subtitle, goal, visual, insert, search, onExpand, children }: {
  project: Project; chapter: EditorialChapter; archive: string; headline: readonly [string, string]; subtitle: string;
  goal: string; visual?: CaseVisual; insert?: CaseVisual; search: string; onExpand: ExpandPlate; children?: ReactNode;
}) {
  return (
    <header className="editorial-case-hero" id={chapter.id} tabIndex={-1}>
      <div className="editorial-case-folio">
        <span className="editorial-kicker">{archive} / 设计手记</span>
        <Link className="ui-link" to={{ pathname: '/index', search }}><LineIcon name="previous" /> 返回作品档案</Link>
      </div>
      <div className="editorial-hero-spread" data-has-visual={Boolean(visual)}>
        <div className="editorial-hero-copy">
          <h1 className="editorial-project-name">{project.title} <small>{subtitle}</small></h1>
          <p className="editorial-hero-line" lang="en">{headline.join(" ")}</p>
          <p className="editorial-project-summary">{project.summary}</p>
          <p>{goal}</p>
          {children}
          <a className="ui-link editorial-hero-jump" href="#interaction">跳至核心交互 <LineIcon name="next" /></a>
        </div>
        {visual && <div className="editorial-hero-plates" data-has-insert={!!insert}>
          <div className="editorial-hero-plate"><CaseImage visual={visual} onExpand={onExpand} eager /></div>
          {insert && <div className="editorial-hero-insert"><CaseImage visual={insert} onExpand={onExpand} eager /></div>}
        </div>}
      </div>
    </header>
  );
}

export function EditorialSection({ chapter, title, lead, children }: {
  chapter: EditorialChapter; title: string; lead?: string; children?: ReactNode;
}) {
  return (
    <section className="editorial-case-section" id={chapter.id} tabIndex={-1} aria-labelledby={chapter.id + '-heading'}>
      <header>
        <h2 id={chapter.id + '-heading'}><span className="editorial-section-index">{chapter.number}</span>{title}</h2>
        {lead && <p className="editorial-section-lead">{lead}</p>}
      </header>
      {children}
    </section>
  );
}

export function InsightMapping({ rows }: {
  rows: readonly { issue: string; opportunity: string; mechanism: string }[];
}) {
  if (!rows.length) return null;
  return (
    <div className="editorial-mapping">
      <h3>从问题到产品机制</h3>
      <ol>{rows.map(({ issue, opportunity, mechanism }) => <li key={issue}>
        <span>{issue}</span><span>{opportunity}</span><strong>{mechanism}</strong>
      </li>)}</ol>
    </div>
  );
}

export function EditorialGallery({ gallery, onExpand, layout }: {
  gallery?: CaseGallery;
  onExpand: ExpandPlate;
  layout?: 'component';
}) {
  if (!gallery?.visuals.length) return null;
  return <div className="editorial-case-gallery" id={gallery.id}>
    <header><h3>{gallery.title}</h3>{gallery.description && <p>{gallery.description}</p>}</header>
    <div data-gallery-layout={layout ?? gallery.layout}>
      {gallery.visuals.map((visual) => <CaseImage key={visual.cover.src} visual={visual} onExpand={onExpand} />)}
    </div>
  </div>;
}

export function BeforeAfterCompare({ images, labels, onExpand }: {
  images: readonly CaseVisual[]; labels: readonly string[]; onExpand: ExpandPlate;
}) {
  if (images.length < 2) return null;
  return <div className="editorial-compare" aria-label="方案阶段对照">
    {images.map((visual, index) => (
      <div key={visual.cover.src}><p className="editorial-kicker">{labels[index]}</p><CaseImage visual={visual} onExpand={onExpand} /></div>
    ))}
  </div>;
}

export function DesignSystemGallery({ spec, gallery, onExpand }: {
  spec: NonNullable<CaseStudy['designSpec']>; gallery?: CaseGallery; onExpand: ExpandPlate;
}) {
  return <>
    <div className="editorial-spec-spread">
    <CaseImage visual={spec.source} onExpand={onExpand} />
    <div className="editorial-spec">
      <div>
        <h3>色彩规范</h3>
        <ul className="case-swatches">
          {spec.colors.map((color) => <li key={color}><span aria-hidden="true" style={{ backgroundColor: color }} /><code>{color}</code></li>)}
        </ul>
      </div>
      <div>
        <h3>{spec.font}</h3>
        <table className="case-type-scale">
          <caption className="visually-hidden">设计字号层级</caption>
          <thead><tr><th scope="col">用途</th><th scope="col">字号</th><th scope="col">字重</th></tr></thead>
          <tbody>{spec.typeScale.map(({ label, size, weight }) => <tr key={label}>
            <th scope="row">{label}</th><td>{size}</td><td>{weight}</td>
          </tr>)}</tbody>
        </table>
      </div>
    </div>
    </div>
    <EditorialGallery gallery={gallery} onExpand={onExpand} layout="component" />
  </>;
}

export function NextProject({ previous, next, search }: { previous?: Project; next?: Project; search: string }) {
  return <nav className="editorial-next-project" aria-label="案例与档案导航">
    {previous && <Link className="ui-link" to={{ pathname: '/projects/' + previous.slug, search }}>
      <LineIcon name="previous" /><span>上一项目<strong>{previous.title}</strong></span>
    </Link>}
    <Link className="ui-link" to={{ pathname: '/index', search }}>返回作品档案</Link>
    {next && <Link className="ui-link" to={{ pathname: '/projects/' + next.slug, search }}>
      <span>下一项目<strong>{next.title}</strong></span><LineIcon name="next" />
    </Link>}
  </nav>;
}
