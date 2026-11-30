/* Guidage de lecture : progression, bouton « Suite », compteurs, lueur, FAQ */
(function(){
  /* le globe de la page « À propos » se place plus haut, au-dessus des cartes */
  try{Z[1]=[.93,.15,.24]}catch(e){}
  const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
  const RM=matchMedia('(prefers-reduced-motion:reduce)').matches;
  const secs=$$('main > section').filter(s=>!s.hidden);
  const names={};$$('.menu a').forEach(a=>{names[a.getAttribute('href').slice(1)]=a.textContent.trim()});
  const nxt=$('#nxt'),bar=$('#prog i');let cur=0;

  /* barre de progression + section courante */
  function update(){
    const max=document.documentElement.scrollHeight-innerHeight;
    if(bar)bar.style.transform='scaleX('+(max>0?Math.min(1,scrollY/max):0)+')';
    document.body.classList.toggle('top',scrollY<innerHeight*.3);
    const mid=scrollY+innerHeight*.45;let k=0;
    secs.forEach((s,i)=>{if(s.offsetTop<=mid)k=i});
    if(k!==cur||!nxt.dataset.ok){cur=k;nxt.dataset.ok=1;paintNext()}
  }
  function paintNext(){
    const last=cur>=secs.length-1;
    if(last){nxt.classList.add('up');nxt.href='#accueil';nxt.setAttribute('aria-label','Retour en haut');
      nxt.innerHTML='<span>Retour</span><b>En haut</b><i>↑</i>'}
    else{const n=secs[cur+1];nxt.classList.remove('up');nxt.href='#'+n.id;nxt.setAttribute('aria-label','Section suivante : '+(names[n.id]||n.id));
      nxt.innerHTML='<span>Suite</span><b>'+(names[n.id]||n.id)+'</b><i>↓</i>'}
  }
  addEventListener('scroll',update,{passive:true});addEventListener('resize',update);update();

  /* compteurs animés */
  const count=el=>{const to=+el.dataset.to;if(RM){el.textContent=to;return}
    const t0=performance.now(),d=1400;el.textContent=0;
    (function f(t){const p=Math.min(1,(t-t0)/d),e=1-Math.pow(1-p,3);el.textContent=Math.round(to*e);if(p<1)requestAnimationFrame(f)})(t0)};
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){count(e.target);io.unobserve(e.target)}}),{threshold:.6});
  $$('[data-to]').forEach(el=>{el.textContent=0;io.observe(el)});

  /* lueur qui suit le curseur */
  document.addEventListener('pointermove',e=>{const g=e.target.closest&&e.target.closest('.glow');if(!g)return;
    const r=g.getBoundingClientRect();g.style.setProperty('--mx',(e.clientX-r.left)+'px');g.style.setProperty('--my',(e.clientY-r.top)+'px')},{passive:true});

  /* FAQ : une seule réponse ouverte à la fois */
  const fa=$('#faqs');if(fa)fa.addEventListener('toggle',e=>{if(e.target.open)fa.querySelectorAll('details').forEach(d=>{if(d!==e.target)d.open=false})},true);
})();
