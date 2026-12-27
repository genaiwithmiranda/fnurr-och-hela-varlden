/* Rymdjakten: rulla fram till vännen. Reglerna finns i bana-motor.js, banorna i banor.js. Här ritas allt och här tas fingrarna emot. */
(function(){
const {R,C,E,P,L,fluff,svg,clamp,lerp,rnd,EASE}=G,INK=G.COL.ink,M=G.BANA,rep=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
const sl=n=>{const x=Math.sin(n*127.1+31.7)*43758.5;return x-Math.floor(x);};
const stj=(n,h)=>rep(n,i=>C((sl(i)*1194).toFixed(0),(sl(i+500)*(h||620)).toFixed(0),(1+sl(i+900)*2.6).toFixed(1),'#fff',`opacity="${(.35+sl(i+77)*.65).toFixed(2)}"`));
const kulle=(y,c,a,f)=>{let d=`M0 834 V${y}`;for(let i=0;i<6;i++)d+=` Q${i*199+100} ${y-a*(.4+sl(i+f)*1.2)} ${(i+1)*199} ${y+(sl(i+f+9)-.5)*a*.7}`;return P(d+' V834Z',c);};
const pl=(id,x,y,s,r)=>`<g transform="translate(${x} ${y}) rotate(${r||0}) scale(${s}) translate(-100 -100)">${G.PLANET[id].svg}</g>`;
/* hur varje planet ser ut */
const SE=G.BANSE={
manen:{mark:'#AEB8DA',topp:'#E8ECF9',flack:'#98A3CC',sten:['#7F89B4','#969FC6'],bak:()=>R(0,0,1194,834,'#2B2B63')+stj(120)+pl('jorden',930,250,1.05,-10)+kulle(640,'#3D3D80',90,1)+kulle(740,'#50509A',70,4)},
merkurius:{mark:'#9A7F73',topp:'#D3B9A6',flack:'#86695E',sten:['#6E5B58','#86706B'],bak:()=>R(0,0,1194,834,'#FFB66E')+R(0,0,1194,300,'#FFC27F')+kulle(600,'#F39A5E',90,2)+kulle(720,'#E28450',80,6),natt:()=>R(0,0,1194,834,'#232354')+stj(130)+kulle(600,'#33336E',90,2)+kulle(720,'#40407F',80,6)},
venus:{mark:'#B2603F',topp:'#F0A05E',flack:'#9C4F33',sten:['#7D4634','#965844'],bak:()=>R(0,0,1194,834,'#F9C774')+P('M0 90 Q200 40 420 96 T860 84 T1194 100 V190 Q900 150 640 200 T0 180Z','#FCDCA0')+P('M0 300 Q260 250 520 306 T1194 290 V372 Q800 340 500 390 T0 366Z','#FCDCA0','opacity=".8"')+kulle(640,'#EDA45C',90,3)+kulle(750,'#DB8A4C',70,8)},
mars:{mark:'#BD5238',topp:'#EE8B66',flack:'#A6432C',sten:['#7E3B2E','#994A3A'],bak:()=>R(0,0,1194,834,'#FBD0B2')+C(200,190,46,'#FFF1DC')+P('M560 640 L760 330 Q800 312 850 334 L1080 640Z','#EBA27F')+P('M760 330 Q800 350 850 334 L836 362 Q800 374 776 356Z','#D98560')+kulle(650,'#E6946F',70,5)+kulle(750,'#D97F5B',60,1)},
jupiter:{mark:'#C98052',topp:'#FFF0D6',flack:'#B66E43',moln:1,sten:['#8C5A3F','#A56D4E'],bak:()=>R(0,0,1194,834,'#FBE6C6')+[[70,60,'#F3D0A2'],[210,90,'#EDBF8C'],[380,50,'#F3D0A2'],[520,110,'#E8B27D'],[720,120,'#F0C594']].map(([y,h,c])=>P(`M0 ${y} Q300 ${y-26} 600 ${y} T1194 ${y} V${y+h} Q900 ${y+h+26} 600 ${y+h} T0 ${y+h}Z`,c)).join('')+E(880,430,190,92,'#E27A58','opacity=".55"')+E(880,430,120,54,'#F09A78','opacity=".7"')},
saturnus:{mark:'#C99F52',topp:'#F8E3A8',flack:'#B68B40',sten:['#7C6A9A','#9583B2'],bak:()=>R(0,0,1194,834,'#38316F')+stj(120)+'<g transform="rotate(-14 700 200)">'+[[900,190,34,'#D9B877'],[800,165,22,'#F3DDAA'],[1010,215,16,'#B79A6A']].map(([a,b,w,c])=>`<ellipse cx="700" cy="260" rx="${a}" ry="${b}" fill="none" stroke="${c}" stroke-width="${w}" opacity=".5"/>`).join('')+'</g>'+kulle(680,'#4C4389',70,3)+kulle(770,'#5B519B',50,7)},
uranus:{mark:'#3F9FA8',topp:'#A9ECEC',flack:'#348D96',sten:['#2D6C86','#3E839E'],bak:()=>R(0,0,1194,834,'#1E3D64')+stj(150,834)+`<g transform="rotate(82 597 417)" opacity=".35"><ellipse cx="597" cy="417" rx="620" ry="120" fill="none" stroke="#A5E5E8" stroke-width="10"/></g>`},
neptunus:{mark:'#24398F',topp:'#7FA8FF',flack:'#1C2E78',sten:['#8FA3D9','#A9BBE8'],bak:()=>R(0,0,1194,834,'#3F6FDE')+[[110,'#5583EC'],[290,'#4A79E6'],[470,'#5B8AF0'],[640,'#4775E2']].map(([y,c])=>P(`M0 ${y} Q220 ${y-46} 470 ${y+8} T1194 ${y-10} V${y+70} Q880 ${y+30} 560 ${y+84} T0 ${y+60}Z`,c)).join('')+[[160,220,150],[700,150,210],[860,420,140],[240,540,190]].map(([x,y,w])=>P(`M${x} ${y} q${w/2} -20 ${w} 4 q-${w/2} 16 -${w} -4Z`,'#fff','opacity=".5"')).join('')}
};
const ogar=(v,y)=>v?C(38,y,8,'#fff')+C(62,y,8,'#fff')+C(39,y+1,4.6,INK)+C(63,y+1,4.6,INK)+E(50,y+18,5,6,INK):L(`M31 ${y} q7 7 14 0 M55 ${y} q7 7 14 0`,INK,4)+L(`M44 ${y+16} h12`,INK,4);
const SP={
 sten:(v,o)=>G.sprite(100,100,P('M14 60 Q8 34 30 18 Q54 2 78 18 Q98 36 90 64 Q88 92 66 95 H34 Q14 92 14 60Z',SE[v].sten[0])+P('M22 50 Q20 32 36 22 Q54 12 72 22 Q60 26 48 30 Q30 38 22 50Z',SE[v].sten[1])+C(78,74,5,SE[v].sten[1])+C(24,76,4,SE[v].sten[1])+ogar(o,52),2),
 majs:()=>G.sprite(100,100,P('M50 8 C84 8 96 40 90 66 C86 86 72 95 50 95 C28 95 14 86 10 66 C4 40 16 8 50 8Z','#FFC526')+P('M50 8 C66 8 74 22 72 36 Q50 26 28 36 C26 22 34 8 50 8Z','#FFE9A8')+ogar(1,54)+E(24,66,6,4,'#FF8A6B')+E(76,66,6,4,'#FF8A6B'),2),
 pop:i=>G.sprite(100,100,[[30,34,24],[66,30,26],[26,66,24],[70,68,27],[48,50,26]].map(([x,y,r],j)=>C(x+(i?4:-2)*(j%2?1:-1),y,r+2,j===4?'#FFF9E8':'#FFF1CC')).join('')+C(40,42,8,'#FFD66E')+C(64,58,9,'#FFD66E')+C(44,72,6,'#FFE29A'),2),
 jarn:()=>G.sprite(100,100,R(5,5,90,91,'#7F8BA8',14)+R(12,12,76,77,'#A9B4CC',9)+[[20,20],[80,20],[20,81],[80,81]].map(q=>C(...q,5,'#66718E')).join('')+P('M36 62 V44 A14 14 0 0 1 64 44 V62 H55 V44 A5 5 0 0 0 45 44 V62Z','#66718E'),2),
 magnet:p=>G.sprite(120,120,R(44,0,32,22,'#5B5670',6)+P('M18 100 V58 A42 42 0 0 1 102 58 V100 H74 V58 A14 14 0 0 0 46 58 V100Z',p?'#F25C54':'#B98A96')+R(18,82,28,22,'#fff',3)+R(74,82,28,22,'#fff',3)+C(60,34,7,p?'#FFD23F':'#8E8AA5'),2),
 virvel:b=>G.sprite(120,120,C(60,60,54,b?'#7C5CE0':'#D9533B')+L('M60 60 q12 -14 24 0 q6 24 -22 30 q-38 2 -40 -32 q2 -42 42 -44 q46 4 46 48',b?'#C5B0FF':'#FFC29E',9)+C(60,60,10,b?'#3E2C8C':'#7E2A1E'),2),
 isb:()=>G.sprite(100,100,R(2,2,96,96,'#BDEBFF',16)+P('M14 60 L60 14 H80 L14 80Z','#fff','opacity=".75"')+P('M52 90 L90 52 V66 L66 90Z','#fff','opacity=".6"')+R(2,84,96,14,'#8FD3F5',7),2),
 solb:()=>G.sprite(100,100,R(2,2,96,96,'#FFD23F',16)+R(12,12,76,76,'#FFE88A',10)+C(50,50,16,'#FF9A3D')+L('M50 22v-4M50 82v-4M22 50h-4M82 50h-4M30 30l-3 -3M73 73l-3 -3M30 70l-3 3M73 27l-3 3','#FF9A3D',7),2),
 blad:()=>G.sprite(100,100,[0,90,180,270].map(a=>`<g transform="rotate(${a} 50 50)">${P('M50 50 Q36 26 50 8 Q72 14 50 50Z','#E8EEFF')}</g>`).join('')+C(50,50,9,'#FFD23F'),2),
 sol:()=>G.sprite(200,200,rep(12,i=>`<g transform="rotate(${i*30} 100 100)">${P('M88 24 L100 2 L112 24Z','#FFB02E')}</g>`)+C(100,100,72,'#FFC526')+C(100,100,60,'#FFD75E')+G.og(78,92,13)+G.og(122,92,13)+P('M80 114 Q100 142 120 114Z',INK)+E(60,112,10,7,'#FF8A6B')+E(140,112,10,7,'#FF8A6B'),2),
 natt:()=>G.sprite(200,200,C(100,104,70,'#7A83C9')+C(100,104,58,'#8F98DC')+L('M66 98 q12 12 24 0 M110 98 q12 12 24 0',INK,6)+E(100,126,7,8,INK)+P('M36 72 Q60 14 128 18 Q176 26 186 78 Q168 60 150 58 Q90 44 36 72Z','#4F5BB5')+C(186,82,12,'#fff')+R(34,62,120,18,'#fff',9,'transform="rotate(-8 94 70)"'),2)
};
function rutbana(g,x,y,w,h,r){const [a,b,c,d]=r;g.beginPath();g.moveTo(x+a,y);g.lineTo(x+w-b,y);b&&g.quadraticCurveTo(x+w,y,x+w,y+b);g.lineTo(x+w,y+h-c);c&&g.quadraticCurveTo(x+w,y+h,x+w-c,y+h);g.lineTo(x+d,y+h);d&&g.quadraticCurveTo(x,y+h,x,y+h-d);g.lineTo(x,y+a);a&&g.quadraticCurveTo(x,y,x+a,y);g.closePath();}
/* marken ritas en gång per bana */
function markduk(La,v,c,d,W,H,ox,oy){const cv=document.createElement('canvas');cv.width=W*d;cv.height=H*d;const g=cv.getContext('2d');g.setTransform(d,0,0,d,0,0);const se=SE[v],ura=v==='uranus',st=La.S4[0],w=La.w,h=La.h;
  const ut=(x,y)=>x<0||y<0||x>=w||y>=h,fyll=(x,y)=>ut(x,y)?(ura||y>=h||x<0||x>=w):M.HARD.has(st[y][x]);const a=ura?0:-1,b=ura?w-1:w,H1=ura?h-1:h,y0=ura?0:-2,rr=c*.24;
  const X=x=>ox+x*c,Y=y=>oy+y*c;
  for(let y=y0;y<=H1;y++)for(let x=a;x<=b;x++){if(!fyll(x,y))continue;const n=!fyll(x,y-1),s=!fyll(x,y+1),e=!fyll(x+1,y),o=!fyll(x-1,y);g.fillStyle=se.mark;rutbana(g,X(x)-(o?0:.6),Y(y)-(n?0:.6),c+(o?0:.6)+(e?0:.6),c+(n?0:.6)+(s?0:.6),[n&&o?rr:0,n&&e?rr:0,s&&e?rr:0,s&&o?rr:0]);g.fill();}
  for(let y=y0;y<=H1;y++)for(let x=a;x<=b;x++){if(!fyll(x,y))continue;const k=x*17+y*31+La.fro;g.fillStyle=se.flack;if(sl(k)<.5){g.beginPath();g.ellipse(X(x)+c*(.3+sl(k+3)*.4),Y(y)+c*(.5+sl(k+5)*.26),c*(.07+sl(k+7)*.08),c*(.05+sl(k+7)*.05),0,0,7);g.fill();}if(sl(k+11)<.35){g.beginPath();g.arc(X(x)+c*(.2+sl(k+13)*.6),Y(y)+c*(.4+sl(k+17)*.45),c*.045,0,7);g.fill();}}
  if(ura){/* ljus kant runt om i stället för gräs på toppen */
    g.strokeStyle=se.topp;g.lineWidth=c*.12;g.lineCap='round';for(let y=0;y<h;y++)for(let x=0;x<w;x++){if(!fyll(x,y))continue;const i=c*.06;const q=[[0,-1,0,i,c,i],[0,1,0,c-i,c,c-i],[-1,0,i,0,i,c],[1,0,c-i,0,c-i,c]];for(const [dx,dy,x1,y1,x2,y2] of q)if(!fyll(x+dx,y+dy)){const f=rr*.6;g.beginPath();g.moveTo(X(x)+x1+(dy?f*(fyll(x-1,y)&&!fyll(x-1,y+dy)?0:1):0),Y(y)+y1+(dx?f*(fyll(x,y-1)&&!fyll(x+dx,y-1)?0:1):0));g.lineTo(X(x)+x2-(dy?f*(fyll(x+1,y)&&!fyll(x+1,y+dy)?0:1):0),Y(y)+y2-(dx?f*(fyll(x,y+1)&&!fyll(x+dx,y+1)?0:1):0));g.stroke();}}
    return cv;}
  for(let y=y0;y<=H1;y++)for(let x=a;x<=b;x++){if(!fyll(x,y)||fyll(x,y-1)||y<0)continue;const o=!fyll(x-1,y),e=!fyll(x+1,y),is=!ut(x,y)&&st[y][x]==='=',t=c*(is?.34:.2);
    if(se.moln&&!is){g.fillStyle=se.topp;for(let i=0;i<4;i++){g.beginPath();g.arc(X(x)+c*(.14+i*.24),Y(y)+c*.1,c*(.15+sl(x*5+i+y)*.05),0,7);g.fill();}continue;}
    g.fillStyle=is?'#9FE4FB':se.topp;rutbana(g,X(x)-(o?0:.6),Y(y),c+(o?0:.6)+(e?0:.6),t,[o?rr:0,e?rr:0,e?t*.5:0,o?t*.5:0]);g.fill();if(is){g.fillStyle='#fff';g.globalAlpha=.8;rutbana(g,X(x)+c*.1,Y(y)+c*.07,c*.42,c*.06,[3,3,3,3]);g.fill();rutbana(g,X(x)+c*.62,Y(y)+c*.16,c*.22,c*.05,[2,2,2,2]);g.fill();g.globalAlpha=1;}
    else for(let i=0;i<2;i++){g.beginPath();g.ellipse(X(x)+c*(.28+i*.44),Y(y)+t,c*(.12+sl(x*3+i*7+y)*.06),c*(.05+sl(x+i*3+y*5)*.07),0,0,7);g.fill();}}
  return cv;}
G.markduk=markduk;

const INTRO={manen:'På månen är man jättelätt. Därför hoppar man jättehögt!',merkurius:'På Merkurius är dagen stekhet och natten iskall. Tryck på solen!',venus:'Venus är den hetaste planeten. Så hett att majsen poppar! Tryck på den.',mars:'Mars är röd av rostigt järn. Tryck på magneten!',jupiter:'På Jupiter finns en storm som är större än hela jorden. Rulla in i virveln!',saturnus:'Saturnus ringar är gjorda av is. Oj, vad halt!',uranus:'Uranus har vält och ligger på sidan. Tryck på pilen, så välter allt!',neptunus:'På Neptunus blåser det mest av alla planeter. Rulla in i vinden!'};
const PILV=h=>`<g transform="${h?'':'translate(100 0) scale(-1 1)'}">${L('M24 66 A32 32 0 1 1 74 70','#fff',12)+P('M88 56 L74 84 L56 60Z','#fff')}</g>`;
G.banbest=v=>v==='manen'?'månen':G.PLANET[v].n;

G.game('bana',{music:'lek',back:'jakt',start(ctx){
  const S=G.S,snd=G.snd,v=G.KNYTT[ctx.opt.v]?ctx.opt.v:'manen',D=G.duk(ctx,1),g=D.g,se=SE[v],ura=v==='uranus',BA=G.BANOR[v],VAN=S.vanner=S.vanner||{};S.jaktplats=v;G.save();
  const forst=()=>{const i=BA.findIndex((_,i)=>!VAN[v+i]);return i<0?0:i;};
  let n=ctx.opt.n!=null?ctx.opt.n:forst(),La,s,his=[],ko=[],an=null,mark,c,ox,oy,VI={},vs,upptagen=false,klart=false,fing=null,mal=null,rot=0,vr=0,vila=0,fallN=0,dagK=1,blad=0,hoppK=0,hoppV=0,glad=0,oppen=0,rorT=-9,slid=0,snap=null,gate={g:1,h:1},plat={p:0,q:0},tipsN=0,vag=null,vagK='',fastT=0,fastSagt=false,van={x:0,y:0,s:1,fri:false,min:''},fest=null,magK=0,mxV=0,dun=0,saK=0;
  const bakS=G.sprite(1194,834,se.bak(),1.4),nattS=se.natt?G.sprite(1194,834,se.natt(),1.4):null;
  const bild={st:[SP.sten(v,0),SP.sten(v,1)],ma:SP.majs(),po:[SP.pop(0),SP.pop(1)],ja:SP.jarn(),mag:[SP.magnet(0),SP.magnet(1)],a:SP.virvel(0),b:SP.virvel(1),n:SP.isb(),d:SP.solb(),bl:SP.blad(),sol:SP.sol(),na:SP.natt()};
  const rid=S.rullare||'fnurr',rul={'':G.rullsprite(rid,''),glad:G.rullsprite(rid,'glad'),pratar:G.rullsprite(rid,'pratar')};let vanS={};const festS=[];
  const X=x=>ox+(x+.5)*c,Y=y=>oy+(y+.5)*c,ruta=p=>[Math.floor((p.x-ox)/c),Math.floor((p.y-oy)/c)];

  /* rad med de åtta vännerna, backa, Nova och vem som rullar */
  const rad=document.createElement('div');rad.className='panel vanrad';ctx.root.appendChild(rad);const KN=BA.map((_,i)=>{const b=document.createElement('button');b.onclick=()=>{snd.tap();if(slid||i===n&&!klart)return;ladda(i,i>n?1:-1);};rad.appendChild(b);return b;});
  const ritaRad=()=>KN.forEach((b,i)=>{const har=VAN[v+i];b.className=(har?'har ':'')+(i===n?'nu':'');b.setAttribute('aria-label',har?G.KNYTT[v][i].n:'Bana '+(i+1));b.innerHTML=har?svg(120,120,G.knyttbild(v,i,'')):`<i>${i+1}</i>`;});
  const angra=G.bubble(L('M34 30 H58 A22 22 0 0 1 58 74 H36',INK,10)+P('M40 12 L16 30 L40 48Z',INK),'Backa',()=>{},'angra');ctx.root.appendChild(angra);
  let hallA=null;const bakat=()=>{if(slid||klart||!his.length)return false;ko=[];an=null;mal=null;const f=his.pop();s=f;vag=null;fastT=0;tipsN=0;angra.classList.remove('puls');const till=lage(s);an={typ:'bak',t:0,T:.16,fran:{},till};for(const i in till)an.fran[i]=VI[i]?[VI[i].x,VI[i].y]:till[i];for(const i in VI)if(!till[i])delete VI[i];for(const i in till)VI[i]=VI[i]||{x:till[i][0],y:till[i][1],s:1};vs=s;upptagen=true;snd.up();return true;};
  angra.onclick=null;angra.addEventListener('pointerdown',e=>{G.audio();if(!bakat())snd.no();let t=0;hallA&&hallA();hallA=ctx.loop(dt=>{t+=dt;if(t>.34&&!upptagen){t=.2;bakat();}});});['pointerup','pointercancel','pointerleave'].forEach(q=>angra.addEventListener(q,()=>{hallA&&hallA();hallA=null;}));angra.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' ')bakat();});
  const novaB=G.bubble(`<g transform="translate(4 -6) scale(.6)">${G.NOVA('')}</g>`,'Fråga Nova',()=>fragaNova(),'novab');ctx.root.appendChild(novaB);
  const vemB=G.bubble(`<g transform="translate(5 6) scale(.75)">${G.rullbild(rid,'')}</g>`,'Byt vem som rullar',()=>G.open('skepp',{fran:{v,n}}),'vemb');ctx.root.appendChild(vemB);
  const VK=[];if(ura)[['VL',0,'Vält åt vänster'],['VR',1,'Vält åt höger']].forEach(([a,h,t])=>{const b=document.createElement('button');b.className='vridk '+(h?'hoger':'vanster');b.setAttribute('aria-label',t);b.innerHTML=svg(100,100,PILV(h));b.onclick=()=>{if(!upptagen&&!klart&&!slid)gor(a);};ctx.root.appendChild(b);VK.push(b);});

  const lage=q=>{const u={f:q.f.slice()};q.o.forEach((e,i)=>{if(e)u[i]=[e[1],e[2]];});return u;};
  function ladda(i,hall){if(hall){snap=document.createElement('canvas');snap.width=D.c.width;snap.height=D.c.height;snap.getContext('2d').drawImage(D.c,0,0);slid=hall;ctx.tween(620,k=>{slid=hall*(1-k)||0;},'mjuk').then(()=>{slid=0;snap=null;});snd.whoosh();}
    n=i;const B=Object.assign({v},BA[n]);La=M.las(B);La.fro=n*7+3;s=M.lugna(La,M.kopia(La.start),{});vs=s;his=[];ko=[];an=null;upptagen=false;klart=false;fing=null;mal=null;rot=vr=0;tipsN=0;vag=null;fastT=0;fastSagt=false;fest=null;ctx.root.classList.remove('bankalas');const eb=ctx.root.querySelector('.endbar');eb&&eb.remove();dagK=s.dag;mxV=s.mx;magK=0;
    c=ura?92:100;ox=(1194-La.w*c)/2;oy=ura?834-La.h*c-38:834-La.h*c-14;
    mark=ura?markduk(La,v,c,D.d,La.w*c,La.h*c,0,0):markduk(La,v,c,D.d,1194,834,ox,oy);
    VI={};const u=lage(s);for(const k in u)VI[k]={x:u[k][0],y:u[k][1],s:1};VI.f.y-=.001;
    {const q=La.G4[0];van={x:q[0],y:q[1],s:1,fri:false,min:'',hem:0};}vanS={'':G.rullsprite(v+n,''),glad:G.rullsprite(v+n,'glad'),pratar:G.rullsprite(v+n,'pratar')};
    /* rullaren trillar in uppifrån */
    if(!ura){const y1=VI.f.y;VI.f.y=y1-4;ctx.later(hall?380:120,()=>{upptagen=true;ctx.tween(420,k=>{if(VI.f)VI.f.y=lerp(y1-4,y1,k);},'in').then(()=>{hoppV=2.4;snd.drop();upptagen=false;});});}
    angra.classList.remove('puls');ritaRad();gate={g:M.plattaNere(La,s,'p')?0:1,h:M.plattaNere(La,s,'q')?0:1};}

  async function borja(){await ctx.wait(700);if(!S.jaktsedd){S.jaktsedd=1;G.save();await ctx.saga('Åh nej! Mina vänner har tappat bort sig på planeterna. Rulla fram och hämta dem!',{ton:1.5});}
    S.trick=S.trick||{};if(!S.trick[v]||n===0){S.trick[v]=1;G.save();if(!klart)await ctx.saga(INTRO[v]);}}

  /* ---- göra saker ---- */
  function gor(a){const fr=[],t=M.gor(La,s,a,fr);if(!t||t.evig)return false;his.push(s);if(his.length>200)his.shift();s=t;ko=fr;upptagen=true;vag=null;vila=0;fastT=0;if(tipsN>0)tipsN--;
    if(a==='S'){s.dag?snd.ding():snd.freeze();}else if(a==='T'){G.tone(s.on?160:120,.3,{to:s.on?260:70,type:'triangle',v:.2});}else if(a[0]==='W'){snd.click();s.fp[+a.slice(1)]&&snd.whoosh();}else if(a[0]==='V')snd.whoosh();return true;}
  let stotT=0;const stot=d=>{if(ctx.t<stotT)return;stotT=ctx.t+.55;snd.thud();oppen=.4;ctx.tween(180,k=>{dun=Math.sin(k*3.14)*d*9;},'linj').then(()=>dun=0);};
  /* nästa bild i rörelsen */
  function nasta(){const q=ko.shift(),h=q.h;const fran={};for(const i in VI)fran[i]=[VI[i].x,VI[i].y];let till=lage(q.s),T,typ=h||'',tp=q.tp||[];
    if(h==='hopp'){while(ko.length&&ko[0].h==='hopp')till=lage(ko.shift().s);const k=fran.f[1]-till.f[1];T=v==='manen'?.36+k*.1:.24+k*.07;snd.boing();}
    else if(h==='rull'||h==='putt'||h==='mums'){T=.15;if(h==='putt'){snd.scrub();rorT=ctx.t;}if(h==='mums'){snd.crunch();const p=till.f;ctx.burst('smula',X(p[0]),Y(p[1]),12,{c:'#FFF1CC'});glad=.6;if(Math.random()<.5)G.babble('mm',{pitch:1.4});}if(h==='rull')G.tone(190+Math.random()*30,.05,{type:'triangle',v:.05});}
    else if(h==='sol')T=.3;else if(h==='vax'){T=.34;snd.freeze();}else if(h==='popp'){T=.14;snd.pop(Math.random()*6|0);for(const i in till)if(!fran[i]){ctx.burst('smula',X(till[i][0]),Y(till[i][1]),7,{c:'#FFF1CC'});}ctx.shake(4);}
    else if(h==='kran')T=.12;else if(h==='vrid'){T=.55;typ='vrid';}else if(h)T=.12;
    else{const dy=till.f[1]-fran.f[1],dx=till.f[0]-fran.f[0];let ner=dy>0,upp=dy<0,sid=dx!==0&&!dy;for(const i in till)if(i!=='f'&&fran[i]){const a=till[i][1]-fran[i][1];if(a>0)ner=true;if(a<0)upp=true;if(!a&&till[i][0]!==fran[i][0])sid=true;}
      if(ner){fallN++;T=Math.max(.05,.13-fallN*.022);}else if(upp){T=.1;}else if(sid){T=v==='neptunus'?.085:.075;if(Math.random()<.5)G.noise(.07,{f:2600,q:2,v:.05});}else T=.05;if(!ner)fallN=0;typ=ner?'fall':upp?'upp':'glid';}
    if(tp.length){T=.42;snd.whoosh();}
    for(const i in fran)if(!till[i])delete VI[i];for(const i in till)if(!VI[i])VI[i]={x:till[i][0],y:till[i][1],s:.1};
    an={typ,t:0,T,fran,till,tp,r0:vs.r,r1:q.s.r};if(typ==='vrid')an.riktn=(q.s.r-vs.r+4)%4===1?1:-1;vs=q.s;}
  const tvilling=p=>{for(const k in La.vir){const a=La.vir[k];if(a.length!==2)continue;if(a[0][0]===p[0]&&a[0][1]===p[1])return a[1];if(a[1][0]===p[0]&&a[1][1]===p[1])return a[0];}return p;};
  function rorelse(dt){if(!an){if(!ko.length){if(upptagen&&!slid&&VI.f&&Math.abs(VI.f.y-s.f[1])<.01){upptagen=false;if(fallN>1){hoppV=Math.min(3.4,1+fallN*.5);snd.drop();ctx.burst('moln',X(s.f[0]),Y(s.f[1])+c*.4,5,{size:.5,speed:.6,c:se.topp});}fallN=0;if(s.klar)vinst();}return;}nasta();}
    an.t+=dt;const k=clamp(an.t/an.T,0,1),A=an;
    if(A.typ!=='vrid')for(const i in A.till){const V=VI[i],b=A.till[i],a=A.fran[i]||b;if(!V)continue;const x0=V.x;
      if(A.tp&&A.tp.includes(i==='f'?'f':+i)){const m=tvilling(b);if(k<.5){V.x=lerp(a[0],m[0],k*2);V.y=lerp(a[1],m[1],k*2);V.s=1-k*2*.95;}else{V.x=b[0];V.y=b[1];V.s=(k-.5)*2;}if(i==='f')rot+=dt*16;continue;}
      if(A.typ==='hopp'&&i==='f'){const e=k;V.x=lerp(a[0],b[0],EASE.mjuk(clamp((e-.25)/.75,0,1)));const top=b[1]-.45;V.y=e<.6?lerp(a[1],top,EASE.ut(e/.6)):lerp(top,b[1],Math.pow((e-.6)/.4,2));}
      else{const e=A.typ==='vax'||A.typ==='bak'?EASE.ut(k):k;V.x=lerp(a[0],b[0],e);V.y=lerp(a[1],b[1],e);}
      V.s=Math.min(1,(V.s==null?1:V.s)+dt*8);if(i==='f'&&A.typ!=='bak'&&A.typ!=='kran')rot+=(V.x-x0)*2.17;}
    if(k>=1){for(const i in A.till)if(VI[i]){VI[i].x=A.till[i][0];VI[i].y=A.till[i][1];VI[i].s=1;}if(A.typ==='vrid')ctx.shake(5);const rest=an.t-an.T;an=null;if(ko.length&&rest>0)rorelse(Math.min(rest,.02));}}

  /* ---- vännen är hittad ---- */
  async function vinst(){if(klart)return;klart=true;mal=null;const ny=!VAN[v+n],k=G.KNYTT[v][n],nn=n;VAN[v+n]=1;G.save();glad=9;van.min='glad';van.fri=true;const p={x:X(s.f[0]),y:Y(s.f[1])};snd.pop(6);ctx.burst('bubbla',p.x,p.y,16);ctx.burst('stjarna',p.x,p.y,14);snd.yay();ctx.burst('konfetti',p.x,p.y-40,30);
    van.x=s.f[0];van.y=s.f[1];const x0=van.x,y0=van.y;ctx.tween(520,q=>{van.x=lerp(x0,x0+(x0>La.w/2?-1.05:1.05),q);van.y=y0-Math.sin(q*3.14)*1.5-q*.35;},'linj');hoppV=4;van.namn=k.n;
    const tal=ctx.saga(ny?`Hej! Jag heter ${k.n}!`:`${k.n}!`,{ton:k.ton});await Promise.race([tal,ctx.wait(ny?2300:1100)]);await ctx.wait(ny?250:50);if(n!==nn)return;
    /* flyger upp till sin plats i raden */
    van.namn='';const b=KN[n],m={x:b.offsetLeft+rad.offsetLeft+b.offsetWidth/2,y:b.offsetTop+rad.offsetTop+b.offsetHeight/2},a={x:X(van.x),y:Y(van.y)};snd.up();await ctx.tween(420,q=>{van.px=lerp(a.x,m.x,q);van.py=lerp(a.y,m.y,q)-Math.sin(q*3.14)*60;van.s=1-q*.45;},'mjuk');if(n!==nn)return;van.hem=1;snd.note(n);ritaRad();b.classList.add('plopp');ctx.burst('stjarna',m.x,m.y,8);
    const kvar=BA.map((_,i)=>i).filter(i=>!VAN[v+i]);await ctx.wait(200);if(n!==nn)return;
    if(n<7&&(kvar.length||true)&&!(ny&&!kvar.length))ladda(n+1,1);else if(kvar.length)ladda(kvar[0],-1);else kalas();}
  /* alla åtta är hemma */
  function kalas(){if(!festS.length)BA.forEach((_,i)=>festS.push(G.rullsprite(v+i,'glad')));fest={t:0};ctx.root.classList.add('bankalas');snd.yay();for(let i=0;i<6;i++)ctx.later(i*260,()=>ctx.burst('konfetti',rnd(150,1044),rnd(200,420),24));const alla=G.JAKT.every(p=>G.antalVanner(p)===8);ctx.saga(alla?'Du har hittat alla mina vänner i hela rymden! Tack, tack, tack!':`Alla åtta från ${G.banbest(v)} är hemma. Kalas!`,{ton:1.5});
    const nn=n;ctx.later(1500,()=>{if(!fest||n!==nn)return;const nx=G.JAKT[(G.JAKT.indexOf(v)+1)%8],o=G.JAKT.find(p=>G.antalVanner(p)<8)||nx,mot=G.antalVanner(nx)<8?nx:o,b=document.createElement('div');b.className='endbar';b.innerHTML=`<button class="end skp" aria-label="Rymdskeppet">${G.SKEPPIK()}</button><button class="end go" aria-label="Till ${G.PLANET[mot].n}">${svg(200,200,mot==='saturnus'?G.SATURNUS():G.PLANET[mot].svg)}</button>`;ctx.root.appendChild(b);b.children[0].onclick=()=>{snd.tap();G.open('skepp');};b.children[1].onclick=()=>{snd.tap();G.open('jakt',{till:mot});};snd.twinkle();});}

  /* ---- Nova hjälper till: räknar ut nästa drag från just det här läget ---- */
  const losning=()=>{const k=M.nyckel(s);if(vag&&vagK===k)return vag;vagK=k;const r=M.los(La,s,{max:22000});vag=r.vag||(r.avbrott?'vet ej':'fast');return vag;};
  function fragaNova(){if(klart||slid)return;const w=losning();ctx.touched=false;if(w==='fast'){tipsN=1;ctx.saga('Oj, här tog det stopp. Tryck på pilen, så backar vi!',{ton:1.5});angra.classList.add('puls');}else if(Array.isArray(w)){tipsN=3;ctx.saga(['Titta på handen!','Så här kan man göra!','Prova det här!'][his.length%3],{ton:1.5});}else ctx.saga('Hmm, prova att backa lite!',{ton:1.5});}
  const mitt=el=>({x:el.offsetLeft+el.offsetWidth/2,y:el.offsetTop+el.offsetHeight/2});
  ctx.hint(()=>{if(klart||slid||upptagen||ctx.t<1.6)return null;if(!(tipsN>0||(n===0&&(!VAN[v+0]||his.length===0))))return null;const w=losning();if(w==='fast')return mitt(angra);if(!Array.isArray(w)||!w.length)return null;const a=w[0],p={x:X(s.f[0]),y:Y(s.f[1])};
    if(a==='S')return{x:SOLX,y:SOLY};if(a==='T')return{x:X(s.mx),y:oy+c*.5};if(a==='ML'||a==='MR'){let k=0;while(w[k]===a)k++;return{from:{x:X(s.mx),y:oy+c*.5},to:{x:X(s.mx+(a==='ML'?-k:k)),y:oy+c*.5}};}
    if(a[0]==='P'){const e=s.o[+a.slice(1)];return{x:X(e[1]),y:Y(e[2])};}if(a[0]==='W'){const q=La.fl[+a.slice(1)];return{x:X(q.x),y:Y(q.y)};}if(a[0]==='V')return mitt(VK[a==='VR'?1:0]);
    const d=a.slice(-1);if(a.length===2)return{from:p,to:{x:p.x+(d==='L'?-c:c),y:p.y-c}};let k=0,t=s;while(k<w.length&&w[k]===d&&k<8){const q=M.gor(La,t,d);if(!q)break;t=q;k++;if(t.klar)break;}return{from:p,to:{x:p.x+(d==='L'?-1:1)*Math.max(1,Math.min(k,5))*c,y:p.y}};});

  /* ---- fingrarna ---- */
  const SOLX=235,SOLY=222;
  ctx.onDown(p=>{if(klart||slid)return;vila=0;const [rx,ry]=ruta(p);const q={x:p.x,y:p.y,t0:ctx.t,m:0,id:p.id};
    if(La.vaxlar&&Math.hypot(p.x-SOLX,p.y-SOLY)<104){q.vad='sol';if(!upptagen){gor('S');saK=1;}fing=null;return;}
    if(La.rals&&Math.abs(p.x-X(s.mx))<74&&p.y<oy+c*1.02){q.vad='magnet';fing=q;return;}
    for(let i=0;i<La.fl.length;i++){const f=La.fl[i];if(f.knapp&&Math.abs(p.x-X(f.x))<c*.62&&Math.abs(p.y-Y(f.y))<c*.72){q.vad='W'+i;fing=q;return;}}
    s.o.forEach((e,i)=>{if(e&&e[0]==='K'&&Math.abs(p.x-X(e[1]))<c*.56&&Math.abs(p.y-Y(e[2]))<c*.56)q.vad='P'+i;});
    if(!q.vad&&Math.hypot(p.x-X(s.f[0]),p.y-Y(s.f[1]))<c*.5)q.vad='jag';
    const gg=La.G4[s.r];if(!q.vad&&rx===gg[0]&&ry===gg[1]){van.min='pratar';ctx.later(900,()=>{if(van.min==='pratar')van.min='';});G.voice([[620,900,.1,'i'],[800,1000,.12,'i']],{v:.25,pitch:G.KNYTT[v][n].ton});}
    fing=q;mal=null;});
  ctx.onMove((p,r)=>{if(!r||!fing||fing.id!==p.id)return;fing.m+=Math.hypot(p.x-fing.x,p.y-fing.y);fing.x=p.x;fing.y=p.y;});
  ctx.onUp((p,r)=>{const q=fing;if(!q||q.id!==p.id)return;fing=null;const kort=ctx.t-q.t0<.38&&q.m<22;if(klart||slid)return;
    if(q.vad==='magnet'){if(q.m<18){vanta(()=>{gor('T');});}return;}
    if(q.vad&&q.vad[0]==='W'){vanta(()=>gor(q.vad));return;}
    if(!kort)return;if(q.vad&&q.vad[0]==='P'){vanta(()=>gor(q.vad));return;}if(q.vad==='jag'){hoppV=3;glad=.7;G.babble(['haha','hej','yay'][Math.random()*3|0],{pitch:G.rullnamn(rid).ton});return;}
    mal={x:p.x,y:p.y,n:0};});
  /* ett tryck som kommer mitt i en rörelse väntar tills den är klar */
  let vantar=null;const vanta=f=>{if(!upptagen)f();else vantar=f;};
  const tang=e=>{if(G.cur!==ctx){removeEventListener('keydown',tang);return;}if(upptagen||klart||slid||!s)return;const a={ArrowLeft:e.shiftKey?'UL':'L',ArrowRight:e.shiftKey?'UR':'R'}[e.key];if(a)gor(a);else if(e.key==='ArrowUp'||e.key===' '){e.preventDefault();if(La.vaxlar)gor('S');else if(La.rals)gor('T');else if(ura)gor('VR');}else if(e.key==='Backspace')bakat();};addEventListener('keydown',tang);
  function styr(){if(upptagen||klart||slid)return;if(vantar){const f=vantar;vantar=null;f();return;}
    if(fing&&fing.vad==='magnet'){if(fing.m<18)return;const d=Math.round((fing.x-ox)/c-.5)-s.mx;if(d)gor(d<0?'ML':'MR')||stot(0);return;}
    let m=null;if(fing&&!(fing.vad&&fing.vad[0]==='W')&&(ctx.t-fing.t0>.2||fing.m>18))m={x:fing.x,y:fing.y,hall:true};else if(!fing&&mal)m=mal;if(!m)return;
    const fx=X(s.f[0]),fy=Y(s.f[1]),dx=m.x-fx;if(Math.abs(dx)<c*.55){if(!m.hall)mal=null;return;}const d=dx>0?'R':'L',D1=dx>0?1:-1,upp=m.y<fy-c*.55;if(m.hall&&fing.d&&(fing.d!==d||fing.hopp)&&Math.hypot(fing.x-fing.lx,fing.y-fing.ly)<34)return;if(!m.hall&&m.d&&m.d!==d){mal=null;return;}
    if(!m.hall){const e=M.vem(s,s.f[0]+D1,s.f[1]);if(e!=null&&m.n>0&&!upp){mal=null;return;}m.n++;if(m.n>14){mal=null;return;}}
    const o=m.hall?fing:m;o.d=d;o.lx=m.x;o.ly=m.y;o.hopp=false;if(!gor((upp?'U':'')+d)){if(!m.hall)mal=null;stot(D1);}else if(ko.some(q=>q.tp&&q.tp.includes('f')))o.hopp=true;}

  /* ---- varje bildruta ---- */
  ctx.loop((dt,t)=>{if(!La)return;if(!slid||Math.abs(slid)<.5){rorelse(dt);styr();}
    vila+=dt;glad=Math.max(0,glad-dt);oppen=Math.max(0,oppen-dt);saK=Math.max(0,saK-dt*2.4);
    if(!upptagen){const m=Math.round(rot/6.28319)*6.28319;vr+=((m-rot)*90-vr*13)*dt;rot+=vr*dt;}else vr=0;
    hoppV-=16*dt;hoppK+=hoppV*dt;if(hoppK<0){hoppK=0;hoppV=hoppV<-1.6?-hoppV*.35:0;}
    dagK=lerp(dagK,vs.dag,1-Math.pow(.0008,dt));magK=lerp(magK,vs.on,1-Math.pow(.0001,dt));if(vs.mx>=0)mxV=lerp(mxV,vs.mx,1-Math.pow(1e-7,dt));blad+=dt;
    for(const k of ['g','h']){const m=M.plattaNere(La,vs,k==='g'?'p':'q')?0:1;if(Math.abs(gate[k]-m)>.9&&Math.abs(gate[k]-m)<=1&&gate['m'+k]!==m){gate['m'+k]===undefined||(m?snd.thud():snd.ding());gate['m'+k]=m;}gate[k]=lerp(gate[k],m,1-Math.pow(.002,dt));}
    /* sitter det fast? då guppar backa-knappen */
    if(!upptagen&&!klart&&!slid&&his.length){fastT+=dt;if(fastT>.6&&fastT<50){fastT=99;if(v!=='mars'){const r=vag&&vagK===M.nyckel(s)?{vag:vag!=='fast'}:M.los(La,s,{max:5000});if(!r.vag&&!r.avbrott){angra.classList.add('puls');if(!fastSagt){fastSagt=true;ctx.later(3500,()=>{if(!klart&&angra.classList.contains('puls'))ctx.saga('Hoppsan! Tryck på pilen, så backar vi.',{ton:1.5});});}}}}}
    if(fest)fest.t+=dt;rita(t);});

  function rita(t){g.save();g.setTransform(D.d,0,0,D.d,0,0);
    bakS.rita(g,597,417,1,1);if(nattS&&dagK<.99){g.globalAlpha=1-dagK;nattS.rita(g,597,417,1,1);g.globalAlpha=1;}
    if(slid&&snap){g.drawImage(snap,0,0,1194,834);/* gamla banan glider ut, bakgrunden följer med */g.save();const X0=slid*1194;g.beginPath();g.rect(X0>0?X0:0,0,1194-Math.abs(X0),834);g.clip();g.translate(X0,0);bakS.rita(g,597,417,1,1);if(nattS&&dagK<.99){g.globalAlpha=1-dagK;nattS.rita(g,597,417,1,1);g.globalAlpha=1;}spelplan(t);g.restore();}
    else if(fest)festbild(t);else spelplan(t);g.restore();}
  function festbild(t){g.fillStyle=se.mark;g.fillRect(0,640,1194,200);g.fillStyle=se.topp;g.fillRect(0,640,1194,26);for(let i=0;i<8;i++){const h=Math.abs(Math.sin(t*4.4+i*.7))*90,q=Math.min(1,fest.t*2-i*.12);if(q>0)festS[i].rita(g,130+i*133,590-h,1.02*q,1.02*q*(1-(h<8?.12:0)),Math.sin(t*4.4+i)*.12);}rul.glad.rita(g,597,420-Math.abs(Math.sin(t*3.6))*120,1.5,1.5,Math.sin(t*3.6)*.25);}
  function spelplan(t){let vinkel=0,ax=0;const mx=ox+La.w*c/2,my=oy+La.h*c/2;
    if(ura){vinkel=vs.r*Math.PI/2;if(an&&an.typ==='vrid'){const k=EASE.mjuk(clamp(an.t/an.T,0,1));vinkel=an.r0*Math.PI/2+an.riktn*k*Math.PI/2;ax=an.riktn*k*Math.PI/2;}
      const w=La.w*c;g.save();g.translate(mx,my);g.rotate(vinkel);g.fillStyle='#8CD3DA';rutbana(g,-w/2-20,-w/2-20,w+40,w+40,[46,46,46,46]);g.fill();g.fillStyle='#16304F';rutbana(g,-w/2-4,-w/2-4,w+8,w+8,[30,30,30,30]);g.fill();[[-1,-1],[1,-1],[1,1],[-1,1]].forEach(([a,b])=>{g.fillStyle='#5FB9C9';g.beginPath();g.arc(a*(w/2+4),b*(w/2+4),13,0,7);g.fill();});g.drawImage(mark,-w/2,-w/2,w,w);g.translate(-mx,-my);rutor(t);g.restore();}
    else{if(La.vaxlar){const sk=1+saK*.16+Math.sin(t*2)*.02;(vs.dag?bild.sol:bild.na).rita(g,SOLX,SOLY+Math.sin(t*1.3)*5,sk*.95,null,vs.dag?t*.12%6.283*0:Math.sin(t)*.05);}g.drawImage(mark,0,0,1194,834);rutor(t);}
    const vrd=(x,y)=>{const a=X(x),b=Y(y);if(!ax)return[a,b];const p=a-mx,q=b-my,C1=Math.cos(ax),S1=Math.sin(ax);return[mx+p*C1-q*S1,my+p*S1+q*C1];};
    const e1=c/104;
    /* vännen i sin bubbla */
    if(!van.fri){const q=La.G4[0];let [x,y]=[X(q[0]),Y(q[1])];if(vinkel){const p=x-mx,r=y-my;x=mx+p*Math.cos(vinkel)-r*Math.sin(vinkel);y=my+p*Math.sin(vinkel)+r*Math.cos(vinkel);}y+=Math.sin(t*2.4)*4;const h=Math.sin(t*6)*.1;vanS[van.min||''].rita(g,x,y+2,e1*.76,e1*.76,h);g.fillStyle='rgba(255,255,255,.2)';g.beginPath();g.arc(x,y,c*.5,0,7);g.fill();g.strokeStyle='rgba(255,255,255,.75)';g.lineWidth=3;g.beginPath();g.arc(x,y,c*.49,0,7);g.stroke();g.strokeStyle='#fff';g.lineWidth=6;g.beginPath();g.arc(x,y,c*.38,-2.5,-1.8);g.stroke();}
    /* sakerna */
    vs.o.forEach((o,i)=>{const V=VI[i];if(!o||!V)return;const [x,y]=vrd(V.x,V.y),k=c/100*(V.s==null?1:V.s);const h=o[0];
      if(h==='O')bild.st[(ctx.t-rorT<.8&&Math.abs(V.x-VI.f.x)<2.1)?1:0].rita(g,x,y+2,k,k);
      else if(h==='J')bild.ja.rita(g,x,y+1,k,k);
      else if(h==='K'){const w=Math.sin(t*9+i)*(Math.sin(t*.9+i*2)>.4?.07:.015);bild.ma.rita(g,x,y+3,k*(1+w),k*(1-w),w*.8);if(Math.sin(t*2+i)>.93)ctx.burst('moln',x,y-30,1,{size:.3,speed:.4});}
      else bild.po[i%2].rita(g,x,y,k*1.09,k*1.09);});
    /* den som rullar */
    {const V=VI.f,[x,y]=vrd(V.x,V.y),sq=hoppK>0?0:clamp(-hoppV*.02,0,.12),k=e1*(V.s==null?1:V.s),mi=glad>0?'glad':(oppen>0||an&&(an.typ==='fall'||an.typ==='upp'||an.typ==='glid'))?'pratar':'';const Yy=y+2-hoppK*c*.25;if(!(an&&an.tp&&an.tp.includes('f'))&&!ura){g.fillStyle='rgba(61,53,83,.16)';}rul[mi].rita(g,x+dun,Yy,k*(1+sq),k*(1-sq+(upptagen?0:Math.sin(t*2.4)*.012)),rot);}
    if(La.rals)magneten(t);
    if(van.fri&&!van.hem){const x=van.px||X(van.x),y=van.py||Y(van.y);vanS.glad.rita(g,x,y,e1*van.s,null,van.px?0:Math.sin(t*9)*.14);if(van.namn){g.font='700 58px "Sour Gummy"';g.textAlign='center';const yy=Math.max(170,y-c*.8),xx=clamp((x+X(s.f[0]))/2,190,1004);g.lineWidth=0;g.fillStyle=INK;const w=g.measureText(van.namn).width+56;rutbana(g,xx-w/2,yy-52,w,74,[37,37,37,37]);g.fillStyle='#fff';g.fill();g.fillStyle=INK;g.fillText(van.namn,xx,yy+4);}}}
  /* rutor som ändrar sig: is, solbroar, portar, plattor, virvlar och fläktar */
  function rutor(t){const st=La.S4[0],b0=ura&&vs.r;for(let y=0;y<La.h;y++)for(let x=0;x<La.w;x++){const q=st[y][x];if(q==='.'||q==='#'||q==='=')continue;const px=X(x),py=Y(y),k=c/100;
      if(q==='n'||q==='d'){const a=q==='d'?dagK:1-dagK;g.strokeStyle=q==='d'?'rgba(255,210,63,.9)':'rgba(190,236,255,.95)';g.lineWidth=4;g.setLineDash([3,11]);rutbana(g,px-c/2+7,py-c/2+7,c-14,c-14,[16,16,16,16]);g.globalAlpha=1-a*.9;g.stroke();g.globalAlpha=1;g.setLineDash([]);if(a>.03){const inne=M.vem(vs,x,y)!=null&&(q==='d')==!!vs.dag;g.globalAlpha=inne?.35:Math.min(1,a*1.4);bild[q].rita(g,px,py+(1-a)*c*.4,k,k*Math.max(.05,a));g.globalAlpha=1;}}
      else if(q==='p'||q==='q'){const ner=(()=>{let u=[x,y];if(ura)for(let i=0;i<vs.r;i++)u=[La.w-1-u[1],u[0]];return M.vem(vs,u[0],u[1])!=null;})(),f=q==='p'?['#FFC526','#E09A1E']:['#FF8FC7','#D9609B'];g.fillStyle='#5B5670';rutbana(g,px-c*.42,py+c*.4,c*.84,c*.1,[6,6,0,0]);g.fill();g.fillStyle=f[1];const h=ner?c*.05:c*.17;rutbana(g,px-c*.33,py+c*.41-h,c*.66,h,[10,10,0,0]);g.fill();g.fillStyle=f[0];rutbana(g,px-c*.33,py+c*.41-h,c*.66,h*.6,[10,10,4,4]);g.fill();}
      else if(q==='g'||q==='h'){const a=gate[q],f=q==='g'?['#FFC526','#E09A1E']:['#FF8FC7','#D9609B'];g.fillStyle=f[1];g.globalAlpha=.35;rutbana(g,px-c*.47,py-c/2,c*.94,c,[0,0,0,0]);g.globalAlpha=.18;g.fill();g.globalAlpha=1;if(a>.02){const h=c*a;for(let i=0;i<3;i++){g.fillStyle=f[0];rutbana(g,px-c*.36+i*c*.27,py-c/2,c*.18,h,[0,0,0,0]);g.fill();}g.fillStyle=f[1];rutbana(g,px-c*.44,py-c/2+h*.34,c*.88,c*.13*Math.min(1,a*2),[6,6,6,6]);g.fill();}}
      else if(La.vir[q]){const f=q==='b'?-1:1;g.globalAlpha=.3;bild[q].rita(g,px,py,k*.98,null,t*2.4*f);g.globalAlpha=1;bild[q].rita(g,px,py,k*(.8+Math.sin(t*3+x)*.03),null,t*4.2*f);}
      else if(M.FLAKT[q]){const i=La.fl.findIndex(f=>f.x===x&&f.y===y),F=La.fl[i],pa=vs.fp[i],vv=Math.atan2(F.d[1],F.d[0]);g.fillStyle='#4F5673';rutbana(g,px-c*.46,py-c*.46,c*.92,c*.92,[18,18,18,18]);g.fill();g.fillStyle='#39405C';g.beginPath();g.arc(px,py,c*.38,0,7);g.fill();g.save();g.translate(px,py);g.rotate(vv);g.fillStyle=F.knapp?(pa?'#5CC97F':'#F25C54'):'#6EC3FF';rutbana(g,c*.38,-c*.28,c*.12,c*.56,[4,4,4,4]);g.fill();g.restore();bild.bl.rita(g,px,py,k*.72,null,pa?blad*15:Math.sin(t)*.1+.4);if(F.knapp){g.fillStyle='#fff';g.beginPath();g.arc(px,py,c*.13,0,7);g.fill();g.fillStyle=pa?'#5CC97F':'#F25C54';g.beginPath();g.arc(px,py,c*.095,0,7);g.fill();}
        if(pa){let xx=x+F.d[0],yy=y+F.d[1],len=0;while(!M.fast(La,vs,xx,yy)){const e=M.vem(vs,xx,yy);if(e!=null&&e!=='f')break;len++;xx+=F.d[0];yy+=F.d[1];}if(len){g.lineWidth=5;g.lineCap='round';for(let j=0;j<len*3;j++){const u=((sl(j+i*50)+t*(1.5+sl(j+9)*.7)*(2.4/len))%1),o=(sl(j+i*9+20)-.5)*c*.78,pos=c*.5+u*len*c,l=c*.26;g.strokeStyle=`rgba(255,255,255,${(.75*Math.sin(u*3.14)).toFixed(2)})`;g.beginPath();if(F.d[1]){g.moveTo(px+o,py-pos);g.lineTo(px+o,py-Math.min(len*c+c*.5,pos+l));}else{g.moveTo(px+F.d[0]*pos,py+o);g.lineTo(px+F.d[0]*Math.min(len*c+c*.5,pos+l),py+o);}g.stroke();}}}}}}
  function magneten(t){const y=oy+c*.1;g.fillStyle='#5B5670';rutbana(g,ox-20,y-9,La.w*c+40,18,[9,9,9,9]);g.fill();g.fillStyle='#7A7596';for(let i=0;i<=La.w;i++){g.beginPath();g.arc(ox+i*c,y,4,0,7);g.fill();}const x=X(mxV);g.fillStyle='#3D3553';rutbana(g,x-34,y-14,68,28,[12,12,12,12]);g.fill();
    if(magK>.05){g.strokeStyle='#FFD23F';g.lineWidth=5;for(let i=0;i<3;i++){const u=(t*1.6+i/3)%1;g.globalAlpha=magK*(1-u)*.9;g.beginPath();g.arc(x,oy+c*.86+u*c*.7,c*(.2+u*.22),.5,2.64);g.stroke();}g.globalAlpha=1;}
    bild.mag[vs.on?1:0].rita(g,x,oy+c*.55,c/120*.98,null,Math.sin(t*2)*.03);}

  ladda(n,0);borja();
  ctx.bana={get s(){return s;},get L(){return La;},get n(){return n;},get upptagen(){return upptagen||!!slid;},get klart(){return klart;},losning,gor,ladda,X,Y,get fest(){return fest;},SOLX,SOLY,VI:()=>VI,mitt:()=>({angra:mitt(angra),nova:mitt(novaB),vl:VK[0]&&mitt(VK[0]),vr:VK[1]&&mitt(VK[1])})};
}});
})();
