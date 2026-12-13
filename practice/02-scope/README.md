# 02　两个组件都叫 label，怎样避免互相覆盖

[← 上一章](../01-styles/README.md)　·　[从零学](../../learn/README.md)　·　[专题首页](../../README.md)　·　[按词找练习](../index.md)　·　[本章自测](../quiz.md#quiz-02)　·　[下一章 →](../03-css/README.md)

**验收目标**　观察局部类名映射和根据属性生成的规则，区分打包阶段与运行阶段的工作。

**实测**　Vite 7、React 19、styled-components 6，Chrome 校验切换前后的三种计算样式

<details>
<summary>本章文件 · 5 份</summary>

- [index.html](index.html)
- [main.jsx](main.jsx)
- [package.json](package.json)
- [Price.module.css](Price.module.css)
- [Stock.module.css](Stock.module.css)

</details>

<a id="learn-f0404"></a><a id="learn-f0405"></a><a id="learn-f0406"></a>

**先读懂这一步**　[CSS 模块化](../../learn/css-scope.md)　·　[CSS Modules](../../learn/css-modules.md)　·　[CSS-in-JS](../../learn/css-in-js.md)

<details>
<summary>先修回顾与原始资料 · CSS 模块化 / CSS Modules / CSS-in-JS</summary>

**CSS 模块化（样式作用域）**　样式模块化明确一段样式归哪个组件、哪些规则可以跨组件共享。常见做法有局部类名、组件封装以及单独维护主题变量。

[css-modules/css-modules](https://github.com/css-modules/css-modules)　·　[独立练习](#try-f0404)

**CSS Modules**　CSS Modules 默认把类名等标识限定在局部作用域。构建工具处理样式文件并导出局部名字与最终类名的映射。

[vite.dev](https://vite.dev/guide/features.html#css-modules)　·　[独立练习](#try-f0405)

**CSS-in-JS**　CSS-in-JS 是用 JavaScript 描述和组织样式的一类方案。部分实现根据组件属性在运行时生成规则，另一些支持构建期提取。

[styled-components.com](https://styled-components.com/docs/basics)　·　[独立练习](#try-f0406)

</details>

Node.js 24，运行 `npm install` 和 `npm run dev`，访问 `http://127.0.0.1:8362/`。价格始终蓝色。库存文字和标签背景从深绿色切换到深红，再切回。先预测调整两个 import 的顺序会不会让价格跟着库存变色。

**[Stock.module.css](Stock.module.css)**

```css
.label { color:#075e56; font-weight:700; }
.empty { color:#993717; }
```
**[Price.module.css](Price.module.css)**

```css
.label { color:#2344a4; font-variant-numeric:tabular-nums; }
```
**[main.jsx](main.jsx)**

```jsx
import React,{useState} from 'react';
import {createRoot} from 'react-dom/client';
import styled from 'styled-components';
import stock from './Stock.module.css';
import price from './Price.module.css';
const Tag=styled.span`
  color: white;
  padding: .3rem .6rem;
  background: ${p=>p.$empty?'#993717':'#075e56'};
`;
function App(){
  const [empty,setEmpty]=useState(false);
  const text=empty?'售罄':'有货';
  return <main>
    <h1>库存与价格</h1>
    <p className={price.label}>12.50 元</p>
    <p className={empty?stock.empty:stock.label}>{text}</p>
    <Tag $empty={empty}>{text}</Tag>
    <button onClick={()=>setEmpty(v=>!v)}>切换库存</button>
  </main>;
}
createRoot(document.querySelector('#app')).render(<App/>);
```

## 查看编译后的边界

在 Elements 检查两个 p 的实际 class。两个文件都有 .label，通过 .module.css 约定导入后，各自映射到不同的符号名，JSX 用 `price.label` 和 `stock.label` 引用。不要把生成的哈希写进自动化用例。CSS Modules 只给特定名称创建局部作用域，仍然可能受全局元素规则和继承影响。可在页面加入一条全局 `p { font-style:italic }` 验证。

## 观察属性驱动的样式

Tag 是组件。传入 $empty 时，模板函数根据布尔值选择背景色。带 $ 的 transient prop 只服务于样式，检查最终 span 不应出现 $empty 属性。将 Tag 的声明放在组件函数外，避免每次渲染重新创建组件类型。这个实现依赖运行时样式注入，服务端渲染时还要考虑样式收集、首屏与水合。CSS-in-JS 是一类方案，不同库的生成时机并不相同。

打开 Console，先执行 `[...document.querySelectorAll('p')].map(x=>[x.className,getComputedStyle(x).color])`。切换库存再执行。第一条颜色不变，第二条颜色变化。span 对照 backgroundColor。若两个 p 都没拿到类，检查文件名、导出对象和样式加载器，避免直接使用 `className="label"`。

## 独立任务

再加「库存紧张」状态，余量为 1 时使用第三种颜色。不要让组件得到互相矛盾的 empty 和 low。

<details>
<summary>核对状态设计</summary>

只保存一个非负整数 left，推导 `left===0 ? 'empty' : left===1 ? 'low' : 'normal'`。模块文件新增 low，使用从状态到局部类名的映射。Tag 用一个 $status 接受枚举值，再查颜色表。分别输入 0、1、2，文字、类名和背景必须同步，价格仍然不变。

</details>

[Vite CSS Modules](https://vite.dev/guide/features.html#css-modules) · [styled-components](https://styled-components.com/docs/basics)

## 分项练习

先合上示例，完成下列改写或推演，再展开核对。每次保留一份能证明结果的记录，例如测试输出、前后对照或时序图。

<a id="try-f0404"></a>

### CSS 模块化（样式作用域）

让价格与库存都使用 label 这个类名，但颜色保持独立。再加入一个裸 p 选择器观察影响。

<details>
<summary>核对做法与结果</summary>

用两个不同的模块作用域或命名空间。类名局部化不保证标签选择器和继承属性也隔离。查开发者工具里最终命中哪条规则，必要时给标签规则加本地父类。

[回看讲解](#learn-f0404)

</details>

<a id="try-f0405"></a>

### CSS Modules

调换两个 .module.css 的导入顺序，再把一个 className 临时换成字面量 label。

<details>
<summary>核对做法与结果</summary>

检查 price.label 和 stock.label 实际映射。局部类的生成名各自不同，调换导入顺序不应改变映射所属组件。裸 label 不能匹配已改名的局部规则。

[回看讲解](#learn-f0405)

</details>

<a id="try-f0406"></a>

### CSS-in-JS

把库存样式改成无货、仅余一件、充足三态。怎样避免为每个库存数都生成一种规则？

<details>
<summary>核对做法与结果</summary>

先把数值归并成有限的语义状态，再映射样式。检查 0、1、2、999 的颜色与文字，后两项使用同一视觉规则。连续切换时观察样式数量和 DOM 属性。

[回看讲解](#learn-f0406)

</details>

---

[← 上一章](../01-styles/README.md)　·　[从零学](../../learn/README.md)　·　[专题首页](../../README.md)　·　[按词找练习](../index.md)　·　[本章自测](../quiz.md#quiz-02)　·　[下一章 →](../03-css/README.md)
