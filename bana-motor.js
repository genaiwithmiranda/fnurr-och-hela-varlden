/* Rymdjakten: reglerna. Ingen grafik här, så samma fil används av spelet, av Novas tips och av banprovaren i verktyg/.
   En bana är rutor. Fnurr rullar åt vänster eller höger, knuffar stenar, hoppar upp på kanter och faller av sig själv.
   Varje planet lägger till en egen naturlag:
   manen     man hoppar två rutor högt i stället för en
   merkurius S  sol eller natt. n = is (hård på natten), d = solbro (hård på dagen). Växer rutan under någon åker den upp
   venus     K  majs: knuffa, tryck så att den poppar till ett torn på tre rutor. Popcorn går att äta sig igenom
   mars      J  järn, M magnet på räls högst upp: slå av och på, dra i sidled. Lyfter järnet, även med Fnurr på
   jupiter   a b virvlar: in i den ena, ut ur den andra
   saturnus  =  is: allt glider tills det tar stopp
   uranus       hela världen vrids ett kvarts varv
   neptunus  ^  blåser uppåt, > < blåser åt sidan. u/U och r/R l/L går att slå av och på (liten bokstav = av från början)
   Överallt: # mark, O sten, F Fnurr, G vännen, p/q platta som öppnar porten g/h. */
