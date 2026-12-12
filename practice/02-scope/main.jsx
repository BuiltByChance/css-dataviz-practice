import React,{useState} from 'react';
import {createRoot} from 'react-dom/client';
import styled from 'styled-components';
import stock from './Stock.module.css';
import price from './Price.module.css';
const Tag=styled.span`
  color: white;
  padding: .3rem .6rem;
  background: ${p=>p.$empty?'#993717':'#075e56'};
`;
function App(){
  const [empty,setEmpty]=useState(false);
  const text=empty?'售罄':'有货';
  return <main>
    <h1>库存与价格</h1>
    <p className={price.label}>12.50 元</p>
    <p className={empty?stock.empty:stock.label}>{text}</p>
    <Tag $empty={empty}>{text}</Tag>
    <button onClick={()=>setEmpty(v=>!v)}>切换库存</button>
  </main>;
}
createRoot(document.querySelector('#app')).render(<App/>);
