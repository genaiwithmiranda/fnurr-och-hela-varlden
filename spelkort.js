/* Startkortet före varje spel: en bild, en mening som läses upp och små bilder där handen visar vad man gör.
   Spelet ligger pausat bakom kortet och börjar när man trycker. Frågetecknet i spelet visar kortet igen.
   G.visaKort(ctx,{ikon,namn,hur,steg:[[bild,rörelse],…]},klar) · rörelser: tryck snabbt hall upp ner sida bakat rund */
(function(){
const {R,C,E,P,L,svg,fluff}=G,INK=G.COL.ink;G.KORT={};
const g=(x,y,s,h,r)=>`<g transform="translate(${x} ${y})${r?` rotate(${r})`:''} scale(${s})">${h}</g>`;
const dj=(k,o)=>g(12,2,.47,G.djurbild(k,Object.assign({h:'glad'},o))),fn=(o,e)=>g(9,2,.205,G.miniFnurr(e||'',Object.assign({skratt:1},o)));
const STRUT=P('M30 48 L50 98 L70 48Z','#E5A85E')+L('M36 54 L56 82 M64 54 L44 82','#C98540',3)+C(50,34,26,'#FFB0C6'),TRUM=(c)=>R(12,40,76,48,c||'#F25C54',12)+E(50,40,40,14,'#FFF3DC')+L('M14 48 L30 84 L46 52 L62 84 L78 50','#fff',4),PANNA=L('M66 62 L98 74','#5B5670',11)+E(42,62,40,20,'#5B5670')+E(42,58,34,14,'#3D3553'),FLAGGA=L('M30 96 V8','#8A5A46',7)+P('M32 10 h52 l-14 16 l14 16 h-52Z','#F25C54'),STANG=L('M10 98 V20 M90 98 V20','#C98550',7)+R(4,34,92,10,'#F25C54',5)+R(20,34,14,10,'#FFC526')+R(50,34,14,10,'#FFC526'),BOLL=C(50,50,40,'#fff')+P('M50 32 L66 44 L60 62 H40 L34 44Z',INK)+C(50,12,6,INK)+C(14,42,6,INK)+C(86,42,6,INK)+C(28,84,6,INK)+C(72,84,6,INK),GODIS=(x,y,c)=>P(`M${x-22} ${y-9} L${x-10} ${y} L${x-22} ${y+9}Z M${x+22} ${y-9} L${x+10} ${y} L${x+22} ${y+9}Z`,c)+C(x,y,12,c),POKAL=P('M26 14 H74 V44 Q72 66 50 68 Q28 66 26 44Z','#FFC526')+L('M26 22 H12 Q10 44 28 48 M74 22 H88 Q90 44 72 48','#FFC526',6)+R(44,66,12,14,'#E59A1E')+R(28,78,44,12,'#8A5A46',4),VAG=P('M0 74 q12 -9 25 0 t25 0 t25 0 t25 0 V100 H0Z','#4FA3E8'),LYKTA=R(38,10,24,9,'#FFC526',3)+E(50,46,34,28,'#F25C54')+R(38,72,24,9,'#FFC526',3)+L('M50 82 V98','#FFC526',4),SEGEL=L('M50 98 V6','#8A5A46',7)+P('M46 12 Q12 40 18 76 H46Z M54 20 Q86 44 82 76 H54Z','#fff'),VIND=L('M10 34 H62 Q82 34 78 20 Q72 10 62 18 M10 54 H78 Q96 54 92 70 Q86 80 76 72 M10 74 H46','#6EC3FF',7),PIL=L('M50 90 V18 M28 40 L50 16 L72 40','#22A85A',10);
const mat=k=>G.MAT[k]||G.MAT.brod;
/* vad varje spel går ut på */
const DATA={
 stapla:(v,D,i)=>['Tryck på det du vill ha, så bygger du ett högt torn. Tryck på den gröna knappen när du vill äta!',[[mat(D.mat),'tryck'],[i,''],[fn(),'']]],
 stek:(v,D)=>['Håll fingret på pannan så häller du smet. Dra uppåt, så flyger den!',[[PANNA+E(42,56,24,9,'#F7D08A'),'hall'],[PANNA+E(42,22,28,10,'#E5A85E'),'upp'],[mat('pannkaka'),'tryck']]],
 gryta:(v,D)=>['Lägg i vad du vill i grytan. Rör sedan runt med fingret!',[[P('M30 26 Q50 14 70 26 L54 90 Q50 94 46 90Z','#FF9A3D')+L('M50 22 L38 4 M50 22 V2 M50 22 L62 4','#4FBF75',6),'tryck'],[mat('gryta'),'rund'],[fn(),'']]],
 glassgubbe:()=>['Glassgubben är en busunge. Försök ta glassen! Sedan får du lura honom.',[[STRUT,'tryck'],[STRUT,'sida']]],
 kast:(v,D,i)=>[v==='gejser'?'Dra fingret neråt och släpp, så skjuter gejsern iväg Fnurr!':'Dra fingret bakåt och släpp. Tryck när den flyger, så hoppar den till!',[[i,v==='gejser'?'ner':'bakat'],[g(20,6,.7,i,-14)+L('M4 84 Q14 74 20 62 M22 92 Q32 82 38 70','#B9D9F5',6),'tryck'],[FLAGGA,'']]],
 mal:(v)=>['Dra bollen mot målet! Sedan står du i mål och räddar.'.replace('bollen',v==='hockey'?'pucken':'bollen'),[[v==='hockey'?E(50,58,40,16,INK)+R(10,44,80,14,INK)+E(50,44,40,16,'#5B5670'):BOLL,'upp'],[fn({armar:1}),'sida'],[POKAL,'']]],
 lopp:(v,D,i)=>['Tryck så fort du kan, så springer du fortare! Dra upp och ner för att byta bana.',[[i,'snabbt'],[i,'upp'],[R(6,8,88,40,'#fff')+[0,1,2,3,4,5,6,7].map(a=>[0,1].map(b=>(a+b)%2?R(6+a*11,8+b*20,11,20,INK):'').join('')).join('')+L('M8 98 V8 M92 98 V8','#8A5A46',7),'']]],
 kross:(v,D,i)=>['Dra fingret högt upp så blir Fnurr stark. Dra sedan snabbt neråt!',[[fn({armar:1}),'upp'],[i,'ner']]],
 trumma:(v,D)=>['Slå på trummorna precis som du vill. När du är tyst härmar djuren dig!',[[TRUM(),'snabbt'],[dj(D.djur[0],{arm:1}),'']]],
 drak:(v,D,i)=>['Dra draken med fingret och ät lyktorna, så blir den längre!',[[i,'sida'],[LYKTA,'']]],
 pinata:(v,D,i)=>['Svep och slå på piñatan tills den går sönder. Fånga sedan godiset!',[[i,'sida'],[GODIS(26,20,'#F25C54')+GODIS(72,34,'#FFC526')+GODIS(40,60,'#5CC97F')+GODIS(74,80,'#6EC3FF'),''],[fn(),'sida']]],
 smet:(v,D,i)=>['Tryck på djuren när de tittar fram, så kastar du! Tryck på det som kommer mot dig.',[[dj(D.djur[0],{h:'oj',arm:1}),'tryck'],[i,'tryck']]],
 vakt:(v,D,i)=>['Vakten får inte skratta. Prova allt roligt du hittar, så skrattar vakten till slut!',[[P('M20 90 Q30 40 76 8 Q84 40 50 72 Z','#6EC3FF')+L('M16 96 L62 34','#fff',4),'tryck'],[i,'rund'],[dj(D.djur[0],{h:'glad',arm:1}),'']]],
 limbo:()=>['Dra Fnurr under pinnen. Håll fingret lågt, så blir Fnurr platt!',[[STANG+g(22,58,1,`<g transform="scale(.13 .085)">${G.miniFnurr('',{skratt:1})}</g>`),'sida'],[STANG+g(24,76,1,`<g transform="scale(.14 .05)">${G.miniFnurr('',{skratt:1})}</g>`),'']]],
 dyk:(v,D,i)=>['Dra med fingret så simmar Fnurr. Hitta tio fiskar, så kommer någon jättestor!',[[R(0,0,100,100,'#BDE6FF')+fn(),'sida'],[i,'']]],
 grav:(v,D,i)=>['Gräv med fingret i sanden och hitta alla bitar. Sedan händer något!',[[P('M0 40 Q50 22 100 40 V100 H0Z','#E8BE86')+E(50,70,24,14,'#B98A5E'),'rund'],[i,'']]],
 klipp:(v,D,i)=>['Dra maskinen över ullen och klipp precis som du vill. Du kan färga också!',[[i,'rund'],[R(30,34,40,60,'#FF8FC7',10)+R(38,18,24,18,INK,5)+C(50,12,7,'#8C95B8')+C(50,64,12,'#fff','opacity=".5"'),'tryck']]],
 sumo:(v,D,i)=>['Dra Fnurr och putta ut den andra ur ringen! Tryck på Fnurr, så stampar han.',[[i,'sida'],[fn({armar:1}),'tryck']]],
 sushi:()=>['Dra ut riset, lägg på det du vill ha och rulla ihop!',[[R(8,22,84,60,'#2F4A3E',8)+[[24,40],[44,36],[34,56],[56,54],[70,42]].map(([x,y])=>C(x,y,13,'#fff')).join(''),'rund'],[mat('raka'),'tryck'],[mat('sushi'),'upp']]],
 vasa:(v,D,i)=>['Lasta skeppet precis som du vill. Hissa seglen och blås!',[[R(14,48,62,22,INK,10)+C(24,58,14,'#5B5670')+C(28,80,13,'#8A5A46')+C(60,80,13,'#8A5A46'),'tryck'],[SEGEL,'tryck'],[VIND,'sida']]],
 tur:(v,D,i)=>v==='kite'||v==='ballong'?['Håll fingret där du vill flyga. Fånga alla stjärnor!',[[i,'hall'],[G.STJARNA,'']]]:['Tryck för att hoppa. Tryck en gång till i luften, så blir det en volt!',[[i,'tryck'],[G.STJARNA,'']]]};
/* nya spel lägger till sina kort här */
G.KORTDATA=DATA;
G.kortFor=(id,v,D,ikon,namn)=>{const d=DATA[id];if(!d)return null;const [hur,steg]=d(v,D,ikon);return{ikon,namn,hur,steg};};
G.visaKort=(ctx,k,klar)=>{const HAND=document.getElementById('hand').innerHTML,F=['#DDF1FF','#FFF0C2','#FFE1E8'],d=document.createElement('div');d.className='panel startkort';
  d.innerHTML=`<div class="skort"><h1>${k.namn}</h1><p>${k.hur}</p><div class="stegen">${k.steg.map(([b,r],i)=>`${i?`<u>${svg(60,60,L('M12 30 H46 M32 14 L48 30 L32 46','#C9BFE0',9))}</u>`:''}<i class="r-${r||'x'}" style="background:${F[i%3]}"><em>${svg(100,100,b)}</em>${r?`<b>${HAND}</b>`:''}</i>`).join('')}</div>${k.lar?`<div class="visste"><span>${svg(100,100,G.larbild(k.lar))}</span><em></em></div>`:''}<button class="kor" aria-label="Börja">${svg(100,100,P('M36 24 L76 50 L36 76Z','#fff','stroke="#fff" stroke-width="10" stroke-linejoin="round"'))}</button><button class="lyssna" aria-label="Lyssna igen">${svg(100,100,P('M20 40 H36 L56 22 V78 L36 60 H20Z','#4A9BEA')+L('M66 36 Q78 50 66 64 M76 26 Q96 50 76 74','#4A9BEA',7))}</button></div>`;
  if(k.lar)d.querySelector('.visste em').textContent=k.lar.t;ctx.root.appendChild(d);ctx.paus=4;const lasa=()=>{G.tystna();G.tala(k.hur+(k.lar?' Visste du det här? '+k.lar.t:''));};lasa();const t0=performance.now();let slut=false;
  const bort=()=>{if(slut)return;slut=true;G.tystna();G.snd.ding();d.classList.add('ut');ctx.paus=0;setTimeout(()=>d.remove(),G.fast?0:260);klar&&klar();};
  d.querySelector('.lyssna').onclick=e=>{e.stopPropagation();lasa();};d.querySelector('.kor').onclick=e=>{e.stopPropagation();bort();};d.onclick=()=>{if(performance.now()-t0>600)bort();};ctx.kort=bort;return d;};
/* knappen med frågetecken */
G.fraga=(ctx,k)=>{const b=G.bubble(`<text x="50" y="76" text-anchor="middle" font-family="DynaPuff" font-weight="600" font-size="74" fill="#4A9BEA">?</text>`,'Hur gör man?',()=>{if(!ctx.paus&&!ctx.won)G.visaKort(ctx,k);},'fraga');ctx.root.appendChild(b);return b;};
})();
