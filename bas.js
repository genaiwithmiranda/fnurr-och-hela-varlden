/* Gemensam grund för spelen med berättarröst: rum med kamera, grafikbitar, figurer, röst, uppdrag och fingrar.
   const B=G.bas(ctx); B.nyttRum(); B.bit(x,y,w,h,svg,z,{skarm:true}); await B.sag('...'); B.uppdrag('...'); B.tips(()=>({x,y}),vänta) */
G.bas=ctx=>{
  const {R,C,E,P,L,svg,fluff,rnd,pick,clamp,lerp,snd,COL}=G,INK=COL.ink;
  const B={film:false,gripare:[],sist:[],FIG:[],TH:[],cx:0,cy:0,uppg:null,visat:false,rum:null,varld:null,rumNr:0};
  let EL=[],OFF=[],HA=new Map(),akt=0,talar=0,upT=0,upN=0,fasT=0;
  const f=B.f=ctx.fnurr({x:150,y:712,s:.55,z:9});
  const SK=B.SK=(k,x,y,n,o)=>ctx.burst(k,x-B.cx,y-B.cy,n,o);
  const ruta=(z,css)=>{const d=document.createElement('div');d.style.cssText=`position:absolute;inset:0;z-index:${z};pointer-events:none;${css||''}`;return d;};
  B.nyttRum=()=>{OFF.forEach(o=>o());OFF=[];EL=[];B.FIG=[];B.TH.forEach(t=>t.gone||t.remove());B.TH=[];B.gripare=[];B.sist=[];HA.clear();ctx.hint(null);B.uppg=null;B.cx=B.cy=0;B.zoom=1;f.skala(.55);f.kx=f.ky=0;f.el.style.opacity=1;f.hjarta(false);f.mood('glad');f.sitt(false);f.lean(0);f.look();f.arms(18);f.st.walk=null;
    const gl=B.rum;B.rum=ruta(1,'overflow:hidden');B.varld=ruta(2);B.rum.appendChild(B.varld);ctx.root.insertBefore(B.rum,ctx.root.firstChild);B.varld.appendChild(f.el);f.el.style.zIndex=9;f.el.style.display='';if(gl)gl.remove();B.rumNr++;return B;};
  B.ruta=ruta;
  B.bit=(x,y,w,h,html,z,o)=>{o=o||{};const d=document.createElement('div');d.className='put';d.style.cssText=`left:0;top:0;width:${w}px;height:${h}px;z-index:${z||2}`;d.innerHTML=svg(w,h,html);(o.skarm?B.rum:B.varld).appendChild(d);
    const q={d,x,y,w,h,rot:0,s:1,sx:1,sy:1,ox:.5,oy:.5,ny(t){d.innerHTML=svg(w,h,t);return q;},bort(){d.remove();const i=EL.indexOf(q);if(i>=0)EL.splice(i,1);}};if(o.bas){q.oy=1;d.style.transformOrigin='50% 100%';}d.style.transform=`translate(${(x-w*q.ox).toFixed(1)}px,${(y-h*q.oy).toFixed(1)}px)`;EL.push(q);return q;};
  const loop=B.loop=g=>{const o=ctx.loop(g);OFF.push(o);return o;};
  B.tills=(c,hall)=>new Promise(r=>{let h=0;const o=loop(dt=>{h=c()?h+dt:0;if(h>(hall||0)){o();r();}});});
  B.tween=(ms,g,e)=>ctx.tween(ms,g,e);

  /* rösten */
  const sag=B.sag=async(t,o)=>{talar++;B.talar=o&&o.vem||'berättare';await ctx.saga(t,o);talar--;if(!talar)B.talar=null;};
  B.uppdrag=t=>{B.uppg=t;upT=ctx.t;upN=0;return sag(t);};
  B.kort=(t,o)=>{if(!talar)sag(t,o);};
  B.tips=(fn,vanta)=>{fasT=ctx.t;B.visat=false;ctx.hint(()=>{if(B.film||(!G.tips&&ctx.t-fasT<(vanta||0)))return null;const h=fn();if(h)B.visat=true;return h;});};

  /* figurerna */
  const ogon=(x1,x2,y,r,h)=>h==='sover'?L(`M${x1-r} ${y} q${r} ${r*1.2} ${r*2} 0 M${x2-r} ${y} q${r} ${r*1.2} ${r*2} 0`,INK,r*.42):h==='glad'?L(`M${x1-r} ${y+2} q${r} ${-r*1.4} ${r*2} 0 M${x2-r} ${y+2} q${r} ${-r*1.4} ${r*2} 0`,INK,r*.5):C(x1,y,r,'#fff')+C(x2,y,r,'#fff')+C(x1,y+(h==='sad'?r*.4:h==='upp'?-r*.4:0),r*.55,INK)+C(x2,y+(h==='sad'?r*.4:h==='upp'?-r*.4:0),r*.55,INK);
  const mun=(x,y,q,h)=>h==='glad'||h==='upp'?P(`M${x-q} ${y} Q${x} ${y+q*1.5} ${x+q} ${y}Z`,INK):h==='sad'?L(`M${x-q} ${y+q*.7} Q${x} ${y-q*.5} ${x+q} ${y+q*.7}`,INK,q*.42):h==='lugn'||h==='sover'?L(`M${x-q*.8} ${y+1} Q${x} ${y+q*.8} ${x+q*.8} ${y+1}`,INK,q*.4):E(x,y+q*.4,q*.55,q*.65,INK);
  B.ogon=ogon;B.mun=mun;
  const mus=(h,g)=>(g.arm?L('M28 96 Q2 78 8 44 M92 96 Q118 78 112 44','#C9BCD8',13):'')+L('M94 112 Q124 112 118 84','#F2A6B8',6)+C(28,34,25,'#C9BCD8')+C(92,34,25,'#C9BCD8')+C(28,36,15,'#FFC4D4')+C(92,36,15,'#FFC4D4')+E(44,124,14,7,'#F2A6B8')+E(76,124,14,7,'#F2A6B8')+P(fluff(60,82,42,42,12),'#C9BCD8')+E(60,104,24,17,'#F4EEFA')+ogon(44,76,70,9,h)+C(60,83,6,'#F25C9A')+mun(60,93,10,h)+E(34,86,7,5,'#FF8FC7','opacity=".6"')+E(86,86,7,5,'#FF8FC7','opacity=".6"')+P('M26 100 Q60 122 94 100 L92 110 Q60 130 28 110Z','#F25C54');
  const groda=h=>E(34,126,26,11,'#6BBF4B')+E(116,126,26,11,'#6BBF4B')+C(48,40,23,'#8EDB6B')+C(102,40,23,'#8EDB6B')+P('M12 88 C12 34 138 34 138 88 C138 132 12 132 12 88Z','#8EDB6B')+E(75,106,38,22,'#EFFBD8')+ogon(48,102,40,14,h)+mun(75,76,h==='glad'?20:13,h)+E(26,74,9,6,'#FF8FC7','opacity=".6"')+E(124,74,9,6,'#FF8FC7','opacity=".6"');
  const mammut=(h,g)=>{const c='#8FA8E0',m='#7690CE',l='#C9D8F7';return E(62,150,66,88,m)+E(398,150,66,88,m)+E(62,156,40,58,'#F4BBD0')+E(398,156,40,58,'#F4BBD0')+R(92,372,92,80,m,30)+R(276,372,92,80,m,30)+P(fluff(230,316,178,124,18),c)+E(230,338,112,80,l)+P(fluff(230,158,142,118,17),c)+P('M170 52 Q190 -8 226 20 Q236 -20 262 18 Q300 -4 294 54Z',m)+ogon(176,284,138,20,h)+E(130,186,20,13,'#FF8FC7','opacity=".6"')+E(330,186,20,13,'#FF8FC7','opacity=".6"')+P('M178 206 Q156 262 188 274 Q196 240 204 212Z','#fff')+P('M282 206 Q304 262 272 274 Q264 240 256 212Z','#fff')+(h==='glad'?L('M230 176 C262 260 352 236 356 130',m,42):L('M230 176 C230 250 236 290 206 316',m,42))+(g&&g.vuxen?C(176,138,38,'none','stroke="#F25C9A" stroke-width="9"')+C(284,138,38,'none','stroke="#F25C9A" stroke-width="9"')+L('M214 134 Q230 126 246 134','#F25C9A',9)+E(230,30,128,24,'#F2A33A')+P('M158 28 C158 -44 302 -44 302 28Z','#FFC526')+R(158,12,144,18,'#F25C54',6)+[150,176,203,230,257,284,310].map((x,i)=>C(x,262-Math.abs(i-3)*7,11,'#fff')).join(''):'');};
  const figur=(W,H,rita,o)=>{const d=document.createElement('div');d.className='put';d.style.cssText=`left:0;top:0;width:${W}px;height:${H}px;z-index:${o.z||10};transform-origin:${W/2}px ${H-6}px`;B.varld.appendChild(d);
    d.style.transform='translate(-4000px,0)';const g=Object.assign({d,W,H,s:1,h:'glad',arm:0,x:0,y:712,rot:0,flip:1,lift:0,vl:0,sq:0,sqv:0,ton:1},o);g.rita=()=>{d.innerHTML=svg(W,H,rita(g.h,g));};g.set=(h,a)=>{if(g.h===h&&(a==null||a===g.arm))return g;g.h=h;if(a!=null)g.arm=a;g.rita();g.sqv+=1.2;return g;};
    g.hopp=n=>{if(g.lift>0)return g;g.vl=n*600;g.lift=.1;g.sqv-=2;return g;};g.traff=p=>{const x=p.x+B.cx,y=p.y+B.cy;return Math.abs(x-g.x)<W*g.s*.55&&y>g.y-g.lift-H*g.s*1.05&&y<g.y+20;};g.rita();B.FIG.push(g);return g;};
  B.rita={mus,groda,mammut};B.figur=figur;
  B.mus=o=>figur(120,130,mus,Object.assign({namn:'Pip',s:1.2,ton:1.5},o));B.groda=o=>figur(150,140,groda,Object.assign({namn:'Plopp',s:1.35,ton:.9},o));B.mammut=o=>figur(460,456,mammut,Object.assign({namn:'Dunder',s:.7,ton:.45},o));

  /* fäst en liten bild på en figur. x,y i världen. Den följer med när figuren hoppar och ritas om */
  B.fast=(g,w,h,html,x,y,rot)=>{const d=document.createElement('div');d.className='fast';const lx=(x-g.x)/(g.s*g.flip)+g.W/2,ly=(y-(g.y-g.lift))/g.s+g.H-6;d.style.cssText=`position:absolute;left:${(lx-w/2/g.s).toFixed(1)}px;top:${(ly-h/2/g.s).toFixed(1)}px;width:${w}px;height:${h}px;transform-origin:0 0;transform:scale(${(1/g.s).toFixed(3)})`;d.innerHTML=`<div style="width:${w}px;height:${h}px;transform:rotate(${rot||0}deg)">${svg(w,h,html)}</div>`;g.d.appendChild(d);if(!g.kvar){g.kvar=true;const r0=g.rita;g.rita=()=>{const k=[...g.d.querySelectorAll('.fast')];r0();k.forEach(q=>g.d.appendChild(q));};}return d;};

  ctx.loop((dt,t)=>{if(!B.varld)return;{const z=B.zoom||1;B.varld.style.transform=z===1?`translate(${(-B.cx).toFixed(1)}px,${(-B.cy).toFixed(1)}px)`:`translate(${(-B.cx*z).toFixed(2)}px,${(-B.cy*z).toFixed(2)}px) scale(${z.toFixed(4)})`;B.varld.style.transformOrigin='0 0';}
    for(const o of EL)o.d.style.transform=`translate(${(o.x-o.w*o.ox).toFixed(1)}px,${(o.y-o.h*o.oy).toFixed(1)}px) rotate(${o.rot.toFixed(2)}deg) scale(${(o.s*o.sx).toFixed(3)},${(o.s*o.sy).toFixed(3)})`;
    for(const g of B.FIG){if(g.lift>0||g.vl){g.vl-=2100*dt;g.lift+=g.vl*dt;if(g.lift<=0){g.sqv+=Math.min(9,-g.vl*.008);g.lift=0;g.vl=0;}}
      g.sqv+=(-g.sq*240-g.sqv*11)*dt;g.sq=clamp(g.sq+g.sqv*dt,-.35,.35);const an=Math.sin(t*2.3+g.W)*.013;g.d.style.transform=`translate(${(g.x-g.W/2).toFixed(1)}px,${(g.y-g.lift-g.H+6).toFixed(1)}px) rotate(${g.rot.toFixed(1)}deg) scale(${(g.s*(g.bx||1)*g.flip*(1+g.sq)).toFixed(3)},${(g.s*(g.by||1)*(1-g.sq+an)).toFixed(3)})`;}
    if(B.uppg&&!B.film&&!talar&&upN<4&&ctx.t-Math.max(akt,upT)>12){upN++;upT=ctx.t;sag(B.uppg);}});

  /* fingrarna: varje grepp är (p)=>null eller {dra,upp} */
  ctx.onDown(p=>{akt=ctx.t;if(B.film){ctx.burst('ring',p.x,p.y,1);return;}for(const g of B.gripare.concat(B.sist)){const h=g(p);if(h){HA.set(p.id,h);return;}}
    for(const g of B.FIG)if(g.traff(p)){g.hopp(.45);G.voice([[620,900,.1,'i'],[800,1000,.12,'i']],{v:.2,pitch:g.ton});if(B.uppg&&!talar){upT=ctx.t;sag(B.uppg);}return;}
    if(f.hit(p.x+B.cx,p.y+B.cy)){f.hop(.5);f.say('hej');return;}ctx.burst('ring',p.x,p.y,1);snd.bubble();});
  ctx.onMove((p,r)=>{const h=HA.get(p.id);if(h){akt=ctx.t;h.dra&&h.dra(p,r);}});
  ctx.onUp((p,r)=>{const h=HA.get(p.id);HA.delete(p.id);if(h&&h.upp)h.upp(p,r);});
  B.slapp=()=>HA.clear();

  /* byta rum bakom ett stort moln */
  B.byt=async rum=>{B.film=true;const d=document.createElement('div');d.className='put';d.style.cssText='left:0;top:0;width:2600px;height:2000px;z-index:600';d.innerHTML=svg(2600,2000,P(fluff(1300,1000,1220,900,20),'#fff')+P(fluff(1300,1060,1060,740,18),'#F1F7FF'));ctx.root.appendChild(d);const fl=x=>{d.style.transform=`translate(${x-1300}px,${417-1000}px)`;};fl(2700);snd.whoosh();
    await ctx.tween(560,k=>fl(lerp(2700,597,k)),'ut');rum();await ctx.wait(160);snd.whoosh();await ctx.tween(560,k=>fl(lerp(597,-1500,k)),'in');d.remove();};
  return B;};
