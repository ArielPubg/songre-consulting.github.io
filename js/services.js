/* Services : chaque service raconte une histoire en 3 actes
   1 Contexte (le problème vécu + l'humeur) → 2 Solution (démo) → 3 Résultat (avant / après) */
(()=>{
const wrap=document.getElementById('svcwrap');if(!wrap)return;
const $$=(s,r=document)=>[...r.querySelectorAll(s)];
const tabs=$$('.svc',wrap),scenes=$$('.scene',wrap),caps=$$('.cap',wrap),stage=document.getElementById('stage'),stps=$$('.sxstp',wrap),mlab=$$('.sxml span',wrap);
const reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
if(reduce)wrap.classList.add('static');

/* --- Les 6 histoires : personnage, humeurs, problème concret, perception, résultat --- */
const S=[
{n:'Aminata',r:'Couturière · Ouagadougou',h:'gele',m:['Frustrée','Intriguée','Fière'],
 th:'Personne ne me trouve sur Google…',q:'« Mes clientes me trouvent enfin ! »',
 pt:'Google · « couturière Ouagadougou »',rows:[['Couture Premium Ouaga','1ʳᵉ position'],['Mode Faso Style','2ᵉ position'],['Atelier Wend-Kuni','3ᵉ position'],['Atelier Aminata','introuvable · page 3']],al:['visites par mois',3],
 tg:[['Introuvable','Visible'],['Pas sérieuse','Crédible'],['Amateur','Professionnelle']],
 kp:[['Position sur Google','27ᵉ','1ʳᵉ'],['Visites par mois','3','240'],['Demandes de rendez-vous','0','18']]},
{n:'Issouf',r:'Artisan · Marché de Ouaga',h:'cap',m:['Stressé','Curieux','Soulagé'],
 th:'Encore un client perdu, le réseau a coupé…',q:'« Je vends même sans réseau. »',
 pt:'WhatsApp · réseau instable',rows:[['Fatou · « Le panier, c’est combien ? »','non lu'],['Moussa · « Il en reste ? »','non lu'],['Awa · « Je veux commander ! »','réseau perdu'],['Commandes notées sur un carnet','à recopier']],al:['messages non lus',12],
 tg:[['Injoignable','Réactif'],['Désorganisé','Fiable'],['Dépassé','Moderne']],
 kp:[['Commandes par jour','3','24'],['Temps de réponse','2 h','instantané'],['Note des clients','3,1','4,8']]},
{n:'Mme Kaboré',r:'Gérante d’épicerie',h:'bun',m:['Inquiète','Rassurée','Sereine'],
 th:'Plus de sucre ! Je ne l’ai vu qu’aujourd’hui…',q:'« Je vois mon stock d’un coup d’œil. »',
 pt:'Cahier de stock · fait main',rows:[['Riz 25 kg','≈ 40 ?'],['Huile 5 L','« je crois 20 »'],['Savon','rayé 3 fois'],['Sucre 50 kg','RUPTURE !']],al:['jours pour un inventaire',2],
 tg:[['Brouillon','Précise'],['En retard','Anticipe'],['Pertes','Maîtrisé']],
 kp:[['Ruptures par mois','6','0'],['Durée d’inventaire','2 jours','10 min'],['Erreurs de stock','15 %','0 %']]},
{n:'Salif',r:'Gérant de boutique en ligne',h:'short',m:['Épuisé','Intrigué','Tranquille'],
 th:'La même question pour la 14ᵉ fois… et il est 23 h.',q:'« Il répond pendant que je dors. »',
 pt:'Messages clients · 23 h 47',rows:[['« Vous livrez à Bobo-Dioulasso ? »','non lu'],['« Je peux payer comment ? »','non lu'],['« Vous ouvrez à quelle heure ? »','non lu'],['Mêmes questions chaque jour','14 fois']],al:['messages sans réponse',9],
 tg:[['Sans réponse','Disponible 24/7'],['Lent','Instantané'],['Peu fiable','Professionnel']],
 kp:[['Délai de réponse','6 h','3 s'],['Messages sans réponse','9','0'],['Disponibilité','8 h/j','24 h/24']]},
{n:'Awa',r:'Assistante administrative',h:'pony',m:['Lassée','Intriguée','Libérée'],
 th:'Je recopie les mêmes commandes depuis ce matin…',q:'« Tout se fait tout seul. »',
 pt:'Saisie manuelle · tableur + SMS',rows:[['Copier la commande du formulaire','étape 1'],['La coller dans le tableur','étape 2'],['Écrire le SMS au client','étape 3'],['45 000 au lieu de 4 500','erreur !']],al:['heures perdues par semaine',12],
 tg:[['Débordée','Efficace'],['Erreurs','Zéro faute'],['Lente','Rapide']],
 kp:[['Saisie manuelle','12 h','0 h'],['Erreurs par semaine','4','0'],['Rapport du soir','1 h','automatique']]},
{n:'M. Ouédraogo',r:'Directeur commercial',h:'glass',m:['Confus','Éclairé','Confiant'],
 th:'Quel fichier est le bon ? Je ne peux pas décider.',q:'« Je décide avec des chiffres fiables. »',
 pt:'Dossier « Ventes » · 4 fichiers',rows:[['ventes_final.xlsx','4,2 M ?'],['ventes_final_v2.xlsx','3,8 M ?'],['ventes_VRAI_final.xlsx','5,1 M ?'],['Quel chiffre est le bon ?','aucun accord']],al:['jours pour un rapport',3],
 tg:[['À l’aveugle','Pilotage clair'],['Chiffres flous','Chiffres fiables'],['Intuition','Décisions sûres']],
 kp:[['Source des chiffres','4 fichiers','1 tableau'],['Temps pour décider','3 jours','5 min'],['Croissance des ventes','—','+18 %']]}
];
const ACT=i=>i===3?[0,5200,15700]:[0,5200,13700],TOT=i=>ACT(i)[2]+4800;

/* --- Construction des 3 actes de chaque scène (la démo existante devient l'acte 2) --- */
scenes.forEach((sc,i)=>{
  const d=S[i],a2=document.createElement('div');a2.className='sxa sx2';
  while(sc.firstChild)a2.appendChild(sc.firstChild);
  sc.innerHTML=`<div class="sxa sx1"><div class="sxpn"><div class="sxt">${d.pt}</div>${d.rows.map((r,k)=>`<div class="sxrw${k===3?' bad':''}" style="--k:${k}"><b>${r[0]}</b><span>${r[1]}</span></div>`).join('')}<div class="sxal"><b data-count="${d.al[1]}" data-delay="2600">0</b><span>${d.al[0]}</span></div></div></div>`;
  sc.appendChild(a2);
  sc.insertAdjacentHTML('beforeend',`<div class="sxa sx3"><div class="sxpn"><div class="sxt">Avant → avec Songre Consulting</div>${d.kp.map((k,j)=>`<div class="sxkp" style="--k:${j}"><b>${k[0]}</b><i>${k[1]}</i><em>→</em><strong>${k[2]}</strong></div>`).join('')}</div></div>
  <div class="sxwho"><div class="sxbub"><span class="t1">${d.th}</span><span class="t2">${d.q}</span></div>
  <svg class="sxav" viewBox="0 0 100 100" aria-hidden="true"><use href="#fc-base"/><use href="#h-${d.h}"/><use class="fb" href="#fc-bad"/><use class="fm" href="#fc-mid"/><use class="fg" href="#fc-good"/></svg>
  <b class="sxnm">${d.n}</b><small>${d.r}</small>
  <div class="sxgg"><span>Humeur</span><div class="trk"><i></i></div><div class="sxmw">${d.m.map((w,k)=>`<span class="w${k+1}">${w}</span>`).join('')}</div></div></div>
  <div class="sxtags"><span class="sxt">Perception</span>${d.tg.map((t,k)=>`<span class="sxtg" style="--k:${k}"><span class="x">${t[0]}</span><span class="y">${t[1]}</span></span>`).join('')}</div>`);
});

/* --- Horloge pausable : événements + compteurs suivent le même temps --- */
let clock=0,base=0,cur=-1,held=false,q=[],tw=[],last=performance.now();
const at=(ms,f)=>{q.push({t:base+ms,f});q.sort((a,b)=>a.t-b.t)};
const flush=()=>{while(q.length&&q[0].t<=clock)q.shift().f()};
const fmt=(v,dec)=>v.toFixed(dec).replace('.',',');
function counters(root,t0){
  $$('[data-count]',root).forEach(el=>{
    const to=+el.dataset.count,dec=+el.dataset.dec||0;
    if(reduce){el.textContent=fmt(to,dec);return}
    el.textContent=fmt(0,dec);tw.push({el,to,dec,s:base+t0+(+el.dataset.delay||600),d:1500});
  });
}

/* conversation de l'agent IA : question → recherche dans les documents → réponse + source */
function chat(s,o){
  const msgs=$$('.m',s),docs=$$('.doc',s);
  msgs.forEach(m=>m.classList.remove('in','typing','done'));
  docs.forEach(d=>d.classList.remove('hot'));
  $$('.tx',s).forEach(t=>t.textContent='');
  const exch=(u,b,d,t0)=>{
    const tx=b.querySelector('.tx'),full=tx.dataset.full,n=full.length;
    at(t0,()=>u.classList.add('in'));
    at(t0+900,()=>{b.classList.add('in','typing');docs[d].classList.add('hot')});
    at(t0+2300,()=>b.classList.remove('typing'));
    for(let k=0;k<n;k++)at(t0+2300+k*28,()=>{tx.textContent=full.slice(0,k+1)});
    at(t0+2300+n*28+250,()=>b.classList.add('done'));
    at(t0+2300+n*28+1400,()=>docs[d].classList.remove('hot'));
  };
  exch(msgs[0],msgs[1],0,o+400);exch(msgs[2],msgs[3],1,o+5300);
}

function setAct(k){
  const s=scenes[cur];s.dataset.act=k;s.dataset.mood=k;wrap.dataset.mood=k;
  stps.forEach((b,j)=>{b.classList.toggle('on',j+1===k);b.classList.toggle('done',j+1<k);b.setAttribute('aria-pressed',j+1===k)});
}

function show(i,k=1){
  q=[];tw=[];
  const old=cur>=0?scenes[cur]:null,s=scenes[i];
  tabs.forEach((b,j)=>{const on=j===i;b.setAttribute('aria-selected',on);b.tabIndex=on?0:-1;b.classList.toggle('on',on);b.style.setProperty('--p',0)});
  caps.forEach((c,j)=>c.classList.toggle('on',j===i));
  if(old&&old!==s){old.classList.remove('on','pre');old.classList.add('leaving');setTimeout(()=>old.classList.remove('leaving'),520)}
  stage.classList.remove('sweep');void stage.offsetWidth;stage.classList.add('sweep');
  s.classList.remove('on','pre','leaving');void s.offsetWidth;s.classList.add('pre');void s.offsetWidth;s.classList.add('on');
  cur=i;const A=ACT(i);base=clock-A[k-1];
  mlab.forEach((el,j)=>el.textContent=S[i].m[j]);
  if(reduce){setAct(k);counters($$('.sx'+k,s)[0]||s,0);return}
  at(A[0],()=>{setAct(1);counters($$('.sx1',s)[0],A[0])});
  at(A[1],()=>{setAct(2);counters($$('.sx2',s)[0],A[1]);if(i===3)chat(s,A[1])});
  at(A[2],()=>setAct(3));
  flush();
}

function loop(now){
  const dt=Math.min(64,now-last);last=now;
  if(!held&&!reduce&&cur>=0){
    clock+=dt;
    flush();
    tw.forEach(w=>{const k=Math.min(1,Math.max(0,(clock-w.s)/w.d));w.el.textContent=fmt(w.to*(1-Math.pow(1-k,3)),w.dec)});
    const el=clock-base,A=ACT(cur),T=TOT(cur),p=el/T;
    tabs[cur].style.setProperty('--p',Math.min(1,p));
    stps.forEach((b,j)=>{const a=A[j],e=j<2?A[j+1]:T;b.style.setProperty('--f',Math.min(1,Math.max(0,(el-a)/(e-a))))});
    if(p>=1)show((cur+1)%tabs.length);
  }
  requestAnimationFrame(loop);
}

tabs.forEach((b,i)=>b.addEventListener('click',()=>show(i)));
stps.forEach(b=>b.addEventListener('click',()=>show(cur<0?0:cur,+b.dataset.a)));
wrap.querySelector('.svcl').addEventListener('keydown',e=>{
  if(e.key!=='ArrowDown'&&e.key!=='ArrowUp')return;
  e.preventDefault();const n=(cur+(e.key==='ArrowDown'?1:tabs.length-1))%tabs.length;show(n);tabs[n].focus();
});

/* pause au survol de la démo + légère inclinaison 3D (comme les cartes du site) */
const sw=wrap.querySelector('.stagew');
sw.addEventListener('pointerenter',()=>{held=true;wrap.classList.add('hold')});
sw.addEventListener('pointerleave',()=>{held=false;wrap.classList.remove('hold');stage.style.transform=''});
if(!reduce)sw.addEventListener('pointermove',e=>{
  if(e.pointerType==='touch')return;
  const r=stage.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
  stage.style.transform=`rotateY(${(x*7).toFixed(2)}deg) rotateX(${(-y*7).toFixed(2)}deg)`;
});

/* la 1re histoire démarre quand la page est « prête » */
setTimeout(()=>{show(0);requestAnimationFrame(t=>{last=t;loop(t)})},500);
})();
