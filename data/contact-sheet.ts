import { exhibits } from './explorer';
import { projects } from './projects';
import type { ProjectCategory } from './types';

export const archiveGroups = {
  'product-ux': '产品与体验',
  'digital-experience': '数字体验',
  'visual-brand': '品牌与视觉',
  'creative-experiments': '创意实验',
} as const;

export type ArchiveGroup = keyof typeof archiveGroups;

const groupForCategory: Record<ProjectCategory, ArchiveGroup> = {
  产品设计: 'product-ux',
  交互设计: 'product-ux',
  品牌视觉网站: 'digital-experience',
  数字叙事: 'digital-experience',
  新闻游戏: 'digital-experience',
  商业视觉设计: 'visual-brand',
  信息可视化: 'visual-brand',
  '文创 IP 设计': 'visual-brand',
  'AI 动画制作': 'creative-experiments',
};

interface PlateLayout {
  span: number;
  ratio: number;
}

// Array order defines the reading order; project content lives in projects.ts.
const plates = [
  ['roam', { span: 6, ratio: 2400 / 1234 }],
  ['morphe', { span: 6, ratio: 1800 / 925 }],
  ['poppiq', { span: 4, ratio: 2048 / 1152 }],
  ['tact-90', { span: 4, ratio: 586 / 382 }],
  ['lugou-bridge-lions', { span: 4, ratio: 2236 / 1570 }],
  ['maritime-silk-road', { span: 6, ratio: 1800 / 925 }],
  ['elevator-negotiation', { span: 6, ratio: 1600 / 960 }],
  ['the-last-amusement-park', { span: 6, ratio: 1280 / 524 }],
  ['dining-table-visualization', { span: 6, ratio: 2172 / 724 }],
] as const satisfies ReadonlyArray<readonly [string, PlateLayout]>;

const layouts = new Map<string, PlateLayout>(plates);
const numbers = new Map(exhibits.map(({ slug, number }) => [slug, number]));
const projectBySlug = new Map(projects.map((project) => [project.slug, project]));
const order = [...plates.map(([slug]) => slug), ...projects.filter(({ slug }) => !layouts.has(slug)).map(({ slug }) => slug)];

export const archiveEntries = order.flatMap((slug) => {
  const project = projectBySlug.get(slug);
  if (!project) return [];
  return [{ project, number: numbers.get(slug), group: groupForCategory[project.category], layout: layouts.get(slug) }];
});

export function readArchiveGroup(value: string | null): ArchiveGroup | undefined {
  if (!value) return;
  if (Object.hasOwn(archiveGroups, value)) return value as ArchiveGroup;
  // Existing links can contain the original Chinese category names.
  if (Object.hasOwn(groupForCategory, value)) return groupForCategory[value as ProjectCategory];
}
