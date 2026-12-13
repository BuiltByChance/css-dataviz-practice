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
