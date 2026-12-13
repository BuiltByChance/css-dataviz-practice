# 样式、动效与数据可视化 · 自测

[回到专题首页](../README.md)　·　[按词找练习](index.md)

先回答，再展开核对。能解释原理后，回到对应小节，改动一个输入或条件，预测并检查结果。

[改错挑战 · 两周都卖了 24 本，图表却一直没变](challenge/README.md)

<a id="quiz-01"></a>

## [01　用 Sass 和 Less 编译同一枚库存标记](01-styles/README.md)

**1**　为什么在开发者工具中找不到源文件里的预处理器变量？

<details>
<summary>展开核对</summary>

**[CSS 预处理器（Preprocessor）](01-styles/README.md#learn-f0401)**　预处理器在构建时把带变量、混入等扩展语法的源文件转换为 CSS，浏览器最终按普通 CSS 的层叠规则计算样式。

在源文件中定义统一间距，多处引用后编译，可以在输出文件里找到展开的具体长度值。

编译期变量在网页运行时通常已经消失。若要即时换肤，可考虑在输出中保留 CSS 自定义属性。

[用具体任务验证](01-styles/README.md#try-f0401)

</details>

**2**　为什么提取混入能缩短源文件，却可能让编译后的 CSS 变大？

<details>
<summary>展开核对</summary>

**[Sass](01-styles/README.md#learn-f0402)**　Sass 扩展了 CSS 的组织与复用能力，常见的 SCSS 语法使用花括号。`@mixin` 可声明一组带参数的样式，`@include` 在使用处展开。

把圆角和内边距写进按钮混入，卡片和工具栏各传入一个尺寸，编译后得到两套具体声明。

反复展开大段混入会增加输出体积。复用源码后仍需确认最终 CSS 的大小。

[用具体任务验证](01-styles/README.md#try-f0402)

</details>

**3**　同一个间距变量用于列表和面板，怎样让面板内边距始终是两倍？

<details>
<summary>展开核对</summary>

**[Less](01-styles/README.md#learn-f0403)**　Less 用 `@` 声明变量，支持嵌套规则、参数化混入和条件判断。编译时可用统一参数生成样式变体。

定义 `@gap: 8px;`，列表采用 `gap: @gap`，面板采用 `padding: (@gap * 2)`，输出间距分别为 8 和 16 像素。

多层嵌套会展开成长选择器，让样式更依赖页面结构，后续覆盖也可能更困难。

[用具体任务验证](01-styles/README.md#try-f0403)

</details>

<a id="quiz-02"></a>

## [02　两个组件都叫 label，怎样避免互相覆盖](02-scope/README.md)

**4**　两个标题类名完全不同，为什么仍可能一起改变字体？

<details>
<summary>展开核对</summary>

**[CSS 模块化（样式作用域）](02-scope/README.md#learn-f0404)**　样式模块化明确一段样式归哪个组件、哪些规则可以跨组件共享。常见做法有局部类名、组件封装以及单独维护主题变量。

商品卡和弹窗都需要标题，分别维护自己的标题类，文字颜色则共同读取一项主题设置。

类名隔离主要解决名称冲突。继承属性、全局元素选择器和层叠顺序仍然会影响组件。

[用具体任务验证](02-scope/README.md#try-f0404)

</details>

**5**　样式文件里明明定义了 title，为什么写普通 class 却匹配不上？

<details>
<summary>展开核对</summary>

**[CSS Modules](02-scope/README.md#learn-f0405)**　CSS Modules 默认把类名等标识限定在局部作用域。构建工具处理样式文件并导出局部名字与最终类名的映射。

在 Vite 中用 `import styles from './Card.module.css'`，把 `styles.title` 绑定到标题，浏览器会看到转换后的类名。

在模板里直接写字符串 `title` 会绕过映射。要共享全局规则，应明确划出全局范围。

[用具体任务验证](02-scope/README.md#try-f0405)

</details>

**6**　为何按钮主次样式适合预定义，而鼠标坐标不宜每次生成一个新类？

<details>
<summary>展开核对</summary>

**[CSS-in-JS](02-scope/README.md#learn-f0406)**　CSS-in-JS 是用 JavaScript 描述和组织样式的一类方案。部分实现根据组件属性在运行时生成规则，另一些支持构建期提取。

用 styled-components 声明按钮，根据传入的 `$primary` 决定背景色。使用者传递语义属性即可切换外观。

大量连续变化的值可能生成许多规则。对高频位置变化可考虑直接设置内联值或 CSS 变量。

[用具体任务验证](02-scope/README.md#try-f0406)

</details>

<a id="quiz-03"></a>

## [03　三种 CSS 框架完成同一张响应式周报](03-css/README.md)

**7**　为什么框架样式加载后，已有页面中没写新类的元素也可能变样？

<details>
<summary>展开核对</summary>

**[CSS 框架（CSS Framework）](03-css/README.md#learn-f0407)**　CSS 框架提供可复用的布局、断点、工具类或组件样式。使用前先看它要求的 HTML 结构，再判断哪些行为还需额外实现。

用响应式栅格让卡片在窄屏占整行，在中等屏幕占一半宽度，验证切换断点时是否正确换行。

不同框架可能重设相同的基础样式。混用时要核对类名冲突、加载顺序和最终体积。

[用具体任务验证](03-css/README.md#try-f0407)

</details>

**8**　折叠按钮外观正常却点不开，优先检查哪三处？

<details>
<summary>展开核对</summary>

**[Bootstrap](03-css/README.md#learn-f0408)**　Bootstrap 提供响应式布局、组件样式和配套 JavaScript 插件。以第 5 版为例，折叠组件用数据属性关联触发按钮与目标区域。

按钮带 `data-bs-toggle="collapse"`，并用 `data-bs-target="#filters"` 指向筛选区，加载插件后可切换显隐。

只加载 CSS 会得到样式，交互还依赖对应插件。若点击无效，应核对插件、目标标识和版本。

[用具体任务验证](03-css/README.md#try-f0408)

</details>

**9**　页面 DOM 已经有正确的类名，为什么样式表中仍可能找不到它？

<details>
<summary>展开核对</summary>

**[Tailwind CSS](03-css/README.md#learn-f0409)**　Tailwind CSS 用细粒度工具类组合样式。构建过程扫描指定源文件中的候选类名，为识别到的有效类生成 CSS。

把状态映射为完整的 `bg-red-500` 和 `bg-green-500`，扫描器就能在源码中发现两者。

运行时拼接颜色片段可能让完整类名从未出现在源码中，最终生成的 CSS 因而缺少对应规则。

[用具体任务验证](03-css/README.md#try-f0409)

</details>

**10**　汉堡图标已变化但菜单不显示，该检查哪个元素？

<details>
<summary>展开核对</summary>

**[Bulma](03-css/README.md#learn-f0410)**　Bulma 提供布局和组件的 CSS 规则。响应式导航将菜单的显示状态交给类名控制，应用需要自行处理点击行为。

移动端点击菜单按钮时，同时切换按钮和菜单区域的 `is-active` 类，并同步按钮的 `aria-expanded`。

如果只给按钮切换状态，图标可能已经变化，菜单却仍处于隐藏状态。还要保证键盘能操作按钮。

[用具体任务验证](03-css/README.md#try-f0410)

</details>

<a id="quiz-04"></a>

## [04　一次数据变更，三种动效实现](04-motion/README.md)

**11**　为什么把位移动画改用 transform 后仍需要录制性能数据？

<details>
<summary>展开核对</summary>

**[前端动画（Web Animation）](04-motion/README.md#learn-f0501)**　动画在一段时间内改变元素的可表现属性，用时长、缓动和起止状态表达变化。应避免每一帧都触发昂贵的布局与绘制。

做卡片入场时，优先尝试 `transform` 与 `opacity`，在浏览器性能面板观察是否仍频繁布局或掉帧。

这些属性也不能保证流畅。复杂页面仍要实测，并为偏好减少动态效果的用户保留清晰的最终状态。

[用具体任务验证](04-motion/README.md#try-f0501)

</details>

**12**　侧栏动作从零时刻开始，示例文字将在第几秒出现？

<details>
<summary>展开核对</summary>

**[GSAP](04-motion/README.md#learn-f0502)**　GSAP 的时间线把多段补间动画放到同一个时间轴上，可以控制先后、重叠和标签，并对整段序列进行暂停、倒放或跳转。

让侧栏先滑入 0.4 秒，再用位置参数 `'-=0.1'` 让文字在侧栏动画结束前 0.1 秒开始淡入。

多个独立定时器较难保证变速或暂停后仍同步。若业务允许随时关闭，最好让整组动作共享控制。

[用具体任务验证](04-motion/README.md#try-f0502)

</details>

**13**　为什么删除通知时写了 exit，组件却仍会瞬间消失？

<details>
<summary>展开核对</summary>

**[Framer Motion（现称 Motion for React）](04-motion/README.md#learn-f0503)**　Motion for React 为组件声明进场、更新和离场动画。`AnimatePresence` 根据子元素的移除保留离场节点，直到 `exit` 动画完成。

删除一条通知时，给通知组件使用稳定的消息编号作为 `key`，使原通知淡出后再真正移出页面。

若动画管理组件也跟着条件一起被卸载，便无法继续管理离场。列表中还要避免用会变化的位置作标识。

[用具体任务验证](04-motion/README.md#try-f0503)

</details>

**14**　五张卡片每张动画长 200 毫秒，如何算出最后一张的结束时间？

<details>
<summary>展开核对</summary>

**[Anime.js](04-motion/README.md#learn-f0504)**　Anime.js 可以为一组目标分配不同的动画参数。`stagger()` 按目标顺序或空间关系计算错开的数值，适合逐项出现等效果。

给五张卡片配置 `delay: stagger(80)`，从零开始每张多等 80 毫秒，第五张在 320 毫秒时开始。

错开间隔与单次动画时长需要分别考虑。列表很长时，最后一项可能要等很久才可见。

[用具体任务验证](04-motion/README.md#try-f0504)

</details>

<a id="quiz-05"></a>

## [05　同一张销量表，分别用 D3、Chart.js 和 ECharts 更新](05-charts/README.md)

**15**　图表肉眼清楚，为什么还值得提供文字摘要或数据表？

<details>
<summary>展开核对</summary>

**[前端图表库（Charting Libraries）](05-charts/README.md#learn-f0505)**　图表库把数据映射为长度、位置、颜色等图形属性，并处理坐标轴和交互。先确定读者要比较什么，再选图形和展示方式。

比较三家门店的单量可用共用零基线的条形图，查看每天变化可用按日期排列的折线图。

画在 Canvas 上的像素缺少可直接读取的数据语义。应提供可访问的名称、摘要和必要的数据表。

[用具体任务验证](05-charts/README.md#try-f0505)

</details>

**16**　榜单排序会变化，为什么应用唯一编号而非数组下标匹配图形？

<details>
<summary>展开核对</summary>

**[D3.js（D3）](05-charts/README.md#learn-f0506)**　D3 提供选择、数据绑定和比例尺等基础工具。数据连接按键匹配数据与元素，可分别处理新增、更新和移除。

将 `selection.data(rows, d => d.id).join('rect')` 用于条形图，门店顺序变化后，原条形仍能对应同一个编号。

省略键函数时默认按位置匹配。重新排序后，原位置可能已经属于另一家门店，过渡动画就容易传错信息。

[用具体任务验证](05-charts/README.md#try-f0506)

</details>

**17**　新增一天后折线的日期不对，应对照检查哪两组数据？

<details>
<summary>展开核对</summary>

**[Chart.js](05-charts/README.md#learn-f0507)**　Chart.js 根据图表类型、标签、数据集和配置在 Canvas 上绘图，适合常见的折线、柱状等统计图。

给折线图的标签追加日期，给对应数据集追加当天销量，再调用 `chart.update()`，折线便可延伸到新日期。

若只更新一边，标签和数据点可能错位。替换整份配置前也要留意旧配置中需要保留的选项。

[用具体任务验证](05-charts/README.md#try-f0507)

</details>

**18**　接口已经不再返回某组数据，为什么图表上还可能留下旧系列？

<details>
<summary>展开核对</summary>

**[ECharts（Apache ECharts）](05-charts/README.md#learn-f0508)**　Apache ECharts 通过选项对象描述坐标轴、系列和交互。用 `setOption` 更新同一图表实例时，可以合并配置并表现数据变化。

首次加载时先设置销量系列的名称，取回数据后按同一系列名称传入新值，图表会更新对应的柱形。

默认合并可能保留未再次指定的旧系列。系列会增删时，应使用稳定标识并明确替换范围。

[用具体任务验证](05-charts/README.md#try-f0508)

</details>
