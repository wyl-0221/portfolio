import { useLayoutEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router';
import { archiveEdition, exhibits } from '../../data/explorer';
import {
  competitiveNotes, evolutions, iterationPair, journey, limitations, opportunityMap, personas,
  platformRoles, priorities, researchPlates, roamChapters, roamOpening, sharedProjectObjects, walkthrough,
} from '../../data/roam-editorial';
import { roamGalleries, roamScreen } from '../../data/roam-ui';
import type { CaseVisual, Project } from '../../data/types';
import { CaseContents } from '../components/case/CaseContents';
import {
  BeforeAfterCompare, CaseHero, DesignSystemGallery, EditorialGallery, EditorialSection,
  InsightMapping, NextProject, ProjectMeta,
} from '../components/case/CaseEditorial';
import { CaseImage, ImageDialog } from '../components/case/CaseImage';
import { InteractionWalkthrough } from '../components/case/InteractionWalkthrough';
import { useCaseImageBatch } from '../components/case/useCaseImageBatch';
import { PageMetadata } from '../components/PageMetadata';
import '../styles/editorial-case.css';

const [opening, challenge, research, strategy, interaction, crossPlatform, evolution, system, outcome] = roamChapters;
const walkthroughPlates = walkthrough.flatMap(({ visuals }) => visuals.map(({ cover }) => cover));
const [appGallery, webGallery, lowGallery, components] = roamGalleries;
const archive = archiveEdition.number + ' / ' + (exhibits.find(({ slug }) => slug === 'roam')?.number ?? '');

export function RoamCase({ project, previous, next }: { project: Project; previous?: Project; next?: Project }) {
  const { search, hash } = useLocation();
  const [expanded, setExpanded] = useState<CaseVisual | null>(null);
  const article = useRef<HTMLElement>(null);
  const imagesReady = useCaseImageBatch(article, walkthroughPlates);
  const study = project.caseStudy;
  const cover = project.cover.status === 'ready'
    ? { ...roamScreen('cover', '图 01a · 跨端主视觉，网页工作台与手机界面'), cover: project.cover }
    : undefined;

  useLayoutEffect(() => {
    // A direct URL can arrive before the client has mounted its section anchors.
    if (!hash) return;
    const frame = requestAnimationFrame(() => document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: 'instant' }));
    return () => cancelAnimationFrame(frame);
  }, [hash]);

  return (
    <article className="editorial-case roam-case" ref={article} data-case-images={imagesReady ? "ready" : "pending"}>
      <PageMetadata title="ROAM · 一起漫游" description={project.summary} />
      {!imagesReady && <p className="case-image-loading" role="status">正在准备项目图版…</p>}
      <CaseHero chapter={opening} project={project} archive={archive} headline={roamOpening.headline}
        subtitle={roamOpening.name} goal={roamOpening.goal} search={search} visual={cover} insert={roamScreen('app-saved-places', '图 01b · 共享收藏', 'scroll')} onExpand={setExpanded}>
        <div id="role">
          <ProjectMeta fields={[
            { label: '个人职责', value: study?.role },
            { label: '设计领域', value: roamOpening.field },
            { label: '平台', value: roamOpening.platform },
            { label: '交付', value: roamOpening.delivery },
          ]} />
        </div>
      </CaseHero>

      <div className="editorial-case-layout">
        <CaseContents chapters={roamChapters} documentRef={article} />
        <div className="editorial-story">
          <EditorialSection chapter={challenge} title="场景与设计目标" lead={study?.background}>
            <div className="editorial-brief" id="background">
              <p className="editorial-brief-label">设计目标</p>
              <p id="requirements">{study?.requirements}</p>
            </div>
          </EditorialSection>

          <EditorialSection chapter={research} title="角色与旅程" lead={study?.research}>
            <div className="editorial-research-spread">
              <div className="editorial-research-main">
                <CaseImage visual={researchPlates.personas} onExpand={setExpanded} />
                <CaseImage visual={researchPlates.journey} onExpand={setExpanded} />
              </div>
              <aside className="editorial-research-margin" aria-label="角色原稿批注">
                <p className="editorial-kicker">设计推演</p>
                {personas.map(({ role, task, friction }) => <div key={role}>
                  <h3>{role}</h3><p>{task}</p><p>{friction}</p>
                </div>)}
              </aside>
            </div>
            <div className="editorial-research-references">
              <details className="editorial-research-notes">
                <summary>五阶段旅程的文字索引</summary>
                <ol className="editorial-journey">{journey.map(({ phase, issue, response }) => <li key={phase}>
                  <h4>{phase}</h4><span>{issue}</span><span>{response}</span>
                </li>)}</ol>
              </details>
              <details className="editorial-research-notes">
                <summary>桌面竞品对照</summary>
                <dl>{competitiveNotes.map(({ lens, examples, implication }) => <div key={lens}>
                  <dt>{lens}<small lang="en">{examples}</small></dt><dd>{implication}</dd>
                </div>)}</dl>
              </details>
            </div>
          </EditorialSection>
          <EditorialSection chapter={strategy} title="多人协作的产品结构" lead={study?.decisions}>
            <div className="editorial-shared-project" id="decisions">
              <h3>同一个旅行项目</h3>
              <p>App 与 Web 共用这些信息，参与者和组织者从各自的任务入口访问。</p>
              <ul>{sharedProjectObjects.map((item) => <li key={item}>{item}</li>)}</ul>
            </div>
            <InsightMapping rows={opportunityMap} />
            <div className="editorial-priorities">
              <h3>设计阶段的需求优先级</h3>
              <dl>{priorities.map(({ level, title, text }) => (
                <div key={level}><dt><span>{level}</span>{title}</dt><dd>{text}</dd></div>
              ))}</dl>
            </div>
          </EditorialSection>

          <EditorialSection chapter={interaction} title="从邀请到行程同步"
            lead="沿六个步骤浏览高保真图版与设计批注。">
            <InteractionWalkthrough steps={walkthrough} onExpand={setExpanded} />
          </EditorialSection>

          <EditorialSection chapter={crossPlatform} title="App 与 Web 的分工" lead={study?.finalDesign}>
            <div className="editorial-platforms" id="finalDesign">
              {platformRoles.map(({ name, title, work, visuals }) => <div key={name} data-platform={name}>
                <p className="editorial-kicker" lang="en">{name}</p><h3>{title}</h3><p>{work}</p>
                {visuals.map((visual) => <CaseImage key={visual.cover.src} visual={visual} onExpand={setExpanded} />)}
              </div>)}
            </div>
            <EditorialGallery gallery={appGallery} onExpand={setExpanded} />
            <EditorialGallery gallery={webGallery} onExpand={setExpanded} />
          </EditorialSection>

          <EditorialSection chapter={evolution} title="从灰盒到高保真"
            lead="对照同一 Web 工作台的两个阶段，并回看灰盒阶段记录的三处调整。">
            <BeforeAfterCompare images={iterationPair} labels={['低保真 · Web 工作台', '高保真 · Web 工作台']} onExpand={setExpanded} />
            <dl className="editorial-evolutions" id="iterations">{evolutions.map(({ problem, prior, change }) => <div key={problem}>
              <dt>{problem}</dt><dd><span>原方案</span>{prior}</dd><dd><span>修改决策</span>{change}</dd>
            </div>)}</dl>
            <EditorialGallery gallery={lowGallery} onExpand={setExpanded} />
          </EditorialSection>

          {study?.designSpec && <EditorialSection chapter={system} title="设计规范与组件样本"
            lead="原设计规范、色板、字号层级与五组组件源稿。">
            <DesignSystemGallery spec={study.designSpec} gallery={components} onExpand={setExpanded} />
          </EditorialSection>}

          <EditorialSection chapter={outcome} title="交付与下一轮验证" lead={study?.outcome}>
            {study?.role && <div className="editorial-brief"><p className="editorial-brief-label">个人完成内容</p><p>{study.role}</p></div>}
            <p className="editorial-case-reflection">{limitations}</p>
          </EditorialSection>
        </div>
      </div>
      <NextProject previous={previous} next={next} search={search} />
      {expanded && <ImageDialog visual={expanded} onClose={() => setExpanded(null)} />}
    </article>
  );
}
