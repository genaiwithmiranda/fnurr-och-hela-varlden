/* Lekvärlden: allt går att lyfta, släppa, kasta, ställa på varandra, äta, ta på sig och måla. Samma motor i alla länder.
   const V=G.lekvarld(ctx,B,{W,id});  V.sak('boll',x,y)  V.figur('panda',x,y)  V.fnurr(x,y)
   Sakerna beskrivs i G.SAKER (saker.js): namn, w, h, r(o)=svg och vad som händer: tryck, tick, ta (tar emot en sak), yta (går att ställa saker på), plats (figurer får plats). */
(function(){
const {R,C,E,P,L,svg,clamp,lerp,rnd,pick}=G,INK=G.COL.ink;
G.SAKER={};G.MINNE={};
const GT=628,GB=814;                                   /* marken: överkant och nederkant */
const FARGER={rod:['#F25C54',-50],gul:['#FFC526',8],gron:['#4FBF75',75],bla:['#4A9BEA',165],rosa:['#FF7FBF',275]};G.FARGER=FARGER;
const malad=c=>c?`sepia(1) saturate(4.2) hue-rotate(${FARGER[c][1]}deg)`:'';
G.lekvarld=(ctx,B,op)=>{
  const f=B.f,snd=G.snd,S=G.S,W=op.W,V={O:[],Y:[],W,GT,GB,cx:0,B,ctx,landId:op.id,natt:false,hittat:0,sagt:{},pan:0,folj:true,mal:null,GRANS:[60,W-60]};
  let tal=0,nr=0,zN=0;
  V.saga=async(t,o)=>{if(tal&&!(o&&o.nu))return;tal++;try{await ctx.saga(t,o);}finally{tal--;}};
  V.hej=()=>{if(tal)return;tal++;G.sagHej(ctx,op.id).then(()=>tal--);};
  Object.defineProperty(V,'talar',{get:()=>tal>0});
  V.fx=(k,x,y,n,o)=>ctx.burst(k,x-V.cx,y,n,o);
  const syns=x=>x>V.cx-60&&x<V.cx+1254;V.syns=syns;
  const lj=(n,...a)=>{snd[n]&&snd[n](...a);};
  const LJUD={tra:()=>snd.drop(),metall:()=>{G.tone(1100,.3,{v:.09});G.tone(1720,.2,{v:.05});},mjuk:()=>G.noise(.12,{f:500,v:.1}),glas:()=>{G.tone(1900,.25,{v:.07});G.tone(2500,.2,{v:.04,at:.03});},gummi:()=>snd.boing(),tung:()=>snd.thud(),mat:()=>snd.pop(1),papper:()=>G.noise(.1,{f:2600,v:.07})};

  /* ================= SAKER ================= */
  V.sak=(id,x,y,o)=>{
    const cm=/^(.*):(#.*)$/.exec(id);if(cm){id=cm[1];o=Object.assign({c:cm[2]},o);}let def=o&&o.def||G.SAKER[id];if(!def&&id.startsWith('mat:'))def=G.matsak(id.slice(4));if(!def){console.error('Ingen sak: '+id);return null;}
    const q=Object.assign({id,nr:++nr,def,typ:def.typ||'sak',x,y,k:1,rot:0,sq:0,sqv:0,vx:0,vy:0,st:'still',far:null,t:0,pa:null,ox:0,oy:0,op:true},o);
    q.w=q.w||def.w;q.h=q.h||def.h;const d=q.d=document.createElement('div');d.className='leks';d.style.cssText=`width:${q.w}px;height:${q.h}px`;B.varld.appendChild(d);
    let qc={};q.q=s=>qc[s]===undefined?(qc[s]=d.querySelector(s)):qc[s];
    q.ny=()=>{qc={};d.innerHTML=svg(q.w,q.h,def.r(q,V));q.op=true;return q;};
    q.knuff=n=>{q.sqv+=(n||1)*-3.2;q.op=true;return q;};
    q.ny();V.O.push(q);if(q.st==='still'&&!q.pa)q.zz=zt(q);def.start&&def.start(q,V);return q;};
  const zt=q=>q.z0!=null?q.z0:q.def.z0!=null?q.def.z0:100+Math.round(clamp(q.y,0,GB));
  V.bort=(q,tyst)=>{const i=V.O.indexOf(q);if(i<0)return;V.O.splice(i,1);q.borta=true;if(!tyst){V.fx('moln',q.x,q.y-q.h*q.k*.5,6,{size:.8});snd.poof();}V.O.forEach(b=>{if(b.pa===q){b.pa=null;b.st='fall';}});if(q.g){q.g.d.remove();const n=B.FIG.indexOf(q.g);if(n>=0)B.FIG.splice(n,1);}q.d&&q.d.remove();};
  /* håll nere antalet saker: den äldsta småsaken som ligger på marken försvinner */
  const stada=()=>{const L=V.O.filter(q=>q.ny_&&q.st==='still'&&!q.pa&&!q.hand);if(L.length>34)V.bort(L[0],!syns(L[0].x));};
  /* en ny sak som hoppar fram ur något */
  V.fram=(id,x,y,vx,vy,o)=>{const q=V.sak(id,x,y,Object.assign({st:'fall',vx:vx==null?rnd(-160,160):vx,vy:vy==null?-620:vy,ny_:true},o));snd.pop(2);stada();return q;};

  /* ================= FIGURER ================= */
  const FN_M={glad:'laugh',oj:'oj',sad:'sad',arg:'arg',sover:'sleep',yum:'yum',kall:'cold',lugn:'glad',ack:'yuck',het:'hot',karlek:'love',somnig:'sleepy'},DJ_M={yum:'glad',kall:'oj',ack:'pust',het:'arg',karlek:'glad',somnig:'sover'};
  const fig=q=>{q.typ='figur';q.nr=++nr;q.bar={};q.vila='lugn';q.dans=0;V.O.push(q);q.knuff=n=>q.hopp(.25*(n||1));q.ny=()=>q;q.q=()=>null;
    q.def={typ:'figur',ljud:'mjuk',yta:q.yta||[[-34,34,q.topp]],namn:q.namn};return q;};
  V.figur=(art,x,y,o)=>{o=o||{};const s0=o.s||.76,g=G.djur(B,art,{x,y,s:s0,h:'lugn',z:10});const oga=(G.DJUR[art][11]||{}).oy||66;
    const q=fig(Object.assign({id:'djur:'+art,art,g,x,y,k:1,s0,rot:0,vx:0,vy:0,st:'still',t:rnd(1,5),pa:null,ox:0,oy:0,far:null,sq:0,sqv:0,topp:158*s0,w:112*s0,h:178*s0,namn:g.namn,op:true},o));
    const f0=g.namn;q.rita=()=>{let k='';for(const s of['hals','ogon','hatt']){const i=q.bar[s];if(!i)continue;const a=i.def.faste||1,w=i.w*a,h=i.h*a,py=s==='hatt'?44+(i.def.ner||0):s==='ogon'?oga+h/2:108+h/2+(i.def.ner||0);k+=`<g transform="translate(${(80-w/2).toFixed(1)} ${(py-h).toFixed(1)}) scale(${a})"><g style="filter:${malad(i.far)}">${i.def.r(i,V)}</g></g>`;}g.klader=k;g.rita();};
    q.min=(h,ms,arm)=>{if(q._m)q._m();q._m=null;g.set(DJ_M[h]||h,arm==null?(h==='oj'?1:0):arm);if(ms)q._m=ctx.later(ms,()=>g.set(DJ_M[q.vila]||q.vila,0));};
    q.hopp=n=>g.hopp(n||.5);q.lat=()=>G.lat(art);q.mun=()=>({x:q.x,y:q.y-104*s0*q.k});q.handP=()=>({x:q.x+54*s0*q.k,y:q.y-26*s0*q.k});
    q.synk=()=>{g.x=q.x;g.y=q.y;g.s=s0*q.k;g.rot=q.rot;};q.lager=z=>{if(q.zz!==z){q.zz=z;g.d.style.zIndex=z;}};q.vis=on=>g.d.style.visibility=on?'':'hidden';q.fil=()=>g.d.style.filter=malad(q.far);q.d=null;q.namn=o.unge?'unge':f0;q.synk();return q;};
  V.fnurr=(x,y)=>{const s0=.47,q=fig({id:'fnurr',art:'fnurr',fn:true,x,y,k:1,s0,rot:0,vx:0,vy:0,st:'still',t:0,pa:null,ox:0,oy:0,far:null,sq:0,sqv:0,topp:326*s0,w:250*s0,h:360*s0,namn:'Fnurr',op:true});V.fn=q;
    const FA={hatt:[200,128,1.72],ogon:[200,204,2.05],hals:[200,306,1.86]};
    q.rita=()=>{for(const s of['hals','ogon','hatt']){const i=q.bar[s];if(!i){f.unwear('l'+s);continue;}const [cx,cy,sc]=FA[s],a=(i.def.faste||1)*sc,w=i.w*a,h=i.h*a,yy=s==='hatt'?cy+(i.def.ner||0)*sc-h:cy-h/2+(s==='hals'?(i.def.ner||0)*sc:0);f.wear('l'+s,`<g transform="translate(${cx-w/2} ${yy}) scale(${a})" style="filter:${malad(i.far)}">${i.def.r(i,V)}</g>`);}};
    q.min=(h,ms)=>{f.mood(FN_M[h]||'glad',ms);if(!ms&&h===q.vila&&h==='lugn')f.mood('glad');};q.hopp=n=>f.hop(n||.6);q.lat=()=>f.say(pick(['haha','hej','yay']));q.mun=()=>f.at('mun');q.handP=()=>{const p=f.at('handR');return{x:p.x,y:p.y+10};};
    q.synk=()=>{f.x=q.x;f.y=q.y;f.skala(s0*q.k);f.st.rotT=q.rot;f.kx=V.cx;};q.lager=z=>{if(q.zz!==z){q.zz=z;f.el.style.zIndex=z;}};q.vis=on=>f.el.style.visibility=on?'':'hidden';q.fil=()=>f.el.style.filter=malad(q.far);q.d=null;q.synk();return q;};
  V.hittaUnge=(i,x,y)=>{const n=op.ungar&&op.ungar(i);if(n==null)return;const g=V.figur(n.art,x,y,{s:.44,unge:true,ui:i,st:'fall',vy:-900,vx:pick([-1,1])*rnd(80,200),snurr:0});snd.boing();V.fx('stjarna',x,y,22);V.fx('konfetti',x,y,16);g.min('glad',2600,1);g.lat();ctx.later(500,()=>g.hopp(.8));op.hittad&&op.hittad(i,g);return g;};
  const FIGS=()=>V.O.filter(q=>q.typ==='figur');V.figurer=FIGS;
  V.nara=(x,y,r)=>FIGS().filter(q=>Math.hypot(q.x-x,(q.y-q.h*.5-y)*.8)<r);
  V.dansa=(ms,x,r)=>FIGS().forEach(q=>{if((r==null||Math.abs(q.x-x)<r)&&!q.hand&&q.vila!=='sover'){q.dans=Math.max(q.dans,ms/1000);if(q.fn)f.dance(ms/1000);else q.min('glad',ms,1);}});
  V.jubel=(x,r)=>FIGS().forEach((q,i)=>{if((r==null||Math.abs(q.x-x)<r)&&q.vila!=='sover')ctx.later(i*50,()=>{q.min('glad',1400,1);q.hopp(rnd(.4,.8));});});

  /* ================= KLÄDER, MAT OCH ATT HÅLLA I ================= */
  const slot=q=>q.def.slot;
  V.kla=(c,q,tyst)=>{const s=slot(q);if(c.bar[s])V.avkla(c,s,true);q.st='buren';q.pa=c;q.hand=null;q.d.style.display='none';c.bar[s]=q;c.rita();if(tyst)return;snd.squeak();snd.twinkle();c.min(s==='ogon'?'glad':'karlek',1200,1);c.hopp(.5);q.def.pa&&q.def.pa(q,V,c);};
  V.avkla=(c,s,kast)=>{const q=c.bar[s];if(!q)return null;delete c.bar[s];if(s!=='hand')c.rita();q.pa=null;q.d.style.display='';q.x=c.x;q.y=s==='hatt'?c.y-c.h*c.k+20:c.y-c.h*c.k*.5;q.st='fall';q.vx=kast?rnd(-1,1)*220:0;q.vy=kast?-420:0;q.op=true;return q;};
  V.ge=(c,q)=>{ /* figuren får en sak: äter, tar på sig eller håller i den */
    if(q.typ==='mat'||q.typ==='dryck'){V.at(c,q);return true;}
    if(slot(q)&&slot(q)!=='hand'){V.kla(c,q);return true;}
    if(q.def.stor||q.w*q.k>170||q.h*q.k>190)return false;
    if(c.bar.hand)V.avkla(c,'hand',true);c.bar.hand=q;q.st='ihand';q.pa=c;q.rot=0;snd.pop(3);c.min('glad',900);q.def.ihand&&q.def.ihand(q,V,c);return true;};
  V.at=async(c,q)=>{if(q.ats)return;q.ats=true;if(c.vila==='sover')V.vakna(c);q.st='ats';q.pa=null;const x0=q.x,y0=q.y,h=()=>c.mun();c.min('oj');const dr=q.typ==='dryck';
    await ctx.tween(150,k=>{const m=h();q.x=lerp(x0,m.x+(dr?14:0),k);q.y=lerp(y0,m.y+q.h*.5,k);q.op=true;});q.zz=null;
    for(let i=0;i<3;i++){c.min(i%2?'oj':'glad');if(dr){G.tone(260+i*50,.12,{to:180,v:.12});q.rot=28+i*8;}else{snd.munch();V.fx('smula',h().x,h().y,4,{c:q.def.smul||'#E5A85E',size:.7});q.k*=.76;}q.op=true;await ctx.wait(210);}
    const m=h();if(dr){V.bort(q,true);}else V.bort(q,true);if(c.fn)f.chew(.3);V.efter(c,q);};
  /* vad som händer när man har ätit */
  let atit=0;
  V.efter=(c,q)=>{atit++;const e=q.def.effekt||q.effekt;
    if(q.brand>2){c.min('ack',1800);snd.brake();for(let i=0;i<5;i++)ctx.later(i*160,()=>V.fx('moln',c.mun().x,c.mun().y,3,{c:'#6B6385',size:.8}));V.saga('Oj, helt bränd!');return;}
    if(e){V.effekt(c,e);return;}
    c.min('yum',1500,1);c.hopp(.4);snd.ding();if(q.brand)V.saga('Mm, varm och god!');else if(atit%7===0)V.effekt(c,'rap');else if(atit%3===1)V.saga(q.namn?`Mums, ${q.namn}!`:pick(['Mums!','Så gott!']));};
  V.effekt=(c,e)=>{const m=()=>c.mun();
    if(e==='eld'){c.min('het',2200);V.saga('Åh! Stark!');c.far0=c.far;ctx.later(500,()=>{G.voice([[300,1100,.7,'a']],{v:.4});for(let i=0;i<16;i++)ctx.later(i*60,()=>{V.fx('moln',m().x+20+i*3,m().y,3,{c:pick(['#FF8A3D','#FFC526','#F25C54']),ang:Math.sin(i)*.25,spread:.25,speed:3.4,size:1});});G.noise(1,{f:700,to:2400,q:.6,v:.2});V.O.filter(o=>o.def.tand&&Math.abs(o.x-c.x-120)<190&&Math.abs(o.y-c.y)<170).forEach(o=>o.def.tand(o,V));});}
    else if(e==='prutt'){V.saga('Oj oj, bönor i magen!');[500,900,1400].forEach((ms,i)=>ctx.later(ms,()=>{snd.fart();V.fx('moln',c.x-24,c.y-20,7,{c:'#C9E68A',ang:2.6,speed:1.2});c.min('oj',800);if(i===2&&!c.hand){V.loss(c);c.st='fall';c.vy=-1250;c.vx=rnd(-120,220);c.snurr=1;}else c.hopp(.6);}));}
    else if(e==='rap'){c.min('oj',900);ctx.later(300,()=>{G.voice([[150,70,.8,'o']],{v:.7});ctx.shake(5);V.fx('moln',m().x,m().y,8,{c:'#EAF7C8'});V.O.forEach(o=>{if(o!==c&&!o.hand&&Math.abs(o.x-c.x)<330&&!o.def.fast)o.knuff(1.4);});});ctx.later(1100,()=>{c.min('glad',1200);V.saga('Oj, ursäkta!');});}
    else if(e==='kall'){c.min('kall',1800);snd.freeze();V.saga('Brr, kallt!');}
    else if(e==='stor'||e==='liten'){snd.whoosh();c.min('oj',900);const k0=c.k,k1=e==='stor'?1.6:.5;ctx.tween(500,k=>{c.k=lerp(k0,k1,k);c.op=true;},'studs');V.saga(e==='stor'?`${stor(c.namn)} blev jättestor!`:`${stor(c.namn)} blev pytteliten!`);ctx.later(14000,()=>{const a=c.k;snd.pop(1);ctx.tween(400,k=>{c.k=lerp(a,1,k);c.op=true;});});}
    else if(e==='flyg'){V.saga(`Oj, nu flyger ${c.namn}!`);V.lyftballong(c,6);}
    else if(e==='ack'){c.min('ack',2000);V.saga('Blä! Vad var det där?');snd.no();c.hopp(.5);}
    else if(e==='regnbage'){let i=0;const K=Object.keys(FARGER);snd.twinkle();V.saga('Regnbågsmage!');for(let n=0;n<12;n++)ctx.later(n*330,()=>{c.far=n===11?null:K[i++%K.length];c.fil();c.hopp(.3);});c.dans=3;}};
  const stor=s=>s[0].toUpperCase()+s.slice(1);V.stor=stor;
  V.lyftballong=(c,s)=>{V.loss(c);c.st='flyg';c.flygT=s;c.vx=rnd(-40,40);c.vy=-40;c.min('oj',900);};

  /* ================= SITTA, SOVA, BADA ================= */
  V.loss=c=>{if(c.k0){c.k=c.k0;c.k0=0;}if(c.sits){c.sits.upptagen=null;c.sits=null;}c.pa=null;c.rot=0;if(c.vila!=='lugn'){c.vila='lugn';c.min('lugn');}if(c.fn)f.sitt(false);};
  V.vakna=c=>{c.vila='lugn';c.min('glad',1200,1);if(c.sits&&c.sits.p.hur==='ligg'){V.loss(c);c.st='fall';c.vy=-420;c.vx=60;}};
  V.satt=(c,s,tyst)=>{V.loss(c);c.sits=s;s.upptagen=c;c.pa=s.o;c.st='sitter';c.vx=c.vy=0;c.golv=0;if(s.p.k){c.k0=c.k;c.k=s.p.k;}const h=s.p.hur;if(tyst){c.op=true;if(h==='ligg'){c.vila='sover';c.min('sover');c.rot=s.p.at||-84;}else c.min('glad');return;}if(h==='ligg'){c.vila='sover';c.min('sover');c.rot=s.p.at||-84;snd.poof();V.saga('God natt!');}else{c.min('glad',1100,1);if(c.fn&&h!=='sta')f.sitt(true);snd.pop(3);}c.op=true;s.o.knuff(.6);s.o.def.satt&&s.o.def.satt(s.o,V,c,s);};
  const platser=q=>q.sitt||(q.sitt=(typeof q.def.plats==='function'?q.def.plats(q):q.def.plats||[]).map(p=>({p,o:q,upptagen:null})));V.platser=platser;
  const platsP=s=>{const q=s.o,p=q.def.platsP?q.def.platsP(q,s.p):s.p;return{x:q.x+p.x*q.k*(q.fl||1),y:q.y-p.y*q.k};};
  const ledigPlats=c=>{let b=null,bd=1;for(const q of V.O){if(q===c||q.st==='buren'||!q.def.plats||q.pa===c)continue;for(const s of platser(q)){if(s.upptagen&&s.upptagen!==c)continue;const p=platsP(s),dx=Math.abs(p.x-c.x)/(s.p.r||84),dy=Math.abs(p.y-(c.y-(s.p.hur==='ligg'?c.h*.35:0)))/105,d=Math.max(dx,dy);if(d<bd){bd=d;b=s;}}}return b;};

  /* ================= VAR LANDAR SAKEN? ================= */
  const iKedja=(q,o)=>{let p=q;for(let i=0;p&&i<9;i++){if(p===o)return true;p=p.pa;}return false;};
  V.under=o=>{const luft=o.golv>0||o.y<GT-12;if(luft&&!o.golv)o.golv=GT+34+o.nr%5*22;let y=luft?1e9:Math.min(o.y,GB),b=null;const m=luft?22:14;
    const hit=(x0,x1,yy,q)=>{if(o.x>x0-8&&o.x<x1+8&&yy>=o.y-m&&(yy<y||!luft&&!b&&yy<=o.y+46)){y=yy;b=q;}};
    for(const s of V.Y)hit(s.x0,s.x1,s.y,s);
    for(const q of V.O){if(q===o||!q.def.yta||q.hand||q.st==='buren'||q.st==='ats'||q.typ==='figur'&&q.st!=='still'&&q.st!=='sitter'||q.st==='flyg'||q.st==='styrd'||iKedja(q,o))continue;if(o.def.stor&&!q.def.barstor)continue;if(q.typ==='figur'&&(o.typ!=='figur'||q.sits&&q.sits.p.hur==='ligg'))continue;const Y=typeof q.def.yta==='function'?q.def.yta(q):q.def.yta;for(const[a,c,h]of Y)hit(q.x+a*q.k,q.x+c*q.k,q.y-h*q.k,q);}
    return{y:y>1e8?o.golv:y,b};};
  const vattenVid=o=>V.O.find(q=>q.def.vatten&&q!==o&&(q.def.vatten(q,o.x,o.y)||o.typ==='figur'&&q.def.vatten(q,o.x,o.y-40)));

  /* ================= LYFTA OCH SLÄPPA ================= */
  V.lyft=(o,h)=>{if(o.def.fast)return false;let q=o;if(q.st==='buren'||q.st==='ihand'){const c=q.pa,s=Object.keys(c.bar).find(k=>c.bar[k]===q);V.avkla(c,s);c.min('oj',700);}
    if(q.typ==='figur'){V.loss(q);if(q.fn){V.mal=null;f.st.walk=null;}q.min('oj',0,1);G.voice([[520,900,.14,'i'],[900,1100,.2,'i']],{v:.18,pitch:q.g?q.g.ton:1});}else{snd.up();q.def.tung&&G.voice([[160,220,.2,'u']],{v:.14});}
    q.pa=null;q.st='hand';q.hand=h;q.golv=0;q.studsN=0;h.gx=clamp(q.x-(h.x+V.cx),-q.w*q.k*.5,q.w*q.k*.5);h.gy=clamp(q.y-h.y,0,q.h*q.k+10);q.vx=q.vy=0;q.hvx=q.hvy=0;q.rot=0;q.op=true;q.def.lyft&&q.def.lyft(q,V);namnge(q);return true;};
  const namnge=q=>{const n=q.typ==='figur'?null:q.namn||q.def.n;if(!n||V.sagt[q.id+(q.namn||'')]||tal)return;V.sagt[q.id+(q.namn||'')]=1;V.saga(stor(n)+'!');};
  V.slapp=o=>{o.hand=null;o.st='fall';const v=Math.hypot(o.hvx,o.hvy),kast=v>620&&!o.def.mark;if(o.typ==='figur')o.min('glad',900);
    if(kast){o.vx=clamp(o.hvx,-1300,1300)*.8;o.vy=clamp(o.hvy,-1500,900)*.8;snd.whoosh();o.kast=true;if(o.def.kast&&o.def.kast(o,V))return;return;}
    o.vx=o.vy=0;o.kast=false;if(o.def.slapp&&o.def.slapp(o,V))return;
    if(o.typ==='figur'){const s=ledigPlats(o);if(s){V.satt(o,s);return;}}
    else{const mx=o.x,my=o.y-o.h*o.k*.5;
      const m=V.O.filter(q=>q!==o&&q.def.ta&&!q.hand&&q.st!=='buren'&&Math.abs(mx-q.x)<q.w*q.k*.5+10&&my<q.y+14&&my>q.y-q.h*q.k-34).sort((a,b)=>(b.zz||0)-(a.zz||0));for(const q of m)if(q.def.ta(q,o,V))return;
      const c=FIGS().filter(q=>Math.abs(mx-q.x)<q.w*q.k*.56+14&&my<q.y+6&&my>q.y-q.h*q.k-46).sort((a,b)=>Math.abs(a.x-mx)-Math.abs(b.x-mx))[0];if(c&&V.ge(c,o))return;}};
  /* landning */
  const landa=(o,u,fart)=>{const vv=fart||0;if(u.b&&u.b.def&&u.b.def.studs&&!o.def.stor){o.studsN=(o.studsN||0)+1;if(o.studsN<13||o.typ==='figur'&&o.studsN<20){o.y=u.y;o.vy=-clamp(Math.max(860,vv*1.1),860,1480);o.vx=clamp((u.b.x-o.x)*.5+rnd(-40,40),-130,130);u.b.knuff(2.2);if(o.studsN<9){snd.boing();if(o.typ==='figur'){o.min('glad',0,1);if(o.studsN===3)o.lat();}}if(o.studsN>4)o.snurr=o.studsN%2?1:-1;return;}}
    o.studsN=0;o.y=u.y;const st=o.def.studsar;if(st&&vv>150){o.vy=-vv*st;o.golv=u.b?0:o.y;o.vx*=.82;LJUD[o.def.ljud||'tra']();o.knuff(.7);return;}
    if(o.def.landa&&o.def.landa(o,V,u,vv))return;
    if(vv>260&&!st){o.vy=-vv*.24;o.vx*=.5;if(o.vy>-90)o.vy=0;if(syns(o.x))LJUD[o.def.ljud||'tra']();o.knuff(clamp(vv/700,.4,1.6));if(o.typ==='figur'){V.fx('moln',o.x,o.y,4,{size:.6});if(vv>900){o.min('glad',1200,1);o.lat();}}if(o.vy<0)return;}
    o.vy=0;if(st&&Math.abs(o.vx)>12&&!u.b){o.st='rull';return;}o.vx=0;o.st='still';o.rot=o.def.rot0||0;o.snurr=0;o.kast=false;o.golv=0;
    if(u.b&&u.b.def){o.pa=u.b;o.ox=(o.x-u.b.x)/u.b.k;o.oy=(u.b.y-o.y)/u.b.k;u.b.def.fick&&u.b.def.fick(u.b,o,V);}else{o.pa=null;const v=vattenVid(o);if(v)V.plums(o,v);}
    if(o.typ==='figur'&&o.vila!=='sover')o.min('glad',700);V.spara();};
  V.plums=(o,v)=>{o.st='flyt';o.vatten=v;if(!v.def.vatten||!v.def.vatten(v,o.x,o.y))o.y-=30;o.t0=ctx.t;snd.splash();V.fx('droppe',o.x,o.y-10,18);V.fx('bubbla',o.x,o.y,6);if(o.far){V.tvatta(o);}if(o.typ==='figur'){o.min('glad',0,1);o.lat();}v.def.fick&&v.def.fick(v,o,V);};
  V.tvatta=o=>{if(o.far){o.far=null;o.typ==='figur'?o.fil():o.d.style.filter=filt(o);V.fx('bubbla',o.x,o.y-o.h*.4,14);snd.twinkle();}};
  const filt=o=>(malad(o.far)+(o.brand?` brightness(${[1,.82,.62,.28][Math.min(3,o.brand)]})`:'')).trim();V.filt=o=>{o.typ==='figur'?o.fil():o.d.style.filter=filt(o);};
  V.mala=(o,c)=>{if(o.far===c||o.def.ejfarg)return;o.far=c;V.filt(o);if(o.st==='buren')o.pa.rita();V.fx('prick',o.x,o.y-o.h*o.k*.5,10,{c:FARGER[c][0]});G.tone(rnd(500,900),.1,{v:.09,type:'triangle',to:1000});o.knuff(.5);};
  /* vått: regn, vattenkanna och plask */
  V.blot=(x,y,r)=>{for(const o of V.O){if(o.hand||Math.abs(o.x-x)>r+o.w*.3||o.y<y||o.st==='buren')continue;if(o.def.vat&&!(o.vatT>ctx.t)){o.vatT=ctx.t+.5;o.def.vat(o,V);}else if(o.typ==='figur'&&!(o.vatT>ctx.t)){o.vatT=ctx.t+2.4;o.min(o.vila==='sover'?'sover':'glad',900,1);V.tvatta(o);}else if(o.far&&Math.random()<.2)V.tvatta(o);}};

  /* ================= TRYCKA ================= */
  V.tryck=(o,X,Y)=>{if(o.typ==='figur'&&o.sits&&o.sits.o.def.vidare){o.min('glad',900,1);o=o.sits.o;}if(o.def.tryck){namnge(o);if(o.def.tryck(o,V,X,Y)!==false)o.knuff(.8);return;}
    if(o.typ==='figur'){tryckFig(o);return;}
    namnge(o);o.knuff(1.3);LJUD[o.def.ljud||'tra']();if(o.st==='still'&&!o.pa){o.st='fall';o.vy=-260;}};
  const tryckFig=o=>{if(o.vila==='sover'){snd.boing();V.vakna(o);return;}const h=o.bar.hand;if(h&&h.def.tryck){h.def.tryck(h,V,h.x,h.y);o.hopp(.3);return;}
    o.tn=(o.tn||0)+1;const n=(o.tn+(o.fn?0:o.art.length))%5;if(o.tn===1){o.min('glad',1500,1);o.hopp(.6);o.lat();if(o.unge)V.hej();else if(o.fn)V.hej();else V.saga(stor(o.namn)+'!');return;}
    if(n===0){o.min('glad',1600,1);o.dans=1.5;if(o.fn)f.dance(1.5);o.lat();}else if(n===1){o.lat();o.min('oj',700);o.st==='still'&&!o.sits&&(o.st='fall',o.vy=-820,o.snurr=1,o.pa=null);snd.whoosh();}else if(n===2){V.hej();o.min('glad',1200,1);}else if(n===3){V.fx('hjarta',o.x,o.y-o.h*o.k,5);o.min('karlek',1300,1);snd.twinkle();}else{o.min('glad',900);o.lat();o.hopp(.8);}};

  /* ================= FINGRARNA ================= */
  V.hitta=(X,Y)=>{let b=null,bz=-1,n=null,nd=26;for(const o of V.O){if(o.st==='buren'||o.st==='ats'||o.gomd)continue;const w=o.w*o.k*.5,h=o.h*o.k+(o.bar&&o.bar.hatt?46*o.k:0),tr=o.def.traff;let i;if(tr)i=tr(o,X,Y);else i=Math.abs(X-o.x)<w&&Y<o.y+6&&Y>o.y-h;if(o.st==='sitter'&&o.sits&&o.sits.p.hur==='ligg')i=Math.abs(X-(o.x-o.h*.45))<o.h*.55&&Math.abs(Y-(o.y-20))<o.w*.55;
      const z=(o.zz||0)+(o.typ==='figur'?1.5:0);if(i){if(z>bz){bz=z;b=o;}}else if(!tr&&!o.def.fast){const dx=Math.max(0,Math.abs(X-o.x)-w),dy=Math.max(0,o.y-h-Y,Y-o.y),d=Math.hypot(dx,dy);if(d<nd&&w<44){nd=d;n=o;}}}
    if(n&&(!b||b.def.fast||b.def.stor))b=n;
    if(b&&b.typ==='figur'){const c=b,dy=(b.y-Y)/(b.h*b.k);if(c.bar.hatt&&dy>.8&&!(c.sits&&c.sits.p.hur==='ligg'))return c.bar.hatt;}return b;};
  const upptagna=new Map();
  B.gripare.push(p=>{const X=p.x+V.cx,Y=p.y;V.rord=ctx.t;const o=V.hitta(X,Y);
    if(o&&!o.hand){const h={x:p.x,y:p.y,x0:p.x,y0:p.y};let slut=false,lyft=false,mv=0;if(o.st!=='buren'&&o.st!=='ihand'){o.sqv+=o.typ==='figur'?0:-1.4;o.op=true;}
      const go=()=>{if(slut||lyft||o.borta||o.hand)return;if(V.lyft(o,h))lyft=true;};if(!o.def.fast)ctx.later(210,go);
      let pan=null;
      return{dra(q){const d=q.x-h.x;h.x=q.x;h.y=q.y;mv+=Math.abs(d);if(o.def.fast){if(Math.abs(q.x-h.x0)>16||pan){if(!pan){pan=true;V.folj=false;}V.panT(-d);}return;}if(!lyft&&Math.hypot(q.x-h.x0,q.y-h.y0)>9)go();},upp(){slut=true;if(lyft){if(!o.borta&&o.hand===h)V.slapp(o);}else if(!pan&&!o.borta)V.tryck(o,X,Y);}};}
    const bg=op.bak&&op.bak(X,Y,p);
    let mv=0,x=p.x,t0=ctx.t;V.pan=0;return{dra(q){const d=q.x-x;x=q.x;mv+=Math.abs(d);if(mv>14){V.folj=false;V.panT(-d);}},upp(){if(mv<=14){if(bg){bg();return;}V.ga(X,Y);ctx.burst('ring',p.x,p.y,1);}}};});
  let pv=0;V.panT=d=>{V.cx=clamp(V.cx+d,0,W-1194);pv=lerp(pv,d*60,.5);V.panv=pv;};

  /* ================= FNURR GÅR ================= */
  const niva=(X,Y)=>{let b=null;for(const s of V.Y)if(s.ga&&X>s.x0-20&&X<s.x1+20&&s.y>=Y-30&&(!b||s.y<b.y)&&s.y-Y<250)b=s;return b;};
  V.ga=(X,Y)=>{const o=V.fn;if(!o||o.hand)return;V.folj=true;const s=Y<GT?niva(X,Y):null,y=s?s.y:clamp(Y,GT+8,GB);if(o.sits&&o.sits.o.def.kor){V.korTill(o.sits.o,X,y);return;}if(o.st==='flyg')return;if(o.sits){V.loss(o);}if(o.vila==='sover')V.vakna(o);
    V.mal={x:clamp(X,V.GRANS[0],V.GRANS[1]),y};if(o.st==='flyt'){o.st='still';}if(o.st==='rull')o.st='still';o.pa=null;};
  V.korTill=(q,X,y)=>{q.mal={x:clamp(X,140,W-140)};q.def.tut?q.def.tut(q,V):snd.honk();};

  /* ================= KLOCKAN ================= */
  const skriv=o=>{o.d.style.transform=`translate(${(o.x-o.w/2).toFixed(1)}px,${(o.y-o.h).toFixed(1)}px) rotate(${o.rot.toFixed(1)}deg) scale(${(o.k*(1-o.sq)*(o.fl||1)).toFixed(3)},${(o.k*(1+o.sq)).toFixed(3)})`;};
  const zNu=o=>{if(o.hand)return 4000+o.nr%50;let z,p=o,i=0;while(p.pa&&i<8){p=p.pa;i++;}z=zt(p);if(o.st==='fall'||o.st==='flyg'||o.st==='ats')return Math.max(z,o.kast||o.st==='flyg'?1200:z)+(o.st==='ats'?400:0);return z+(o.st==='sitter'?(o.sits&&o.sits.p.z!=null?o.sits.p.z:1):o.st==='ihand'?i+1:i);};
  let kull=0;
  const tick=(o,dt,t)=>{const fg=o.typ==='figur';if(o.st==='buren')return;let ror=o.op;{const kl=o.st==='flyt'?(fg?26:24):o.st==='sitter'&&o.sits.p.klipp||0;if(kl!==(o.klippt||0)){o.klippt=kl;const e=o.fn===true?f.el:o.g?o.g.d:o.d;e.style.clipPath=kl?`inset(-60% -40% ${kl+(o.fn===true?4:3)}% -40%)`:'';}}
    if(o.hand){const h=o.hand;if(h.x<96)V.panT(-820*dt);else if(h.x>1098)V.panT(820*dt);const tx=clamp(h.x+V.cx+h.gx,20,W-20);let ty=h.y+h.gy;if(o.def.mark)ty=clamp(ty,GT+14,GB);else ty=Math.min(ty,GB+20);const k=1-Math.pow(1e-9,dt),ox=o.x,oy=o.y;o.x=lerp(o.x,tx,k);o.y=lerp(o.y,ty,k);const vx=(o.x-ox)/Math.max(dt,.001),vy=(o.y-oy)/Math.max(dt,.001);o.hvx=lerp(o.hvx,vx,.4);o.hvy=lerp(o.hvy,vy,.4);if(!o.def.mark)o.rot=lerp(o.rot,clamp(o.hvx*.02,-24,24)+(o.def.rot0||0),1-Math.pow(.001,dt));o.rullat=(o.rullat||0)+(o.x-ox);ror=true;}
    else if(o.st==='fall'){o.vy+=2600*dt;const u=V.under(o);o.x=clamp(o.x+o.vx*dt,24,W-24);if(o.x<=24||o.x>=W-24)o.vx*=-.6;const ny=o.y+o.vy*dt;if(o.snurr)o.rot+=o.snurr*520*dt;
      if(o.kast&&!fg&&Math.abs(o.vx)+Math.abs(o.vy)>380){const c=FIGS().find(q=>q!==o.fran&&Math.abs(q.x-o.x)<q.w*q.k*.5&&o.y-o.h*.5<q.y&&o.y-o.h*.5>q.y-q.h*q.k);if(c){o.kast=false;if(o.typ==='mat'&&!o.def.kladd){V.saga('Vilken fångst!');V.at(c,o);return;}if(o.def.traffa&&o.def.traffa(o,V,c)){return;}o.vx*=-.45;o.vy=-300;c.min('oj',700);c.hopp(.4);LJUD.gummi();ctx.later(500,()=>c.lat());}}
      if(o.fs&&o.vy>150)o.vy=150;if(o.vy>0&&ny>=u.y){const v=o.vy;landa(o,u,v);}else o.y=ny;ror=true;}
    else if(o.st==='rull'){const ox=o.x;o.x+=o.vx*dt;o.vx*=Math.pow(.42,dt);o.rot+=o.vx*dt*1.6;if(o.x<30||o.x>W-30){o.vx*=-.8;o.x=clamp(o.x,30,W-30);}if(Math.abs(o.vx)<14){o.st='still';o.vx=0;const v=vattenVid(o);if(v)V.plums(o,v);}else if(o.pa||V.under(o).y>o.y+4&&!(o.golv=0)){o.pa=null;o.st='fall';}ror=true;}
    else if(o.st==='flyg'){o.flygT-=dt;o.vy=lerp(o.vy,o.y>240?-120:0,.04);o.x=clamp(o.x+o.vx*dt+Math.sin(t*1.4+o.nr)*18*dt,80,W-80);o.y+=o.vy*dt;o.rot=Math.sin(t*2)*8;if(o.flygT<0){o.st='fall';o.vx=0;snd.pop(5);if(fg)o.min('oj',700);}ror=true;}
    else if(o.st==='svav'){o.y=o.sy+Math.sin(t*1.6+o.nr)*6;ror=true;}
    else if(o.st==='flyt'){const v=o.vatten;if(!v||v.borta){o.st='fall';}else{o.y0=o.y0||o.y;o.rot=Math.sin(t*1.7+o.nr)*5;o.x+=Math.sin(t*.5+o.nr)*6*dt;ror=true;}}
    else if(o.st==='sitter'){const p=platsP(o.sits);o.x=p.x;o.y=p.y;if(o.sits.p.hur!=='ligg')o.rot=o.sits.o.sittrot||0;ror=true;if(o.vila==='sover'){o.t-=dt;if(o.t<0){o.t=1.4;V.fx('zz',o.x-o.h*.5,o.y-70,1);}}}
    else if(o.st==='ihand'){const p=o.pa.handP();o.x=p.x;o.y=p.y+(o.def.grepp==null?o.h*o.k*.3:o.def.grepp*o.k);ror=true;}
    else if(o.pa&&!o.pa.borta){const x=o.pa.x+o.ox*o.pa.k,y=o.pa.y-o.oy*o.pa.k*(1+(o.pa.sq||0));if(x!==o.x||y!==o.y){o.x=x;o.y=y;ror=true;}}
    else if(o.pa&&o.pa.borta){o.pa=null;o.st='fall';}
    if(o.def.tick)o.def.tick(o,V,dt,t)&&(ror=true);
    if(fg){if(o.dans>0){o.dans-=dt;if(!o.fn){o.rot=Math.sin(t*11+o.nr)*11;if(!o.g.lift)o.g.hopp(.35);}if(o.dans<=0)o.rot=0;}else if(!o.fn&&o.st==='still'){o.t-=dt;if(o.t<0){o.t=rnd(3,8);if(syns(o.x)&&Math.random()<.6)o.hopp(.28);}}
      const wz=o.st==='flyt'?o.y+26:o.y,y1=o.y;o.y=wz;o.synk();o.y=y1;o.lager(zNu(o));return;}
    if(Math.abs(o.sq)>.001||Math.abs(o.sqv)>.01){o.sqv+=(-o.sq*300-o.sqv*13)*dt;o.sq=clamp(o.sq+o.sqv*dt,-.3,.3);ror=true;}
    if(ror){const z=zNu(o);if(o.zz!==z){o.zz=z;o.d.style.zIndex=z;}if(o.st==='flyt'){const y1=o.y;o.y=y1+Math.min(40,o.h*.3)+Math.sin(t*2+o.nr)*4;skriv(o);o.y=y1;}else skriv(o);o.op=false;}};
  V.start=()=>{V.O.forEach(o=>{if(o.st==='still'&&!o.pa&&!o.def.fast&&o.y<GT-12){const u=V.under(o);o.golv=0;if(u.b&&u.b.def&&Math.abs(u.y-o.y)<24){o.pa=u.b;o.ox=(o.x-u.b.x)/u.b.k;o.oy=(u.b.y-o.y)/u.b.k;}}});V.O.forEach(o=>{if(o.d){o.zz=zNu(o);o.d.style.zIndex=o.zz;}});};
  ctx.loop((dt,t)=>{const o=V.fn;
    if(o&&V.mal&&!o.hand){const m=V.mal,dx=m.x-o.x,hojd=Math.abs(m.y-o.y)>60||o.y<GT-10&&m.y>=GT;
      if(o.hoppar){}else if(hojd&&Math.abs(dx)<170||hojd&&o.y<GT-10){o.hoppar=true;const x0=o.x,y0=o.y,x1=Math.abs(dx)<260?m.x:o.x+Math.sign(dx)*170;f.say('hej');snd.whoosh();o.st='styrd';ctx.tween(420,k=>{o.x=lerp(x0,x1,k);o.y=lerp(y0,m.y,k)-Math.sin(k*3.14)*(120+Math.max(0,y0-m.y)*.25);},'linj').then(()=>{o.hoppar=false;o.st='still';snd.drop();f.squash(1);if(Math.abs(m.x-o.x)<14)V.mal=null;});}
      else{const dy=hojd?0:m.y-o.y,d=Math.hypot(dx,dy*1.5);if(d>10){const v=Math.min(1500,190+d*1.9)*dt;o.x+=dx/d*Math.min(v,d);o.y+=dy/d*Math.min(v,d);f.st.walk=1;o.rot=clamp(dx*.03,-6,6);if(o.st!=='styrd')o.st='still';V.stegT=(V.stegT||0)-dt;if(V.stegT<0){V.stegT=.22;G.tone(rnd(180,230),.04,{v:.05,type:'triangle'});V.steg&&V.steg(o);}
          for(const b of V.O)if(b.def.studsar&&!b.hand&&!b.pa&&Math.abs(b.x-o.x)<62&&Math.abs(b.y-o.y)<44&&(b.st==='still'||b.st==='rull')&&Math.sign(b.x-o.x)===Math.sign(dx)){b.vx=Math.sign(dx)*rnd(420,620);b.vy=-rnd(300,620);b.st='fall';b.kast=true;b.fran=o;snd.boing();}}
        else{f.st.walk=null;o.rot=0;o.y=m.y;V.mal=null;const v=vattenVid(o);if(v&&o.st==='still')V.plums(o,v);const k=V.framme;V.framme=null;k&&k();}}}
    else if(o&&f.st.walk){f.st.walk=null;o.rot=0;}
    /* fordon som kör dit man trycker */
    for(const q of V.O.slice())tick(q,dt,t);
    if(V.folj&&o){const m=clamp(o.x-597,0,W-1194);V.cx=lerp(V.cx,m,1-Math.pow(.02,dt));}else if(Math.abs(V.panv||0)>8&&!ctx.ptr.size){V.cx=clamp(V.cx+V.panv*dt,0,W-1194);V.panv*=Math.pow(.03,dt);}else if(!ctx.ptr.size)V.panv=0;pv*=.8;
    B.cx=V.cx;f.kx=V.cx;
    if((kull-=dt)<0){kull=.15;for(const q of V.O){if(q.typ==='figur')continue;const pa=Math.abs(q.x-V.cx-597)<760+q.w*q.k*.5;if(pa!==(q.synlig!==false)){q.synlig=pa;q.d.style.visibility=pa?'':'hidden';}}}
  });

  /* ================= MINNET: så att allt står kvar när man kommer tillbaka från ett spel ================= */
  V.spara=()=>{};
  const FALT=['k','far','brand','c','n','fr','namn','oppen','steg','effekt','ny_','hattar','mat','matn','bild','bg','text','vagg','z0','inne','letat','unge','sy','nyckel','slack','art'];
  V.bild=()=>{const F=FIGS();return{natt:V.natt,sagt:V.sagt,O:V.O.filter(q=>!q.def.fast&&q.typ!=='figur'&&!q.ats&&q.st!=='styrd'||q.vagg).map(q=>{const o={id:q.id,x:Math.round(q.x),y:Math.round(q.y),st:['svav','flyt'].includes(q.st)||q.vagg?q.st:'fall'};if(o.st==='flyt'){o.st='fall';}FALT.forEach(a=>{if(q[a]!=null)o[a]=q[a];});if(q.pa&&q.pa.typ==='figur'){const c=q.pa;o.bar=[F.indexOf(c),Object.keys(c.bar).find(s=>c.bar[s]===q)];}return o;}),F:F.map(c=>({x:Math.round(c.x),y:Math.round(c.y),far:c.far,ui:c.ui}))};};
  V.ater=m=>{const F=FIGS();V.sagt=m.sagt;m.O.forEach(o=>{const {id,x,y,bar,...r}=o,q=V.sak(id,x,y,r);if(!q)return;if(r.oppen)q.ny();if(q.far||q.brand)V.filt(q);if(bar&&F[bar[0]]&&bar[1]!=='hand')V.kla(F[bar[0]],q,true);});m.F.forEach((a,i)=>{const c=F[i];if(!c)return;c.x=a.x;c.y=a.y;c.st='fall';if(a.far){c.far=a.far;c.fil();}});};
  return V;};
})();
