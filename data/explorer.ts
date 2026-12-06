import type { Project, ProjectCover } from './types';

export interface WorldRect { x: number; y: number; width: number; height: number }

interface PaperItem {
  id: string;
  rect: WorldRect;
  angle: number;
  depth?: number;
  paper: 'proof' | 'specimen' | 'print' | 'scene' | 'vellum' | 'study' | 'detail' | 'strip' | 'draft' | 'cutout' | 'model-sheet';
}

interface ProjectExhibit extends PaperItem {
  slug: string;
  number: string;
  media?: readonly ProjectCover[];
  opening?: false;
  insetMedia?: readonly ProjectCover[];
  variant: 'editorial' | 'interface' | 'campaign' | 'character' | 'industrial' | 'film-strip' | 'animation';
}

interface ArchiveFragment extends PaperItem {
  projectId: string;
  source?: string;
  crossReference?: true;
  label: string;
  media: readonly ProjectCover[];
}

function image(src: string, alt: string): ProjectCover {
  return { status: 'ready', src: '/projects/' + src, alt };
}

export const archiveEdition = { year: '2026', number: 'SDA–01' };
export const initialFrame: WorldRect = { x: 18, y: 35, width: 1544, height: 770 };
export const archiveHeadingRect: WorldRect = { x: 68, y: 81, width: 390, height: 186 };
const labAnchor: WorldRect = { x: 880, y: 1170, width: 227, height: 159 };

export const exhibits: readonly ProjectExhibit[] = [
  {
    id: 'project-morphe', slug: 'morphe', number: '05', paper: 'print', angle: 0.65, depth: 2,
    variant: 'editorial', rect: { x: 480, y: 81, width: 658, height: 406 },
  },
  {
    id: 'project-roam', slug: 'roam', number: '01', paper: 'proof', angle: -2.2, depth: 2,
    variant: 'interface', rect: { x: 61, y: 291, width: 393, height: 335 },
    media: [
      image('roam/01-daily-plan.webp', 'ROAM 每日行程界面'),
      image('roam/02-route-edit.webp', 'ROAM 行程编辑界面与地图路线'),
      image('roam/03-place-detail.webp', 'ROAM 西湖风景区地点详情'),
    ],
  },
  {
    id: 'project-maritime-silk-road', slug: 'maritime-silk-road', number: '03', paper: 'print', angle: -1.35, depth: 1,
    variant: 'film-strip', rect: { x: 247, y: 856, width: 613, height: 304 },
  },
  {
    id: 'project-elevator-negotiation', slug: 'elevator-negotiation', number: '04', paper: 'scene', angle: 3.6, depth: 2,
    variant: 'film-strip', rect: { x: 1450, y: 584, width: 336, height: 284 },
    media: [image('elevator-negotiation/cover.webp', '电梯新闻游戏中的住宅楼与社区街景')],
  },
  {
    id: 'project-poppiq', slug: 'poppiq', number: '08', paper: 'print', angle: -1.6, depth: 2, opening: false,
    variant: 'campaign', rect: { x: 818, y: 526, width: 458, height: 239 },
  },
  {
    id: 'project-lugou-bridge-lions', slug: 'lugou-bridge-lions', number: '07', paper: 'model-sheet', angle: 2.2, depth: 2, opening: false,
    variant: 'character', rect: { x: 1171, y: 168, width: 373, height: 306 },
    insetMedia: [image('lugou-bridge-lions/merchandise-sheets.webp', '卢沟桥狮子 IP 文创应用设计展板')],
  },
  {
    id: 'project-tact-90', slug: 'tact-90', number: '02', paper: 'specimen', angle: -2.25, depth: 2, opening: false,
    variant: 'industrial', rect: { x: 445, y: 540, width: 341, height: 240 },
  },
  {
    id: 'project-the-last-amusement-park', slug: 'the-last-amusement-park', number: '06', paper: 'print', angle: 1.4, depth: 1, opening: false,
    variant: 'animation', rect: { x: 1478, y: 918, width: 390, height: 205 },
  },
  {
    id: 'project-dining-table-visualization', slug: 'dining-table-visualization', number: '09', paper: 'model-sheet', angle: -1.2, depth: 1, opening: false,
    variant: 'editorial', rect: { x: 963, y: 883, width: 466, height: 239 },
  },
];

