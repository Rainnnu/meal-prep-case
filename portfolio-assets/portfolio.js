(() => {
 const eggs=document.getElementById('demo-eggs'), soup=document.getElementById('demo-soup');
 function update(){const rows=[];if(eggs.checked)rows.push(['周六午餐 · 番茄炒蛋',2]);if(soup.checked)rows.push(['周日午餐 · 番茄汤',1]);document.getElementById('demo-name').textContent=rows.length?'番茄':'暂无待采购食材';document.getElementById('demo-amount').textContent=rows.length?rows.reduce((n,r)=>n+r[1],0)+' 个':'';const container=document.getElementById('demo-sources');container.replaceChildren();rows.forEach(([name,amount])=>{const p=document.createElement('p'),span=document.createElement('span');p.textContent=name;span.textContent=amount+' 个';p.append(span);container.append(p)});document.getElementById('demo-caption').textContent=rows.length?`合并展示，保留 ${rows.length} 个来源`:'两个来源均已移除，清单为空'}
 eggs.addEventListener('change',update);soup.addEventListener('change',update);
 const frame=document.getElementById('flow-frame'),slider=document.getElementById('flow-time'),buttons=[...document.querySelectorAll('[data-time]')];
 // file:// 文档使用不透明消息来源；本地浏览器可能将 location.origin 暴露为 file://。
 // HTTP 仍指定准确来源；子页面始终校验发送窗口是 parent。
 function seek(){const t=Number(slider.value);frame.contentWindow.postMessage({type:'zhaozuo-seek',time:t},location.protocol==='file:'?'*':location.origin);buttons.forEach((b,i)=>b.setAttribute('aria-pressed',String(Math.min(3,Math.floor(t/4))===i)))}
 slider.addEventListener('input',seek);buttons.forEach(b=>b.addEventListener('click',()=>{slider.value=b.dataset.time;seek()}));frame.addEventListener('load',seek);
 if('IntersectionObserver'in window){const links=[...document.querySelectorAll('.topbar nav a')];const observer=new IntersectionObserver(entries=>{entries.forEach(e=>{if(e.isIntersecting)links.forEach(a=>{if(a.hash==='#'+e.target.id)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')})})},{rootMargin:'-15% 0px -65% 0px'});links.forEach(a=>observer.observe(document.querySelector(a.hash)))}
})();
