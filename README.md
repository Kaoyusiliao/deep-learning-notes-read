# 深度学习笔记 · 阅读笔记

## 仓库简介

这是逐章阅读 [Datawhale《深度学习笔记》](https://datawhalechina.github.io/deep-learning-notes/zh/index.html) 留下的个人阅读笔记。目录结构与原书一致（Part → Chapter → 小节），每章一个 `index.md` 作为入口，每节单独一页，页面固定三段：**要点**、**我的理解**、**疑问与验证**。

站点用 [VitePress](https://vitepress.dev/) 搭建，源码全部在 [docs](file:///Users/smlnoah/Documents/GitHub/deep-learning-notes-read/docs) 目录里，配置与主题在 [docs/.vitepress](file:///Users/smlnoah/Documents/GitHub/deep-learning-notes-read/docs/.vitepress)。推送到 `main` 后由 [deploy.yml](file:///Users/smlnoah/Documents/GitHub/deep-learning-notes-read/.github/workflows/deploy.yml) 自动构建并部署到 GitHub Pages；页面底部的评论区由 Giscus 提供（基于 GitHub Discussions），实现在 [Comment.vue](file:///Users/smlnoah/Documents/GitHub/deep-learning-notes-read/docs/.vitepress/theme/components/Comment.vue)。

本站地址：<https://kaoyusiliao.github.io/deep-learning-notes-read/>

本地预览：

```bash
npm install          # 首次或依赖变更后执行
npm run docs:dev     # 开发服务器，默认 http://localhost:5173/deep-learning-notes-read/
npm run docs:build   # 构建到 docs/.vitepress/dist
npm run docs:preview # 本地预览构建产物
```

注意开发服务器的地址带 `base` 前缀，直接访问 `http://localhost:5173/` 会拿不到页面。

---

## 如何搭一个同样的仓库（你真的不需要知道，可以直接給ai）

下面是一份与课程内容无关的通用流程：把 `ch01`、`ch1.1-xxx` 这类命名换成你自己的章节和主题即可。文中 `<你的仓库名>` 之类都是占位符。

### 1. 环境要求

- Node.js 20。CI 里固定用 20（见工作流中的 `node-version`），本地建议保持一致，避免构建结果差异；VitePress 1.6 本身要求 Node 18 以上。
- npm（仓库提交了 `package-lock.json`，CI 用 `npm ci` 安装，必须配套）。
- Git，以及一个 GitHub 仓库。

### 2. 初始化项目与安装 VitePress

本仓库没有用脚手架，是手写的最小配置：

```bash
npm init -y
npm i -D vitepress@^1.6.4 markdown-it-mathjax3@^4.3.2
```

然后让 `package.json` 具备三项内容：`"type": "module"`（配置文件是 `.mts`）、`"private": true`、以及三个脚本。命令与 [package.json](file:///Users/smlnoah/Documents/GitHub/deep-learning-notes-read/package.json) 完全一致：

```json
{
  "private": true,
  "type": "module",
  "scripts": {
    "docs:dev": "vitepress dev docs",
    "docs:build": "vitepress build docs",
    "docs:preview": "vitepress preview docs"
  }
}
```

三个脚本都显式带了 `docs` 作为站点根目录，所以后面所有路径都以 `docs/` 为基准。`markdown-it-mathjax3` 是数学公式渲染器，配合 `markdown.math` 使用。

### 3. 目录与 URL 的对应关系

```
<仓库根>
├── package.json
├── package-lock.json
└── docs/                                  ← 站点根目录
    ├── index.md                           → /
    ├── ch01/
    │   ├── index.md                       → /ch01/
    │   └── ch1.1-neural-network.md        → /ch01/ch1.1-neural-network
    └── .vitepress/
        ├── config.mts                     ← 站点配置
        └── theme/
            ├── index.ts                   ← 自定义主题入口
            └── components/Comment.vue     ← Giscus 评论区
```

规则很简单：`docs` 下的文件路径去掉 `.md` 就是路由，`index.md` 对应该目录的首页（URL 以 `/` 结尾）。最终对外地址会在前面拼上 `base`。

一个容易犯的错：**正文和侧边栏里的站内链接不要写 `base` 前缀**，写 `/ch01/ch1.1-neural-network` 即可，VitePress 会自动补全；自己写死 `/deep-learning-notes-read/ch01/...` 反而会在换仓库名后全部失效。

### 4. config.mts 里必须关注的几项

配置文件是 [config.mts](file:///Users/smlnoah/Documents/GitHub/deep-learning-notes-read/docs/.vitepress/config.mts)，结构如下（省略了侧边栏条目内容）：

```ts
import { defineConfig } from 'vitepress'

export default defineConfig({
  lang: 'zh-CN',
  title: '你的站点标题',
  description: '站点描述',
  base: '/<你的仓库名>/',
  markdown: {
    math: true,
    lineNumbers: true
  },
  themeConfig: {
    outline: { level: [2, 3], label: '本页目录' },
    nav: [],
    sidebar: [],
    search: { provider: 'local' },
    docFooter: { prev: '上一节', next: '下一节' }
  }
})
```

逐项说明：

- **`title`**：浏览器标题与导航栏左上角文字。
- **`lang`**：`'zh-CN'`，影响 HTML `lang` 属性与内置文案的默认语言。
- **`base`**：部署到 GitHub Pages 的**项目站点**时，必须写成 `/<仓库名>/`，前后都有斜杠，且和仓库名逐字一致。这是最常见的 404 来源，详见第 8 节。
- **`nav`**：顶部导航，可以是链接，也可以 `items` 下拉。本仓库用「Part 1 / Part 2 / …」下拉直接跳到各章 `index.md`，末尾还有「原书」和「仓库」两个外链（「仓库」用 `target: '_blank'` 新窗口打开）；`socialLinks` 把 GitHub 图标放在右上角，指向同一个仓库。
- **`sidebar`**：这是维护成本最高的一块。按 Part 分组，每组 `items` 是章，章再嵌套 `items` 是小节；章的项同时带 `link: '/chNN/'` 和 `collapsed: true`，这样章节可以折叠、章节标题本身也能点进 `index.md`。新增小节必须**手动**在这里加一条，VitePress 不会自动扫描生成。
- **`markdown.math`**：`true` 时启用数学公式（依赖 `markdown-it-mathjax3`），正文里用 `$...$` 与 `$$...$$` 即可。
- **`markdown.lineNumbers`**：代码块显示行号。
- **`search.provider: 'local'`**：内置的本地搜索，不需要任何外部服务；可以像本仓库一样用 `options.translations` 把按钮、无结果提示等文案改成中文。
- **`outline`**：右侧「本页目录」的标题层级，`level: [2, 3]` 表示只收 `##` 与 `###`，`label` 是这块的标题文字。

### 5. 每章 index.md + 每节一个 md

写作约定沿用本仓库的实际写法，照着改就能用：

**章的入口** `docs/ch01/index.md`——一级标题、原书（或原课程）对应页面的引用、本章小节列表：

```markdown
# 第 1 章 深度学习简介

> 原书章节入口：[Part 1：深度学习基础](https://example.com/part01.html)

## 本章小节

- [1.1 神经网络：一个可学习的函数](/ch01/ch1.1-neural-network)
- [1.2 损失函数：模型如何知道自己错了多少](/ch01/ch1.2-loss-function)
```

**每节页面** `docs/ch01/ch1.1-neural-network.md`——一级标题、引用原页面，然后是固定的三段：

```markdown
# 1.1 神经网络：一个可学习的函数

> 原书页面：[1.1 神经网络：一个可学习的函数](https://example.com/ch1.1-neural-network.html)

## 要点

## 我的理解

## 疑问与验证
```

几个实践建议：

- 文件名用「编号 + 英文短横线」形式（`ch1.1-neural-network.md`），带编号前缀可以保证文件系统排序和小节顺序一致，避免中文与空格带来的 URL 转义问题。
- 标题里出现冒号、逗号等中文标点没问题，但不要出现 `{` `{` 连写的模板语法，VitePress 会把它当 Vue 插值。
- 三段结构固定下来的好处是：留空也不会漏，写完一眼能看出哪节还没补「疑问与验证」。
- 章号不必连续（本仓库就跳过了 Part 3、Part 7 的章节），`nav` 和 `sidebar` 只需要包含真正写了的章节。

### 6. GitHub Actions 与 Pages

工作流文件放在 `.github/workflows/deploy.yml`，本仓库的 [deploy.yml](file:///Users/smlnoah/Documents/GitHub/deep-learning-notes-read/.github/workflows/deploy.yml) 可以直接搬，把无关字段去掉后是：

```yaml
name: Deploy VitePress site to GitHub Pages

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
      - name: Setup Node
        uses: actions/setup-node@v4
        with:
          node-version: 20
          cache: npm
      - name: Setup Pages
        uses: actions/configure-pages@v5
      - name: Install dependencies
        run: npm ci
      - name: Build site
        run: npm run docs:build
      - name: Upload artifact
        uses: actions/upload-pages-artifact@v3
        with:
          path: docs/.vitepress/dist

  deploy:
    needs: build
    runs-on: ubuntu-latest
    environment:
      name: github-pages
      # url 取下方 deploy 步骤输出的 page_url，原文件里就是那一行表达式
    steps:
      - name: Deploy to GitHub Pages
        id: deployment
        uses: actions/deploy-pages@v4
```

要点：

- `permissions` 的三项缺一不可，否则上传产物或部署会因权限被拒。
- 构建产物目录是 `docs/.vitepress/dist`，与 `vitepress build docs` 的输出位置对应。
- 仓库 **Settings → Pages → Build and deployment → Source** 必须选 **GitHub Actions**（不是 “Deploy from a branch”）。选错的话工作流跑成功也不会更新站点。
- 首次推送 `main` 即触发；之后也可以在 Actions 页面用 `workflow_dispatch` 手动跑一次。

### 7. Giscus 接线

评论区由三块组成：Giscus 配置、一个挂到 `doc-after` 的 Vue 组件、以及自定义主题入口。

**第一步，在 GitHub 侧准备**：仓库必须是公开的，安装 [giscus App](https://github.com/apps/giscus)，并在仓库 Settings 里开启 Discussions，选好一个分类（本仓库用 `Announcements`）。

**第二步，拿配置**：到 [giscus.app](https://giscus.app) 填入仓库名，会生成 `data-repo`、`data-repo-id`、`data-category`、`data-category-id` 四个值。

**第三步，写组件**：`docs/.vitepress/theme/components/Comment.vue`，在 `onMounted` 时往容器里插入 Giscus 的脚本标签。本仓库的 [Comment.vue](file:///Users/smlnoah/Documents/GitHub/deep-learning-notes-read/docs/.vitepress/theme/components/Comment.vue) 还额外做了两件事：路由变化时重新挂载（避免切换页面后评论区停在上一页），以及跟随深色模式用 `postMessage` 把主题同步给 iframe。核心属性是这几个：

```ts
const GISCUS_ATTRS: Record<string, string> = {
  'data-repo': '<用户名>/<你的仓库名>',
  'data-repo-id': '<repo-id>',
  'data-category': 'Announcements',
  'data-category-id': '<category-id>',
  'data-mapping': 'pathname',
  'data-strict': '0',
  'data-reactions-enabled': '1',
  'data-emit-metadata': '0',
  'data-input-position': 'bottom',
  'data-theme': 'preferred_color_scheme',
  'data-lang': 'zh-CN'
}
```

**第四步，挂到 doc-after**：`docs/.vitepress/theme/index.ts` 必须存在，否则 VitePress 只用默认主题、组件根本不会加载：

```ts
import DefaultTheme from 'vitepress/theme'
import type { Theme } from 'vitepress'
import { h } from 'vue'
import Comment from './components/Comment.vue'

export default {
  extends: DefaultTheme,
  Layout: () => {
    return h(DefaultTheme.Layout, null, {
      'doc-after': () => h(Comment)
    })
  }
} satisfies Theme
```

`doc-after` 是默认主题提供的插槽，位置在正文之后、上下篇导航之前，正好用来放评论区。

### 8. 常见坑

**base 与仓库名不匹配 → 资源 404 / 页面无样式。** 项目站点的 URL 形如 `https://<用户名>.github.io/<仓库名>/`，`base` 就必须是 `/<仓库名>/`。仓库改名后忘了同步 `base`，会出现 HTML 能打开、CSS/JS/图片全 404 的情况。反过来，如果用的是 `<用户名>.github.io` 这种用户站点仓库，`base` 要改成 `'/'`。

**忘记提交 `package-lock.json` → `npm ci` 直接失败。** CI 里跑的是 `npm ci`，它要求锁文件存在且与 `package.json` 一致，缺文件会报 `The npm ci command can only install with an existing package-lock.json`。本地新增依赖后要连 `package-lock.json` 一起提交（并且 `cache: npm` 也依赖它）。

**`node_modules` 或构建产物被提交。** `.gitignore` 至少要有这四行：

```gitignore
node_modules/
docs/.vitepress/dist/
docs/.vitepress/cache/
docs/.vitepress/.temp/
```

`.temp` 和 `cache` 是 dev server 的中间产物，体积不小且会随构建变化；`dist` 交给 CI 生成，不需要进仓库。

**评论区在 localhost 不显示。** 常见原因有四个：仓库没装 giscus App、没开 Discussions、`data-repo` / `data-category-id` 填错、以及 `data-mapping` 用了 `pathname` 而本地路径和线上路径不一致导致没有对应 discussion。另外 iframe 加载需要时间，本地先看浏览器控制台有没有 `giscus.app` 的请求报错，再排查配置。最稳的验证方式还是部署上去之后看线上页面。

**改了小节文件名 → 旧评论「消失」。** `data-mapping: 'pathname'` 是按页面路径绑定 discussion 的，重命名 `ch1.1-xxx.md` 等于换了一个页面，历史评论不会跟过来。要改就趁早。
