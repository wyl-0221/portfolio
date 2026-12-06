import type { CaseVisual, Project } from './types';

function visual(stem: string, caption: string, size: NonNullable<CaseVisual['size']>): CaseVisual {
  return { cover: { status: 'ready', src: `/projects/dining-table-visualization/${stem}.webp`, alt: caption }, caption, size };
}

export const diningTable: Project = {
  slug: 'dining-table-visualization',
  title: '盲盒饭局信息可视化',
  category: '信息可视化',
  summary: '一组以像素插画与信息图呈现城市青年饭桌社交的作品，围绕算法匹配、社交需求、平台边界与付费连接展开。',
  cover: visual('table-triptych', '三幕餐桌社交变奏', [2172, 724]).cover,
  caseStudy: {
    background: '从平台组织的陌生人饭局切入，四张信息图依次讨论一桌人如何匹配、各自带着什么期待入座、平台能介入到哪里，以及付费如何成为建立连接的一部分。',
    galleryGroups: [
      {
        id: 'dining-matching', title: '饭局匹配机制',
        description: '从匹配总图开始，再看算法流程、五位角色与饭桌上的关系变化。',
        visuals: [
          visual('matching-poster', '饭局匹配机制 · 完整信息图', [1055, 1491]),
          visual('matching-flow', '从社交偏好到饭局匹配的流程', [1672, 941]),
          visual('matching-table', '算法与圆桌聚会', [1254, 1254]),
          visual('character-portraits', '五位角色头像', [2172, 724]),
          visual('table-triptych', '三幕餐桌社交变奏', [2172, 724]),
          visual('network-triptych', '三联社交关系网络图', [2172, 724]),
        ],
      },
      {
        id: 'dining-needs', title: '社交需求的光谱',
        description: '用表情与不同场景，展开从线上交流、独处到线下聚会的社交体验。',
        visuals: [
          visual('needs-poster', '社交需求的光谱 · 完整信息图', [1055, 1491]),
          visual('expression-stickers', '五位角色的表情贴纸', [1983, 793]),
          visual('online-conversation', '桌前的线上交流', [1254, 1254]),
          visual('bench-conversation', '公园长椅上的交谈', [1254, 1254]),
          visual('workshop', '创意工作坊里的交流', [1254, 1254]),
          visual('hotpot-gathering', '围坐吃火锅', [1254, 1254]),
          visual('matched-dinner', '平台匹配后的多人饭局', [1254, 1254]),
        ],
      },
      {
        id: 'dining-boundaries', title: '平台把关的边界',
        description: '从完整信息图进入关系图和五个情境，观察平台介入的不同环节。',
        visuals: [
          visual('boundary-poster', '平台把关的边界 · 完整信息图', [1055, 1491]),
          visual('hotpot-network', '多人火锅关系图', [1448, 1086]),
          visual('social-scenes', '五种社交体验场景', [1983, 793]),
        ],
      },
      {
        id: 'dining-cost', title: '孤独的标价',
        description: '以账单、天平和场景对照，呈现付费连接、独处与聚会之间的关系。',
        visuals: [
          visual('cost-poster', '孤独的标价 · 完整信息图', [1055, 1491]),
          visual('dining-bill', '手机与餐饮费用账单', [1086, 1448]),
          visual('social-balance', '社交连接与孤独的天平', [1447, 1087]),
          visual('cafe-contrast', '咖啡馆里的独处与欢聚', [1774, 887]),
          visual('space-contrast', '公园与付费社交空间对照', [1774, 887]),
        ],
      },
      {
        id: 'dining-assets', title: '角色与图形素材',
        description: '集中展示四个主题共用的角色、对话框、边框和图标。',
        visuals: [
          visual('visual-atlas', '像素社交与餐饮匹配图鉴', [1448, 1086]),
          visual('character-lineup', '五位角色全身设定', [1672, 941]),
          visual('speech-bubbles', '彩色像素对话框', [2172, 724]),
          visual('interface-frames', '像素界面边框与标签', [1448, 1086]),
          visual('daily-icons', '生活与出行图标', [1448, 1086]),
          visual('social-icons', '社交机制图标', [1536, 1024]),
        ],
      },
    ],
  },
};
