import type { CaseVisual, Project } from './types';
import { diningTable } from './dining-table.ts';
import { poppiq } from './poppiq.ts';
import { roamDesignSpec, roamGalleries } from './roam-ui.ts';

function visual(path: string, caption: string): CaseVisual {
  return { cover: { status: 'ready', src: '/projects/' + path, alt: caption }, caption };
}

export const projects: readonly Project[] = [
  {
    slug: 'roam',
    title: 'ROAM',
    summary: '面向国内城市自由行的多人旅行协作平台。',
    category: '产品设计',
    cover: {
      status: 'ready',
      src: '/projects/roam/cover.webp',
      alt: 'ROAM 的网页地图、行程编辑和地点详情界面',
    },
    caseStudy: {
      role: '个人项目。负责场景与竞品分析、需求优先级、信息架构、跨端交互及高保真界面。',
      background: '面向 3–6 人国内城市自由行。组织者需要把攻略、地图和群聊里的地点整理成能执行的路线，其他成员也需要参与选址和确认变更。',
      research: '对比了旅行规划、地图服务与团队协作工具，结合旅行组织者和普通参与者两类假设角色梳理旅程。画像与旅程是设计推演。',
      requirements: '将地点和推荐理由放入共享收藏，让成员表达偏好；行程制定时同步查看路线和时间，变更后让团队看到同一版本。',
      decisions: 'App 负责轻量协作和现场查看，Web 负责地图编排、路线检查及团队偏好对比。',
      interaction: '创建旅行并邀请成员 → 收藏地点 → 逐地点表达偏好 → 查看统计 → 拖入时间轴编排 → 检查地图路线 → 发布变更。',
      iterations: '低保真阶段把预算和主题移至创建后；减少收藏卡片字段；把投票从同屏多个地点调为一屏一个地点。',
      finalDesign: 'App 与 Web 共用旅行项目、成员、地点和行程信息。参与者在 App 内收藏、投票和接收变更。组织者在 Web 端同时对照地图与时间轴，再发布团队行程。',
      outcome: '案例收录 18 张 App 高保真界面、3 张 Web 工作台、9 张低保真原型和 5 个组件样张。',
      galleryGroups: roamGalleries,
      designSpec: roamDesignSpec,
    },
  },
  poppiq,
  {
    slug: 'tact-90',
    title: 'TACT-90',
    summary: '面向 ICU 和急诊医护人员的急性应激复位软硬件交互设计。',
    category: '交互设计',
    cover: {
      status: 'ready',
      src: '/projects/tact-90/cover.webp',
      alt: 'TACT-90 握持设备的银蓝色半透明外壳产品渲染',
    },
    caseStudy: {
      role: '团队项目。负责前期资料调研分析和配套 App 的高保真界面制作。终端设计为团队成果。',
      background: '为 ICU 和急诊医护人员在高压事件后、有条件短暂停下时，探索短时触觉辅助体验。',
      research: '梳理 ICU 工作压力相关文献与交接班短时练习案例，从临床时间窗口可能碎片化的线索推导出随时中断的交互约束。',
      requirements: '体验在设备上可自主启动与随时退出，尽量减少屏幕依赖，区分正常触觉反馈与设备异常信号。',
      decisions: '掌心终端承担核心触觉流程，App 承担设备连接、流程说明、反馈设置和可选回顾。90 秒是概念原型的目标时长。',
      interaction: '主动启动 → 握持与释放 → 可选节律呼吸 → 按压确认与认知标记 → 结束。放下或主动停止后回到待机。',
      finalDesign: '设备造型、握持方式和组件分解与 App 高保真设计共同呈现。',
      outcome: '交付软硬件协同交互概念、状态规则和配套 App 界面。',
      processVisual: visual('tact-90/grip-study.webp', '握持与按压方式研究草图'),
      gallery: [
        visual('tact-90/app-overview.webp', '配套 App 高保真界面选摘'),
        visual('tact-90/exploded-view.webp', '终端结构分解渲染'),
      ],
    },
  },
  {
    slug: 'maritime-silk-road',
    demo: { url: 'https://wyl-0221.github.io/portfolio-demos/silk-road/', label: '浏览海丝网站' },
    title: 'Maritime Silk Road',
    summary: '已进行实际开发的海上丝绸之路数字叙事网站。',
    category: '数字叙事',
    cover: {
      status: 'ready',
      src: '/projects/maritime-silk-road/cover.webp',
      alt: '海上丝绸之路网站的深蓝海浪首屏与「从中国出发，遇见地中海」标题',
    },
    caseStudy: {
      role: '团队项目。负责部分网页开发及网站图像素材的 AI 生成。',
      background: '面向文化科普，将海上丝绸之路的航线、国家与物证组织成可探索的网页内容。',
      requirements: '科普内容跨越多个时代，既包含地理路线，也有国家、器物与交流故事。读者需要先建立全局认知，再沿感兴趣的主题读下去。',
      decisions: '首页同时放置「探索航线」和「国家图鉴」。航线页用历史时间轴串联事件，国家页将快速事实和正文分开，「物与路」则从站点卡片进入具体商品。',
      interaction: '从首屏进入航线总览，横向阅读历史节点；也可以从国家图鉴直接进入某个国家，或用「物与路」的前后箭头浏览不同地区的商品。顶部提供中英文切换。',
      finalDesign: '站点以深海蓝、油画风图像和统一导航串起航线总览、国家图鉴、物与路、古今交汇和航海日志。网页使用 HTML、CSS、JavaScript 和 Canvas 视觉。',
      outcome: '团队网站已提供在线演示。可从首屏试走「探索航线 → 历史时间轴」或「物与路 → 商品卡片」两条阅读路径。',
      gallery: [
        visual('maritime-silk-road/live-routes.webp', '航线总览与历史时间轴'),
        visual('maritime-silk-road/live-italy.webp', '国家图鉴 · 意大利页面'),
        visual('maritime-silk-road/live-artifacts.webp', '物与路 · 地区商品卡片'),
      ],
    },
  },
  {
    slug: 'elevator-negotiation',
    demo: { url: 'https://wyl-0221.github.io/portfolio-demos/elevator-game/', label: '试玩新闻游戏' },
    title: '《梯梯，你往哪里停？》',
    summary: '围绕老旧小区加装电梯与居民协商机制的新闻互动游戏。',
    category: '新闻游戏',
    cover: {
      status: 'ready',
      src: '/projects/elevator-negotiation/live-start.webp',
      alt: '新闻游戏实际首页，中央是老旧小区楼房与开始游戏入口',
    },
    caseStudy: {
      role: '团队项目。负责游戏网站搭建开发，以及游戏场景图片的 AI 生成。',
      background: '以老旧小区加装电梯为议题，将不同楼层住户的出行、采光、补偿与费用诉求转成可操作的协商过程。',
      requirements: '让玩家通过走访与方案选择理解居民的分歧，并能看到资源消耗、费用分配与表决之间的关系。',
      decisions: '让玩家扮演社区协调员，以 6 点走访精力面对 12 户居民，在信息有限时决定访问和协商优先级。',
      interaction: '从开始界面进入政策视频，继续翻阅居民楼剧情；进入主场景后按楼层走访，再选择电梯方案、调整资金分摊，最后进入居民会议和表决。',
      finalDesign: '主场景以整栋居民楼组织走访入口，剧情图和人物立绘交代不同住户的立场。有限走访次数让未被访问的居民也可能影响后续协商。',
      outcome: '已提供可在线试玩的网页。建议从开场政策视频进入居民楼，先尝试两类住户的对话，再继续做方案选择。',
      gallery: [
        visual('elevator-negotiation/residents-screen.webp', '走访主场景 · 六层楼、12 户居民与行动精力'),
        visual('elevator-negotiation/live-resident.webp', '居民档案 · 公开诉求、剩余精力和对话入口'),
        visual('elevator-negotiation/interior-sample.webp', '游戏住宅室内场景'),
      ],
    },
  },
  {
    slug: 'morphe',
    demo: { url: 'https://wyl-0221.github.io/portfolio-demos/morphe/', label: '打开品牌官网' },
    title: 'MORPHÉ',
    summary: 'MORPHÉ 立先锋概念设计品牌的官方视觉网站，以生成式动态识别呈现品牌。',
    category: '品牌视觉网站',
    cover: {
      status: 'ready',
      src: '/projects/morphe/website-cover.webp',
      alt: 'MORPHÉ 官网首屏截图，流动的折叠线场穿过品牌字标',
    },
    caseStudy: {
      background: '为立先锋概念设计品牌呈现生成式动态识别。官网从“形态持续变化”的品牌想法出发，逐步展示标识、材质、作品系列及传播应用。',
      requirements: '访客进入首屏时可以直接感知动态识别，并能经章节导航迅速找到标识规范、材质实验、系列作品或传播物料。',
      decisions: 'Fold Field 用连续纤维表现折叠、弯曲和回弹。Identity 把动势收束成三道折线标记，再用同一几何关系组织字标、色彩、海报和版式。粗体字标与斜体衬线分别承担识别和编辑叙述。',
      interaction: '在首屏移动指针或拖动线场，界面会改变折叠形态。网站提供 Pause motion，也读取系统的减少动态效果设置。访客可由导航进入 Identity、Matter、Collection 和 Campaign，浏览时保留清楚的章节入口。',
      finalDesign: 'Matter 将折叠视觉分别放在玻璃、金属与纤维语境中。Collection 通过系列画廊和近景细节展示同一形式的不同表现。Campaign 再将品牌语言延展到主视觉、出版物、实体卡片和大屏方案。',
      outcome: '可从官网首屏体验 Fold Field，再到 Identity 对照标识与图形，最后在 Campaign 查看它们如何进入印刷物和公共空间。',
      galleryGroups: [
        {
          id: 'morphe-identity', title: '识别系统',
          description: '从三道折线到字标、色彩与传播图形，观察同一折叠关系如何在不同视觉尺度下出现。',
          visuals: [
            visual('morphe/the-mark.webp', 'The Mark · 三道折线构成的标识'),
            visual('morphe/identity-typography.webp', 'Typography · 粗体字标与斜体衬线'),
            visual('morphe/identity-chromatic-system.webp', 'Chromatic System · Acid 色彩状态'),
            visual('morphe/identity-graphic-language.webp', 'Graphic Language · Fold 图形语言'),
          ],
        },
        {
          id: 'morphe-materials', title: '线场与材质',
          description: '形态研究从线束结构延伸到玻璃、金属和纤维质感，让访客看到相同形态在不同材质下的变化。',
          visuals: [
            visual('morphe/fold-field-study.webp', 'Morphology · 折叠线场研究'),
            visual('morphe/matter-glass.webp', 'Matter · 玻璃材质细节'),
            visual('morphe/matter-metal.webp', 'Matter · 金属'),
            visual('morphe/matter-fiber.webp', 'Matter · 纤维'),
          ],
        },
        {
          id: 'morphe-collection', title: '系列与传播',
          visuals: [
            visual('morphe/collection-gallery.webp', 'Collection · States of Matter 系列画廊'),
            visual('morphe/collection-detail.webp', 'Collection · 系列作品细节'),
            visual('morphe/campaign-visuals.webp', 'Campaign · Fold 与 Flux 海报'),
            visual('morphe/editorial-spread.webp', 'Campaign · States of Matter 出版物跨页'),
            visual('morphe/campaign-physical.webp', 'Campaign · 品牌实体物料展示'),
            visual('morphe/campaign-billboard.webp', 'Campaign · 建筑大屏应用方案'),
          ],
        },
      ],
    },
  },
  {
    slug: 'lugou-bridge-lions',
    title: '卢沟桥狮子 IP',
    summary: '以卢沟桥石狮为原型，设计卢安安与卢晓晓两个角色，通过母子故事表达文化传承，并延展为表情包、动作设定和文创周边。',
    category: '文创 IP 设计',
    cover: {
      status: 'ready',
      src: '/projects/lugou-bridge-lions/cover.webp',
      alt: '卢沟桥狮子 IP 的两张角色设定展板，展示卢安安与卢晓晓的造型、色彩和表情。',
    },
    caseStudy: {
      role: '负责相关文创周边的设计和产出制作。',
      decisions: '以石狮睁开眼睛为叙事切入点，把卢沟桥的历史意象转成可以在今天亲近和使用的角色形象。',
      processVisual: {
        cover: {
          status: 'ready',
          src: '/projects/lugou-bridge-lions/merchandise-photo.webp',
          alt: '卢沟桥狮子 IP 文创周边实拍，包括手提袋、卡片和包装。',
        },
        caption: '卢沟桥狮子 IP · 文创周边实拍',
      },
      outcome: '项目交付两个角色的造型、动作与表情设定，及配套文创设计和实物。',
      gallery: [
        visual('lugou-bridge-lions/character-left.webp', '角色设定、色彩和动作展板'),
        visual('lugou-bridge-lions/character-right.webp', '角色设定、色彩和表情展板'),
        visual('lugou-bridge-lions/merchandise-sheets.webp', '文创应用设计展板'),
      ],
    },
  },
  {
    slug: 'the-last-amusement-park',
    title: '《最后的游乐园》',
    summary: '一部 AI 辅助制作的团队动画短片。一只橘猫在废墟中醒来，把残骸想象成游乐园。',
    category: 'AI 动画制作',
    cover: {
      status: 'ready',
      src: '/projects/the-last-amusement-park/poster.webp',
      alt: '动画剧照，橘猫与乌鸦穿过暖金色的城市废墟',
    },
    video: {
      src: '/projects/the-last-amusement-park/short-film.mp4',
      caption: '动画短片正片 · 2 分 02 秒',
    },
    caseStudy: {
      role: '团队项目。王右琳参与动画与绑定、声音设计与音乐、特效剪辑与合成。',
      decisions: '暖金与褪橙呈现橘猫眼中的乐园，冷绿和蓝灰表现废墟的现实。团队将 AI 用于剧本构想的灵感发散、角色迭代和场景概念探索。',
      outcome: '团队交付动画短片和包含角色、色彩与场景设计的原画设定集。',
      processVisual: {
        cover: {
          status: 'ready',
          src: '/projects/the-last-amusement-park/color-script.webp',
          alt: '原画设定集中的两套色彩脚本，左侧暖金橙色的乐园，右侧冷绿蓝灰的废墟',
        },
        caption: '原画设定集 · 乐园与废墟的两套色彩脚本',
      },
      gallery: [
        visual('the-last-amusement-park/cat-turnaround.webp', '橘猫角色三视图和表情设定'),
        visual('the-last-amusement-park/hand-drawn-drafts.webp', '街巷、礼堂与楼梯手绘草稿'),
      ],
    },
  },
  diningTable,
];
