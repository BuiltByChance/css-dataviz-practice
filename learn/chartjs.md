# Chart.js 换一周数据时，为什么要同时更新两组数组

[专题首页](../README.md)　·　[从头学](README.md)　·　[配套实作](../practice/05-charts/README.md)　·　[独立练习](../practice/05-charts/README.md#try-f0507)

**第一次读代码**　[基础课](basics/README.md)　·　[术语和符号](basics/symbols.md)　·　[Node.js、npm、模块和 import](basics/modules.md)　·　[函数、参数、返回值、箭头与回调](basics/functions.md)　·　[对象、数组、循环、解构、map 与展开](basics/js-data.md)　·　[标签、样式、DOM 和点击事件](basics/page.md)

**需要时回看**　[前端图表库](chart-libraries.md)　·　[DOM](https://github.com/BuiltByChance/browser-dom-practice/blob/main/learn/dom.md)

给你 `['手册', '练习册', '图集']` 和 `[12, 8, 4]`。两边都按位置编号，从 0 开始。第 0 项对应第 0 项，因此手册卖出 12 本。如果下一周把销量替换成 `[15, 9]`，卖出 15 本的一定还是手册吗？Chart.js 无法替我们判断书名和数字之间的真实关系。

Chart.js 接收图表配置，在 HTML 的 canvas 画布上绘制。你可以给它条形图类型、分类名称和一系列数字。它负责从坐标轴和布局算出具体的绘制位置。今天的重点是从第一次创建到原地更新，始终让名称和值一一对应。

## 准备专门放画布的区域

在 `practice/05-charts` 副本用 Node.js 24 执行 `npm install`。新建 `canvas.html`，把它和后面要建的 canvas-demo.js 放在同一个目录。

```html
<!doctype html>
<meta charset="utf-8">
<button id="switch">换一周</button>
<p id="summary"></p>
<div style="position:relative;max-width:520px;height:220px">
  <canvas role="img" aria-label="周销量条形图" aria-describedby="summary"></canvas>
</div>
<script type="module" src="./canvas-demo.js"></script>
```

canvas 需要一块可以测量的空间。这里用只放这一张图的父容器，最大宽度 520px，高度 220px。设置相对定位方便库处理自适应尺寸。画布中的矩形不会自动变成三条可读取的 HTML 文本，额外的 summary 保留每项的名字和数值。

## 第一张图和换周放在同一个程序里

将下面代码保存为 `canvas-demo.js`。执行 `npm run dev`，打开 `http://127.0.0.1:8365/canvas.html`。

```js
import Chart from 'chart.js/auto';

const weeks = [
  [{ name: '手册', n: 12 }, { name: '练习册', n: 8 }, { name: '图集', n: 4 }],
  [{ name: '练习册', n: 15 }, { name: '手册', n: 9 }]
];

const chart = new Chart(document.querySelector('canvas'), {
  type: 'bar',
  data: {
    labels: [],
    datasets: [
      { label: '售出本数', data: [], backgroundColor: '#08736a' }
    ]
  },
  options: {
    indexAxis: 'y',
    maintainAspectRatio: false,
    scales: { x: { min: 0, max: 20 } }
  }
});

function show(index) {
  const rows = weeks[index];
  chart.data.labels = rows.map(row => row.name);
  chart.data.datasets[0].data = rows.map(row => row.n);
  chart.update('none');
  document.querySelector('#summary').textContent =
    rows.map(row => row.name + ' ' + row.n + ' 本').join('，');
}

let current = 0;
show(current);
document.querySelector('#switch').onclick = () => {
  current = 1 - current;
  show(current);
};
```

`'chart.js/auto'` 这个入口会准备常用图表组件。`new Chart(画布, 配置)` 创建一张有自己状态的图。保存返回的实例 chart，就能继续指挥这张图。下面逐层读配置。

- `type: 'bar'` 要求绘制条形。`indexAxis: 'y'` 把类别安排在纵向，数值由横向长度表达。省略它通常会得到竖直的柱子。
- `data.labels` 是多项类别文字。`datasets` 是系列列表。每个系列可以有自己的名称、数值和颜色。这里仅有一个系列，编号为 0。系列的 label 用于说明整组数据的含义，外层 labels 才是各本书的名字。
- `maintainAspectRatio: false` 允许图表使用外层容器给出的高度。`scales.x.min` 和 max 将数值范围固定为 0 到 20，横向条长可以跨周比较。实际绘图区还要为轴上文字留位置，所以它未必占满 520px。

## 手动跑一遍 show

初始 current 是 0，`weeks[0]` 取第一个数组。map 根据每条记录得到一个新值，第一次组成书名数组，第二次组成数字数组。`chart.update('none')` 告诉现有图表重新计算和绘制，这次不做过渡动画。只修改 JavaScript 对象，画布的像素不会因此自动刷新。

| 调用 | labels | 第 0 个系列的 data |
| --- | --- | --- |
| `show(0)` | 手册、练习册、图集 | 12、8、4 |
| `show(1)` | 练习册、手册 | 15、9 |

`current = 1 - current` 在 0 和 1 间交替，所以第二次点击会回到第一周。把鼠标停在第一根条上，检查提示的名字与数量是否和 summary 相同。临时把生成 labels 的 rows 换成 `weeks[0]`，再点换周，会看到错配。恢复正确写法。

页面中的 canvas 始终应该只有一个。组件真正离开页面、准备复用这一块画布时调用 `chart.destroy()` 清理事件和资源。每次切换数据不需要再 new 一个实例。

<details>
<summary>迁移题　加第三周「图集 0、手册 22」。除了改数组，哪里还会出问题？</summary>

原来的 1 减 current 永远到不了 2。改成 `current = (current + 1) % weeks.length`，用除法余数到末尾后回到 0。数值轴最大值也要统一扩大，例如固定到 25，否则 22 超出绘图区。0 仍然是有效的记录，summary 要显示图集 0 本，不能用真假判断把这行删掉。

</details>

[从画布创建图表](https://www.chartjs.org/docs/latest/getting-started/usage.html)　·　[画布旁的替代信息](https://www.chartjs.org/docs/latest/general/accessibility.html)

## 换个情况，自己判断

Chart.js 第一周 labels 是 A、B，data 是 2、9。第二周新顺序为 B、A，对应数值 8、4。只替换 data 再 update 会出什么问题？

- **A**　图上 A 被标为 8，B 被标为 4
- **B**　update 会自动把旧标签全部删除
- **C**　图表一定能从数字 8 推断它属于 B

<details>
<summary>选好了，再看每种说法的理由</summary>

**选 A。** 在这个按数组位置配对的例子里，旧标签仍按 A、B 排列。要一起更新标签和数值再刷新。

**如果你选了 B**　调用更新会使用现有配置，保留的 labels 不会因为你只写 data 就消失。

**如果你选了 C**　单独的数字没有自带书号，库无法只根据数值还原业务身份。

</details>

---

**继续动手**　[同一张销量表，分别用 D3、Chart.js 和 ECharts 更新](../practice/05-charts/README.md)　·　[独立完成一道变式](../practice/05-charts/README.md#try-f0507)

**原始资料**　[chartjs.org](https://www.chartjs.org/docs/latest/developers/updates.html)

[← D3.js](d3.md)　·　[专题目录](README.md)　·　[ECharts →](echarts.md)
