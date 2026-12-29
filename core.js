/* Fnurr och hela världen – motorn från Fnurrs äventyr, med röster på flera språk och egen sparfil.
   window.G: scener, saker man drar, tryckytor, partiklar, ljud, handen som visar, sparat läge.
   Allt som rör sig drivs av spelets egen klocka (ctx.loop/later), så ett test kan spola fram med G.step(ms). */
(function(){
const W=1194,H=834,INK='#3D3553';
const $=id=>document.getElementById(id);
const stage=$('stage'),fxc=$('fx'),fx=fxc.getContext('2d');
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),lerp=(a,b,t)=>a+(b-a)*t,rnd=(a,b)=>a+Math.random()*(b-a),pick=a=>a[Math.floor(Math.random()*a.length)];
const dist=(a,b,c,d)=>Math.hypot(a-c,b-d);
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---- ritverktyg (platta former, inga konturer) ---- */
const R=(x,y,w,h,f,rx,x2)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx||0}" fill="${f}" ${x2||''}/>`;
const C=(cx,cy,r,f,x2)=>`<circle cx="${cx}" cy="${cy}" r="${r}" fill="${f}" ${x2||''}/>`;
const E=(cx,cy,rx,ry,f,x2)=>`<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${f}" ${x2||''}/>`;
const P=(d,f,x2)=>`<path d="${d}" fill="${f}" ${x2||''}/>`;
const L=(d,s,w,x2)=>`<path d="${d}" fill="none" stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${x2||''}/>`;
const svg=(w,h,b)=>`<svg viewBox="0 0 ${w} ${h}" width="100%" height="100%" aria-hidden="true" style="overflow:visible;display:block">${b}</svg>`;
/* fluffig kontur av bågar */
function fluff(cx,cy,rx,ry,n,k){let d='',px,py;for(let i=0;i<=n;i++){const a=-Math.PI/2+i/n*Math.PI*2,x=cx+Math.cos(a)*rx,y=cy+Math.sin(a)*ry;if(!i)d=`M${x.toFixed(1)} ${y.toFixed(1)}`;else{const r=Math.hypot(x-px,y-py)*(k||.62);d+=`A${r.toFixed(1)} ${r.toFixed(1)} 0 0 1 ${x.toFixed(1)} ${y.toFixed(1)}`;}px=x;py=y;}return d+'Z';}
const COL={ink:INK,soft:'#6B6385',sky:'#BDE6FF',skyd:'#8FD0F7',grass:'#9BE3A8',grassd:'#8ED99C',leaf:'#3FBF6F',leafd:'#22A85A',hill:'#CDEFD6',sun:'#FFD23F',gold:'#F5A623',coral:'#FF8A6B',red:'#F25C54',redd:'#D9433A',pink:'#FF8FC7',lilac:'#B79CFF',lilacd:'#9C7FF0',blue:'#2F7FE0',blul:'#6EC3FF',mint:'#8EE3C8',paper:'#FFFFFF',cream:'#FFF6EE',sand:'#FFE7C2',road:'#CFC8E8',floor:'#EDE7FA',wood:'#D9A871',woodd:'#B98A50',brown:'#8A5A3C',grey:'#9AA0B5'};

/* ---- sparat läge: bara på enheten, inga personuppgifter ---- */
const KEY='fnurr.varlden.v1',ny=()=>({n:{},seen:{},snd:true,mus:true,hem:null,land:{},sten:{},ord:{},post:0,plats:null,vanner:{},rullare:'fnurr'});
let S=ny();
try{const s=JSON.parse(localStorage.getItem(KEY)||'null');if(s)S=Object.assign(S,s);}catch(e){}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S));}catch(e){}};
const wipe=()=>{try{localStorage.removeItem(KEY);}catch(e){}S=ny();G.S=S;};

/* ---- skala ---- */
let scale=1;
function fit(){const w=$('wrap');scale=Math.min(w.clientWidth/W,w.clientHeight/H);stage.style.transform=`translate(-50%,-50%) scale(${scale})`;const d=Math.min(2,(window.devicePixelRatio||1)*Math.max(.6,scale));fxc.width=W*d;fxc.height=H*d;fx.setTransform(d,0,0,d,0,0);}
addEventListener('resize',fit);
const pt=e=>{const r=stage.getBoundingClientRect();return{x:(e.clientX-r.left)/r.width*W,y:(e.clientY-r.top)/r.height*H,id:e.pointerId};};

