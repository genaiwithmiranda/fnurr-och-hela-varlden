/* Fakta om länderna: hälsningar, flaggor, klistermärken på globen och paket att lämna.
   HEJ.kod = [så här skrivs det med våra bokstäver, som det skrivs i landet, röstens språkkod, språkets namn] */
(function(){
const {R,C,E,P,L,COL}=G,INK=COL.ink;
const HEJ={sv:['Hej','Hej!','sv','svenska'],nb:['Hei','Hei!','nb','norska'],da:['Hej','Hej!','da','danska'],fi:['Moi','Moi!','fi','finska'],is:['Halló','Halló!','is','isländska'],
 en:['Hello','Hello!','en','engelska'],fr:['Bonjour','Bonjour !','fr','franska'],de:['Hallo','Hallo!','de','tyska'],es:['Hola','¡Hola!','es','spanska'],pt:['Olá','Olá!','pt','portugisiska'],it:['Ciao','Ciao!','it','italienska'],nl:['Hallo','Hallo!','nl','nederländska'],
 et:['Tere','Tere!','et','estniska'],lv:['Sveiki','Sveiki!','lv','lettiska'],lt:['Labas','Labas!','lt','litauiska'],pl:['Cześć','Cześć!','pl','polska'],cs:['Ahoj','Ahoj!','cs','tjeckiska'],sk:['Ahoj','Ahoj!','sk','slovakiska'],hu:['Szia','Szia!','hu','ungerska'],ro:['Bună','Bună!','ro','rumänska'],
 bg:['Zdravej','Здравей!','bg','bulgariska'],el:['Jásou','Γεια σου!','el','grekiska'],sq:['Përshëndetje','Përshëndetje!','sq','albanska'],hr:['Bok','Bok!','hr','kroatiska'],sr:['Zdravo','Zdravo!','sr','serbiska'],bs:['Zdravo','Zdravo!','bs','bosniska'],mk:['Zdravo','Здраво!','mk','makedonska'],sl:['Živjo','Živjo!','sl','slovenska'],
 uk:['Pryvit','Привіт!','uk','ukrainska'],be:['Pryvitanne','Прывітанне!','be','belarusiska'],ru:['Privet','Привет!','ru','ryska'],tr:['Merhaba','Merhaba!','tr','turkiska'],ka:['Gamardzjoba','გამარჯობა!','ka','georgiska'],hy:['Barev','Բարեւ!','hy','armeniska'],az:['Salam','Salam!','az','azerbajdzjanska'],
 ar:['Marhaba','مرحبا','ar','arabiska'],fa:['Salam','سلام','fa','persiska'],he:['Shalom','שלום','he','hebreiska'],hi:['Namaste','नमस्ते','hi','hindi'],ne:['Namaste','नमस्ते','ne','nepali'],ur:['Salam','سلام','ur','urdu'],si:['Ajubovan','ආයුබෝවන්','si','singalesiska'],
 th:['Sawasdee','สวัสดี','th','thailändska'],vi:['Xin chào','Xin chào!','vi','vietnamesiska'],km:['Suostei','សួស្តី','km','khmer'],lo:['Sabaidee','ສະບາຍດີ','lo','laotiska'],my:['Mingalaba','မင်္ဂလာပါ','my','burmesiska'],ms:['Hai','Hai!','ms','malajiska'],id:['Halo','Halo!','id','indonesiska'],tl:['Kumusta','Kumusta!','fil','filippinska'],
 zh:['Nǐ hǎo','你好','zh','kinesiska'],ja:['Konnichiwa','こんにちは','ja','japanska'],ko:['Annyeong','안녕','ko','koreanska'],mn:['Sajn uu','Сайн уу!','mn','mongoliska'],kk:['Sälem','Сәлем!','kk','kazakiska'],uz:['Salom','Salom!','uz','uzbekiska'],
 sw:['Jambo','Jambo!','sw','swahili'],am:['Selam','ሰላም','am','amhariska'],so:['Salaan','Salaan!','so','somaliska'],zu:['Sawubona','Sawubona!','zu','zulu'],mg:['Salama','Salama!','mg','malagassiska'],tn:['Dumela','Dumela!','tn','tswana'],st:['Lumela','Lumela!','st','sesotho'],rw:['Muraho','Muraho!','rw','kinyarwanda'],sn:['Mhoro','Mhoro!','sn','shona'],
 mi:['Kia ora','Kia ora!','mi','maori'],kl:['Aluu','Aluu!','kl','grönländska'],fj:['Bula','Bula!','fj','fijianska'],sm:['Talofa','Talofa!','sm','samoanska'],mt:['Bongu','Bonġu!','mt','maltesiska'],ga:['Dia duit','Dia duit!','ga','iriska']};
const SPR={sv:'SE AX',nb:'NO',da:'DK FO',fi:'FI',is:'IS',en:'GB US AU CA JM BS BZ GH NG LR SL GM TT BB SG GY VC LC GD AG DM KN BM IM JE GG FK UG ZM MW PG SB',fr:'FR SN ML CI BF NE CM GA CG CD BJ TG GN HT MC NC PF CF LU PM MF BL WF',de:'DE AT LI CH',es:'ES MX AR CO PE VE CL EC GT CU BO DO HN PY SV NI CR PA UY PR GQ AD',pt:'PT BR AO MZ GW CV ST',it:'IT VA SM',nl:'NL BE SR AW CW SX',
 et:'EE',lv:'LV',lt:'LT',pl:'PL',cs:'CZ',sk:'SK',hu:'HU',ro:'RO MD',bg:'BG',el:'GR CY',sq:'AL XK',hr:'HR',sr:'RS ME',bs:'BA',mk:'MK',sl:'SI',uk:'UA',be:'BY',ru:'RU',tr:'TR',ka:'GE',hy:'AM',az:'AZ',ar:'EG SA DZ MA TN LY SD IQ SY JO LB YE OM AE QA KW BH MR PS EH TD DJ',fa:'IR AF',he:'IL',hi:'IN',ne:'NP',ur:'PK',si:'LK',th:'TH',vi:'VN',km:'KH',lo:'LA',my:'MM',ms:'MY BN',id:'ID',tl:'PH',zh:'CN TW HK MO',ja:'JP',ko:'KR KP',mn:'MN',kk:'KZ',uz:'UZ',sw:'KE TZ',am:'ET',so:'SO',zu:'ZA',mg:'MG',tn:'BW',st:'LS',rw:'RW',sn:'ZW',mi:'NZ',kl:'GL',fj:'FJ',sm:'WS AS',mt:'MT',ga:'IE'};
const spr={};for(const k in SPR)SPR[k].split(' ').forEach(c=>spr[c]=k);
G.HEJ=HEJ;G.sprakI=id=>spr[id]?HEJ[spr[id]]:null;
/* säg hej på landets språk. Finns ingen röst för språket på enheten läser den svenska rösten ordet */
G.sagHej=(ctx,id,o)=>{const h=G.sprakI(id);if(!h)return Promise.resolve();const r=G.rostFor(h[2]);return ctx.saga(r?h[1]:h[0]+'!',Object.assign({lang:r?h[2]:'sv',fart:.85},o));};

/* ---- flaggor, 60×40. n=nordiskt kors, h=liggande ränder, v=stående ränder, sedan extra former ---- */
const f={r:'#E8504A',b:'#2F6FB7',g:'#3BA55D',y:'#FFCD3C',w:'#fff',k:INK,l:'#7CC4F2',o:'#FF9A3D',m:'#A8324A'},col=c=>f[c]||c;
const FL={SE:'n b y',NO:'n r w b',DK:'n r w',FI:'n w b',IS:'n b w r',FO:'n w b r',AX:'n b y r',DE:'h k r y',NL:'h r w b',LU:'h r w l',AT:'h r w r',HU:'h r w g',BG:'h w g r',RU:'h w b r',EE:'h b k w',LT:'h y g r',PL:'h w r',UA:'h b y',ID:'h r w',MC:'h r w',AM:'h r b o',YE:'h r w k',BO:'h r y g',GA:'h g y b',SL:'h g w b',LV:'h m m w m m',FR:'v b w r',IT:'v g w r',IE:'v g w o',BE:'v k y r',RO:'v b y r',MD:'v b y r|c 30 20 6 #B9713B',TD:'v b y r',ML:'v g y r',GN:'v r y g',CI:'v o w g',NG:'v g w g',PE:'v r w r',MX:'v g w r|c 30 20 5 #A9713E',AD:'v b y r|r 26 14 8 11 r',
 ES:'h r y y r|c 18 20 4.5 r',PT:'v g g r r r|c 24 20 8 y|c 24 20 4.5 r|c 24 20 2.5 w',CO:'h y y b r',EC:'h y y b r|c 30 20 6 #A9713E',VE:'h y b r|s 22 21 2.4 w|s 30 18 2.4 w|s 38 21 2.4 w',AR:'h l w l|c 30 20 4.5 y',CR:'h b w r r w b',TH:'h r w b b w r',CL:'h w r|r 0 0 20 20 b|s 10 10 6 w',CZ:'h w r|t b',SK:'h w b r|c 20 20 9 w|c 20 20 7 r|r 18.8 14 2.4 11 w|r 15.5 17 9 2.4 w',SI:'h w b r|c 16 14 6 b',HR:'h r w b|r 23 11 14 15 r|r 23 11 4.7 5 w|r 32.4 11 4.7 5 w|r 27.7 16 4.7 5 w|r 23 21 4.7 5 w|r 32.4 21 4.7 5 w',RS:'h r b w|c 22 18 6 w|c 22 18 4 r',
 EG:'h r w k|c 30 20 5 y',IQ:'h r w k',SY:'h g w k|s 22 20 3.4 r|s 30 20 3.4 r|s 38 20 3.4 r',SD:'h r w k|t g',JO:'h k w g|t r|s 8 20 3 w',PS:'h k w g|t r',KW:'h g w r|t k',AE:'h g w k|r 0 0 15 40 r',IN:'h o w g|c 30 20 5.4 b|c 30 20 3.6 w|c 30 20 1.4 b',NE:'h o w g|c 30 20 5 o',IR:'h g w r|c 30 20 4 r',GH:'h r y g|s 30 20 6.5 k',ET:'h g y r|c 30 20 9 b|s 30 20 7 y',KE:'h k r r g|r 0 9 60 2 w|r 0 29 60 2 w|e 30 20 7 15 r|e 30 20 3 13 w',SN:'v g y r|s 30 20 6 g',CM:'v g r y|s 30 20 6 y',BF:'h r g|s 30 20 7 y',
 JP:'h w|c 30 20 11 r',BD:'h g|c 27 20 11 r',CN:'h r|s 11 11 7 y|s 22 5 2.4 y|s 26 10 2.4 y|s 26 16 2.4 y|s 22 21 2.4 y',VN:'h r|s 30 20 11 y',MA:'h r|s 30 20 10 g|s 30 20 5 r',SO:'h l|s 30 20 9 w',TR:'h r|c 23 20 10 w|c 26 20 8 r|s 36 20 5 w',TN:'h r|c 30 20 12 w|c 30 20 8.6 r|c 33 20 7 w|s 34 20 4.6 r',DZ:'v g w|c 30 20 9.5 r|c 33 20 7.6 w|s 34 20 4.4 r',PK:'v w g g g|c 36 20 10 w|c 39 17 8.6 g|s 43 13 4 w',CH:'h r|r 26 9 8 22 w|r 19 16 22 8 w',GE:'h w|r 26 0 8 40 r|r 0 16 60 8 r|r 10.5 4.0 3 9 r|r 7.5 7.0 9 3 r|r 46.5 4.0 3 9 r|r 43.5 7.0 9 3 r|r 10.5 27.0 3 9 r|r 7.5 30.0 9 3 r|r 46.5 27.0 3 9 r|r 43.5 30.0 9 3 r',GR:'h b w b w b w b w b|r 0 0 22 22.2 b|r 9 0 4.4 22.2 w|r 0 9 22 4.4 w',
 GB:'h b|x w 9|x r 4|r 24 0 12 40 w|r 0 14 60 12 w|r 27 0 6 40 r|r 0 17 60 6 r',US:'h r w r w r w r w r|r 0 0 27 22 b|s 6 6 2.6 w|s 14 6 2.6 w|s 22 6 2.6 w|s 10 11.5 2.6 w|s 18 11.5 2.6 w|s 6 17 2.6 w|s 14 17 2.6 w|s 22 17 2.6 w',CA:'v r w w r|l 30 20 r',AU:'h b|u|s 15 31 5 w|s 46 8 3 w|s 39 18 3 w|s 52 17 3 w|s 46 31 3 w',NZ:'h b|u|s 46 8 3.4 r|s 39 18 3.4 r|s 52 17 3.4 r|s 46 31 3.4 r',BR:'h g|d y|c 30 20 8 b|r 22.5 18.5 15 2.6 w',KR:'h w|c 30 20 9 r|q 30 20 9 b|r 9 8 7 2 k|r 9 11 7 2 k|r 44 8 7 2 k|r 44 11 7 2 k|r 9 28 7 2 k|r 9 31 7 2 k|r 44 28 7 2 k|r 44 31 7 2 k',CU:'h b w b w b|t r|s 8 20 5 w',ZA:'h r b|r 0 13 60 14 w|t w|r 0 16 60 8 g|T g|T2 k',JM:'h g|x y 8|JM',GL:'h w r|c 22 20 11 r|q 22 20 11 w',IL:'h w|r 0 5 60 5 b|r 0 30 60 5 b|s6 30 20 7 b',MG:'h r g|r 0 0 20 40 w',CD:'h l|y3|s 9 9 6 y',TZ:'TZ',UY:'h w b w b w b w b w|r 0 0 22 22 w|c 11 11 6 y',PY:'h r w b|c 30 20 4 y',PA:'q4 w r b w|s 15 10 5 b|s 45 30 5 r',KZ:'h l|c 32 18 7 y|e 32 28 13 2.4 y',MN:'v r b r|c 10 20 4 y',NP:'h w|NP',AZ:'h l r g|c 29 20 4.6 w|c 30.6 20 3.8 r|s 34 20 2.4 w',UZ:'h l w g|c 9 7 4 w|c 10.6 7 3.6 l',PH:'h b r|t w|c 8 20 3.6 y',MM:'h y g r|s 30 21 11 w',LA:'h r b b r|c 30 20 7.6 w',KH:'h b r r b|r 22 18 16 8 w|r 24 14 3 6 w|r 28.5 12 3 8 w|r 33 14 3 6 w',MY:'h r w r w r w r w|r 0 0 30 20 b|c 12 10 6 y|c 14 10 5 b|s 20 10 4 y',MR:'h g|c 30 18 11 y|c 30 14.6 10.6 g|s 30 11 3.6 y',SA:'h g|r 18 25 24 2.4 w|r 14 12 32 7 w',BW:'h l l k l l|r 0 15 60 2 w|r 0 23 60 2 w',HN:'h b w b|s 30 20 2.8 b|s 23 17 2.4 b|s 37 17 2.4 b|s 23 23 2.4 b|s 37 23 2.4 b',NI:'h b w b|c 30 20 4 y',SV:'h b w b|c 30 20 4 g',GT:'v l w l|c 30 20 5 g',DO:'q4 b r r b|r 26 0 8 40 w|r 0 16 60 8 w',VA:'v y w|c 45 20 6 y',CY:'h w|e 30 17 11 6 o|e 30 29 9 2 g',SG:'h r w|c 13 10 6 w|c 16 10 5.6 r|s 23 10 4 w',TW:'h r|r 0 0 30 20 b|c 15 10 6 w'};
const star=(x,y,r,c,n)=>{n=n||5;let d='';for(let i=0;i<n*2;i++){const q=i%2?r*(n===6?.58:.42):r,a=-Math.PI/2+i*Math.PI/n;d+=(i?'L':'M')+(x+Math.cos(a)*q).toFixed(1)+' '+(y+Math.sin(a)*q).toFixed(1);}return P(d+'Z',c);};
function flagga(id){const s=FL[id];if(!s)return null;if(s==='TZ')return R(0,0,60,40,f.g)+P('M60 0 V40 H0Z',f.l)+L('M-4 43 L64 -3',f.y,15)+L('M-4 43 L64 -3',f.k,9);
  return s.split('|').map((del,i)=>{const [t,...a]=del.split(' ');const n=a.map(Number);
    if(t==='h')return a.map((c,k)=>R(0,40/a.length*k,60,40/a.length+.3,col(c))).join('');
    if(t==='v')return a.map((c,k)=>R(60/a.length*k,0,60/a.length+.3,40,col(c))).join('');
    if(t==='n')return R(0,0,60,40,col(a[0]))+(a[2]?R(16,0,12,40,col(a[1]))+R(0,14,60,12,col(a[1]))+R(19,0,6,40,col(a[2]))+R(0,17,60,6,col(a[2])):R(17,0,9,40,col(a[1]))+R(0,15.5,60,9,col(a[1])));
    if(t==='c')return C(n[0],n[1],n[2],col(a[3]));if(t==='e')return E(n[0],n[1],n[2],n[3],col(a[4]));if(t==='s')return star(n[0],n[1],n[2],col(a[3]));if(t==='s6')return star(n[0],n[1],n[2],col(a[3]),6);if(t==='r')return R(n[0],n[1],n[2],n[3],col(a[4]));
    if(t==='t')return P('M0 0 L24 20 L0 40Z',col(a[0]));if(t==='T')return L('M-3 -3 L22 20 L-3 43',f.g,8);if(t==='T2')return P('M0 7 L14 20 L0 33Z',f.k);if(t==='x')return L('M0 0 L60 40 M60 0 L0 40',col(a[0]),n[1]);if(t==='d')return P('M5 20 L30 4 L55 20 L30 36Z',col(a[0]));
    if(t==='q')return P(`M${n[0]-n[2]} ${n[1]} A${n[2]} ${n[2]} 0 0 0 ${n[0]+n[2]} ${n[1]}Z`,col(a[3]));if(t==='q4')return R(0,0,30,20,col(a[0]))+R(30,0,30,20,col(a[1]))+R(0,20,30,20,col(a[2]))+R(30,20,30,20,col(a[3]));
    if(t==='u')return R(0,0,30,20,f.b)+L('M0 0 L30 20 M30 0 L0 20','#fff',4)+R(12,0,6,20,'#fff')+R(0,7,30,6,'#fff')+R(13.5,0,3,20,f.r)+R(0,8.5,30,3,f.r);
    if(t==='l')return `<g transform="translate(${n[0]-13} ${n[1]-13}) scale(.26)">${G.BILD.lonn.split('<circle')[0]}</g>`;if(t==='JM')return P('M0 5 L23 20 L0 35Z M60 5 L37 20 L60 35Z',f.k);if(t==='y3')return L('M-4 44 L64 -4',f.y,13)+L('M-4 44 L64 -4',f.r,8);if(t==='NP')return P('M16 2 L44 20 H28 L44 37 H16Z',f.b)+P('M18.5 6 L37 18 H23 L38 34.5 H18.5Z',f.r)+C(24,14,2.4,'#fff')+C(25,28,3.4,'#fff');return '';}).join('');}
let fn=0;G.flagga=id=>{const h=flagga(id);if(!h)return null;const k='fl'+(fn++);return `<svg viewBox="0 0 60 40" width="100%" height="100%" aria-hidden="true"><clipPath id="${k}"><rect width="60" height="40" rx="6"/></clipPath><g clip-path="url(#${k})">${h}</g><rect x=".6" y=".6" width="58.8" height="38.8" rx="5.6" fill="none" stroke="#3D3553" stroke-opacity=".14" stroke-width="1.2"/></svg>`;};G.harFlagga=id=>!!FL[id];

/* ---- klistermärken på globen: [land,lon,lat,bild,fakta]. De som står först syns först när det är trångt ---- */
G.MARKEN=[
 ['IT',12.5,42.6,'colosseum','Här kan du gå runt på torget, lära dig italienska ord och baka en riktig pizza.'],
 ['EG',30,27,'pyramid','Pyramiderna i Egypten är mer än fyra tusen år gamla.'],
 ['AQ',20,-76,'pingvin','Antarktis är täckt av is. Här bor pingviner, men inga isbjörnar.'],
 ['AU',134,-25,'kanguru','Här bor kängurur. Ungen bor i mammans ficka.'],
 ['KE',38,0.5,'lejon','På savannen i Kenya bor lejon.'],
 ['CN',103,33,'panda','I bergen i Kina bor pandor. De äter bambu nästan hela dagen.'],
 ['BR',-53,-9,'tukan','Amazonas är världens största regnskog. Där bor tukanen.'],
 ['US',-98,39,'frihet','Frihetsgudinnan i New York var en present från Frankrike.'],
 ['GL',-41,74,'isbjorn','Grönland är världens största ö. Här bor isbjörnar.'],
 ['IN',78.5,22,'elefant','Indien är det land där det bor flest människor i hela världen.'],
 ['PE',-74,-9.5,'lama','Högt uppe i bergen i Peru bor lamor.'],
 ['CA',-106,58,'lonn','Kanada har ett lönnlöv på sin flagga.'],
 ['RU',92,63,'basil','Ryssland är världens största land.'],
 ['JP',138,36.5,'fuji','Fuji är Japans högsta berg. Det är en vulkan!'],
 ['NZ',171,-43,'kiwi','Kivin är en fågel som inte kan flyga.'],
 ['MX',-103,24,'kaktus','I Mexiko finns kaktusar som kan bli högre än ett hus.'],
 ['SE',17.5,66,'alg','Här bor Fnurr! I skogarna i Sverige går det älgar.'],
 ['SA',45,24,'kamel','I Saudiarabien finns stora öknar. Kamelen sparar fett i puckeln.'],
 ['FR',2.4,46.8,'eiffel','Eiffeltornet i Paris är över tre hundra meter högt.'],
 ['ES',-4,40,'tjur','I Spanien pratar man spanska. Det gör man i många länder i Amerika också.'],
 ['IS',-18.5,65,'geysir','På Island kan varmt vatten spruta rakt upp ur marken. Det kallas gejser.'],
 ['GB',-1.8,53,'bigben','I London finns den stora klockan Big Ben.'],
 ['NO',8.5,61,'stavkyrka','I Norge finns kyrkor av trä som är nästan niohundra år gamla.'],
 ['TR',35,39,'ballong','I Turkiet kan man åka luftballong över berg som ser ut som svampar.'],
 ['GR',22,39.4,'tempel','För mer än två tusen år sedan byggde grekerna stora tempel.'],
 ['DE',10.4,51,'kringla','I Tyskland bakar man stora salta kringlor.'],
 ['FI',26.5,63,'bastu','I Finland älskar många att basta.'],
 ['NL',5.5,52.6,'kvarn','I Nederländerna finns gamla väderkvarnar. De pumpade bort vatten från åkrarna.'],
 ['DK',9.4,56,'korv','I Danmark kallas varmkorven för pölse.']
];
/* ---- paket: [land,bild,sak,hu,og,ledtråd]. hu = huvudets topp, og = ögonens mitt i bilden ---- */
G.PAKET=[
 ['AQ','pingvin','luva',[50,17,1],[50,36,.9],'Pingvinen fryser om huvudet. Den bor på Antarktis, längst ner på jorden, där det är som allra kallast.'],
 ['EG','kamel','solglas',[82,16,.8],[86,25,.55],'Kamelen har fått sol i ögonen. Leta efter pyramiderna i Egypten. Egypten ligger högst upp i Afrika.'],
 ['AU','kanguru','hatt',[50,18,.8],[50,36,.75],'Kängurun fyller år! Den bor i Australien, långt ner på andra sidan jorden.'],
 ['KE','lejon','krona',[50,14,1.1],[50,44,.95],'Lejonet vill ha en krona. Det bor i Kenya. Kenya ligger i Afrika.'],
 ['CN','panda','blomma',[50,14,1.1],[50,45,1],'Pandan vill vara fin i håret. Den bor i Kina, i Asien.'],
 ['BR','tukan','luva',[46,18,.8],[52,33,.6],'Tukanen vill ha en mössa. Den bor i Brasilien, i den stora regnskogen i Sydamerika.'],
 ['GL','isbjorn','solglas',[50,16,1],[50,42,1],'Snön är så vit att den bländar isbjörnen. Den bor på Grönland, högt upp i norr.'],
 ['IN','elefant','blomma',[50,17,1.1],[50,42,.95],'Elefanten ska på fest. Den bor i Indien, i Asien.'],
 ['PE','lama','hatt',[50,12,.8],[50,33,.65],'Laman fyller år! Den bor i Peru, uppe i bergen i Sydamerika.'],
 ['NZ','kiwi','krona',[33,20,.7],[32,36,.5],'Kivin vill vara kung. Den bor i Nya Zeeland, två öar nära Australien.'],
 ['ES','tjur','blomma',[50,20,1.1],[50,42,.95],'Tjuren älskar blommor. Den bor i Spanien, i Europa.'],
 ['MX','kaktus','solglas',[50,6,.6],[50,48,.65],'Kaktusen står i solen hela dagen. Den bor i Mexiko, precis under USA.'],
 ['SE','alg','luva',[50,24,.75],[50,40,.75],'Älgen har fått vinter i skogen. Den bor i Sverige. Hitta hem!']
];
G.landet=id=>G.VARLD.find(l=>l.id===id);
G.namn=id=>{const l=G.landet(id);return l?l.n:'';};
})();
