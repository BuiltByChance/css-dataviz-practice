# CSS-in-JS 怎样根据传给组件的库存值决定背景色

[专题首页](../README.md)　·　[从头学](README.md)　·　[配套实作](../practice/02-scope/README.md)　·　[独立练习](../practice/02-scope/README.md#try-f0406)

**第一次读代码**　[基础课](basics/README.md)　·　[术语和符号](basics/symbols.md)　·　[JSX 花括号、组件属性和点击函数](basics/jsx.md)　·　[函数、参数、返回值、箭头与回调](basics/functions.md)　·　[对象、数组、循环、解构、map 与展开](basics/js-data.md)

**需要时回看**　[CSS 模块化](css-scope.md)　·　[React](https://github.com/BuiltByChance/ui-frameworks-practice/blob/main/learn/react.md)

我们要把「有货」和「售罄」做成一枚可复用的彩色标签。希望用组件时只交给它库存状态，不用记它应该涂成哪个色。CSS-in-JS 是一类把样式与 JavaScript 放在一起组织的方案。本篇选择 styled-components，专门看它如何根据传入的属性决定样式。

## 先让一枚绿色标签出现

在 `practice/02-scope` 的练习副本，Node.js 24 下运行 `npm install`。把 main.jsx 的全部内容换成下面代码。执行 `npm run dev`，打开 `http://127.0.0.1:8362/`。

```jsx
import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import styled from 'styled-components';

const Tag = styled.span`
  display: inline-block;
  padding: 6px 12px;
  border-radius: 6px;
  color: white;
  background: ${props => props.$empty ? '#993717' : '#075e56'};
`;

function App() {
  const [left, setLeft] = useState(1);
  const empty = left === 0;
  return (
    <main>
      <Tag $empty={empty}>{empty ? '售罄' : '有货'}</Tag>
      <button onClick={() => setLeft(n => 1 - n)}>切换库存</button>
    </main>
  );
}

createRoot(document.querySelector('#app')).render(<App />);
```

打开是绿色「有货」，点击后是红棕色「售罄」。在浏览器里检查这块标签，应该能看到一个 span。Tag 是 React 组件名，span 是实际使用的网页标签。

## 代码为什么没有普通的函数调用圆括号

从 `styled.span` 到第一行结束处有一个反引号。它与结尾分号前的另一个反引号夹住多行内容。JavaScript 允许把一个函数写在一段模板字符串前面，让它接收分段的文字和其中插入的表达式。这叫带标签的模板。这里的 styled.span 按这些材料建立了一个渲染 span 的组件。

大部分内容仍然是 CSS。display 让它在一行中作为可设置尺寸的块显示。padding 设置上下 6px 和左右 12px，border-radius 设置圆角，color 设置前景文字。特殊处在 background。美元符号后面跟花括号的那一段，是在模板中插入 JavaScript 的位置。

插进去的是一个函数。把它单独拿出来，相当于先定义下面这件事。

```js
function choose(props) {
  if (props.$empty) return '#993717';
  return '#075e56';
}
```

传入的 props 是组件得到的一组属性。`$empty` 开头的美元符号是属性名的一部分，和模板插值的美元符号用途不同。styled-components 把这种带前缀的属性当作只给样式用的临时属性，一般不会转发给底下的原生 span。可以在 Elements 里核对没有名为 $empty 的 HTML 属性。

## 按一次点击，追四个值

1. `setLeft(n => 1 - n)` 收到 1，把下一次库存设为 0。
2. 重新执行 App 后，`left === 0` 为真。`$empty={empty}` 把这个真假值交给 Tag。
3. 背景计算读到真，选择红棕色。标签内容中的条件也选中「售罄」。
4. 组件库为浏览器提供相应样式。查看 Computed 的 background-color，预期从 `rgb(7, 94, 86)` 变成 `rgb(153, 55, 23)`。

普通 CSS 文件也能通过切换 class 达成同一外观。这里的特征是组件可以直接使用传入的属性计算样式。这个库会在运行时处理样式，其他方案也可能预先提取 CSS。把 Tag 的定义留在 App 外面，避免每次点击都创建一个全新的组件类型。

<details>
<summary>预测　把传值改为 $empty="false"，页面上明明有货，颜色为什么变了？</summary>

引号交进去的是五个字符组成的非空字符串。在 JavaScript 的条件判断里，这样的字符串会按真处理。文字仍按真正的 empty 计算，颜色却根据字符串选择了红棕色。改回 `$empty={empty}`，让文字和颜色取自同一份布尔值。

</details>

[临时属性的用法](https://styled-components.com/docs/api)　·　[模板字符串与标签函数](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Template_literals)

## 换个情况，自己判断

一个 CSS-in-JS 徽标根据传入的 stock 是否为 0 选择背景。外层库存由 1 变为 0，但仍把常量 1 传给徽标。为什么颜色没变？

- **A**　只要页面任意位置出现数字 0，所有徽标都会自己变色
- **B**　浏览器必须重新安装样式库才能显示另一个颜色
- **C**　徽标计算背景时，实际收到的库存参数仍然是 1

<details>
<summary>选好了，再看每种说法的理由</summary>

**选 C。** 先追到实际传进组件的属性值，只有用新的库存重新求值才能选中缺货颜色。

**如果你选了 A**　函数不会从任意文字猜业务状态，它读取的是程序约定的那一项数据。

**如果你选了 B**　同一套样式函数就可以处理不同输入，关键是这次输入是否改变。

</details>

---

**继续动手**　[两个组件都叫 label，怎样避免互相覆盖](../practice/02-scope/README.md)　·　[独立完成一道变式](../practice/02-scope/README.md#try-f0406)

**原始资料**　[styled-components.com](https://styled-components.com/docs/basics)

[← CSS Modules](css-modules.md)　·　[专题目录](README.md)　·　[CSS 框架 →](css-frameworks.md)
