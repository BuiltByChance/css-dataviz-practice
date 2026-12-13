# Bootstrap 怎么从十二份栅格走到可展开的两张卡

[专题首页](../README.md)　·　[从头学](README.md)　·　[配套实作](../practice/03-css/README.md)　·　[独立练习](../practice/03-css/README.md#try-f0408)

**第一次读代码**　[基础课](basics/README.md)　·　[术语和符号](basics/symbols.md)　·　[标签、样式、DOM 和点击事件](basics/page.md)

**需要时回看**　[CSS 框架](css-frameworks.md)

一份销量周报有两种需求。第一，宽屏下两张卡各占一半，手机上各占一行。第二，按「查看说明」可以显示统计范围。Bootstrap 为前者提供布局样式，为后者提供带配套行为的折叠组件。我们分两次加入它们，观察只加载样式时能做哪些事。

## 从 HTML 验证十二份的规则

在 `practice/03-css` 副本用 Node.js 24 运行 `npm install`。在同级新建 `bs.html`，写入下面内容并双击打开。该目录使用 Bootstrap 5.3。

```html
<!doctype html>
<html lang="zh-CN">
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<link rel="stylesheet" href="./node_modules/bootstrap/dist/css/bootstrap.min.css">
<main class="container py-4">
  <h1 class="h3">本周销量</h1>
  <section class="row g-3">
    <div class="col-12 col-md-6">
      <article class="card card-body">手册 · 12 本</article>
    </div>
    <div class="col-12 col-md-6">
      <article class="card card-body">练习册 · 8 本</article>
    </div>
  </section>
</main>
</html>
```

`./node_modules/…` 指向当前目录安装的样式文件。min 表示文件经过压缩，通常会省去多余空白。打开后没有边距、卡片和字号变化时，先确认这条路径确实存在。

`class="container py-4"` 中空格把两个类名隔开。container 限定内容最大宽度并提供两侧留白。py-4 给上下方向加第 4 档内边距，4 是间距档位。`h1` 仍说明这里是页面主标题，h3 类只改变它的视觉字号。

row 用来组织一行可以换行的栅格。它的直接子元素作为列。把可分配宽度看成 12 份。`col-12` 在基础条件下占 12 份，第二项只好另起一行。`col-md-6` 在本例默认的中等宽度断点起改成 6 份。两个 6 正好一行。g-3 选择列与列、行与行的间隔。card 与 card-body 给内部区域设置卡片外观和内边距。

| 视口宽度 | 生效的列宽 | 结果 |
| --- | --- | --- |
| 360px | 每项 12/12 | 上下排列 |
| 767px | 每项 12/12 | 仍然上下排列 |
| 768px | 每项 6/12 | 开始并排 |
| 1024px | 每项 6/12 | 保持并排，容器仍可能有最大宽度 |

只把第一项的 6 改为 8，第二项仍然是 6，合计 14，第二项就会换行。若希望左宽右窄，在同一断点应写成 8 和 4。

## 加入折叠说明，观察脚本什么时候参与

在原文件 `</main>` 之前加入以下片段。先不加其他文件。

```html
<button class="btn btn-primary mt-3" type="button"
        data-bs-toggle="collapse" data-bs-target="#note"
        aria-controls="note" aria-expanded="false">
  查看说明
</button>
<div id="note" class="collapse">
  只统计本周已经付款的订单。
</div>
```

按钮有主色和上外边距。带 collapse 的说明默认被样式隐藏。此时点按钮，没有程序读取属性并更新状态。把这条 script 放在 `</main>` 之后、`</html>` 之前。

```html
<script src="./node_modules/bootstrap/dist/js/bootstrap.bundle.min.js"></script>
```

刷新后点击，可以展开，再点会收起。`data-bs-toggle` 告诉 Bootstrap 使用哪种行为。`data-bs-target="#note"` 是选择器，井号按 id 匹配。`aria-controls="note"` 指明按钮控制的区域，写的是 id 本身。`aria-expanded` 表示当前展开与否。观察点击后它是否从 false 改成 true，再切回 false。还要试 Tab 移动焦点、用键盘触发。

复制组件时，两项不要共用同一个 note。给第二块换新的 id，选择器和 aria-controls 也要跟着换。若卡片正常、按钮无反应，查看脚本是否加载、属性是否是这一版的写法、目标是否存在。

<details>
<summary>改写　手机每行一项，768 起每行两项，992 起每行三项。第三项应写哪些类？</summary>

三项都使用 `col-12 col-md-6 col-lg-4`。在当前默认设置下，lg 从 992px 开始。991px 的第三项独占下一行的半行宽度。992px 下三项各占四份。调整时检查所有同级列，单独给第三项写 4 份并不能让原来的两个 6 为它腾出位置。

</details>

[栅格和列宽](https://getbootstrap.com/docs/5.3/layout/grid/)　·　[断点默认值](https://getbootstrap.com/docs/5.3/layout/breakpoints/)

## 换个情况，自己判断

Bootstrap 默认十二列栅格，同一 row 中两张卡都使用 col-12 col-md-6。没有其他覆盖，达到 md 断点后怎样排？

- **A**　每张占十八份
- **B**　一行两张，各占六份
- **C**　始终每张只占六个像素

<details>
<summary>选好了，再看每种说法的理由</summary>

**选 B。** 在满足 md 的宽度下，两个六份相加为十二。更窄时每张采用十二份，分两行显示。

**如果你选了 A**　不同宽度下生效的类按规则选用，不能把 12 和 6 相加。

**如果你选了 C**　六表示相对十二份的比例，并非固定的像素长度。

</details>

---

**继续动手**　[三种 CSS 框架完成同一张响应式周报](../practice/03-css/README.md)　·　[独立完成一道变式](../practice/03-css/README.md#try-f0408)

**原始资料**　[getbootstrap.com](https://getbootstrap.com/docs/5.3/components/collapse/)

[← CSS 框架](css-frameworks.md)　·　[专题目录](README.md)　·　[Tailwind CSS →](tailwind.md)