/* ================= LJUD ================= */
let ac=null,master=null,musG=null,voiceBusy=0;
function audio(){if(!ac){try{ac=new(window.AudioContext||window.webkitAudioContext)();master=ac.createDynamicsCompressor();const g=ac.createGain();g.gain.value=.9;master.connect(g);g.connect(ac.destination);musG=ac.createGain();musG.gain.value=.5;musG.connect(master);}catch(e){return null;}}if(ac.state==='suspended')ac.resume();return ac;}
function tone(f,d,o){o=o||{};if(!S.snd||!ac)return;const t=ac.currentTime+(o.at||0),os=ac.createOscillator(),g=ac.createGain();os.type=o.type||'sine';os.frequency.setValueAtTime(f,t);if(o.to)os.frequency.exponentialRampToValueAtTime(Math.max(20,o.to),t+d);const v=o.v||.15;g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(v,t+(o.a||.008));g.gain.exponentialRampToValueAtTime(.0001,t+d);os.connect(g);g.connect(o.out||master);os.start(t);os.stop(t+d+.05);}
let nbuf=null;
function noise(d,o){o=o||{};if(!S.snd||!ac)return;if(!nbuf){nbuf=ac.createBuffer(1,ac.sampleRate*2,ac.sampleRate);const a=nbuf.getChannelData(0);for(let i=0;i<a.length;i++)a[i]=Math.random()*2-1;}const t=ac.currentTime+(o.at||0),s=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain();s.buffer=nbuf;s.loop=true;f.type=o.type||'bandpass';f.Q.value=o.q||.8;f.frequency.setValueAtTime(o.f||1200,t);if(o.to)f.frequency.exponentialRampToValueAtTime(o.to,t+d);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(o.v||.15,t+(o.a||.01));g.gain.exponentialRampToValueAtTime(.0001,t+d);s.connect(f);f.connect(g);g.connect(master);s.start(t,Math.random());s.stop(t+d+.05);}
/* femtonsskala: allt barnet gör låter rätt ihop, och en serie klättrar uppåt */
const PENTA=[523.25,587.33,659.25,783.99,880,1046.5,1174.66,1318.5,1567.98,1760,2093];
const note=i=>PENTA[clamp(i,0,PENTA.length-1)];
const snd={
  tap(){tone(620,.07,{type:'triangle',to:760,v:.12});},
  pop(i){tone(380+(i||0)*40,.11,{to:900+(i||0)*60,v:.2});},
  up(){tone(300,.12,{to:560,v:.12,type:'triangle'});},
  drop(){tone(260,.12,{to:120,v:.2});},
  boing(){tone(180,.34,{to:420,v:.18,type:'triangle'});tone(420,.2,{to:200,v:.1,at:.12,type:'triangle'});},
  note(i){tone(note(i),.35,{type:'triangle',v:.16});tone(note(i)*2,.2,{v:.05});},
  ding(){tone(1046,.5,{v:.14});tone(1568,.6,{v:.1,at:.07});},
  yay(){[0,2,3,5,7].forEach((n,i)=>tone(note(n),.32,{type:'triangle',v:.15,at:i*.08}));[5,7,8].forEach(n=>tone(note(n),.8,{type:'triangle',v:.07,at:.45}));},
  no(){tone(240,.16,{to:180,type:'triangle',v:.13});tone(200,.2,{to:140,type:'triangle',v:.12,at:.15});},
  splash(){noise(.4,{f:900,to:300,v:.3});tone(500,.2,{to:160,v:.1});},
  water(){noise(.18,{f:1600,q:.5,v:.05});},
  bubble(){tone(rnd(400,900),.07,{to:rnd(1000,1800),v:.07});},
  scrub(){noise(.09,{f:rnd(2600,3800),q:1.5,v:.07});},
  squeak(){tone(900,.1,{to:1500,v:.07,type:'triangle'});},
  whoosh(){noise(.35,{f:300,to:2200,q:1,v:.16});},
  poof(){noise(.3,{f:900,to:200,v:.25});tone(160,.2,{to:80,v:.15});},
  crunch(){for(let i=0;i<3;i++)noise(.07,{f:rnd(1200,2400),q:2,v:.22,at:i*.09});},
  munch(){noise(.09,{f:700,q:2,v:.2});tone(170,.08,{to:120,v:.12});},
  zap(){tone(1400,.2,{to:200,type:'square',v:.05});},
  honk(){[0,.17].forEach(a=>{tone(392,.14,{type:'square',v:.06,at:a});tone(494,.14,{type:'square',v:.06,at:a});});},
  brake(){noise(.4,{f:2600,to:1400,q:6,v:.12});},
  click(){tone(1800,.04,{type:'square',v:.05});},
  thud(){tone(120,.2,{to:55,v:.35});},
  freeze(){[2093,2637,3136].forEach((f,i)=>tone(f,.3,{v:.06,at:i*.06}));},
  twinkle(){for(let i=0;i<5;i++)tone(note(4+i),.25,{v:.06,at:i*.05});},
  fart(){if(!S.snd||!ac)return;for(let i=0;i<9;i++)tone(rnd(70,110),.06,{type:'sawtooth',v:.13,at:i*.045});}
};
/* Fnurrs röst: påhittat bubbelspråk med vokaler. Inget tal och ingen inspelning, så den fungerar på alla språk. */
const VOW={a:[800,1250],o:[480,850],u:[340,700],i:[320,2300],e:[480,1900],m:[280,900]};
function voice(seq,o){o=o||{};if(!S.snd||!ac)return;let t=ac.currentTime+.01;const p=o.pitch||1;seq.forEach(([f0,f1,d,v])=>{if(!f0){t+=d;return;}const os=ac.createOscillator(),g=ac.createGain(),lf=ac.createOscillator(),lg=ac.createGain();os.type='sawtooth';os.frequency.setValueAtTime(f0*p,t);os.frequency.linearRampToValueAtTime(f1*p,t+d);lf.frequency.value=6.5;lg.gain.value=f0*.025;lf.connect(lg);lg.connect(os.frequency);const F=VOW[v||'a'];F.forEach((ff,i)=>{const b=ac.createBiquadFilter();b.type='bandpass';b.frequency.value=ff*1.25;b.Q.value=i?9:6;os.connect(b);b.connect(g);});g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(o.v||.5,t+.03);g.gain.setValueAtTime(o.v||.5,t+d*.6);g.gain.exponentialRampToValueAtTime(.0001,t+d);g.connect(master);os.start(t);lf.start(t);os.stop(t+d+.03);lf.stop(t+d+.03);t+=d;});}
const SAY={hej:[[300,420,.14,'e'],[420,360,.2,'i']],yay:[[340,560,.16,'i'],[600,700,.34,'a']],haha:[[480,430,.1,'a'],[0,0,.04],[520,460,.1,'a'],[0,0,.04],[560,480,.1,'i'],[0,0,.04],[600,500,.16,'i']],oj:[[360,620,.13,'o'],[620,380,.18,'i']],nej:[[380,300,.16,'e'],[300,220,.26,'a']],mm:[[260,330,.22,'m'],[330,280,.3,'m']],bla:[[300,180,.12,'e'],[260,130,.5,'a']],hmm:[[240,260,.35,'m'],[270,340,.18,'m']],fraga:[[300,320,.12,'o'],[330,350,.1,'a'],[340,560,.24,'i']],aah:[[420,360,.6,'a']],grat:[[520,440,.3,'u'],[0,0,.06],[480,400,.3,'u'],[0,0,.06],[460,340,.4,'u']],arg:[[180,240,.18,'o'],[240,300,.2,'e'],[300,170,.32,'o']],skrik:[[600,900,.5,'i']],brr:[[330,310,.06,'u'],[0,0,.03],[340,310,.06,'u'],[0,0,.03],[330,310,.06,'u'],[0,0,.03],[340,310,.06,'u'],[0,0,.03],[330,300,.1,'u']],gasp:[[260,520,.42,'a'],[480,240,.4,'o']],hick:[[380,760,.07,'i']],burp:[[120,80,.35,'o']],lala:[[392,392,.18,'a'],[494,494,.18,'a'],[587,587,.18,'a'],[494,494,.3,'a']],aj:[[640,420,.2,'a'],[420,360,.12,'i']],tack:[[320,380,.12,'a'],[480,460,.1,'i'],[560,520,.22,'a']],phu:[[360,190,.55,'u']],stopp:[[420,440,.12,'o'],[380,200,.2,'o']]};
function babble(k,o){voice(SAY[k]||SAY.hej,o);}
/* berättarrösten: enhetens egen svenska röst. Bara röster som ligger på enheten, så inget skickas ut på nätet */
let rost=null,sagt=null,talT=0;
function valjRost(){try{const v=speechSynthesis.getVoices().filter(v=>/^sv/i.test(v.lang)&&v.localService);rost=v.find(q=>/premium|enhanced|förbättrad/i.test(q.name))||v.find(q=>/alva|klara/i.test(q.name))||v[0]||null;}catch(e){}}
if('speechSynthesis' in window){valjRost();try{speechSynthesis.addEventListener('voiceschanged',valjRost);}catch(e){}}
/* röster på andra språk, också bara sådana som finns på enheten. De roliga robotrösterna väljs sist */
const BRA=/alice|federica|emma|luca|thomas|amélie|audrey|mónica|monica|paulina|anna|samantha|daniel|kyoko|ting|maged|majed|milena|luciana|joana|melina|yelda|lekha|yuna|satu|nora|sara|xander|zosia|kanya|linh|damayanti|lesya|carmit|zuzana|tünde|mariska|ioana|laura|lana|daria|montse/i,ROBOT=/eddy|flo|grandma|grandpa|reed|rocko|sandy|shelley|albert|bad news|bahh|bells|boing|bubbles|cellos|good news|jester|organ|superstar|trinoids|whisper|zarvox|wobble|fred|junior|kathy|ralph/i;
function rostFor(l){if(!l||l==='sv')return rost;try{const k=l.toLowerCase().split('-')[0],v=speechSynthesis.getVoices().filter(v=>v.localService&&v.lang.toLowerCase().replace('_','-').split('-')[0]===k);return v.find(q=>BRA.test(q.name)&&!ROBOT.test(q.name))||v.find(q=>!ROBOT.test(q.name))||v[0]||null;}catch(e){return null;}}
function tystna(){try{if('speechSynthesis' in window)speechSynthesis.cancel();}catch(e){}if(musG&&ac)musG.gain.setTargetAtTime(.5,ac.currentTime,.3);}
/* tala(text,{ton,fart}) ger ett objekt där .klar blir true när rösten är färdig. .ms är ungefärlig längd */
function tala(t,o){o=o||{};const q={text:t,o,ms:450+t.length*66/(o.fart||1),klar:false,hors:false};sagt=q;if(G.ord)G.ord.push(t);const rr=rostFor(o.lang)||(o.lat?null:rost);if(!S.snd||!rr||G.manual)return q;
  try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(t);u.voice=rr;u.lang=rr.lang;u.rate=o.fart||.96;u.pitch=o.ton||1.05;q.hors=true;let borjat=false;const t0=performance.now();u.onstart=()=>{borjat=true;};/* tyst eller spärrad röst: vänta lika länge som meningen skulle ha tagit */const slut=()=>{if(!borjat&&performance.now()-t0<250&&sagt===q)q.hors=false;q.klar=true;if(sagt===q&&musG&&ac)musG.gain.setTargetAtTime(.5,ac.currentTime,.3);};u.onend=u.onerror=slut;if(musG&&ac)musG.gain.setTargetAtTime(.16,ac.currentTime,.1);speechSynthesis.speak(u);q.u=u;}catch(e){q.hors=false;}return q;}
