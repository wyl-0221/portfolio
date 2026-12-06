import type { ProjectCover } from './types';

interface LabEntry {
  id: string;
  category: string;
  title: string;
  description: string;
  media: readonly ProjectCover[];
  projectSlug?: string;
}

const media = (src: string, alt: string): ProjectCover => ({ status: 'ready', src: '/projects/' + src, alt });

export const labEntries: readonly LabEntry[] = [
  {
    id: 'dining-table-graphics', category: '信息可视化',
    title: '把一次盲盒饭局拆成四张信息图',
    description: '先用匹配流程图交代陌生人怎么坐到同一桌，再从社交需求、平台把关和付费连接三个角度继续追问。五位像素角色贯穿不同图版，帮助读者辨认同一角色在不同情境中的变化。',
    media: [
      media('dining-table-visualization/matching-flow.webp', '从社交偏好到饭局匹配的流程'),
      media('dining-table-visualization/network-triptych.webp', '三组关系网络展示饭桌上的联系变化'),
    ],
    projectSlug: 'dining-table-visualization',
  },
  {
    id: 'maritime-generated-art', category: 'AI 图像与网页叙事',
    title: '海丝图像从氛围稿进入网页',
    description: '油画风港口与帆船用来探索航海叙事的气氛，器物图像用于探索更近距离的观看。把图像和实站图像展览并列，观察画面如何配合导航、分类和内容层级。',
    media: [
      media('lab/maritime-image-study.webp', '雾港与帆船的油画风氛围图'),
      media('maritime-silk-road/02-gallery.webp', '海丝网站的图像展览页面'),
    ],
    projectSlug: 'maritime-silk-road',
  },
  {
    id: 'amusement-park-animation', category: 'AI 辅助动画',
    title: '用两套色彩区分橘猫眼中的世界',
    description: '《最后的游乐园》团队用 AI 辅助剧本构想、角色迭代和场景概念探索。设定集以冷绿蓝灰区分废墟，以暖金和褪橙表现想象中的乐园。我参与动画与绑定、声音与音乐、特效剪辑与合成。',
    media: [
      media('the-last-amusement-park/color-script.webp', '乐园与废墟的两套色彩脚本'),
      media('the-last-amusement-park/poster.webp', '动画短片中的橘猫与城市废墟'),
    ],
    projectSlug: 'the-last-amusement-park',
  },
  {
    id: 'codex-archive', category: 'Codex Agent 开发',
    title: '用 Codex 实现和检查空间档案',
    description: '把同一组作品接入空间画布、目录和详情页，再在浏览器里检查图版切换、手机排版与键盘操作。验收画面记录了 TACT-90 的档案预览，关闭预览后可以接着探索画布。',
    media: [media('lab/codex-archive-review.webp', '用浏览器验收 TACT-90 档案样张翻页与聚焦状态')],
  },
  {
    id: 'morphe-fold-field', category: '创意编程',
    title: '让指针改变 MORPHÉ 的折叠线场',
    description: '官网把折叠、弯曲和回弹变成可操作的品牌图形。访客可以移动指针或拖拽改变线场，也可以暂停动效，再到识别章节对照由三道折线构成的静态标记。',
    media: [media('morphe/website-cover.webp', 'MORPHÉ 官网首屏的生成式折叠线场')],
    projectSlug: 'morphe',
  },
];
