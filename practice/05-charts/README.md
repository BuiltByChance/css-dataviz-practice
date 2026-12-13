# 05　同一张销量表，分别用 D3、Chart.js 和 ECharts 更新

[← 上一章](../04-motion/README.md)　·　[从零学](../../learn/README.md)　·　[专题首页](../../README.md)　·　[按词找练习](../index.md)　·　[本章自测](../quiz.md#quiz-05)

**验收目标**　从原始数值生成三张可更新的图，切换周次后消除旧项，并让同一数值跨图、跨周保持可比。

**实测**　D3 7、Chart.js 4、ECharts 6，验证三行变两行、类别排序和视口变化

<details>
<summary>本章文件 · 3 份</summary>

- [index.html](index.html)
- [main.js](main.js)
- [package.json](package.json)

</details>

<a id="learn-f0505"></a>

**先读懂这一步**　[前端图表库](../../learn/chart-libraries.md)

<details>
<summary>先修回顾与原始资料 · 前端图表库</summary>

**前端图表库（Charting Libraries）**　图表库把数据映射为长度、位置、颜色等图形属性，并处理坐标轴和交互。先确定读者要比较什么，再选图形和展示方式。

[chartjs.org](https://www.chartjs.org/docs/latest/general/accessibility.html)　·　[独立练习](#try-f0505)

</details>

在本章运行 `npm install`、`npm run dev`，打开 `http://127.0.0.1:8365/`。表格保留精确数值，图形帮助比较大小。第一周手册 12、练习册 8、图集 4。点击后，练习册 15 排到前面，手册 9 排第二，图集不再出现。

先确定数据是否属于同一量纲。每项都是售出本数，条形从零开始。示例固定 0 到 20，避免切换周次后改变横轴尺度而造成误读。若未来数据超过 20，应先检查范围并用各周共同上限，避免裁掉超出的部分。

**[main.js](main.js)**

```js
import * as d3 from 'd3';
import Chart from 'chart.js/auto';
import * as ec from 'echarts';

const weeks=[
  [{name:'手册',n:12},{name:'练习册',n:8},{name:'图集',n:4}],
  [{name:'练习册',n:15},{name:'手册',n:9}]
];
const color='#08736a';
const scale=d3.scaleLinear([0,20],[0,275]);
const bars=d3.select('svg');
const canvas=new Chart(document.querySelector('canvas'),{
  type:'bar',data:{labels:[],datasets:[{label:'本数',data:[],backgroundColor:color}]},
  options:{indexAxis:'y',animation:false,maintainAspectRatio:false,
    scales:{x:{min:0,max:20}},plugins:{legend:{display:false}}}
});
const box=document.querySelector('#ec');
const chart=ec.init(box,null,{renderer:'svg'});
const observer=new ResizeObserver(()=>chart.resize());
observer.observe(box);

function render(index){
  const rows=weeks[index],labels=rows.map(x=>x.name),values=rows.map(x=>x.n);
  document.querySelector('caption').textContent='第 '+(index+1)+' 周';
  const body=document.querySelector('tbody');
  body.replaceChildren();
  for(const r of rows){
    const tr=body.insertRow();
    tr.insertCell().textContent=r.name;
    tr.insertCell().textContent=r.n;
  }
  bars.selectAll('rect').data(rows,r=>r.name).join('rect')
    .attr('x',72).attr('y',(_,i)=>i*36).attr('height',23)
    .attr('width',r=>scale(r.n)).attr('fill',color);
  bars.selectAll('text').data(rows,r=>r.name).join('text')
    .attr('y',(_,i)=>i*36+17).attr('x',0)
    .text(r=>r.name+' '+r.n);
  canvas.data.labels=labels;
  canvas.data.datasets[0].data=values;
  canvas.update('none');
  chart.setOption({
    animation:false,grid:{left:75,right:22,top:8,bottom:26},
    xAxis:{type:'value',min:0,max:20},yAxis:{type:'category',inverse:true,data:labels},
    series:[{id:'sales',type:'bar',data:values,itemStyle:{color}}]
  });
}
let current=0;
render(current);
document.querySelector('#switch').onclick=()=>render(current=1-current);
export function dispose(){
  observer.disconnect();
  canvas.destroy();
  chart.dispose();
}
```

## D3 让数据与 SVG 元素一一对应

<a id="learn-f0506"></a>

**先读懂这一步**　[D3.js](../../learn/d3.md)

<details>
<summary>先修回顾与原始资料 · D3.js</summary>

**D3.js（D3）**　D3 提供选择、数据绑定和比例尺等基础工具。数据连接按键匹配数据与元素，可分别处理新增、更新和移除。

[d3js.org](https://d3js.org/d3-selection/joining)　·　[独立练习](#try-f0506)

</details>

线性比例尺把 0 到 20 映射到 0 到 275 个 SVG 坐标单位。12 本的条宽为 165。每组 rect 和 text 都使用书类名称作键。join 把新增、保留和退出统一处理，位置再根据新顺序更新。名称只在这个小样本中唯一，生产数据应改为不会重复的类别 ID。

在控制台执行 `[...document.querySelectorAll('body > svg rect')].map(x=>x.getAttribute('width'))`。切换后应从 3 项变为 2 项，第一项为 206.25，第二项 123.75。若数量只增不减，检查是否每次都 append 而没有处理退出。

## Chart.js 更新现有实例

<a id="learn-f0507"></a>

**先读懂这一步**　[Chart.js](../../learn/chartjs.md)

<details>
<summary>先修回顾与原始资料 · Chart.js</summary>

**Chart.js**　Chart.js 根据图表类型、标签、数据集和配置在 Canvas 上绘图，适合常见的折线、柱状等统计图。

[chartjs.org](https://www.chartjs.org/docs/latest/developers/updates.html)　·　[独立练习](#try-f0507)

</details>

Canvas 使用位图绘制。`chart.js/auto` 先注册常用控制器，横向条形设置 indexAxis 为 y。保持 labels 与 data 同步替换，调用 `update('none')` 无过渡刷新。模拟首次只有标签不变数据的错误，就能看到标签错配。画布自适应需要明确尺寸的父容器，本例在 [页面](index.html) 将 .chart 的高度指定为 180 像素。组件卸载时 destroy 解绑监听并释放画布。

## ECharts 依靠配置和稳定序列

<a id="learn-f0508"></a>

**先读懂这一步**　[ECharts](../../learn/echarts.md)

<details>
<summary>先修回顾与原始资料 · ECharts</summary>

**ECharts（Apache ECharts）**　Apache ECharts 通过选项对象描述坐标轴、系列和交互。用 `setOption` 更新同一图表实例时，可以合并配置并表现数据变化。

[echarts.apache.org](https://echarts.apache.org/handbook/en/how-to/data/dynamic-data/)　·　[独立练习](#try-f0508)

</details>

先确认容器有可用尺寸，再执行 init。值轴放在 x，类别放在 y，inverse 让第一项从上往下排列。setOption 使用相同 series.id 指向同一系列，更新时一并替换类别和值。如果变更的是系列数量，可按场景使用 replaceMerge。ResizeObserver 在容器变化时调用 resize。在组件卸载前断开观察者并 dispose 实例。本页是单页示例，导出了 dispose 供整合到框架时使用。

## 动手改

给原数据加入第三周，顺序变为「图集 0、手册 22」。把按钮改为循环周次。三张图都必须能显示 0 及 22，切回第一周时数值 12 的相对宽度不能改变。

<details>
<summary>验收办法</summary>

使用 `const limit=Math.max(20,...weeks.flat().map(x=>x.n))`，将三个固定最大值同时换成 limit。切换使用 `current=(current+1)%weeks.length`。不要把 0 当成缺失，表格仍应出现图集和 0。若其值未知，应显式标注缺失。调整窗口宽度并连续切换 10 次，确认只有一个 canvas、一组 D3 条形和一个 ECharts 容器。

</details>

[D3 数据连接](https://d3js.org/d3-selection/joining) · [线性比例尺](https://d3js.org/d3-scale/linear) · [Chart.js 更新](https://www.chartjs.org/docs/latest/developers/updates.html) · [ECharts 动态数据](https://echarts.apache.org/handbook/en/how-to/data/dynamic-data/) · [容器尺寸](https://echarts.apache.org/handbook/en/concepts/chart-size/)

## 分项练习

先合上示例，完成下列改写或推演，再展开核对。每次保留一份能证明结果的记录，例如测试输出、前后对照或时序图。

<a id="try-f0505"></a>

### 前端图表库（Charting Libraries）

第二周少一类商品，第三周最大值达到 30。让三张图切换时都保持可比。

<details>
<summary>核对做法与结果</summary>

先从全部周次决定共同量程，再同时更新名称、数值和数据表。移除不存在的类别，零值和缺失值分别定义。检查相同数值在不同周占相同比例。

[回看讲解](#learn-f0505)

</details>

<a id="try-f0506"></a>

### D3.js（D3）

用 D3 把第一周三条柱切换成第二周两条，并重新排序。如何保留正确的数据与元素对应？

<details>
<summary>核对做法与结果</summary>

以稳定商品标识做 data 连接，join 同时处理进入、更新和离开。同步更新 y、宽度与文本。在原量程中数值 12 的宽度应为 165，第二周不存在的图集节点应消失。

[回看讲解](#learn-f0506)

</details>

<a id="try-f0507"></a>

### Chart.js

在一个 canvas 上来回切换两周数据十次，如何避免叠加图表实例？

<details>
<summary>核对做法与结果</summary>

复用现有 Chart，替换 labels 与 datasets[0].data，调用 update('none')。检查标签数与数据数相同。页面卸载时调用 destroy，重建时不应出现画布占用错误。

[回看讲解](#learn-f0507)

</details>

<a id="try-f0508"></a>

### ECharts（Apache ECharts）

让 ECharts 在父容器宽度变化时重画，并验证第二周不再显示图集。

<details>
<summary>核对做法与结果</summary>

初始化前给容器可用尺寸，保持系列 id 稳定，同时更新类目和系列数据。ResizeObserver 通知时调用 resize。离开页面断开观察并 dispose，返回后不能重复响应。

[回看讲解](#learn-f0508)

</details>

---

[← 上一章](../04-motion/README.md)　·　[从零学](../../learn/README.md)　·　[专题首页](../../README.md)　·　[按词找练习](../index.md)　·　[本章自测](../quiz.md#quiz-05)
