import { roamGalleries } from './roam-ui';
import type { CaseVisual, EditorialChapter, WalkthroughStep } from './types';

export const roamChapters = [
  { id: 'opening', number: '01', title: '项目概述', english: 'Project Opening' },
  { id: 'challenge', number: '02', title: '场景挑战', english: 'Design Challenge' },
  { id: 'research', number: '03', title: '研究与洞察', english: 'Research & Insights' },
  { id: 'strategy', number: '04', title: '产品策略', english: 'Product Strategy' },
  { id: 'interaction', number: '05', title: '核心交互', english: 'Interaction Experience' },
  { id: 'cross-platform', number: '06', title: '跨端设计', english: 'Cross-platform Design' },
  { id: 'evolution', number: '07', title: '方案迭代', english: 'Design Evolution' },
  { id: 'design-spec', number: '08', title: '设计系统', english: 'Design System' },
  { id: 'outcome', number: '09', title: '成果与反思', english: 'Outcome & Reflection' },
] as const satisfies readonly EditorialChapter[];

export const roamOpening = {
  headline: ['Travel', 'Together.'] as const,
  name: '一起漫游',
  goal: '让同行者共同选地点、做决定，并在出发后看到同一份最新行程。',
  field: '产品设计 · 旅行协作',
  platform: '移动端 App + 网页端 Web',
  delivery: '跨端高保真界面、交互方案与组件规范',
};

export const personas = [
  { role: '旅行组织者', task: '汇总地点，平衡兴趣和路线，最后发布可执行的计划。', friction: '信息散在群聊与地图里，临时改动后还要逐个通知。' },
  { role: '普通参与者', task: '了解已有计划、说清自己的偏好，并及时收到变更。', friction: '候选地点与讨论上下文难找，表达意见要在多个入口之间来回切换。' },
];

export const journey = [
  { phase: '发起旅行', issue: '群里反复确认目的地与日期', response: '创建旅行并邀请成员' },
  { phase: '收集信息', issue: '攻略与地点链接在不同工具中', response: '共享收藏与推荐理由' },
  { phase: '协调意见', issue: '群聊难以回看各成员的选择', response: '三级偏好、汇总与协商' },
  { phase: '制订行程', issue: '时间表难以看出地理关系', response: '地图和时间轴联动' },
  { phase: '旅行执行', issue: '改动容易被新消息覆盖', response: '同步计划与变更提醒' },
];

export const researchPlates: Record<'personas' | 'journey', CaseVisual> = {
  personas: {
    cover: { status: 'ready', src: '/projects/roam/research-personas.png', alt: '原稿中的两类假设角色，旅行组织者与普通参与者' },
    caption: '图 03a · 假设角色原稿节选，作品集第 8 页', size: [1722, 459], detail: 'scroll',
  },
  journey: {
    cover: { status: 'ready', src: '/projects/roam/research-journey.png', alt: '原项目旅程图，从旅行发起、信息收集、意见协调到行程制定与旅行执行' },
    caption: '图 03b · 五阶段旅程推演节选，作品集第 11 页', size: [1756, 562], detail: 'scroll',
  },
};

export const competitiveNotes = [
  { lens: '旅行规划', examples: 'Wanderlog / TripIt', implication: '借鉴旅行项目集中管理和时间层级，把地点协商纳入行程确定前。' },
  { lens: '地点发现与路线', examples: '携程 / 马蜂窝 / 高德地图 / Google Maps', implication: '地点发现和地图是规划基础，团队仍需讨论何时、与谁以及是否前往。' },
  { lens: '结构化协作', examples: 'Notion / Splitwise', implication: '借鉴协作状态与成员行动可见性，组织地点推荐、偏好和变更。' },
];

export const priorities = [
  { level: 'P0', title: '协作主链', tasks: ['创建和邀请', '共享收藏', '偏好表达与汇总', '地图和时间轴', '发布与同步'] },
  { level: 'P1', title: '增强规划', stage: '后续规划', tasks: ['权限', '时间冲突提示', '版本对比', '费用协作'] },
  { level: 'P2', title: '扩展情境', stage: '扩展方向', tasks: ['AI 行程建议', '附近推荐', '旅行回顾'] },
];