/* musik: lugn slinga som slumpas inom skalan, ett tema per plats */
const MUS={stad:{b:100,r:[0,5,3,4],k:'triangle',s:0},hem:{b:84,r:[0,3,5,4],k:'sine',s:-5},lek:{b:118,r:[0,4,5,3],k:'triangle',s:2},natt:{b:58,r:[0,5,3,0],k:'sine',s:-7},lugn:{b:66,r:[0,3,0,4],k:'sine',s:-3},skog:{b:124,r:[0,3,4,0],k:'triangle',s:0},arg:{b:156,r:[1,1,5,5],k:'triangle',s:-9},arg2:{b:104,r:[1,5,1,5],k:'triangle',s:-6}};
const SC=[0,2,4,5,7,9,11];let musT=null,musN=null,beat=0,next=0,mel=4;
function music(n){if(n===musN)return;musN=n;clearInterval(musT);musT=null;if(!n||!MUS[n])return;const m=MUS[n];next=0;musT=setInterval(()=>{if(!ac||!S.mus||!S.snd||document.hidden)return;if(next<ac.currentTime)next=ac.currentTime+.06;while(next<ac.currentTime+.3){const s8=beat%32,ch=m.r[Math.floor(s8/8)],dur=30/m.b,hz=d=>261.63*Math.pow(2,(SC[((d%7)+7)%7]+12*Math.floor(d/7)+m.s)/12),at=next-ac.currentTime;
  if(s8%8===0){[0,2,4].forEach((x,i)=>tone(hz(ch+x)/2,dur*7.5,{v:.028,at:at+i*.02,a:.2,out:musG}));tone(hz(ch)/4,dur*3,{v:.07,at,type:'sine',out:musG});}
  if(s8%8===4)tone(hz(ch)/4,dur*2,{v:.05,at,out:musG});
  if(Math.random()<(s8%2?.3:.62)){mel=clamp(mel+pick([-2,-1,1,2,0]),0,9);const near=[0,2,4,7,9].map(x=>x+ch).sort((a,b)=>Math.abs(a-mel)-Math.abs(b-mel))[0];tone(hz(s8%2?mel:near),dur*1.9,{v:.05,at,type:m.k,out:musG});}
  beat++;next+=dur;}},80);}

