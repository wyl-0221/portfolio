# Spatial Design Archive 协作规则

本文件适用于整个 Portfolio 项目。每次新任务先读本文件、[README](README.md) 和对应规范，再检查相关代码、数据和素材。执行工作时兼顾交互设计、数字策展、创意前端与项目架构。

## 项目定位与独立性

- Spatial Design Archive 是面向交互设计和用户体验设计实习求职的个人作品集，服务招聘人员、设计负责人、UI/UX 设计师和潜在合作方。网站本身也是交互设计作品。
- Portfolio、MORPHÉ 和 Audio Visualization 是三个独立项目。操作仅限 Portfolio。禁止修改其他两个项目，禁止合并其代码库或直接复用 MORPHÉ 的视觉语言、构图、标识、色彩和核心动画。
- MORPHÉ 和 Audio Visualization 将来可以按独立的 Lab 档案展示，经确认后可链接各自站点。

## 长期约束

- 以 Spatial Archive × Contact Sheet 为主线，同时支持空间探索与高效检索。真实作品是视觉主体，界面保持中性和克制。先验证静态构图，再增加动效。
- 禁止黑色沉浸式全站基调、MORPHÉ 式大字、生成式流体线条、荧光绿、全屏抽象效果、大面积蓝紫渐变、霓虹、玻璃拟态、无意义粒子和发光球体。
- 禁止模板化居中 Hero、全屏大字和双 CTA、重复圆角卡片、统一营销功能卡、SaaS Dashboard 构图，以及无明确用途的标签、图标、按钮、徽章和营销文案。
- 禁止捏造项目、用户数据、经历、获奖或设计成果。案例区分个人贡献与团队成果，数据结论保留来源，素材确认公开权和隐私后再接入。缺失素材使用明确标注的本地占位文件。
- 支持键盘、触屏和系统减少动态效果设置。动效必须服务空间理解、信息层级或操作反馈。

## 开发流程

1. 阅读 [设计系统](docs/DESIGN_SYSTEM.md)、[交互规范](docs/INTERACTION_SPEC.md)、[信息架构](docs/INFORMATION_ARCHITECTURE.md)、[项目内容](docs/PROJECT_CONTENT.md) 和 [路线图](docs/ROADMAP.md) 中与任务相关的部分。
2. 按阶段范围开发。页面负责编排，数据维护在 data/，可复用界面放在 src/components/，视觉变量维护在 src/styles/tokens.css。空间交互优先用轻量 DOM、CSS Transform，确立动效需求后使用 GSAP。
3. 优先复用已有组件和约定。增加依赖前明确其用途，评估轻量实现。默认不引入 Three.js、WebGL 或大型组件库。
4. 设计变更经用户确认后同步修改对应规范。目录、运行命令或数据约定变更时同步维护 README 或内容文档。
5. 运行类型检查、构建并验证受影响的页面和交互。按阶段交付，说明已验证与待实现的范围。
6. 每轮优化通过本地验证后，提交并推送到 Portfolio 仓库的 `main`，等待 GitHub Pages 部署通过并复查线上页面。
