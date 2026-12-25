// Fikih and PAI (Pendidikan Agama Islam), always in Indonesian. The lessons follow the children's books for Kelas 1: seven lessons in Fikih, and faith, dhikr and the story of Adam in PAI.
// Both subjects stay hidden from the children until a grown-up has read them and shows them (see `wait` in lessons.js and turn.js).
// Prayers in Arabic stand between two invisible marks. sound.js never reads those aloud, because a computer voice may say a prayer wrongly. The child reads them with a grown-up.
// Add skills at the END of a topic, because k is made from the place in the list.
import{P,svg}from'./art.js';
import{mix}from'./quiz.js';
import{R,some,any,cap,text,ask,q,uniq,maker,bank,two,sort,order}from'./civic.js';
const D=s=>'\u2061'+s+'\u2062';
// ---- Pictures drawn for these subjects ----
const drop=(x,y,s=1)=>`<path d="M0-9C5-2 7 1 7 5A7 7 0 01-7 5C-7 1-5-2 0-9z" transform="translate(${x} ${y}) scale(${s})" fill="#2f9be0" stroke="#fff" stroke-width="1.500"/>`,wet=drop(80,16,1.300)+drop(92,36)+drop(66,12,.9),dust=[[78,14],[88,24],[70,24],[92,40],[80,34],[62,12]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="4.500" fill="#c08a4a" stroke="#fff" stroke-width="1"/>`).join('');
const on=(k,more)=>`<g transform="translate(4 14) scale(.82)">${P[k]}</g>${more}`;
const face=(skin,hair,more='')=>`<circle cx="22" cy="56" r="8" fill="#e9b184"/><circle cx="78" cy="56" r="8" fill="#e9b184"/><circle cx="50" cy="54" r="30" fill="${skin}"/><path d="M18 50C16 20 34 14 50 14s34 6 32 36C74 40 66 34 50 34S26 40 18 50z" fill="${hair}"/><circle cx="39" cy="56" r="3.500" fill="#23303a"/><circle cx="61" cy="56" r="3.500" fill="#23303a"/><path d="M40 68q10 8 20 0" fill="none" stroke="#23303a" stroke-width="3" stroke-linecap="round"/>${more}`;
Object.assign(P,{
wNiat:face('#f2c59b','#3a2a1e','<path d="M50 98C34 88 34 76 42 76c4 0 7 3 8 6 1-3 4-6 8-6 8 0 8 12-8 22z" fill="#e8452c" stroke="#fff" stroke-width="2"/>'),
wTelapak:on('hand',wet),wKumur:on('mouth',wet),wHidung:on('nose',wet),wMuka:face('#8fd0f5','#3a2a1e',drop(84,20,1.100)+drop(16,22,.9)),wSiku:on('arm',wet),wKepala:face('#f2c59b','#4aa8e0',drop(50,12,1.100)+drop(28,18,.8)),wTelinga:on('earpic',wet),wKaki:on('foot',wet),
tDebu:'<path d="M6 84q22-30 44-30t44 30z" fill="#c08a4a"/><path d="M6 84h88v6H6z" fill="#96652f"/><g transform="translate(24 2) scale(.52)">'+P.hand+'</g>',
tTiup:on('hand','<path d="M56 18h26q8 0 8-7t-7-5M50 30h40q8 0 7 8" fill="none" stroke="#8aa9b8" stroke-width="4" stroke-linecap="round"/>'),
tMuka:face('#dcae76','#3a2a1e',dust),tTangan:on('arm',dust),
kakbah:'<path d="M18 26l32-12 32 12v54L50 92 18 80z" fill="#22262b"/><path d="M50 40v52" stroke="#3b4148" stroke-width="2"/><path d="M18 26l32 13 32-13" fill="none" stroke="#3b4148" stroke-width="2"/><path d="M18 40l32 13 32-13v8L50 61 18 48z" fill="#f2b61f"/><path d="M62 66l10-4v18l-10 4z" fill="#f2b61f"/>',
beras:'<path d="M26 34q-12 30-6 50 30 10 60 0 6-20-6-50z" fill="#e4c793"/><path d="M26 34q24-12 48 0-24 10-48 0z" fill="#fff"/><path d="M30 20q20 10 40 0l4 14q-24-10-48 0z" fill="#c9a566"/>'+[[36,56],[48,62],[60,54],[44,72],[62,70]].map(([x,y])=>`<ellipse cx="${x}" cy="${y}" rx="4" ry="2" fill="#fff" transform="rotate(-30 ${x} ${y})"/>`).join(''),
quran:'<path d="M50 28Q30 16 8 24v50q22-8 42 4 20-12 42-4V24Q70 16 50 28z" fill="#fff" stroke="#1f7a4a" stroke-width="5" stroke-linejoin="round"/><path d="M50 28v50M18 38q12-3 24 3M18 50q12-3 24 3M18 62q12-3 24 3M82 38q-12-3-24 3M82 50q-12-3-24 3M82 62q-12-3-24 3" fill="none" stroke="#1f7a4a" stroke-width="3" stroke-linecap="round"/>',
tasbih:'<g fill="#1f7a4a">'+Array.from({length:18},(_,i)=>{const r=i*20/57.3;return`<circle cx="${(50+32*Math.sin(r)).toFixed(1)}" cy="${(42-32*Math.cos(r)).toFixed(1)}" r="5.500"/>`}).join('')+'</g><path d="M50 78v8" stroke="#1f7a4a" stroke-width="4"/><circle cx="50" cy="82" r="5" fill="#f2b61f"/><path d="M46 86h8l3 12H43z" fill="#f2b61f"/>'});
// ---- Ways to teach and ask ----
const list=s=>s.trim().split('\n').map(x=>{const[n,p,i]=x.split('|');return{n,p,i}});
export const note=(t,...l)=>({t:'teach',text:t,art:`<div class="lv">${l.map(x=>`<p>${x}</p>`).join('')}</div>`,say:[t+'.',...l.map(x=>x.replace(/<[^>]*>/g,''))]});
const card=x=>({t:'teach',text:x.i||x.n,art:x.p?svg(P[x.p]):'',say:[x.i||x.n]});
const cards=l=>l.map(card);
export const after=(first,f)=>()=>[...first,...f()];
const others=(l,x,n)=>some(l.filter(y=>y.n!==x.n&&y.p!==x.p),n);
const name=(l,a='Apa ini?')=>x=>q(svg(P[x.p])+ask(a),a,x.n,others(l,x,2).map(y=>y.n));
const pic=l=>x=>q(text(x.n)+ask('Mana gambarnya?'),`${x.n}. Mana gambarnya?`,svg(P[x.p]),others(l,x,3).map(y=>svg(P[y.p])),{after:x.n});
// Learn three, answer those, learn the next three, then everything together.
const steps=(l,a)=>()=>{const out=[];for(let i=0;i<l.length;i+=3){const s=l.slice(i,i+3);out.push(...cards(s),...mix(s).map(x=>any([name(l,a),pic(l)])(x)))}return[...out,...some(l,3).map(name(l,a))]};
// A few neighbours from a longer order. The first one goes at the bottom of the tower.
const row=(rule,l,n)=>()=>[0,1,2].map(()=>{const i=R(0,l.length-n),s=l.slice(i,i+n);return{t:'tower',L:'id:',rule,say:rule,miss:'Urutan',seq:s,keys:mix(s)}});
const next=(l,what)=>()=>uniq(6,()=>{const i=R(0,l.length-2),x=l[i];return q((x.p?svg(P[x.p]):'')+text(x.n)+ask(what),`${x.n}. ${what}`,l[i+1].n,others(l,l[i+1],3).filter(y=>y.n!==x.n).slice(0,2).map(y=>y.n))});
const pairs=l=>()=>[0,1].map(()=>{const s=some(l,4);return{t:'join',L:'id:',pairs:s,left:mix(s.map(x=>x[0])),right:mix(s.map(x=>x[1]))}});
const split=s=>s.trim().split('\n').map(x=>x.split('|'));
// A prayer: Arabic, how it is read, and what it means.
const doa=(t,ar,lat,mean)=>({t:'teach',text:t,art:`<b class="arw">${D(ar)}</b><span class="lat">${lat}</span><p class="mn">${mean}</p>`,say:[`${t}. Bacalah bersama ayah, ibu, atau guru.`,`Artinya: ${mean}`]});
const build=(rule,parts)=>({t:'phrase',L:'id:',rtl:1,rule,say:rule,after:D(parts.join(' ')),miss:'Coba lihat lagi',seq:parts.map(D),keys:mix(parts.map(D))});
const meaning=(l,n=2)=>()=>l.map(([ar,,m])=>q(`<b class="arw">${D(ar)}</b>`+ask('Apa artinya?'),'Apa artinya?',m,some(l.filter(x=>x[2]!==m),n).map(x=>x[2])));
// ==== FIKIH ====
// ---- 1. Rukun Islam ----
const RI=list(`Syahadat|raise|Yang pertama: membaca dua kalimat syahadat
Salat|mosque|Yang kedua: mengerjakan salat lima waktu
Zakat|beras|Yang ketiga: membayar zakat
Puasa|moon|Yang keempat: berpuasa di bulan Ramadan
Haji|kakbah|Yang kelima: berhaji ke Makkah bagi yang mampu`),WAKTU=list(`Subuh|sunrise|Salat Subuh, sebelum matahari terbit. Dua rakaat
Zuhur|sun|Salat Zuhur, di siang hari. Empat rakaat
Asar|sunny|Salat Asar, di sore hari. Empat rakaat
Magrib|cloud|Salat Magrib, sesudah matahari terbenam. Tiga rakaat
Isya|moon|Salat Isya, di malam hari. Empat rakaat`);
const nth=['pertama','kedua','ketiga','keempat','kelima','keenam'];
const which=(l,what)=>()=>mix(l.map((x,i)=>q((x.p?svg(P[x.p]):'')+text(x.n)+ask(`${what} ke berapa?`),`${x.n}. ${what} ke berapa?`,nth[i],some(nth.slice(0,l.length).filter(y=>y!==nth[i]),2))));
export const rislam=maker('fkr',[
[0,'Kenali lima rukun Islam','Meet the five pillars',steps(RI,'Rukun Islam apa ini?')],
[0,'Rukun Islam ke berapa?','Which number?',after(cards(RI),which(RI,'Rukun Islam'))],
[0,'Urutkan rukun Islam','Put them in order',row('Yang pertama di paling bawah',RI.map(x=>x.n),4)],
[0,'Lima waktu salat','Five prayer times',after(cards(WAKTU),()=>[...next(WAKTU,'Salat apa sesudahnya?')(),...some(WAKTU,2).map(x=>q(text(x.i.split('. ')[0].replace(`Salat ${x.n}, `,'Salat '))+ask('Salat apa?'),x.i.split('. ')[0].replace(`Salat ${x.n}, `,'Salat ')+'. Salat apa?',x.n,others(WAKTU,x,2).map(y=>y.n)))])],
[0,'Rukun Islam di sekitarku','The pillars around me',bank(`Ayah pergi ke masjid saat azan Magrib. Ayah akan …|salat|berhaji;membayar zakat#mosque
Ibu memberi beras kepada amil sebelum Idulfitri. Ibu membayar …|zakat|puasa;haji#beras
Kakek pergi ke Makkah dan mengelilingi Kakbah. Kakek sedang …|berhaji|berpuasa;membayar zakat#kakbah
Hasan tidak makan dan minum dari subuh sampai magrib. Hasan sedang …|berpuasa|berzakat;berhaji#moon
Rukun Islam ada berapa?|lima|empat;enam
Rukun Islam yang pertama adalah …|syahadat|salat;zakat
Rukun Islam yang terakhir adalah …|haji|puasa;salat#kakbah
Salat wajib dikerjakan berapa kali sehari?|lima|tiga;tujuh#mosque
Bulan untuk berpuasa wajib adalah …|Ramadan|Syawal;Muharam#moon`)],
[1,'Berapa rakaat?','How many rakaat?',after([note('Jumlah rakaat','Subuh: 2 rakaat','Zuhur: 4 rakaat','Asar: 4 rakaat','Magrib: 3 rakaat','Isya: 4 rakaat')],()=>[...[['Subuh',2],['Zuhur',4],['Asar',4],['Magrib',3],['Isya',4]].map(([a,n])=>q(text('Salat '+a)+ask('Berapa rakaat?'),`Salat ${a}. Berapa rakaat?`,n,[2,3,4,5].filter(x=>x!==n))),q(text('Semua salat wajib dalam sehari')+ask('Berapa rakaat?'),'Semua salat wajib dalam sehari. Berapa rakaat?',17,[15,20,12])])],
[1,'Puasa Ramadan','Fasting in Ramadan',bank(`Makan sebelum subuh untuk berpuasa disebut …|sahur|berbuka;tarawih#bread
Puasa berakhir setiap hari saat …|magrib|zuhur;isya#cloud
Makan setelah azan Magrib disebut …|berbuka|sahur;kenduri
Salat sunah di malam Ramadan disebut salat …|Tarawih|Duha;Jenazah#mosque
Kamu makan karena lupa sedang puasa. Lalu kamu …|berhenti makan dan terus berpuasa|makan sampai kenyang;membatalkan puasa
Orang yang sakit boleh tidak berpuasa, lalu …|menggantinya di hari lain|lupa saja;puasa malam hari#sick
Hari raya setelah Ramadan adalah …|Idulfitri|Iduladha;Maulid Nabi
Orang yang berpuasa juga menjaga …|perkataannya|mainannya;tidurnya`)],
[1,'Zakat dan sedekah','Zakat and charity',bank(`Zakat yang dibayar di bulan Ramadan sebelum salat Idulfitri disebut …|zakat fitrah|zakat tahunan;infak
Zakat fitrah dibayar dengan …|makanan pokok, misalnya beras|mainan;baju bekas#beras
Zakat fitrah untuk satu orang kira-kira berapa beras?|2,5 kilogram|25 kilogram;1 gram#beras
Petugas yang mengurus zakat disebut …|amil|muazin;imam
Orang yang sangat kekurangan dan berhak menerima zakat disebut …|fakir|amil;kaya
Memberi dengan sukarela kapan saja disebut …|sedekah|zakat fitrah;utang#gift
Zakat mengajarkan kita untuk …|berbagi|menyimpan semuanya;pamer
Yang wajib membayar zakat harta adalah orang yang …|hartanya sudah mencapai batas tertentu|masih bayi;tidak punya apa-apa`)],
[2,'Ibadah haji','The hajj',after(cards(list(`Ihram|shirt|Ihram: berniat haji dan memakai pakaian ihram
Wukuf|sun|Wukuf: berdiam di Arafah pada tanggal 9 Zulhijah
Tawaf|kakbah|Tawaf: mengelilingi Kakbah tujuh kali
Sai|walk|Sai: berjalan dari Safa ke Marwah tujuh kali
Tahalul|scissors|Tahalul: memotong rambut`)),bank(`Mengelilingi Kakbah tujuh kali disebut …|tawaf|sai;wukuf#kakbah
Berjalan antara Safa dan Marwah disebut …|sai|tawaf;tahalul#walk
Berdiam di Arafah tanggal 9 Zulhijah disebut …|wukuf|sai;tawaf#sun
Memotong rambut dalam ibadah haji disebut …|tahalul|ihram;wukuf#scissors
Kakbah ada di kota …|Makkah|Madinah;Jeddah#kakbah
Haji wajib bagi muslim yang …|mampu|masih bayi;tidak mau
Tawaf dikerjakan berapa kali putaran?|tujuh|tiga;lima
Hari raya di musim haji adalah …|Iduladha|Idulfitri;Tahun Baru Hijriah`))],
[2,'Mana wajib, mana sunah?','Must or good to do?',sort('Ini wajib atau sunah?','wajib','sunah','salat lima waktu;puasa Ramadan;zakat fitrah;haji bagi yang mampu;salat Subuh','salat Duha;salat Tarawih;puasa Senin dan Kamis;sedekah;salat Witir')],
[2,'Hafalan rukun Islam','All about the pillars',bank(`Rukun Islam ketiga adalah …|membayar zakat|berpuasa;berhaji#beras
Rukun Islam keempat adalah …|berpuasa di bulan Ramadan|membayar zakat;salat#moon
Rukun Islam kedua adalah …|salat lima waktu|syahadat;puasa#mosque
Rukun artinya …|bagian yang harus dikerjakan|bagian yang boleh ditinggalkan;nama hari
Delapan golongan yang berhak menerima zakat disebut …|asnaf|sahabat;jemaah
Salat yang tidak boleh diringkas menjadi dua rakaat saat bepergian jauh adalah …|Magrib|Zuhur;Isya
Menggabungkan dua waktu salat saat bepergian disebut …|jamak|qasar;qada
Mengganti puasa di hari lain disebut …|qada|jamak;witir`)]]);
// ---- 2. Kalimat syahadat ----
const S1=['أَشْهَدُ','أَنْ لَا إِلٰهَ','إِلَّا اللّٰهُ'],S2=['وَأَشْهَدُ','أَنَّ مُحَمَّدًا','رَسُوْلُ اللّٰهِ'];
const SY=[[S1.join(' '),'Asyhadu an lā ilāha illallāh','Aku bersaksi bahwa tidak ada Tuhan selain Allah'],[S2.join(' '),'Wa asyhadu anna Muḥammadar rasūlullāh','dan aku bersaksi bahwa Nabi Muhammad utusan Allah']],syah=[doa('Syahadat yang pertama',...SY[0]),doa('Syahadat yang kedua',...SY[1])];
export const syahadat=maker('fks',[
[0,'Dua kalimat syahadat','The two sentences',after(syah,()=>[...SY.flatMap(([a,,m],i)=>[q(`<b class="arw">${D(a)}</b>`+ask('Syahadat yang ke berapa?'),'Syahadat yang ke berapa?',nth[i],[nth[1-i]]),q(`<b class="arw">${D(a)}</b>`+ask('Apa artinya?'),'Apa artinya?',m,[SY[1-i][2]])]),...SY.map(([a,,m],i)=>q(text(cap(m))+ask('Mana bacaannya?'),`${m}. Mana bacaannya?`,D(a),[D(SY[1-i][0])]))])],
[0,'Susun syahadat','Build the sentences',after(syah,()=>[build('Susun syahadat yang pertama',S1),build('Susun syahadat yang kedua',S2),build('Susun syahadat yang pertama lagi',S1)])],
[0,'Arti syahadat','What it means',bank(`Kalimat syahadat ada berapa?|dua|satu;lima
Syahadat adalah rukun Islam yang …|pertama|kedua;kelima
Dalam syahadat kita bersaksi tidak ada Tuhan selain …|Allah|malaikat;nabi
Dalam syahadat kita bersaksi Nabi Muhammad adalah …|utusan Allah|malaikat;raja
Orang yang ingin masuk Islam membaca …|dua kalimat syahadat|azan;doa makan
Dua kalimat syahadat disebut juga …|syahadatain|basmalah;hamdalah
Kita membaca syahadat dengan …|yakin di dalam hati|bercanda;terburu-buru`)],
[0,'Kapan kita membacanya?','When do we say it?',two('Apakah di sini ada bacaan syahadat?','Ada','Tidak ada','Duduk tasyahud dalam salat;Azan;Ikamah;Doa sesudah wudu;Saat masuk Islam','Doa sebelum makan;Doa sebelum tidur;Salam kepada teman;Menghitung satu sampai sepuluh')],
[1,'Kata demi kata','Word by word',after([note('Arti setiap bagian',`<b class="ar">${D('أَشْهَدُ')}</b> aku bersaksi`,`<b class="ar">${D('لَا إِلٰهَ')}</b> tidak ada Tuhan`,`<b class="ar">${D('إِلَّا اللّٰهُ')}</b> selain Allah`,`<b class="ar">${D('رَسُوْلُ اللّٰهِ')}</b> utusan Allah`)],pairs([['أَشْهَدُ','aku bersaksi'],['لَا إِلٰهَ','tidak ada Tuhan'],['إِلَّا اللّٰهُ','selain Allah'],['رَسُوْلُ اللّٰهِ','utusan Allah']].map(([a,b])=>[D(a),b])))],
[1,'Mengamalkan syahadat','Living by it',bank(`Karena percaya kepada Allah, kita berdoa hanya kepada …|Allah|patung;pohon besar
Karena percaya Nabi Muhammad utusan Allah, kita …|meneladani akhlaknya|melupakan ajarannya;menggambar wajahnya
Nabi Muhammad selalu berkata …|jujur|bohong;kasar
Menyekutukan Allah disebut …|syirik|syukur;sabar
Mengesakan Allah disebut …|tauhid|takabur;tamasya
Syahadat tauhid adalah kesaksian tentang …|Allah|Nabi Muhammad;malaikat
Syahadat rasul adalah kesaksian tentang …|Nabi Muhammad|Allah;kitab`)],
[1,'Yang sesuai dengan syahadat','Does it fit?',sort('Sesuai dengan syahadat atau tidak?','sesuai','tidak sesuai','berdoa kepada Allah;rajin salat;membaca Al-Quran;meneladani Nabi;bersyukur','meminta kepada pohon;percaya ramalan;menyembah patung;meninggalkan salat')],
[2,'Lengkapi syahadat','Fill the gap',after(syah,()=>[...S1.map((w,i)=>q(`<b class="arw">${S1.map((x,j)=>j===i?'…':D(x)).join(' ')}</b>`+ask('Mana yang hilang?'),'Mana yang hilang?',D(w),some([...S1,...S2].filter(x=>x!==w),2).map(D))),...S2.map((w,i)=>q(`<b class="arw">${S2.map((x,j)=>j===i?'…':D(x)).join(' ')}</b>`+ask('Mana yang hilang?'),'Mana yang hilang?',D(w),some([...S1,...S2].filter(x=>x!==w&&!(i===0&&x===S1[0])),2).map(D)))])],
[2,'Susun keduanya','Build both',after(syah,()=>[build('Susun syahadat yang pertama',S1),build('Susun syahadat yang kedua',S2),build('Susun kedua syahadat',[S1.join(' '),S2.join(' ')])])]]);
// ---- 3. Bersuci ----
const AIR=list(`Air hujan|rainy
Air sungai|river
Air laut|beach
Air sumur|bucket
Air dari es atau salju|snow`);
export const bersuci=maker('fkb',[
[0,'Bersih dan suci','Clean and pure',after([note('Bersuci','Bersuci adalah membersihkan diri dari <b>hadas</b> dan <b>najis</b>.','Sebelum salat, badan, pakaian, dan tempat harus suci.')],bank(`Sebelum salat, badan kita harus …|suci|basah kuyup;kotor#mosque
Bersuci adalah membersihkan diri dari hadas dan …|najis|mainan;buku
Alat utama untuk bersuci adalah …|air|minyak;sabun saja#water
Yang harus suci saat salat adalah badan, pakaian, dan …|tempat salat|tas sekolah;sepeda#mosque
Pakaian yang terkena najis harus …|dicuci dulu|dipakai salat;disimpan#shirt
Allah menyukai orang yang …|menjaga kebersihan|membuang sampah sembarangan;malas mandi#sparkles`))],
[0,'Air untuk bersuci','Water for cleaning',after(cards(AIR.map(x=>({...x,i:`${x.n} suci dan menyucikan`}))),two('Bolehkah dipakai untuk bersuci?','Boleh','Tidak boleh','Air hujan;Air sungai yang bersih;Air laut;Air sumur;Embun','Air teh;Air kopi;Air susu;Air yang kotor dan bau;Jus jeruk'))],
[0,'Suci atau najis?','Pure or najis?',after([note('Najis','Najis adalah kotoran yang membuat salat tidak sah.','Contohnya air kencing, kotoran, darah, dan bangkai.')],sort('Ini suci atau najis?','suci','najis','air hujan;pasir bersih;air mata;keringat;baju bersih;ikan','air kencing;kotoran ayam;darah;bangkai tikus;nanah'))],
[0,'Apa yang kamu lakukan?','What do you do?',bank(`Celana adik terkena kencing. Celana itu harus …|dicuci|dijemur saja;dilipat#baby
Kakimu menginjak kotoran ayam. Kamu …|membasuhnya sampai bersih|langsung salat;membiarkannya#chicken
Lantai tempat salat terkena najis. Kamu …|membersihkannya dengan air|menutupnya dengan koran;pindah tanpa bilang
Kamu baru buang air kecil dan mau salat. Kamu …|beristinja lalu berwudu|langsung salat;memakai minyak wangi#toilet
Kamu kentut saat akan salat. Kamu …|berwudu lagi|tetap salat;mandi besar`)],
[1,'Hadas kecil dan hadas besar','Small and big hadas',after([note('Hadas','Hadas adalah keadaan tidak suci pada diri kita.','<b>Hadas kecil</b> dihilangkan dengan wudu.','<b>Hadas besar</b> dihilangkan dengan mandi wajib.')],bank(`Hadas kecil dihilangkan dengan …|wudu|mandi wajib;tidur#wTelapak
Hadas besar dihilangkan dengan …|mandi wajib|cuci tangan;kumur#shower
Buang air kecil menyebabkan hadas …|kecil|besar;sedang#toilet
Kentut menyebabkan hadas …|kecil|besar;ganda
Kalau tidak ada air, wudu diganti dengan …|tayamum|minum;istinja#tDebu
Orang yang berhadas tidak boleh …|salat|makan;belajar#mosque
Mandi wajib harus mengenai …|seluruh badan|kepala saja;kaki saja#shower`))],
[1,'Hadas atau najis?','Hadas or najis?',after([note('Bedanya','<b>Najis</b> adalah kotorannya. Najis dibasuh dari badan, baju, atau tempat.','<b>Hadas</b> adalah keadaan diri kita. Hadas hilang dengan wudu, mandi wajib, atau tayamum.')],sort('Ini najis, atau penyebab hadas?','najis','penyebab hadas','darah di baju;kotoran di sepatu;air kencing di lantai;bangkai cicak','kentut;tidur nyenyak;pingsan;hilang akal'))],
[1,'Mencuci sampai suci','Wash until pure',after([note('Najis biasa','Buang dulu kotorannya.','Lalu alirkan air sampai <b>warna</b>, <b>bau</b>, dan <b>rasanya</b> hilang.')],order('Yang pertama di paling bawah',['Buang kotorannya;Siram dengan air;Gosok;Bilas lagi;Jemur'],1))],
[2,'Tiga macam najis','Three kinds of najis',after([note('Tiga macam najis','<b>Mukhaffafah</b>, najis ringan: kencing bayi laki-laki yang baru minum ASI. Cukup dipercik air.','<b>Mutawassitah</b>, najis sedang: darah, kencing, kotoran, bangkai. Dibasuh sampai hilang warna, bau, dan rasanya.','<b>Mugallazah</b>, najis berat: anjing dan babi. Dibasuh tujuh kali, salah satunya dengan tanah.')],bank(`Najis ringan disebut …|mukhaffafah|mugallazah;mutawassitah
Najis sedang disebut …|mutawassitah|mukhaffafah;mugallazah
Najis berat disebut …|mugallazah|mukhaffafah;mutawassitah
Najis mugallazah dibasuh berapa kali?|tujuh|tiga;satu
Salah satu basuhan najis mugallazah memakai …|tanah|sabun wangi;minyak#tDebu
Kencing bayi laki-laki yang baru minum ASI disucikan dengan …|dipercik air|dibasuh tujuh kali;dijemur#baby
Darah termasuk najis …|mutawassitah|mukhaffafah;mugallazah`))],
[2,'Pasangkan najisnya','Match the najis',pairs([['kencing bayi laki-laki, hanya ASI','dipercik air'],['air liur anjing','dibasuh 7 kali, sekali dengan tanah'],['darah','dibasuh sampai hilang warna dan baunya'],['hadas besar','mandi wajib']])]]);
// ---- 4. Istinja ----
const WC=list(`Baca doa masuk|quiet|Baca doa sebelum masuk kamar kecil
Masuk dengan kaki kiri|door|Masuk dengan kaki kiri
Buang air di tempatnya|toilet|Buang air di tempatnya, dan pintunya ditutup
Bersihkan dengan air|water|Bersihkan dengan air dan tangan kiri sampai bersih
Siram toiletnya|bucket|Siram toiletnya sampai bersih
Keluar dengan kaki kanan|walk|Keluar dengan kaki kanan, lalu baca doa
Cuci tangan|soap|Cuci tangan dengan sabun`);
const MASUK=doa('Doa masuk kamar kecil','اَللّٰهُمَّ إِنِّيْ أَعُوْذُ بِكَ مِنَ الْخُبُثِ وَالْخَبَائِثِ','Allāhumma innī a‘ūżu bika minal khubuṡi wal khabā’iṡ','Ya Allah, aku berlindung kepada-Mu dari gangguan setan'),KELUAR=doa('Doa keluar kamar kecil','غُفْرَانَكَ','Gufrānaka','Aku memohon ampunan-Mu');
export const istinja=maker('fki',[
[0,'Apa itu istinja?','What is istinja?',after([note('Istinja','Istinja adalah membersihkan diri sesudah buang air kecil atau buang air besar.','Istinja yang paling baik memakai <b>air</b>.')],bank(`Membersihkan diri sesudah buang air disebut …|istinja|tayamum;wudu#toilet
Istinja paling baik memakai …|air|daun kering;tangan saja#water
Sesudah istinja kita mencuci tangan dengan …|sabun|pasir pantai;minyak#soap
Kita beristinja sesudah …|buang air|makan;bermain#toilet
Hukum beristinja sesudah buang air adalah …|wajib|dilarang;tidak perlu
Kita beristinja sampai …|bersih|basah saja;lelah#sparkles`))],
[0,'Langkah ke kamar kecil','Steps in the toilet',after(cards(WC),()=>[...next(WC,'Sesudah itu apa?')(),...some(WC.filter(x=>x.p!=='quiet'),2).map(pic(WC))])],
[0,'Kiri atau kanan?','Left or right?',after(cards([WC[1],WC[5],WC[3]]),()=>mix([['Masuk kamar kecil dengan kaki …','kiri'],['Keluar dari kamar kecil dengan kaki …','kanan'],['Membersihkan diri dengan tangan …','kiri'],['Makan dengan tangan …','kanan'],['Masuk masjid dengan kaki …','kanan'],['Keluar dari masjid dengan kaki …','kiri']]).map(([a,b])=>q(text(a),a.replace('…',''),b,[b==='kiri'?'kanan':'kiri'])))],
[0,'Sopan di kamar kecil','Good manners',sort('Baik atau tidak baik?','baik','tidak baik','menutup pintu;menyiram toilet;mencuci tangan;membaca doa;memakai alas kaki','bernyanyi di toilet;mengobrol di toilet;buang air di jalan;membiarkan toilet kotor;kencing di bawah pohon')],
[1,'Alat untuk istinja','What to use',after([note('Kalau tidak ada air','Boleh memakai <b>batu</b>, atau benda lain yang padat, kering, dan suci, misalnya <b>tisu</b>.','Pakailah paling sedikit <b>tiga</b> batu, atau tiga usapan, sampai bersih.','Jangan memakai tulang, makanan, atau benda yang dihormati.')],sort('Bolehkah untuk istinja?','boleh','tidak boleh','air;batu;tisu kering;kayu kering yang halus','tulang;roti;kotoran kering;kertas bertulisan ayat;kaca'))],
[1,'Doa masuk dan keluar','Prayers for going in and out',after([MASUK,KELUAR],bank(`Doa memohon perlindungan dibaca saat …|akan masuk kamar kecil|sesudah keluar;sedang makan#door
“Gufranaka” dibaca saat …|sesudah keluar dari kamar kecil|sebelum tidur;sebelum masuk
Arti “gufranaka” adalah …|aku memohon ampunan-Mu|aku lapar;selamat pagi
Di dalam kamar kecil kita …|tidak membaca Al-Quran|membaca Al-Quran keras-keras;bernyanyi#toilet
Saat masuk kamar kecil kita memohon perlindungan dari …|setan|hujan;teman`))],
[1,'Adab buang air','Toilet manners',bank(`Di tempat terbuka, saat buang air kita tidak menghadap …|kiblat|pohon;rumah
Kita tidak buang air di jalan karena …|mengganggu orang lain|jalannya sempit;jalannya jauh
Kita tidak buang air di bawah pohon yang rindang karena …|orang berteduh di sana|pohonnya tinggi;daunnya hijau#tree
Kita tidak kencing di air yang diam karena …|airnya menjadi kotor|airnya dingin;ada ikannya#water
Saat buang air kita menutup pintu supaya …|aurat tidak terlihat|tidak kena angin;gelap#door
Benda bertulisan nama Allah saat ke toilet sebaiknya …|disimpan di luar|dibawa masuk;dibuang`)],
[2,'Aturan istinja dengan batu','Rules for stones',bank(`Istinja dengan batu paling sedikit memakai berapa batu?|tiga|satu;sepuluh#rock
Benda pengganti batu harus padat, kering, dan …|suci|manis;berwarna
Tulang tidak boleh dipakai untuk …|istinja|contoh pelajaran;mainan anjing#bone
Istinja memakai batu disebut …|istijmar|istigfar;istirahat#rock
Yang paling utama adalah memakai batu atau tisu, lalu …|air|tanah;daun#water
Kalau tiga usapan belum bersih, kita …|menambah sampai bersih|berhenti;langsung salat`)],
[2,'Urutan yang benar','The right order',row('Yang pertama di paling bawah',WC.map(x=>x.n),4)]]);
// ---- 5. Wudu. Six rukun, eight sunah and nine steps, as in the children's book ----
const WU=list(`Basmalah dan cuci tangan|wTelapak|Membaca basmalah, lalu mencuci tangan sampai pergelangan tiga kali
Berkumur|wKumur|Berkumur tiga kali
Membersihkan hidung|wHidung|Membersihkan lubang hidung tiga kali
Niat dan membasuh muka|wMuka|Berniat di dalam hati, sambil membasuh muka tiga kali
Membasuh tangan sampai siku|wSiku|Membasuh kedua tangan sampai siku tiga kali. Yang kanan dulu
Mengusap kepala|wKepala|Mengusap sebagian kepala atau rambut
Mengusap telinga|wTelinga|Mengusap kedua telinga
Membasuh kaki sampai mata kaki|wKaki|Membasuh kedua kaki sampai mata kaki tiga kali. Yang kanan dulu
Berdoa sesudah wudu|raise|Diakhiri dengan membaca doa sesudah wudu`),RW=list(`Niat|wNiat|Rukun yang pertama: niat
Membasuh muka|wMuka|Rukun yang kedua: membasuh muka
Membasuh tangan sampai siku|wSiku|Rukun yang ketiga: membasuh kedua tangan sampai siku
Mengusap sebagian kepala|wKepala|Rukun yang keempat: mengusap sebagian kepala atau rambut
Membasuh kaki sampai mata kaki|wKaki|Rukun yang kelima: membasuh kedua kaki sampai mata kaki
Tertib|check|Rukun yang keenam: tertib, artinya berurutan`),SHORT=['Cuci tangan','Berkumur','Hidung','Muka','Tangan','Kepala','Telinga','Kaki','Doa'];
const NIATW=doa('Niat wudu','نَوَيْتُ الْوُضُوْءَ لِرَفْعِ الْحَدَثِ الْأَصْغَرِ فَرْضًا لِلّٰهِ تَعَالٰى','Nawaitul wuḍū’a liraf‘il ḥadaṡil aṣgari farḍal lillāhi ta‘ālā','Aku niat wudu untuk menghilangkan hadas kecil, fardu karena Allah Taala');
const DW=[['أَشْهَدُ أَنْ لَا إِلٰهَ إِلَّا اللّٰهُ وَحْدَهُ لَا شَرِيْكَ لَهُ','Asyhadu an lā ilāha illallāhu waḥdahū lā syarīka lah','Aku bersaksi tidak ada Tuhan selain Allah Yang Esa, tidak ada sekutu bagi-Nya'],['وَأَشْهَدُ أَنَّ مُحَمَّدًا عَبْدُهُ وَرَسُوْلُهُ','Wa asyhadu anna Muḥammadan ‘abduhū wa rasūluh','Aku bersaksi Nabi Muhammad hamba dan utusan-Nya'],['اَللّٰهُمَّ اجْعَلْنِيْ مِنَ التَّوَّابِيْنَ','Allāhummaj‘alnī minat tawwābīn','Ya Allah, jadikanlah aku orang yang bertobat'],['وَاجْعَلْنِيْ مِنَ الْمُتَطَهِّرِيْنَ','Waj‘alnī minal mutaṭahhirīn','dan jadikanlah aku orang yang suci'],['وَاجْعَلْنِيْ مِنْ عِبَادِكَ الصَّالِحِيْنَ','Waj‘alnī min ‘ibādikaṣ ṣāliḥīn','dan jadikanlah aku hamba-Mu yang saleh']];
export const wudu=maker('fkw',[
[0,'Apa itu wudu?','What is wudu?',after([note('Wudu','Wudu adalah menyucikan diri dengan air.','Yang dibasuh atau diusap adalah muka, kedua tangan, kepala, dan kedua kaki.','Kita berwudu sebelum salat. Wudu diawali dengan <b>niat</b>.')],bank(`Sebelum salat kita harus …|berwudu|makan;tidur#mosque
Wudu menghilangkan …|hadas kecil|rasa lapar;kantuk saja
Wudu memakai …|air yang suci dan menyucikan|air teh;air sabun#water
Wudu diawali dengan …|niat|makan;tidur#wNiat
Salat tanpa wudu …|tidak sah|sah;lebih baik
Niat wudu ada di …|hati|kaki;tangan#wNiat`))],
[0,'Langkah wudu','Steps of wudu',steps(WU.slice(0,8),'Langkah apa ini?')],
[0,'Sesudah itu apa?','What comes next?',after(cards(WU),next(WU,'Sesudah itu apa?'))],
[0,'Urutkan wudunya','Put wudu in order',after(cards(WU.slice(0,4)),row('Yang pertama di paling bawah',SHORT,4))],
[0,'Sampai mana?','How far?',after(cards([WU[4],WU[7],WU[5]]),()=>mix([['Tangan dibasuh sampai …','siku','bahu;pergelangan','wSiku'],['Kaki dibasuh sampai …','mata kaki','lutut;jari','wKaki'],['Kepala diusap …','sebagian kepala atau rambut','sampai punggung;sampai bahu','wKepala'],['Muka dibasuh …','seluruhnya','sebelah saja;dahinya saja','wMuka'],['Yang dibasuh lebih dulu adalah yang …','kanan','kiri;bawah','wSiku'],['Cuci tangan di awal wudu sampai …','pergelangan','bahu;siku','wTelapak']]).map(([a,b,w,p])=>q(svg(P[p])+text(a),a.replace('…',''),b,w.split(';'))))],
[1,'Enam rukun wudu','Six rukun',after([...cards(RW),note('Rukun wudu','Rukun wudu ada enam. Semuanya harus dikerjakan.','Kalau satu saja ditinggalkan, wudunya tidak sah.')],()=>[...which(RW,'Rukun wudu')().slice(0,5),q(text('Rukun wudu ada berapa?'),'Rukun wudu ada berapa?','enam',['lima','delapan'])])],
[1,'Rukun atau sunah?','Rukun or sunah?',after([note('Sunah wudu','Sunah wudu boleh dikerjakan, boleh tidak. Kalau dikerjakan, wudu kita lebih sempurna.','Contohnya basmalah, mencuci telapak tangan, berkumur, membersihkan hidung, dan mengusap telinga.','Juga mendahulukan yang kanan, membasuh tiga kali, dan berdoa sesudah wudu.')],sort('Ini rukun atau sunah?','rukun','sunah','niat;membasuh muka;membasuh tangan sampai siku;mengusap kepala;membasuh kaki sampai mata kaki;tertib','membaca basmalah;berkumur;membersihkan hidung;mengusap telinga;membasuh tiga kali;berdoa sesudah wudu'))],
[1,'Dibasuh atau diusap?','Washed or wiped?',after([note('Bedanya','<b>Dibasuh</b> artinya air mengalir di kulit.','<b>Diusap</b> artinya disentuh dengan tangan yang basah.')],two('Dibasuh atau diusap?','Dibasuh','Diusap','Muka;Tangan sampai siku;Kaki sampai mata kaki;Telapak tangan','Kepala;Rambut;Telinga'))],
[1,'Apa yang membatalkan wudu?','What breaks wudu?',after([note('Wudu batal karena','Buang air kecil atau buang air besar','Kentut','Hilang akal karena tidur, pingsan, atau mabuk','Bersentuhan kulit laki-laki dan perempuan yang bukan mahram','Menyentuh kemaluan dengan telapak tangan')],two('Apakah wudunya batal?','Batal','Tidak batal','Kentut;Buang air kecil;Buang air besar;Tidur nyenyak;Pingsan','Minum air;Berbicara dengan teman;Tersenyum;Memakai baju;Membaca buku'))],
[1,'Syarat sah wudu','When wudu counts',after([note('Syarat sah wudu','Beragama Islam','Balig dan berakal sehat','Memakai air suci dan menyucikan','Tidak ada yang menghalangi air sampai ke kulit','Tidak berhadas besar')],bank(`Air untuk wudu harus suci dan …|menyucikan|manis;hangat#water
Kukumu terkena cat kuku. Sebelum wudu kamu …|membersihkannya dulu|membiarkannya;menambah catnya#hand
Tanganmu terkena lem kering. Air tidak sampai ke kulit. Kamu …|membersihkan lemnya dulu|langsung wudu;memakai sarung tangan#hand
Wudu dengan air kopi …|tidak sah|sah;lebih baik#cup
Air wudu harus mengenai …|kulit|baju;sepatu
Kamu memakai kaus kaki saat wudu. Sebaiknya …|dilepas dulu|dibasahi saja;dibiarkan#foot`))],
[2,'Niat wudu','The intention',after([NIATW],()=>[build('Susun niat wudu',['نَوَيْتُ الْوُضُوْءَ','لِرَفْعِ الْحَدَثِ الْأَصْغَرِ','فَرْضًا لِلّٰهِ تَعَالٰى']),...bank(`Niat wudu dilakukan bersamaan dengan …|membasuh muka|membasuh kaki;berdoa#wMuka
Niat wudu untuk menghilangkan hadas …|kecil|besar;ganda
Kata “nawaitu” artinya …|aku berniat|aku membasuh;aku selesai
Kita berwudu karena …|Allah|teman;hadiah`)()])],
[2,'Doa sesudah wudu','Prayer after wudu',after(DW.map(x=>doa('Doa sesudah wudu',...x)),()=>[...some(meaning(DW)(),4),build('Susun bagian akhir doanya',DW.slice(2).map(x=>x[0]))])],
[2,'Urutan rukun wudu','The rukun in order',after(cards(RW),row('Yang pertama di paling bawah',['Niat','Muka','Tangan','Kepala','Kaki'],5))]]);
// ---- 6. Tayamum. Four rukun and the steps of the children's book ----
const TA=list(`Siapkan debu yang suci|tDebu|Siapkan debu atau tanah yang bersih dan suci. Debu di dinding juga boleh
Baca basmalah|quiet|Baca basmalah
Letakkan telapak tangan di debu|tDebu|Letakkan kedua telapak tangan di debu
Tiup debunya|tTiup|Tiup debu di telapak tangan supaya tipis
Berniat|wNiat|Berniat tayamum di dalam hati
Usap muka|tMuka|Usapkan telapak tangan yang berdebu ke muka
Letakkan lagi, lalu tiup|tTiup|Letakkan lagi kedua telapak tangan di debu, lalu tiup supaya tipis
Usap tangan sampai siku|tTangan|Usap tangan kanan sampai siku, lalu tangan kiri sampai siku
Berdoa|raise|Berdoa seperti doa sesudah wudu`),TP=TA.filter((_,i)=>[0,3,4,5,7,8].includes(i)),RT=list(`Niat|wNiat|Rukun yang pertama: niat tayamum
Mengusap muka|tMuka|Rukun yang kedua: mengusap muka dengan debu
Mengusap tangan sampai siku|tTangan|Rukun yang ketiga: mengusap kedua tangan sampai siku dengan debu
Tertib|check|Rukun yang keempat: tertib, artinya berurutan`);
const NIATT=doa('Niat tayamum','نَوَيْتُ التَّيَمُّمَ لِاسْتِبَاحَةِ الصَّلَاةِ فَرْضًا لِلّٰهِ تَعَالٰى','Nawaitut tayammuma listibāḥatiṣ ṣalāti farḍal lillāhi ta‘ālā','Aku berniat tayamum untuk dapat mengerjakan salat, fardu karena Allah Taala');
export const tayamum=maker('fkt',[
[0,'Apa itu tayamum?','What is tayamum?',after([note('Tayamum','Tayamum adalah pengganti wudu.','Tayamum memakai <b>debu atau tanah yang suci</b>.','Yang diusap hanya muka dan kedua tangan sampai siku.')],bank(`Tayamum adalah pengganti …|wudu|salat;puasa
Tayamum memakai …|debu yang suci|air sabun;tepung#tDebu
Yang diusap saat tayamum adalah muka dan …|kedua tangan|kedua kaki;telinga#tMuka
Kita boleh tayamum kalau …|tidak ada air|malas berwudu;sedang bermain
Debu untuk tayamum harus …|suci|basah;berwarna merah#tDebu
Keringanan dari Allah disebut …|rukhsah|rukun;sunah`))],
[0,'Langkah tayamum','Steps of tayamum',steps(TP,'Langkah apa ini?')],
[0,'Sesudah itu apa?','What comes next?',after(cards(TA),next(TP,'Sesudah itu apa?'))],
[0,'Boleh tayamum atau tidak?','May you do tayamum?',after([note('Kapan boleh tayamum?','Tidak ada air, dan sudah dicari.','Sakit, dan tidak boleh terkena air.','Dalam perjalanan, dan tidak ada air untuk wudu.')],sort('Boleh tayamum atau harus wudu?','boleh tayamum','harus wudu','air habis, sudah dicari;sakit, tidak boleh kena air;di gurun tanpa air;di bus, tidak ada air','ada air di keran;malas kena air dingin;ada sumur di rumah;sedang asyik bermain'))],
[1,'Empat rukun tayamum','Four rukun',after(cards(RT),()=>[...which(RT,'Rukun tayamum')(),q(text('Rukun tayamum ada berapa?'),'Rukun tayamum ada berapa?','empat',['enam','dua']),...row('Yang pertama di paling bawah',['Niat','Muka','Tangan'],3)().slice(0,1)])],
[1,'Wudu atau tayamum?','Wudu or tayamum?',sort('Ini wudu atau tayamum?','wudu','tayamum','memakai air;membasuh kaki;berkumur;mengusap telinga;rukunnya enam','memakai debu;meniup telapak tangan;hanya muka dan tangan;rukunnya empat')],
[1,'Syarat tayamum','When tayamum counts',after([note('Syarat tayamum','Sudah masuk waktu salat','Sudah berusaha mencari air','Ada halangan memakai air, misalnya sakit atau dalam perjalanan','Memakai tanah atau debu yang suci')],bank(`Tayamum dilakukan sesudah …|masuk waktu salat|makan malam;tidur#clock
Sebelum tayamum kita harus berusaha …|mencari air|mencari makan;tidur dulu#water
Satu kali tayamum berlaku untuk berapa salat fardu?|satu|lima;dua
Debu yang menempel di dinding boleh dipakai kalau …|bersih dan suci|basah;berwarna putih
Orang sakit yang tidak boleh kena air boleh …|tayamum|tidak salat;salat tanpa bersuci#sick
Tayamum juga menggantikan …|mandi wajib|mencuci baju;istinja`))],
[1,'Yang membatalkan tayamum','What breaks tayamum',after([note('Tayamum batal karena','Semua yang membatalkan wudu','Ada air sebelum salat, kalau tayamumnya karena tidak ada air')],two('Apakah tayamumnya batal?','Batal','Tidak batal','Kentut;Buang air kecil;Tidur nyenyak;Menemukan air sebelum salat, padahal tadi tidak ada air','Berbicara;Tersenyum;Berjalan ke tempat salat;Memakai peci'))],
[2,'Sunah tayamum','Sunah of tayamum',after([note('Sunah tayamum','Membaca basmalah','Meniup debu di telapak tangan supaya tipis','Membaca dua kalimat syahadat sesudah selesai')],sort('Ini rukun atau sunah?','rukun','sunah','niat;mengusap muka;mengusap tangan sampai siku;tertib','membaca basmalah;meniup debu;membaca syahadat sesudahnya;mendahulukan yang kanan'))],
[2,'Niat tayamum','The intention',after([NIATT],()=>[build('Susun niat tayamum',['نَوَيْتُ التَّيَمُّمَ','لِاسْتِبَاحَةِ الصَّلَاةِ','فَرْضًا لِلّٰهِ تَعَالٰى']),...bank(`Dengan niat tayamum kita ingin dapat mengerjakan …|salat|pekerjaan rumah;olahraga
Niat tayamum dibaca di dalam …|hati|buku;kamar mandi#wNiat
Perintah tayamum ada di dalam Surah …|An-Nisa ayat 43|Al-Fatihah ayat 1;An-Nas ayat 2#quran
“Rukhsah” artinya …|keringanan|hukuman;perintah berat`)()])],
[2,'Urutan tayamum','The order',row('Yang pertama di paling bawah',['Debu yang suci','Tiup debunya','Niat','Usap muka','Usap tangan','Doa'],5)]]);
// ---- 7. Hikmah wudu dan tayamum ----
export const hikmah=maker('fkh',[
[0,'Manfaat wudu','Why wudu is good',after([note('Manfaat wudu','Badan menjadi bersih dan segar.','Kuman di tangan dan muka hilang.','Hati menjadi tenang, dan kita siap salat.')],bank(`Sesudah wudu, badan terasa …|segar|kotor;lapar#sparkles
Berkumur saat wudu membersihkan …|mulut|kaki;rambut#wKumur
Membersihkan hidung saat wudu membuang …|debu dan kotoran|rambut;suara#wHidung
Kita wudu sedikitnya untuk salat …|lima waktu|satu kali seminggu;saat Lebaran saja#mosque
Kalau sedang marah, kita dianjurkan …|berwudu|berteriak;memukul#angry
Sebelum tidur kita dianjurkan …|berwudu|makan permen;bermain gawai#sleep`))],
[0,'Hemat air','Save water',sort('Hemat atau boros?','hemat','boros','membuka keran sedikit;menutup keran sesudah wudu;membasuh secukupnya;memberi tahu kalau keran bocor','bermain air saat wudu;membiarkan keran terbuka;membasuh sepuluh kali;menyiram teman dengan air')],
[0,'Anggota wudu dan gunanya','Body parts we wash',after(cards([WU[0],WU[1],WU[7]]),()=>[...some(WU.slice(0,8),5).map(name(WU.slice(0,8),'Langkah wudu apa ini?')),...some(WU.slice(0,8),3).map(pic(WU.slice(0,8)))])],
[0,'Hasan menjaga wudu','Hasan keeps his wudu',bank(`Hasan berwudu sebelum tidur. Hasan ingin tidur dalam keadaan …|suci|lapar;basah kuyup#sleep
Wudu Hasan batal karena kentut. Hasan mau salat. Hasan …|berwudu lagi|langsung salat;pulang
Hasan melihat keran wudu terbuka. Hasan …|menutupnya|membiarkan saja;bermain air#water
Adik belum bisa wudu. Hasan …|mengajarinya dengan sabar|menertawakannya;pergi#boy
Banyak orang antre wudu. Hasan …|menunggu giliran|menyerobot;mendorong temannya
Lantai tempat wudu basah. Hasan …|berjalan pelan-pelan|berlari;meluncur`)],
[1,'Hikmah tayamum','Why tayamum is good',after([note('Hikmah tayamum','Allah memberi kemudahan. Kita tetap bisa salat walau tidak ada air.','Kita ingat bahwa manusia pertama diciptakan dari tanah.','Orang sakit tetap bisa bersuci.')],bank(`Tayamum menunjukkan bahwa agama Islam itu …|mudah|sulit;mahal
Saat tidak ada air kita tetap wajib …|salat|bermain;libur salat#mosque
Tayamum mengingatkan bahwa Nabi Adam diciptakan dari …|tanah|api;air
Karena Allah memberi kemudahan, kita harus …|bersyukur|mengeluh;malas
Orang yang sakit parah tetap salat dan bersuci dengan …|tayamum|minyak wangi;sabun#sick`))],
[1,'Hikmahnya wudu atau tayamum?','Wudu or tayamum?',sort('Ini tentang wudu atau tayamum?','wudu','tayamum','badan menjadi segar;mulut menjadi bersih;kaki menjadi bersih;kuman terbawa air','keringanan saat sakit;tetap salat di gurun;ingat asal manusia dari tanah;bersuci saat air habis')],
[1,'Keutamaan wudu','The rewards of wudu',bank(`Kalau seorang muslim berwudu dengan baik, dosa kecilnya …|gugur bersama air|bertambah;tidak berubah
Di hari kiamat, bekas wudu akan tampak …|bercahaya|gelap;basah#light
Sesudah wudu kita dianjurkan salat sunah …|dua rakaat|sepuluh rakaat;satu rakaat
Memperbarui wudu walau belum batal adalah perbuatan …|baik|sia-sia;dilarang
Orang yang selalu menjaga wudunya terbiasa hidup …|bersih|malas;boros
Wudu yang sempurna mengerjakan rukun dan …|sunahnya|makannya;mainnya`)],
[2,'Pikirkan alasannya','Think about why',bank(`Mengapa kita tidak boleh boros air saat wudu?|Air itu nikmat Allah dan dibutuhkan semua orang|Air itu dingin;Air itu berwarna
Mengapa tayamum tidak mengusap kaki?|Rukunnya hanya muka dan tangan|Kaki tidak pernah kotor;Kaki memakai sepatu
Mengapa cat kuku harus dibersihkan sebelum wudu?|Air harus sampai ke kuku|Catnya jelek;Kukunya panjang
Mengapa kita beristinja sebelum wudu?|Supaya najisnya hilang dulu|Supaya cepat;Supaya wangi
Mengapa debu tayamum ditiup dulu?|Supaya tipis|Supaya dingin;Supaya basah
Mengapa wudu harus tertib?|Karena berurutan termasuk rukun|Karena airnya sedikit;Karena takut dilihat orang`)],
[2,'Semua pelajaran Fikih','All lessons together',bank(`Rukun wudu ada …|enam|empat;lima
Rukun tayamum ada …|empat|enam;tujuh
Rukun Islam ada …|lima|enam;empat
Kalimat syahadat ada …|dua|tiga;lima
Najis berat dibasuh …|tujuh kali|tiga kali;satu kali
Batu untuk istinja paling sedikit …|tiga|satu;lima#rock
Hadas besar dihilangkan dengan …|mandi wajib|istinja;kumur#shower
Tayamum berlaku untuk berapa salat fardu?|satu|dua;lima
Masuk kamar kecil dengan kaki …|kiri|kanan;keduanya#door`)]]);
// ==== PAI ====
// ---- Rukun iman ----
const IM=list(`Iman kepada Allah|sun|Yang pertama: iman kepada Allah
Iman kepada malaikat|sparkles|Yang kedua: iman kepada malaikat Allah
Iman kepada kitab|quran|Yang ketiga: iman kepada kitab-kitab Allah
Iman kepada rasul|lantern|Yang keempat: iman kepada rasul-rasul Allah
Iman kepada hari akhir|clock|Yang kelima: iman kepada hari akhir
Iman kepada qada dan qadar|leaf|Yang keenam: iman kepada qada dan qadar, yaitu ketentuan Allah`),IMS=['Allah','Malaikat','Kitab','Rasul','Hari akhir','Qada dan qadar'];
const MAL=split(`Jibril|menyampaikan wahyu
Mikail|membagi rezeki
Israfil|meniup sangkakala
Izrail|mencabut nyawa
Munkar dan Nakir|bertanya di alam kubur
Rakib|mencatat amal baik
Atid|mencatat amal buruk
Malik|menjaga neraka
Ridwan|menjaga surga`),KIT=split(`Taurat|Nabi Musa
Zabur|Nabi Daud
Injil|Nabi Isa
Al-Quran|Nabi Muhammad`),ASMA=split(`Ar-Rahman|Maha Pengasih
Ar-Rahim|Maha Penyayang
Al-Malik|Maha Merajai
Al-Quddus|Mahasuci
As-Salam|Maha Pemberi Keselamatan
Al-Khaliq|Maha Pencipta
Al-Alim|Maha Mengetahui
As-Sami|Maha Mendengar
Al-Basir|Maha Melihat`);
const pq=(l,a,b)=>()=>mix(l).slice(0,8).map(([x,y],i)=>i%2?q(text(cap(y))+ask(a),`${y}. ${a}`,x,some(l.filter(z=>z[0]!==x),2).map(z=>z[0])):q(text(x)+ask(b),`${x}. ${b}`,y,some(l.filter(z=>z[0]!==x),2).map(z=>z[1])));
const table=(t,l)=>note(t,...l.map(([a,b])=>`<b>${a}</b>: ${b}`));
export const iman=maker('pim',[
[0,'Enam rukun iman','The six articles',after([note('Iman','Iman artinya percaya. Rukun iman ada enam.'),...cards(IM)],which(IM,'Rukun iman'))],
[0,'Urutkan rukun iman','Put them in order',after(cards(IM),row('Yang pertama di paling bawah',IMS,4))],
[0,'Tentang iman','About faith',bank(`Iman artinya …|percaya|berlari;makan
Rukun iman ada berapa?|enam|lima;tujuh
Rukun iman yang pertama adalah iman kepada …|Allah|malaikat;kitab
Pencipta langit dan bumi adalah …|Allah|manusia;malaikat#globe
Kitab suci umat Islam adalah …|Al-Quran|buku cerita;kamus#quran
Nabi terakhir adalah Nabi …|Muhammad|Adam;Musa
Orang beriman … perintah Allah.|menaati|melupakan;melanggar
Malaikat selalu … kepada Allah.|taat|membantah;malas`)],
[0,'Ciptaan siapa?','Made by Allah or by people?',sort('Ciptaan Allah atau buatan manusia?','ciptaan Allah','buatan manusia','matahari;gunung;laut;pohon;kucing;bulan','sepeda;rumah;buku;sepatu;jam;kursi')],
[0,'Rukun iman atau rukun Islam?','Faith or Islam?',sort('Rukun iman atau rukun Islam?','rukun iman','rukun Islam','percaya kepada Allah;percaya kepada malaikat;percaya kepada kitab;percaya kepada rasul;percaya kepada hari akhir','syahadat;salat;zakat;puasa Ramadan;haji')],
[1,'Malaikat dan tugasnya','Angels and their tasks',after([table('Malaikat dan tugasnya',MAL.slice(0,5)),table('Malaikat dan tugasnya',MAL.slice(5))],pq(MAL,'Siapa malaikatnya?','Apa tugasnya?'))],
[1,'Pasangkan malaikat','Match the angels',after([table('Malaikat dan tugasnya',MAL.slice(0,5)),table('Malaikat dan tugasnya',MAL.slice(5))],pairs(MAL))],
[1,'Empat kitab Allah','Four books',after([table('Kitab dan nabinya',KIT)],()=>[...pq(KIT,'Apa kitabnya?','Untuk nabi siapa?')(),...pairs(KIT)().slice(0,1)])],
[1,'Asmaulhusna','Names of Allah',after([table('Asmaulhusna, nama-nama Allah yang indah',ASMA.slice(0,5)),table('Asmaulhusna',ASMA.slice(5))],pq(ASMA,'Asmaulhusna yang mana?','Apa artinya?'))],
[2,'Nabi dan rasul','Prophets and messengers',bank(`Nabi dan rasul yang wajib kita ketahui ada …|25|5;100
Nabi yang membuat bahtera besar adalah Nabi …|Nuh|Musa;Isa#boat
Nabi yang pernah berada di perut ikan adalah Nabi …|Yunus|Yusuf;Yahya#whale
Nabi yang membangun Kakbah bersama putranya adalah Nabi …|Ibrahim|Adam;Sulaiman#kakbah
Putra Nabi Ibrahim yang ikut membangun Kakbah adalah Nabi …|Ismail|Harun;Ilyas#kakbah
Nabi yang tongkatnya membelah laut adalah Nabi …|Musa|Nuh;Zakaria#beach
Nabi yang bisa berbicara dengan hewan adalah Nabi …|Sulaiman|Isa;Luth#bird
Rasul yang sangat sabar disebut …|ulul azmi|muazin;amil
Sifat wajib rasul “sidik” artinya …|jujur|cerdas;menyampaikan
Sifat wajib rasul “amanah” artinya …|dapat dipercaya|cerdas;jujur`)],
[2,'Hari akhir dan takdir','The last day and destiny',bank(`Hari ketika seluruh alam berakhir disebut hari …|kiamat|raya;libur
Tempat balasan bagi orang yang beramal baik adalah …|surga|neraka;pasar
Saat mendapat musibah kita bersikap …|sabar|marah;putus asa#sad
Saat mendapat nikmat kita …|bersyukur|sombong;lupa#gift
Sesudah berusaha dan berdoa kita …|bertawakal kepada Allah|menyerah;menyalahkan teman
Ingin nilai bagus? Kita harus …|belajar dan berdoa|menunggu saja;menyontek#book`)]]);
// ---- Tasbih and other short dhikr ----
const ZI=[['سُبْحَانَ اللّٰهِ','Subḥānallāh','Mahasuci Allah'],['اَلْحَمْدُ لِلّٰهِ','Alḥamdulillāh','Segala puji bagi Allah'],['اَللّٰهُ أَكْبَرُ','Allāhu akbar','Allah Mahabesar'],['لَا إِلٰهَ إِلَّا اللّٰهُ','Lā ilāha illallāh','Tidak ada Tuhan selain Allah'],['أَسْتَغْفِرُ اللّٰهَ','Astagfirullāh','Aku memohon ampun kepada Allah'],['بِسْمِ اللّٰهِ','Bismillāh','Dengan nama Allah']];
const ZN=[['Tasbih','Subhanallah'],['Tahmid','Alhamdulillah'],['Takbir','Allahu akbar'],['Tahlil','La ilaha illallah'],['Istigfar','Astagfirullah'],['Basmalah','Bismillah']],zd=l=>l.map(i=>doa(ZN[i][0],...ZI[i]));
const zread=l=>()=>mix(l).map(i=>q(`<b class="arw">${D(ZI[i][0])}</b>`+ask('Bagaimana membacanya?'),'Bagaimana membacanya?',ZN[i][1],some(l.filter(x=>x!==i),2).map(x=>ZN[x][1]))),zmean=l=>()=>mix(l).map(i=>q(text(ZN[i][1])+ask('Apa artinya?'),`${ZN[i][1]}. Apa artinya?`,ZI[i][2],some(l.filter(x=>x!==i),2).map(x=>ZI[x][2])));
const WHEN=`Kamu melihat pelangi yang indah. Kamu mengucapkan …|subhanallah|innalillahi;assalamualaikum#rainbow
Kamu mendapat hadiah. Kamu mengucapkan …|alhamdulillah|astagfirullah;innalillahi#gift
Kamu akan makan. Kamu mengucapkan …|bismillah|innalillahi;astagfirullah#bread
Kamu berbuat salah. Kamu mengucapkan …|astagfirullah|alhamdulillah;bismillah#sad
Sesudah makan kamu mengucapkan …|alhamdulillah|bismillah;innalillahi#yum
Kamu bertemu teman. Kamu mengucapkan …|assalamualaikum|astagfirullah;innalillahi#wave
Kamu akan belajar. Kamu mengucapkan …|bismillah|astagfirullah;innalillahi#book
Kamu bersin. Kamu mengucapkan …|alhamdulillah|bismillah;subhanallah`;
export const tasbih=maker('pts',[
[0,'Kenali tasbih','Meet tasbih',after(zd([0,1,2]),()=>[...zread([0,1,2])(),...zmean([0,1,2])()])],
[0,'Kapan diucapkan?','When do we say it?',bank(WHEN)],
[0,'Mahasuci Allah','Glory to Allah',after(zd([0]),bank(`Tasbih adalah ucapan …|subhanallah|alhamdulillah;bismillah#tasbih
Subhanallah artinya …|Mahasuci Allah|Allah Mahabesar;terima kasih
Kita bertasbih karena mengagumi …|ciptaan Allah|mainan baru;diri sendiri#rainbow
Kita berzikir dengan suara …|lembut|berteriak;marah
Kita bisa bertasbih …|kapan saja|hari Senin saja;saat ulang tahun saja
Yang bertasbih kepada Allah adalah …|seluruh isi langit dan bumi|manusia saja;burung saja#globe`))],
[0,'Dua lagi','Two more',after(zd([3,4,5]),()=>[...zread([3,4,5])(),...zmean([3,4,5])()])],
[1,'Nama zikirnya','Names of the dhikr',after([table('Nama zikir',ZN)],()=>[...pq(ZN,'Disebut apa?','Apa bacaannya?')().slice(0,6),...pairs(ZN)().slice(0,1)])],
[1,'Zikir sesudah salat','Dhikr after prayer',bank(`Sesudah salat kita membaca tasbih berapa kali?|33 kali|3 kali;100 kali#tasbih
Sesudah salat kita membaca tahmid berapa kali?|33 kali|7 kali;50 kali#tasbih
Sesudah salat kita membaca takbir berapa kali?|33 kali|10 kali;5 kali#tasbih
33 tasbih, 33 tahmid, dan 33 takbir jumlahnya …|99|66;100
Alat untuk menghitung zikir disebut …|tasbih|jam;penggaris#tasbih
Urutan zikir sesudah salat adalah tasbih, tahmid, lalu …|takbir|salam;azan`)],
[1,'Pasangkan artinya','Match the meanings',after(zd([0,1,2,3]),pairs(ZI.map((x,i)=>[ZN[i][1],x[2]])))],
[2,'Susun kalimatnya','Build the phrases',after(zd([0,1,2]),()=>some([[ZN[0][0],['سُبْحَانَ','اللّٰهِ']],[ZN[1][0],['اَلْحَمْدُ','لِلّٰهِ']],[ZN[2][0],['اَللّٰهُ','أَكْبَرُ']],[ZN[3][0],['لَا إِلٰهَ','إِلَّا','اللّٰهُ']]],3).map(([n,p])=>build(`Susun bacaan ${n.toLowerCase()}`,p)))],
[2,'Ucapan yang tepat','The right words',bank(`${WHEN}
Kamu mendengar kabar orang meninggal. Kamu mengucapkan …|innalillahi wa inna ilaihi rajiun|alhamdulillah;bismillah
Kamu berjanji datang besok. Kamu mengucapkan …|insyaallah|innalillahi;astagfirullah
Kamu kagum pada kebaikan temanmu. Kamu mengucapkan …|masyaallah|innalillahi;astagfirullah
Temanmu bersin dan mengucapkan alhamdulillah. Kamu menjawab …|yarhamukallah|bismillah;astagfirullah`)]]);
// ---- The story of Adam. No picture ever shows a prophet or an angel ----
const AD=['Allah menciptakan Nabi Adam dari tanah.','Allah mengajari Nabi Adam nama-nama benda.','Allah menyuruh malaikat dan Iblis bersujud kepada Nabi Adam. Malaikat menaatinya.','Iblis menolak karena sombong. Iblis merasa lebih baik karena diciptakan dari api.','Nabi Adam dan istrinya, Hawa, tinggal di surga.','Allah melarang mereka mendekati satu pohon.','Iblis menggoda mereka. Mereka memakan buah pohon itu.','Nabi Adam dan Hawa menyesal dan memohon ampun. Allah menerima tobat mereka.','Lalu mereka tinggal di bumi.'],ADP=['mountain','leaf','sparkles','fire','flower','tree','apple','sad','globe'];
const tale=(a,b)=>AD.slice(a,b).map((x,i)=>({t:'teach',text:x,art:svg(P[ADP[a+i]]),say:[x]}));
const ADQ=`Siapa manusia pertama?|Nabi Adam|Nabi Nuh;Nabi Musa
Nabi Adam diciptakan dari …|tanah|api;cahaya#mountain
Siapa istri Nabi Adam?|Hawa|Maryam;Khadijah
Siapa yang tidak mau bersujud kepada Nabi Adam?|Iblis|malaikat;Hawa#fire
Iblis diciptakan dari …|api|tanah;air#fire
Iblis tidak mau bersujud karena …|sombong|lelah;lupa
Nabi Adam dan Hawa mula-mula tinggal di …|surga|pasar;kapal#flower
Allah melarang mereka mendekati …|satu pohon|sungai;gunung#tree`,ADQ2=`Siapa yang menggoda Nabi Adam dan Hawa?|Iblis|malaikat;burung
Sesudah berbuat salah, Nabi Adam dan Hawa …|menyesal dan memohon ampun|menyalahkan teman;tertawa#sad
Allah … tobat Nabi Adam dan Hawa.|menerima|menolak;melupakan
Sesudah dari surga, mereka tinggal di …|bumi|bulan;laut#globe
Allah mengajari Nabi Adam …|nama-nama benda|membuat kapal;berenang#leaf
Kalau kita berbuat salah, kita …|meminta maaf dan memperbaikinya|menyembunyikannya;menyalahkan adik
Sikap Iblis yang tidak boleh ditiru adalah …|sombong|jujur;sabar`;
export const adam=maker('pad',[
[0,'Manusia pertama','The first human',after(tale(0,5),bank(ADQ))],
[0,'Di surga dan di bumi','In the garden and on earth',after(tale(4,9),bank(ADQ2))],
[0,'Urutkan ceritanya','Put the story in order',after(tale(0,9),order('Yang pertama di paling bawah',['Diciptakan dari tanah;Tinggal di surga;Memakan buah;Memohon ampun','Malaikat bersujud;Iblis menolak;Iblis menggoda;Tinggal di bumi','Dilarang mendekati pohon;Memakan buah;Menyesal;Diampuni Allah'],2))],
[0,'Baik atau tidak ditiru?','Copy it or not?',sort('Ditiru atau tidak?','ditiru','jangan ditiru','meminta maaf;mengakui kesalahan;rajin belajar;menaati Allah;rendah hati','sombong;melanggar larangan;menggoda teman berbuat buruk;menyalahkan orang lain')],
[1,'Siapa itu?','Who is it?',after(tale(2,5),()=>pq(split(`Nabi Adam|manusia pertama
Hawa|istri Nabi Adam
Iblis|menolak bersujud karena sombong
Malaikat|bersujud karena taat kepada Allah`),'Siapa itu?','Siapa itu?')())],
[1,'Dari apa?','Made from what?',after([note('Asal penciptaan','Manusia pertama diciptakan dari <b>tanah</b>.','Malaikat diciptakan dari <b>cahaya</b>.','Iblis diciptakan dari <b>api</b>.')],()=>[...pairs([['Manusia pertama','tanah'],['Malaikat','cahaya'],['Iblis','api']])().slice(0,1),...bank(ADQ)().slice(0,5)])],
[1,'Pelajaran dari kisahnya','What we learn',bank(ADQ2)],
[2,'Doa Nabi Adam','The prayer of Adam',after([doa('Doa Nabi Adam dan Hawa','رَبَّنَا ظَلَمْنَا أَنْفُسَنَا وَإِنْ لَمْ تَغْفِرْ لَنَا وَتَرْحَمْنَا لَنَكُوْنَنَّ مِنَ الْخٰسِرِيْنَ','Rabbanā ẓalamnā anfusanā wa il lam tagfir lanā wa tarḥamnā lanakūnanna minal khāsirīn','Ya Tuhan kami, kami telah menzalimi diri kami. Jika Engkau tidak mengampuni dan merahmati kami, kami pasti termasuk orang yang rugi')],bank(`Doa Nabi Adam dan Hawa berisi …|permohonan ampun|permintaan mainan;ucapan selamat
Doa itu ada di dalam Surah …|Al-A‘raf ayat 23|Al-Ikhlas ayat 1;An-Nas ayat 3#quran
Kata “Rabbana” artinya …|ya Tuhan kami|wahai teman;terima kasih
Kita membaca doa ini saat …|menyesal sudah berbuat salah|akan makan;akan tidur
Sesudah bertobat kita …|tidak mengulangi kesalahan|mengulanginya lagi;melupakan janji`))],
[2,'Seluruh kisahnya','The whole story',bank(ADQ+'\n'+ADQ2+`
Dua putra Nabi Adam yang dikisahkan dalam Al-Quran adalah …|Habil dan Qabil|Ismail dan Ishak;Musa dan Harun
Nabi Adam adalah nabi yang …|pertama|terakhir;ketiga`)]]);
