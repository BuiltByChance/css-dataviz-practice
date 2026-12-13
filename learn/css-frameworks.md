# CSS 框架为什么只加几个类名就能让卡片并排

[专题首页](../README.md)　·　[从头学](README.md)　·　[配套实作](../practice/03-css/README.md)　·　[独立练习](../practice/03-css/README.md#try-f0407)

**第一次读代码**　[基础课](basics/README.md)　·　[术语和符号](basics/symbols.md)　·　[标签、样式、DOM 和点击事件](basics/page.md)　·　[函数、参数、返回值、箭头与回调](basics/functions.md)　·　[对象、数组、循环、解构、map 与展开](basics/js-data.md)

**需要时回看**　[CSS](https://github.com/BuiltByChance/browser-dom-practice/blob/main/learn/css.md)

任务是给两条销量记录排版。手机上从上到下阅读，宽屏时并排。看到别人的 HTML 写上 `class="row"` 就能分列，很容易以为 row 是浏览器内置的排版指令。先去掉所有外部样式，自己造一套只包含几条规则的布局，就能看清这里的分工。

## 先做一张普通 HTML 周报

将以下内容保存为 `week.html`，双击打开。慢慢缩小浏览器，再把它拉宽。

```html
<!doctype html>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<style>
  .report {
    display: grid;
    grid-template-columns: 1fr;
    gap: 16px;
  }
  .card {
    border: 1px solid #9bb1bd;
    padding: 16px;
  }
  @media (min-width: 768px) {
    .report { grid-template-columns: 1fr 1fr; }
  }
</style>
<h1>本周销量</h1>
<section class="report">
  <article class="card">手册 · 12 本</article>
  <article class="card">练习册 · 8 本</article>
</section>
```

meta 里的 viewport 告诉手机浏览器按设备的可用宽度设置这张页面的初始视口。视口就是网页用来排版和显示的区域。这里的 px 是 CSS 像素，可别拿手机整块屏幕的物理像素数去比较。

`display: grid` 把 report 变成网格容器。它的两个直接子元素按格子摆放。`grid-template-columns` 描述每列多宽。`1fr` 表示按一份分配剩余空间。只有一份就只有一列。`gap` 为相邻格子留 16px。card 另外为卡片加边框和内边距。

`@media` 表示条件满足时才考虑里面的样式。`min-width: 768px` 包括恰好 768。把布局切换要求对应的宽度叫断点。基础规则先让卡片单列，达到断点时，后面的规则把列改成等分的两份。这种根据环境调整布局的做法叫响应式设计。

## 用手算检查页面

假设 report 内部可用宽度是 1000px，已经满足宽屏条件。先扣掉中间的 16px，剩余 984px，平均分给两列，每列 492px。假如给一列塞进很长又不肯换行的文本，最小内容尺寸还可能挤破网格。测试时要换成真实文案。

在控制台试这段，移动窗口后再运行。

```js
const cards = document.querySelectorAll('article');
console.log(window.innerWidth);
for (const card of cards) {
  const box = card.getBoundingClientRect();
  console.log(box.left, box.top, box.width);
}
```

querySelectorAll 取出所有 article。每次循环拿一张，测出它相对于视口的左边、上边和宽度。两张卡 left 相同且 top 不同，说明它们上下排列。top 相同且 left 不同，说明它们在同一行。若控制台不允许重复声明 cards，刷新再运行。

## 有了框架以后谁来写这些规则

CSS 框架提供一批经过组织的现成样式。有的按「一行、占几列、卡片」组织，有的让你用多个小类分别决定显示方式、列数和间距。类名只是约定，具体表现来自最终加载的 CSS。把上面整个 style 删除再刷新，即使 class 名称一个没动，布局也没了。

配套项目将这张周报用 Bootstrap、Tailwind CSS 和 Bulma 分成三个文件实现。先用相同内容和相同窗口验证结果，再看如何写出这些类，以及是否需要先运行生成工具。布局类常能单靠 CSS 工作。折叠、开关等行为还要有程序维护状态。

<details>
<summary>自己改　加一张「图集 · 4 本」，希望手机一列、平板两列、1024px 及以上三列，怎么写？</summary>

在 section 中增加第三个 article，保留原来的两列规则，在它的后面加入 `@media (min-width: 1024px) { .report { grid-template-columns: 1fr 1fr 1fr; } }`。1024 时两条条件都成立，选择器相同，后面的三列表达式生效。分别试 767、768、1023、1024，观察第三项何时移到第一排。

</details>

[CSS 网格基本概念](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Grid_layout/Basic_concepts)　·　[媒体查询](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Media_queries/Using)

## 换个情况，自己判断

把框架示例里的 class 名原样抄进一份空 HTML，但既没引入框架样式，也没定义这些类。为什么卡片没有按示例并排？

- **A**　所有名为 columns 的 class 都是浏览器内置命令
- **B**　类名只是标识，还缺使用这些标识的布局规则
- **C**　布局类一定需要一个数据库才能工作

<details>
<summary>选好了，再看每种说法的理由</summary>

**选 B。** 要确认框架 CSS 确实加载，再查匹配到的声明以及容器结构。

**如果你选了 A**　class 的内容由作者和工具约定，浏览器不会凭英文意思自动生成布局。

**如果你选了 C**　普通样式和 HTML 结构已经可以产生布局效果，不必有业务服务才能看到。

</details>

---

**继续动手**　[三种 CSS 框架完成同一张响应式周报](../practice/03-css/README.md)　·　[独立完成一道变式](../practice/03-css/README.md#try-f0407)

**原始资料**　[getbootstrap.com](https://getbootstrap.com/docs/5.3/layout/grid/)

[← CSS-in-JS](css-in-js.md)　·　[专题目录](README.md)　·　[Bootstrap →](bootstrap.md)
