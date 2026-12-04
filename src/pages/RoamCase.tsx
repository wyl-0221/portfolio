import type { ReactNode } from 'react';
import {
  competitiveNotes, evolutions, iterationPair, journey, limitations, opportunityMap, personas,
  platformRoles, priorities, researchPlates, roamOpening, sharedProjectObjects, walkthrough,
} from '../../data/roam-editorial';
import { roamScreen } from '../../data/roam-ui';
import type { CaseGallery, CaseStudy, CaseVisual, ProjectCover } from '../../data/types';
import { CaseImage } from '../components/case/CaseImage';
import { InteractionWalkthrough } from '../components/case/InteractionWalkthrough';
import '../styles/roam-case.css';

type ExpandImage = (visual: CaseVisual) => void;
type CaseChapter = { id: string; label: string; render: (onExpand: ExpandImage) => ReactNode };

export const roamWalkthroughPlates = walkthrough.flatMap(({ visuals }) => visuals.map(({ cover }) => cover));

export function roamCaseCover(cover: ProjectCover): CaseVisual {
  return { ...roamScreen('cover', '项目主视觉 · App 与 Web'), cover };
}

function Gallery({ gallery, onExpand }: { gallery: CaseGallery; onExpand: ExpandImage }) {
  return <div className="roam-gallery" id={gallery.id}>
    <h3>{gallery.title}</h3>
    {gallery.description && <p>{gallery.description}</p>}
    <div className="case-gallery" data-layout={gallery.layout}>
      {gallery.visuals.map((visual) => <CaseImage key={visual.cover.src} visual={visual} onExpand={onExpand} />)}
    </div>
  </div>;
}

export function getRoamChapters(study: CaseStudy): CaseChapter[] {
  const [appGallery, webGallery, lowGallery, components] = study.galleryGroups ?? [];
  return [
    {
      id: 'role', label: '个人职责', render: () => <>
        <p>{study.role}</p>
        <p><strong>平台与交付：</strong>{roamOpening.platform}，{roamOpening.delivery}。</p>
      </>,
    },
    {
      id: 'challenge', label: '项目背景', render: () => <>
        <p id="background">{study.background}</p>
        <p id="requirements">{study.requirements}{roamOpening.goal}</p>
      </>,
    },
    {
      id: 'research', label: '研究与分析', render: (onExpand) => <>
        <p>{study.research}</p>
        <CaseImage visual={researchPlates.personas} onExpand={onExpand} />
        <CaseImage visual={researchPlates.journey} onExpand={onExpand} />
        <details>
          <summary>角色与旅程笔记</summary>
          {personas.map(({ role, task, friction }) => <p key={role}><strong>{role}：</strong>{task}{friction}</p>)}
          <ol>{journey.map(({ phase, issue, response }) => (
            <li key={phase}><strong>{phase}：</strong>{issue}，对应{response}。</li>
          ))}</ol>
        </details>
        <details>
          <summary>竞品对照笔记</summary>
          {competitiveNotes.map(({ lens, examples, implication }) => (
            <p key={lens}><strong>{lens}</strong>（{examples}）。{implication}</p>
          ))}
        </details>
      </>,
    },
    {
      id: 'strategy', label: '设计策略', render: (onExpand) => <>
        <p id="decisions">App 和 Web 共用{sharedProjectObjects.join('、')}。参与者可以在手机上参与决策和查看行程，组织者可以在网页端细化计划。</p>
        <div className="roam-image-pair roam-platform-pair">
          {platformRoles.map(({ name, title, work, visuals }) => <div key={name}>
            <h3>{name}：{title}</h3>
            <p>{work}</p>
            {visuals.map((visual) => <CaseImage key={visual.cover.src} visual={visual} onExpand={onExpand} />)}
          </div>)}
        </div>
        <h3>从问题到设计决策</h3>
        <ul className="roam-notes">
          {opportunityMap.map(({ issue, opportunity, mechanism }) => (
            <li key={issue}><strong>{issue}。</strong> {opportunity}，对应的设计是{mechanism}。</li>
          ))}
        </ul>
        <h3>需求优先级</h3>
        {priorities.map(({ level, title, stage, tasks }) => (
          <p key={level}><strong>{level} {title}：</strong>{stage ? stage + '包括' : ''}{tasks.join('、')}。</p>
        ))}
      </>,
    },
    {
      id: 'interaction', label: '核心交互', render: (onExpand) => <InteractionWalkthrough steps={walkthrough} onExpand={onExpand} />,
    },
    {
      id: 'cross-platform', label: 'App 与 Web 界面', render: (onExpand) => <>
        <p id="finalDesign">{study.finalDesign}</p>
        {appGallery && <Gallery gallery={appGallery} onExpand={onExpand} />}
        {webGallery && <Gallery gallery={webGallery} onExpand={onExpand} />}
      </>,
    },
    {
      id: 'evolution', label: '方案迭代', render: (onExpand) => <>
        <p>对照地图与时间轴工作台的低保真和高保真稿。</p>
        <div className="roam-image-pair roam-compare" id="iterations" aria-label="同一 Web 工作台的方案对照">
          {iterationPair.map((visual, index) => <CaseImage visual={{
            ...visual, caption: index === 0 ? '低保真 · Web 工作台' : '高保真 · Web 工作台',
          }} key={visual.cover.src} onExpand={onExpand} />)}
        </div>
        <ul className="roam-notes">
          {evolutions.map(({ problem, prior, change }) => (
            <li key={problem}><strong>{problem}。</strong> {prior}{change}</li>
          ))}
        </ul>
        {lowGallery && <Gallery gallery={lowGallery} onExpand={onExpand} />}
      </>,
    },
    {
      id: 'design-spec', label: '设计规范', render: (onExpand) => <>
        {study.designSpec && <>
          <CaseImage visual={study.designSpec.source} onExpand={onExpand} />
          <details>
            <summary>色值与字号</summary>
            <p><strong>色值：</strong>{study.designSpec.colors.join('、')}。</p>
            <p><strong>字体：</strong>{study.designSpec.font}。</p>
            <ul>{study.designSpec.typeScale.map(({label, size, weight}) => <li key={label}>{label}：{size} · {weight}</li>)}</ul>
          </details>
        </>}
        {components && <Gallery gallery={components} onExpand={onExpand} />}
      </>,
    },
    {
      id: 'outcome', label: '成果与反思', render: () => <><p>{study.outcome}</p><p>{limitations}</p></>,
    },
  ];
}
