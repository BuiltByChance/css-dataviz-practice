# 01　用 Sass 和 Less 编译同一枚库存标记

[专题首页](../../README.md)　·　[按词找练习](../index.md)　·　[本章自测](../quiz.md#quiz-01)　·　[下一章 →](../02-scope/README.md)

**验收目标**　独立编译两种样式源文件，在开发者工具里从最终选择器追到变量和混入规则。

**实测**　Dart Sass 1 与 Less 4，Chrome 对照实际背景色、键盘焦点和编译输出

<a id="learn-f0401"></a>

<details>
<summary>先修回顾与原始资料 · CSS 预处理器</summary>

**CSS 预处理器（Preprocessor）**　预处理器在构建时把带变量、混入等扩展语法的源文件转换为 CSS，浏览器最终按普通 CSS 的层叠规则计算样式。

[sass-lang.com](https://sass-lang.com/documentation/variables/)

</details>

在本章目录使用 Node.js 24，执行 `npm install`、`npm run build`。生成 sass.css 与 less.css 后打开 [index.html](index.html)。两个按钮应为相同的深绿色。按 Tab 移动焦点，当前按钮应有额外轮廓。HTML 引用的是编译后的 CSS，浏览器不会自行展开 SCSS 的 @use 或 Less 的 mixin。

## Sass 的模块与混入

<a id="learn-f0402"></a>

<details>
<summary>先修回顾与原始资料 · Sass</summary>

**Sass**　Sass 扩展了 CSS 的组织与复用能力，常见的 SCSS 语法使用花括号。`@mixin` 可声明一组带参数的样式，`@include` 在使用处展开。

[sass-lang.com](https://sass-lang.com/documentation/at-rules/mixin/)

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

<details>
<summary>先修回顾与原始资料 · Less</summary>

**Less**　Less 用 `@` 声明变量，支持嵌套规则、参数化混入和条件判断。编译时可用统一参数生成样式变体。

[lesscss.org](https://lesscss.org/features/)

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

---

[专题首页](../../README.md)　·　[按词找练习](../index.md)　·　[本章自测](../quiz.md#quiz-01)　·　[下一章 →](../02-scope/README.md)
