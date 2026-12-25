// Bahasa Indonesia, always in Indonesian: letters, words, punctuation and word forms. The other half is in indo2.js; reading, words in syllables and "Kapten berkata" are in reading.js, kata.js and kapten.js.
// The topics follow the national books for Grade 1 to 6 (Kurikulum Merdeka). Only the list of topics comes from there; sentences, stories and rhymes are our own.
// Add skills at the END of a topic, because k is made from the place in the list.
import{P,svg}from'./art.js';
import{mix}from'./quiz.js';
import{R,some,any,cap,text,ask,q,maker,bank,two,sort}from'./civic.js';
import{means}from'./reading.js';
import{grid}from'./year2.js';
import{note,after}from'./islam.js';
// Rules first, then questions that use them.
export const rule=(notes,s)=>after(notes.map(n=>note(...n)),bank(s));
// One question for a whole list: text|right|wrong;wrong
export const which=(a_,s)=>{const l=s.trim().split('\n').map(x=>x.split('|'));return()=>some(l,8).map(([t,a,w])=>q(text(t)+ask(a_),`${t.replace(/…/g,'')} ${a_}`,a,w.split(';')))};
const big=x=>`<span class="sum ${x.length>9?'sm2':''}">${x}</span>`,pics=s=>s.trim().split(' ').map(x=>{const[w,p]=x.split('=');return[w,p||w]});
export const pairs=s=>{const l=s.trim().split('\n').map(x=>x.split('|'));return()=>[0,1].map(()=>{const p=some(l,4);return{t:'join',L:'id:',pairs:p,left:mix(p.map(x=>x[0])),right:mix(p.map(x=>x[1]))}})};
// A word to build from its letters, and a word to write with the finger.
const scramble=w=>{let o=mix(w);for(let i=0;i<9&&o.join('')===w;i++)o=mix(w);return o};
const build=(s,n=5)=>()=>some(pics(s),n).map(([w,p])=>({t:'spell',L:'id:',w,p,seq:[...w],at:0,o:scramble(w),whole:true}));
const write=(s,n=2)=>()=>some(pics(s),n).flatMap(([w,p])=>[{t:'teach',text:cap(w),art:svg(P[p]),say:[w]},...[...w].map((c,i)=>({t:'trace',L:'id:',c,word:w,i}))]);

