# 04　一次数据变更，三种动效实现

[← 上一章](../03-css/README.md)　·　[从零学](../../learn/README.md)　·　[专题首页](../../README.md)　·　[按词找练习](../index.md)　·　[本章自测](../quiz.md#quiz-04)　·　[下一章 →](../05-charts/README.md)

**验收目标**　在同一段时间内把完成率从 20% 变到 80%，掌握比例、时长、目标元素与重入处理。

**实测**　GSAP 3、Motion for React 12、Anime.js 4。Chrome 检查终点、快速切换和减少动态效果偏好

<details>
<summary>本章文件 · 4 份</summary>

- [index.html](index.html)
- [main.jsx](main.jsx)
- [package.json](package.json)
- [style.css](style.css)

</details>

<a id="learn-f0501"></a>

**先读懂这一步**　[前端动画](../../learn/web-animation.md)

<details>
<summary>先修回顾与原始资料 · 前端动画</summary>

**前端动画（Web Animation）**　动画在一段时间内改变元素的可表现属性，用时长、缓动和起止状态表达变化。应避免每一帧都触发昂贵的布局与绘制。

[web.dev](https://web.dev/articles/animations-guide)　·　[独立练习](#try-f0501)

</details>

执行 `npm install`、`npm run dev`，打开 `http://127.0.0.1:8364/`。数据是事实，动效是对变化的解释。点击后先更新可读文字，三个色条分别向相同终点过渡。若用户偏好减少动效，仍要看到目标状态。

**[style.css](style.css)**

```css
body{font:18px/1.6 system-ui;color:#153144;max-width:36rem;margin:2rem auto;padding:0 1rem}
button{font:inherit;margin-left:1rem}
.track{background:#e4ecee;height:1.2rem}
.track>div{background:#00695c;height:100%;transform-origin:left center}
```
**[main.jsx](main.jsx)**

```jsx
import React,{useLayoutEffect,useRef,useState} from 'react';
import {createRoot} from 'react-dom/client';
import {gsap} from 'gsap';
import {motion,useReducedMotion} from 'motion/react';
import {animate} from 'animejs';
import './style.css';

function App(){
  const [value,setValue]=useState(20);
  const gs=useRef(null);
  const anime=useRef(null);
  const reduced=useReducedMotion();
  const ratio=value/100;
  useLayoutEffect(()=>{
    const a=gsap.to(gs.current,{scaleX:ratio,duration:reduced?0:.45,ease:'power2.out'});
    const b=animate(anime.current,{scaleX:ratio,duration:reduced?0:450,ease:'outCubic'});
    return ()=>{a.kill();b.pause()};
  },[ratio,reduced]);
  return <main>
    <h1>周目标</h1>
    <output aria-live="polite">完成 {value}%</output>
    <button onClick={()=>setValue(n=>n===20?80:20)}>切换数据</button>
    <p>GSAP</p><div className="track"><div ref={gs}/></div>
    <p>Motion for React</p><div className="track"><motion.div initial={false}
      animate={{scaleX:ratio}} transition={{duration:reduced?0:.45,ease:'easeOut'}}/></div>
    <p>Anime.js</p><div className="track"><div ref={anime}/></div>
  </main>;
}
createRoot(document.querySelector('#app')).render(<App/>);
```

## 先固定坐标

假设轨道宽 500 像素，scaleX 为 0.2 到 0.8，显示宽度应该从 100 变到 400。transform-origin 选 left center，避免中间向两侧同时伸缩。变换影响绘制位置，不会重新为旁边的文字分配布局空间。量测时使用 getBoundingClientRect 而非未变换的布局宽度。

## 分别实现

<a id="learn-f0502"></a><a id="learn-f0503"></a><a id="learn-f0504"></a>

**先读懂这一步**　[GSAP](../../learn/gsap.md)　·　[Framer Motion](../../learn/motion-react.md)　·　[Anime.js](../../learn/animejs.md)

<details>
<summary>先修回顾与原始资料 · GSAP / Framer Motion / Anime.js</summary>

**GSAP**　GSAP 的时间线把多段补间动画放到同一个时间轴上，可以控制先后、重叠和标签，并对整段序列进行暂停、倒放或跳转。

[gsap.com](https://gsap.com/docs/v3/GSAP/Timeline/)　·　[独立练习](#try-f0502)

**Framer Motion（现称 Motion for React）**　Motion for React 为组件声明进场、更新和离场动画。`AnimatePresence` 根据子元素的移除保留离场节点，直到 `exit` 动画完成。

[motion.dev](https://motion.dev/docs/react-animate-presence)　·　[独立练习](#try-f0503)

**Anime.js**　Anime.js 可以为一组目标分配不同的动画参数。`stagger()` 按目标顺序或空间关系计算错开的数值，适合逐项出现等效果。

[animejs.com](https://animejs.com/documentation/utilities/stagger/)　·　[独立练习](#try-f0504)

</details>

- **GSAP**　gsap.to 的第一个参数是具体元素，目标包含 scaleX、秒为单位的 duration 和缓动函数。React 在提交 DOM 后才能通过 ref 拿到节点。下一轮开始前 kill 旧补间，防止多个补间争写同一个变换。
- **Framer Motion / Motion for React**　这里安装 motion 并从 motion/react 导入。让 motion.div 的 animate 接收目标，组件在输入变化时过渡。initial=false 表示首次就采用目标状态，不需要从零飞入。用 useReducedMotion 读取系统偏好。
- **Anime.js**　第 4 版用具名导入 animate，直接传目标与参数。duration 以毫秒计，本例 450 对齐另两条的 0.45 秒。重跑前暂停旧动画，避免再次覆盖。别把旧版默认导入与 targets 配置直接搬到这里。

## 验收与变式

页面稳定后先在控制台检查一次，点击后再执行一次相同的命令。

```js
[...document.querySelectorAll('.track')].map(x =>
  +(x.firstElementChild.getBoundingClientRect().width/x.getBoundingClientRect().width).toFixed(2))
```

三条都应先为 0.2 再为 0.8。快速连续点击三次后，检查最后的文字与条形一致。开发者工具模拟 prefers-reduced-motion: reduce 后，文字和条形不应再依赖长动画才到达最终位置。

将输入改为用户可以填写的数值。非法、负数和大于 100 的值都要有明确行为。

<details>
<summary>参考策略</summary>

先拦空字符串和非有限值，再把业务规则允许的目标用 `Math.max(0,Math.min(100,n))` 限制在闭区间。所有实现共享同一 ratio。若业务允许超额完成，保留真实数字，只在画图处限制比例，并显式写出超额量。检查 0、50、100 和 125，避免色条从相反方向延伸。

</details>

[GSAP 目标补间](https://gsap.com/docs/v3/GSAP/gsap.to%28%29/) · [Motion](https://motion.dev/docs/react-animation) · [减少动态效果](https://motion.dev/docs/react-use-reduced-motion) · [Anime.js](https://animejs.com/documentation/animation/)

## 分项练习

先合上示例，完成下列改写或推演，再展开核对。每次保留一份能证明结果的记录，例如测试输出、前后对照或时序图。

<a id="try-f0501"></a>

### 前端动画（Web Animation）

把完成度输入换成 −10、30、120，保证动画长度与读屏文字一致。

<details>
<summary>核对做法与结果</summary>

先把数值限制在 0 到 100，再把比例交给 transform。固定左侧原点，文字用同一个受限值。开启减少动态效果时直接到终点，不能让数据只能靠动画理解。

[回看讲解](#learn-f0501)

</details>

<a id="try-f0502"></a>

### GSAP

让 GSAP 动画尚未结束时连续切换三次。如何证明旧动画没有抢回最终状态？

<details>
<summary>核对做法与结果</summary>

保存 gsap.to 的返回值，依赖变化或卸载时 kill。对比最后一次比例与实际条宽。duration 在这个 API 用秒，450 毫秒应写成 0.45。

[回看讲解](#learn-f0502)

</details>

<a id="try-f0503"></a>

### Framer Motion（现称 Motion for React）

在原 Framer Motion 的 React 用法中为进度增加声明式动画。初次打开时不要从零播放。

<details>
<summary>核对做法与结果</summary>

使用本例的 motion/react 导入，设置 initial=false，用 animate 指定 scaleX，用 transition 控制时长。状态改变后组件去往最新值，减少动态效果时改为零时长。

[回看讲解](#learn-f0503)

</details>

<a id="try-f0504"></a>

### Anime.js

用 Anime.js 做同样的 450 毫秒过渡，让新值立即接管旧值。

<details>
<summary>核对做法与结果</summary>

按本章版本从 animejs 导入 animate，传真实 DOM、scaleX 和 duration 450。清理阶段暂停旧实例。比较另两条进度条的结束时间，注意秒与毫秒转换。

[回看讲解](#learn-f0504)

</details>

---

[← 上一章](../03-css/README.md)　·　[从零学](../../learn/README.md)　·　[专题首页](../../README.md)　·　[按词找练习](../index.md)　·　[本章自测](../quiz.md#quiz-04)　·　[下一章 →](../05-charts/README.md)
