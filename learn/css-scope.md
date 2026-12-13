# CSS 模块化先问一件事，这条样式会选中谁

[专题首页](../README.md)　·　[从头学](README.md)　·　[配套实作](../practice/02-scope/README.md)　·　[独立练习](../practice/02-scope/README.md#try-f0404)

**第一次读代码**　[基础课](basics/README.md)　·　[术语和符号](basics/symbols.md)　·　[标签、样式、DOM 和点击事件](basics/page.md)

**需要时回看**　[CSS](https://github.com/BuiltByChance/browser-dom-practice/blob/main/learn/css.md)

页面左边是价格，右边是库存。同事分别写了两块样式，恰好都给文字起名 label。价格想用蓝色，库存想用绿色。文件分开保存之后，浏览器会自动知道哪条规则属于哪一部分吗？

## 先把问题缩小成两段样式

将以下内容存为 `two.html`，双击打开。

```html
<!doctype html>
<meta charset="utf-8">
<style>
  .label { color: #2344a4; font-size: 22px; }
</style>
<style>
  .label { color: #075e56; font-weight: 700; }
</style>
<section class="price"><p class="label">12.50 元</p></section>
<section class="stock"><p class="label">有货</p></section>
```

`.label` 选择所有 class 列表中有 label 的元素。两个 style 标签都属于这张文档。即使用两条 link 引入普通样式表，规则也能同时匹配这两个 p。在本例中，两个选择器的优先级相同，其他层叠条件也相同。写在后面的 color 赢了。两个段落都会变绿。

再看字号和粗细。第一条指定了 22px，第二条没有另设字号，所以二者都还有 22px。第二条让文字加粗，这也作用在两处。**浏览器逐个属性决定最终值。** 把两段 style 对调，再刷新。两处文字颜色一起变蓝，两处依旧是 22px 且加粗。

## 给选择器画出作用范围

将两个 style 中的规则分别换成下面两条，HTML 保持不动。

```css
.price .label { color: #2344a4; font-size: 22px; }
.stock .label { color: #075e56; font-weight: 700; }
```

空格表示后代。现在读选择器可以从右边看，先找 label，再沿它的祖先向上找有没有 price 或 stock。价格处只匹配第一条，所以它是蓝色、22px，未被库存规则加粗。注意 `.price.label` 去掉空格后会要求**同一个元素**同时有两个类名，现有结构下都无法匹配。

也可以将两个元素直接命名为 price-label 和 stock-label。这是由团队维护的命名规则。若库存块以后被放到价格块里面，两个后代选择器仍可能同时匹配。名字的范围和页面的实际嵌套关系都值得检查。

## 怎么判断问题出在哪一层

在浏览器右键点击「有货」并检查元素。先在 Styles 找命中的声明，看 color 是否被划掉。在 Computed 查看最终颜色、字号和粗细。有些属性还会从祖先继承。试着给 body 加一条 `body { font-style: italic; }`。两段文字都可能变斜，因为这些 p 没有自行声明另一种 font-style。

CSS 模块化讨论的就是如何让独立维护的样式尽量少互相影响。可以人为约定名字，可以在构建时给局部类生成独立名字，也可以把样式和组件定义一起组织。下一篇 CSS Modules 会将两个同名 label 映射成不同名字。无论怎样命名，仍需考虑继承、布局以及额外的全局选择器。

<details>
<summary>预测　已经写了 .price .label，最后又加一行 .label { color: red; }，价格一定会红吗？</summary>

在本例同一来源、同一层和普通优先级下，前者有两个类选择器，后者只有一个。前者更具体，因此价格仍是蓝色。先比较适用的层叠条件和选择器优先级，相同时才可能由顺序决定。遇到真实冲突，在开发者工具中找到实际获胜的那条声明。

</details>

[CSS 选择器优先级](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Cascade/Specificity)

## 换个情况，自己判断

订单页和帮助页都用了 .title。两份普通 CSS 在同一文档中加载，后引入的规则改变了两处标题。先怎样限制影响范围？

- **A**　写成 .help .title 限定范围
- **B**　把 CSS 文件另存到叫 help 的文件夹
- **C**　只把 .title 规则再复制一遍放到更后面

<details>
<summary>选好了，再看每种说法的理由</summary>

**选 A。** 选择器先要求目标具有指定祖先，就能把这一条规则的候选范围缩小到帮助区。

**如果你选了 B**　普通 CSS 加载进同一个文档后，磁盘目录不会自动限制选择器的作用范围。

**如果你选了 C**　复制不会区分目标，仍可能命中两个区域。

</details>

---

**继续动手**　[两个组件都叫 label，怎样避免互相覆盖](../practice/02-scope/README.md)　·　[独立完成一道变式](../practice/02-scope/README.md#try-f0404)

**原始资料**　[css-modules/css-modules](https://github.com/css-modules/css-modules)

[← Less](less.md)　·　[专题目录](README.md)　·　[CSS Modules →](css-modules.md)