/* ================= PARTIKLAR ================= */
let parts=[];
const CONF=['#FFD23F','#FF8FC7','#6EC3FF','#3FBF6F','#B79CFF','#FF8A6B'];
const DRAW={
  konfetti(c,p){c.fillStyle=p.c;c.rotate(p.a);c.scale(1,Math.cos(p.t*9+p.s));c.fillRect(-p.r,-p.r*.6,p.r*2,p.r*1.2);},
  stjarna(c,p){c.fillStyle=p.c||'#FFD23F';c.rotate(p.a);const r=p.r*p.k;c.beginPath();for(let i=0;i<8;i++){const q=i%2?r*.36:r;c.lineTo(Math.cos(i*Math.PI/4)*q,Math.sin(i*Math.PI/4)*q);}c.fill();},
  hjarta(c,p){const r=p.r*p.k/14;c.scale(r,r);c.fillStyle=p.c||'#FF8FC7';c.beginPath();c.moveTo(0,12);c.bezierCurveTo(-20,-2,-12,-16,0,-6);c.bezierCurveTo(12,-16,20,-2,0,12);c.fill();},
  bubbla(c,p){c.fillStyle='rgba(255,255,255,.55)';c.beginPath();c.arc(0,0,p.r*p.k,0,7);c.fill();c.fillStyle='rgba(255,255,255,.95)';c.beginPath();c.arc(-p.r*.35,-p.r*.35,p.r*.22,0,7);c.fill();},
  droppe(c,p){c.fillStyle=p.c||'#6EC3FF';c.beginPath();c.ellipse(0,0,p.r*.7,p.r,Math.atan2(p.vy,p.vx)+Math.PI/2,0,7);c.fill();},
  prick(c,p){c.fillStyle=p.c||'#FFFFFF';c.beginPath();c.arc(0,0,p.r*p.k,0,7);c.fill();},
  moln(c,p){c.globalAlpha*=.85;c.fillStyle=p.c||'#FFFFFF';const r=p.r*(1.4-p.k*.6);c.beginPath();c.arc(0,0,r,0,7);c.fill();},
  sno(c,p){c.fillStyle='#FFFFFF';c.beginPath();c.arc(0,0,p.r,0,7);c.fill();},
  smula(c,p){c.fillStyle=p.c||'#D9A871';c.rotate(p.a);c.fillRect(-p.r/2,-p.r/2,p.r,p.r*.8);},
  zz(c,p){c.fillStyle=p.c||'#7B6BB0';c.font=`700 ${p.r*2}px "Sour Gummy"`;c.fillText('z',0,0);},
  not(c,p){c.fillStyle=p.c||'#7B4DFF';c.scale(p.r/10,p.r/10);c.beginPath();c.ellipse(-4,8,6,4.6,-.4,0,7);c.fill();c.fillRect(.4,-14,2.6,22);c.fillRect(.4,-14,10,4);},
  ring(c,p){c.strokeStyle=p.c||'#FFFFFF';c.lineWidth=8*p.k;c.beginPath();c.arc(0,0,p.r*(1.2-p.k),0,7);c.stroke();}
};
const PRE={konfetti:{g:700,v:[300,760],r:[7,13],l:[1.4,2.4],up:1},stjarna:{g:60,v:[80,320],r:[10,24],l:[.5,1]},hjarta:{g:-140,v:[30,130],r:[14,24],l:[.9,1.6]},bubbla:{g:-90,v:[20,130],r:[6,24],l:[.9,2]},droppe:{g:1200,v:[180,520],r:[5,11],l:[.5,.9]},prick:{g:0,v:[60,260],r:[5,12],l:[.3,.7]},moln:{g:-50,v:[40,170],r:[16,36],l:[.4,.8]},sno:{g:40,v:[20,80],r:[3,8],l:[2,4]},smula:{g:1100,v:[120,360],r:[6,13],l:[.5,.9]},zz:{g:-60,v:[10,40],r:[14,24],l:[1.4,2]},not:{g:-80,v:[40,120],r:[10,15],l:[1,1.7]},ring:{g:0,v:[0,0],r:[60,60],l:[.45,.45]}};
function burst(kind,x,y,n,o){o=o||{};const q=PRE[kind];if(!q)return;if(calm)n=Math.ceil(n/3);for(let i=0;i<n&&parts.length<420;i++){const a=o.ang!=null?o.ang+rnd(-1,1)*(o.spread==null?.5:o.spread):q.up?-Math.PI/2+rnd(-1.1,1.1):rnd(0,6.28),v=rnd(q.v[0],q.v[1])*(o.speed||1),l=rnd(q.l[0],q.l[1])*(o.life||1);parts.push({kind,x:x+rnd(-1,1)*(o.w||0),y:y+rnd(-1,1)*(o.h||0),vx:Math.cos(a)*v,vy:Math.sin(a)*v,g:o.g==null?q.g:o.g,r:rnd(q.r[0],q.r[1])*(o.size||1),t:0,l,k:1,a:rnd(0,6.28),va:rnd(-6,6),s:rnd(0,6),c:o.colors?pick(o.colors):o.c||(kind==='konfetti'?pick(CONF):null)});}}
function drawFx(dt){fx.clearRect(0,0,W,H);parts=parts.filter(p=>(p.t+=dt)<p.l);for(const p of parts){p.vy+=p.g*dt;const dr=p.kind==='konfetti'?.985:.98;p.vx*=dr;if(p.kind!=='droppe'&&p.kind!=='smula')p.vy*=dr;p.x+=p.vx*dt;p.y+=p.vy*dt;p.a+=p.va*dt;p.k=1-p.t/p.l;fx.save();fx.translate(p.x,p.y);fx.globalAlpha=Math.min(1,p.k*2.5);DRAW[p.kind](fx,p);fx.restore();}}

