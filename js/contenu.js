/* Affichage des pages Réalisations et Actualités à partir de donnees.js */
(function(){
  const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const img=(src,alt)=>'<div class="pc-img"><img src="'+esc(src)+'" alt="'+esc(alt)+'" loading="lazy" width="1200" height="750" onerror="this.remove()"></div>';
  const wrap=(it,html)=>(it.lien&&!it.service)?'<a class="pc" href="'+esc(it.lien)+'" target="_blank" rel="noopener">'+html+'</a>':'<article class="pc">'+html+'</article>';
  const rl=document.getElementById('rl');
  if(rl&&typeof REALISATIONS!=='undefined'){
    const fl=document.getElementById('rlf');
    const cats=['Tous'].concat([...new Set(REALISATIONS.map(r=>r.service))]);
    const draw=c=>{
      rl.innerHTML=REALISATIONS.filter(r=>c==='Tous'||r.service===c).map((r,k)=>wrap(r,
        img(r.image,r.titre)+'<div class="pc-b"><span class="pc-t">'+esc(r.service)+'</span><h3>'+esc(r.titre)+'</h3><p>'+esc(r.description)+'</p>'+
        (r.tags&&r.tags.length?'<ul class="pc-tags">'+r.tags.map(t=>'<li>'+esc(t)+'</li>').join('')+'</ul>':'')+
        '<div class="pc-act">'+(r.video?'<button type="button" class="demo" data-i="'+REALISATIONS.indexOf(r)+'"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13l11-6.5z"/></svg>Regarder la démo</button>':'')+
        (r.lien?'<a class="pc-more" href="'+esc(r.lien)+'" target="_blank" rel="noopener">Voir le projet →</a>':'')+'</div></div>').replace('class="pc"','class="pc" style="--k:'+k+'"')).join('');
    };
    fl.innerHTML=cats.map((c,i)=>'<button type="button" class="fchip'+(i?'':' on')+'" data-c="'+esc(c)+'">'+esc(c)+'</button>').join('');
    fl.addEventListener('click',e=>{const b=e.target.closest('.fchip');if(!b)return;fl.querySelectorAll('.fchip').forEach(x=>x.classList.toggle('on',x===b));draw(b.dataset.c)});
    draw('Tous');
  }
  const ac=document.getElementById('ac');
  if(ac&&typeof ACTUALITES!=='undefined'){
    const fmt=d=>{const t=new Date(d+'T12:00:00');return isNaN(t)?esc(d):t.toLocaleDateString('fr-FR',{day:'numeric',month:'long',year:'numeric'})};
    ac.innerHTML=ACTUALITES.slice().sort((a,b)=>String(b.date).localeCompare(String(a.date))).map((a,k)=>wrap(a,
      img(a.image,a.titre)+'<div class="pc-b"><time class="pc-t" datetime="'+esc(a.date)+'">'+fmt(a.date)+'</time><h3>'+esc(a.titre)+'</h3><p>'+esc(a.description)+'</p>'+(a.lien?'<span class="pc-more">Lire la suite →</span>':'')+'</div>').replace('class="pc"','class="pc" style="--k:'+k+'"')).join('');
  }

  /* Fenêtre de démonstration vidéo */
  if(rl){
    const m=document.createElement('div');m.className='vm';m.hidden=true;m.setAttribute('role','dialog');m.setAttribute('aria-modal','true');m.setAttribute('aria-label','Vidéo de démonstration');
    m.innerHTML='<div class="vm-box"><div class="vm-top"><b></b><button type="button" class="vm-x" aria-label="Fermer">×</button></div><div class="vm-frame"></div></div>';
    document.body.appendChild(m);
    const fr=m.querySelector('.vm-frame'),tt=m.querySelector('b');let last=null;
    const embed=u=>{let x;
      if(x=u.match(/(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([\w-]{6,})/))return 'https://www.youtube-nocookie.com/embed/'+x[1]+'?autoplay=1&rel=0';
      if(x=u.match(/vimeo\.com\/(?:video\/)?(\d+)/))return 'https://player.vimeo.com/video/'+x[1]+'?autoplay=1';
      return null};
    const open=(r,btn)=>{
      last=btn;tt.textContent=r.titre;fr.innerHTML='';
      const e=embed(r.video);
      if(e){const f=document.createElement('iframe');f.src=e;f.allow='autoplay; fullscreen; picture-in-picture';f.allowFullscreen=true;f.title=r.titre;fr.appendChild(f)}
      else{const v=document.createElement('video');v.controls=true;v.autoplay=true;v.playsInline=true;v.preload='metadata';if(r.image)v.poster=r.image;
        v.innerHTML='<source src="'+esc(r.video)+'">';
        v.addEventListener('error',()=>{fr.innerHTML='<p class="vm-na">La vidéo de démonstration sera bientôt disponible.</p>'},true);
        v.querySelector('source').addEventListener('error',()=>{fr.innerHTML='<p class="vm-na">La vidéo de démonstration sera bientôt disponible.</p>'});
        fr.appendChild(v)}
      m.hidden=false;document.body.classList.add('vm-open');m.querySelector('.vm-x').focus()};
    const close=()=>{if(m.hidden)return;m.hidden=true;fr.innerHTML='';document.body.classList.remove('vm-open');if(last)last.focus()};
    rl.addEventListener('click',e=>{const b=e.target.closest('.demo');if(b)open(REALISATIONS[+b.dataset.i],b)});
    m.addEventListener('click',e=>{if(e.target===m||e.target.closest('.vm-x'))close()});
    /* empêche la navigation entre pages (flèches, molette, balayage) tant que la fenêtre est ouverte */
    ['wheel','touchend','touchstart'].forEach(t=>m.addEventListener(t,e=>e.stopPropagation(),{passive:true}));
    document.addEventListener('keydown',e=>{if(m.hidden)return;
      if(e.key==='Escape'){close();e.stopPropagation();return}
      if(e.key==='Tab'){const f=[...m.querySelectorAll('button,iframe,video')];if(!f.length)return;const i=f.indexOf(document.activeElement);if(e.shiftKey&&i<=0){f[f.length-1].focus();e.preventDefault()}else if(!e.shiftKey&&i===f.length-1){f[0].focus();e.preventDefault()}}
      e.stopPropagation()},true);
  }
})();
