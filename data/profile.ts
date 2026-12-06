const email = import.meta.env.VITE_PUBLIC_CONTACT_EMAIL?.trim();
const resume = import.meta.env.VITE_PUBLIC_RESUME_URL?.trim();
const validEmail = email && /^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$/i.test(email);
const validResume = resume && /^(?:\/[^/\\]|https:\/\/)/i.test(resume);
const contactEmail = validEmail ? email : '3222379273@qq.com';
const contactPhone = '15533032734';

export const profile = {
  name: '王右琳',
  headline: '交互设计与用户体验设计',
  education: { school: '哈尔滨工业大学', program: '数字媒体艺术 · 本科', graduation: '2028 届' },
  biography: '我在哈尔滨工业大学学习数字媒体艺术，关注人们如何理解信息、表达偏好和共同做决定。我从具体场景梳理需求，再用流程、原型和界面检验设计思路。除了 App 与 Web，我也用信息图、互动游戏和动画呈现复杂议题。',
  interests: '正在寻找交互设计、UI/UX 与用户体验设计方向的实习。',
  capabilities: [
    { title: '产品与交互设计', body: '独立梳理 ROAM 的多人旅行协作流程，设计 App、Web 与组件规范。在 TACT-90 团队中负责前期资料分析和配套 App 高保真界面。', projects: ['roam', 'tact-90'] },
    { title: '信息可视化与数字叙事', body: '用信息图和像素插画拆解饭局匹配、社交需求和付费连接。围绕居民走访与协商，展示社区加装电梯议题中的不同立场。', projects: ['dining-table-visualization', 'elevator-negotiation'] },
    { title: '品牌视觉与网页交互', body: '以可拖动的折叠线场呈现 MORPHÉ 的动态品牌识别，在 POPPIQ 中用包装、广告主视觉和不同媒介的样张组织同一套品牌视觉。', projects: ['morphe', 'poppiq'] },
    { title: 'AI 辅助创作与实现', body: '用 AI 辅助探索航海场景、动画角色和视觉概念，结合网页或成片检查素材是否适合叙事。用 Codex 实现和检查作品集的空间浏览与移动端体验。', projects: ['maritime-silk-road', 'the-last-amusement-park'] },
  ],
  awards: [
    '全国大学生计算机设计大赛 · 国家三等奖',
    '全国大学生数字媒体科技作品及创意竞赛 · 全国二等奖',
    '全国大学生数字媒体科技作品及创意竞赛 · 省级三等奖',
  ],
  contact: {
    email: { label: contactEmail, href: 'mailto:' + contactEmail },
    phone: { label: contactPhone, href: 'tel:+86' + contactPhone },
  },
  resumeUrl: validResume ? resume : undefined,
};