export const fragments: readonly ArchiveFragment[] = [
  {
    id: 'poppiq-peach-kv', projectId: 'poppiq', label: 'POPPIQ · 蜜桃款 KV', paper: 'study', angle: 4, depth: 3,
    rect: { x: 1280, y: 558, width: 130, height: 190 },
    media: [image('poppiq/peach-kv.webp', 'POPPIQ 蜜桃款宣传海报')],
  },
  {
    id: 'grip-study', projectId: 'tact-90', source: '作品集 · 第 32 页', label: '握持研究草图', paper: 'vellum', angle: -6, depth: 3,
    rect: { x: 614, y: 697, width: 147, height: 135 },
    media: [image('tact-90/grip-study.webp', '手指按压并握持 TACT-90 外壳的概念草图')],
  },
  {
    id: 'maritime-image-study', projectId: 'lab', source: '作品集 · 第 7 页', label: 'AI 图像实验 · 海丝', paper: 'study', angle: 3,
    rect: labAnchor,
    media: [image('lab/maritime-image-study.webp', '海丝项目 AI 图像实验中的雾霭港口与帆船')],
  },
  {
    id: 'tact-90-exploded-view', projectId: 'tact-90', source: '作品集 · 第 36 页', label: 'TACT-90 · 结构分解', paper: 'detail', angle: 2.45,
    rect: { x: 335, y: 653, width: 111, height: 199 },
    media: [image('tact-90/exploded-view.webp', 'TACT-90 外壳、电子部件与底盖的分解渲染')],
  },
  {
    id: 'roam-wireframe', projectId: 'roam', source: 'ROAM · 原始界面导出', label: 'ROAM · 低保真原型', paper: 'draft', angle: 5.5,
    rect: { x: -146, y: 438, width: 194, height: 208 },
    media: [image('roam/wireframe.webp', 'ROAM 的灰阶网页线框与布局')],
  },
  {
    id: 'maritime-interface-strip', projectId: 'maritime-silk-road', source: '在线演示 · 实站截图', label: '海丝 · 网站界面分镜', paper: 'strip', angle: 1.7,
    rect: { x: 14, y: 846, width: 229, height: 103 },
    media: [
      image('maritime-silk-road/live-routes.webp', '海丝网站的航线总览'),
      image('maritime-silk-road/live-italy.webp', '海丝网站的国家图鉴'),
      image('maritime-silk-road/live-artifacts.webp', '海丝网站的物与路商品卡片'),
    ],
  },
  {
    id: 'resident-sunglasses', projectId: 'elevator-negotiation', label: '电梯游戏 · 墨镜居民', paper: 'cutout', angle: 7, depth: 4,
    rect: { x: 1517, y: 481, width: 71, height: 114 },
    media: [image('elevator-negotiation/resident-sunglasses.webp', '戴墨镜、抱着玩偶的电梯游戏居民角色')],
  },
  {
    id: 'resident-sunflower', projectId: 'elevator-negotiation', label: '电梯游戏 · 向日葵居民', paper: 'cutout', angle: -7, depth: 3,
    rect: { x: 1698, y: 494, width: 78, height: 98 },
    media: [image('elevator-negotiation/resident-sunflower.webp', '手拿向日葵的电梯游戏居民角色')],
  },
  {
    id: 'resident-book', projectId: 'elevator-negotiation', label: '电梯游戏 · 红册居民', paper: 'cutout', angle: 8, depth: 3,
    rect: { x: 1802, y: 743, width: 80, height: 132 },
    media: [image('elevator-negotiation/resident-book.webp', '抱着红色册子的电梯游戏居民角色')],
  },
  {
    id: 'tact-user-note', projectId: 'tact-90', source: '作品集 · 第 32 页', label: 'TACT-90 · 握持细节', paper: 'draft', angle: -6, depth: 2,
    rect: { x: 463, y: 793, width: 117, height: 101 },
    media: [image('tact-90/hand-grip-detail.webp', '手握 TACT-90 设备的局部手绘')],
  },
  {
    id: 'tact-user-story', projectId: 'tact-90', source: '作品集 · 第 32 页', label: 'TACT-90 · 使用情境手绘', paper: 'model-sheet', angle: -1.4, depth: 3,
    rect: { x: 542, y: 817, width: 292, height: 95 },
    media: [
      image('tact-90/use-at-desk.webp', '用户坐在桌前的使用情境'),
      image('tact-90/use-follow-up.webp', '从后方观察坐姿与设备摆放的草图'),
      image('tact-90/use-context.webp', '用户伏在桌边的使用情境草图'),
    ],
  },
  {
    id: 'cat-expressions', projectId: 'the-last-amusement-park', crossReference: true, label: '橘猫 · 表情设定', paper: 'model-sheet', angle: 4, depth: 2,
    rect: { x: 1750, y: 1163, width: 99, height: 76 },
    media: [image('the-last-amusement-park/cat-expressions.webp', '《最后的游乐园》橘猫的表情和头部设定细节')],
  },
  {
    id: 'cat-turnaround', projectId: 'the-last-amusement-park', source: '原画设定集 · 第 14 页', label: '《最后的游乐园》· 橘猫设定', paper: 'model-sheet', angle: -3.4, depth: 1,
    rect: { x: 1485, y: 1162, width: 239, height: 168 },
    media: [image('the-last-amusement-park/cat-turnaround.webp', '橘猫的正面、侧面、背面与表情设定页')],
  },
  {
    id: 'animation-hand-drawn-drafts', projectId: 'the-last-amusement-park', source: '原画设定集 · 第 17 页', label: '《最后的游乐园》· 手绘草稿', paper: 'model-sheet', angle: -2,
    rect: { x: 1128, y: 1250, width: 319, height: 222 },
    media: [image('the-last-amusement-park/hand-drawn-drafts.webp', '游乐园短片的街巷、礼堂与楼梯等场景手绘线稿')],
  },
  {
    id: 'animation-architecture-draft', projectId: 'the-last-amusement-park', label: '《最后的游乐园》· 建筑线稿', paper: 'draft', angle: 4.7,
    rect: { x: 1502, y: 1370, width: 216, height: 157 },
    media: [image('the-last-amusement-park/architecture-linework.webp', '动画设定集里的街道透视与建筑立面线稿')],
  },
  {
    id: 'roam-web-map', projectId: 'roam', source: 'ROAM · 原始界面导出',
    label: 'ROAM · Web 路线规划', paper: 'model-sheet', angle: -3,
    rect: { x: 53, y: 656, width: 235, height: 151 },
    media: [image('roam/web-map.webp', 'ROAM 网页端地图、地点和行程面板')],
  },
  {
    id: 'elevator-gameplay', projectId: 'elevator-negotiation', source: '在线演示 · 实站截图',
    label: '电梯游戏 · 居民协商', paper: 'strip', angle: -3,
    rect: { x: 1823, y: 583, width: 316, height: 114 },
    media: [
      image('elevator-negotiation/residents-screen.webp', '电梯游戏的六层居民楼和走访界面'),
      image('elevator-negotiation/live-resident.webp', '电梯游戏中的居民档案和对话入口'),
    ],
  },
  {
    id: 'lab-porcelain-study', projectId: 'lab', source: '作品集 · 第 7 页',
    label: 'AI 图像实验 · 青花器物', paper: 'study', angle: -3,
    rect: { x: 906, y: 1350, width: 234, height: 150 },
    media: [image('lab/maritime-porcelain-study.webp', '海丝项目 AI 图像实验中的青花器物')],
  },
  {
    id: 'morphe-campaign-visuals', projectId: 'morphe', label: 'MORPHÉ · 品牌主视觉', paper: 'strip', angle: -2.6,
    rect: { x: 516, y: -112, width: 268, height: 170 },
    media: [image('morphe/campaign-visuals.webp', 'MORPHÉ 官网展示的 Fold 与 Flux 品牌视觉海报')],
  },
  {
    id: 'morphe-editorial', projectId: 'morphe', label: 'MORPHÉ · 编辑出版物', paper: 'study', angle: 1.5,
    rect: { x: 842, y: -116, width: 276, height: 174 },
    media: [image('morphe/editorial-spread.webp', 'MORPHÉ 官网展示的 States of Matter 书册跨页')],
  },
  {
    id: 'lugou-lion-design', projectId: 'lugou-bridge-lions', source: '卢沟桥狮子 IP · 原始展板',
    label: '卢沟桥狮子 IP · 角色设定', paper: 'model-sheet', angle: -2.6,
    rect: { x: 1548, y: -30, width: 255, height: 191 },
    media: [
      image('lugou-bridge-lions/character-left.webp', '角色设定展板之一：狮子形象、色卡与动作表'),
      image('lugou-bridge-lions/character-right.webp', '角色设定展板之二：狮子形象、色卡与表情表'),
    ],
  },
  {
    id: 'lugou-lion-merchandise-photo', projectId: 'lugou-bridge-lions', source: '卢沟桥狮子 IP · 原始照片',
    label: '卢沟桥狮子 IP · 周边实拍', paper: 'study', angle: 4,
    rect: { x: 1557, y: 203, width: 174, height: 211 },
    media: [image('lugou-bridge-lions/merchandise-photo.webp', '两款狮子手提袋与配套卡片、包装的实拍')],
  },
];