/* ================= SCENER ================= */
const GAMES={};let cur=null,busy=false,lastTouch=0,clock=0;
function mkCtx(id,opt){
  const root=document.createElement('div');root.className='scene';root.dataset.id=id;
  const loops=[],timers=[],things=[],taps=[],ptr=new Map(),down=[],mv=[],upf=[];let hintFn=null,z=20,dead=false;
  const ctx={id,opt:opt||{},root,things,W,H,level:S.n[id]||0,won:false,t:0,
    bg(html){const d=document.createElement('div');d.className='bg';d.innerHTML=`<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" aria-hidden="true">${html}</svg>`;root.appendChild(d);return d.firstChild;},
    /* fri bit grafik: {html,x,y,w,h,z}. x,y = mitten */
    put(o){const d=document.createElement('div');d.className='put';d.style.cssText=`left:${o.x-o.w/2}px;top:${o.y-o.h/2}px;width:${o.w}px;height:${o.h}px;z-index:${o.z||1}`;d.innerHTML=o.raw?o.html:svg(o.vw||o.w,o.vh||o.h,o.html);root.appendChild(d);return d;},
    loop(f){loops.push(f);return()=>{const i=loops.indexOf(f);if(i>=0)loops.splice(i,1);};},
    later(ms,f){const t={at:ctx.t+ms/1000,f};timers.push(t);return()=>{const i=timers.indexOf(t);if(i>=0)timers.splice(i,1);};},
    every(ms,f){let off=false;const go=()=>{if(off||dead)return;f();ctx.later(ms,go);};ctx.later(ms,go);return()=>{off=true;};},
    wait:ms=>new Promise(r=>ctx.later(ms,r)),
    /* mjuk rörelse: tween(ms, k=>..., 'ut'|'in'|'studs'|'linj') */
    tween(ms,f,e){return new Promise(r=>{let t=0;const off=ctx.loop(dt=>{t+=dt*1000;const k=clamp(t/ms,0,1);f(EASE[e||'ut'](k),k);if(k>=1){off();r();}});});},
    thing(o){const t=mkThing(ctx,o);things.push(t);return t;},
    tap(x,y,w,h,fn,o){const t=Object.assign({x,y,w,h,fn,on:true},o||{});taps.push(t);return t;},
    onDown(f){down.push(f);},onMove(f){mv.push(f);},onUp(f){upf.push(f);},
    ptr,topZ:()=>++z,
    hint(f){hintFn=f;},get hintFn(){return hintFn;},
    /* säg en mening. Löftet blir klart när rösten är färdig, eller efter lika lång tid om ljudet är av */
    saga(t,o){const q=tala(t,o),t0=ctx.t;return new Promise(r=>{const off=ctx.loop(()=>{const d=(ctx.t-t0)*1000;if(q.hors?(q.klar&&d>250)||d>q.ms*2.2+1500:d>q.ms){off();r();}});});},
    win(o){winScene(ctx,o||{});},
    burst,shake(n){if(calm)return;let t=0;const off=ctx.loop(dt=>{t+=dt;const k=Math.max(0,1-t/.4)*(n||10);root.style.transform=`translate(${Math.sin(t*70)*k}px,${Math.cos(t*55)*k*.6}px)`;if(t>.4){root.style.transform='';off();}});},
    fnurr(o){const f=window.Fnurr.make(ctx,o||{});ctx.f=ctx.f||f;return f;},
    _tick(dt){ctx.t+=dt;for(let i=timers.length-1;i>=0;i--){}const due=timers.filter(t=>t.at<=ctx.t);due.forEach(t=>{const i=timers.indexOf(t);if(i>=0){timers.splice(i,1);t.f();}});loops.slice().forEach(f=>{if(!dead)f(dt,ctx.t);});for(const t of things.slice())t._tick(dt);},
    _down(p){
      let best=null,bd=1e9;for(const t of things){if(!t.grab||t.held||t.gone)continue;const hw=Math.max(t.w/2,55)+12,hh=Math.max(t.h/2,55)+12,dx=Math.abs(p.x-t.x),dy=Math.abs(p.y-t.y);if(dx<hw&&dy<hh){const d=Math.max(dx/hw,dy/hh)-t.z*.0004;if(d<bd){bd=d;best=t;}}}
      const rec={x0:p.x,y0:p.y,x:p.x,y:p.y,t0:ctx.t,moved:0,thing:best};ptr.set(p.id,rec);
      if(best){best._grab(p);return;}
      for(let i=taps.length-1;i>=0;i--){const t=taps[i];if(t.on&&Math.abs(p.x-t.x)<=t.w/2&&Math.abs(p.y-t.y)<=t.h/2){rec.tap=true;t.fn(p);return;}}
      down.forEach(f=>f(p,rec));},
    _move(p){const r=ptr.get(p.id);if(!r){mv.forEach(f=>f(p,null));return;}r.dx=p.x-r.x;r.dy=p.y-r.y;r.moved+=Math.hypot(r.dx,r.dy);r.x=p.x;r.y=p.y;if(r.thing)r.thing._drag(p,r);else if(!r.tap)mv.forEach(f=>f(p,r));},
    _up(p){const r=ptr.get(p.id);ptr.delete(p.id);if(!r)return;if(r.thing)r.thing._release(p,r);else if(!r.tap)upf.forEach(f=>f(p,r));},
    _kill(){dead=true;loops.length=0;timers.length=0;root.remove();}
  };return ctx;}
