/* ===== SETTINGS ===== */
const PORTALS=[
  {name:'User / Event Organizer',url:'https://aimarkvent-customer-portal.vercel.app/dashboard',role:'Event Host / Organizer'},
  {name:'Vendor / Service Provider',url:'./vendor-portal/#dashboard',role:'Vendor / Service Provider'},
  {name:'Field / Backend Verification Team',url:'./internal-portal/?role=field_team#field',role:'General Enquiry'},
  {name:'Government Department Officer',url:'./internal-portal/?role=government_official#government',role:'Government / Institutional Partner'},
  {name:'Master / Associate Admin',url:'./internal-portal/?role=master_admin#admin',role:'General Enquiry'}
];
const ENQUIRY_EMAIL='info@aimarkvent.com';
const ENQUIRY_ENDPOINT='';
const RULES={privateTier1Max:200,highRiskFrom:5000,fireNocFrom:1000};
const FOOTFALL=[100,200,300,500,750,1000,1500,2000,3000,5000,7500,10000,15000,20000,30000,40000,50000];
const ADS=[
  {name:'Your catering brand',line:'Feasts for every guest list',art:'food',tone:'orange',url:'',sample:true},
  {name:'Your sound & lighting brand',line:'Sound that reaches the last row',art:'sound',tone:'ink',url:'',sample:true},
  {name:'Your décor & stage brand',line:'Stages built for the big moment',art:'decor',tone:'light',url:'',sample:true},
  {name:'Your photography brand',line:'Every moment, live and recorded',art:'photo',tone:'navy',url:'',sample:true},
  {name:'Your venue',line:'A hall ready for your day',art:'venue',tone:'orange',url:'',sample:true},
  {name:'Your power & generator brand',line:'Power that keeps the show on',art:'power',tone:'ink',url:'',sample:true},
  {name:'Your flower décor brand',line:'Fresh flowers for every doorway',art:'flowers',tone:'light',url:'',sample:true},
  {name:'Your security agency',line:'Safe entry for every guest',art:'security',tone:'navy',url:'',sample:true},
  {name:'Your travel & transport brand',line:'Every guest picked up on time',art:'travel',tone:'orange',url:'',sample:true},
  {name:'Your invitation & print brand',line:'Invitations worth keeping',art:'print',tone:'ink',url:'',sample:true}
];
const AD_SECONDS=5;

const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
let lang='en';
const store=(k,v)=>{try{return v===undefined?localStorage.getItem(k):localStorage.setItem(k,v)}catch(e){return null}};
const tr=s=>lang==='te'&&TE[s]||s;
const still=matchMedia('(prefers-reduced-motion:reduce)');

