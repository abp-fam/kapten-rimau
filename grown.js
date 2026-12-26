// The questions a grown-up gets in the family games, at the level of junior high school (SMP, grades 7 to 9): what most people still remember from school.
// Kept easy on purpose: small numbers, short texts, three answers, and no Arabic or Javanese script to read.
// A line is written as question|right answer|wrong;wrong. Other than for the children, lines may be added, changed or removed anywhere: nothing is saved by their name.
import{T,mix,speakEn}from'./quiz.js';
import{J}from'./jawa.js';
const R=(a,b)=>a+(Math.random()*(b-a+1)|0),any=a=>a[R(0,a.length-1)],rp=n=>'Rp'+String(n).replace(/\B(?=(\d{3})+$)/g,'.');
// ---- Maths: [question, answer, two wrong answers]. In the language chosen for maths. ----
const sum=x=>`<span class="sum sm2">${x}</span>`,say=x=>x.replace(/<sup>2<\/sup>/g,T(' kuadrat',' squared')).replace(/ − /g,' min ').replace(/−/g,T('negatif ','negative ')).replace(/×/g,T('kali','times')).replace(/÷/g,T('dibagi','divided by')).replace(/<[^>]+>/g,' '),neg=n=>n<0?'−'+-n:String(n);
const MATHS=[
()=>{const a=R(2,9),b=a+R(1,8);return[sum(`${a} − ${b}`),neg(a-b),[String(b-a),neg(a-b-1)]]},
()=>{const a=R(2,9),b=R(10,15);return[sum(`−${a} + ${b}`),String(b-a),[neg(a-b),String(a+b)]]},
()=>{const a=R(2,9),b=R(2,9);return[sum(`−${a} × ${b}`),neg(-a*b),[String(a*b),neg(-a*b-a)]]},
()=>{const a=R(2,5),b=R(2,5),c=R(2,5);return[sum(`${a} + ${b} × ${c}`),String(a+b*c),[String((a+b)*c),String(a+b*c+2)]]},
()=>{const x=R(2,12),a=R(2,12);return[sum(`x + ${a} = ${x+a}`)+T('Berapa x?','What is x?'),String(x),[String(x+a+a),String(x+1)]]},
()=>{const x=R(2,9),a=R(2,5);return[sum(`${a}x = ${a*x}`)+T('Berapa x?','What is x?'),String(x),[String(x+1),String(x+a+1)]]},
()=>{const x=R(2,6),b=R(1,5);return[sum(`2x + ${b} = ${2*x+b}`)+T('Berapa x?','What is x?'),String(x),[String(x+1),String(x+3)]]},
()=>{const a=R(2,6),b=R(2,6);return[sum(`${a}a + ${b}a`),`${a+b}a`,[`${a*b+a+b}a`,`${a+b}a<sup>2</sup>`]]},
()=>{const a=R(3,10);return[sum(`${a}<sup>2</sup>`),String(a*a),[String(a*2),String(a*a+a)]]},
()=>{const a=R(3,10);return[sum(`√${a*a}`),String(a),[String(a+1),String(a+3)],T(`Berapa akar ${a*a}?`,`What is the square root of ${a*a}?`)]},
()=>{const p=any([10,20,25,50]),n=any([100,200,400]);return[T(`Berapa ${p}% dari ${n}?`,`What is ${p}% of ${n}?`),String(p*n/100),[String(p*n/100+10),String(p*n/50)]]},
()=>{const p=any([10,20,50]),n=any([100000,200000]);return[T(`Harga baju ${rp(n)}, diskon ${p}%. Berapa yang dibayar?`,`A shirt costs ${rp(n)} with ${p}% off. How much do you pay?`),rp(n-n*p/100),[rp(p===50?n*.6:n*p/100),rp(n-n*p/200)]]},
()=>{const[a,b]=any([['1/2','50%'],['1/4','25%'],['3/4','75%'],['1/5','20%'],['1/10','10%']]);return[sum(a)+T('Berapa persen?','What percent is it?'),b,mix(['50%','25%','75%','20%','10%'].filter(x=>x!==b)).slice(0,2)]},
()=>{const[a,b]=any([['0,5','1/2'],['0,25','1/4'],['0,75','3/4'],['0,2','1/5']]);return[sum(T(a,a.replace(',','.')))+T('Pecahan mana yang sama?','Which fraction is the same?'),b,mix(['1/2','1/4','3/4','1/5'].filter(x=>x!==b)).slice(0,2)]},
()=>{const p=R(4,9),l=R(2,p-1);return[T(`Persegi panjang: panjang ${p} cm, lebar ${l} cm. Berapa luasnya?`,`A rectangle is ${p} cm long and ${l} cm wide. What is its area?`),p*l+' cm²',[p*l+p+' cm²',p*l+l+1+' cm²']]},
()=>{const p=R(5,9),l=R(2,4);return[T(`Persegi panjang: panjang ${p} cm, lebar ${l} cm. Berapa kelilingnya?`,`A rectangle is ${p} cm long and ${l} cm wide. What is its perimeter?`),2*(p+l)+' cm',[p+l+' cm',2*(p+l)+3+' cm']]},
()=>{const a=any([4,6,8,10]),t=R(3,7);return[T(`Segitiga: alas ${a} cm, tinggi ${t} cm. Berapa luasnya?`,`A triangle has a base of ${a} cm and a height of ${t} cm. What is its area?`),a*t/2+' cm²',[a*t+' cm²',a*t/2+a+' cm²']]},
()=>{const s=R(2,5);return[T(`Kubus dengan rusuk ${s} cm. Berapa volumenya?`,`A cube has edges of ${s} cm. What is its volume?`),s**3+' cm³',[s**3+s+' cm³',s**3-s+' cm³']]},
()=>{const a=any([40,50,60,70]),b=any([50,60,80]);return[T(`Dua sudut segitiga ${a}° dan ${b}°. Berapa sudut ketiga?`,`Two angles of a triangle are ${a}° and ${b}°. What is the third?`),180-a-b+'°',[190-a-b+'°',200-a-b+'°']]},
()=>{const k=R(1,2);return[T(`Segitiga siku-siku dengan sisi tegak ${3*k} cm dan ${4*k} cm. Berapa sisi miringnya?`,`A right triangle has short sides of ${3*k} cm and ${4*k} cm. How long is the longest side?`),5*k+' cm',[7*k+' cm',6*k+' cm']]},
()=>{const m=R(5,8),d=R(1,3);return[T(`Berapa rata-rata dari ${m-d}, ${m}, dan ${m+d}?`,`What is the average of ${m-d}, ${m} and ${m+d}?`),String(m),[String(m+1),String(m*3)]]},
()=>{const m=R(3,5);return[T(`Berapa median dari ${m-2}, ${m-1}, ${m}, ${m+3}, ${m+5}?`,`What is the median of ${m-2}, ${m-1}, ${m}, ${m+3}, ${m+5}?`),String(m),[String(m+3),String(m-1)]]},
()=>{const v=any([40,50,60]),t=R(2,3);return[T(`Mobil melaju ${v} km/jam selama ${t} jam. Berapa jaraknya?`,`A car drives ${v} km/h for ${t} hours. How far does it go?`),v*t+' km',[v*t+20+' km',v+t+' km']]},
()=>{const a=R(1,4),b=R(2,5);return[sum(`${a}, ${a+b}, ${a+2*b}, ${a+3*b}, …`)+T('Angka berikutnya?','What comes next?'),String(a+4*b),[String(a+4*b+1),String(a+5*b)]]},
()=>{const k=R(2,5);return[T(`${2*k} : ${3*k} paling sederhana menjadi …`,`${2*k} : ${3*k} in its simplest form is …`),'2 : 3',['3 : 2','1 : 3']]},
()=>{const s=R(2,5)*1000;return[T(`Harga 2 buku ${rp(2*s)}. Berapa harga 5 buku?`,`2 books cost ${rp(2*s)}. How much are 5 books?`),rp(5*s),[rp(4*s),rp(10*s)]]},
()=>[T('Dadu dilempar sekali. Berapa peluang muncul angka 6?','You throw a die once. What is the chance of a 6?'),'1/6',['1/2','1/3']],
()=>[T('Uang logam dilempar sekali. Berapa peluang muncul gambar?','You toss a coin once. What is the chance of heads?'),'1/2',['1/4','1/3']],
()=>[T('Mana yang bilangan prima?','Which one is a prime number?'),String(any([7,11,13,17,19])),[String(any([9,15,21])),String(any([8,12,14]))]],
()=>[T('Berapa jumlah sudut dalam segitiga?','How many degrees are the angles of a triangle together?'),'180°',['90°','360°']],
()=>[T('Berapa besar sudut siku-siku?','How big is a right angle?'),'90°',['45°','180°']],
()=>[T('Garis tengah lingkaran 10 cm. Berapa jari-jarinya?','A circle is 10 cm across. What is its radius?'),'5 cm',['10 cm','20 cm']]];
// ---- English: a gap to fill, and words with their meaning ----
const GAPS=`She … to school every day.|goes|go;going
They … playing football now.|are|is;am
I … a movie last night.|watched|watch;watching
We … to Bali last year.|went|go;gone
My father … a doctor.|is|are;am
There … two cats in the garden.|are|is;was
Elephants are … than horses.|bigger|big;biggest
This is the … mountain in Indonesia.|highest|high;higher
I will … you tomorrow.|call|called;calling
She can … very well.|sing|sings;singing
He … like coffee.|doesn’t|don’t;isn’t
… you like some tea?|Would|Are;Is
How … sugar do we need?|much|many;long
How … brothers do you have?|many|much;old
The book is … the table.|on|between;of
I was born … 1990.|in|on;at
The class starts … seven o’clock.|at|in;on
I like tea, … I don’t like coffee.|but|or;if
He is tired … he worked all day.|because|but;or
This is Rina. … is my friend.|She|He;Her
That is my brother. … name is Adi.|His|Her;He
Have you … breakfast?|had|has;having
Don’t … late!|be|is;are
Let’s … home.|go|going;went
She is … honest girl.|an|a;two
Rice is … by the farmer.|planted|plants;planting
I have lived here … ten years.|for|since;at
Please turn … the lamp. It is dark.|on|of;at
I was sleeping when you … me.|called|call;calling
You must … your homework.|do|doing;did`;
const MEANS=`library|perpustakaan|toko buku;kantor
borrow|meminjam|menjual;membuang
yesterday|kemarin|besok;hari ini
expensive|mahal|murah;ringan
delicious|lezat|pahit;kotor
neighbour|tetangga|sepupu;tamu
kitchen|dapur|ayam;kamar mandi
weather|cuaca|air;musim
dangerous|berbahaya|ramah;lucu
holiday|liburan|hari kerja;ulang tahun
answer|jawaban|pertanyaan;alasan
forget|melupakan|mengingat;memaafkan
clean|bersih|kotor;basah
buy|membeli|menjual;membawa
hungry|lapar|marah;haus
angry|marah|lapar;sedih
umbrella|payung|jas hujan;topi
river|sungai|gunung;pantai
early|awal|terlambat;jarang
Congratulations!|Selamat!|Hati-hati!;Permisi!
Take care!|Hati-hati!|Ambil itu!;Cepatlah!
Get well soon!|Semoga cepat sembuh!|Selamat ulang tahun!;Selamat jalan!
I’m sorry.|Maaf.|Terima kasih.;Permisi.
No smoking|Dilarang merokok|Dilarang parkir;Dilarang masuk
Keep the door closed|Pintu harap ditutup|Pintu harap dibuka;Pintu sedang rusak`;
// ---- The other subjects, in Indonesian ----
const LISTS={
indo:`Lawan kata “maju” adalah …|mundur|cepat;naik
Lawan kata “optimis” adalah …|pesimis|egois;realistis
Arti kata “cerdas” sama dengan …|pandai|rajin;ramah
“Buah tangan” artinya …|oleh-oleh|hasil kebun;pekerjaan
“Panjang tangan” artinya …|suka mencuri|suka menolong;pekerja keras
“Ringan tangan” artinya …|suka menolong|suka mencuri;malas bekerja
“Kambing hitam” artinya …|orang yang disalahkan|orang yang kaya;orang yang pemalu
“Angkat kaki” artinya …|pergi|menari;duduk santai
“Besar kepala” artinya …|sombong|pintar;pusing
“Gulung tikar” artinya …|bangkrut|tidur;pindah rumah
“Air beriak tanda tak dalam” artinya …|banyak bicara tapi sedikit ilmu|orang pandai yang diam;sungai yang berbahaya
“Sedia payung sebelum hujan” artinya …|bersiap sebelum terjadi masalah|suka bermain hujan;membantu tetangga
“Berakit-rakit ke hulu, berenang-renang …”|ke tepian|ke muara;ke lautan
“Tong kosong nyaring …”|bunyinya|isinya;suaraku
“Seperti padi, makin berisi makin …”|merunduk|tinggi;kuning
“Ada udang di balik …”|batu|air;karang
“Besar pasak daripada …”|tiang|rumah;atap
“Nasi sudah menjadi …”|bubur|kerak;lontong
Mana kata yang baku?|apotek|apotik;apotiek
Mana kata yang baku?|aktivitas|aktifitas;aktipitas
Mana kata yang baku?|izin|ijin;idzin
Mana kata yang baku?|risiko|resiko;resikko
Mana kata yang baku?|praktik|praktek;peraktik
Mana penulisan yang benar?|di rumah|dirumah;di-rumah
Mana penulisan yang benar?|dimakan|di makan;di-makan
“Budi menendang bola.” Subjeknya adalah …|Budi|menendang;bola
“Ibu memasak nasi.” Predikatnya adalah …|memasak|Ibu;nasi
“Bola ditendang Budi.” Ini kalimat …|pasif|aktif;tanya
“Angin berbisik di telingaku.” Majas apa ini?|personifikasi|hiperbola;litotes
“Suaranya menggelegar membelah langit.” Majas apa ini?|hiperbola|litotes;personifikasi
Teks yang berisi cara membuat sesuatu disebut teks …|prosedur|berita;pidato
Cerita dengan tokoh hewan yang bertingkah seperti manusia disebut …|fabel|biografi;berita
Kisah hidup seseorang yang ditulis orang lain disebut …|biografi|fabel;pantun
Satu bait pantun terdiri dari … baris.|empat|dua;delapan
Dua baris pertama pantun disebut …|sampiran|isi;judul
Pesan yang ingin disampaikan pengarang disebut …|amanat|alur;latar
Tempat dan waktu terjadinya cerita disebut …|latar|tokoh;amanat
Tokoh yang baik dan menjadi pusat cerita biasanya disebut …|protagonis|antagonis;narator
Unsur berita ditanyakan dengan 5W + 1H. Huruf H untuk …|bagaimana|siapa;kapan
Kata “dan”, “tetapi”, dan “atau” termasuk kata …|hubung|sifat;benda`,
ipa:`Tumbuhan membuat makanan sendiri lewat …|fotosintesis|pernapasan;penguapan
Zat hijau pada daun disebut …|klorofil|hemoglobin;melanin
Gas yang kita hirup untuk bernapas adalah …|oksigen|karbon dioksida;hidrogen
Tumbuhan menyerap air dari tanah melalui …|akar|bunga;daun
Organ yang memompa darah adalah …|jantung|paru-paru;ginjal
Organ yang menyaring darah dan menghasilkan urine adalah …|ginjal|lambung;jantung
Pertukaran oksigen terjadi di …|paru-paru|hati;usus besar
Sel darah yang melawan penyakit adalah sel darah …|putih|merah;biru
Sel darah yang membawa oksigen adalah sel darah …|merah|putih;biru
Bagian terkecil dari makhluk hidup disebut …|sel|organ;jaringan
Air mendidih pada suhu …|100 °C|50 °C;200 °C
Air membeku pada suhu …|0 °C|10 °C;100 °C
Perubahan dari cair menjadi gas disebut …|menguap|membeku;mencair
Perubahan dari padat menjadi cair disebut …|mencair|menguap;mengembun
Planet terbesar di tata surya adalah …|Jupiter|Mars;Bumi
Planet yang paling dekat dengan Matahari adalah …|Merkurius|Venus;Neptunus
Planet yang dijuluki planet merah adalah …|Mars|Saturnus;Uranus
Bumi mengelilingi Matahari selama kira-kira …|365 hari|30 hari;24 jam
Bumi berputar pada porosnya selama …|24 jam|12 jam;7 hari
Pusat tata surya adalah …|Matahari|Bumi;Bulan
Satuan gaya adalah …|newton|meter;liter
Alat untuk mengukur suhu adalah …|termometer|barometer;penggaris
Alat untuk mengukur massa adalah …|neraca|termometer;stopwatch
Benda jatuh ke bawah karena gaya …|gravitasi|magnet;gesek
Magnet dapat menarik benda dari …|besi|kayu;plastik
Benda yang mudah menghantarkan listrik disebut …|konduktor|isolator;katalis
Mana yang termasuk isolator?|karet|tembaga;besi
Rumus kimia air adalah …|H₂O|CO₂;O₂
Rumus kimia garam dapur adalah …|NaCl|H₂O;CO₂
Zat yang rasanya asam, seperti cuka, memiliki pH …|kurang dari 7|lebih dari 7;tepat 7
Hewan pemakan tumbuhan disebut …|herbivor|karnivor;omnivor
Hewan pemakan daging disebut …|karnivor|herbivor;produsen
Hewan yang bernapas dengan insang adalah …|ikan|paus;kura-kura
Paus termasuk kelompok …|mamalia|ikan;reptil
Kupu-kupu berubah dari ulat lewat proses …|metamorfosis|fotosintesis;fermentasi
Tape dan tempe dibuat lewat proses …|fermentasi|penguapan;penyaringan
Cahaya merambat paling cepat di …|ruang hampa|air;kaca
Petir terlihat dahulu, lalu terdengar, karena cahaya …|lebih cepat dari bunyi|lebih lambat dari bunyi;lebih berat dari bunyi
Vitamin yang banyak terdapat pada jeruk adalah vitamin …|C|D;K
Energi dari Matahari termasuk energi yang …|terbarukan|akan habis tahun ini;tidak bisa dipakai`,
ips:`Ibu kota Jepang adalah …|Tokyo|Seoul;Beijing
Ibu kota Malaysia adalah …|Kuala Lumpur|Bangkok;Manila
Benua terbesar di dunia adalah …|Asia|Afrika;Eropa
Benua yang tertutup es di kutub selatan adalah …|Antartika|Australia;Eropa
Samudra terluas di dunia adalah …|Pasifik|Hindia;Atlantik
Garis khayal yang membagi Bumi menjadi utara dan selatan adalah …|khatulistiwa|garis bujur;garis pantai
Kota yang dilalui garis khatulistiwa adalah …|Pontianak|Surabaya;Medan
Indonesia terletak di antara Benua Asia dan Benua …|Australia|Afrika;Eropa
Indonesia mempunyai dua musim, yaitu kemarau dan …|hujan|salju;gugur
Gunung tertinggi di Pulau Jawa adalah …|Semeru|Merapi;Bromo
Danau terbesar di Indonesia adalah Danau …|Toba|Batur;Singkarak
Selat antara Pulau Jawa dan Sumatra adalah Selat …|Sunda|Bali;Makassar
Selat antara Pulau Jawa dan Bali adalah Selat …|Bali|Sunda;Malaka
Zona waktu Kota Jakarta adalah …|WIB|WITA;WIT
Zona waktu Pulau Bali adalah …|WITA|WIB;WIT
Candi Buddha terbesar di dunia adalah …|Borobudur|Prambanan;Mendut
Candi Prambanan adalah peninggalan agama …|Hindu|Buddha;Islam
Patih Majapahit yang mengucapkan Sumpah Palapa adalah …|Gajah Mada|Hayam Wuruk;Ken Arok
Kerajaan Hindu tertua di Indonesia adalah …|Kutai|Majapahit;Demak
Kerajaan Sriwijaya berpusat di pulau …|Sumatra|Jawa;Bali
Kerajaan Islam pertama di Pulau Jawa adalah …|Demak|Majapahit;Singasari
Sumpah Pemuda diucapkan pada tahun …|1928|1945;1908
Perang Diponegoro terjadi di pulau …|Jawa|Kalimantan;Sumatra
R.A. Kartini berasal dari kota …|Jepara|Bandung;Padang
Konferensi Asia Afrika tahun 1955 diadakan di kota …|Bandung|Jakarta;Surabaya
Pertempuran 10 November 1945 terjadi di kota …|Surabaya|Semarang;Bandung
Wakil presiden pertama Indonesia adalah …|Mohammad Hatta|Soeharto;Ki Hajar Dewantara
Tokoh yang disebut Bapak Pendidikan Nasional adalah …|Ki Hajar Dewantara|Soekarno;Sutan Sjahrir
Kegiatan menghasilkan barang disebut …|produksi|konsumsi;distribusi
Kegiatan memakai barang disebut …|konsumsi|produksi;distribusi
Kegiatan menyalurkan barang disebut …|distribusi|produksi;konsumsi
Tempat bertemunya penjual dan pembeli disebut …|pasar|pabrik;gudang
Membeli barang dari luar negeri disebut …|impor|ekspor;barter
Menjual barang ke luar negeri disebut …|ekspor|impor;barter
Menukar barang dengan barang disebut …|barter|kredit;ekspor
Kenaikan harga barang secara umum disebut …|inflasi|tabungan;pajak
Mata uang Jepang adalah …|yen|won;ringgit
Bank sentral Indonesia adalah …|Bank Indonesia|Bank Mandiri;Bank Jakarta
Markas besar ASEAN berada di kota …|Jakarta|Singapura;Bangkok
Perbandingan jarak di peta dengan jarak sebenarnya disebut …|skala|legenda;judul`,
info:`Otak komputer yang mengolah data adalah …|CPU|monitor;printer
Alat untuk mengetik adalah …|keyboard|monitor;speaker
Alat untuk mencetak dokumen adalah …|printer|scanner;mouse
Printer termasuk perangkat …|output|input;penyimpanan
Mouse dan keyboard termasuk perangkat …|input|output;jaringan
Tombol singkat untuk menyalin adalah …|Ctrl + C|Ctrl + V;Ctrl + P
Tombol singkat untuk menempel adalah …|Ctrl + V|Ctrl + C;Ctrl + Z
Tombol singkat untuk membatalkan langkah terakhir adalah …|Ctrl + Z|Ctrl + S;Ctrl + A
Tombol singkat untuk menyimpan adalah …|Ctrl + S|Ctrl + X;Ctrl + P
Microsoft Excel dipakai terutama untuk …|mengolah angka dalam tabel|mengedit video;menggambar
Microsoft PowerPoint dipakai untuk membuat …|presentasi|surat suara;lagu
Di Excel, rumus selalu diawali tanda …|=|#;?
Rumus Excel untuk menjumlahkan adalah …|SUM|MAX;COUNT
Rumus Excel untuk rata-rata adalah …|AVERAGE|SUM;MIN
Chrome, Firefox, dan Safari adalah …|browser|virus;permainan
Google dan Bing adalah …|mesin pencari|sistem operasi;pengolah kata
Android dan Windows adalah …|sistem operasi|mesin pencari;perangkat keras
Alamat email selalu memuat tanda …|@|#;%
Kata sandi yang paling kuat adalah …|Kopi!Senja72|123456;tanggal lahir
Pesan palsu yang meminta kata sandi disebut …|phishing|streaming;browsing
Berita bohong di internet disebut …|hoaks|iklan;blog
Kode OTP dari bank boleh diberikan kepada …|tidak seorang pun|petugas yang menelepon;teman dekat
Program yang merusak komputer disebut …|virus|browser;folder
Program untuk melindungi komputer dari virus disebut …|antivirus|kalkulator;pemutar musik
Menyimpan file di internet disebut penyimpanan …|awan (cloud)|kertas;kabel
Salinan data untuk berjaga-jaga disebut …|backup|spam;login
Mana yang paling besar?|1 GB|1 MB;1 KB
Bilangan biner hanya memakai angka …|0 dan 1|1 dan 2;0 sampai 9
Urutan langkah untuk menyelesaikan masalah disebut …|algoritma|monitor;baterai
Bagan yang menunjukkan urutan langkah disebut …|flowchart|wallpaper;font
File berakhiran .jpg adalah file …|gambar|musik;teks
File berakhiran .mp3 adalah file …|suara|gambar;tabel
Email yang tidak diinginkan dan dikirim massal disebut …|spam|draf;arsip
Mengambil file dari internet ke perangkat kita disebut …|unduh (download)|unggah (upload);cetak
Jejak kegiatan kita di internet disebut jejak …|digital|kertas;suara
Jaringan tanpa kabel di rumah biasanya disebut …|Wi-Fi|USB;HDMI`,
pkn:`Pancasila terdiri dari … sila.|lima|empat;tujuh
Hari Lahir Pancasila diperingati setiap tanggal …|1 Juni|17 Agustus;1 Oktober
Indonesia merdeka pada tanggal …|17 Agustus 1945|1 Juni 1945;28 Oktober 1928
Teks Proklamasi dibacakan oleh …|Soekarno|Soeharto;Jenderal Sudirman
Bhinneka Tunggal Ika artinya …|berbeda-beda tetapi tetap satu|bersatu kita teguh;maju tak gentar
Lagu kebangsaan Indonesia adalah …|Indonesia Raya|Garuda Pancasila;Tanah Airku
Pencipta lagu Indonesia Raya adalah …|W.R. Supratman|Ibu Sud;Ismail Marzuki
Lambang sila pertama adalah …|bintang|rantai;padi dan kapas
Lambang sila kedua adalah …|rantai|bintang;kepala banteng
Lambang sila ketiga adalah …|pohon beringin|bintang;rantai
Lambang sila keempat adalah …|kepala banteng|pohon beringin;padi dan kapas
Lambang sila kelima adalah …|padi dan kapas|rantai;kepala banteng
Bunyi sila ketiga adalah …|Persatuan Indonesia|Ketuhanan Yang Maha Esa;Kemanusiaan yang adil dan beradab
Bunyi sila pertama adalah …|Ketuhanan Yang Maha Esa|Persatuan Indonesia;Keadilan sosial bagi seluruh rakyat Indonesia
Bentuk negara Indonesia adalah …|kesatuan|serikat;kerajaan
Bentuk pemerintahan Indonesia adalah …|republik|monarki;kekaisaran
Kepala negara Indonesia adalah …|presiden|gubernur;ketua MPR
Kekuasaan tertinggi di tangan rakyat disebut …|demokrasi|monarki;diktator
Lembaga yang membuat undang-undang bersama presiden adalah …|DPR|KPK;TNI
Kekuasaan membuat undang-undang disebut kekuasaan …|legislatif|eksekutif;yudikatif
Kekuasaan menjalankan undang-undang disebut kekuasaan …|eksekutif|legislatif;yudikatif
Kekuasaan mengadili disebut kekuasaan …|yudikatif|legislatif;eksekutif
Lembaga yang menyelenggarakan pemilu adalah …|KPU|KPK;BPK
Lembaga yang memberantas korupsi adalah …|KPK|KPU;BMKG
Presiden Indonesia dipilih setiap … tahun.|5|4;10
Provinsi dipimpin oleh seorang …|gubernur|bupati;camat
Kabupaten dipimpin oleh seorang …|bupati|gubernur;lurah
Umur paling sedikit untuk memiliki KTP adalah …|17 tahun|15 tahun;21 tahun
Hukum dasar tertulis negara Indonesia adalah …|UUD 1945|KUHP;Sumpah Pemuda
Hak memilih dalam pemilu disebut hak …|pilih|cipta;angket
Membayar pajak bagi warga negara adalah …|kewajiban|hak;hobi
Mendapat pendidikan bagi warga negara adalah …|hak|larangan;hukuman
Isi Sumpah Pemuda: bertanah air satu, berbangsa satu, dan menjunjung bahasa …|persatuan|daerah;asing
Warna bendera Indonesia adalah …|merah putih|putih merah;merah biru
Lambang negara Indonesia adalah burung …|garuda|cendrawasih;merpati
Pembukaan UUD 1945 terdiri dari … alinea.|empat|dua;tujuh
Mengambil keputusan bersama lewat pembicaraan disebut …|musyawarah|kompetisi;demonstrasi
Norma yang sanksinya penjara atau denda adalah norma …|hukum|kesopanan;kesusilaan`,
seni:`Warna primer adalah merah, kuning, dan …|biru|hijau;ungu
Biru dicampur kuning menjadi …|hijau|ungu;jingga
Merah dicampur kuning menjadi …|jingga|hijau;ungu
Merah dicampur biru menjadi …|ungu|hijau;jingga
Batik dibuat dengan bahan utama kain dan …|malam (lilin)|semen;kaca
Alat untuk melukis garis pada batik tulis adalah …|canting|pahat;jarum
Seni melipat kertas dari Jepang disebut …|origami|ikebana;kaligrafi
Seni menulis indah disebut …|kaligrafi|origami;mozaik
Karya dari potongan kecil yang ditempel, seperti keramik, disebut …|mozaik|patung;sketsa
Gambar kasar sebelum gambar jadi disebut …|sketsa|poster;patung
Karya seni tiga dimensi adalah …|patung|lukisan;poster
Lukisan “Monalisa” adalah karya …|Leonardo da Vinci|Affandi;Picasso
Affandi terkenal sebagai seorang …|pelukis|penyanyi;penari
Raden Saleh terkenal sebagai seorang …|pelukis|dalang;pemain biola
Angklung berasal dari daerah …|Jawa Barat|Papua;Bali
Angklung dimainkan dengan cara …|digoyangkan|ditiup;dipetik
Alat musik sasando berasal dari …|Nusa Tenggara Timur|Aceh;Jawa Tengah
Tifa adalah alat musik dari …|Papua dan Maluku|Jawa Barat;Sumatra Barat
Kolintang berasal dari …|Sulawesi Utara|Bali;Aceh
Seruling dimainkan dengan cara …|ditiup|dipukul;digesek
Biola dimainkan dengan cara …|digesek|ditiup;dipukul
Gitar pada umumnya memiliki … senar.|enam|empat;delapan
Tari Kecak berasal dari …|Bali|Betawi;Aceh
Tari Saman berasal dari …|Aceh|Bali;Papua
Tari Piring berasal dari …|Sumatra Barat|Jawa Timur;Maluku
Reog berasal dari kota …|Ponorogo|Solo;Malang
Tari Jaipong berasal dari …|Jawa Barat|Aceh;Papua
Ondel-ondel adalah kesenian dari …|Betawi|Madura;Bali
Orang yang memainkan wayang kulit disebut …|dalang|sinden;konduktor
Penyanyi perempuan dalam gamelan disebut …|sinden|dalang;pawang
Cepat lambatnya lagu disebut …|tempo|nada;lirik
Tanda musik “forte” artinya …|keras|lembut;lambat
Tanda musik “piano” artinya …|lembut|keras;cepat
Menyanyi seorang diri disebut …|solo|duet;trio
Menyanyi bersama dengan beberapa suara disebut …|paduan suara|solo;monolog
Orang yang memimpin orkestra disebut …|konduktor|produser;sutradara
Orang yang memimpin pembuatan film disebut …|sutradara|konduktor;dalang
Rumah Gadang adalah rumah adat dari …|Sumatra Barat|Papua;Jawa Timur
Lagu “Ampar-Ampar Pisang” berasal dari …|Kalimantan Selatan|Maluku;Bali
Lagu “Apuse” berasal dari …|Papua|Jawa Barat;Aceh`,
arab:`“Kitaabun” artinya …|buku|pintu;rumah
“Qalamun” artinya …|pena|meja;tas
“Baitun” artinya …|rumah|sekolah;pasar
“Madrasatun” artinya …|sekolah|masjid;rumah
“Baabun” artinya …|pintu|jendela;lantai
“Kursiyyun” artinya …|kursi|meja;lemari
“Ustaadzun” artinya …|guru|murid;dokter
“Thaalibun” artinya …|murid|guru;petani
“Ummun” artinya …|ibu|ayah;kakek
“Abun” artinya …|ayah|ibu;paman
“Maa’un” artinya …|air|api;susu
“Labanun” artinya …|susu|roti;teh
“Syamsun” artinya …|matahari|bulan;bintang
“Qamarun” artinya …|bulan|matahari;hujan
“Yaumun” artinya …|hari|tahun;jam
“Waahidun” adalah angka …|satu|dua;sepuluh
“Itsnaani” adalah angka …|dua|tiga;enam
“Tsalaatsatun” adalah angka …|tiga|delapan;lima
“Khamsatun” adalah angka …|lima|empat;tujuh
“Sab’atun” adalah angka …|tujuh|sembilan;dua
“’Asyaratun” adalah angka …|sepuluh|satu;delapan
“Abyadhu” artinya warna …|putih|hitam;merah
“Aswadu” artinya warna …|hitam|putih;hijau
“Ahmaru” artinya warna …|merah|biru;kuning
“Akhdharu” artinya warna …|hijau|merah;putih
“Syukran” artinya …|terima kasih|selamat pagi;permisi
“’Afwan” dipakai untuk menjawab …|terima kasih|siapa namamu;selamat tidur
“Shabaahal khair” artinya …|selamat pagi|selamat malam;selamat makan
“Masaa’al khair” artinya …|selamat sore|selamat pagi;terima kasih
“Ahlan wa sahlan” artinya …|selamat datang|selamat jalan;selamat tidur
“Ma’as salaamah” artinya …|selamat jalan|selamat datang;selamat makan
“Kaifa haaluk?” artinya …|apa kabar?|siapa namamu?;di mana rumahmu?
“Masmuka?” artinya …|siapa namamu?|apa kabar?;berapa umurmu?
“Ismii Ahmad” artinya …|namaku Ahmad|rumah Ahmad;Ahmad pergi
“Na’am” artinya …|ya|tidak;mungkin
“Laa” artinya …|tidak|ya;nanti
“Kabiirun” artinya …|besar|kecil;baru
“Jadiidun” artinya …|baru|lama;mahal`,
fikih:`Salat wajib dalam sehari semalam ada … waktu.|lima|tiga;tujuh
Salat Subuh terdiri dari … rakaat.|dua|tiga;empat
Salat Magrib terdiri dari … rakaat.|tiga|dua;empat
Salat Isya terdiri dari … rakaat.|empat|dua;tiga
Jumlah rakaat salat wajib dalam sehari adalah …|17|15;20
Salat dimulai dengan …|takbiratul ihram|rukuk;salam
Salat diakhiri dengan …|salam|sujud;rukuk
Surah yang wajib dibaca di setiap rakaat adalah …|Al-Fatihah|Al-Kautsar;Yasin
Pengganti wudu ketika tidak ada air adalah …|tayamum|istinja;mandi
Tayamum dilakukan dengan …|debu yang suci|daun;air garam
Mana yang membatalkan wudu?|buang angin|berbicara;tersenyum
Menggabungkan dua salat dalam satu waktu disebut …|jamak|qasar;qada
Meringkas salat empat rakaat menjadi dua disebut …|qasar|jamak;sunah
Orang yang memimpin salat berjemaah disebut …|imam|makmum;khatib
Orang yang mengikuti imam disebut …|makmum|muazin;khatib
Orang yang mengumandangkan azan disebut …|muazin|khatib;imam
Puasa wajib dilakukan pada bulan …|Ramadan|Syawal;Rajab
Puasa enam hari setelah Idulfitri dilakukan pada bulan …|Syawal|Muharam;Safar
Makan sebelum fajar untuk berpuasa disebut …|sahur|buka puasa;akikah
Zakat yang dibayar pada akhir Ramadan disebut zakat …|fitrah|perdagangan;pertanian
Besar zakat fitrah untuk satu orang kira-kira … beras.|2,5 kg|1 kg;10 kg
Zakat harta emas dikeluarkan sebesar …|2,5%|10%;50%
Orang yang berhak menerima zakat disebut …|mustahik|muzaki;makmum
Orang yang mengeluarkan zakat disebut …|muzaki|mustahik;muazin
Haji dilakukan di kota …|Makkah|Kairo;Baghdad
Mengelilingi Ka’bah tujuh kali disebut …|tawaf|sai;wukuf
Berjalan antara Safa dan Marwah disebut …|sai|tawaf;wukuf
Wukuf dilakukan di …|Arafah|Mina;Madinah
Hewan kurban disembelih pada hari raya …|Iduladha|Idulfitri;Maulid
Menyembelih kambing karena kelahiran anak disebut …|akikah|kurban;fidiah
Perbuatan yang berpahala jika dikerjakan dan berdosa jika ditinggalkan hukumnya …|wajib|sunah;mubah
Perbuatan yang berpahala jika dikerjakan dan tidak berdosa jika ditinggalkan hukumnya …|sunah|wajib;haram
Tambahan yang dilarang dalam utang piutang disebut …|riba|sedekah;infak
Salat Jumat terdiri dari … rakaat.|dua|tiga;empat
Salat malam khusus di bulan Ramadan disebut salat …|Tarawih|Duha;Istiska
Salat sunah di pagi hari setelah matahari naik adalah salat …|Duha|Witir;Tarawih`,
pai:`Rukun iman ada …|enam|lima;tujuh
Rukun Islam ada …|lima|enam;empat
Kitab suci umat Islam adalah …|Al-Qur’an|Zabur;Taurat
Kitab Taurat diturunkan kepada Nabi …|Musa|Isa;Daud
Kitab Zabur diturunkan kepada Nabi …|Daud|Musa;Isa
Kitab Injil diturunkan kepada Nabi …|Isa|Daud;Ibrahim
Malaikat yang menyampaikan wahyu adalah …|Jibril|Mikail;Izrail
Malaikat yang mengatur rezeki dan hujan adalah …|Mikail|Israfil;Jibril
Malaikat pencabut nyawa adalah …|Izrail|Israfil;Mikail
Malaikat peniup sangkakala adalah …|Israfil|Izrail;Ridwan
Malaikat penjaga surga adalah …|Ridwan|Malik;Munkar
Jumlah surah dalam Al-Qur’an adalah …|114|30;99
Al-Qur’an terdiri dari … juz.|30|20;114
Surah pertama dalam Al-Qur’an adalah …|Al-Fatihah|An-Nas;Al-Baqarah
Surah terakhir dalam Al-Qur’an adalah …|An-Nas|Al-Ikhlas;Al-Fatihah
Surah terpanjang dalam Al-Qur’an adalah …|Al-Baqarah|Yasin;Al-Kautsar
Wahyu pertama turun di Gua …|Hira|Tsur;Uhud
Nabi Muhammad saw. lahir di kota …|Makkah|Madinah;Yerusalem
Nabi Muhammad saw. hijrah dari Makkah ke …|Madinah|Mesir;Syam
Ayah Nabi Muhammad saw. bernama …|Abdullah|Abu Bakar;Hamzah
Ibu Nabi Muhammad saw. bernama …|Aminah|Khadijah;Fatimah
Istri pertama Nabi Muhammad saw. adalah …|Khadijah|Aisyah;Aminah
Khalifah pertama setelah Nabi Muhammad saw. adalah …|Abu Bakar|Umar bin Khattab;Ali bin Abi Thalib
Nabi yang membuat kapal besar adalah Nabi …|Nuh|Yunus;Idris
Nabi yang ditelan ikan besar adalah Nabi …|Yunus|Nuh;Yusuf
Nabi yang membelah laut dengan tongkatnya adalah Nabi …|Musa|Isa;Sulaiman
Nabi yang mengerti bahasa hewan adalah Nabi …|Sulaiman|Ayub;Adam
Nabi yang terkenal sangat sabar saat sakit adalah Nabi …|Ayub|Yusuf;Daud
Nabi yang selamat dari api adalah Nabi …|Ibrahim|Musa;Zakaria
Manusia pertama adalah Nabi …|Adam|Idris;Ibrahim
Percaya kepada takdir adalah rukun iman ke- …|enam|tiga;satu
Asmaulhusna berjumlah …|99|25;114
“Ar-Rahman” artinya Allah Maha …|Pengasih|Mendengar;Melihat
“As-Sami’” artinya Allah Maha …|Mendengar|Melihat;Pengasih
Sikap jujur dalam Islam disebut …|sidik|kizib;riya
Memuji diri agar dilihat orang lain disebut …|riya|ikhlas;sabar
Malam yang lebih baik dari seribu bulan disebut …|Lailatulqadar|Nuzululqur’an;Isra Mikraj
Bulan pertama dalam kalender Hijriah adalah …|Muharam|Ramadan;Zulhijah`,
// Javanese stands between { and }.
jawa:`Basa krama “{mangan}” (makan) adalah …|{nedha}|{tilem};{tumbas}
Basa krama “{turu}” (tidur) adalah …|{tilem}|{nedha};{mlampah}
Basa krama “{lunga}” (pergi) adalah …|{kesah}|{dugi};{lenggah}
Basa krama “{tuku}” (membeli) adalah …|{tumbas}|{sade};{tilem}
Basa krama “{omah}” (rumah) adalah …|{griya}|{margi};{toya}
Basa krama “{banyu}” (air) adalah …|{toya}|{sekul};{griya}
Basa krama “{sega}” (nasi) adalah …|{sekul}|{toya};{ulam}
Basa krama “{iya}” adalah …|{inggih}|{mboten};{menapa}
Basa krama “{ora}” (tidak) adalah …|{mboten}|{inggih};{sampun}
Basa krama “{wis}” (sudah) adalah …|{sampun}|{dereng};{badhe}
Basa krama “{apa}” adalah …|{menapa}|{sinten};{pundi}
Basa krama “{sapa}” (siapa) adalah …|{sinten}|{menapa};{pinten}
Basa krama “{papat}” (empat) adalah …|{sekawan}|{gangsal};{tiga}
Basa krama “{lima}” adalah …|{gangsal}|{sekawan};{sedasa}
Basa krama “{gedhe}” (besar) adalah …|{ageng}|{alit};{awrat}
Krama inggil “{mangan}” untuk Bapak dan Ibu adalah …|{dhahar}|{sare};{siram}
Krama inggil “{turu}” untuk Bapak dan Ibu adalah …|{sare}|{dhahar};{tindak}
Krama inggil “{lunga}” untuk Bapak dan Ibu adalah …|{tindak}|{sare};{siram}
Krama inggil “{adus}” (mandi) untuk Bapak dan Ibu adalah …|{siram}|{dhahar};{tindak}
“{Matur nuwun}” artinya …|terima kasih|permisi;selamat pagi
“{Sugeng enjing}” artinya …|selamat pagi|selamat malam;selamat jalan
“{Sugeng rawuh}” artinya …|selamat datang|selamat tidur;selamat makan
“{Seket}” adalah angka …|50|25;60
“{Selawe}” adalah angka …|25|50;15
“{Sewidak}” adalah angka …|60|50;16
Anak sapi dalam bahasa Jawa disebut …|{pedhet}|{cempe};{kirik}
Anak kambing dalam bahasa Jawa disebut …|{cempe}|{kuthuk};{pedhet}
Anak ayam dalam bahasa Jawa disebut …|{kuthuk}|{meri};{cemeng}
Anak kucing dalam bahasa Jawa disebut …|{cemeng}|{kirik};{belo}
“{Alon-alon waton kelakon}” artinya …|pelan-pelan asal tercapai|cepat-cepat supaya selesai;malas bekerja
“{Jer basuki mawa beya}” artinya …|keberhasilan perlu pengorbanan|orang kaya harus hemat;hidup rukun itu indah
“{Becik ketitik, ala ketara}” artinya …|baik dan buruk akhirnya terlihat|orang baik selalu kaya;yang jauh jadi dekat
“{Adigang, adigung, adiguna}” menggambarkan sifat …|sombong|sabar;pemalu
Jumlah Pandhawa ada …|lima|tiga;seratus
Ayah Gathotkaca adalah …|{Werkudara}|{Janaka};{Nakula}
{Semar}, {Gareng}, {Petruk}, dan … adalah {punakawan}.|{Bagong}|{Togog};{Duryudana}
Aksara Jawa dasar ({hanacaraka}) berjumlah …|20|26;10
Hari pasaran Jawa ada …|lima|tujuh;tiga
Hari pasaran setelah {Legi} adalah …|{Pahing}|{Wage};{Kliwon}
Tembang {Gundul-gundul Pacul} berasal dari …|Jawa Tengah|Bali;Papua`};
// ---- Making a question ----
const html=x=>`<p class="read">${x}</p>`,ask=x=>`<p class="qask">${x}</p>`,jv=x=>x.replace(/\{([^}]*)\}/g,(_,w)=>J(w)),bare=x=>x.replace(/ *… */g,', ').replace(/, $/,'.').replace(/[“”]/g,'');
const line=(l,f)=>{const[t,a,w]=l.split('|');return f(t,a,w.split(';'))},of=(t,f)=>t.split('\n').map(l=>()=>line(l,f));
const Q=(ask,say,a,wrong)=>({t:'num',ask,say,a,o:mix([a,...wrong])});
export const BANK={
math:MATHS.map(m=>()=>{let x;do x=m();while(new Set([x[1],...x[2]]).size<3);const[t,a,w,s]=x,big=t.startsWith('<span'),i=t.indexOf('</span>')+7;return Q(big?t.slice(0,i)+(t.length>i?ask(t.slice(i)):''):html(t),[T('id:','')+(s||say(t))],a,w)}),
eng:[...of(GAPS,(t,a,w)=>Q(html(t)+ask('Lengkapi kalimatnya.'),['id:Lengkapi kalimatnya.',bare(t)],a,w)),...of(MEANS,(t,a,w)=>Q(html(t)+ask('Apa artinya?'),[t,'id:Apa artinya?'],a,w))],
...Object.fromEntries(Object.entries(LISTS).map(([k,t])=>[k,of(t,(t,a,w)=>Q(html(jv(t)),['id:'+bare(jv(t))],jv(a),w.map(jv)))]))};
// Subjects of SMP that the children do not have. They are always there.
const OWN=['ipa','ips'];
// The questions of a subject come in a mixed order. One that was asked waits until three quarters of the others have been asked, also in the next game: the numbers of those that wait are kept on this phone.
const KEY='kapten-smp';let gone={},turn=[],last='';try{const o=JSON.parse(localStorage.getItem(KEY));if(o&&typeof o==='object')gone=o}catch(e){}
// subs: the subjects that at least one child of the family can see. The subjects take turns in a mixed order.
export const grownQuestion=subs=>{const all=[...subs.filter(s=>BANK[s]),...OWN];turn=turn.filter(s=>all.includes(s));
if(!turn.length){turn=mix(all);if(turn[0]===last)turn.push(turn.shift())}
const sub=last=turn.shift(),l=BANK[sub],off=(Array.isArray(gone[sub])?gone[sub]:[]).slice(-Math.floor(l.length*.75)),i=mix([...l.keys()].filter(i=>!off.includes(i)))[0];
gone[sub]=[...off,i];try{localStorage.setItem(KEY,JSON.stringify(gone))}catch(e){}
speakEn(false);return{...l[i](),sub}};