// ---- 1. Letters and sounds ----
const near=s=>(c,n)=>some([...s].filter(x=>x!==c),n);
const upper=s=>()=>{const o=near(s);return[...some([...s],4).map(c=>({t:'learn',ask:big(c.toUpperCase()),a:c,learn:`Huruf ${c}. Huruf besar dan huruf kecil.`})),...mix([...s]).slice(0,8).map((c,i)=>i%2?q(big(c),`Mana huruf besar ${c}?`,c.toUpperCase(),o(c,2).map(x=>x.toUpperCase())):q(big(c.toUpperCase()),`Mana huruf kecil ${c}?`,c,o(c,2)))]};
const AWAL=pics('apel=apple ayam=chicken bola=ball buku=book cacing=worm domba=sheep ember=bucket gajah=elephant hidung=nose ikan=fish jeruk=orange kucing=cat lampu=lamp mobil=car nanas=pineapple orang=person payung=umbrella roti=bread sapi=cow topi=hat ular=snake wortel=carrot zebra');
const firstOf=()=>some(AWAL,8).map(([w,p])=>q(svg(P[p])+ask('Huruf awalnya apa?'),`${w}. Huruf awalnya apa?`,w[0],near('abcdghijklmnprstuw')(w[0],2),{after:w}));
// Two rows of syllables, with words that start with them.
const rows=(a,b,s)=>()=>{const S=[a,b].flatMap(c=>[...'aiueo'].map(v=>c+v)),W=pics(s);return[...[a,b].map(c=>note(`Huruf ${c.toUpperCase()} ${c}`,`<b>${[...'aiueo'].map(v=>c+v).join(' &nbsp; ')}</b>`)),...some(S,3).map(x=>q(big('?'),x,x,some(S.filter(y=>y!==x),2))),...some(W,5).map(([w,p])=>q(svg(P[p])+`<p class="read"><u class="gapw">&nbsp;?&nbsp;</u>${w.slice(2)}</p>`,`${w}. Suku kata awalnya apa?`,w.slice(0,2),some(S.filter(y=>y!==w.slice(0,2)),2),{after:w}))]};
const gap=(l,o)=>()=>some(l,8).map(([w,p,c])=>q((p?svg(P[p]):'')+`<p class="read">${w.replace(c,'<u class="gapw">&nbsp;?&nbsp;</u>')}</p>`,`${w}. Huruf apa yang hilang?`,c,o.filter(x=>x!==c),{after:w}));
const NG='bunga=flower=ng payung=umbrella=ng singa=lion=ng kucing=cat=ng bintang=star=ng jagung=corn=ng monyet=monkey=ny penyu=turtle=ny penyanyi=singer=ny kacang==ng nyamuk==ny kunyit==ny'.split(' ').map(x=>x.split('='));
const KH='akhir||kh khusus||kh tarikh||kh khawatir||kh ikhlas||kh syukur||sy syarat||sy masyarakat||sy asyik||sy isyarat||sy'.split(' ').map(x=>x.split('|'));
const AZ=[...'abcdefghijklmnopqrstuvwxyz'];
const abjad=()=>[note('Urutan abjad','a b c d e f g h i j k l m','n o p q r s t u v w x y z'),...Array.from({length:6},(_,i)=>{const n=R(1,24),c=AZ[n],b=i%2;return q(big(b?`? ${c}`:`${c} ?`),`Huruf apa ${b?'sebelum':'sesudah'} ${c}?`,AZ[b?n-1:n+1],[AZ[b?n+1:n-1],AZ[(n+5)%26]],{after:b?`${AZ[n-1]}, ${c}`:`${c}, ${AZ[n+1]}`})}),ladder(some(AZ,5).sort())];
const ladder=s=>({t:'tower',L:'id:',rule:'Urutkan menurut abjad, mulai dari bawah',say:'Urutkan menurut abjad. Mulai dari bawah.',miss:'Urutan abjad',seq:s,keys:mix(s)});
const KAMUS=['baca;bibir;bola;buku','kaki;kelas;kipas;kuda','sapi;sepatu;singa;sungai','daun;desa;dinding;dunia','makan;makna;malam;mandi','taman;tamat;tambah;tamu','pagi;panas;pantai;pasar','rabu;raja;rajin;rakit'];
export const huruf=maker('ihr',[
[0,'Huruf besar dan kecil, A sampai H','Big and small letters, A to H',upper('abcdefgh')],
[0,'Huruf besar dan kecil, I sampai Q','Big and small letters, I to Q',upper('ijklmnopq')],
[0,'Huruf besar dan kecil, R sampai Z','Big and small letters, R to Z',upper('rstuvwxyz')],
[0,'Huruf awalnya apa?','What is the first letter?',firstOf],
[0,'Ca ci cu dan ha hi hu','Ca ci cu and ha hi hu',rows('c','h','cabai=chilli cacing=worm cangkir=cup cincin=ring hujan=rainy hidung=nose hadiah=gift hati=heart helikopter=helicopter')],
[0,'Ma mi mu dan ga gi gu','Ma mi mu and ga gi gu',rows('m','g','mata=eyepic mangga=mango mobil=car monyet=monkey mulut=mouth gajah=elephant gigi=tooth gitar=guitar gunung=mountain gelas=drinkcup')],
[0,'Menulis kata','Write words',write('ibu=woman bola=ball buku=book susu=milk mata=eyepic roti=bread topi=hat sapi=cow')],
[1,'Bunyi ng dan ny','The sounds ng and ny',after([note('Huruf ng dan ny','Dua huruf, tetapi satu bunyi.','bu<b>ng</b>a, payu<b>ng</b>','mo<b>ny</b>et, pe<b>ny</b>u')],gap(NG,['ng','ny','n']))],
[1,'Urutan abjad','ABC order',abjad],
[1,'Susun hurufnya','Build the word',build('bola=ball ikan=fish kuda=horse buku=book apel=apple roti=bread gajah=elephant lampu=lamp bunga=flower jeruk=orange pintu=door tikus=mouse katak=frog')],
[1,'Bunyi kh dan sy','The sounds kh and sy',after([note('Huruf kh dan sy','Dua huruf, tetapi satu bunyi.','a<b>kh</b>ir, <b>kh</b>usus','<b>sy</b>ukur, i<b>sy</b>arat')],gap(KH,['kh','sy','ng']))],
[2,'Urutan kata di kamus','Dictionary order',()=>[note('Urutan di kamus','Kata di kamus diurutkan menurut abjad.','Kalau huruf pertama sama, lihat huruf kedua. Kalau masih sama, lihat huruf ketiga.','m<b>a</b>kan, m<b>e</b>ja, m<b>i</b>num'),...some(KAMUS,3).map(x=>ladder(x.split(';')))]],
[2,'Ejaan kata serapan','Spelling borrowed words',which('Mana tulisan yang benar?',`Gambar dari kamera|foto|photo;poto
Kegiatan sehari-hari|aktivitas|aktifitas;aktivitet
Pemeriksaan mutu barang|kualitas|kwalitas;kualitet
Alat untuk menghitung|kalkulator|calculator;kalkulater
Ruang untuk percobaan ilmiah|laboratorium|laboratoriun;labolatorium
Cara atau aturan bekerja|sistem|sistim;system
Surat atau berkas penting|dokumen|dokument;document
Kendaraan roda dua bermesin|sepeda motor|sepedah motor;sepeda motar
Acara jalan-jalan bersama|rekreasi|rekriasi;recreasi`)],
[2,'Ditulis serangkai atau terpisah?','One word or two?',which('Mana tulisan yang benar?',`Ucapan setelah dibantu|terima kasih|terimakasih;trimakasih
Tempat orang sakit dirawat|rumah sakit|rumahsakit;rumah-sakit
Gerak badan supaya sehat|olahraga|olah raga;ulah raga
Pusat tata surya|matahari|mata hari;mata-hari
Alat untuk membantu melihat|kacamata|kaca mata;kaca-mata
Kewajiban yang harus dijalankan|tanggung jawab|tanggungjawab;tanggung-jawab
Bekerja bersama-sama|kerja sama|kerjasama;kerja-sama
Ayah dan ibu|orang tua|orangtua;orang-tua`)]]);

