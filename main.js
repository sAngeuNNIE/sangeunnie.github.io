/* Receipts */
const R=KO?[
 {h:'퍼포먼스 광고',s:'Meta 구매 캠페인, 2025.11~12',l:[['구매 캠페인 비중','72% → 83%'],['CPC','41% 감소'],['계획 대비 집행액','오차 1% 이내'],['기여 기준','Meta']],t:'ROAS',v:'1,910%'},
 {h:'이메일(EDM)',s:'11건, 2026.11.06~12.15',l:[['2026년 5월 이후 발송','40건 이상'],['배너·레이아웃','직접 제작'],['최저 오픈율','28%'],['최고 오픈율','39%']],t:'오픈율',v:'28–39%'},
 {h:'자사몰',s:'cuckooaustralia.com.au',l:[['카테고리','8개'],['추천 퀴즈 질문','6개'],['제품 정보 대조','전부'],['비교표·FAQ','포함']],t:'개편 페이지',v:'11개'},
 {h:'학생 단체',s:'AIESEC in Macquarie',l:[['캠페인','GeoGuessr'],['역할','브랜드·마케팅'],['기간','2024.07~2025.02']],t:'행사 참여',v:'+68%'}]:[
 {h:'Paid social',s:'Meta purchase campaigns, Nov to Dec 2025',l:[['Purchase share of spend','72% to 83%'],['Cost per click','Down 41%'],['Spend against plan','Within 1%'],['Attribution','Meta']],t:'Return',v:'19.1x'},
 {h:'Email (EDM)',s:'11 campaigns, 6 Nov to 15 Dec 2026',l:[['Sent since May 2026','40+'],['Banners and layout','In-house'],['Lowest open rate','28%'],['Highest open rate','39%']],t:'Opened',v:'28–39%'},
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

/* Spend tiles: 1 in, 19.1 back */
{const box=$('#tiles');for(let i=0;i<21;i++){const t=document.createElement('div');t.className='tile'+(i===0?' in':i===20?' part':'');t.style.setProperty('--i',i);box.append(t)}
 const sp=$('#spend'),draw=()=>{const v=+sp.value;$('#spendOut').textContent='$'+v;$('#backOut').textContent='$'+Math.round(v*19.1).toLocaleString('en-AU');
  sp.style.setProperty('--p',(v-1)/99*100+'%');box.querySelectorAll('.tile:not(.part)').forEach(t=>t.textContent='$'+v)};
 sp.oninput=draw;draw();seen(box,.25);}

/* Shop window: a normal sideways scroller, posters swing as it moves */
{const pin=$('.pin'),figs=$$('#rail figure');let last=0,ang=0,vel=0,raf=0;
 const swing=()=>{vel+=(-ang)*.07;vel*=.9;ang+=vel;figs.forEach((f,i)=>f.style.transform='rotate('+(ang*(i%2?.8:1)).toFixed(2)+'deg)');
  raf=Math.abs(ang)+Math.abs(vel)>.03?requestAnimationFrame(swing):0};
 pin.addEventListener('scroll',()=>{const d=pin.scrollLeft-last;last=pin.scrollLeft;if(calm||!d)return;vel=Math.max(-.7,Math.min(.7,vel+d*.004));if(!raf)raf=requestAnimationFrame(swing)},{passive:true});
 $$('.railnav button').forEach(b=>b.onclick=()=>pin.scrollBy({left:b.dataset.d*(figs[0].offsetWidth+40),behavior:calm?'auto':'smooth'}));}

/* Product image deck */
{const im=$$('#deck img').reverse();let o=im.map((_,i)=>i),lock=false;const put=()=>o.forEach((k,p)=>im[k].dataset.p=p);put();
 $('.deck-btn').onclick=()=>{if(lock)return;lock=true;const f=im[o[0]];f.classList.add('off');setTimeout(()=>{o.push(o.shift());put();f.classList.remove('off');lock=false},calm?0:330)};}

/* 100 envelopes, opened ones spread evenly */
{const box=$('#inbox'),pos=[...Array(100).keys()].sort((a,b)=>(a*37%101)-(b*37%101)),kind={};pos.slice(0,28).forEach(k=>kind[k]='o');pos.slice(28,39).forEach(k=>kind[k]='h');
 let n=0,h='';for(let i=0;i<100;i++){const k=kind[i];h+='<svg class="env '+(k||'')+'" viewBox="0 0 40 28" style="--i:'+(k?n++:0)+'">'+(k==='o'?'<rect class="l" x="6" y="4" width="28" height="18"/>':'')+'<rect class="b" x="1" y="1" width="38" height="26"/><path class="f" d="M1 2h38L20 17z"/></svg>'}
 box.innerHTML=h;seen(box,.35);}

/* Stamp card */
{const b=$('#stamps'),m=$('#stampMsg');for(let i=1;i<11;i++){const s=document.createElement('button');s.type='button';s.className='st';s.textContent=i;s.setAttribute('aria-pressed','false');s.setAttribute('aria-label',KO?i+'번 문제':'Question '+i);
  s.onclick=()=>{s.setAttribute('aria-pressed',s.getAttribute('aria-pressed')!=='true');const n=b.querySelectorAll('[aria-pressed=true]').length;
   m.textContent=KO?(n===10?'오늘 열 문제 끝. 내일 봐요.':n?'10개 중 '+n+'개 찍음':'동그라미를 눌러 도장을 찍어 보세요'):n===10?'All ten. See you tomorrow.':n?n+' of 10 stamped':'Tap a circle to stamp it';$('#done').classList.toggle('on',n===10)};b.append(s)}}
