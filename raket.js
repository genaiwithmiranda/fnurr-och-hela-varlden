/* Raketen från Kiruna: fyll tanken, räkna ner 5-4-3-2-1 och styr upp genom molnen och norrskenet till rymden. */
(function(){
const {R,C,E,P,L,fluff,svg,clamp,lerp,rnd}=G,INK=G.COL.ink;
/* raket med Fnurr i fönstret */
G.RAKETF=P('M50 0 C76 20 78 52 71 76 H29 C22 52 24 20 50 0Z','#fff')+P('M50 0 C61 9 66.5 19 69 28 H31 C33.5 19 39 9 50 0Z','#F25C54')+P('M30 52 L10 74 V92 L33 78Z M70 52 L90 74 V92 L67 78Z','#F25C54')+R(35,75,30,10,'#9AA0B5',3)+C(50,48,18,'#CFD6EA')+`<clipPath id="fonster"><circle cx="50" cy="48" r="14.5"/></clipPath>`+C(50,48,14.5,'#6EC3FF')+`<g clip-path="url(#fonster)"><g transform="translate(25.6 24.6) scale(.122)">${G.miniFnurr('',{skratt:1})}</g></g>`;
G.LAGA=P('M20 0 H60 Q74 40 40 96 Q6 40 20 0Z','#FF9A3D')+P('M28 0 H52 Q60 30 40 66 Q20 30 28 0Z','#FFD23F')+P('M34 0 H46 Q50 18 40 38 Q30 18 34 0Z','#fff');
G.game('raket',{music:'lek',back:'glob',start(ctx){
  const snd=G.snd,D=G.duk(ctx,1),g=D.g,rak=G.sprite(100,100,G.RAKETF,6),laga=G.sprite(80,96,G.LAGA,3),moln=G.sprite(140,84,P(fluff(70,42,58,26,11),'#fff'),2),gran=G.sprite(70,130,R(30,104,10,26,'#8A5A46')+P('M35 4 L62 50 H8Z M35 34 L66 84 H4Z M35 62 L70 112 H0Z','#5FA98A')+P('M35 4 L46 24 L35 20 L24 24Z M35 34 L48 56 L35 50 L22 56Z','#fff'),2),stj=G.sprite(64,64,P('M32 4 L39 25 L60 32 L39 39 L32 60 L25 39 L4 32 L25 25Z','#FFC526')+C(32,32,6,'#fff'),2);
  const plan=G.sprite(140,60,P('M4 14 L24 34 H112 Q136 34 136 44 Q136 54 112 54 H30 Q10 50 4 14Z','#fff')+P('M56 44 L34 58 H58 L84 44Z','#CFD6EA')+[70,84,98].map(x=>C(x,42,3.4,'#6EC3FF')).join('')+P('M4 14 L16 14 L30 34 H20Z','#F25C54'),2);
  G.STATION=G.STATION||(R(8,20,40,60,'#5B8DEF',4)+[34,48,62].map(y=>L(`M10 ${y} H46`,'#A9C6FF',2.4)).join('')+R(152,20,40,60,'#5B8DEF',4)+[34,48,62].map(y=>L(`M154 ${y} H190`,'#A9C6FF',2.4)).join('')+R(46,46,108,8,'#9AA0B5')+R(70,32,60,36,'#fff',14)+R(88,12,24,24,'#E5EAF5',6)+R(88,64,24,22,'#E5EAF5',6)+C(100,50,10,'#6EC3FF'));const iss=G.sprite(200,100,G.STATION,2);
  const ST=Array.from({length:140},()=>[rnd(0,1194),rnd(0,834),rnd(1,3.4),rnd(0,6)]);
  const s={lage:'tank',bransle:0,hojd:0,v:0,x:597,vx:0,rot:0,skak:0,mal:597,tagna:0};
  /* tanken: håll fingret på knappen */
  const ui=document.createElement('div');ui.className='panel raketui';ui.innerHTML=`<div class="tank"><i></i></div><button class="hall" aria-label="Fyll på bränsle">${svg(100,100,P('M50 10 Q80 48 78 64 A28 28 0 0 1 22 64 Q20 48 50 10Z','#fff')+P('M38 64 A14 14 0 0 0 52 78','none','stroke="#FFB02E" stroke-width="7" stroke-linecap="round"'))}</button>`;ctx.root.appendChild(ui);const kn=ui.querySelector('.hall'),niva=ui.querySelector('i');let haller=false;
  kn.addEventListener('pointerdown',e=>{haller=true;G.audio();try{kn.setPointerCapture(e.pointerId);}catch(_){}});['pointerup','pointercancel'].forEach(n=>kn.addEventListener(n,()=>haller=false));kn.addEventListener('keydown',e=>{if(e.key===' '||e.key==='Enter')haller=true;});kn.addEventListener('keyup',()=>haller=false);
  ctx.hint(()=>s.lage==='tank'?{hold:{x:1010,y:620}}:s.lage==='rakna'&&ctx.t-s.rt>5?(b=>b?{x:b.x,y:b.y}:null)(BU[0]):null);
  (async()=>{await ctx.wait(500);await ctx.saga('Här i Kiruna skjuter vi upp raketer.');if(s.lage==='tank')await ctx.saga('Håll på knappen och fyll tanken!');})();
  /* nedräkningen */
  const BU=[];const ORD=['','ett','två','tre','fyra','fem'];
  async function rakna(){s.lage='rakna';s.rt=ctx.t;ui.classList.add('bort');snd.ding();const pl=G.shuffle([[230,250],[350,470],[200,640],[930,230],[1000,470],[860,650]]).slice(0,5);for(let n=5;n>=1;n--){const [x,y]=pl[n-1],d=ctx.put({x,y,w:140,h:140,html:C(70,76,62,'#3E3A86','opacity=".25"')+C(70,70,62,['','#F25C54','#FF9A3D','#FFC526','#5CC97F','#6EC3FF'][n]),z:20});const b=document.createElement('b');b.className='siffra';b.textContent=n;d.appendChild(b);const o={n,x,y,d,k:0,v:0,vik:0};BU.push(o);o.tap=ctx.tap(x,y,150,150,()=>tryck(o));}
    await ctx.saga('Nu räknar vi ner! Börja med fem.');}
  function tryck(o){if(BU[0]!==o){snd.boing();o.vik=1;ctx.saga(`Det var ${ORD[o.n]}. Nu ska vi ha ${ORD[BU[0].n]}.`);return;}BU.shift();o.tap.on=false;s.rt=ctx.t;snd.note(6-o.n);ctx.burst('stjarna',o.x,o.y,10);o.d.remove();s.skak=.35;ctx.saga((o.n===1?'Ett!':ORD[o.n][0].toUpperCase()+ORD[o.n].slice(1)+'!'),{fart:1.05});if(!BU.length)lyft();}
  async function lyft(){s.lage='tand';ctx.hint(null);await ctx.wait(600);ctx.saga('Lyft!');s.lage='upp';s.skak=1;G.noise(3,{f:200,to:900,q:.4,v:.3});ctx.shake(16);}
  let finger=null;ctx.onDown(p=>{finger=p.x;if(s.lage!=='upp'){ctx.burst('sno',p.x,p.y,10);snd.pop(1);}});ctx.onMove((p,r)=>{if(r)finger=p.x;});ctx.onUp(()=>finger=null);
  const LAG=[[900,'Molnen','Nu är vi uppe bland molnen!'],[3000,'Flygplan','Så här högt flyger flygplanen.'],[5600,'Norrsken','Titta, norrsken! Det lyser grönt på himlen.'],[8600,'Rymdstationen','Där är rymdstationen. Där bor det astronauter!'],[11200,'Rymden','Nu är vi i rymden!']];let ln=0;const skylt=document.createElement('div');skylt.className='turskylt';ctx.root.appendChild(skylt);
  const SJ=[];for(let i=0;i<46;i++){const h=900+i*220;SJ.push({h,x:597+Math.sin(i*.55)*330,t:0,f:rnd(0,6)});}
  const MO=Array.from({length:16},(_,i)=>({h:500+i*170,x:rnd(0,1194),s:rnd(1.2,2.6)}));let ut=false,serie=0;
  const mix=(a,b,k)=>{const h=s=>[1,3,5].map(i=>parseInt(s.slice(i,i+2),16)),p=h(a),q=h(b);return`rgb(${p.map((x,i)=>Math.round(lerp(x,q[i],k))).join(',')})`;};
  ctx.loop((dt,t)=>{
    if(s.lage==='tank'){if(haller){s.bransle=Math.min(1,s.bransle+dt*.42);if(Math.random()<.3)G.tone(200+s.bransle*600,.08,{v:.08,to:260+s.bransle*700});}niva.style.height=s.bransle*100+'%';if(s.bransle>=1)rakna();}
    for(const o of BU){o.v+=((1-o.k)*180-o.v*13)*dt;o.k+=o.v*dt;o.vik=Math.max(0,o.vik-dt*2);o.d.style.transform=`translateY(${Math.sin(t*2+o.n)*9}px) rotate(${Math.sin(o.vik*22)*16*o.vik}deg) scale(${o.k*(BU[0]===o?1+Math.sin(t*6)*.06:1)})`;}
    if(s.lage==='upp'){s.v=Math.min(720,s.v+dt*230);s.hojd+=s.v*dt;const m=finger==null?597+Math.sin(t*.7)*40:finger;s.vx+=((m-s.x)*9-s.vx*4.6)*dt;s.x=clamp(s.x+s.vx*dt,90,1104);s.rot=lerp(s.rot,clamp(s.vx*.0009,-.4,.4),.12);if(ln<LAG.length&&s.hojd>LAG[ln][0]){skylt.textContent=LAG[ln][1];skylt.classList.remove('pa');void skylt.offsetWidth;skylt.classList.add('pa');snd.ding();ctx.saga(LAG[ln][2]);ln++;}
      if(s.hojd>12300&&!ut){ut=true;G.open('rymd',{fran:'jord',mjuk:true});return;}}
    const H=s.hojd,k1=clamp(H/5200,0,1),k2=clamp((H-4600)/4600,0,1);g.fillStyle=k2>0?mix('#5E7BD6','#28285F',k2):mix('#BDE6FF','#5E7BD6',k1);g.fillRect(0,0,1194,834);
    if(k1>.5){g.fillStyle='#fff';for(const q of ST){g.globalAlpha=(k1-.5)*2*(.55+.45*Math.sin(t*2+q[3]));g.beginPath();g.arc(q[0],(q[1]+H*.05)%834,q[2],0,7);g.fill();}g.globalAlpha=1;}
    /* norrsken */
    const na=clamp((H-4700)/900,0,1)*clamp((8400-H)/900,0,1);if(na>0){[['#7DF2B4',0],['#5FDDC2',90],['#B79CFF',190]].forEach(([c,o],i)=>{g.globalAlpha=na*.5;g.fillStyle=c;g.beginPath();for(let x=-60;x<=1260;x+=30)g.lineTo(x,150+o+(H-5600)*.12+Math.sin(x/170+t*.8+i)*52);for(let x=1260;x>=-60;x-=30)g.lineTo(x,330+o+(H-5600)*.12+Math.sin(x/170+t*.8+i+.5)*66);g.fill();});g.globalAlpha=1;}
    for(const m of MO){const y=600-m.h+H*.9;if(y>-150&&y<950)moln.rita(g,(m.x+t*8)%1400-100,y,m.s);}
    if(H>2300&&H<4800)plan.rita(g,(H-2500)*.75,240+(H-2500)*.14,1.7);
    if(H>7600&&H<11600){const y=-120+(H-7900)*.3;iss.rita(g,880,y,1.9,1.9,.12);}
    /* marken */
    const my=700+H*.9;if(my<1000){g.fillStyle='#A9D3F5';g.beginPath();g.moveTo(-10,my+10);g.lineTo(180,my-300);g.lineTo(330,my-120);g.lineTo(520,my-360);g.lineTo(760,my-90);g.lineTo(960,my-260);g.lineTo(1210,my+10);g.fill();g.fillStyle='#fff';g.beginPath();g.moveTo(520,my-360);g.lineTo(460,my-284);g.lineTo(505,my-300);g.lineTo(540,my-262);g.lineTo(592,my-278);g.fill();g.fillStyle='#EAF5FF';g.fillRect(0,my-10,1194,600);g.fillStyle='#fff';g.beginPath();g.ellipse(597,my+10,720,40,0,0,7);g.fill();for(const [x,q] of [[60,1.5],[170,1.1],[290,1.35],[900,1.3],[1010,1.7],[1130,1.2]])gran.rita(g,x,my+24,q,null,0,.5,1);
      g.fillStyle='#9AA0B5';g.fillRect(452,my-8,290,22);g.fillStyle='#F25C54';g.fillRect(446,my-330,22,330);g.strokeStyle='#D9433A';g.lineWidth=6;g.beginPath();for(let y=0;y<6;y++){g.moveTo(448,my-20-y*52);g.lineTo(466,my-66-y*52);}g.stroke();if(H<30){g.fillStyle='#F25C54';g.fillRect(468,my-250,54,12);}}
    const sk=s.skak>0?Math.sin(t*70)*5*s.skak:s.lage==='rakna'?Math.sin(t*50)*1.4:0;if(s.lage!=='upp')s.skak=Math.max(0,s.skak-dt*1.4);else s.skak=Math.max(.15,s.skak-dt*.3);
    for(const q of SJ){const y=440-(q.h-H)*.9;if(q.t||y<-60||y>900)continue;if(s.lage==='upp'&&Math.abs(q.x-s.x)<84&&Math.abs(y-470)<110){q.t=1;s.tagna++;snd.note(serie++%11);ctx.burst('stjarna',q.x,y,5);continue;}stj.rita(g,q.x,y,.66+Math.sin(t*4+q.f)*.06,null,Math.sin(t*2+q.f)*.2);}
    const ry=lerp(my-6,600,clamp(H/500,0,1));if(s.lage==='upp'||s.lage==='tand'){const q=s.lage==='tand'?.5:1;g.save();g.translate(s.x+sk,ry-52);g.rotate(s.rot);laga.rita(g,0,0,1.5*q*(1+Math.sin(t*40)*.08),1.6*q*(1+Math.sin(t*33)*.16),0,.5,0);g.restore();if(Math.random()<.5)ctx.burst('moln',s.x+rnd(-30,30),ry+70,1,{ang:Math.PI/2,speed:2,size:H<900?1.4:.6});}
    rak.rita(g,s.x+sk,ry,3.2,3.2,s.rot,.5,.93);
  });
  ctx.rak=s;ctx.BU=BU;
}});
})();
