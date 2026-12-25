// Bahasa Indonesia, second half: sentences, stories, rhymes and proverbs, and texts for every day. See indo.js for how it works. All texts and rhymes are our own.
// Add skills at the END of a topic, because k is made from the place in the list.
import{P,svg}from'./art.js';
import{mix}from'./quiz.js';
import{some,any,cap,text,ask,q,maker,bank,two,sort,order}from'./civic.js';
import{texts,means}from'./reading.js';
import{note,after}from'./islam.js';
import{rule,which}from'./indo.js';
const FIRST='Yang pertama di paling bawah';

// ---- 5. Sentences ----
const LAKU='run|berlari;swim|berenang;sleep|tidur;climb|memanjat;dance|menari;write|menulis;cooking|memasak;cry|menangis;laugh|tertawa;shower|mandi;sit|duduk'.split(';').map(x=>x.split('|'));
const sedang=()=>{const l=some(LAKU,7);return[...l.slice(0,3).map(([p,s])=>({t:'teach',text:`Dia sedang ${s}.`,art:svg(P[p]),say:[`Dia sedang ${s}.`]})),...mix(l).map(([p,s],i)=>{const o=some(LAKU.filter(x=>x[0]!==p),2);return i%2?q(svg(P[p])+text('Dia sedang …'),'Dia sedang apa?',s,o.map(x=>x[1]),{after:`Dia sedang ${s}`}):q(text(`Dia sedang ${s}.`),`Dia sedang ${s}. Mana gambarnya?`,svg(P[p]),o.map(x=>svg(P[x[0]])),{after:s})})]};
const parts=(rule_,names,l)=>()=>some(l,8).map(x=>{const w=x.split('/'),i=Math.random()*names.length|0;return q(ask(rule_.replace('*',names[i][0]))+text(w.join(' ')+'.'),`${w.join(' ')}. ${rule_.replace('*',names[i][0])}`,w[i],w.filter((_,j)=>j!==i),{after:`${names[i][0]}: ${w[i]}`})});
export const kalimatku=maker('ika',[
[0,'Dia sedang apa?','What are they doing?',sedang],
[0,'Aku, kamu, dia, kami','I, you, he or she, we',after([note('Kata ganti orang','<b>aku</b> atau <b>saya</b>: diri sendiri','<b>kamu</b>: teman bicara','<b>dia</b>: orang lain','<b>kami</b> dan <b>kita</b>: beberapa orang')],bank(`Budi bercerita tentang dirinya. Ia berkata, “… suka bola.”|Aku|Dia;Mereka
Siti menunjuk temannya yang jauh. “… sedang membaca.”|Dia|Aku;Kamu
Ani bertanya kepada Rina, “Siapa nama …?”|kamu|aku;mereka
Kepada Bu Guru, kita berkata, “… sudah selesai, Bu.”|Saya|Kamu;Dia
Tono dan Dodi bercerita kepada Ibu, “… tadi bermain bola.”|Kami|Dia;Kamu
Ada tiga anak di sana. … sedang bermain.|Mereka|Aku;Kamu
Ibu mengajak semua anaknya, “Ayo, … makan bersama!”|kita|dia;mereka
Nenek datang. … membawa kue.|Beliau|Kamu;Kami`))],
[0,'Ajakan atau larangan?','Let’s, or don’t?',two('Ini ajakan atau larangan?','ajakan','larangan','Ayo bermain!;Mari kita makan!;Ayo membaca buku!;Yuk, menyiram bunga!;Mari bekerja sama!;Ayo berangkat!','Jangan berlari di tangga!;Dilarang masuk!;Jangan membuang sampah di sini!;Dilarang memetik bunga!;Jangan bermain api!')],
[0,'Jawab pertanyaannya','Answer the question',bank(`Siapa yang mengajar di sekolah?|Bu Guru|di kelas;pagi hari#teacher
Di mana ikan hidup?|di air|kucing;setiap hari#fish
Kapan kita sarapan?|pagi hari|di dapur;Ibu#sunrise
Apa yang kamu minum?|susu|di meja;Kakak#milk
Berapa roda sepeda?|dua|biru;di jalan#bicycle
Di mana kita membeli sayur?|di pasar|wortel;kemarin#carrot
Siapa yang memeriksa orang sakit?|dokter|di rumah sakit;obat#doctor
Kapan bulan tampak terang?|malam hari|di langit;bulat#moon
Apa warna pisang yang matang?|kuning|manis;panjang#banana`)],
[1,'Berita, tanya, atau perintah?','Telling, asking or ordering?',which('Kalimat apa ini?',`Adik tidur di kamar.|kalimat berita|kalimat tanya;kalimat perintah
Kereta berangkat pukul tujuh.|kalimat berita|kalimat tanya;kalimat perintah
Kucing itu berwarna hitam.|kalimat berita|kalimat tanya;kalimat perintah
Di mana kamu tinggal?|kalimat tanya|kalimat berita;kalimat perintah
Mengapa kamu terlambat?|kalimat tanya|kalimat berita;kalimat perintah
Apakah hari ini hujan?|kalimat tanya|kalimat berita;kalimat perintah
Tutup pintunya!|kalimat perintah|kalimat berita;kalimat tanya
Bacalah dengan keras!|kalimat perintah|kalimat berita;kalimat tanya
Bersihkan mejamu!|kalimat perintah|kalimat berita;kalimat tanya`)],
[1,'Subjek, predikat, objek','Subject, verb, object',after([note('Bagian kalimat','<b>Subjek</b>: siapa atau apa yang dibicarakan.','<b>Predikat</b>: melakukan apa.','<b>Objek</b>: yang dikenai perbuatan.'),note('Contoh','<b>Ibu</b> memasak nasi. Subjek: Ibu.','Ibu <b>memasak</b> nasi. Predikat: memasak.','Ibu memasak <b>nasi</b>. Objek: nasi.')],parts('Mana *nya?',[['subjek'],['predikat'],['objek']],['Ibu/memasak/sayur','Adik/minum/susu','Kakak/membaca/buku','Ayah/mencuci/mobil','Paman/menanam/padi','Rani/menyiram/bunga','Tono/menendang/bola','Nenek/menjahit/baju','Kucing/mengejar/tikus','Bu Guru/memeriksa/tugas']))],
[1,'Keterangan waktu dan tempat','When and where',which('Kata yang dicetak tebal menunjukkan apa?',`Kami berenang <b>di sungai</b>.|tempat|waktu;cara
Ayah pulang <b>nanti malam</b>.|waktu|tempat;cara
Rina belajar <b>dengan rajin</b>.|cara|tempat;waktu
<b>Kemarin</b> hujan turun deras.|waktu|tempat;cara
Kakek tinggal <b>di desa</b>.|tempat|waktu;cara
Siput berjalan <b>pelan-pelan</b>.|cara|waktu;tempat
Kami upacara <b>setiap Senin</b>.|waktu|cara;tempat
Burung bersarang <b>di atas pohon</b>.|tempat|cara;waktu`)],
[1,'Ajakan, larangan, dan anjuran','Invite, forbid, advise',after([note('Tiga macam kalimat','<b>Ajakan</b>: ayo, mari','<b>Larangan</b>: jangan, dilarang','<b>Anjuran</b>: sebaiknya, hendaklah')],which('Kalimat apa ini?',`Ayo menabung sejak kecil!|ajakan|larangan;anjuran
Mari menjaga kebersihan kelas!|ajakan|larangan;anjuran
Mari kita tanam pohon!|ajakan|larangan;anjuran
Jangan bermain di jalan raya!|larangan|ajakan;anjuran
Dilarang memberi makan hewan!|larangan|ajakan;anjuran
Dilarang berisik di perpustakaan!|larangan|ajakan;anjuran
Sebaiknya kamu tidur lebih awal.|anjuran|larangan;ajakan
Hendaklah kita berkata jujur.|anjuran|larangan;ajakan
Sebaiknya bawalah payung.|anjuran|larangan;ajakan`))],
[1,'Kalimat aktif dan pasif','Active and passive',after([note('Aktif dan pasif','<b>Aktif</b>: subjek melakukan. Adik <b>memakan</b> kue.','<b>Pasif</b>: subjek dikenai. Kue <b>dimakan</b> Adik.')],two('Kalimat aktif atau pasif?','aktif','pasif','Ibu memasak nasi;Kakak menulis surat;Budi membuka jendela;Ayah memperbaiki kursi;Rina memetik bunga;Kucing mengejar tikus','Nasi dimasak Ibu;Surat ditulis Kakak;Jendela dibuka Budi;Bunga dipetik Rina;Bola ditendang Tono'))],
[2,'Ubah menjadi kalimat pasif','Make it passive',which('Apa kalimat pasifnya?',`Ibu membeli ikan.|Ikan dibeli oleh Ibu.|Ibu dibeli oleh ikan.;Ikan membeli Ibu.
Tono memukul bedug.|Bedug dipukul oleh Tono.|Bedug memukul Tono.;Tono dipukul oleh bedug.
Petani menanam jagung.|Jagung ditanam oleh petani.|Petani ditanam oleh jagung.;Jagung menanam petani.
Kakak menyapu lantai.|Lantai disapu oleh Kakak.|Kakak disapu oleh lantai.;Lantai menyapu Kakak.
Siti menggambar rumah.|Rumah digambar oleh Siti.|Siti digambar oleh rumah.;Rumah menggambar Siti.
Dokter memeriksa pasien.|Pasien diperiksa oleh dokter.|Dokter diperiksa oleh pasien.;Pasien memeriksa dokter.
Montir memperbaiki mobil.|Mobil diperbaiki oleh montir.|Montir diperbaiki oleh mobil.;Mobil memperbaiki montir.`)],
[2,'Perlu objek atau tidak?','Does it need an object?',after([note('Transitif dan intransitif','<b>Transitif</b> perlu objek: Ibu membeli … (apa?)','<b>Intransitif</b> tidak perlu objek: Adik tidur.')],two('Kalimat ini punya objek atau tidak?','punya objek','tanpa objek','Ayah membaca koran;Rina memotong kertas;Paman memancing ikan;Kakak mencuci piring;Ibu memeluk Adik','Bayi itu menangis;Burung terbang tinggi;Kami berenang di laut;Kakek duduk di teras;Kereta berhenti di stasiun'))],
[2,'Kalimat majemuk','Joining sentences',rule([['Kalimat majemuk','Dua kalimat digabung dengan kata penghubung.','<b>dan</b>: menambah','<b>tetapi, sedangkan</b>: berlawanan','<b>sehingga</b>: akibat','<b>atau</b>: pilihan']],`Rani menyapu … Tono mengepel.|dan|sehingga;tetapi
Jalan itu licin, … Ayah berjalan pelan.|sehingga|atau;tetapi
Kakak suka teh, … Adik suka susu.|sedangkan|sehingga;karena
Kamu naik sepeda … berjalan kaki? Pilihlah!|atau|sehingga;sedangkan
Tubuhnya kecil, … tenaganya besar.|tetapi|sehingga;atau
Ia belajar setiap hari … nilainya naik.|sehingga|tetapi;atau
Hujan sangat deras … sungai meluap.|sehingga|atau;sedangkan
Musim kemarau panas, … musim hujan sejuk.|sedangkan|sehingga;atau`)],
[2,'Kalimat efektif','Clear sentences',after([note('Kalimat efektif','Kalimat efektif jelas dan tidak memakai kata yang berlebihan.','naik <b>ke atas</b>: cukup naik','<b>sangat</b> indah <b>sekali</b>: pilih salah satu')],which('Mana kalimat yang tidak berlebihan?',`Gunung|Gunung itu sangat indah.|Gunung itu sangat indah sekali.;Gunung itu amat sangat indah.
Siswa|Para siswa berbaris.|Para siswa-siswa berbaris.;Semua para siswa berbaris.
Tangga|Kami naik tangga.|Kami naik ke atas tangga atas.;Kami naik ke atas tangga.
Belajar|Belajarlah supaya pandai.|Belajarlah agar supaya pandai.;Belajarlah supaya agar pandai.
Anak-anak|Banyak anak bermain di taman.|Banyak anak-anak bermain di taman.;Banyak para anak bermain di taman.
Hujan|Hujan turun sejak pagi.|Hujan turun mulai sejak dari pagi.;Hujan turun ke bawah sejak pagi.
Berjuang|Mereka berjuang demi bangsa.|Mereka berjuang demi untuk bangsa.;Mereka berjuang untuk demi bangsa.`))]]);

