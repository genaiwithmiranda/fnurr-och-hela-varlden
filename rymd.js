/* Solsystemet: flyg raketen med fingret mellan planeterna. Tryck på en planet för att landa. */
(function(){
const {R,C,E,P,L,fluff,svg,clamp,lerp,rnd}=G,INK=G.COL.ink;
G.game('rymd',{music:'natt',start(ctx){
  const S=G.S,snd=G.snd,opt=ctx.opt,D=G.duk(ctx,1),g=D.g;
  const PL=['sol',...G.ORDNING].map(id=>{const p=G.PLANET[id];return{id,p,x:Math.cos(p.a)*p.d,y:Math.sin(p.a)*p.d,r:p.r,sp:G.sprite(200,200,p.svg,Math.min(5,p.r/100*1.75)),s:1,vs:0,sagt:false};});
  const jord=PL.find(p=>p.id==='jorden'),man={id:'manen',p:G.PLANET.manen,r:38,x:0,y:0,sp:G.sprite(200,200,G.PLANET.manen.svg,1.2),s:1,vs:0,sagt:false};PL.push(man);const sat=PL.find(p=>p.id==='saturnus');
  const sp={rak:G.sprite(100,100,G.RAKETF,3.4),laga:G.sprite(80,96,G.LAGA,2),bak:G.sprite(500,200,G.RINGBAK,2),fram:G.sprite(500,200,G.RINGFRAM,2),iss:G.sprite(200,100,G.STATION||'',2),nova:['glad','pratar',''].map(m=>G.sprite(160,180,G.NOVA(m),1.6)),stj:G.sprite(64,64,P('M32 4 L39 25 L60 32 L39 39 L32 60 L25 39 L4 32 L25 25Z','#FFC526')+C(32,32,6,'#fff'),2),astro:G.sprite(100,120,L('M30 70 L12 52 M70 70 L90 46 M40 96 V112 M60 96 V112','#E5EAF5',14)+R(28,56,44,46,'#fff',16)+R(40,70,20,12,'#F25C54',3)+C(50,34,27,'#fff')+E(50,35,20,16,'#3E4C86')+G.og(43,34,5)+G.og(57,34,5)+G.le(50,41,5,'#fff'),2)};
  const sten=['#9C93B8','#B5A6C9','#8A83A6'].map((c,i)=>G.sprite(80,80,P(fluff(40,40,34,30,8+i,.8),c)+C(28,32,7,INK,'opacity=".14"')+C(50,48,9,INK,'opacity=".14"')+C(48,26,4,INK,'opacity=".14"'),2));
  const AST=Array.from({length:44},(_,i)=>{const a=rnd(-.3,.3),d=rnd(2860,3260);return{x:Math.cos(a)*d,y:Math.sin(a)*d,vx:rnd(-12,12),vy:rnd(-16,16),r:rnd(20,48),a:rnd(0,6),va:rnd(-.6,.6),sp:sten[i%3]};});
  const GL=[];for(let i=0;i<150;i++){const d=rnd(700,6900),a=rnd(-.2,.2)*(1900/Math.max(1900,d))*1.6,x=Math.cos(a)*d,y=Math.sin(a)*d;if(PL.every(p=>Math.hypot(p.x-x,p.y-y)>p.r+70))GL.push({x,y,f:rnd(0,6),t:0});}
  const ST=[.05,.12,.24].map((k,i)=>({k,p:Array.from({length:70},()=>[rnd(0,1400),rnd(0,1000),rnd(.9,1.6)+i*.7,rnd(0,6)])}));
  const start=PL.find(p=>p.id===opt.fran)||jord,franJord=opt.fran==='jord';
  const r={x:start.x+(start===jord?150:0),y:start.y-start.r-90,vx:0,vy:0,rot:0,turbo:0,mal:null,het:0,trail:[]};const cam={x:franJord?jord.x:r.x,y:franJord?jord.y:r.y,z:franJord?1.62:1.1};
  let finger=null,rort=false,landar=null,talar=0,komet=null,kt=6,pa=null,serie=0,serieT=0,nv={x:0,y:0,vx:0,vy:0,pr:0};
  const iss={x:jord.x-60,y:jord.y-240,v:0,snurr:0};
  const sag=async(p,t)=>{talar++;p.pratar=true;await ctx.saga(t||p.p.sag,{ton:p.p.ton,fart:p.p.fart});p.pratar=false;talar--;};
  const skarm=(x,y)=>({x:(x-cam.x)*cam.z+597,y:(y-cam.y)*cam.z+425}),varld=(x,y)=>({x:(x-597)/cam.z+cam.x,y:(y-425)/cam.z+cam.y});

  /* kartan högst upp: alla planeter i ordning från solen */
  const rad=document.createElement('div');rad.className='panel planrad';rad.innerHTML='<i></i>';const pil=rad.firstChild;ctx.root.appendChild(rad);const KN=['sol','merkurius','venus','jorden','manen','mars','jupiter','saturnus','uranus','neptunus'];
  KN.forEach(id=>{const p=PL.find(q=>q.id===id),b=document.createElement('button');b.className=S.sten[id]?'har':'';b.setAttribute('aria-label',p.p.n);b.innerHTML=id==='saturnus'?svg(200,200,G.SATURNUS()):svg(200,200,p.p.svg);b.style.transform=`scale(${{sol:1.16,merkurius:.62,venus:.8,jorden:.82,manen:.5,mars:.72,jupiter:1.12,saturnus:1.2,uranus:.94,neptunus:.94}[id]})`;b.onclick=()=>{snd.tap();rort=true;if(landar||pa)return;r.mal={p,landa:false};ctx.saga(p.p.n+'!');};rad.appendChild(b);p.kn=b;});
  ctx.root.appendChild(G.bubble(G.ICON.jord,'Hem till jorden',()=>{if(!landar){r.mal={p:jord,landa:true};}},'tl'));

  const solB=G.bubble(G.SOLIKON,'Bygg solsystemet',()=>{if(!landar)G.open('solbygge',{mjuk:true});},'sol');solB.dataset.t='Bygg';ctx.root.appendChild(solB);
  /* Rymdjakten: den stora knappen till banorna */
  const vanB=G.bubble('','Hitta Novas vänner',()=>{if(!landar)G.open('jakt');},'sol jaktb');vanB.innerHTML=G.SKEPPIK();vanB.dataset.t='Hitta vännerna';ctx.root.appendChild(vanB);let landT=0;
  ctx.onDown(p=>{if(landar||pa)return;rort=true;finger={x:p.x,y:p.y};});ctx.onMove((p,q)=>{if(q&&!landar)finger={x:p.x,y:p.y};});
  ctx.onUp((p,q)=>{finger=null;if(landar||pa||!q||q.moved>24)return;const w=varld(p.x,p.y);let b=null;if(Math.hypot(nv.x-w.x,nv.y-w.y)*cam.z<76){hejNova();return;}for(const k of PL)if(Math.hypot(k.x-w.x,k.y-w.y)<Math.max(k.r,46/cam.z)+18)b=k;
    if(b){r.mal={p:b,landa:true};b.vs+=3;snd.pop(4);return;}if(Math.hypot(iss.x-w.x,iss.y-w.y)<130){iss.snurr=1;snd.boing();if(!talar)ctx.saga('Hej från rymdstationen! Här svävar vi hela dagen.',{ton:1.25});return;}ctx.burst('ring',p.x,p.y,1);snd.bubble();});
  /* Nova flyger före till nästa planet, så att man kan följa efter henne */
  const best=p=>p.id==='manen'?'månen':p.id==='jorden'?'jorden':p.p.n;let nvN=0;
  const nova=async t=>{talar++;nv.pr++;await ctx.saga(t,{ton:1.5,fart:1.02});nv.pr--;talar--;};
  const hejNova=()=>{nv.vy-=420;snd.boing();ctx.burst('stjarna',skarm(nv.x,nv.y).x,skarm(nv.x,nv.y).y,8);if(talar)return;const n=nasta();nova([`Hej! Jag heter Nova. Följ mig till ${best(n)}!`,'Jag kommer från en annan stjärna, långt härifrån!',`Kom, nu åker vi till ${best(n)}!`][nvN++%3]);};
  const tang=e=>{if(G.cur!==ctx){removeEventListener('keydown',tang);return;}const d={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key];if(d&&!landar){rort=true;r.mal=null;r.vx+=d[0]*130;r.vy+=d[1]*130;}};addEventListener('keydown',tang);

  async function landa(k){if(landar)return;if(k.id==='sol'){r.mal=null;return;}landar=k;finger=null;ctx.hint(null);snd.whoosh();const x0=cam.x,y0=cam.y,z0=cam.z,rx=r.x,ry=r.y,z1=k===jord?1.59:Math.min(4.4,430/k.r);
    await ctx.tween(1100,q=>{cam.x=lerp(x0,k.x,q);cam.y=lerp(y0,k.y,q);cam.z=lerp(z0,z1,q);r.x=lerp(rx,k.x,q);r.y=lerp(ry,k.y-(k===jord?0:k.r*.3),q);r.s=1-q*.8;},'mjuk');
    if(k===jord)G.open('glob',{fran:'rymd',mjuk:true,lo:17,la:20});else valjSpel(k);}
  /* framme på planeten: leta vänner eller leka på ytan */
  function valjSpel(k){const n=G.antalVanner(k.id),i=n%8,bo=document.createElement('div');bo.className='landval';const yta=k.id==='saturnus'?G.SATURNUS():k.p.svg;
    bo.innerHTML=`<button aria-label="Hitta vännerna">${svg(240,240,C(120,120,118,'#fff')+C(120,120,106,'#28285F')+`<g transform="translate(40 38) scale(1.34)">${C(60,62,58,'rgba(255,255,255,.16)')}${G.knyttbild(k.id,i,'pratar')}</g>`+P('M66 66 Q82 46 104 44','none','stroke="#fff" stroke-width="9" stroke-linecap="round"'))}<b>Hitta vännerna</b><i>${G.KNYTT[k.id].map((q,j)=>`<u style="background:${S.vanner&&S.vanner[k.id+j]?q.c:'rgba(255,255,255,.3)'}"></u>`).join('')}</i></button><button aria-label="Landa">${svg(240,240,C(120,120,118,'#fff')+C(120,120,106,'#3E3A86')+`<g transform="translate(20 72) scale(1)">${yta}</g><g transform="translate(62 14) scale(1.16)">${G.RAKETF}</g>`)}<b>${k.id==='saturnus'?'Åk på ringarna':'Landa och lek'}</b></button>`;
    ctx.root.appendChild(bo);snd.twinkle();const [a,c]=bo.children;a.onclick=()=>{snd.yay();G.open('bana',{v:k.id});};c.onclick=()=>{snd.tap();if(k.id==='saturnus')G.open('tur',{tur:'saturnus'});else G.open('planet',{id:k.id});};ctx.touched=false;ctx.hint(()=>({x:385,y:400}));ctx.saga(`${k.p.n}! Vill du hitta vännerna, eller ${k.id==='saturnus'?'åka på ringarna':'landa och leka'}?`,{ton:1.4});}

  const alla=G.STENAR.every(k=>S.sten[k]);
  if(alla&&!S.kapten){S.kapten=1;G.save();ctx.later(900,()=>{for(let i=0;i<5;i++)ctx.later(i*300,()=>ctx.burst('konfetti',rnd(200,1000),rnd(200,400),30));snd.yay();ctx.saga('Du har en sten från varje planet. Nu är du rymdkapten!');});}
  else (async()=>{await ctx.wait(franJord?1500:600);if(ctx.rymd.tyst)return;if(!S.rymdsett){S.rymdsett=1;G.save();talar++;await ctx.saga('Välkommen till rymden! Håll fingret där du vill flyga.');talar--;if(!landar)await nova('Hej! Jag heter Nova. Mina vänner har tappat bort sig. Hjälp mig att hitta dem!');vanB.classList.add('puls2');}else if(!G.antalVanner()&&!landar){await nova('Hjälp mig att hitta mina vänner! Tryck på fönstret!');vanB.classList.add('puls2');}else if(!(S.sol&&S.sol.n)&&!landar){await nova('Vill du bygga solsystemet? Tryck på solen där nere!');solB.classList.remove('hopp');void solB.offsetWidth;solB.classList.add('hopp');}})();
  const nasta=()=>PL.find(p=>p.id===G.STENAR.find(k=>!S.sten[k]))||PL.find(p=>p.id==='mars');
  ctx.hint(()=>{if(landar||pa||r.mal)return null;const n=nasta(),p=skarm(n.x,n.y);if(p.x>60&&p.x<1130&&p.y>150&&p.y<780)return p;const a=Math.atan2(n.y-r.y,n.x-r.x);return{hold:{x:597+Math.cos(a)*300,y:425+Math.sin(a)*230}};});

  ctx.loop((dt,t)=>{if(landar)landT+=dt;
    man.x=jord.x+Math.cos(t*.22-1)*205;man.y=jord.y+Math.sin(t*.22-1)*165;
    /* styrning */
    if(!landar&&!pa){let mx=0,my=0,till=0;if(finger){r.mal=null;const w=varld(finger.x,finger.y);mx=w.x-r.x;my=w.y-r.y;till=clamp(Math.hypot(mx,my)/260,0,1);}else if(r.mal){const k=r.mal.p,stopp=r.mal.landa?k.r*.55:k.r+130;const ty=r.mal.landa?0:-1;mx=k.x+(r.mal.landa?0:-(k.r+90)*.7)-r.x;my=k.y+ty*(k.r+60)*.7-r.y;const d=Math.hypot(k.x-r.x,k.y-r.y);till=clamp(Math.hypot(mx,my)/200,.25,1);if(d<stopp){if(r.mal.landa){landa(k);}r.mal=null;}}
      const l=Math.hypot(mx,my)||1,max=(r.mal?1350:r.turbo>0?1250:760)*till,ax=(mx/l*max-r.vx)*3.2,ay=(my/l*max-r.vy)*3.2;if(finger||r.mal){r.vx+=ax*dt;r.vy+=ay*dt;}else{const d=Math.pow(.22,dt);r.vx*=d;r.vy*=d;}
      r.x+=r.vx*dt;r.y+=r.vy*dt;r.x=clamp(r.x,-300,7500);r.y=clamp(r.y,-1100,1100);if(r.turbo>0)r.turbo-=dt;}
    /* solen knuffar bort */
    const ds=Math.hypot(r.x,r.y);if(ds<760&&!landar&&!pa){const k=(760-ds)/240;r.vx+=r.x/ds*2600*k*dt;r.vy+=r.y/ds*2600*k*dt;r.het=Math.min(1,r.het+dt*2);if(r.mal&&r.mal.p.id==='sol'&&ds<700)r.mal=null;if(ds<640&&!PL[0].aj){PL[0].aj=t;snd.boing();ctx.shake(10);ctx.saga('Aj aj aj! Inte för nära, jag är jättevarm!',{ton:.8});}}else r.het=Math.max(0,r.het-dt);if(PL[0].aj&&t-PL[0].aj>9)PL[0].aj=0;
    const sp0=Math.hypot(r.vx,r.vy);if(sp0>40){let d=Math.atan2(r.vx,-r.vy)-r.rot;d-=Math.round(d/6.28319)*6.28319;r.rot+=d*(1-Math.pow(.002,dt));}
    /* asteroiderna */
    for(const a of AST){a.x+=a.vx*dt;a.y+=a.vy*dt;a.a+=a.va*dt;a.vx*=Math.pow(.7,dt);a.vy*=Math.pow(.7,dt);const dx=a.x-r.x,dy=a.y-r.y,d=Math.hypot(dx,dy);if(d<a.r+34&&!pa){const n=520;a.vx=dx/d*n+r.vx*.3;a.vy=dy/d*n+r.vy*.3;a.va=rnd(-9,9);r.vx-=dx/d*170;r.vy-=dy/d*170;const p=skarm(a.x,a.y);ctx.burst('smula',p.x,p.y,8,{c:'#B5A6C9',g:0});snd.pop(Math.floor(rnd(0,5)));snd.thud();if(!S.asteroid&&!talar){S.asteroid=1;ctx.saga('Asteroider! Det är stora stenar som svävar i rymden.');}}}
    /* glimtar: tio stycken ger turbo */
    for(const q of GL){if(q.t){if(t-q.t>40)q.t=0;continue;}if(Math.abs(q.x-r.x)<62&&Math.abs(q.y-r.y)<62){q.t=t;serie=t-serieT<3?serie+1:1;serieT=t;snd.note(serie%11);const p=skarm(q.x,q.y);ctx.burst('stjarna',p.x,p.y,5);if(serie%8===0){r.turbo=5;snd.whoosh();ctx.burst('konfetti',p.x,p.y,18);}}}
    /* planeterna pratar när man kommer nära */
    let nara=null;for(const p of PL){p.vs+=((1-p.s)*150-p.vs*10)*dt;p.s+=p.vs*dt;const d=Math.hypot(p.x-r.x,p.y-r.y);p.nara=d<p.r+230;if(d<p.r+200&&!p.sagt&&!talar&&!landar&&!pa&&t>3.4&&p.id!=='jorden'&&!(r.mal&&r.mal.p!==p)){p.sagt=true;p.vs+=2;sag(p);}}
    /* kometen: åk med! Svansen pekar alltid bort från solen */
    kt-=dt;if(!komet&&kt<0&&!landar){komet={t:0,T:15};kt=40;}
    if(komet){komet.t+=dt;const k=komet.t/komet.T;komet.x=2250+Math.cos(k*6.283)*4300*1;komet.y=Math.sin(k*6.283)*780;const e=.01,k2=k+e,x2=2250+Math.cos(k2*6.283)*4300,y2=Math.sin(k2*6.283)*780;komet.a=Math.atan2(y2-komet.y,x2-komet.x);if(!pa&&!landar&&Math.hypot(komet.x-r.x,komet.y-r.y)<150){pa=komet;finger=null;r.mal=null;snd.yay();ctx.saga(S.komet?'Kometen! Håll i dig!':'En komet! Det är en stor smutsig snöboll. Håll i dig!');S.komet=1;}
      if(pa){r.x=komet.x+Math.cos(komet.a)*64;r.y=komet.y+Math.sin(komet.a)*64;r.vx=Math.cos(komet.a)*900;r.vy=Math.sin(komet.a)*900;}if(k>=1){komet=null;if(pa){pa=null;snd.boing();r.vx=200;r.vy=-300;}}}
    /* Nova */
    {const n=nasta(),dx=n.x-r.x,dy=n.y-r.y,d=Math.hypot(dx,dy)||1,m=n===man?[jord.x+330,jord.y-150]:d<n.r+520?[n.x-n.r*.75-60,n.y-n.r*.8-70]:[r.x+dx/d*300,r.y+dy/d*300-80+Math.sin(t*1.6)*26];if(!nv.x){nv.x=r.x-500;nv.y=r.y-300;}const k=pa||landar?6:20;nv.vx+=((m[0]-nv.x)*k-nv.vx*6)*dt;nv.vy+=((m[1]-nv.y)*k-nv.vy*6)*dt;nv.x+=nv.vx*dt;nv.y+=nv.vy*dt;}
    if(iss.snurr>0){iss.snurr-=dt*.6;iss.v+=dt*9;}
    /* kamera */
    if(!landar){const z1=pa?.6:start===jord&&ctx.t<1.2?1.62:lerp(.86,.66,clamp((r.x-2900)/900,0,1));cam.z=lerp(cam.z,z1,1-Math.pow(.18,dt));cam.x=lerp(cam.x,r.x+r.vx*.28,1-Math.pow(.05,dt));cam.y=lerp(cam.y,r.y+r.vy*.2,1-Math.pow(.05,dt));}
    rita(t);
    const i=KN.map(id=>PL.find(p=>p.id===id)).filter(p=>p.id!=='manen');let px=0;for(let j=0;j<i.length-1;j++){const a=i[j].p.d,b=i[j+1].p.d;if(r.x>=a)px=lerp(KN.indexOf(i[j].id),KN.indexOf(i[j+1].id),clamp((r.x-a)/(b-a),0,1));}pil.style.transform=`translateX(${(px*72).toFixed(1)}px)`;
  });
  function rita(t){const z=cam.z;g.fillStyle='#28285F';g.fillRect(0,0,1194,834);g.fillStyle='#fff';for(const l of ST)for(const s of l.p){const x=((s[0]-cam.x*l.k*z)%1400+1400)%1400-100,y=((s[1]-cam.y*l.k*z)%1000+1000)%1000-80;g.globalAlpha=.5+.5*Math.sin(t*1.5+s[3]);g.beginPath();g.arc(x,y,s[2],0,7);g.fill();}g.globalAlpha=1;
    const o=skarm(0,0);g.strokeStyle='rgba(255,255,255,.16)';g.lineWidth=4;g.setLineDash([4,16]);for(const p of PL)if(p.p.d){g.beginPath();g.arc(o.x,o.y,p.p.d*z,-.75,.75);g.stroke();}g.setLineDash([]);
    if(o.x>-900){[[1.5,.08],[1.28,.12],[1.12,.2]].forEach(([k,a])=>{g.fillStyle=`rgba(255,197,38,${a})`;g.beginPath();g.arc(o.x,o.y,520*z*(k+Math.sin(t*1.4+k*9)*.012),0,7);g.fill();});}
    for(const q of GL){if(q.t)continue;const p=skarm(q.x,q.y);if(p.x<-40||p.x>1234||p.y<-40||p.y>874)continue;const s=(.62+Math.sin(t*3+q.f)*.07)*Math.max(.75,z);sp.stj.rita(g,p.x,p.y,s,s,Math.sin(t+q.f)*.2);}
    for(const p of PL){const q=skarm(p.x,p.y),R1=p.r*z*p.s;if(q.x<-R1*2.6||q.x>1194+R1*2.6||q.y<-R1*2.6||q.y>834+R1*2.6)continue;
      if(p.nara&&p.id!=='sol'&&!landar&&!pa){g.strokeStyle='#FFD23F';g.lineWidth=6;g.beginPath();g.arc(q.x,q.y,R1+20+Math.sin(t*5)*6,0,7);g.stroke();}
      const h=p.pratar?Math.abs(Math.sin(t*11))*.035:0,k=R1/92;if(p===sat){const w=R1/152;sp.bak.rita(g,q.x,q.y,w,w,-.26);p.sp.rita(g,q.x,q.y,k*(1+h),k*(1-h));sp.fram.rita(g,q.x,q.y,w,w,-.26);}else p.sp.rita(g,q.x,q.y,k*(1+h),k*(1-h),Math.sin(t*.7+p.x)*.05);
      if(!landar){g.font='600 '+(p.id==='manen'?24:32)+'px "Sour Gummy"';g.textAlign='center';g.fillStyle='#fff';const ny=q.y+R1*(p===sat?1.12:1)+(p.id==='manen'?30:44);if(p.id!=='sol')g.fillText(p.p.n+(S.sten[p.id]?' ★':''),q.x,ny);else if(p.nara||ds2()<1100)g.fillText('Solen',q.x+R1*.55,q.y+R1*.62);}}
    for(const a of AST){const p=skarm(a.x,a.y);if(p.x<-60||p.x>1254||p.y<-60||p.y>894)continue;a.sp.rita(g,p.x,p.y,a.r*z/40,null,a.a);}
    {const p=skarm(iss.x,iss.y);sp.iss.rita(g,p.x,p.y,1.05*z,null,-.12+Math.sin(t*.6)*.05);sp.astro.rita(g,p.x+110*z,p.y+66*z+Math.sin(t*1.4)*8,.62*z,null,iss.v+Math.sin(t)*.2);}
    {const p=skarm(nv.x,nv.y+Math.sin(t*2)*10),pr=nv.pr&&Math.sin(t*16)>0;sp.nova[pr?1:nv.pr?0:2].rita(g,p.x,p.y,1.05*Math.max(.74,z)*(landar?Math.max(0,1-landT*2):1),null,clamp(nv.vx*.0004,-.35,.35));}
    if(komet){const p=skarm(komet.x,komet.y),a=Math.atan2(komet.y,komet.x);[[1,'rgba(110,195,255,.35)',74],[.8,'rgba(190,230,255,.5)',52],[.55,'rgba(255,255,255,.8)',30]].forEach(([l,c,w])=>{g.fillStyle=c;const X=Math.cos(a),Y=Math.sin(a),len=620*l*z;g.beginPath();g.moveTo(p.x-Y*w*z,p.y+X*w*z);g.quadraticCurveTo(p.x+X*len*.6,p.y+Y*len*.6,p.x+X*len,p.y+Y*len+Math.sin(t*6)*14);g.quadraticCurveTo(p.x+X*len*.5,p.y+Y*len*.5,p.x+Y*w*z,p.y-X*w*z);g.fill();});sten[1].rita(g,p.x,p.y,1.5*z,null,t*2);}
    /* raketen */
    const p=skarm(r.x,r.y),s=1.15*Math.max(.72,z>1.2?1.15:z)*(r.s==null?1:r.s),v=Math.hypot(r.vx,r.vy);
    if(r.turbo>0||pa)['#F25C54','#FFC526','#5CC97F','#6EC3FF','#B79CFF'].forEach((c,i)=>{r.regn=r.regn||[];g.strokeStyle=c;g.lineWidth=8*z;g.beginPath();r.trail.forEach((q,j)=>{const w=skarm(q[0]+(i-2)*8*Math.cos(q[2]),q[1]+(i-2)*8*Math.sin(q[2]));j?g.lineTo(w.x,w.y):g.moveTo(w.x,w.y);});g.stroke();});
    r.trail.unshift([r.x,r.y,r.rot]);if(r.trail.length>34)r.trail.pop();
    g.save();g.translate(p.x,p.y);g.rotate(r.rot);if(v>30){const f=clamp(v/600,.3,1.3);sp.laga.rita(g,0,30*s,.5*s*(1+Math.sin(t*44)*.1),.62*s*f*(1+Math.sin(t*37)*.18),0,.5,0);}sp.rak.rita(g,0,0,s,s,0,.5,.52);if(r.het>0){g.globalAlpha=r.het*.35;g.fillStyle='#F25C54';g.beginPath();g.ellipse(0,-4*s,30*s,50*s,0,0,7);g.fill();g.globalAlpha=1;}g.restore();}
  const ds2=()=>Math.hypot(r.x,r.y);
  ctx.rymd={r,cam,PL,landa:id=>landa(PL.find(p=>p.id===id)),tyst:false,get komet(){return komet;},kom(){kt=0;}};
}});
})();
