# grid-lectures · 《铺满地球》

一本用 Astro 写成的空间格网原理讲义：**瓦片金字塔、Geohash 与 H3 六边形索引**的第一性原理对比。风格为"资深教授的课堂讲义"——从公理出发推导，图文并茂，所有关键数字均可复算。

## 结构

```
src/
├── styles/global.css          # 设计系统（纸色 · 墨线 · 四色素）
├── data/book.ts               # 章节目录
├── layouts/Book.astro         # 讲义版式：侧栏目录 + 正文 + 页眉页脚
├── components/
│   ├── ChapHead.astro         # 章头（徽章 · 题词 · 导引）
│   └── Figure.astro           # 图版（编号 + 图注）
└── pages/
    ├── index.astro            # 落地页（题旨 · 三联画 · 大纲 · 读法）
    └── lectures/
        ├── prologue.astro     # 序：读法与主线
        ├── 01-origin.astro    # 问题的起源（连续→离散，三难困境）
        ├── 02-tiles.astro     # 瓦片金字塔（含"瓦片望远镜"交互演示）
        ├── 03-geohash.astro   # Geohash（含"手摇编码机"交互演示）
        ├── 04-s2.astro        # S2 立方体（含“Hilbert 走笔”交互演示）
        ├── 04-h3.astro        # H3 六边形（含“六边形圆规”交互演示）
        ├── 05-arena.astro     # 四方对比（总账 · 裂缝与补丁）
        ├── 06-choice.astro    # 选型讲义（决策树 · 六判例 · 反模式）
        └── 07-lab.astro       # 动手课（四个实验，数字全部实测）
```

## 设计约定

- **四色素贯穿全书**：赭金 `#a2721b` = 瓦片；朱砂 `#a63a2a` = Geohash；铜绿 `#2f6b52` = H3；靛蓝 `#35567f` = S2。
- 象牙纸底、墨色正文，衬线（宋体系）+ 楷体（题词/旁注）+ 等宽（编码）。
- 课堂构件：`guide` 导引、`aside` 旁注、`board` 板书（推导）、`recap` 小结、`exercises` 思考题、`demo` 交互演示。
- 无外部依赖：字体走系统栈，无 CDN，构建产物完全自包含。

## 使用

```bash
npm install
npm run dev            # 开发预览（默认端口 4321）
```

推荐用 just：

```bash
just dev        # 开发模式（热更新，端口 4322）
just preview    # 构建 + 本地预览（端口 4322，产物与线上完全一致）
just deploy "提交说明"   # 验收通过后推送上线（CI 自动部署）
```

**工作流约定**：修改内容后先 `just preview` 本地验收，地址
`http://localhost:4322/grid-lectures/`；确认通过后再 `just deploy` 上线。

## 数字核验

讲义中所有关键数据（北京三级编码、日界线对照实验、H3 位段分解、各分辨率面积表、k 环闭式解、面积均匀性采样）均由 Python（`pygeohash` + `h3`）实测，复算脚本思路见第八讲正文。第四讲 S2 的各项数据（北京各级 id / token / 行程 d、日界线 id、投影面积比、天安门覆盖实验）由 `s2sphere` 实测，并与 s2geometry 官方口径（`s2coords.h` 投影对比表、库内 MIN/MAX_AREA 度量）交叉核对。
