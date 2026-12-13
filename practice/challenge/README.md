# 改错挑战 · 两周都卖了 24 本，图表却一直没变

[专题首页](../../README.md)　·　[技术索引](../index.md)　·　[闭卷自测](../quiz.md)

**目标**　在原生 SVG 中正确处理重排、删除和空数据，固定两周的数值比例。

**实测**　Chrome 离线运行。已验证初始实现触发失败，参考实现通过同一套 7 项检查。

## 先复现失败

工作目录 `practice/challenge`。运行环境为 现代浏览器。初始文件特意保留了问题，第一次出现失败属于预期。只改 [work.js](work.js)，保留 [检查程序](check.html) 作为对照。

第一周的数据为手册 12、练习册 8、图集 4。第二周为手册 9、练习册 15。两张表合计相同，切换后图集仍在原地，读者以为三类销量完全没变。点击两周按钮，分别看条形长度和文字。

双击打开 `check.html`，先选「运行我的实现」。保留文件中的 `window.work` 名称，保存代码后刷新页面重跑。切到「运行参考实现」可在同一组输入下对照。

## 写下预测后再改

1. 函数输入 SVG 和记录数组。给定每项 `count` 在 0 到 20 之间，按销量降序排列。保留传入数组的顺序，不直接修改它。
2. SVG 视区宽 320。在 `x=105` 处开始画条，0 到 20 固定映射到 0 至 200。每条对应一个 `rect` 和一个 `text`，文字为「类别名 空格 本数」，不足 5 时追加「 空格 不足5」。同时更新图形和文字。
3. 新周数据全替换旧周，空输入应去掉全部行。用元素面板检查 `namespaceURI`。再与图表章节中的 D3 数据连接对照。

**[work.js](work.js)**

```js
window.work = function draw(svg, rows) {
  const total = rows.reduce((n,r)=>n+r.count,0);
  if (Number(svg.dataset.total) === total) return;
  svg.dataset.total = total;
  const ns = 'http://www.w3.org/2000/svg';
  rows.forEach((row,i)=>{
    const rect = document.createElementNS(ns,'rect');
    rect.setAttribute('x',105);
    rect.setAttribute('y',10+i*34);
    rect.setAttribute('width',row.count*10);
    rect.setAttribute('height',19);
    rect.setAttribute('fill','#157a6b');
    const text = document.createElementNS(ns,'text');
    text.setAttribute('x',1);
    text.setAttribute('y',24+i*34);
    text.textContent = row.name + ' ' + row.count;
    svg.append(rect,text);
  });
};
```

## 对照答案

<details>
<summary>先尝试自己修好，再展开看原因和参考代码</summary>

总数是多对一的统计结果，无法反推出每类销量。这个小样本用一次重建保证退出项被清理，按拷贝排序，图形基准不随当周最大值改变。动态创建的 SVG 元素需要正确命名空间。数据量更大或有过渡动画时可按类别 ID 做增量更新。

**[answer.js](answer.js)**

```js
window.answer = function draw(svg, rows) {
  const ns = 'http://www.w3.org/2000/svg';
  function add(name, attrs) {
    const node = document.createElementNS(ns,name);
    for (const [key,value] of Object.entries(attrs)) node.setAttribute(key,value);
    svg.append(node);
    return node;
  }
  svg.replaceChildren();
  const sorted = [...rows].sort((a,b)=>b.count-a.count);
  sorted.forEach(({name,count},i)=>{
    const y = 10+i*34;
    add('rect',{x:105,y,width:count*10,height:19,fill:'#157a6b'});
    const label = add('text',{x:1,y:y+14,'font-size':13});
    label.textContent = name+' '+count+(count<5?' 不足5':'');
  });
};
```

</details>

## 再加一条测试

加入两项同为 5 的输入。检查宽度都为 50，没有「不足5」，并保持原先的相对顺序。接着把同一组数据交给正文的图表库，比较更新时如何处理消失的类别。

[命名空间与 SVG](https://developer.mozilla.org/en-US/docs/Web/API/Document/createElementNS)　·　[D3 数据连接](https://d3js.org/d3-selection/joining)

**回到对应章节**　[02-scope](../02-scope/README.md)　·　[05-charts](../05-charts/README.md)

---

**全部文件**　[answer.js](answer.js)　·　[check.html](check.html)　·　[work.js](work.js)

[专题首页](../../README.md)　·　[技术索引](../index.md)　·　[闭卷自测](../quiz.md)
