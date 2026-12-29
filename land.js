/* Landet man går runt i: samma motor för alla länder, byggd av raden i land-data.js.
   G.lek(id,{namn(v),ikon(v),bod(v,D),music,start(ctx,X)}) lägger till ett spel som kan stå i vilket land som helst. */
(function(){
const {R,C,E,P,L,fluff,svg,clamp,lerp,rnd,pick}=G,INK=G.COL.ink,HOR=520;
G.SPEL={};
G.LANDIKON=R(28,12,8,80,'#8A5A46',4)+P('M36 16 Q54 6 70 16 T94 16 V52 Q78 62 62 52 T36 52Z','#F25C54')+E(32,92,20,6,'#8A5A46','opacity=".3"');
G.STJARNA=P('M50 6 L63 37 L96 40 L71 62 L79 95 L50 77 L21 95 L29 62 L4 40 L37 37Z','#FFC526');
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
  {const q=G.LANDMARKE(D.id);if(q){const s=Math.min(270/q[0],250/q[1]);z(B.bit(597,hor+8,q[0]*s,q[1]*s,`<g transform="scale(${s})">${q[2]}</g>`,1,{bas:true}));}}
  [170,395,800,1030].forEach((x,i)=>{const h=G.HUS[D.hus[i%D.hus.length]](FA[Math.floor(r()*8)],F2[Math.floor(r()*4)]),s=Math.min(.74,230/h[1]);HU.push({x,w:h[0]*s,h:h[1]*s,b:z(B.bit(x,hor+6,h[0]*s,h[1]*s,`<g transform="scale(${s})">${h[2]}</g>`,1,{bas:true})),s:0});});
  [282,760,912,1150,40].forEach((x,i)=>vx(b.vaxt[(i+Math.floor(r()*3))%3],x,.62+r()*.2));
  const fl=G.flagga(D.id);if(fl)z(B.bit(1110,hor+12,120,220,R(4,8,8,212,'#E2E8F2',4)+C(8,8,8,'#FFC526')+`<svg x="13" y="14" width="96" height="64" viewBox="0 0 60 40" preserveAspectRatio="none">${fl.replace(/^<svg[^>]*>|<\/svg>$/g,'')}</svg>`,1,{bas:true}));
  const sol=z(B.bit(930,150,116,116,'',1));sol.d.style.zIndex=-3;let st=0;
  B.sist.push(p=>{const X=p.x+B.cx,Y=p.y+B.cy;
    for(const g of B.FIG.slice().reverse()){const s=g.s||1;if(Math.abs(X-g.x)<56*s&&Y<g.y+6&&Y>g.y-178*s){g.hopp&&g.hopp(.5);g.k&&G.lat(g.k);B.SK('hjarta',g.x,g.y-170*s,3);snd.pop(3);return{};}}
    if(!o.utanSol&&Math.hypot(p.x-930,p.y-150)<76&&!st){st=1;snd.twinkle();sol.ny(R(16,40,38,26,INK,10)+R(62,40,38,26,INK,10)+L('M50 48 H66',INK,6)+L('M40 80 Q58 98 76 80',INK,6));ctx.later(2600,()=>{sol.ny('');st=0;});return{};}
    for(const h of HU)if(!h.s&&Math.abs(X-h.x)<h.w/2&&Y<hor&&Y>hor-h.h){h.s=1;h.b.sy=.92;ctx.later(130,()=>h.b.sy=1);snd.pop(4);const g=G.djur(B,pick(D.djur),{x:h.x,y:hor-h.h*.7,s:.5,z:1,h:'glad'});g.arm=1;g.rita();g.d.style.zIndex=-1;const y0=g.y;G.lat(g.k||D.djur[0]);ctx.tween(260,k=>g.y=y0-h.h*.42*k,'studs');ctx.later(1900,()=>ctx.tween(240,k=>g.y=lerp(y0-h.h*.42,y0+20,k),'in').then(()=>{g.d.remove();const i=B.FIG.indexOf(g);if(i>=0)B.FIG.splice(i,1);h.s=0;}));return{};}
    return null;});};
/* fönster med landets utsikt, till spelen som är inomhus */
G.fonster=(D,w,h,c)=>{const b=G.BIOM[D.biom],mk=G.MARKEN.find(m=>m[0]===D.id),k=h/330,hs=G.HUS[D.hus[0]]('#FFC95C','#D9715A'),s=h*.52/hs[1];return R(-10,-10,w+20,h+20,c||'#fff',12)+`<svg x="0" y="0" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">${R(0,0,w,h,b.him)+C(w*.78,h*.22,h*.1,'#FFD23F')+`<g transform="translate(${-w*.2} ${h*.84-330*k*.62}) scale(${k*.62})">${b.bak()}</g>`+R(0,h*.82,w,h*.18,b.mark[0])+(()=>{const q=G.LANDMARKE(D.id);if(!q)return'';const z=Math.min(w*.44/q[0],h*.6/q[1]);return`<g transform="translate(${w*.72-q[0]*z/2} ${h*.88-q[1]*z}) scale(${z})">${q[2]}</g>`;})()+`<g transform="translate(${w*.1} ${h*.88-hs[1]*s}) scale(${s})">${hs[2]}</g>`}</svg>`+L(`M${w/2} 0 V${h} M0 ${h*.52} H${w}`,c||'#fff',9);};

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
    val(it,fn,o){o=o||{};const d=document.createElement('div');d.className='val';d.style.cssText=`left:${o.x||597}px;bottom:${o.b==null?18:o.b}px`;it.forEach((q,i)=>{const b=document.createElement('button');b.setAttribute('aria-label',q.n);b.innerHTML=svg(100,100,q.b);b.onclick=()=>{snd.tap();if(o.pa!=null&&o.pa!==false){[...d.children].forEach(c=>c.classList.remove('pa'));b.classList.add('pa');}fn(q,i);};d.appendChild(b);});if(o.pa!=null&&o.pa!==false)d.children[o.pa===true?0:o.pa].classList.add('pa');ctx.root.appendChild(d);return d;},
    /* eld ur munnen, åt det håll d pekar (1 höger, -1 vänster) */
    eld(x,y,d,ms){ctx.shake(7);G.voice([[300,1100,.7,'a']],{v:.45});G.noise(.9,{f:700,to:2400,q:.6,v:.2});for(let i=0;i<(ms||900)/65;i++)ctx.later(i*65,()=>ctx.burst('moln',x-B.cx,y-B.cy,3,{c:pick(['#FF8A3D','#FFC526','#F25C54']),ang:(d>0?0:d<0?3.14:-1.57)+Math.sin(i)*.25,spread:.25,speed:3.6,size:1.1}));},
    flyg(b,x1,y1,h,ms){const x0=b.x,y0=b.y;return ctx.tween(ms||420,k=>{b.x=lerp(x0,x1,k);b.y=lerp(y0,y1,k)-Math.sin(k*3.14)*(h||80);},'linj');},
    klar(o){if(klar)return;klar=true;S.lek=S.lek||{};const k=lid+'.'+id+(v?':'+v:'');S.lek[k]=(S.lek[k]||0)+1;G.save();X.jubel();ctx.win(Object.assign({till:'land',ikon:G.LANDIKON,dance:false,wait:700},o));},
    get slut(){return klar;}};
  ctx.X=X;ctx.larnyckel=lid+'.'+id+(v?':'+v:'');G.larspel(ctx,X);if(kort)kort.lar=G.lardom(ctx.larnyckel);
  if(kort&&!G.utankort)G.fraga(ctx,kort);
  if(visa){G.KORT[kn]=1;const org=ctx.saga;ctx.saga=()=>Promise.resolve();d.start(ctx,X);ctx.saga=org;G.visaKort(ctx,kort);}else d.start(ctx,X);}});};
})();
