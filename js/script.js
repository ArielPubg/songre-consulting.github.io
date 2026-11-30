const $=s=>document.querySelector(s),B=document.body;

/* ===== INTERRUPTEUR : page « Réalisations » =====
   false = masquée (absente du menu, des flèches et du plan du site)
   true  = visible. Pour la réactiver : mettre true ici. */
const SITE={realisations:false};

let URLS=['index.html','a-propos.html','services.html','realisations.html','actualites.html','approche.html','convictions.html','faq.html','contact.html'];
const FILE=location.pathname.split('/').pop()||'index.html';
if(!SITE.realisations){
  URLS=URLS.filter(u=>u!=='realisations.html');
  if(FILE==='realisations.html')location.replace('index.html');
  document.querySelectorAll('a[href="realisations.html"]').forEach(a=>a.remove());
}
const cur=+B.dataset.page,ni=Math.max(0,URLS.indexOf(FILE)),N=URLS.length;let lock=false;
if(!SITE.realisations){
  const ar=document.querySelector('.arrows');
  if(ar)ar.innerHTML=(ni>0?'<a href="'+URLS[ni-1]+'" aria-label="Page précédente">←</a>':'')+(ni<N-1?'<a href="'+URLS[ni+1]+'" aria-label="Page suivante">→</a>':'');
  const ct=document.getElementById('count');if(ct)ct.innerHTML='<b>'+String(ni+1).padStart(2,'0')+'</b> / '+String(N).padStart(2,'0');
}

