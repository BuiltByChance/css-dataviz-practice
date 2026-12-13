# Anime.js 如何让三根进度条依次出发

[专题首页](../README.md)　·　[从头学](README.md)　·　[配套实作](../practice/04-motion/README.md)　·　[独立练习](../practice/04-motion/README.md#try-f0504)

**第一次读代码**　[基础课](basics/README.md)　·　[术语和符号](basics/symbols.md)　·　[Node.js、npm、模块和 import](basics/modules.md)　·　[函数、参数、返回值、箭头与回调](basics/functions.md)　·　[对象、数组、循环、解构、map 与展开](basics/js-data.md)

**需要时回看**　[前端动画](web-animation.md)　·　[前端模块化](https://github.com/BuiltByChance/frontend-engineering-review/blob/main/learn/modularity.md)

页面有三项本周目标。三根色条同时变长很拥挤，希望它们相隔 120 毫秒依次开始，但每一根都只用 600 毫秒从零走到目标。我们要把每根条的终点、启动时间和持续时间分开设置。

这里用 Anime.js 4。它能接收一组目标元素，按同一套规则为不同元素算出不同的参数。stagger 就是用来按顺序错开数值的工具。

## 从三个可以测量的元素开始

在 `practice/04-motion` 的副本用 Node.js 24 执行 `npm install`。将 index.html 换成下面内容，另存好原文件，以后可以恢复三种库同页对照的例子。

```html
<!doctype html>
<meta charset="utf-8">
<style>
  .bar {
    width: 300px; height: 16px; margin-bottom: 12px;
    background: #00695c; transform: scaleX(0);
    transform-origin: left center;
  }
</style>
<p>手册 20%</p><div class="bar"></div>
<p>练习册 50%</p><div class="bar"></div>
<p>图集 80%</p><div class="bar"></div>
<button>演示</button>
<script type="module" src="/demo.js"></script>
```

在同目录新建 demo.js，写入以下代码。执行 `npm run dev`，访问 `http://127.0.0.1:8364/`。

```js
import { animate, stagger } from 'animejs';

const bars = document.querySelectorAll('.bar');
const targets = [0.2, 0.5, 0.8];
const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
let active;

function run() {
  if (active) active.pause();
  active = animate(bars, {
    scaleX: (element, index) => [0, targets[index]],
    duration: reduce ? 0 : 600,
    delay: reduce ? 0 : stagger(120),
    ease: 'linear'
  });
}

document.querySelector('button').onclick = run;
run();
```

## 逐个拆开两个数组

querySelectorAll 取得三个节点，按页面中的顺序排列。targets 列出同样顺序的三项终点。数组从第 0 项起算。`targets[1]` 是第二项 0.5，表示走到轨道宽度的一半。

`animate(bars, { … })` 把整组目标交给库。scaleX 对应的是一段函数，库为各项目标调用它，第一个参数是当前元素，第二个是位置编号。这里虽然用不到 element，也为它留出位置。`[0, targets[index]]` 是**单根条**的起点和终点。第二根取到 `[0, 0.5]`，在 300px 上显示 150px。

`stagger(120)` 计算的是等待多久才开始。`duration: 600` 用的是毫秒。`ease: 'linear'` 表示匀速。与使用秒的库一起学习时，先在纸上换算，600 毫秒等于 0.6 秒。

| index | 延时 | 什么时候结束 | 最终视觉宽度 |
| ---: | ---: | ---: | ---: |
| 0 | 0ms | 600ms | 60px |
| 1 | 120ms | 720ms | 150px |
| 2 | 240ms | 840ms | 240px |

最后一个结束时间是 840ms，不用把三段 600ms 直接加起来。各段时间有重叠。减少动效时把 duration 和 delay 都设为 0，这样连分批等待也省掉了。

## 重播时为什么先停一下

`let active;` 创建一个最初没有值的变量。第一次执行 run 时条件不成立，直接创建动画，把库返回的控制对象记在 active。之后重复点击，pause 会先停掉上一次的推进。本例明确要求「从零演示」，所以新动画每次从 0 出发。若实际看板只想从当前长度过渡到新值，可以按配套项目只指定新的目标比例，避免每次从零跳起。

等动画完成后，在浏览器控制台输入下一行。

```js
console.log(Array.from(document.querySelectorAll('.bar'), e => e.getBoundingClientRect().width));
```

Array.from 将每个找到的元素按箭头函数处理，结果收集成数组。应接近 `[60, 150, 240]`。若中间一根目标对应错了，先检查数组顺序和节点数量。项目使用的是 v4 具名导入，老教程中调用入口和参数结构可能不同。

<details>
<summary>手算题　改成每隔 200 毫秒开始，单根持续 400 毫秒，第二根和第三根何时结束？</summary>

第二根在 200 毫秒出发，加上 400，结束为 600 毫秒。第三根在 400 毫秒出发，结束为 800 毫秒。它们的最终宽度不变。若目标是最后一根 1 秒内也完成，要同时考虑启动间隔和每根持续时间。

</details>

[Anime.js 动画入口与参数](https://animejs.com/documentation/animation/)

## 换个情况，自己判断

三根进度条都用 600 毫秒，Anime.js 让它们从第 0 毫秒开始，每隔 120 毫秒启动一根。最后一根何时完成？

- **A**　840 毫秒
- **B**　1800 毫秒
- **C**　720 毫秒

<details>
<summary>选好了，再看每种说法的理由</summary>

**选 A。** 三次开始的时间是 0、120、240，最后一根再走 600，合计 840。

**如果你选了 B**　三段时间有重叠，不能把它们当成等前一根结束后才启动。

**如果你选了 C**　这算的是第二根的完成时刻，第三根还要再晚一个间隔。

</details>

---

**继续动手**　[一次数据变更，三种动效实现](../practice/04-motion/README.md)　·　[独立完成一道变式](../practice/04-motion/README.md#try-f0504)

**原始资料**　[animejs.com](https://animejs.com/documentation/utilities/stagger/)

[← Framer Motion](motion-react.md)　·　[专题目录](README.md)　·　[前端图表库 →](chart-libraries.md)
