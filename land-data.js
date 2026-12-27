/* Alla länder man kan gå runt i. En rad per land:
   kod|huvudstad|natur|hus|djur|mat:vad den kallas|spel|en rolig sak att veta
   Natur, hus, djur och mat finns i natur.js och djur.js. Spelen heter spel:variant, till exempel kast:stovel. Tom huvudstad = ingen, eller en som länder är oense om. */
(function(){
const T=`
SE|Stockholm|skog|tra|alg,rav,bjorn|bullar:köttbullar|vasa vakt:se stek:pannkaka tur:skidor|I Sverige får alla gå fritt i skogen och plocka blåbär.
RU|Moskva|sno|blockhus|bjorn,tiger,husky|pannkaka:bliny|stek:bliny smet:sno mal:hockey|Ryssland är så stort att det kan vara morgon på ena sidan och kväll på den andra.
FR|Paris|stad|stad|tupp,groda,hund|croissant:croissant|stek:crepe tur:cykel mal:fotboll|I Frankrike finns det hundratals sorters ost.
UA|Kyjiv|falt|tra|hast,igelkott,ko|soppa:borsjtj|gryta:borsjtj lopp:hast mal:fotboll|På Ukrainas åkrar växer miljoner solrosor.
ES|Madrid|medel|vit|tjur,flamingo,gris|gryta:paella|smet:tomat mal:fotboll gryta:paella|I byn Buñol kastar alla tomater på varandra en gång om året!
DE|Berlin|falt|timmer|igelkott,rav,hund|kringla:kringla|kast:sten mal:fotboll stapla:kebab|I Tyskland bakar man mer än tre tusen sorters bröd.
NO|Oslo|sno|tra|ren,sal,alg|vaffla:våffla|tur:skidor lopp:ren grav:viking|I Norge finns långa havsvikar mellan bergen. De kallas fjordar.
PL|Warszawa|skog|stad|bjorn,igelkott,hund|dumpling:pierogi|smet:vatten gryta:soppa mal:fotboll|På annandag påsk kastar man vatten på varandra i Polen.
FI|Helsingfors|skog|tra|ren,bjorn,alg|pirog:karelsk pirog|kast:stovel lopp:ren mal:hockey|I Finland tävlar man i att kasta stövlar!
IT|Rom|medel|kolonial|katt,ko,rav|pizza:pizza|pizza gelato italien tur:vespa|Här kan man baka en riktig pizza.
GB|London|falt|stuga|hund,far,rav|korv:korv med bröd|vakt:gb kast:stock mal:fotboll|I Skottland tävlar man i att kasta hela trädstockar.
RO|Bukarest|berg|timmer|bjorn,far,rav|soppa:soppa|klipp:far gryta:soppa grav:skatt|I Rumäniens skogar bor det många tusen björnar.
BY|Minsk|skog|tra|bjorn,baver,alg|potatis:potatisplättar|mal:hockey stek:pannkaka smet:sno|Belarus har stora skogar och tusentals sjöar.
GR|Aten|medel|vit|get,skoldpadda,katt|oliv:oliver|kast:diskus smet:mjol grav:staty|De första olympiska spelen hölls i Grekland.
BG|Sofia|berg|timmer|bjorn,get,katt|ost:vit ost|sumo:brott grav:skatt trumma:trumma|I Bulgarien odlar man rosor som blir till parfym.
IS|Reykjavik|sno|isstuga|hast,far,rav|fisk:torkad fisk|kast:gejser sumo:glima klipp:far|På Island kan varmt vatten spruta rakt upp ur marken.
HU|Budapest|falt|stad|hast,gris,igelkott|gryta:gulasch|gryta:gulasch lopp:hast smet:vatten|Rubiks kub uppfanns i Ungern.
PT|Lissabon|medel|vit|tupp,fisk,katt|kaka:pastel de nata|tur:surf mal:fotboll dyk|Vid Portugals kust finns några av världens högsta surfvågor.
AT|Wien|berg|timmer|ko,get,hund|kaka:äppelstrudel|tur:skidor kast:sten smet:sno|I Österrike föddes Mozart. Han skrev musik redan när han var fem år.
CZ|Prag|falt|stad|igelkott,rav,hund|dumpling:knödlar|mal:hockey vakt:cz gryta:gulasch|I Prag finns en klocka som är över sex hundra år gammal, och den går fortfarande.
RS|Belgrad|falt|kolonial|gris,bjorn,hast|spett:ćevapi|gryta:soppa mal:fotboll trumma:trumma|I Serbien odlar man massor av hallon.
LV|Riga|skog|stad|baver,alg,igelkott|brod:rågbröd|mal:hockey smet:sno trumma:trumma|I Lettland sjunger man i körer med tusentals sångare.
LT|Vilnius|skog|tra|alg,igelkott,baver|soppa:rosa rödbetssoppa|gryta:borsjtj mal:fotboll grav:skatt|På Litauens stränder kan man hitta bärnsten.
IE|Dublin|falt|stuga|far,hast,kanin|potatis:potatis|klipp:far lopp:hast trumma:trumma|Irland kallas den gröna ön.
HR|Zagreb|medel|kolonial|hund,katt,fisk|fisk:grillad fisk|mal:fotboll dyk vakt:hr|Slipsen kommer från Kroatien!
BA|Sarajevo|berg|kolonial|bjorn,far,katt|spett:ćevapi|gryta:soppa mal:fotboll klipp:far|I staden Mostar hoppar modiga människor från en hög bro ner i floden.
SK|Bratislava|berg|timmer|bjorn,far,rav|dumpling:halušky|mal:hockey tur:skidor klipp:far|Slovakien har fler än hundra slott och borgar.
EE|Tallinn|skog|tra|igelkott,bjorn,alg|brod:svart bröd|kast:stovel smet:sno trumma:trumma|I Estland finns en sport där man gungar runt, hela varvet!
DK|Köpenhamn|falt|stad|gris,and,hund|korv:röd korv|stapla:macka vakt:dk grav:viking|Lego kommer från Danmark!
CH|Bern|berg|timmer|ko,get,hund|ost:ost|sumo:schwing tur:skidor kast:sten|I Schweiz tillverkar man både choklad och klockor.
NL|Amsterdam|falt|stad|ko,kanin,and|ost:ost|tur:cykel stek:pannkaka mal:fotboll|I Nederländerna finns det fler cyklar än människor.
MD|Chişinău|falt|tra|hast,ko,igelkott|majs:majsgröt|gryta:soppa lopp:hast smet:sno|I Moldavien finns stora fält med vindruvor och solrosor.
BE|Bryssel|stad|stad|hund,ko,kanin|vaffla:våffla|stapla:vaffla tur:cykel mal:fotboll|I Belgien äter man våfflor och massor av choklad.
AL|Tirana|berg|kolonial|orn,get,bjorn|paj:byrek|gryta:soppa mal:fotboll klipp:far|Albanien kallas örnarnas land.
MK|Skopje|berg|kolonial|bjorn,get,far|bonor:bönor i ugn|gryta:soppa trumma:trumma mal:fotboll|Ohridsjön är en av de äldsta sjöarna i Europa.
SI|Ljubljana|berg|timmer|bjorn,hast,get|kaka:nötrulle|tur:skidor grav:dino mal:fotboll|I en av Sloveniens grottor kan man åka tåg!
ME|Podgorica|berg|kolonial|bjorn,get,orn|ost:ost|dyk gryta:soppa mal:fotboll|Montenegro betyder det svarta berget.
XK|Pristina|berg|kolonial|bjorn,far,hund|paj:flija|gryta:soppa mal:fotboll trumma:trumma|Kosovo är ett av världens yngsta länder.
LU|Luxemburg|falt|stad|rav,hast,igelkott|potatis:potatisplättar|tur:cykel stek:crepe mal:fotboll|I Luxemburg är alla bussar och tåg gratis.
AX|Mariehamn|skog|tra|far,sal,alg|pannkaka:ålandspannkaka|stek:pannkaka dyk kast:stovel|Åland består av tusentals öar. Här pratar man svenska.
FO|Torshamn|falt|isstuga|far,sal,far|fisk:torkad fisk|klipp:far mal:fotboll dyk|På Färöarna bor det fler får än människor.
VA||stad|kolonial|katt,hund,katt|glass:gelato|vakt:va grav:staty|Vatikanstaten är världens minsta land.
JE|Saint Helier|falt|stuga|ko,sal,kanin|potatis:potatis|dyk klipp:far mal:fotboll|Jerseykorna kommer från ön Jersey.
GG|Saint Peter Port|falt|stuga|ko,sal,kanin|glass:glass|dyk mal:fotboll klipp:far|Guernsey har sina alldeles egna kor.
IM|Douglas|falt|stuga|katt,far,sal|fisk:rökt fisk|klipp:far dyk tur:cykel|På Isle of Man finns det katter som nästan inte har någon svans.
SM|San Marino|berg|kolonial|katt,rav,far|pizza:pizza|vakt:sm mal:fotboll|San Marino är ett av världens äldsta länder.
MC|Monaco|medel|kolonial|hund,katt,fisk|paj:socca|vakt:mc dyk|I Monaco kör racerbilar mitt på gatorna.
MT|Valletta|medel|vit|katt,fisk,kanin|pirog:pastizzi|dyk grav:staty|På Malta finns tempel som är äldre än pyramiderna.
LI|Vaduz|berg|timmer|ko,orn,get|ost:ostnudlar|tur:skidor sumo:schwing|Man kan gå tvärs över hela Liechtenstein på en dag.
AD|Andorra la Vella|berg|stuga|get,far,bjorn|pannkaka:crêpe|tur:skidor klipp:far|Andorra ligger högt uppe i bergen mellan Frankrike och Spanien.
CN|Peking|ris|kin|panda,tiger,katt|dumpling:jiaozi|drak grav:krigare kross:tegel|Kinesiska muren är tusentals kilometer lång.
IN|New Delhi|falt|ind|elefant,tiger,ko|gryta:curry|smet:farg gryta:curry trumma:trumma|På festen holi kastar man färgpulver på varandra.
KZ|Astana|stepp|jurta|hast,orn,kamel|brod:baursak|lopp:hast sumo:brott smet:sno|De första äppelträden växte i Kazakstans berg.
SA|Riyadh|oken|arab|kamel,get,hast|dadlar:dadlar|lopp:kamel tur:sand gryta:ris|I Saudiarabien tävlar man med kameler.
ID|Jakarta|djungel|stolp|drake,apa,elefant|spett:satay|trumma:gamelan lopp:buffel dyk|Indonesien består av många tusen öar. På några av dem bor komodovaranen.
IR|Teheran|stepp|arab|leopard,katt,get|granat:granatäpple|sumo:brott gryta:ris trumma:trumma|I Iran knyter man några av världens finaste mattor.
MN|Ulan Bator|stepp|jurta|hast,yak,kamel|dumpling:buuz|sumo:mongol lopp:hast grav:dino|I Mongoliet bor många i runda tält som heter ger.
PK|Islamabad|berg|ind|get,buffel,leopard|platt:naan|gryta:curry tur:kite mal:fotboll|I Pakistan finns K2, världens näst högsta berg.
TR|Ankara|stepp|arab|katt,far,skoldpadda|kaka:baklava|glassgubbe sumo:olja tur:ballong|I Turkiet lurar glassgubben sina kunder på skoj!
MM|Naypyidaw|djungel|stolp|elefant,katt,buffel|nudlar:nudlar|smet:vatten tur:ballong gryta:curry|I Bagan i Myanmar står tusentals gamla tempel.
AF|Kabul|berg|arab|leopard,get,hund|platt:naan|tur:kite lopp:hast gryta:ris|I Afghanistan har barn flugit papperdrakar i många hundra år.
TH|Bangkok|djungel|stolp|elefant,apa,katt|nudlar:pad thai|smet:vatten lopp:buffel gryta:curry|I april firar man nyår i Thailand med ett jättestort vattenkrig.
TM|Asjchabad|oken|jurta|hast,kamel,hund|melon:melon|kross:melon lopp:hast tur:sand|I Turkmenistan har melonen en egen helgdag.
YE|Sanaa|oken|arab|kamel,get,apa|brod:bröd med honung|lopp:kamel gryta:ris trumma:trumma|I Jemen finns höga hus av lera som är flera hundra år gamla.
UZ|Tasjkent|stepp|arab|kamel,hast,far|ris:plov|gryta:ris sumo:brott kross:melon|I Uzbekistan finns gamla byggnader som är täckta av blått kakel.
IQ|Bagdad|oken|arab|kamel,buffel,katt|dadlar:dadlar|grav:staty lopp:kamel mal:fotboll|I Irak började människor skriva för mer än fem tusen år sedan.
JP|Tokyo|berg|jp|apa,katt,ren|sushi:sushi|sumo:jp sushi trumma:taiko|I Japan brottas starka män i sumo. Den som hamnar utanför ringen förlorar.
MY|Kuala Lumpur|djungel|stolp|tiger,apa,orm|nudlar:laksa|drak gryta:curry dyk|I Malaysia finns två jättehöga torn som sitter ihop med en bro.
VN|Hanoi|ris|kin|buffel,groda,apa|brod:bánh mì|stapla:baguette drak lopp:buffel|I Vietnam finns världens största grotta. Där får ett höghus plats inuti.
OM|Muskat|oken|arab|skoldpadda,kamel,get|dadlar:dadlar|lopp:kamel dyk tur:sand|På Omans stränder lägger havssköldpaddor sina ägg.
PH|Manila|strand|strandhus|buffel,apa,krabba|mango:mango|pinata lopp:buffel dyk|Filippinerna har mer än sju tusen öar.
LA|Vientiane|ris|stolp|elefant,buffel,tupp|ris:klibbigt ris|smet:vatten gryta:curry lopp:buffel|Laos kallades förr landet med en miljon elefanter.
KG|Bisjkek|stepp|jurta|hast,orn,yak|brod:boorsok|lopp:hast klipp:far sumo:brott|I Kirgizistan kan man se ryttare med tama örnar.
SY|Damaskus|oken|arab|kamel,katt,get|falafel:falafel|stapla:pita grav:staty mal:fotboll|Damaskus är en av världens äldsta städer.
KH|Phnom Penh|ris|stolp|elefant,apa,krokodil|ris:ris med fisk|smet:vatten gryta:curry grav:staty|I Kambodja finns Angkor Wat, ett av världens största tempel.
NP|Katmandu|berg|kin|yak,elefant,noshorning|dumpling:momo|smet:farg tur:kite lopp:yak|I Nepal finns Mount Everest, världens högsta berg.
TJ|Dusjanbe|berg|arab|yak,leopard,get|platt:runt bröd|lopp:yak sumo:brott gryta:ris|Nästan hela Tadzjikistan är berg.
BD|Dhaka|ris|farg|tiger,buffel,krokodil|fisk:fisk med ris|gryta:curry tur:kite mal:fotboll|I Bangladesh bor den bengaliska tigern i en skog som står i vatten.
KP|Pyongyang|berg|blockhus|tiger,kanin,hast|nudlar:kalla nudlar|kross:tegel trumma:trumma smet:sno|Det högsta berget är en vulkan med en sjö på toppen.
KR|Seoul|berg|jp|tiger,kanin,katt|ris:bibimbap|kross:tegel gryta:kimchi tur:skidor|Taekwondo kommer från Sydkorea.
AZ|Baku|stepp|arab|hast,far,leopard|granat:granatäpple|sumo:brott lopp:hast gryta:ris|I Azerbajdzjan finns en bergssluttning som brinner hela tiden.
JO|Amman|oken|arab|kamel,get,rav|falafel:falafel|lopp:kamel stapla:pita grav:staty|Staden Petra är huggen rakt in i berget.
AE|Abu Dhabi|oken|skrap|kamel,orn,skoldpadda|dadlar:dadlar|lopp:kamel tur:sand dyk|I Dubai finns världens högsta hus.
GE|Tbilisi|berg|timmer|bjorn,far,hund|brod:khatjapuri|sumo:brott gryta:soppa trumma:trumma|I Georgien äter man bröd fyllt med smält ost.
LK|Colombo|djungel|stolp|elefant,leopard,apa|gryta:curry|gryta:curry trumma:trumma dyk|På Sri Lanka växer te på höga berg.
BT|Thimphu|berg|kin|yak,tiger,panda|dumpling:momo|lopp:yak kast:pil trumma:trumma|Bhutan har en drake på sin flagga.
TW|Taipei|stad|kin|bjorn,apa,katt|te:bubbelte|drak stapla:baguette gryta:kimchi|Bubbelte kommer från Taiwan.
AM|Jerevan|berg|kolonial|bjorn,get,far|granat:granatäpple|smet:vatten sumo:brott gryta:soppa|En dag varje sommar kastar alla vatten på varandra i Armenien.
IL||medel|vit|get,kamel,igelkott|falafel:falafel|stapla:pita grav:staty dyk|Döda havet är så salt att man flyter av sig själv.
KW|Kuwait|oken|skrap|kamel,orn,fisk|dadlar:dadlar|lopp:kamel dyk mal:fotboll|I Kuwait finns höga torn med stora blå bollar på.
TL|Dili|strand|strandhus|krokodil,apa,buffel|mango:mango|dyk mal:fotboll trumma:trumma|Utanför Östtimor simmar valar och delfiner förbi.
QA|Doha|oken|skrap|kamel,orn,skoldpadda|dadlar:dadlar|lopp:kamel tur:sand mal:fotboll|När kamelerna tävlar i Qatar sitter det små robotar på ryggen!
LB|Beirut|medel|kolonial|katt,rav,get|falafel:falafel|stapla:pita tur:skidor dyk|Libanon har ett träd på sin flagga. Det är en ceder.
CY|Nicosia|medel|vit|katt,get,skoldpadda|ost:halloumi|kast:diskus dyk grav:staty|På Cypern har katter bott hos människor i mer än nio tusen år.
PS||medel|vit|get,katt,kamel|oliv:oliver|stapla:pita mal:fotboll gryta:ris|Här växer olivträd som är mer än tusen år gamla.
BN|Bandar Seri Begawan|djungel|stolp|apa,krokodil,orm|ris:nasi katok|trumma:gamelan gryta:curry dyk|I Brunei finns en hel by som står på pålar i vattnet.
HK||stad|skrap|katt,buffel,fisk|dumpling:dim sum|drak kross:tegel dyk|I Hongkong finns fler skyskrapor än i nästan alla andra städer.
SG|Singapore|stad|skrap|utter,apa,katt|krabba:chilikrabba|drak gryta:curry smet:farg|I Singapore finns en trädgård med jätteträd av stål som lyser på natten.
MO||stad|kolonial|katt,fisk,panda|kaka:pastel de nata|drak kross:tegel|I Macao står skyltarna på både kinesiska och portugisiska.
BH|Manama|oken|arab|kamel,fisk,get|dadlar:dadlar|dyk lopp:kamel mal:fotboll|I Bahrain dök man förr efter pärlor.
CA|Ottawa|sno|tra|baver,alg,bjorn|pannkaka:pannkakor med lönnsirap|mal:hockey smet:sno stek:pannkaka|Kanada har fler sjöar än något annat land.
US|Washington|stad|diner,skrap|orn,bjorn,hast|burgare:hamburgare|stapla:burgare tur:surf mal:hockey|I USA byggde man raketen som tog de första människorna till månen.
MX|Mexico City|oken|farg|orn,hund,krokodil|taco:tacos|pinata stapla:taco sumo:lucha|På kalas i Mexiko slår man på en piñata tills godiset ramlar ut.
GL|Nuuk|is|isstuga|isbjorn,husky,sal|fisk:fisk|lopp:husky smet:sno dyk|På Grönland åker man hundspann.
NI|Managua|djungel|kolonial|sengangare,papegoja,apa|bonor:gallo pinto|tur:vulkan pinata dyk|I Nicaragua kan man åka bräda nerför en vulkan!
HN|Tegucigalpa|djungel|kolonial|papegoja,apa,krokodil|platt:baleada|pinata grav:maya dyk|I Honduras finns ruinerna av en stad som mayafolket byggde.
GT|Guatemala City|djungel|kolonial|papegoja,leopard,apa|dumpling:tamales|grav:maya pinata tur:vulkan|I Guatemalas regnskog står mayafolkets höga pyramider.
CU|Havanna|strand|farg|krokodil,flamingo,papegoja|bonor:ris och bönor|trumma:conga pinata dyk|På Kuba kör man gamla bilar i alla färger.
PA|Panama City|djungel|kolonial|sengangare,tukan,groda|ris:ris med kyckling|dyk pinata trumma:conga|Genom Panama går en kanal där båtar kan åka mellan två hav.
CR|San José|djungel|farg|sengangare,groda,tukan|bonor:gallo pinto|tur:surf pinata dyk|I Costa Rica bor sengångare i träden.
DO|Santo Domingo|strand|farg|flamingo,krabba,papegoja|banan:stekt banan|trumma:conga pinata dyk|Dansen merengue kommer från Dominikanska republiken.
HT|Port-au-Prince|strand|farg|tupp,flamingo,get|banan:stekt banan|trumma:conga mal:fotboll dyk|Haiti betyder de höga bergens land.
BZ|Belmopan|djungel|strandhus|leopard,tukan,apa|ris:ris och bönor|dyk grav:maya pinata|I havet utanför Belize finns ett jättestort, runt, blått hål.
SV|San Salvador|djungel|farg|papegoja,skoldpadda,apa|platt:pupusas|pinata tur:surf tur:vulkan|El Salvador kallas vulkanernas land.
BS|Nassau|strand|strandhus|gris,flamingo,krabba|raka:räkor|dyk limbo lopp:krabba|På Bahamas finns en strand där det bor simmande grisar!
JM|Kingston|strand|farg|papegoja,krokodil,get|mango:mango|trumma:conga mal:fotboll limbo|Reggaemusiken kommer från Jamaica.
PR|San Juan|strand|farg|groda,papegoja,krabba|banan:mofongo|trumma:conga pinata tur:surf|I Puerto Rico finns en liten groda som sjunger hela natten.
TT|Port of Spain|strand|farg|papegoja,skoldpadda,flamingo|brod:doubles|trumma:steel limbo smet:farg|Ståltrumman uppfanns i Trinidad. Den gjordes av gamla oljetunnor.
DM|Roseau|djungel|strandhus|papegoja,groda,orm|kokos:kokosnöt|dyk trumma:steel limbo|På Dominica finns en sjö som kokar!
VI|Charlotte Amalie|strand|kolonial|skoldpadda,krabba,flamingo|fisk:fisk|dyk lopp:krabba limbo|Amerikanska Jungfruöarna var danska för mer än hundra år sedan.
AI|The Valley|strand|strandhus|get,skoldpadda,krabba|raka:räkor|dyk limbo lopp:krabba|Anguilla är en lång och smal ö. Namnet betyder ål.
KY|George Town|strand|strandhus|skoldpadda,papegoja,krabba|fisk:fisk|dyk lopp:skoldpadda limbo|På Caymanöarna kan man klappa snälla rockor i havet.
BM|Hamilton|strand|kolonial|groda,fisk,krabba|soppa:fisksoppa|dyk tur:kite mal:fotboll|På Bermuda finns stränder med rosa sand.
VG|Road Town|strand|strandhus|krabba,skoldpadda,get|kokos:kokosnöt|lopp:krabba dyk limbo|På Brittiska Jungfruöarna finns hemliga grottor mellan stora stenblock.
TC|Cockburn Town|strand|strandhus|flamingo,krabba,skoldpadda|raka:räkor|dyk limbo lopp:krabba|Varje vinter simmar stora valar förbi Turks- och Caicosöarna.
MS||djungel|strandhus|get,papegoja,groda|soppa:getgryta|dyk trumma:steel limbo|På Montserrat ligger en hel stad begravd under aska från en vulkan.
VC|Kingstown|strand|strandhus|papegoja,skoldpadda,krabba|banan:banan|dyk trumma:steel limbo|På S:t Vincent har man spelat in piratfilmer.
LC|Castries|strand|strandhus|papegoja,orm,krabba|banan:banan|trumma:steel dyk limbo|På S:t Lucia reser sig två spetsiga berg rakt ur havet.
KN|Basseterre|strand|strandhus|apa,skoldpadda,krabba|kokos:kokosnöt|trumma:steel dyk limbo|På S:t Kitts bor det många små apor.
AW|Oranjestad|strand|farg|get,flamingo,orm|ost:fylld ost|dyk tur:surf limbo|På Aruba blåser det så mycket att träden växer snett.
CW|Willemstad|strand|stad|flamingo,skoldpadda,get|ost:fylld ost|dyk trumma:steel limbo|På Curaçao är husen målade i alla färger.
GD|S:t George's|strand|strandhus|apa,groda,krabba|choklad:choklad|trumma:steel dyk limbo|Grenada kallas kryddön.
PM|Saint-Pierre|is|isstuga|sal,hund,fisk|fisk:torsk|dyk stek:crepe smet:sno|S:t Pierre och Miquelon hör till Frankrike men ligger bredvid Kanada.
MF|Marigot|strand|farg|krabba,papegoja,skoldpadda|croissant:croissant|dyk stek:crepe limbo|Ön är delad på mitten. Den här halvan hör till Frankrike.
BL|Gustavia|strand|kolonial|skoldpadda,krabba,get|fisk:grillad fisk|dyk stek:crepe tur:surf|S:t Barthélemy var svenskt i nästan hundra år!
BB|Bridgetown|strand|farg|apa,skoldpadda,krabba|fisk:flygfisk|limbo tur:surf trumma:steel|Utanför Barbados finns fiskar som kan flyga över vattnet.
AG|Saint John's|strand|strandhus|get,krabba,flamingo|ananas:ananas|trumma:steel dyk limbo|Antigua sägs ha en strand för varje dag på året.
SX|Philipsburg|strand|farg|krabba,flamingo,skoldpadda|raka:räkor|dyk limbo lopp:krabba|På Sint Maarten flyger planen precis ovanför badstranden.
BR|Brasília|djungel|farg|tukan,sengangare,krokodil|brod:ostbröd|mal:fotboll trumma:samba dyk|Varje år är det karneval i Brasilien, med trummor och dans i flera dagar.
AR|Buenos Aires|stepp|kolonial|hast,pingvin,lama|pirog:empanadas|grav:dino mal:fotboll lopp:hast|I Argentina har man hittat några av världens största dinosaurier.
PE|Lima|berg|kolonial|lama,leopard,papegoja|majs:majs|klipp:alpacka tur:sand grav:skatt|Högt uppe i Perus berg ligger den gamla staden Machu Picchu.
CO|Bogotá|djungel|kolonial|sengangare,papegoja,flodhast|platt:arepas|stapla:arepa grav:skatt mal:fotboll|I Colombia finns fler fågelarter än i något annat land.
BO|Sucre|berg|farg|lama,flamingo,get|potatis:potatis|klipp:alpacka lopp:lama trumma:trumma|I Bolivia finns en jättestor saltöken som blir som en spegel när det regnar.
VE|Caracas|djungel|farg|papegoja,sengangare,apa|platt:arepas|stapla:arepa pinata trumma:conga|I Venezuela finns världens högsta vattenfall.
CL|Santiago|berg|kolonial|lama,pingvin,flamingo|paj:majspaj|grav:moai tur:skidor klipp:alpacka|På Påskön i Chile står hundratals jättestora stenhuvuden.
PY|Asunción|falt|kolonial|krokodil,hast,tukan|majs:majsbröd|mal:fotboll lopp:hast pinata|Paraguays flagga har olika bilder på framsidan och baksidan.
EC|Quito|berg|kolonial|skoldpadda,lama,sal|soppa:potatissoppa|lopp:lama dyk pinata|Ecuador är uppkallat efter ekvatorn, strecket runt jordens mitt.
GY|Georgetown|djungel|stolp|leopard,krokodil,papegoja|gryta:pepparpot|smet:farg gryta:curry dyk|Kaieteurfallet i Guyana är fyra gånger så högt som Niagarafallen.
UY|Montevideo|falt|kolonial|ko,hast,far|burgare:chivito|klipp:far trumma:samba mal:fotboll|I Uruguay finns det fler kor än människor.
SR|Paramaribo|djungel|tra|tukan,sengangare,apa|ris:pom|smet:farg trumma:trumma dyk|Nästan hela Surinam är täckt av regnskog.
FK|Stanley|falt|isstuga|pingvin,far,sal|te:te och kakor|klipp:far smet:sno dyk|På Falklandsöarna bor massor av pingviner och får.
AU|Canberra|oken|plat|kanguru,koala,krokodil|paj:köttpaj|tur:surf kast:tonfisk klipp:far|I Australien har man haft tävlingar i att kasta tonfisk!
PG|Port Moresby|djungel|stolp|papegoja,kanguru,krokodil|kokos:kokosnöt|trumma:trumma dyk kast:kokos|På Papua Nya Guinea pratar man mer än åtta hundra språk!
NZ|Wellington|falt|stuga|kiwi,far,sal|kaka:pavlova|klipp:far kast:stovel tur:surf|I Nya Zeeland finns det fler får än människor.
SB|Honiara|strand|strandhus|papegoja,krokodil,krabba|fisk:fisk i kokosmjölk|dyk kast:kokos trumma:trumma|Salomonöarna är hundratals öar mitt i havet.
NC|Nouméa|strand|kolonial|papegoja,skoldpadda,krabba|fisk:fisk i blad|dyk stek:crepe kast:kokos|Nya Kaledonien har ett av världens största korallrev.
FJ|Suva|strand|strandhus|skoldpadda,papegoja,krabba|kokos:kokosnöt|dyk smet:farg lopp:krabba|Fiji består av mer än tre hundra öar.
VU|Port Vila|strand|strandhus|gris,skoldpadda,krabba|banan:laplap|tur:vulkan dyk kast:kokos|I Vanuatu finns ett postkontor under vattnet!
WS|Apia|strand|strandhus|gris,skoldpadda,papegoja|kokos:kokosbröd|dyk kast:kokos trumma:trumma|Mannen som skrev Skattkammarön bodde på Samoa.
PF|Papeete|strand|strandhus|skoldpadda,krabba,gris|fisk:rå fisk i kokos|kast:sten dyk tur:surf|I Franska Polynesien odlar man svarta pärlor i ostron.
KI|Tarawa|strand|strandhus|krabba,skoldpadda,fisk|kokos:kokosnöt|dyk lopp:krabba kast:kokos|I Kiribati firar man nyår först i hela världen.
FM|Palikir|strand|strandhus|krabba,skoldpadda,gris|kokos:kokosnöt|dyk grav:staty kast:kokos|Här finns en gammal stad av sten som ligger mitt i vattnet.
MH|Majuro|strand|strandhus|skoldpadda,krabba,fisk|kokos:kokosnöt|dyk lopp:krabba kast:kokos|Marshallöarna är smala ringar av korall.
MP|Saipan|strand|strandhus|krabba,get,skoldpadda|kokos:kokosnöt|dyk kast:kokos lopp:krabba|Här i närheten är havet som djupast, elva kilometer ner.
GU|Hagåtña|strand|farg|krabba,buffel,skoldpadda|ris:rött ris|dyk lopp:buffel kast:kokos|På Guam är det varmt hela året.
AS|Pago Pago|strand|strandhus|skoldpadda,gris,krabba|kokos:kokosnöt|dyk kast:kokos trumma:trumma|Här växer regnskogen ända ner till stranden.
PN|Adamstown|strand|strandhus|skoldpadda,krabba,get|banan:banan|dyk kast:kokos lopp:skoldpadda|På Pitcairn bor bara ungefär femtio personer.
TO|Nuku'alofa|strand|strandhus|gris,krabba,skoldpadda|kokos:kokosnöt|dyk kast:kokos trumma:trumma|I Tonga kommer stora valar nära land för att få sina ungar.
PW|Ngerulmud|strand|strandhus|krokodil,krabba,skoldpadda|raka:räkor|dyk lopp:krabba kast:kokos|I Palau finns en sjö full av maneter som inte bränns.
NU|Alofi|strand|strandhus|krabba,gris,skoldpadda|kokos:kokosnöt|dyk lopp:krabba kast:kokos|Niue är en enda stor korallö.
CK|Avarua|strand|strandhus|gris,krabba,skoldpadda|mango:mango|dyk trumma:trumma kast:kokos|Cooköarna är femton öar i ett jättestort hav.
NR||strand|strandhus|krabba,fisk,gris|kokos:kokosnöt|dyk lopp:krabba|Nauru är så litet att man kan springa runt hela landet.
WF|Mata-Utu|strand|strandhus|gris,krabba,skoldpadda|kokos:kokosnöt|dyk kast:kokos|Här finns tre små kungadömen på två öar.
NF|Kingston|falt|stuga|ko,papegoja,sal|paj:bananpaj|dyk klipp:far|På Norfolkön har korna företräde på vägen!
TV|Funafuti|strand|strandhus|krabba,fisk,gris|kokos:kokosnöt|dyk lopp:krabba|Tuvalu är ett av världens minsta länder.
CD|Kinshasa|djungel|plat|gorilla,elefant,krokodil|banan:kokbanan|trumma:trumma dyk mal:fotboll|I Kongos stora regnskog bor gorillor.
DZ|Alger|oken|arab|kamel,rav,get|ris:couscous|tur:sand gryta:tagine mal:fotboll|Algeriet är Afrikas största land. Det mesta är öken.
SD|Khartoum|oken|arab|kamel,krokodil,get|bonor:bönröra|grav:mumie lopp:kamel mal:fotboll|I Sudan finns det fler pyramider än i Egypten!
LY|Tripoli|oken|arab|kamel,rav,get|ris:couscous|tur:sand grav:staty lopp:kamel|I Libyens öken finns målningar på klipporna som är tusentals år gamla.
ZA|Pretoria|savann|farg|pingvin,struts,noshorning|spett:braai|lopp:struts tur:safari tur:surf|I Sydafrika kan man se pingviner på badstranden!
ML|Bamako|oken|arab|kamel,elefant,get|ris:ris med jordnötssås|trumma:djembe gryta:jollof mal:fotboll|I Mali finns världens största byggnad av lera.
AO|Luanda|savann|plat|noshorning,elefant,apa|gryta:gryta|mal:fotboll trumma:trumma tur:safari|Kalandulafallet i Angola är ett av Afrikas största vattenfall.
TD|N'Djamena|oken|rund|kamel,elefant,krokodil|platt:hirsbröd|lopp:kamel trumma:trumma mal:fotboll|I Tchads öken finns klippor som ser ut som broar och torn.
NE|Niamey|oken|rund|giraff,kamel,get|ris:ris med sås|grav:dino lopp:kamel trumma:djembe|I Niger bor de sista västafrikanska girafferna.
ET|Addis Abeba|berg|rund|lejon,apa,ko|platt:injera|stek:injera gryta:wat grav:dino|I Etiopien äter man på ett stort mjukt bröd i stället för på tallrik.
MR|Nouakchott|oken|arab|kamel,get,flamingo|fisk:fisk med ris|lopp:kamel tur:sand gryta:tagine|Genom Mauretaniens öken går ett av världens längsta tåg.
EG|Kairo|oken|arab|kamel,krokodil,katt|falafel:falafel|grav:mumie lopp:kamel stapla:pita|I pyramiderna begravde man kungar som kallades faraoner.
TZ|Dodoma|savann|plat|giraff,elefant,lejon|spett:grillspett|tur:safari trumma:trumma dyk|I Tanzania finns Kilimanjaro, Afrikas högsta berg.
NG|Abuja|djungel|farg|gorilla,krokodil,get|ris:jollofris|gryta:jollof trumma:djembe mal:fotboll|Nigeria är det land i Afrika där det bor flest människor.
NA|Windhoek|oken|plat|zebra,elefant,sal|spett:grillspett|tur:sand tur:safari lopp:struts|I Namibia finns några av världens högsta sanddyner.
MZ|Maputo|strand|plat|elefant,fisk,krabba|raka:räkor|dyk trumma:trumma mal:fotboll|Moçambique har en jättelång kust med korallrev.
ZM|Lusaka|savann|rund|flodhast,elefant,zebra|majs:majsgröt|tur:safari trumma:trumma mal:fotboll|Vid Victoriafallen dånar vattnet så att det hörs långt bort.
SO|Mogadishu|oken|arab|kamel,get,struts|platt:pannkaka med honung|lopp:kamel gryta:ris mal:fotboll|I Somalia finns det miljoner kameler.
SS|Juba|savann|rund|elefant,ko,giraff|platt:kisra|trumma:trumma tur:safari sumo:brott|Sydsudan är ett av världens allra nyaste länder.
CF|Bangui|djungel|rund|elefant,gorilla,apa|banan:kokbanan|trumma:trumma tur:safari mal:fotboll|Här samlas hundratals elefanter i en glänta i regnskogen.
MG|Antananarivo|djungel|tra|lemur,groda,orm|ris:ris|grav:dino dyk trumma:trumma|Vilda lemurer finns bara på Madagaskar.
BW|Gaborone|savann|rund|elefant,flodhast,zebra|gryta:seswaa|tur:safari trumma:trumma lopp:struts|I Botswana bor det fler elefanter än i något annat land.
KE|Nairobi|savann|plat|lejon,giraff,zebra|majs:ugali|tur:safari trumma:trumma lopp:kamel|På savannen i Kenya går lejon, giraffer och zebror.
MA|Rabat|oken|arab|kamel,apa,get|gryta:tagine|gryta:tagine mal:fotboll grav:dino|I Marocko finns en stad där nästan alla hus är blå.
CM|Yaoundé|djungel|farg|groda,gorilla,elefant|bonor:bönröra|mal:fotboll trumma:trumma gryta:jollof|I Kamerun bor världens största groda.
ZW|Harare|savann|rund|noshorning,elefant,zebra|majs:sadza|tur:safari trumma:trumma mal:fotboll|Zimbabwe har fått sitt namn efter en gammal stad av sten.
CG|Brazzaville|djungel|plat|gorilla,elefant,apa|banan:kokbanan|trumma:trumma mal:fotboll|Här bor det många gorillor i regnskogen.
CI|Yamoussoukro|djungel|farg|elefant,flodhast,apa|banan:alloco|mal:fotboll trumma:djembe gryta:jollof|Mest kakao i hela världen kommer från Elfenbenskusten.
BF|Ouagadougou|savann|rund|elefant,ko,krokodil|ris:ris med sås|trumma:djembe mal:fotboll tur:cykel|I Burkina Faso hålls Afrikas största filmfestival.
GA|Libreville|djungel|plat|gorilla,elefant,skoldpadda|banan:kokbanan|trumma:trumma tur:safari dyk|I Gabon går elefanter ibland på badstranden!
GN|Conakry|djungel|rund|apa,krokodil,papegoja|ris:ris med sås|trumma:djembe mal:fotboll dyk|Djembetrumman kommer från Guinea och Mali.
UG|Kampala|djungel|rund|gorilla,lejon,flodhast|platt:rolex|trumma:trumma tur:safari mal:fotboll|I Ugandas berg bor stora bergsgorillor.
GH|Accra|djungel|farg|elefant,krokodil,apa|ris:jollofris|mal:fotboll gryta:jollof trumma:djembe|I Ghana växer kakao som blir till choklad.
SN|Dakar|savann|farg|lejon,flamingo,apa|fisk:fisk med ris|sumo:laamb trumma:djembe tur:surf|I Senegal fylls hela arenor när det är brottning.
TN|Tunis|medel|vit|kamel,rav,flamingo|ris:couscous|tur:sand gryta:tagine grav:staty|I Tunisiens öken har man spelat in rymdfilmer.
ER|Asmara|berg|kolonial|kamel,apa,struts|platt:injera|tur:cykel stek:injera dyk|I Eritrea älskar man cykling.
MW|Lilongwe|savann|rund|flodhast,fisk,elefant|fisk:fisk från sjön|dyk tur:safari trumma:trumma|I Malawisjön simmar fler sorters fiskar än i någon annan sjö.
BJ|Porto-Novo|strand|stolp|elefant,krokodil,apa|spett:grillspett|trumma:djembe mal:fotboll dyk|I Benin finns en hel stad som står på pålar i en sjö.
LR|Monrovia|djungel|farg|flodhast,apa,krabba|ris:ris|mal:fotboll trumma:djembe tur:surf|I Liberia bor dvärgflodhästen.
EH||oken|arab|kamel,get,flamingo|te:mintte|lopp:kamel tur:sand|Västsahara ligger vid havet och är nästan bara öken.
SL|Freetown|strand|farg|apa,krokodil,krabba|gryta:gryta med jordnötter|dyk trumma:djembe mal:fotboll|I Sierra Leone finns ett hem för räddade schimpanser.
TG|Lomé|savann|rund|elefant,apa,get|majs:majsgröt|trumma:djembe mal:fotboll sumo:brott|I Togo finns hus av lera som ser ut som små borgar.
GW|Bissau|strand|rund|flodhast,skoldpadda,apa|raka:räkor|dyk trumma:djembe mal:fotboll|Här finns flodhästar som badar i havet!
LS|Maseru|berg|rund|far,hast,get|majs:majsgröt|klipp:far tur:skidor lopp:hast|Lesotho ligger helt inuti ett annat land, Sydafrika.
GQ||djungel|kolonial|gorilla,groda,papegoja|banan:kokbanan|trumma:trumma dyk mal:fotboll|I Ekvatorialguinea pratar man spanska.
BI|Gitega|berg|rund|flodhast,apa,ko|bonor:bönor|trumma:kunglig mal:fotboll dyk|Trummisarna i Burundi bär sina stora trummor på huvudet!
RW|Kigali|berg|rund|gorilla,elefant,ko|banan:kokbanan|trumma:kunglig tur:safari tur:cykel|I Rwanda får alla gorillaungar sina namn på en stor fest.
DJ|Djibouti|oken|arab|kamel,get,fisk|platt:lahoh|dyk lopp:kamel tur:sand|I Djibouti finns en sjö som är tio gånger saltare än havet.
SZ|Mbabane|savann|rund|noshorning,zebra,krokodil|majs:majs|tur:safari trumma:trumma|Eswatini är ett litet land med en egen kung.
GM|Banjul|savann|farg|flodhast,apa,krokodil|ris:benachin|sumo:laamb trumma:djembe dyk|Gambia är en smal remsa längs en enda flod.
CV|Praia|strand|farg|skoldpadda,fisk,krabba|gryta:cachupa|trumma:samba tur:surf dyk|Kap Verde är tio öar som vulkaner har byggt.
ST|São Tomé|djungel|farg|papegoja,skoldpadda,apa|choklad:choklad|dyk trumma:trumma|Ekvatorn går rakt genom São Tomé och Príncipe.
KM|Moroni|strand|farg|skoldpadda,lemur,fisk|kokos:kokosnöt|dyk mal:fotboll|Utanför Komorerna lever en sorts fisk som fanns redan före dinosaurierna.
TF||is|isstuga|pingvin,sal,pingvin|fisk:fisk|smet:sno dyk|Här bor bara forskare, pingviner och sälar.
GS||is|isstuga|pingvin,sal,pingvin|fisk:fisk|smet:sno dyk|På Sydgeorgien bor hundratusentals pingviner.
MU|Port Louis|strand|farg|skoldpadda,papegoja,krabba|gryta:curry|smet:farg dyk trumma:trumma|På Mauritius levde förr en fågel som hette dront. Den är utdöd nu.
IO||strand|strandhus|krabba,skoldpadda,fisk|kokos:kokosnöt|dyk lopp:krabba|Här finns nästan bara hav, korallrev och krabbor.
SH|Jamestown|falt|stuga|skoldpadda,fisk,ko|fisk:fiskkakor|lopp:skoldpadda dyk|På S:t Helena finns en sköldpadda som har blivit över hundranittio år gammal.
SC|Victoria|strand|strandhus|skoldpadda,krabba,papegoja|kokos:kokosnöt|lopp:skoldpadda dyk trumma:trumma|På Seychellerna växer världens största frö. Det är tungt som ett barn.
MV|Malé|strand|strandhus|krabba,skoldpadda,fisk|fisk:tonfisk|dyk lopp:krabba kast:kokos|Maldiverna är världens plattaste land.
HM||is|isstuga|pingvin,sal,pingvin|fisk:fisk|smet:sno dyk|Här finns en vulkan som är täckt av is.
AQ||is|isstuga|pingvin,sal,pingvin|fisk:fisk|smet:sno kast:pingvin dyk|På Antarktis är det kallast i hela världen.
`;
const L=G.LANDDATA={};T.trim().split('\n').forEach(r=>{const [id,stad,biom,hus,djur,mat,spel,fakta]=r.split('|'),[m,mn]=mat.split(':');L[id]={id,stad,biom,hus:hus.split(','),djur:djur.split(',').map(d=>G.DJUR[d]?d:({fisk:'sal',and:'kanin',utter:'baver'})[d]||d),mat:m,matnamn:mn,spel:spel?spel.split(' ').map(s=>{const [i,v]=s.split(':');return{i,v:v||''};}):[],fakta};});
})();