/* Navigation entre les pages */
function nav(u){if(lock||!u)return;lock=true;B.classList.add('leave');setTimeout(()=>location.href=u,130)}
function go(n){if(n>=0&&n<N)nav(URLS[n])}
addEventListener('pageshow',()=>{lock=false;B.classList.remove('leave')});
document.addEventListener('click',e=>{const a=e.target.closest('a[href]');if(!a||a.target||e.metaKey||e.ctrlKey)return;const h=a.getAttribute('href');if(/^(mailto:|tel:|#|https?:)/.test(h))return;e.preventDefault();nav(h)});
addEventListener('keydown',e=>{if(/^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName)||e.target.isContentEditable)return;if(['ArrowRight','PageDown'].includes(e.key))go(ni+1);if(['ArrowLeft','PageUp'].includes(e.key))go(ni-1)});
addEventListener('wheel',e=>{if(e.target.closest&&e.target.closest('textarea'))return;const s=$('.slide');if(s.scrollHeight>s.clientHeight+8){const top=s.scrollTop<=0,bot=s.scrollTop+s.clientHeight>=s.scrollHeight-4;if((e.deltaY>0&&!bot)||(e.deltaY<0&&!top))return}if(Math.abs(e.deltaY)>24)go(ni+(e.deltaY>0?1:-1))},{passive:true});
let t0;addEventListener('touchstart',e=>t0=e.touches[0]);
addEventListener('touchend',e=>{if(t0.target&&t0.target.closest&&t0.target.closest('input,textarea,select,.stage'))return;const dx=e.changedTouches[0].clientX-t0.clientX;const dy=e.changedTouches[0].clientY-t0.clientY;if(document.getElementById('drawer')?.classList.contains('open'))return;if(Math.abs(dx)>80&&Math.abs(dx)>Math.abs(dy)*1.8)go(ni+(dx<0?1:-1))});

/* Intro du personnage (page d'accueil uniquement, une fois par session) */
if($('#av')){
  const msg="Bonjour ! Bienvenue sur Songre Consulting";let ti,timers=[],seen=false;
  try{seen=sessionStorage.getItem('intro')==='1'}catch(e){}
  const type=()=>{const b=$('#bub');b.classList.add('show');let i=0;ti=setInterval(()=>{b.textContent=msg.slice(0,++i);if(i>=msg.length)clearInterval(ti)},48)};
  const dock=()=>{timers.forEach(clearTimeout);clearInterval(ti);try{sessionStorage.setItem('intro','1')}catch(e){}$('#bub').classList.remove('show');B.classList.add('docked');timers.push(setTimeout(()=>B.classList.add('ready'),500))};
  if(seen){B.classList.add('seen','docked');requestAnimationFrame(()=>B.classList.add('ready'))}
  else{timers.push(setTimeout(type,500),setTimeout(dock,3300));$('#skip').onclick=dock}
}else{requestAnimationFrame(()=>B.classList.add('ready'))}

/* Sô suit le curseur du regard */
if($('#look')){const lk=$('#look'),sv=$('#av svg');
  addEventListener('pointermove',e=>{const r=sv.getBoundingClientRect(),dx=(e.clientX-(r.left+r.width/2))/innerWidth,dy=(e.clientY-(r.top+r.height*.4))/innerHeight,cl=v=>Math.max(-1,Math.min(1,v));
    lk.style.transform=`translate(${cl(dx*2.4)*7}px,${cl(dy*2.4)*5}px)`})}

/* Fond high-tech en Canvas 2D : réseau de données + globe connecté à Ouagadougou.
   Placé dans les zones libres de chaque page, jamais derrière le texte. */
/* [x, y, taille] : x et y = position en fraction de l'écran (0 à 1) */
const Z=[[.2,.3,.5],[.84,.2,.34],[.875,.74,.25],[.86,.2,.34],[.86,.2,.34],[.25,.17,.27],[.44,.9,.15]];
const ZP={'index.html':0,'a-propos.html':1,'services.html':2,'realisations.html':1,'actualites.html':1,'approche.html':3,'convictions.html':4,'faq.html':5,'contact.html':6};
const ZM=[.62,.05,.085];                               /* mobile : petit joyau dans l’en-tête */
try{
const cv=$('#gl'),c=cv.getContext('2d');if(!c)throw 0;
const RM=matchMedia('(prefers-reduced-motion:reduce)').matches,D=Math.PI/180,TAU=Math.PI*2,MONO='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace';
let W=0,H=0,nodes=[],px=-999,py=-999,INKR,ACCR,MUTR,BGR,INK,ACC,MUT;
function readTheme(){const g=n=>getComputedStyle(document.documentElement).getPropertyValue(n).trim();INKR=g('--ink-rgb');ACCR=g('--acc-rgb');MUTR=g('--mut-rgb');BGR=g('--bg-rgb');INK=g('--ink');ACC=g('--acc');MUT=g('--mut')}
readTheme();addEventListener('themechange',()=>{readTheme();if(RM)frame()});

/* --- Réseau de points en arrière-plan --- */
function initNet(){const n=Math.round(Math.min(W<860?24:60,W*H/22000));nodes=Array.from({length:n},()=>({x:Math.random()*W,y:Math.random()*H,vx:(Math.random()-.5)*.25,vy:(Math.random()-.5)*.25}))}
function net(){c.lineWidth=1;
  for(const a of nodes){if(!RM){a.x+=a.vx;a.y+=a.vy}if(a.x<0||a.x>W)a.vx*=-1;if(a.y<0||a.y>H)a.vy*=-1}
  for(let i=0;i<nodes.length;i++){const a=nodes[i];
    for(let j=i+1;j<nodes.length;j++){const b=nodes[j],d=Math.hypot(a.x-b.x,a.y-b.y);
      if(d<150){c.strokeStyle=`rgba(${ACCR},${.16*(1-d/150)})`;c.beginPath();c.moveTo(a.x,a.y);c.lineTo(b.x,b.y);c.stroke()}}
    const dm=Math.hypot(a.x-px,a.y-py);
    if(dm<200){c.strokeStyle=`rgba(${INKR},${.22*(1-dm/200)})`;c.beginPath();c.moveTo(a.x,a.y);c.lineTo(px,py);c.stroke()}
    c.fillStyle=`rgba(${INKR},.25)`;c.fillRect(a.x-1,a.y-1,2,2)}}

/* --- Données du globe --- */
const vec=(la,lo)=>{la*=D;lo*=D;return[Math.cos(la)*Math.sin(lo),Math.sin(la),Math.cos(la)*Math.cos(lo)]};
const AF=[[-5.9,35.8],[-2,35.1],[3,36.8],[10,37.3],[11,35.5],[10,34],[11.5,33],[15,32.3],[20,32.2],[23,32.7],[25,31.6],[32,31.2],[32.5,30],[33.5,27.5],[35.5,24],[37,21],[38.5,18],[40,15.5],[43,12.5],[44,10.5],[51,11.8],[50.8,9.5],[48,5],[44,1.5],[41.5,-1.8],[39.5,-5],[39,-8],[40.5,-11],[40.5,-15],[37,-18],[35,-21],[35.5,-24],[32.8,-26],[32.5,-29],[30,-31.5],[27,-33.5],[22,-34.2],[18.5,-34.1],[18,-31],[15,-27],[14.5,-22],[12,-17],[13.5,-12],[12,-6],[9,-1],[9.5,3.8],[8.5,4.5],[5,5.8],[2,6.3],[-2,4.8],[-4.5,5.2],[-7.5,4.4],[-11,6.5],[-13.5,9],[-15,11],[-16.7,12.5],[-17.5,14.7],[-16,19],[-17,21],[-16,23.5],[-13,27.5],[-10,29.5],[-9.8,31],[-8.5,33.5],[-6.5,34.5]];
const MG=[[49.3,-12],[50.4,-15.5],[47.5,-25],[44,-24.5],[43.3,-22],[44.5,-16.5],[47,-14.8]];
const inP=(P,lo,la)=>{let r=false;for(let i=0,j=P.length-1;i<P.length;j=i++){const[xi,yi]=P[i],[xj,yj]=P[j];if((yi>la)!==(yj>la)&&lo<(xj-xi)*(la-yi)/(yj-yi)+xi)r=!r}return r};
const inAF=(lo,la)=>inP(AF,lo,la)||inP(MG,lo,la);
const AFD=[],OTH=[];
for(let la=-36,r=0;la<=38;la+=2.4,r++){const st=2.4/Math.max(.5,Math.cos(la*D));for(let lo=-18+(r%2?st/2:0);lo<=52;lo+=st)if(inAF(lo,la))AFD.push(vec(la,lo))}
for(let i=0,n=1500;i<n;i++){const y=1-2*(i+.5)/n,r=Math.sqrt(1-y*y),a=i*2.399963,x=r*Math.sin(a),z=r*Math.cos(a);
  if(!inAF(Math.atan2(x,z)/D,Math.asin(y)/D))OTH.push([x,y,z])}
const CT=[['OUAGADOUGOU',12.37,-1.52],['DAKAR',14.7,-17.5,0],['ABIDJAN',5.35,-4,0],['LAGOS',6.5,3.4,0],['CASABLANCA',33.6,-7.6],['CAIRO',30,31.2],['NAIROBI',-1.3,36.8],['KINSHASA',-4.3,15.3],['JOBURG',-26.2,28],['PARIS',48.9,2.35],['DUBAI',25.2,55.3]].map(a=>({n:a[0],v:vec(a[1],a[2]),lb:a[3]!==0}));
const OU=CT[0].v,ARC=CT.slice(1).map((c2,k)=>{const b=c2.v,w=Math.acos(Math.min(1,OU[0]*b[0]+OU[1]*b[1]+OU[2]*b[2])),lift=.08+.28*w/Math.PI,N=44,pts=[];
  for(let i=0;i<=N;i++){const t=i/N,s=Math.sin(w),k1=Math.sin((1-t)*w)/s,k2=Math.sin(t*w)/s,r=1+lift*Math.sin(Math.PI*t);pts.push([(OU[0]*k1+b[0]*k2)*r,(OU[1]*k1+b[1]*k2)*r,(OU[2]*k1+b[2]*k2)*r])}
  return{pts,ph:k*.137}});
const GRAT=[];
for(let la=-60;la<=60;la+=30){const L=[];for(let lo=0;lo<=360;lo+=6)L.push(vec(la,lo));GRAT.push(L)}
for(let lo=0;lo<180;lo+=30){const L=[];for(let la=-90;la<=90;la+=6)L.push(vec(la,lo));GRAT.push(L);const L2=[];for(let la=-90;la<=90;la+=6)L2.push(vec(la,lo+180));GRAT.push(L2)}

/* --- Projection / rendu du globe --- */
let cyw=1,syw=0,ct=1,st=0,gcx=0,gcy=0,gR=1;const o={x:0,y:0,z:0};
function pj(v){const x=v[0]*cyw-v[2]*syw,z0=v[0]*syw+v[2]*cyw;o.x=x;o.y=v[1]*ct-z0*st;o.z=v[1]*st+z0*ct}
const SX=s=>gcx+o.x*gR*s,SY=s=>gcy-o.y*gR*s;
function poly(L,s){let pen=false;for(const v of L){pj(v);if(o.z>0){pen?c.lineTo(SX(s),SY(s)):c.moveTo(SX(s),SY(s));pen=true}else pen=false}}

let spinT=0,spin=0,rip=1,smx=0,smy=0,mx=0,my=0;
function globe(t,cx,cy,R,al){
  gcx=cx;gcy=cy;gR=R;
  const yaw=(10+Math.sin(t*.25)*28)*D+spin+smx*.5,tl=.2+smy*.3+Math.sin(t*.3)*.03,full=R>=45,pxs=Math.max(1,R/90);
  cyw=Math.cos(yaw);syw=Math.sin(yaw);ct=Math.cos(tl);st=Math.sin(tl);
  c.save();c.globalAlpha=al;
  let g=c.createRadialGradient(cx,cy,R*.2,cx,cy,R*1.7);g.addColorStop(0,`rgba(${ACCR},.22)`);g.addColorStop(1,`rgba(${ACCR},0)`);
  c.fillStyle=g;c.beginPath();c.arc(cx,cy,R*1.7,0,TAU);c.fill();
  g=c.createRadialGradient(cx-R*.35,cy-R*.4,R*.05,cx,cy,R);g.addColorStop(0,`rgba(${ACCR},.20)`);g.addColorStop(1,`rgba(${BGR},.55)`);
  c.fillStyle=g;c.beginPath();c.arc(cx,cy,R,0,TAU);c.fill();c.strokeStyle=`rgba(${ACCR},.55)`;c.lineWidth=1.2;c.stroke();
  if(full){
    c.lineWidth=.8;c.strokeStyle=`rgba(${INKR},.09)`;c.beginPath();for(const L of GRAT)poly(L,1);c.stroke();
    const la=60*Math.sin(t*.5)*D,sy=Math.sin(la),sr=Math.cos(la),L=[];for(let lo=0;lo<=360;lo+=6)L.push([sr*Math.sin(lo*D),sy,sr*Math.cos(lo*D)]);
    c.lineWidth=1.3;c.strokeStyle=`rgba(${ACCR},.6)`;c.beginPath();poly(L,1);c.stroke()}
  c.fillStyle=INK;
  for(let q=0,sk=R<45?4:1;q<OTH.length;q+=sk){const v=OTH[q];pj(v);if(o.z>0){c.globalAlpha=al*(.08+.2*o.z);c.fillRect(SX(1)-pxs/2,SY(1)-pxs/2,pxs,pxs)}}
  c.fillStyle=ACC;
  for(let i=0,sk=R<45?2:1;i<AFD.length;i+=sk){pj(AFD[i]);if(o.z>0){c.globalAlpha=al*(.45+.55*o.z)*(.8+.2*Math.sin(t*2.2+i*1.7));c.fillRect(SX(1)-pxs*.8,SY(1)-pxs*.8,pxs*1.6,pxs*1.6)}}
  c.globalAlpha=al;
  if(full){
    c.lineWidth=1.1;c.strokeStyle=`rgba(${ACCR},.6)`;
    for(const A of ARC){let pen=false;c.beginPath();for(const v of A.pts){pj(v);if(o.z>-.05||o.x*o.x+o.y*o.y>1.02){pen?c.lineTo(SX(1),SY(1)):c.moveTo(SX(1),SY(1));pen=true}else pen=false}c.stroke();
      const i=Math.floor(((t*.18+A.ph)%1)*(A.pts.length-1));pj(A.pts[i]);
      if(o.z>-.05||o.x*o.x+o.y*o.y>1.02){c.fillStyle=`rgba(${ACCR},.3)`;c.beginPath();c.arc(SX(1),SY(1),pxs*3,0,TAU);c.fill();c.fillStyle=INK;c.beginPath();c.arc(SX(1),SY(1),pxs*1.3,0,TAU);c.fill()}}
    for(let i=1;i<CT.length;i++){pj(CT[i].v);if(o.z>0){const X=SX(1),Y=SY(1);c.fillStyle=INK;c.fillRect(X-1.5,Y-1.5,3,3);
      if(R>110&&CT[i].lb){c.font='500 9px '+MONO;c.textAlign='left';c.fillStyle=`rgba(${MUTR},.9)`;c.fillText(CT[i].n,X+6,Y+3)}}}}
  /* Ouagadougou */
  pj(OU);
  if(o.z>0){const X=SX(1),Y=SY(1),k=Math.max(.4,R/150);
    for(let i=0;i<3;i++){const p=(t*.5+i/3)%1;c.strokeStyle=`rgba(${ACCR},${.8*(1-p)})`;c.lineWidth=1.4;c.beginPath();c.arc(X,Y,(3+20*p)*k,0,TAU);c.stroke()}
    if(rip<1){c.strokeStyle=`rgba(${INKR},${1-rip})`;c.lineWidth=1.2;c.beginPath();c.arc(X,Y,R*.05+R*.95*rip,0,TAU);c.stroke()}
    c.fillStyle=INK;c.beginPath();c.arc(X,Y,Math.max(2,3.5*k),0,TAU);c.fill();
    c.strokeStyle=ACC;c.lineWidth=1.4;c.beginPath();c.arc(X,Y,Math.max(4,6.5*k),0,TAU);c.stroke();
    if(R>=120){const lf=X-145>14,d=lf?-1:1,x1=X+d*30,y1=Y-40;
      c.strokeStyle=`rgba(${INKR},.55)`;c.lineWidth=1;c.beginPath();c.moveTo(X+d*5,Y-5);c.lineTo(x1,y1);c.lineTo(x1+d*120,y1);c.stroke();
      c.textAlign=lf?'right':'left';c.fillStyle=INK;c.font='700 11px '+MONO;c.fillText('OUAGADOUGOU',x1+d*4,y1-6);
      c.fillStyle=MUT;c.font='500 9.5px '+MONO;c.fillText('12.37°N · 1.52°O',x1+d*4,y1+14)}}
  /* Anneaux HUD */
  if(full){
    c.setLineDash([1.5,5]);c.lineDashOffset=-t*8;c.strokeStyle=`rgba(${INKR},.2)`;c.lineWidth=1;c.beginPath();c.arc(cx,cy,R*1.07,0,TAU);c.stroke();c.setLineDash([]);
    c.strokeStyle=`rgba(${INKR},.22)`;c.lineWidth=1;c.beginPath();
    for(let i=0;i<72;i++){const a=i*5*D-t*.12,r0=R*1.2,l=i%6===0?R*.07:R*.035;c.moveTo(cx+Math.cos(a)*r0,cy+Math.sin(a)*r0);c.lineTo(cx+Math.cos(a)*(r0+l),cy+Math.sin(a)*(r0+l))}c.stroke();
    c.lineCap='round';c.strokeStyle=ACC;c.lineWidth=2.2;c.beginPath();c.arc(cx,cy,R*1.14,t*.8,t*.8+.9);c.stroke();
    c.globalAlpha=al*.55;c.lineWidth=1.4;c.beginPath();c.arc(cx,cy,R*1.14,-t*.5+2.6,-t*.5+3.1);c.stroke();c.lineCap='butt'}
  c.restore()}

/* --- Boucle --- */
const W0=()=>innerWidth;
function rs(){const d=W0()<860?1:Math.min(devicePixelRatio||1,1.5);W=innerWidth;H=innerHeight;cv.width=W*d;cv.height=H*d;c.setTransform(d,0,0,d,0,0);initNet();if(RM)frame()}
addEventListener('resize',rs);
addEventListener('pointermove',e=>{mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5;px=e.clientX;py=e.clientY});
document.addEventListener('pointerleave',()=>{px=py=-999});
addEventListener('click',e=>{if(e.target.closest('a,button,details,.card,summary,form,.stage,.svcl,.capw'))return;spinT+=TAU;rip=0});
const t0=performance.now();let gx=null,gy=0,gr=0;
let lastF=0;
function frame(ts){if(!RM&&W<860&&ts&&ts-lastF<33){requestAnimationFrame(frame);return}lastF=ts||0;if(document.hidden&&!RM){requestAnimationFrame(frame);return}const t=RM?5:(performance.now()-t0)/1000,m=W<860,z=m?ZM:Z[ZP[FILE]]||Z[0],tx=z[0]*W,ty=z[1]*H,tr=z[2]*(m?.32:.36)*H,e=RM?1:.05;
  if(gx===null){gx=tx;gy=ty}
  gx+=(tx-gx)*e;gy+=(ty-gy)*e;gr+=(tr-gr)*e;
  spin+=(spinT-spin)*.045;rip=Math.min(1,rip+.012);smx+=(mx-smx)*.05;smy+=(my-smy)*.05;
  c.clearRect(0,0,W,H);net();
  if(gr>1)globe(t,gx,gy,gr,Math.min(1,gr/tr));
  if(!RM)requestAnimationFrame(frame)}
rs();if(!RM)frame();
}catch(e){console.warn('Canvas indisponible',e)}

/* Prélecture des pages (navigation quasi instantanée) */
(function(){
  const seen=new Set(),pf=u=>{if(!u||seen.has(u)||/^(mailto:|tel:|#|https?:)/.test(u))return;seen.add(u);const l=document.createElement('link');l.rel='prefetch';l.href=u;l.as='document';document.head.appendChild(l)};
  const idle=window.requestIdleCallback||(f=>setTimeout(f,400));
  idle(()=>{[ni-1,ni+1,ni+2].forEach(i=>URLS[i]&&pf(URLS[i]));setTimeout(()=>URLS.forEach(pf),1500)});
  ['pointerover','touchstart'].forEach(ev=>document.addEventListener(ev,e=>{const a=e.target.closest&&e.target.closest('a[href]');if(a)pf(a.getAttribute('href'))},{passive:true}));
})();

/* Menu mobile */
(function(){
  const hr=document.querySelector('header .hr'),menu=document.querySelector('.menu');if(!hr||!menu)return;
  const b=document.createElement('button');b.type='button';b.className='burger';b.setAttribute('aria-label','Ouvrir le menu');b.setAttribute('aria-expanded','false');b.setAttribute('aria-controls','drawer');b.innerHTML='<i></i><i></i><i></i>';
  hr.appendChild(b);
  const d=document.createElement('div');d.id='drawer';d.setAttribute('aria-label','Menu');
  d.innerHTML='<nav aria-label="Pages du site">'+menu.innerHTML+'</nav><a class="btn" href="contact.html">Demander un devis</a>'+(document.querySelector('header .soc')?document.querySelector('header .soc').outerHTML:'');
  document.body.appendChild(d);
  const set=o=>{d.classList.toggle('open',o);b.setAttribute('aria-expanded',o);b.setAttribute('aria-label',o?'Fermer le menu':'Ouvrir le menu')};
  b.addEventListener('click',()=>set(!d.classList.contains('open')));
  document.addEventListener('keydown',e=>{if(e.key==='Escape')set(false)});
  matchMedia('(min-width:1101px)').addEventListener('change',e=>{if(e.matches)set(false)});
  d.addEventListener('wheel',e=>e.stopPropagation(),{passive:true});
})();

/* Mode clair / sombre */
(function(){
  const R=document.documentElement,hr=document.querySelector('header .hr');if(!hr)return;
  const cur2=()=>R.dataset.theme==='light'?'light':'dark';
  const b=document.createElement('button');b.type='button';b.className='tgl';
  b.innerHTML='<svg class="moon" viewBox="0 0 24 24" aria-hidden="true"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/></svg><svg class="sun" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4"/></svg>';
  const lab=()=>{const l=cur2()==='light';b.setAttribute('aria-label',l?'Activer le mode sombre':'Activer le mode clair');b.title=b.getAttribute('aria-label');b.setAttribute('aria-pressed',l)};
  const apply=t=>{R.dataset.theme=t;const m=document.querySelector('meta[name="theme-color"]');if(m)m.content=t==='light'?'#f6f3ec':'#0b0d12';lab();dispatchEvent(new Event('themechange'))};
  b.addEventListener('click',()=>{const t=cur2()==='light'?'dark':'light';apply(t);try{localStorage.setItem('theme',t)}catch(e){}});
  hr.insertBefore(b,hr.querySelector('.burger')||null);
  apply(cur2());
})();
