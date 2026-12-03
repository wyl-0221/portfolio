# 信息架构

| 模块 | 路径 | 目标内容 |
| --- | --- | --- |
| Explorer | / | 空间探索、展品聚焦和案例入口 |
| Index | /index | 编辑式样张网格、列表、URL 领域筛选和案例直达 |
| Case Study | /projects/:slug | 研究、需求、交互逻辑、决策、迭代、成果及原型 |
| Lab | /lab | AI 图像、图生视频、Agent 工作流、创意编程及多模态实验 |
| About | /about | 介绍、设计能力、简历、获奖及联系方式 |
| Contact | /about#contact | About 内的联系区，通过全站导航直达 |

## 跳转与内容组织

- 全站主导航依次提供 Explorer、Index、Lab、About 和 Contact。首页同时提供可见的档案入口。
- Explorer 和 Index 共享项目数据及唯一 slug。案例返回作品档案时恢复 Index 的领域与视图。同一次页面加载内返回 Explorer 时恢复空间位置与缩放。
- 作品案例包含简介与封面，并按真实材料渐进补齐章节。适合补充过程证据或实验记录时，案例与 Lab 可相互链接。
- Lab 以有真实产出的实验为单位，记录问题、工具、过程和结果。MORPHÉ 与 Audio Visualization 可在确认后作为独立实验归档。
- 未知路径和未知案例 slug 使用统一的站内未找到页，保留档案入口。
