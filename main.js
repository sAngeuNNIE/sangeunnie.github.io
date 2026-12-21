const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;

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

/* Receipts */
const R=[
 {h:'Paid social',s:'Meta purchase campaigns, Nov to Dec 2025',l:[['Purchase share of spend','72% to 83%'],['Cost per click','Down 41%'],['Spend against plan','Within 1%'],['Purchase value','As attributed by Meta']],t:'Return',v:'19.1x'},
 {h:'Email',s:'Shopify Email, since May 2026',l:[['Campaigns sent','40+'],['Banners and layout','In-house'],['Typical low','29%'],['Typical high','34%']],t:'Opened',v:'29–34%'},
 {h:'Online store',s:'cuckooaustralia.com.au',l:[['Categories covered','8'],['Questions in the finder','6'],['Claims checked','Every one'],['Comparisons and FAQs','Included']],t:'Pages rebuilt',v:'11'},
 {h:'Student community',s:'AIESEC in Macquarie',l:[['Campaign','GeoGuessr'],['Role','Brand and marketing'],['Period','Jul 2024 to Feb 2025']],t:'Participation',v:'+68%'}];
let ri=0,rc=$('#receipt');
function fill(el,d){
  el.innerHTML='<h3></h3><p class="sub"></p><dl></dl><p class="tot"><span></span><b></b></p><div class="bar" aria-hidden="true"></div>';
  el.querySelector('h3').textContent=d.h;el.querySelector('.sub').textContent=d.s;
  const dl=el.querySelector('dl');
  d.l.forEach(([a,b])=>{const w=document.createElement('div'),x=document.createElement('dt'),y=document.createElement('dd');x.textContent=a;y.textContent=b;w.append(x,y);dl.append(w)});
  el.querySelector('.tot span').textContent=d.t;el.querySelector('.tot b').textContent=d.v;
}
function print(){rc.style.cssText='';rc.classList.remove('print');void rc.offsetWidth;rc.classList.add('print')}
let busy=false;
function tear(){
  if(busy)return;busy=true;
  const g=rc.cloneNode(true);g.removeAttribute('id');g.removeAttribute('aria-live');g.setAttribute('aria-hidden','true');g.className='receipt gone';
  rc.parentNode.append(g);
  ri=(ri+1)%R.length;fill(rc,R[ri]);print();
  setTimeout(()=>{g.remove();busy=false},calm?50:900);
}
fill(rc,R[0]);print();
$('#tear').onclick=tear;
{let y0=null,x0=0,dy=0;
 rc.addEventListener('pointerdown',e=>{if(e.button)return;y0=e.clientY;x0=e.clientX;dy=0;rc.classList.remove('print');rc.setPointerCapture(e.pointerId)});
 rc.addEventListener('pointermove',e=>{if(y0===null)return;dy=Math.max(0,e.clientY-y0);
   rc.style.setProperty('--ty',(dy*.45)+'px');rc.style.setProperty('--r',Math.max(-9,Math.min(9,(x0-e.clientX)/22))+'deg');
   if(dy>120){y0=null;tear()}});
 const up=()=>{if(y0===null)return;y0=null;rc.style.transition='transform .4s cubic-bezier(.2,1.8,.4,1)';rc.style.setProperty('--ty','0px');rc.style.setProperty('--r','0deg');setTimeout(()=>rc.style.transition='',420)};
 rc.addEventListener('pointerup',up);rc.addEventListener('pointercancel',up);}

/* Start a sequence the first time it is seen */
const seen=(el,th)=>new IntersectionObserver((es,ob)=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('on');ob.disconnect()}}),{threshold:th}).observe(el);

/* Spend tiles: 1 in, 19.1 back */
{const box=$('#tiles');for(let i=0;i<21;i++){const t=document.createElement('div');t.className='tile'+(i===0?' in':i===20?' part':'');t.style.setProperty('--i',i);box.append(t)}
 const sp=$('#spend'),draw=()=>{const v=+sp.value;$('#spendOut').textContent='$'+v;$('#backOut').textContent='$'+Math.round(v*19.1).toLocaleString('en-AU');
  sp.style.setProperty('--p',(v-1)/99*100+'%');box.querySelectorAll('.tile:not(.part)').forEach(t=>t.textContent='$'+v)};
 sp.oninput=draw;draw();seen(box,.25);}