export const overviewFragments = new Set(['poppiq-peach-kv', 'grip-study', 'roam-web-map']);
export const dossierDetails: Partial<Record<string, { name?: string; format: string; ratio: number; additional?: readonly string[] }>> = {
  morphe: { name: '动态品牌视觉网站', format: '交互网站、品牌识别与传播图版', ratio: 1800 / 925, additional: ['morphe/the-mark.webp', 'morphe/fold-field-study.webp'] },
  roam: { name: '多人旅行协作平台', format: 'App 与 Web 界面样张', ratio: 1.12 },
  'tact-90': { name: '急性应激复位终端', format: '硬件产品渲染、结构图与研究草图', ratio: 586 / 382, additional: ['tact-90/app-overview.webp'] },
  'maritime-silk-road': { name: '海上丝绸之路 · 地中海篇', format: '交互网页与叙事图鉴', ratio: 1800 / 925 },
  'elevator-negotiation': { format: '网页新闻游戏与角色场景', ratio: 1.25 },
  poppiq: { name: 'POPPIQ 商业视觉', format: '广告主视觉、单品海报与系列样张', ratio: 1.89, additional: ['poppiq/lime-kv.webp', 'poppiq/grape-kv.webp', 'poppiq/shopping-street-led.webp'] },
  'lugou-bridge-lions': { format: '角色设定、文创展板与产品实拍', ratio: 2236 / 1570, additional: ['lugou-bridge-lions/merchandise-sheets.webp'] },
  'the-last-amusement-park': { format: '动画短片与角色场景设定', ratio: 1280 / 524 },
  'dining-table-visualization': { format: '信息图与像素插画', ratio: 2172 / 724, additional: [
    'dining-table-visualization/matching-poster.webp', 'dining-table-visualization/needs-poster.webp',
    'dining-table-visualization/boundary-poster.webp', 'dining-table-visualization/cost-poster.webp',
  ] },
};

