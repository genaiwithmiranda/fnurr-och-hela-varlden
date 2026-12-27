/* Brottning. Dra Fnurr mot motståndaren och putta ut hen ur ringen. Tryck på Fnurr så stampar han och motståndaren tappar balansen.
   Samma motor blir sumo, mongolisk brottning, oljebrottning, laamb på sand, schwingen, glima och lucha libre. */
(function(){
const {R,C,E,P,L,fluff,svg,clamp,lerp,rnd,pick}=G,INK=G.COL.ink,CX=597,CY=590,RX=400,RY=150;
const rep=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
const ring=(inn,kant,extra)=>E(CX,CY+26,RX+66,RY+34,INK,'opacity=".1"')+E(CX,CY+20,RX+56,RY+30,kant)+E(CX,CY,RX+56,RY+30,inn)+(extra||'');
const rep2=(c)=>rep(30,i=>{const a=i/30*6.283;return E(CX+Math.cos(a)*RX,CY+Math.sin(a)*RY,30,11,c,`transform="rotate(${(Math.atan2(Math.cos(a)*RY,-Math.sin(a)*RX)*57.3).toFixed(0)} ${(CX+Math.cos(a)*RX).toFixed(1)} ${(CY+Math.sin(a)*RY).toFixed(1)})"`);});
const TOPP=P('M168 96 Q160 60 200 56 Q240 60 232 96 Q200 108 168 96Z',INK)+E(200,54,34,13,INK)+R(180,76,40,9,'#F25C54',4);
const MW=c=>P('M66 330 Q200 392 334 330 L330 372 Q200 430 70 372Z',c)+P('M160 372 H240 L226 430 H174Z',c)+L('M176 384 V424 M200 388 V430 M224 384 V424','#fff',5,'opacity=".6"');
const T={
 jp:{n:'Sumobrottning',balte:['#6B7FD0','#F25C54'],ring:()=>ring('#EBCB92','#C99C5C',rep2('#FFF3D2')+R(545,560,14,60,'#fff',4)+R(635,560,14,60,'#fff',4)),intro:'Sumo! Dra Fnurr och putta ut motståndaren ur ringen!',hatt:'topp',fr:.05,lat:'Hakkeyoi!',eget:'はっけよい！',sp:'ja',salt:1},
 mongol:{n:'Mongolisk brottning',balte:['#F25C54','#6EC3FF'],ring:()=>ring('#C6DD86','#9EBB5E',rep(16,i=>{const a=i/16*6.283;return C(CX+Math.cos(a)*RX,CY+Math.sin(a)*RY,11,i%2?'#F25C54':'#FFC526');})),intro:'I Mongoliet brottas man på gräset. Putta motståndaren utanför!',vinst:'Vinnaren dansar som en örn!',orn:1,fr:.05},
 olja:{n:'Oljebrottning',balte:['#3D3553','#3D3553'],ring:()=>ring('#A9DD93','#7FBF6B',rep(14,i=>E(CX+rnd(-320,320),CY+rnd(-90,90),rnd(20,60),rnd(5,12),'#D9EE9A'))),intro:'I Turkiet är brottarna hala av olivolja. Hjälp, vad det glider!',fr:.62,olja:1},
 laamb:{n:'Laamb, brottning på sand',balte:['#FFC526','#3FA968'],ring:()=>ring('#F5D08B','#DDB05F',rep(24,i=>{const a=i/24*6.283;return E(CX+Math.cos(a)*RX,CY+Math.sin(a)*RY,24,13,'#FFF1CF');})),intro:'I Senegal och Gambia brottas man till trummor. Putta ut motståndaren!',trum:1,fr:.05},
 schwing:{n:'Schwingen, brottning i sågspån',balte:['#C99C5C','#C99C5C'],ring:()=>ring('#F2D9A8','#D9B87A',rep(60,()=>{const a=rnd(0,6.28),r=rnd(0,1);return R(CX+Math.cos(a)*RX*r,CY+Math.sin(a)*RY*r,12,5,'#D9B87A',2);})),intro:'I Schweiz brottas man i sågspån. Putta ut motståndaren!',span:1,fr:.05},
 glima:{n:'Glima, isländsk brottning',balte:['#6EC3FF','#F25C54'],ring:()=>ring('#B9DFA0','#8FBF7A',rep(20,i=>{const a=i/20*6.283;return E(CX+Math.cos(a)*RX,CY+Math.sin(a)*RY,24,15,'#AEB4C8');})),intro:'Glima! Vikingarnas brottning. Putta motståndaren utanför stenarna!',fr:.05},
 brott:{n:'Brottning',balte:['#6EC3FF','#F25C54'],ring:()=>ring('#6B9FE0','#4A78B8',E(CX,CY,RX,RY,'#F2C04A')+E(CX,CY,RX-40,RY-16,'#6B9FE0')+E(CX,CY,86,34,'#8DB8EE')),intro:'Brottning! Dra Fnurr och putta ut motståndaren från mattan!',fr:.05},
 lucha:{n:'Lucha libre, brottning med mask',balte:['#F25C9A','#3FA968'],ring:()=>ring('#FFF3DC','#F25C54',E(CX,CY,130,48,'#FFC526')),intro:'Lucha libre! I Mexiko brottas man i mask. Putta ut motståndaren!',mask:1,fr:.05,rep:1}};
const MASK=c=>P('M88 150 Q90 74 200 70 Q310 74 312 150 L310 214 Q300 236 272 230 Q250 190 200 196 Q150 190 128 230 Q100 236 90 214Z',c)+P('M200 70 L222 116 L200 150 L178 116Z','#FFC526');
G.lek('sumo',{music:'arg2',namn:v=>T[v].n,
  ikon:(v,D)=>`<g transform="translate(-4 8) scale(.52)">${G.djurbild(D.djur[0],{h:'arg',tjock:1,klader:G.PLAGG.balte(T[v].balte[0])})}</g><g transform="translate(36 18) scale(.44)">${G.djurbild(D.djur[1],{h:'arg',tjock:1,klader:G.PLAGG.balte(T[v].balte[1])})}</g>`,
  bod:(v,D)=>[320,200,E(160,164,158,36,INK,'opacity=".1"')+E(160,156,156,38,v==='brott'?'#6B9FE0':v==='mongol'||v==='olja'||v==='glima'?'#A9DD93':'#EBCB92')+E(160,152,126,27,v==='brott'?'#F2C04A':'#FFF3D2')+E(160,152,112,22,v==='brott'?'#6B9FE0':v==='mongol'||v==='olja'||v==='glima'?'#BFE6A6':'#EBCB92')+`<g transform="translate(44 6) scale(.76)">${G.djurbild(D.djur[0],{h:'arg',tjock:1,arm:0,klader:G.PLAGG.balte(T[v].balte[0])})}</g><g transform="translate(154 6) scale(.76)">${G.djurbild(D.djur[1],{h:'arg',tjock:1,klader:G.PLAGG.balte(T[v].balte[1])})}</g>`],
  start(ctx,X){const {B,f,snd,D}=X,Q=T[X.v]||T.brott;X.fond({hor:330,utanSol:true});B.bit(CX,417,1194,834,Q.ring(),2);if(Q.rep)B.bit(CX,440,1000,330,[70,120,170].map(y=>L(`M40 ${y} Q500 ${y-46} 960 ${y}`,y===120?'#fff':'#F25C54',9)).join('')+R(26,46,24,230,'#6B7FD0',8)+R(950,46,24,230,'#6B7FD0',8),2);
    X.publik(360,[90,230,370,510,684,824,964,1104],.62,1);
    if(Q.salt)B.bit(CX,96,760,150,P('M20 130 Q190 110 250 30 H510 Q570 110 740 130 L716 150 H44Z','#5E9E82')+P('M240 36 H520 L530 18 H230Z','#3D3553')+[60,250,510,700].map((x,i)=>C(x,146,11,['#6EC3FF','#fff','#F25C54','#3FA968'][i])).join(''),1);
    const OPP=[D.djur[1],D.djur[2],D.djur[0]],STORLEK=[1.02,1.3,1.66],MASSA=[.8,1.15,1.7];const MA=X.mal(3,`<g transform="translate(10 4) scale(.5)">${G.djurbild(D.djur[1],{h:'arg',tjock:1})}</g>`);let nr=0,o=null,kor=false,stamp=0;const p={x:CX-190,y:CY+30,vx:0,vy:0};
    f.wear('balte',MW(Q.balte[0]));if(Q.hatt)f.wear('topp',TOPP);if(Q.mask)f.wear('mask',MASK('#6B7FD0'));
    const inne=(x,y,k)=>((x-CX)/RX)**2+((y-CY)/RY)**2<(k||1);
    const ny=async()=>{const k=OPP[nr];if(o){const g=o.g;g.d.remove();B.FIG.splice(B.FIG.indexOf(g),1);}
      const g=G.djur(B,k,{x:1320,y:CY+20,s:STORLEK[nr],z:62,h:'arg',ton:.7,tjock:1,klader:G.PLAGG.balte(Q.balte[1])+(Q.hatt?E(80,26,22,9,INK)+C(80,16,10,INK):'')+(Q.mask?P('M30 70 Q34 26 80 26 Q126 26 130 70 L122 74 Q110 40 80 42 Q50 40 38 74Z','#3FA968'):'')});o={g,x:1320,y:CY+20,vx:0,vy:0,m:MASSA[nr],t:2,yr:0,ut:0};kor=false;p.x=CX-190;p.y=CY+30;p.vx=p.vy=0;
      await ctx.tween(1000,q=>{o.x=lerp(1320,CX+180,q);g.rot=Math.sin(q*20)*5;},'linj');g.rot=0;snd.thud();ctx.shake(nr*4+4);g.sqv+=4;G.voice([[160,110,.4,'o']],{v:.4,pitch:1.2-nr*.25});X.jubel(.6);
      if(nr===0){ctx.saga(Q.intro);}else ctx.saga(nr===1?'Nu kommer en större!':'Oj! Här kommer den allra största!');if(Q.salt){for(let i=0;i<3;i++)ctx.later(i*120,()=>B.SK('prick',o.x-40,o.y-150,8,{c:'#fff',ang:-1.6,spread:1}));}
      ctx.later(500,()=>{kor=true;g.set('arg',1);});};
    let fing=null,ner=null;
    B.gripare.push(q=>{if(X.slut)return null;ner={x:q.x,y:q.y,t:ctx.t,pa:Math.hypot(q.x-p.x,q.y-(p.y-110))<140};fing={x:q.x,y:q.y};return{dra(r){fing={x:r.x,y:r.y};},upp(r,rec){if(ner&&ner.pa&&rec.moved<26)stampa();const f0=fing;ctx.later(520,()=>{if(fing===f0)fing=null;});}};});
    const stampa=()=>{if(stamp>0||!kor)return;stamp=.5;f.kick&&f.hop(.7);ctx.later(260,()=>{snd.thud();ctx.shake(9);B.SK('moln',p.x,p.y,6,{c:'#FFF3D2',size:.8});if(o&&!o.ut){const d=Math.hypot(o.x-p.x,(o.y-p.y)*2);if(d<420){o.yr=1.6;o.g.hopp(.5);o.g.set('oj',2);o.vx+=(o.x>p.x?1:-1)*150;}}});};
    const ute=async()=>{const g=o.g,d=o.x>CX?1:-1;kor=false;o.ut=1;g.set('oj',2);snd.boing();f.mood('laugh',2600);f.say('yay');f.hop(1);X.jubel();const x0=o.x,y0=o.y;await ctx.tween(620,q=>{o.x=lerp(x0,CX+d*(RX+150),q);o.y=lerp(y0,Math.min(790,y0+60),q)-Math.sin(q*3.14)*120;g.rot=d*q*360;},'linj');g.rot=d*70;snd.thud();ctx.shake(8+nr*4);B.SK('moln',o.x,o.y,10,{c:'#FFF3D2'});B.SK('stjarna',o.x,o.y-120,12);await ctx.wait(420);g.rot=0;g.set('glad',1);g.hopp(.5);nr++;MA(nr);f.arms&&f.arms(150);
      if(Q.orn){f.arms(150);f.dance(1.6);if(nr===3)ctx.saga(Q.vinst);}
      if(nr<3){await ctx.saga(pick(['Bra puttat!','Utanför! Snyggt!','Vilken styrka!']));await ctx.tween(700,q=>{o.x=lerp(CX+d*(RX+150),CX+d*860,q);g.rot=Math.sin(q*20)*5;},'in');ny();}
      else{f.dance(3);ctx.later(200,()=>B.SK('konfetti',p.x,p.y-200,40));f.wear('krans',P(fluff(200,330,150,50,18),'#FFC526','opacity="0"')+[...Array(9)].map((_,i)=>C(96+i*26,300+Math.sin(i/8*3.14)*44,17,i%2?'#F25C54':'#FFC526')).join(''));await ctx.saga(Q.sp==='ja'?'Fnurr är stormästare! I Japan heter det yokozuna.':'Fnurr vann! Vilken mästare!');X.klar();}};
    const aterFnurr=async()=>{kor=false;f.mood('oj',900);f.say('oj');snd.boing();const x0=p.x,y0=p.y,d=x0>CX?1:-1;await ctx.tween(520,q=>{p.x=lerp(x0,x0+d*110,q);p.y=lerp(y0,Math.min(800,y0+40),q)-Math.sin(q*3.14)*110;f.lean(d*q*30);},'linj');snd.fart();f.lean(0);f.mood('laugh',1500);f.say('haha');ctx.saga('Hoppsan! Rakt ut!');await ctx.wait(700);const x1=p.x,y1=p.y;await ctx.tween(460,q=>{p.x=lerp(x1,CX-190,q);p.y=lerp(y1,CY+30,q)-Math.sin(q*3.14)*130;},'linj');p.vx=p.vy=0;o.x=CX+180;o.y=CY+20;o.vx=o.vy=0;kor=true;};
    ctx.loop((dt,t)=>{stamp=Math.max(0,stamp-dt);if(Q.trum&&Math.floor(t*4)!==Math.floor((t-dt)*4)&&(Math.floor(t*4)%8)in{0:1,2:1,3:1,6:1})G.tone(140,.12,{to:80,v:.12});
      if(o&&kor){const hall=Math.pow(Q.fr,dt);
        if(fing){const tx=clamp(fing.x,60,1134),ty=clamp(fing.y+90,360,800);p.vx+=clamp((tx-p.x)*9,-1500,1500)*dt;p.vy+=clamp((ty-p.y)*9,-700,700)*dt;}
        /* motståndaren laddar, rusar och vilar */
        o.yr=Math.max(0,o.yr-dt);o.t-=dt;const dx=p.x-o.x,dy=p.y-o.y,d=Math.hypot(dx,dy*2)||1;if(o.t<0)o.t=rnd(2,3.4)-nr*.2;const rus=o.t<.55&&!o.yr&&fing;const a=o.yr?-60:rus?520+nr*130:90;o.vx+=dx/d*a*dt;o.vy+=dy/d*a*.6*dt;if(o.yr)o.g.rot=Math.sin(t*22)*11;else{o.g.rot=lerp(o.g.rot,rus?(dx>0?9:-9):0,.15);if(o.g.arm===2&&!o.yr)o.g.set('arg',1);}
        p.vx*=hall;p.vy*=hall;o.vx*=Math.pow(Q.fr*1.6,dt);o.vy*=Math.pow(Q.fr*1.6,dt);
        const r=74+STORLEK[nr]*62,dd=Math.hypot(o.x-p.x,(o.y-p.y)*2);if(dd<r&&dd>1){const nx=(o.x-p.x)/dd,ny_=(o.y-p.y)*2/dd,rel=(p.vx-o.vx)*nx+(p.vy-o.vy)*2*ny_,ov=r-dd,M=o.m*(o.yr?.55:1);const ko=M/(1+M);p.x-=nx*ov*ko*.9;p.y-=ny_*ov*ko*.45;o.x+=nx*ov*(1-ko);o.y+=ny_*ov*(1-ko)*.5;if(rel>0){const j=rel*1.35/(1+M);p.vx-=nx*j*M*.62;p.vy-=ny_*j*M*.3;o.vx+=nx*j*1.25;o.vy+=ny_*j*.6;if(rel>150){snd.thud();o.g.sqv+=clamp(rel*.012,1,7);f.squash&&f.squash(.6);if(rel>330){G.voice([[260,170,.16,'u']],{v:.3,pitch:1.2-nr*.25});B.SK('stjarna',(p.x+o.x)/2,(p.y+o.y)/2-110,5);if(Q.olja)B.SK('droppe',(p.x+o.x)/2,(p.y+o.y)/2-90,8,{c:'#D9EE6A'});if(Q.span)B.SK('smula',(p.x+o.x)/2,(p.y+o.y)/2-20,8,{c:'#F2D9A8'});}}}}
        p.x+=p.vx*dt;p.y+=p.vy*dt;o.x+=o.vx*dt;o.y+=o.vy*dt;
        if(!inne(o.x,o.y,1.04))ute();else if(!inne(p.x,p.y,1.06))aterFnurr();
        f.lean(clamp(p.vx*.03,-13,13));f.st.walk=Math.hypot(p.vx,p.vy)>50?1:null;}
      else if(!kor)f.st.walk=null;
      const dj=y=>lerp(.88,1.1,clamp((y-CY+RY)/(RY*2),0,1));f.x=p.x;f.y=p.y;f.skala(.62*dj(p.y));f.el.style.zIndex=Math.round(p.y/10);if(o){o.g.x=o.x;o.g.y=o.y;o.g.s=STORLEK[Math.min(nr,2)]*dj(o.y)*(o.ut&&nr>0?1:1);o.g.d.style.zIndex=Math.round(o.y/10);f.look&&!fing&&f.look((o.x-p.x)*.4,-30);}});
    ctx.hint(()=>kor&&!X.slut?{from:{x:p.x,y:p.y-90},to:{x:clamp(o.x+160,0,1150),y:o.y-90}}:null);
    if(Q.sp)G.pa(ctx,Q.sp,Q.eget,Q.lat).then(()=>0);ny();ctx.sm={p,get o(){return o;},get kor(){return kor;},get nr(){return nr;},stampa};
  }});
})();
