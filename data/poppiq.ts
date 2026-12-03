import type { CaseVisual, Project } from './types';

function visual(stem: string, caption: string): CaseVisual {
  return { cover: { status: 'ready', src: `/projects/poppiq/${stem}.webp`, alt: caption }, caption };
}

const campaign = visual('campaign-kv', '夏季主 KV · 青柠、蜜桃、葡萄三款罐装气泡水');

export const poppiq: Project = {
  slug: 'poppiq',
  title: 'POPPIQ 气泡水',
  category: '商业视觉设计',
  summary: '一套围绕青柠、蜜桃和葡萄三款气泡水的夏季商业视觉设计，涵盖品牌标识、罐身、Campaign KV、电商与户外广告场景。',
  cover: campaign.cover,
  caseStudy: {
    background: 'POPPIQ 的夏季视觉以冰水、气泡和新鲜水果呈现清凉感。项目把三个口味编入同一品牌系统，并分别为横幅、竖版海报、社媒与线下广告安排信息层级。',
    decisions: '主标识用饱满圆润的字形回应气泡感，罐身用青柠绿、蜜桃粉和葡萄紫区分口味。主 KV 将三款放在同一片水面上，单品海报再用水果、光线和场景强化风味。',
    iterations: '保留橙、粉和青绿三版字标候选，以及不同配色与图形比例的蜜桃罐身方案。定稿以红色主标识建立系列识别，并用各口味的颜色与水果图形区分包装。',
    aiWorkflow: '本项目里的 AI 辅助视觉能力包括探索字标和罐身候选、用产品图作视觉参照生成水果与水花场景，以及把同一套素材延展到产品摄影风格、电商人物场景、地铁灯箱与街头大屏。设计判断贯穿候选筛选、口味配色、罐身辨识和版式层级。',
    finalDesign: '主 KV 承担系列识别，单品 KV 用于分口味传播。电商把品牌、产品和行动文案安排进不同画幅，社媒进一步结合单品和夏日场景。线下陈列和户外大屏把同一视觉放到不同观看距离下展示。',
    outcome: '项目收录 5 张 KV 与产品视觉、7 张电商与社媒物料，以及 3 张大屏与线下广告场景样张。',
    galleryGroups: [
      {
        id: 'poppiq-kv', title: 'KV 海报', visuals: [
          campaign,
          visual('lime-kv', '青柠款宣传海报'),
          visual('peach-kv', '蜜桃款宣传海报'),
          visual('grape-kv', '葡萄款宣传海报'),
          visual('peach-product-shot', '蜜桃款 · 快消产品摄影风格图'),
        ],
      },
      {
        id: 'poppiq-commerce', title: '电商与社媒', visuals: [
          visual('storefront-wide', '电商首页宽幅横幅 · 一抹凉爽打开夏日'),
          visual('summer-friends', '夏日好友聚会宣传广告'),
          visual('young-consumer', '年轻消费者产品广告'),
          visual('storefront-carousel', '电商首页轮播 · 竖版广告底图'),
          visual('lime-social', '青柠款社媒传播图'),
          visual('peach-social', '蜜桃款社媒传播图'),
          visual('grape-social', '葡萄款社媒传播图'),
        ],
      },
      {
        id: 'poppiq-outdoor', title: '大屏与线下广告', visuals: [
          visual('shopping-street-led', '购物街户外大屏 · 三款气泡水主画面'),
          visual('metro-panels', '地铁走廊 · 三款口味灯箱'),
          visual('retail-cooler', '零售陈列 · 三味冷藏展示柜'),
        ],
      },
      {
        id: 'poppiq-brand', title: '品牌识别与包装过程', visuals: [
          visual('mood-board', '品牌灵感板 · 色彩、气泡和水果图形'),
          visual('brand-mark', '红色 POPPIQ 主标识'),
          visual('range-packaging', '青柠、蜜桃与葡萄三款包装陈列'),
          visual('logo-route-orange', '橙色字标备选'),
          visual('logo-route-pink', '粉色字标备选'),
          visual('logo-route-teal', '青绿字标备选'),
          visual('packaging-variation', '蜜桃款罐身备选'),
        ],
      },
    ],
  },
};
