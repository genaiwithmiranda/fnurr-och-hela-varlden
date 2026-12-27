/* Rymdjakten: kartan där man väljer planet, och rymdskeppet där alla räddade vänner svävar omkring. */
(function(){
const {R,C,E,P,L,fluff,svg,clamp,lerp,rnd,EASE}=G,INK=G.COL.ink;
const PLATS={merkurius:[212,604,52],venus:[312,326,70],jorden:[432,634,70],manen:[522,392,46],mars:[624,656,60],jupiter:[752,322,124],saturnus:[894,630,88],uranus:[1006,312,74],neptunus:[1106,592,68]};
/* ett runt fönster med vänner som tittar ut: rymdskeppet */
G.SKEPPIK=()=>{const S=G.S,a=[];G.JAKT.forEach(v=>G.KNYTT[v].forEach((_,i)=>{if((S.vanner||{})[v+i])a.push(v+i);}));const b=(id,x,y,k)=>`<g transform="translate(${x} ${y}) scale(${k})">${G.rullbild(id,'glad')}</g>`,z=a.slice(-3);return svg(120,120,`<defs><clipPath id="skf"><circle cx="60" cy="60" r="48"/></clipPath></defs>`+C(60,60,58,'#B9C4E6')+C(60,60,48,'#28285F')+C(34,30,3,'#fff')+C(84,24,2.4,'#fff')+C(94,46,2.6,'#fff')+`<g clip-path="url(#skf)">${z.length>1?b(z[1],54,14,.46):''}${z.length>2?b(z[2],8,16,.46):''}${b('fnurr',z.length?4:22,46,z.length?.56:.66)}${z.length?b(z[0],52,54,.5):''}</g>`);};
const NR={merkurius:'närmast solen',venus:'nummer två från solen',mars:'nummer fyra från solen',jupiter:'nummer fem från solen, och störst',saturnus:'nummer sex från solen',uranus:'nummer sju från solen',neptunus:'nummer åtta, längst bort från solen'};
G.game('jakt',{music:'natt',back:'rymd',start(ctx){
  const N1=1,S=G.S,snd=G.snd,D=G.duk(ctx,1),g=D.g,rid=S.rullare||'fnurr';S.vanner=S.vanner||{};
  const sp={},ST=Array.from({length:150},()=>[rnd(0,1194),rnd(0,834),rnd(1,3),rnd(0,6)]);for(const k in PLATS)sp[k]=G.sprite(200,200,k==='saturnus'?G.SATURNUS():G.PLANET[k].svg,2);
  const sol=G.sprite(200,200,G.PLANET.sol.svg,4),rak=G.sprite(100,100,G.RAKETF,3),lag=G.sprite(80,96,G.LAGA,2),nova=['','pratar'].map(m=>G.sprite(160,180,G.NOVA(m),1.6)),mini=G.JAKT.map(v=>G.KNYTT[v].map((_,i)=>G.rullsprite(v+i,'',N1)));
  const fr=PLATS[S.jaktplats]&&!(ctx.opt.till&&ctx.opt.till===S.jaktplats)?S.jaktplats:'jorden',r={x:PLATS[fr][0]+PLATS[fr][2]*.7,y:PLATS[fr][1]-PLATS[fr][2]*.9,rot:.3,v:0};let flyger=false,pr=0,vald=null;const K={};for(const k in PLATS)K[k]={s:1,v:0};
  const nasta=()=>G.JAKT.find(v=>G.antalVanner(v)<8);
  const skB=G.bubble('','Rymdskeppet med vännerna',()=>G.open('skepp'),'tr skeppb');skB.innerHTML=G.SKEPPIK();ctx.root.appendChild(skB);const ant=G.antalVanner();if(ant)skB.insertAdjacentHTML('beforeend',`<em>${ant}</em>`);
  async function till(k){if(flyger)return;if(k==='jorden'){snd.tap();K[k].v+=4;ctx.saga('Jorden! Där bor vi. Välj en annan planet!',{ton:1.5});return;}flyger=true;vald=k;ctx.hint(null);snd.whoosh();K[k].v+=4;const [x1,y1,R1]=PLATS[k],x0=r.x,y0=r.y,X=x1,Y=y1-R1*.5,mx=(x0+X)/2,my=Math.min(y0,Y)-150;
    const tal=ctx.saga(k==='manen'?'Till månen!':`${G.PLANET[k].n}, ${NR[k]}!`,{ton:1.5});
    await ctx.tween(1150,q=>{const a=1-q,x=a*a*x0+2*a*q*mx+q*q*X,y=a*a*y0+2*a*q*my+q*q*Y,dx=x-r.x,dy=y-r.y;if(Math.hypot(dx,dy)>.5)r.rot=Math.atan2(dx,-dy);r.x=x;r.y=y;r.v=1;r.s=1-Math.max(0,q-.7)*2.4;},'mjuk');
    await Promise.race([tal,ctx.wait(1500)]);G.open('bana',{v:k,at:{x:x1,y:y1}});}
  const RUTOR=Object.entries(PLATS).map(([k,[x,y,q]])=>ctx.tap(x,y+14,Math.max(130,q*2+34),Math.max(150,q*2+70),()=>till(k)));
  ctx.onDown(p=>{if(Math.hypot(p.x-60,p.y-430)<190){snd.boing();ctx.saga('Aj aj, jag är jättevarm!',{ton:.8});ctx.shake(6);return;}ctx.burst('stjarna',p.x,p.y,5);snd.bubble();});
  ctx.hint(()=>{if(flyger)return null;const k=nasta()||'manen';return{x:PLATS[k][0],y:PLATS[k][1]};});
  const visa=async t=>{pr++;await ctx.saga(t,{ton:1.5});pr--;};
  ctx.later(500,()=>{if(ctx.opt.till&&PLATS[ctx.opt.till]){till(ctx.opt.till);return;}const n=nasta();visa(!n?'Alla vänner är hemma! Vart vill du åka?':ant?`Vart ska vi åka? Fler vänner väntar på ${G.banbest(n)}!`:'Mina vänner har tappat bort sig! Börja på månen.');});
  ctx.loop((dt,t)=>{for(const k in K){const q=K[k];q.v+=((1-q.s)*150-q.v*9)*dt;q.s+=q.v*dt;}
    g.fillStyle='#28285F';g.fillRect(0,0,1194,834);g.fillStyle='#fff';for(const s of ST){g.globalAlpha=.45+.5*Math.sin(t*1.4+s[3]);g.beginPath();g.arc(s[0],s[1],s[2],0,7);g.fill();}g.globalAlpha=1;
    [[250,.1],[225,.16]].forEach(([q,a])=>{g.fillStyle=`rgba(255,197,38,${a})`;g.beginPath();g.arc(-30,430,q+Math.sin(t*1.4)*5,0,7);g.fill();});sol.rita(g,-30,430,2.05,2.05,Math.sin(t*.5)*.03);
    /* vägen i ordning från solen */
    const V=['merkurius','venus','jorden','mars','jupiter','saturnus','uranus','neptunus'];g.strokeStyle='rgba(255,255,255,.28)';g.lineWidth=6;g.setLineDash([2,18]);g.beginPath();g.moveTo(120,480);V.forEach((k,i)=>{const [x,y]=PLATS[k],p=i?PLATS[V[i-1]]:[120,480];g.bezierCurveTo((p[0]+x)/2,p[1],(p[0]+x)/2,y,x,y);});g.stroke();g.setLineDash([]);
    const nu=nasta();
    for(const k in PLATS){const [x,y,q]=PLATS[k],f=K[k].s,yy=y+Math.sin(t*1.1+x)*5,ar=k!=='jorden',n=ar?G.antalVanner(k):0;
      if(k===nu&&!flyger){g.strokeStyle='#FFD23F';g.lineWidth=7;g.beginPath();g.arc(x,yy,q*f+15+Math.sin(t*4.5)*5,0,7);g.stroke();}
      const s=(k==='saturnus'?q*1.52/92:q/92)*f;sp[k].rita(g,x,yy,s,s,Math.sin(t*.6+x)*.04);
      g.font='600 27px "Sour Gummy"';g.textAlign='center';g.fillStyle='#fff';g.fillText(G.PLANET[k].n,x,y+q+(k===nu?52:42));
      if(ar){/* åtta prickar: en vän för varje räddad */
        const y2=y+q+(k===nu?74:64),W=8*17;for(let i=0;i<8;i++){const har=S.vanner[k+i],x2=x-W/2+8.5+i*17;g.fillStyle=har?G.KNYTT[k][i].c:'rgba(255,255,255,.2)';g.beginPath();g.arc(x2,y2,har?7.4:5.4,0,7);g.fill();}
        if(n===8){mini[G.JAKT.indexOf(k)][Math.floor(t*.7+x)%8].rita(g,x+q*.75,yy-q*.8-Math.abs(Math.sin(t*4+x))*14,.42);}}}
    if(!flyger){const n=nu||'manen',[x,y,q]=PLATS[n];nova[pr&&Math.sin(t*16)>0?1:0].rita(g,x+(n==='manen'?-4:0),y-q-68+Math.sin(t*2)*7,.62);}
    const s=.92*(r.s==null?1:Math.max(.05,r.s));g.save();g.translate(r.x,r.y+(flyger?0:Math.sin(t*2)*5));g.rotate(r.rot);if(r.v)lag.rita(g,0,30*s,.5*s*(1+Math.sin(t*44)*.1),.6*s*(1+Math.sin(t*37)*.18),0,.5,0);rak.rita(g,0,0,s,s,0,.5,.52);g.restore();});
  ctx.jakt={till,PLATS,get flyger(){return flyger;}};
}});

/* ---- rymdskeppet: kasta omkring vännerna, byt tyngdkraft och välj vem som ska rulla ---- */
const KNAPP=[['rymden',0,'I rymden svävar alla.'],['manen',.165,'På månen är man lätt.'],['jorden',1,'På jorden ramlar man ner.'],['jupiter',2.4,'På Jupiter är man jättetung!']];
G.game('skepp',{music:'lek',start(ctx){
  const S=G.S,snd=G.snd,D=G.duk(ctx,1),g=D.g,fran=ctx.opt.fran;S.vanner=S.vanner||{};
  const ID=['fnurr'];G.JAKT.forEach(v=>G.KNYTT[v].forEach((_,i)=>{if(S.vanner[v+i])ID.push(v+i);}));const N=ID.length,rr=clamp(66-N*.62,32,64),KV=N>24?1.2:1.7;
  const BX0=54,BX1=1140,BY0=128,BY1=690,FA=['#F25C54','#FF9A3D','#FFC526','#5CC97F','#6EC3FF','#9C7FF0','#FF8FC7'];
  const kr=ID.map((id,i)=>{const a=i*2.4,q=40+Math.sqrt(i)*rr*1.75;return{id,x:clamp(597+Math.cos(a)*q*1.5,BX0+rr,BX1-rr),y:clamp(400+Math.sin(a)*q*.75,BY0+rr,BY1-rr),vx:rnd(-60,60),vy:rnd(-60,60),a:0,va:rnd(-.6,.6),sq:0,sv:0,g:0,sp:{'':G.rullsprite(id,'',KV),glad:G.rullsprite(id,'glad',KV),pratar:G.rullsprite(id,'pratar',KV)}};});
  let G0=0,vag=[],hall=new Map(),disko=0,snurr=0,stor=0,storK=0;const ST=Array.from({length:70},()=>[rnd(0,1194),rnd(0,834),rnd(1,3),rnd(0,6)]),jord=G.sprite(200,200,G.PLANET[fran?fran.v:'jorden'].svg,2);
  const gaTillbaka=()=>fran?G.open('bana',fran):G.open('jakt');ctx.root.appendChild(G.bubble(G.ICON.back,'Tillbaka',gaTillbaka,'tl'));
  const go=document.createElement('button');go.className='bub rullgo';go.setAttribute('aria-label','Rulla');ctx.root.appendChild(go);const ritaGo=()=>{go.innerHTML=svg(120,120,G.rullbild(S.rullare,'glad'))+`<span>${svg(100,100,P('M34 24 Q34 18 40 21 L78 45 Q84 50 78 55 L40 79 Q34 82 34 76Z','#fff'))}</span>`;};ritaGo();go.onclick=()=>{snd.yay();fran?G.open('bana',fran):G.open('jakt');};
  const rad=document.createElement('div');rad.className='panel tyngd';ctx.root.appendChild(rad);
  const KB=KNAPP.map(([id,q,t],i)=>{const b=document.createElement('button');b.setAttribute('aria-label',t);b.innerHTML=svg(200,200,id==='rymden'?C(100,100,92,'#28285F')+[[60,60,7],[130,50,5],[150,120,8],[80,140,6],[104,96,9]].map(a=>C(...a,'#fff')).join(''):G.PLANET[id].svg);b.className=i?'':'pa';b.onclick=()=>{snd.tap();G0=q;KB.forEach(k=>k.className=k===b?'pa':'');if(q>2){snd.thud();ctx.later(260,()=>ctx.shake(12));}if(!q)kr.forEach(k=>{k.vy-=rnd(60,200);k.vx+=rnd(-90,90);});ctx.saga(t);};rad.appendChild(b);return b;});
  /* den stora röda knappen: något nytt varje gång */
  const rod=document.createElement('button');rod.className='rodknapp';rod.setAttribute('aria-label','Röda knappen');rod.innerHTML=svg(140,120,E(70,92,62,24,'#5B5670')+E(70,82,62,24,'#8E8AA5')+R(22,46,96,34,'#C43D36',0)+E(70,80,48,18,'#C43D36')+E(70,46,48,20,'#F25C54')+E(58,40,16,6,'#FF9B94'));ctx.root.appendChild(rod);let rk=0;
  rod.onclick=()=>{const i=rk++%6;ctx.shake(5);if(i===0){disko=7;snd.yay();kr.forEach(k=>k.va+=rnd(-6,6));}else if(i===1){for(let j=0;j<4;j++)ctx.later(j*260,()=>{snd.fart();ctx.burst('moln',rnd(200,1000),rnd(250,600),12,{c:'#C9E08A'});});kr.forEach(k=>{k.glad=1.6;k.vx+=rnd(-500,500);k.vy-=rnd(100,600);});}else if(i===2){snurr=3.2;snd.whoosh();}else if(i===3){stor=1;snd.boing();ctx.later(5000,()=>stor=0);}else if(i===4){for(let j=0;j<7;j++)ctx.later(j*160,()=>{ctx.burst('konfetti',rnd(150,1044),rnd(180,320),22);snd.note(j);});}else{stor=-1;snd.squeak();ctx.later(5000,()=>stor=0);}};
  const valj=k=>{S.rullare=k.id;G.save();ritaGo();k.glad=1.6;k.vy-=G0>2?300:260;k.sv+=7;const n=G.rullnamn(k.id);snd.boing();ctx.burst('hjarta',k.x,k.y-20,7);k.namn=1.8;ctx.saga(k.id==='fnurr'?'Fnurr rullar!':`${n.n} rullar!`,{ton:n.ton});};
  ctx.onDown(p=>{let b=null,bd=rr*1.35+14;for(const k of kr){const d=Math.hypot(k.x-p.x,k.y-p.y);if(d<bd&&![...hall.values()].some(h=>h.k===k)){bd=d;b=k;}}if(b){hall.set(p.id,{k:b,x:p.x,y:p.y,m:0,t:ctx.t});b.sv-=4;snd.up();}else{ctx.burst('bubbla',p.x,p.y,5);snd.bubble();}});
  ctx.onMove((p,q)=>{const h=hall.get(p.id);if(!h||!q)return;h.m+=Math.hypot(p.x-h.x,p.y-h.y);h.x=p.x;h.y=p.y;});
  ctx.onUp(p=>{const h=hall.get(p.id);hall.delete(p.id);if(!h)return;const v=Math.hypot(h.k.vx,h.k.vy);if(v>1500){h.k.vx*=1500/v;h.k.vy*=1500/v;}if(h.m<18&&ctx.t-h.t<.5)valj(h.k);else if(v>500){h.k.skrik=.9;G.babble('yay',{pitch:G.rullnamn(h.k.id).ton});}});
  const tr=(k,sida,pos,v)=>{if(v<150)return;const i=clamp(Math.floor(pos*7),0,6);if(!k.ljud||ctx.t-k.ljud>.12){k.ljud=ctx.t;if(vag.filter(q=>q.t>.3).length<9)snd.note(i+(sida%2)*2);vag.push({s:sida,i,t:.45});}k.sv+=Math.min(9,v*.012);};
  ctx.later(600,()=>{if(!S.skeppsett){S.skeppsett=1;G.save();ctx.saga(N>1?'Välkommen till rymdskeppet! Kasta runt oss, och tryck på den som ska rulla.':'Här är rymdskeppet. Alla vänner du hittar flyttar in här!',{ton:1.4});}});
  const NV=G.sprite(160,180,G.NOVA('glad'),1.6);
  ctx.loop((dt,t)=>{disko=Math.max(0,disko-dt);snurr=Math.max(0,snurr-dt);storK=lerp(storK,stor,1-Math.pow(.01,dt));const q=rr*(1+storK*(storK>0?.45:.42)),steg=2,h=dt/steg;
    for(let s=0;s<steg;s++){for(const k of kr){const f=[...hall.values()].find(a=>a.k===k);if(f){const ax=(clamp(f.x,BX0+q,BX1-q)-k.x)*22,ay=(clamp(f.y-10,BY0+q,BY1-q)-k.y)*22;k.vx=ax;k.vy=ay;}else{k.vy+=G0*1500*h;if(snurr>0){const dx=k.x-597,dy=k.y-410;k.vx+=(-dy*9-dx*3)*h;k.vy+=(dx*9-dy*3)*h;}if(!G0){k.vx+=Math.sin(t*.5+k.y*.01)*9*h;k.vy+=Math.cos(t*.4+k.x*.01)*9*h;}const l=Math.pow(G0?.75:.8,h);k.vx*=l;k.vy*=l;}
        k.x+=k.vx*h;k.y+=k.vy*h;k.a+=k.va*h;
        const st=G0>2?.12:G0?.6:.82;if(k.x<BX0+q){tr(k,0,(k.y-BY0)/(BY1-BY0),-k.vx);k.x=BX0+q;k.vx=Math.abs(k.vx)*st;}if(k.x>BX1-q){tr(k,1,(k.y-BY0)/(BY1-BY0),k.vx);k.x=BX1-q;k.vx=-Math.abs(k.vx)*st;}if(k.y<BY0+q){tr(k,2,(k.x-BX0)/(BX1-BX0),-k.vy);k.y=BY0+q;k.vy=Math.abs(k.vy)*st;}if(k.y>BY1-q){tr(k,3,(k.x-BX0)/(BX1-BX0),k.vy);k.y=BY1-q;k.vy=-Math.abs(k.vy)*(Math.abs(k.vy)<90?0:st);k.vx*=Math.pow(.2,h);k.va=k.vx/q;}}
      for(let i=0;i<kr.length;i++)for(let j=i+1;j<kr.length;j++){const a=kr[i],b=kr[j],dx=b.x-a.x,dy=b.y-a.y,d2=dx*dx+dy*dy,m=q*1.84;if(d2>m*m||!d2)continue;const d=Math.sqrt(d2),nx=dx/d,ny=dy/d,o=(m-d)/2;a.x-=nx*o;a.y-=ny*o;b.x+=nx*o;b.y+=ny*o;const v=(b.vx-a.vx)*nx+(b.vy-a.vy)*ny;if(v<0){const e=G0>2?.55:.9;a.vx+=v*nx*e;a.vy+=v*ny*e;b.vx-=v*nx*e;b.vy-=v*ny*e;a.va-=v*.0016;b.va+=v*.0016;if(v<-260){a.sv+=2.5;b.sv+=2.5;a.glad=b.glad=.5;if(!a.lj||t-a.lj>.2){a.lj=t;snd.pop(Math.random()*5|0);}}}}}
    for(const k of kr){k.sv+=(-k.sq*230-k.sv*11)*dt;k.sq=clamp(k.sq+k.sv*dt,-.35,.35);if(G0){const m=Math.round(k.a/6.28319)*6.28319;if(Math.abs(k.vx)<60)k.a=lerp(k.a,m,1-Math.pow(.02,dt));}else k.va*=Math.pow(.8,dt);k.glad=Math.max(0,(k.glad||0)-dt);k.skrik=Math.max(0,(k.skrik||0)-dt);k.namn=Math.max(0,(k.namn||0)-dt);}
    /* rummet */
    g.fillStyle='#28285F';g.fillRect(0,0,1194,834);g.fillStyle='#fff';for(const s of ST){g.globalAlpha=.5+.5*Math.sin(t*1.4+s[3]);g.beginPath();g.arc(s[0],s[1],s[2],0,7);g.fill();}g.globalAlpha=1;
    g.fillStyle='#E5EAF5';rb(20,100,1154,622,70);g.fill();g.fillStyle='#CFD6EA';g.fillRect(20,650,1154,16);g.fillStyle='#F4F6FD';rb(BX0,BY0,BX1-BX0,BY1-BY0,34);g.fill();
    if(disko>0){const c=FA[Math.floor(t*4)%7];g.globalAlpha=.28;g.fillStyle=c;rb(BX0,BY0,BX1-BX0,BY1-BY0,34);g.fill();for(let i=0;i<6;i++){g.fillStyle=FA[(i+Math.floor(t*3))%7];g.beginPath();g.moveTo(597,BY0);const a=Math.sin(t*1.4+i)*.9;g.lineTo(597+Math.sin(a-.09)*760,BY0+Math.cos(a-.09)*760);g.lineTo(597+Math.sin(a+.09)*760,BY0+Math.cos(a+.09)*760);g.fill();}g.globalAlpha=1;g.fillStyle='#fff';}
    g.save();g.beginPath();[[330,300,120],[864,300,120]].forEach(([x,y,q])=>{g.moveTo(x+q,y);g.arc(x,y,q,0,7);});g.fillStyle='#28285F';g.fill();g.clip();g.fillStyle='#fff';for(let i=0;i<26;i++){g.beginPath();g.arc(((i*97+t*14)%760)+220,190+(i*53)%220,2.4,0,7);g.fill();}jord.rita(g,864+Math.sin(t*.1)*30,330,.75);g.restore();g.lineWidth=16;g.strokeStyle='#B9C4E6';[[330,300],[864,300]].forEach(([x,y])=>{g.beginPath();g.arc(x,y,120,0,7);g.stroke();});
    /* väggarna spelar toner */
    const vl=(BY1-BY0-60)/7,hl=(BX1-BX0-60)/7;for(let i=0;i<7;i++){const lit=s=>vag.some(q=>q.s===s&&q.i===i);g.fillStyle=FA[i];[0,1].forEach(s=>{const l=lit(s);g.globalAlpha=l?1:.5;rb(s?BX1-(l?22:14):BX0,BY0+30+i*vl+4,l?22:14,vl-8,7);g.fill();});[2,3].forEach(s=>{const l=lit(s);g.globalAlpha=l?1:.5;rb(BX0+30+i*hl+4,s===3?BY1-(l?22:14):BY0,hl-8,l?22:14,7);g.fill();});}g.globalAlpha=1;vag=vag.filter(q=>(q.t-=dt)>0);
    NV.rita(g,597,232+Math.sin(t*1.6)*12,.8);
    const e=q/47;for(const k of kr){const platt=G0>2&&k.y>BY1-q-4?.7:1,dans=disko>0?Math.sin(t*10+k.x)*.12:0,x=k.x,y=k.y+(1-platt)*q;if(k.id===S.rullare){g.fillStyle='rgba(255,197,38,.45)';g.beginPath();g.arc(x,y,q*1.22,0,7);g.fill();}const f=[...hall.values()].some(a=>a.k===k);k.sp[k.glad>0||disko>0?'glad':k.skrik>0||f?'pratar':''].rita(g,x,y,e*(1+k.sq+dans)*(2-platt),e*(1-k.sq-dans)*platt,k.a);}
    for(const k of kr)if(k.namn>0){const n=G.rullnamn(k.id).n;g.font='700 40px "Sour Gummy"';g.textAlign='center';const w=g.measureText(n).width+44,x=clamp(k.x,BX0+w/2,BX1-w/2),y=Math.max(BY0+50,k.y-q-34);g.fillStyle='#fff';rb(x-w/2,y-38,w,54,27);g.fill();g.fillStyle=INK;g.fillText(n,x,y+2);}});
  function rb(x,y,w,h,r){g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath();}
  ctx.skepp={kr,valj,tyngd:i=>KB[i].click(),rod};
}});
})();
