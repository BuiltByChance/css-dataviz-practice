# Framer Motion（Motion for React）如何让组件在消失前动完

[专题首页](../README.md)　·　[从头学](README.md)　·　[配套实作](../practice/04-motion/README.md)　·　[独立练习](../practice/04-motion/README.md#try-f0503)

**第一次读代码**　[基础课](basics/README.md)　·　[术语和符号](basics/symbols.md)　·　[JSX 花括号、组件属性和点击函数](basics/jsx.md)　·　[函数、参数、返回值、箭头与回调](basics/functions.md)　·　[对象、数组、循环、解构、map 与展开](basics/js-data.md)

**需要时回看**　[前端动画](web-animation.md)　·　[React](https://github.com/BuiltByChance/ui-frameworks-practice/blob/main/learn/react.md)

一个详情区可以展开、收起。当用户按「收起」，React 下一次就不再返回那块内容。如果对应元素已经被移走，还能再给它半秒淡出吗？这正是离场动画要处理的时序问题。

本章使用现在的 Motion for React，安装的包是 motion，从 `motion/react` 引入相关功能。旧教程中常见 Framer Motion 名称。先核对项目中实际的安装版本，不要把两个包的导入行混放。

## 用条件控制一块能展开的内容

在 `practice/04-motion` 的练习副本执行 `npm install`，保持原始 index.html 使用 main.jsx。将 main.jsx 换成下面内容。用 Node.js 24 运行 `npm run dev`，访问 `http://127.0.0.1:8364/`。

```jsx
import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';

function App() {
  const [open, setOpen] = useState(false);
  const reduce = useReducedMotion();

  return (
    <main>
      <button aria-expanded={open} onClick={() => setOpen(v => !v)}>
        {open ? '收起' : '展开'}
      </button>
      <AnimatePresence>
        {open && (
          <motion.p
            key="report"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            transition={{ duration: reduce ? 0 : 0.5 }}
          >
            已售 80 本，目标 100 本
          </motion.p>
        )}
      </AnimatePresence>
    </main>
  );
}

createRoot(document.querySelector('#app')).render(<App />);
```

`open` 只保存应该打开还是关闭。`v => !v` 接收前一个真假值，取反。`open && (…)` 在左边为真时才取右边那段组件，假时这里不显示内容。`aria-expanded` 让按钮说明其控制区域此刻是否展开。

## 把 motion.p 当作有三组位置的段落

`motion.p` 是可以接收动画属性的段落组件，最后呈现为网页里的 p。每组双花括号中，外层表示 JSX 里交入 JavaScript 的值，内层是对象。`y: 12` 表示相对于正常位置向下偏移 12 像素，`opacity: 0` 是不可见。

| 属性 | 发生时刻 | 当前这一组数字表达什么 |
| --- | --- | --- |
| initial | 刚加入时 | 下面 12 像素处，透明 |
| animate | 想达到的状态 | 回到原位，清晰可见 |
| exit | 被要求离开时 | 再向下移 12 像素并淡出 |
| transition | 控制变化过程 | 正常用 0.5 秒，偏好减少动效时直接完成 |

`key="report"` 给这一项一个稳定身份。AnimatePresence 比较前后两次子项，发现原先那一项不再出现时，可以让它暂时保留，等 exit 完成再移走。它自己要继续存在，才能观察里面的子项离开。

## 用开发者工具验证离场

把时长改成 2 秒，确认当前浏览器没有模拟减少动效。点展开并等到文字清晰。打开 Elements 找到 p。按收起，按钮文案先回到「展开」，p 短暂保留，逐渐透明，随后节点才消失。恢复时长。

临时去掉 AnimatePresence 的开始和结束标签，保留内部的条件表达式。再次按收起，元素直接从页面移除。组件上虽然有 exit，却没有外层负责延长它在页面上的时间。改回后可以再验证一次。

## 如果只是长度变化

配套项目的目标条一直在页面上，数据改变后只需要给它一个新终点。`initial={false}` 让初次显示直接使用目标值。`animate={{ scaleX: ratio }}` 在 ratio 从 0.2 变成 0.8 时向新长度过渡。无需每次销毁旧条，也不用手动写定时器。将增加后的数值独立写在 output，偏好减少动态效果的用户也能获得同样的信息。

<details>
<summary>判断　如果把整个 AnimatePresence 也包在 open 条件里面，会怎样？</summary>

open 变成假时，负责等待的外层和内容一起消失，退出过程就无法由这个外层完成。保持 AnimatePresence 常驻，只让里面带 key 的子项根据条件进出。若是同一块内容只想切换颜色，保留它的身份，改变 animate 目标即可。

</details>

[React 动画属性](https://motion.dev/docs/react-animation)　·　[减少动态效果](https://motion.dev/docs/react-use-reduced-motion)

## 换个情况，自己判断

用 Motion for React 做详情区淡出。收起时连同 AnimatePresence 本身也一起从父组件移走，为什么常看不到退出过程？

- **A**　协调离场的外层也被父组件一起移走了
- **B**　只需把 exit 的持续时间设得更长
- **C**　所有 React 组件都只能做入场动画

<details>
<summary>选好了，再看每种说法的理由</summary>

**选 A。** 让 AnimatePresence 保持挂载，在其内部有条件地移除有稳定 key、声明了 exit 的子元素。

**如果你选了 B**　协调离场的组件本身已经被移除，再长的时间也没有地方等它结束。

**如果你选了 C**　只要保留适当的退出管理和元素身份，移除前也可以先完成过渡。

</details>

---

**继续动手**　[一次数据变更，三种动效实现](../practice/04-motion/README.md)　·　[独立完成一道变式](../practice/04-motion/README.md#try-f0503)

**原始资料**　[motion.dev](https://motion.dev/docs/react-animate-presence)

[← GSAP](gsap.md)　·　[专题目录](README.md)　·　[Anime.js →](animejs.md)