export const paperItems = [...exhibits, ...fragments];

const readingFragments: Partial<Record<string, readonly string[]>> = {
  poppiq: ['poppiq-peach-kv'],
  roam: ['roam-web-map', 'roam-wireframe'],
  'tact-90': ['grip-study', 'tact-90-exploded-view', 'tact-user-story', 'tact-user-note'],
  'maritime-silk-road': ['maritime-interface-strip'],
  'elevator-negotiation': ['elevator-gameplay'],
  morphe: ['morphe-campaign-visuals', 'morphe-editorial'],
  'lugou-bridge-lions': ['lugou-lion-design', 'lugou-lion-merchandise-photo'],
  'the-last-amusement-park': ['cat-turnaround', 'animation-hand-drawn-drafts'],
};

export function archiveSamples(exhibit: ProjectExhibit, project: Project) {
  const opening = exhibit.media ?? [project.cover];
  const used = new Set(opening.map(({ src }) => src));
  const first = opening[0];
  const label = opening.length > 1 ? 'ROAM · 每日行程、路线编辑与地点收藏' : first.status === 'ready' ? first.alt : '项目封面';
  const samples = [{ id: exhibit.id, label, media: opening }];
  function add(id: string, label: string, cover: ProjectCover) {
    if (cover.status !== 'ready' || used.has(cover.src)) return;
    used.add(cover.src);
    samples.push({ id, label, media: [cover] });
  }
  add(project.cover.src, project.cover.status === 'ready' ? project.cover.alt : '项目封面', project.cover);
  if (opening.length > 1) {
    opening.forEach((cover) => {
      if (cover.status === 'ready') samples.push({ id: cover.src, label: cover.alt, media: [cover] });
    });
  }
  for (const id of readingFragments[project.slug] ?? []) {
    const item = fragments.find((fragment) => fragment.id === id && fragment.projectId === project.slug);
    item?.media.forEach((cover) => add(cover.src, cover.status === 'ready' ? cover.alt : item.label, cover));
  }
  const process = project.caseStudy?.processVisual;
  if (process) add(process.cover.src, process.caption, process.cover);
  const additional = dossierDetails[project.slug]?.additional ?? [];
  const visuals = [...(project.caseStudy?.gallery ?? []), ...(project.caseStudy?.galleryGroups?.flatMap(({ visuals }) => visuals) ?? [])];
  for (const path of additional) {
    const visual = visuals.find(({ cover }) => cover.src === '/projects/' + path);
    if (visual) add(visual.cover.src, visual.caption, visual.cover);
  }
  return samples;
}

