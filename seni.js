// Seni budaya, always in Indonesian: colours, lines, notes, rhythm, instruments, dances, songs, houses, clothes and batik.
// Sounds are made by the phone: '~262 330' plays two notes, *2 makes one twice as long and @.2 makes one soft. Add skills at the END and never rename k.
import{P,svg}from'./art.js';
import{mix}from'./quiz.js';
import{R,some,any,cap,text,ask,q,uniq,maker,bank,two,sort,order}from'./civic.js';
const box=(x,bg='#fffaf0')=>`<rect x="4" y="4" width="92" height="92" rx="14" fill="${bg}"/>${x}`,ln=(d,c='#12343b',w=6)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`,fl=(d,c)=>`<path d="${d}" fill="${c}"/>`;
// ---- Pictures ----
const HUE={merah:'#e2332b',kuning:'#ffd21f',biru:'#1f62d8',hijau:'#2f9e44',jingga:'#f58220',ungu:'#7b3fc4',cokelat:'#80502b','merah muda':'#f79ac0','abu-abu':'#8d949c',putih:'#ffffff',hitam:'#1d1d1d'};
const drop=c=>svg(`<circle cx="50" cy="50" r="42" fill="${HUE[c]}" stroke="#12343b" stroke-width="3"/>`);
const LINE={'garis lurus':ln('M14 50h72'),'garis zigzag':ln('M12 66l16-32 16 32 16-32 16 32 12-24'),'garis gelombang':ln('M12 50q10-26 20 0t20 0 20 0 18 0'),'garis lengkung':ln('M14 72Q50 0 86 72'),'garis spiral':ln('M52 52q6-10-6-10-16 4-10 18 10 16 28 6 18-16 4-34-20-16-40-2')};
const kaw=[...Array(3).keys()].flatMap(y=>[0,1,2].map(x=>`<g transform="translate(${20+x*30} ${20+y*30})">${[45,135,225,315].map(r=>`<ellipse cx="0" cy="-9" rx="5" ry="8" fill="#f3dfb5" transform="rotate(${r})"/>`).join('')}</g>`)).join('');
Object.assign(P,{
kawung:box(kaw,'#5a3216'),
parang:'<path d="M0 0h100v100H0z" fill="#5a3216"/>'+[...Array(6).keys()].map(i=>ln(`M${-10+i*20} 92q10-16 4-28t14-28q8-14 6-30`,i%2?'#f3dfb5':'#b8742f',7)).join('')+'<path d="M0 0h100v4H0zM0 96h100v4H0zM0 0h4v100H0zM96 0h4v100h-4z" fill="#5a3216"/>',
megamendung:box([[34,34,'#d92b2b'],[62,64,'#d92b2b']].map(([x,y])=>['#fff','#8fc7f0','#2f73c9'].map((c,i)=>`<g transform="translate(${x} ${y}) scale(${1-.27*i})"><path d="M-26 10q-6-16 8-16 2-14 16-10 14-6 16 8 14 2 8 18z" fill="${c}"/></g>`).join('')).join(''),'#c62828'),
gadang:fl('M6 34Q14 50 26 40 34 30 38 14 44 38 50 38 56 38 62 14 66 30 74 40 86 50 94 34 92 58 80 60H20Q8 58 6 34z','#6b3a1a')+fl('M20 60h60v20H20z','#c9271e')+fl('M44 64h12v16H44z','#5a2a10')+ln('M24 80v12M42 80v12M58 80v12M76 80v12','#5a2a10',5)+fl('M26 65h10v8H26zM64 65h10v8H64z','#ffd23e'),
joglo:fl('M36 18h28l8 22H28z','#8a4a20')+fl('M28 40h44l22 16H6z','#a8602c')+ln('M16 57v30M34 57v30M66 57v30M84 57v30','#5a2a10',5)+fl('M40 60h20v27H40z','#d9a05b')+fl('M8 86h84v6H8z','#8d949c'),
honai:fl('M8 54Q14 14 50 12 86 14 92 54 50 66 8 54z','#9a7a3c')+ln('M20 50q4-22 20-34M50 14v42M80 50Q76 28 60 16','#6f5524',3)+fl('M20 57q30 8 60 0v32H20z','#8a5a30')+fl('M42 66h16v23H42z','#2a1a0e'),
tongkonan:fl('M4 14Q20 40 50 40 80 40 96 14 90 54 72 54H28Q10 54 4 14z','#7a2f1a')+fl('M28 54h44v18H28z','#c9271e')+fl('M34 58h8v10h-8zM58 58h8v10h-8z','#ffd23e')+ln('M32 72v20M50 72v20M68 72v20','#5a2a10',5),
panggung:fl('M50 14L92 46H8z','#8a4a20')+fl('M16 46h68v24H16z','#d9a05b')+fl('M44 50h12v20H44z','#5a2a10')+ln('M22 70v22M50 70v22M78 70v22','#5a2a10',6),
angklung:ln('M14 84h72M20 16h60M20 16v68M80 16v68','#8a5a20',5)+fl('M32 30h9v46h-9zM48 40h8v36h-8zM63 50h7v26h-7z','#e3b04b')+ln('M36 16v14M52 16v24M66 16v34','#8a5a20',3),
gong:ln('M12 92V12h76v80','#7a431b',7)+'<circle cx="50" cy="54" r="30" fill="#d99a1c" stroke="#8a5f0c" stroke-width="4"/><circle cx="50" cy="54" r="10" fill="#f4c95a" stroke="#8a5f0c" stroke-width="3"/>'+ln('M36 14v16M64 14v16','#5a2a10',3),
suling:'<g transform="rotate(-35 50 50)"><rect x="4" y="42" width="92" height="15" rx="7" fill="#e3b04b" stroke="#8a5a20" stroke-width="3"/><g fill="#5a2a10"><circle cx="40" cy="49" r="3"/><circle cx="52" cy="49" r="3"/><circle cx="64" cy="49" r="3"/><circle cx="76" cy="49" r="3"/><rect x="14" y="45" width="8" height="6"/></g></g>',
gendang:fl('M14 34h72l-8 40H22z','#b5541c')+'<ellipse cx="50" cy="34" rx="36" ry="12" fill="#f3e3c3" stroke="#5a2a10" stroke-width="4"/><ellipse cx="50" cy="75" rx="28" ry="8" fill="#5a2a10"/>'+ln('M20 44l12 30 10-28 10 30 10-30 10 28 9-30','#f3e3c3',2.500),
sasando:fl('M50 8q44 34 24 80H26Q6 42 50 8z','#d9b36a')+ln('M50 14v72M44 22v62M56 22v62M38 34v48M62 34v48','#8a5a20',2)+fl('M45 14h10v76H45z','#a8602c')});
// ---- Lists of what comes from where ----
const from=s=>s.trim().split(';').map(x=>x.split(':'));
const origin=(l,what,back)=>()=>some(l,8).map(p=>back?q(ask(`${what} mana yang berasal dari daerah ini?`)+text(p[1]),`${what} mana yang berasal dari ${p[1]}?`,p[0],some(l.filter(x=>x[1]!==p[1]),2).map(x=>x[0]),{fact:1}):q((p[2]?svg(P[p[2]]):'')+ask('Dari mana asalnya?')+text(p[0]),`${what} ${p[0]} berasal dari mana?`,p[1],some([...new Set(l.map(x=>x[1]))].filter(x=>x!==p[1]),2),{fact:1}));
const TARI=from('Saman:Aceh;Kecak:Bali;Pendet:Bali;Piring:Sumatera Barat;Jaipong:Jawa Barat;Tor-tor:Sumatera Utara;Reog Ponorogo:Jawa Timur;Serimpi:Yogyakarta;Pakarena:Sulawesi Selatan;Topeng Betawi:Jakarta;Gambyong:Jawa Tengah;Maengket:Sulawesi Utara');
const LAGU=from('Apuse:Papua;Yamko Rambe Yamko:Papua;Ampar-Ampar Pisang:Kalimantan Selatan;Rasa Sayange:Maluku;Burung Kakak Tua:Maluku;Soleram:Riau;Gundul-Gundul Pacul:Jawa Tengah;Cublak-Cublak Suweng:Jawa Tengah;Cing Cangkeling:Jawa Barat;Kicir-Kicir:Jakarta;Si Patokaan:Sulawesi Utara;Bungong Jeumpa:Aceh;Injit-Injit Semut:Jambi;Kampuang Nan Jauh di Mato:Sumatera Barat;Anak Kambing Saya:Nusa Tenggara Timur;Sinanggar Tulo:Sumatera Utara');
const ALAT=from('Angklung:Jawa Barat:angklung;Sasando:Nusa Tenggara Timur:sasando;Kolintang:Sulawesi Utara;Tifa:Papua dan Maluku;Talempong:Sumatera Barat;Saluang:Sumatera Barat;Sape:Kalimantan;Gamelan:Jawa dan Bali:gong;Tanjidor:Jakarta;Ceng-ceng:Bali');
const RUMAH=from('Rumah Gadang:Sumatera Barat:gadang;Joglo:Jawa Tengah:joglo;Honai:Papua:honai;Tongkonan:Sulawesi Selatan:tongkonan;Rumah Kebaya:Jakarta;Rumah Bolon:Sumatera Utara;Rumah Betang:Kalimantan Tengah;Krong Bade:Aceh');
// ---- Colours ----
const MIXES=[['merah','kuning','jingga'],['merah','biru','ungu'],['biru','kuning','hijau'],['merah','putih','merah muda'],['hitam','putih','abu-abu']];
const names=l=>()=>uniq(8,()=>{const c=any(l),o=some(l.filter(x=>x!==c),3);return Math.random()<.5?q(drop(c)+ask('Warna apa ini?'),'Warna apa ini?',c,o):q(text(cap(c)),`Mana warna ${c}?`,drop(c),o.map(drop),{after:c})});
const mixing=n=>()=>uniq(n<4?6:8,()=>{const[a,b,c]=any(MIXES.slice(0,n)),o=some(Object.keys(HUE).filter(x=>![a,b,c].includes(x)),3);return q(`<div class="symb">${drop(a)}<b>+</b>${drop(b)}</div>${ask(`${cap(a)} dicampur ${b} menjadi …`)}`,`${a} dicampur ${b} menjadi warna apa?`,drop(c),o.map(drop),{after:c})});
export const warna=maker('warna',[
[0,'Nama warna','Names of colors',names(['merah','kuning','biru','hijau','jingga','ungu','cokelat','merah muda'])],
[0,'Campur warna','Mixing colors',mixing(3)],
[1,'Warna primer dan sekunder','Primary and secondary',sort('Warna primer tidak bisa dibuat dari warna lain. Warna sekunder adalah campurannya.','Primer','Sekunder','merah;kuning;biru','hijau;jingga;ungu')],
[1,'Campuran lain','More mixing',mixing(5)],
[1,'Warna hangat dan dingin','Warm and cool',sort('Warna hangat seperti api. Warna dingin seperti air dan daun.','Hangat','Dingin','merah;jingga;kuning','biru;hijau;ungu')],
[2,'Bercerita dengan warna','Telling with color',bank(`Untuk menggambar api, warna yang cocok adalah …|merah dan jingga|biru dan hijau;ungu dan biru
Untuk menggambar laut yang tenang, warna yang cocok adalah …|biru|merah;jingga
Supaya warna menjadi lebih muda, tambahkan …|putih|hitam;cokelat
Supaya warna menjadi lebih gelap, tambahkan …|hitam|putih;kuning
Warna primer ada …|tiga|lima;sepuluh
Dua warna yang berseberangan di lingkaran warna, seperti merah dan hijau, tampak …|kontras|sama;hilang`)]]);
// ---- Lines, shapes and craft ----
export const rupa=maker('rupa',[
[0,'Macam garis','Kinds of lines',()=>uniq(8,()=>{const k=Object.keys(LINE),c=any(k),o=some(k.filter(x=>x!==c),3);return Math.random()<.5?q(svg(LINE[c])+ask('Garis apa ini?'),'Garis apa ini?',c,o.slice(0,2)):q(text(cap(c)),`Mana ${c}?`,svg(LINE[c]),o.map(x=>svg(LINE[x])),{after:c})})],
[0,'Alat menggambar','Tools for art',sort('Mana yang dipakai untuk membuat gambar?','Untuk menggambar','Bukan','pencil;crayon;brush;pen;ruler','spoon;shoe;ball;toothbrush;bell',1)],
[1,'Dua dimensi atau tiga dimensi','Flat or solid art',sort('Karya dua dimensi itu datar. Karya tiga dimensi punya isi.','Dua dimensi','Tiga dimensi','lukisan;foto;gambar pensil;poster','patung;vas bunga;topeng;guci')],
[1,'Teknik membuat karya','Ways to make art',bank(`Menempel potongan kertas menjadi gambar disebut …|kolase|melukis;menenun
Menempel potongan kecil yang rapat disebut …|mozaik|mencetak;menjahit
Melipat kertas menjadi bentuk disebut …|origami|kolase;memahat
Membuat patung dari kayu dengan pahat disebut …|memahat|menganyam;melipat
Menyilangkan pita atau rotan bergantian disebut …|menganyam|melukis;memahat
Menekan daun yang diberi cat ke kertas disebut …|mencetak|menjahit;melipat`)],
[2,'Gambar yang tampak jauh','Making things look far',bank(`Benda yang jauh digambar lebih …|kecil|besar;tebal
Benda yang dekat digambar lebih …|besar|kecil;pucat
Bagian yang gelap di sisi benda disebut …|bayangan|garis tepi;bingkai
Garis tempat langit bertemu laut disebut garis …|horizon|zigzag;spiral
Kalau sisi kiri dan kanan sama, gambarnya …|simetris|miring;kosong
Kasar atau halusnya permukaan disebut …|tekstur|warna;ukuran`)]]);
// ---- Notes ----
const NOTES=[262,294,330,349,392,440,494,523],SOL=['do','re','mi','fa','sol','la','si','do tinggi'],EARS=svg('<path d="M34 40a18 20 0 0136-2c0 16-14 16-14 30a10 10 0 01-19 4" fill="none" stroke="#12343b" stroke-width="7" stroke-linecap="round"/><path d="M44 42a9 10 0 0117 0c0 8-8 9-9 16" fill="none" stroke="#e2432f" stroke-width="6" stroke-linecap="round"/>');
const heard=(a_,sound,a,o,after)=>q(EARS+ask(a_),[sound,'id:'+a_],a,o,{after:after||a});
const high=gap=>()=>uniq(8,()=>{const i=R(0,7-gap),j=i+gap+R(0,Math.min(1,7-i-gap)),up=Math.random()<.5,[a,b]=up?[i,j]:[j,i];return{...heard('Bunyi kedua lebih tinggi atau lebih rendah?',`~${NOTES[a]}*2 ${NOTES[b]}*2`,up?'lebih tinggi':'lebih rendah',[up?'lebih rendah':'lebih tinggi']),ask:EARS+ask('Bunyi kedua lebih tinggi atau lebih rendah?')+`<!--${a}${b}-->`}});
const tune=(len,span,n=3)=>()=>[...Array(n)].map(()=>{let i=R(0,span-1);const s=[...Array(len)].map(()=>{const x=i;i=Math.max(0,Math.min(span-1,i+any([-2,-1,1,2])));return x});return{t:'tune',L:'id:',rule:'Dengarkan, lalu tirukan',say:'Dengarkan nadanya, lalu tirukan.',miss:'Meniru nada',seq:s,span,notes:NOTES,names:SOL}});
export const nadaS=maker('solmi',[
[0,'Tinggi atau rendah?','High or low?',high(4)],
[0,'Keras atau lembut?','Loud or soft?',()=>[...Array(8)].map((_,i)=>{const l=i%2,f=NOTES[i];return heard('Bunyi ini keras atau lembut?',`~${f}@${l?'.5':'.03'} ${f}@${l?'.5':'.03'} ${f}@${l?'.5':'.03'}`,l?'keras':'lembut',[l?'lembut':'keras'])}).sort(()=>Math.random()-.5)],
[0,'Tirukan dua nada','Copy two notes',tune(2,3)],
[1,'Urutan do re mi','The order of the notes',()=>[[0,5],[3,5],[0,6]].map(([a,n])=>{const s=SOL.slice(a,a+n);return{t:'tower',L:'id:',rule:'Nada terendah di bawah',say:'Urutkan dari nada yang paling rendah.',miss:'Urutan nada',seq:s,keys:mix(s)}})],
[1,'Tirukan tiga nada','Copy three notes',tune(3,5)],
[1,'Nada yang berdekatan','Notes close together',high(1)],
[2,'Tirukan empat nada','Copy four notes',tune(4,5)],
[2,'Tirukan lagu pendek','Copy a short tune',tune(5,8)]]);
// ---- Rhythm: a long note is one beat (ta), two short ones share a beat (ti-ti), and a rest is silent ----
const CELL={ta:[['400*2'],'●'],titi:[['400','400'],'••'],sh:[['0*2'],'–']};
const pat=(n,kinds)=>{let s;do s=[...Array(n)].map(()=>any(kinds));while(new Set(s).size<2||s[0]==='sh');return s};
const snd=s=>'~'+s.flatMap(x=>CELL[x][0]).join(' '),show=s=>`<b class="beat">${s.map(x=>CELL[x][1]).join('&nbsp;')}</b>`;
const which=(n,kinds)=>()=>uniq(6,()=>{const l=[];while(l.length<3){const p=pat(n,kinds);if(!l.some(x=>x.join()===p.join()))l.push(p)}return{...heard('Irama mana yang kamu dengar?',snd(l[0]),show(l[0]),[show(l[1]),show(l[2])],'Benar')}});
const beats=()=>uniq(6,()=>{const n=R(2,6);return{...heard('Berapa ketukan yang kamu dengar?','~'+Array(n).fill('400*2').join(' '),n,[n+1,n-1,n+2]),after:`${n}`}});
const withKey=f=>()=>[{t:'teach',text:'Bunyi panjang satu ketukan: ta. Dua bunyi pendek dalam satu ketukan: ti-ti.',art:`<b class="beat">● &nbsp; ••</b>`,say:['ta','~400*2','ti ti','~400 400']},...f()];
export const irama=maker('irama',[
[0,'Hitung ketukan','Count the beats',beats],
[0,'Cepat atau lambat?','Fast or slow?',()=>[...Array(6)].map((_,i)=>{const f=i%2;return{...heard('Ini cepat atau lambat?','~'+Array(5).fill(`${NOTES[i]}*${f?.6:2.4}`).join(' '),f?'cepat':'lambat',[f?'lambat':'cepat'])}}).sort(()=>Math.random()-.5)],
[1,'Cocokkan irama','Match the rhythm',withKey(which(3,['ta','titi']))],
[1,'Irama empat ketukan','Four beats',withKey(which(4,['ta','titi']))],
[2,'Ada yang diam','With a silent beat',()=>[{t:'teach',text:'Tanda – berarti diam selama satu ketukan.',art:'<b class="beat">● – ●</b>',say:['~400*2 0*2 400*2']},...which(4,['ta','titi','sh'])()]],
[2,'Kata-kata musik','Words of music',bank(`Cepat lambatnya lagu disebut …|tempo|nada;lirik
Ketukan yang teratur dan berulang disebut …|irama|warna;panggung
Kata-kata dalam lagu disebut …|lirik|tempo;gitar
Orang yang memimpin paduan suara disebut …|dirigen|penari;pelukis
Banyak orang yang bernyanyi bersama disebut …|paduan suara|orkestra;penonton
Keras lembutnya bunyi disebut …|dinamika|tempo;lirik`)]]);
// ---- Instruments ----
export const musik=maker('musik',[
[0,'Kenal alat musik','Meet the instruments',bank(`Alat musik dari bambu yang digoyangkan adalah …|angklung|gong;gitar#angklung
Alat musik logam bulat yang dipukul adalah …|gong|suling;angklung#gong
Alat musik yang ditiup ini adalah …|suling|gendang;gong#suling
Alat musik yang dipukul dengan tangan ini adalah …|gendang|suling;sasando#gendang
Alat musik dawai dengan daun lontar ini adalah …|sasando|gendang;gong#sasando
Alat musik yang dipetik ini adalah …|gitar|gong;suling#guitar`)],
[0,'Cara memainkannya','How do you play it?',bank(`Angklung dimainkan dengan cara …|digoyangkan|ditiup;dipukul#angklung
Suling dimainkan dengan cara …|ditiup|dipukul;dipetik#suling
Gong dimainkan dengan cara …|dipukul|ditiup;dipetik#gong
Gitar dimainkan dengan cara …|dipetik|ditiup;digoyangkan#guitar
Gendang dimainkan dengan cara …|dipukul|dipetik;ditiup#gendang
Sasando dimainkan dengan cara …|dipetik|dipukul;ditiup#sasando
Rebab dan biola dimainkan dengan cara …|digesek|ditiup;dipukul`)],
[1,'Ditiup atau dipukul?','Blown or hit?',sort('Bagaimana cara memainkannya?','Ditiup','Dipukul','suling;terompet;saluang;serunai;seruling','gong;gendang;kolintang;bonang;rebana')],
[1,'Asal alat musik','Where instruments come from',origin(ALAT,'Alat musik',0)],
[2,'Alat musik mana?','Which instrument?',origin(ALAT,'Alat musik',1)],
[2,'Irama atau melodi?','Rhythm or melody?',sort('Alat musik melodis bisa memainkan nada lagu. Alat musik ritmis mengatur irama.','Melodis','Ritmis','suling;gitar;piano;angklung;kolintang','gendang;rebana;tamborin;simbal;marakas')]]);
// ---- Dances and songs ----
export const tari=maker('tari',[
[0,'Gerak tubuh','Moving the body',bank(`Bagian tubuh untuk bertepuk adalah …|tangan|kaki;telinga#clap
Bagian tubuh untuk melompat adalah …|kaki|hidung;tangan#foot
Menari biasanya diiringi …|musik|hujan;makanan#dance
Gerakan pelan dan lembut cocok untuk meniru …|daun yang jatuh|kuda yang berlari;petir
Gerakan cepat dan kuat cocok untuk meniru …|kuda yang berlari|siput;daun yang jatuh
Sebelum menari, sebaiknya kita …|pemanasan|tidur;makan sangat kenyang`)],
[0,'Lagu dan asalnya, bagian 1','Songs, part 1',origin(LAGU.slice(0,8),'Lagu',0)],
[1,'Tari dan asalnya','Dances and places',origin(TARI,'Tari',0)],
[1,'Lagu dan asalnya, bagian 2','Songs, part 2',origin(LAGU.slice(6),'Lagu',0)],
[1,'Tentang tari','About dances',bank(`Tari Kecak diiringi suara penari yang berbunyi …|cak cak cak|do re mi;tik tok
Tari Saman terkenal karena tepukan tangan yang …|kompak dan cepat|sangat pelan;tidak teratur
Penari Tari Piring membawa …|piring|payung;bola#plate
Reog Ponorogo memakai topeng besar dengan bulu …|merak|ayam;angsa
Tari Pendet menggambarkan …|penyambutan tamu|perang;memasak
Tari yang dilakukan banyak orang disebut tari …|kelompok|tunggal;diam`)],
[2,'Tari mana?','Which dance?',origin(TARI,'Tari',1)],
[2,'Lagu mana?','Which song?',origin(LAGU,'Lagu',1)],
[2,'Pola lantai','Floor patterns',bank(`Garis yang dilalui penari di lantai disebut …|pola lantai|garis pantai;peta
Penari Saman duduk berjajar membentuk pola …|garis lurus|lingkaran;segitiga
Penari Kecak duduk membentuk pola …|lingkaran|garis lurus;zigzag
Riasan dan kostum membantu penonton …|mengenal tokohnya|tertidur;menghitung kursi
Tinggi rendahnya gerakan disebut …|level|tempo;lirik
Orang yang menciptakan gerak tari disebut …|koreografer|dirigen;pelukis`)]]);
// ---- Houses, clothes and batik ----
const HOME=['gadang','joglo','honai','tongkonan'],HN={gadang:'Rumah Gadang',joglo:'Joglo',honai:'Honai',tongkonan:'Tongkonan'};
const BAT=['kawung','parang','megamendung'],BN={kawung:'kawung',parang:'parang',megamendung:'mega mendung'};
const show2=(l,N,a_)=>()=>[...l.map(k=>({t:'teach',text:N[k],art:svg(P[k]),say:[N[k]]})),...mix(l.concat(l).map((k,i)=>i<l.length?q(svg(P[k])+ask(a_),a_,N[k],l.filter(x=>x!==k).map(x=>N[x])):q(text(cap(N[k])),`Mana ${N[k]}?`,svg(P[k]),l.filter(x=>x!==k).map(x=>svg(P[x])),{after:N[k]})))];
export const adat=maker('adat',[
[0,'Rumah adat','Traditional houses',show2(HOME,HN,'Rumah apa ini?')],
[0,'Motif batik','Batik patterns',show2(BAT,BN,'Motif batik apa ini?')],
[1,'Asal rumah adat','Where the houses are',origin(RUMAH,'Rumah adat',0)],
[1,'Tentang rumah adat','About the houses',bank(`Atap Rumah Gadang berbentuk seperti …|tanduk kerbau|bulan;payung#gadang
Atap Honai dibuat rendah supaya di dalam tetap …|hangat|dingin;basah#honai
Rumah panggung punya tiang tinggi supaya aman dari …|banjir dan hewan liar|matahari;musik#panggung
Tongkonan adalah rumah adat suku …|Toraja|Sunda;Asmat#tongkonan
Joglo punya ruang depan yang terbuka untuk menerima tamu, disebut …|pendapa|dapur;loteng#joglo
Atap Honai dibuat dari …|jerami atau ilalang|kaca;besi#honai`)],
[1,'Membuat batik','Making batik',order('Langkah pertama di bawah',['Gambar pola;Tutup dengan malam;Celup warna;Hilangkan malam','Siapkan kain;Gambar pola;Tutup dengan malam;Celup warna'],2)],
[2,'Tentang batik','About batik',bank(`Alat untuk menorehkan malam disebut …|canting|kuas;gunting
Lilin yang dipakai untuk membatik disebut …|malam|siang;lem
Motif mega mendung berasal dari …|Cirebon|Papua;Medan#megamendung
Mega mendung menggambarkan …|awan|ikan;gunung api#megamendung
Motif kawung menyerupai buah …|aren|durian;apel#kawung
Hari Batik Nasional adalah tanggal …|2 Oktober|17 Agustus;1 Juni`)],
[2,'Pakaian adat','Traditional clothes',bank(`Kebaya banyak dipakai perempuan di pulau …|Jawa|Papua;Kalimantan
Baju bodo berasal dari …|Sulawesi Selatan|Aceh;Bali
Kain ulos berasal dari …|Sumatera Utara|Bali;Papua
Kain songket terkenal dari …|Palembang|Jayapura;Kupang
Penutup kepala laki-laki Bali disebut …|udeng|peci;helm
Penutup kepala dari kain batik di Jawa disebut …|blangkon|udeng;topi pesta`)],
[2,'Rumah adat mana?','Which house?',origin(RUMAH,'Rumah adat',1)]]);
