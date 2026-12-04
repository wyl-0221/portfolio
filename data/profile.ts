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
  biography: '我关注人如何理解信息、做出决策，并通过界面或实体交互完成任务。我的实践覆盖 App、Web 与智能硬件，从梳理场景和需求开始，推进到信息架构、交互原型、视觉设计与网页实现。',
  interests: '正在寻找交互设计、UI/UX 与用户体验设计方向的实习。',
  capabilities: [
    { title: '研究与定义', body: '场景分析、竞品分析、用户画像、用户旅程、需求优先级' },
    { title: '交互与界面', body: '信息架构、用户流程、交互状态、线框图、高保真界面、原型与组件规范' },
    { title: '实现与验证', body: '网页布局与交互开发、浏览器验收、AI 辅助视觉与开发工作流' },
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
