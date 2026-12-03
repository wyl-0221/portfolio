import type { ProjectCover } from './types';

interface LabEntry {
  id: string;
  category: string;
  title: string;
  description: string;
  steps: readonly string[];
  media: readonly ProjectCover[];
  projectSlug?: string;
}

const media = (src: string, alt: string): ProjectCover => ({ status: 'ready', src: '/projects/' + src, alt });

export const labEntries: readonly LabEntry[] = [
  {
    id: 'maritime-generated-art', category: 'AI 图像与网页叙事',
    title: '让图像服务于海丝网站的叙事',
    description: '为海上丝绸之路科普网站制作油画风图像，围绕航海氛围与物证展示两种使用场景组织素材。',
    steps: ['按航线、国家和物证整理内容', '生成油画风场景与器物图像', '将图像放回网页，配合分级导航和双语内容检查阅读'],
    media: [
      media('lab/maritime-image-study.webp', '雾港与帆船的油画风氛围图'),
      media('lab/maritime-porcelain-study.webp', '青花器物的 AI 图像实验'),
    ],
    projectSlug: 'maritime-silk-road',
  },
  {
    id: 'amusement-park-animation', category: 'AI 辅助动画',
    title: '从角色与色彩设定到动画成片',
    description: '《最后的游乐园》设定集记录了 AI 在剧本构想、角色迭代和场景概念中的辅助。本人参与动画绑定、声音与音乐、特效剪辑和合成。',
    steps: ['建立乐园与废墟的两套色彩', '整理角色动作与场景设定', '通过动画、声音和合成完成镜头'],
    media: [
      media('the-last-amusement-park/color-script.webp', '乐园与废墟的两套色彩脚本'),
      media('the-last-amusement-park/poster.webp', '动画短片中的橘猫与城市废墟'),
    ],
    projectSlug: 'the-last-amusement-park',
  },
  {
    id: 'codex-archive', category: 'Codex Agent 开发',
    title: '把作品档案做成可验证的网页',
    description: '为这个作品集设定真实素材、稳定展品标识和纸张交互约束，再用 Codex 实现与检查档案预览、项目分区及键盘操作。',
    steps: ['明确素材来源、页面范围与验收点', '复用项目数据与展品坐标实现交互', '检查素材加载、手机布局与退出聚焦后的焦点恢复'],
    media: [media('lab/codex-archive-review.webp', '用浏览器验收 TACT-90 档案样张翻页与聚焦状态')],
  },
  {
    id: 'morphe-fold-field', category: '创意编程',
    title: '允许读者干预的品牌线场',
    description: 'MORPHÉ 官网用折叠线场作为动态品牌语言。访客可以移动或拖拽改变它，并暂停持续动效。',
    steps: ['建立品牌字标与折叠线场的视觉关系', '将指针输入映射到线场变化', '保留暂停控制，便于静态阅读品牌内容'],
    media: [media('morphe/website-cover.webp', 'MORPHÉ 官网首屏的生成式折叠线场')],
    projectSlug: 'morphe',
  },
];
