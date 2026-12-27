/* Sundsvall. Del 1: 1888 var husen av trä och gnistor från en ångbåt tände dem. Släck!
   Del 2: bygg upp staden igen. En liten drake är förkyld och nyser eld: trä brinner, sten står kvar. Sedan får man flyga på draken. */
(function(){
const {R,C,E,P,L,fluff,svg,clamp,lerp,rnd,pick}=G,INK=G.COL.ink;
const FASAD=[['#F2A58A','#D98C7A'],['#F7D08A','#E0B060'],['#C9D3A8','#A9B684']];
/* trähus 200×230, sotighet 0–1 */
const trahus=(c,t,sot)=>R(14,88,172,142,c,3)+[30,50,70,90,110,130,150,170].map(x=>R(x,88,3,142,INK,0,'opacity=".1"')).join('')+P('M0 94 L100 14 L200 94 L190 104 H10Z',t)+[[34,118],[124,118]].map(([x,y])=>R(x-5,y-5,52,58,'#fff',3)+R(x,y,42,48,sot>.5?'#3B3550':'#FFE08A',2)+L(`M${x+21} ${y} V${y+48} M${x} ${y+24} H${x+42}`,'#fff',5)).join('')+R(78,172,44,58,'#fff',3)+R(83,177,34,53,'#7A4B36',2)+C(110,206,3,'#FFC526')+C(100,62,13,'#fff')+C(100,62,8,sot>.5?'#3B3550':'#FFE08A')+(sot>0?`<g opacity="${(sot*.72).toFixed(2)}">`+P(fluff(60,110,52,34,9),INK)+P(fluff(142,138,48,44,9),INK)+P(fluff(104,60,54,26,8),INK)+P(fluff(100,196,70,22,9),INK)+'</g>':'');
const lada=P('M50 98 C14 98 8 62 26 42 C28 54 36 56 38 50 C34 28 48 12 60 4 C58 22 74 30 76 46 C80 42 82 38 81 32 C98 52 92 98 50 98Z','#FF8A3D')+P('M50 98 C28 98 26 74 38 62 C40 70 46 70 48 62 C48 50 54 44 58 40 C58 54 72 58 70 76 C70 92 62 98 50 98Z','#FFC526')+P('M50 98 C40 98 38 86 46 78 C52 84 60 80 58 90 C58 96 54 98 50 98Z','#FFF3C4');
const bat=P('M10 96 H250 L226 146 H38Z','#3E4C86')+R(24,88,226,12,'#F25C54',3)+R(60,54,130,36,'#FFF3DC',5)+[82,112,142,170].map(x=>C(x,72,8,'#6EC3FF')).join('')+R(112,2,30,54,INK,3)+R(112,12,30,12,'#F25C54')+L('M214 92 V22','#8A5A46',6)+P('M214 24 L246 36 L214 46Z','#FFC526');
const vag=n=>`M0 14 ${Array.from({length:n},(_,i)=>`Q${i*60+15} 0 ${i*60+30} 14 T${i*60+60} 14`).join(' ')}`;
const NOS=E(50,46,17,10,'#FF7F7F')+E(44,43,2.4,3,'#B5423C')+E(56,43,2.4,3,'#B5423C');
const DRAKE=(o)=>G.BILD.drake+(o.forkyld?NOS:'')+(o.halsduk?P('M30 60 Q50 72 70 60 L70 70 Q50 82 30 70Z','#F25C54')+R(60,66,9,20,'#D9433A',3):'')+(o.ny?P('M38 53 Q50 '+(o.ny>1?80:62)+' 62 53Z',INK)+E(50,o.ny>1?64:57,6,4,'#FF8FA3'):'');
/* våningar 200×92 */
const VAN={tra:R(0,0,200,92,'#C98550',3)+[0,23,46,69].map(y=>R(0,y,200,3,'#A9713E')).join('')+[40,120].map(x=>R(x-5,17,50,60,'#F2C08A',3)+R(x,22,40,50,'#8FD0F7',2)+L(`M${x+20} 22 V72 M${x} 47 H${x+40}`,'#F2C08A',5)).join(''),
  sten:R(0,0,200,92,'#AEB4C8',3)+[0,1,2,3].map(r=>[0,1,2,3,4].map(k=>{const x=k*50-(r%2?25:0),w=Math.min(46,200-x,x<0?x+46:46);return w>6?R(Math.max(0,x)+2,r*23+2,w-2,19,(k+r)%3?'#C3C8D8':'#B6BCCE',4):'';}).join('')).join('')+[40,120].map(x=>P(`M${x-5} 78 V32 q25 -30 50 0 V78Z`,'#fff')+P(`M${x} 73 V34 q20 -22 40 0 V73Z`,'#8FD0F7')+L(`M${x+20} 22 V73`,'#fff',5)).join('')};
const klart=(i)=>{const[c,m]=FASAD[i];return [0,1,2].map(v=>{const y=96+v*92;return R(0,y,200,92,c)+R(0,y,200,8,'#fff',0,'opacity=".75"')+(v<2?[18,80,142].map(x=>P(`M${x} ${y+78} V${y+34} q20 -24 40 0 V${y+78}Z`,'#fff')+P(`M${x+5} ${y+73} V${y+36} q15 -17 30 0 V${y+73}Z`,'#8FD0F7')+R(x-3,y+78,46,5,m,2)).join(''):R(0,y+8,200,84,m)+[14,138].map(x=>P(`M${x} ${y+74} V${y+34} q24 -26 48 0 V${y+74}Z`,'#FFE9B8')).join('')+P(`M78 ${y+92} V${y+38} q22 -26 44 0 V${y+92}Z`,'#7A4B36')+C(114,y+64,3.4,'#FFC526'));}).join('')+(i===1?P('M-6 98 L10 56 H190 L206 98Z','#6F7F92')+R(70,22,60,40,c)+P('M62 26 Q100 -26 138 26Z','#5F9E8C')+L('M100 2 V-14','#FFC526',5)+C(100,42,12,'#fff'):P('M-6 98 L14 52 H186 L206 98Z','#6F7F92')+(i===0?P('M60 60 L100 10 L140 60Z',m)+C(100,44,10,'#fff'):P('M150 60 V26 L176 -10 L202 26 V60Z',m)+P('M146 28 L176 -14 L206 28Z','#5F9E8C')+R(168,34,16,20,'#fff',3)));};

G.game('sundsvall',{music:'stad',back:'sverige',start(ctx){
  const S=G.S,snd=G.snd,B=G.bas(ctx),f=B.f,D=G.duk(ctx,3);D.c.style.pointerEvents='none';let g=D.g;let ritare=null;
  ctx.loop((dt,t)=>{g.clearRect(0,0,1194,834);ritare&&ritare(dt,t);});

  /* ---------------- 1888 ---------------- */
  function brand(){B.nyttRum();G.music('arg');
    B.bit(597,417,1194,834,R(0,0,1194,834,'#F4C98E')+[[160,90,190],[520,60,230],[900,110,260],[1130,60,160]].map(([x,y,w])=>P(fluff(x,y,w,w*.24,12),'#DDA877','opacity=".8"')).join('')+P('M0 470 Q200 330 420 420 T820 380 T1194 430 V834 H0Z','#A9B684')+P('M0 520 Q300 450 620 500 T1194 490 V834 H0Z','#94A573'),-2,{skarm:true});
    B.bit(597,700,1194,268,R(0,0,1194,268,'#E3CFA8')+R(0,0,1194,10,'#CDB588')+[...Array(26)].map((_,i)=>E(rnd(0,1194),rnd(24,250),rnd(12,26),rnd(5,9),'#D2BC90')).join(''),1);
    const sjo=B.bit(120,760,520,170,P('M0 20 Q250 -10 420 40 Q520 80 500 170 H0Z','#5FB0E0')+L('M30 60 q18 -10 36 0 t36 0 M150 90 q18 -10 36 0 t36 0 M60 124 q18 -10 36 0 t36 0','#A9DAF5',6),2);
    const BT=B.bit(130,760,260,150,bat,3,{bas:true});
    const HUS=[['#C9503F','#5B5470'],['#E3A94C','#6B5A5A'],['#C9503F','#5B5470'],['#8FB08C','#6B5A5A']].map(([c,t],i)=>{const x=400+i*216,b=B.bit(x,582,216,248,trahus(c,t,0),2,{bas:true});return{b,x,c,t,sot:0,rs:0};});
    f.x=560;f.y=780;f.skala(.5);f.wear('hjalm',P('M100 150 Q104 84 200 80 Q296 84 300 150 Q250 128 200 128 Q150 128 100 150Z','#FFC526')+R(84,138,232,20,'#E3A22B',10)+C(200,112,18,'#fff'));f.mood('oj');
    B.bit(690,792,150,130,R(20,30,110,96,'#A9713E',12)+R(16,46,118,12,'#7A4B36',4)+R(16,98,118,12,'#7A4B36',4)+E(75,32,56,16,'#6EC3FF')+E(62,29,20,5,'#CBEBFF'),8,{bas:true});
    const ELD=[],GN=[];let slackt=0,skapade=0,vatten=null,nasta=1.6,klar=false;const MAL=11;
    const PL=h=>[[h.x,390],[h.x-52,450],[h.x+52,450],[h.x-6,520]];
    const tand=(h,k)=>{const [x,y]=PL(h)[k];if(ELD.some(e=>Math.hypot(e.x-x,e.y-y)<30))return;ELD.push({h,x,y,n:.35,b:B.bit(x,y+44,96,104,lada,6,{bas:true}),f:rnd(0,6)});G.noise(.4,{f:500,to:1200,q:.7,v:.12});};
    const gnista=()=>{const fri=HUS.flatMap(h=>PL(h).map((p,k)=>({h,k,p}))).filter(q=>!ELD.some(e=>e.x===q.p[0]&&e.y===q.p[1])&&!GN.some(n=>n.k===q.k&&n.h===q.h));if(!fri.length)return;const q=pick(fri);skapade++;GN.push({h:q.h,k:q.k,x0:142,y0:600,x1:q.p[0],y1:q.p[1],t:0,b:B.bit(142,600,26,26,C(13,13,12,'#FF8A3D')+C(13,13,7,'#FFE08A'),12)});G.tone(900,.12,{to:1500,v:.05});B.SK('moln',142,598,3,{c:'#6B6480'});};
    B.gripare.push(q=>{if(klar)return null;vatten={x:q.x,y:q.y};return{dra(r){vatten={x:r.x,y:r.y};},upp(){vatten=null;}};});let vt=0;
    const VI=Array.from({length:7},(_,i)=>({x:rnd(0,1300),y:80+i*70,v:rnd(700,1100)}));
    ritare=(dt,t)=>{g.strokeStyle='rgba(255,255,255,.5)';g.lineWidth=6;g.lineCap='round';for(const v of VI){if(klar)continue;v.x+=v.v*dt;if(v.x>1500){v.x=-240;}g.beginPath();g.moveTo(v.x,v.y);g.lineTo(v.x+150,v.y);g.quadraticCurveTo(v.x+190,v.y,v.x+186,v.y-16);g.stroke();}
      if(!klar){const x0=f.x+66,y0=f.y-88,a=vatten?Math.atan2(-1.1,clamp((vatten.x-x0)/220,-1.4,1.4)):-.9;g.strokeStyle='#7A4B36';g.lineWidth=13;g.beginPath();g.moveTo(x0,y0);g.quadraticCurveTo(x0+30,y0+56,690,y0+24);g.stroke();g.save();g.translate(x0,y0);g.rotate(a);g.fillStyle='#E3A22B';g.fillRect(-12,-10,56,20);g.fillStyle='#FFC526';g.fillRect(38,-14,14,28);g.restore();ctx.mynn=[x0+Math.cos(a)*50,y0+Math.sin(a)*50];}
      if(vatten&&!klar){const [x0,y0]=ctx.mynn,x1=vatten.x,y1=vatten.y,mx=(x0+x1)/2,my=Math.min(y0,y1)-130;for(const [c,w] of [['#4FA9E8',26],['#8FD0F7',16],['#E6F6FF',5]]){g.strokeStyle=c;g.lineWidth=w;g.beginPath();g.moveTo(x0,y0);g.quadraticCurveTo(mx,my,x1,y1);g.stroke();}g.fillStyle='#CBEBFF';for(let i=0;i<5;i++){const k=((t*1.8+i*.2)%1),a=1-k;g.beginPath();g.arc(a*a*x0+2*a*k*mx+k*k*x1,a*a*y0+2*a*k*my+k*k*y1,6,0,7);g.fill();}
        vt-=dt;if(vt<0){vt=.07;snd.water();ctx.burst('droppe',x1,y1,3);}
        for(const e of ELD.slice())if(Math.hypot(e.x-x1,e.y+8-y1)<82){e.n-=dt*1.5;if(Math.random()<.2)ctx.burst('moln',e.x,e.y,1,{c:'#EDEFF8'});if(e.n<=0){e.b.bort();ELD.splice(ELD.indexOf(e),1);slackt++;snd.poof();snd.note(slackt);ctx.burst('moln',e.x,e.y,7,{c:'#EDEFF8'});f.mood('laugh',700);}}}};
    ctx.loop(function lo(dt){const t=ctx.t;if(B.rumNr!==nr)return;BT.y=760+Math.sin(t*2)*5;BT.rot=Math.sin(t*1.7)*2;f.lean(vatten?clamp((vatten.x-f.x)*.012,-9,9):0);if(vatten)f.arms(130);
      if(klar)return;nasta-=dt;if(nasta<0&&skapade<MAL+3&&ELD.length+GN.length<5){nasta=clamp(1.7-skapade*.07,.9,2);gnista();}
      for(const n of GN.slice()){n.t+=dt/1.25;const k=Math.min(1,n.t);n.b.x=lerp(n.x0,n.x1,k);n.b.y=lerp(n.y0,n.y1,k)-Math.sin(k*3.14)*200;n.b.s=1+Math.sin(t*20)*.2;if(k>=1){n.b.bort();GN.splice(GN.indexOf(n),1);tand(n.h,n.k);}}
      for(const e of ELD){e.n=Math.min(1,e.n+dt*.09);e.b.s=(.55+e.n*.75);e.b.sy=1+Math.sin(t*13+e.f)*.1;e.b.sx=1+Math.sin(t*11+e.f)*.07;e.h.sot=Math.min(1,e.h.sot+dt*.05*e.n);if(Math.random()<dt*2)B.SK('moln',e.x,e.y-50,1,{c:'#6B6480',speed:.7});}
      for(const h of HUS){const q=Math.round(h.sot*6)/6;if(q!==h.rs){h.rs=q;h.b.ny(trahus(h.c,h.t,q));}}
      if(slackt>=MAL&&!ELD.length&&!GN.length)slut();});
    const nr=B.rumNr;ctx.sund={ELD,HUS,get slackt(){return slackt;},stad};
    B.tips(()=>{const e=ELD[0];return e&&!vatten?{hold:{x:e.x,y:e.y}}:null;},2);
    sagor();async function sagor(){await B.sag('Det här är Sundsvall, för länge sedan. År arton hundra åttioåtta.');if(slackt<MAL&&!klar)await B.sag('Det stormar! Gnistor från en ångbåt sätter eld på husen. Håll fingret på elden och spruta!');}
    async function slut(){if(klar)return;klar=true;vatten=null;B.film=true;ctx.hint(null);G.music('lugn');f.mood('sad');for(const h of HUS){h.sot=1;h.b.ny(trahus(h.c,h.t,1));B.SK('moln',h.x,440,9,{c:'#6B6480'});snd.poof();await ctx.wait(260);}await B.sag('Nu är elden släckt. Men husen var av trä, och nästan hela staden brann upp.');f.mood('glad');await B.sag('Då byggde alla upp staden igen. Kom, vi hjälper till!');await B.byt(stad);}}

  /* ---------------- bygga staden ---------------- */
  function stad(){B.nyttRum();B.film=false;G.music('stad');f.unwear('hjalm');
    B.bit(597,417,1194,834,R(0,0,1194,834,'#BDE6FF')+C(860,130,54,'#FFD23F')+[[240,110,110],[660,70,130]].map(([x,y,w])=>P(fluff(x,y,w,w*.3,10),'#fff','opacity=".85"')).join('')+P('M0 470 Q180 280 380 400 T800 360 T1194 420 V834 H0Z','#8CCB8A')+P('M0 540 Q300 440 640 510 T1194 500 V834 H0Z','#6BBF7E'),-2,{skarm:true});
    B.bit(597,740,1194,230,R(0,0,1194,230,'#E3CFA8')+R(0,0,1194,8,'#CDB588')+[...Array(18)].map(()=>E(rnd(0,1194),rnd(20,200),rnd(12,26),rnd(5,9),'#D2BC90')).join(''),1);
    const GY=646,X=[400,650,900],LOT=X.map((x,i)=>({x,i,v:[],klar:false,b:B.bit(x,GY,216,300,`<rect x="8" y="8" width="200" height="288" rx="10" fill="none" stroke="#fff" stroke-width="7" stroke-dasharray="20 16"/>`,2,{bas:true}),van:[]}));
    f.x=130;f.y=790;f.skala(.46);let nyser=false,klara=0,traffat=false;
    const dr={x:140,y:330,tx:140,ty:330,b:B.bit(140,330,210,210,`<g transform="scale(2.1)">${DRAKE({forkyld:1})}</g>`,14),h:''};const drH=o=>{const k=JSON.stringify(o);if(k===dr.h)return;dr.h=k;dr.b.ny(`<g transform="scale(2.1)">${DRAKE(o)}</g>`);};
    const hog=(k,x)=>B.bit(x,808,250,120,k==='tra'?[[10,84],[10,58],[24,32]].map(([a,y])=>R(a,y,220-a,22,'#C98550',5)+E(224-a+a*.4,y+11,9,11,'#F2C08A')).join(''):[[6,72,4],[34,38,3],[62,4,2]].map(([a,y,n])=>[...Array(n)].map((_,i)=>R(a+i*58,y,54,32,i%2?'#C3C8D8':'#AEB4C8',7)).join('')).join(''),6,{bas:true});hog('tra',420);hog('sten',800);
    const lagg=(q,k)=>{if(q.klar||q.v.length>=3)return false;const n=q.v.length;q.v.push(k);const b=B.bit(q.x,GY-n*92,200,92,VAN[k],3+n,{bas:true});b.sy=.7;ctx.tween(300,z=>b.sy=lerp(.7,1,z),'studs');q.van.push(b);k==='sten'?snd.thud():snd.drop();snd.note(n*2+2);B.SK('moln',q.x,GY-n*92,6,{c:'#EFE3CB'});if(q.v.length===3)ctx.later(500,()=>nys(q));return true;};
    const TG=[];const ny=(k,x)=>{const t=ctx.thing({kind:k,w:150,h:78,vw:200,vh:92,x,y:716,z:22,html:VAN[k],onDrop(t){if(nyser)return;const q=LOT.find(q=>Math.abs(t.x-q.x)<128&&t.y<GY+70);if(q&&!q.klar&&q.v.length<3){lagg(q,k);t.remove();TG.splice(TG.indexOf(t),1);ctx.later(260,()=>ny(k,x));return true;}if(q&&q.klar)snd.no();},onTap(t){t.squash(1);snd.tap();if(!nyser)B.kort(k==='tra'?'Trä. Det är lätt och varmt.':'Sten. Den är tung och hård.');}});B.TH.push(t);TG.push(t);t.squash(1);};ny('tra',420);ny('sten',800);
    async function nys(q){if(nyser)return;nyser=true;B.film=true;TG.forEach(t=>t.grab=false);dr.tx=q.x-240;dr.ty=GY-170;await ctx.wait(700);f.mood('oj');
      for(let i=0;i<3;i++){drH({forkyld:1,ny:1,halsduk:0});dr.b.s=1+.07*(i+1);dr.b.rot=-5*(i+1);G.voice([[300+i*80,420+i*90,.22,'a']],{v:.3,pitch:1.3});await ctx.wait(380);}
      drH({forkyld:1,ny:2});dr.b.rot=12;dr.b.s=1.1;G.voice([[700,300,.1,'a'],[300,700,.2,'o']],{v:.45,pitch:1.2});G.noise(.9,{f:700,to:240,v:.35});ctx.shake(9);
      const FL=[0,1,2,3,4].map(i=>B.bit(dr.x+90,dr.y+10,150,150,`<g transform="scale(1.5)">${lada}</g>`,16));ctx.tween(1200,k=>FL.forEach((b,i)=>{b.x=lerp(dr.x+90,q.x+(i%2?50:-50),Math.min(1,k*1.5));b.y=lerp(dr.y+10,GY-50-i*55,Math.min(1,k*1.5));b.rot=70*(1-k)+Math.sin(ctx.t*16+i)*8;b.s=.4+Math.sin(k*3.14)*.8;}),'linj').then(()=>FL.forEach(b=>b.bort()));
      await ctx.wait(900);dr.b.rot=0;dr.b.s=1;drH({forkyld:1});const bort=q.v.map((k,i)=>k==='tra'?i:-1).filter(i=>i>=0);
      if(bort.length){f.mood('oj');for(const i of bort){snd.poof();const b=q.van[i];B.SK('moln',q.x,GY-i*92-46,14,{c:'#6B6480'});B.SK('smula',q.x,GY-i*92-46,10,{c:'#5B5470'});b.bort();await ctx.wait(240);}
        const kv=q.van.filter((_,i)=>q.v[i]==='sten');q.van=kv;q.v=kv.map(()=>'sten');await Promise.all(kv.map((b,n)=>{const y0=b.y,y1=GY-n*92;return y0===y1?0:ctx.tween(320,k=>b.y=lerp(y0,y1,k),'in').then(()=>snd.thud());}));
        fri();await B.sag(kv.length?'Atjo! Träet brann upp. Men stenen står kvar!':'Atjo! Huset brann upp. Trä brinner ju! Vad brinner inte?');f.mood('glad');}
      else{q.klar=true;klara++;if(klara===3)LOT.sist=q;q.van.forEach(b=>{b.sy=.92;});snd.thud();await ctx.wait(200);q.van.forEach(b=>b.bort());q.b.bort();const h=B.bit(q.x,GY,216,400,`<g transform="translate(8 28)">${klart(q.i)}</g>`,3,{bas:true});h.sy=.85;ctx.tween(600,k=>h.sy=lerp(.85,1,k),'studs');B.SK('konfetti',q.x,GY-280,30);snd.yay();f.mood('laugh',1600);f.hop(1);if(klara<3)fri();await B.sag(klara===1?'Atjo! Men huset står kvar. Sten brinner inte!':klara===2?'Atjo! Det huset står också kvar.':'Atjo! Hela staden står kvar!');traffat=true;if(q===LOT.sist)fest();}}
    const fri=()=>{nyser=false;B.film=false;TG.forEach(t=>t.grab=true);dr.tx=140;dr.ty=330;};
    async function fest(){B.film=true;TG.slice().forEach(t=>t.remove());ctx.hint(null);dr.tx=250;dr.ty=560;await ctx.wait(700);f.mood('love');drH({halsduk:1});snd.ding();B.SK('hjarta',dr.x,dr.y-60,10);await B.sag('Nu är staden av sten. Därför kallas den Stenstaden!');await B.sag('Och draken fick en varm halsduk. Den vill bjuda dig på en flygtur!');B.film=false;S.hus=(S.hus||0)+1;G.save();ctx.win({till:'tur',tillOpt:{tur:'drake',till:'sverige'},ikon:G.BILD.drake,wait:700});
      B.gripare.push(q=>{if(Math.hypot(q.x-dr.x,q.y-dr.y)<130){snd.whoosh();G.open('tur',{tur:'drake',till:'sverige'});return{};}return null;});}
    const nr=B.rumNr;ctx.loop((dt,t)=>{if(B.rumNr!==nr)return;const k=1-Math.pow(.02,dt);dr.x=lerp(dr.x,dr.tx,k);dr.y=lerp(dr.y,dr.ty,k);dr.b.x=dr.x;dr.b.y=dr.y+Math.sin(t*2.6)*9;});
    ritare=null;ctx.sund={LOT,lagg,TG,dr,get klara(){return klara;}};
    B.tips(()=>{if(nyser||klara===3)return null;const q=LOT.find(q=>!q.klar);const t=TG.find(t=>t.kind===(traffat||q.v.includes('sten')?'sten':'tra'));return q&&t&&!t.held?{from:{x:t.x,y:t.y},to:{x:q.x,y:GY-60-q.v.length*80}}:null;},3);
    B.sag('Dra upp trä eller sten och bygg hus på rutorna. Men se upp för den lilla draken. Den är så förkyld!');}
  ctx.opt.del==='stad'?stad():brand();
}});
})();
