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
