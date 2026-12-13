# Bulma 怎样用 columns 排列卡片，再让手机菜单可以开合

[专题首页](../README.md)　·　[从头学](README.md)　·　[配套实作](../practice/03-css/README.md)　·　[独立练习](../practice/03-css/README.md#try-f0410)

**第一次读代码**　[基础课](basics/README.md)　·　[术语和符号](basics/symbols.md)　·　[标签、样式、DOM 和点击事件](basics/page.md)

**需要时回看**　[CSS 框架](css-frameworks.md)　·　[DOM](https://github.com/BuiltByChance/browser-dom-practice/blob/main/learn/dom.md)

Bulma 是以 CSS 为主的界面框架。常见写法是先选一个基础类，再附加修饰类。例如 column 表示一列，is-half 让这一列占一半。先用它完成页面布局，再观察一个真正需要点击的例子。这样能知道哪些工作需要自己写 JavaScript。

## 两个名字只差一个 s，职责却不同

在 `practice/03-css` 的练习副本用 Node.js 24 运行 `npm install`。新建 `report.html`，放入下面内容。双击打开，逐渐拖窄浏览器。

```html
<!doctype html>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<link rel="stylesheet" href="./node_modules/bulma/css/bulma.min.css">
<main class="section">
  <div class="container">
    <h1 class="title is-4">本周销量</h1>
    <div class="columns">
      <div class="column is-half"><article class="box">手册 · 12 本</article></div>
      <div class="column is-half"><article class="box">练习册 · 8 本</article></div>
    </div>
  </div>
</main>
```

`class="section"` 是 Bulma 的一条外观约定，给内容区增加留白。container 负责让内容在适当宽度内居中。title 为标题提供样式，is-4 选择字号档位。h1 自身仍然表示主标题。

`columns` 是组织多列的容器，它的两个直接子元素才用单数 `column`。每个子元素再加 is-half，表示列布局生效时分到一半。box 则只负责内部卡片的外观。不要把所有名字都堆在同一层上。

在这里安装的默认 Bulma 1 配置中，手机宽度先上下排列，平板断点从 769px 开始。试 768、769 和 1024 三个宽度。若在父容器上加 `is-mobile`，即写成 `class="columns is-mobile"`，窄屏下也会启用列。再试 360px 和较长书名，检查内容是否拥挤。选择布局时要根据内容判断，不必强求任何宽度都并排。

## 加一个能操作的窄屏菜单

把下面的 nav 放在 main 之前，把 script 保留在 nav 之后。在 360px 宽度测试。先注释掉整段 script，试一次按钮，再恢复。

```html
<nav class="navbar" aria-label="周报导航">
  <div class="navbar-brand">
    <button class="navbar-burger" type="button"
            aria-label="切换菜单" aria-controls="menu" aria-expanded="false">
      <span aria-hidden="true"></span><span aria-hidden="true"></span>
      <span aria-hidden="true"></span><span aria-hidden="true"></span>
    </button>
  </div>
  <div id="menu" class="navbar-menu">
    <a class="navbar-item" href="#sales">销量</a>
  </div>
</nav>
<script>
  const button = document.querySelector('.navbar-burger');
  const menu = document.querySelector('#menu');
  button.addEventListener('click', () => {
    const open = menu.classList.toggle('is-active');
    button.classList.toggle('is-active', open);
    button.setAttribute('aria-expanded', String(open));
  });
</script>
```

顺手给 main 加 `id="sales"`，让链接能找到正文。nav 表示导航区域。按钮里的 span 是几条图形标记，用 aria-hidden 让它们不参与名称。按钮本身靠 aria-label 有可读名称。aria-controls 说明操作的是哪一区域。

脚本找到按钮和菜单，注册点击函数。第一次运行 `menu.classList.toggle('is-active')` 会添加这个类，返回 true。第二次会移除它，返回 false。把这个返回值交给按钮的 toggle 作为第二个参数，让按钮使用相同的开合状态。`String(open)` 把真假值化成文字，再写到 aria-expanded。既要让样式变，也要让辅助技术获取正确状态。

注释掉脚本时，菜单仍然有 Bulma 的外观，点击后不会自动加上 is-active。宽屏下菜单可能按布局规则直接显示，先确认自己正在窄屏状态下测试。

<details>
<summary>排查　点击后按钮外形变了，菜单依旧不见。应该检查什么？</summary>

先检查 id 为 menu 的元素是否也出现 is-active。若只有按钮有这个类，改变的是图标外观。若 class 正确，查看计算样式中菜单的 display，确认是否有额外规则遮住它。再用键盘激活两次，确认 aria-expanded 和可见状态同步恢复。

</details>

[Bulma 的列](https://bulma.io/documentation/columns/basics/)　·　[各断点宽度](https://bulma.io/documentation/start/responsiveness/)　·　[列在不同宽度下的表现](https://bulma.io/documentation/columns/responsiveness/)

## 换个情况，自己判断

Bulma 的导航在手机上显示了菜单图标，点它没有展开内容。已加载样式但没写任何交互。还需补什么？

- **A**　只给按钮换一个更具体的 id
- **B**　绑定点击，切换展开状态
- **C**　把同一份 Bulma 样式重复引入两次

<details>
<summary>选好了，再看每种说法的理由</summary>

**选 B。** 样式定义了两种外观。程序仍要决定点击后何时切换按钮和菜单的状态。

**如果你选了 A**　标识目标有助于寻找元素，但它自身不会登记事件。

**如果你选了 C**　重复加载相同 CSS 不会增加缺失的点击处理。

</details>

---

**继续动手**　[三种 CSS 框架完成同一张响应式周报](../practice/03-css/README.md)　·　[独立完成一道变式](../practice/03-css/README.md#try-f0410)

**原始资料**　[bulma.io](https://bulma.io/documentation/components/navbar/)

[← Tailwind CSS](tailwind.md)　·　[专题目录](README.md)　·　[前端动画 →](web-animation.md)
