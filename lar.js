/* Det man minns av ett spel: en mening om landets mat eller kultur, ibland med ett ord på landets språk.
   Meningen står på startkortet, kommer tillbaka som ett minneskort när spelet är klart och sparas i resväskan.
   Under spelet räknar man på landets språk.
   G.lardom('IT.pizza') · G.minneskort(ctx,lärdom,{…}) · G.larvid(ctx,o) anropas av winScene · G.larspel(ctx,X) ger X.tal, X.mums och X.malrop */
(function(){
const {R,C,E,P,L,svg}=G,INK=G.COL.ink;
const LAR={};let klart=false;
const las=()=>{if(klart)return;klart=true;for(const rad of G.LARTEXT.trim().split('\n')){const a=rad.split('|'),id=a[0],D=G.LANDDATA[id];if(!D)continue;a.slice(1).forEach(x=>{const e=x.indexOf('='),[spi,spv]=x.slice(0,e).split(':'),m=x.slice(e+1).match(/^([^{@]+)(?:\{([^=}]+)=([^}]+)\})?(?:@(\S+))?$/);if(!m)return;const k=id+'.'+x.slice(0,e);LAR[k]={k,id,i:spi,v:spv||'',t:m[1].trim(),ord:m[2]||'',sv:m[3]||'',b:m[4]||''};});}};
G.lardom=k=>{las();return LAR[k]||null;};
G.lardomar=()=>{las();return LAR;};
G.larbild=d=>{const b=d.b,D=G.LANDDATA[d.id];if(b){if(b.startsWith('d:'))return`<g transform="translate(9 0) scale(.5)">${G.djurbild(b.slice(2),{h:'glad'})}</g>`;if(b==='s:träd'){const v=G.VAXT[d.id==='BH'?'baobab':'gran']||Object.values(G.VAXT)[0],z=Math.min(94/v[0],94/v[1]);return`<g transform="translate(${50-v[0]*z/2} ${98-v[1]*z}) scale(${z})">${v[2]}</g>`;}if(b.startsWith('s:')){const q=G.SAKER[b.slice(2)];if(q){const s=92/Math.max(q.w,q.h);return`<g transform="translate(${50-q.w*s/2} ${50-q.h*s/2}) scale(${s})">${q.r({})}</g>`;}}if(G.MAT[b])return G.MAT[b];}const sp=G.SPEL[d.i];return sp?sp.ikon(d.v,D):G.ICON.jord;};
const HOG=P('M20 40 H36 L56 22 V78 L36 60 H20Z','#4A9BEA')+L('M66 36 Q78 50 66 64 M76 26 Q96 50 76 74','#4A9BEA',7);
/* säg meningen och sedan ordet med landets egen röst, om enheten har en */
G.sagLardom=async(ctx,d)=>{ctx.minnr=(ctx.minnr||0)+1;const n=ctx.minnr,kv=()=>G.cur===ctx&&ctx.minnr===n;await ctx.saga(d.t);if(!kv()||!d.ord)return;const h=G.sprakI(d.id),r=h&&h[2]&&h[2].slice(0,2)!=='sv'&&G.rostFor(h[2]);if(r&&G.sprakord(d))await ctx.saga(d.ord,{lang:h[2],fart:.85});else if(LATIN.test(d.ord))await ctx.saga(d.ord,{fart:.85});};
/* ord som inte är på landets första språk läses inte med den rösten */
const LATIN=/^[\p{Script=Latin}\s'’ʻ.-]+$/u,EGEN=['zh','ja','ko','th','hi','ar','he','fa','ru','uk','bg','el','ta','bn','ur','kk','mk','sr','be','mn'];
G.sprakord=d=>{const l=(G.sprakI(d.id)||[])[2]||'';return!(LATIN.test(d.ord)&&EGEN.includes(l.slice(0,2)));};
G.minneskort=(ctx,d,o)=>{o=o||{};if(ctx.mkort)ctx.mkort.remove();const b=ctx.mkort=document.createElement('button');b.className='minnesk'+(o.stor?' stor':'');b.setAttribute('aria-label','Kom ihåg. '+d.t);b.innerHTML=`<span class="mb">${svg(100,100,G.larbild(d))}${G.flagga(d.id)?`<u>${G.flagga(d.id)}</u>`:''}</span><span class="mt"><small></small><em></em>${d.ord?'<strong></strong>':''}</span><i class="hog">${svg(100,100,HOG)}</i>`;
  b.querySelector('small').textContent=o.rubrik||G.namn(d.id);b.querySelector('em').textContent=d.t;if(d.ord){const s=b.querySelector('strong');s.textContent=d.ord;const q=document.createElement('span');q.textContent=d.sv;s.appendChild(q);}
  ctx.root.appendChild(b);b.onclick=()=>{b.classList.remove('liten');b.classList.remove('hopp');void b.offsetWidth;b.classList.add('hopp');G.snd.twinkle();b.sist=ctx.t;G.sagLardom(ctx,d);};b.sist=ctx.t;return b;};
/* när spelet är klart */
const nyckel=(ctx,o)=>o.lar||ctx.larnyckel||(ctx.id==='pizza'||ctx.id==='gelato'||ctx.id==='italien'?'IT.'+ctx.id:null);
G.larvid=(ctx,o)=>{const k=nyckel(ctx,o),d=k&&G.lardom(k);if(!d)return;const S=G.S;S.minne=S.minne||{};const ny=!S.minne[k];S.minne[k]=(S.minne[k]||0)+1;G.save();const t0=ctx.t;
  /* vänta tills det som sägs är färdigsagt */
  const av=ctx.loop(()=>{const s=G.sagt,talar=s&&s.hors&&!s.klar;if(ctx.t-t0<.5||(talar&&ctx.t-t0<9))return;av();const b=G.minneskort(ctx,d,{rubrik:'Kom ihåg!'});if(ny)b.classList.add('ny');G.snd.twinkle();ctx.burst('stjarna',597,560,16);G.sagLardom(ctx,d).then(()=>b.sist=ctx.t);
    ctx.onDown(()=>{if(ctx.t-b.sist>1.2)b.classList.add('liten');});ctx.loop(()=>{if(!b.classList.contains('liten')&&ctx.t-b.sist>14)b.classList.add('liten');});});};
/* räkna, smaka och ropa mål på landets språk medan man spelar */
G.larspel=(ctx,X)=>{const org=ctx.saga;let vanta=null;ctx.saga=(t,o)=>vanta&&!(o&&o.tal)?vanta.then(()=>org(t,o)):org(t,o);
  const sag=(w,bild,o)=>{const s=G.sagt,talar=s&&s.hors&&!s.klar&&!(s.o&&s.o.tal);G.landkort(ctx,w,bild,o);if(talar&&!(o&&o.alltid))return Promise.resolve();const p=G.landsag(ctx,org,w,{tal:1});vanta=p;p.then(()=>{if(vanta===p)vanta=null;});return p;};
  X.tal=n=>n<1||n>10||ctx.won?Promise.resolve():sag(G.talord(X.lid,n),G.siffra(n));
  X.mums=()=>sag(G.mumsord(X.lid),G.MAT[X.D.mat],{alltid:1,ms:2000});
  X.malrop=()=>sag(G.malord(X.lid),null,{alltid:1,ms:1500});
  const mal=X.mal;X.mal=(n,b)=>{const f=mal(n,b);let k0=0;return k=>{f(k);if(n>1&&k>k0){k0=k;X.tal(k);}};};};
})();
