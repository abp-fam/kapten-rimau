// Pancasila, always in Indonesian, for grades 1 to 5 (Fase A to C of Pendidikan Pancasila).
// Lists are written as text: question|right answer|wrong;wrong#picture. Add skills at the END of a topic and never rename k.
import{P,svg}from'./art.js';
import{mix}from'./quiz.js';
export const R=(a,b)=>a+(Math.random()*(b-a+1)|0),some=(a,n)=>mix(a).slice(0,n),any=a=>a[R(0,a.length-1)],cap=x=>x[0].toUpperCase()+x.slice(1);
export const text=x=>`<p class="read">${x}</p>`,ask=x=>`<p class="qask">${x}</p>`;
export const q=(a_,say,a,o,more)=>({t:'num',ask:a_,say,a:String(a),o:mix([...new Set([a,...o].map(String))]),after:String(a),...more});
export const uniq=(n,f)=>{const out=[],seen=new Set;for(let i=0;out.length<n&&i<300;i++){const x=f(),k=x.ask+x.a;if(seen.has(k))continue;seen.add(k);out.push(x)}return out};
// ---- Pictures drawn for this subject ----
const rays=[0,72,144,216,288],leafs=[[30,38],[50,28],[70,38],[22,50],[78,50],[40,46],[60,46]];
Object.assign(P,{
sila1:`<rect x="6" y="6" width="88" height="88" rx="14" fill="#1d1d1d"/><path d="M50 16l9.500 23.500L85 41 65 57l7 25-22-14-22 14 7-25-20-16 25.500-1.500z" fill="#ffc93c"/>`,
sila2:`<rect x="6" y="6" width="88" height="88" rx="14" fill="#c9271e"/><g fill="none" stroke="#ffc93c" stroke-width="6">${[0,60,120,180,240,300].map((r,i)=>{const x=50+27*Math.cos(r/57.3),y=50+27*Math.sin(r/57.3);return i%2?`<rect x="${(x-9).toFixed(1)}" y="${(y-9).toFixed(1)}" width="18" height="18" transform="rotate(${r} ${x.toFixed(1)} ${y.toFixed(1)})"/>`:`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="11"/>`}).join('')}</g>`,
sila3:`<rect x="6" y="6" width="88" height="88" rx="14" fill="#fff" stroke="#c8ccc9" stroke-width="2"/><path d="M44 52h12l3 32H41z" fill="#7a4a24"/><path d="M32 56v20M68 56v20M38 56v14M62 56v14" stroke="#7a4a24" stroke-width="3" stroke-linecap="round"/>${leafs.map(([x,y])=>`<circle cx="${x}" cy="${y}" r="15" fill="#2f8f3e"/>`).join('')}`,
sila4:`<rect x="6" y="6" width="88" height="88" rx="14" fill="#c9271e"/><path d="M18 26q2 22 20 20h24q18 2 20-20 8 30-14 34l-6 22q-12 14-24 0l-6-22Q10 56 18 26z" fill="#1d1d1d"/><circle cx="41" cy="56" r="3.500" fill="#fff"/><circle cx="59" cy="56" r="3.500" fill="#fff"/><path d="M44 78h12" stroke="#fff" stroke-width="3" stroke-linecap="round"/>`,
sila5:`<rect x="6" y="6" width="88" height="88" rx="14" fill="#fff" stroke="#c8ccc9" stroke-width="2"/><path d="M48 86Q18 66 24 20" fill="none" stroke="#c98a12" stroke-width="3"/>${[24,34,44,54,64].map((y,i)=>`<ellipse cx="${20+i*2.500}" cy="${y}" rx="4" ry="7" fill="#f2b61f" transform="rotate(-20 ${20+i*2.500} ${y})"/><ellipse cx="${31+i*2}" cy="${y+3}" rx="4" ry="7" fill="#f2b61f" transform="rotate(25 ${31+i*2} ${y+3})"/>`).join('')}<path d="M52 86Q82 66 76 20" fill="none" stroke="#2f8f3e" stroke-width="3"/>${[24,42,60].map((y,i)=>`<circle cx="${77-i*4}" cy="${y}" r="9" fill="#f1f4f2" stroke="#8fa39a" stroke-width="2"/><path d="M${69-i*4} ${y+8}q8 6 16 0" stroke="#2f8f3e" stroke-width="4" fill="none"/>`).join('')}`,
benderaID:'<path d="M14 6v88" stroke="#8a5a2a" stroke-width="6" stroke-linecap="round"/><path d="M18 12h72v24H18z" fill="#d71920"/><path d="M18 36h72v24H18z" fill="#fff" stroke="#c8ccc9" stroke-width="1.500"/>',
benderaX1:'<path d="M14 6v88" stroke="#8a5a2a" stroke-width="6" stroke-linecap="round"/><path d="M18 12h72v24H18z" fill="#fff" stroke="#c8ccc9" stroke-width="1.500"/><path d="M18 36h72v24H18z" fill="#d71920"/>',
benderaX2:'<path d="M14 6v88" stroke="#8a5a2a" stroke-width="6" stroke-linecap="round"/><path d="M18 12h72v24H18z" fill="#1f73d8"/><path d="M18 36h72v24H18z" fill="#fff" stroke="#c8ccc9" stroke-width="1.500"/>',
benderaX3:'<path d="M14 6v88" stroke="#8a5a2a" stroke-width="6" stroke-linecap="round"/><path d="M18 12h72v24H18z" fill="#d71920"/><path d="M18 36h72v24H18z" fill="#ffc93c"/>'});
// ---- The five sila, in the official wording ----
export const SILA=['Ketuhanan Yang Maha Esa','Kemanusiaan yang adil dan beradab','Persatuan Indonesia','Kerakyatan yang dipimpin oleh hikmat kebijaksanaan dalam permusyawaratan/perwakilan','Keadilan sosial bagi seluruh rakyat Indonesia'];
const SIGN=['bintang','rantai','pohon beringin','kepala banteng','padi dan kapas'],pic=n=>svg(P['sila'+(n+1)]),five=[0,1,2,3,4],no=n=>`Sila ${n+1}`;
const spokenSila=x=>x.replace('/',' '),shown=x=>x.replace('/','/<wbr>');
// ---- Ways to ask ----
export const maker=(topic,l)=>l.map(([d,id,en,make],i)=>({d,n:[id,en],k:topic+'_'+(i+1),make}));
export const bank=s=>{const l=s.trim().split('\n').map(x=>{const[t,p]=x.split('#'),[a_,a,w]=t.split('|');return{p,a_,a,w:w.split(';')}});return()=>some(l,8).map(x=>q((x.p?svg(P[x.p]):'')+text(x.a_),x.a_,x.a,x.w,{fact:1}))};
export const two=(a_,yes,nope,A,N)=>()=>mix([...some(A.split(';'),5).map(x=>[x,0]),...some(N.split(';'),4).map(x=>[x,1])]).slice(0,8).map(([x,v])=>{const o=[yes,nope];return q(ask(a_)+text(x),`${x}. ${a_}`,o[v],[o[1-v]],{item:x,two:{ask:a_,names:o}})});
export const sort=(rule,a,b,A,B,pics)=>()=>[0,1].map(()=>({t:'sort',L:'id:',d:pics?0:1,...(pics?{pics:1}:{}),bins:[cap(a),cap(b)],rule,say:rule,miss:a,items:mix([...some(A.split(';'),4).map(x=>[x,0]),...some(B.split(';'),4).map(x=>[x,1])])}));
export const order=(rule,l,n)=>()=>some(l,n||3).map(x=>{const s=x.split(';');return{t:'tower',L:'id:',rule,say:rule,miss:'Urutan',seq:s,keys:mix(s)}});
const stories=l=>()=>some(l.trim().split('\n'),5).map(x=>{const[s,a,w]=x.split('|');return q(text(s)+ask('Apa yang sebaiknya kamu lakukan?'),`${s} Apa yang sebaiknya kamu lakukan?`,a,w.split(';'),{fact:1})});
// ---- 1. The five sila ----
const symbolOf=()=>five.concat(some(five,3)).map((n,i)=>i%2?q(ask('Apa lambang sila ini?')+text(shown(SILA[n])),`Apa lambang sila ${n+1}? ${spokenSila(SILA[n])}`,pic(n),some(five.filter(x=>x!==n),3).map(pic),{after:SIGN[n]}):q(pic(n)+ask('Ini lambang sila ke berapa?'),'Ini lambang sila ke berapa?',no(n),some(five.filter(x=>x!==n),3).map(no),{after:`${no(n)}. ${spokenSila(SILA[n])}`}));
const learnSila=()=>five.map(n=>({t:'teach',text:`${no(n)}. ${SILA[n]}`,art:pic(n),say:[`${no(n)}. ${spokenSila(SILA[n])}`]}));
const blank=long=>()=>uniq(8,()=>{const n=long?any([1,3,4]):R(0,4),w=SILA[n].replace('/',' / ').split(' '),i=any(w.map((x,i)=>x.length>4?i:-1).filter(i=>i>=0)),low=x=>x.toLowerCase().replace('indonesia','Indonesia'),a=low(w[i]),o=some([...new Set(SILA.join(' ').replace('/',' ').toLowerCase().split(' '))].filter(x=>x.length>4&&!SILA[n].toLowerCase().includes(x)),3).map(low);return q(ask(no(n))+text(w.map((x,j)=>j===i?'…':x).join(' ')),`${no(n)}. Kata apa yang hilang?`,a,o,{after:spokenSila(SILA[n])})});
const PART=['Ketuhanan;Yang;Maha;Esa','Kemanusiaan;yang adil;dan beradab','Persatuan;Indonesia','Kerakyatan;yang dipimpin oleh;hikmat kebijaksanaan;dalam permusyawaratan/;perwakilan','Keadilan;sosial;bagi seluruh;rakyat Indonesia'];
const say=l=>()=>some(l,3).map(n=>{const w=PART[n].split(';');return{t:'phrase',L:'id:',p:'sila'+(n+1),rule:`Susun bunyi ${no(n).toLowerCase()}`,say:spokenSila(SILA[n]),after:SILA[n],miss:no(n),seq:w,keys:mix(w)}});
export const sila=maker('sila',[
[0,'Lambang lima sila','The five symbols',()=>[...learnSila(),...mix(symbolOf())]],
[0,'Nama lambangnya','Names of the symbols',()=>five.concat(some(five,2)).map((n,i)=>i%2?q(pic(n)+ask('Gambar apa ini?'),'Gambar apa ini?',SIGN[n],some(five.filter(x=>x!==n),3).map(x=>SIGN[x])):q(text(cap(SIGN[n])),`Mana gambar ${SIGN[n]}?`,pic(n),some(five.filter(x=>x!==n),3).map(pic),{after:SIGN[n]}))],
[0,'Sila ke berapa?','Which number?',()=>mix(five.concat(some(five,3)).map(n=>q(ask('Ini sila ke berapa?')+text(shown(SILA[n])),`${spokenSila(SILA[n])}. Ini sila ke berapa?`,no(n),some(five.filter(x=>x!==n),3).map(no))))],
[0,'Susun sila yang pendek','Build the short ones',say([0,2])],
[1,'Kata yang hilang','The missing word',blank(false)],
[1,'Susun bunyi sila','Build the sila',say([0,1,2,4])],
[1,'Urutkan lima sila','Put the five in order',()=>[0,1].map(()=>{const s=['Ketuhanan','Kemanusiaan','Persatuan','Kerakyatan','Keadilan'];return{t:'tower',L:'id:',rule:'Sila pertama di paling bawah',say:'Urutkan kelima sila. Sila pertama di paling bawah.',miss:'Urutan sila',seq:s,keys:mix(s)}})],
[2,'Sila yang panjang','The long ones',blank(true)],
[2,'Susun semua sila','Build every one',()=>[...say([3])(),...say([1,4])()]],
[2,'Makna sila','What they mean',bank(`Kita percaya kepada Tuhan dan menghormati agama orang lain. Ini makna sila …|pertama|ketiga;kelima
Kita memperlakukan semua orang dengan adil dan sopan. Ini makna sila …|kedua|pertama;keempat
Kita bersatu walaupun berbeda-beda. Ini makna sila …|ketiga|kedua;kelima
Kita bermusyawarah sebelum memutuskan. Ini makna sila …|keempat|pertama;ketiga
Semua orang berhak hidup sejahtera. Ini makna sila …|kelima|kedua;keempat
Rantai yang saling terkait berarti manusia …|saling membantu|hidup sendiri;saling bersaing
Pohon beringin yang besar berarti tempat …|berteduh untuk semua|bermain saja;menyimpan uang
Padi dan kapas berarti rakyat cukup …|makanan dan pakaian|mainan dan permen;mobil dan rumah besar`)]]);
// ---- 2. Garuda, the state emblem ----
export const garuda=maker('garuda',[
[0,'Kenal Garuda','Meet Garuda',bank(`Lambang negara Indonesia adalah …|Garuda Pancasila|Harimau Sumatra;Komodo
Garuda adalah seekor …|burung|ikan;kucing#parrot
Di dada Garuda ada sebuah …|perisai|tas;jam
Kaki Garuda memegang …|pita|bola;payung
Tulisan di pita Garuda adalah …|Bhinneka Tunggal Ika|Selamat Datang;Indonesia Raya
Gambar di perisai Garuda ada …|lima|dua;sepuluh`)],
[0,'Di perisai atau bukan?','On the shield or not?',sort('Mana yang ada di perisai Garuda?','Ada di perisai','Tidak ada','sila1;sila2;sila3;sila4;sila5','ball;cat;car;fish;kitepic;banana',1)],
[0,'Bendera kita','Our flag',bank(`Warna bendera Indonesia adalah …|merah dan putih|biru dan putih;merah dan kuning#benderaID
Warna yang di atas adalah …|merah|putih;hijau#benderaID
Merah berarti …|berani|takut;sedih
Putih berarti …|suci|marah;lapar
Bendera Indonesia juga disebut …|Sang Merah Putih|Sang Garuda;Sang Surya
Saat bendera dinaikkan, kita berdiri …|tegak dan hormat|sambil bermain;sambil makan`)],
[1,'Angka pada bulu Garuda','The numbers in the feathers',bank(`Bulu pada setiap sayap Garuda berjumlah …|17|8;45
Bulu pada ekor Garuda berjumlah …|8|17;19
Bulu di bawah perisai berjumlah …|19|8;17
Bulu di leher Garuda berjumlah …|45|17;19
17, 8, dan 1945 mengingatkan kita pada …|hari kemerdekaan|hari raya;hari ibu
Indonesia merdeka pada tanggal …|17 Agustus 1945|1 Juni 1945;28 Oktober 1928`)],
[1,'Lagu kebangsaan','The national anthem',bank(`Lagu kebangsaan Indonesia adalah …|Indonesia Raya|Balonku;Bintang Kecil
Pencipta lagu Indonesia Raya adalah …|W.R. Supratman|Ki Hajar Dewantara;R.A. Kartini
Saat Indonesia Raya dinyanyikan, kita …|berdiri tegak|berlari;tidur
Lagu Indonesia Raya biasanya dinyanyikan saat …|upacara bendera|makan siang;mandi
Upacara bendera di sekolah biasanya pada hari …|Senin|Minggu;Sabtu
Lagu Indonesia Raya pertama kali diperdengarkan pada tahun …|1928|1950;2000`)],
[1,'Hormat atau tidak?','Respectful or not?',two('Apakah ini menghormati lambang negara?','Hormat','Tidak hormat','Berdiri tegak saat bendera naik;Melipat bendera dengan rapi;Menyimpan bendera di tempat bersih;Menyanyikan Indonesia Raya dengan sungguh-sungguh;Mengganti bendera yang robek','Mencoret-coret bendera;Bercanda saat upacara;Menginjak bendera;Memakai bendera untuk lap')],
[2,'Cerita lambang negara','The story of the emblem',bank(`Bhinneka Tunggal Ika ditulis dalam bahasa …|Jawa Kuno|Inggris;Belanda
Kalimat Bhinneka Tunggal Ika berasal dari kitab …|Sutasoma|Ramayana;Mahabharata
Kitab Sutasoma ditulis oleh …|Mpu Tantular|Gajah Mada;Pangeran Diponegoro
Perancang lambang Garuda Pancasila adalah …|Sultan Hamid II|W.R. Supratman;Jenderal Sudirman
Garis tebal di tengah perisai menggambarkan …|garis khatulistiwa|jalan raya;sungai
Bendera pusaka dijahit oleh …|Fatmawati|Cut Nyak Dien;Dewi Sartika`)],
[2,'Hari-hari penting','Important days',bank(`Hari Lahir Pancasila adalah tanggal …|1 Juni|17 Agustus;21 April
Hari Kemerdekaan Indonesia adalah tanggal …|17 Agustus|1 Juni;10 November
Hari Sumpah Pemuda adalah tanggal …|28 Oktober|2 Mei;21 April
Hari Pahlawan adalah tanggal …|10 November|1 Juni;28 Oktober
Hari Pendidikan Nasional adalah tanggal …|2 Mei|17 Agustus;10 November
Hari Kartini adalah tanggal …|21 April|2 Mei;1 Juni`)]]);
// ---- 3. Pancasila every day ----
const ACT=['Berdoa sebelum makan;Beribadah sesuai agama;Tidak mengganggu teman yang beribadah;Bersyukur kepada Tuhan;Menghormati agama teman','Menolong teman yang jatuh;Tidak mengejek teman;Menjenguk teman yang sakit;Bersikap sopan kepada semua orang;Meminta maaf jika salah','Bermain dengan semua teman;Memakai bahasa Indonesia;Bangga pada batik;Ikut upacara bendera;Bekerja bakti bersama','Bermusyawarah memilih ketua kelas;Mendengarkan pendapat teman;Menerima hasil musyawarah;Memilih permainan bersama-sama;Tidak memaksakan keinginan','Membagi kue sama rata;Bergantian memakai ayunan;Mengerjakan piket dengan adil;Menabung dan hidup hemat;Menghargai hasil karya teman'].map(x=>x.split(';'));
const which=ns=>()=>uniq(8,()=>{const n=any(ns);return q(ask('Ini contoh sila ke berapa?')+text(any(ACT[n])),'Ini contoh sila ke berapa?',no(n),some((ns.length>2?five:ns).filter(x=>x!==n),3).map(no),{after:`${no(n)}. ${spokenSila(SILA[n])}`})});
const spoken=f=>()=>f().map(x=>x.t==='num'&&/qask/.test(x.ask)?{...x,say:`${x.ask.replace(/<p class="qask">.*?<\/p>/,'').replace(/<[^>]*>/g,'')}. ${x.say}`}:x);
const pair=(a,b)=>sort(`Contoh ${no(a).toLowerCase()} atau ${no(b).toLowerCase()}?`,no(a),no(b),ACT[a].join(';'),ACT[b].join(';'));
export const nilai=maker('nilai',[
[0,'Baik atau tidak baik','Good or not good',two('Apakah ini perbuatan yang baik?','Baik','Tidak baik','Menolong Ibu di rumah;Berbagi makanan dengan teman;Mengucapkan terima kasih;Berdoa sebelum tidur;Merapikan mainan','Mengejek teman;Mengambil barang orang lain;Membuang sampah sembarangan;Berteriak kepada nenek')],
[0,'Sila 1 atau sila 2','Sila 1 or sila 2',pair(0,1)],
[0,'Sila 3 atau sila 5','Sila 3 or sila 5',pair(2,4)],
[1,'Sila 3 atau sila 4','Sila 3 or sila 4',pair(2,3)],
[1,'Sila 4 atau sila 5','Sila 4 or sila 5',pair(3,4)],
[1,'Contoh sila ke berapa?','Which sila is it?',spoken(which([0,1,2]))],
[2,'Semua sila','All five',spoken(which(five))],
[2,'Apa yang kamu lakukan?','What would you do?',stories(`Teman barumu berbicara dengan logat yang berbeda. Teman lain menertawakannya.|Mengajaknya bermain|Ikut tertawa;Diam saja
Kelasmu memilih ketua kelas. Pilihanmu kalah.|Menerima dan mendukung ketua baru|Marah dan pergi;Meminta memilih lagi sampai menang
Ada satu kue untuk kamu dan adikmu.|Membaginya sama besar|Memakannya diam-diam;Memberi adik remah-remahnya
Temanmu sedang beribadah saat kamu ingin bermain.|Menunggu sampai selesai|Memanggilnya keras-keras;Bermain bola di dekatnya
Kamu melihat seorang kakek kesulitan membawa barang.|Membantu membawakannya|Pura-pura tidak melihat;Menertawakannya
Kelompokmu berbeda pendapat tentang gambar yang akan dibuat.|Mendengarkan semua, lalu memutuskan bersama|Menggambar sendiri;Memaksakan pendapatmu
Kamu menemukan uang di halaman sekolah.|Menyerahkannya kepada guru|Membeli jajan;Menyimpannya`)]]);
// ---- 4. Rules, rights and duties ----
export const aturan=maker('aturan',[
[0,'Aturan di rumah','Rules at home',two('Apakah ini mengikuti aturan di rumah?','Ya','Tidak','Merapikan tempat tidur;Pamit sebelum pergi;Mencuci tangan sebelum makan;Tidur tepat waktu;Menaruh sepatu di rak','Bermain sampai larut malam;Meninggalkan piring kotor di lantai;Pergi tanpa pamit;Berebut dengan adik')],
[0,'Aturan di sekolah','Rules at school',two('Apakah ini mengikuti aturan di sekolah?','Ya','Tidak','Datang tepat waktu;Memakai seragam;Mengangkat tangan sebelum bertanya;Membuang sampah di tempatnya;Mengerjakan piket','Berlari di dalam kelas;Mencoret meja;Berbicara saat guru menjelaskan;Terlambat setiap hari')],
[0,'Di rumah atau di sekolah?','Home or school?',sort('Aturan ini untuk di rumah atau di sekolah?','Di rumah','Di sekolah','Merapikan tempat tidur;Membantu Ibu memasak;Tidur tepat waktu;Menyiram tanaman di rumah','Memakai seragam;Ikut upacara;Mengerjakan piket kelas;Mendengarkan guru')],
[1,'Hak atau kewajiban?','Right or duty?',sort('Hak adalah yang kita terima. Kewajiban adalah yang harus kita lakukan.','Hak','Kewajiban','Mendapat kasih sayang;Mendapat makanan;Belajar di sekolah;Beristirahat;Bermain','Membantu orang tua;Mengerjakan tugas;Menaati aturan;Menjaga kebersihan;Menghormati guru')],
[1,'Akibat melanggar aturan','What happens if …',bank(`Jika semua orang membuang sampah di sungai, bisa terjadi …|banjir|pesta;hujan permen
Jika menerobos lampu merah, bisa terjadi …|kecelakaan|liburan;hadiah
Jika tidak mengerjakan piket, kelas menjadi …|kotor|harum;luas
Jika terlambat, kita akan …|ketinggalan pelajaran|mendapat piala;pulang lebih cepat
Jika semua orang mau antre, keadaan menjadi …|tertib|kacau;gelap
Aturan dibuat supaya hidup kita …|aman dan tertib|sulit dan sedih;sepi`)],
[1,'Aturan di jalan','Rules on the road',bank(`Lampu merah artinya …|berhenti|jalan;lari
Lampu hijau artinya …|boleh jalan|berhenti;tidur
Lampu kuning artinya …|hati-hati, siap berhenti|makin cepat;mundur
Kita menyeberang jalan di …|zebra cross|tengah tikungan;mana saja
Saat naik sepeda motor kita memakai …|helm|topi pesta;kacamata renang
Pejalan kaki berjalan di …|trotoar|tengah jalan;atap`)],
[2,'Norma','Kinds of norms',bank(`Aturan yang berasal dari ajaran agama disebut norma …|agama|hukum;lalu lintas
Aturan yang dibuat oleh negara disebut norma …|hukum|kesopanan;agama
Mengucapkan permisi saat lewat adalah norma …|kesopanan|hukum;olahraga
Merasa bersalah setelah berbohong berasal dari norma …|kesusilaan|hukum;berpakaian
Orang yang mencuri dihukum oleh negara karena melanggar norma …|hukum|kesopanan;mode
Berbicara lembut kepada orang tua adalah norma …|kesopanan|hukum;lalu lintas`)],
[2,'Hak dan kewajiban warga negara','Rights and duties of citizens',sort('Ini hak atau kewajiban warga negara?','Hak','Kewajiban','Mendapat pendidikan;Mendapat perlindungan hukum;Memeluk agama;Menyampaikan pendapat;Mendapat layanan kesehatan','Membayar pajak;Menaati hukum;Menghormati hak orang lain;Membela negara;Menjaga persatuan')]]);
// ---- 5. Different, but one ----
export const beda=maker('beda',[
[0,'Kita berbeda-beda','We are all different',bank(`Bhinneka Tunggal Ika artinya …|berbeda-beda tetapi tetap satu|semua harus sama;hidup sendiri-sendiri
Temanku suka menggambar dan aku suka bola. Kami tetap …|berteman|bermusuhan;saling mengejek
Rambut temanku keriting dan rambutku lurus. Itu …|berbeda dan sama-sama bagus|aneh;salah
Kesukaan kita yang sering dilakukan disebut …|hobi|umur;alamat
Kalau teman berbeda bahasa, kita …|saling belajar|menjauh;menertawakan
Semboyan negara kita adalah …|Bhinneka Tunggal Ika|Maju Terus;Selamat Pagi`)],
[0,'Menghargai perbedaan','Respecting differences',two('Apakah ini menghargai perbedaan?','Menghargai','Tidak menghargai','Mendengarkan cerita teman dari daerah lain;Mencoba makanan khas daerah lain;Bermain dengan semua teman;Belajar tarian daerah lain;Mengucapkan selamat pada hari raya teman','Mengejek logat teman;Memilih teman dari warna kulit;Menertawakan pakaian adat;Menolak bermain karena berbeda agama')],
[1,'Suku dan daerahnya','People and places',bank(`Suku Sunda banyak tinggal di …|Jawa Barat|Papua;Aceh
Suku Batak berasal dari …|Sumatera Utara|Bali;Maluku
Suku Minangkabau berasal dari …|Sumatera Barat|Jawa Timur;Papua
Suku Dayak berasal dari pulau …|Kalimantan|Jawa;Bali
Suku Bugis berasal dari …|Sulawesi Selatan|Lampung;Banten
Suku Asmat berasal dari …|Papua|Jawa Tengah;Riau
Suku Betawi berasal dari …|Jakarta|Ambon;Medan`)],
[1,'Hari raya','Religious holidays',bank(`Umat Islam merayakan …|Idulfitri|Waisak;Nyepi
Umat Kristen dan Katolik merayakan …|Natal|Galungan;Iduladha
Umat Hindu merayakan …|Nyepi|Paskah;Idulfitri
Umat Buddha merayakan …|Waisak|Natal;Galungan
Umat Konghucu merayakan …|Imlek|Nyepi;Paskah
Saat teman merayakan hari rayanya, kita …|menghormatinya|mengganggunya;melarangnya`)],
[1,'Tempat ibadah','Places of worship',bank(`Tempat ibadah umat Islam adalah …|masjid|pura;wihara#mosque
Tempat ibadah umat Kristen dan Katolik adalah …|gereja|masjid;kelenteng#church
Tempat ibadah umat Hindu adalah …|pura|gereja;masjid
Tempat ibadah umat Buddha adalah …|wihara|pura;gereja
Tempat ibadah umat Konghucu adalah …|kelenteng|masjid;pura
Di dekat tempat ibadah, kita sebaiknya …|tidak berisik|menyalakan petasan;berteriak`)],
[2,'Menjaga persatuan','Keeping us together',two('Memperkuat atau merusak persatuan?','Memperkuat','Merusak','Gotong royong membersihkan kampung;Memakai bahasa Indonesia dengan teman dari daerah lain;Bangga memakai produk Indonesia;Saling memaafkan;Membantu korban bencana di daerah lain','Menyebarkan berita bohong;Menghina suku lain;Memilih-milih teman;Berkelahi karena beda pendapat')],
[2,'Melestarikan budaya','Keeping culture alive',bank(`Cara menjaga tarian daerah adalah …|mempelajari dan menampilkannya|melupakannya;melarangnya
Jika budaya kita tidak dipelajari, budaya itu bisa …|hilang|bertambah besar;berubah jadi mainan
Batik diakui dunia sebagai warisan budaya oleh …|UNESCO|FIFA;NASA
Bahasa yang mempersatukan semua suku adalah bahasa …|Indonesia|Inggris;Jepang
Belajar budaya daerah lain membuat kita …|saling memahami|saling curiga;bingung
Bangga pada budaya sendiri berarti …|tetap menghargai budaya lain|merendahkan budaya lain;tidak mau berteman`)]]);
// ---- 6. My country ----
const CAPITAL='Aceh:Banda Aceh;Sumatera Utara:Medan;Sumatera Barat:Padang;Riau:Pekanbaru;Sumatera Selatan:Palembang;Lampung:Bandar Lampung;Banten:Serang;Jawa Barat:Bandung;Jawa Tengah:Semarang;Jawa Timur:Surabaya;Bali:Denpasar;Nusa Tenggara Barat:Mataram;Nusa Tenggara Timur:Kupang;Kalimantan Barat:Pontianak;Kalimantan Timur:Samarinda;Kalimantan Selatan:Banjarbaru;Sulawesi Utara:Manado;Sulawesi Tengah:Palu;Sulawesi Selatan:Makassar;Sulawesi Tenggara:Kendari;Maluku:Ambon;Papua:Jayapura'.split(';').map(x=>x.split(':'));
const capital=back=>()=>{const l=some(CAPITAL,8),i=back?1:0;return l.map(p=>q(ask(back?'Ibu kota provinsi mana?':'Apa ibu kotanya?')+text(p[i]),back?`${p[1]} ibu kota provinsi mana?`:`Apa ibu kota ${p[0]}?`,p[1-i],some(CAPITAL.filter(x=>x!==p),2).map(x=>x[1-i]),{fact:1}))};
const AREA='RT;RW;Kelurahan;Kecamatan;Kota;Provinsi;Negara'.split(';');
export const negeri=maker('negeri',[
[0,'Bendera Indonesia yang mana?','Which flag is ours?',()=>{const F=['benderaX1','benderaX2','benderaX3'];return[{t:'teach',text:'Bendera kita Merah Putih. Merah di atas, putih di bawah.',art:svg(P.benderaID)},...[0,1,2].map(i=>({...q(text('Mana bendera Indonesia?'),'Mana bendera Indonesia?',svg(P.benderaID),[F[i],F[(i+1)%3]].map(x=>svg(P[x])),{after:'Merah Putih'})})),...bank(`Nama negara kita adalah …|Indonesia|Jepang;Mesir
Bahasa persatuan kita adalah …|bahasa Indonesia|bahasa Inggris;bahasa Arab
Kepala negara Indonesia adalah …|presiden|raja;ketua kelas
Mata uang Indonesia adalah …|rupiah|dolar;yen`)()]}],
[0,'Sekitar rumahku','Around my home',bank(`Orang yang tinggal di dekat rumah kita disebut …|tetangga|penumpang;pembeli
Ketua warga di sekitar rumah kita adalah …|ketua RT|presiden;pilot
Kalau halaman kotor, kita …|membersihkannya bersama|membiarkannya;menambah sampah
Supaya udara segar, kita menanam …|pohon|batu;plastik#seed
Di rumah kita tinggal bersama …|keluarga|orang asing;hewan liar
Sampah sebaiknya dibuang ke …|tempat sampah|sungai;jalan`)],
[1,'Dari RT sampai negara','From street to country',()=>[[0,4],[2,4],[0,5]].map(([a,n])=>{const s=AREA.slice(a,a+n);return{t:'tower',L:'id:',rule:'Yang paling kecil di bawah',say:'Urutkan dari wilayah yang paling kecil',miss:'Urutan wilayah',seq:s,keys:mix(s)}})],
[1,'Siapa pemimpinnya?','Who leads it?',bank(`Pemimpin kecamatan disebut …|camat|gubernur;lurah
Pemimpin provinsi disebut …|gubernur|camat;ketua RT
Pemimpin kabupaten disebut …|bupati|wali kota;presiden
Pemimpin kota disebut …|wali kota|bupati;kepala desa
Pemimpin kelurahan disebut …|lurah|camat;gubernur
Pemimpin desa disebut …|kepala desa|presiden;bupati
RW adalah gabungan dari beberapa …|RT|provinsi;negara`)],
[1,'Pulau-pulau besar','The big islands',bank(`Ibu kota Jawa Barat, Bandung, ada di pulau …|Jawa|Sumatra;Papua
Kota Medan ada di pulau …|Sumatra|Jawa;Bali
Kota Makassar ada di pulau …|Sulawesi|Kalimantan;Jawa
Kota Pontianak ada di pulau …|Kalimantan|Papua;Sumatra
Kota Jayapura ada di pulau …|Papua|Bali;Sulawesi
Indonesia disebut negara kepulauan karena punya banyak …|pulau|gurun;salju#island
Indonesia terletak di antara benua Asia dan benua …|Australia|Eropa;Afrika`)],
[2,'Ibu kota provinsi','Capitals',capital(false)],
[2,'Provinsi mana?','Which province?',capital(true)],
[2,'Bela negara','Serving the country',bank(`Jumlah provinsi di Indonesia sekarang adalah …|38|27;50
NKRI singkatan dari Negara … Republik Indonesia|Kesatuan|Kerajaan;Kepulauan
Cara anak-anak membela negara adalah …|belajar dengan rajin|membolos;berkelahi
Tentara Nasional Indonesia bertugas …|menjaga keamanan negara|mengajar di sekolah;memadamkan api
Mencintai produk Indonesia berarti …|bangga memakainya|membuangnya;mengejeknya
Pembukaan UUD 1945 memuat …|tujuan negara kita|resep masakan;daftar lagu`)]]);
// ---- 7. How Pancasila was born ----
export const lahir=maker('lahir',[
[0,'Tokoh bangsa','People of our nation',bank(`Presiden pertama Indonesia adalah …|Soekarno|Mohammad Hatta;B.J. Habibie
Wakil presiden pertama Indonesia adalah …|Mohammad Hatta|Soepomo;Soeharto
Yang membacakan proklamasi adalah …|Soekarno|W.R. Supratman;Ki Hajar Dewantara
Bapak Pendidikan Nasional adalah …|Ki Hajar Dewantara|Jenderal Sudirman;Mohammad Yamin
Pejuang hak perempuan dari Jepara adalah …|R.A. Kartini|Fatmawati;Cut Nyak Dien
Orang yang berjasa besar bagi negara disebut …|pahlawan|penonton;pembeli`)],
[1,'Hari Lahir Pancasila','The birthday of Pancasila',bank(`Pancasila lahir pada tanggal …|1 Juni 1945|17 Agustus 1945;28 Oktober 1928
Nama Pancasila disampaikan pertama kali oleh …|Soekarno|Soepomo;Mohammad Yamin
Panca artinya …|lima|tiga;sepuluh
Sila artinya …|dasar atau asas|gunung;bendera
Pancasila adalah dasar …|negara kita|rumah kita;permainan kita
Setiap 1 Juni kita memperingati …|Hari Lahir Pancasila|Hari Pahlawan;Hari Kartini`)],
[1,'Urutan kemerdekaan','Steps to freedom',order('Yang lebih dulu di bawah',['Sidang BPUPKI;Pidato 1 Juni;Panitia Sembilan;Proklamasi','Pidato 1 Juni;Panitia Sembilan;Proklamasi;UUD disahkan','Sumpah Pemuda;Pidato 1 Juni;Proklamasi;UUD disahkan'])],
[1,'Sikap para tokoh','How the founders behaved',two('Apakah para perumus Pancasila bersikap begini?','Ya','Tidak','Rela berkorban;Menghargai pendapat orang lain;Mendahulukan kepentingan bangsa;Bermusyawarah;Pantang menyerah','Mementingkan diri sendiri;Memaksakan kehendak;Mudah putus asa;Menghina pendapat lain')],
[2,'BPUPKI','The committee',bank(`Badan yang menyiapkan kemerdekaan disebut …|BPUPKI|PMI;OSIS
Ketua BPUPKI adalah …|Radjiman Wedyodiningrat|Soekarno;Sutan Sjahrir
Yang berpidato tentang dasar negara pada 29 Mei 1945 adalah …|Mohammad Yamin|Mohammad Hatta;Soekarno
Yang berpidato pada 31 Mei 1945 adalah …|Soepomo|Mohammad Yamin;Fatmawati
Yang berpidato pada 1 Juni 1945 adalah …|Soekarno|Soepomo;Radjiman Wedyodiningrat
Sidang pertama BPUPKI membahas …|dasar negara|lagu daerah;pakaian adat`)],
[2,'Panitia Sembilan','The committee of nine',bank(`Anggota Panitia Sembilan ada …|9 orang|5 orang;17 orang
Ketua Panitia Sembilan adalah …|Soekarno|Mohammad Yamin;Soepomo
Panitia Sembilan menghasilkan …|Piagam Jakarta|Sumpah Pemuda;Indonesia Raya
Piagam Jakarta dibuat pada tanggal …|22 Juni 1945|1 Juni 1945;17 Agustus 1945
UUD 1945 disahkan pada tanggal …|18 Agustus 1945|17 Agustus 1945;10 November 1945
UUD 1945 disahkan oleh …|PPKI|BPUPKI;Panitia Sembilan`)],
[2,'Pembukaan UUD 1945','The opening of the constitution',bank(`Rumusan Pancasila yang sah ada di …|Pembukaan UUD 1945|buku cerita;lagu Indonesia Raya
Pembukaan UUD 1945 terdiri dari …|4 alinea|10 alinea;2 alinea
Rumusan Pancasila ada di alinea …|keempat|pertama;kedua
Menurut Pembukaan UUD 1945, kemerdekaan adalah hak …|segala bangsa|satu bangsa saja;raja
Salah satu tujuan negara adalah mencerdaskan …|kehidupan bangsa|hewan;mesin
Pancasila disebut pandangan hidup karena menjadi …|pedoman kita sehari-hari|hiasan dinding;nama jalan`)]]);
// ---- 8. Deciding and working together ----
export const gotong=maker('gotong',[
[0,'Sendiri atau bersama?','Alone or together?',sort('Lebih baik sendiri atau bersama-sama?','Bersama-sama','Sendiri','Membersihkan kelas;Mengangkat meja besar;Menghias kampung;Membersihkan selokan','Menggosok gigi;Mandi;Memakai sepatu;Merapikan tas sendiri')],
[0,'Gotong royong','Helping each other',bank(`Gotong royong artinya …|bekerja bersama-sama|bermain sendiri;tidur siang
Kalau dikerjakan bersama, pekerjaan berat terasa …|ringan|makin berat;membosankan
Kerja bakti biasanya dilakukan untuk …|membersihkan lingkungan|menonton film;membeli mainan#broom
Saat teman piket sendirian, kamu …|membantunya|meninggalkannya;mengotori lantai
Setelah kerja bakti selesai, kita mengucapkan …|terima kasih|selamat tidur;selamat ulang tahun
Lingkungan yang bersih membuat kita …|sehat|sakit;sedih`)],
[1,'Musyawarah','Talking it over',bank(`Musyawarah artinya …|berunding untuk mencapai kesepakatan|bertengkar sampai menang;diam bersama
Hasil musyawarah yang disetujui semua disebut …|mufakat|kalah;rahasia
Saat orang lain berbicara, kita …|mendengarkan|memotong;bermain ponsel
Kalau tidak setuju, kita menyampaikannya dengan …|sopan|marah;berteriak
Kalau tidak tercapai mufakat, kita bisa melakukan …|pemungutan suara|perkelahian;lomba lari
Keputusan musyawarah harus …|dilaksanakan bersama|dilupakan;dilanggar`)],
[1,'Langkah musyawarah','Steps for deciding',order('Langkah pertama di bawah',['Tentukan masalah;Dengar pendapat;Pilih yang terbaik;Laksanakan','Berkumpul;Sampaikan usul;Bahas usulnya;Ambil keputusan'],2)],
[1,'Sikap saat musyawarah','How to behave',two('Baik atau tidak saat musyawarah?','Baik','Tidak baik','Mengangkat tangan sebelum bicara;Mendengarkan sampai selesai;Menerima keputusan bersama;Memberi usul dengan sopan;Menghargai usul teman','Memotong pembicaraan;Mengejek usul teman;Pergi karena usulnya ditolak;Memaksa semua orang setuju')],
[2,'Mufakat atau suara terbanyak?','Agreement or vote?',()=>uniq(6,()=>{const a=R(6,16),b=R(3,a-1),c=R(2,b),[w,x,y]=some(['taman','museum','pantai','kebun binatang','perpustakaan'],3),l=mix([[w,a],[x,b],[y,c]]);return q(ask('Kelas memilih tempat wisata dengan suara terbanyak')+text(l.map(([n,v])=>`${n}: ${v} suara`).join('<br>')),'Tempat mana yang terpilih?',w,[x,y])})],
[2,'Memecahkan masalah','Solving problems',stories(`Dua kelompok ingin memakai lapangan pada waktu yang sama.|Bermusyawarah membuat jadwal|Berebut lapangan;Mengunci lapangan
Selokan di kampungmu tersumbat sampah.|Mengajak warga kerja bakti|Menunggu banjir;Menyalahkan tetangga
Usulmu tidak dipilih dalam rapat kelas.|Tetap ikut melaksanakan keputusan|Tidak mau ikut;Mengejek usul yang menang
Ada warga yang rumahnya rusak karena banjir.|Bergotong royong membantunya|Menontonnya saja;Mengambil barangnya
Temanmu tidak pernah diberi kesempatan bicara.|Mengajaknya menyampaikan pendapat|Membiarkannya;Berbicara lebih banyak lagi
Hasil keputusan kelas ternyata sulit dijalankan.|Membicarakannya lagi bersama|Mengubahnya diam-diam;Melanggarnya`)]]);
