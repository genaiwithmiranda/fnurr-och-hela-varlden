/* Jordgloben: snurra, zooma, tryck på ett land och flyg dit. Paketposten: hitta rätt land på globen.
   Zoomar man ut tillräckligt långt hamnar man i rymden (rymden.js). */
(function(){
const RAD=Math.PI/180,{clamp,lerp,rnd,pick,R,C,E,P,L,fluff,svg}=G,INK=G.COL.ink;
const vek=(lo,la)=>{const c=Math.cos(la*RAD);return[c*Math.cos(lo*RAD),c*Math.sin(lo*RAD),Math.sin(la*RAD)];};
const FARG=['#8FD694','#FFD97A','#FFB28C','#F7A9CF','#C4B0FF','#7FDCC0','#F3D9A4'],VIT={AQ:'#F4FAFF',GL:'#EAF4FF'};
/* förbered länderna en gång: enhetsvektorer på klotet */
let LAND=null;
function forbered(){if(LAND)return LAND;LAND=G.VARLD.map(l=>{const ringar=l.p.map(p=>{const ll=[];let x=0,y=0;for(let i=0;i<p.length;i+=2){x+=p[i];y+=p[i+1];ll.push([x/100,y/100]);}
    const tat=[];ll.forEach((a,i)=>{const b=ll[(i+1)%ll.length];tat.push(a);const d=Math.max(Math.abs(a[0]-b[0])*Math.cos(a[1]*RAD),Math.abs(a[1]-b[1])),n=Math.floor(d/2.5);for(let k=1;k<=n;k++)tat.push([lerp(a[0],b[0],k/(n+1)),lerp(a[1],b[1],k/(n+1))]);});
    const v=new Float32Array(tat.length*3);let c=[0,0,0];tat.forEach((q,i)=>{const w=vek(q[0],q[1]);v[i*3]=w[0];v[i*3+1]=w[1];v[i*3+2]=w[2];c[0]+=w[0];c[1]+=w[1];c[2]+=w[2];});const m=Math.hypot(...c)||1;c=c.map(q=>q/m);let r=0;for(let i=0;i<v.length;i+=3)r=Math.max(r,Math.acos(clamp(v[i]*c[0]+v[i+1]*c[1]+v[i+2]*c[2],-1,1)));
    let x0=999,x1=-999,y0=999,y1=-999;ll.forEach(q=>{x0=Math.min(x0,q[0]);x1=Math.max(x1,q[0]);y0=Math.min(y0,q[1]);y1=Math.max(y1,q[1]);});return{v,c,r,ll,b:[x0,x1,y0,y1]};});return{id:l.id,n:l.n,k:l.k,a:l.a,l:l.l,c:VIT[l.id]||FARG[(l.f||1)%7],ringar};});return LAND;}
const inne=(q,ll)=>{let s=false;for(let i=0,j=ll.length-1;i<ll.length;j=i++){const a=ll[i],b=ll[j];if((a[1]>q[1])!==(b[1]>q[1])&&q[0]<(b[0]-a[0])*(q[1]-a[1])/(b[1]-a[1])+a[0])s=!s;}return s;};
/* vilket land ligger på den här platsen? minsta först, så att Lesotho hittas inuti Sydafrika */
G.landVid=(lo,la)=>{forbered();for(let i=LAND.length-1;i>=0;i--)for(const r of LAND[i].ringar)if(lo>=r.b[0]&&lo<=r.b[1]&&la>=r.b[2]&&la<=r.b[3]&&inne([lo,la],r.ll))return LAND[i];return null;};
G.LAND=forbered;

const PLAN=E(70,96,40,6,INK,'opacity=".0"')+`<g transform="translate(52 -14) scale(.19)">${G.miniFnurr(G.KLADER.pilot,{skratt:1})}</g>`+P('M14 40 L30 26 L42 52 L24 58Z','#D9433A')+P('M16 56 Q34 44 70 48 L120 48 Q146 52 146 66 Q146 84 116 86 H62 Q30 84 16 56Z','#F25C54')+P('M26 68 Q70 78 145 68 Q142 84 116 86 H62 Q38 85 26 68Z','#D9433A')+E(84,74,34,9,'#FFC526')+E(84,72,34,8,'#FFD75E')+C(128,60,5,'#fff')+C(110,60,5,'#fff')+R(144,58,10,14,'#8A5A46',4);
const SNURR=E(6,40,5,38,'#fff','opacity=".8"');
const MOLN=P(fluff(70,42,58,26,11),'#fff');

G.game('glob',{music:'lugn',start(ctx){
  const S=G.S,snd=G.snd,opt=ctx.opt,D=G.duk(ctx,1),g=D.g,CX=597,CY=425,R0=338;forbered();
  const hem=S.hem||{n:'Sundsvall',lo:17.31,la:62.39};
  const st={lo:opt.lo==null?-20:opt.lo,la:opt.la==null?22:opt.la,Z:opt.fran==='rymd'?.47:opt.Z||.3,Zt:opt.Z||1,vlo:0,vla:0,las:false};
  if(S.plats&&opt.lo==null&&S.hem){const l=LAND.find(q=>q.id===S.plats);if(l){st.lo=l.l[0]-25;st.la=clamp(l.l[1],-45,45);}}
  let M=[],vald=null,pop=0,kedja=0,flyg=null,kort=null,pk=null,dragit=0,upptagen=false,nyp=null,sistRor=0;
  const plan={lo:hem.lo,la:hem.la,h:0,flip:1,rot:0};if(S.plats){const l=LAND.find(q=>q.id===S.plats);if(l){plan.lo=l.l[0];plan.la=l.l[1];}}
  const sp={plan:G.sprite(160,110,PLAN,2.4),snurr:G.sprite(12,80,SNURR),moln:G.sprite(140,84,MOLN),hus:G.sprite(100,100,G.BILD.hus,2)};
  const MK=G.MARKEN.map(m=>({id:m[0],v:vek(m[1],m[2]),sp:G.sprite(100,100,G.BILD[m[3]],2),s:0,vs:0,hop:0,vh:0,varld:false,klar:Object.keys(S.lek||{}).some(k=>k.startsWith(m[0]+'.')),f:rnd(0,6)}));
  const spela=G.sprite(60,60,C(30,32,26,'#D9433A')+C(30,29,26,'#F25C54')+P('M23 17 Q23 14 26 16 L42 27 Q44 29 42 31 L26 42 Q23 44 23 41Z','#fff'),2);
  const stjarna=G.sprite(60,60,`<g transform="scale(.6)">${G.STJARNA}</g>`,2);
  const MO=Array.from({length:10},(_,i)=>({lo:i*36+rnd(-14,14),la:rnd(-55,60),s:rnd(.7,1.15),v:rnd(.6,1.4)}));
  const VAG=Array.from({length:90},()=>[rnd(-180,180),rnd(-68,75)]).filter(q=>!G.landVid(q[0],q[1])&&!G.landVid(q[0]+4,q[1])).map(q=>vek(q[0],q[1]));
  const ST=Array.from({length:120},()=>[rnd(0,1194),rnd(0,834),rnd(1,3.4),rnd(0,6)]);

  const mat=()=>{const a=st.lo*RAD,b=st.la*RAD,sa=Math.sin(a),ca=Math.cos(a),sb=Math.sin(b),cb=Math.cos(b);M=[-sa,ca,0,-sb*ca,-sb*sa,cb,cb*ca,cb*sa,sb];};
  const pro=(v,h)=>{const r=R0*st.Z*(h||1);return{x:CX+r*(M[0]*v[0]+M[1]*v[1]),y:CY-r*(M[3]*v[0]+M[4]*v[1]+M[5]*v[2]),z:M[6]*v[0]+M[7]*v[1]+M[8]*v[2]};};
  const omvand=(x,y)=>{const r=R0*st.Z,a=(x-CX)/r,b=(CY-y)/r,q=a*a+b*b;if(q>1)return null;const c=Math.sqrt(1-q),X=M[0]*a+M[3]*b+M[6]*c,Y=M[1]*a+M[4]*b+M[7]*c,Z=M[5]*b+M[8]*c;return[Math.atan2(Y,X)/RAD,Math.asin(clamp(Z,-1,1))/RAD];};
  const vag=r=>{const Rr=R0*st.Z,c=r.c,z=M[6]*c[0]+M[7]*c[1]+M[8]*c[2];if(r.r<1.5&&z<-Math.sin(r.r))return false;const px=Rr*r.r;if(px<.9)return false;const sx=CX+Rr*(M[0]*c[0]+M[1]*c[1]),sy=CY-Rr*(M[3]*c[0]+M[4]*c[1]+M[5]*c[2]);if(sx<-px-20||sx>1214+px||sy<-px-20||sy>854+px)return false;
    const v=r.v,n=v.length;let bak=false,pa=0;for(let i=0;i<=n;i+=3){const k=i===n?0:i,X=v[k],Y=v[k+1],Z=v[k+2];let x=M[0]*X+M[1]*Y,y=M[3]*X+M[4]*Y+M[5]*Z;if(M[6]*X+M[7]*Y+M[8]*Z<0){const l=Math.hypot(x,y)||1;x/=l;y/=l;const a=Math.atan2(-y,x);if(bak){let d=a-pa;d-=Math.round(d/6.28319)*6.28319;if(Math.abs(d)>.06){g.arc(CX,CY,Rr,pa,a,d<0);pa=a;continue;}}bak=true;pa=a;}else bak=false;if(!i)g.moveTo(CX+Rr*x,CY-Rr*y);else g.lineTo(CX+Rr*x,CY-Rr*y);}g.closePath();return true;};
  const mix=(a,b,k)=>{const h=s=>[1,3,5].map(i=>parseInt(s.slice(i,i+2),16)),p=h(a),q=h(b);return`rgb(${p.map((x,i)=>Math.round(lerp(x,q[i],k))).join(',')})`;};

  /* landsnamnen: inget namn när man ser hela jorden. Ett namn dyker upp först när det får plats inuti sitt land.
     Varje land har några ställen (mitt i landet) där namnet kan stå, och hur stor texten kan vara där räknat i jordradier */
  const plats=(l,w,rader)=>{const r=l.ringar.slice().sort((a,b)=>(b.b[1]-b.b[0])*(b.b[3]-b.b[2])-(a.b[1]-a.b[0])*(a.b[3]-a.b[2]))[0];if(!r)return[];const ll=r.ll,[,,y0,y1]=r.b,ut=[];
    const rad=la=>{const x=[];for(let i=0,j=ll.length-1;i<ll.length;j=i++){const a=ll[i],b=ll[j];if((a[1]>la)!==(b[1]>la))x.push((b[0]-a[0])*(la-a[1])/(b[1]-a[1])+a[0]);}return x.sort((a,b)=>a-b);};
    for(let k=1;k<18;k++){const la=lerp(y0,y1,k/18),x=rad(la),co=Math.cos(la*RAD)*RAD;for(let q=0;q+1<x.length;q+=2){let lo=0,hi=(x[q+1]-x[q])*co/w,bm=0,bx=0;for(let v=0;v<7;v++){const fs=(lo+hi)/2,h=fs*rader*.5/RAD;let a=x[q],b=x[q+1],ok=true;for(const la2 of [la-h,la+h]){const x2=rad(la2);let tr=null;for(let i=0;i+1<x2.length;i+=2)if(x2[i+1]>a&&x2[i]<b&&(!tr||Math.min(b,x2[i+1])-Math.max(a,x2[i])>tr[1]-tr[0]))tr=[Math.max(a,x2[i]),Math.min(b,x2[i+1])];if(!tr){ok=false;break;}a=tr[0];b=tr[1];}if(ok&&(b-a)*co>=w*fs){lo=fs;bm=fs;bx=(a+b)/2;}else hi=fs;}if(bm)ut.push({f:bm,v:vek(bx,la),la,bx});}}
    ut.sort((a,b)=>b.f-a.f);const val=[];for(const u of ut)if(u.f>ut[0].f*.55&&val.length<5&&!val.some(o=>Math.abs(o.la-u.la)<(y1-y0)*.12&&Math.abs(o.bx-u.bx)<4))val.push(u);return val;};
  const NM=LAND.map(l=>{let rad=[l.n];if(l.n.length>11&&/[ -]/.test(l.n)){let b=null;[...l.n].forEach((c,i)=>{if(c===' '||c==='-'){const d=Math.abs(i-l.n.length/2);if(!b||d<b.d)b={d,i:c==='-'?i+1:i};}});rad=[l.n.slice(0,b.i).trim(),l.n.slice(b.i).trim()];}return{l,rad,v:vek(l.l[0],l.l[1]),w:0,al:0,kand:0,syn:false,pl:null};}).sort((a,b)=>b.l.a-a.l.a);
  const matNamn=()=>{g.font='600 100px "Sour Gummy"';for(const m of NM){m.w=Math.max(...m.rad.map(r=>g.measureText(r).width))/100;m.pl=null;}};matNamn();if(document.fonts&&document.fonts.load)document.fonts.load('600 20px "Sour Gummy"').then(matNamn);
  const KNAPP=[[20,18,120,118],[1074,18,1174,118],[1086,296,1174,478],[20,694,140,814],[1034,674,1174,814]],MAXR=R0*11;
  let TAGNA=[];const namn=(t,dt,hinder)=>{const vis=clamp((st.Z-1.45)/.25,0,1),MINF=19;TAGNA=hinder;const Rr=R0*st.Z,kr=(a,b)=>a[0]<b[2]&&a[2]>b[0]&&a[1]<b[3]&&a[3]>b[1];
    for(const m of NM){const p0=pro(m.v);let ok=false;if(vis>0&&p0.z>.35&&p0.x>-500&&p0.x<1700&&p0.y>-500&&p0.y<1340){if(!m.pl)m.pl=plats(m.l,m.w,m.rad.length);
        const n=m.pl.length,k0=Math.min(m.kand,Math.max(0,n-1));
        for(let i=0;i<n&&!ok;i++){const j=i===0?k0:i<=k0?i-1:i,q=m.pl[j],p=pro(q.v),fs=q.f*Rr*(.35+.65*p.z)*1.06;if(fs<MINF*(m.syn?.94:1)||p.z<.4)continue;const f=Math.min(fs*.86,m.l===vald?40:36),F=Math.max(MINF,f),w=m.w*F,h=F*m.rad.length*.98,b=[p.x-w/2-3,p.y-h/2-2,p.x+w/2+3,p.y+h/2+2];if(b[2]<0||b[0]>1194||b[3]<0||b[1]>834||TAGNA.some(o=>kr(o,b)))continue;ok=true;m.kand=j;m.fs=F;m.p=p;m.box=b;m.prick=null;TAGNA.push(b);}
        /* pyttesmå länder där namnet aldrig får plats: en prick och namnet bredvid, men först när man är riktigt nära */
        if(!ok&&(!n||m.pl[0].f*MAXR<MINF)&&st.Z>6){const F=MINF,w=m.w*F,h=F*m.rad.length*.98;for(const [ox,oy] of [[w/2+10,0],[-w/2-10,0],[0,h/2+9],[0,-h/2-9]]){const x=p0.x+ox,y=p0.y+oy,b=[x-w/2,y-h/2,x+w/2,y+h/2];if(TAGNA.some(o=>kr(o,b)))continue;ok=true;m.fs=F;m.p={x,y,z:p0.z};m.box=b;m.prick=p0;TAGNA.push(b,[p0.x-5,p0.y-5,p0.x+5,p0.y+5]);break;}}
        if(ok){m.dx=(m.p.x-p0.x)/Rr;m.dy=(m.p.y-p0.y)/Rr;}}
      m.syn=ok;m.al=clamp(m.al+(ok?dt*5:-dt*8),0,1);if(!ok&&m.al>0){m.p={x:p0.x+(m.dx||0)*Rr,y:p0.y+(m.dy||0)*Rr,z:p0.z};m.prick=m.prick&&p0;}}
    g.textAlign='center';g.textBaseline='middle';g.fillStyle=INK;for(const m of NM){if(m.al<.02||!m.fs||!m.p)continue;const p=m.p,a=m.al*vis*clamp((p.z-.14)*8,0,1);if(a<.02)continue;g.globalAlpha=a;g.font=`600 ${m.fs.toFixed(1)}px "Sour Gummy"`;if(m.prick){g.beginPath();g.arc(m.prick.x,m.prick.y,3.6,0,7);g.fill();}m.rad.forEach((r,i)=>g.fillText(r,p.x,p.y+(i-(m.rad.length-1)/2)*m.fs*.98+m.fs*.05));}g.globalAlpha=1;g.textBaseline='alphabetic';};
  const stl0=()=>52*clamp(Math.pow(st.Z,.42),.75,1.45);
  NM.forEach(m=>m.mk=MK.find(k=>k.id===m.l.id));let ritT=0;

  function rita(t){mat();const Rr=R0*st.Z,natt=clamp((.98-st.Z)/.42,0,1);
    g.fillStyle=mix('#BDE6FF','#28285F',natt);g.fillRect(0,0,1194,834);
    if(natt>.02){g.fillStyle='#fff';for(const s of ST){g.globalAlpha=natt*(.55+.45*Math.sin(t*1.6+s[3]));g.beginPath();g.arc(s[0],s[1],s[2],0,7);g.fill();}g.globalAlpha=1;}
    if(Rr<900){g.fillStyle='rgba(255,255,255,.3)';g.beginPath();g.arc(CX,CY,Rr*1.075,0,7);g.fill();g.fillStyle='rgba(255,255,255,.35)';g.beginPath();g.arc(CX,CY,Rr*1.035,0,7);g.fill();}
    g.fillStyle='#62B8F6';g.beginPath();g.arc(CX,CY,Rr,0,7);g.fill();
    g.save();g.beginPath();g.arc(CX,CY,Rr,0,7);g.clip();
    if(Rr<900){g.fillStyle='#7AC6FB';g.beginPath();g.arc(CX-Rr*.16,CY-Rr*.16,Rr*.96,0,7);g.fill();}
    g.strokeStyle='rgba(255,255,255,.5)';g.lineWidth=2.4;const vs=clamp(st.Z,.7,2.2);g.beginPath();for(const v of VAG){const p=pro(v);if(p.z<.25)continue;const w=8*vs*p.z;g.moveTo(p.x-w,p.y);g.quadraticCurveTo(p.x-w/2,p.y-w*.5,p.x,p.y);g.quadraticCurveTo(p.x+w/2,p.y+w*.5,p.x+w,p.y);}g.stroke();
    const lw=clamp(1.1*Math.pow(st.Z,.55),.9,3);
    for(const l of LAND){g.beginPath();let n=0;for(const r of l.ringar)if(vag(r))n++;if(!n)continue;g.fillStyle=l.c;g.fill();g.strokeStyle='rgba(255,255,255,.9)';g.lineWidth=lw;g.stroke();}
    if(vald&&pop>.01){const c=pro(vek(vald.l[0],vald.l[1])),k=1+.045*pop;const bana=()=>{g.beginPath();vald.ringar.forEach(vag);};g.save();g.translate(c.x,c.y);g.scale(k,k);g.translate(-c.x,-c.y);g.save();g.translate(4*pop,9*pop);bana();g.fillStyle='rgba(61,53,83,.24)';g.fill();g.restore();bana();g.fillStyle=VIT[vald.id]?'#fff':'#FFC526';g.fill();g.strokeStyle='#fff';g.lineWidth=lw+2.6*pop;g.stroke();g.restore();}
    if(Rr<1100){g.fillStyle='rgba(61,53,83,.11)';g.beginPath();g.rect(CX-Rr-2,CY-Rr-2,Rr*2+4,Rr*2+4);g.moveTo(CX-Rr*.1+Rr*.985,CY-Rr*.1);g.arc(CX-Rr*.1,CY-Rr*.1,Rr*.985,0,7,true);g.fill('evenodd');}
    g.restore();
    /* klistermärken: de viktigaste först, de andra får plats när man zoomar in */
    const stl=stl0(),ta=[];
    for(const m of MK){const p=pro(m.v);const syns=p.z>.2&&st.Z>.5&&!(vald&&flyg===null&&false);let ok=syns;if(ok)for(const q of ta)if(Math.hypot(q.x-p.x,q.y-p.y)<stl*.86){ok=false;break;}if(ok)ta.push(p);m.p=p;m.syn=ok;}
    for(const m of MK.slice().sort((a,b)=>a.p.y-b.p.y)){if(m.s<.03||m.p.z<.05)continue;const k=stl/100*m.s*(.7+.3*m.p.z),sq=Math.sin(t*2+m.f)*.02;m.sp.rita(g,m.p.x,m.p.y+stl*.2-m.hop,k*(1+sq),k*(1-sq),0,.5,1);if(m.klar&&!pk){const b=1+Math.sin(t*4+m.f)*.06;stjarna.rita(g,m.p.x+stl*.42*m.s,m.p.y-stl*.02-m.hop,.5*b*m.s*clamp(stl/54,.9,1.5),null,0);}}
    const hp=pro(vek(hem.lo,hem.la));if(S.hem&&hp.z>.1&&st.Z>.5){const k=.3*clamp(Math.pow(st.Z,.5),.8,2);sp.hus.rita(g,hp.x,hp.y+3,k,k,0,.5,.92);}
    if(st.Z<2.6)for(const m of MO){const p=pro(vek(m.lo,m.la),1.045);if(p.z<.1)continue;const k=m.s*.62*clamp(st.Z,.5,1.4)*(.55+.45*p.z);g.globalAlpha=.86*clamp((2.6-st.Z)*2,0,1)*clamp(p.z*4-.4,0,1);sp.moln.rita(g,p.x,p.y,k,k*.9);}g.globalAlpha=1;
    {const H=S.hem?KNAPP.slice():[];for(const m of MK)if(m.syn)H.push([m.p.x-stl*.42,m.p.y-stl*.72,m.p.x+stl*.42,m.p.y+stl*.2]);if(S.hem&&hp.z>.1&&st.Z>.5){const k=30*clamp(Math.pow(st.Z,.5),.8,2);H.push([hp.x-k*.42,hp.y-k*.9,hp.x+k*.42,hp.y+4]);}
      if(S.hem&&!flyg){const p=pro(vek(plan.lo,plan.la)),k=.42*clamp(Math.pow(st.Z,.4),.8,1.35);if(p.z>0)H.push([p.x-24*k,p.y-104*k,p.x+124*k,p.y+16*k]);}namn(t,Math.min(.05,Math.max(0,t-ritT)),H);ritT=t;}
    /* flygplanet med sitt spår */
    if(flyg&&flyg.spar.length>1){g.strokeStyle='#fff';g.lineWidth=5;g.setLineDash([2,14]);g.beginPath();let p0=false;for(const s of flyg.spar){const p=pro(s.v,s.h);if(p.z<0){p0=false;continue;}p0?g.lineTo(p.x,p.y):g.moveTo(p.x,p.y);p0=true;}g.stroke();g.setLineDash([]);}
    if(S.hem||flyg){const v=vek(plan.lo,plan.la),p=pro(v,1+plan.h);if(p.z>0){const k=(flyg?.62:.42)*clamp(Math.pow(st.Z,.4),.8,1.35),b=flyg?Math.sin(t*9)*2:Math.sin(t*2.4)*3;const mk=pro(v);g.fillStyle='rgba(61,53,83,.16)';g.beginPath();g.ellipse(mk.x+(flyg?0:40*k),mk.y+4,46*k,9*k,0,0,7);g.fill();const x=p.x+(flyg?0:44*k),y=p.y-(flyg?16:30*k)+b;sp.plan.rita(g,x,y,k*plan.flip,k,plan.rot,.5,.6);sp.snurr.rita(g,x+Math.cos(plan.rot)*74*k*plan.flip,y+Math.sin(plan.rot)*74*k*plan.flip,k,k*Math.abs(Math.sin(t*(flyg?40:7))),plan.rot);}}
    /* pilen mot rätt land när man letar */
    if(pk&&!flyg&&!upptagen&&(pk.fel>0||t-pk.t>16)){const v=vek(pk.L.l[0],pk.L.l[1]),p=pro(v);const syn=p.z>.35&&p.x>70&&p.x<1124&&p.y>150&&p.y<700;if(syn){if(pk.fel>1||t-pk.t>30){g.strokeStyle='#FFD23F';g.lineWidth=7;g.beginPath();g.arc(p.x,p.y,46+Math.sin(t*5)*7,0,7);g.stroke();}}
      else{const dx=M[0]*v[0]+M[1]*v[1],dy=-(M[3]*v[0]+M[4]*v[1]+M[5]*v[2]),a=Math.atan2(dy,dx),q=Math.min(Rr,300)+18+Math.sin(t*5)*9;g.save();g.translate(CX+Math.cos(a)*q,CY+Math.sin(a)*Math.min(q,270));g.rotate(a);g.fillStyle='#FFD23F';g.strokeStyle='#fff';g.lineWidth=7;g.beginPath();g.moveTo(-34,-15);g.lineTo(2,-15);g.lineTo(2,-36);g.lineTo(44,0);g.lineTo(2,36);g.lineTo(2,15);g.lineTo(-34,15);g.closePath();g.stroke();g.fill();g.restore();}}
  }

  /* ---- röra sig ---- */
  const kortast=(a,b)=>{let d=b-a;d-=Math.round(d/360)*360;return d;};
  ctx.onDown(p=>{if(upptagen)return;st.vlo=st.vla=0;sistRor=ctx.t;if(ctx.ptr.size===2){const [a,b]=[...ctx.ptr.values()];nyp={d:Math.hypot(a.x-b.x,a.y-b.y),Z:st.Zt};}});
  ctx.onMove((p,r)=>{if(!r||upptagen||flyg)return;sistRor=ctx.t;if(ctx.ptr.size>=2&&nyp){const [a,b]=[...ctx.ptr.values()];zoom(nyp.Z*Math.hypot(a.x-b.x,a.y-b.y)/nyp.d,true);r.nyp=true;return;}
    const k=1/(R0*st.Z*RAD);const dl=-r.dx*k/Math.max(.35,Math.cos(st.la*RAD)),da=r.dy*k;st.lo+=dl;st.la=clamp(st.la+da,-85,85);st.vlo=lerp(st.vlo,dl*60,.4);st.vla=lerp(st.vla,da*60,.4);dragit+=Math.abs(r.dx)+Math.abs(r.dy);if(r.moved>20&&kort&&!pk)stang();});
  ctx.onUp((p,r)=>{if(ctx.ptr.size<2)nyp=null;if(!r||upptagen||r.nyp||flyg)return;sistRor=ctx.t;if(r.moved<16)tryck(p.x,p.y);});
  const zoom=(z,direkt)=>{if(z<.52&&S.hem&&!pk){rymden();z=.47;}st.Zt=clamp(z,pk||!S.hem?.8:.45,11);if(direkt)st.Z=st.Zt;};
  let ivag=false;const rymden=()=>{if(ivag||flyg)return;ivag=true;stang();upptagen=true;snd.whoosh();ctx.tween(700,k=>{st.Z=st.Zt=lerp(st.Z,.47,k);st.la=lerp(st.la,10,k*.2);},'linj').then(()=>G.open('rymd',{mjuk:true,fran:'jord',lo:st.lo}));};
  const hjul=e=>{if(G.cur!==ctx){removeEventListener('wheel',hjul);return;}if(upptagen||flyg)return;sistRor=ctx.t;zoom(st.Zt*Math.exp(-e.deltaY*.0016));};addEventListener('wheel',hjul,{passive:true});
  const tang=e=>{if(G.cur!==ctx){removeEventListener('keydown',tang);return;}const d={ArrowLeft:[-60,0],ArrowRight:[60,0],ArrowUp:[0,45],ArrowDown:[0,-45]}[e.key];if(d&&!upptagen&&!flyg){st.vlo+=d[0]/st.Z;st.vla+=d[1]/st.Z;sistRor=ctx.t;}if(e.key==='+')zoom(st.Zt*1.4);if(e.key==='-')zoom(st.Zt/1.4);};addEventListener('keydown',tang);

  function tryck(x,y){if(!S.hem)return;const q=omvand(x,y);
    /* figurerna på globen svarar och räknas som landet de står på */
    let b=null,bd=52*clamp(Math.pow(st.Z,.5),.8,1.8);for(const m of MK)if(m.syn){const d=Math.hypot(m.p.x-x,m.p.y-14-y);if(d<bd){bd=d;b=m;}}
    const nm=NM.find(m=>m.syn&&x>m.box[0]-4&&x<m.box[2]+4&&y>m.box[1]-3&&y<m.box[3]+3);
    let l=nm?nm.l:q&&G.landVid(q[0],q[1]);if(!nm&&b&&(!l||bd<30||l.id===b.id||l.a>400))l=LAND.find(k=>k.id===b.id);
    if(!l&&q){let bb=26;for(const k of LAND){if(k.a>12)continue;const p=pro(vek(k.l[0],k.l[1]));if(p.z<.1)continue;const d=Math.hypot(p.x-x,p.y-y);if(d<bb){bb=d;l=k;}}}
    if(l)valj(l);else if(q){ctx.burst('ring',x,y,1);ctx.burst('droppe',x,y,8,{speed:.6});snd.splash();}else{ctx.burst('stjarna',x,y,3);snd.twinkle();}}

  /* ---- välj ett land: planet flyger dit och landet säger hej ---- */
  const zFor=l=>clamp(27/(Math.sqrt(l.a)+4),1.05,3.3);
  async function valj(l){if(flyg||upptagen)return;if(kort&&vald===l&&!pk){snd.tap();in_(l);return;}stang();const nr=++kedja;vald=l;pop=0;snd.pop(3);const mk=MK.find(m=>m.id===l.id);
    const v0=vek(plan.lo,plan.la),v1=vek(l.l[0],l.l[1]),vinkel=Math.acos(clamp(v0[0]*v1[0]+v0[1]*v1[1]+v0[2]*v1[2],-1,1)),samma=vinkel<.03;
    const ms=samma?500:clamp(900+vinkel*1100,1000,3200),lo0=st.lo,la0=st.la,dlo=kortast(st.lo,l.l[0]),la1=clamp(l.l[1]-12/zFor(l),-72,72),z0=st.Z,z1=zFor(l),dip=samma?0:clamp(vinkel*.5,0,.8);
    flyg={spar:[]};if(!samma)snd.whoosh();const s=Math.sin(vinkel)||1;let fx=null;
    await ctx.tween(ms,(k,rk)=>{const e=G.EASE.mjuk(rk);const a=Math.sin((1-e)*vinkel)/s,b=Math.sin(e*vinkel)/s,v=samma?v1:[0,1,2].map(i=>a*v0[i]+b*v1[i]);plan.lo=Math.atan2(v[1],v[0])/RAD;plan.la=Math.asin(clamp(v[2],-1,1))/RAD;plan.h=Math.sin(e*Math.PI)*.12*Math.min(1,vinkel*1.6);
      st.lo=lo0+dlo*e;st.la=lerp(la0,la1,e);st.Z=st.Zt=lerp(z0,z1,e)*(1-dip*.45*Math.sin(e*Math.PI));mat();const p=pro(v);if(fx&&Math.hypot(p.x-fx.x,p.y-fx.y)>.4){const vx=p.x-fx.x,vy=p.y-fx.y;}
      const m2=samma?null:[0,1,2].map(i=>Math.sin((1-Math.min(1,e+.03))*vinkel)/s*v0[i]+Math.sin(Math.min(1,e+.03)*vinkel)/s*v1[i]);if(m2){const q=pro(m2),dx=q.x-p.x,dy=q.y-p.y;if(Math.hypot(dx,dy)>1){plan.flip=dx<0?-1:1;plan.rot=lerp(plan.rot,clamp(Math.atan2(dy,Math.abs(dx))*plan.flip,-.7,.7),.12);}}
      if(!samma)flyg.spar.push({v,h:1+plan.h});fx=p;},'linj');
    plan.lo=l.l[0];plan.la=l.l[1];plan.rot=0;plan.h=0;flyg=null;if(nr!==kedja)return;S.plats=l.id;
    const p=pro(v1);ctx.burst('stjarna',p.x,p.y,8,{speed:.8});snd.ding();ctx.tween(420,k=>pop=k,'studs');if(mk)mk.vh=420;
    if(pk){prova(l,nr);return;}
    const forsta=!S.land[l.id];S.land[l.id]=(S.land[l.id]||0)+1;G.save();visaKort(l);if(forsta)ctx.later(350,()=>{ctx.burst('konfetti',1125,70,14,{speed:.5});passB.classList.remove('hopp');void passB.offsetWidth;passB.classList.add('hopp');antal();snd.note(6);});
    await ctx.saga(l.n+'!');if(nr!==kedja)return;await G.sagHej(ctx,l.id);if(nr!==kedja)return;const m=G.MARKEN.find(q=>q[0]===l.id);
    const fk=G.LANDDATA[l.id];await ctx.saga(fk?fk.fakta:m?m[4]:({'Europa':1,'Asien':1,'Afrika':1,'Nordamerika':1,'Sydamerika':1,'Oceanien':1}[l.k]?`${l.n} ligger i ${l.k}.`:`${l.n} är en ö i havet.`));
  }

  /* ---- kortet om landet ---- */
  const stang=()=>{if(kort){kort.remove();kort=null;}kedja++;if(vald){const v=vald;ctx.tween(200,k=>{if(vald===v)pop=1-k;}).then(()=>{if(vald===v&&pop<.05)vald=null;});}};
  function visaKort(l){if(kort)kort.remove();const h=G.sprakI(l.id),fl=G.flagga(l.id),mk=G.MARKEN.find(q=>q[0]===l.id),varld=true;kort=document.createElement('div');kort.className='panel kort';
    kort.innerHTML=(fl?`<div class="fl">${fl}</div>`:mk?`<div class="fl bild">${svg(100,100,G.BILD[mk[3]])}</div>`:'')+`<div class="tx"><b></b><span></span></div>`+(h?`<button class="hej" aria-label="Hör hej på ${h[3]}">${svg(60,60,P('M12 24 H22 L36 12 V48 L22 36 H12Z',INK)+L('M43 22 Q49 30 43 38 M49 16 Q59 30 49 44',INK,4.5))}<i></i></button>`:'')+(varld?`<button class="kor" aria-label="Åk in">${svg(100,100,P('M34 24 Q34 18 40 21 L78 45 Q84 50 78 55 L40 79 Q34 82 34 76Z','#fff'))}</button>`:'');
    kort.querySelector('b').textContent=l.n;kort.querySelector('span').textContent=l.k==='Havet'?'En ö i havet':l.k;if(h){kort.querySelector('i').textContent=h[0]+'!';kort.querySelector('.hej').onclick=()=>{kedja++;G.sagHej(ctx,l.id);const m=MK.find(q=>q.id===l.id);if(m)m.vh=380;const p=pro(vek(l.l[0],l.l[1]));ctx.burst('hjarta',p.x,p.y,5);};}
    if(varld)kort.querySelector('.kor').onclick=()=>{snd.tap();in_(l);};ctx.root.appendChild(kort);}
  const in_=l=>{if(upptagen)return;upptagen=true;stang();vald=l;pop=1;snd.whoosh();const z=st.Z,lo=st.lo,la=st.la;ctx.tween(620,k=>{st.Z=st.Zt=lerp(z,Math.max(7,z*1.6),k);st.lo=lerp(lo,l.l[0],k);st.la=lerp(la,l.l[1],k);},'in').then(()=>l.id==='SE'?G.open('sverige'):G.open('land',{id:l.id}));};

  /* ---- paketposten ---- */
  const postB=G.bubble(G.POSTIKON,'Paketposten',()=>pk?slutaPost():nyttPaket(),'bl');
  let lapp=null;
  const slutaPost=()=>{pk=null;if(lapp){lapp.remove();lapp=null;}stang();G.tystna();};
  async function nyttPaket(){if(flyg||upptagen)return;stang();const nr=++kedja,ej=G.PAKET.filter(p=>p[0]!==S.plats&&p[0]!==(nyttPaket.sist||'')),nya=ej.filter(p=>!(S.paket||{})[p[0]]),q=pick(nya.length?nya:ej);nyttPaket.sist=q[0];
    pk={q,L:LAND.find(l=>l.id===q[0]),fel:0,t:ctx.t};if(lapp)lapp.remove();lapp=document.createElement('div');lapp.className='panel lapp';lapp.innerHTML=`<button aria-label="Hör ledtråden igen"><span class="ring">${svg(100,100,G.BILD[q[1]])}</span>${svg(70,70,G.PAKETBILD)}</button>`;lapp.firstChild.onclick=()=>{snd.tap();ctx.saga(q[5]);};ctx.root.appendChild(lapp);snd.boing();
    if(st.Z>1.3||st.Z<.8)ctx.tween(600,k=>st.Z=st.Zt=lerp(st.Z,1,k));await ctx.saga('Paket! Inuti ligger '+G.SAK[q[2]].n+'.');if(nr!==kedja)return;await ctx.saga(q[5]);if(pk)pk.t=ctx.t;}
  async function prova(l,nr){
    if(l.id===pk.L.id){leverera();return;}
    pk.fel++;pk.t=ctx.t-(pk.fel>1?30:0);snd.boing();visaKort(l);const [lo,la]=pk.L.l,dl=kortast(l.l[0],lo)*Math.cos((la+l.l[1])/2*RAD),da=la-l.l[1],rikt=Math.abs(da)>Math.abs(dl)?(da>0?'norrut, uppåt':'söderut, neråt'):(dl>0?'österut, åt höger':'västerut, åt vänster');
    await ctx.saga(`Det här är ${l.n}.`);if(nr!==kedja)return;await ctx.saga(`Paketet ska längre ${rikt}.`);}
  async function leverera(){const {q,L:l}=pk;upptagen=true;pk=null;if(lapp){lapp.remove();lapp=null;}kedja++;if(kort){kort.remove();kort=null;}S.land[l.id]=(S.land[l.id]||0)+1;S.paket=S.paket||{};S.paket[l.id]=1;S.post=(S.post||0)+1;G.save();antal();snd.yay();
    ctx.root.classList.add('fest');const lager=document.createElement('div');lager.style.cssText='position:absolute;inset:0;z-index:500;background:#FFE9A8;opacity:0';lager.innerHTML=svg(1194,834,Array.from({length:12},(_,i)=>{const a=i*30*RAD,b=a+15*RAD;return P(`M597 470 L${597+Math.cos(a)*1100} ${470+Math.sin(a)*1100} L${597+Math.cos(b)*1100} ${470+Math.sin(b)*1100}Z`,'#FFF3CF');}).join('')+E(597,742,330,40,'#F7D67C'));ctx.root.appendChild(lager);
    const fig=document.createElement('div');fig.style.cssText='position:absolute;left:347px;top:250px;width:500px;height:500px;transform-origin:50% 96%';lager.appendChild(fig);const sak=G.SAK[q[2]],plats=q[sak.pa==='hu'?3:4];const rit=pa=>fig.innerHTML=svg(100,100,G.BILD[q[1]]+(pa?`<g transform="translate(${plats[0]} ${plats[1]}) scale(${plats[2]})">${sak.b}</g>`:''));rit(false);
    const nm=document.createElement('div');nm.className='stornamn';nm.textContent=l.n;lager.appendChild(nm);
    let hop=0,vh=0,sq=0,vsq=0;ctx.loop(dt=>{vh+=2600*dt;hop+=vh*dt;if(hop>0){if(vh>300)vsq+=vh*.004;hop=0;vh=0;}vsq+=(-sq*220-vsq*9)*dt;sq=clamp(sq+vsq*dt,-.3,.3);fig.style.transform=`translateY(${hop}px) scale(${1+sq},${1-sq+Math.sin(ctx.t*2.4)*.012})`;});
    await ctx.tween(350,k=>lager.style.opacity=k);const paket=document.createElement('div');paket.style.cssText='position:absolute;left:497px;top:0;width:200px;height:300px;transform-origin:50% 90%';paket.innerHTML=svg(140,210,P('M10 70 C10 -14 130 -14 130 70 Q115 58 100 70 Q85 58 70 70 Q55 58 40 70 Q25 58 10 70Z','#F25C54')+P('M40 70 C40 -6 100 -6 100 70 Q85 58 70 70 Q55 58 40 70Z','#fff')+L('M12 70 L46 134 M128 70 L94 134 M70 70 V134','#8A5A46',2.6)+`<g transform="translate(25 116)">${svg(70,70,G.PAKETBILD).replace('width="100%" height="100%"','width="90" height="90"')}</g>`);lager.appendChild(paket);
    ctx.saga('Hurra! Du hittade '+l.n+'!');await ctx.tween(1500,k=>paket.style.transform=`translate(${Math.sin(k*9)*50}px,${lerp(-320,300,k)}px) rotate(${Math.sin(k*9)*10}deg)`,'linj');snd.drop();vsq+=3;
    /* tre tryck på paketet */
    let n=0;const oppna=new Promise(r=>{const t=ctx.tap(597,560,420,420,()=>{n++;snd.note(n+2);ctx.burst('smula',597,560,8,{c:'#D9A871'});ctx.tween(260,k=>paket.style.transform=`translate(0,300px) rotate(${Math.sin(k*18)*(1-k)*14}deg) scale(${1+.1*Math.sin(k*3.14)})`,'linj');if(n>=3){t.on=false;r();}});});ctx.hint(()=>({x:597,y:570}));await oppna;ctx.hint(null);snd.poof();ctx.burst('moln',597,540,16);paket.remove();rit(true);vh=-1000;vsq+=4;ctx.burst('konfetti',597,360,60);snd.yay();
    ctx.tap(597,470,620,560,()=>{vh=-760;snd.boing();ctx.burst('hjarta',597,330,6);});await ctx.wait(500);await G.sagHej(ctx,l.id);
    const rad=document.createElement('div');rad.className='endbar';rad.innerHTML=`<button class="end again" aria-label="Till globen">${svg(100,100,G.ICON.jord)}</button><button class="end go" aria-label="Nästa paket">${svg(70,70,G.PAKETBILD)}</button>`;lager.appendChild(rad);
    const slut=()=>{ctx.tween(300,k=>lager.style.opacity=1-k).then(()=>{lager.remove();ctx.root.classList.remove('fest');});upptagen=false;};rad.children[0].onclick=()=>{snd.tap();slut();valj(l);};rad.children[1].onclick=()=>{snd.tap();slut();ctx.later(350,nyttPaket);};}

  /* ---- knappar ---- */
  const knapp=(i,n,f,c)=>{const b=G.bubble(i,n,()=>{if(!flyg&&!upptagen)f();},c);ctx.root.appendChild(b);return b;};
  const passB=G.bubble(G.PASSIKON,'Resväskan med klistermärken',()=>{if(!upptagen)G.open('pass');},'tr');const badge=document.createElement('em');passB.appendChild(badge);const antal=()=>{const n=Object.keys(S.land).length;badge.textContent=n;badge.hidden=!n;};antal();
  if(S.hem){ctx.root.appendChild(passB);ctx.root.appendChild(postB);
    knapp(svg(100,100,G.BILD.hus),'Hem',()=>{if(pk)slutaPost();const l=LAND.find(q=>q.id==='SE');S.plats==='SE'&&kort?in_(l):valj(l);},'tl');
    knapp(G.RAKETIKON,'Ut i rymden',()=>{stang();G.open('raket');},'br stor');
    knapp(L('M50 24 V76 M24 50 H76',INK,13),'Zooma in',()=>zoom(st.Zt*1.55),'z1');knapp(L('M24 50 H76',INK,13),'Zooma ut',()=>zoom(st.Zt/1.55),'z2');}

  ctx.loop((dt,t)=>{if(!flyg){const d=Math.pow(.05,dt);if(!ctx.ptr.size){st.lo+=st.vlo*dt;st.la=clamp(st.la+st.vla*dt,-85,85);st.vlo*=d;st.vla*=d;if(!vald&&!pk&&t-sistRor>5&&!upptagen)st.lo+=dt*4*clamp(t-sistRor-5,0,1);}if(!upptagen)st.Z=lerp(st.Z,st.Zt,1-Math.pow(.002,dt));}
    for(const m of MO)m.lo+=m.v*dt;for(const m of MK){m.vs+=(((m.syn?1:0)-m.s)*170-m.vs*15)*dt;m.s=clamp(m.s+m.vs*dt,0,1.3);m.vh-=1300*dt;m.hop+=m.vh*dt;if(m.hop<0){m.hop=0;m.vh=0;}}
    rita(t);});

  /* ---- första gången: snurra, sedan hitta hem ---- */
  if(!S.hem){st.Zt=1;ctx.hint(()=>({from:{x:760,y:430},to:{x:420,y:430}}));(async()=>{await ctx.wait(700);await ctx.saga('Det här är jorden. Här bor vi allihop!');await ctx.saga('Snurra på den med fingret!');
      await new Promise(r=>{const off=ctx.loop(()=>{if(dragit>900||ctx.t>26){off();r();}});});ctx.hint(null);await ctx.wait(700);await ctx.saga('Nu letar vi upp ditt hem. Var ligger Sverige?');upptagen=true;st.vlo=st.vla=0;const l=LAND.find(q=>q.id==='SE'),lo=st.lo,la=st.la,d=kortast(lo,16);await ctx.tween(1900,k=>{st.lo=lo+d*k;st.la=lerp(la,58,k);st.Z=st.Zt=lerp(1,2.4,k);},'mjuk');vald=l;ctx.tween(400,k=>pop=k,'studs');snd.ding();await ctx.saga('Där är det!');await ctx.tween(700,k=>{st.Z=st.Zt=lerp(2.4,7,k);st.la=lerp(58,62,k);},'in');G.open('sverige',{valj:true});})();}
  else{ctx.hint(()=>upptagen||flyg||kort?null:pk?(ctx.t-pk.t>8?{from:{x:760,y:430},to:{x:470,y:430}}:null):{from:{x:760,y:430},to:{x:420,y:430}});if(opt.fran==='rymd')st.Zt=1;if(opt.saga)ctx.later(500,()=>ctx.saga(opt.saga));}
  /* för test */
  ctx.glob={st,NM,valj:id=>valj(LAND.find(l=>l.id===id)),get flyg(){return!!flyg;},get pk(){return pk;},pro:(lo,la)=>pro(vek(lo,la)),paket:nyttPaket};
}});
/* ikoner */
G.PAKETBILD=R(8,24,54,40,'#D9A871',5)+R(4,16,62,14,'#E9BD88',4)+R(30,16,10,48,'#F25C54')+P('M35 17 C20 -4 8 10 35 17 C62 10 50 -4 35 17Z','#F25C54');
G.POSTIKON=`<g transform="translate(12 14) scale(1.1)">${G.PAKETBILD}</g>`;
G.PASSIKON=L('M36 30 V20 Q36 14 42 14 H58 Q64 14 64 20 V30','#8A5A46',7)+R(12,28,76,54,'#C98550',10)+R(24,28,8,54,'#A9713E')+R(68,28,8,54,'#A9713E')+C(50,52,13,'#6EC3FF')+P('M42 48 Q50 40 54 48 Q50 56 44 54Z','#5CC97F')+P('M54 34 l3 6 6 1 -4 4 1 6 -6 -3 -5 3 1 -6 -5 -4 7 -1z','#FFD23F','transform="translate(6 -4)"');
G.RAKET=P('M50 4 C72 22 74 52 68 74 H32 C26 52 28 22 50 4Z','#fff')+P('M50 4 C60 12 65 22 67.5 32 H32.5 C35 22 40 12 50 4Z','#F25C54')+P('M32 50 L14 72 V88 L34 76Z M68 50 L86 72 V88 L66 76Z','#F25C54')+R(38,72,24,9,'#9AA0B5',3)+C(50,47,12,'#CFD6EA')+C(50,47,8.6,'#6EC3FF');
G.RAKETIKON=`<g transform="rotate(35 50 50) translate(6 2) scale(.88)">${G.RAKET}${P('M42 82 Q50 112 58 82Z','#FFB02E')}</g>`;
})();