/* language */
const orig=new WeakMap();
function translate(root=document.body){
  const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);let n;
  while(n=w.nextNode()){
    if(!orig.has(n))orig.set(n,n.nodeValue);
    const o=orig.get(n),k=o.trim();
    if(k&&TE[k])n.nodeValue=lang==='te'?o.replace(k,()=>TE[k]):o;
  }
}
const inEnglish=e=>(orig.get(e.firstChild)||e.textContent).trim();
$$('option').forEach(o=>o.value=o.value);
function setLang(l){lang=l;document.documentElement.lang=l;$$('[data-lang]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.lang===l));translate();estimate();store('amv-lang',l)}
$$('[data-lang]').forEach(b=>b.onclick=()=>setLang(b.dataset.lang));

/* text size */
let fs=16.5;$$('[data-fs]').forEach(b=>b.onclick=()=>{const d=+b.dataset.fs;fs=d?Math.min(22,Math.max(14.5,fs+d*1.5)):16.5;document.documentElement.style.setProperty('--fs',fs+'px')});

/* lazy page-header / cta background videos */
let videoOn=!still.matches;
function syncPageVideos(activePage){
  $$('.ph-vid,.cta-vid').forEach(v=>{
    const inside=v.closest('[data-page]');
    const visible=inside&&inside.dataset.page===activePage;
    if(visible&&videoOn){
      if(!v.src&&v.dataset.src){v.src=v.dataset.src;v.load()}
      v.play().catch(()=>{});
    }else{
      v.pause();
    }
  });
}

/* pages */
let first=true;
function route(){
  const p=location.hash.slice(1)||'home';
  if(!$$('[data-page]').some(e=>e.dataset.page===p))return;
  $$('[data-page]').forEach(e=>{e.hidden=e.dataset.page!==p;if(!e.hidden)document.title=e.dataset.title});
  $$('.nav a,.mbar a').forEach(a=>a.getAttribute('href')==='#'+p?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));
  syncPageVideos(p);
  menu(false);
  if(!first){scrollTo({top:0,behavior:'instant'});$('#main').focus({preventScroll:true})}
  first=false;
}
function go(p){if(location.hash!=='#'+p)location.hash=p;else route()}
addEventListener('hashchange',route);
$('.skip').onclick=e=>{e.preventDefault();$('#main').focus()};
function menu(o){$('#nav').classList.toggle('open',o);$('.burger').setAttribute('aria-expanded',o)}
$('.burger').onclick=()=>menu(!$('#nav').classList.contains('open'));
addEventListener('keydown',e=>{if(e.key==='Escape'&&$('#nav').classList.contains('open')){menu(false);$('.burger').focus()}});
document.addEventListener('click',e=>{if(!e.target.closest('#nav,.burger')||e.target.closest('#nav a'))menu(false)});

/* sidebar reset */
$('#reset').onclick=()=>{$('.est form').reset();R.value=5;B.value=5;bgtHi=-1;$('[data-fs="0"]').click();setLang('en');const w=$('#who-s');w.textContent='Settings reset';setTimeout(()=>{w.textContent='Not signed in';translate(w)},2500)};

/* action links */
const setRole=r=>{const i=$$('[name=role]').find(x=>x.value===r);if(i)i.checked=true};
document.addEventListener('click',e=>{
  const a=e.target.closest('[data-est],[data-role],[data-open],[data-close],[data-ws]');if(!a)return;
  const d=a.dataset;
  if('est'in d){e.preventDefault();const was=location.hash;go('home');setTimeout(()=>$('#estimator').scrollIntoView(),was===''||was==='#home'?0:80)}
  else if('open'in d){e.preventDefault();$('#dlg').showModal()}
  else if('close'in d)$('#dlg').close();
  else if('ws'in d){e.preventDefault();const p=PORTALS[d.ws];$('#dlg').close();if(p.url){if(/^https?:/.test(p.url))window.open(p.url,'_blank','noopener');else location.href=p.url}else{setRole(p.role);$('#c-m').value='Please set up workspace access for: '+p.name;go('contact-us')}}
  else if(d.role)setRole(d.role);
});
$('#dlg').addEventListener('click',e=>{if(e.target===$('#dlg'))$('#dlg').close()});

/* hero tabs */
const tabs=$$('.deck [role=tab]');
tabs.forEach((t,i)=>{
  t.onclick=()=>tabs.forEach(x=>{const on=x===t;x.setAttribute('aria-selected',on);x.tabIndex=on?0:-1;$('#'+x.getAttribute('aria-controls')).hidden=!on});
  t.onkeydown=e=>{const k={ArrowRight:1,ArrowLeft:-1}[e.key];if(k){const n=tabs[(i+k+tabs.length)%tabs.length];n.click();n.focus()}};
});

/* hero slides + synced running background videos */
const SL=$('#slides'),slides=$$('.slide'),dots=$$('[data-s]'),hvs=$$('.hero-bg .hv'),vBtn=$('#v-toggle');
let cur=-1,lock=0;
function syncHeroVideo(i){
  hvs.forEach((v,k)=>{
    const on=k===i;
    v.classList.toggle('active',on);
    if(on&&videoOn){
      v.play().catch(()=>{});
    }else{
      v.pause();
    }
  });
}
function mark(i){
  if(i===cur)return;cur=i;
  slides.forEach((s,k)=>{s.classList.toggle('on',k===i);s.inert=k!==i});
  dots.forEach((d,k)=>k===i?d.setAttribute('aria-current','true'):d.removeAttribute('aria-current'));
  syncHeroVideo(i);
}
function slide(i){i=(i+slides.length)%slides.length;lock=Date.now()+900;mark(i);SL.scrollTo({left:i*SL.clientWidth,behavior:still.matches?'instant':'smooth'})}
dots.forEach((d,i)=>{d.onclick=()=>slide(i);d.querySelector('i').addEventListener('animationend',()=>slide(i+1))});
$('#s-prev').onclick=()=>slide(cur-1);
$('#s-next').onclick=()=>slide(cur+1);
SL.addEventListener('scroll',()=>{if(Date.now()>lock&&SL.clientWidth)mark(Math.round(SL.scrollLeft/SL.clientWidth))});
new ResizeObserver(()=>{if(SL.clientWidth)SL.scrollTo({left:cur*SL.clientWidth,behavior:'instant'})}).observe(SL);
const icon=(b,on,what)=>{b.querySelector('use').setAttribute('href',on?'#i-pause':'#i-play');b.setAttribute('aria-label',(on?'Pause ':'Play ')+what)};
$('#s-play').onclick=e=>{
  const running=!$('.hero').classList.toggle('paused');
  icon(e.currentTarget,running,'slides');
};
vBtn.setAttribute('aria-pressed',videoOn);
vBtn.onclick=()=>{
  videoOn=!videoOn;
  vBtn.setAttribute('aria-pressed',videoOn);
  syncHeroVideo(Math.max(0,cur));
  syncPageVideos(location.hash.slice(1)||'home');
};
if(still.matches)$('#s-play').hidden=true;
const small=matchMedia('(max-width:1260px)'),deck=$('.deck');
const place=()=>(small.matches?$('#deck-m'):$('.s1 .wrap')).append(deck);
small.onchange=place;place();mark(0);

/* subtle constellation network overlay (inspired by aimarkvent.com) */
(function(){
  const c=$('#net-canvas');if(!c||still.matches)return;
  const ctx=c.getContext('2d');let w=0,h=0,pts=[];
  function resize(){
    const r=c.parentElement.getBoundingClientRect();
    w=c.width=Math.max(300,Math.floor(r.width));
    h=c.height=Math.max(260,Math.floor(r.height));
    const count=Math.min(46,Math.max(18,Math.floor((w*h)/22000)));
    pts=Array.from({length:count},()=>({
      x:Math.random()*w,y:Math.random()*h,
      vx:(Math.random()-.5)*.28,vy:(Math.random()-.5)*.28,
      r:Math.random()*1.8+1
    }));
  }
  resize();
  new ResizeObserver(resize).observe(c.parentElement);
  function draw(){
    if(!document.hidden){
      ctx.clearRect(0,0,w,h);
      for(let i=0;i<pts.length;i++){
        const a=pts[i];a.x+=a.vx;a.y+=a.vy;
        if(a.x<0||a.x>w)a.vx*=-1;if(a.y<0||a.y>h)a.vy*=-1;
        ctx.beginPath();ctx.arc(a.x,a.y,a.r,0,Math.PI*2);
        ctx.fillStyle=i%3===0?'rgba(246,194,28,.55)':'rgba(94,234,212,.45)';
        ctx.fill();
        for(let j=i+1;j<pts.length;j++){
          const b=pts[j],dx=a.x-b.x,dy=a.y-b.y,d=Math.hypot(dx,dy);
          if(d<130){
            ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);
            ctx.strokeStyle=`rgba(94,234,212,${(1-d/130)*.18})`;
            ctx.lineWidth=.85;ctx.stroke();
          }
        }
      }
    }
    requestAnimationFrame(draw);
  }
  requestAnimationFrame(draw);
})();

