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