// ---- 2. Words and what they mean ----
const SUARA='cat|mengeong|Kucing;chicken|berkokok|Ayam jantan;cow|melenguh|Sapi;goat|mengembik|Kambing;dog|menggonggong|Anjing;bird|berkicau|Burung;tigerpic|mengaum|Harimau;horse|meringkik|Kuda;bee|berdengung|Lebah'.split(';').map(x=>x.split('|'));
const suara=()=>{const l=some(SUARA,6);return[...l.slice(0,3).map(([p,s,n])=>({t:'teach',text:`${n} ${s}.`,art:svg(P[p]),say:[`${n} ${s}.`]})),...mix([...l,...l.slice(0,2)]).map(([p,s,n],i)=>i%2?q(text(`Hewan apa yang ${s}?`),`Hewan apa yang ${s}?`,svg(P[p]),some(SUARA.filter(x=>x[0]!==p),2).map(x=>svg(P[x[0]])),{after:`${n} ${s}`}):q(svg(P[p])+text(`${n} …`),`Bagaimana suara ${n.toLowerCase()}?`,s,some(SUARA.filter(x=>x[0]!==p),2).map(x=>x[1]),{after:`${n} ${s}`}))]};
const KERJA='teacher|guru|mengajar murid;doctor|dokter|memeriksa orang sakit;farmer|petani|menanam padi;police|polisi|menjaga keamanan;pilot|pilot|menerbangkan pesawat;chef|koki|memasak makanan;singer|penyanyi|menyanyikan lagu;mechanic|montir|memperbaiki mobil;firefighter|pemadam kebakaran|memadamkan api;astronaut|astronaut|pergi ke luar angkasa;artist|pelukis|membuat lukisan'.split(';').map(x=>x.split('|'));
const kerja=()=>{const l=some(KERJA,7);return[...l.slice(0,3).map(([p,n,t])=>({t:'teach',text:`${cap(n)} ${t}.`,art:svg(P[p]),say:[`${n} ${t}.`]})),...mix(l).map(([p,n,t],i)=>i%2?q(svg(P[p])+ask('Siapa ini?'),'Siapa ini?',n,some(KERJA.filter(x=>x[0]!==p),2).map(x=>x[1])):q(text(`Siapa yang ${t}?`),`Siapa yang ${t}?`,svg(P[p]),some(KERJA.filter(x=>x[0]!==p),2).map(x=>svg(P[x[0]])),{after:n}))]};
const CARI=pics('apel=apple ikan=fish kuda=horse bola=ball susu=milk topi=hat roti=bread sapi=cow ular=snake buku=book guru=teacher koki=chef polisi=police petani=farmer lampu=lamp pintu=door');
const cari=(n,k)=>()=>{const l=some(CARI.filter(x=>x[0].length<n),k*2).map(([w,p])=>[p,w]);return[...l.slice(0,k).map(([p,w])=>({t:'learn',ask:svg(P[p]),a:w,learn:w})),...[l.slice(0,k),l.slice(k)].map(x=>({t:'search',L:'id:',n,rule:'Cari kata-katanya',say:'Cari kata-katanya',...grid(x,n)}))]};
export const kosa=maker('iko',[
[0,'Suara hewan','Animal sounds',suara],
[0,'Hewan atau buah?','Animal or fruit?',sort('Hewan atau buah?','hewan','buah','cat;cow;duck;rabbit;bird;fish','apple;banana;mango;pineapple;watermelon;grapes',1)],
[0,'Makanan atau pakaian?','Food or clothes?',sort('Makanan atau pakaian?','makanan','pakaian','bread;rice;soup;cake;cookie;egg','shirt;jeans;dress;gloves;scarf;hat',1)],
[0,'Pekerjaan','Jobs',kerja],
[0,'Lawan kata yang mudah','Easy opposites',bank(`Gajah itu besar. Semut itu …|kecil|tinggi;panjang#elephant
Api itu panas. Es itu …|dingin|terang;keras#ice
Siang itu terang. Malam itu …|gelap|panas;ramai#moon
Kelinci lari cepat. Siput berjalan …|lambat|tinggi;kuat#snail
Jerapah itu tinggi. Bebek itu …|pendek|panas;jauh#giraffe
Baju ini baru. Baju itu …|lama|manis;dalam#shirt
Kapas itu ringan. Batu itu …|berat|panjang;merah#rock
Tanganku bersih. Kakiku …|kotor|dekat;banyak#foot
Pintunya dibuka, lalu …|ditutup|dimakan;diminum#door`)],
[0,'Pancaindra','The five senses',bank(`Kita melihat dengan …|mata|telinga;hidung#eyepic
Kita mendengar dengan …|telinga|mata;lidah#earpic
Kita mencium bau dengan …|hidung|tangan;telinga#nose
Kita mengecap rasa dengan …|lidah|mata;kaki#yum
Kita meraba dengan …|kulit|hidung;gigi#hand
Suara guntur itu …|keras|manis;harum#storm
Rasa permen itu …|manis|bising;gelap#candy
Bau bunga mawar itu …|harum|keras;asin#rose
Rasa cabai itu …|pedas|dingin;terang#chilli`)],
[1,'Kata yang artinya sama','Words that mean the same',after([note('Sinonim','Sinonim adalah kata yang artinya sama atau hampir sama.','pandai = pintar','indah = cantik')],()=>[...pairs(`gembira|senang
indah|cantik
cepat|lekas
melihat|memandang
pulang|kembali
takut|ngeri
benar|betul
sulit|sukar
matahari|surya`)().slice(0,1),...which('Kata apa yang artinya sama?',`pandai|pintar|malas;lapar
bohong|dusta|jujur;janji
lelah|capai|segar;lapar
wangi|harum|busuk;manis
luas|lapang|sempit;tinggi
hampir tiba|segera datang|baru pergi;tidak jadi datang
kawan|teman|lawan;guru
kerap|sering|jarang;belum`)().slice(0,6)])],
[1,'Arti kata dalam kalimat','What the word means',means('Ada kawanan itik di danau.|kawanan|kelompok hewan|rumah hewan;makanan hewan','Baju itu sudah usang dan sobek.|usang|lama dan rusak|baru dan bagus;mahal sekali','Kakak menunda pekerjaannya sampai besok.|menunda|melakukannya nanti|menyelesaikannya;melupakannya','Paman gigih berlatih walaupun sering gagal.|gigih|tidak mudah menyerah|cepat marah;suka bercanda','Desa itu terpencil di balik gunung.|terpencil|jauh dari tempat lain|ramai sekali;penuh toko','Kami menyantap makan siang bersama.|menyantap|makan|membeli;memasak','Ia tersandung batu di jalan.|tersandung|kakinya terantuk|kepalanya pusing;tangannya terjepit','Air sungai meluap setelah hujan deras.|meluap|naik dan tumpah|menjadi kering;menjadi jernih','Bibi memilah pakaian putih dan berwarna.|memilah|memisah-misahkan|mencampur;membuang','Tugas itu dikerjakan secara mandiri.|mandiri|sendiri, tanpa bantuan|beramai-ramai;sambil tidur'),],
[1,'Kata umum dan kata khusus','General and special words',after([note('Kata umum dan kata khusus','Kata umum mencakup banyak kata khusus.','<b>bunga</b>: mawar, melati, anggrek','<b>kendaraan</b>: mobil, kereta, sepeda')],bank(`Mawar, melati, dan anggrek adalah …|bunga|buah;sayur
Sapi, kucing, dan gajah adalah …|hewan|tumbuhan;alat
Panci, wajan, dan sendok adalah …|alat dapur|alat tulis;mainan
Pensil, pena, dan penggaris adalah …|alat tulis|alat dapur;pakaian
Bayam, wortel, dan kangkung adalah …|sayur|buah;minuman
Merah, biru, dan hijau adalah …|warna|bentuk;angka
Mana yang termasuk alat musik?|angklung|lemari;ember
Mana yang termasuk kendaraan?|kapal|dermaga;jalan
Mana kata umum untuk paman, bibi, dan kakek?|keluarga|tetangga;pekerjaan
Mana yang bukan buah?|kentang|salak;pepaya`))],
[1,'Cari kata','Word search',cari(6,3)],
[2,'Satu kata, dua arti','One word, two meanings',after([note('Homonim','Homonim adalah kata yang tulisan dan bunyinya sama, tetapi artinya berbeda.','Aku <b>bisa</b> berenang. Artinya dapat.','<b>Bisa</b> ular berbahaya. Artinya racun.')],means('Dokter mengobati orang yang terkena bisa ular.|bisa|racun|dapat;boleh','Adik sudah bisa membaca.|bisa|dapat|racun;belum','Malam ini bulan bersinar terang.|bulan|benda langit|waktu 30 hari;nama kota','Ayah pergi selama satu bulan.|bulan|waktu sekitar 30 hari|benda langit;satu minggu','Tadi malam genting rumah kami bocor.|genting|penutup atap|gawat;dinding','Keadaan pasien itu genting.|genting|gawat|penutup atap;sehat','Kakek memancing di kali.|kali|sungai|perkalian;laut','Aku membaca halaman sepuluh.|halaman|bagian buku|tanah di depan rumah;judul','Nenek menyapu halaman.|halaman|tanah di depan rumah|bagian buku;atap rumah','Setiap anak punya hak untuk belajar.|hak|sesuatu yang boleh kita terima|bagian bawah sepatu;tugas yang berat'))],
[2,'Idiom','Idioms',means('Ayah banting tulang untuk keluarga.|banting tulang|bekerja keras|jatuh dari kursi;sakit tulang','Dina seorang kutu buku.|kutu buku|orang yang suka membaca|hewan di buku;penjual buku','Toko itu gulung tikar tahun lalu.|gulung tikar|bangkrut, lalu tutup|pindah rumah;menjual tikar','Penyanyi itu sedang naik daun.|naik daun|sedang terkenal|memanjat pohon;sedang sakit','Jangan jadikan Andi kambing hitam.|kambing hitam|orang yang disalahkan|hewan peliharaan;ketua kelompok','Hati-hati, ia panjang tangan.|panjang tangan|suka mencuri|badannya tinggi;suka menolong','Kasus itu dibawa ke meja hijau.|meja hijau|pengadilan|meja belajar;kebun','Rudi keras kepala, tidak mau dinasihati.|keras kepala|tidak mau menurut|kepalanya sakit;pandai sekali','Buah hati Pak Joko sudah besar.|buah hati|anak|jantung;buah di kebun','Mereka sudah naik pitam.|naik pitam|marah sekali|naik tangga;merasa mengantuk'),['Idiom adalah gabungan kata dengan arti baru. "Banting tulang" berarti bekerja keras.','An idiom is a group of words with a new meaning.']],
[2,'Memakai kamus','Using a dictionary',rule([['Mencari kata di kamus','Cari <b>kata dasarnya</b>, tanpa imbuhan.','berlari ada di kata <b>lari</b>','menulis ada di kata <b>tulis</b>']],`Arti kata “membaca” dicari di kata …|baca|membaca;mem
Arti kata “perjalanan” dicari di kata …|jalan|perjalanan;per
Arti kata “menyapu” dicari di kata …|sapu|nyapu;menyapu
Arti kata “memotong” dicari di kata …|potong|motong;memotong
Arti kata “keindahan” dicari di kata …|indah|keindah;dahan
Arti kata “mengirim” dicari di kata …|kirim|girim;mengirim
Kata di kamus diurutkan menurut …|abjad|panjang kata;arti kata
Kamus daring dibuka dengan …|internet|surat;radio
Tanda n di kamus berarti …|kata benda|kata kerja;kata sifat
Tanda v di kamus berarti …|kata kerja|kata benda;kata sifat`)],
[2,'Singkatan dan akronim','Abbreviations',rule([['Singkatan dan akronim','<b>Singkatan</b> dibaca huruf demi huruf. SD: Sekolah Dasar.','<b>Akronim</b> dibaca seperti kata. Daring: dalam jaringan.']],`KTP adalah singkatan dari …|Kartu Tanda Penduduk|Kartu Tanda Pelajar;Kantor Tata Pajak
SMP adalah singkatan dari …|Sekolah Menengah Pertama|Sekolah Musik Pemuda;Sekolah Menengah Pusat
Puskesmas berasal dari …|pusat kesehatan masyarakat|pusat kesenian masyarakat;pusat kerja masyarakat
Daring berasal dari …|dalam jaringan|datang dan miring;dalam ruangan
Luring berasal dari …|luar jaringan|luas ruangan;luar gedung
“dll.” dibaca …|dan lain-lain|dan lalu lagi;dan lebih lama
“dst.” dibaca …|dan seterusnya|dan setelahnya;dan setiap
“hlm.” dibaca …|halaman|hilang malam;hal lama
Mana yang akronim?|tilang|SD;KTP
Mana yang singkatan?|RT|puskesmas;daring`)],
[2,'Makna sebenarnya atau kiasan?','Real or hidden meaning?',after([note('Makna kata','<b>Makna sebenarnya</b> sama dengan arti di kamus.','<b>Makna kiasan</b> punya arti lain.','Adik makan <b>buah apel</b>: sebenarnya.','Ia menjadi <b>buah bibir</b>: kiasan.')],two('Maknanya apa?','sebenarnya','kiasan','Ibu memotong kue;Ayah memanjat tangga;Bunga itu layu;Tangan adik kotor;Kursi itu patah;Kakak membawa tas berat','Ia menjadi bintang kelas;Hatinya sedang berbunga-bunga;Kata-katanya tajam;Ia bermuka dua;Ia tulang punggung keluarga'))]]);

