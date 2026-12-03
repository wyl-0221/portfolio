import type { CaseGallery, CaseStudy, CaseVisual } from './types';

function screen(stem: string, caption: string, detail?: CaseVisual['detail']): CaseVisual {
  return { cover: { status: 'ready', src: `/projects/roam/${stem}.webp`, alt: caption }, caption, detail };
}

export const roamGalleries: readonly CaseGallery[] = [
  {
    id: 'roam-app', title: 'App 全部界面', layout: 'phone',
    description: '18 张高保真界面按创建旅行、发现地点、共同决策和行程执行排列。点击可以逐张放大阅读。',
    visuals: [
      screen('app-trips', '01 · 我的旅行', 'scroll'),
      screen('app-create', '02 · 创建旅行', 'scroll'),
      screen('app-invite', '03 · 邀请成员', 'scroll'),
      screen('app-overview', '04 · 旅行项目总览', 'scroll'),
      screen('app-members', '05 · 成员与协作管理', 'scroll'),
      screen('app-explore', '06 · 地点探索', 'scroll'),
      screen('app-detail-overview', '07A · 地点详情与地图', 'scroll'),
      screen('app-detail-gallery', '07B · 地点详情与图集', 'scroll'),
      screen('03-place-detail', '07C · 地点详情与评价', 'scroll'),
      screen('app-saved-places', '08 · 共享地点收藏夹', 'scroll'),
      screen('app-saved-detail', '09 · 共享地点详情', 'scroll'),
      screen('app-vote', '10 · 地点偏好投票', 'scroll'),
      screen('app-preference-results', '11 · 偏好统计与讨论', 'scroll'),
      screen('app-itinerary-overview', '12 · 行程总览', 'scroll'),
      screen('01-daily-plan', '13 · 每日行程与详情', 'scroll'),
      screen('02-route-edit', '14 · 地图与行程编辑', 'scroll'),
      screen('app-change-notice', '15 · 行程变更提醒', 'scroll'),
      screen('app-profile', '16 · 我的', 'scroll'),
    ],
  },
  {
    id: 'roam-web', title: 'Web 全部界面', layout: 'compact',
    description: '项目管理、地图编排与团队偏好分别设有工作台，方便组织者从掌握进度切换到细化路线。',
    visuals: [
      screen('web-dashboard', 'Web 01 · 旅行项目管理后台'),
      screen('web-map', 'Web 02 · 多人协同行程规划工作台'),
      screen('web-preferences', 'Web 03 · 团队偏好与决策面板'),
    ],
  },
  {
    id: 'roam-wireframes', title: '低保真原型', layout: 'compact',
    description: '移动端与 Web 的九张灰盒稿保存了信息层级和布局推演。',
    visuals: [
      screen('wireframe', 'Web · 旅行项目后台'),
      screen('wireframe-web-02', 'Web · 地图与时间轴工作台'),
      screen('wireframe-web-03', 'Web · 团队偏好面板'),
      ...['01', '02', '04', '06', '09', '10'].map((id) => screen('wireframe-app-' + id, 'App 低保真 · ' + id, 'scroll')),
    ],
  },
  {
    id: 'roam-components', title: '组件库', layout: 'compact',
    visuals: [
      screen('component-button', '大按钮 · 创建旅行空间'),
      screen('component-search', '地点搜索栏'),
      screen('component-location', '地点信息与切换组件'),
      screen('component-travel-card', '地点卡片 · 图片、评分与收藏'),
      screen('component-navigation', '四项底部导航'),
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
  source: screen('design-spec', '设计规范与组件库 · 原 PPT 第 23 页，PDF 第 16 页'),
};
