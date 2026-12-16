# 深度学习笔记 · 阅读笔记

## 仓库简介

这是逐章阅读 [Datawhale《深度学习笔记》](https://datawhalechina.github.io/deep-learning-notes/zh/index.html) 留下的个人阅读笔记。目录结构与原书一致（Part → Chapter → 小节），每章一个 `index.qmd` 作为入口，每节单独一页，页面固定三段：**要点**、**我的理解**、**疑问与验证**。

整个站点用 [Quarto](https://quarto.org/) 的 website 项目组织：源文件是 `docs/` 下的 `.qmd`，项目配置在 [docs/_quarto.yml](file:///Users/smlnoah/Documents/GitHub/deep-learning-notes-read/docs/_quarto.yml)，一次 `quarto render docs` 就能把 97 个页面渲染成静态站点。评论区由 Giscus 提供（基于 GitHub Discussions），以 HTML 片段的形式通过 [docs/_giscus.html](file:///Users/smlnoah/Documents/GitHub/deep-learning-notes-read/docs/_giscus.html) 注入到每一页，配置写在 `_quarto.yml` 的 `format.html.include-after-body` 里。

本站地址：<https://kaoyusiliao.github.io/deep-learning-notes-read/>

本地预览（一条命令）：

```bash
quarto preview docs   # 起一个带热更新的本地服务器，改完 .qmd 自动刷新
quarto render docs    # 一次性渲染整个站点到 docs/_book
```

`npm` 脚本保留成了同义入口，习惯 npm 的话可以直接用：

```bash
npm run docs:dev      # = quarto preview docs
npm run docs:build    # = quarto render docs
```

没装 Quarto 的话先装：macOS 用 `brew install --cask quarto`，其它平台见 [官方安装说明](https://quarto.org/docs/get-started/)。

---

## 从 VitePress 迁移过来

这个仓库最早是 VitePress 站点，2026-12 整体迁到了 Quarto：

| 项目 | 迁移前 | 迁移后 |
| --- | --- | --- |
| 页面源文件 | `docs/**/*.md` | `docs/**/*.qmd`（用 `git mv` 改的名，历史可追溯） |
| 站内链接 | `/ch01/ch1.1-neural-network`（站点绝对路径） | `ch01/ch1.1-neural-network.qmd`（相对路径，带后缀） |
| 导航 / 侧边栏 | `.vitepress/config.mts` 里的 `nav` + `sidebar` | `_quarto.yml` 的 `website.sidebar`（嵌套 `section`） |
| 数学公式 | `markdown-it-mathjax3` | Quarto 内置（`$...$` / `$$...$$` 用法不变） |
| 评论组件 | Vue 组件挂到 `doc-after` 插槽 | `_giscus.html` + `include-after-body` |
| 构建 | `npm run docs:build` → `docs/.vitepress/dist` | `quarto render docs` → `docs/_book` |

正文一个字都没改：改后缀时只把站内链接重写成了相对路径，其余内容原样保留。旧的 VitePress 配置（`docs/.vitepress/`）作为存档留在原地，已不参与任何构建，确认不需要的话可以直接删掉。

---

## 目录结构

```
<仓库根>
├── package.json / package-lock.json       ← 只是 quarto 命令的 npm 别名
├── docs/                                  ← Quarto website 项目根目录
│   ├── _quarto.yml                        ← 项目与站点配置
│   ├── styles.css                         ← 样式补丁（沿用原书 styles.css）
│   ├── _giscus.html                       ← 每页注入的评论区脚本
│   ├── index.qmd                          → /index.html（站点首页）
│   ├── ch01/
│   │   ├── index.qmd                      → /ch01/index.html（本章入口）
│   │   └── ch1.1-neural-network.qmd       → /ch01/ch1.1-neural-network.html
│   └── .vitepress/                        ← 迁移前的 VitePress 配置（存档，不参与构建）
└── .github/workflows/deploy.yml           ← 渲染 + 部署到 GitHub Pages
```

规则很简单：`docs` 下的 `.qmd` 文件按原路径渲染成同名的 `.html`，`index.qmd` 对应该目录的入口页。最终对外地址是 `https://<用户名>.github.io/<仓库名>/` + 文件路径。

一个容易犯的错：**正文里的站内链接要写相对路径并带 `.qmd` 后缀**，例如 `ch1.1-neural-network.qmd` 或 `../ch02/index.qmd`。Quarto 渲染时会自动把 `.qmd` 改成 `.html`；如果照 VitePress 的老习惯写成 `/ch01/ch1.1-neural-network`，在 Quarto 里会变成指向文件系统的绝对路径，直接 404。

---

## 外观：对齐原书站点

原书站点 <https://datawhalechina.github.io/deep-learning-notes/zh/index.html> 本身就是 Quarto 做的（配置见其仓库的 `_quarto-html.yml`）。本站不再自己写主题，而是把原书那套配置直接搬过来：

- **项目类型**：`project.type: website`。这是关键一步——book 类型只能给出「Part → 页」两级侧边栏，website 的嵌套 `section` 才能排出原书那种「Part → Chapter → 小节」三级结构，也顺带修好了之前 book 布局下不显示的「上一页/下一页」。
- **主题**：原书用的是 `cosmo`（配置里虽然写了 `brand`，但仓库里没有 `_brand.yml`，实际效果就是 cosmo 默认值），所以本站也是 `light: [cosmo]` / `dark: [darkly]`，不再叠加自定义主题。
- **栅格**：沿用原书的 `grid`：侧边栏 250px、正文 850px、右侧目录 250px；侧边栏 `style: floating`、`collapse-level: 1`，只展开 Part 一级，当前章自动展开。
- **样式补丁**：[docs/styles.css](file:///Users/smlnoah/Documents/GitHub/deep-learning-notes-read/docs/styles.css) 就是原书 `styles.css` 的那几条规则——图片自适应、代码块折行、表格居中、引用块绿底左边线、标题元信息单行排布。只把引用块字号从原书的 `1.5rem` 调成 `1rem`：原书把引用块当强调段落用，而本站每页顶部都有一行「原书页面」链接，`1.5rem` 会占掉半屏。
- **其他**：`syntax-highlighting: github`、`repo-actions: [source, issue, edit]`（页面右侧出现「查看代码 / 反馈问题 / 编辑该页面」）、`page-navigation: true` 都与原书一致。

这样站点的字体（Source Sans Pro）、链接蓝（`#2761e3`）、侧边栏灰底、正文宽度都回到原书的样子。与原书不同的只有内容层面的选择：保留深色模式（原书只有浅色）、首页换成中文简介 + Part 表格、页脚保留本站说明、评论区仍由 `_giscus.html` 注入。

---

## 如何搭一个同样的仓库（你真的不需要知道，可以直接給ai）

下面是一份与课程内容无关的通用流程：把 `ch01`、`ch1.1-xxx` 这类命名换成你自己的章节和主题即可。文中 `<你的仓库名>` 之类都是占位符。

### 1. 环境要求

- Quarto CLI（本仓库在 1.11 上验证；1.6 以上都适用）。Quarto 自带 pandoc 和 deno，不需要额外装 R / Python 的运行时，也不需要 Node。
- Git，以及一个 GitHub 仓库。
- 想用 `npm run` 别名的话再装个 Node（仅此而已，构建本身不依赖 Node）。

### 2. 初始化项目

不需要脚手架，一个 `_quarto.yml` 加几个 `.qmd` 就是一本书：

```bash
mkdir -p docs/ch01
cd docs
```

`docs/_quarto.yml` 的最小骨架：

```yaml
project:
  type: website
  output-dir: _book

lang: zh

website:
  title: "你的书名"
  sidebar:
    - style: floating
      collapse-level: 1
      contents:
        - section: "Part 1：深度学习基础"
          contents:
            - section: "Chapter 1: 深度学习简介"
              href: ch01/index.qmd
              contents:
                - ch01/ch1.1-neural-network.qmd

format:
  html:
    theme:
      light: cosmo
      dark: darkly
    toc: true
```

然后 `quarto render docs`，产物在 `docs/_book`。

### 3. _quarto.yml 里必须关注的几项

本仓库的完整配置在 [_quarto.yml](file:///Users/smlnoah/Documents/GitHub/deep-learning-notes-read/docs/_quarto.yml)，逐项说明：

- **`project.type: website`**：站点结构——可折叠的多级侧边栏、每页「上一页/下一页」、全文搜索索引。用 `book` 的话侧边栏只能到两级，做不到「Part → Chapter → 小节」。
- **`project.output-dir`**：产物目录，这里是 `_book`（相对项目根 `docs/`），已经在 `.gitignore` 里排除。
- **`lang: zh`**：页面 `lang` 属性与内置文案的语言，渲染结果里是 `zh-Hans`。
- **`website.sidebar`**：这是维护成本最高的一块，等价于 VitePress 的 `sidebar`。它决定页面顺序和侧边栏结构，**没有被列进去的 `.qmd` 不会渲染**。用嵌套 `section` 排出三级结构：

  ```yaml
  website:
    sidebar:
      - style: floating
        collapse-level: 1
        contents:
          - section: "Part 1：深度学习基础"
            contents:
              - section: "Chapter 1: 深度学习简介"
                href: ch01/index.qmd
                contents:
                  - ch01/ch1.1-neural-network.qmd
  ```

  章一级的 `section` 写上 `href` 后，章标题本身就是通向该章 `index.qmd` 的链接；不写 `href` 就只当分组标题。
- **`website.repo-url` / `repo-actions`**：右上角的 GitHub 图标，以及页面右侧「查看代码 / 反馈问题 / 编辑该页面」的链接。
- **`website.search: true`**：本地全文搜索，不需要外部服务，索引生成在 `_book/search.json`。
- **`website.page-navigation: true`**：每页底部的「上一页 / 下一页」，按 `sidebar` 里的顺序走。
- **`website.page-footer`**：页脚文案（对应迁移前 `themeConfig.footer`）。
- **`format.html.theme`**：浅色 / 深色两套 Bootstrap 主题（cosmo / darkly）；需要额外调整时再加 `css: styles.css`。
- **`format.html.toc` / `toc-depth` / `toc-title`**：右侧「本页目录」，`toc-depth: 3` 表示收 `##` 与 `###`。
- **`format.html.number-sections`**：默认是 `false`，因为标题里已经写了「1.1」这类编号，再自动编号会变成「1.1 1.1 …」。
- **`format.html.code-copy` / `code-annotations`**：代码块复制按钮、悬停显示注释。
- **`format.html.include-after-body`**：把 `_giscus.html` 插到每页正文末尾，用来挂评论区。
- **数学公式**：Quarto 默认就支持 `$...$` 与 `$$...$$`，不需要任何插件。

### 4. 每章 index.qmd + 每节一个 qmd

写作约定沿用本仓库的实际写法，照着改就能用：

**章的入口** `docs/ch01/index.qmd`——一级标题、原书（或原课程）对应页面的引用、本章小节列表：

```markdown
# 第 1 章 深度学习简介

> 原书章节入口：[Part 1：深度学习基础](https://example.com/part01.html)

## 本章小节

- [1.1 神经网络：一个可学习的函数](ch1.1-neural-network.qmd)
- [1.2 损失函数：模型如何知道自己错了多少](ch1.2-loss-function.qmd)
```

**每节页面** `docs/ch01/ch1.1-neural-network.qmd`——一级标题、引用原页面，然后是固定的三段：

```markdown
# 1.1 神经网络：一个可学习的函数

> 原书页面：[1.1 神经网络：一个可学习的函数](https://example.com/ch1.1-neural-network.html)

## 要点

## 我的理解

## 疑问与验证
```

几个实践建议：

- 文件名用「编号 + 英文短横线」形式（`ch1.1-neural-network.qmd`），带编号前缀可以保证文件系统排序和小节顺序一致，避免中文与空格带来的 URL 转义问题。
- Quarto 用 H1 当页面标题，**不要再在 YAML 里重复写 `title`**，否则侧边栏和页内标题会打架。
- 三段结构固定下来的好处是：留空也不会漏，写完一眼能看出哪节还没补「疑问与验证」。
- 章号不必连续（本仓库就跳过了 Part 3、Part 7 的章节），`website.sidebar` 里只列真正写了的章节。
- 图片放在与 `.qmd` 同级的目录里，用相对路径引用（`![](images/foo.png)`）；改文件位置时记得 Quarto 是按 `.qmd` 文件位置解析图片的。

### 5. GitHub Actions 与 Pages

工作流文件是 [deploy.yml](file:///Users/smlnoah/Documents/GitHub/deep-learning-notes-read/.github/workflows/deploy.yml)，把无关字段去掉后是：

```yaml
name: Render Quarto site and deploy to GitHub Pages

on:
  push:
    branches: [main]
  workflow_dispatch:

permissions:
  contents: read
  pages: write
  id-token: write

concurrency:
  group: pages
  cancel-in-progress: false

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - name: Checkout
        uses: actions/checkout@v4
      - name: Setup Quarto
        uses: quarto-dev/quarto-actions/setup@v2
      - name: Setup Pages
        uses: actions/configure-pages@v5
      - name: Render site
        run: quarto render docs
      - name: Upload artifact
        uses: actions/upload-pages-artifact@v3
        with:
          path: docs/_book
```

要点：

- `permissions` 的三项缺一不可，否则上传产物或部署会因权限被拒。
- 产物目录是 `docs/_book`，与 `_quarto.yml` 里的 `output-dir` 对应；改了输出目录这行也要跟着改。
- 仓库 **Settings → Pages → Build and deployment → Source** 必须选 **GitHub Actions**（不是 “Deploy from a branch”）。选错的话工作流跑成功也不会更新站点。
- 首次推送 `main` 即触发；之后也可以在 Actions 页面用 `workflow_dispatch` 手动跑一次。

### 6. Giscus 接线

评论区由两块组成：Giscus 配置和一个被 `include-after-body` 引入的 HTML 片段。

**第一步，在 GitHub 侧准备**：仓库必须是公开的，安装 [giscus App](https://github.com/apps/giscus)，并在仓库 Settings 里开启 Discussions，选好一个分类（本仓库用 `Announcements`）。

**第二步，拿配置**：到 [giscus.app](https://giscus.app) 填入仓库名，会生成 `data-repo`、`data-repo-id`、`data-category`、`data-category-id` 四个值。

**第三步，写片段**：`docs/_giscus.html` 里放官方给的 `<div class="giscus"></div>` + `<script>`，本仓库的实际内容：

```html
<div class="giscus"></div>
<script
  src="https://giscus.app/client.js"
  data-repo="Kaoyusiliao/deep-learning-notes-read"
  data-repo-id="R_kgDOWUsbbQ"
  data-category="Announcements"
  data-category-id="DIC_kwDOWUsbbc4DNlOr"
  data-mapping="pathname"
  data-strict="0"
  data-reactions-enabled="1"
  data-emit-metadata="0"
  data-input-position="bottom"
  data-theme="preferred_color_scheme"
  data-lang="zh-CN"
  crossorigin="anonymous"
  async>
</script>
```

文件名以 `_` 开头，Quarto 就不会把它当成页面去渲染。

**第四步，挂到每一页**：`_quarto.yml` 的 `format.html.include-after-body: _giscus.html`。这样每一页正文末尾都会带上评论区，切换页面（整页加载）时会重新拉一次，不需要额外处理路由。

### 7. 常见坑

**站内链接写成 `/ch01/xxx` → 404。** Quarto 的链接是相对文件路径，渲染时才把 `.qmd` 换成 `.html`；带前导 `/` 的写法会被当成站点根路径或文件系统绝对路径，本机预览和 Pages 上都会挂。同理链接必须带 `.qmd` 后缀，写成 `ch1.1-neural-network` 会被当成目录。

**新增页面忘了写进 `website.sidebar` → 页面根本不生成。** VitePress 的侧边栏漏写只是导航里看不见，Quarto 是整页不渲染，`quarto render` 也不会报错。

**`_book` 或 `.quarto` 被提交。** `.gitignore` 里已经有：

```gitignore
docs/_book/
.quarto/
docs/.quarto/
```

`docs/_book` 是渲染产物，`.quarto` 是渲染缓存（含每页的 `.html` 中间文件），都不该进仓库。

**本地预览看到的链接是 `.html`，源文件里写的是 `.qmd`。** 这是正常的：渲染后源文件里的 `.qmd` 会被改写成 `.html`，编辑时只认 `.qmd`。

**多个 `index.qmd`。** 只有 `docs/index.qmd` 是站点首页（渲染成 `_book/index.html`）；`docs/ch01/index.qmd` 这种是普通章节页，渲染成 `_book/ch01/index.html`，可以正常这样用。

**部署到项目站点后样式或链接全挂。** Quarto 输出的是相对路径，直接放在 `https://<用户名>.github.io/<仓库名>/` 下即可，不需要像 VitePress 那样配 `base`。`website.site-url` 只影响 `sitemap.xml` / `robots.txt` 里的绝对地址，填错不影响页面本身的加载。

**评论区在 localhost 不显示。** 常见原因有四个：仓库没装 giscus App、没开 Discussions、`data-repo` / `data-category-id` 填错、以及 `data-mapping` 用了 `pathname` 而本地路径和线上路径不一致导致没有对应 discussion（本地是 `localhost:xxxx/ch01/xxx.html`，线上是 `/deep-learning-notes-read/ch01/xxx.html`）。另外 iframe 加载需要时间，本地先看浏览器控制台有没有 `giscus.app` 的请求报错，再排查配置。最稳的验证方式还是部署上去之后看线上页面。

**改了小节文件名 → 旧评论「消失」。** `data-mapping: 'pathname'` 是按页面路径绑定 discussion 的，重命名 `ch1.1-xxx.qmd` 等于换了一个页面，历史评论不会跟过来。要改就趁早。
