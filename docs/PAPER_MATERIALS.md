# 纸张材质与实拍替换

当前可运行版本使用预生成素材验证纸张结构。仓库中的原始画布纤维纹理也由程序生成。本版没有使用实拍或扫描纸张。

## 材质层

[PaperMaterial](../src/components/explorer/PaperMaterial.tsx) 与内容容器独立。六种固定 PNG Alpha 轮廓裁切纸面及纹理。接触阴影是从同一轮廓离线渲染的 WebP。靠近纸角的投影另行增加偏移，悬停仅改变已生成阴影的偏移、缩放与透明度。折痕暗部和高光分别以 Multiply 和 Screen 混合，所有材质层在项目图和文字下方。

| 轮廓 | 画面用途 | 遮罩尺寸 |
| --- | --- | --- |
| print-trim | TACT-90 主印刷页、海丝正式网页印刷页和其余平整印件 | 880 × 620 |
| torn-slip | ROAM 标签、描图纸上的纸带 | 720 × 220 |
| vellum-deckle | TACT-90 握持草图 | 620 × 650 |
| study-curl | TACT-90 结构分解资料，右下角微翘 | 560 × 880 |
| folded-label | 电梯新闻游戏标题标签 | 700 × 250 |
| draft-tear | 画布边缘的 ROAM 低保真研究稿 | 680 × 670 |

文件集中于 `public/textures/paper/`。`edges/` 存放遮罩和对应投影，`surfaces/` 存放纸面，`relief/` 存放折痕高低光，以及独立的柔和纸角高光。预生成资源可用 [生成脚本](../scripts/generate-paper-materials.py) 复现，需要 Python、Pillow 与 NumPy。前端运行与构建直接读取已生成文件。

## 建议提供的实拍或扫描原件

文件建议收在 `public/textures/paper/reference/` 供替换时使用。透底原件请保留边缘半透明纤维。实拍投影单独提供，便于保留现有独立图层。

| 参考原件路径 | 建议尺寸与透明背景要求 | 对应前端资源 |
| --- | --- | --- |
| `reference/print-paper.tif` | 2400 × 1700 以上，均匀正视扫描，浅暖白未印刷纸，背景可不透明 | `surfaces/print-grain.webp` |
| `reference/roam-torn-slip.png` | 1800 × 550 以上，透明底，保留撕拉毛纤维，尤其是下缘 | `edges/torn-slip.png`、`surfaces/torn-stock.webp` |
| `reference/vellum-edge.png` 与 `reference/vellum-side-lit.tif` | 1800 × 1900 以上。边缘图保留 Alpha，侧光图用均匀中性底，保留折痕与透光差异 | `edges/vellum-deckle.png`、`surfaces/vellum-grain.webp`、`relief/vellum-{dark,light}.webp` |
| `reference/curled-study.png` 与 `reference/curled-study-side-lit.tif` | 1500 × 2350 以上。轮廓图须透明底且保留翘起轮廓，侧光图用中性底，右下角完整入镜 | `edges/study-curl.png`、`surfaces/folded-stock.webp`、`relief/curl-{dark,light}.webp`、`relief/curl-edge.svg` |
| `reference/elevator-folded-label.png` | 1800 × 650 以上，透明底，轻褶皱且中部留出平整字区 | `edges/folded-label.png`、`relief/label-{dark,light}.webp` |
| `reference/torn-research-sheet.png` | 1800 × 1800 以上，透明底，保留原始不规则边缘及褶皱 | `edges/draft-tear.png`、`relief/draft-{dark,light}.webp` |

更换任意 Alpha 轮廓时，同步生成对应的 `edges/*-shadow.webp`，阴影画布每边留出原遮罩尺寸的 9%。表面图与折痕可单独调整，作品图和文字排版沿用原版。
