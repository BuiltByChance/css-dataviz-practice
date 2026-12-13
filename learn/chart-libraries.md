# 前端图表库接到三个数字以后，怎样把它们画成能比较的图

[专题首页](../README.md)　·　[从头学](README.md)　·　[配套实作](../practice/05-charts/README.md)　·　[独立练习](../practice/05-charts/README.md#try-f0505)

**第一次读代码**　[基础课](basics/README.md)　·　[术语和符号](basics/symbols.md)　·　[标签、样式、DOM 和点击事件](basics/page.md)

**需要时回看**　[CSS](https://github.com/BuiltByChance/browser-dom-practice/blob/main/learn/css.md)　·　[JavaScript](https://github.com/BuiltByChance/browser-dom-practice/blob/main/learn/javascript.md)

书店这一周售出手册 12 本、练习册 8 本、图集 4 本。老板想知道谁卖得多、差多少。手册正好是图集的三倍，图中两根条形也应该体现这个比例。画图先从这个可以检查的关系开始。

前端图表库会帮助处理数值与图形之间的转换、文字标注、尺寸变化和交互。图形再漂亮，若名称对错了数字，或者每切一次数据都换一把尺子，图也会误导读者。

## 先用普通网页画一张能手算的条形图

横向有 200 像素可用。为了下周还能比较，先约定 0 到 20 本占这整段。每本对应 200 ÷ 20 = 10 像素。把下面的内容保存为 `sales.html`，双击打开。

```html
<!doctype html>
<meta charset="utf-8">
<style>
  .track { background: #e1eeec; width: 200px; }
  .bar { background: #08736a; height: 16px; }
</style>
<h1>周销量，单位为本</h1>
<p>左端为 0，右端为 20</p>
<div id="list"></div>
<script>
  const rows = [
    { name: '手册', n: 12 },
    { name: '练习册', n: 8 },
    { name: '图集', n: 4 }
  ];
  const list = document.querySelector('#list');

  for (const row of rows) {
    const text = document.createElement('p');
    text.textContent = row.name + ' ' + row.n + ' 本';
    const track = document.createElement('div');
    const bar = document.createElement('div');
    track.className = 'track';
    bar.className = 'bar';
    bar.style.width = (row.n / 20 * 100) + '%';
    track.append(bar);
    list.append(text, track);
  }
</script>
```

`[ ]` 里是三条数据组成的数组。每对花括号围住一条记录，name 表示类别，n 表示售出的本数。循环每次取一条，给它造一个文字段落、一根浅色轨道和一根彩色条。

`document.createElement` 只创建元素，`append` 才将它放进对应容器。`track.append(bar)` 先把彩色条放进轨道里，因此彩色条的百分比宽度按轨道计算。第一圈，12 ÷ 20 × 100 = 60，拼上百分号得到 `'60%'`。轨道宽 200，所以色条宽 120。第二根 80，第三根 40。用浏览器检查三根 bar 的宽度。

## 用一份有变化的数据暴露三个问题

下一周只有练习册 15 本、手册 9 本，先后顺序也换了。将原数组换成这两项，重新打开。你应该看到两根而非三根，第一根长 150，第二根长 90。

- 如果重画时只往 list 后面添加，旧的三根不会消失。可以在重画之前清理对应容器，或让库根据稳定标识处理新增、更新和退出。
- 如果只换数值数组，名称仍沿用上周顺序，15 本会被错误地记在手册下面。用同一份行数据在同一轮生成名称和值。
- 如果每周都把最高值画成满宽，上周的 12 和这周的 15 看起来一样。要比较跨周大小，可以预先算一个共同上限。真正出现 22 时，当前的 20 必须随数据范围调整。

有时缺少一行意味着数据还没收齐，有时才是确实卖出零本。先确认业务定义。这里第二周没有图集记录，按「不给这一项绘图」演示。遇到明确的 0 本，要保留名称和数值 0。

## 再决定工具替你做哪一步

| 工具 | 你主要交给它什么 | 跟踪变化从哪儿看 |
| --- | --- | --- |
| D3 | 数据如何对应元素、数值如何换算坐标 | 看 SVG 矩形的数量、位置和宽度 |
| Chart.js | 图表类型、标签、数据系列、轴选项 | 看实例当前用的数据和画布 |
| ECharts | 描述坐标轴和系列的配置对象 | 看更新后的配置、图形与容器尺寸 |

SVG 可以将矩形和文字保留为页面中的独立元素。Canvas 像一块按绘图命令更新的画布，不会自动给每根条形创建 HTML 标签。读者如果看不到颜色或无法查看图形，也应知道具体数值。在配套项目里图表旁一直保留同一份数据生成的表格，再用原始数据核对图，不能只靠颜色表示类别。

<details>
<summary>改写　把轨道宽度换成 300，保持范围 0 到 20。原始三根条需要改 JavaScript 吗？</summary>

目前写入的是百分比，所以只需改轨道的 CSS，三根会变成 180、120、60 像素。若旧程序把 120px 等绝对长度提前写死，就不能随容器调整。原来三比二比一的关系在两张图里都要成立。

</details>

[线性比例尺](https://d3js.org/d3-scale/linear)　·　[数据怎样进入元素](https://d3js.org/d3-selection/joining)

## 换个情况，自己判断

要让读者按横条长度比较 40 本和 80 本。哪种尺度最容易正确表达后者是前者的两倍？

- **A**　把起点放在 30 本，仍只按条长判断倍数
- **B**　两根条都从同一零点出发，使用同一个线性尺度
- **C**　给每根条独立设最大值，让两根都铺满容器

<details>
<summary>选好了，再看每种说法的理由</summary>

**选 B。** 相同的单位长度表示相同的数量，从零点开始才让条长之比直接对应数量之比。

**如果你选了 A**　可见长度会变成 10 和 50 个单位，比例失真。

**如果你选了 C**　把每个数都放大到满宽，会丢失它们相差一倍的信息。

</details>

---

**继续动手**　[同一张销量表，分别用 D3、Chart.js 和 ECharts 更新](../practice/05-charts/README.md)　·　[独立完成一道变式](../practice/05-charts/README.md#try-f0505)

**原始资料**　[chartjs.org](https://www.chartjs.org/docs/latest/general/accessibility.html)

[← Anime.js](animejs.md)　·　[专题目录](README.md)　·　[D3.js →](d3.md)