const EASE={linj:k=>k,ut:k=>1-Math.pow(1-k,3),in:k=>k*k*k,mjuk:k=>k<.5?4*k*k*k:1-Math.pow(-2*k+2,3)/2,studs:k=>k===1?1:1-Math.pow(2,-9*k)*Math.cos(k*8.5),hopp:k=>Math.sin(k*Math.PI)};

/* ---- en sak man kan ta i. Följer fingret med tyngd, vickar, studsar och åker hem mjukt ---- */
function mkThing(ctx,o){
  const el=document.createElement('div');el.className='thing';el.style.width=o.w+'px';el.style.height=o.h+'px';el.innerHTML=o.raw?o.html:svg(o.vw||o.w,o.vh||o.h,o.html);ctx.root.appendChild(el);
  const t={o,el,kind:o.kind,data:o.data||{},x:o.x,y:o.y,w:o.w,h:o.h,hx:o.x,hy:o.y,tx:o.x,ty:o.y,vx:0,vy:0,rot:o.rot||0,rot0:o.rot||0,sc:o.scale||1,sc0:o.scale||1,sq:0,vsq:0,z:o.z||5,grab:o.grab!==false,held:false,gone:false,free:false,floor:o.floor,mode:'vila',
    set(x,y){t.x=t.tx=x;t.y=t.ty=y;t.vx=t.vy=0;return t;},
    home(x,y){t.hx=x;t.hy=y;return t;},
    go(x,y,k){t.tx=x;t.ty=y;t.mode='glid';t.k=k||120;return t;},
    back(){return t.go(t.hx,t.hy);},
    fall(fl){t.mode='fall';t.floor=fl==null?(t.floor==null?H-90:t.floor):fl;return t;},
    throw(vx,vy,fl){t.vx=vx;t.vy=vy;return t.fall(fl);},
    squash(n){t.vsq+=(n||1)*9;return t;},
    html(h){el.innerHTML=o.raw?h:svg(o.vw||o.w,o.vh||o.h,h);return t;},
    over(b,pad){pad=pad||0;return b.r!=null?dist(t.x,t.y,b.x,b.y)<b.r+pad:Math.abs(t.x-b.x)<b.w/2+pad&&Math.abs(t.y-b.y)<b.h/2+pad;},
    remove(){t.gone=true;const i=ctx.things.indexOf(t);if(i>=0)ctx.things.splice(i,1);el.remove();},
    /* försvinner in i en punkt (en mun, en låda) */
    into(x,y,cb){t.grab=false;t.held=false;const x0=t.x,y0=t.y,s0=t.sc;t.mode='styrd';return ctx.tween(260,k=>{t.x=lerp(x0,x,k);t.y=lerp(y0,y,k)-Math.sin(k*3.14)*40;t.sc=s0*(1-k*.85);},'linj').then(()=>{t.remove();cb&&cb();});},
    _grab(p){t.held=true;t.mode='hand';t.ox=o.center===false?t.x-p.x:(t.x-p.x)*.35;t.oy=o.center===false?t.y-p.y:(t.y-p.y)*.35-(o.lift==null?18:o.lift);t.tx=p.x+t.ox;t.ty=p.y+t.oy;t.zOld=t.z;t.z=ctx.topZ()+200;el.style.zIndex=t.z;t.vsq-=5;snd.up();o.onGrab&&o.onGrab(t,p);},
    _drag(p,r){t.tx=p.x+t.ox;t.ty=p.y+t.oy;if(o.axis==='x')t.ty=t.y;if(o.axis==='y')t.tx=t.x;o.onMove&&o.onMove(t,p,r);},
    _release(p,r){t.held=false;t.z=t.zOld;el.style.zIndex=t.z;if(r.moved<14&&o.onTap){t.mode='glid';t.tx=t.hx;t.ty=t.hy;t.k=120;o.onTap(t,p);return;}t.x=lerp(t.x,t.tx,.7);t.y=lerp(t.y,t.ty,.7);const res=o.onDrop?o.onDrop(t,p,r):null;if(res||t.gone)return;if(t.floor!=null)t.fall();else t.back();},
    _tick(dt){if(t.gone)return;const px=t.x;
      if(t.mode==='hand'){const k=1-Math.pow(1e-11,dt);t.x=lerp(t.x,t.tx,k);t.y=lerp(t.y,t.ty,k);}
      else if(t.mode==='glid'){const k=t.k,d=Math.sqrt(k)*1.35;t.vx+=((t.tx-t.x)*k-t.vx*d)*dt;t.vy+=((t.ty-t.y)*k-t.vy*d)*dt;t.x+=t.vx*dt;t.y+=t.vy*dt;if(Math.abs(t.tx-t.x)+Math.abs(t.ty-t.y)<.5&&Math.abs(t.vx)+Math.abs(t.vy)<4){t.x=t.tx;t.y=t.ty;t.vx=t.vy=0;t.mode='vila';o.onRest&&o.onRest(t);}}
      else if(t.mode==='fall'){t.vy+=2600*dt;t.x+=t.vx*dt;t.y+=t.vy*dt;t.x=clamp(t.x,t.w/3,W-t.w/3);const fy=t.floor-t.h/2;if(t.y>fy){t.y=fy;if(t.vy>220){t.vsq+=Math.min(9,t.vy*.008);t.vy*=-.38;t.vx*=.6;snd.drop();}else{t.vy=0;t.vx=0;t.mode='vila';t.hx=t.tx=t.x;t.hy=t.ty=t.y;o.onRest&&o.onRest(t);}}}
      if(o.swing!==false){const want=t.held?clamp((t.x-px)/Math.max(dt,.001)*.018,-26,26):t.rot0;t.rot=lerp(t.rot,want,1-Math.pow(.0005,dt));}
      const ws=t.held?t.sc0*(o.lifts||1.12):t.sc0;if(t.mode!=='styrd')t.sc=lerp(t.sc,ws,1-Math.pow(.00005,dt));
      t.vsq+=(-t.sq*260-t.vsq*12)*dt;t.sq=clamp(t.sq+t.vsq*dt,-.5,.5);
      el.style.transform=`translate(${(t.x-t.w/2).toFixed(1)}px,${(t.y-t.h/2).toFixed(1)}px) rotate(${t.rot.toFixed(1)}deg) scale(${(t.sc*(1+t.sq)).toFixed(3)},${(t.sc*(1-t.sq)).toFixed(3)})`;}
  };el.style.zIndex=t.z;t._tick(0);return t;}

