# Tailwind CSS 从类名到最终样式，中间经过了什么

[专题首页](../README.md)　·　[从头学](README.md)　·　[配套实作](../practice/03-css/README.md)　·　[独立练习](../practice/03-css/README.md#try-f0409)

**第一次读代码**　[基础课](basics/README.md)　·　[术语和符号](basics/symbols.md)　·　[打开终端、进入目录、读命令、停止服务](basics/terminal.md)　·　[标签、样式、DOM 和点击事件](basics/page.md)

**需要时回看**　[CSS 框架](css-frameworks.md)　·　[CSS 预处理器](css-preprocessors.md)

卡片要有边框、内边距、圆角。Tailwind CSS 提供一批各管一种样式用途的类，称为工具类。将 `border rounded-lg p-4` 放在一个元素上，就能组合三种效果。对刚开始的人来说，更重要的是找出哪份 CSS 真正定义了它们。这个项目使用 Tailwind CSS 第 4 版的命令行工具。

## 先故意不生成样式

在 `practice/03-css` 副本，使用 Node.js 24 执行 `npm install`。建立 `mini.html`，使用一个新的输出文件名 mini.css，这样以前的构建结果不会干扰本次练习。

```html
<!doctype html>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<link rel="stylesheet" href="./mini.css">
<main class="mx-auto max-w-4xl p-6">
  <h1 class="mb-4 text-2xl font-bold">本周销量</h1>
  <section class="grid grid-cols-1 gap-4 md:grid-cols-2">
    <article class="rounded-lg border border-slate-300 p-4">手册 · 12 本</article>
    <article class="rounded-lg border border-slate-300 p-4">练习册 · 8 本</article>
  </section>
</main>
```

先打开一次。还没有 mini.css，浏览器看得懂 main 和 article，却无法靠类名自己推断出网格、边框和圆角。现在在同目录新建 `mini-input.css`。

```css
@import "tailwindcss" source(none);
@source "./mini.html";
```

第一行加载 Tailwind，source(none) 在这里关闭自动查找源文件。第二行明确告诉生成工具去哪里找用到的类名。这两行有自己的处理工具。HTML 的 link 指向**输出** mini.css。

在副本目录运行下面一行。项目已安装 @tailwindcss/cli，npx 在这里执行它提供的本地命令。`-i` 是 input，后接输入文件。`-o` 是 output，后接输出文件。

```sh
npx tailwindcss -i ./mini-input.css -o ./mini.css
```

刷新页面。打开生成的 mini.css，搜索 `.grid-cols-1`，再搜索 `grid-cols-2`。能看到前者设置一列，另一个规则放在有最小宽度条件的区域中。输出里类名中的冒号可能带反斜线，这是 CSS 选择器为匹配名字里的冒号所做的转义。

## 从外到内逐个拆类名

| 写法 | 阅读方式 |
| --- | --- |
| `max-w-4xl mx-auto` | 设定上限宽度，水平方向外边距自动分配 |
| `p-6`、`mb-4` | 一项是四边内边距，另一项是底部外边距，数字按默认间距表换算 |
| `text-2xl font-bold` | 设定字号及粗细 |
| `grid grid-cols-1 gap-4` | 使用网格，基础状态一列，格子之间留出空白 |
| `md:grid-cols-2` | 达到 md 的条件后使用两列 |
| `rounded-lg border border-slate-300 p-4` | 圆角、边框宽度、边框颜色和内边距分别由一项控制 |

本项目默认的 md 是 48rem。浏览器初始字号为 16px 时，相当于 768 CSS 像素。先在 767 和 768 各测一次。没有前缀的规则构成基础层。md 表示从这个条件开始适用，更大的屏幕仍满足它。

## 为什么有些新颜色始终不出现

在两张卡里加上 `bg-emerald-100`，保存后只刷新。你可能看不到新颜色，因为此前处理 mini.html 时还没有这个类。再执行一次生成命令即可。持续编辑时可以给命令追加 `--watch`，保持终端开启，完成后用 Ctrl+C 停止。

工具会从源文件文本中识别可用的完整类名。假设只写 `'bg-' + tone + '-100'`，浏览器将来才知道 tone 是什么，构建时可能没有任何地方出现完整拼写。需要按状态选颜色时，可以在被扫描的文件中把两种候选都写全，例如下面是可以放在 mini.html 最后的一段。

```html
<script>
  const colors = { normal: 'bg-emerald-100', low: 'bg-amber-100' };
  const first = document.querySelector('article');
  first.classList.add(colors.low);
</script>
```

先把第一张卡手加的背景色移除，再加入脚本，重新生成。点号从对象取 low 的值，classList.add 给第一张卡增加对应类名。最终第一张浅黄，第二张浅绿。若把脚本移入另一文件，记得确认那个文件也在扫描路径内。

<details>
<summary>练习　只想让第二张卡在宽屏时横跨两列，且不改变窄屏的列数，怎么改？</summary>

给第二张 article 加 `md:col-span-2` 并重建。父容器在 md 起有两列，第一张占一列，第二张要两列，剩下一列不够，它会另起一排并横跨整排。窄屏没有触发该条件，仍旧一项占一行。

</details>

[第 4 版 CLI](https://tailwindcss.com/docs/installation/tailwind-cli)　·　[响应式工具类](https://tailwindcss.com/docs/responsive-design)

## 换个情况，自己判断

Tailwind 构建时只扫描项目源码。源码中把 "bg-"、变量值与 "-500" 拼起来，成品缺少某些背景色。怎样让生成过程更可靠？

- **A**　在源码中列出完整类名
- **B**　在浏览器控制台多拼接几次字符串
- **C**　让颜色变量名和组件名相同

<details>
<summary>选好了，再看每种说法的理由</summary>

**选 A。** 构建器扫描能识别的候选类名，运行时拼成的字符串未必在构建时出现。也可使用相应版本支持的显式来源配置。

**如果你选了 B**　构建已经结束，运行时拼接不改变已经生成的 CSS 内容。

**如果你选了 C**　变量的名字不会自动变成完整的样式规则。

</details>

---

**继续动手**　[三种 CSS 框架完成同一张响应式周报](../practice/03-css/README.md)　·　[独立完成一道变式](../practice/03-css/README.md#try-f0409)

**原始资料**　[tailwindcss.com](https://tailwindcss.com/docs/detecting-classes-in-source-files)

[← Bootstrap](bootstrap.md)　·　[专题目录](README.md)　·　[Bulma →](bulma.md)