export const opportunityMap = [
  { issue: '信息散在不同工具', opportunity: '保留推荐人与理由', mechanism: '团队共享地点收藏夹' },
  { issue: '成员意见难以汇总', opportunity: '让共识与分歧都可见', mechanism: '逐地点偏好表达与团队统计' },
  { issue: '路线与时间难以同时判断', opportunity: '在同一视图检查两种信息', mechanism: '地图与每日时间轴联动' },
  { issue: '临时调整造成计划不同步', opportunity: '让同伴知道哪些安排变了', mechanism: '发布新版行程与变更提醒' },
];

const visuals = new Map(roamGalleries.flatMap((group) => group.visuals.map((visual) => [visual.cover.src, visual] as const)));
export function roamVisual(stem: string) {
  return visuals.get('/projects/roam/' + stem + '.webp');
}
function plates(...stems: string[]) {
  return stems.flatMap((stem) => {
    const visual = roamVisual(stem);
    return visual ? [visual] : [];
  });
}

export const walkthrough: readonly WalkthroughStep[] = [
  { title: '创建并邀请', task: '组织者先建立旅行空间，再邀请同行者加入。',
    decision: '创建时优先填写目的地、日期等必要信息。邀请入口集中在同一页，显示成员加入状态。',
    visuals: plates('app-create', 'app-invite') },
  { title: '共同收藏地点', task: '成员收集地点，给同行者留下推荐理由。',
    decision: '共享卡片保留地点、推荐人和理由。需要进一步判断时，再读地点详情。',
    visuals: plates('app-saved-places', 'app-saved-detail') },
  { title: '表达地点偏好', task: '每位成员按自己的兴趣逐个回应候选地点。',
    decision: '一屏只判断一个地点，用三级偏好区分期待程度，让每个人先给出自己的选择。',
    visuals: plates('app-vote') },
  { title: '查看结果并协商', task: '成员查看偏好分布，识别有共识与需要讨论的地点。',
    decision: '统计面板帮助团队发现分歧；结果作为讨论依据，候选地点仍由团队决定。',
    visuals: plates('app-preference-results', 'web-preferences') },
  { title: '编排行程与校对路线', task: '组织者分配每天的地点、顺序和停留时间。',
    decision: 'Web 将共享地点、地图、时间轴并列。把地点拖入时间轴后，可以用地图检查新路线。',
    visuals: plates('web-map', '02-route-edit') },
  { title: '发布并同步变更', task: '成员查看发布后的行程，出发后及时跟进变化。',
    decision: '把修改信息放进行程变更提醒，成员可回到当天计划，确认集合时间和地点。',
    visuals: plates('app-change-notice', '01-daily-plan') },
];

export const sharedProjectObjects = ['成员', '地点与收藏', '偏好与投票', '每日行程', '变更记录'];

export const platformRoles = [
  { name: 'App', title: '协作与旅途中查看', work: '发现并收藏地点、逐地点表达偏好、查看当天行程与变更。',
    tasks: ['收藏地点', '表达偏好', '查看行程与变更'], visuals: plates('app-itinerary-overview') },
  { name: 'Web', title: '规划与偏好对照', work: '从共享收藏拖入时间轴、结合地图校对路线，并对照成员偏好。',
    tasks: ['地图与时间轴编排', '校对路线', '对照成员偏好'], visuals: plates('web-map') },
];

export const evolutions = [
  { problem: '创建表单过早要求补充细节', prior: '初稿包含预算范围和旅行主题。', change: '把这两项移到创建后填写，先完成旅行和邀请。' },
  { problem: '收藏卡片信息过密', prior: '卡片承载了超出决策所需的信息。', change: '主卡只保留图片、地点名、推荐人、理由及感兴趣人数，详细信息进详情。' },
  { problem: '同屏投票需要同时判断多个地点', prior: '投票页会在一屏呈现三个地点。', change: '改为一屏讨论一个地点，再查看汇总。' },
];

export const iterationPair = plates('wireframe-web-02', 'web-map');
export const limitations = '当前交付以高保真界面和流程设计为主。场景假设、两类角色及旅程地图仍需通过访谈和问卷验证。后续可用原型分别验证邀请加入、偏好协商、编排与变更同步。';