// ---- 3. Capital letters and punctuation ----
const MARK=[['.','titik','kalimat berita','Aku suka susu'],['?','tanda tanya','kalimat tanya','Siapa namamu'],['!','tanda seru','kalimat perintah','Awas']];
const marks=()=>[...MARK.map(([m,n,k,s])=>({t:'teach',text:cap(n),art:`<b class="ans">${m}</b><p class="read">${s}${m}</p>`,say:[`${n}. Dipakai di akhir ${k}. ${s}${m}`]})),...mix([...MARK,...MARK]).map(([m,n],i)=>i%2?q(big(m),'Apa nama tanda ini?',n,MARK.filter(x=>x[0]!==m).map(x=>x[1])):q(text(cap(n)),`Mana ${n}?`,m,MARK.filter(x=>x[0]!==m).map(x=>x[0]),{after:n}))];
const ENDS='Di mana sepatuku|? Berapa umurmu|? Apa warna bajumu|? Kapan kita pulang|? Aku suka apel|. Kucingku tidur di kursi|. Ini rumah Nenek|. Kami makan bersama|. Awas, ada mobil|! Jangan lari di tangga|! Hore, kita menang|! Tolong, ada api|!'.match(/[A-Z][^|]*\|[?.!]/g).map(x=>x.split('|'));
const ends=()=>[note('Tanda di akhir kalimat','<b>.</b> untuk memberi tahu','<b>?</b> untuk bertanya','<b>!</b> untuk menyuruh, melarang, atau berseru'),...some(ENDS,8).map(([s,m])=>q(text(`${s} <u class="gapw">&nbsp;&nbsp;</u>`),s+m+' Tanda apa di akhirnya?',m,['.','?','!'].filter(x=>x!==m),{after:MARK.find(x=>x[0]===m)[1]}))];
const RIGHT='Mana tulisan yang benar?';
export const tanda=maker('itb',[
[0,'Kenal titik, tanya, dan seru','Meet . ? and !',marks],
[0,'Tanda apa di akhir kalimat?','Which mark at the end?',ends],
[0,'Huruf besar untuk nama','A capital for names',after([note('Huruf besar','Nama orang diawali huruf besar.','<b>B</b>udi, <b>S</b>iti, <b>R</b>ani')],which(RIGHT,`Nama teman|Siti|siti;sITI
Nama kakak|Rani|rani;raNi
Nama adik|Dodi|dodi;doDi
Nama ayah|Pak Hasan|pak hasan;Pak hasan
Nama guru|Bu Ani|bu ani;bu Ani
Nama paman|Paman Joko|paman joko;Paman joko
Nama teman baru|Maya|maya;mayA
Nama tetangga|Pak Umar|pak umar;pak Umar`))],
[0,'Huruf besar di awal kalimat','A capital at the start',after([note('Awal kalimat','Huruf pertama kalimat adalah huruf besar.','<b>A</b>ku suka bola.','Akhirnya diberi titik.')],which(RIGHT,`Tentang bola|Bola itu bulat.|bola itu bulat.;bola itu Bulat.
Tentang ikan|Ikan hidup di air.|ikan hidup di air.;ikan Hidup di air.
Tentang susu|Aku minum susu.|aku minum susu.;aku Minum susu.
Tentang sapi|Sapi makan rumput.|sapi makan rumput.;sapi makan Rumput.
Tentang hujan|Hari ini hujan.|hari ini hujan.;hari Ini hujan.
Tentang Ibu|Ibu memasak nasi.|ibu memasak nasi.;ibu Memasak nasi.
Tentang topi|Topiku berwarna biru.|topiku berwarna biru.;topiku berwarna Biru.`))],
[1,'Koma untuk menyebut banyak hal','Commas in a list',after([note('Tanda koma','Koma memisahkan benda yang disebut berurutan, kalau ada tiga atau lebih.','Ibu membeli apel<b>,</b> jeruk<b>,</b> dan pisang.')],which(RIGHT,`Isi tas|Aku membawa buku, pensil, dan penghapus.|Aku membawa buku pensil dan penghapus.;Aku, membawa buku pensil dan penghapus.
Belanja|Ibu membeli telur, gula, dan beras.|Ibu membeli, telur gula dan beras.;Ibu membeli telur gula, dan, beras.
Hewan|Paman memelihara ayam, bebek, dan kambing.|Paman, memelihara ayam bebek dan kambing.;Paman memelihara ayam bebek dan kambing.
Warna|Benderanya merah, kuning, dan hijau.|Benderanya, merah kuning dan hijau.;Benderanya merah kuning dan hijau.
Teman|Rina, Tono, dan Siti bermain bola.|Rina Tono dan Siti, bermain bola.;Rina Tono dan Siti bermain, bola.
Dua benda saja|Aku suka teh dan susu.|Aku suka teh, dan, susu.;Aku, suka teh dan susu.`))],
[1,'Koma sebelum tetapi','A comma before tetapi',after([note('Koma juga dipakai …','sebelum kata <b>tetapi</b>: Kecil, tetapi kuat.','sesudah menyapa: Bu, saya sudah selesai.','sesudah ya atau tidak: Ya, aku mau.')],which(RIGHT,`Semut|Semut itu kecil, tetapi kuat.|Semut itu kecil tetapi, kuat.;Semut, itu kecil tetapi kuat.
Menyapa Ibu|Bu, aku pulang.|Bu aku, pulang.;Bu aku pulang.
Menjawab|Ya, aku mau ikut.|Ya aku mau, ikut.;Ya aku mau ikut.
Rumah|Rumahnya jauh, tetapi ia tidak terlambat.|Rumahnya jauh tetapi, ia tidak terlambat.;Rumahnya, jauh tetapi ia tidak terlambat.
Menolak|Tidak, terima kasih.|Tidak terima, kasih.;Tidak terima kasih.
Memanggil teman|Tono, ayo bermain!|Tono ayo, bermain!;Tono ayo bermain!
Obat|Obat itu pahit, tetapi berguna.|Obat itu, pahit tetapi berguna.;Obat itu pahit tetapi, berguna.`))],
[1,'Kata mana yang perlu huruf besar?','Which word needs a capital?',rule([['Huruf besar juga untuk …','nama kota dan pulau: <b>S</b>urabaya, <b>B</b>ali','nama hari dan bulan: <b>S</b>enin, <b>M</b>ei','nama hari raya: <b>I</b>dulfitri']],`Kami berlibur ke bali. Kata mana yang salah?|bali|berlibur;ke
Hari ini hari selasa. Kata mana yang salah?|selasa|ini;hari
Kakak lahir di bulan maret. Kata mana yang salah?|maret|bulan;lahir
Paman tinggal di ponorogo. Kata mana yang salah?|ponorogo|tinggal;di
Pulau sumatra sangat besar. Kata mana yang salah?|sumatra|sangat;besar
Aku bermain dengan rudi. Kata mana yang salah?|rudi|bermain;dengan
Kata mana yang tidak perlu huruf besar?|sekolah|Jakarta;Rabu
Kata mana yang perlu huruf besar?|indonesia|gunung;kota`)],
[1,'“di” dipisah atau disambung?','Is “di” a separate word?',after([note('Kata di','<b>di</b> dipisah kalau menunjukkan tempat: di rumah, di atas.','<b>di-</b> disambung kalau menunjukkan perbuatan: dimakan, dibaca.')],which('Mana yang benar?',`Buku ada … meja.|di atas|diatas;di-atas
Nasi itu … Adik.|dimakan|di makan;di-makan
Kami bermain … halaman.|di|di-;ke-
Surat itu … Ayah.|dibaca|di baca;di-baca
Kucing tidur … kursi.|di bawah|dibawah;di-bawah
Bola … oleh Tono.|ditendang|di tendang;di-tendang
Ibu bekerja … kantor.|di|di-;pada di
Mobil itu … Paman.|dicuci|di cuci;di-cuci
Kakek duduk … rumah.|di depan|didepan;di-depan`))],
[2,'Tanda petik','Quotation marks',after([note('Tanda petik','Ucapan orang ditulis di antara tanda petik.','Ibu berkata<b>, “A</b>yo makan<b>.”</b>','Ada koma sebelum tanda petik. Ucapannya diawali huruf besar.')],which(RIGHT,`Ucapan Ibu|Ibu berkata, “Ayo tidur.”|Ibu berkata “ayo tidur”.;“Ibu berkata, ayo tidur.”
Ucapan Rina|Rina berkata, “Aku lapar.”|Rina “berkata, aku lapar.”;Rina berkata, “aku lapar”.
Pertanyaan Ayah|Ayah bertanya, “Siapa di luar?”|Ayah bertanya, “siapa di luar”?;Ayah “bertanya, siapa di luar?”
Jawaban Tono|“Aku di sini,” jawab Tono.|“Aku di sini, jawab Tono.”;Aku di sini, “jawab Tono.”
Teriakan Siti|Siti berteriak, “Awas!”|Siti berteriak “Awas”!;“Siti berteriak, awas!”
Judul puisi|Aku membaca puisi “Hujan Sore”.|“Aku membaca puisi Hujan Sore.”;Aku membaca “puisi Hujan Sore”.`))],
[2,'Titik dua, garis miring, dan tanda hubung','Colon, slash and hyphen',rule([['Tanda baca lain','<b>:</b> titik dua, sebelum menyebut daftar','<b>/</b> garis miring, dibaca atau','<b>-</b> tanda hubung, untuk kata ulang']],`Kita perlu bahan berikut … telur, gula, dan tepung.|:|/;?
Anak … anak berlari ke lapangan.|-|:;/
“Ayah/Ibu” dibaca …|Ayah atau Ibu|Ayah dari Ibu;Ayah tanpa Ibu
Hari/tanggal … Senin, 5 Mei|:|-;!
Tanda untuk kata ulang “buku-buku” disebut …|tanda hubung|tanda seru;titik dua
Tanda : disebut …|titik dua|koma;garis miring
Tanda / disebut …|garis miring|tanda hubung;tanda petik
Ibu membeli sayur … mayur.|-|:;/`)],
[2,'Menulis judul','Writing a title',after([note('Judul','Setiap kata di judul diawali huruf besar.','Kata <b>di, ke, dari, dan, yang, untuk</b> tetap huruf kecil, kecuali di awal.','Judul tidak diberi titik.')],which(RIGHT,`Judul cerita kucing|Kucing yang Hilang|Kucing yang hilang.;kucing Yang Hilang
Judul cerita pantai|Berlibur ke Pantai|Berlibur Ke Pantai;berlibur ke pantai
Judul cerita hutan|Petualangan di Hutan|Petualangan Di hutan;Petualangan di hutan.
Judul cerita fabel|Semut dan Belalang|Semut Dan Belalang;semut dan belalang.
Judul cerita Nenek|Hadiah untuk Nenek|Hadiah Untuk Nenek;hadiah untuk nenek
Judul cerita kota|Surat dari Kota|Surat Dari Kota;Surat dari kota.`))],
[2,'Perbaiki kalimatnya','Repair the sentence',which('Mana kalimat yang ditulis dengan benar?',`Ke mana Rani?|Pada hari Minggu, Rani pergi ke Malang.|pada hari minggu Rani pergi ke malang.;Pada hari Minggu, rani pergi ke Malang
Apa kata Ibu?|“Tutup pintunya, Dik,” kata Ibu.|“tutup pintunya dik,” kata Ibu.;“Tutup pintunya, Dik, kata Ibu.”
Di mana bukunya?|Buku-buku itu disimpan di dalam lemari.|Buku buku itu di simpan didalam lemari.;Buku-buku itu di simpan di dalam lemari.
Apa yang dibawa?|Kami membawa tikar, bekal, dan air minum.|Kami membawa tikar bekal dan, air minum.;kami membawa tikar, bekal, dan air minum
Kapan upacaranya?|Kapan upacara dimulai?|Kapan upacara di mulai?;kapan upacara dimulai.
Bagaimana kopernya?|Koper itu berat, tetapi ia kuat.|Koper itu berat tetapi, ia kuat.;koper itu berat, tetapi ia kuat`)]]);

