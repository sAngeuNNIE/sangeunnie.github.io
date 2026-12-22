const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;

const KO=document.documentElement.lang==='ko';

/* Stretchy type: letters widen near the pointer, plus one wave on load */
$$('.flex-type').forEach(h=>{
  const ls=[];
  h.querySelectorAll('.ln').forEach(l=>{const t=l.textContent;l.textContent='';l.setAttribute('aria-hidden','true');
    [...t].forEach(c=>{const i=document.createElement('i');i.textContent=c===' '?'\u00a0':c;l.append(i);ls.push({el:i,w:84,t:84})})});
  if(calm)return;
  let raf=0;
  const step=()=>{let live=false;ls.forEach(o=>{const d=o.t-o.w;if(Math.abs(d)>.15){o.w+=d*.16;live=true}else o.w=o.t;o.el.style.setProperty('--w',o.w.toFixed(1))});raf=live?requestAnimationFrame(step):0};
  const go=()=>{if(!raf)raf=requestAnimationFrame(step)};
  const rest=()=>{ls.forEach(o=>o.t=84);go()};
  if(matchMedia('(hover:hover)').matches){
    h.addEventListener('pointermove',e=>{const R=h.offsetHeight/h.children.length;
      ls.forEach(o=>{const b=o.el.getBoundingClientRect(),dx=(e.clientX-b.left-b.width/2)/(R*1.15),dy=(e.clientY-b.top-b.height/2)/(R*.8);o.t=70+55*Math.exp(-(dx*dx+dy*dy))});go()});
    h.addEventListener('pointerleave',rest);
  }
  const wave=()=>{ls.forEach((o,i)=>{setTimeout(()=>{o.t=118;go()},i*45);setTimeout(()=>{o.t=84;go()},i*45+260)})};
  new IntersectionObserver((es,ob)=>es.forEach(e=>{if(e.isIntersecting){ob.disconnect();wave()}}),{threshold:.4}).observe(h);
});

/* Start a sequence the first time it is seen */
const seen=(el,th)=>new IntersectionObserver((es,ob)=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('on');ob.disconnect()}}),{threshold:th}).observe(el);

/* Work menu */
{const b=$('#workBtn'),p=$('#workMenu');
 const set=o=>{b.setAttribute('aria-expanded',o);p.hidden=!o};
 b.onclick=()=>set(p.hidden);
 p.addEventListener('click',e=>{if(e.target.closest('a'))set(false)});
 document.addEventListener('click',e=>{if(!p.hidden&&!e.target.closest('.work'))set(false)});
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!p.hidden){set(false);b.focus()}});
 p.addEventListener('focusout',e=>{if(e.relatedTarget&&!e.relatedTarget.closest('.work'))set(false)});}

$('#copy').onclick=async e=>{const b=e.currentTarget;try{await navigator.clipboard.writeText('leese4231@gmail.com');b.textContent=KO?'복사했습니다':'Email copied'}catch{b.textContent='leese4231@gmail.com'}setTimeout(()=>b.textContent=KO?'이메일 주소 복사':'Copy email',2200)};