/* vendor ads */
const ART={
food:'<path class="steam" d="M84 52c-9-11 9-17 0-30"/><path class="steam b" d="M110 48c-9-11 9-17 0-30"/><path class="steam c" d="M136 52c-9-11 9-17 0-30"/><path class="f" d="M46 112a64 52 0 0 1 128 0z"/><circle class="f" cx="110" cy="58" r="7"/><path class="g" d="M32 118h156v10H32z"/>',
sound:Array.from({length:15},(_,i)=>`<rect class="eq f" x="${20+i*12.4}" y="22" width="7" height="106" style="--d:-${(i*.37%2).toFixed(2)}s;--t:${(.9+i*.29%.8).toFixed(2)}s"/>`).join(''),
decor:'<path class="l" d="M10 22q50 44 100 0q50 44 100 0"/>'+[[28,34],[60,44],[92,34],[128,34],[160,44],[192,34]].map(([x,y],i)=>`<circle class="tw f" cx="${x}" cy="${y+7}" r="7" style="--d:-${i*.45}s"/>`).join('')+'<path class="g" d="M34 128V84q76-52 152 0v44h-22V96q-54-34-108 0v32z"/>',
photo:'<rect class="g" x="42" y="44" width="136" height="84" rx="8"/><path class="g" d="M84 44l10-16h32l10 16z"/><circle class="bgc" cx="110" cy="86" r="31"/><circle class="lens f" cx="110" cy="86" r="22"/><path class="flash f" d="M176 30l6-20 6 20 20 6-20 6-6 20-6-20-20-6z"/>',
venue:'<path class="g" d="M24 62 110 20l86 42v10H24z"/><path class="g" d="M24 118h172v10H24z"/>'+[38,72,106,140,174].map((x,i)=>`<rect class="tw f" x="${x-6}" y="78" width="14" height="36" style="--d:-${i*.5}s"/>`).join(''),
power:'<circle class="l" cx="110" cy="76" r="50"/><circle class="orb l" cx="110" cy="76" r="50" pathLength="100"/><path class="zap f" d="M118 34 84 84h22l-6 36 36-52h-24z"/>',
flowers:'<path class="l" d="M50 128V76M110 128V60M170 128V76"/><g class="spin2" style="--d:-0s"><ellipse class="f" cx="50" cy="43" rx="8" ry="13" transform="rotate(0 50 56)"/><ellipse class="f" cx="50" cy="43" rx="8" ry="13" transform="rotate(60 50 56)"/><ellipse class="f" cx="50" cy="43" rx="8" ry="13" transform="rotate(120 50 56)"/><ellipse class="f" cx="50" cy="43" rx="8" ry="13" transform="rotate(180 50 56)"/><ellipse class="f" cx="50" cy="43" rx="8" ry="13" transform="rotate(240 50 56)"/><ellipse class="f" cx="50" cy="43" rx="8" ry="13" transform="rotate(300 50 56)"/><circle class="g" cx="50" cy="56" r="7"/></g><g class="spin2" style="--d:-2s"><ellipse class="f" cx="110" cy="27" rx="8" ry="13" transform="rotate(0 110 40)"/><ellipse class="f" cx="110" cy="27" rx="8" ry="13" transform="rotate(60 110 40)"/><ellipse class="f" cx="110" cy="27" rx="8" ry="13" transform="rotate(120 110 40)"/><ellipse class="f" cx="110" cy="27" rx="8" ry="13" transform="rotate(180 110 40)"/><ellipse class="f" cx="110" cy="27" rx="8" ry="13" transform="rotate(240 110 40)"/><ellipse class="f" cx="110" cy="27" rx="8" ry="13" transform="rotate(300 110 40)"/><circle class="g" cx="110" cy="40" r="7"/></g><g class="spin2" style="--d:-4s"><ellipse class="f" cx="170" cy="43" rx="8" ry="13" transform="rotate(0 170 56)"/><ellipse class="f" cx="170" cy="43" rx="8" ry="13" transform="rotate(60 170 56)"/><ellipse class="f" cx="170" cy="43" rx="8" ry="13" transform="rotate(120 170 56)"/><ellipse class="f" cx="170" cy="43" rx="8" ry="13" transform="rotate(180 170 56)"/><ellipse class="f" cx="170" cy="43" rx="8" ry="13" transform="rotate(240 170 56)"/><ellipse class="f" cx="170" cy="43" rx="8" ry="13" transform="rotate(300 170 56)"/><circle class="g" cx="170" cy="56" r="7"/></g>',
security:'<path class="g" d="M110 10l50 18v38c0 34-22 54-50 66-28-12-50-32-50-66V28z"/><path class="tickd" d="M88 70l16 16 30-34" pathLength="100"/>',
travel:'<path class="l road" d="M4 126h212"/><g class="bus"><path class="g" d="M36 36h132q18 0 20 18l4 56H36z"/><path class="f" d="M48 48h28v26H48zM84 48h28v26H84zM120 48h28v26h-28zM156 48h12q8 0 9 8l2 18h-23z"/><circle class="g" cx="72" cy="112" r="15"/><circle class="f" cx="72" cy="112" r="6"/><circle class="g" cx="156" cy="112" r="15"/><circle class="f" cx="156" cy="112" r="6"/></g>',
print:'<path class="g" d="M50 60h120v70H50z"/><g class="letter"><path class="f" d="M62 24h96v76H62z"/><path d="M76 44h68M76 58h68M76 72h40" stroke="var(--b)" stroke-width="5"/></g><path class="g" d="M50 60l60 40 60-40v70H50z"/>'
};
function adBox(a,el){
  el.classList.add('ad',a.tone);
  el.innerHTML=`<svg viewBox="0 0 220 140" aria-hidden="true">${ART[a.art]||''}</svg><div><small></small><h3></h3><p></p><a class="btn"></a></div>`;
  el.querySelector('small').textContent=a.sample?'Sample ad':'Advertisement';
  el.querySelector('h3').textContent=a.line;
  el.querySelector('p').textContent=a.name;
  const l=el.querySelector('a');
  if(a.sample||!a.url){l.href='#contact-us';l.textContent='Advertise here';l.onclick=()=>{setRole('Vendor / Service Provider');$('#c-m').value='I would like to advertise my service on AiMarkVent. Category: '+a.name.replace('Your ','')}}
  else{l.href=a.url;l.target='_blank';l.rel='noopener sponsored';l.textContent='Visit vendor'}
  return el;
}
$$('.ban').forEach(b=>{const a=ADS.find(x=>x.art===b.dataset.ban);a?adBox(a,b):b.parentNode.remove()});
$$('.rail').forEach(r=>{
  ADS.forEach(a=>r.append(adBox(a,document.createElement('li'))));
  const sec=r.closest('.ads');let on=!still.matches,over=false,seen=false;
  const move=d=>{const w=r.children[1].offsetLeft-r.children[0].offsetLeft,end=r.scrollWidth-r.clientWidth;
    let x=r.scrollLeft+d*w;if(d>0&&r.scrollLeft>=end-4)x=0;if(d<0&&r.scrollLeft<=4)x=end;r.scrollTo({left:x,behavior:still.matches?'instant':'smooth'})};
  sec.querySelectorAll('[data-ad]').forEach(b=>{const d=+b.dataset.ad;if(!d&&still.matches)b.hidden=true;b.onclick=()=>d?move(d):icon(b,on=!on,'ads')});
  for(const[ev,v]of[['pointerenter',1],['pointerleave',0],['focusin',1],['focusout',0]])r.addEventListener(ev,()=>over=!!v);
  new IntersectionObserver(e=>seen=e[0].isIntersecting,{threshold:.4}).observe(r);
  setInterval(()=>{if(on&&!over&&seen&&!document.hidden)move(1)},AD_SECONDS*1000);
});