/* ---- handen som visar: {x,y} tryck, {from,to} dra, {rub:{x,y,r}} gnugga, {hold:{x,y}} håll ---- */
const hand=$('hand');let hT=0,hOn=false;
function hintTick(dt){const h=cur&&!busy&&!cur.noHint&&!cur.paus&&cur.hintFn&&clock-lastTouch>(cur.touched?6:1.4)?cur.hintFn():null;if(!h){if(hOn){hand.style.opacity=0;hOn=false;}hT=0;return;}hOn=true;hT+=dt;let x,y,s=1,o=1;const c=(hT%2.2)/2.2;
  if(h.from){const k=EASE.mjuk(clamp((c-.18)/.55,0,1));x=lerp(h.from.x,h.to.x,k);y=lerp(h.from.y,h.to.y,k);s=c<.14?1.25-c/.14*.25:1;o=c>.85?(1-c)/.15:Math.min(1,c/.08);}
  else if(h.rub){x=h.rub.x+Math.sin(hT*7)*(h.rub.r||70);y=h.rub.y+Math.cos(hT*3.5)*(h.rub.r||70)*.3;}
  else if(h.hold){x=h.hold.x;y=h.hold.y;s=c<.15?1.25-c/.15*.25:c>.85?1+(c-.85)/.15*.25:1;}
  else{x=h.x;y=h.y;const q=(hT%1)/1;s=1.22-EASE.hopp(q)*.22;}
  hand.style.opacity=o;hand.style.transform=`translate(${x-26}px,${y-8}px) scale(${s})`;}

/* ---- klart: fest, sedan får man leka kvar. Pil = tillbaka till staden, där något nytt har vuxit ---- */
function winScene(ctx,o){if(ctx.won)return;ctx.won=true;S.n[ctx.id]=(S.n[ctx.id]||0)+1;S.fresh=ctx.id;save();snd.yay();
  for(let i=0;i<5;i++)ctx.later(i*160,()=>burst('konfetti',rnd(150,1044),rnd(260,420),26));
  if(ctx.f&&o.dance!==false){ctx.f.mood('laugh');ctx.f.dance(2.4);ctx.f.say('yay');}
  ctx.hint(null);
  ctx.later(o.wait||1900,()=>{const b=document.createElement('div');b.className='endbar';b.innerHTML=`<button class="end again" aria-label="${o.nasta?'Nästa':'Spela igen'}">${svg(100,100,o.nasta?ICON.nasta:ICON.again)}</button><button class="end go" aria-label="Vidare">${svg(100,100,o.ikon||ICON.jord)}</button>`;ctx.root.appendChild(b);snd.twinkle();b.children[0].onclick=()=>{snd.tap();open(ctx.id,ctx.opt);};b.children[1].onclick=()=>{snd.tap();open(o.till||GAMES[ctx.id].back||'glob',o.tillOpt);};if(G.larvid)G.larvid(ctx,o);});}
