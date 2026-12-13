# Less 中的 @ 和点号，分别表示变量、类还是可调用的规则

[专题首页](../README.md)　·　[从头学](README.md)　·　[配套实作](../practice/01-styles/README.md)　·　[独立练习](../practice/01-styles/README.md#try-f0403)

**第一次读代码**　[基础课](basics/README.md)　·　[术语和符号](basics/symbols.md)　·　[打开终端、进入目录、读命令、停止服务](basics/terminal.md)　·　[标签、样式、DOM 和点击事件](basics/page.md)

**需要时回看**　[CSS 预处理器](css-preprocessors.md)

页面要显示同一种库存标签，现货用绿色，紧缺用棕色。我们让两个状态共用样式，紧缺的标签再多留一点左右空白。Less 是一种能生成 CSS 的样式语言，阅读时可以先按「存一个值、定义一组做法、在具体位置调用」这三步分类。

## 做出两枚看得出差异的标签

在仓库 `practice/01-styles` 的练习副本内运行 `npm install`。本例使用 Node.js 24 和项目里安装的 Less 4。把 stock.less 换成下面的内容。

```less
@ok: #075e56;
@low: #993717;

.tag(@ink; @space: 12px) {
  background: @ink;
  color: white;
  padding: 6px @space;
  border-radius: 6px;
}

.from-less {
  .badge {
    .tag(@ok);
    &:focus-visible { outline: 3px solid #ba5a00; }
  }
  .low {
    .tag(@low; 24px);
  }
}
```

把 index.html 中原有的 from-less 那一段整个换成以下内容。第一次运行 `npm run build` 生成两种样式。以后单改 Less 则执行 `npm run less`，再刷新浏览器里的 index.html。

```html
<p class="from-less">
  <button class="badge">有货</button>
  <button class="low">仅剩一本</button>
</p>
```

先读第一行 `@ok: #075e56;`。@ok 是变量名，冒号后面是值。接着读 `.tag(@ink; @space: 12px)`。它看起来像类名，紧接着的一对圆括号表示这里在定义可接收参数的混入。@ink 接收颜色。分号隔开两个参数，@space 有默认值 12px。花括号中的 padding 用两个值依次设置上下和左右的内边距。

`.badge { … }` 在这里才是会成为实际选择器的样式规则。里面的 `.tag(@ok);` 是调用，圆括号中只交出绿色，于是左右空白取默认值。第二个调用把棕色和 24px 一起传入。

## 打开生成的文件手算一次

| 对照项 | 有货 | 仅剩一本 |
| --- | --- | --- |
| 编译后选择器 | `.from-less .badge` | `.from-less .low` |
| 交给 @ink 的值 | `#075e56` | `#993717` |
| padding | `6px 12px` | `6px 24px` |

在 less.css 中搜索这四条结果。再用浏览器检查按钮，在计算样式中找 padding-left。即使两段中文字数不同，也能直接验证单边空白是否确实多了 12px。`&` 会被当前选择器整体替代，所以第一枚按钮键盘聚焦时可以匹配 `.from-less .badge:focus-visible`。

## 看一条容易误读的变量规则

在 stock.less 文件最后追加一行 `@ok: #614499;`，重新编译。在这里，同一作用域中后面的定义也会影响前面的引用。有货按钮变成紫色。Less 的变量采用延迟求值，查找时先看当前范围及外层定义，同一层多次定义时用最后的定义。它和从上到下逐句赋值的普通程序有所不同。实验后删除追加的那行，给常用色只留一处清晰的来源。

如果 stock.less 报编译错误，旧的 less.css 文件可能仍在。先确认命令是否成功，再看输出文件，最后看浏览器里是否有别的规则覆盖。直接把 .less 后缀填入现有的 CSS 链接，浏览器不会代替本例中的 lessc 编译器执行这些调用。

<details>
<summary>动手改　只想给有货按钮设置 18px 的左右留白，另一个标签保持 24px，改哪里影响最小？</summary>

在 badge 里调用 `.tag(@ok; 18px);`。改默认参数会影响所有没明确提供第二项的调用。改调用位置只影响这一个标签。重新生成 less.css，核对两项分别为 `6px 18px` 和 `6px 24px`。

</details>

[Less 编译器的使用](https://lesscss.org/usage/)

## 换个情况，自己判断

Less 片段里有 @gap: 8px、.tag(@c) { … } 和 .sold { .tag(red); }。哪一处把 red 这个值真正传进了模板？

- **A**　@gap: 8px
- **B**　.tag(red);
- **C**　.tag(@c) { … }

<details>
<summary>选好了，再看每种说法的理由</summary>

**选 B。** 这里在一组声明里调用混入，red 对应定义处的参数 @c。

**如果你选了 A**　这是给变量 gap 指定值，和本次传给颜色参数的 red 是两项数据。

**如果你选了 C**　这里定义如何使用参数，还没有为这次调用提供具体颜色值。

</details>

---

**继续动手**　[用 Sass 和 Less 编译同一枚库存标记](../practice/01-styles/README.md)　·　[独立完成一道变式](../practice/01-styles/README.md#try-f0403)

**原始资料**　[lesscss.org](https://lesscss.org/features/)

[← Sass](sass.md)　·　[专题目录](README.md)　·　[CSS 模块化 →](css-scope.md)