// ---- 6. Stories and what a text says ----
const PLACE=bank(`Ada pasir, ombak, dan kerang. Tempat apa ini?|pantai|gunung;sekolah
Ada papan tulis, meja, dan guru. Tempat apa ini?|sekolah|pasar;kebun
Ada dokter, perawat, dan obat. Tempat apa ini?|rumah sakit|stasiun;pantai
Ada gajah, singa, dan kandang. Tempat apa ini?|kebun binatang|kantor pos;dapur
Ada kompor, panci, dan wajan. Tempat apa ini?|dapur|kamar tidur;taman
Ada ayunan dan perosotan. Tempat apa ini?|taman bermain|rumah sakit;sawah
Ada banyak rak buku. Kita tidak boleh berisik. Tempat apa ini?|perpustakaan|pasar;stadion
Ada penjual sayur, ikan, dan buah. Tempat apa ini?|pasar|perpustakaan;pantai
Ada rel dan kereta. Tempat apa ini?|stasiun|bandara;sungai`);
export const cerita=maker('ice',[
[0,'Dengar cerita kecil','Listen to a little story',texts('id:',
['Kucing Lala','cat','Lala punya kucing. Namanya Mimi. Mimi suka minum susu.','Siapa nama kucing Lala?|Mimi|Lala;Budi','Apa yang disukai Mimi?|susu|kue;teh'],
['Hujan','umbrella','Hari ini hujan. Dodi memakai payung merah. Kakinya basah.','Bagaimana cuaca hari ini?|hujan|panas;berangin','Apa warna payung Dodi?|merah|biru;hijau'],
['Di pasar','basket','Ibu pergi ke pasar. Ibu membeli wortel dan ikan. Keranjangnya penuh.','Ke mana Ibu pergi?|ke pasar|ke sekolah;ke kebun','Apa yang dibeli Ibu?|wortel dan ikan|roti dan susu;baju dan topi'],
['Bebek kecil','duck','Bebek kecil belajar berenang. Awalnya ia takut. Ibunya menemani. Sekarang ia bisa!','Bebek kecil belajar apa?|berenang|terbang;bernyanyi','Siapa yang menemani?|ibunya|temannya;kakeknya'],
['Kue Nenek','cake','Nenek membuat kue. Siti membantu mengaduk. Kuenya harum. Mereka makan bersama.','Siapa yang membuat kue?|Nenek|Ayah;Paman','Apa yang dilakukan Siti?|mengaduk|mencuci;tidur'])],
[0,'Urutan cerita','Put the story in order',order(FIRST,['Rani bangun tidur;Rani mandi;Rani berangkat sekolah','Telur menetas;Anak ayam keluar;Anak ayam mencari makan','Benih ditanam;Tunas tumbuh;Bunga mekar','Awan menjadi gelap;Hujan turun;Pelangi muncul','Ibu membeli telur;Ibu memasak telur;Kami makan telur','Tono jatuh;Lututnya luka;Kakak mengobatinya'])],
[0,'Tebak tempatnya','Guess the place',PLACE],
[0,'Nyata atau khayalan?','Real or made up?',two('Bisa terjadi sungguhan?','nyata','khayalan','Ayam bertelur;Anak bermain bola;Hujan membasahi jalan;Kucing mengejar tikus;Petani menanam padi;Ibu memasak sayur','Gajah terbang dengan sayap;Pohon berjalan ke sekolah;Ikan mengendarai sepeda;Batu menyanyikan lagu;Kelinci memakai roket ke bulan')],
[1,'Cerita dan pertanyaan','Stories and questions',texts('id:',
['Payung untuk berdua','umbrella','Sepulang sekolah hujan turun. Wati lupa membawa payung. Ia berdiri di depan kelas dan menunggu. Lalu Sari datang. “Ayo, payungku cukup untuk berdua,” katanya. Mereka berjalan pelan-pelan supaya tidak basah.','Mengapa Wati menunggu di depan kelas?|Ia tidak membawa payung.|Ia menunggu ibunya.;Kelasnya terkunci.','Bagaimana sifat Sari?|suka menolong|pemarah;pelit','Mengapa mereka berjalan pelan-pelan?|supaya tidak basah|karena lelah;karena gelap'],
['Layang-layang Damar','kitepic','Damar membuat layang-layang dari bambu dan kertas. Pada percobaan pertama, layang-layangnya jatuh. Ekornya terlalu pendek. Damar menambah ekornya, lalu mencoba lagi. Layang-layang itu terbang tinggi.','Dari apa layang-layang dibuat?|bambu dan kertas|kain dan kayu;daun dan tali','Mengapa layang-layang itu jatuh?|Ekornya terlalu pendek.|Anginnya berhenti.;Talinya putus.','Apa yang dilakukan Damar sesudah gagal?|memperbaikinya dan mencoba lagi|membuangnya;membeli yang baru'],
['Kebun di kaleng bekas','plant','Kelas tiga mengumpulkan kaleng bekas. Mereka melubangi bagian bawahnya, mengisi tanah, dan menanam cabai. Setiap pagi satu kelompok menyiramnya. Dua bulan kemudian cabai pertama dipetik dan diberikan kepada penjaga sekolah.','Apa yang ditanam?|cabai|tomat;bunga','Kapan tanaman disiram?|setiap pagi|setiap malam;seminggu sekali','Untuk siapa cabai pertama?|penjaga sekolah|kepala sekolah;penjual sayur'],
['Sepatu yang tertukar','shoe','Selesai salat di musala sekolah, Irfan memakai sepatunya. Sepatu itu terasa sempit. Ternyata sepatu Hadi sama warnanya. Irfan kembali dan menemukan Hadi yang sedang bingung. Mereka tertawa, lalu menulis nama di sepatu masing-masing.','Mengapa sepatu itu terasa sempit?|Itu sepatu Hadi.|Kaki Irfan bengkak.;Sepatunya basah.','Mengapa sepatunya bisa tertukar?|Warnanya sama.|Tempatnya gelap.;Hadi sengaja menukarnya.','Supaya tidak tertukar lagi, mereka …|menulis nama di sepatu|membeli sepatu baru;tidak memakai sepatu'])],
[1,'Ide pokok','The main idea',after([note('Ide pokok','Ide pokok adalah hal terpenting yang dibicarakan dalam paragraf.','Kalimat lain menjelaskan ide pokok itu.')],which('Apa ide pokoknya?',`Air sangat berguna. Kita memakainya untuk minum, mandi, dan memasak. Tanaman juga memerlukannya.|kegunaan air|cara memasak;macam-macam tanaman
Semut hidup bersama. Ada yang mencari makan, ada yang menjaga sarang, dan ada yang merawat telur.|semut membagi pekerjaan|telur semut;makanan semut
Bersepeda menyehatkan tubuh. Jantung menjadi kuat dan otot kaki terlatih.|manfaat bersepeda|harga sepeda;otot kaki
Pasar itu selalu ramai. Penjual berteriak, pembeli menawar, dan kuli mengangkat barang.|suasana pasar yang ramai|cara menawar;kuli pasar
Kucingku lucu sekali. Ia suka tidur di dalam kardus dan mengejar bayangannya sendiri.|kucing yang lucu|kardus bekas;bayangan
Sampah plastik sulit hancur. Kantong plastik bisa bertahan ratusan tahun di dalam tanah.|sampah plastik sulit hancur|cara membuat plastik;isi tanah
Kelas kami bersih karena ada piket. Setiap hari lima anak menyapu dan merapikan meja.|piket menjaga kebersihan kelas|jumlah meja;lima anak yang rajin`))],
[1,'Watak tokoh','What the character is like',which('Bagaimana wataknya?',`Dina mengembalikan dompet yang ditemukannya di jalan.|jujur|sombong;malas
Raka membagi bekalnya dengan teman yang lupa membawa makanan.|murah hati|pelit;penakut
Kancil menemukan akal untuk menyeberangi sungai.|cerdik|malas;pemarah
Sinta terus berlatih menari walaupun sering salah.|tekun|mudah menyerah;sombong
Beni berkata bahwa tidak ada yang sehebat dirinya.|sombong|rendah hati;penyayang
Lila selalu menepati janjinya.|dapat dipercaya|suka berbohong;pelupa
Pak Kumbang tidak pernah mau berbagi madu.|pelit|murah hati;pemberani
Joko masuk ke gua yang gelap untuk menolong adiknya.|pemberani|penakut;pemalas`)],
[1,'Sebab dan akibat','Cause and effect',which('Apa akibatnya?',`Andi lupa menyiram tanamannya selama dua minggu.|Tanamannya layu.|Tanamannya berbuah lebat.;Tanahnya menjadi basah.
Ibu memasukkan garam terlalu banyak.|Masakannya asin.|Masakannya manis.;Masakannya pedas.
Rini tidur terlalu malam.|Ia mengantuk di kelas.|Ia bangun lebih awal.;Ia sangat segar.
Ban sepeda Doni bocor.|Ia harus menuntun sepedanya.|Sepedanya makin cepat.;Ia tiba lebih awal.
Warga membersihkan selokan bersama-sama.|Air mengalir lancar.|Jalan menjadi banjir.;Selokan makin kotor.
Es batu diletakkan di bawah matahari.|Es itu mencair.|Es itu membeku.;Es itu berubah merah.
Sari rajin membaca buku.|Pengetahuannya bertambah.|Bukunya hilang.;Matahari terbit lebih cepat.`)],
[2,'Unsur cerita','Parts of a story',rule([['Unsur cerita','<b>Tema</b>: hal yang diceritakan. <b>Tokoh</b>: pelakunya.','<b>Latar</b>: tempat, waktu, dan suasana.'],['Unsur cerita, bagian 2','<b>Alur</b>: urutan kejadian. <b>Amanat</b>: pesan untuk pembaca.','<b>Sudut pandang</b>: siapa yang bercerita, aku atau dia.']],`Pelaku dalam cerita disebut …|tokoh|latar;alur
Tempat dan waktu kejadian disebut …|latar|amanat;tema
Pesan untuk pembaca disebut …|amanat|tokoh;latar
Urutan kejadian dalam cerita disebut …|alur|tema;tokoh
“Pada suatu malam di tepi hutan …” menunjukkan …|latar|amanat;sudut pandang
“Jangan suka berbohong” adalah contoh …|amanat|latar;tokoh
“Aku berlari pulang sambil menangis.” Sudut pandangnya orang …|pertama|ketiga;kelima
“Ia membuka peti itu perlahan.” Sudut pandangnya orang …|ketiga|pertama;kedua
Tokoh yang berbuat jahat biasanya disebut tokoh …|antagonis|protagonis;pencerita
Bagian saat masalah menjadi paling tegang disebut …|puncak masalah|perkenalan;penutup`)],
[2,'Fabel dan amanatnya','Fables and their message',texts('id:',
['Burung pipit dan gajah','bird','Gajah sering menertawakan Pipit karena tubuhnya kecil. Suatu hari duri kecil menusuk telapak kaki Gajah. Belalainya tidak bisa mencabutnya. Pipit terbang mendekat dan mencabut duri itu dengan paruhnya. Gajah malu. Sejak itu ia tidak pernah lagi meremehkan siapa pun.','Mengapa Gajah tidak bisa mencabut duri itu?|Durinya terlalu kecil untuk belalainya.|Ia tidak punya belalai.;Pipit melarangnya.','Mengapa Gajah malu?|Yang ditertawakannya justru menolongnya.|Ia tertidur di hutan.;Ia kalah berlomba.','Apa amanat cerita ini?|Jangan meremehkan yang kecil.|Jangan berjalan di hutan.;Yang besar selalu menang.'],
['Kura-kura menabung','turtle','Pada musim buah, Kera makan sepuasnya dan membuang sisanya. Kura-kura menyimpan sebagian biji dan menanamnya. Kera menertawakannya. Ketika musim kering tiba, pohon-pohon di hutan tidak berbuah. Hanya kebun kecil Kura-kura yang masih berbuah, karena ia rajin menyiramnya. Ia mengajak Kera makan, asalkan Kera mau ikut merawat kebun.','Apa yang dilakukan Kura-kura dengan biji?|menanamnya|membuangnya;menjualnya','Mengapa kebun Kura-kura tetap berbuah?|Ia rajin menyiramnya.|Hujan hanya turun di sana.;Kera menjaganya.','Apa amanat cerita ini?|Siapkan masa depan sejak sekarang.|Makanlah sepuasnya.;Jangan berteman dengan kera.'],
['Dua ekor kambing','goat','Dua ekor kambing bertemu di tengah jembatan yang sempit. Tidak ada yang mau mundur. Mereka saling mendorong dengan tanduk sampai keduanya jatuh ke sungai. Sambil basah kuyup, kambing tua berkata, “Seandainya salah satu dari kita mau mengalah, kita berdua sudah sampai di seberang.”','Di mana mereka bertemu?|di jembatan|di kandang;di pasar','Mengapa keduanya jatuh?|Tidak ada yang mau mengalah.|Jembatannya patah.;Mereka mengantuk.','Apa amanat cerita ini?|Mengalah kadang menguntungkan semua.|Jangan melewati jembatan.;Yang kuat harus mendorong.'])],
[2,'Menarik kesimpulan','Drawing a conclusion',which('Apa kesimpulannya?',`Lantai basah, payung terbuka di teras, dan sepatu Ayah berlumpur.|Ayah baru pulang saat hujan.|Ayah sedang tidur.;Hari ini sangat panas.
Lampu rumah Bu Tuti padam. Koran tiga hari menumpuk di depan pintu.|Bu Tuti sedang pergi.|Bu Tuti sedang memasak.;Bu Tuti mengadakan pesta.
Mata Reza merah. Ia menguap terus sejak jam pertama.|Reza kurang tidur.|Reza sangat lapar.;Reza sedang gembira.
Semua kursi penuh, dan orang masih antre di luar rumah makan itu.|Rumah makan itu disukai banyak orang.|Rumah makan itu akan tutup selamanya.;Makanannya tidak enak.
Daun berserakan, dahan patah, dan genting beterbangan.|Baru saja ada angin kencang.|Baru saja ada gerhana.;Musim buah sudah tiba.
Hasil panen naik sejak petani memakai pupuk kompos.|Kompos baik untuk tanaman.|Kompos merusak tanaman.;Petani tidak suka kompos.
Mita membawa kado, memakai baju bagus, dan membawa kartu ucapan.|Mita pergi ke pesta ulang tahun.|Mita pergi berenang.;Mita pergi ke dokter.`)],
[2,'Bacaan yang lebih panjang','Longer reading',texts('id:',
['Terumbu karang','fish','Terumbu karang sering disangka batu, padahal dibentuk oleh hewan yang sangat kecil. Hewan itu hidup berkelompok di laut yang hangat dan jernih. Terumbu karang menjadi rumah bagi ribuan jenis ikan. Karang tumbuh sangat lambat, hanya beberapa sentimeter setahun. Jangkar kapal dan sampah dapat merusaknya dalam sekejap.','Terumbu karang dibentuk oleh apa?|hewan yang sangat kecil|batu gunung;pasir pantai','Mengapa kerusakan karang sulit dipulihkan?|Karang tumbuh sangat lambat.|Ikan memakan karang.;Lautnya terlalu hangat.','Apa kebalikan dari “jernih”?|keruh|dingin;dalam','Apa ide pokok bacaan ini?|Karang penting, tetapi mudah rusak.|Ikan hidup di laut.;Kapal memerlukan jangkar.'],
['Kereta terakhir','train','Bima berlari ke peron, tetapi pintu kereta sudah tertutup. Ia hampir menangis. Seorang petugas mendekat. “Kereta ke Madiun masih ada satu lagi, pukul sembilan,” katanya sambil tersenyum. Bima meminjam telepon untuk memberi tahu ibunya. Sambil menunggu, ia mencatat jadwal kereta di bukunya supaya tidak terlambat lagi.','Mengapa Bima hampir menangis?|Ia ketinggalan kereta.|Bukunya hilang.;Petugas memarahinya.','Kapan kereta berikutnya?|pukul sembilan|pukul enam;besok pagi','Mengapa ia menelepon ibunya?|supaya Ibu tidak khawatir|untuk meminta uang;untuk membeli tiket','Apa yang dipelajari Bima?|Jadwal perlu diperiksa lebih dulu.|Kereta selalu terlambat.;Petugas tidak bisa dipercaya.'],
['Batik cap dan batik tulis','brush','Batik dibuat dengan lilin panas yang menutup sebagian kain. Pada batik tulis, lilin digoreskan dengan canting, titik demi titik. Sehelai kain bisa selesai dalam beberapa bulan. Pada batik cap, lilin ditempelkan dengan cap dari tembaga sehingga jauh lebih cepat. Karena itu, harga batik tulis biasanya lebih mahal.','Apa gunanya lilin?|menutup sebagian kain|membuat kain harum;menjahit kain','Alat untuk batik tulis adalah …|canting|cap tembaga;gunting','Mengapa batik tulis lebih mahal?|Pembuatannya lama.|Kainnya lebih besar.;Lilinnya dari emas.','Apa persamaan keduanya?|memakai lilin panas|memakai canting;selesai dalam sehari'])]]);

