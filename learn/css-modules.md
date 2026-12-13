# CSS Modules 怎样让两个 .label 在同一页各管各的

[专题首页](../README.md)　·　[从头学](README.md)　·　[配套实作](../practice/02-scope/README.md)　·　[独立练习](../practice/02-scope/README.md#try-f0405)

**第一次读代码**　[基础课](basics/README.md)　·　[术语和符号](basics/symbols.md)　·　[标签、样式、DOM 和点击事件](basics/page.md)　·　[JSX 花括号、组件属性和点击函数](basics/jsx.md)　·　[函数、参数、返回值、箭头与回调](basics/functions.md)　·　[对象、数组、循环、解构、map 与展开](basics/js-data.md)

**需要时回看**　[CSS 模块化](css-scope.md)　·　[React](https://github.com/BuiltByChance/ui-frameworks-practice/blob/main/learn/react.md)　·　[前端模块化](https://github.com/BuiltByChance/frontend-engineering-review/blob/main/learn/modularity.md)

手头有 Price.module.css 和 Stock.module.css，两位作者都希望保留 `.label` 这样简短的名字。只要最后进入浏览器的类名可以区分，就不必强迫其中一位重命名。CSS Modules 让构建工具在处理文件时生成不同的类名，同时交给 JavaScript 一份「本地名字对应哪个实际名字」的对照表。

## 从两个文件拿到两份对照表

在 `practice/02-scope` 的副本用 Node.js 24 执行 `npm install`。打开 Price.module.css，应有第一条样式。Stock.module.css 中则有下面第二组样式。注意两个文件名都保留 .module.css 后缀。

```css
.label { color: #2344a4; font-variant-numeric: tabular-nums; }
```

```css
.label { color: #075e56; font-weight: 700; }
.empty { color: #993717; }
```

先把副本的 main.jsx 换成下面内容，执行 `npm run dev`，打开 `http://127.0.0.1:8362/`。打开控制台，同时在 Elements 中选中这两行文字。

```jsx
import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import price from './Price.module.css';
import stock from './Stock.module.css';

console.log('两个名字', price.label, stock.label);

function App() {
  const [left, setLeft] = useState(1);
  const stockClass = left === 0 ? stock.empty : stock.label;
  return (
    <main>
      <p className={price.label}>12.50 元</p>
      <p className={stockClass}>库存 {left} 本</p>
      <button onClick={() => setLeft(n => 1 - n)}>切换</button>
    </main>
  );
}

createRoot(document.querySelector('#app')).render(<App />);
```

## 逐个区分这三个点

- `'./Price.module.css'` 中 `./` 表示当前目录。项目里的 Vite 识别特定后缀，将该文件按 CSS Modules 处理，同时让页面能加载转换后的样式。
- 样式文件里的 `.label` 是 CSS 类选择器。工具会给这个局部类分配实际使用的名字。
- JavaScript 里的 `price.label` 是从对象 price 读取 label 这个键，得到一段文字。结果里不需要前导点，因为 HTML class 属性里写的就是名字。

第一次输出可以看见两个不同字符串。具体前缀和末尾字符由工具决定。控制台显示的 price.label 应与第一个 p 的 class 对得上，stock.label 则与第二个相符。`className={price.label}` 的花括号让 JSX 使用刚才得到的字符串。写成 `className="price.label"` 只会写入那几个字母和点。

## 读懂切换之后的结果

left 初始为 1。`left === 0 ? stock.empty : stock.label` 检查是否为零，选择要交给第二行的类名。按钮点击后使用上一次的 n 计算 `1 - n`，所以会在 1 和 0 之间切换。

| 时刻 | 第一行 | 第二行 |
| --- | --- | --- |
| 打开 | price.label，蓝色 | stock.label，绿色且加粗 |
| 第一次点击 | 不变 | stock.empty，红棕色 |
| 第二次点击 | 不变 | 回到 stock.label |

故意把第二行改为 `className="label"`。两份模块里虽然都写着 label，提供给页面的实际名字已经变了。文字会失去这两种状态的样式。改回后，再到 index.html 添加 `<style>p { font-style: italic; }</style>`，两个段落都会倾斜。局部类名不会阻止全局标签选择器匹配。

## 扩展到第三种状态

给 Stock.module.css 加 `.low { color: #8a5300; }`。将 left 的初始值改为 2，按钮的更新函数改成 `n => n === 0 ? 2 : n - 1`，循环 2、1、0。三种状态只用一个数字区分。

<details>
<summary>先独立写出 stockClass，再核对如何避免两个互相矛盾的判断</summary>

```js
const stockClass =
  left === 0 ? stock.empty :
  left === 1 ? stock.low :
  stock.label;
```

先看是否已经售罄，不成立才检查是否只剩一本。三种颜色依次是绿、棕、红棕。业务条件保留在组件，具体颜色写在样式文件。自动检查可以比较最终颜色和文字，不要把工具生成的字符串固定写进测试。

</details>

[CSS Modules 项目对局部名称的说明](https://github.com/css-modules/css-modules)

## 换个情况，自己判断

CSS Modules 构建后，组件拿到的 styles.label 是 "&#95;label&#95;7a"。元素却写成 className="label"，页面没有对应样式。首先该改哪一行？

- **A**　把 className 改成文字 "styles.label"
- **B**　每次手抄生成文件中的 "&#95;label&#95;7a"
- **C**　改用 className={styles.label}

<details>
<summary>选好了，再看每种说法的理由</summary>

**选 C。** 通过导入对象得到实际类名，让浏览器中的类和生成的 CSS 选择器对应。

**如果你选了 A**　引号里是固定字符串，不会读 JavaScript 对象属性。

**如果你选了 B**　这次可能碰巧能用，下一次构建生成名可能改变。应使用构建工具提供的映射。

</details>

---

**继续动手**　[两个组件都叫 label，怎样避免互相覆盖](../practice/02-scope/README.md)　·　[独立完成一道变式](../practice/02-scope/README.md#try-f0405)

**原始资料**　[vite.dev](https://vite.dev/guide/features.html#css-modules)

[← CSS 模块化](css-scope.md)　·　[专题目录](README.md)　·　[CSS-in-JS →](css-in-js.md)
