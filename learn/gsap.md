# GSAP 怎样把两段动作排在同一条时间线上

[专题首页](../README.md)　·　[从头学](README.md)　·　[配套实作](../practice/04-motion/README.md)　·　[独立练习](../practice/04-motion/README.md#try-f0502)

**第一次读代码**　[基础课](basics/README.md)　·　[术语和符号](basics/symbols.md)　·　[Node.js、npm、模块和 import](basics/modules.md)　·　[标签、样式、DOM 和点击事件](basics/page.md)　·　[函数、参数、返回值、箭头与回调](basics/functions.md)

**需要时回看**　[前端动画](web-animation.md)　·　[前端模块化](https://github.com/BuiltByChance/frontend-engineering-review/blob/main/learn/modularity.md)

想让绿色进度条从 20% 变成 80%，随后淡入一行「已同步」。过一会儿又想让提示在色条还剩 0.2 秒时提前出现。用两只定时器也能估算，但每次调整第一段时长都得重新算第二段从哪时开始。

GSAP 是控制动画的 JavaScript 库。它能根据给定时间和目标属性算出中间值。一次这样的过渡叫 tween，常译为补间动画。把多次变化排好先后、同时暂停或倒放的对象叫 timeline，时间线。

## 先把两个目标画出来

在 `practice/04-motion` 的副本运行 `npm install`，本章用 Node.js 24、Vite 和 GSAP 3。先暂时不使用 React。把副本 index.html 换成以下内容。

```html
<!doctype html>
<meta charset="utf-8">
<style>
  #rail { width: 300px; height: 24px; background: #dcebea; }
  #bar { height: 100%; background: #00695c; transform-origin: left center; }
  #hint { opacity: 0; }
</style>
<output>完成 20%</output>
<div id="rail"><div id="bar"></div></div>
<p id="hint">已同步</p>
<button id="go">更新</button>
<button id="back">回到起点</button>
<script type="module" src="/demo.js"></script>
```

在同目录新建 demo.js。执行 `npm run dev`，访问 `http://127.0.0.1:8364/`。不要直接双击 HTML，这次需要 Vite 帮我们解析包名。

```js
import { gsap } from 'gsap';

const bar = document.querySelector('#bar');
const hint = document.querySelector('#hint');
const text = document.querySelector('output');
const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

gsap.set(bar, { scaleX: 0.2 });
const line = gsap.timeline({ paused: true });
line.to(bar, { scaleX: 0.8, duration: 1, ease: 'none' });
line.to(hint, { opacity: 1, duration: 0.4, ease: 'none' });

document.querySelector('#go').onclick = () => {
  text.textContent = '完成 80%';
  if (reduce) line.progress(1);
  else line.play();
};

document.querySelector('#back').onclick = () => {
  text.textContent = '完成 20%';
  if (reduce) line.progress(0);
  else line.reverse();
};
```

## 从第一行 set 读到第二次 to

`gsap.set` 直接设置起点，不经过一段等待。bar 是目标元素。`{ scaleX: 0.2 }` 指定横向缩放到原来五分之一。`timeline({ paused: true })` 创建一条先停着的时间线，留给用户点击启动。

`line.to` 表示从现在的值走到指定目标。第一项是要改谁，第二项是改什么和怎么改。duration 的单位是秒，`ease: 'none'` 让本例按匀速推进。后一个动作的 opacity 是不透明度，0 表示完全透明，1 表示完全不透明。提示元素即使透明也保留布局空间。

| 时间段 | 色条 | 提示 |
| --- | --- | --- |
| 按下前 | 60px | 透明 |
| 0 到 1 秒 | 60 变到 240px | 透明 |
| 1 到 1.4 秒 | 停在 240px | 逐渐可见 |
| 倒放到开头 | 回到 60px | 恢复透明 |

play 从当前时间位置向前播放。播放已经结束后再按更新，会停在终点。想从头再演一次，可以用 restart。reverse 从当前位置向后走，按到一半也能倒回。文字在点击时就写目标值，不从动画中间值反推业务。matchMedia 检查打开页面时的减少动效偏好，progress 的 0 和 1 分别表示直接定位到开头和末尾。

## 让第二段早 0.2 秒开始

把第二句 line.to 换成下面一行。

```js
line.to(hint, { opacity: 1, duration: 0.4, ease: 'none' }, '-=0.2');
```

第三项是位置参数。字符串 `'-=0.2'` 让这段相对现有时间线末尾提前 0.2 秒。本例第一段结束于第 1 秒，所以提示从第 0.8 秒出现，到第 1.2 秒结束。下面这行放在第二句 line.to 后面可以验证总时长。

```js
console.log('总秒数', line.duration());
```

回到配套 React 例子，`gsap.to(gs.current, …)` 创建单个补间。gs.current 在页面元素挂载后指向那根色条。下一轮数据到来前执行旧补间的 kill，避免两个动画同时修改同一属性。时间线适合各段有明确先后的动作，频繁到来的新数据常需要改目标或中止旧动作。

<details>
<summary>动手预测　把第一段改为 2 秒，第二段继续用提前 0.2 秒的写法，整段会持续多久？</summary>

提示从 1.8 秒开始，再走 0.4 秒，停在 2.2 秒。若改成明确的数字位置 `0.8`，它就固定从第 0.8 秒开始，和第一段新时长无关。先算好两次结果，再用 duration 核验。

</details>

[单个补间 gsap.to](https://gsap.com/docs/v3/GSAP/gsap.to%28%29/)　·　[时间线倒放](https://gsap.com/docs/v3/GSAP/Timeline/reverse%28%29/)

## 换个情况，自己判断

GSAP 时间线中唯一的第一段从 0 开始，持续 1 秒。第二段的位置写 "-=0.2"，相对于当前时间线末尾，它从何时开始？

- **A**　0.8 秒
- **B**　1.2 秒
- **C**　0.2 秒

<details>
<summary>选好了，再看每种说法的理由</summary>

**选 A。** 当前末尾是 1 秒。往前移动 0.2 秒，第二段便和第一段最后 0.2 秒重叠。

**如果你选了 B**　那相当于额外延迟 0.2 秒，符号方向反了。

**如果你选了 C**　这里给的是相对末尾的偏移，未把第二段固定在绝对的 0.2 秒位置。

</details>

---

**继续动手**　[一次数据变更，三种动效实现](../practice/04-motion/README.md)　·　[独立完成一道变式](../practice/04-motion/README.md#try-f0502)

**原始资料**　[gsap.com](https://gsap.com/docs/v3/GSAP/Timeline/)

[← 前端动画](web-animation.md)　·　[专题目录](README.md)　·　[Framer Motion →](motion-react.md)
