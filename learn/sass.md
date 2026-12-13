# Sass 怎样把一条带参数的样式规则展开成两份 CSS

[专题首页](../README.md)　·　[从头学](README.md)　·　[配套实作](../practice/01-styles/README.md)　·　[独立练习](../practice/01-styles/README.md#try-f0402)

**第一次读代码**　[基础课](basics/README.md)　·　[术语和符号](basics/symbols.md)　·　[打开终端、进入目录、读命令、停止服务](basics/terminal.md)　·　[标签、样式、DOM 和点击事件](basics/page.md)

[先猜结果，再一步步核对](walk.md#walk-sass)

**需要时回看**　[CSS 预处理器](css-preprocessors.md)

库存区有两枚标记，分别是「可借」和「借完」。文字颜色、留白和圆角一样，背景色不同。希望以后只改一处圆角值，两枚一起变化。Sass 允许给一个值取名，也允许给**一组声明**取名并给它提供不同的输入。前者叫变量，后者叫混入，英文 mixin。

这里用 Sass 的 SCSS 语法，文件名以 .scss 结束，仍然用大括号和分号。另一种 .sass 文件使用缩进表示层级。刚开始练习要把后缀和写法对上。

## 先在一个文件里写两种颜色

在 `practice/01-styles` 的副本安装好 Node.js 24 的项目依赖 `npm install`。先把 stock.scss 换成下面的内容。

```scss
$available: #075e56;
$empty: #993717;

@mixin tag($ink) {
  color: white;
  background: $ink;
  padding: 8px 16px;
  border-radius: 8px;
}

.from-sass {
  .badge {
    @include tag($available);
    &:focus-visible { outline: 3px solid #ba5a00; }
  }
  .sold {
    @include tag($empty);
  }
}
```

在 index.html 里，找到 class 为 from-sass 的 p，把整个 p 元素改成下面这样。另一组 Less 示例可以先保留。

```html
<p class="from-sass">
  <button class="badge">可借</button>
  <button class="sold">借完</button>
</p>
```

执行 `npm run build`，双击打开 index.html。可借为深绿色，借完为红棕色。用 Tab 将键盘焦点移到可借，应看到额外的轮廓。保存 SCSS 后需要再次执行 `npm run sass` 并刷新。这个练习没有运行自动监听。

## 从原料推到最终选择器

`$available: #075e56;` 把一个颜色交给带美元符号的名字。`@mixin tag($ink)` 先定义一份名为 tag 的做法。$ink 是一个等调用者填入的参数。光写这段定义还不会输出某个特定按钮的 CSS。

编译走到 `@include tag($available)` 时，先用 available 取得绿色，再把这个颜色作为 ink 传给做法，将里面的四条声明放到调用的位置。第二次调用改用 empty，其他声明保持相同。可以把 `border-radius: 8px` 改成 20px 再编译，找到两份同时变化的结果。

| 源码中的层级 | 生成的选择器 | 为什么 |
| --- | --- | --- |
| from-sass 里面的 badge | `.from-sass .badge` | 默认嵌套按后代组合 |
| badge 里的 `&:focus-visible` | `.from-sass .badge:focus-visible` | & 代表这一层完整的父选择器 |
| from-sass 里面的 sold | `.from-sass .sold` | 与 badge 是并列的两条分支 |

打开 sass.css 查找这三个选择器。把 `&:focus-visible` 临时换成 `& :focus-visible`，再编译。新加的空格会改成匹配按钮里面获得焦点的元素。当前按钮只有文字，原本为它自己设置的橙色轮廓就无法按预期出现。改回来。

## 让其他页面也能用这组规则

将 stock.scss 从第一行起到 mixin 的右大括号为止剪切到副本的 _theme.scss，替换它原来的内容。余下部分上方加入模块导入，并把两处调用改为从这个模块取值。stock.scss 最终应为下面这样。

```scss
@use "theme" as t;
.from-sass {
  .badge {
    @include t.tag(t.$available);
    &:focus-visible { outline: 3px solid #ba5a00; }
  }
  .sold { @include t.tag(t.$empty); }
}
```

`@use` 在样式规则之前加载模块。文件名开头的下划线表示这份内容供其他文件引用。这里省略下划线和扩展名找到 _theme.scss。`as t` 给它取本文件里的短名。`t.tag` 取它的混入，`t.$available` 取它的变量。重新编译后两枚按钮外观应该保持一致。漏掉 t. 时，工具会在当前范围找不到定义。先看终端指出的文件和行号，再检查定义保存在哪个文件中。

配套脚本中 `sass --no-source-map stock.scss sass.css` 最后两项依次是源文件和输出文件。--no-source-map 关掉额外的源码位置映射文件，方便这里直接对照。手动修改 sass.css 只会持续到下一次编译。

<details>
<summary>动手改　想只把「借完」的圆角改成 2px，怎样让其余调用保持不动？</summary>

在模块中将定义改为 `@mixin tag($ink, $radius: 8px)`，圆角写 `border-radius: $radius;`。第二个参数有默认值。不传时还是 8px。将 sold 的调用改为 `@include t.tag(t.$empty, 2px);`。重新编译，分别在两个选择器下查找 8px 与 2px。

</details>

[模块 @use](https://sass-lang.com/documentation/at-rules/use/)　·　[父选择器 &](https://sass-lang.com/documentation/style-rules/parent-selector/)　·　[Dart Sass 命令行](https://sass-lang.com/documentation/cli/dart-sass/)

## 换个情况，自己判断

两个徽标都使用 @include tag(...)，参数分别为绿色和红色。把 @mixin tag 里面固定的 padding 从 8px 改成 4px 再编译，结果是什么？

- **A**　所有颜色也会跟着强制改成相同值
- **B**　两处内边距都变，颜色仍可不同
- **C**　只有最后一次调用会用新的内边距

<details>
<summary>选好了，再看每种说法的理由</summary>

**选 B。** 混入把共享声明分别展开，padding 来自同一个模板，颜色各自由调用处提供。

**如果你选了 A**　共享模板仍然可以接收不同参数，改变固定留白不会消除颜色输入。

**如果你选了 C**　编译处理这份源文件的两个使用点，先出现的调用也会生成新的规则。

</details>

---

**继续动手**　[用 Sass 和 Less 编译同一枚库存标记](../practice/01-styles/README.md)　·　[独立完成一道变式](../practice/01-styles/README.md#try-f0402)

**原始资料**　[sass-lang.com](https://sass-lang.com/documentation/at-rules/mixin/)

[← CSS 预处理器](css-preprocessors.md)　·　[专题目录](README.md)　·　[Less →](less.md)
