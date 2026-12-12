# 04　一次数据变更，三种动效实现

[← 上一章](../03-css/README.md)　·　[专题首页](../../README.md)　·　[按词找练习](../index.md)　·　[本章自测](../quiz.md#quiz-04)　·　[下一章 →](../05-charts/README.md)

**验收目标**　在同一段时间内把完成率从 20% 变到 80%，掌握比例、时长、目标元素与重入处理。

**实测**　GSAP 3、Motion for React 12、Anime.js 4。Chrome 检查终点、快速切换和减少动态效果偏好

<a id="learn-f0501"></a>

<details>
<summary>先修回顾与原始资料 · 前端动画</summary>

**前端动画（Web Animation）**　动画在一段时间内改变元素的可表现属性，用时长、缓动和起止状态表达变化。应避免每一帧都触发昂贵的布局与绘制。

[web.dev](https://web.dev/articles/animations-guide)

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

<details>
<summary>先修回顾与原始资料 · GSAP / Framer Motion / Anime.js</summary>

**GSAP**　GSAP 的时间线把多段补间动画放到同一个时间轴上，可以控制先后、重叠和标签，并对整段序列进行暂停、倒放或跳转。

[gsap.com](https://gsap.com/docs/v3/GSAP/Timeline/)

**Framer Motion（现称 Motion for React）**　Motion for React 为组件声明进场、更新和离场动画。`AnimatePresence` 根据子元素的移除保留离场节点，直到 `exit` 动画完成。

[motion.dev](https://motion.dev/docs/react-animate-presence)

**Anime.js**　Anime.js 可以为一组目标分配不同的动画参数。`stagger()` 按目标顺序或空间关系计算错开的数值，适合逐项出现等效果。

[animejs.com](https://animejs.com/documentation/utilities/stagger/)

</details>

- **GSAP**　gsap.to 的第一个参数是具体元素，目标包含 scaleX、秒为单位的 duration 和缓动函数。React 在提交 DOM 后才能通过 ref 拿到节点。下一轮开始前 kill 旧补间，防止多个补间争写同一个变换。
- **Framer Motion / Motion for React**　这里安装 motion 并从 motion/react 导入。让 motion.div 的 animate 接收目标，组件在输入变化时过渡。initial=false 表示首次就采用目标状态，不需要从零飞入。用 useReducedMotion 读取系统偏好。
- **Anime.js**　第 4 版用具名导入 animate，直接传目标与参数。duration 以毫秒计，本例 450 对齐另两条的 0.45 秒。重跑前暂停旧动画，避免再次覆盖。别把旧版默认导入与 targets 配置直接搬到这里。

## 验收与变式

第一次稳定后和点击后各执行一次：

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

---

[← 上一章](../03-css/README.md)　·　[专题首页](../../README.md)　·　[按词找练习](../index.md)　·　[本章自测](../quiz.md#quiz-04)　·　[下一章 →](../05-charts/README.md)