/* scroll reveals */
if(!still.matches){
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{rootMargin:'0px 0px -6% 0px'});
  $$('main .s>.wrap>*,.creds dl').forEach(e=>{e.classList.add('rv');io.observe(e)});
}

/* estimator + live budget allocation donut model */
const R=$('#e-f');R.min=0;R.max=FOOTFALL.length-1;R.value=5;
const BUDGETS=[1,2,3,5,7.5,10,15,20,30,50,75,100]; // ₹ Lakhs
const B=$('#e-b');B.min=0;B.max=BUDGETS.length-1;B.value=5;
const fmtRs=lk=>lk>=100?'₹'+(lk/100).toFixed(lk%100?1:0)+' Cr':(lk%1?'₹'+lk.toFixed(1)+'L':'₹'+Math.round(lk)+'L');
const B_BASE={
  mice:[28,30,18,14,10],
  private:[24,36,12,20,8],
  concert:[20,10,32,22,16],
  expo:[30,12,16,28,14],
  civic:[18,16,24,20,22]
};
const B_CATS=[
  {k:'Venue',c:'#34D399'},
  {k:'Catering',c:'#F59E0B'},
  {k:'Sound & AV',c:'#60A5FA'},
  {k:'Stage & Décor',c:'#F6C21C'},
  {k:'Safety & NOC',c:'#FB7185'}
];
let est={},bgtHi=-1,lastBgt=[],lastState={};
function renderRoadmap(tier,on){
  const extra=(on('pyro')?3:0)+(on('liquor')?4:0)+(on('pandal')?2:0);
  const days=tier===1?1:tier===2?7+extra:28+extra;
  const col={1:'#22C55E',2:'#F59E0B',3:'#EF4444'}[tier];
  $('#rm-card').style.setProperty('--rm-c',col);
  $('#rm-lead').textContent=tier===1?tr('Same-day ready'):`${tr('Start')} ${days} ${tr('days ahead')}`;
  const d1=tier===1?'T−1d':`T−${days}d`,d2=tier===1?'T−0d':`T−${Math.max(1,Math.round(days*.68))}d`,d3=tier===1?'T−0d':`T−${Math.max(1,Math.round(days*.32))}d`;
  const steps=[
    {n:'1',t:'Plan & Vendors',d:d1},
    {n:'2',t:'Field Audit',d:d2},
    {n:'3',t:'NOC Routing',d:d3},
    {n:'★',t:'Event Day',d:'T−0d'}
  ];
  $('#rm-steps').innerHTML=steps.map(s=>`<div class="rm-st"><span class="rm-dot">${s.n}</span><span>${tr(s.t)}</span><small>${s.d}</small></div>`).join('');
  return days;
}
function drawQr(seed){
  let h=0;for(let i=0;i<seed.length;i++)h=((h<<5)-h+seed.charCodeAt(i))|0;
  let svg='<rect width="7" height="7" fill="#FCFBF7"/>';
  for(let y=0;y<7;y++){
    for(let x=0;x<7;x++){
      const corner=(x<2&&y<2)||(x>4&&y<2)||(x<2&&y>4);
      const on=corner||(((h>>((x*7+y)%30))&1)===1);
      if(on)svg+=`<rect x="${x+.08}" y="${y+.08}" width=".84" height=".84" rx=".16" fill="${corner?'#163327':'#E86F1A'}"/>`;
    }
  }
  $('#dos-qr').innerHTML=svg;
}
function openDossier(){
  const s=lastState,code=(s.dist||'KKD').replace(/[^A-Za-z]/g,'').slice(0,3).toUpperCase();
  const ref=`AMV-${code}-2026-${String(1000+(Math.abs(s.n*7+s.lk*31)%8999))}`;
  $('#dos-ref').textContent='REF: '+ref;
  $('#dos-meta').innerHTML=`
    <div><dt>${tr('District')}</dt><dd>${tr(s.dist)}</dd></div>
    <div><dt>${tr('Event Category')}</dt><dd>${tr(s.catName)}</dd></div>
    <div><dt>${tr('Footfall Count')}</dt><dd>${s.nn}</dd></div>
    <div><dt>${tr('Estimated Budget')}</dt><dd>${s.bgtStr}</dd></div>
    <div><dt>${tr('Estimated Clearance Timeline')}</dt><dd>${tr(s.time)}</dd></div>
    <div><dt>${tr('Execution Roadmap')}</dt><dd>${tr(s.tierName)}</dd></div>`;
  $('#dos-bgt').innerHTML=lastBgt.map(it=>`<div><b>${fmtRs(it.amt)}</b><small>${tr(it.k)} · ${it.pct}%</small></div>`).join('');
  $('#dos-chips').innerHTML=Object.entries(s.need).map(([k,v])=>`<span class="dos-chip${v?'':' no'}">${v?'✓ ':'— '}${tr(k)}</span>`).join('');
  drawQr(ref+s.catName);
  $('#dos-dlg').showModal();
}
function renderBudget(lk,w){
  const sum=w.reduce((a,b)=>a+b,0);
  const items=B_CATS.map((m,i)=>{const p=Math.round(w[i]/sum*100);return{...m,pct:p,amt:lk*p/100}});
  const diff=100-items.reduce((a,b)=>a+b.pct,0);items[0].pct+=diff;items[0].amt=lk*items[0].pct/100;
  lastBgt=items;
  const C=2*Math.PI*46;let off=0;
  $('#bgt-svg').innerHTML=items.map((it,i)=>{
    const len=C*it.pct/100;
    const s=`<circle cx="58" cy="58" r="46" stroke="${it.c}" stroke-dasharray="${len.toFixed(2)} ${(C-len).toFixed(2)}" stroke-dashoffset="${(-off).toFixed(2)}" data-bi="${i}" class="${bgtHi>=0?(bgtHi===i?'hi':'dim'):''}"/>`;
    off+=len;return s;
  }).join('');
  $('#bgt-leg').innerHTML=items.map((it,i)=>`<button type="button" data-bi="${i}" class="${bgtHi===i?'hi':''}"><i style="background:${it.c}"></i><span>${tr(it.k)}</span><span class="pct">${it.pct}%</span><em>${fmtRs(it.amt)}</em></button>`).join('');
  if(bgtHi>=0){$('#bgt-tot').textContent=fmtRs(items[bgtHi].amt);$('#bgt-lbl').textContent=tr(items[bgtHi].k)}
  else{$('#bgt-tot').textContent=fmtRs(lk)+(lk===100?'+':'');$('#bgt-lbl').textContent=tr('Total')}
  $$('[data-bi]').forEach(el=>{
    el.onpointerenter=()=>{bgtHi=+el.dataset.bi;renderBudget(lk,w)};
    el.onpointerleave=()=>{bgtHi=-1;renderBudget(lk,w)};
    el.onclick=()=>{bgtHi=bgtHi===+el.dataset.bi?-1:+el.dataset.bi;renderBudget(lk,w)};
  });
}
function estimate(){
  const c=$('#e-c').value,n=FOOTFALL[R.value],lk=BUDGETS[B.value],on=k=>$('#e-'+k).checked;
  const pub=c==='concert'||c==='expo';
  let tier=2;
  if(c==='private'&&n<=RULES.privateTier1Max&&!on('audio')&&!on('pandal'))tier=1;
  if(pub||n>=RULES.highRiskFrom||on('audio')||on('pyro')||on('liquor'))tier=3;
  const need={'Police Intimation':tier>1,'Fire Safety NOC':pub||on('pandal')||on('pyro')||n>=RULES.fireNocFrom,'Municipal Ground Permit':pub||c==='civic'||on('pandal'),'Excise Permit':on('liquor'),'Sound Permit':on('audio')||c==='concert'};
  const time={1:'Immediate',2:'1 to 5 Working Days',3:'2 to 4 Weeks'}[tier];
  const name={1:'Tier 1: In-App / No NOC',2:'Tier 2: Routine Permit',3:'Tier 3: High-Risk NOC'}[tier];
  const nn=n.toLocaleString('en-IN')+(n===50000?'+':'');
  const pct=Math.round((R.value/(FOOTFALL.length-1))*100);
  const bpct=Math.round((B.value/(BUDGETS.length-1))*100);
  R.style.setProperty('--pct',pct+'%');
  B.style.setProperty('--pct',bpct+'%');
  $('#o-box').style.setProperty('--tier-bar',{1:'#22C55E',2:'#F59E0B',3:'#EF4444'}[tier]);
  $('#e-fo').textContent=nn+' '+tr('Attendees');R.setAttribute('aria-valuetext',nn);
  $('#e-bo').textContent=fmtRs(lk)+(lk===100?'+':'');B.setAttribute('aria-valuetext',fmtRs(lk));
  $('#o-t').textContent=tr(time);$('#o-tier').textContent=tr(name);
  const w=[...B_BASE[c]];
  if(on('food'))w[1]+=10;
  if(on('audio'))w[2]+=7;
  if(on('pandal'))w[3]+=9;
  if(on('pyro'))w[4]+=6;
  if(on('liquor'))w[4]+=5;
  renderBudget(lk,w);
  renderRoadmap(tier,on);
  lastState={dist:$('#e-d').value,catName:inEnglish($('#e-c').selectedOptions[0]),n,nn,lk,bgtStr:fmtRs(lk)+(lk===100?'+':''),time,tierName:name,need};
  $('#o-l').innerHTML=Object.entries(need).map(([k,v])=>`<li class="${v?'':'off'}"><svg class="i" aria-hidden="true"><use href="#i-${v?'circle-check':'minus'}"/></svg><span>${tr(k)}</span><b>${tr(v?'Required':'Not required')}</b></li>`).join('')
    +(on('food')?`<li><svg class="i" aria-hidden="true"><use href="#i-utensils"/></svg><span>${tr('Use an FSSAI-licensed caterer')}</span></li>`:'');
  est={d:$('#e-d').value,text:['Event: '+inEnglish($('#e-c').selectedOptions[0]),'District: '+$('#e-d').value,'Footfall: '+nn,'Budget: '+fmtRs(lk)+(lk===100?'+':'')+' ('+lastBgt.map(x=>x.k+' '+x.pct+'%').join(', ')+')',
    'Includes: '+($$('#estimator [type=checkbox]:checked').map(x=>inEnglish(x.nextElementSibling)).join(', ')||'none selected'),'Estimate: '+name+' ('+time+')','Approvals: '+(Object.keys(need).filter(k=>need[k]).join(', ')||'none')].join('\n')};
}
$$('#estimator select,#estimator input').forEach(e=>e.addEventListener('input',estimate));
$('#o-go').onclick=()=>{setRole('Event Host / Organizer');$('#c-d').value=est.d;$('#c-m').value=est.text};
$('#dos-open').onclick=openDossier;
$('#dos-x').onclick=()=>$('#dos-dlg').close();
$('#dos-dlg').addEventListener('click',e=>{if(e.target===$('#dos-dlg'))$('#dos-dlg').close()});
$('#dos-go').onclick=()=>{$('#dos-dlg').close();setRole('Event Host / Organizer');$('#c-d').value=est.d;$('#c-m').value=est.text};
$('#dos-copy').onclick=async e=>{const b=e.currentTarget;try{await navigator.clipboard.writeText($('#dos-ref').textContent+'\n'+est.text);b.textContent=tr('Copied');setTimeout(()=>b.textContent=tr('Copy Dossier'),2000)}catch(x){}};
$('#dos-print').onclick=()=>window.print();

