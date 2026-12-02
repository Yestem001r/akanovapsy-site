(()=>{
  const $=id=>document.getElementById(id);
  const menu=$('menu'),wa=$('wa');
  $('burger').addEventListener('click',()=>menu.classList.toggle('open'));
  menu.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>menu.classList.remove('open')));
  const onS=()=>{if(wa)wa.classList.toggle('show',scrollY>400)};
  addEventListener('scroll',onS,{passive:true});onS();
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12,rootMargin:'0px 0px -40px 0px'});
  document.querySelectorAll('.rv').forEach(el=>io.observe(el));
  const fmt=n=>n.toLocaleString('ru-RU').replace(/ /g,' ');
  const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const co=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;co.unobserve(e.target);if(reduce)return;const el=e.target,to=+el.dataset.count,suf=el.dataset.suf||'';const t0=performance.now(),d=1400;const step=t=>{const p=Math.min(1,(t-t0)/d);el.textContent=fmt(Math.round(to*(1-Math.pow(1-p,3))))+suf;if(p<1)requestAnimationFrame(step)};requestAnimationFrame(step)}),{threshold:.5});
  document.querySelectorAll('[data-count]').forEach(el=>co.observe(el));
  const mq=$('mq');if(mq)mq.innerHTML+=mq.innerHTML;
  const rt=$('rt');
  if(rt){$('rn').onclick=()=>rt.scrollBy({left:356,behavior:'smooth'});$('rp').onclick=()=>rt.scrollBy({left:-356,behavior:'smooth'});}
})();
