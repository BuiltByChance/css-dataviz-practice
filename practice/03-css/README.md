# 03　三种 CSS 框架完成同一张响应式周报

[← 上一章](../02-scope/README.md)　·　[从零学](../../learn/README.md)　·　[专题首页](../../README.md)　·　[按词找练习](../index.md)　·　[本章自测](../quiz.md#quiz-03)　·　[下一章 →](../04-motion/README.md)

**验收目标**　给同一份销量数据配置窄屏单列、宽屏双列，解释断点、列宽、间距和产物生成方式。

**实测**　Bootstrap 5、Tailwind CSS 4 与 Bulma 1，逐页检查 360 与 1024 像素布局

<details>
<summary>本章文件 · 5 份</summary>

- [bootstrap.html](bootstrap.html)
- [bulma.html](bulma.html)
- [input.css](input.css)
- [package.json](package.json)
- [tailwind.html](tailwind.html)

</details>

<a id="learn-f0407"></a>

**先读懂这一步**　[CSS 框架](../../learn/css-frameworks.md)

<details>
<summary>先修回顾与原始资料 · CSS 框架</summary>

**CSS 框架（CSS Framework）**　CSS 框架提供可复用的布局、断点、工具类或组件样式。使用前先看它要求的 HTML 结构，再判断哪些行为还需额外实现。

[getbootstrap.com](https://getbootstrap.com/docs/5.3/layout/grid/)　·　[独立练习](#try-f0407)

</details>

Node.js 24，在本目录运行 `npm install`、`npm run build`。用浏览器分别打开三个 HTML 文件。不要把三个全局样式表装进同一页面。开发者工具分别设置视口宽度 360 和 1024。两张卡片的左边缘在窄屏应对齐，在宽屏应分开且顶边对齐。

## Bootstrap 先定网格占比

<a id="learn-f0408"></a>

**先读懂这一步**　[Bootstrap](../../learn/bootstrap.md)

<details>
<summary>先修回顾与原始资料 · Bootstrap</summary>

**Bootstrap**　Bootstrap 提供响应式布局、组件样式和配套 JavaScript 插件。以第 5 版为例，折叠组件用数据属性关联触发按钮与目标区域。

[getbootstrap.com](https://getbootstrap.com/docs/5.3/components/collapse/)　·　[独立练习](#try-f0408)

</details>

**[bootstrap.html](bootstrap.html)**

```html
<!doctype html><html lang="zh-CN"><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Bootstrap · 两列周报</title>
<link rel="stylesheet" href="./node_modules/bootstrap/dist/css/bootstrap.min.css">
<main class="container py-4">
  <h1 class="h3">本周销量</h1>
  <section class="row g-3">
    <div class="col-12 col-md-6"><article class="card card-body">手册 · 12 本</article></div>
    <div class="col-12 col-md-6"><article class="card card-body">练习册 · 8 本</article></div>
  </section>
</main></html>
```

container 提供内容宽度与边距，row 组织栅格，列在默认 12 份中占满 12 份，达到 md 后改占 6 份。g-3 在行上控制间隙。卡片使用 card 与 card-body 的现成规则。这里是纯布局，不需要额外 JS。若加入折叠、下拉等交互，要按组件文档引入对应行为并验证键盘支持。

## Tailwind CSS 先找出需要生成的规则

<a id="learn-f0409"></a>

**先读懂这一步**　[Tailwind CSS](../../learn/tailwind.md)

<details>
<summary>先修回顾与原始资料 · Tailwind CSS</summary>

**Tailwind CSS**　Tailwind CSS 用细粒度工具类组合样式。构建过程扫描指定源文件中的候选类名，为识别到的有效类生成 CSS。

[tailwindcss.com](https://tailwindcss.com/docs/detecting-classes-in-source-files)　·　[独立练习](#try-f0409)

</details>

**[input.css](input.css)**

```css
@import "tailwindcss" source(none);
@source "./tailwind.html";
```
**[tailwind.html](tailwind.html)**

```html
<!doctype html><html lang="zh-CN"><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Tailwind · 两列周报</title>
<link rel="stylesheet" href="./utilities.css">
<main class="mx-auto max-w-4xl p-6">
  <h1 class="mb-4 text-2xl font-bold">本周销量</h1>
  <section class="grid grid-cols-1 gap-4 md:grid-cols-2">
    <article class="rounded-lg border border-slate-300 p-4">手册 · 12 本</article>
    <article class="rounded-lg border border-slate-300 p-4">练习册 · 8 本</article>
  </section>
</main></html>
```

本例使用第 4 版 CLI。`npm run build` 扫描 tailwind.html，输出 utilities.css。默认单列，`md:grid-cols-2` 在断点后覆盖列数。改动模板后要重新构建，开发时可以用 `npm run build -- --watch`。不要依赖运行时把 `'bg-' + color + '-500'` 拼成类名，静态扫描未必能发现完整标记。使用显式映射列出所有候选类，再检查生成 CSS。

## Bulma 用列组件与修饰类

<a id="learn-f0410"></a>

**先读懂这一步**　[Bulma](../../learn/bulma.md)

<details>
<summary>先修回顾与原始资料 · Bulma</summary>

**Bulma**　Bulma 提供布局和组件的 CSS 规则。响应式导航将菜单的显示状态交给类名控制，应用需要自行处理点击行为。

[bulma.io](https://bulma.io/documentation/components/navbar/)　·　[独立练习](#try-f0410)

</details>

**[bulma.html](bulma.html)**

```html
<!doctype html><html lang="zh-CN"><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Bulma · 两列周报</title>
<link rel="stylesheet" href="./node_modules/bulma/css/bulma.min.css">
<main class="section">
  <div class="container">
    <h1 class="title is-4">本周销量</h1>
    <section class="columns">
      <div class="column is-half"><article class="box">手册 · 12 本</article></div>
      <div class="column is-half"><article class="box">练习册 · 8 本</article></div>
    </section>
  </div>
</main></html>
```

columns 的直接子元素使用 column，is-half 指定半宽。默认在手机堆叠，较宽环境再排成一行。修改 columns 为 `columns is-mobile` 后，检查 360 宽度时仍并排的文字是否拥挤。Bulma 提供 CSS 类，若另加菜单开关，展开状态的脚本与可访问性需要自己实现。

## 交叉验收

向三页分别增加第三个统计项。手机保持一列，桌面三等分。把设计稿中断点前后一像素也作为测试宽度。

<details>
<summary>参考变化</summary>

Bootstrap 把三个列改为 `col-12 col-md-4`。Tailwind 把 md 规则改为 `md:grid-cols-3`，重新构建。Bulma 三个列用 `column is-one-third`。不要假定三个框架名称相近的断点在所有配置下都是相同的像素。用 `[...document.querySelectorAll('article')].map(el=>el.getBoundingClientRect().top)` 比较顶边，并检查总滚动宽度。

</details>

[Bootstrap Grid](https://getbootstrap.com/docs/5.3/layout/grid/) · [Tailwind CLI](https://tailwindcss.com/docs/installation/tailwind-cli) · [类名检测](https://tailwindcss.com/docs/detecting-classes-in-source-files) · [Bulma Columns](https://bulma.io/documentation/columns/basics/)

## 分项练习

先合上示例，完成下列改写或推演，再展开核对。每次保留一份能证明结果的记录，例如测试输出、前后对照或时序图。

<a id="try-f0407"></a>

### CSS 框架（CSS Framework）

用三套框架实现窄屏纵排、宽屏三列。在 760px 附近有差异就一定是错吗？

<details>
<summary>核对做法与结果</summary>

分别找到生效的媒体查询与容器尺寸。不同框架的断点定义可能不同。用同一组指定验收宽度检查第一行有几个元素，再按业务需要统一切换阈值。

[回看讲解](#learn-f0407)

</details>

<a id="try-f0408"></a>

### Bootstrap

把 Bootstrap 卡片在中等宽度以上改成一行三张，小屏一行一张。

<details>
<summary>核对做法与结果</summary>

在 container、row 内给每个列容器配 `col-12 col-md-4`。核对 12 栏中每项占 4 栏，并检查 gutter 没让父容器横向溢出。

[回看讲解](#learn-f0408)

</details>

<a id="try-f0409"></a>

### Tailwind CSS

Tailwind 的主题色从运行时变量拼接后消失了。给三个状态建立可构建的颜色表。

<details>
<summary>核对做法与结果</summary>

把完整 utility 类名静态写进受扫描的源文件，按状态选择，再运行构建。检查生成 CSS 包含需要的选择器，确认 HTML 引用的是新产物。

[回看讲解](#learn-f0409)

</details>

<a id="try-f0410"></a>

### Bulma

让 Bulma 宽屏每张占三分之一，手机上保持纵排。再观察加上 is-mobile 后的变化。

<details>
<summary>核对做法与结果</summary>

以 columns 作为父级，子项使用 column is-one-third。比较修改前后同一窄视口的元素 top 和宽度。is-mobile 会让列布局在小屏继续生效。

[回看讲解](#learn-f0410)

</details>

---

[← 上一章](../02-scope/README.md)　·　[从零学](../../learn/README.md)　·　[专题首页](../../README.md)　·　[按词找练习](../index.md)　·　[本章自测](../quiz.md#quiz-03)　·　[下一章 →](../04-motion/README.md)