/* enquiry form */
const checks={'c-n':v=>v.trim().length>1,'c-p':v=>/^(\+?91|0)?[6-9]\d{9}$/.test(v.replace(/[\s-]/g,'')),'c-e':v=>/^\S+@\S+\.\S+$/.test(v),'c-m':v=>v.trim().length>2};
const check=id=>{const e=$('#'+id),ok=checks[id](e.value);e.setAttribute('aria-invalid',!ok);e.nextElementSibling.hidden=ok;return ok};
Object.keys(checks).forEach(id=>$('#'+id).addEventListener('input',()=>{if($('#'+id).getAttribute('aria-invalid')==='true')check(id)}));
const enquiry=()=>{const v=id=>$('#'+id).value.trim();return{name:v('c-n'),phone:v('c-p'),email:v('c-e'),role:$('[name=role]:checked').value,district:v('c-d'),message:v('c-m')}};
const enquiryText=()=>{const q=enquiry();return['Name: '+q.name,'Phone: '+q.phone,'Email: '+q.email,'Role: '+q.role,'District: '+q.district,'',q.message].join('\r\n')};
const mailLink=()=>'mailto:'+ENQUIRY_EMAIL+'?subject='+encodeURIComponent('Website enquiry: '+enquiry().role)+'&body='+encodeURIComponent(enquiryText());
async function sendEnquiry(){
  if(ENQUIRY_ENDPOINT){try{const r=await fetch(ENQUIRY_ENDPOINT,{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify(enquiry())});
    if(r.ok){$('#c-ok').hidden=true;$('#c-sent').hidden=false;return'sent'}}catch(x){}}
  $('#c-sent').hidden=true;$('#c-out').textContent=enquiryText();$('#c-ok').hidden=false;return ENQUIRY_ENDPOINT?'failed':'ready';
}
$('#cf').onsubmit=async e=>{e.preventDefault();const bad=Object.keys(checks).filter(id=>!check(id));
  if(bad.length)return $('#'+bad[0]).focus();
  if(await sendEnquiry()==='ready')location.href=mailLink()};
