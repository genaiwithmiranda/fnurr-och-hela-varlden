/* Rymdvännerna: 64 små runda figurer, åtta från varje planet. G.KNYTT[planet][0–7], G.knyttbild(planet,n,min) = svg i 120×120 med kroppen mitt i.
   Rad: namn|färg|andra färgen|form|topp|mönster|ögon|mun|röst */
(function(){
const {R,C,E,P,L,fluff}=G,INK=G.COL.ink;
const RAD={
manen:`Plupp|#CFD6EE|#AEB8DA|rund|antenn|krat|1|le|1.7
Krattis|#E3DDF6|#BFB3E3|flu|oron|krat|2|tand|1.3
Mumla|#B9C4E6|#95A4D2|agg|tofs|mage|2|oh|.8
Ostis|#FFE08A|#F0BE4B|rund|spets|hal|2|le|1.5
Luna|#F3EEFF|#CDBDF2|flu|tva|stjarna|2|le|1.9
Bling|#A9D8F5|#7FB9E2|kub|antenn|prick|3|tand|1.2
Gry|#D9DDEB|#A8AFC8|tagg|ingen|krat|1|oh|1.05
Hoppsa|#C9F0DE|#8ED6B5|rund|kanin|mage|2|tand|1.65`,
merkurius:`Kvick|#FFB05C|#7FC8F5|rund|vingar|halv|2|le|1.8
Glöda|#FF8A5C|#FFD23F|tagg|flamma|mage|2|tand|1.1
Frysa|#A5DDFB|#fff|flu|tofs|prick|2|oh|1.6
Zappa|#FFD23F|#F59A3C|kub|blixt|rand|1|le|1.95
Pilen|#F2917C|#C95F4C|agg|spets|rand|2|tand|1.45
Solvi|#FFE27A|#FFB02E|flu|flamma|ingen|2|le|1.3
Rusch|#8FC1F2|#5C97D8|rund|vingar|stjarna|3|oh|1.7
Blinka|#C7B0F5|#FFB05C|rund|tva|halv|1|tand|1.5`,
venus:`Poppis|#FFF3D0|#FFD66E|flu|ingen|prick|2|le|1.6
Smöris|#FFDE73|#F2B636|kub|tofs|mage|2|tand|1.15
Dimma|#F7E6F2|#E3B9D6|flu|moln|ingen|1|oh|1.4
Puhla|#FFB98A|#F08B55|rund|horn|mage|2|oh|.85
Kola|#D99A5B|#B47636|kub|oron|rand|2|le|1.25
Ångis|#F2D7C4|#D9A98A|agg|moln|prick|3|tand|1.75
Gullan|#FFC95C|#F09A2E|rund|tva|stjarna|2|le|1.9
Mullret|#E8895C|#B85B38|tagg|horn|mage|1|tand|.7`,
mars:`Rosti|#E8714E|#B84C30|kub|magnet|prick|2|le|1.2
Skruvis|#B9C0D4|#8089A6|rund|skruv|rand|1|tand|1.6
Mutter|#F49A6B|#CE6A3E|mutter|ingen|mage|2|oh|.9
Plåtis|#9FC3D9|#6D95B0|kub|antenn|prick|2|le|1.45
Magna|#F25C6E|#fff|rund|magnet|halv|2|tand|1.75
Dammis|#F0B08C|#D38860|flu|tofs|ingen|1|oh|1.3
Rubin|#E0486A|#FF8FA8|tagg|krona|stjarna|2|le|1.85
Bulta|#D98A5C|#8E4F33|mutter|skruv|krat|3|tand|1`,
jupiter:`Virvla|#F2B27A|#D97B4A|rund|tva|virvel|2|le|1.5
Randis|#F8E3C0|#D9976A|rund|oron|rand|2|tand|1.2
Bullen|#E5AE73|#B97A43|flu|ingen|virvel|2|le|.75
Stormis|#D96F4C|#F6C39A|tagg|horn|virvel|1|oh|.9
Snurran|#FFCE9E|#EE8E5C|agg|tofs|rand|3|tand|1.8
Klumpen|#C98F66|#8E5A3B|kub|ingen|mage|1|le|.6
Rulle|#F7D08A|#E09B3D|rund|spets|virvel|2|oh|1.35
Jätten|#EFA27E|#C4633F|flu|horn|rand|2|tand|.55`,
saturnus:`Ringla|#F6DC98|#D9A94E|rund|ring|ingen|2|le|1.55
Halkis|#A9E6F7|#5EBFDD|rund|tofs|mage|2|oh|1.7
Isa|#DDF6FF|#9BD9F2|tagg|krona|ingen|2|le|1.9
Glitter|#D8C2FF|#A98BF0|flu|ring|stjarna|1|tand|1.65
Slinka|#8ED8E8|#4FAFC6|agg|tva|rand|2|le|1.25
Kristall|#F9BFE0|#E88CC0|kub|krona|prick|2|tand|1.8
Skrinna|#FFE9B8|#E8BE62|rund|ring|mage|3|oh|1.4
Frostis|#C3E3FF|#85B8EE|flu|kanin|prick|2|le|1.05`,
uranus:`Kullis|#8FE3DC|#4DBDB5|rund|oron|mage|2|le|1.5
Snedis|#A5E5E8|#5FB9C9|kub|antenn|halv|1|tand|1.3
Vippa|#C2F5D8|#79D6A4|agg|blad|prick|2|oh|1.85
Tippa|#7FD3E8|#3FA3C2|flu|tva|rand|2|le|1.6
Gäspis|#B5D9F0|#7FAFD6|rund|tofs|mage|2|gasp|.7
Luktis|#CFE68A|#94BA3F|flu|moln|prick|3|tand|.95
Uppner|#9BE8C4|#4FBF8F|rund|blad|virvel|2|le|1.7
Rullan|#A7C9FF|#6A97EB|tagg|ingen|stjarna|1|oh|1.15`,
neptunus:`Susen|#7FA8FF|#4A74E0|rund|propeller|mage|2|le|1.5
Pusta|#A8C4FF|#6E93F0|flu|moln|ingen|2|oh|1.75
Brisa|#8CD6F7|#4BA8DB|agg|vingar|rand|2|le|1.9
Vindis|#5C86EE|#A9C6FF|rund|propeller|virvel|1|tand|1.2
Blåsa|#B0B8FF|#7C86EA|flu|tofs|prick|3|oh|1.05
Flaxis|#6FC1E8|#fff|kub|vingar|halv|2|tand|1.65
Djupis|#3F63C9|#7FA0F5|rund|antenn|prick|2|le|.6
Virvelina|#C9A8FF|#8F68E0|agg|propeller|virvel|2|tand|1.8`
};
G.KNYTT={};for(const v in RAD)G.KNYTT[v]=RAD[v].split('\n').map(r=>{const [n,c,c2,form,topp,mon,o,mun,ton]=r.split('|');return{n,c,c2,form,topp,mon,o:+o,mun,ton:+ton};});
const FORM={rund:c=>C(60,62,44,c),flu:c=>P(fluff(60,62,42,42,12),c),agg:c=>P('M60 16 C92 16 106 52 104 72 C102 96 84 106 60 106 C36 106 18 96 16 72 C14 52 28 16 60 16Z',c),kub:c=>R(18,20,84,86,c,28),tagg:c=>{let d='';for(let i=0;i<22;i++){const a=i/22*6.2832-1.571,r=i%2?37:49;d+=(i?'L':'M')+(60+Math.cos(a)*r).toFixed(1)+' '+(62+Math.sin(a)*r).toFixed(1);}return P(d+'Z',c,`stroke="${c}" stroke-width="6" stroke-linejoin="round"`);},mutter:c=>P('M38 20 H82 L106 62 L82 104 H38 L14 62Z',c,`stroke="${c}" stroke-width="10" stroke-linejoin="round"`)};
const TOPP={ingen:()=>'',
 antenn:(c,d)=>L('M60 24 Q58 10 66 4',d,5)+C(68,3,8,'#FFD23F'),tva:(c,d)=>L('M46 26 Q40 10 30 6 M74 26 Q80 10 90 6',d,5)+C(29,6,7,c)+C(91,6,7,c),
 oron:(c,d)=>C(26,28,16,c)+C(94,28,16,c)+C(26,28,8,d)+C(94,28,8,d),spets:(c,d)=>P('M20 44 L16 6 L48 24Z M100 44 L104 6 L72 24Z',c)+P('M24 34 L22 16 L38 26Z M96 34 L98 16 L82 26Z',d),kanin:(c,d)=>E(42,14,10,24,c,'transform="rotate(-12 42 14)"')+E(80,14,10,24,c,'transform="rotate(14 80 14)"')+E(42,14,4.5,15,d,'transform="rotate(-12 42 14)"')+E(80,14,4.5,15,d,'transform="rotate(14 80 14)"'),
 horn:(c,d)=>P('M30 34 Q12 20 18 4 Q32 10 46 24Z M90 34 Q108 20 102 4 Q88 10 74 24Z','#FFF3DC'),tofs:(c,d)=>L('M60 24 Q54 8 42 8 M60 24 Q62 4 60 2 M60 24 Q68 8 80 10',d,6),blad:(c,d)=>L('M60 24 V10','#3FBF6F',5)+P('M60 12 Q42 -4 32 8 Q44 20 60 12Z M60 12 Q78 -4 88 8 Q76 20 60 12Z','#5CC97F'),
 krona:(c,d)=>P('M34 30 L30 4 L46 20 L60 -2 L74 20 L90 4 L86 30Z',d)+P('M60 -2 L66 18 L60 26 L52 18Z','#fff','opacity=".6"'),flamma:(c,d)=>P('M36 30 Q30 12 42 2 Q44 12 52 14 Q50 0 62 -4 Q64 10 72 12 Q74 4 82 2 Q92 16 84 30Z','#FF7A3D')+P('M46 30 Q44 18 54 12 Q58 20 64 10 Q74 18 74 30Z','#FFD23F'),
 blixt:()=>P('M64 -4 L48 16 H60 L52 32 L76 10 H64 L72 -4Z','#fff'),moln:()=>P(fluff(60,16,30,14,8),'#fff'),vingar:(c,d)=>P('M20 56 Q-8 44 0 22 Q22 28 32 46Z M100 56 Q128 44 120 22 Q98 28 88 46Z','#fff'),
 magnet:()=>P('M40 26 V14 A20 20 0 0 1 80 14 V26 H68 V14 A8 8 0 0 0 52 14 V26Z','#F25C54')+R(40,16,12,10,'#fff')+R(68,16,12,10,'#fff'),skruv:()=>R(54,8,12,18,'#8089A6')+R(42,-2,36,14,'#CFD6EA',6)+R(48,3,24,4,'#8089A6',2),
 propeller:()=>R(57,8,6,18,'#F25C54')+E(38,8,22,6,'#FFD23F')+E(82,8,22,6,'#6EC3FF')+C(60,8,5,'#fff'),ring:()=>''};
const klipp=(f,id,x)=>`<clipPath id="${id}">${FORM[f]('#000')}</clipPath><g clip-path="url(#${id})">${x}</g>`;
const MON={ingen:()=>'',mage:d=>E(60,96,30,26,d,'opacity=".55"'),krat:d=>[[30,44,8],[92,60,9],[36,92,7],[80,98,6],[78,28,6]].map(q=>C(...q,d)).join(''),hal:d=>[[28,50,8],[94,56,10],[40,96,9],[84,96,6],[66,26,5]].map(q=>C(...q,d)).join(''),prick:d=>[[26,56],[94,56],[34,30],[86,30],[30,84],[90,84],[60,22]].map(q=>C(...q,5,d)).join(''),
 rand:d=>R(0,26,120,11,d)+R(0,84,120,9,d)+R(0,100,120,9,d),halv:d=>R(60,0,60,124,d),virvel:d=>L('M60 94 q9 -9 17 0 q3 12 -13 14 q-24 0 -23 -17 q3 -17 25 -15',d,6),stjarna:d=>P('M60 86 L65 97 L77 98 L68 106 L71 118 L60 111 L49 118 L52 106 L43 98 L55 97Z',d)};
let nr=0;
/* min: '' vanlig, 'glad' blundar av skratt, 'pratar', 'sover' */
G.knyttbild=(v,n,min)=>{const k=G.KNYTT[v][n],y=56,ink=INK;const pl=k.o===1?[[60,16]]:k.o===3?[[38,11],[60,14],[82,11]]:[[42,13],[78,13]];
  const og=pl.map(([x,r])=>min==='glad'?L(`M${x-r*.8} ${y+3} q${r*.8} ${-r*1.1} ${r*1.6} 0`,ink,5):min==='sover'?L(`M${x-r*.8} ${y} q${r*.8} ${r*.9} ${r*1.6} 0`,ink,4.5):C(x,y,r,'#fff')+C(x,y+1,r*.6,ink)+C(x+r*.24,y-r*.24,r*.22,'#fff')).join('');
  const mu=min==='pratar'?E(60,80,9,9,ink)+E(60,84,5,3.6,'#F25C54'):min==='glad'?P('M48 74 Q60 94 72 74Z',ink):min==='sover'?E(60,78,4,3.4,ink):{le:L('M50 75 Q60 85 70 75',ink,4.6),tand:P('M46 73 Q60 90 74 73Z',ink)+R(55,73.4,10,6,'#fff',2),oh:E(60,79,6,7,ink),gasp:E(60,82,11,13,ink)+E(60,89,7,5,'#FF7FA8')}[k.mun];
  const rg=(a,b)=>k.topp==='ring'?`<path d="${a}" fill="none" stroke="${b}" stroke-width="9" stroke-linecap="round" transform="rotate(-10 60 66)"/>`:'';
  return rg('M4 66 A56 15 0 0 1 116 66','#C9A66B')+TOPP[k.topp](k.c,k.c2)+FORM[k.form](k.c)+klipp(k.form,'kn'+(nr++),MON[k.mon](k.c2)+P('M0 120 V70 Q40 118 120 60 V120Z',INK,'opacity=".07"'))+og+mu+E(28,72,6,4,'#FF7FA0','opacity=".55"')+E(92,72,6,4,'#FF7FA0','opacity=".55"')+rg('M4 66 A56 15 0 0 0 116 66','#EBCB8A').replace(/66 A56 15 0 0 0/,'66 A56 15 0 0 0');};
/* Fnurr hoprullad till en boll */
G.fnurrboll=min=>P('M60 24 C48 12 52 -6 68 -8 C82 -8 84 8 74 10 C68 10 66 6 68 3 C61 6 62 14 68 24Z','#A68CEB')+P(fluff(60,62,46,45,14),'#B79CFF')+P('M26 34 C2 28 -6 54 2 74 C6 84 18 82 21 74 C24 62 28 54 36 50Z M94 34 C118 28 126 54 118 74 C114 84 102 82 99 74 C96 62 92 54 84 50Z','#A68CEB')+P('M2 70 C4 82 16 83 20 74 C17 67 8 64 2 70Z M118 70 C116 82 104 83 100 74 C103 67 112 64 118 70Z','#FF8FC7')+(min==='glad'?L('M31 58 q11 -14 22 0 M67 58 q11 -14 22 0',INK,5.5):min==='sover'?L('M31 54 q11 12 22 0 M67 54 q11 12 22 0',INK,5):C(42,54,15,'#fff')+C(78,54,15,'#fff')+C(43,56,9,INK)+C(77,56,9,INK)+C(46,52,3.2,'#fff')+C(80,52,3.2,'#fff'))+(min==='glad'||min==='pratar'?P('M46 74 Q60 98 74 74Z',INK)+E(60,86,7,4,'#FF7FA8'):L('M50 77 Q60 87 70 77',INK,5))+E(26,72,7,5,'#FF7FA0','opacity=".6"')+E(94,72,7,5,'#FF7FA0','opacity=".6"');
G.antalVanner=v=>{const s=G.S.vanner||{};return (v?[v]:G.JAKT).reduce((n,p)=>n+G.KNYTT[p].filter((_,i)=>s[p+i]).length,0);};
G.JAKT=['manen','merkurius','venus','mars','jupiter','saturnus','uranus','neptunus'];
/* färdiga bilder för canvas. Kroppens mitt ligger i bildens mitt */
const RS=new Map();G.rullsprite=(id,min,k)=>{k=k||1.7;const ny=id+'|'+(min||'')+'|'+k;if(RS.has(ny))return RS.get(ny);const m=/^([a-z]+)(\d)$/.exec(id||'');const sp=G.sprite(160,160,`<g transform="translate(20 18)">${m&&G.KNYTT[m[1]]?G.knyttbild(m[1],+m[2],min||''):G.fnurrboll(min||'')}</g>`,k);RS.set(ny,sp);return sp;};
G.rullbild=(id,min)=>{const m=/^([a-z]+)(\d)$/.exec(id||'');return m&&G.KNYTT[m[1]]?G.knyttbild(m[1],+m[2],min||''):G.fnurrboll(min||'');};
G.rullnamn=id=>{const m=/^([a-z]+)(\d)$/.exec(id||'');return m&&G.KNYTT[m[1]]?G.KNYTT[m[1]][+m[2]]:{n:'Fnurr',ton:1.4};};
})();
