# 样式、动效与数据可视化实战笔记

先给一张普通卡片改色，再把三个数放到同一把刻度尺上。对比样式、动画与图表工具分别替你完成了什么。

**第一次学**　[从保存文件、运行命令开始](learn/basics/README.md)　·　[看懂术语和符号](learn/basics/symbols.md)　·　[逐步看](learn/walk.md)　·　[第 1 篇　CSS 预处理器在浏览器打开页面之前做了什么](learn/css-preprocessors.md)　·　[全部 18 篇讲解](learn/README.md)

**短路线**　[让两种徽标用同一条样式规则](learn/README.md)　看懂选择器和颜色，再用一个参数生成两份样式。检查浏览器实际读到的 CSS。

从两枚颜色一致的库存标记开始，逐步完成能在手机与桌面切换布局的销售周报。最后用相同的数值验证不同动效和图表，检查它们是否忠实表达业务变化。

**准备**　Node.js 24、npm 和现代桌面浏览器。进入各章自己的目录安装依赖。前 3 章的编译文件在本地生成，后 2 章使用 Vite 启动。跨框架对照的目的是掌握选择依据，实际项目按需要选一套。

[下载源码与笔记 ZIP](https://github.com/BuiltByChance/css-dataviz-practice/archive/refs/heads/main.zip)　·　[首次运行指南](https://github.com/BuiltByChance/web-protocols-review/blob/main/GETTING_STARTED.md)　·　[按词查找](practice/index.md)　·　[闭卷自测](practice/quiz.md)　·　[离线阅读](https://github.com/BuiltByChance/css-dataviz-practice/raw/refs/heads/main/workshop.html)　·　[18 个专题总目录](https://github.com/BuiltByChance/web-protocols-review/blob/main/WORKSHOPS.md)

**5 章 · 18 个条目 · 18 道分项练习与对应解法 · 1 道改错挑战 · 1 项综合验收**

## 按技术从头看

先看讲解中的例子，做篇末情境题，对照三种说法的理由。再合上答案自己改一个条件，到配套实作对照源码。

**01　用 Sass 和 Less 编译同一枚库存标记**

[CSS 预处理器](learn/css-preprocessors.md)　·　[Sass](learn/sass.md)　·　[Less](learn/less.md)

**02　两个组件都叫 label，怎样避免互相覆盖**

[CSS 模块化](learn/css-scope.md)　·　[CSS Modules](learn/css-modules.md)　·　[CSS-in-JS](learn/css-in-js.md)

**03　三种 CSS 框架完成同一张响应式周报**

[CSS 框架](learn/css-frameworks.md)　·　[Bootstrap](learn/bootstrap.md)　·　[Tailwind CSS](learn/tailwind.md)　·　[Bulma](learn/bulma.md)

**04　一次数据变更，三种动效实现**

[前端动画](learn/web-animation.md)　·　[GSAP](learn/gsap.md)　·　[Framer Motion](learn/motion-react.md)　·　[Anime.js](learn/animejs.md)

**05　同一张销量表，分别用 D3、Chart.js 和 ECharts 更新**

[前端图表库](learn/chart-libraries.md)　·　[D3.js](learn/d3.md)　·　[Chart.js](learn/chartjs.md)　·　[ECharts](learn/echarts.md)

## 第一次动手

从仓库下载 ZIP 并解压。准备 Node.js 24 与 npm，进入 [practice/01-styles](practice/01-styles/README.md)。

`npm install`，再执行 `npm run build`，打开 index.html。

**通过条件**　两枚徽标背景一致，用 Tab 能看见焦点。

## 改错挑战

**[两周都卖了 24 本，图表却一直没变](practice/challenge/README.md)**　在原生 SVG 中正确处理重排、删除和空数据，固定两周的数值比例。

在 `practice/challenge` 中先运行检查，观察失败再改代码。初始版本故意保留问题。Chrome 离线运行。已验证初始实现触发失败，参考实现通过同一套 7 项检查。

## 把销量表做成可切换主题和时间段的图表页

各章以对应的章节文件夹为工作目录。先预测结果，再运行示例。完成章末的改写任务后，用下方综合练习检验自己能否脱离原代码。

| 章节 | 完成时能验证什么 | 验证范围 |
| --- | --- | --- |
| [01　用 Sass 和 Less 编译同一枚库存标记](practice/01-styles/README.md) | 独立编译两种样式源文件，在开发者工具里从最终选择器追到变量和混入规则。 | 实测 |
| [02　两个组件都叫 label，怎样避免互相覆盖](practice/02-scope/README.md) | 观察局部类名映射和根据属性生成的规则，区分打包阶段与运行阶段的工作。 | 实测 |
| [03　三种 CSS 框架完成同一张响应式周报](practice/03-css/README.md) | 给同一份销量数据配置窄屏单列、宽屏双列，解释断点、列宽、间距和产物生成方式。 | 实测 |
| [04　一次数据变更，三种动效实现](practice/04-motion/README.md) | 在同一段时间内把完成率从 20% 变到 80%，掌握比例、时长、目标元素与重入处理。 | 实测 |
| [05　同一张销量表，分别用 D3、Chart.js 和 ECharts 更新](practice/05-charts/README.md) | 从原始数值生成三张可更新的图，切换周次后消除旧项，并让同一数值跨图、跨周保持可比。 | 实测 |

## 独立验收

只用一套布局和一套图表方案，整合一个可切换周次的小看板。保留精确的文字表格，给销量不足 5 的品类一个文字标记，并让用户能减少动态效果。第一周总数为 24，第二周也是 24，品类与分布却不同。

<details>
<summary>按这些条件验收</summary>

不能只比较总数后跳过绘图。第一周能看到图集 4 并带「不足 5」标记，第二周没有图集。练习册从 8 增至 15，应升到首位。切换时两个标题、数据表和图形必须同时变化。宽度收至 360 像素不能横向滚动，Tab 能到达周次按钮，开启减少动态效果后最后状态应相同。检查没有给每次刷新新增一套图表实例。

</details>

## 怎样核对

每章开头注明实际验证的环境和边界。章内可展开概念回顾和原始资料。示例使用练习数据，真实系统还需根据版本、权限、容量与部署环境核对。

**离线复习**　解压后打开 `workshop.html`，点「入门 → 动手改代码」试运行简单的网页。可以在代码旁查语法、选择情境题答案并查看理由、在本机记录进度。首次装依赖和查阅外部资料可能需要网络。

## 接着练

[05　前端框架、状态与多语言](https://github.com/BuiltByChance/ui-frameworks-practice)　·　[07　页面渲染、发布与跨端开发](https://github.com/BuiltByChance/rendering-platforms-practice)

[跨专题总目录](https://github.com/BuiltByChance/web-protocols-review/blob/main/WORKSHOPS.md)　·　[双窗口综合项目](https://github.com/BuiltByChance/web-protocols-review/blob/main/practice/project/README.md)
