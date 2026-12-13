# 01　用 Sass 和 Less 编译同一枚库存标记

[从零学](../../learn/README.md)　·　[专题首页](../../README.md)　·　[按词找练习](../index.md)　·　[本章自测](../quiz.md#quiz-01)　·　[下一章 →](../02-scope/README.md)

**验收目标**　独立编译两种样式源文件，在开发者工具里从最终选择器追到变量和混入规则。

**实测**　Dart Sass 1 与 Less 4，Chrome 对照实际背景色、键盘焦点和编译输出

<details>
<summary>本章文件 · 5 份</summary>

- [_theme.scss](_theme.scss)
- [index.html](index.html)
- [package.json](package.json)
- [stock.less](stock.less)
- [stock.scss](stock.scss)

</details>

<a id="learn-f0401"></a>

**先读懂这一步**　[CSS 预处理器](../../learn/css-preprocessors.md)

<details>
<summary>先修回顾与原始资料 · CSS 预处理器</summary>

**CSS 预处理器（Preprocessor）**　预处理器在构建时把带变量、混入等扩展语法的源文件转换为 CSS，浏览器最终按普通 CSS 的层叠规则计算样式。

[sass-lang.com](https://sass-lang.com/documentation/variables/)　·　[独立练习](#try-f0401)

</details>

在本章目录使用 Node.js 24，执行 `npm install`、`npm run build`。生成 sass.css 与 less.css 后打开 [index.html](index.html)。两个按钮应为相同的深绿色。按 Tab 移动焦点，当前按钮应有额外轮廓。HTML 引用的是编译后的 CSS，浏览器不会自行展开 SCSS 的 @use 或 Less 的 mixin。

## Sass 的模块与混入

<a id="learn-f0402"></a>

**先读懂这一步**　[Sass](../../learn/sass.md)

<details>
<summary>先修回顾与原始资料 · Sass</summary>

**Sass**　Sass 扩展了 CSS 的组织与复用能力，常见的 SCSS 语法使用花括号。`@mixin` 可声明一组带参数的样式，`@include` 在使用处展开。

[sass-lang.com](https://sass-lang.com/documentation/at-rules/mixin/)　·　[独立练习](#try-f0402)

</details>

**[_theme.scss](_theme.scss)**

```scss
$accent: #075e56;
@mixin tag($ink) {
  background: $ink;
  color: white;
  padding: .4rem 1rem;
  border-radius: .5rem;
}
```
**[stock.scss](stock.scss)**

```scss
@use "theme" as t;
.from-sass {
  .badge {
    @include t.tag(t.$accent);
    &:focus-visible { outline: 3px solid #ba5a00; }
  }
}
```

`npm run sass` 执行 `sass --no-source-map stock.scss sass.css`。以下划线开头的部分文件保存可重用定义。`@use "theme" as t` 让变量和混入通过 t 命名空间访问，`@include` 在调用点展开声明。把 t.$accent 换成另一个可读的颜色并只重建 Sass，观察另一枚按钮不变。

`&` 表示当前父选择器。预期输出里有 `.from-sass .badge:focus-visible`。若在冒号前多写了一个空格，匹配的可能是按钮内获得焦点的后代。过深嵌套会把组件与外层 DOM 结构绑定，检查最终 CSS 比只数源代码的行数有用。

## Less 的变量与参数化规则

<a id="learn-f0403"></a>

**先读懂这一步**　[Less](../../learn/less.md)

<details>
<summary>先修回顾与原始资料 · Less</summary>

**Less**　Less 用 `@` 声明变量，支持嵌套规则、参数化混入和条件判断。编译时可用统一参数生成样式变体。

[lesscss.org](https://lesscss.org/features/)　·　[独立练习](#try-f0403)

</details>

**[stock.less](stock.less)**

```less
@accent: #075e56;
.tag(@ink){
  background: @ink;
  color: white;
  padding: .4rem 1rem;
  border-radius: .5rem;
}
.from-less {
  .badge {
    .tag(@accent);
    &:focus-visible { outline:3px solid #ba5a00; }
  }
}
```

`npm run less` 对应 `lessc stock.less less.css`。变量用 @ 前缀，`.tag(@ink)` 作为带参数的混入被调用。它在生成的规则里写入背景、文字、内边距和圆角。打开 less.css 搜索 .from-less，可核对最终选择器。若浏览器颜色没有变化，依次检查编译是否成功、页面链接指向哪个文件、最终匹配规则有没有被覆盖。

## 改写题

新要求是运行时切换主题，不能每次换色都重新编译。给同一页面加一个按钮同时改变两枚标记，再证明修改编译变量与修改 CSS 自定义属性的时机不同。

<details>
<summary>实现检查</summary>

把两种混入中的背景声明都写成 `background:var(--accent, 原先的颜色变量)`，其中 Sass 写 `var(--accent, $ink)`，Less 写 `var(--accent, @ink)`。再编译一次。在控制台执行 `document.documentElement.style.setProperty('--accent','#71365a')`。两个按钮应一起变化。执行 removeProperty 恢复各自的回退颜色。预处理变量在构建时消失，CSS 自定义属性参与运行时层叠与继承。

</details>

[Sass 模块](https://sass-lang.com/documentation/at-rules/use/) · [Dart Sass 命令行](https://sass-lang.com/documentation/cli/dart-sass/) · [Less 特性](https://lesscss.org/features/) · [Less 编译](https://lesscss.org/usage/)

## 分项练习

先合上示例，完成下列改写或推演，再展开核对。每次保留一份能证明结果的记录，例如测试输出、前后对照或时序图。

<a id="try-f0401"></a>

### CSS 预处理器（Preprocessor）

把同一枚库存徽标用两套预处理语法写出来。浏览器应该加载哪个文件，怎样验证两套规则等效？

<details>
<summary>核对做法与结果</summary>

先编译到单独的 CSS，页面只引用产物。核对最终选择器、字号、背景、圆角和键盘焦点。改源码但不重编时样式不变，可以借此判断构建步骤是否运行。

[回看讲解](#learn-f0401)

</details>

<a id="try-f0402"></a>

### Sass

给 Sass 的主题模块增加一个警示色，使用同一个 mixin 生成第二种徽标。

<details>
<summary>核对做法与结果</summary>

在 _theme.scss 声明变量，在 stock.scss 通过 @use 的命名空间和 @include 调用。确认输出包含新类以及它自己的 :focus-visible 规则，不应意外给所有后代加轮廓。

[回看讲解](#learn-f0402)

</details>

<a id="try-f0403"></a>

### Less

让 Less 的 .tag 接受第二个可选参数作为圆角。旧调用保持原样。

<details>
<summary>核对做法与结果</summary>

使用带默认值的混入参数，新徽标显式传不同值。运行 lessc 后比较两种 CSS 中的 border-radius，同时检查编译后的选择器里已经没有变量和混入调用。

[回看讲解](#learn-f0403)

</details>

---

[从零学](../../learn/README.md)　·　[专题首页](../../README.md)　·　[按词找练习](../index.md)　·　[本章自测](../quiz.md#quiz-01)　·　[下一章 →](../02-scope/README.md)