// ---- 7. Rhymes, poems and proverbs ----
const RIMA='topi=hat|sapi=cow kuda=horse|roda ikan=fish|makan bulan=moon|jalan kucing=cat|cacing bintang=star|kentang tikus=mouse|kardus gajah=elephant|sawah roti=bread|hati buku=book|kuku'.split(' ').map(x=>{const[a,b]=x.split('|'),[w,p]=a.split('=');return[w,p,b]});
const rima=()=>[note('Bunyi yang sama','to<b>pi</b> dan sa<b>pi</b>','Akhirnya berbunyi sama. Ini disebut rima.'),...some(RIMA,8).map(([w,p,b])=>q(svg(P[p])+text(w),`${w}. Kata mana yang bunyi akhirnya sama?`,b,some(RIMA.filter(x=>x[2].slice(-1)!==b.slice(-1)&&x[2].slice(-2,-1)!==b.slice(-2,-1)),2).map(x=>x[2]),{after:`${w}, ${b}`}))];
const TEBAK=`Telingaku panjang. Aku suka wortel. Siapa aku?|rabbit|cat;cow
Aku punya belalai. Tubuhku besar. Siapa aku?|elephant|horse;goat
Aku membawa rumahku ke mana-mana. Jalanku lambat. Siapa aku?|snail|frog;bird
Aku terang di siang hari. Aku ada di langit. Siapa aku?|sun|moon;lamp
Aku dibuka saat hujan. Apa aku?|umbrella|hat;bag
Aku punya jarum, tetapi tidak menjahit. Aku memberi tahu waktu. Apa aku?|clock|pencil;key
Aku kuning dan panjang. Monyet menyukaiku. Apa aku?|banana|carrot;apple
Aku punya dua roda dan pedal. Apa aku?|bicycle|car;boat
Aku menggonggong dan menjaga rumah. Siapa aku?|dog|duck;fish`.split('\n').map(x=>x.split('|'));
const tebak=()=>some(TEBAK,7).map(([s,a,w])=>q(text(s),s,svg(P[a]),w.split(';').map(x=>svg(P[x]))));
const PANTUN=[['Pergi ke pasar membeli tomat,','pulangnya naik sepeda.','Kalau kita hidup hemat,','uang tabungan pasti ada.'],['Burung dara terbang ke awan,','hinggap di pohon cemara.','Mari kita saling berkawan,','hidup rukun seperti saudara.'],['Ada katak di tepi kali,','melompat-lompat sambil bernyanyi.','Cuci tangan berkali-kali,','supaya kuman segera pergi.'],['Makan nasi dengan ikan,','minumnya air kelapa.','Kalau teman minta dimaafkan,','berjabat tangan dan saling menyapa.'],['Beli buku di kota Medan,','dibaca di bawah lampu.','Rajin olahraga sehatlah badan,','rajin membaca banyaklah ilmu.'],['Naik kereta ke Surabaya,','singgah sebentar di Kediri.','Buang sampah pada tempatnya,','lingkungan bersih, kita berseri.']];
const bait=l=>text(l.join('<br>')),speak=l=>l.join(' ');
// Which last line rhymes? The wrong ones are last lines of other rhymes.
const last=n=>()=>some(PANTUN,5).map(p=>{const end=x=>x.replace(/[^a-z]/g,'').slice(-2),i=n?3:any([2,3]),o=some(PANTUN.filter(x=>x!==p&&end(x[i])!==end(p[i])),2).map(x=>x[i]);return q(bait(p.map((x,j)=>j===i?'…':x))+ask('Baris mana yang hilang?'),`${speak(p.map((x,j)=>j===i?'':x))} Baris mana yang hilang?`,p[i],o,{after:speak(p)})});
const isi=()=>[note('Isi dan sampiran','Pantun punya empat baris.','Baris 1 dan 2 adalah <b>sampiran</b>, pembuka yang bersajak.','Baris 3 dan 4 adalah <b>isi</b>, pesannya.'),...some(PANTUN,6).map((p,i)=>{const a=i%2;return q(bait(a?p.slice(2):p.slice(0,2))+ask('Ini isi atau sampiran?'),`${speak(a?p.slice(2):p.slice(0,2))} Ini isi atau sampiran?`,a?'isi':'sampiran',[a?'sampiran':'isi'])})];
export const sastra=maker('isa',[
[0,'Bunyi akhir yang sama','Words that rhyme',rima],
[0,'Tebak-tebakan','Riddles',tebak],
[0,'Puisi pendek','Short poems',texts('id:',
['Hujan','rainy','Tik tik, hujan jatuh. Daun minum air sejuk. Katak bernyanyi. Aku tersenyum di jendela.','Siapa yang bernyanyi?|katak|daun;kucing','Di mana aku?|di jendela|di sawah;di jalan'],
['Kucingku','cat','Kucingku hitam, matanya terang. Ia tidur di keranjang. Kalau aku pulang, ia datang riang.','Apa warna kucing itu?|hitam|putih;cokelat','Di mana kucing itu tidur?|di keranjang|di kasur;di pohon'],
['Bulan','moon','Bulan bulat di langit malam. Ia mengintip dari balik awan. Selamat tidur, kata bulan.','Bagaimana bentuk bulan?|bulat|kotak;panjang','Apa kata bulan?|selamat tidur|selamat pagi;selamat makan'],
['Ibu','woman','Ibu bangun paling pagi. Tangannya hangat, senyumnya manis. Terima kasih, Ibu.','Siapa yang bangun paling pagi?|Ibu|Ayah;Adik','Apa yang kita ucapkan kepada Ibu?|terima kasih|sampai jumpa;permisi'])],
[1,'Lengkapi pantun','Finish the rhyme',after([note('Pantun','Bunyi akhir baris 1 sama dengan baris 3.','Bunyi akhir baris 2 sama dengan baris 4.')],last(1))],
[1,'Isi atau sampiran?','Message or opening?',isi],
[1,'Peribahasa','Proverbs',rule([['Peribahasa','Peribahasa adalah kalimat lama yang berisi nasihat.','“Rajin pangkal pandai”: kalau rajin belajar, kita menjadi pandai.']],`“Hemat pangkal kaya” artinya …|orang yang hemat akan punya tabungan|orang kaya harus boros;uang ada di pohon
“Sedikit demi sedikit, lama-lama menjadi bukit” artinya …|hal kecil yang dikumpulkan menjadi banyak|bukit makin tinggi;pekerjaan tidak pernah selesai
“Malu bertanya, sesat di jalan” artinya …|bertanyalah kalau tidak tahu|jangan pergi jauh;jangan bertanya kepada siapa pun
“Nasi sudah menjadi bubur” artinya …|sudah terlanjur|makanannya enak;sedang memasak
“Sambil menyelam minum air” artinya …|mengerjakan dua hal sekaligus|haus saat berenang;tidak bisa berenang
“Ringan sama dijinjing, berat sama dipikul” artinya …|bekerja bersama-sama|membawa barang ringan saja;bekerja sendiri
“Bagai pinang dibelah dua” artinya …|sangat mirip|suka bertengkar;selalu berbagi
“Bersatu kita teguh, bercerai kita runtuh” artinya …|kalau bersatu kita kuat|rumahnya akan roboh;lebih baik sendiri`)],
[1,'Cerita rakyat Nusantara','Folk tales of Indonesia',bank(`Cerita Malin Kundang berasal dari …|Sumatera Barat|Bali;Papua
Malin Kundang menjadi batu karena …|durhaka kepada ibunya|suka menolong;takut ombak
Cerita Sangkuriang menceritakan asal gunung …|Tangkuban Perahu|Merapi;Rinjani
Cerita Danau Toba berasal dari …|Sumatera Utara|Jawa Timur;Maluku
Dalam cerita Roro Jonggrang, Bandung Bondowoso harus membuat seribu …|candi|kapal;sumur
Timun Mas dikejar oleh …|raksasa|harimau;pencuri
Tokoh hewan yang terkenal cerdik adalah …|kancil|siput;kerbau
Dalam cerita Bawang Merah dan Bawang Putih, yang baik hati adalah …|Bawang Putih|Bawang Merah;ibu tirinya
Reog adalah kesenian dari …|Ponorogo|Padang;Manado
Cerita Putri Komodo berasal dari …|Nusa Tenggara Timur|Jakarta;Aceh`)],
[2,'Majas','Figures of speech',after([note('Majas','<b>Personifikasi</b>: benda bertingkah seperti manusia. Angin berbisik.','<b>Hiperbola</b>: dilebih-lebihkan. Suaranya membelah langit.'),note('Majas, bagian 2','<b>Simile</b>: perbandingan dengan seperti, bagai, atau bak. Wajahnya seperti bulan.','<b>Metafora</b>: menyamakan langsung. Buku adalah jendela dunia.')],which('Majas apa ini?',`Ombak berkejaran sambil tertawa.|personifikasi|hiperbola;simile
Daun-daun melambai kepadaku.|personifikasi|simile;metafora
Matahari tersenyum pagi ini.|personifikasi|hiperbola;simile
Tasku berat sekali, seribu ton rasanya.|hiperbola|personifikasi;metafora
Air matanya membanjiri kota.|hiperbola|simile;metafora
Larinya seperti anak panah.|simile|personifikasi;metafora
Pipinya merah bagai tomat.|simile|metafora;personifikasi
Raja siang sudah terbit di timur.|metafora|hiperbola;simile
Perpustakaan adalah gudang ilmu.|metafora|hiperbola;simile`))],
[2,'Peribahasa yang lebih sulit','Harder proverbs',bank(`“Besar pasak daripada tiang” artinya …|pengeluaran lebih besar daripada pendapatan|rumah yang sangat besar;tiang yang patah
“Tong kosong nyaring bunyinya” artinya …|orang yang sedikit ilmu biasanya banyak bicara|tong harus diisi air;suara musik yang keras
“Ada gula, ada semut” artinya …|di tempat yang menguntungkan, orang berdatangan|semut tidak suka gula;rumah harus bersih
“Berakit-rakit ke hulu, berenang-renang ke tepian” artinya …|bersusah dahulu, bersenang kemudian|bermain di sungai;naik rakit lebih cepat
“Karena nila setitik, rusak susu sebelanga” artinya …|kesalahan kecil merusak semua kebaikan|susu jangan dicampur air;belanga mudah pecah
“Di mana bumi dipijak, di situ langit dijunjung” artinya …|ikutilah adat tempat kita tinggal|jangan bepergian jauh;langit itu berat
“Seperti katak dalam tempurung” artinya …|pengetahuannya sempit|suka melompat;rumahnya kecil
“Tak ada gading yang tak retak” artinya …|tidak ada yang sempurna|gajah harus dijaga;gading mahal harganya
“Buah jatuh tidak jauh dari pohonnya” artinya …|sifat anak mirip orang tuanya|buah harus dipetik;pohonnya pendek
“Air beriak tanda tak dalam” artinya …|orang yang banyak bicara biasanya kurang ilmunya|sungainya berbahaya;jangan berenang`)],
[2,'Jenis cerita dan karya','Kinds of stories',rule([['Jenis cerita lama','<b>Fabel</b>: tokohnya hewan.','<b>Legenda</b>: asal-usul suatu tempat.','<b>Mite</b>: tentang dewa dan makhluk gaib.','<b>Sage</b>: kepahlawanan seorang tokoh.']],`Cerita Kancil dan Buaya adalah …|fabel|legenda;mite
Cerita asal-usul Danau Toba adalah …|legenda|fabel;pantun
Cerita tentang Nyi Roro Kidul adalah …|mite|fabel;berita
Cerita keberanian seorang pahlawan zaman dahulu adalah …|sage|fabel;resep
Kisah hidup seseorang yang ditulis orang lain disebut …|biografi|fabel;pantun
Kisah hidup yang ditulis sendiri disebut …|autobiografi|biografi;legenda
Cerita karangan yang tidak sungguh terjadi disebut …|fiksi|nonfiksi;berita
Buku pengetahuan tentang hewan termasuk …|nonfiksi|fiksi;dongeng
Barisan kata dalam puisi disebut …|larik|paragraf;bab
Kumpulan larik dalam puisi disebut …|bait|bab;adegan`)],
[2,'Makna puisi','What a poem means',texts('id:',
['Lilin kecil','candle','Sebatang lilin menyala di meja. Tubuhnya habis sedikit demi sedikit. Ia tidak mengeluh. Di dekatnya, seorang anak menyelesaikan bacaannya.','Lilin itu seperti orang yang …|berkorban untuk orang lain|suka marah;malas bekerja','“Tubuhnya habis” berarti …|lilinnya meleleh|lilinnya sakit;lilinnya dicuri','“Ia tidak mengeluh” adalah majas …|personifikasi|hiperbola;simile'],
['Tangan Ayah','hand','Tangan Ayah kasar seperti kulit pohon. Di sana ada sawah, ada hujan, ada matahari. Saat kugenggam, tangan itu paling lembut di dunia.','Pekerjaan Ayah mungkin …|petani|penyanyi;pilot','Mengapa tangan itu terasa paling lembut?|Ayah menyayanginya.|Ayah memakai sarung tangan.;Tangannya basah.','“Kasar seperti kulit pohon” adalah majas …|simile|personifikasi;metafora'],
['Pohon di pinggir jalan','tree','Aku berdiri sejak kakekmu kecil. Kuberi teduh, tak kuminta uang. Kini mereka datang membawa gergaji. Siapa nanti yang memelukmu dari panas?','Siapa “aku” dalam puisi ini?|pohon|kakek;tukang kayu','Apa yang akan terjadi pada pohon itu?|ditebang|disiram;dipupuk','Apa pesan puisi ini?|Jagalah pohon.|Belilah gergaji.;Berjalanlah di jalan raya.'])]]);

