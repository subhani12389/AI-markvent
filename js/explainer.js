/* ===== 2D ANIMATED EXPLAINER VIDEO REEL ===== */
(function(){
  const cv=$('#exp-canvas');if(!cv)return;
  const ctx=cv.getContext('2d');
  const W=1280,H=720,CH=4,CDUR=7.5,TOTAL=CH*CDUR;
  const T0=3.25,T1=3.95; // diagonal wipe window inside each chapter

  const shell=$('#exp-shell'),tblWrap=$('#vs-tbl-wrap');
  const mVid=$('#vs-m-vid'),mTbl=$('#vs-m-tbl');
  const playBtn=$('#exp-play'),bigPlay=$('#exp-bigplay'),dlBtn=$('#exp-dl');
  const timeEl=$('#exp-time'),segs=$$('.exp-seg i'),cards=$$('.exp-card');

  const clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v));
  const easeOut=t=>1-Math.pow(1-clamp(t),3);
  const easeInOut=t=>{t=clamp(t);return t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2};
  const backOut=t=>{t=clamp(t);const c1=1.70158,c3=c1+1;return 1+c3*Math.pow(t-1,3)+c1*Math.pow(t-1,2)};
  const fmt=s=>'0:'+String(Math.floor(clamp(s,0,TOTAL))).padStart(2,'0');

  const DATA=[
    {
      bTitle:'Fragmented Coordination',bSub:'Phone calls, emails, and spreadsheets lead to lost context and delays.',
      aTitle:'Unified Workspace Matrix',aSub:'Single digital command center connecting organizers, vendors, field & authorities.',
      bTitleTe:'విడివిడి సమన్వయం',bSubTe:'ఫోన్ కాల్స్, ఈమెయిల్స్, స్ప్రెడ్‌షీట్ల వల్ల సమాచారం తప్పిపోయి ఆలస్యం అవుతుంది.',
      aTitleTe:'ఏకీకృత వర్క్‌స్పేస్',aSubTe:'నిర్వాహకులు, వెండర్లు, క్షేత్ర బృందాలు, అధికారులను కలిపే ఒకే డిజిటల్ కేంద్రం.',
      slug:'coordination'
    },
    {
      bTitle:'Permission & NOC Hurdles',bSub:'Unclear checklists & physical follow-ups across Police, Fire & Municipal bodies.',
      aTitle:'Single-Window Application Routing',aSub:'Guided checklists & real-time tracking for district-wise regulatory clearances.',
      bTitleTe:'అనుమతులు & NOC అడ్డంకులు',bSubTe:'పోలీసు, అగ్నిమాపక, మున్సిపల్ కార్యాలయాల చుట్టూ తిరగడం, స్పష్టత లేని చెక్‌లిస్టులు.',
      aTitleTe:'సింగిల్ విండో దరఖాస్తు',aSubTe:'జిల్లాల వారీ అనుమతులకు మార్గదర్శక చెక్‌లిస్టులు, రియల్ టైమ్ ట్రాకింగ్.',
      slug:'permissions-noc'
    },
    {
      bTitle:'Vendor & Pricing Friction',bSub:'Unreliable quality, unverified suppliers, and opaque pricing create budget risks.',
      aTitle:'Ground-Verified Vendor Network',aSub:'Geo-tagged on-site audits, transparent quotes, and structured payment logging.',
      bTitleTe:'వెండర్ & ధరల సమస్యలు',bSubTe:'నమ్మకం లేని నాణ్యత, ధృవీకరణ లేని సరఫరాదారులు, అస్పష్ట ధరల వల్ల బడ్జెట్ రిస్క్.',
      aTitleTe:'క్షేత్రస్థాయిలో ధృవీకరించిన వెండర్లు',aSubTe:'జియో-ట్యాగ్ ఆడిట్లు, పారదర్శక కొటేషన్లు, క్రమబద్ధమైన చెల్లింపు రికార్డులు.',
      slug:'verified-vendors'
    },
    {
      bTitle:'Accountability Gaps',bSub:'Untracked handoffs & zero real-time visibility cause last-minute bottlenecks.',
      aTitle:'SLA-Tracked Workflows',aSub:'Closed-loop monitoring, escalation flags, and real-time status visibility.',
      bTitleTe:'జవాబుదారీతనం లోపాలు',bSubTe:'ట్రాకింగ్ లేకపోవడం వల్ల చివరి నిమిషంలో ఆటంకాలు.',
      aTitleTe:'SLA ట్రాకింగ్ ప్రక్రియలు',aSubTe:'నిరంతర పర్యవేక్షణ, ఎస్కలేషన్ హెచ్చరికలు, రియల్ టైమ్ స్థితి.',
      slug:'sla-workflows'
    }
  ];

  let elapsed=still.matches?5.5:0;
  let playing=false,inView=false,lastTs=0,recording=false,recObj=null,recChunks=[];
  const font=(sz,wt=700)=>`${wt} ${sz}px "${lang==='te'?'Anek Telugu':'Anek Latin'}","Inter",system-ui,sans-serif`;

  /* shared canvas drawing helpers */
  function rr(x,y,w,h,r){ctx.beginPath();ctx.roundRect(x,y,w,h,r)}
  const BOKEH=Array.from({length:18},(_,i)=>({
    x:(i*137)%1280,y:(i*97)%540,r:1.8+(i%4)*1.1,sp:.12+(i%5)*.06,ph:i*.8
  }));
  function bg(isAfter,lt){
    const g=ctx.createLinearGradient(0,0,W,H);
    if(isAfter){g.addColorStop(0,'#061817');g.addColorStop(.52,'#0C2B27');g.addColorStop(1,'#09172E')}
    else{g.addColorStop(0,'#1B0F16');g.addColorStop(.55,'#1C1220');g.addColorStop(1,'#0E1320')}
    ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
    // subtle motion grid
    ctx.save();ctx.strokeStyle=isAfter?'rgba(52,211,153,.06)':'rgba(248,113,113,.05)';ctx.lineWidth=1;
    const off=(lt*18)%64;
    for(let x=-64;x<W+64;x+=64){ctx.beginPath();ctx.moveTo(x+off,0);ctx.lineTo(x+off,H);ctx.stroke()}
    for(let y=0;y<H;y+=64){ctx.beginPath();ctx.moveTo(0,y);ctx.lineTo(W,y);ctx.stroke()}
    ctx.restore();
    // drifting cinema bokeh particles
    ctx.save();
    BOKEH.forEach((b,i)=>{
      const bx=(b.x+lt*26*b.sp+W)%W;
      const by=b.y+Math.sin(lt*1.1+b.ph)*16;
      ctx.globalAlpha=.14+.14*(Math.sin(lt*1.8+b.ph)*.5+.5);
      ctx.beginPath();ctx.arc(bx,by,b.r,0,Math.PI*2);
      ctx.fillStyle=isAfter?(i%3===0?'#F6C21C':'#34D399'):(i%3===0?'#FB923C':'#F87171');
      ctx.fill();
    });
    ctx.restore();
    // ambient glow orbs
    const rad=ctx.createRadialGradient(isAfter?W*.5:W*.5,H*.42,10,isAfter?W*.5:W*.5,H*.42,500);
    rad.addColorStop(0,isAfter?'rgba(52,211,153,.19)':'rgba(248,113,113,.15)');
    rad.addColorStop(.55,isAfter?'rgba(246,194,28,.06)':'rgba(251,146,60,.04)');
    rad.addColorStop(1,'transparent');
    ctx.fillStyle=rad;ctx.fillRect(0,0,W,H);
    // subtle corner framing reticles (broadcast studio feel)
    ctx.save();ctx.strokeStyle=isAfter?'rgba(246,194,28,.28)':'rgba(252,165,165,.22)';ctx.lineWidth=2;
    [[18,18,1,1],[W-18,18,-1,1],[18,H-18,1,-1],[W-18,H-18,-1,-1]].forEach(([x,y,dx,dy])=>{
      ctx.beginPath();ctx.moveTo(x+dx*24,y);ctx.lineTo(x,y);ctx.lineTo(x,y+dy*24);ctx.stroke();
    });
    ctx.restore();
    // subtle cinematic vignette
    const vig=ctx.createRadialGradient(W/2,H/2,W*.26,W/2,H/2,W*.68);
    vig.addColorStop(0,'transparent');vig.addColorStop(1,'rgba(2,6,12,.45)');
    ctx.fillStyle=vig;ctx.fillRect(0,0,W,H);
  }

  function badge(ch,isAfter){
    ctx.save();
    ctx.textAlign='left';
    const label=`0${ch+1} / 04  ·  `+(isAfter?(lang==='te'?'AiMarkVent తో':'WITH AIMARKVENT'):(lang==='te'?'ముందు':'BEFORE'));
    ctx.font=font(19,800);
    const tw=ctx.measureText(label).width;
    rr(34,26,tw+46,42,21);
    ctx.fillStyle=isAfter?'rgba(16,185,129,.22)':'rgba(239,68,68,.22)';ctx.fill();
    ctx.strokeStyle=isAfter?'#34D399':'#F87171';ctx.lineWidth=2;ctx.stroke();
    ctx.beginPath();ctx.arc(56,47,5.5,0,Math.PI*2);
    ctx.fillStyle=isAfter?'#34D399':'#F87171';ctx.fill();
    ctx.fillStyle='#FFFFFF';ctx.textBaseline='middle';ctx.fillText(label,70,48);
    ctx.restore();
  }

  function caption(ch,isAfter,lt){
    const d=DATA[ch];
    const title=isAfter?(lang==='te'?d.aTitleTe:d.aTitle):(lang==='te'?d.bTitleTe:d.bTitle);
    const sub=isAfter?(lang==='te'?d.aSubTe:d.aSub):(lang==='te'?d.bSubTe:d.bSub);
    const anim=isAfter?easeOut((lt-T1+.1)/.5):easeOut(lt/.45);
    ctx.save();
    ctx.textAlign='left';
    ctx.globalAlpha=anim;
    const y=H-148+(1-anim)*18;
    const grad=ctx.createLinearGradient(0,H-175,0,H);
    grad.addColorStop(0,'rgba(4,10,16,0)');grad.addColorStop(.32,'rgba(4,10,16,.84)');grad.addColorStop(1,'rgba(4,10,16,.96)');
    ctx.fillStyle=grad;ctx.fillRect(0,H-175,W,175);
    // accent bar
    rr(42,y+12,7,82,4);ctx.fillStyle=isAfter?'#F6C21C':'#F87171';ctx.fill();
    ctx.fillStyle=isAfter?'#F6C21C':'#FCA5A5';
    ctx.font=font(38,800);ctx.textBaseline='top';ctx.fillText(title,66,y+8);
    ctx.fillStyle='rgba(235,241,247,.9)';
    ctx.font=font(24,500);ctx.fillText(sub,66,y+60,W-120);
    ctx.restore();
  }

  function checkCircle(x,y,r,fill,sc=1){
    if(sc<=0.01)return;
    ctx.save();ctx.translate(x,y);ctx.scale(sc,sc);
    ctx.beginPath();ctx.arc(0,0,r,0,Math.PI*2);ctx.fillStyle=fill;ctx.fill();
    ctx.beginPath();ctx.moveTo(-r*.42,0);ctx.lineTo(-r*.1,r*.34);ctx.lineTo(r*.45,-r*.32);
    ctx.strokeStyle='#062016';ctx.lineWidth=Math.max(3,r*.2);ctx.lineCap='round';ctx.lineJoin='round';ctx.stroke();
    ctx.restore();
  }

  function xCircle(x,y,r,sc=1){
    if(sc<=0.01)return;
    ctx.save();ctx.translate(x,y);ctx.scale(sc,sc);
    ctx.beginPath();ctx.arc(0,0,r,0,Math.PI*2);ctx.fillStyle='#EF4444';ctx.fill();
    ctx.strokeStyle='#fff';ctx.lineWidth=Math.max(3,r*.18);ctx.lineCap='round';
    ctx.beginPath();ctx.moveTo(-r*.34,-r*.34);ctx.lineTo(r*.34,r*.34);ctx.moveTo(r*.34,-r*.34);ctx.lineTo(-r*.34,r*.34);ctx.stroke();
    ctx.restore();
  }

  function pillNode(cx,cy,w,h,label,stroke,bgc,sub){
    ctx.save();
    rr(cx-w/2,cy-h/2,w,h,18);ctx.fillStyle=bgc;ctx.fill();
    ctx.strokeStyle=stroke;ctx.lineWidth=2.5;ctx.stroke();
    ctx.fillStyle='#FFFFFF';ctx.textAlign='center';ctx.textBaseline='middle';
    ctx.font=font(22,700);ctx.fillText(label,cx,sub?cy-10:cy);
    if(sub){ctx.fillStyle='rgba(216,225,236,.76)';ctx.font=font(16,500);ctx.fillText(sub,cx,cy+17)}
    ctx.restore();
  }

  /* ===== CHAPTER 1: COORDINATION ===== */
  function drawC1Before(lt){
    const cx=W/2,cy=290;
    const pts=[
      {x:250,y:190,lbl:'Phone Calls',ic:'phone',col:'#F87171'},
      {x:1025,y:185,lbl:'Email Threads',ic:'mail',col:'#FB923C'},
      {x:265,y:410,lbl:'Spreadsheets',ic:'grid',col:'#FBBF24'},
      {x:1015,y:410,lbl:'WhatsApp',ic:'chat',col:'#F87171'}
    ];
    // tangled dashed red lines
    pts.forEach((p,i)=>{
      const jx=Math.sin(lt*4.5+i*2.1)*12,jy=Math.cos(lt*3.8+i*1.7)*10;
      ctx.save();ctx.strokeStyle='rgba(248,113,113,.65)';ctx.lineWidth=3.5;ctx.setLineDash([12,10]);ctx.lineDashOffset=-lt*55*(i%2?1:-1);
      ctx.beginPath();ctx.moveTo(p.x+jx,p.y+jy);ctx.bezierCurveTo(cx+(i%2?-140:140),cy-90+i*45,cx+(i%2?120:-120),cy+70-i*25,cx,cy);ctx.stroke();ctx.restore();
    });
    // lost context warning particles
    for(let i=0;i<6;i++){
      const pr=(lt*.65+i*.17)%1,p=pts[i%4];
      const px=p.x+(cx-p.x)*pr+Math.sin(pr*14+i)*22;
      const py=p.y+(cy-p.y)*pr+Math.cos(pr*12+i)*18;
      ctx.save();ctx.globalAlpha=Math.sin(pr*Math.PI)*.9;
      ctx.beginPath();ctx.arc(px,py,14,0,Math.PI*2);ctx.fillStyle='#EF4444';ctx.fill();
      ctx.fillStyle='#fff';ctx.font=font(18,800);ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText('!',px,py+1);ctx.restore();
    }
    // outer chaotic cards
    pts.forEach((p,i)=>{
      const sh=Math.sin(lt*6+i*1.9)*7;
      ctx.save();ctx.translate(p.x+sh,p.y+Math.cos(lt*4.2+i)*5);ctx.rotate(Math.sin(lt*3.1+i)*.05);
      rr(-105,-52,210,104,16);ctx.fillStyle='#281820';ctx.fill();
      ctx.strokeStyle=p.col;ctx.lineWidth=2.5;ctx.stroke();
      ctx.fillStyle=p.col;ctx.textAlign='center';ctx.font=font(21,700);ctx.textBaseline='middle';
      ctx.fillText(p.lbl,0,p.ic==='grid'?22:26);
      // mini vector icon
      ctx.strokeStyle=p.col;ctx.lineWidth=3.5;ctx.fillStyle='rgba(248,113,113,.15)';
      if(p.ic==='phone'){ctx.beginPath();ctx.arc(0,-16,18,0,Math.PI*2);ctx.fill();ctx.stroke();ctx.beginPath();ctx.moveTo(-8,-20);ctx.lineTo(-4,-12);ctx.lineTo(4,-10);ctx.lineTo(9,-15);ctx.stroke()}
      if(p.ic==='mail'){rr(-22,-32,44,30,4);ctx.fill();ctx.stroke();ctx.beginPath();ctx.moveTo(-22,-32);ctx.lineTo(0,-14);ctx.lineTo(22,-32);ctx.stroke()}
      if(p.ic==='grid'){rr(-22,-34,44,32,3);ctx.fill();ctx.stroke();ctx.beginPath();ctx.moveTo(-22,-22);ctx.lineTo(22,-22);ctx.moveTo(-6,-34);ctx.lineTo(-6,-2);ctx.moveTo(8,-34);ctx.lineTo(8,-2);ctx.stroke()}
      if(p.ic==='chat'){rr(-22,-34,44,28,8);ctx.fill();ctx.stroke();ctx.beginPath();ctx.moveTo(-8,-6);ctx.lineTo(-14,3);ctx.lineTo(-2,-6);ctx.stroke()}
      ctx.restore();
    });
    // stressed center organizer + delay clock
    ctx.save();ctx.translate(cx,cy);
    const pulse=1+Math.sin(lt*7)*.05;
    ctx.beginPath();ctx.arc(0,0,76*pulse,0,Math.PI*2);ctx.fillStyle='rgba(239,68,68,.16)';ctx.fill();
    ctx.beginPath();ctx.arc(0,0,60,0,Math.PI*2);ctx.fillStyle='#2B171D';ctx.fill();
    ctx.strokeStyle='#F87171';ctx.lineWidth=4;ctx.stroke();
    ctx.fillStyle='#fff';ctx.textAlign='center';ctx.textBaseline='middle';
    ctx.font=font(20,800);ctx.fillText('LOST',0,-10);ctx.fillText('CONTEXT',0,15);
    // delay badge
    const bx=68,by=-56;
    rr(bx-48,by-18,96,36,18);ctx.fillStyle='#EF4444';ctx.fill();
    ctx.fillStyle='#fff';ctx.font=font(16,800);ctx.fillText('DELAY!',bx,by+1);
    ctx.restore();
  }

  function drawC1After(lt){
    const t=clamp((lt-T1+.15)/.9);
    const cx=W/2,cy=290;
    const nodes=[
      {x:250,y:175,lbl:'Organizers',sub:'Live Plan'},
      {x:1030,y:175,lbl:'Vendors',sub:'Quotes Sync'},
      {x:250,y:410,lbl:'Field Team',sub:'GPS Audits'},
      {x:1030,y:410,lbl:'Authorities',sub:'NOC Desk'}
    ];
    // clean glowing bezier beams + synced data dots
    nodes.forEach((n,i)=>{
      ctx.save();
      ctx.strokeStyle='rgba(52,211,153,.5)';ctx.lineWidth=4;
      ctx.beginPath();ctx.moveTo(cx,cy);ctx.lineTo(cx+(n.x-cx)*easeOut(t),cy+(n.y-cy)*easeOut(t));ctx.stroke();
      const pr=((lt*.75)+i*.25)%1;
      const px=cx+(n.x-cx)*pr,py=cy+(n.y-cy)*pr;
      ctx.beginPath();ctx.arc(px,py,7.5,0,Math.PI*2);ctx.fillStyle='#F6C21C';ctx.shadowColor='#F6C21C';ctx.shadowBlur=14;ctx.fill();
      const px2=n.x+(cx-n.x)*pr,py2=n.y+(cy-n.y)*pr;
      ctx.beginPath();ctx.arc(px2,py2,6,0,Math.PI*2);ctx.fillStyle='#34D399';ctx.shadowColor='#34D399';ctx.shadowBlur=12;ctx.fill();
      ctx.restore();
    });
    // pulsing outer radar ring
    for(let k=0;k<2;k++){
      const pr=((lt*.5)+k*.5)%1;
      ctx.save();ctx.globalAlpha=(1-pr)*.45;ctx.strokeStyle='#34D399';ctx.lineWidth=3;
      ctx.beginPath();ctx.arc(cx,cy,78+pr*120,0,Math.PI*2);ctx.stroke();ctx.restore();
    }
    // outer synced cards
    nodes.forEach((n,i)=>{
      const sc=backOut((lt-T1-i*.08)/.45);
      ctx.save();ctx.translate(n.x,n.y);ctx.scale(sc,sc);
      pillNode(0,0,224,96,n.lbl,'#34D399','rgba(13,44,40,.94)',n.sub);
      checkCircle(94,-38,16,'#34D399',1);
      ctx.restore();
    });
    // central AiMarkVent hub
    const hc=backOut((lt-T1)/.45);
    ctx.save();ctx.translate(cx,cy);ctx.scale(hc,hc);
    ctx.beginPath();
    for(let i=0;i<6;i++){const a=Math.PI/3*i-Math.PI/6;const rx=Math.cos(a)*92,ry=Math.sin(a)*92;i?ctx.lineTo(rx,ry):ctx.moveTo(rx,ry)}
    ctx.closePath();
    const hg=ctx.createLinearGradient(-80,-80,80,80);hg.addColorStop(0,'#E06514');hg.addColorStop(1,'#F6C21C');
    ctx.fillStyle='#0F2B28';ctx.fill();ctx.lineWidth=6;ctx.strokeStyle=hg;ctx.stroke();
    ctx.fillStyle='#fff';ctx.textAlign='center';ctx.textBaseline='middle';
    ctx.font=font(24,800);ctx.fillText('AiMark',0,-12);
    ctx.fillStyle='#F6C21C';ctx.fillText('Vent Hub',0,18);
    ctx.restore();
  }

  /* ===== CHAPTER 2: PERMISSIONS & NOC ===== */
  function drawC2Before(lt){
    const depts=[{x:320,lbl:'Police'},{x:640,lbl:'Fire Dept'},{x:960,lbl:'Municipal'}];
    // back-and-forth dashed zig-zag paths
    ctx.save();ctx.strokeStyle='rgba(248,113,113,.65)';ctx.lineWidth=4;ctx.setLineDash([10,10]);ctx.lineDashOffset=-lt*48;
    ctx.beginPath();ctx.moveTo(150,360);ctx.quadraticCurveTo(235,140,320,255);ctx.quadraticCurveTo(480,450,640,255);ctx.quadraticCurveTo(800,115,960,255);ctx.stroke();ctx.restore();
    // 3 distant silos
    depts.forEach((d,i)=>{
      ctx.save();ctx.translate(d.x,255);
      rr(-105,-88,210,168,16);ctx.fillStyle='#291820';ctx.fill();ctx.strokeStyle='#F87171';ctx.lineWidth=2.5;ctx.stroke();
      // pillar roof
      ctx.beginPath();ctx.moveTo(-70,-28);ctx.lineTo(0,-66);ctx.lineTo(70,-28);ctx.closePath();ctx.fillStyle='rgba(248,113,113,.28)';ctx.fill();
      for(let c=-44;c<=44;c+=29){ctx.fillStyle='rgba(248,113,113,.35)';ctx.fillRect(c-5,-22,10,44)}
      ctx.fillStyle='#fff';ctx.textAlign='center';ctx.font=font(23,700);ctx.textBaseline='middle';ctx.fillText(d.lbl,0,48);
      xCircle(88,-72,18,0.85+Math.sin(lt*6+i)*.12);
      ctx.restore();
    });
    // bouncing confused dossier
    const bp=(lt*.55)%1;
    const fx=150+bp*840;
    const fy=295+Math.sin(bp*Math.PI*6)*82;
    ctx.save();ctx.translate(fx,fy);ctx.rotate(Math.sin(lt*8)*.16);
    rr(-32,-40,64,80,8);ctx.fillStyle='#FFFDF8';ctx.fill();
    ctx.fillStyle='#EF4444';ctx.font=font(36,900);ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText('?',0,2);
    ctx.restore();
    // waiting bar
    rr(240,418,800,38,19);ctx.fillStyle='rgba(239,68,68,.16)';ctx.fill();ctx.strokeStyle='#F87171';ctx.lineWidth=2;ctx.stroke();
    ctx.fillStyle='#FCA5A5';ctx.textAlign='center';ctx.textBaseline='middle';ctx.font=font(20,700);
    ctx.fillText('Repeated Physical Follow-ups  ·  Missing Forms',W/2,438);
  }

  function drawC2After(lt){
    const t=clamp((lt-T1+.1)/1.2);
    const depts=[{y:175,lbl:'Police NOC'},{y:290,lbl:'Fire Safety NOC'},{y:405,lbl:'Municipal Permit'}];
    // checklist dossier on left
    const dc=backOut((lt-T1)/.45);
    ctx.save();ctx.translate(230,290);ctx.scale(dc,dc);
    rr(-120,-138,240,276,20);ctx.fillStyle='#FFFDF8';ctx.fill();
    ctx.fillStyle='#163327';rr(-100,-118,200,38,10);ctx.fill();
    ctx.fillStyle='#F6C21C';ctx.font=font(18,800);ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText('GUIDED CHECKLIST',0,-98);
    ['Venue & Layout','Fire & Safety','Sound & Crowd'].forEach((s,i)=>{
      const iy=-42+i*62;
      checkCircle(-74,iy,14,'#1C6B43',backOut((lt-T1-.15-i*.18)/.35));
      ctx.fillStyle='#1F1711';ctx.textAlign='left';ctx.font=font(20,700);ctx.fillText(s,-48,iy+1);
    });
    ctx.restore();
    // center single-window hub
    const sc=backOut((lt-T1-.1)/.45);
    ctx.save();ctx.translate(580,290);ctx.scale(sc,sc);
    rr(-100,-84,200,168,24);ctx.fillStyle='#0F2B28';ctx.fill();
    const hg=ctx.createLinearGradient(-90,-70,90,70);hg.addColorStop(0,'#F28C0F');hg.addColorStop(1,'#F6C21C');
    ctx.strokeStyle=hg;ctx.lineWidth=5;ctx.stroke();
    ctx.fillStyle='#F6C21C';ctx.textAlign='center';ctx.textBaseline='middle';
    ctx.font=font(24,800);ctx.fillText('SINGLE',0,-16);ctx.fillStyle='#fff';ctx.fillText('WINDOW',0,16);
    ctx.restore();
    // input beam
    ctx.save();ctx.strokeStyle='#F6C21C';ctx.lineWidth=5;
    ctx.beginPath();ctx.moveTo(350,290);ctx.lineTo(480,290);ctx.stroke();ctx.restore();
    // routed beams + stamped approvals
    depts.forEach((d,i)=>{
      const p=easeOut((lt-T1-.35-i*.18)/.55);
      ctx.save();ctx.strokeStyle='rgba(52,211,153,.4)';ctx.lineWidth=5;
      ctx.beginPath();ctx.moveTo(680,290);ctx.bezierCurveTo(790,290,790,d.y,890,d.y);ctx.stroke();
      const bx=680+210*((lt*.9+i*.22)%1);
      ctx.beginPath();ctx.arc(bx,290+(d.y-290)*easeInOut((bx-680)/210),7.5,0,Math.PI*2);ctx.fillStyle='#F6C21C';ctx.fill();
      ctx.restore();
      const ds=backOut((lt-T1-.45-i*.18)/.45);
      ctx.save();ctx.translate(1025,d.y);ctx.scale(ds,ds);
      pillNode(0,0,264,78,d.lbl,'#34D399','rgba(13,44,40,.95)','Approved · Tracked');
      checkCircle(112,-28,17,'#34D399',p);
      ctx.restore();
    });
    // live tracking progress pill at bottom of stage
    const pct=Math.round(easeOut((lt-T1)/.95)*100);
    rr(240,468,800,18,9);ctx.fillStyle='rgba(255,255,255,.14)';ctx.fill();
    rr(240,468,Math.max(20,8*pct),18,9);ctx.fillStyle='#34D399';ctx.fill();
  }

  /* ===== CHAPTER 3: VENDORS & PRICING ===== */
  function drawC3Before(lt){
    // left: unverified supplier silhouettes with dropping stars
    ctx.save();ctx.translate(335,280);
    rr(-195,-145,390,290,20);ctx.fillStyle='#281820';ctx.fill();ctx.strokeStyle='#F87171';ctx.lineWidth=2.5;ctx.stroke();
    ctx.fillStyle='#FCA5A5';ctx.textAlign='center';ctx.font=font(22,800);ctx.fillText('UNVERIFIED SUPPLIERS',0,-102);
    [-110,0,110].forEach((ox,i)=>{
      const wobble=Math.sin(lt*5+i)*4;
      ctx.beginPath();ctx.arc(ox,-16+wobble,28,0,Math.PI*2);ctx.fillStyle='rgba(248,113,113,.25)';ctx.fill();
      ctx.strokeStyle='#F87171';ctx.lineWidth=2.5;ctx.stroke();
      ctx.fillStyle='#fff';ctx.font=font(28,800);ctx.textBaseline='middle';ctx.fillText('?',ox,-14+wobble);
      // dropping red rating bar
      rr(ox-34,42,68,10,5);ctx.fillStyle='rgba(255,255,255,.14)';ctx.fill();
      const fw=20+(Math.sin(lt*4+i*1.5)*.5+.5)*22;
      rr(ox-34,42,fw,10,5);ctx.fillStyle='#EF4444';ctx.fill();
    });
    ctx.fillStyle='rgba(255,255,255,.75)';ctx.font=font(20,600);ctx.fillText('Quality Unchecked',0,104);
    ctx.restore();
    // right: opaque price tag & tipping budget scale
    ctx.save();ctx.translate(925,280);
    rr(-195,-145,390,290,20);ctx.fillStyle='#281820';ctx.fill();ctx.strokeStyle='#FB923C';ctx.lineWidth=2.5;ctx.stroke();
    ctx.fillStyle='#FDBA74';ctx.textAlign='center';ctx.font=font(22,800);ctx.fillText('OPAQUE PRICING',0,-102);
    const tilt=Math.sin(lt*3.2)*.14+.1;
    ctx.save();ctx.rotate(tilt);
    rr(-118,-38,236,76,14);ctx.fillStyle='#3A1E24';ctx.fill();ctx.strokeStyle='#EF4444';ctx.lineWidth=3;ctx.stroke();
    ctx.fillStyle='#FCA5A5';ctx.font=font(42,900);ctx.textBaseline='middle';ctx.fillText('₹  ???',0,2);
    ctx.restore();
    rr(-100,72,200,40,20);ctx.fillStyle='#EF4444';ctx.fill();
    ctx.fillStyle='#fff';ctx.font=font(20,800);ctx.textBaseline='middle';ctx.fillText('BUDGET RISK',0,93);
    ctx.restore();
  }

  function drawC3After(lt){
    // left: GPS geo-tag radar pin + verified badge
    const sc=backOut((lt-T1)/.45);
    ctx.save();ctx.translate(320,285);ctx.scale(sc,sc);
    rr(-195,-150,390,300,22);ctx.fillStyle='rgba(12,42,38,.94)';ctx.fill();ctx.strokeStyle='#34D399';ctx.lineWidth=3;ctx.stroke();
    // radar rings
    for(let k=0;k<2;k++){
      const pr=((lt*.65)+k*.5)%1;
      ctx.save();ctx.globalAlpha=(1-pr)*.65;ctx.strokeStyle='#F6C21C';ctx.lineWidth=3;
      ctx.beginPath();ctx.arc(0,-10,28+pr*85,0,Math.PI*2);ctx.stroke();ctx.restore();
    }
    // pin shape
    ctx.beginPath();ctx.moveTo(0,40);ctx.bezierCurveTo(-48,-10,-52,-80,0,-80);ctx.bezierCurveTo(52,-80,48,-10,0,40);ctx.closePath();
    ctx.fillStyle='#F28C0F';ctx.fill();
    ctx.beginPath();ctx.arc(0,-34,19,0,Math.PI*2);ctx.fillStyle='#FFFDF8';ctx.fill();
    // verified badge stamp
    checkCircle(118,-78,34,'#34D399',backOut((lt-T1-.35)/.45));
    ctx.fillStyle='#fff';ctx.textAlign='center';ctx.font=font(23,800);ctx.fillText('GPS + On-Site Audit',0,88);
    ctx.fillStyle='#34D399';ctx.font=font(18,700);ctx.fillText('GST · FSSAI · Verified Badge',0,118);
    ctx.restore();
    // right: transparent quote bars + structured payment log
    const rc=backOut((lt-T1-.15)/.45);
    ctx.save();ctx.translate(930,285);ctx.scale(rc,rc);
    rr(-215,-150,430,300,22);ctx.fillStyle='#FFFDF8';ctx.fill();
    ctx.fillStyle='#163327';ctx.textAlign='left';ctx.font=font(23,800);ctx.fillText('Transparent Quotes & Payouts',-185,-106);
    const items=[
      {l:'Venue & AV',p:.78,amt:'₹ Fixed',col:'#1C6B43'},
      {l:'Catering',p:.62,amt:'₹ Logged',col:'#E86F1A'},
      {l:'Stage & Rig',p:.54,amt:'₹ Verified',col:'#2563EB'}
    ];
    items.forEach((it,i)=>{
      const iy=-46+i*62,fill=easeOut((lt-T1-.25-i*.15)/.55)*it.p;
      ctx.fillStyle='#1F1711';ctx.font=font(19,700);ctx.textAlign='left';ctx.fillText(it.l,-185,iy-12);
      ctx.fillStyle='#1C6B43';ctx.textAlign='right';ctx.font=font(18,800);ctx.fillText(it.amt,185,iy-12);
      rr(-185,iy,370,18,9);ctx.fillStyle='#EFE7D6';ctx.fill();
      rr(-185,iy,Math.max(16,370*fill),18,9);ctx.fillStyle=it.col;ctx.fill();
    });
    checkCircle(165,-112,18,'#1C6B43',backOut((lt-T1-.55)/.4));
    ctx.restore();
  }

  /* ===== CHAPTER 4: ACCOUNTABILITY & SLA ===== */
  function drawC4Before(lt){
    const xs=[220,520,820];
    // broken handoff rail with dark missing gap
    ctx.save();ctx.strokeStyle='#F87171';ctx.lineWidth=6;ctx.setLineDash([12,12]);
    ctx.beginPath();ctx.moveTo(xs[0]+75,260);ctx.lineTo(xs[1]-75,260);ctx.stroke();ctx.restore();
    // big dark gap between stage 2 and event day
    ctx.save();rr(585,200,170,120,16);ctx.fillStyle='rgba(239,68,68,.12)';ctx.fill();ctx.strokeStyle='#EF4444';ctx.lineWidth=3;ctx.setLineDash([8,8]);ctx.stroke();
    ctx.fillStyle='#FCA5A5';ctx.textAlign='center';ctx.textBaseline='middle';ctx.font=font(20,800);ctx.fillText('ZERO',670,248);ctx.fillText('VISIBILITY',670,275);ctx.restore();
    // dropping baton
    const dp=(lt*.7)%1;
    ctx.save();ctx.translate(670,190+dp*195);ctx.rotate(dp*3.4);
    rr(-20,-10,40,20,8);ctx.fillStyle='#FB923C';ctx.fill();ctx.restore();
    // nodes
    pillNode(xs[0],260,170,86,'Handoff 1','#F87171','rgba(40,24,32,.95)','Untracked');
    pillNode(xs[1],260,170,86,'Handoff 2','#F87171','rgba(40,24,32,.95)','Lost?');
    // crashing red wall at Event Day
    const shake=Math.sin(lt*16)*3;
    ctx.save();ctx.translate(1055+shake,265);
    rr(-105,-118,210,236,16);ctx.fillStyle='#7F1D1D';ctx.fill();ctx.strokeStyle='#F87171';ctx.lineWidth=4;ctx.stroke();
    ctx.fillStyle='#fff';ctx.textAlign='center';ctx.textBaseline='middle';ctx.font=font(26,900);
    ctx.fillText('EVENT',0,-28);ctx.fillText('DAY',0,6);
    ctx.fillStyle='#FCA5A5';ctx.font=font(18,800);ctx.fillText('BOTTLENECK!',0,54);
    ctx.restore();
  }

  function drawC4After(lt){
    const stages=[
      {x:185,lbl:'Request'},
      {x:475,lbl:'Audit'},
      {x:765,lbl:'Approval'},
      {x:1055,lbl:'Execution'}
    ];
    // crisp closed-loop emerald rail
    const prog=easeOut((lt-T1)/.85);
    ctx.save();ctx.strokeStyle='rgba(255,255,255,.15)';ctx.lineWidth=10;
    ctx.beginPath();ctx.moveTo(185,295);ctx.lineTo(1055,295);ctx.stroke();
    ctx.strokeStyle='#34D399';ctx.lineWidth=10;
    ctx.beginPath();ctx.moveTo(185,295);ctx.lineTo(185+870*prog,295);ctx.stroke();
    // flowing pulse packet
    const px=185+((lt*.42)%1)*870;
    ctx.beginPath();ctx.arc(px,295,12,0,Math.PI*2);ctx.fillStyle='#F6C21C';ctx.shadowColor='#F6C21C';ctx.shadowBlur=18;ctx.fill();
    ctx.restore();
    // 4 synced stages
    stages.forEach((s,i)=>{
      const sc=backOut((lt-T1-i*.14)/.45);
      ctx.save();ctx.translate(s.x,295);ctx.scale(sc,sc);
      pillNode(0,0,196,94,s.lbl,'#34D399','rgba(13,44,40,.96)','SLA Active');
      checkCircle(82,-36,18,'#34D399',1);
      ctx.restore();
    });
    // live escalation flag auto-resolving above Audit -> Approval
    const fx=620,fy=165;
    const fsc=backOut((lt-T1-.35)/.4);
    ctx.save();ctx.translate(fx,fy);ctx.scale(fsc,fsc);
    rr(-168,-34,336,68,34);ctx.fillStyle='rgba(245,158,11,.2)';ctx.fill();ctx.strokeStyle='#F6C21C';ctx.lineWidth=2.5;ctx.stroke();
    ctx.fillStyle='#F6C21C';ctx.textAlign='center';ctx.textBaseline='middle';ctx.font=font(20,800);
    ctx.fillText('Auto-Escalation Flag  ·  On Track',0,1);
    ctx.restore();
    // live SLA gauge pill below
    rr(420,406,440,54,27);ctx.fillStyle='rgba(16,185,129,.18)';ctx.fill();ctx.strokeStyle='#34D399';ctx.lineWidth=2.5;ctx.stroke();
    ctx.fillStyle='#fff';ctx.textAlign='center';ctx.textBaseline='middle';ctx.font=font(22,800);
    ctx.fillText('100% Real-Time Visibility',W/2,434);
  }

  const DRAW=[
    [drawC1Before,drawC1After],
    [drawC2Before,drawC2After],
    [drawC3Before,drawC3After],
    [drawC4Before,drawC4After]
  ];

  function renderScene(ch,isAfter,lt){
    bg(isAfter,lt);
    ctx.save();
    ctx.textAlign='left';ctx.textBaseline='alphabetic';
    DRAW[ch][isAfter?1:0](lt);
    ctx.restore();
    badge(ch,isAfter);
    caption(ch,isAfter,lt);
  }

  function render(){
    const safe=Number.isFinite(elapsed)?((elapsed%TOTAL)+TOTAL)%TOTAL:0;
    elapsed=safe;
    const ch=Math.max(0,Math.min(CH-1,Math.floor(elapsed/CDUR)));
    const lt=elapsed-ch*CDUR;
    if(lt<T0){
      renderScene(ch,false,lt);
    }else if(lt>=T1){
      renderScene(ch,true,lt);
    }else{
      const p=easeInOut((lt-T0)/(T1-T0));
      const sx=-120+p*(W+240);
      // After on left side of beam, Before on right side
      ctx.save();ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(sx,0);ctx.lineTo(sx-90,H);ctx.lineTo(0,H);ctx.closePath();ctx.clip();
      renderScene(ch,true,lt);ctx.restore();
      ctx.save();ctx.beginPath();ctx.moveTo(sx,0);ctx.lineTo(W,0);ctx.lineTo(W,H);ctx.lineTo(sx-90,H);ctx.closePath();ctx.clip();
      renderScene(ch,false,lt);ctx.restore();
      // golden diagonal laser sweep bar
      ctx.save();
      const lg=ctx.createLinearGradient(sx-60,0,sx+20,0);
      lg.addColorStop(0,'rgba(52,211,153,0)');lg.addColorStop(.5,'rgba(246,194,28,.95)');lg.addColorStop(1,'rgba(246,194,28,0)');
      ctx.strokeStyle=lg;ctx.lineWidth=34;
      ctx.beginPath();ctx.moveTo(sx,0);ctx.lineTo(sx-90,H);ctx.stroke();
      ctx.strokeStyle='#FFFDF8';ctx.lineWidth=5;
      ctx.beginPath();ctx.moveTo(sx,0);ctx.lineTo(sx-90,H);ctx.stroke();
      ctx.restore();
    }
    // update UI scrubber & active chapter card
    segs.forEach((s,i)=>{
      s.style.width=(i<ch?100:i>ch?0:clamp(lt/CDUR)*100)+'%';
    });
    cards.forEach((c,i)=>c.setAttribute('aria-selected',i===ch));
    timeEl.textContent=`${fmt(elapsed)} / ${fmt(TOTAL)}`;
  }

  function syncPlayUI(){
    bigPlay.hidden=playing;
    icon(playBtn,playing,'video');
  }

  function jump(ch){
    elapsed=ch*CDUR;render();
    if(!playing){playing=true;lastTs=performance.now();syncPlayUI()}
  }

  function tick(ts){
    if(playing&&!document.hidden&&inView&&!shell.hidden){
      const dt=Math.max(0,Math.min(.08,(ts-lastTs)/1000||0));
      elapsed+=dt;
      if(recording&&elapsed>=(recObj._ch+1)*CDUR){
        elapsed=(recObj._ch+1)*CDUR-.01;
        render();
        recObj.stop();
      }else{
        if(elapsed>=TOTAL)elapsed=0;
        render();
      }
    }
    lastTs=ts;
    requestAnimationFrame(tick);
  }

  /* controls */
  const togglePlay=()=>{playing=!playing;lastTs=performance.now();syncPlayUI()};
  playBtn.onclick=togglePlay;
  bigPlay.onclick=togglePlay;
  cv.onclick=togglePlay;
  $$('[data-ec]').forEach(b=>b.onclick=()=>{if(!recording)jump(+b.dataset.ec)});

  /* view toggle: 2D Video vs Read Table */
  const setMode=vid=>{
    shell.hidden=!vid;tblWrap.hidden=vid;
    mVid.setAttribute('aria-pressed',vid);
    mTbl.setAttribute('aria-pressed',!vid);
    if(vid){lastTs=performance.now();render()}
  };
  mVid.onclick=()=>setMode(true);
  mTbl.onclick=()=>setMode(false);

  /* download current chapter as real .webm 2D video clip */
  if(!cv.captureStream||typeof MediaRecorder==='undefined'){
    dlBtn.hidden=true;
  }else{
    dlBtn.onclick=e=>{
      e.stopPropagation();
      if(recording)return;
      const ch=Math.min(CH-1,Math.floor(elapsed/CDUR));
      let mime='video/webm;codecs=vp9';
      if(!MediaRecorder.isTypeSupported(mime))mime='video/webm';
      const stream=cv.captureStream(30);
      recChunks=[];
      recObj=new MediaRecorder(stream,{mimeType:mime,videoBitsPerSecond:4500000});
      recObj._ch=ch;
      recObj.ondataavailable=ev=>{if(ev.data&&ev.data.size)recChunks.push(ev.data)};
      recObj.onstop=()=>{
        const blob=new Blob(recChunks,{type:'video/webm'});
        const a=document.createElement('a');
        a.href=URL.createObjectURL(blob);
        a.download=`aimarkvent-${DATA[ch].slug}.webm`;
        a.click();
        setTimeout(()=>URL.revokeObjectURL(a.href),5000);
        recording=false;dlBtn.classList.remove('rec');
        dlBtn.querySelector('span').textContent=tr('Save Clip');
      };
      recording=true;playing=true;elapsed=ch*CDUR;lastTs=performance.now();syncPlayUI();
      dlBtn.classList.add('rec');
      dlBtn.querySelector('span').textContent='REC...';
      recObj.start();
    };
  }

  /* auto-play only when visible */
  new IntersectionObserver(es=>{
    inView=es[0].isIntersecting;
    if(inView&&!still.matches&&!shell.hidden){playing=true;lastTs=performance.now();syncPlayUI()}
    else if(!inView&&!recording){playing=false;syncPlayUI()}
  },{threshold:.25}).observe(shell);

  /* re-render immediately on language switch */
  $$('[data-lang]').forEach(b=>b.addEventListener('click',()=>setTimeout(render,0)));

  render();syncPlayUI();
  requestAnimationFrame(tick);
})();

