# CSS 预处理器在浏览器打开页面之前做了什么

[专题首页](../README.md)　·　[从头学](README.md)　·　[配套实作](../practice/01-styles/README.md)　·　[独立练习](../practice/01-styles/README.md#try-f0401)

**第一次读代码**　[基础课](basics/README.md)　·　[术语和符号](basics/symbols.md)　·　[打开终端、进入目录、读命令、停止服务](basics/terminal.md)　·　[标签、样式、DOM 和点击事件](basics/page.md)　·　[对象、数组、循环、解构、map 与展开](basics/js-data.md)

**需要时回看**　[HTML](https://github.com/BuiltByChance/browser-dom-practice/blob/main/learn/html.md)　·　[CSS](https://github.com/BuiltByChance/browser-dom-practice/blob/main/learn/css.md)

一个库存标签要在三处出现。设计同事要求把绿色换成紫色。如果三份样式各自抄了一组颜色、内边距和圆角，漏改一处就会留下旧版。我们希望给常用值取名字，把常一起出现的声明也组织起来。接下来要分清两个时刻。**制作样式文件时**可以由一个程序替你整理代码。**读者打开页面后**则由浏览器根据当时的情况决定怎么画。

预处理器是先读一种源文件、生成普通 CSS 的工具。这里说的编译，就是把带有特定语法的源文件按规则翻译成另一份文件。Sass 和 Less 都能做这件事。

## 先认清浏览器最后看到的样子

将下段存成 `plain.html`，双击打开。它不需要安装任何工具。

```html
<!doctype html>
<meta charset="utf-8">
<style>
  .shelf .badge {
    background: #075e56;
    color: white;
    padding: 8px 16px;
    border-radius: 8px;
  }
</style>
<div class="shelf"><button class="badge">有货</button></div>
<button class="badge">外面的按钮</button>
```

`class` 给元素挂一个可复用的名字。CSS 中的点表示按 class 匹配。`.shelf .badge` 中间的空格要求 badge 在 shelf 的里面，可以隔好几层。第二个按钮在外面，所以只有第一个变绿。这一段用来选出元素的写法就叫选择器。

花括号内每一条都叫声明。冒号左边是要改的属性，右边是它的值，分号结束一项。background 指定背景，color 指定文字颜色。padding 是内容和边框之间的空白，两个值依次给上下、左右。border-radius 设置边角的圆润程度。井号开头的六位数字和字母是表示颜色的十六进制写法。

## 在现成工程里把源文件和结果配对

把仓库 `practice/01-styles` 复制一份。用 Node.js 24 在副本目录执行下面两条命令。第一条安装工程列出的工具，第二条运行 package.json 里名为 build 的一组任务。

```sh
npm install
npm run build
```

在文件夹里和浏览器里分别看一遍。新出现的 sass.css 和 less.css 是生成结果，打开 index.html 会看到两个深绿色按钮。按下面的顺序找到产生它们的文件。

| 编辑的源文件 | 只处理这一组的命令 | 浏览器真正加载的文件 |
| --- | --- | --- |
| _theme.scss、stock.scss | `npm run sass` | sass.css |
| stock.less | `npm run less` | less.css |

打开 index.html 找 `<link rel="stylesheet" href="sass.css">`。href 指向生成后的文件。再打开 sass.css 搜索 background，会看到实际颜色。Sass 源文件里的 `$accent`、`@include` 已经在翻译时处理了。

## 用一次改色判断谁在什么时候工作

1. 把 _theme.scss 第一行的颜色换成 `#71365a`，保存。先别运行构建，普通刷新 index.html。原来两枚按钮仍然是绿色。
2. 执行 `npm run sass` 后再刷新，只有第一枚变成紫色。因为第二枚的是另一条编译路径。若没变，先看终端有没有错误，再看 sass.css 有没有新颜色。
3. 直接改一次生成的 sass.css，再重新运行 sass。手改内容会被覆盖。因此长期修改要保存在源文件中。

再试一个能在浏览器里立刻改变的值。在刚才的 plain.html 中，把背景声明换成 `background: var(--accent, #075e56);`，保存并刷新。在控制台运行以下两句，每次运行一句，观察完再运行下一句。

```js
document.documentElement.style.setProperty('--accent', '#71365a');
document.documentElement.style.removeProperty('--accent');
```

`--accent` 是 CSS 自定义属性。var 到实际应用样式时读取它，没有可用值时用逗号后面的绿色。第一句把属性写在文档根元素上，里面的按钮可以继承它。第二句移除这次设置。紫色能立刻出现又消失，期间没有生成任何新文件。

<details>
<summary>判断题　用户点夜间模式要立刻换颜色，设计组又想共用一套间距写法，两个需求能同时满足吗？</summary>

把可复用的间距声明放在源文件里，在编译时展开。让生成结果保留 `var(--accent, …)`，用户切换模式时通过类或自定义属性改变颜色。编译工具能帮忙生成这条规则，页面打开后浏览器还会继续处理它。

</details>

[CSS 自定义属性](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Cascading_variables/Using_custom_properties)　·　[Less 编译命令](https://lesscss.org/usage/)

## 换个情况，自己判断

刚在 .scss 文件里改了颜色，浏览器仍加载原来的 style.css，页面没有变。项目没有启动自动构建，先做什么？

- **A**　重新编译并查看实际加载的 CSS
- **B**　只清除输入框的值
- **C**　认为改动 .scss 一定会立即改写所有已生成的文件

<details>
<summary>选好了，再看每种说法的理由</summary>

**选 A。** 浏览器读取的是编译生成的文件。先让上游修改进入生成物，再判断选择器和覆盖关系。

**如果你选了 B**　输入值和生成样式的步骤无关，旧 CSS 仍没有新颜色。

**如果你选了 C**　源文件和构建输出是独立文件，需要编译动作把变化传过去。

</details>

---

**继续动手**　[用 Sass 和 Less 编译同一枚库存标记](../practice/01-styles/README.md)　·　[独立完成一道变式](../practice/01-styles/README.md#try-f0401)

**原始资料**　[sass-lang.com](https://sass-lang.com/documentation/variables/)

[专题目录](README.md)　·　[Sass →](sass.md)
