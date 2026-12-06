# Spatial Design Archive

个人交互设计作品集，面向交互设计和用户体验设计实习求职。以 Spatial Archive × Contact Sheet 组织产品设计、用户研究、交互设计、数字媒体艺术、创意编程和 AI Agent 工作流。访客可从空间探索或结构化档案进入案例。

当前为 Portfolio V1.0。除纸张式 Explorer 外，包含可筛选的 Index、九个项目案例、Lab 与 About。打开或刷新 Explorer 会播放可跳过的档案封套开屏。手机默认显示独立 Contact Sheet。

## 运行方式

需要 Node.js 24 或以上及 npm。从 Portfolio 根目录执行以下命令。Windows PowerShell 可使用 `npm.cmd`。

```sh
npm ci
npm run dev
```

打开终端显示的本地地址。默认端口为 5173。

双击源码目录或 dist 目录中的 index.html 会以 file:// 打开。使用终端显示的本地 HTTP 地址预览。

```sh
npm run typecheck
npm run build
npm run preview
```

生产产物位于 `dist/`。部署配置、深链接、分享图和公开联系配置见 [V1.0 发布手册](docs/RELEASE_V1.md)。后续非阻塞改进见 [V1.1 Backlog](V1.1_BACKLOG.md)。

## 技术架构

| 技术 | 用途 |
| --- | --- |
| React 与 TypeScript | 拆分页面和共用组件，为项目、封面和个人资料建立类型约束 |
| Vite 与 React 插件 | 本地开发、组件热更新和静态生产构建 |
| React Router | 声明式路由、项目 slug 深链接及浏览器历史 |
| CSS Variables、CSS Grid | 统一设计变量，构建自适应布局与后续档案网格 |
| DOM、CSS Transform、Pointer Events 与 requestAnimationFrame | 驱动有限世界坐标、手势、相机动画与惯性 |
| GSAP Timeline | 编排档案封套、样张共享位置与导航进场 |
| Lucide | 有明确交互用途时再引入 |

运行时读取本地 TypeScript 数据，无服务端和数据库。Inter、Noto Sans SC 与 IBM Plex Mono 经 Fontsource 随构建自托管。

## 目录结构

```text
Portfolio/
├── AGENTS.md
├── README.md
├── docs/             # 设计系统、交互、信息架构、项目内容和路线图
├── src/
│   ├── App.tsx      # 路由表
│   ├── main.tsx     # 应用入口
│   ├── components/  # 共用站点布局、媒体和 Explorer 组件
│   ├── pages/       # 各路由入口
│   └── styles/      # 基础样式和设计变量
├── data/             # 项目、个人资料、展品布局和类型
├── public/           # 可公开的作品媒体、字体和本地占位资源
├── index.html
├── package.json
├── package-lock.json
├── tsconfig.json
└── vite.config.ts
```

## 规范

[设计系统](docs/DESIGN_SYSTEM.md) · [交互规范](docs/INTERACTION_SPEC.md) · [信息架构](docs/INFORMATION_ARCHITECTURE.md) · [项目内容](docs/PROJECT_CONTENT.md) · [路线图](docs/ROADMAP.md)