// ---- 8. Letters, signs, instructions and notices ----
const SIGNS='🚭|Dilarang merokok;🚯|Dilarang membuang sampah sembarangan;🚮|Buang sampah di sini;📵|Dilarang memakai telepon;🚻|Toilet;⚠️|Hati-hati;🚳|Sepeda dilarang lewat;♿|Untuk pengguna kursi roda'.split(';').map(x=>x.split('|'));
const signs=()=>{const l=some(SIGNS,6),e=x=>`<span class="esign">${x}</span>`;return[...l.slice(0,4).map(([s,n])=>({t:'teach',text:n,art:e(s),say:[n]})),...mix(l).map(([s,n],i)=>i%2?q(e(s)+ask('Apa arti tanda ini?'),'Apa arti tanda ini?',n,some(SIGNS.filter(x=>x[0]!==s),2).map(x=>x[1])):q(text(n),`Mana tanda ini? ${n}`,e(s),some(SIGNS.filter(x=>x[0]!==s),2).map(x=>e(x[0])),{after:n}))]};
const HARI=['Senin','Selasa','Rabu','Kamis','Jumat'],ISI=[['swim','berenang'],['dance','menari'],['football','bermain bola'],['guitar','bermain gitar'],['write','menulis'],['cooking','memasak'],['book','membaca']];
const jadwal=()=>{const l=some(ISI,5),t=`<table class="wk">${l.map((x,i)=>`<tr><th>${HARI[i]}</th><td>${svg(P[x[0]])}</td></tr>`).join('')}</table>`;return[{t:'teach',text:'Baca tabel dari kiri ke kanan.',art:t,say:['Baca tabel dari kiri ke kanan.',`Hari ${HARI[0]}, ${l[0][1]}.`]},...mix([0,1,2,3,4,0,2,4]).map((i,n)=>{const s=n%2?`Kapan Rina ${l[i][1]}?`:`Apa kegiatan Rina hari ${HARI[i]}?`;return q(t+`<p class="qask">${s}</p>`,s,n%2?HARI[i]:l[i][1],some([0,1,2,3,4].filter(x=>x!==i),2).map(x=>n%2?HARI[x]:l[x][1]),{after:`${HARI[i]}: ${l[i][1]}`})}).filter((x,i,a)=>a.findIndex(y=>y.say===x.say)===i)]};
export const teks=maker('ite',[
[0,'Tanda di sekitar kita','Signs around us',signs],
[0,'Siapa namamu?','What is your name?',bank(`“Halo, siapa namamu?”|Namaku Budi.|Umurku tujuh tahun.;Aku suka apel.
“Berapa umurmu?”|Umurku tujuh tahun.|Namaku Siti.;Rumahku di desa.
“Di mana rumahmu?”|Rumahku di dekat pasar.|Aku kelas satu.;Aku suka bola.
“Apa kabar?”|Baik, terima kasih.|Sampai jumpa.;Namaku Rani.
“Apa hobimu?”|Aku suka menggambar.|Aku tinggal di kota.;Umurku enam tahun.
“Siapa nama gurumu?”|Bu Ani.|Pukul tujuh.;Di sekolah.
“Kamu kelas berapa?”|Aku kelas satu.|Baik, terima kasih.;Adikku dua.
“Perkenalkan, ini temanku, Maya.”|Halo, Maya!|Selamat tidur!;Umurku tujuh tahun.`)],
[0,'Kartu ucapan','Greeting cards',bank(`Nenek berulang tahun. Kita menulis …|Selamat ulang tahun|Selamat jalan;Semoga cepat sembuh#cake
Teman sedang sakit. Kita menulis …|Semoga cepat sembuh|Selamat ulang tahun;Selamat datang#sick
Kakak menang lomba. Kita menulis …|Selamat, Kakak hebat!|Semoga cepat sembuh;Selamat tidur#trophy
Paman akan pergi jauh. Kita berkata …|Selamat jalan|Selamat datang;Selamat makan#plane
Ada tamu di rumah. Kita berkata …|Selamat datang|Selamat jalan;Selamat tidur#door
Ibu memberi hadiah. Kita menulis …|Terima kasih, Ibu|Maaf, Ibu;Selamat jalan#gift
Mau tidur, kita berkata …|Selamat malam|Selamat pagi;Selamat siang#moon
Bangun pagi, kita berkata …|Selamat pagi|Selamat malam;Sampai jumpa#sunrise`)],
[0,'Urutan langkah','Steps in order',order(FIRST,['Basahi tangan;Pakai sabun;Bilas dengan air;Keringkan','Ambil sikat gigi;Beri pasta gigi;Sikat gigi;Berkumur','Ambil piring;Ambil nasi dan lauk;Makan;Cuci piring','Siapkan pot;Isi dengan tanah;Tanam benih;Siram','Ambil gelas;Masukkan susu bubuk;Tuang air hangat;Aduk'])],
[1,'Membaca petunjuk','Following instructions',texts('id:',
['Membuat es buah','watermelon','Es buah untuk empat orang. Bahan: semangka, melon, sirop, dan es batu. Pertama, cuci dan potong buahnya. Kedua, masukkan buah ke dalam mangkuk besar. Ketiga, tuang sirop dan air dingin. Terakhir, tambahkan es batu.','Apa langkah pertama?|mencuci dan memotong buah|menuang sirop;menambah es batu','Kapan es batu dimasukkan?|paling akhir|paling awal;sesudah mencuci buah','Untuk berapa orang resep ini?|empat|dua;sepuluh'],
['Membuat perahu kertas','boat','Siapkan selembar kertas. Lipat menjadi dua. Lipat kedua sudut atas ke tengah. Lipat bagian bawah ke atas, di kedua sisi. Buka bagian tengahnya, lalu tarik ujungnya. Perahumu siap berlayar.','Apa bahan yang diperlukan?|kertas|kayu;kain','Sesudah kertas dilipat dua, kita …|melipat kedua sudut atas|menarik ujungnya;membuka bagian tengah','Teks ini memberi tahu tentang …|cara membuat sesuatu|cerita seorang nelayan;harga perahu'],
['Menanam bawang di air','onion','Ambil gelas bening dan isi dengan air. Letakkan bawang di mulut gelas. Hanya bagian bawahnya yang menyentuh air. Taruh di dekat jendela. Ganti airnya setiap dua hari. Seminggu kemudian daun hijau akan tumbuh.','Bagian mana yang menyentuh air?|bagian bawah|bagian atas;semuanya','Seberapa sering air diganti?|setiap dua hari|setiap jam;sebulan sekali','Di mana gelas ditaruh?|di dekat jendela|di dalam lemari;di bawah kasur'])],
[1,'Pengumuman dan undangan','Notices and invitations',texts('id:',
['Pengumuman','broom','Pengumuman. Hari Jumat, 9 Mei, ada kerja bakti di sekolah. Mulai pukul 07.00. Siswa membawa sapu atau kain lap. Pakailah baju olahraga. Kepala Sekolah.','Kapan kerja baktinya?|hari Jumat|hari Senin;hari Minggu','Apa yang harus dibawa?|sapu atau kain lap|bola dan raket;tikar','Siapa yang membuat pengumuman?|Kepala Sekolah|ketua kelas;penjaga kantin'],
['Undangan','balloon','Untuk Dika. Datanglah ke pesta ulang tahunku pada hari Sabtu pukul 15.00 di rumahku, Jalan Melati 5. Kita akan bermain dan makan kue. Dari temanmu, Fajar.','Siapa yang berulang tahun?|Fajar|Dika;Melati','Di mana pestanya?|di Jalan Melati 5|di sekolah;di kebun','Pukul berapa pestanya?|15.00|05.00;12.00'],
['Barang hilang','bag','Telah hilang sebuah tas kecil berwarna hijau di sekitar lapangan pada hari Rabu. Di dalamnya ada kunci dan buku catatan. Bagi yang menemukan, mohon mengantarkannya ke ruang guru. Terima kasih.','Apa yang hilang?|tas kecil|sepeda;sepatu','Apa isi tas itu?|kunci dan buku catatan|uang dan kue;pensil warna','Ke mana tas diantarkan?|ke ruang guru|ke lapangan;ke kantin'])],
[1,'Bagian surat','Parts of a letter',rule([['Surat pribadi','1. Tempat dan tanggal','2. Salam pembuka: Halo, Rina!','3. Isi surat','4. Salam penutup: Salam sayang','5. Nama pengirim']],`“Ponorogo, 3 Juni” adalah …|tempat dan tanggal|salam pembuka;isi surat
“Halo, Rina! Apa kabar?” adalah …|salam pembuka|salam penutup;nama pengirim
“Minggu lalu aku berkemah.” adalah …|isi surat|salam pembuka;tanggal
“Salam sayang dari sahabatmu” adalah …|salam penutup|isi surat;tempat
Orang yang mengirim surat disebut …|pengirim|penerima;petugas pos
Orang yang mendapat surat disebut …|penerima|pengirim;penulis
Bagian terakhir surat adalah …|nama pengirim|tanggal;salam pembuka
Alamat di amplop berguna supaya surat …|sampai ke rumah penerima|terlihat indah;cepat kering`)],
[1,'Membaca tabel','Reading a table',jadwal],
[2,'Surat resmi atau pribadi?','Formal or personal letter?',after([note('Dua jenis surat','<b>Surat resmi</b>: dari lembaga, bahasanya baku, ada nomor surat.','<b>Surat pribadi</b>: untuk teman atau keluarga, bahasanya santai.')],two('Surat resmi atau pribadi?','resmi','pribadi','Undangan rapat dari kepala sekolah;Ada nomor surat dan cap;Memakai kepala surat sekolah;Dengan hormat, kami mengundang Bapak;Surat izin dari kantor desa','Halo, Dita! Apa kabarmu?;Surat untuk Nenek di desa;Aku kangen sekali, lho!;Salam sayang dari sahabatmu;Cerita liburan kepada teman'))],
[2,'Iklan: fakta atau pendapat?','Adverts: fact or opinion?',after([note('Iklan','Iklan berisi <b>fakta</b> yang bisa dibuktikan.','Iklan juga berisi <b>pendapat</b> supaya orang tertarik.')],two('Fakta atau pendapat?','fakta','pendapat','Isi kotak ini 12 pensil;Toko buka pukul 08.00;Harganya Rp5.000;Tas ini punya tiga saku;Berat bersih 500 gram','Tas paling keren sedunia;Rasanya paling lezat;Semua anak pasti suka;Warnanya indah sekali'))],
[2,'Wawancara','Interviews',rule([['Wawancara','Wawancara adalah tanya jawab untuk mencari informasi.','Yang bertanya: <b>pewawancara</b>.','Yang menjawab: <b>narasumber</b>.']],`Orang yang menjawab pertanyaan wawancara disebut …|narasumber|pewawancara;pembaca
Sebelum wawancara, kita …|menyiapkan daftar pertanyaan|menulis laporannya;menutup buku
Saat narasumber menjawab, kita …|mendengarkan dan mencatat|menyela;bermain telepon
Pertanyaan yang sopan untuk petani adalah …|Kapan Bapak mulai bertani?|Hei, kapan mulai bertani?;Bapak umurnya tua sekali, ya?
Untuk menanyakan alasan, kita memakai kata …|mengapa|kapan;siapa
Untuk menanyakan cara, kita memakai kata …|bagaimana|di mana;siapa
Sesudah wawancara, kita mengucapkan …|terima kasih|cepat pergi;tidak jadi
Hasil wawancara ditulis menjadi …|laporan|pantun;resep`)],
[2,'Surel dan formulir','Emails and forms',texts('id:',
['Surel untuk perpustakaan','computer','Kepada: perpustakaan. Perihal: Perpanjangan buku. Selamat siang, Bu. Nama saya Nadia, kelas 5B. Saya meminjam buku “Planet Kita” sampai hari ini. Bolehkah saya memperpanjangnya satu minggu? Terima kasih. Nadia.','Apa tujuan surel Nadia?|memperpanjang pinjaman buku|membeli buku;mengembalikan uang','Perihal surel berguna untuk …|memberi tahu isi surel secara singkat|menghias surel;menulis alamat rumah','Bahasa surel ini …|sopan|kasar;bercanda'],
['Formulir lomba','pen','Formulir Lomba Menggambar. Nama lengkap: Galih Pratama. Tempat, tanggal lahir: Kediri, 12 Agustus. Kelas: 5. Alamat: Jalan Kenanga 8. Tanda tangan orang tua: ada. Formulir dikumpulkan paling lambat hari Kamis.','Lomba apa yang diikuti Galih?|menggambar|menyanyi;berlari','Di mana Galih lahir?|di Kediri|di Jalan Kenanga;di sekolah','Kalau formulir dikumpulkan hari Jumat, …|sudah terlambat|masih boleh;mendapat hadiah'],
['Pesan di grup kelas','telephone','Halo, teman-teman. Besok kita berkunjung ke museum. Kumpul di sekolah pukul 06.45. Bawa topi, air minum, dan alat tulis. Yang belum menyerahkan surat izin, tolong beri tahu Bu Lina malam ini. Terima kasih. Ketua kelas.','Ke mana mereka akan pergi?|ke museum|ke pantai;ke pasar','Siapa yang harus menghubungi Bu Lina?|yang belum menyerahkan surat izin|semua orang tua;yang membawa topi','Mengapa alat tulis dibawa?|untuk mencatat di museum|untuk dijual;untuk mengisi waktu di rumah'])]]);
