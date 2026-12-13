# Apache ECharts 怎样靠一份配置描述可以更新的图

[专题首页](../README.md)　·　[从头学](README.md)　·　[配套实作](../practice/05-charts/README.md)　·　[独立练习](../practice/05-charts/README.md#try-f0508)

**第一次读代码**　[基础课](basics/README.md)　·　[术语和符号](basics/symbols.md)　·　[Node.js、npm、模块和 import](basics/modules.md)　·　[函数、参数、返回值、箭头与回调](basics/functions.md)　·　[对象、数组、循环、解构、map 与展开](basics/js-data.md)　·　[标签、样式、DOM 和点击事件](basics/page.md)

**需要时回看**　[前端图表库](chart-libraries.md)　·　[DOM](https://github.com/BuiltByChance/browser-dom-practice/blob/main/learn/dom.md)

给统计同事的需求是「把书名排在左边，横向表示销量，每周按新顺序显示」。如果让你自己画每根矩形，就要计算像素、位置、标签。ECharts 允许先用一个 JavaScript 对象描述图表应该有哪些坐标轴和系列，再由库完成这些工作。最常见的三步是准备有尺寸的容器、初始化实例、提交配置。

## 第一步，先给容器明确的高度

在 `practice/05-charts` 的副本里用 Node.js 24 运行 `npm install`。新建 `ec.html` 和 `ec-demo.js`。先写 ec.html。

```html
<!doctype html>
<meta charset="utf-8">
<button id="switch">下一周</button>
<p id="numbers"></p>
<div id="plot" style="width:100%;max-width:600px;height:240px"></div>
<script type="module" src="./ec-demo.js"></script>
```

plot 目前是一个空 div。如果没有内容也没指定高度，初始化时可能量到 0。先为它留好 240px 高度。width 为 100% 表示在父容器允许的范围内伸展，max-width 把它限制在 600px 以内。

在 ec-demo.js 里写下这段。运行 `npm run dev`，访问 `http://127.0.0.1:8365/ec.html`。

```js
import * as echarts from 'echarts';

const box = document.querySelector('#plot');
const chart = echarts.init(box, null, { renderer: 'svg' });

function draw(rows) {
  const labels = rows.map(r => r.name);
  const values = rows.map(r => r.n);
  chart.setOption({
    animation: false,
    grid: { left: 85, right: 30, top: 15, bottom: 30 },
    xAxis: { type: 'value', min: 0, max: 20 },
    yAxis: { type: 'category', inverse: true, data: labels },
    series: [{
      id: 'sales',
      name: '售出本数',
      type: 'bar',
      data: values,
      label: { show: true, position: 'right' },
      itemStyle: { color: '#08736a' }
    }]
  });
  document.querySelector('#numbers').textContent =
    rows.map(r => r.name + ' ' + r.n + ' 本').join('，');
}

draw([{ name: '手册', n: 12 }, { name: '练习册', n: 8 }, { name: '图集', n: 4 }]);

document.querySelector('#switch').onclick = () => {
  draw([{ name: '练习册', n: 15 }, { name: '手册', n: 9 }]);
};

const observer = new ResizeObserver(() => chart.resize());
observer.observe(box);
```

## 第二步，逐项解释配置

`echarts.init` 的第一个参数是元素，第二项 null 表示不指定额外主题，第三项选择 SVG 绘制方式。把返回的实例保存在 chart，页面后续的更新和调整大小都交给它。

`draw(rows)` 接收一组记录。`rows.map(r => r.name)` 把每条中的名称提取出来，另一个 map 取出数值。两个数组按相同顺序生成。第一次分别是三项，第二次分别是两项。

| 配置 | 给库的要求 | 亲手改一次 |
| --- | --- | --- |
| grid | 为绘图区安排四周空间 | 把 left 缩小，留意长名称还放不放得下 |
| xAxis | 横向是一把从 0 到 20 的数值尺 | 改成 40，同一数值的相对条长大致减半 |
| yAxis | 纵向放类别，按数组从上到下排 | 去掉 inverse 看第一项出现在哪一边 |
| series | 数组里的一项描述一组一起绘制的数据 | 只改 name，数据本身不会改变 |
| label | 在条形右边显示数值 | 设 show 为 false，仍可从正文读具体数值 |

`series: [{ … }]` 同时用了方括号和花括号。外层是列表，将来可以有销售、退货等多个系列。里面的对象描述一个系列。id 用于识别它，name 用来说明它代表什么。type 决定图形，itemStyle 里设置颜色。

## 第三步，观察第二次调用为什么没有多出一张图

第一次调用 setOption 建立图形。点按钮时，在同一 chart 上再次调用。ECharts 默认会把新选项与已有选项合并。稳定的 `id: 'sales'` 让它能识别要更新的系列。这次我们同时交出两项新的类别、两项新的数值。图集应当消失，练习册排到最上面并写 15。

注意减少同一系列里的数据项和减少系列个数有区别。如果原来有两组系列，下一次只给一组，普通合并可能保留未提到的系列。业务想让新列表完整替换旧系列时，可以在 setOption 第二个参数考虑 `{ replaceMerge: ['series'] }`，并检查其余配置是否仍需要保留。

最后两行创建尺寸观察器。`observe(box)` 登记要观察的容器，尺寸变化时运行箭头函数，`chart.resize()` 重新计算可用区域。拖动窗口，观察刻度和条形一起调整。如果最初图表在隐藏的标签页里，显示后也要检查实际尺寸。离开组件时先 `observer.disconnect()` 再 `chart.dispose()`，清理监听与图表资源。

<details>
<summary>自己排错　表格是「练习册 15、手册 9」，图上却是「手册 15、练习册 9」，该查哪些行？</summary>

先看本轮传入的 rows。再比较 yAxis.data 和 series 第一个对象里的 data，按同一下标逐项核对。若只更新了数值，类别还来自上一周，就会错配。若逐项配对没问题而整组倒序，再检查 inverse 和排序步骤。修改颜色或重新初始化都解决不了错配原因。

</details>

[容器大小与销毁](https://echarts.apache.org/handbook/en/concepts/chart-size/)　·　[setOption 参数](https://echarts.apache.org/en/api.html#echartsInstance.setOption)

## 换个情况，自己判断

ECharts 在被隐藏、宽高均为零的容器里初始化。数据和配置无误，切换显示后图形尺寸仍不对。先做什么？

- **A**　等有尺寸再初始化或调整大小
- **B**　在同一块容器里反复创建新实例而不处理尺寸
- **C**　只把每个销量都乘十

<details>
<summary>选好了，再看每种说法的理由</summary>

**选 A。** 图表要有绘图区域，默认初始化依赖容器大小。显示后重新量尺寸才能正确安排坐标和系列。

**如果你选了 B**　若尺寸依旧为零，重复初始化也不会得到正确绘图区。

**如果你选了 C**　数据大小和画布能使用的像素宽高是两个问题。

</details>

---

**继续动手**　[同一张销量表，分别用 D3、Chart.js 和 ECharts 更新](../practice/05-charts/README.md)　·　[独立完成一道变式](../practice/05-charts/README.md#try-f0508)

**原始资料**　[echarts.apache.org](https://echarts.apache.org/handbook/en/how-to/data/dynamic-data/)

[← Chart.js](chartjs.md)　·　[专题目录](README.md)
