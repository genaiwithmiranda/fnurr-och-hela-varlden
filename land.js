/* Landet man går runt i: samma motor för alla länder, byggd av raden i land-data.js.
   G.lek(id,{namn(v),ikon(v),bod(v,D),music,start(ctx,X)}) lägger till ett spel som kan stå i vilket land som helst. */
(function(){
const {R,C,E,P,L,fluff,svg,clamp,lerp,rnd,pick}=G,INK=G.COL.ink,HOR=520;
G.SPEL={};
G.LANDIKON=R(28,12,8,80,'#8A5A46',4)+P('M36 16 Q54 6 70 16 T94 16 V52 Q78 62 62 52 T36 52Z','#F25C54')+E(32,92,20,6,'#8A5A46','opacity=".3"');
G.STJARNA=P('M50 6 L63 37 L96 40 L71 62 L79 95 L50 77 L21 95 L29 62 L4 40 L37 37Z','#FFC526');
const BYGGNAD={colosseum:1,pizzator:1,eiffel:1,bigben:1,frihet:1,fuji:1,tempel:1,kvarn:1,pyramid:1,geysir:1};
const fro=id=>{let h=7;for(const c of id)h=h*31+c.charCodeAt(0)|0;return()=>{h=Math.imul(h^h>>>15,2246822519)^Math.imul(h^h>>>13,3266489917);h^=h>>>16;return(h>>>0)/4294967296;};};
/* säg något på landets språk. Finns ingen sådan röst läser den svenska rösten den enkla stavningen */
G.pa=(ctx,sprak,eget,lat,o)=>G.rostFor(sprak)&&sprak!=='sv'?ctx.saga(eget,Object.assign({lang:sprak},o)):ctx.saga(lat,o);
/* himmel, fond och mark från landets natur */
G.led=(b,ox,oy)=>{b.ox=ox;b.oy=oy;b.d.style.transformOrigin=`${ox*100}% ${oy*100}%`;return b;};
G.fond=(B,D,o)=>{o=o||{};const b=G.BIOM[o.biom||D.biom],hor=o.hor||HOR,W=o.w||1194;const him=B.bit(597,417,1194,834,R(0,0,1194,834,o.him||b.him)+(o.utanSol?'':C(930,150,58,'#FFD23F')),-3,{skarm:true});
  const moln=[[200,120,120],[640,80,150],[1100,170,110],[1500,100,140]].map(([x,y,w])=>({b:B.bit(x,y,w*2.2,w,P(fluff(w*1.1,w*.5,w,w*.36,11),'#fff','opacity=".9"'),-2,{skarm:true}),x}));
  const bak=B.bit(0,hor+10,2000,330,b.bak(),-1,{skarm:true,bas:true});bak.ox=0;const r=fro('m'+D.id),[m,m2,m3]=o.mark||b.mark;
  const mark=B.bit(W/2,834,W,834-hor,R(0,0,W,834-hor,m)+R(0,0,W,12,m2)+Array.from({length:Math.round(W/70)},()=>{const x=r()*W,y=26+r()*(790-hor),k=.6+y/260;return r()<.5?E(x,y,34*k,7*k,m3):r()<.6?E(x,y,20*k,5*k,m2):L(`M${x} ${y} q-4 -${10*k} -8 -${13*k} M${x} ${y} v-${15*k} M${x} ${y} q4 -${10*k} 8 -${13*k}`,m2,4*k);}).join(''),0,{bas:true});mark.d.style.zIndex=0;
  return{him,bak,mark,rulla(t,cx){bak.x=-(cx||0)*Math.min(.3,W>1194?800/(W-1194):.3);moln.forEach((m,i)=>m.b.x=((m.x-(cx||0)*.12+t*(6+i*2)+300)%2000+2000)%2000-300);}};};

/* byn bakom spelen: landets hus, träd, flagga och kända byggnad. Tryck på husen så tittar någon fram */
G.kuliss=(B,ctx,D,o)=>{const snd=G.snd,hor=o.hor||HOR,b=G.BIOM[o.biom||D.biom],r=fro('k'+D.id),FA=['#F28C6B','#6EC3FF','#FFC95C','#7CCB8B','#F59AB5','#A9B8F0','#F2A65A','#6CC7B4'],F2=['#4FA56C','#6B7FD0','#D9715A','#8A5A46'],HU=[],mk=G.MARKEN.find(m=>m[0]===D.id),z=q=>{q.d.style.zIndex=0;return q;};
  const vx=(k,x,s)=>{const v=G.VAXT[k];z(B.bit(x,hor+8,v[0]*s,v[1]*s,`<g transform="scale(${s})">${v[2]}</g>`,1,{bas:true}));};
  if(mk&&BYGGNAD[mk[3]])z(B.bit(597,hor+8,260,260,`<g transform="scale(2.6)">${G.BILD[mk[3]].replace(/<circle[^>]*(FFD23F|FFC526|FFD75E|FFE08A)[^>]*>/,'')}</g>`,1,{bas:true}));
  [170,395,800,1030].forEach((x,i)=>{const h=G.HUS[D.hus[i%D.hus.length]](FA[Math.floor(r()*8)],F2[Math.floor(r()*4)]),s=Math.min(.74,230/h[1]);HU.push({x,w:h[0]*s,h:h[1]*s,b:z(B.bit(x,hor+6,h[0]*s,h[1]*s,`<g transform="scale(${s})">${h[2]}</g>`,1,{bas:true})),s:0});});
  [282,mk&&BYGGNAD[mk[3]]?700:560,912,1150,40].forEach((x,i)=>vx(b.vaxt[(i+Math.floor(r()*3))%3],x,.62+r()*.2));
  const fl=G.flagga(D.id);if(fl)z(B.bit(1110,hor+12,120,220,R(4,8,8,212,'#E2E8F2',4)+C(8,8,8,'#FFC526')+`<svg x="13" y="14" width="96" height="64" viewBox="0 0 60 40" preserveAspectRatio="none">${fl.replace(/^<svg[^>]*>|<\/svg>$/g,'')}</svg>`,1,{bas:true}));
  const sol=z(B.bit(930,150,116,116,'',1));sol.d.style.zIndex=-3;let st=0;
  B.sist.push(p=>{const X=p.x+B.cx,Y=p.y+B.cy;
    for(const g of B.FIG.slice().reverse()){const s=g.s||1;if(Math.abs(X-g.x)<56*s&&Y<g.y+6&&Y>g.y-178*s){g.hopp&&g.hopp(.5);g.k&&G.lat(g.k);B.SK('hjarta',g.x,g.y-170*s,3);snd.pop(3);return{};}}
    if(!o.utanSol&&Math.hypot(p.x-930,p.y-150)<76&&!st){st=1;snd.twinkle();sol.ny(R(16,40,38,26,INK,10)+R(62,40,38,26,INK,10)+L('M50 48 H66',INK,6)+L('M40 80 Q58 98 76 80',INK,6));ctx.later(2600,()=>{sol.ny('');st=0;});return{};}
    for(const h of HU)if(!h.s&&Math.abs(X-h.x)<h.w/2&&Y<hor&&Y>hor-h.h){h.s=1;h.b.sy=.92;ctx.later(130,()=>h.b.sy=1);snd.pop(4);const g=G.djur(B,pick(D.djur),{x:h.x,y:hor-h.h*.7,s:.5,z:1,h:'glad'});g.arm=1;g.rita();g.d.style.zIndex=-1;const y0=g.y;G.lat(g.k||D.djur[0]);ctx.tween(260,k=>g.y=y0-h.h*.42*k,'studs');ctx.later(1900,()=>ctx.tween(240,k=>g.y=lerp(y0-h.h*.42,y0+20,k),'in').then(()=>{g.d.remove();const i=B.FIG.indexOf(g);if(i>=0)B.FIG.splice(i,1);h.s=0;}));return{};}
    return null;});};
/* fönster med landets utsikt, till spelen som är inomhus */
G.fonster=(D,w,h,c)=>{const b=G.BIOM[D.biom],mk=G.MARKEN.find(m=>m[0]===D.id),k=h/330,hs=G.HUS[D.hus[0]]('#FFC95C','#D9715A'),s=h*.52/hs[1];return R(-10,-10,w+20,h+20,c||'#fff',12)+`<svg x="0" y="0" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">${R(0,0,w,h,b.him)+C(w*.78,h*.22,h*.1,'#FFD23F')+`<g transform="translate(${-w*.2} ${h*.84-330*k*.62}) scale(${k*.62})">${b.bak()}</g>`+R(0,h*.82,w,h*.18,b.mark[0])+(mk&&BYGGNAD[mk[3]]?`<g transform="translate(${w*.5} ${h*.86-h*.6}) scale(${h*.006})">${G.BILD[mk[3]]}</g>`:'')+`<g transform="translate(${w*.1} ${h*.88-hs[1]*s}) scale(${s})">${hs[2]}</g>`}</svg>`+L(`M${w/2} 0 V${h} M0 ${h*.52} H${w}`,c||'#fff',9);};

G.lek=(id,d)=>{G.SPEL[id]=d;G.game(id,{music:'music' in d?d.music:'lek',back:'land',start(ctx){const S=G.S,snd=G.snd,lid=ctx.opt.land||S.landnu||'JP',D=G.LANDDATA[lid],v=ctx.opt.v||'';S.landnu=lid;const B=G.bas(ctx).nyttRum(),f=B.f;let klar=false;
  const kort=G.kortFor(id,v,D,d.ikon(v,D),d.namn(v,D)),kn=id+':'+v,visa=kort&&!G.KORT[kn]&&!G.utankort;
  const X={B,f,S,snd,D,lid,v,land:G.landet(lid),djur:D.djur,pub:[],
    fond:o=>{const q=G.fond(B,D,o);ctx.loop((dt,t)=>q.rulla(t,0));if(!(o&&o.him))G.kuliss(B,ctx,D,o||{});return q;},
    /* hur långt man har kommit: n små bilder, eller en stapel om n är 1 (då räknas 0 till 1) */
    mal(n,bild){const m=document.createElement('div');m.className='malrad';if(n>1){m.innerHTML=Array.from({length:n},()=>`<i>${svg(100,100,bild)}</i>`).join('');}else m.innerHTML=`<u><s></s></u><i class="pa">${svg(100,100,bild)}</i>`;ctx.root.appendChild(m);let f0=0;return k=>{if(n>1)[...m.children].forEach((c,i)=>{const p=i<k;if(p&&!c.classList.contains('pa'))c.classList.add('ny');c.classList.toggle('pa',p);if(!p)c.classList.remove('ny');});else{k=clamp(k,0,1);m.querySelector('s').style.width=(k*100).toFixed(1)+'%';if(k>=1&&f0<1)m.lastChild.classList.add('ny');f0=k;}};},
    /* publik av landets djur som guppar och jublar */
    publik(y,xs,s,z){xs.forEach((x,i)=>{const g=G.djur(B,D.djur[i%3],{x,y:y+(i%2)*8,s:s||.6,z:z||1,h:'lugn'});g.bas=y;X.pub.push(g);});return X.pub;},
    jubel(n){X.pub.forEach((g,i)=>ctx.later(i*50,()=>{g.set('glad',1);g.hopp(.5+Math.random()*.4);ctx.later(1500,()=>g.set('lugn',0));}));if(X.pub.length)G.noise(.7,{f:1100,q:.5,v:.06*(n||1)});},
    /* grön knapp: barnet bestämmer själv när det är nöjt */
    nojd(fn,x,y){const b=document.createElement('button');b.className='nojd';b.setAttribute('aria-label','Klar');b.style.cssText=`left:${(x||1100)-62}px;top:${(y||720)-62}px`;b.innerHTML=svg(100,100,L('M26 52 L44 70 L76 32','#fff',14));b.onclick=()=>{b.remove();snd.ding();fn();};ctx.root.appendChild(b);snd.twinkle();return b;},
    /* rad med runda val längst ner */
    val(it,fn,o){o=o||{};const d=document.createElement('div');d.className='val';d.style.cssText=`left:${o.x||597}px;bottom:${o.b==null?18:o.b}px`;it.forEach((q,i)=>{const b=document.createElement('button');b.setAttribute('aria-label',q.n);b.innerHTML=svg(100,100,q.b);b.onclick=()=>{snd.tap();if(o.pa){[...d.children].forEach(c=>c.classList.remove('pa'));b.classList.add('pa');}fn(q,i);};d.appendChild(b);});if(o.pa!=null&&o.pa!==false)d.children[o.pa===true?0:o.pa].classList.add('pa');ctx.root.appendChild(d);return d;},
    /* eld ur munnen, åt det håll d pekar (1 höger, -1 vänster) */
    eld(x,y,d,ms){ctx.shake(7);G.voice([[300,1100,.7,'a']],{v:.45});G.noise(.9,{f:700,to:2400,q:.6,v:.2});for(let i=0;i<(ms||900)/65;i++)ctx.later(i*65,()=>ctx.burst('moln',x-B.cx,y-B.cy,3,{c:pick(['#FF8A3D','#FFC526','#F25C54']),ang:(d>0?0:d<0?3.14:-1.57)+Math.sin(i)*.25,spread:.25,speed:3.6,size:1.1}));},
    flyg(b,x1,y1,h,ms){const x0=b.x,y0=b.y;return ctx.tween(ms||420,k=>{b.x=lerp(x0,x1,k);b.y=lerp(y0,y1,k)-Math.sin(k*3.14)*(h||80);},'linj');},
    klar(o){if(klar)return;klar=true;S.lek=S.lek||{};const k=lid+'.'+id+(v?':'+v:'');S.lek[k]=(S.lek[k]||0)+1;G.save();X.jubel();ctx.win(Object.assign({till:'land',ikon:G.LANDIKON,dance:false,wait:700},o));},
    get slut(){return klar;}};
  ctx.X=X;ctx.larnyckel=lid+'.'+id+(v?':'+v:'');G.larspel(ctx,X);if(kort)kort.lar=G.lardom(ctx.larnyckel);
  if(kort&&!G.utankort)G.fraga(ctx,kort);
  if(visa){G.KORT[kn]=1;const org=ctx.saga;ctx.saga=()=>Promise.resolve();d.start(ctx,X);ctx.saga=org;G.visaKort(ctx,kort);}else d.start(ctx,X);}});};

/* ================= LANDET MAN LEKER I =================
   Allt i det går att trycka på, lyfta och flytta (leksak.js och saker.js). Här bestäms bara vad som står var. */
const RAKNA=['En','Två','Tre','Fyra','Fem'];
const rader=n=>{if(n.length<11)return[n];const o=n.split(' ');let b=[n],bl=99;for(let i=1;i<o.length;i++){const a=o.slice(0,i).join(' '),c=o.slice(i).join(' '),m=Math.max(a.length,c.length);if(m<bl){bl=m;b=[a,c];}}return b;};
G.SPELKNAPP=(x,y,r)=>C(x,y,r,'#F25C54')+P(`M${x-r*.28} ${y-r*.44} L${x+r*.5} ${y} L${x-r*.28} ${y+r*.44}Z`,'#fff',`stroke="#fff" stroke-width="${r*.16}" stroke-linejoin="round"`);
const lekid=(id,sp)=>id+'.'+sp.i+(sp.v?':'+sp.v:'');
G.game('land',{music:'lek',back:'glob',start(ctx){
  const S=G.S,snd=G.snd,opt=ctx.opt,id=opt.land||opt.id||S.landnu||'JP',D=G.LANDDATA[id],land=G.landet(id),rr=fro(id),B=G.bas(ctx).nyttRum(),f=B.f,biom=G.BIOM[D.biom],K=G.KITFOR(id);
  S.lek=S.lek||{};S.inne=S.inne||{};S.ung=S.ung||{};S.ungklar=S.ungklar||{};const forsta=!S.inne[id],samma=S.landnu===id&&S.landx;S.inne[id]=(S.inne[id]||0)+1;S.landnu=id;S.plats=id;S.land[id]=S.land[id]||1;const hittade=S.ung[id]=S.ung[id]||[];
  if(id==='SE')ctx.tillbaka=()=>{G.open('sverige');return true;};
  /* ---- platserna, från vänster till höger ---- */
  const n=D.spel.length,BX=[];let W=0;const zon=b=>{const a=W;W+=b;return a;};const bod=i=>{if(i<n)BX[i]=zon(410)+205;};
  const A=zon(810);bod(0);const H=zon(1120)+50;bod(1);const M=zon(900);bod(2);const L0=zon(1500);bod(3);const U=zon(1250);
  const kall=D.biom==='sno'||D.biom==='is',minne=G.MINNE[id];
  const V=G.lekvarld(ctx,B,{W,id,ungar:i=>hittade.includes(i)?null:{art:D.djur[i%3]},hittad:(i,g)=>hittad(i,g),bak:(X,Y,p)=>bak(X,Y,p)}),fond=G.fond(B,D,{w:W,utanSol:true}),SX=330,SY=196;
  V.slump=()=>pick([...K.hattar,...K.lek.filter(k=>!(G.SAKER[k.split(':')[0]]||{}).stor),'mat:'+D.mat,...G.EGNA,'nalle','badanka','mat:tarta','mat:chili'].filter(k=>k!=='matta'));
  const himmel=()=>V.natt?R(0,0,1194,834,'#2B3568')+Array.from({length:46},(_,i)=>C((i*263)%1194,(i*97)%420,1.6+i%3,'#fff')).join('')+C(SX,SY,54,'#FFF3C4')+C(SX-22,SY-14,9,'#EBDFA8')+C(SX+16,SY+18,13,'#EBDFA8'):R(0,0,1194,834,biom.him)+C(SX,SY,58,'#FFD23F');
  const skugga=document.createElement('div');skugga.style.cssText='position:absolute;inset:0;z-index:93;background:#1B2456;opacity:0;pointer-events:none;transition:opacity .7s ease';B.rum.appendChild(skugga);
  const dag=tyst=>{fond.him.ny(himmel());skugga.style.opacity=V.natt?.4:0;G.music(V.natt?'natt':'lek');if(!tyst){snd.twinkle();V.saga(V.natt?'God natt, solen!':'God morgon!',{nu:1});V.figurer().forEach(c=>{if(V.natt)c.min('somnig',1800);else if(c.vila==='sover')V.vakna(c);});}};
  fond.him.ny(himmel());
  /* ---- hus långt bort, växter vid horisonten ---- */
  const FARG=['#F28C6B','#6EC3FF','#FFC95C','#7CCB8B','#F59AB5','#A9B8F0','#F2A65A','#6CC7B4'],F2=['#4FA56C','#6B7FD0','#D9715A','#8A5A46'],HU=[],mk=G.MARKEN.find(m=>m[0]===id),byg=mk&&BYGGNAD[mk[3]]?mk:null;
  for(let x=150,i=0;x<W-120;i++){const k=D.hus[i%D.hus.length],h=G.HUS[k](FARG[Math.floor(rr()*8)],F2[Math.floor(rr()*4)]),s=(h[1]>300?1:h[1]>250?1.1:1.25)*.86,w=h[0]*s;if(!(x>H-w*.6-40&&x<H+1060+w*.6)&&!(byg&&Math.abs(x-A-600)<w*.5+150)){const b=B.bit(x,HOR+14,w,h[1]*s,`<g transform="scale(${s})">${h[2]}</g>`,2,{bas:true});HU.push({x,w:w*.9,h:h[1]*s,b,s:0});}x+=(kall?620:430)+rr()*120;}
  const vx=(k,x,y,s)=>{const v=G.VAXT[k];B.bit(x,y,v[0]*s,v[1]*s,`<g transform="scale(${s})">${v[2]}</g>`,3,{bas:true});};
  for(let x=60;x<W;x+=260+rr()*150){if(HU.some(h=>Math.abs(h.x-x)<h.w*.42)||x>H-90&&x<H+1110||byg&&Math.abs(x-A-600)<170)continue;vx(biom.vaxt[Math.floor(rr()*3)],x,HOR+26+rr()*14,.95+rr()*.3);}
  /* ---- fasta ställen ---- */
  const fast=(w,h,y,r,x,def,o)=>V.sak('fast',x,y,Object.assign({def:Object.assign({n:'',w,h,r,fast:1,ejfarg:1},def)},o));
  if(byg)fast(330,330,HOR+40,()=>`<g transform="scale(3.3)">${G.BILD[mk[3]].replace(/<circle[^>]*(FFD23F|FFC526|FFD75E|FFE08A)[^>]*>/,'')}</g>`,A+600,{z0:4,tryck(){snd.ding();V.saga(mk[4],{nu:1});}},{z0:4});
  const fl=G.flagga(id);let flT=0;const flagg=fast(190,400,664,()=>R(18,14,12,386,'#E2E8F2',6)+C(24,12,12,'#FFC526')+(fl?`<g class="a"><svg x="30" y="26" width="156" height="104" viewBox="0 0 60 40" preserveAspectRatio="none">${fl.replace(/^<svg[^>]*>|<\/svg>$/g,'')}</svg></g>`:P('M30 30 H176 L150 74 L176 118 H30Z','#fff')+`<g transform="translate(58 36) scale(.4)">${G.djurbild(D.djur[0],{h:'glad'})}</g>`),A+366,{traff:(q,X,Y)=>Y<q.y&&Y>q.y-q.h&&(Math.abs(X-q.x+71)<26||Math.abs(X-q.x)<100&&Y<q.y-q.h+140),tryck(q){snd.ding();const t=[land.n+'!',D.fakta,D.stad?`Huvudstaden heter ${D.stad}.`:D.fakta][flT++%(D.stad?3:2)];V.saga(t,{nu:1});V.jubel(q.x,420);},tick(q,V,dt,t){const a=q.q('.a');a&&a.setAttribute('transform',`translate(30 78) skewY(${(Math.sin(t*2.6)*3.4).toFixed(2)}) translate(-30 -78)`);}},{z0:300});
  /* huset i genomskärning */
  B.bit(H+510,664,1020,664,G.DOCKHUS(D.hus[0],K,D.biom,494),5,{bas:true});V.Y.push({x0:H+14,x1:H+1006,y:405,ga:1});
  /* spelen: skylt med bild, namn och röd play-knapp, och själva platsen under */
  let dold=false;const SKYLT=[];const spela=i=>{if(dold)return;dold=true;const sp=D.spel[i];ctx.hint(null);G.MINNE[id]=V.bild();S.landx=clamp(BX[i]-250,120,W-120);G.save();V.fn.min('glad');V.fn.hopp(1);snd.yay();ctx.later(480,()=>oppna(sp));};
  const oppna=sp=>{const d=G.SPEL[sp.i];if(d&&d.oppna)d.oppna(id,sp.v);else if(sp.i==='tur')G.open('tur',{tur:sp.v,land:id});else G.open(sp.i,{land:id,v:sp.v});};
  D.spel.forEach((sp,i)=>{const d=G.SPEL[sp.i];if(!d)return;const [w,h,html]=d.bod(sp.v,D),nm=d.namn(sp.v,D),ra=rader(nm),klar=S.lek[lekid(id,sp)],fs=Math.min(32,Math.floor(232/(Math.max(...ra.map(t=>t.length))*.55)));
    fast(w,h,694,()=>html,BX[i],{tryck(){spela(i);}},{z0:704});
    const q=fast(430,128,Math.max(300,694-h-14),()=>L(`M80 100 V${128+h*.5} M350 100 V${128+h*.5}`,'#C98550',11)+R(0,0,430,118,'#fff',30)+`<g transform="translate(14 14) scale(.9)">${d.ikon(sp.v,D)}</g>`+ra.map((t,j)=>`<text x="224" y="${ra.length>1?52+j*32:70}" text-anchor="middle" font-family="Sour Gummy" font-weight="600" font-size="${fs}" fill="${INK}">${t}</text>`).join('')+`<g class="a">${G.SPELKNAPP(376,59,37)}</g>`+(klar?`<g transform="translate(-16 -18) rotate(-12 25 25) scale(.5)">${G.STJARNA}</g>`:''),BX[i],{tryck(){spela(i);},tick(q,V,dt,t){const a=q.q('.a'),s=1+Math.sin(t*4+i)*.06;a&&a.setAttribute('transform',`translate(376 59) scale(${s.toFixed(3)}) translate(-376 -59)`);}},{z0:640});SKYLT.push(q);});

  /* ---- alla lösa saker ---- */
  const T=G.LANDTRAD(id,D.biom),GOM=G.landgom(id),unge=k=>{const i=GOM.indexOf(k);return i>=0&&!hittade.includes(i)?i:null;},s=(k,x,y,o)=>V.sak(k,x,y,o);
  const hog=biom.hog.replace('\u00ad',''),hf={'snöhög':['#FFFFFF','#DCEAF5','sno'],'sandhög':['#F7DC9E','#E5B86A',''],'höstack':['#FFD86B','#E9B93F',''],'gräshög':['#D7C04E','#B99E34',''],'lövhög':['#FF9A3D','#F25C54','']}[hog];
  s('hög',U+1050,790,{f:hf,hn:hog,unge:unge('hög')});s('damm',L0+330,816,{is:kall,c:biom.mark[1]});
  /* figurerna */
  const fx=samma?clamp(S.landx,120,W-120):A+650;const F=V.fnurr(fx,770),dj=D.djur.map((k,i)=>V.figur(k,[A+470,A+800,H+640][i],[742,748,652][i])),kock=V.figur(D.djur[1],M+262,664),lek2=V.figur(D.djur[2],L0+1050,716),lag=V.figur(D.djur[0],U+380,738);hittade.forEach((u,i)=>V.figur(D.djur[u%3],A+180+i*96,804-i%2*20,{s:.44,unge:true,ui:u}));
  if(minne){V.natt=minne.natt;V.ater(minne);F.x=fx;F.y=770;if(V.natt)dag(true);}else{
    s('träd',A+118,700,{c:T.trad[0],fr:T.frukt,unge:unge('träd')});s('kista',A+262,786,{unge:unge('kista')});
    ['rod','gul','gron','bla','rosa'].forEach((c,i)=>s('färgburk',A+650+i*64,812,{c}));s('pensel',A+606,816,{c:'rosa'});s('boll',A+440,806);
    /* huset */
    const g=652,o=405;s('kyl',H+92,g,{mat:G.KYLMAT(K.del,D.mat),c:biom.sno?'#9FD0F2':'#8EE3C8'});s('spis',H+240,g);s('gryta',H+240,g-108);const bo=s('bord',H+398,g);s('mat:'+D.mat,H+350,g-83,{namn:D.matnamn});s(K.dryck,H+410,g-83);s('mat:'+(T.frukt||'apple'),H+452,g-83);
    s('soffa',H+640,g,{c:['#FF8A6B','#6CC7B4','#F59AB5','#7BA7F0'][Math.floor(rr()*4)]});s('tv',H+822,g,{c:mk&&G.BILD[mk[3]]?mk[3]:'hus',art:D.djur[0]});s('lampa',H+950,g);
    s(K.sang,H+(K.sang==='hängmatta'?160:146),o,{c:K.sang==='säng'?pick(['#6EC3FF','#FF9DB5','#8EE3C8']):undefined});s('nalle',H+(K.sang==='hängmatta'?320:215),o-(K.sang==='säng'?64:K.sang==='futon'?40:0));s('garderob',H+400,o,{hattar:K.hattar,unge:unge('garderob'),c:pick(['#FFC95C','#FFB9A3','#A9D8F5'])});
    s('badkar',H+632,o);s('toa',H+806,o);s('pall',H+930,o,{c:'#4A9BEA'});s('badanka',H+930,o-50);if(mk)s('tavla',H+920,578,{c:mk[3],text:mk[4],vagg:1});
    /* framför huset */
    s('blomma',H+60,786);s('blomma',H+140,800);s('blomma',H+212,784);s('vattenkanna',H+318,806);s(K.fordon[0],H+640,812);s(K.hattar[0],H+860,800);s('present',H+960,806);
    /* torget */
    s('saftbord',M+104,666);const bd=s('bord',M+420,690);s('mixer',M+372,690-83);s('mat:'+(T.frukt||'apple'),M+446,690-83);s('mat:banan',M+486,690-83);s('grill',M+610,700);s('låda',M+236,806,{c:D.mat,matn:D.matnamn});s('mat:korv',M+600,700-84);s('mat:majs',M+520,808);if(!kall)s('glassmaskin',M+790,684);else s('popcornmaskin',M+790,684);s(K.musik,M+376,812);s('radio',M+700,808);s('mat:chili',M+446,814);
    V.kla(kock,s('kockmössa',M+262,600),true);
    /* lekplatsen */
    s('pump',L0+40,790);s('badboll',L0+110,700);s('studsmatta',L0+790,790);s('gunga',L0+1050,716);s('rutschkana',L0+1320,736);s('ballonger',L0+640,700);s('såpbubblor',L0+960,808);s('kamera',L0+1080,812);s('pall',L0+640,810);
    /* lägret */
    s('buske',U+70,712,{unge:unge('buske')});s('lägereld',U+250,800);s('mat:marsh',U+150,812);s('mat:marsh',U+350,814);s(K.bygge,U+500,712);s('ägg',U+690,786,{unge:unge('ägg'),c:pick(['#8EE3C8','#FF9DB5','#FFC95C'])});s('sten',U+800,760,{unge:unge('sten')});s('träd',U+880,694,{c:T.trad[1],fr:T.trad[1]==='kaktus'||kall?null:T.frukt});s('fyrverkeri',U+440,812);if(K.fordon[1])s(K.fordon[1],U+600,814);if(kall)s('snögubbe',U+350,708);
    /* landets egna leksaker, utspridda så att det finns något nytt överallt */
    const LX=[[A+346,806],[M+90,808],[L0+900,712],[U+740,816]];K.lek.forEach((k,i)=>s(k,LX[i][0],k==='matta'?LX[i][1]-60:LX[i][1]));s('buske',M+880,712,{c:'#6CC98A'});s('moln',A+830,230,{sno:!!biom.sno});s('moln',M+500,224,{sno:!!biom.sno});s('moln',U+400,226,{sno:!!biom.sno});
    if(fl)V.ge(dj[0],s('flagga',A+520,700));const so=V.O.find(q=>q.id==='soffa');V.satt(dj[2],V.platser(so)[0],true);V.satt(lek2,V.platser(V.O.find(q=>q.id==='gunga'))[0],true);V.O.find(q=>q.id==='gunga').vv=1.2;if(biom.sno){V.kla(F,s('halsduk',A,700),true);V.kla(lag,s('luva',A,700),true);}}
  V.O.forEach(q=>{if(q.unge===null)delete q.unge;});
  if(minne)V.cx=clamp(F.x-597,0,W-1194);V.start();

  /* ---- ungarna som gömmer sig ---- */
  const hud=document.createElement('div');hud.className='landhud';const ug=document.createElement('button');ug.className='ungar';ug.setAttribute('aria-label','Ungar som gömmer sig');const rita=()=>{ug.innerHTML=[0,1,2,3,4].map(i=>`<i class="${hittade.includes(i)?'pa':''}">${svg(100,100,`<svg x="0" y="0" width="100" height="100" viewBox="6 2 148 148">${G.djurbild(D.djur[i%3],{h:'glad'})}</svg>`)}</i>`).join('')+(S.ungklar[id]?`<b>${svg(100,100,G.STJARNA)}</b>`:'');};rita();
  const gomda=()=>V.O.filter(q=>q.unge!=null&&!q.hand);
  ug.onclick=()=>{snd.tap();const k=hittade.length;if(k>=5){V.saga('Alla ungar gömmer sig igen. Leta!',{nu:1});S.ung[id]=[];delete G.MINNE[id];S.landx=0;G.save();ctx.later(1500,()=>G.cur===ctx&&G.open('land',{land:id}));return;}V.saga(k?`Du har hittat ${RAKNA[k-1].toLowerCase()}. ${RAKNA[4-k]} gömmer sig än!`:'Fem ungar gömmer sig. Kan du hitta dem?',{nu:1});const g=gomda().sort((a,b)=>Math.abs(a.x-V.cx-597)-Math.abs(b.x-V.cx-597))[0];if(g){V.folj=false;const a=V.cx,b=clamp(g.x-597,0,W-1194);ctx.tween(900,t=>V.cx=lerp(a,b,t),'mjuk').then(()=>fniss(g));}};
  const fniss=q=>{q.sk=.6;q.knuff(1.4);G.voice([[900,1250,.1,'i'],[1150,900,.12,'i'],[950,1300,.1,'i']],{v:.22});V.fx('stjarna',q.x,q.y-q.h*.7,3);};
  const hittad=(i,g)=>{if(hittade.includes(i))return;hittade.push(i);G.save();rita();const k=hittade.length,el=ug.children[i];if(el)el.classList.add('ny');V.saga(k<5?RAKNA[k-1]+'! '+(k===1?'Du hittade en unge!':pick(['Där var den ju!','Hej lilla vän!','Tittut!'])):'Fem! Du hittade alla ungar!',{nu:1});V.jubel(g.x,500);if(k===5){S.ungklar[id]=1;G.save();ctx.later(900,()=>{rita();snd.yay();G.note&&snd.ding();V.kla(V.fn,V.sak('krona',V.fn.x,600));for(let j=0;j<10;j++)ctx.later(j*220,()=>{ctx.burst('konfetti',rnd(100,1100),rnd(60,300),14);snd.pop(j);});V.dansa(3500);});}};
  let fnT=6;
  /* knapparna till spelen, alltid framme */
  const spel=document.createElement('div');spel.className='spelrad';D.spel.forEach((sp,i)=>{const d=G.SPEL[sp.i];if(!d)return;const b=document.createElement('button'),nm=d.namn(sp.v,D);b.setAttribute('aria-label',nm);b.innerHTML=`<i>${svg(100,100,`<g transform="translate(14 14) scale(.72)">${d.ikon(sp.v,D)}</g>`)}</i><span${Math.max(...rader(nm).map(t=>t.length))>12?' class="lang"':''}>${rader(nm).join('<br>')}</span>`+(S.lek[lekid(id,sp)]?`<b>${svg(100,100,G.STJARNA)}</b>`:'');b.onclick=()=>{spela(i);V.saga(nm+'!',{nu:1});};spel.appendChild(b);});
  hud.append(ug,spel);ctx.root.appendChild(hud);

  /* ---- himlen och husen långt bort ---- */
  const bak=(X,Y,p)=>{if(Math.hypot(p.x-SX,p.y-SY)<84)return()=>{V.natt=!V.natt;dag();};for(const h of HU)if(Math.abs(X-h.x)<h.w/2&&Y<HOR+10&&Y>HOR-h.h)return()=>titta(h);return null;};
  const titta=h=>{if(h.s)return;h.s=1;h.b.sy=.93;ctx.later(130,()=>h.b.sy=1);snd.pop(3);const g=G.djur(B,pick(D.djur),{x:h.x,y:HOR-h.h*.72,s:.6,z:1,h:'glad'});g.arm=1;g.rita();const y0=g.y;ctx.tween(260,k=>g.y=y0-h.h*.42*k,'studs');V.hej();ctx.later(2100,()=>ctx.tween(240,k=>g.y=lerp(y0-h.h*.42,y0+20,k),'in').then(()=>{g.d.remove();B.FIG.splice(B.FIG.indexOf(g),1);h.s=0;}));};
  V.framT=opt.plan||24;let snoT=0;
  ctx.loop((dt,t)=>{fond.rulla(t,B.cx);
    if((fnT-=dt)<0){fnT=rnd(6,10);const g=gomda().filter(q=>V.syns(q.x))[0];if(g&&!V.talar)fniss(g);}
    if((V.framT-=dt)<0){V.framT=rnd(45,70);const p=V.sak('flygplan',V.cx-160,150,{st:'styrd'});p.x0=p.x;}
    if(biom.sno){snoT-=dt;if(snoT<0){snoT=.12;ctx.burst('sno',rnd(0,1194),-10,1,{ang:1.4,spread:.2,speed:1.6,life:1.6});}}});
  const tang=e=>{if(G.cur!==ctx){removeEventListener('keydown',tang);return;}const d={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key];if(d){e.preventDefault();V.ga(F.x+d[0]*190,F.y<600&&!d[1]?F.y-10:clamp(F.y+d[1]*60,640,812));}};addEventListener('keydown',tang);
  const skylt=document.createElement('div');skylt.className='turskylt lagt';skylt.textContent=land.n;ctx.root.appendChild(skylt);if(!samma)ctx.later(200,()=>skylt.classList.add('pa'));
  /* handen visar växelvis ett spel och hur man lyfter något */
  let hn=0,ht=0;ctx.hint(()=>{if(dold||V.mal||V.O.some(q=>q.hand))return null;if(ctx.t-ht>7){ht=ctx.t;hn++;}const i=D.spel.findIndex((sp,j)=>BX[j]-V.cx>200&&BX[j]-V.cx<1050);if(hn%2&&i>=0&&SKYLT[i])return{x:BX[i]-V.cx+161,y:SKYLT[i].y-68};const c=V.O.find(q=>(q.typ==='mat'||q.def.slot)&&q.st==='still'&&!q.pa&&V.syns(q.x)&&q.x-V.cx>80&&q.x-V.cx<1100),m=V.figurer().filter(q=>V.syns(q.x)&&!q.hand)[0];return c&&m?{from:{x:c.x-V.cx,y:c.y-30},to:{x:m.x-V.cx,y:m.y-m.h*.6}}:i>=0&&SKYLT[i]?{x:BX[i]-V.cx+161,y:SKYLT[i].y-68}:null;});
  if(!samma)(async()=>{await V.saga(`${forsta?'Välkommen till ':''}${land.n}!`);await G.sagHej(ctx,id);if(forsta&&!dold&&ctx.t<12)await V.saga('Här får du röra allt!');})();
  ctx.V=V;ctx.ln={V,D,K,W,BX,A,H,M,L0,U,spela,F,dj,gomda,GOM};
}});
/* var de fem ungarna gömmer sig: fem av sju ställen, olika i varje land men alltid samma i samma land */
G.landgom=id=>{const r=fro('g'+id),a=['träd','kista','garderob','buske','ägg','sten','hög'];for(let i=6;i>0;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a.slice(0,5);};
})();
