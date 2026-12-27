/* Italienska ord och figurerna på torget. G.ORD[nyckel]={it,sv,b}. G.sagOrd visar ordet, säger det på italienska och sedan på svenska */
(function(){
const {R,C,E,P,L,fluff,svg}=G,INK=G.COL.ink,BL=G.BILD;
const tomat=E(50,56,36,32,'#F25C54')+E(38,46,9,6,'#FF9C93')+P('M50 30 L38 20 L46 30 L30 32 L46 36 L50 46 L54 36 L70 32 L54 30 L62 20Z','#4FA56C');
const citron=P('M8 54 Q14 24 50 24 Q84 24 88 48 L96 52 L88 60 Q82 84 50 84 Q14 84 8 54Z','#FFD93B')+E(38,42,12,7,'#FFF0A0')+P('M80 30 Q92 14 98 24 Q94 36 80 30Z','#5CC97F');
const aub=P('M62 26 Q92 40 80 72 Q64 100 34 88 Q10 74 26 52 Q44 42 62 26Z','#6B4A9A')+E(40,66,8,14,'#9A7BC8','transform="rotate(30 40 66)"')+P('M52 32 Q60 14 78 14 L84 8 L90 14 L84 22 Q86 34 74 40 Q62 38 52 32Z','#4FA56C');
const mozz=P('M4 58 Q8 98 50 98 Q92 98 96 58Z','#6FA8DC')+E(50,58,46,17,'#A9CDEB')+E(50,54,36,30,'#fff')+E(38,42,11,6,'#E6F0FC')+P('M4 60 Q50 88 96 60 Q90 98 50 98 Q10 98 4 60Z','#6FA8DC');
const basil=P('M50 60 Q20 58 14 28 Q46 22 54 52Z','#4FA56C')+P('M50 60 Q80 58 86 28 Q54 22 46 52Z','#5CC97F')+P('M50 94 Q24 84 32 58 Q50 54 50 94Z','#5CC97F')+P('M50 94 Q76 84 68 58 Q50 54 50 94Z','#4FA56C')+L('M22 34 Q38 44 48 56 M78 34 Q62 44 52 56','#2F8F55',3);
const svamp=R(38,48,24,40,'#FFF3DC',10)+P('M10 54 Q12 16 50 16 Q88 16 90 54 Q70 62 50 60 Q30 62 10 54Z','#C98F6B')+C(34,36,6,'#E3B491')+C(62,32,8,'#E3B491');
const oliv=C(36,58,24,'#5B6B3A')+C(36,58,9,'#F25C54')+C(68,46,20,'#7A8C4A')+C(68,46,7,'#F25C54')+L('M52 36 Q60 14 80 14','#5CC97F',5);
const ananas=E(50,66,26,32,'#FFC526')+L('M30 54 L66 90 M28 70 L52 94 M40 40 L74 74 M70 54 L34 90 M72 70 L48 94 M60 40 L26 74','#E09A1F',3)+P('M50 38 L36 6 L46 20 L50 0 L54 20 L64 6Z M50 38 L22 16 L42 26Z M50 38 L78 16 L58 26Z','#4FA56C');
const jordg=P('M50 94 Q14 66 18 40 Q30 24 50 32 Q70 24 82 40 Q86 66 50 94Z','#F25C54')+[[34,48],[50,52],[66,48],[42,66],[58,66],[50,80]].map(([x,y])=>E(x,y,2.6,3.8,'#FFE08A')).join('')+P('M50 34 L32 22 L44 24 L50 10 L56 24 L68 22Z','#4FA56C');
const choko=R(14,22,72,56,'#7A4B36',8)+[0,1,2].map(i=>[0,1].map(j=>R(20+i*22,28+j*23,17,18,'#8F5B42',4)).join('')).join('');
const pist=E(50,54,34,24,'#E3C79A')+P('M18 50 Q50 18 82 50 Q50 40 18 50Z','#F0DDB8')+E(50,52,24,10,'#8FC46B');
const kula=(c,c2)=>C(50,46,32,c)+E(38,34,9,6,c2)+P('M18 52 Q26 70 34 60 Q42 74 52 62 Q60 74 68 60 Q76 68 82 52Z',c);
const strut=P('M24 46 L50 98 L76 46Z','#E9B06A')+L('M34 50 L58 84 M48 48 L66 72 M66 50 L42 84 M52 48 L34 70','#C98F45',3);
const vatten=P('M50 8 Q84 52 78 70 Q72 94 50 94 Q28 94 22 70 Q16 52 50 8Z','#6EC3FF')+P('M34 66 Q34 82 48 84','none','stroke="#E6F6FF" stroke-width="6" stroke-linecap="round"');
const mynt=C(50,50,38,'#FFC526')+C(50,50,29,'#FFD96B')+P('M50 30 L55 44 L70 44 L58 53 L62 68 L50 59 L38 68 L42 53 L30 44 L45 44Z','#E09A1F');
const katt=P('M22 44 L22 12 L44 30Z M78 44 L78 12 L56 30Z','#8C95B8')+E(50,54,36,32,'#8C95B8')+G.og(36,48,7)+G.og(64,48,7)+P('M46 60 h8 l-4 5Z','#FF8FA3')+L('M50 65 q-6 8 -12 3 M50 65 q6 8 12 3',INK,3)+L('M18 58 H4 M18 64 L6 70 M82 58 H96 M82 64 L94 70','#5B5470',3);
const duva=P('M22 60 Q20 30 44 24 Q58 18 66 32 Q72 48 94 60 Q80 80 52 80 Q28 80 22 60Z','#A9B2CC')+P('M44 50 Q66 42 88 62 Q70 74 50 68Z','#8C95B8')+C(44,36,16,'#8C95B8')+G.og(40,33,5)+P('M28 36 L14 41 L28 45Z','#FFB02E')+P('M32 50 Q44 58 58 50 L58 56 Q44 64 32 56Z','#5CC9A7')+L('M46 80 V92 M58 80 V92','#FF8A6B',5);
const ros=C(50,40,26,'#F25C9A')+P('M34 40 Q50 18 66 40 Q50 60 34 40Z','#FF8FC0')+C(50,40,8,'#D9407E')+L('M50 66 V96','#4FA56C',6)+P('M50 82 Q32 80 28 66 Q46 66 50 82Z','#5CC97F');
const eld=P('M50 96 C14 96 8 60 26 40 C28 54 36 54 38 48 C34 26 48 12 60 4 C58 22 74 28 76 44 C80 40 82 36 81 30 C98 50 92 96 50 96Z','#FF8A3D')+P('M50 96 C28 96 26 72 38 60 C40 68 46 68 48 60 C48 48 54 42 58 38 C58 52 72 56 70 74 C70 90 62 96 50 96Z','#FFC526');
const tal=(n,c)=>C(50,50,42,c)+`<text x="50" y="70" text-anchor="middle" font-family="Sour Gummy" font-weight="600" font-size="${n>9?48:58}" fill="#fff">${n}</text>`;
const ORD=G.ORD={
  ciao:{it:'Ciao',sv:'hej',b:BL.hus?P('M20 26 Q20 12 34 12 H76 Q90 12 90 26 V54 Q90 68 76 68 H50 L30 88 V68 Q20 66 20 54Z','#6EC3FF')+G.le(55,38,14,'#fff'):''},
  grazie:{it:'Grazie',sv:'tack',b:P('M50 88 C8 60 8 18 34 16 Q46 16 50 30 Q54 16 66 16 C92 18 92 60 50 88Z','#F25C9A')},
  nonna:{it:'Nonna',sv:'mormor eller farmor',b:''},
  pomodoro:{it:'Pomodoro',sv:'tomat',b:tomat},mozzarella:{it:'Mozzarella',sv:'mjuk vit ost',b:mozz},basilico:{it:'Basilico',sv:'basilika',b:basil},
  limone:{it:'Limone',sv:'citron',b:citron},melanzana:{it:'Melanzana',sv:'aubergine',b:aub},funghi:{it:'Funghi',sv:'svampar',b:svamp},olive:{it:'Olive',sv:'oliver',b:oliv},ananas:{it:'Ananas',sv:'ananas',b:ananas},
  rosa:{it:'Rosa',sv:'ros',b:ros},acqua:{it:'Acqua',sv:'vatten',b:vatten},moneta:{it:'Moneta',sv:'mynt',b:mynt},gatto:{it:'Gatto',sv:'katt',b:katt},piccione:{it:'Piccione',sv:'duva',b:duva},
  gelato:{it:'Gelato',sv:'glass',b:strut+`<g transform="translate(14 -4) scale(.72)">${kula('#FF9DB5','#FFD0DC')}</g>`},fragola:{it:'Fragola',sv:'jordgubbe',b:jordg},cioccolato:{it:'Cioccolato',sv:'choklad',b:choko},pistacchio:{it:'Pistacchio',sv:'pistagenöt',b:pist},
  pizza:{it:'Pizza',sv:'pizza',b:BL.pizza},forno:{it:'Forno',sv:'ugn',b:P('M8 92 V46 Q8 10 50 10 Q92 10 92 46 V92Z','#C98F6B')+P('M26 92 V54 Q26 32 50 32 Q74 32 74 54 V92Z',INK)+`<g transform="translate(29 48) scale(.42)">${eld}</g>`},
  formaggio:{it:'Formaggio',sv:'ost',b:P('M8 62 L78 22 Q94 34 94 62Z','#FFE08A')+P('M8 62 H94 V84 Q94 88 90 88 H12 Q8 88 8 84Z','#FFC94D')+E(34,75,9,7,'#E9A92F')+E(66,72,7,5,'#E9A92F')+E(82,81,5,4,'#E9A92F')+E(66,45,9,5,'#F2C14A')},
  mattarello:{it:'Mattarello',sv:'kavel',b:`<g transform="rotate(-35 50 50)">${R(0,43,100,14,'#A9713E',7)+R(17,32,66,36,'#E3A866',10)+R(23,37,54,7,'#F0C48D',3)}</g>`},
  pesto:{it:'Pesto',sv:'grön sås av basilika',b:P('M8 46 Q12 90 50 90 Q88 90 92 46Z','#E08A5B')+E(50,46,42,16,'#F0B08A')+E(50,47,35,12,'#5FAE5B')+E(40,44,10,3.5,'#9AD086')+`<g transform="translate(44 6) scale(.38)">${basil}</g>`},
  colosseo:{it:'Colosseo',sv:'en jättegammal arena',b:BL.colosseum},buonissimo:{it:'Buonissimo',sv:'jättegott',b:C(50,50,40,'#FFD23F')+L('M28 42 q8 -10 16 0 M56 42 q8 -10 16 0',INK,5)+P('M28 56 Q50 88 72 56Z',INK)+E(56,72,10,7,'#FF8FA3')},
  mammamia:{it:'Mamma mia',sv:'oj oj oj',b:C(50,50,40,'#FFB02E')+C(36,42,10,'#fff')+C(64,42,10,'#fff')+C(36,42,5,INK)+C(64,42,5,INK)+E(50,70,9,12,INK)}
};
['uno','due','tre','quattro','cinque','sei','sette','otto','nove','dieci'].forEach((w,i)=>ORD[w]={it:w[0].toUpperCase()+w.slice(1),sv:['ett','två','tre','fyra','fem','sex','sju','åtta','nio','tio'][i],b:tal(i+1,['#F25C54','#FF9A3D','#E3A22B','#3FA968','#2FA7A0','#3E8FE0','#5B6FD8','#8A5FD0','#C654B0','#E0508A'][i])});
G.KULA=kula;G.STRUT=strut;G.ELDEN=eld;G.RAKNA=['uno','due','tre','quattro','cinque','sei','sette','otto','nove','dieci'];

/* kortet med ordet. {kort:true} = bara italienska, {ton,fart} = vem som talar */
G.sagOrd=(ctx,k,o)=>{o=o||{};const w=ORD[k],S=G.S,forsta=!S.ord[k];S.ord[k]=(S.ord[k]||0)+1;G.save();
  if(ctx.ordk)ctx.ordk.remove();const d=ctx.ordk=document.createElement('div');d.className='ordkort'+(forsta?' ny':'');d.innerHTML=`${w.b?`<i>${svg(100,100,w.b)}</i>`:''}<span><b>${w.it}!</b><em>${w.sv}</em></span>`;ctx.root.appendChild(d);
  if(forsta){G.snd.twinkle();ctx.burst('stjarna',597,120,12);}const bort=ctx.ordbort;if(bort)bort();ctx.ordbort=ctx.later(o.ms||3000,()=>{d.classList.add('ut');ctx.later(300,()=>d.remove());});
  const l=ctx.saga(w.it+'!',{lang:'it',fart:o.fart||.82,ton:o.ton||1.1}),mitt=G.sagt;return l.then(()=>(G.sagt!==mitt||o.kort||(!forsta&&S.ord[k]>3))?0:ctx.saga(w.sv+'.',{ton:1.05}));};

/* ---- figurerna: rita(humör,g) ---- */
const og2=(x1,x2,y,r,h)=>h==='glad'?L(`M${x1-r} ${y+3} q${r} ${-r*1.5} ${r*2} 0 M${x2-r} ${y+3} q${r} ${-r*1.5} ${r*2} 0`,INK,r*.45):G.og(x1,y,r)+G.og(x2,y,r);
const mu2=(x,y,q,h)=>h==='oj'?E(x,y+q*.4,q*.5,q*.65,INK):P(`M${x-q} ${y} Q${x} ${y+q*1.6} ${x+q} ${y}Z`,INK)+E(x,y+q*.62,q*.42,q*.24,'#FF8FA3');
G.FIG={
  nonna:(h,g)=>{const a=g&&g.arm;return (a?L('M42 150 Q6 120 16 78 M178 150 Q214 120 204 78','#F2B5A0',22):L('M42 150 Q10 176 26 206 M178 150 Q210 176 194 206','#F2B5A0',22))+C(110,24,26,'#E8E8F2')+C(110,24,17,'#D3D6E6')+E(80,250,26,12,'#8A5A46')+E(140,250,26,12,'#8A5A46')+P(fluff(110,168,82,82,15),'#D96C8A')+P(fluff(110,96,82,58,14),'#E8E8F2')+E(110,112,66,54,'#F2B5A0')+P('M52 92 Q74 58 110 66 Q146 58 168 92 Q140 78 110 84 Q80 78 52 92Z','#E8E8F2')+P('M62 172 H158 L170 238 Q110 258 50 238Z','#fff')+[0,1,2,3].map(i=>[0,1,2].map(j=>(i+j)%2?'':R(66+i*24,176+j*22,22,20,'#F25C54',3,'opacity=".85"')).join('')).join('')+og2(84,136,110,12,h)+C(84,110,21,'none','stroke="#5B5470" stroke-width="5"')+C(136,110,21,'none','stroke="#5B5470" stroke-width="5"')+L('M105 108 h10','#5B5470',5)+E(110,126,8,6,'#E08E7C')+mu2(110,138,h==='oj'?13:17,h)+E(62,132,12,8,'#FF8FA3','opacity=".6"')+E(158,132,12,8,'#FF8FA3','opacity=".6"');},
  gino:(h,g)=>{const a=g&&g.arm;return P('M150 180 Q214 170 196 108 Q186 130 160 138Z','#FF9A3D')+P('M196 108 Q206 132 190 146 Q186 126 196 108Z','#fff')+(a?L('M44 140 Q10 110 20 70 M156 140 Q190 110 180 70','#FF9A3D',20):L('M44 140 Q16 164 30 192 M156 140 Q184 164 170 192','#FF9A3D',20))+E(74,216,22,11,'#8A4B2A')+E(126,216,22,11,'#8A4B2A')+P(fluff(100,154,64,64,13),'#fff')+[130,156,182].map(y=>P(`M42 ${y} Q100 ${y+18} 158 ${y} V${y+12} Q100 ${y+30} 42 ${y+12}Z`,'#F25C54')).join('')+P('M34 62 L30 12 L74 40Z M166 62 L170 12 L126 40Z','#FF9A3D')+E(100,84,68,54,'#FF9A3D')+P('M34 90 Q60 84 100 112 Q140 84 166 90 Q156 138 100 138 Q44 138 34 90Z','#fff')+og2(72,128,78,12,h)+E(100,102,10,8,INK)+mu2(100,114,13,h)+E(100,32,60,11,'#F2D9A0')+R(64,6,72,26,'#F2D9A0',6)+R(64,20,72,10,'#4FA56C');},
  buffel:(h,g)=>[60,112,196,244].map(x=>R(x,150,30,70,'#4B4560',8)+R(x,206,30,14,INK,5)).join('')+P(fluff(160,126,116,68,17),'#5F587A')+L('M270 110 Q300 130 288 170','#4B4560',9)+C(288,174,10,INK)+P('M24 66 Q-14 30 16 4 Q14 34 52 46Z M128 66 Q166 30 136 4 Q138 34 100 46Z','#EFE3CB')+E(76,90,58,56,'#6E678C')+E(16,80,18,10,'#5F587A')+E(136,80,18,10,'#5F587A')+P(fluff(76,42,30,16,8),'#4B4560')+og2(54,98,82,12,h)+E(76,122,40,25,'#F2B5C4')+E(62,116,5,7,'#B5607C')+E(90,116,5,7,'#B5607C')+L('M60 132 Q76 144 92 132','#B5607C',5)+P('M44 148 Q76 166 108 148 L106 158 Q76 176 46 158Z','#F25C54')+C(76,172,13,'#FFC526')+C(76,176,4,INK)
};
ORD.nonna.b=`<g transform="translate(6 2) scale(.4)">${G.FIG.nonna('glad',{})}</g>`;
G.VESPA=(c)=>C(44,104,22,INK)+C(44,104,10,'#CFD6EA')+C(158,104,22,INK)+C(158,104,10,'#CFD6EA')+P('M20 98 Q18 52 62 52 H92 Q104 88 134 92 L146 46 L160 46 L172 84 Q184 92 180 100 H150 Q150 84 136 92 L134 104 H72 Q70 76 44 76 Q26 78 20 98Z',c)+R(50,38,62,16,'#8A5A46',8)+L('M146 48 L138 20 L122 16','#9AA0B5',7)+C(160,58,10,'#FFF3C4')+P('M30 84 Q42 64 66 70','none','stroke="#fff" stroke-width="5" opacity=".6" stroke-linecap="round"');
})();
