import type { ProjectCover } from './types';

interface LabEntry {
  id: string;
  title: string;
  description: string;
  process: readonly { title: string; text: string }[];
  revision: string;
  media: readonly ProjectCover[];
  projectSlug?: string;
  showFilm?: true;
}

interface LabGroup {
  id: string;
  title: string;
  description: string;
  entries: readonly LabEntry[];
}

const media = (src: string, alt: string): ProjectCover => ({ status: 'ready', src: '/projects/' + src, alt });

export const labGroups: readonly LabGroup[] = [
  {
    id: 'text-to-image',
    title: '文生图与参考图生成',
    description: '用 ChatGPT、豆包生成素材，再根据产品辨识、角色一致性和图版用途取舍。POPPIQ 和盲盒饭局两组案例展示的素材图片均由 AI 生成。',
    entries: [
      {
        id: 'poppiq-generation',
        title: 'POPPIQ 气泡水',
        description: '从字标、罐身到夏季主 KV，再把三款口味转成电商、社媒和户外广告样张。',
        process: [
          { title: '建立生成目标', text: '用冰水、气泡和水果确定夏季视觉。把生成任务拆成字标候选、罐身包装和场景，分别比较字标辨识度、口味区分和产品主体。' },
          { title: '用罐身作参考', text: '主 KV 把青柠、蜜桃与葡萄放在同一片水面上。单品图沿用对应罐身，用水果、光线和局部场景强化不同风味。' },
          { title: '按媒介重新组织', text: '电商横幅给品牌、产品与行动文案留出独立位置；社媒更多展示口味与夏日情境；灯箱和户外大屏优先保证远距离能分辨三款产品。' },
        ],
        revision: '保留橙、粉、青绿三版字标和蜜桃罐身的候选。方案收敛到红色主标识，用罐身颜色和水果图形区分三种口味。',
        media: [
          media('poppiq/logo-route-orange.webp', '字标候选 · 橙色方案'),
          media('poppiq/packaging-variation.webp', '包装候选 · 蜜桃罐身配色与图形比例'),
          media('poppiq/campaign-kv.webp', '定稿 · 三味夏季主 KV'),
          media('poppiq/metro-panels.webp', '媒介延展 · 地铁灯箱样张'),
        ],
        projectSlug: 'poppiq',
      },
      {
        id: 'dining-table-graphics',
        title: '盲盒饭局信息可视化',
        description: '用像素角色、餐桌场景和关系图，把陌生人饭局拆成四个可连续阅读的主题。',
        process: [
          { title: '拆分画面任务', text: '四张图版分别回答饭局怎么匹配、参与者想要什么、平台能介入到哪里，以及付费如何影响连接。相应素材拆为人物、场景、关系图和图标。' },
          { title: '保持角色与符号一致', text: '用同一组五位角色对照头像、表情和全身设定。通过发型、服装和随身物品维持辨识度，用对话框和图标区分偏好、对话和平台动作。' },
          { title: '把素材编成说明图', text: '匹配图用流程表示从偏好到拼桌；关系图并排展示连接变化；费用主题用账单、天平和两种社交空间对照。' },
        ],
        revision: '已有图版保留不同信息层级：三幕餐桌用来读情境，三联关系图用来读连接，完整海报把角色、流程和说明排进同一叙事。三者在页面上可以直接对照。',
        media: [
          media('dining-table-visualization/character-lineup.webp', '角色基准 · 五位像素角色'),
          media('dining-table-visualization/table-triptych.webp', '场景表达 · 三幕餐桌变化'),
          media('dining-table-visualization/network-triptych.webp', '关系表达 · 三联网络图'),
          media('dining-table-visualization/matching-poster.webp', '完整图版 · 一桌饭的匹配解剖'),
        ],
        projectSlug: 'dining-table-visualization',
      },
      {
        id: 'maritime-generated-art',
        title: '海上丝绸之路',
        description: '将油画风图像用于科普网页，分别组织航海氛围、器物特写和图像展览。',
        process: [
          { title: '按阅读场景选素材', text: '港口、帆船的氛围稿用于进入航海叙事；器物图更强调轮廓与材质，便于近距离辨认。' },
          { title: '回到网页检查', text: '在实际网页中结合分类、导航和双语内容检查图像用途。' },
        ],
        revision: '将场景图与器物图分开组织，分别承担氛围引导和内容说明。',
        media: [
          media('lab/maritime-image-study.webp', '生成图 · 雾港与帆船'),
          media('maritime-silk-road/02-gallery.webp', '网页应用 · 图像展览页面'),
        ],
        projectSlug: 'maritime-silk-road',
      },
    ],
  },
  {
    id: 'image-to-video',
    title: '图生视频与动画制作',
    description: '从角色和场景画面出发，组织镜头、声音和剪辑。这里用设定集与成片呈现可核对的制作过程。',
    entries: [
      {
        id: 'amusement-park-animation',
        title: '《最后的游乐园》',
        description: '团队使用 AI 辅助剧本构想、角色迭代与场景概念探索。我参与动画与绑定、声音与音乐、特效剪辑与合成。',
        process: [
          { title: '用静帧确立角色和世界', text: '橘猫的三视图与表情设定统一体态和情绪表达，手绘场景草稿梳理街巷与建筑。两套色彩脚本分别定义现实废墟和橘猫想象中的乐园。' },
          { title: '从设定进入镜头', text: '把角色表情、动作与空间关系放到镜头序列中看，结合动画和绑定处理角色动作，再用声音、音乐和特效配合画面变化。' },
          { title: '剪辑与合成', text: '用冷绿、蓝灰和暖金、褪橙的对照提示现实与想象，剪辑和合成衔接这两种段落，最后以正片检查叙事是否连贯。' },
        ],
        revision: '可把设定集中的两套色彩、橘猫角色设定和成片剧照并列，看到同一角色如何跨越两个视觉状态。',
        media: [
          media('the-last-amusement-park/cat-turnaround.webp', '原画设定 · 橘猫三视图与表情'),
          media('the-last-amusement-park/color-script.webp', '色彩脚本 · 乐园与废墟'),
          media('the-last-amusement-park/hand-drawn-drafts.webp', '手绘过程 · 街巷与建筑草稿'),
          media('the-last-amusement-park/poster.webp', '成片剧照 · 橘猫与城市废墟'),
        ],
        projectSlug: 'the-last-amusement-park',
        showFilm: true,
      },
    ],
  },
  {
    id: 'codex-development',
    title: 'Codex 代码开发',
    description: '把设计要求转成清晰的实现范围与验收条件，用浏览器、构建结果和线上版本检查交付。',
    entries: [
      {
        id: 'codex-archive',
        title: '用 Codex 开发与维护作品集',
        description: '围绕同一份项目数据，搭建了空间画布、可筛选目录和案例页。设计规则、项目结构和发布步骤随仓库维护。',
        process: [
          { title: '定义实现范围', text: '先确定纸张画布、目录和案例页各自承担的浏览任务，记录素材来源、项目标识、界面约束和每轮改动范围。' },
          { title: '实现可操作的原型', text: '让作品共享封面和案例链接，再接入拖拽、缩放、作品拾取、图版切换以及返回和关闭后的状态恢复。' },
          { title: '测试并发布', text: '用浏览器核对桌面与手机、键盘焦点和案例深链接，运行类型检查和生产构建，发布 GitHub Pages 后复查线上页面。' },
        ],
        revision: '画布从静态展示迭代到可拖动、可聚焦；案例图片从逐张显现改成轻量预览图集中显示，放大再加载细节；阅读样式从项目专属布局收敛到共享模板，最后按反馈统一为白底、黑白灰界面。',
        media: [media('lab/codex-archive-review.webp', '浏览器验收记录 · TACT-90 档案样张翻页与聚焦')],
      },
      {
        id: 'morphe-fold-field',
        title: 'MORPHÉ 官网交互',
        description: '动态折叠线场与静态标记共用品牌视觉语言。',
        process: [
          { title: '让指针参与构图', text: '把指针移动和拖拽映射到线场形态，让折叠、弯曲与回弹可以直接操作。' },
          { title: '保留控制和阅读路径', text: '提供暂停动效的入口，并保留清楚的章节导航，可以继续查看标识、材质与传播应用。' },
        ],
        revision: '可在官网对照交互首屏与 Identity 章节，观察线场的动势如何被归纳成三道静态折线。',
        media: [
          media('morphe/website-cover.webp', '交互首屏 · 可拖动的动态折叠线场'),
          media('morphe/the-mark.webp', '静态标记 · 从折叠关系归纳出的三道折线'),
        ],
        projectSlug: 'morphe',
      },
    ],
  },
];
