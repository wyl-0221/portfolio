export type ProjectCategory = '产品设计' | '交互设计' | '数字叙事' | '新闻游戏' | '品牌视觉网站' | 'AI 动画制作' | '文创 IP 设计' | '商业视觉设计';

export type ProjectCover =
  | { status: 'placeholder'; src: string }
  | { status: 'ready'; src: string; alt: string };

export interface CaseStudy {
  role?: string;
  background?: string;
  research?: string;
  requirements?: string;
  interaction?: string;
  decisions?: string;
  iterations?: string;
  aiWorkflow?: string;
  finalDesign?: string;
  outcome?: string;
  processVisual?: CaseVisual;
  gallery?: readonly CaseVisual[];
  galleryGroups?: readonly CaseGallery[];
  designSpec?: {
    font: string;
    colors: readonly string[];
    typeScale: readonly { label: string; size: string; weight: string }[];
    source: CaseVisual;
  };
}

export interface CaseGallery {
  id: string;
  title: string;
  description?: string;
  layout?: 'phone' | 'compact';
  visuals: readonly CaseVisual[];
}

export interface CaseVisual {
  cover: ProjectCover;
  caption: string;
  detail?: 'scroll';
  size?: readonly [width: number, height: number];
}

export interface Project {
  slug: string;
  title: string;
  summary: string;
  category: ProjectCategory;
  cover: ProjectCover;
  demo?: { url: string; label: string };
  video?: { src: string; caption: string };
  caseStudy?: CaseStudy;
}

export interface EditorialChapter {
  id: string;
  title: string;
  english: string;
  number: string;
}

export interface WalkthroughStep {
  title: string;
  task: string;
  decision: string;
  visuals: readonly CaseVisual[];
}
