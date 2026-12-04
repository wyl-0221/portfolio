import { useLayoutEffect, useRef, useState } from 'react';
import { Link, useLocation, useParams } from 'react-router';
import type { CaseGallery, CaseStudy, CaseVisual, Project } from '../../data/types';
import { projects } from '../../data/projects';
import { ProjectMedia } from '../components/ProjectMedia';
import { ProjectDemoLink } from '../components/ProjectDemoLink';
import { PageMetadata } from '../components/PageMetadata';
import { publicAsset } from '../publicAsset';
import { CaseImage, ImageDialog } from '../components/case/CaseImage';
import { useCaseImageBatch } from '../components/case/useCaseImageBatch';
import { getRoamChapters, roamCaseCover, roamWalkthroughPlates } from './RoamCase';

const chapterLabels = {
  role: '个人职责',
  background: '项目背景',
  research: '研究与分析',
  requirements: '需求与问题',
  decisions: '设计策略',
  interaction: '交互流程',
  iterations: '方案迭代',
  aiWorkflow: 'AI 辅助设计',
  finalDesign: '最终设计',
  outcome: '项目成果',
} satisfies Partial<Record<keyof CaseStudy, string>>;

function DesignSpec({ spec, onExpand }: {
  spec: NonNullable<CaseStudy['designSpec']>;
  onExpand: (visual: CaseVisual) => void;
}) {
  return (
    <section className="case-section" id="design-spec" aria-labelledby="design-spec-heading">
      <h2 id="design-spec-heading">设计规范</h2>
      <h3>色彩</h3>
      <ul className="case-swatches">
        {spec.colors.map((color) => (
          <li key={color}><span aria-hidden="true" style={{ backgroundColor: color }} /><code>{color}</code></li>
        ))}
      </ul>
      <h3>字号层级</h3>
      <p>{spec.font}</p>
      <table className="case-type-scale">
        <thead><tr><th scope="col">用途</th><th scope="col">字号</th><th scope="col">字重</th></tr></thead>
        <tbody>{spec.typeScale.map(({ label, size, weight }) => (
          <tr key={label}><th scope="row">{label}</th><td>{size}</td><td>{weight}</td></tr>
        ))}</tbody>
      </table>
      <CaseImage visual={spec.source} onExpand={onExpand} />
    </section>
  );
}