$('#c-copy').onclick=async e=>{const b=e.currentTarget;try{await navigator.clipboard.writeText($('#c-out').textContent);b.textContent=tr('Copied')}catch(x){getSelection().selectAllChildren($('#c-out'))}};
estimate();route();if($$('[data-page]').every(e=>e.hidden)){$('[data-page]').hidden=false}if(store('amv-lang')==='te')setLang('te');


/* ===== SIGNATURE MICRO-INTERACTIONS (SCROLL PROGRESS + CURSOR SPOTLIGHT) ===== */
(function(){
  const prog=$('#scroll-prog'),topb=$('.topb');
  const onScroll=()=>{
    const y=scrollY,h=Math.max(1,document.documentElement.scrollHeight-innerHeight);
    if(prog)prog.style.transform=`scaleX(${Math.min(1,Math.max(0,y/h)).toFixed(4)})`;
    if(topb)topb.classList.toggle('scrolled',y>12);
  };
  addEventListener('scroll',onScroll,{passive:true});
  addEventListener('hashchange',()=>setTimeout(onScroll,50));
  onScroll();

  if(matchMedia('(pointer:fine)').matches&&!still.matches){
    $$('.quad>*,.rows>li,.creds div,.lead2>div,.cap4>div,.three>div,.tiers article,.exp-card').forEach(el=>{
      el.classList.add('spot');
      el.addEventListener('pointermove',e=>{
        const r=el.getBoundingClientRect();
        el.style.setProperty('--mx',(e.clientX-r.left)+'px');
        el.style.setProperty('--my',(e.clientY-r.top)+'px');
      });
    });
    // subtle 3D perspective tilt on showcase cards
    $$('.deck,.ad,.lead2>div').forEach(el=>{
      el.classList.add('tilt3d');
      el.addEventListener('pointermove',e=>{
        const r=el.getBoundingClientRect();
        const rx=((e.clientY-r.top)/r.height-.5)*-5;
        const ry=((e.clientX-r.left)/r.width-.5)*5;
        el.style.transform=`perspective(950px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateY(-2px)`;
      });
      el.addEventListener('pointerleave',()=>{el.style.transform=''});
    });
  }
})();

