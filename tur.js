/* Åkturer: en motor för vespan genom Italien, kanan på Saturnus ringar och drakflygningen över Sundsvall.
   lage 'hopp': farkosten rullar själv, tryck för att hoppa (en gång till i luften = volt). lage 'flyg': håll fingret där man vill flyga.
   Man kan aldrig krascha eller förlora. */
(function(){
const {R,C,E,P,L,fluff,svg,clamp,lerp,rnd}=G,INK=G.COL.ink;
const SJ=P('M32 4 L39 25 L60 32 L39 39 L32 60 L25 39 L4 32 L25 25Z','#FFC526')+C(32,32,6,'#fff');
G.TUR={};
G.game('tur',{music:'skog',start(ctx){
  const T=G.TUR[ctx.opt.tur||'vespa'](ctx),S=G.S,snd=G.snd,D=G.duk(ctx,1),g=D.g,flyg=T.lage==='flyg',sj=G.sprite(64,64,SJ,2);
  const h=x=>T.mark(clamp(x,0,T.len+3000)),st={x:120,y:0,vy:0,v:0,luft:false,hopp:0,rot:0,snurr:0,sq:0,vsq:0,cy:0,klar:false,tagna:0,serie:0,serieT:0,trail:[]};st.y=flyg?430:h(st.x);
  const GL=[];for(let x=900,i=0;x<T.len-500;x+=T.glest||760,i++){const n=5,b=flyg?rnd(170,470):0,am=rnd(70,150);for(let k=0;k<n;k++){const X=x+k*92;GL.push({x:X,y:flyg?b+Math.sin(k/(n-1)*Math.PI*(i%2?1:-1))*am:h(X)-rnd(.98,1.02)*(110+Math.sin(k/(n-1)*Math.PI)*am),f:rnd(0,6),t:0});}}
  T.plats.forEach(p=>{p.sp=G.sprite(p.vw||100,p.vh||100,p.bild,p.k||Math.min(6,(p.w/(p.vw||100))*1.7));p.sagt=false;p.hop=0;p.vh=0;});
  const bak=G.bubble(T.bakikon||G.ICON.back,'Tillbaka',()=>G.open(T.till,T.tillOpt),'tl');ctx.root.appendChild(bak);
  const skylt=document.createElement('div');skylt.className='turskylt';ctx.root.appendChild(skylt);
  let kart=null;if(T.karta){kart=document.createElement('div');kart.className='turkarta';kart.innerHTML=svg(T.karta.w,T.karta.h,T.karta.svg+`<g class="jag">${C(0,0,T.karta.r||9,'#fff')+C(0,0,(T.karta.r||9)*.64,'#F25C54')}</g>`);ctx.root.appendChild(kart);}
  const jag=kart&&kart.querySelector('.jag');
  const hoppa=()=>{if(st.klar)return;if(!st.luft){st.vy=-T.hopp;st.luft=true;st.hopp=1;snd.boing();st.vsq+=3;}else if(st.hopp<2){st.vy=-T.hopp*.86;st.hopp=2;st.snurr=1;snd.whoosh();}};
  let finger=null,rort=false;ctx.onDown(p=>{rort=true;const X=p.x+cx();for(const q of T.plats)if(Math.abs(X-q.x)<q.w*.5&&p.y+st.cy>h(q.x)+(q.dy||0)-q.w*(q.vh||100)/(q.vw||100)&&p.y+st.cy<h(q.x)+(q.dy||0)&&p.x>480){q.vh=520;snd.pop(4);}finger={x:p.x,y:p.y};if(!flyg)hoppa();});ctx.onMove((p,r)=>{if(r)finger={x:p.x,y:p.y};});ctx.onUp(()=>finger=null);
  const tang=e=>{if(G.cur!==ctx){removeEventListener('keydown',tang);return;}if(e.key===' '||e.key==='ArrowUp'){e.preventDefault();rort=true;if(!flyg)hoppa();else finger={x:300,y:clamp(st.y-160,60,700)};}if(e.key==='ArrowDown'&&flyg)finger={x:300,y:clamp(st.y+160,60,700)};};addEventListener('keydown',tang);
  const FX=330,cx=()=>st.x-FX;
  ctx.hint(()=>rort||st.klar?null:flyg?{from:{x:640,y:560},to:{x:640,y:260}}:{x:640,y:470});
  if(T.lek)ctx.larnyckel=T.lek;const kort=T.kort&&G.kortFor?G.kortFor('tur',T.kort[0],T.kort[1],T.kort[2],T.kort[3]):null,kn='tur:'+ctx.opt.tur;if(kort&&T.lek)kort.lar=G.lardom(T.lek);if(kort&&!G.utankort)G.fraga(ctx,kort);if(kort&&!G.utankort&&!G.KORT[kn]){G.KORT[kn]=1;ctx.later(60,()=>G.visaKort(ctx,kort));}else (async()=>{await ctx.wait(400);for(const s of T.intro)await ctx.saga(s);})();
  if(T.lek)ctx.tillbaka=()=>{G.open(T.till||'land',T.tillOpt);return true;};
  const slut=()=>{st.klar=true;G.S.n['tur-'+(ctx.opt.tur||'vespa')]=1;if(T.lek){G.S.lek=G.S.lek||{};G.S.lek[T.lek]=(G.S.lek[T.lek]||0)+1;G.save();}ctx.saga(T.slut);T.fardig&&T.fardig();for(let i=0;i<4;i++)ctx.later(i*250,()=>ctx.burst('konfetti',rnd(200,1000),rnd(200,400),30));ctx.win({till:T.till,tillOpt:T.tillOpt,ikon:T.ikon,wait:1500});};
  ctx.loop((dt,t)=>{
    const k=(h(st.x+20)-h(st.x-20))/40;
    if(st.klar)st.v=lerp(st.v,0,1-Math.pow(.25,dt));else{const m=flyg?T.fart:T.fart*(1+clamp(k,-.35,.8)*.75);st.v=lerp(st.v,m,1-Math.pow(.25,dt));}
    st.x+=st.v*dt;
    if(flyg){const mal=finger?clamp(finger.y+st.cy,70,h(st.x)-90):lerp(st.y,430+Math.sin(t)*60,.02);const a=(mal-st.y)*5-st.vy*2.6;st.vy+=a*dt;st.y+=st.vy*dt;st.y=Math.min(st.y,h(st.x)-70);st.rot=lerp(st.rot,clamp(st.vy*.0011,-.42,.42),1-Math.pow(.01,dt));}
    else{const m=h(st.x);if(st.luft){st.vy+=T.g*dt;st.y+=st.vy*dt;if(st.y>=m&&st.vy>0){st.y=m;st.luft=false;st.hopp=0;st.vsq+=clamp(st.vy*.006,1,7);if(st.vy>300){snd.drop();ctx.burst(T.damm||'moln',FX-40,m-st.cy,6,{c:T.dammC,size:.7,speed:.8});}st.vy=0;st.snurr=0;}}
      else{const mv=k*st.v;if(st.gv!=null&&st.gv<-90&&mv>st.gv+T.slapp){st.luft=true;st.vy=st.gv*1.05;st.hopp=1;snd.whoosh();}else st.y=m;st.gv=mv;}
      if(st.snurr>0&&st.snurr<7.28)st.snurr=Math.min(7.28,st.snurr+dt*9);
      st.rot=lerp(st.rot,st.luft?clamp(st.vy*.0005,-.35,.45):Math.atan(k),1-Math.pow(.0008,dt));}
    st.vsq+=(-st.sq*230-st.vsq*11)*dt;st.sq=clamp(st.sq+st.vsq*dt,-.3,.3);
    st.cy=lerp(st.cy,flyg?0:clamp(st.y-T.ogon,-900,T.djup||900),1-Math.pow(.02,dt));
    /* glimtar */
    const bx=st.x,by=st.y-(flyg?0:70);for(const q of GL)if(!q.t&&Math.abs(q.x-bx)<78&&Math.abs(q.y-by)<92){q.t=1;st.tagna++;st.serie=t-st.serieT<1.4?st.serie+1:0;st.serieT=t;snd.note(st.serie%11);ctx.burst('stjarna',q.x-cx(),q.y-st.cy,5,{c:'#FFD23F'});}
    /* rita */
    T.himmel(g,cx(),st.cy,t);const c0=cx();
    for(const q of T.plats){const X=q.x-c0;q.vh-=1500*dt;q.hop=Math.max(0,q.hop+q.vh*dt);if(!q.hop)q.vh=0;const kk=q.w/(q.vw||100);if(X>-q.w&&X<1194+q.w)q.sp.rita(g,X,h(q.x)+(q.dy||12)-st.cy-q.hop,kk,kk,q.rot||0,.5,1);
      if(!q.sagt&&st.x>q.x-520){q.sagt=true;q.vh=480;skylt.textContent=q.n;skylt.classList.remove('pa');void skylt.offsetWidth;skylt.classList.add('pa');snd.ding();ctx.saga(q.sag);}}
    T.mitt&&T.mitt(g,c0,st.cy,t,h);
    if(!T.utanMark){g.beginPath();g.moveTo(-10,900);for(let x=-10;x<=1204;x+=14)g.lineTo(x,h(x+c0)-st.cy);g.lineTo(1204,900);g.closePath();g.fillStyle=T.farg[0];g.fill();
      const band=(w,o,c)=>{g.strokeStyle=c;g.lineWidth=w;g.beginPath();for(let x=-10;x<=1204;x+=14)g.lineTo(x,h(x+c0)-st.cy+o);g.stroke();};band(26,13,T.farg[1]);if(T.farg[2])band(6,4,T.farg[2]);
      if(T.streck){g.strokeStyle=T.streck;g.lineWidth=6;g.beginPath();for(let x=-((c0)%120);x<1204;x+=120){g.moveTo(x,h(x+c0)-st.cy+20);g.lineTo(x+54,h(x+54+c0)-st.cy+20);}g.stroke();}}
    for(const q of GL){const X=q.x-c0;if(q.t||X<-60||X>1254)continue;const s=.62+Math.sin(t*4+q.f)*.07;sj.rita(g,X,q.y-st.cy+Math.sin(t*3+q.f)*5,s,s,Math.sin(t*2+q.f)*.15);}
    /* farkosten */
    st.trail.unshift([st.x,st.y]);if(st.trail.length>26)st.trail.pop();if(T.spar){g.lineCap='round';T.spar.forEach((c,i)=>{g.strokeStyle=c;g.lineWidth=9;g.beginPath();st.trail.forEach((q,j)=>{const X=q[0]-c0-60,Y=q[1]-st.cy-28+i*9;j?g.lineTo(X,Y):g.moveTo(X,Y);});g.stroke();});}
    if(!flyg&&!T.utanMark){const m=h(st.x)-st.cy;g.fillStyle='rgba(61,53,83,.16)';g.beginPath();g.ellipse(FX,m+6,Math.max(20,74-(m-(st.y-st.cy))*.12),10,Math.atan(k),0,7);g.fill();}
    T.farkost(g,FX,st.y-st.cy+(st.luft||flyg?0:Math.sin(t*30)*1.2),st.rot+(st.snurr>0?-(st.snurr-1):0),st.sq,t,st);
    T.fram&&T.fram(g,c0,st.cy,t,h);
    if(jag){let a=T.plats[0],b=null;for(const q of T.plats)if(q.k2){if(q.x<=st.x+150)a=q;else if(!b)b=q;}if(a.k2){const e=b?clamp((st.x+150-a.x)/(b.x-a.x),0,1):0,X=b?lerp(a.k2[0],b.k2[0],e):a.k2[0],Y=b?lerp(a.k2[1],b.k2[1],e):a.k2[1];jag.setAttribute('transform',`translate(${X} ${Y}) scale(${1+Math.sin(t*5)*.12})`);}}
    if(!st.klar&&st.x>T.len)slut();
  });
  ctx.tur=st;
}});

/* ---- Vespan genom Italien, norr till söder ---- */
const VESPA=E(110,214,80,7,INK,'opacity="0"')+`<g transform="translate(24 -8) scale(.42)">${G.miniFnurr(P('M80 190 Q84 84 200 82 Q316 84 320 190 Q200 148 80 190Z','#fff')+R(76,172,248,18,'#F25C54',9)+G.KLADER.halsduk,{skratt:1})}</g>`+
  C(50,192,24,INK)+C(50,192,11,'#CFD6EA')+C(186,192,24,INK)+C(186,192,11,'#CFD6EA')+P('M14 176 Q10 130 52 128 H92 Q104 164 134 168 L160 168 Q166 120 158 92 L172 86 Q188 128 184 172 Q176 182 164 182 H88 Q80 158 52 160 Q28 162 22 182Z','#6BD3C0')+P('M160 176 Q164 158 186 158 Q208 160 212 184 L200 180 Q196 172 186 172 Q174 172 172 184Z','#4DB8A5')+R(44,118,56,14,'#8A5A46',7)+L('M158 92 L142 80','#CFD6EA',8)+C(174,98,9,'#FFF3C4')+C(18,148,6,'#F25C54');
const VENEDIG=R(118,14,26,150,'#E8926B',2)+P('M114 40 L131 2 L148 40Z','#7CCBB5')+R(122,48,18,16,'#FFE3A6',2)+R(4,92,100,72,'#FFE9CF',4)+[14,38,62,86].map(x=>P(`M${x-6} 164 V132 q8 -16 16 0 V164Z`,'#C98F6B')).join('')+[24,54,84].map(x=>C(x,92,16,'#CFE3F5')+C(x,74,3,'#FFC526')).join('')+R(0,164,220,14,'#6EC3FF')+P('M150 150 Q152 166 176 168 H206 Q222 164 222 140 Q214 154 202 154 H166 Q156 154 150 150Z',INK)+R(180,126,6,28,'#F25C54',2)+C(183,118,8,'#FFD9B8')+E(183,111,14,4,'#FFE08A');
const VESUV='<g transform="translate(0 22)">'+P('M6 100 L48 26 Q60 20 74 26 L120 100Z','#8C7BA8')+P('M48 26 Q60 20 74 26 L82 40 L72 36 L64 48 L56 36 L42 38Z','#FF8A5C')+P(fluff(62,10,20,11,9),'#EDE7FA')+P(fluff(80,-4,12,8,8),'#fff')+'</g>';
const SICIL=R(44,56,10,42,'#A9713E',3)+P(fluff(48,40,34,28,12),'#4FBF75')+[[32,34],[52,24],[66,40],[44,50],[26,48],[58,56]].map(([x,y])=>C(x,y,6.5,'#FF9A3D')).join('');
G.VESPABILD=`<g transform="translate(2 6) scale(.42)">${VESPA}</g>`;G.VESPASTOR=VESPA;
G.TUR.vespa=ctx=>{const hus=['#F7B28A','#FFD98A','#F59A8C','#FFE3B5'].map(c=>G.sprite(150,220,R(8,40,134,180,c,4)+P('M0 44 L75 8 L150 44Z','#D9715A')+[[28,64],[92,64],[28,128],[92,128]].map(([x,y])=>R(x,y,32,42,'#8FC6E8',4)+R(x-9,y,9,42,'#4FA56C',2)+R(x+32,y,9,42,'#4FA56C',2)).join(''),1.6)),cyp=G.sprite(60,200,R(26,150,8,50,'#8A5A46')+E(30,90,22,88,'#4FA56C')+E(24,80,10,66,'#67BE82'),1.6),moln=G.sprite(140,84,P(fluff(70,42,58,26,11),'#fff')),ves=G.sprite(230,222,VESPA,2.2);
  const itP=G.landet('IT').p,kx=lo=>(lo-6.4)*17.5,ky=la=>(47.3-la)*23.5,d=itP.map(p=>{let x=0,y=0,s='';for(let i=0;i<p.length;i+=2){x+=p[i];y+=p[i+1];s+=(i?'L':'M')+kx(x/100).toFixed(1)+' '+ky(y/100).toFixed(1);}return s+'Z';}).join('');
  return{len:11200,fart:560,g:2300,hopp:900,slapp:330,ogon:560,till:G.itv==='torg'?'italien':'land',tillOpt:G.itv==='torg'?{fran:'vespa'}:{land:'IT'},lek:'IT.tur:vespa',intro:['Håll i dig! Tryck för att hoppa.','Vi åker från norra Italien ända ner till södra.'],slut:'Bravissimo! Nu har du åkt genom hela Italien!',farg:['#E8B878','#F2D3A0','#FFE9C9'],streck:'#fff',damm:'moln',dammC:'#FFE9C9',ikon:G.BILD.pizza,
    mark:x=>620+(Math.sin(x/330)*62+Math.sin(x/151+2)*20)*clamp((x-300)/700,0,1),
    karta:{w:235,h:270,r:17,svg:`<path d="${d}" fill="#8EDB8F" stroke="#fff" stroke-width="3" stroke-linejoin="round"/>`},
    plats:[{x:1500,n:'Venedig',sag:'Venedig! Här är gatorna av vatten, och man åker båt i stället för bil.',bild:VENEDIG,vw:226,vh:178,w:560,k2:[kx(12.3),ky(45.4)]},{x:3700,n:'Pisa',sag:'Det lutande tornet i Pisa! Marken var för mjuk, så tornet började luta.',bild:G.BILD.pizzator,w:430,k2:[kx(10.4),ky(43.7)]},{x:6000,n:'Rom',sag:'Colosseum i Rom! Här slogs gladiatorer för nästan två tusen år sedan.',bild:G.BILD.colosseum,w:520,k2:[kx(12.5),ky(41.9)]},{x:8300,n:'Neapel',sag:'Neapel! Här bakades den första pizza margherita. Berget är en vulkan och heter Vesuvius.',bild:VESUV,vw:126,vh:122,w:700,k2:[kx(14.3),ky(40.8)]},{x:10400,n:'Sicilien',sag:'Sicilien! En stor ö där det växer apelsiner.',bild:SICIL,w:400,k2:[kx(14.3),ky(37.6)]}],
    himmel(g,c,cy,t){g.fillStyle='#BDE6FF';g.fillRect(0,0,1194,834);g.fillStyle='#FFD23F';g.beginPath();g.arc(860,150,66,0,7);g.fill();for(let i=0;i<6;i++){const x=((i*330-c*.12+t*6)%1700+1700)%1700-200;moln.rita(g,x,90+(i%3)*70,1+(i%2)*.5);}
      g.fillStyle='#C5E8CF';g.beginPath();g.moveTo(0,834);for(let x=0;x<=1240;x+=24)g.lineTo(x,470-cy*.25+Math.sin((x+c*.22)/210)*52);g.lineTo(1194,834);g.fill();g.fillStyle='#A9DDB2';g.beginPath();g.moveTo(0,834);for(let x=0;x<=1240;x+=24)g.lineTo(x,545-cy*.45+Math.sin((x+c*.42)/260+1)*40);g.lineTo(1194,834);g.fill();},
    mitt(g,c,cy,t,h){const n0=Math.floor((c-200)/310);for(let i=n0;i<n0+7;i++){const x=i*310+((i*73)%90);if(x<300||[1500,3700,6000,8300,10400].some(q=>Math.abs(q-x)<430))continue;const X=x-c,y=h(x)-cy+14;if(((i*7)%5+5)%5<2)cyp.rita(g,X,y,1.15,1.15,0,.5,1);else hus[((i%4)+4)%4].rita(g,X,y,1.05,1.05,0,.5,1);}},
    farkost(g,x,y,r,sq,t){ves.rita(g,x,y+4,1.02*(1+sq),1.02*(1-sq),r,.5,.97);}};};

/* ---- kana på Saturnus ringar ---- */
G.TUR.saturnus=ctx=>{const pulka=G.sprite(230,222,`<g transform="translate(24 -4) scale(.44)">${G.miniFnurr(G.KLADER.hjalm,{skratt:1,armar:1})}</g>`+P('M6 176 Q16 196 40 198 H190 Q222 194 224 164 Q214 178 196 178 H28 Q14 178 6 176Z','#F25C54')+R(30,196,160,8,'#fff',4),2.2),sat=G.sprite(200,200,G.PLANET.saturnus.svg,5),isb=['#E3F1FF','#F6DFAE','#D9C6F2'].map((c,i)=>G.sprite(60,50,P(i?'M8 14 L34 4 L56 20 L48 44 L16 46Z':'M6 20 L24 4 L52 10 L56 36 L30 46Z',c)+P('M24 4 L34 24 L56 20 L34 4Z','#fff','opacity=".6"'),2));
  const ST=Array.from({length:110},()=>[rnd(0,1194),rnd(0,834),rnd(1,3.2),rnd(0,6)]);
  return{len:10200,fart:640,g:1500,hopp:760,slapp:260,ogon:520,till:'rymd',tillOpt:{fran:'saturnus'},ikon:G.RAKETIKON,intro:['Vi landar på Saturnus ringar!','Ringarna är gjorda av is och sten. Håll i dig, tryck för att hoppa!'],slut:'Vilken åktur! Du fick en sten från Saturnus.',farg:['#C9A66B','#F3DDAA','#FFF6DC'],damm:'stjarna',dammC:'#DDF1FF',spar:['#6EC3FF','#B79CFF','#FF8FC7'],
    fardig(){G.S.sten.saturnus=1;G.save();},mark:x=>560+(Math.sin(x/360)*118+Math.sin(x/170+1)*26)*clamp((x-300)/800,0,1),
    plats:[{x:2600,n:'Saturnus ringar',sag:'Bitarna i ringen kan vara små som sandkorn eller stora som hus.',bild:P('M8 60 L30 20 L72 12 L94 46 L80 88 L28 92Z','#E3F1FF')+P('M30 20 L52 52 L94 46 L72 12Z','#fff')+P('M52 52 L28 92 L80 88 L94 46Z','#C6DDF3')+G.og(42,58,6)+G.og(62,58,6)+G.le(52,66,7),w:330},{x:6300,n:'Många månar',sag:'Saturnus har flest månar av alla planeter. Fler än hundra!',bild:C(30,62,24,'#DCE0EC')+C(70,72,18,'#F6C48A')+C(58,30,16,'#BFE7E2')+[[30,62,1],[70,72,.8],[58,30,.7]].map(([x,y,s])=>`<g transform="translate(${x} ${y}) scale(${s})">${G.og(-7,-3,5)+G.og(7,-3,5)+G.le(0,5,5)}</g>`).join(''),w:360,dy:-150}],
    himmel(g,c,cy,t){g.fillStyle='#28285F';g.fillRect(0,0,1194,834);g.fillStyle='#fff';for(const s of ST){g.globalAlpha=.55+.45*Math.sin(t*1.7+s[3]);g.beginPath();g.arc(((s[0]-c*.03)%1194+1194)%1194,s[1],s[2],0,7);g.fill();}g.globalAlpha=1;sat.rita(g,840,330-cy*.18,3.1,3.1);g.lineCap='butt';[['#8C7752',20,560],['#B89A66',26,600],['#D9B877',30,650]].forEach(([k,w,y],i)=>{g.strokeStyle=k;g.lineWidth=w;g.beginPath();for(let x=-20;x<=1220;x+=30)g.lineTo(x,y-cy*(.3+i*.12)+Math.sin((x+c*(.25+i*.15))/420)*40);g.stroke();});g.lineCap='round';},
    fram(g,c,cy,t,h){const n0=Math.floor((c-100)/150);for(let i=n0;i<n0+10;i++){const x=i*150+((i*47)%80);if(x<0)continue;isb[((i%3)+3)%3].rita(g,x-c,h(x)-cy+58+((i*31)%60),.8+((i*13)%5)*.14,null,((i*7)%6));}},
    farkost(g,x,y,r,sq,t){pulka.rita(g,x,y+4,1.02*(1+sq),1.02*(1-sq),r,.5,.92);}};};

/* ---- draken över Sundsvall ---- */
const hus3=(cs)=>cs.map((c,i)=>{const x=6+i*66;return R(x,46,60,114,c,3)+P(`M${x-4} 48 L${x+30} ${14-i%2*8} L${x+64} 48Z`,'#7C8F9C')+C(x+30,36,6,'#fff')+[62,92].map(y=>[8,24,40].map(q=>P(`M${x+q} ${y+20} V${y+4} q6 -8 12 0 V${y+20}Z`,'#fff')).join('')).join('')+P(`M${x+22} 160 V134 q8 -10 16 0 V160Z`,'#8A5A46')+R(x,122,60,4,'#fff',0,'opacity=".6"');}).join('');
G.STENHUS=hus3;
const DKROPP=P('M30 150 Q-6 120 6 88 Q18 112 52 118Z','#4DB56E')+P('M6 88 L-6 78 L10 74 L18 86Z','#FFC526')+P(fluff(130,140,92,48,16,.7),'#5CC97F')+E(136,158,68,28,'#FFF3C4')+L('M88 160 H184 M96 172 H176','#FFE08A',5)+E(88,184,17,11,'#3FA968')+E(172,186,17,11,'#3FA968')+P('M190 130 Q220 120 222 74 L262 82 Q262 140 208 164Z','#5CC97F')+[60,86,196].map((x,i)=>P(`M${x} ${[104,96,104][i]} l10 -20 l12 18z`,'#FFC526')).join('')+P('M226 40 L222 12 L240 32Z M258 36 L266 8 L272 34Z','#FFC526')+P(fluff(250,62,42,34,13,.7),'#5CC97F')+E(282,74,24,18,'#8EDB9F')+C(296,68,3,'#2F8F55')+C(284,66,3,'#2F8F55')+G.og(244,50,11)+G.og(266,48,11)+L('M270 82 Q284 92 298 82',INK,4)+G.kd(236,72,7);
G.TUR.drake=ctx=>{const kropp=G.sprite(320,210,`<g transform="translate(82 -34) scale(.34)">${G.miniFnurr(G.KLADER.pilot+G.KLADER.halsduk,{skratt:1,armar:1})}</g>`+DKROPP,2),vinge=G.sprite(150,150,P('M20 140 Q-6 50 60 4 Q58 32 88 26 Q84 54 116 54 Q106 80 138 92 Q100 146 20 140Z','#FFB347')+L('M26 136 L62 10 M26 136 L90 30 M26 136 L118 58','#F2952E',5),2),moln=G.sprite(140,84,P(fluff(70,42,58,26,11),'#fff')),gran=G.sprite(70,130,R(30,104,10,26,'#8A5A46')+P('M35 4 L62 50 H8Z M35 34 L66 84 H4Z M35 62 L70 112 H0Z','#4FA56C'),1.6);
  const BERG=c=>P('M0 100 Q40 14 104 20 Q170 24 220 100Z',c);
  return{lage:'flyg',len:9800,fart:470,glest:640,till:ctx.opt.till||'sverige',ikon:G.ICON.jord,intro:['Draken flyger! Håll fingret där du vill flyga.'],slut:'Vilken flygtur! Det där var Sundsvall uppifrån.',farg:['#7CCB8B','#93DDA0','#B4EDBC'],
    mark:x=>690+Math.sin(x/500)*16,
    plats:[{x:1500,n:'Stenstaden',sag:'Där nere är Stenstaden, mitt i Sundsvall. Alla husen är byggda av sten.',bild:hus3(['#F2A58A','#F7D08A','#D98C7A','#C9D3A8','#F0BFA0']),vw:340,vh:160,w:720,k:3.4},{x:3500,n:'Norra berget',sag:'Norra berget! Uppe på toppen står ett utkikstorn.',bild:'<g transform="translate(0 70)">'+R(98,-34,14,60,'#C98550')+R(88,-46,34,18,'#A9713E',3)+P('M84 -44 L105 -64 L126 -44Z','#F25C54')+BERG('#5CB878')+'</g>',vw:220,vh:170,w:760,k:4,dy:20},{x:5400,n:'Södra berget',sag:'Södra berget! Där åker man skidor på vintern.',bild:BERG('#6BC587')+P('M96 20 Q112 60 80 100 H124 Q136 56 118 21Z','#fff')+L('M120 24 L170 70','#8C95B8',3)+[130,146,160].map((x,i)=>R(x,34+i*14,7,8,['#F25C54','#FFC526','#6EC3FF'][i],2)).join(''),vw:220,vh:100,w:760,k:4,dy:20},{x:7300,n:'Sundsvallsbron',sag:'Sundsvallsbron! Den går rakt över havsviken.',bild:P('M0 70 Q160 26 320 70 V80 Q160 38 0 80Z','#CFD6EA')+[40,90,140,190,240,284].map(x=>R(x,58,10,60,'#A9B3CE',2)).join('')+R(110,37,18,9,'#F25C54',3)+R(180,38,16,8,'#FFC526',3),vw:320,vh:110,w:1080,k:3.6,dy:24,vatten:1},{x:9200,n:'Alnö',sag:'Där borta ligger Alnö. Och Fnurr vinkar till alla i Sundsvall!',bild:P('M0 100 Q50 40 110 52 Q180 40 220 100Z','#6BC587')+R(60,50,26,24,'#F25C54',2)+P('M54 52 L73 34 L92 52Z','#8A5A46')+R(69,60,9,14,'#fff')+R(130,54,20,20,'#FFD98A',2)+P('M125 55 L140 40 L155 55Z','#8A5A46'),vw:220,vh:100,w:640,k:4,dy:16}],
    himmel(g,c,cy,t){g.fillStyle='#BDE6FF';g.fillRect(0,0,1194,834);g.fillStyle='#FFD23F';g.beginPath();g.arc(930,130,62,0,7);g.fill();for(let i=0;i<8;i++){const x=((i*260-c*.18+t*8)%2100+2100)%2100-200;moln.rita(g,x,70+(i%4)*86,1+(i%3)*.4);}
      g.fillStyle='#CDEFD6';g.beginPath();g.moveTo(0,834);for(let x=0;x<=1240;x+=24)g.lineTo(x,560+Math.sin((x+c*.25)/300)*44);g.lineTo(1194,834);g.fill();},
    mitt(g,c,cy,t,h){const n0=Math.floor((c-200)/150);for(let i=n0;i<n0+11;i++){const x=i*150+((i*53)%90);if(x<100||[1500,3500,5400,7300,9200].some(q=>Math.abs(q-x)<470)||(x>6600&&x<8900))continue;gran.rita(g,x-c,h(x)-cy+14,1+((i*17)%5)*.12,null,0,.5,1);}},
    fram(g,c,cy,t){const a=6650-c,b=8850-c;if(a<1194&&b>0){g.fillStyle='#6EC3FF';g.beginPath();g.moveTo(a-60,834);g.quadraticCurveTo(a-20,716,a+60,708);for(let x=a+60;x<b-60;x+=40)g.quadraticCurveTo(x+20,700+Math.sin(x*.1+t*2)*4,x+40,708);g.quadraticCurveTo(b+20,716,b+60,834);g.fill();}},
    farkost(g,x,y,r,sq,t){const v=Math.sin(t*7.5)*.75;g.save();g.translate(x,y);g.rotate(r);vinge.rita(g,-18,2,.9,.9*(.35+.65*Math.cos(v*1.1)),-.55+v*.55,.14,.94);kropp.rita(g,0,0,.86,.86,0,.5,.62);vinge.rita(g,-40,14,1.05,1.05,-.75+v,.14,.94);g.restore();}};};
})();
