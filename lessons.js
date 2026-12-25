// What the game teaches. Add a level at the END of a topic, because saved results count levels by position.
// tiers gives each level's difficulty in order: 0 Basic, 1 Medium, 2 Hard. Levels from english.js carry their own.
import{MORE}from'./upperen.js';
import*as E from'./english.js';
import*as Rd from'./reading.js';
import{year2}from'./year2.js';
import{paint}from'./paint.js';
import{first,canlet}from'./english2.js';
export const WORD={a:'ant',b:'ball',c:'cat',d:'dog',e:'egg',f:'fish',g:'gift',h:'hat',i:'igloo',j:'jam',k:'kite',l:'leg',m:'map',n:'net',o:'orange',p:'pig',q:'queen',r:'ring',s:'sun',t:'tap',u:'umbrella',v:'van',w:'web',x:'fox',y:'yoyo',z:'zip'};
export const NUM=['','one','two','three','four','five','six','seven','eight','nine','ten','eleven','twelve','thirteen','fourteen','fifteen','sixteen','seventeen','eighteen','nineteen','twenty'];
const TENS=['','','twenty','thirty','forty','fifty','sixty','seventy','eighty','ninety'];
for(let n=21;n<100;n++)NUM[n]=TENS[n/10|0]+(n%10?'-'+NUM[n%10]:'');NUM[100]='one hundred';
export const FOOD={apple:'apples',banana:'bananas',carrot:'carrots',sandwich:'sandwiches',egg:'eggs',orange:'oranges',fish:'fish'};
export const ABC=['abcd','efgh','ijkl','mnop','qrst','uvwxyz'];
const CAPS=ABC.map(x=>x.toUpperCase());
export const CATS=[
{id:'first',group:'Words',name:'My first English',note:'Hello, my name, numbers, colors, my family',pic:'wave',levels:first},
{id:'letters',group:'Sounds and letters',name:'Letter sounds',note:'A to Z, sh, ch, ee',pic:'ball',tiers:'000000',levels:[...ABC,...E.letters]},
{id:'read',group:'Learn to read',name:'Learn to read',note:'Read words, sentences and stories',pic:'openBookA',levels:Rd.read},
{id:'small',group:'Sounds and letters',name:'Small letters',note:'a, b, c and their big letters',sign:'a',levels:E.small},
{id:'words',group:'Words',name:'Words',note:'Hear it, read it, find it',pic:'cat',tiers:'0000000',levels:[
 ['Colours','red','blue','green','yellow','black','pink','brown'],
 ['Animals','cat','dog','pig','ant','fish','fox'],
 ['Numbers 1 to 5','one','two','three','four','five'],
 ['Things','hat','ball','map','kite','ring','umbrella','gift','cap'],
 ['Shapes','circle','square','triangle','star','heart'],
 ['Home and food','egg','jam','orange','pan','pot','tap','mop'],
 ['Numbers 6 to 10','six','seven','eight','nine','ten'],...E.words]},
{id:'colour',group:'Words',name:'Colours',note:'Name, find and mix colours',pic:'purple',levels:E.colours},
{id:'sight',group:'Words',name:'Common words',note:'The little words we read most',sign:'the',levels:E.sightWords},
{id:'adj',group:'Words',name:'Describing words',note:'Adjectives: big, small, happy',pic:'bigA',levels:E.adj},
{id:'verb',group:'Words',name:'Action words',note:'Everyday verbs: run, eat, read',pic:'run',levels:E.verbs},
// Speaking: what to say | picture | the question, if the child has to answer one.
{id:'say',group:'Stories and sentences',name:'Speaking',note:'Say it out loud',pic:'MIC',tiers:'0000112',levels:[
 ['First words','apple|apple','banana|banana','orange|orange','umbrella|umbrella','tiger|TIGER','dog|dog'],
 ['Animals','a cat|cat','a dog|dog','a fish|fish','a pig|pig','a fox|fox','an ant|ant'],
 ['Colours','red|red','blue|blue','green|green','yellow|yellow','black|black','pink|pink','brown|brown'],
 ['Count to 10','one|one','two|two','three|three','four|four','five|five','six|six','seven|seven','eight|eight','nine|nine','ten|ten'],
 ['It is a…','It is a cat|cat','It is a ball|ball','It is an egg|egg','It is a star|star','It is an umbrella|umbrella'],
 ['I like, I can see','I like fish|fish','I like bananas|banana','I can see a van|van','I can see the sun|sun','I have a kite|kite'],
 ['Answer the cub','It is a dog|dog|What is this?','It is an apple|apple|What is this?','It is red|red|What colour is it?','It is yellow|yellow|What colour is it?','It is a hat|hat|What is this?','It is a circle|circle|What shape is it?'],...E.extraSay]},
{id:'talk',group:'Stories and sentences',name:'Talking',note:'What do you say back?',pic:'loudspeaker',levels:E.talks},
{id:'story',group:'Stories and sentences',name:'Stories',note:'Listen, read and answer',pic:'book',levels:E.stories},
{id:'gram',group:'Stories and sentences',name:'Grammar',note:'Choose the right word',pic:'pencil',levels:E.gram},
{id:'listen',group:'Sounds and letters',name:'Listening',note:'Sounds, rhymes and clues',pic:'EAR',tiers:'000000',levels:[...ABC,...E.listen]},
{id:'write',group:'Sounds and letters',name:'Writing',note:'Letters, numbers and words',pic:'PEN',tiers:'00000000111111111222222',levels:[...ABC,'01234','56789',...CAPS,'#cat dog sun','#hat pig map','#fish duck','#milk tree','#apple house','#happy school','#Monday Friday','#Tuesday Sunday','#friend family']},
{id:'spell',group:'Sounds and letters',name:'Spelling',note:'Build the word',pic:'map',tiers:'00000111112222',levels:[
 ['tap','sun','pan','ant','net'],
 ['pin','map','pan','man','net'],
 ['cat','dog','pig','pot','cap','mop'],
 ['hat','red','ten','leg','sun','web'],
 ['fox','van','jam','zip','six','web'],
 ['ship','fish','duck','sock','ring','king'],['tree','moon','rain','bee','goat','boat'],['frog','drum','flag','milk','nest','hand'],['bird','star','fork','corn','book','cake'],['snake','plane','bread','cloud','chair','house'],
 ['apple','tiger=tigerpic','lemon','robot','candy','queen'],['orange','banana','rabbit','carrot','window','pencil'],['chicken','giraffe','penguin','hospital','umbrella','elephant'],['teacher','butterfly','crocodile','television','strawberry'],
 ['astronaut','helicopter','basketball','motorcycle','playground'],['ambulance','newspaper','toothbrush','rainbow','mountain','library']]},
{id:'numw',group:'Numbers in English',name:'Number words',note:'Put the letters in order',pic:'three',tiers:'001112',levels:[
 ['1 to 5',1,2,3,4,5],['6 to 10',6,7,8,9,10],['11 to 15',11,12,13,14,15],['16 to 20',16,17,18,19,20],['11 to 20',11,12,13,14,15,16,17,18,19,20],['Tens',20,30,40,50,60,70,80,90],...E.numbers]},
{id:'ecount',group:'Numbers in English',name:'Counting in English',note:'One, two, three…',sign:'1 2',gen:1},
{id:'emath',group:'Numbers in English',name:'Maths in English',note:'Plus, minus and word problems',sign:'+',gen:1},
{id:'shop',group:'Numbers in English',name:'Shopping list',note:'Read and match',pic:'apple',tiers:'00112200112',order:[6,7,0,1,2,3,8,9,4,5,10],levels:[
 ['3 foods, 1 to 10',3,1,10],['4 foods, 1 to 10',4,1,10],['3 foods, 11 to 20',3,11,20],['4 foods, 11 to 20',4,11,20],['5 foods, 11 to 20',5,11,20],['5 foods, 21 to 50',5,21,50],['2 foods, 1 to 5',2,1,5],['3 foods, 1 to 5',3,1,5],['5 foods, 1 to 20',5,1,20],['4 foods, tens',4,20,90,10],['5 foods, 50 to 99',5,50,99]]},
{id:'sent',group:'Stories and sentences',name:'Sentences',note:'Put the words in order',pic:'star',tiers:'000100112222',levels:[
 ['It is a…','It is a cat|cat','It is a dog|dog','It is an egg|egg','It is a red ball|ball','It is a big sun|sun'],
 ['I see, I like','I see a fox|fox','I see two pigs|pig','I like fish|fish','I like my hat|hat','I do not like jam|jam'],
 ['I have, I can','I have a kite|kite','I have a map|map','I can see a van|van','I can fly a kite|kite','She has a ring|ring'],
 ['Questions','What is this|gift','Is it a cat|cat','Where is my hat|hat','How many eggs|egg','Can you see the sun|sun'],...E.extraSent]},
{id:'match',group:'Games',name:'Memory cards',note:'Find the pairs',pic:'square',tiers:'000011111222',levels:[
 ['Animals','cat','dog','pig','fish'],['Colours','red','blue','green','yellow'],['Things','hat','ball','map','kite','ring','van'],['Food and home','egg','jam','orange','pan','pot','tap'],['Numbers','one','two','three','four','five','six'],['Clothes','shirt','dress','shoe','sock','scarf','gloves'],['Travel','bus','train','plane','boat','bicycle','taxi'],['Weather and sky','cloud','snow','rainbow','moon','fire','sunny'],['Actions','run','swim','climb','dance','sleep','write'],['Jobs','chef','farmer','doctor','pilot','teacher','singer'],['Wild animals','giraffe','crocodile','penguin','octopus','kangaroo','elephant'],['Fruit','pineapple','watermelon','strawberry','coconut','grapes','mango']]},
{id:'jumble',group:'Games',name:'Jumbled words',note:'Unmix the letters',sign:'tca',levels:E.jumble},
{id:'join',group:'Games',name:'Mix and match',note:'Join the two that go together',pic:'heart',levels:E.joins},
{id:'fill',group:'Games',name:'Fill in the words',note:'Find the missing letters and words',sign:'c_t',levels:E.fill},
{id:'xword',group:'Games',name:'Crosswords',note:'Pictures are the clues',pic:'crossA',levels:E.xwords},
{id:'emaze',group:'Games',name:'Letter mazes',note:'Follow the letters to get out',pic:'mazeA',levels:E.mazes},
{id:'mole',group:'Games',name:'Whack the mole',note:'Hit the right words',pic:'moleA',levels:Rd.mole},
{id:'basket',group:'Games',name:'Word basket',note:'Catch the right words',pic:'basket',levels:Rd.basket},
{id:'sorts',group:'Games',name:'Sorting',note:'Put things in groups',pic:'box',levels:Rd.sorts},
{id:'piano',group:'Games',name:'Magic piano',note:'Play words in order',pic:'pianoA',levels:Rd.pianoE},
{id:'kitchen',group:'Games',name:'Kitchen',note:'Read the recipe and cook',pic:'pot',levels:Rd.cookEng},
{id:'rocketE',group:'Games',name:'Rocket',note:'Fly to the right answer',pic:'rocket',levels:Rd.rocketE},
{id:'tower',group:'Games',name:'Tower',note:'Stack things in order',pic:'towerA',levels:Rd.towerE},
{id:'pop',group:'Games',name:'Balloon pop',note:'Pop the right one',pic:'red',tiers:'0000001111121222',levels:[...ABC,'AaBbDd','EeGgHh','MmNnRr','QqTtYy','sh ch th ee oo','ar or er oa ow igh oy','the and you we go','she they said come what','because friend people school every','twelve twenty eleven fifteen fifty','there where were wear their','quite quiet quick queen quiz']},
{id:'home',group:'Words',name:'My week and my home',note:'Days, rooms, clothes and free time',pic:'house',levels:year2},
{id:'paint',group:'Words',name:'Listen and colour',note:'The bag is red',pic:'crayon',levels:paint},
{id:'canlet',group:'Stories and sentences',name:'Can you? Let’s go!',note:'What we can do, and inviting friends',pic:'kite',levels:canlet}];
export const GROUPS=['Learn to read','Sounds and letters','Words','Stories and sentences','Numbers in English','Games'];
// The groups of the Maths topics. A topic that is in no group shows below them.
export const MATHGROUPS={Numbers:'count value frac pattern','Plus, minus, times, divide':'plus minus times divide word',Sempoa:'sempoa kilat','Shapes, time and measuring':'shape lipat time money measure data','Number games':'sepuluh lompat timbang gerbang rangka cross',Games:'tikus bola klas dapur roket menara nada jig maze'};
for(const c of CATS)if(MORE[c.id])c.levels.push(...MORE[c.id]);
export const MATHS=[
{id:'count',name:'Numbers',id_name:'Bilangan',sign:'123'},{id:'value',name:'Place value',id_name:'Nilai tempat',sign:'10'},
{id:'plus',name:'Plus',id_name:'Tambah',sign:'+'},{id:'minus',name:'Minus',id_name:'Kurang',sign:'−'},{id:'times',name:'Times',id_name:'Kali',sign:'×'},{id:'divide',name:'Divide',id_name:'Bagi',sign:'÷'},
{id:'sempoa',name:'Sempoa',id_name:'Sempoa',pic:'sempoaA'},{id:'kilat',name:'Flash sempoa',id_name:'Sempoa kilat',pic:'kilatA'},
{id:'word',name:'Word problems',id_name:'Soal cerita',sign:'?'},{id:'frac',name:'Fractions and decimals',id_name:'Pecahan dan desimal',sign:'½'},
{id:'shape',name:'Shapes',id_name:'Bangun',sign:'△'},{id:'pattern',name:'Patterns',id_name:'Pola',pic:'pattern'},
{id:'time',name:'Time',id_name:'Waktu',pic:'clockA'},{id:'money',name:'Money',id_name:'Uang',sign:'Rp'},{id:'measure',name:'Measuring',id_name:'Mengukur',pic:'ruler'},{id:'data',name:'Graphs and maps',id_name:'Grafik dan peta',pic:'graph'},
{id:'tikus',name:'Whack the mole',id_name:'Pukul tikus',pic:'moleA'},{id:'bola',name:'Catch the ball',id_name:'Tangkap bola',pic:'basketball'},{id:'klas',name:'Sorting',id_name:'Klasifikasi',pic:'box'},{id:'dapur',name:'Kitchen',id_name:'Dapur',pic:'pot'},{id:'roket',name:'Rocket',id_name:'Roket',pic:'rocket'},{id:'menara',name:'Tower',id_name:'Menara',pic:'towerA'},{id:'nada',name:'Magic piano',id_name:'Piano ajaib',pic:'pianoA'},
{id:'jig',name:'Puzzles',id_name:'Puzzle',pic:'jigA'},{id:'cross',name:'Number crosswords',id_name:'Teka-teki silang angka',pic:'crossA'},{id:'maze',name:'Mazes',id_name:'Labirin',pic:'mazeA'},
{id:'sepuluh',name:'Number pairs',id_name:'Pasangan angka',sign:'5+5'},{id:'lompat',name:'Number line hops',id_name:'Lompat di garis bilangan',pic:'rabbit'},{id:'timbang',name:'Balance scale',id_name:'Timbangan',sign:'⚖️'},{id:'gerbang',name:'Number gates',id_name:'Gerbang angka',pic:'boat'},{id:'rangka',name:'Build with shapes',id_name:'Rangkai bangun',pic:'house'},{id:'lipat',name:'Folding and dots',id_name:'Lipat dan titik',pic:'triangle'}];
// Bahasa Indonesia, always in Indonesian. baca is in reading.js, kata in kata.js, kapten in kapten.js, the others in indo.js and indo2.js.
// baca, kata and kapten stood under Maths up to tiger-64. Results are saved by topic, so a child's stars moved along (see moved in app.js).
export const INDO=[['ihr','Letters and sounds','Huruf dan bunyi','Aa'],['baca','Reading','Membaca','ba'],['kata','Syllables and words','Suku kata dan kata','kata'],['kapten','The captain says','Kapten berkata','loudspeaker'],['iko','Words and meanings','Kosakata dan artinya','closedBook'],['ika','Sentences','Kalimat','think'],['itb','Capitals and punctuation','Huruf besar dan tanda baca','?!'],['iim','Word forms','Imbuhan dan bentuk kata','me-'],['ice','Stories','Cerita dan isi bacaan','openBookA'],['isa','Rhymes, poems and proverbs','Pantun, puisi, dan peribahasa','sparkles'],['ite','Letters, signs and notices','Surat, petunjuk, dan pengumuman','letter']].map(([id,name,id_name,p])=>({id,name,id_name,only:'id',...(/^[a-zA-Z]{5,}$/.test(p)?{pic:p}:{sign:p})}));
// Informatics. Its questions come from skills2.js and info2.js and follow the maths language.
export const TECH=[{id:'arah',name:'Give directions',id_name:'Beri arah',pic:'arahA'},{id:'polakode',name:'Patterns and codes',id_name:'Pola dan kode',pic:'pattern'},{id:'urut',name:'Steps in order',id_name:'Urutan langkah',pic:'towerA'},{id:'jika',name:'If and then',id_name:'Jika dan maka',sign:'?!'},
{id:'alat',name:'Computers',id_name:'Komputer',pic:'computer'},{id:'aman',name:'Safe online',id_name:'Aman di internet',pic:'key'},{id:'pintar',name:'Smart machines',id_name:'Mesin pintar',pic:'robot'},
{id:'benda',name:'Things around me',id_name:'Benda di sekitarku',pic:'box'},{id:'kom',name:'Communicating',id_name:'Berkomunikasi',pic:'telephone'},{id:'inet',name:'The internet',id_name:'Belajar internet',pic:'globe'},{id:'catat',name:'Collecting data',id_name:'Mencatat data',pic:'graph'},{id:'alir',name:'Flowcharts',id_name:'Diagram alir',pic:'ladder'}];
// Pancasila. Its questions come from civic.js and are always in Indonesian.
export const CIVIC=[{id:'sila',name:'The five sila',id_name:'Lima sila',pic:'sila1'},{id:'garuda',name:'Garuda and the flag',id_name:'Garuda dan bendera',pic:'benderaID'},{id:'nilai',name:'Pancasila every day',id_name:'Pancasila sehari-hari',pic:'sila2'},{id:'aturan',name:'Rules, rights and duties',id_name:'Aturan, hak dan kewajiban',pic:'stop'},
{id:'beda',name:'Different, but one',id_name:'Berbeda tetapi satu',pic:'sila3'},{id:'negeri',name:'My country',id_name:'Negeriku',pic:'island'},{id:'lahir',name:'How Pancasila was born',id_name:'Lahirnya Pancasila',pic:'book'},{id:'gotong',name:'Deciding and working together',id_name:'Musyawarah dan gotong royong',pic:'sila4'},{id:'rasa',name:'Feelings and polite words',id_name:'Perasaan dan kata sopan',pic:'happy'}].map(c=>({...c,only:'id'}));
// Seni budaya. Its questions come from seni.js and are always in Indonesian.
export const ARTS=[{id:'warna',name:'Colors',id_name:'Warna',pic:'crayon'},{id:'rupa',name:'Lines and craft',id_name:'Garis dan karya',pic:'brush'},{id:'solmi',name:'High and low notes',id_name:'Do re mi',pic:'pianoA'},{id:'irama',name:'Rhythm',id_name:'Irama',pic:'gendang'},{id:'musik',name:'Instruments',id_name:'Alat musik',pic:'angklung'},{id:'tari',name:'Dances and songs',id_name:'Tari dan lagu daerah',pic:'dance'},{id:'adat',name:'Houses, clothes and batik',id_name:'Rumah, pakaian dan batik',pic:'gadang'},{id:'lagu',name:'Finish the song',id_name:'Sambung lagu',pic:'singer'}].map(c=>({...c,only:'id'}));
// The subjects. The game shows one at a time, by the grown-up's timetable or in turn.
export const ARAB=[['arh','Arabic letters','Huruf Arab','ب'],['arb','Reading signs','Baca harakat','بَ'],['ars','Greetings','Salam dan kenalan','wave'],['arr','Family and home','Keluarga dan rumah','house'],['ark','School and colors','Sekolah dan warna','closedBook'],['ara','Food and nature','Makanan dan alam','apple'],['arg','Body, jobs and transport','Badan, kegiatan dan pekerjaan','doctor'],['arn','Arabic numbers','Angka Arab','١٢٣'],['arl','Arabic sentences','Kalimat Arab','openBook']].map(([id,name,id_name,p])=>({id,name,id_name,only:'id',...(/^[a-z]/i.test(p)?{pic:p}:{sign:p})}));
// Bahasa Jawa, explained in Indonesian. Its questions come from jawa.js.
export const JAWA=[['jws','Greetings and meeting people','Salam dan kenalan','wave'],['jwb','Family and body','Keluarga dan badan','hand'],['jww','Numbers and colors','Angka dan warna','crayon'],['jwk','Animals and food','Hewan dan makanan','horse'],['jwo','Home, nature and time','Rumah, alam dan waktu','house'],['jwl','Doing and describing','Kegiatan dan kalimat','run'],['jwu','Polite speech','Ngoko dan krama','grandfather'],['jwa','Javanese letters','Aksara Jawa','ꦗ'],['jwt','Songs, games and wayang','Tembang, dolanan dan wayang','drum']].map(([id,name,id_name,p])=>({id,name,id_name,only:'id',...(/^[a-z]/i.test(p)?{pic:p}:{sign:p})}));
// Fikih and PAI, always in Indonesian. Their questions come from islam.js.
export const FIKIH=[['fkr','Pillars of Islam','Rukun Islam','kakbah'],['fks','The shahada','Kalimat syahadat','raise'],['fkb','Being clean and pure','Bersuci','shower'],['fki','Istinja','Istinja','toilet'],['fkw','Wudu','Wudu','wMuka'],['fkt','Tayamum','Tayamum','tDebu'],['fkh','Why we do wudu and tayamum','Hikmah wudu dan tayamum','sparkles']].map(([id,name,id_name,pic])=>({id,name,id_name,pic,only:'id'}));
export const PAI=[['pim','Pillars of faith','Rukun iman','quran'],['pts','Tasbih and dhikr','Tasbih dan zikir','tasbih'],['pad','The story of Adam','Kisah Nabi Adam','globe'],['pnb','The prophets','Nabi dan rasul','mosque',1],['pbh','Basmalah and hamdalah','Basmalah dan hamdalah','raise',1]].map(([id,name,id_name,pic,wait])=>({id,name,id_name,pic,only:'id',...(wait?{wait}:{})}));
// `wait`: hidden from the children until a grown-up has checked it and shows it. A single topic can wait too (seen in turn.js), when the rest of its subject is already shown.
export const SUBS=[{id:'eng',name:'English',id_name:'Bahasa Inggris',sign:'Abc'},{id:'math',name:'Maths',id_name:'Matematika',sign:'1+2'},{id:'indo',name:'Indonesian',id_name:'Bahasa Indonesia',sign:'Aku'},{id:'info',name:'Informatics',id_name:'Informatika',sign:'▲►'},{id:'pkn',name:'Pancasila',id_name:'Pancasila',sign:'★'},{id:'seni',name:'Art and culture',id_name:'Seni budaya',sign:'♪'},{id:'arab',name:'Arabic',id_name:'Bahasa Arab',sign:'أ ب'},{id:'jawa',name:'Javanese',id_name:'Bahasa Jawa',sign:'ꦗꦮ'},{id:'fikih',name:'Fikih',id_name:'Fikih',sign:'💧',wait:1},{id:'pai',name:'Islamic education (PAI)',id_name:'PAI',sign:'☪',wait:1}];
// Lowercase strokes in writing order, on a 100 x 124 grid. A dot is a very short stroke.
const bowlR='M32 60C40 36 72 38 72 65 72 94 40 94 32 76',bowlL='M70 52C62 38 34 38 32 65 32 92 62 94 70 76';
export const STROKES={a:[bowlL,'M70 42V90'],b:['M32 10V90',bowlR],c:['M70 50C58 34 30 40 30 65 30 92 58 96 71 80'],d:[bowlL,'M70 10V90'],
e:['M32 66H71C71 34 32 34 31 65 31 94 60 96 71 80'],f:['M66 16C52 6 44 16 44 30V90','M28 44H62'],g:[bowlL,'M70 42V100C70 120 40 120 32 108'],h:['M32 10V90','M32 60C38 38 68 34 68 60V90'],
i:['M50 42V90','M50 24V25'],j:['M56 42V102C56 118 42 118 34 110','M56 24V25'],k:['M34 10V90','M66 42L36 68','M44 62L68 90'],l:['M50 10V90'],
m:['M20 42V90','M20 58C24 36 48 36 48 58V90','M48 58C52 36 78 36 78 58V90'],n:['M32 42V90','M32 60C38 38 68 34 68 60V90'],o:['M66 48C52 34 29 42 29 66 29 96 71 98 71 66 71 56 70 52 66 48'],
p:['M32 42V118',bowlR],q:[bowlL,'M70 42V118'],r:['M36 42V90','M36 60C40 44 52 38 66 44'],s:['M67 48C54 34 34 42 36 54 38 68 68 62 68 78 66 94 40 94 32 82'],t:['M46 22V78C46 92 58 92 66 86','M30 42H64'],
u:['M32 42V70C34 98 64 94 68 70','M68 42V90'],v:['M30 42L50 90 70 42'],w:['M18 42L34 90 50 48 66 90 82 42'],x:['M32 42L68 90','M68 42L32 90'],y:['M32 42L51 84','M70 42L42 118'],z:['M32 42H68L32 90H68'],
// Capitals
A:['M50 10L22 90','M50 10L78 90','M32 62H68'],B:['M30 10V90','M30 10H46C70 10 70 48 46 48H32','M32 48H48C78 48 78 90 48 90H30'],C:['M76 26C62 4 24 10 24 50 24 90 62 96 76 74'],D:['M30 10V90','M30 10H44C86 10 86 90 44 90H30'],
E:['M32 10V90','M32 10H72','M32 50H64','M32 90H72'],F:['M32 10V90','M32 10H72','M32 50H64'],G:['M76 26C62 4 24 10 24 50 24 94 76 98 76 56','M76 56H54'],H:['M26 10V90','M74 10V90','M26 50H74'],I:['M50 10V90','M36 10H64','M36 90H64'],
J:['M62 10V68C62 96 30 94 30 72'],K:['M30 10V90','M72 10L32 52','M42 44L74 90'],L:['M32 10V90H74'],M:['M20 10V90','M20 10L50 60 80 10V90'],N:['M26 10V90','M26 10L74 90V10'],O:['M50 10C12 10 12 90 50 90 88 90 88 10 50 10'],
P:['M30 10V90','M30 10H46C76 10 76 52 46 52H32'],Q:['M50 10C12 10 12 90 50 90 88 90 88 10 50 10','M58 68L80 94'],R:['M30 10V90','M30 10H46C74 10 74 50 46 50H32','M46 50L74 90'],S:['M72 24C60 4 28 8 28 30 28 54 74 46 74 70 74 96 36 96 26 76'],
T:['M50 10V90','M22 10H78'],U:['M26 10V60C26 100 74 100 74 60V10'],V:['M24 10L50 90 76 10'],W:['M14 10L32 90 50 34 68 90 86 10'],X:['M26 10L74 90','M74 10L26 90'],Y:['M24 10L50 48','M76 10L50 48V90'],Z:['M26 10H74L26 90H76'],
// Numbers
0:['M50 10C22 10 22 90 50 90 78 90 78 10 50 10'],1:['M36 26L52 10V90'],2:['M28 30C30 4 72 4 70 34 68 54 40 70 28 90H74'],3:['M30 20C42 4 70 10 68 30 66 46 54 48 46 48','M46 48C62 48 74 56 72 72 68 96 36 94 28 76'],4:['M56 10L24 62H78','M60 36V90'],
5:['M36 10L32 46C50 36 74 44 72 68 70 94 38 94 28 78','M36 10H70'],6:['M66 14C40 20 28 46 28 66 28 98 72 98 72 68 72 42 36 42 30 62'],7:['M28 10H72L44 90'],8:['M66 26C58 4 30 8 32 28 34 48 70 48 70 70 68 96 30 96 30 70 30 48 64 48 66 26'],9:['M70 36C66 8 30 8 30 36 30 62 66 62 70 36','M70 32V90']};