export const previewMedia: Partial<Record<string, readonly ProjectCover[]>> = {
  roam: [image('roam/cover.webp', 'ROAM 网页与手机端样张')],
  'tact-90': fragments.filter(({ id }) => id === 'grip-study' || id === 'tact-90-exploded-view').flatMap(({ media }) => media),
  'maritime-silk-road': fragments.find(({ id }) => id === 'maritime-interface-strip')?.media,
  'elevator-negotiation': [
    image('elevator-negotiation/interior-sample.webp', '电梯新闻游戏中的住宅室内场景样张'),
    image('elevator-negotiation/resident-sample.webp', '电梯新闻游戏中的三位居民角色样张'),
  ],
  morphe: fragments.filter(({ projectId }) => projectId === 'morphe').flatMap(({ media }) => media),
  poppiq: [
    image('poppiq/lime-kv.webp', 'POPPIQ 青柠款单品海报'),
    image('poppiq/grape-kv.webp', 'POPPIQ 葡萄款单品海报'),
  ],
  'dining-table-visualization': [
    image('dining-table-visualization/character-lineup.webp', '盲盒饭局的五位像素角色'),
    image('dining-table-visualization/network-triptych.webp', '盲盒饭局三联社交关系网络图'),
  ],
  'lugou-bridge-lions': [
    image('lugou-bridge-lions/character-left.webp', '卢沟桥狮子 IP 的角色设定展板'),
    image('lugou-bridge-lions/merchandise-photo.webp', '卢沟桥狮子 IP 文创周边实拍'),
  ],
};

function boundsFor(items: readonly WorldRect[], margin: number): WorldRect {
  const x = Math.min(...items.map((item) => item.x)) - margin;
  const y = Math.min(...items.map((item) => item.y)) - margin;
  const right = Math.max(...items.map((item) => item.x + item.width)) + margin;
  const bottom = Math.max(...items.map((item) => item.y + item.height)) + margin;
  return { x, y, width: right - x, height: bottom - y };
}

export const worldBounds = boundsFor([initialFrame, archiveHeadingRect, ...paperItems.map(({ rect }) => rect)], 100);
export const overviewBounds = boundsFor([archiveHeadingRect, ...exhibits.map(({ rect }) => rect)], 42);

export const labRegion = { id: 'lab', number: '', anchor: labAnchor, title: 'AI 图像实验' };
export const archiveRegions = [
  ...exhibits.map(({ slug, number, rect }) => ({ id: slug, number, anchor: rect })),
  labRegion,
];

export function archiveRegion(region: (typeof archiveRegions)[number]): WorldRect {
  const items = [region.anchor, ...fragments.filter((item) => item.projectId === region.id && !item.crossReference).map((item) => item.rect)];
  return boundsFor(items, 32);
}
