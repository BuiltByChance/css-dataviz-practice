import React,{useLayoutEffect,useRef,useState} from 'react';
import {createRoot} from 'react-dom/client';
import {gsap} from 'gsap';
import {motion,useReducedMotion} from 'motion/react';
import {animate} from 'animejs';
import './style.css';

function App(){
  const [value,setValue]=useState(20);
  const gs=useRef(null);
  const anime=useRef(null);
  const reduced=useReducedMotion();
  const ratio=value/100;
  useLayoutEffect(()=>{
    const a=gsap.to(gs.current,{scaleX:ratio,duration:reduced?0:.45,ease:'power2.out'});
    const b=animate(anime.current,{scaleX:ratio,duration:reduced?0:450,ease:'outCubic'});
    return ()=>{a.kill();b.pause()};
  },[ratio,reduced]);
  return <main>
    <h1>周目标</h1>
    <output aria-live="polite">完成 {value}%</output>
    <button onClick={()=>setValue(n=>n===20?80:20)}>切换数据</button>
    <p>GSAP</p><div className="track"><div ref={gs}/></div>
    <p>Motion for React</p><div className="track"><motion.div initial={false}
      animate={{scaleX:ratio}} transition={{duration:reduced?0:.45,ease:'easeOut'}}/></div>
    <p>Anime.js</p><div className="track"><div ref={anime}/></div>
  </main>;
}
createRoot(document.querySelector('#app')).render(<App/>);