(function(rot){
const HARD=new Set('#=^uU><rRlL'),SAK=new Set('OJK'),FLAKT={'^':[0,-1],u:[0,-1],U:[0,-1],'>':[1,0],r:[1,0],R:[1,0],'<':[-1,0],l:[-1,0],L:[-1,0]};
function las(B){
  const h=B.k.length,w=B.k[0].length,st=[],o=[],fl=[],vir={};let f,g,mx=-1;
  B.k.forEach((r,y)=>{if(r.length!==w)throw new Error('Ojämn rad '+y+' i '+B.k.join('/'));const u=[];[...r].forEach((c,x)=>{
    if(c==='F'){f=[x,y];c='.';}else if(c==='G'){g=[x,y];c='.';}else if(SAK.has(c)){o.push([c,x,y]);c='.';}else if(c==='M'){mx=x;c='.';}
    else if(FLAKT[c]){fl.push({x,y,c,d:FLAKT[c],pa:'url'.includes(c)?0:1,knapp:'uUrRlL'.includes(c)});}
    else if('ab'.includes(c)&&B.v==='jupiter'){(vir[c]=vir[c]||[]).push([x,y]);}u.push(c);});st.push(u);});
  const G4=[g],S4=[st];if(B.v==='uranus')for(let i=1;i<4;i++){const a=S4[i-1],n=a.length,b=a.map(r=>r.slice());for(let y=0;y<n;y++)for(let x=0;x<n;x++)b[x][n-1-y]=a[y][x];S4.push(b);const q=G4[i-1];G4.push([n-1-q[1],q[0]]);}
  const L={B,v:B.v,w,h,S4,G4,fl,vir,hopp:B.v==='manen'?2:1,rals:mx>=0,vaxlar:/[dn]/.test(B.k.join(''))};
  L.start={f,o,dag:B.natt?0:1,on:0,mx,fp:fl.map(q=>q.pa),r:0,klar:false};return L;}
const kopia=s=>({f:s.f.slice(),o:s.o.map(e=>e&&e.slice()),dag:s.dag,on:s.on,mx:s.mx,fp:s.fp.slice(),r:s.r,klar:s.klar});
const ruta=(L,s,x,y)=>x<0||y<0||x>=L.w||y>=L.h?'#':L.S4[s.r][y][x];
const vem=(s,x,y)=>{if(s.f[0]===x&&s.f[1]===y)return 'f';for(let i=0;i<s.o.length;i++){const e=s.o[i];if(e&&e[1]===x&&e[2]===y)return i;}return null;};
const plattaNere=(L,s,c)=>{const g=L.S4[s.r];for(let y=0;y<L.h;y++)for(let x=0;x<L.w;x++)if(g[y][x]===c&&vem(s,x,y)!=null)return true;return false;};
const vaxt=(s,c)=>c==='d'?!!s.dag:c==='n'?!s.dag:false;
const hard=(L,s,x,y)=>{const c=ruta(L,s,x,y);if(HARD.has(c))return true;if(c==='g')return !plattaNere(L,s,'p');if(c==='h')return !plattaNere(L,s,'q');if(L.rals&&y===0)return true;return false;};
const fast=(L,s,x,y)=>hard(L,s,x,y)||vaxt(s,ruta(L,s,x,y));
const fri=(L,s,x,y)=>!fast(L,s,x,y)&&vem(s,x,y)==null;
const pos=(s,i)=>i==='f'?s.f:s.o[i]&&[s.o[i][1],s.o[i][2]];
const satt=(s,i,x,y)=>{if(i==='f')s.f=[x,y];else{s.o[i][1]=x;s.o[i][2]=y;}};
/* det som magneten håller i eller drar i */
function kedja(L,s){if(!s.on||s.mx<0)return null;for(let y=1;y<L.h;y++){if(fast(L,s,s.mx,y))return null;const e=vem(s,s.mx,y);if(e==null)continue;if(e!=='f')return s.o[e][0]==='J'?{y,k:[e]}:null;const u=vem(s,s.mx,y+1);return u!=null&&s.o[u][0]==='J'?{y,k:['f',u]}:null;}return null;}
/* vindarna i en ruta: [[dx,dy],...]. Sidvinden är starkast. Stenar och annat tungt stoppar vinden */
function vindar(L,s,x,y){const ut=[];for(let i=0;i<L.fl.length;i++){if(!s.fp[i])continue;const q=L.fl[i],[a,b]=q.d;let X=q.x+a,Y=q.y+b;for(;;){if(fast(L,s,X,Y))break;const e=vem(s,X,Y);if(e!=null&&e!=='f')break;if(X===x&&Y===y){ut.push(q.d);break;}X+=a;Y+=b;}}return ut;}
const upp=(L,s,x,y)=>vindar(L,s,x,y).some(d=>d[1]);
function tick(L,s,m,tp){let nytt=false;const klart=new Set();
  const flytta=(i,x,y)=>{satt(s,i,x,y);klart.add(i);nytt=true;const c=ruta(L,s,x,y),v=L.vir[c];if(v&&v.length===2){const t=v[0][0]===x&&v[0][1]===y?v[1]:v[0];if(vem(s,t[0],t[1])==null){satt(s,i,t[0],t[1]);tp.push(i);}}};
  const K=kedja(L,s);if(K){K.k.forEach(i=>klart.add(i));if(K.y>1)K.k.forEach(i=>{const p=pos(s,i);flytta(i,p[0],p[1]-1);});}
  if(!klart.has('f')&&L.fl.length)for(const v of vindar(L,s,s.f[0],s.f[1]).sort((a,b)=>Math.abs(b[0])-Math.abs(a[0]))){const x=s.f[0]+v[0],y=s.f[1]+v[1];if(v[1]){klart.add('f');if(fri(L,s,x,y)&&upp(L,s,x,y))flytta('f',x,y);break;}if(fri(L,s,x,y)){delete m.f;flytta('f',x,y);break;}}
  const gl=Object.keys(m).map(i=>i==='f'?i:+i).filter(i=>pos(s,i)).sort((a,b)=>m[a]===m[b]?(pos(s,b)[0]-pos(s,a)[0])*m[a]:0);
  for(const i of gl){if(klart.has(i))continue;const [x,y]=pos(s,i);if(fri(L,s,x,y+1)){delete m[i];continue;}if(ruta(L,s,x,y+1)!=='='||!fri(L,s,x+m[i],y)){delete m[i];continue;}flytta(i,x+m[i],y);}
  const alla=['f',...s.o.keys()].filter(i=>pos(s,i)).sort((a,b)=>pos(s,b)[1]-pos(s,a)[1]);
  for(const i of alla){if(klart.has(i))continue;const [x,y]=pos(s,i);if(fri(L,s,x,y+1)){flytta(i,x,y+1);delete m[i];}}
  return nytt;}
function lugna(L,s,m,fr){for(let n=0;n<120;n++){if(vann(L,s))return s;const tp=[];if(!tick(L,s,m,tp))return s;fr&&fr.push({s:kopia(s),tp});}s.evig=true;return s;}
const vann=(L,s)=>{const g=L.G4[s.r];if(s.f[0]===g[0]&&s.f[1]===g[1])s.klar=true;return s.klar;};
/* gör en sak. Ger null om ingenting händer. fr = lista som fylls med bild för bild (för ritningen) */
function gor(L,s0,a,fr){const s=kopia(s0),m={};s.klar=false;const bild=(h,tp)=>{fr&&fr.push({s:kopia(s),tp:tp||[],h});};
  const c=a[0];
  if(a==='L'||a==='R'||a==='UL'||a==='UR'){const d=a.endsWith('L')?-1:1,[x,y]=s.f,X=x+d,upp=a.length===2;
    const hopp=()=>{for(let k=1;k<=L.hopp;k++){if(!fri(L,s,x,y-k))return false;if(fri(L,s,X,y-k)&&!fri(L,s,X,y-k+1)){if(fr)for(let j=1;j<=k;j++){s.f=[x,y-j];bild('hopp');}s.f=[X,y-k];bild('hopp');return true;}}return false;};
    const tp=[],in1=(i,x,y)=>{satt(s,i,x,y);const v=L.vir[ruta(L,s,x,y)];if(v&&v.length===2){const t=v[0][0]===x&&v[0][1]===y?v[1]:v[0];if(vem(s,t[0],t[1])==null){satt(s,i,t[0],t[1]);tp.push(i);}}};
    const rulla=()=>{if(fast(L,s,X,y))return false;const e=vem(s,X,y);if(e==null){in1('f',X,y);m.f=d;bild('rull',tp);return true;}if(s.o[e][0]==='P'){s.o[e]=null;in1('f',X,y);bild('mums',tp);return true;}const K=kedja(L,s);if(K&&K.k.includes(e))return false;if(!fri(L,s,X+d,y))return false;in1(e,X+d,y);in1('f',X,y);m[e]=d;m.f=d;bild('putt',tp);return true;};
    if(!(upp?hopp()||rulla():rulla()||hopp()))return null;}
  else if(c==='S'){if(!L.vaxlar)return null;s.dag^=1;bild('sol');const up=[];['f',...s.o.keys()].filter(i=>pos(s,i)).sort((a,b)=>pos(s,a)[1]-pos(s,b)[1]).forEach(i=>{let [x,y]=pos(s,i),y0=y;while(vaxt(s,ruta(L,s,x,y))){if(hard(L,s,x,y-1)||vem(s,x,y-1)!=null){y=-1;break;}y--;}if(y>=0&&y!==y0){up.push([i,x,y0,y]);satt(s,i,x,y);}});if(up.length)bild('vax');}
  else if(c==='T'){if(!L.rals)return null;s.on^=1;bild('magnet');}
  else if(c==='M'){if(!L.rals)return null;const d=a==='ML'?-1:1,X=s.mx+d;if(X<0||X>=L.w||ruta(L,s,X,0)==='#')return null;const K=kedja(L,s);if(K&&K.y===1){if(!K.k.every(i=>{const p=pos(s,i);return fri(L,s,p[0]+d,p[1]);}))return null;K.k.forEach(i=>{const p=pos(s,i);satt(s,i,p[0]+d,p[1]);});}s.mx=X;bild('kran');}
  else if(c==='P'){const i=+a.slice(1),e=s.o[i];if(!e||e[0]!=='K')return null;e[0]='P';bild('popp');for(let n=0;n<2;n++){const x=e[1],y=e[2];let t=y-1;while(vem(s,x,t)!=null)t--;if(hard(L,s,x,t)||fast(L,s,x,t))break;for(let q=t;q<y-1;q++){const j=vem(s,x,q+1);satt(s,j,x,q);}s.o.push(['P',x,y-1]);bild('popp');}}
  else if(c==='W'){const i=+a.slice(1);if(!L.fl[i]||!L.fl[i].knapp)return null;s.fp[i]^=1;bild('flakt');}
  else if(a==='VL'||a==='VR'){if(L.v!=='uranus')return null;const n=L.w,k=a==='VR'?1:3;for(let q=0;q<k;q++){s.r=(s.r+1)%4;['f',...s.o.keys()].filter(i=>pos(s,i)).map(i=>[i,pos(s,i)]).forEach(([i,p])=>satt(s,i,n-1-p[1],p[0]));}bild('vrid');}
  else return null;
  lugna(L,s,m,fr);return s;}
const nyckel=s=>s.f+'|'+s.o.filter(e=>e).map(e=>e.join('')).sort().join(',')+'|'+s.dag+s.on+s.mx+s.fp.join('')+s.r;
function val(L,s){const a=['L','R','UL','UR'];if(L.vaxlar)a.push('S');if(L.rals)a.push('T','ML','MR');if(L.v==='uranus')a.push('VL','VR');s.o.forEach((e,i)=>{if(e&&e[0]==='K')a.push('P'+i);});L.fl.forEach((q,i)=>{if(q.knapp)a.push('W'+i);});return a;}
/* kortaste vägen. utan = regel som inte får användas (för att se om planetens trick verkligen behövs) */
function los(L,s0,o){o=o||{};const max=o.max||40000,sett=new Map([[nyckel(s0),null]]),ko=[s0];let n=0;while(n<ko.length){const s=ko[n++];if(ko.length>max)return{vag:null,avbrott:true,lagen:ko.length};const k=nyckel(s);for(const a of val(L,s)){if(o.utan&&o.utan.test(a))continue;const t=gor(L,s,a);if(!t)continue;if(t.klar){const v=[a];let q=k;while(sett.get(q)){const [a2,p]=sett.get(q);v.push(a2);q=p;}return{vag:v.reverse(),lagen:ko.length};}const kt=nyckel(t);if(sett.has(kt))continue;sett.set(kt,[a,k]);ko.push(t);}}return{vag:null,lagen:ko.length};}
const M={las,gor,los,kopia,nyckel,val,vindar,kedja,fast,hard,fri,vem,ruta,vaxt,plattaNere,lugna,HARD,FLAKT};
if(typeof module!=='undefined'&&module.exports)module.exports=M;else rot.G.BANA=M;
})(typeof window!=='undefined'?window:globalThis);
