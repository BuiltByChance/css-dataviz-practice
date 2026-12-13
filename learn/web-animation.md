# 前端动画怎样让 20% 走到 80%，同时保证数字可信

[专题首页](../README.md)　·　[从头学](README.md)　·　[配套实作](../practice/04-motion/README.md)　·　[独立练习](../practice/04-motion/README.md#try-f0501)

**第一次读代码**　[基础课](basics/README.md)　·　[术语和符号](basics/symbols.md)　·　[标签、样式、DOM 和点击事件](basics/page.md)　·　[函数、参数、返回值、箭头与回调](basics/functions.md)　·　[对象、数组、循环、解构、map 与展开](basics/js-data.md)

**需要时回看**　[CSS](https://github.com/BuiltByChance/browser-dom-practice/blob/main/learn/css.md)　·　[DOM](https://github.com/BuiltByChance/browser-dom-practice/blob/main/learn/dom.md)

本周要卖出 100 本书，刚才卖了 20 本，现在收到一条新记录，累计变成 80 本。屏幕上有一条绿色进度条。假如绿色一下变长，读者可能没注意到变化从哪儿开始。可以让两种状态之间短暂出现一连串中间画面。这就是这里需要的动画。

先分清两种值。**真实进度**一收到新数据就已经是 80%。**画面进度**在赶往目标的路上可能只显示到一半。报表文字、提交的数据、是否完成等都应以真实记录为准。

## 先在纸上画五个时刻

轨道宽 300 像素。20% 就是 20 除以 100，写成 0.2。起始宽度为 300 × 0.2，即 60。目标是 300 × 0.8，即 240。用一秒匀速完成，每过四分之一秒，增加 180 的四分之一。

| 时间 | 走完动画的比例 | 当前横向比例 | 色条视觉宽度 |
| --- | ---: | ---: | ---: |
| 0 毫秒 | 0 | 0.20 | 60 |
| 250 毫秒 | 0.25 | 0.35 | 105 |
| 500 毫秒 | 0.50 | 0.50 | 150 |
| 750 毫秒 | 0.75 | 0.65 | 195 |
| 1000 毫秒 | 1 | 0.80 | 240 |

这张表用的算式是 `当前比例 = 起点 + (终点 - 起点) × 已走比例`。根据两头推算中间值叫插值。让时间和进度不再成正比，可以做出先快后慢的效果。描述这种节奏的函数叫缓动函数。起点和终点可以不变。

## 只用浏览器做一次

保存为 `progress.html`，双击打开。先不要装库。

```html
<!doctype html>
<meta charset="utf-8">
<style>
  .track { width: 300px; height: 24px; background: #dcebea; }
  #bar {
    height: 100%;
    background: #00695c;
    transform-origin: left center;
    transform: scaleX(0.2);
    transition: transform 1s linear;
  }
  @media (prefers-reduced-motion: reduce) {
    #bar { transition: none; }
  }
</style>
<output id="text" aria-live="polite">完成 20%</output>
<div class="track"><div id="bar"></div></div>
<button id="go">切换进度</button>
<script>
  let value = 20;
  const bar = document.querySelector('#bar');
  const text = document.querySelector('#text');
  document.querySelector('#go').addEventListener('click', () => {
    value = value === 20 ? 80 : 20;
    text.textContent = '完成 ' + value + '%';
    bar.style.transform = 'scaleX(' + value / 100 + ')';
  });
</script>
```

外层是轨道。内层 div 默认占满这里的可用宽度，`height: 100%` 取父容器高度。`scaleX(0.2)` 只把横向显示缩到五分之一。transform-origin 把伸缩的基准放在左边正中。删掉这句再试，会看到短条朝中间收缩。

`transition: transform 1s linear` 让 transform 属性变化时，用一秒做匀速过渡。事件处理函数先用条件问号把 20 与 80 互换，然后更新文字，最后拼出 `'scaleX(0.8)'` 或 `'scaleX(0.2)'`。中间多张画面交给浏览器计算，画面刷新频率不同，未必恰好停在表格中的每个时间点。

## 怎么在浏览器中验证开始和结束

打开控制台，先输入下面两行。点一次按钮，等一秒多，再重复第二行。

```js
const target = document.querySelector('#bar');
console.log(target.offsetWidth, target.getBoundingClientRect().width);
```

前一项是这里的布局宽度，仍接近 300。后一项读变换后可见矩形的宽度，应从约 60 到约 240。若依赖第一项判断动画是否工作，可能会误以为一直没变。

最后试一次在动画中途再次点击。画面最终要与文字一致。再把系统中的减少动态效果选项打开，或在浏览器开发者工具的渲染选项中模拟 reduce。媒体查询会取消过渡，读者依旧能直接得到新结果。必要信息要能在没有动画的情况下读到。

<details>
<summary>自己算　改成 500 像素轨道，起点 20%，终点 80%，匀速走完四分之一时应该是多少像素？</summary>

比例是 0.2 + 0.6 × 0.25 = 0.35。视觉宽度为 175 像素。改用先快后慢的缓动后，同一时刻的数字可能不同，起点 100 与终点 400 仍然可以验收。

</details>

[用户减少动态效果偏好](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@media/prefers-reduced-motion)

## 换个情况，自己判断

进度从 20% 线性过渡到 80%，现在刚好用掉总时长的一半。视觉位置应该在哪？

- **A**　40%
- **B**　50%
- **C**　80%

<details>
<summary>选好了，再看每种说法的理由</summary>

**选 B。** 要跨过 60 个百分点。一半时间走 30 个百分点，再加起点 20 得 50。

**如果你选了 A**　直接把终点除以二，漏掉了开始时已经有的 20%。

**如果你选了 C**　业务目标可以已经确定为 80%，过渡过程的当前视觉值还在中间。

</details>

---

**继续动手**　[一次数据变更，三种动效实现](../practice/04-motion/README.md)　·　[独立完成一道变式](../practice/04-motion/README.md#try-f0501)

**原始资料**　[web.dev](https://web.dev/articles/animations-guide)

[← Bulma](bulma.md)　·　[专题目录](README.md)　·　[GSAP →](gsap.md)