/* Shop window: vertical scroll moves the rail, posters swing with speed */
{const s=$('#window'),rail=$('#rail'),figs=$$('#rail figure');let dist=0,last=0,ang=0,vel=0,raf=0;
 const size=()=>{const on=innerWidth>900&&innerHeight>560&&!calm;s.classList.toggle('fixed',on);
  if(on){dist=Math.max(0,rail.scrollWidth-innerWidth);s.style.height=dist+innerHeight+'px'}else{dist=0;s.style.height='';rail.style.transform='';figs.forEach(f=>f.style.transform='')}move()};
 const swing=()=>{vel+=(-ang)*.07;vel*=.9;ang+=vel;figs.forEach((f,i)=>f.style.transform='rotate('+(ang*(i%2?.8:1)).toFixed(2)+'deg)');
  raf=Math.abs(ang)+Math.abs(vel)>.03?requestAnimationFrame(swing):0};
 const move=()=>{if(!dist)return;const y=Math.min(dist,Math.max(0,-s.getBoundingClientRect().top+60));rail.style.transform='translate3d('+-y+'px,0,0)';
  const d=y-last;last=y;if(d){vel=Math.max(-.7,Math.min(.7,vel+d*.004));if(!raf)raf=requestAnimationFrame(swing)}};
 addEventListener('scroll',move,{passive:true});addEventListener('resize',size);addEventListener('load',size);size();
 if(document.fonts)document.fonts.ready.then(size);}

/* Product image deck */
{const im=$$('#deck img').reverse();let o=im.map((_,i)=>i),lock=false;const put=()=>o.forEach((k,p)=>im[k].dataset.p=p);put();
 $('.deck-btn').onclick=()=>{if(lock)return;lock=true;const f=im[o[0]];f.classList.add('off');setTimeout(()=>{o.push(o.shift());put();f.classList.remove('off');lock=false},calm?0:330)};}

/* 100 envelopes, opened ones spread evenly */
{const box=$('#inbox'),pos=[...Array(100).keys()].sort((a,b)=>(a*37%101)-(b*37%101)),kind={};pos.slice(0,29).forEach(k=>kind[k]='o');pos.slice(29,34).forEach(k=>kind[k]='h');
 let n=0,h='';for(let i=0;i<100;i++){const k=kind[i];h+='<svg class="env '+(k||'')+'" viewBox="0 0 40 28" style="--i:'+(k?n++:0)+'">'+(k==='o'?'<rect class="l" x="6" y="4" width="28" height="18"/>':'')+'<rect class="b" x="1" y="1" width="38" height="26"/><path class="f" d="M1 2h38L20 17z"/></svg>'}
 box.innerHTML=h;seen(box,.35);}

/* Stamp card */
{const b=$('#stamps'),m=$('#stampMsg');for(let i=1;i<11;i++){const s=document.createElement('button');s.type='button';s.className='st';s.textContent=i;s.setAttribute('aria-pressed','false');s.setAttribute('aria-label','Question '+i);
  s.onclick=()=>{s.setAttribute('aria-pressed',s.getAttribute('aria-pressed')!=='true');const n=b.querySelectorAll('[aria-pressed=true]').length;
   m.textContent=n===10?'All ten. See you tomorrow.':n?n+' of 10 stamped':'Tap a circle to stamp it';$('#done').classList.toggle('on',n===10)};b.append(s)}}

$('#copy').onclick=async e=>{const b=e.currentTarget;try{await navigator.clipboard.writeText('leese4231@gmail.com');b.textContent='Email copied'}catch{b.textContent='leese4231@gmail.com'}setTimeout(()=>b.textContent='Copy email',2200)};
