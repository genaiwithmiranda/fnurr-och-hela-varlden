/* Fnurr – en liten lila ulltott som just flyttat till Min Stad och inte kan något om hur människor gör.
   Barnet visar, Fnurr får följderna. Pratar bubbelspråk och visar allt med ansikte, färg och kropp.
   const f=ctx.fnurr({x,y,s}); x,y = mellan fötterna. f.mood('laugh'), f.look(x,y), f.say('yay'), f.think(svg), f.wear('hatt',svg) ... */
(function(){
const {C,E,P,L,R,svg,fluff,clamp,lerp,rnd,pick,snd}=G,INK=G.COL.ink;
const FUR='#B79CFF';
/* munnar, mitten i 0,0 */
const M={
  glad:L('M-24 -4 Q0 22 24 -4',INK,7)+P('M4 8 l12 -5 l1 14 q-7 4 -11 -2z','#FFFFFF'),
  laugh:P('M-36 -10 Q0 -2 36 -10 Q34 38 0 40 Q-34 38 -36 -10Z',INK)+P('M-20 28 Q0 10 20 28 Q12 39 0 40 Q-12 39 -20 28Z','#FF7FA8')+P('M-22 -8 h18 l-2 13 h-13z','#FFFFFF'),
  sad:L('M-20 12 Q0 -12 20 12',INK,7),
  oh:E(0,6,15,19,INK)+E(0,17,9,7,'#FF7FA8'),
  oj:E(0,8,24,28,INK)+E(0,24,14,9,'#FF7FA8')+R(-9,-19,18,10,'#FFFFFF',3),
  vag:L('M-26 4 q6.5 -12 13 0 t13 0 t13 0 t13 0',INK,7),
  arg:L('M-22 8 Q0 -6 22 8',INK,8)+P('M8 2 l12 5 l-3 12z','#FFFFFF'),
  sov:E(0,6,9,7,INK),
  yuck:L('M-26 -2 Q-8 12 26 -6',INK,7)+P('M-8 4 Q4 8 14 1 Q22 40 4 42 Q-10 40 -8 4Z','#FF7FA8'),
  mums:L('M-24 -2 Q-12 14 0 2 Q12 14 24 -2',INK,7)+P('M12 6 q16 -4 14 8 q-8 8 -16 0z','#FF7FA8'),
  platt:L('M-16 4 H16',INK,7),
  tugg:E(0,4,20,11,INK),
  puss:L('M-6 -6 q14 4 2 10 q14 4 -2 12',INK,6)
};
/* humör: b=ögonbryn (vinkel,höjd), l=ögonlock 0–1, e=ögonstorlek, m=mun, a=armar (grader ut), k=kindfärg */
const MOOD={
  glad:{m:'glad',l:0,e:1,a:[18,18]},laugh:{m:'laugh',l:.0,e:1,a:[120,120],glad:1},sad:{m:'sad',l:.28,e:1.03,b:[-20,-6],a:[4,4],ear:26},
  scared:{m:'vag',l:0,e:1.22,b:[-16,-16],a:[95,95],ear:34,pu:.6},oj:{m:'oj',l:0,e:1.2,b:[0,-22],a:[70,70],ear:-22,pu:.7},oh:{m:'oh',l:0,e:1.1,b:[0,-14],a:[30,30],ear:-10},
  arg:{m:'arg',l:.2,e:1,b:[24,4],a:[40,40],ear:14,fur:'#F47C74'},sleepy:{m:'sov',l:.62,e:.96,a:[5,5],ear:28},sleep:{m:'sov',l:1,e:1,a:[4,4],ear:34},
  yum:{m:'mums',l:0,e:1,a:[60,60],glad:1},yuck:{m:'yuck',l:.35,e:.95,b:[14,-2],a:[46,46],ear:24,fur:'#A9D29A'},cold:{m:'vag',l:.1,e:1.05,b:[-12,-6],a:[62,62],ear:20,fur:'#9CC6F7'},
  hot:{m:'yuck',l:.4,e:1,b:[-10,-2],a:[12,12],ear:38,fur:'#F29BB4'},proud:{m:'glad',l:.15,e:1,a:[34,34],b:[0,-8]},love:{m:'laugh',l:0,e:1.06,a:[70,70],k:1},think:{m:'platt',l:.1,e:1,b:[10,-12],a:[10,118]},hold:{m:'glad',l:0,e:1,a:[82,82]},gapa:{m:'oj',l:.05,e:1.05,b:[0,-12],a:[20,20]}
};
function make(ctx,o){
  let s=o.s||1;const el=document.createElement('div');el.className='fnurr';el.style.zIndex=o.z||4;el.style.setProperty('--fur',o.fur||FUR);
  el.innerHTML=`<svg viewBox="0 0 400 460" width="400" height="460" aria-hidden="true" style="overflow:visible">
   <ellipse class="sh" cx="200" cy="438" rx="108" ry="13" fill="${INK}" opacity=".13"/>
   <g class="hop"><g class="bd">
    <g class="fl"><ellipse cx="152" cy="430" rx="38" ry="19" fill="#FF8A6B"/></g><g class="fr"><ellipse cx="248" cy="430" rx="38" ry="19" fill="#FF8A6B"/></g>
    <g class="tail"><path d="${fluff(318,352,28,26,9)}" class="fur2"/></g>
    <g class="earL"><path d="M112 172 C54 150 24 208 40 262 C46 282 70 280 78 262 C86 238 98 214 128 204Z" class="fur2"/><path d="M42 252 C44 280 68 282 77 262 C70 246 54 242 42 252Z" fill="#FF8FC7"/></g>
    <g class="earR"><path d="M288 172 C346 150 376 208 360 262 C354 282 330 280 322 262 C314 238 302 214 272 204Z" class="fur2"/><path d="M358 252 C356 280 332 282 323 262 C330 246 346 242 358 252Z" fill="#FF8FC7"/></g>
    <g class="tuft"><path d="M200 118 C176 84 186 44 220 40 C246 38 252 68 232 72 C222 74 216 66 220 58 C204 66 208 98 222 118Z" class="fur2"/></g>
    <g class="bak"></g>
    <path d="${fluff(200,268,122,158,19)}" class="fur"/>
    <ellipse cx="200" cy="358" rx="74" ry="58" fill="#F4ECFF" class="mage"/>
    <g class="klader"></g>
    <g class="aL"><path d="M92 300 L92 356" class="fur2s"/><circle cx="92" cy="364" r="19" class="fur2"/></g>
    <g class="face">
     <ellipse class="ck" cx="118" cy="250" rx="22" ry="14" fill="#FF8FA3" opacity=".6"/><ellipse class="ck" cx="282" cy="250" rx="22" ry="14" fill="#FF8FA3" opacity=".6"/>
     <g class="eyes"><g class="eL"><circle cx="154" cy="202" r="33" fill="#fff"/><g class="pu"><ellipse cx="154" cy="204" rx="16" ry="20" fill="${INK}"/><circle cx="160" cy="196" r="6.5" fill="#fff"/><circle cx="149" cy="212" r="3" fill="#fff"/></g><rect class="lid fur" x="118" y="164" width="72" height="76"/></g>
      <g class="eR"><circle cx="246" cy="202" r="33" fill="#fff"/><g class="pu"><ellipse cx="246" cy="204" rx="16" ry="20" fill="${INK}"/><circle cx="252" cy="196" r="6.5" fill="#fff"/><circle cx="241" cy="212" r="3" fill="#fff"/></g><rect class="lid fur" x="210" y="164" width="72" height="76"/></g></g>
     <g class="happyEyes" style="display:none">${L('M128 208 Q154 174 180 208',INK,9)}${L('M220 208 Q246 174 272 208',INK,9)}</g>
     <g class="shut" style="display:none">${L('M128 204 Q154 226 180 204',INK,8)}${L('M220 204 Q246 226 272 204',INK,8)}</g><g class="brow">${L('M132 160 Q152 148 172 158',INK,8)}${L('M228 158 Q248 148 268 160',INK,8)}</g>
     <g class="mun" transform="translate(200 254)"></g>
    </g>
    <g class="over"></g>
    <g class="aR"><path d="M308 300 L308 356" class="fur2s"/><circle cx="308" cy="364" r="19" class="fur2"/></g>
   </g></g></svg>`;
  ctx.root.appendChild(el);
  const q=c=>el.querySelector(c),qa=c=>[...el.querySelectorAll(c)];
  const e={hop:q('.hop'),bd:q('.bd'),sh:q('.sh'),eL:q('.earL'),eR:q('.earR'),tu:q('.tuft'),aL:q('.aL'),aR:q('.aR'),pu:qa('.pu'),lid:qa('.lid'),brow:q('.brow'),mun:q('.mun'),eyes:q('.eyes'),hap:q('.happyEyes'),ck:qa('.ck'),fl:q('.fl'),fr:q('.fr'),tail:q('.tail'),bak:q('.bak'),kl:q('.klader'),ov:q('.over'),face:q('.face'),mage:q('.mage'),shut:q('.shut')};
  /* runda ögonlock */
  const uid='c'+Math.random().toString(36).slice(2,8);e.lid.forEach((l,i)=>{const cp=document.createElementNS('http://www.w3.org/2000/svg','clipPath');cp.id=uid+i;cp.innerHTML=`<circle cx="${i?246:154}" cy="202" r="34"/>`;l.parentNode.appendChild(cp);const g=document.createElementNS('http://www.w3.org/2000/svg','g');g.setAttribute('clip-path',`url(#${uid+i})`);l.parentNode.insertBefore(g,l);g.appendChild(l);});
  const st={sx:1,vs:0,rot:0,vr:0,rotT:0,hop:0,vh:0,ear:0,ve:0,lid:0,lx:0,ly:0,px:0,py:0,a:[18,18],va:[0,0],at:[18,18],e:1,blink:rnd(1,3),bl:0,walk:null,dance:0,shiver:0,moodK:'glad',md:MOOD.glad,mun:'glad',tmp:null,chew:0,puff:1,puffT:1,wob:0};
  const wears={};
  const f={el,x:o.x,y:o.y,s,ctx,st,
    mood(k,ms){const m=MOOD[k];if(!m){console.warn('Okänt humör '+k);return f;}st.moodK=k;st.md=m;st.at=m.a.slice();f.mouth(m.m);e.hap.style.display=m.glad?'':'none';e.eyes.style.display=m.glad?'none':'';el.style.setProperty('--fur',f._fur||m.fur||o.fur||FUR);st.vs+=(k==='sad'||k==='sleepy')?.6:1.6;st.shiver=(k==='cold'||k==='scared')?1:0;if(f._mt)f._mt();f._mt=null;if(ms)f._mt=ctx.later(ms,()=>f.mood('glad'));return f;},
    mouth(k){if(st.mun!==k||!e.mun.innerHTML){st.mun=k;e.mun.innerHTML=M[k]||M.glad;}return f;},
    fur(c){f._fur=c;el.style.setProperty('--fur',c||st.md.fur||o.fur||FUR);return f;},
    /* svälla (ilska) eller krympa */
    puff(k){st.puffT=k;return f;},
    /* storleken går att ändra medan han går, så att han blir större när han kommer närmare */
    skala(n){if(n==null)return s;s=n;return f;},
    look(x,y){f.lt=x==null?null:{x,y};return f;},
    say(k,op){G.babble(k,op);st.talk=.5;return f;},
    hop(n){st.vh=-(n||1)*620;st.vs+=2.5;return f;},
    squash(n){st.vs+=(n||1)*4;return f;},
    lean(d){st.rotT=d;return f;},
    kick(n){st.vr+=n*60;return f;},
    dance(t){st.dance=t||2;return f;},
    arms(l,r){st.at=[l,r==null?l:r];return f;},
    /* tecknet: tassen på magen. Samma varje gång han andas, så att barnet kan härma */
    /* handen på hjärtat, den andra räcks fram: förlåt */
    hjarta(on){on=!!on;if(!!f._hj===on)return f;f._hj=on;e.aR.style.display=on?'none':'';if(on){f.wear('hjarta',`<path d="M308 298 C338 344 276 350 214 326" class="fur2s"/><circle cx="206" cy="322" r="25" class="fur2"/><path d="M178 312 C150 294 162 270 178 284 C194 270 206 294 178 312Z" fill="#F25C54"/>`);f.arms(78);}else{f.unwear('hjarta');f.arms(20);}return f;},
    tass(on){on=!!on;if(!!f._tass===on)return f;f._tass=on;e.aR.style.display=on?'none':'';if(on)f.wear('tass',`<path d="M308 298 C340 372 280 392 226 366" class="fur2s"/><circle cx="218" cy="362" r="25" class="fur2"/>`);else f.unwear('tass');return f;},
    /* sitta på rumpan efter ett fall */
    sitt(on){st.sittT=on?1:0;st.vs+=2;return f;},
    /* dammfläckar och ett löv på huvudet, n = 0–3 */
    damm(n){if(!n)return f.unwear('damm');f.wear('damm',(n>0?P(fluff(150,330,34,24,8),'#B08A66')+C(128,300,9,'#B08A66'):'')+(n>1?P(fluff(262,300,32,26,8),'#B08A66')+C(290,336,10,'#B08A66'):'')+(n>2?P(fluff(212,392,40,20,8),'#B08A66')+P('M196 118 Q216 74 266 84 Q256 124 196 118Z','#F2A33A')+L('M200 116 L250 92','#C97F1E',4):''));if(wears.borst)e.ov.appendChild(wears.borst);return f;},
    /* tecknet: borsta av knäna med båda tassarna */
    borsta(on){on=!!on;if(!!f._bo===on)return f;f._bo=on;e.aL.style.display=e.aR.style.display=on?'none':'';if(on)f.wear('borst',`<g><path d="M92 298 C62 360 110 396 150 388" class="fur2s"/><circle cx="162" cy="380" r="29" class="fur2"/></g><g><path d="M308 298 C338 360 290 396 250 388" class="fur2s"/><circle cx="238" cy="380" r="29" class="fur2"/></g>`);else f.unwear('borst');return f;},
    /* magen växer när han andas in, 0–1 */
    mage(k){e.mage.setAttribute('transform',`translate(200 358) scale(${(1+k*.24).toFixed(3)}) translate(-200 -358)`);return f;},
    chew(t){st.chew=t||1;return f;},
    /* gå till x med vaggande steg */
    walk(x,ms,y){return new Promise(r=>{const x0=f.x,y0=f.y,y1=y==null?f.y:y;let t=0;st.walk=1;const off=ctx.loop(dt=>{t+=dt*1000;const k=clamp(t/ms,0,1);f.x=lerp(x0,x,k);f.y=lerp(y0,y1,k);if(k>=1){off();st.walk=null;r();}});});},
    /* punkter i scenen: huvud, mun, mage, handL, handR */
    at(n){const p={mun:[200,256],huvud:[200,120],mage:[200,330],topp:[200,60],handL:[70,350],handR:[330,350],fot:[200,430]}[n||'mun'];return{x:f.x+(p[0]-200)*s*st.puff,y:f.y+(p[1]-440)*s*st.puff};},
    /* kläder och grejer i figurens egna mått (400×460). slot: valfritt namn, lager: 'klader'|'over'|'bak' */
    wear(slot,html,layer){f.unwear(slot);if(!html)return f;const g=document.createElementNS('http://www.w3.org/2000/svg','g');g.innerHTML=html;g.setAttribute('class','wear');(layer==='bak'?e.bak:layer==='klader'?e.kl:e.ov).appendChild(g);wears[slot]=g;st.vs+=2.4;return f;},
    unwear(slot){if(wears[slot]){wears[slot].remove();delete wears[slot];}return f;},wears,
    /* tankebubbla med bild (html i 100×100) */
    think(html,op){f.unthink();if(!html)return f;op=op||{};const p=f.at('huvud'),w=(op.w||170),side=op.side||(p.x>700?-1:1);const d=document.createElement('div');d.className='think';const bx=p.x+side*(125*s+w*.42),by=Math.max(w*.5+12,p.y-70*s);d.style.cssText=`left:${bx-w/2}px;top:${by-w/2}px;width:${w}px;height:${w}px;z-index:${(o.z||4)+30}`;d.innerHTML=svg(100,100,`<path d="${fluff(50,50,43,40,11)}" fill="#fff"/><circle cx="${side>0?6:94}" cy="88" r="8" fill="#fff"/><circle cx="${side>0?-6:106}" cy="102" r="5" fill="#fff"/><g transform="translate(17 17) scale(.66)">${html}</g>`);ctx.root.appendChild(d);f._th=d;return f;},
    unthink(){if(f._th){f._th.remove();f._th=null;}return f;},
    /* gäspning: mjukt tecken på att det är dags för paus */
    yawn(){f.mood('sleepy');f.mouth('oj');st.at=[130,20];f.say('gasp');ctx.later(1100,()=>f.mood('glad'));return f;},
    hit(x,y){return Math.abs(x-f.x)<125*s&&y>f.y-430*s&&y<f.y+10*s;}
  };
  let ox=f.x,oy=f.y;
  ctx.loop((dt,t)=>{const m=st.md;
    const vx=(f.x-ox)/Math.max(dt,.001);ox=f.x;oy=f.y;
    /* studs och tyngd */
    st.vs+=(-(st.sx-1)*190-st.vs*9)*dt;st.sx=clamp(st.sx+st.vs*dt,.7,1.35);
    st.vh+=2500*dt;st.hop+=st.vh*dt;if(st.hop>0){if(st.vh>300)st.vs+=st.vh*.0045;st.hop=0;st.vh=0;}
    let rotT=st.rotT,arms=st.at;
    if(st.walk){const w=t*13;rotT=Math.sin(w)*7;if(st.hop===0&&Math.sin(w*2)>.95)st.vh=-190;e.fl.setAttribute('transform',`translate(0 ${-Math.max(0,Math.sin(w))*22})`);e.fr.setAttribute('transform',`translate(0 ${-Math.max(0,-Math.sin(w))*22})`);}
    else{e.fl.removeAttribute('transform');e.fr.removeAttribute('transform');}
    if(st.dance>0){st.dance-=dt;rotT=Math.sin(t*11)*12;arms=[120+Math.sin(t*11)*40,120-Math.sin(t*11)*40];if(st.hop===0)st.vh=-380;}
    st.vr+=((rotT-st.rot)*140-st.vr*11)*dt;st.rot+=st.vr*dt;
    st.puff=lerp(st.puff,st.puffT,1-Math.pow(.002,dt));
    st.sitt=lerp(st.sitt||0,st.sittT||0,1-Math.pow(.0005,dt));if(st.sitt>.02&&!st.walk){e.fl.setAttribute('transform',`translate(${-30*st.sitt} ${-4*st.sitt}) rotate(${-24*st.sitt} 152 430)`);e.fr.setAttribute('transform',`translate(${30*st.sitt} ${-4*st.sitt}) rotate(${24*st.sitt} 248 430)`);}if(wears.borst){const b=Math.sin(t*17)*24;wears.borst.children[0].setAttribute('transform',`translate(${(-b*.4).toFixed(1)} ${b.toFixed(1)})`);wears.borst.children[1].setAttribute('transform',`translate(${(-b*.4).toFixed(1)} ${(-b).toFixed(1)})`);}
    const br=Math.sin(t*2.3+f.x)*.012+st.sitt*.13,sh=st.shiver?Math.sin(t*62)*3.4:0,sq=st.sx+br;
    e.hop.setAttribute('transform',`translate(${sh.toFixed(1)} ${st.hop.toFixed(1)})`);
    e.bd.setAttribute('transform',`translate(200 440) rotate(${st.rot.toFixed(2)}) scale(${(sq*st.puff).toFixed(3)} ${((2-sq)*st.puff).toFixed(3)}) translate(-200 -440)`);
    e.sh.setAttribute('transform',`translate(200 438) scale(${(clamp(1+st.hop/420,.45,1)*st.puff).toFixed(2)} 1) translate(-200 -438)`);
    /* öron och tofs släpar efter */
    const eT=(m.ear||0)+clamp(-st.vh*.03,-26,26)+clamp(vx*.02,-20,20)+Math.sin(t*1.7)*2;st.ve+=((eT-st.ear)*120-st.ve*8)*dt;st.ear+=st.ve*dt;
    e.eL.setAttribute('transform',`rotate(${(-st.ear).toFixed(1)} 118 190)`);e.eR.setAttribute('transform',`rotate(${st.ear.toFixed(1)} 282 190)`);e.tu.setAttribute('transform',`rotate(${(st.ear*.6+Math.sin(t*2.1)*4-st.rot*.7).toFixed(1)} 208 118)`);e.tail.setAttribute('transform',`rotate(${(Math.sin(t*(m.glad?14:3))*(m.glad?16:6)).toFixed(1)} 298 362)`);
    /* armar: 0 = ner, 180 = rakt upp */
    for(const i of [0,1]){st.va[i]+=((arms[i]-st.a[i])*110-st.va[i]*12)*dt;st.a[i]+=st.va[i]*dt;}
    e.aL.setAttribute('transform',`rotate(${st.a[0].toFixed(1)} 92 300)`);e.aR.setAttribute('transform',`rotate(${(-st.a[1]).toFixed(1)} 308 300)`);
    /* blick: följer barnets finger */
    let lt=f.lt;if(!lt&&ctx.ptr.size){const r=[...ctx.ptr.values()][0];lt={x:r.x,y:r.y};}
    let gx=Math.sin(t*.5+f.x)*5,gy=Math.cos(t*.37)*3;if(lt){const ex=f.x-(f.kx||0),ey=f.y-(f.ky||0)-238*s,d=Math.hypot(lt.x-ex,lt.y-ey)||1,k=Math.min(1,d/160);gx=(lt.x-ex)/d*13*k;gy=(lt.y-ey)/d*11*k;}
    st.px=lerp(st.px,gx,1-Math.pow(.0004,dt));st.py=lerp(st.py,gy,1-Math.pow(.0004,dt));const pz=m.pu||1;
    e.pu.forEach((p,i)=>{const cx=i?246:154;p.setAttribute('transform',`translate(${(cx+st.px).toFixed(1)} ${(204+st.py).toFixed(1)}) scale(${pz}) translate(${-cx} -204)`);});
    st.blink-=dt;if(st.blink<0){st.bl=.15;st.blink=rnd(1.8,4.5);}if(st.bl>0)st.bl-=dt;const lid=Math.max(m.l||0,st.bl>0?1:0);st.lid=lerp(st.lid,lid,1-Math.pow(1e-9,dt));e.lid.forEach(l=>l.setAttribute('y',(88+(st.lid*78)).toFixed(1)));e.shut.style.display=st.lid>.8&&!m.glad?'':'none';
    st.e=lerp(st.e,m.e||1,1-Math.pow(.0005,dt));e.eyes.setAttribute('transform',`translate(200 202) scale(${st.e.toFixed(3)}) translate(-200 -202)`);
    const b=m.b;e.brow.style.display=b?'':'none';if(b){const k=e.brow.children;k[0].setAttribute('transform',`translate(0 ${b[1]}) rotate(${b[0]} 152 158)`);k[1].setAttribute('transform',`translate(0 ${b[1]}) rotate(${-b[0]} 248 158)`);}
    e.face.setAttribute('transform',`translate(${(st.px*.35).toFixed(1)} ${(st.py*.35).toFixed(1)})`);
    if(st.talk>0)st.talk-=dt;if(st.chew>0){st.chew-=dt;const o2=Math.sin(t*26);f.mouth('tugg');e.mun.setAttribute('transform',`translate(${200+o2*5} 254) scale(1.25 ${.6+Math.abs(o2)*.9})`);if(st.chew<=0){f.mouth(m.m);e.mun.setAttribute('transform','translate(200 254)');}}
    else e.mun.setAttribute('transform',`translate(200 254) scale(1.25 ${st.talk>0?(1.25+Math.sin(t*34)*.35).toFixed(2):1.25})`);
    el.style.transform=`translate(${f.x-200}px,${f.y-440}px) scale(${s})`;
  });
  f.mood(o.mood||'glad');st.vs=0;return f;}
window.Fnurr={make,M,MOOD,FUR};
})();