// ---- 4. Word forms ----
const ULANG=pics('buku=book bola=ball apel=apple bunga=flower ikan=fish kucing=cat bintang=star topi=hat telur=egg pohon=tree');
const ulang=()=>[note('Kata ulang','Satu buku: <b>buku</b>','Banyak buku: <b>buku-buku</b>'),...some(ULANG,8).map(([w,p],i)=>{const n=i%3===2?1:R(3,5);return q(`<span class="many" style="--n:3">${svg(P[p]).repeat(n)}</span>`+ask('Mana yang cocok?'),n>1?`Ada banyak ${w}. Kata mana yang cocok?`:`Ada satu ${w}. Kata mana yang cocok?`,n>1?`${w}-${w}`:w,[n>1?w:`${w}-${w}`])})];
const PUNYA=pics('buku=book bola=ball topi=hat tas=bag sepatu=shoe baju=shirt payung=umbrella kucing=cat');
const punya=()=>[note('-ku, -mu, dan -nya','Punya aku: buku<b>ku</b>','Punya kamu: buku<b>mu</b>','Punya dia: buku<b>nya</b>'),...some([...PUNYA,...PUNYA],8).map(([w,p])=>{const l=[['aku','ku'],['kamu','mu'],['dia','nya']],[o,s]=any(l),t=`Ini ${w} ${o}. Ini …`;return q(svg(P[p])+text(t),`Ini ${w} ${o}. Kata apa yang cocok?`,w+s,l.filter(x=>x[1]!==s).map(x=>w+x[1]))})];
export const imbuhan=maker('iim',[
[0,'Satu atau banyak?','One or many?',ulang],
[0,'Bukuku, bukumu, bukunya','My, your, his or her',punya],
[0,'Kata dengan ber-','Words with ber-',bank(`Anak itu sedang …|berlari|bermain;berbaring#run
Ikan bisa …|berenang|berbicara;bernyanyi#swim
Kakak sedang …|bernyanyi|berlari;berenang#singer
Paman sedang …|bersepeda|bernyanyi;berkebun#bicycle
Adik … tangan.|bertepuk|berlari;bertanya#clap
Ia sedang …|berpikir|bersepeda;berenang#think
Kami … ke sekolah.|berjalan|bersinar;berkokok#walk
Matahari …|bersinar|berjalan kaki;bertanya#sun`)],
[1,'Awalan me-','The prefix me-',rule([['Awalan me-','Bentuknya berubah menurut huruf pertama kata dasar.','me + lihat = <b>me</b>lihat','me + bawa = <b>mem</b>bawa','me + cuci = <b>men</b>cuci','me + ambil = <b>meng</b>ambil'],['Huruf yang luluh','Huruf k, p, t, dan s hilang.','me + pakai = <b>mem</b>akai','me + sikat = <b>meny</b>ikat']],`me + lihat = …|melihat|menglihat;memlihat
me + bawa = …|membawa|menbawa;mebawa
me + cuci = …|mencuci|mengcuci;mecuci
me + ambil = …|mengambil|meambil;menambil
me + jahit = …|menjahit|mengjahit;mejahit
me + dengar = …|mendengar|medengar;mengdengar
me + potong = …|memotong|mempotong;menotong
me + tari = …|menari|mentari;mengtari
me + sikat = …|menyikat|mensikat;mesikat
me + kupas = …|mengupas|mengkupas;menupas
me + cat = …|mengecat|mencat;mecat
me + rawat = …|merawat|menrawat;mengrawat`)],
[1,'Awalan ber-','The prefix ber-',rule([['Awalan ber-','ber + main = <b>ber</b>main','Huruf r tidak ditulis dua kali: ber + renang = <b>be</b>renang','ber + kerja = <b>be</b>kerja','ber + ajar = <b>bel</b>ajar']],`ber + renang = …|berenang|berrenang;belrenang
ber + kerja = …|bekerja|berkerja;belkerja
ber + ajar = …|belajar|berajar;beajar
ber + sepeda = …|bersepeda|besepeda;belsepeda
ber + racun = …|beracun|berracun;belracun
ber + kunjung = …|berkunjung|bekunjung;belkunjung
Punya sayap disebut …|bersayap|disayap;penyayap
Punya kumis disebut …|berkumis|mengumis;kumisan-kumis
Memakai topi disebut …|bertopi|ditopi;petopi`)],
[1,'Akhiran -an','The suffix -an',rule([['Akhiran -an','Yang dimakan disebut <b>makanan</b>.','Yang diminum disebut <b>minuman</b>.']],`Yang ditulis disebut …|tulisan|penulis;menulis
Yang dipakai disebut …|pakaian|pemakai;memakai
Yang dilukis disebut …|lukisan|pelukis;melukis
Yang dibaca disebut …|bacaan|pembaca;membaca
Yang dijahit disebut …|jahitan|penjahit;menjahit
Alat untuk menimbang disebut …|timbangan|menimbang;ditimbang
Yang ditanam disebut …|tanaman|penanam;menanam
Uang yang ditabung disebut …|tabungan|penabung;menabung`)],
[1,'Cari kata dasarnya','Find the root word',which('Apa kata dasarnya?',`membeli|beli|membeli-beli;mem
bermain|main|bermain-main;ermain
makanan|makan|makana;kanan
dicuci|cuci|dicu;uci
penyanyi|nyanyi|penya;yanyi
memasak|masak|asak;mema
menulis|tulis|nulis;menul
berlari|lari|berla;ari
menyapu|sapu|nyapu;apu
tertidur|tidur|tertid;idur`)],
[1,'Macam-macam kata ulang','Kinds of repeated words',rule([['Kata ulang','<b>banyak</b>: anak-anak','<b>berulang-ulang</b>: melompat-lompat','<b>berubah bunyi</b>: sayur-mayur, bolak-balik']],`Banyak pohon disebut …|pohon-pohon|pohonan-pohon;berpohon
Memukul berkali-kali disebut …|memukul-mukul|pukulan;terpukul
Mana kata ulang yang berubah bunyi?|bolak-balik|rumah-rumah;meja-meja
Mana yang ditulis dengan benar?|teman-teman|teman teman;teman2
Berlari ke sana dan ke sini disebut …|berlari-lari|pelari;larian
Warnanya merah, kuning, hijau, dan biru. Warnanya …|warna-warni|warna;berwarna satu
Mana yang bukan kata ulang?|kupu-kupu|buku-buku;kursi-kursi
Membagi satu demi satu disebut membagi …|satu-satu|satu;bersatu`)],
[2,'Awalan pe-','The prefix pe-',rule([['Awalan pe-','Menunjukkan <b>orang</b> atau <b>alat</b> yang melakukan sesuatu.','lari menjadi <b>pe</b>lari','tulis menjadi <b>pen</b>ulis','sapu menjadi <b>peny</b>apu']],`Orang yang menari disebut …|penari|pentari;tarian
Orang yang melukis disebut …|pelukis|penglukis;lukisan
Orang yang membeli disebut …|pembeli|penbeli;belian
Orang yang menjual disebut …|penjual|pejual;jualan
Orang yang berenang disebut …|perenang|penrenang;renangan
Orang yang memotret disebut …|pemotret|penmotret;potretan
Alat untuk menghapus disebut …|penghapus|pehapus;hapusan
Alat untuk menggaris disebut …|penggaris|pegaris;garisan-garis
Orang yang suka malu disebut …|pemalu|pengmalu;maluan`)],
[2,'Akhiran -kan, -i, dan -lah','The suffixes -kan, -i, -lah',rule([['Tiga akhiran','<b>-kan</b>: Ambil<b>kan</b> bukuku. Untuk orang lain.','<b>-i</b>: Ibu menyiram<b>i</b> bunga. Di tempat itu atau berulang.','<b>-lah</b>: Duduk<b>lah</b>. Menyuruh dengan halus.']],`Tolong … Adik segelas air!|ambilkan|ambili;terambil
“… di sini,” kata Bu Guru dengan ramah.|Duduklah|Duduki;Dudukan
Kakek … kursi itu setiap sore.|menduduki|mendudukkan;duduklah
Ayah … Adik sepeda baru.|membelikan|membelii;belilah
Kami … Nenek di desa.|mengunjungi|kunjungkan;kunjunglah
“… sebelum makan,” kata Ibu.|Berdoalah|Mendoai;Berdoakan
Kakak … lampu kamar.|menyalakan|menyalai;nyalalah
Petani … sawahnya dengan air.|mengairi|mengairkan;airlah`)],
[2,'Imbuhan ke-an dan per-an','ke-an and per-an',rule([['Dua imbuhan sekaligus','<b>ke</b> + bersih + <b>an</b> = kebersihan','<b>per</b> + jalan + <b>an</b> = perjalanan','<b>pe</b> + umum + <b>an</b> = pengumuman']],`Hal yang sehat disebut …|kesehatan|penyehat;menyehatkan
Hal yang indah disebut …|keindahan|terindah;mengindahkan
Ayah berpisah dengan kami. Hari itu hari …|perpisahan|pemisah;terpisah
Dokter memeriksa pasien. Itu disebut …|pemeriksaan|pemeriksa;periksalah
Kami berjalan jauh. Itu … yang melelahkan.|perjalanan|pejalan;jalanan-jalanan
Semua orang mendapat bagian yang adil. Itulah …|keadilan|pengadil;teradil
Guru mengumumkan libur. Itu sebuah …|pengumuman|keumuman;umumnya
Kedua tim bertanding. Itu …|pertandingan|penanding;tandingi`)],
[2,'Awalan ter- dan se-','The prefixes ter- and se-',rule([['Awalan ter-','<b>paling</b>: tertinggi berarti paling tinggi','<b>tidak sengaja</b>: tertidur, terinjak'],['Awalan se-','<b>satu</b>: sehari berarti satu hari','<b>sama</b>: setinggi berarti sama tinggi']],`“Terpandai” berarti …|paling pandai|sama pandai;tidak pandai
“Secantik bunga” berarti …|sama cantiknya dengan bunga|paling cantik;satu bunga
“Kakiku terinjak” berarti …|diinjak tanpa sengaja|sengaja menginjak;paling keras
“Sebulan” berarti …|satu bulan|sama bulan;banyak bulan
“Terberat” berarti …|paling berat|satu berat;sama berat
Tas ini sama besar dengan tas itu. Tas ini … tas itu.|sebesar|terbesar;membesar
Gunung itu paling tinggi. Gunung itu …|tertinggi|setinggi;meninggi
Ia mengantuk, lalu … di kursi.|tertidur|setidur;menidurkan`)]]);
