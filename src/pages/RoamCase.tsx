import { useLayoutEffect, useRef, useState } from 'react';
import type { CSSProperties } from 'react';
import { useLocation } from 'react-router';
import {
  competitiveNotes, evolutions, iterationPair, journey, limitations, opportunityMap, personas,
  platformRoles, priorities, roamChapters, roamOpening, roamTheme, sharedProjectObjects, walkthrough,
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
import { PageMetadata } from '../components/PageMetadata';
import '../styles/editorial-case.css';

const [opening, challenge, research, strategy, interaction, crossPlatform, evolution, system, outcome] = roamChapters;
const [appGallery, webGallery, lowGallery, components] = roamGalleries;
const theme = {
  '--case-brand': roamTheme.brand, '--case-accent-ink': roamTheme.accentInk,
  '--case-wash': roamTheme.wash, '--case-muted': roamTheme.muted,
} as CSSProperties;

export function RoamCase({ project, previous, next }: { project: Project; previous?: Project; next?: Project }) {
  const { search, hash } = useLocation();
  const [expanded, setExpanded] = useState<CaseVisual | null>(null);
  const article = useRef<HTMLElement>(null);
  const study = project.caseStudy;
  const cover = project.cover.status === 'ready'
    ? { ...roamScreen('cover', 'ROAM 跨端主视觉 · 网页工作台与手机界面'), cover: project.cover }
    : undefined;

  useLayoutEffect(() => {
    // A direct URL can arrive before the client has mounted its section anchors.
    if (!hash) return;
    const frame = requestAnimationFrame(() => document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: 'instant' }));
    return () => cancelAnimationFrame(frame);
  }, [hash]);

  return (
    <article className="editorial-case roam-case" ref={article} style={theme}>
      <PageMetadata title="ROAM · 一起漫游" description={project.summary} />
      <CaseHero chapter={opening} project={project} headline={roamOpening.headline}
        subtitle={roamOpening.name} goal={roamOpening.goal} search={search} visual={cover} onExpand={setExpanded}>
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
          <EditorialSection chapter={challenge} title="从群聊里的链接，到一份共同的行程" lead={study?.background}>
            <div className="editorial-brief" id="background">
              <p className="editorial-brief-label">设计目标</p>
              <p id="requirements">{study?.requirements}</p>
            </div>
          </EditorialSection>

          <EditorialSection chapter={research} title="同一趟旅行里的两种处境" lead={study?.research}>
            <div className="editorial-personas" aria-label="两类假设角色">
              {personas.map(({ role, task, friction }) => <div key={role}>
                <p className="editorial-kicker">假设角色</p>
                <h3>{role}</h3><p>{task}</p><p className="editorial-persona-friction">{friction}</p>
              </div>)}
            </div>
            <div className="editorial-journey">
              <header><h3>从出发前到旅途中</h3><p>五阶段旅程推演，摘编自原项目旅程地图。</p></header>
              <ol>{journey.map(({ phase, issue, response }) => <li key={phase}>
                <h4>{phase}</h4><p>{issue}</p><p>{response}</p>
              </li>)}</ol>
            </div>
            <details className="editorial-research-notes">
              <summary>查看桌面竞品对照</summary>
              <dl>{competitiveNotes.map(({ lens, examples, implication }) => <div key={lens}>
                <dt>{lens}<small lang="en">{examples}</small></dt><dd>{implication}</dd>
              </div>)}</dl>
            </details>
          </EditorialSection>

          <EditorialSection chapter={strategy} title="以一个旅行空间串起多人决策" lead={study?.decisions}>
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

          <EditorialSection chapter={interaction} title="一段从邀请到同步的协作任务"
            lead="按步骤阅读设计中的任务和决策。下列为真实高保真界面图版，可切换和放大查看。">
            <InteractionWalkthrough steps={walkthrough} onExpand={setExpanded} />
          </EditorialSection>

          <EditorialSection chapter={crossPlatform} title="手机参与协作，Web 编排路线" lead={study?.finalDesign}>
            <div className="editorial-platforms" id="finalDesign">
              {platformRoles.map(({ name, title, work, visuals }) => <div key={name} data-platform={name}>
                <p className="editorial-kicker" lang="en">{name}</p><h3>{title}</h3><p>{work}</p>
                {visuals.map((visual) => <CaseImage key={visual.cover.src} visual={visual} onExpand={setExpanded} />)}
              </div>)}
            </div>
            <EditorialGallery gallery={appGallery} onExpand={setExpanded} />
            <EditorialGallery gallery={webGallery} onExpand={setExpanded} />
          </EditorialSection>

          <EditorialSection chapter={evolution} title="先理顺操作，再完成视觉"
            lead="原作品集记录了灰盒阶段的三处调整。下方对照展示同一 Web 工作台的低保真结构与高保真设计。">
            <dl className="editorial-evolutions" id="iterations">{evolutions.map(({ problem, prior, change }) => <div key={problem}>
              <dt>{problem}</dt><dd><span>原方案</span>{prior}</dd><dd><span>修改决策</span>{change}</dd>
            </div>)}</dl>
            <BeforeAfterCompare images={iterationPair} labels={['低保真 · Web 工作台', '高保真 · Web 工作台']} onExpand={setExpanded} />
            <EditorialGallery gallery={lowGallery} onExpand={setExpanded} />
          </EditorialSection>

          {study?.designSpec && <EditorialSection chapter={system} title="颜色、字号与真实组件"
            lead="色板和字号取自原项目设计规范。下方收录按钮、搜索、地点信息、地点卡片与导航五组原始图版。">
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