/* ===== QUICK-JUMP COMMAND PALETTE (CTRL+K / CMD+K) ===== */
(function(){
  const dlg=$('#cmd-dlg'),inp=$('#cmd-in'),list=$('#cmd-list');if(!dlg)return;
  const ITEMS=[
    {t:'Home',k:'page',i:'house',fn:()=>go('home')},
    {t:'2D Explainer Videos',k:'video',i:'video',fn:()=>{go('home');setTimeout(()=>$('#challenge').scrollIntoView({behavior:'smooth'}),60)}},
    {t:'Budget & NOC Estimator',k:'tool',i:'wallet',fn:()=>{go('home');setTimeout(()=>$('#estimator').scrollIntoView({behavior:'smooth'}),60)}},
    {t:'Preview Sample NOC Dossier',k:'tool',i:'file-text',fn:()=>{go('home');openDossier()}},
    {t:'Event Solutions & Services',k:'page',i:'calendar-check',fn:()=>go('services')},
    {t:'Single-Window NOC & Approvals',k:'page',i:'shield-check',fn:()=>go('government-approvals')},
    {t:'Verified Vendor Ecosystem',k:'page',i:'store',fn:()=>go('vendors')},
    {t:'Stakeholder Workspaces',k:'page',i:'layout',fn:()=>go('workspaces')},
    {t:'About Us & Leadership',k:'page',i:'building-2',fn:()=>go('about-us')},
    {t:'Resources & FAQs',k:'page',i:'file-text',fn:()=>go('resources')},
    {t:'Contact Us / Enquiry',k:'page',i:'phone',fn:()=>go('contact-us')},
    {t:'Police Intimation / Fire Safety NOC',k:'portal',i:'siren',fn:()=>window.open('https://aimarkvent-customer-portal.vercel.app/permissions','_blank','noopener')},
    {t:'Venue, Catering, AV & Pyrotechnics',k:'portal',i:'sparkles',fn:()=>window.open('https://aimarkvent-customer-portal.vercel.app/book','_blank','noopener')},
    {t:'Access Workspaces (Login)',k:'action',i:'log-in',fn:()=>$('#dlg').showModal()},
    {t:'Open Vendor Portal (My Services)',k:'portal',i:'store',fn:()=>{location.href='./vendor-portal/#services'}},
    {t:'Open Internal Portal (Gov Officer)',k:'portal',i:'landmark',fn:()=>{location.href='./internal-portal/?role=government_official#government'}},
    {t:'Open Internal Portal (Field Ops)',k:'portal',i:'map-pin',fn:()=>{location.href='./internal-portal/?role=field_team#field'}},
    {t:'Open Internal Portal (Backend Audit)',k:'portal',i:'clipboard-check',fn:()=>{location.href='./internal-portal/?role=backend_team#vendors'}},
    {t:'Open Customer Portal (Live)',k:'portal',i:'calendar-check',fn:()=>window.open('https://aimarkvent-customer-portal.vercel.app/dashboard','_blank','noopener')},
    {t:'Open Voice Assistant',k:'ai',i:'mic',fn:()=>$('#va-open').click()},
    {t:'Switch Language (EN / తెలుగు)',k:'lang',i:'globe',fn:()=>setLang(lang==='en'?'te':'en')}
  ];
  let idx=0,filtered=ITEMS;
  function renderCmd(){
    if(!filtered.length){list.innerHTML='<p class="cmd-empty">No matching results.</p>';return}
    list.innerHTML=filtered.map((x,i)=>`<button type="button" class="cmd-item${i===idx?' act':''}" role="option" data-ci="${i}"><svg class="i" aria-hidden="true"><use href="#i-${x.i}"/></svg><span>${x.t}</span><small>${x.k}</small></button>`).join('');
    $$('[data-ci]').forEach(b=>b.onclick=()=>{const it=filtered[+b.dataset.ci];dlg.close();it.fn()});
  }
  function openCmd(){inp.value='';filtered=ITEMS;idx=0;renderCmd();dlg.showModal();setTimeout(()=>inp.focus(),20)}
  $('#cmd-open').onclick=openCmd;
  $('#cmd-x').onclick=()=>dlg.close();
  dlg.addEventListener('click',e=>{if(e.target===dlg)dlg.close()});
  inp.addEventListener('input',()=>{
    const q=inp.value.trim().toLowerCase();
    filtered=q?ITEMS.filter(x=>(x.t+' '+x.k).toLowerCase().includes(q)):ITEMS;
    idx=0;renderCmd();
  });
  inp.addEventListener('keydown',e=>{
    if(e.key==='ArrowDown'){e.preventDefault();idx=(idx+1)%Math.max(1,filtered.length);renderCmd()}
    else if(e.key==='ArrowUp'){e.preventDefault();idx=(idx-1+Math.max(1,filtered.length))%Math.max(1,filtered.length);renderCmd()}
    else if(e.key==='Enter'&&filtered[idx]){e.preventDefault();const it=filtered[idx];dlg.close();it.fn()}
    else if(e.key==='Escape'){e.preventDefault();dlg.close()}
  });
  addEventListener('keydown',e=>{
    if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();dlg.open?dlg.close():openCmd()}
  });
})();
