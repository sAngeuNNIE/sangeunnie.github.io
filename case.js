/* Paid ads: 100 coins, 72 or 83 on purchase campaigns */
if($('#coins')){const box=$('#coins'),bs=$$('.flip button');
 for(let i=0;i<100;i++){const c=document.createElement('span');c.className='coin'+(i<72?'':' off');c.textContent='$';c.style.setProperty('--i',i>=72&&i<83?i-72:0);box.append(c)}
 const set=n=>{[...box.children].forEach((c,i)=>c.classList.toggle('off',i>=n));$('#mixN').textContent=n+'%';bs.forEach(b=>b.setAttribute('aria-pressed',+b.dataset.n===n))};
 bs.forEach(b=>b.onclick=()=>set(+b.dataset.n));
 new IntersectionObserver((es,ob)=>es.forEach(e=>{if(e.isIntersecting){ob.disconnect();setTimeout(()=>set(83),700)}}),{threshold:.6}).observe(box);}

/* EDM: each phone nudges once to show that it scrolls */
$$('.screen[tabindex]').forEach(s=>{if(calm)return;let live=true;const stop=()=>live=false;
 ['wheel','pointerdown','touchstart','keydown'].forEach(n=>s.addEventListener(n,stop,{passive:true}));
 new IntersectionObserver((es,ob)=>es.forEach(e=>{if(!e.isIntersecting)return;ob.disconnect();const t0=performance.now()+500;
  const f=t=>{if(!live)return;const p=(t-t0)/3200;if(p>=1){s.scrollTop=0;return}if(p>0)s.scrollTop=(1-Math.cos(p*2*Math.PI))/2*420;requestAnimationFrame(f)};requestAnimationFrame(f)}),{threshold:.6}).observe(s)});
if($('#rows'))seen($('#rows'),.2);

/* Online store: both pages move by the same distance */
if($('#race')&&!calm&&innerWidth>900){const s=$('#race'),A=$('#laneA'),B=$('#laneB'),a=A.querySelector('img'),b=B.querySelector('img'),end=A.querySelector('.end'),li=$$('#asks li'),sc=$('#score');
 const draw=()=>{const r=s.getBoundingClientRect(),t=Math.min(1,Math.max(0,(60-r.top)/(r.height-innerHeight+60)));
  const p=Math.min(1,t/.94),bm=Math.max(0,b.offsetHeight-B.clientHeight),am=Math.max(0,a.offsetHeight-A.clientHeight),y=p*bm;
  b.style.transform='translateY('+-y+'px)';a.style.transform='translateY('+-Math.min(y,am)+'px)';end.classList.toggle('on',y>am+20);
  const reach=(y+B.clientHeight*.6)/b.offsetHeight;let n=0,o=0;
  li.forEach(l=>{const k=reach>=+l.dataset.at||p>.99;l.classList.toggle('yes',k);if(k){n++;o+=+l.dataset.old}});
  const h=KO?'개편한 페이지에서 <b>'+n+'</b>개, 기본 구성에서 <b>'+o+'</b>개 답변':'<b>'+n+'</b> answered on the rebuilt page, <b>'+o+'</b> on the standard one';if(sc.innerHTML!==h)sc.innerHTML=h};
 addEventListener('scroll',draw,{passive:true});addEventListener('resize',draw);addEventListener('load',draw);draw();
}else if($('#race')){$$('#asks li').forEach(l=>l.classList.add('yes'));$('#score').textContent=KO?'여섯 가지 질문에 개편한 페이지는 모두, 기본 구성은 두 가지만 답합니다.':'The rebuilt page answers all six. The standard one answers two.'}

/* App tour: the phone follows the text */
if($('#stops')){const li=$$('#stops li'),im=$$('#shots img');let cur=-1;
 const go=()=>{const m=innerHeight*.52;let k=0;li.forEach((l,i)=>{if(l.getBoundingClientRect().top<m)k=i});if(k===cur)return;cur=k;
  li.forEach((l,i)=>l.classList.toggle('on',i===k));im.forEach((g,i)=>{g.classList.toggle('on',i===k);g.classList.toggle('past',i<k)})};
 addEventListener('scroll',go,{passive:true});go();}
