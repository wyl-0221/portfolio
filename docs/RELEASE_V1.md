# Portfolio V1.0 发布手册

V1.0 以现有 Explorer 为入口，用 Index、八个案例、Lab、About 和 Contact 串起投递路径。Project slug 保持稳定。部署构建使用当前 Node.js 24 环境和锁定依赖。

## 本地生产验证

```sh
npm ci
npm run build
npm run preview -- --host 127.0.0.1 --port 4173
```

在浏览器打开终端给出的 HTTP 地址。生产文件为 `dist/`。源码、简历原件和工作记录无需上传。

## GitHub Pages 部署

仓库按独立作品集管理。首次部署时，在 GitHub 仓库设置的 Pages 中选择 GitHub Actions。工作流使用 Node.js 24 构建，读取站点子路径并发布 `dist/`。之后推送到 `main` 会自动重新构建和发布，也可从 Actions 手动触发。

GitHub Pages 构建为 Index、About、Lab 和每个案例生成独立入口文件，项目详情可从外部打开和刷新。工作流自动设置分享图的公开地址。可选公开简历和邮箱覆盖值通过仓库 Actions Variables 配置。

## Netlify 静态部署

1. 确认公开范围、八个项目素材的展示权限，以及可公开的邮箱和简历版本。
2. 可导入 Portfolio 的独立 Git 仓库。根目录 `netlify.toml` 已设置 Node.js 24、构建命令 `npm run build` 与发布目录 `dist`。也可在本地完成构建后手动上传 `dist/`。
3. 取得正式 HTTPS 地址后，为部署设置 `VITE_SITE_URL` 并重新构建，让分享图使用绝对地址。各页的浏览器标题和描述按内容更新，链接分享使用统一的作品集封面。
4. 用无痕窗口测试首页、`/index`、`/projects/roam` 的直接访问与刷新，以及视频播放、图片、邮件和简历下载。最后用目标平台实际发送测试链接，检查卡片预览。
5. Vite 应用依赖根路径。当前 `public/_redirects` 会随构建复制到发布目录，支持浏览器直接打开案例路径。换用其他静态主机时，需要同类 SPA 回退规则。

参考 [Netlify 部署说明](https://docs.netlify.com/deploy/create-deploys/) 和 [SPA 路由重写](https://docs.netlify.com/manage/routing/redirects/rewrites-proxies/#history-pushstate-and-single-page-apps)。

## 公开联系配置

复制 `.env.example` 到本地的 `.env.local`，或者在部署平台设置同名构建变量。About 默认显示用户已确认的手机号与邮箱。简历下载入口在配置公开版 PDF 后显示。

| 变量 | 内容 |
| --- | --- |
| `VITE_SITE_URL` | 已获得的正式 HTTPS 站点根地址 |
| `VITE_PUBLIC_CONTACT_EMAIL` | 可选，覆盖 About 的默认邮箱 |
| `VITE_PUBLIC_RESUME_URL` | 经本人确认的 PDF 地址。若使用站内下载，可把公开版 PDF 放在 `public/resume/portfolio-cv.pdf` 并填 `/resume/portfolio-cv.pdf` |

只有确认可公开的 PDF 才可放进 `public/`。环境变量控制页面入口，`public/` 内的文件一经部署仍可通过公共 URL 访问。既有简历原件含邮箱与电话，当前未复制进站点。

## 内容待补

| 内容 | 可以继续补入的证据 |
| --- | --- |
| ROAM | 可运行原型、原始访谈或任务验证记录、更多迭代对照 |
| TACT-90 | 引用细目、硬件测试及中断体验记录、配套 App 原型 |
| 海上丝绸之路 | 个人负责页面或代码、AI 图像提示词与筛选依据 |
| 电梯新闻游戏 | 状态流程代码或完整试玩录屏、试玩反馈 |
| MORPHÉ | 个人职责和团队分工确认 |
| 卢沟桥狮子 IP | 角色设计的个人与团队分工、更多可公开的实物素材 |
| 最后的游乐园 | 镜头级个人贡献、字幕或文字稿、可公开的项目过程证据 |
| Lab | 单独核实的图生视频静帧、模型与运动提示、对应视频导出与修订记录 |
| About / Contact | 简历最终版、奖项正式名称及是否补颁奖年份 |

项目缺失的内容通过案例可选字段与 `gallery` 素材位维护。详情页仅显示已经有证据和相应内容的模块。
