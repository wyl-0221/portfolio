import type { CaseGallery, CaseStudy, CaseVisual } from './types';

const dimensions: Record<string, CaseVisual['size']> = {
  '01-daily-plan': [856, 2524],
  '02-route-edit': [856, 2280],
  '03-place-detail': [856, 2570],
  'app-change-notice': [856, 1852],
  'app-create': [856, 2294],
  'app-detail-gallery': [856, 2570],
  'app-detail-overview': [856, 2570],
  'app-explore': [856, 2546],
  'app-invite': [856, 1852],
  'app-itinerary-overview': [856, 2402],
  'app-members': [856, 1852],
  'app-overview': [771, 2620],
  'app-preference-results': [856, 1828],
  'app-profile': [856, 1852],
  'app-saved-detail': [856, 1852],
  'app-saved-places': [856, 1852],
  'app-trips': [856, 2346],
  'app-vote': [856, 1852],
  'component-button': [776, 104],
  'component-location': [776, 196],
  'component-navigation': [776, 140],
  'component-search': [776, 96],
  'component-travel-card': [776, 608],
  'cover': [2400, 1234],
  'design-spec': [1728, 972],
  'web-dashboard': [2200, 1872],
  'web-map': [2400, 2178],
  'web-preferences': [2200, 1872],
  'wireframe-app-01': [856, 2346],
  'wireframe-app-02': [856, 2294],
  'wireframe-app-04': [766, 2620],
  'wireframe-app-06': [884, 2506],
  'wireframe-app-09': [860, 1828],
  'wireframe-app-10': [856, 2402],
  'wireframe-web-02': [2200, 1997],
  'wireframe-web-03': [2200, 1872],
  'wireframe': [2400, 2042],
};

export function roamScreen(stem: string, caption: string, detail?: CaseVisual['detail']): CaseVisual {
  return { cover: { status: 'ready', src: `/projects/roam/${stem}.webp`, alt: caption }, caption, detail, size: dimensions[stem] };
}

export const roamGalleries: readonly CaseGallery[] = [
  {
    id: 'roam-app', title: 'App 全部界面', layout: 'phone',
    description: '18 张高保真界面按创建旅行、发现地点、共同决策和行程执行排列。点击可以逐张放大阅读。',
    visuals: [
      roamScreen('app-trips', '01 · 我的旅行', 'scroll'),
      roamScreen('app-create', '02 · 创建旅行', 'scroll'),
      roamScreen('app-invite', '03 · 邀请成员', 'scroll'),
      roamScreen('app-overview', '04 · 旅行项目总览', 'scroll'),
      roamScreen('app-members', '05 · 成员与协作管理', 'scroll'),
      roamScreen('app-explore', '06 · 地点探索', 'scroll'),
      roamScreen('app-detail-overview', '07A · 地点详情与地图', 'scroll'),
      roamScreen('app-detail-gallery', '07B · 地点详情与图集', 'scroll'),
      roamScreen('03-place-detail', '07C · 地点详情与评价', 'scroll'),
      roamScreen('app-saved-places', '08 · 共享地点收藏夹', 'scroll'),
      roamScreen('app-saved-detail', '09 · 共享地点详情', 'scroll'),
      roamScreen('app-vote', '10 · 地点偏好投票', 'scroll'),
      roamScreen('app-preference-results', '11 · 偏好统计与讨论', 'scroll'),
      roamScreen('app-itinerary-overview', '12 · 行程总览', 'scroll'),
      roamScreen('01-daily-plan', '13 · 每日行程与详情', 'scroll'),
      roamScreen('02-route-edit', '14 · 地图与行程编辑', 'scroll'),
      roamScreen('app-change-notice', '15 · 行程变更提醒', 'scroll'),
      roamScreen('app-profile', '16 · 我的', 'scroll'),
    ],
  },
  {
    id: 'roam-web', title: 'Web 全部界面', layout: 'compact',
    description: '项目管理、地图编排与团队偏好分别设有工作台，方便组织者从掌握进度切换到细化路线。',
    visuals: [
      roamScreen('web-dashboard', 'Web 01 · 旅行项目管理后台'),
      roamScreen('web-map', 'Web 02 · 多人协同行程规划工作台'),
      roamScreen('web-preferences', 'Web 03 · 团队偏好与决策面板'),
    ],
  },
  {
    id: 'roam-wireframes', title: '低保真原型', layout: 'compact',
    description: '移动端与 Web 的九张灰盒稿保存了信息层级和布局推演。',
    visuals: [
      roamScreen('wireframe', 'Web · 旅行项目后台'),
      roamScreen('wireframe-web-02', 'Web · 地图与时间轴工作台'),
      roamScreen('wireframe-web-03', 'Web · 团队偏好面板'),
      ...['01', '02', '04', '06', '09', '10'].map((id) => roamScreen('wireframe-app-' + id, 'App 低保真 · ' + id, 'scroll')),
    ],
  },
  {
    id: 'roam-components', title: '组件库', layout: 'compact',
    visuals: [
      roamScreen('component-button', '大按钮 · 创建旅行空间'),
      roamScreen('component-search', '地点搜索栏'),
      roamScreen('component-location', '地点信息与切换组件'),
      roamScreen('component-travel-card', '地点卡片 · 图片、评分与收藏'),
      roamScreen('component-navigation', '四项底部导航'),
    ],
  },
];

export const roamDesignSpec: NonNullable<CaseStudy['designSpec']> = {
  font: 'Noto Sans SC',
  colors: ['#B1EF90', '#DDEFD2', '#84E64F', '#FFCC00', '#86D4FF'],
  typeScale: [
    { label: '页面标题', size: '24px', weight: 'Bold' },
    { label: '模块标题', size: '20px', weight: 'Bold' },
    { label: '正文', size: '18px', weight: 'Regular' },
    { label: '辅助文字', size: '14px', weight: 'Regular' },
  ],
  source: roamScreen('design-spec', '设计规范与组件库 · 原 PPT 第 23 页，PDF 第 16 页'),
};