function CaseDocument({ project, previous, next }: { project: Project; previous?: Project; next?: Project }) {
  const { search, hash } = useLocation();
  const article = useRef<HTMLElement>(null);
  const roam = project.slug === 'roam';
  const imagesReady = useCaseImageBatch(article, roam ? roamWalkthroughPlates : undefined);
  const [enlarged, setEnlarged] = useState<CaseVisual | null>(null);
  const { cover, video, caseStudy } = project;
  const chapters = roam && caseStudy ? getRoamChapters(caseStudy) : (Object.keys(chapterLabels) as (keyof typeof chapterLabels)[])
    .map((id) => ({ id, label: chapterLabels[id], body: caseStudy?.[id] }))
    .filter(({ body }) => body?.trim())
    .map(({ id, label, body }) => ({ id, label, render: () => <p>{body}</p> }));
  const galleryGroups: readonly CaseGallery[] = [
    { id: 'design-gallery', title: '成果样张', visuals: caseStudy?.gallery ?? [] },
    ...(caseStudy?.galleryGroups ?? []),
  ];
  const galleries = (roam ? [] : galleryGroups).map((group) => ({ ...group, visuals: group.visuals.filter(({ cover }) => cover.status === 'ready') }))
    .filter(({ visuals }) => visuals.length > 0);
  const processVisual = caseStudy?.processVisual?.cover.status === 'ready' ? caseStudy.processVisual : undefined;
  const standaloneSpec = roam ? undefined : caseStudy?.designSpec;
  const title = roam ? 'ROAM 一起漫游' : project.title;

  useLayoutEffect(() => {
    if (!roam || !hash) return;
    const frame = requestAnimationFrame(() => document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: 'instant' }));
    return () => cancelAnimationFrame(frame);
  }, [roam, hash]);

  return (
    <article className={roam ? 'editorial-page case-page roam-case' : 'editorial-page case-page'} ref={article} data-case-images={imagesReady ? "ready" : "pending"}>
      <PageMetadata title={title} description={project.summary} />
      <header className="editorial-head case-heading" id={roam ? 'opening' : undefined}>
        <div><p className="editorial-kicker">{project.category}</p><h1>{title}</h1><p>{project.summary}</p></div>
        <div className="case-heading-actions">
          <ProjectDemoLink demo={project.demo} />
          <Link className="ui-link" to={{ pathname: '/index', search }}>返回作品档案</Link>
        </div>
      </header>
      {!imagesReady && <p className="case-image-loading" role="status">正在准备项目图版…</p>}
      {video ? (
        <figure className="case-image case-film">
          <video controls playsInline preload="metadata" src={publicAsset(video.src)}
            poster={cover.status === 'ready' ? publicAsset(cover.src) : undefined} aria-label={video.caption} />
          <figcaption>{video.caption}</figcaption>
        </figure>
      ) : <CaseImage visual={roam ? roamCaseCover(cover) : { cover, caption: '项目主视觉' }} onExpand={setEnlarged} eager />}
      <div className="case-layout">
        {!!(chapters.length || galleries.length || processVisual || standaloneSpec) && (
          <nav className="case-chapters" aria-label="案例章节">
            <span className="editorial-kicker">案例章节</span>
            {chapters.map(({ id, label }) => <a key={id} href={'#' + id}>{label}</a>)}
            {processVisual && <a href="#process-visual">过程样张</a>}
            {galleries.map(({ id, title }) => <a key={id} href={'#' + id}>{title}</a>)}
            {standaloneSpec && <a href="#design-spec">设计规范</a>}
          </nav>
        )}
        <div className="case-body">
          {chapters.map(({ id, label, render }) => (
            <section className="case-section" id={id} key={id} aria-labelledby={id + '-heading'} tabIndex={roam ? -1 : undefined}>
              <h2 id={id + '-heading'}>{label}</h2>
              {render(setEnlarged)}
            </section>
          ))}
          {processVisual && (
            <section className="case-section" id="process-visual" aria-labelledby="process-heading">
              <h2 id="process-heading">过程样张</h2>
              <CaseImage visual={processVisual} onExpand={setEnlarged} />
            </section>
          )}
          {galleries.map(({ id, title, description, visuals, layout }) => (
            <section className="case-section" id={id} key={id} aria-labelledby={id + '-heading'}>
              <h2 id={id + '-heading'}>{title}</h2>
              {description && <p>{description}</p>}
              <div className="case-gallery" data-layout={layout}>{visuals.map((visual) => <CaseImage key={visual.cover.src}
                visual={visual} onExpand={setEnlarged} />)}</div>
            </section>
          ))}
          {standaloneSpec && <DesignSpec spec={standaloneSpec} onExpand={setEnlarged} />}
        </div>
      </div>
      <nav className="case-neighbors" aria-label="相邻项目">
        {previous ? <Link to={{ pathname: `/projects/${previous.slug}`, search }}><small>← 上一项目</small>{previous.title}</Link> : <span />}
        {next ? <Link to={{ pathname: `/projects/${next.slug}`, search }}><small>下一项目 →</small>{next.title}</Link> : <Link to="/index">查看全部项目</Link>}
      </nav>
      {enlarged && <ImageDialog visual={enlarged} onClose={() => setEnlarged(null)} />}
    </article>
  );
}

export function CaseStudyPage() {
  const { slug } = useParams();
  const index = projects.findIndex((project) => project.slug === slug);
  const project = projects[index];
  if (!project) return <NotFoundPage />;
  const previous = project.slug === 'roam' ? projects[index - 1] ?? projects.at(-1) : projects[index - 1];
  return <CaseDocument key={project.slug} project={project} previous={previous} next={projects[index + 1]} />;
}

export function NotFoundPage() {
  return (
    <div className="editorial-page">
      <PageMetadata title="页面未找到" />
      <h1>页面未找到</h1>
      <Link to="/index">浏览作品档案</Link>
    </div>
  );
}