const ICON={
  home:P('M50 14 L88 46 H78 V84 H22 V46 H12Z',COL.sun)+L('M14 48 L50 16 L86 48',INK,9)+R(42,58,16,26,COL.red,4),
  nasta:L('M22 50 H72 M52 26 L76 50 L52 74','#22A85A',14),
  back:L('M60 24 L34 50 L60 76',INK,13),
  again:L('M76 50 A27 27 0 1 1 66 29',INK,11)+P('M58 16 L82 22 L68 44Z',INK),
  jord:C(50,50,34,'#5DB7F5')+P('M30 26 Q48 14 56 28 Q50 40 38 42 Q26 44 22 40Z M56 46 Q76 40 82 54 Q76 74 64 80 Q56 68 60 60 Q52 56 56 46Z M28 56 Q42 54 44 66 Q40 78 34 76 Q24 66 28 56Z','#5CC97F'),
  gift:R(20,44,60,40,COL.red,8)+R(14,32,72,18,COL.coral,7)+R(44,32,12,52,COL.sun)+P('M50 32 C30 6 14 22 50 32 C86 22 70 6 50 32Z',COL.sun),
  gear:C(50,50,14,COL.soft)+L('M50 22v-4M50 82v-4M22 50h-4M82 50h-4M30 30l-3-3M73 73l-3-3M30 70l-3 3M73 27l-3 3',COL.soft,10)
};
function bubble(icon,label,fn,cls){const b=document.createElement('button');b.className='bub '+(cls||'');b.setAttribute('aria-label',label);b.innerHTML=svg(100,100,icon);b.onclick=e=>{e.stopPropagation();snd.tap();fn();};return b;}

/* övergång: en rund öppning som sluter sig och öppnas igen */
const iris=$('iris');
function open(id,opt){if(busy)return;if(id==='land'&&((opt&&(opt.land||opt.id))||S.landnu)==='IT')id='italien';const g=GAMES[id];if(!g){console.error('Ingen scen: '+id);return;}busy=true;const from=opt&&opt.at||{x:W/2,y:H/2};
  const swap=()=>{tystna();if(cur){cur._kill();cur=null;}parts=[];hand.style.opacity=0;const ctx=mkCtx(id,opt);cur=ctx;stage.insertBefore(ctx.root,fxc);lastTouch=clock;S.seen[id]=1;music(g.music===undefined?'lek':g.music);g.start(ctx);
    if(g.back)ctx.root.appendChild(bubble(g.back==='stad'?ICON.home:ICON.back,'Tillbaka',()=>{if(!(ctx.tillbaka&&ctx.tillbaka()))open(g.back);},'tl'));};
  iris.style.setProperty('--x',from.x+'px');iris.style.setProperty('--y',from.y+'px');
  if(!cur||G.fast||(opt&&opt.mjuk)){swap();busy=false;return;}
  snd.whoosh();let t=0,ph=0;irisF=dt=>{t+=dt;if(!ph){const k=clamp(t/.36,0,1);iris.style.setProperty('--r',(1-EASE.ut(k))*1500+'px');iris.style.display='block';if(k>=1){swap();iris.style.setProperty('--x','597px');iris.style.setProperty('--y','417px');ph=1;t=-.06;}}else{const k=clamp(t/.42,0,1);iris.style.setProperty('--r',EASE.in(k)*1500+'px');if(k>=1){iris.style.display='none';irisF=null;busy=false;}}};}
let irisF=null;

/* ---- fingrar ---- */
const inUI=e=>e.target.closest&&e.target.closest('button,.panel');
stage.addEventListener('pointerdown',e=>{audio();lastTouch=clock;if(inUI(e)||!cur||busy)return;e.preventDefault();cur.touched=true;try{stage.setPointerCapture(e.pointerId);}catch(_){}const p=pt(e);cur._down(p);});
stage.addEventListener('pointermove',e=>{if(!cur||busy)return;const p=pt(e);if(cur.ptr.has(p.id))lastTouch=clock;cur._move(p);});
const upE=e=>{lastTouch=clock;if(cur)cur._up(pt(e));};
stage.addEventListener('pointerup',upE);stage.addEventListener('pointercancel',upE);
document.addEventListener('contextmenu',e=>e.preventDefault());
document.addEventListener('gesturestart',e=>e.preventDefault());

/* ---- klockan ---- */
let last=0;
function frame(dt){clock+=dt;if(irisF)irisF(dt);if(cur){if(!cur.paus)cur._tick(dt);else if(cur.paus>1){cur.paus--;cur._tick(dt);}}hintTick(dt);drawFx(dt);}
function raf(ts){const dt=Math.min(.05,(ts-last)/1000||0);last=ts;if(!G.manual)frame(dt);requestAnimationFrame(raf);}
const step=ms=>{for(let i=0;i<ms/16.667;i++)frame(1/60);};

const G=window.G={W,H,S,save,wipe,COL,R,C,E,P,L,svg,fluff,clamp,lerp,rnd,pick,dist,shuffle,EASE,calm,snd,tone,noise,voice,babble,tala,rostFor,tystna,get rost(){return rost;},get sagt(){return sagt;},note,music,burst,open,ICON,bubble,GAMES,step,fast:false,manual:false,
  game(id,def){GAMES[id]=def;},get cur(){return cur;},get clock(){return clock;},audio,
  /* för test: riktiga fingerrörelser i scenens koordinater */
  t:{down:(x,y,id)=>{cur.touched=true;lastTouch=clock;cur._down({x,y,id:id||1});},move:(x,y,id)=>cur._move({x,y,id:id||1}),up:(x,y,id)=>cur._up({x,y,id:id||1}),
     tap(x,y){this.down(x,y);step(50);this.up(x,y);step(50);},drag(x0,y0,x1,y1,ms){ms=ms||400;this.down(x0,y0);const n=Math.max(4,Math.round(ms/16));for(let i=1;i<=n;i++){this.move(lerp(x0,x1,i/n),lerp(y0,y1,i/n));step(16);}step(120);this.up(x1,y1);step(50);}},
  boot(){fit();requestAnimationFrame(raf);const q=new URLSearchParams(location.search);const s=q.get('scen');if(q.get('niva')&&s)S.n[s]=+q.get('niva');open(s&&GAMES[s]?s:'start');}};
})();
