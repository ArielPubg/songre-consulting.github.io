/* Formulaire de contact — Songre Consulting */
(()=>{
const f=document.getElementById('cf');if(!f)return;
const $=s=>f.querySelector(s),$$=s=>[...f.querySelectorAll(s)];

/* ─── RÉGLAGES ───────────────────────────────────────────────
   ENDPOINT : laissez vide pour ouvrir la messagerie du visiteur avec le message prêt (mailto).
   Pour recevoir les demandes directement dans votre boîte sans passer par sa messagerie,
   créez un formulaire gratuit sur formspree.io (ou équivalent) et collez son URL ici,
   ex. 'https://formspree.io/f/xxxxxxx'. */
const ENDPOINT='';
const MAIL='songreconsultingbf@gmail.com',WA='22655874951';

const boxes=$$('input[name=service]'),name=$('#cfName'),mail=$('#cfMail'),tel=$('#cfTel'),msg=$('#cfMsg');
const bar=document.getElementById('cfp'),cnt=document.getElementById('cfCnt');
const okBox=document.getElementById('cfOk');
const re=/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
let last='';

/* pré-sélection depuis la page Services : contact.html?service=ia */
try{
  const q=new URLSearchParams(location.search).get('service');
  if(q)boxes.forEach(b=>{if(b.dataset.k===q)b.checked=true});
}catch(e){}

document.addEventListener('click',e=>{const a=e.target.closest('[data-service]');if(!a)return;boxes.forEach(b=>{b.checked=b.dataset.k===a.dataset.service});boxes[0]&&boxes[0].dispatchEvent(new Event('change',{bubbles:true}))});

/* barre de progression : 4 étapes (service, nom, e-mail, message) */
function progress(){
  const n=[boxes.some(b=>b.checked),name.value.trim().length>1,re.test(mail.value.trim()),msg.value.trim().length>=10].filter(Boolean).length;
  bar.style.width=(n*25)+'%';
  cnt.textContent=msg.value.length+' / 900';
}
f.addEventListener('input',e=>{progress();const w=e.target.closest('.fld,.fs');if(w)w.classList.remove('bad')});
f.addEventListener('change',e=>{progress();const w=e.target.closest('.fs');if(w)w.classList.remove('bad')});
progress();

const chosen=()=>boxes.filter(b=>b.checked).map(b=>b.value);
const delay=()=>(f.querySelector('input[name=delay]:checked')||{}).value||'';

function validate(needMail){
  let first=null;
  const flag=(el,ok)=>{el.classList.toggle('bad',!ok);if(!ok&&!first)first=el};
  flag(document.getElementById('fsServ'),chosen().length>0);
  flag(document.getElementById('fName'),name.value.trim().length>1);
  const m=mail.value.trim();
  flag(document.getElementById('fMail'),needMail?re.test(m):(m===''||re.test(m)));
  if(first){const i=first.querySelector('input');(i||first).focus({preventScroll:false})}
  return !first;
}

function build(){
  const s=chosen().join(', '),m=mail.value.trim(),t=tel.value.trim(),p=msg.value.trim();
  return {
    subject:'Demande de devis – '+s,
    body:['Bonjour Songre Consulting,','',
      'Je souhaite être contacté(e) pour : '+s,
      'Délai souhaité : '+delay(),'',
      'Nom : '+name.value.trim(),
      m?'E-mail : '+m:'',
      t?'Téléphone : '+t:'','',
      p?'Mon projet :\n'+p:''].filter((l,i,a)=>!(l===''&&a[i-1]==='')).join('\n').trim()
  };
}

function confetti(){
  const c=document.getElementById('cfx');c.innerHTML='';
  for(let i=0;i<26;i++){
    const e=document.createElement('i'),a=Math.random()*Math.PI*2,d=70+Math.random()*130;
    e.style.setProperty('--x',Math.cos(a)*d+'px');e.style.setProperty('--y',Math.sin(a)*d-20+'px');
    e.style.setProperty('--r',(Math.random()*540-270)+'deg');e.style.animationDelay=(.55+Math.random()*.15)+'s';
    c.appendChild(e);
  }
}

function done(kind){
  const first=name.value.trim().split(/\s+/)[0]||'';
  document.getElementById('okT').textContent='Merci'+(first?' '+first:'')+' !';
  document.getElementById('okP').textContent=
    kind==='sent'?'Votre demande est bien envoyée. Nous vous répondons sous 24 h.':
    kind==='wa'?'WhatsApp s’est ouvert avec votre message prêt : il ne reste qu’à l’envoyer.':
    'Votre messagerie s’est ouverte avec le message prêt : il ne reste qu’à valider l’envoi. Rien ne part tant que vous n’avez pas envoyé le mail.';
  const r=document.getElementById('okR');r.innerHTML='';
  chosen().forEach(s=>{const x=document.createElement('span');x.textContent=s;r.appendChild(x)});
  document.getElementById('okCopy').hidden=kind!=='mailto';
  confetti();f.classList.remove('sent');void f.offsetWidth;f.classList.add('sent');
  okBox.scrollTop=0;
}

const btn=document.getElementById('cfSend');
f.addEventListener('submit',async e=>{
  e.preventDefault();
  if(f.website.value)return done('sent');            /* anti-robot : champ piège rempli */
  if(!validate(true))return;
  const {subject,body}=build();last=body;
  btn.classList.add('load');
  if(ENDPOINT){
    try{
      const r=await fetch(ENDPOINT,{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},
        body:JSON.stringify({services:chosen().join(', '),delai:delay(),nom:name.value.trim(),email:mail.value.trim(),telephone:tel.value.trim(),message:msg.value.trim(),_subject:subject})});
      btn.classList.remove('load');
      if(r.ok)return done('sent');
    }catch(err){}
    btn.classList.remove('load');
  }
  setTimeout(()=>{
    btn.classList.remove('load');
    location.href='mailto:'+MAIL+'?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(body);
    done('mailto');
  },650);
});

document.getElementById('cfWa').addEventListener('click',()=>{
  if(!validate(false))return;
  const {body}=build();last=body;
  window.open('https://wa.me/'+WA+'?text='+encodeURIComponent(body),'_blank','noopener');
  done('wa');
});

document.getElementById('okAgain').addEventListener('click',()=>{
  f.classList.remove('sent');f.reset();progress();
});
document.getElementById('okCopy').addEventListener('click',e=>{
  const b=e.currentTarget,t=b.textContent;
  const ok=()=>{b.textContent='Copié ✓';setTimeout(()=>b.textContent=t,1600)};
  try{navigator.clipboard.writeText('À : '+MAIL+'\n\n'+last).then(ok,()=>{})}catch(err){}
});
})();
