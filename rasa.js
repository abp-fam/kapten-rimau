// "Perasaan dan kata sopan": feelings, and the polite words tolong, maaf, permisi and terima kasih. Always in Indonesian, part of Pancasila. Add skills at the END.
import{P,svg}from'./art.js';
import{mix}from'./quiz.js';
import{some,text,ask,q,maker,bank,two,sort,order}from'./civic.js';
import{note,after}from'./islam.js';
const FACE=[['senang','happy','Senyum lebar.'],['sedih','sad','Mata turun, mulut melengkung ke bawah.'],['marah','angry','Alis turun, wajah panas.'],['takut','scared','Mata lebar, badan gemetar.'],['lelah','tired','Mata berat, ingin istirahat.'],['sakit','sick','Badan tidak enak.']];
const card=([n,p,s])=>({t:'teach',text:n[0].toUpperCase()+n.slice(1),art:svg(P[p]),say:[`${n}. ${s}`]});
const names=l=>()=>[...l.map(card),...mix(l.concat(l)).map((x,i)=>i%2?q(svg(P[x[1]])+ask('Bagaimana perasaannya?'),'Bagaimana perasaannya?',x[0],some(l.filter(y=>y!==x),2).map(y=>y[0])):q(text(`Mana wajah yang ${x[0]}?`),`Mana wajah yang ${x[0]}?`,svg(P[x[1]]),l.filter(y=>y!==x).map(y=>svg(P[y[1]])),{after:x[0]}))];
// What happened, and which face goes with it. The answer is a picture, so nobody has to read.
const feel=s=>{const l=s.trim().split('\n').map(x=>x.split('|'));return()=>some(l,7).map(([t,a,...no])=>{const F=n=>FACE.find(f=>f[0]===n)[1];return q(text(t)+ask('Bagaimana perasaannya?'),`${t} Bagaimana perasaannya?`,svg(P[F(a)]),no.map(n=>svg(P[F(n)])),{after:a})})};
const MAGIC=[note('Tolong','Dipakai saat <b>meminta bantuan</b>.','“Tolong ambilkan bukuku.”'),note('Terima kasih','Dipakai saat <b>dibantu atau diberi</b>.','“Terima kasih, Ibu.”'),note('Maaf','Dipakai saat <b>berbuat salah</b>.','“Maaf, aku tidak sengaja.”'),note('Permisi','Dipakai saat <b>lewat di depan orang</b> atau bertamu.','“Permisi, saya mau lewat.”')];
export const rasa=maker('rasa',[
[0,'Senang, sedih, marah','Happy, sad, angry',names(FACE.slice(0,3))],
[0,'Takut, lelah, sakit','Scared, tired, ill',names(FACE.slice(3))],
[0,'Bagaimana perasaannya?','How do they feel?',feel(`Ani mendapat hadiah.|senang|marah|takut
Balon Budi pecah.|sedih|senang|lelah
Siti bermain bersama teman.|senang|sakit|marah
Mainan Ali direbut.|marah|senang|lelah
Rani mendengar petir yang keras.|takut|senang|lelah
Dodi berlari jauh sekali.|lelah|takut|marah
Mei demam dan harus tidur.|sakit|senang|marah
Kucing Lina hilang.|sedih|senang|lelah
Nenek datang membawa kue.|senang|takut|sedih
Raju belum tidur sampai malam.|lelah|marah|senang`)],
[0,'Empat kata ajaib','Four magic words',after(MAGIC,bank(`Kamu ingin diambilkan minum. Kamu berkata …|tolong|maaf;permisi#drinkcup
Kamu menginjak kaki teman. Kamu berkata …|maaf|tolong;terima kasih#foot
Kakak memberimu apel. Kamu berkata …|terima kasih|maaf;permisi#apple
Kamu mau lewat di depan Kakek. Kamu berkata …|permisi|terima kasih;tolong#grandfather
Kamu menumpahkan air. Kamu berkata …|maaf|permisi;terima kasih#water
Tasmu terlalu berat. Kamu berkata kepada Ayah …|tolong|terima kasih;maaf#bag
Teman meminjamkan pensil. Kamu berkata …|terima kasih|permisi;maaf#pencil
Kamu bertamu ke rumah teman. Kamu berkata …|permisi|maaf;terima kasih#house
Kamu tidak bisa membuka pintu. Kamu berkata …|tolong|maaf;permisi#door
Ibu memasak untukmu. Kamu berkata …|terima kasih|tolong;permisi#cooking`))],
[0,'Sopan atau tidak?','Polite or not?',sort('Sopan atau tidak?','sopan','tidak sopan','mengucap salam;meminta maaf;berkata tolong;mendengar teman bicara;antre;berterima kasih','berteriak kepada Ibu;merebut mainan;mengejek teman;menyela pembicaraan;mendorong teman;membentak')],
[1,'Minta dengan sopan','Ask nicely',bank(`Mana cara meminta yang paling sopan?|Tolong ambilkan bukuku, ya.|Ambil bukuku!;Cepat, mana bukuku?
Kamu mau meminjam krayon. Apa katamu?|Boleh aku pinjam krayonmu?|Krayonmu buat aku!;Aku ambil, ya, tidak usah marah.
Kamu mau bertanya kepada guru. Apa yang kamu lakukan?|mengangkat tangan dulu|berteriak;menarik baju guru#raise
Kamu tidak mau kue lagi. Apa katamu?|Tidak, terima kasih.|Tidak enak!;Jauhkan itu!
Teman lupa mengembalikan bukumu. Apa katamu?|Maaf, boleh bukuku dikembalikan?|Kamu pencuri!;Aku tidak mau berteman lagi.
Kamu mau lewat, tetapi jalannya penuh. Apa katamu?|Permisi, boleh saya lewat?|Minggir!;Jangan di situ!
Kamu belum mendengar kata guru. Apa katamu?|Maaf, boleh diulang?|Apa?!;Bicara yang keras!
Tetangga menolong Ayah. Apa kata kita?|Terima kasih atas bantuannya.|Akhirnya selesai juga.;Lama sekali.`)],
[1,'Menenangkan diri','Calming down',after([note('Saat marah atau takut','1. Berhenti dulu.','2. Tarik napas pelan-pelan, tiga kali.','3. Ceritakan perasaanmu.')],()=>[...order('Yang pertama di paling bawah',['Berhenti dulu;Tarik napas;Ceritakan perasaan;Cari jalan keluar'],1)(),...bank(`Saat marah, sebaiknya kita …|menarik napas pelan-pelan|memukul meja;melempar mainan#angry
Merasa sedih itu …|boleh, semua orang pernah sedih|salah dan memalukan;hanya untuk bayi#sad
Kalau takut, kita bisa …|bercerita kepada Ayah atau Ibu|diam sendirian terus;memarahi teman#scared
Menangis saat sedih itu …|boleh|dilarang;lucu untuk ditertawakan#cry
Kalau lelah, sebaiknya kita …|beristirahat|marah-marah;bermain sampai malam#tired
Marah boleh, tetapi tidak boleh …|menyakiti orang lain|bercerita;menarik napas#angry`)().slice(0,6)])],
[1,'Menghibur teman','Cheering up a friend',bank(`Temanmu sedih karena mainannya rusak. Kamu …|menemaninya dan mendengarkan|menertawakannya;pergi saja#sad
Temanmu jatuh. Kamu …|menolongnya berdiri|memotretnya;tertawa
Temanmu menang lomba. Kamu …|memberi selamat|cemberut;mengejeknya#trophy
Temanmu takut maju ke depan kelas. Kamu …|memberi semangat|menakutinya;mendorongnya
Temanmu sakit. Kamu …|mendoakan dan menjenguknya|melupakannya;menyuruhnya sekolah#sick
Teman baru duduk sendirian. Kamu …|mengajaknya bermain|membiarkannya;membicarakannya
Adik menangis karena lapar. Kamu …|memberi tahu Ibu|ikut menangis;memarahinya#baby
Temanmu marah kepadamu. Kamu …|bertanya apa salahmu|balas marah;mengejeknya#angry`)],
[1,'Boleh atau jangan?','Do it or not?',two('Apakah ini baik saat marah?','ya','tidak','Menarik napas;Berhitung sampai sepuluh;Bercerita kepada Ibu;Minum air;Berjalan sebentar;Berkata, “Aku sedang marah.”','Memukul teman;Melempar gelas;Berkata kasar;Merusak mainan;Membanting pintu')],
[2,'Sopan di telepon dan internet','Polite on the phone and online',bank(`Saat menerima telepon, kita mulai dengan …|salam|“Siapa ini?!”;diam#telephone
Sebelum memasang foto teman, kita …|meminta izinnya|langsung memasangnya;mengubahnya jadi lucu#camera
Ada komentar kasar kepadamu. Kamu …|tidak membalas dan memberi tahu orang tua|membalas lebih kasar;menyebarkannya
Menulis dengan HURUF BESAR semua terasa seperti …|berteriak|berbisik;bernyanyi
Kita salah mengirim pesan. Kita …|meminta maaf|menyalahkan teman;pura-pura tidak tahu
Bercanda tentang tubuh orang lain itu …|menyakiti perasaan|selalu lucu;sopan
Menelepon orang sebaiknya …|tidak larut malam|tengah malam;kapan saja tanpa salam#night`)],
[2,'Sebab dan akibat','Cause and effect',bank(`Doni diejek terus oleh temannya. Akibatnya, Doni …|tidak mau bermain lagi|makin percaya diri;merasa dihargai#sad
Rina meminta maaf lebih dulu. Akibatnya, …|mereka berteman lagi|mereka makin jauh;Rina menjadi kalah
Kita mendengarkan teman sampai selesai. Teman merasa …|dihargai|diabaikan;dimarahi
Bayu gugup sebelum lomba. Artinya, Bayu …|cemas, tetapi peduli pada lombanya|pasti kalah;tidak berani apa pun
Kita iri pada nilai teman. Sebaiknya kita …|belajar lebih rajin dan memberi selamat|mengejek nilainya;berhenti belajar
Janji sering dilanggar. Akibatnya, teman …|sulit percaya|makin percaya;tidak merasakan apa-apa
Kita bisa merasa senang dan sedih sekaligus, misalnya saat …|berpisah di hari kelulusan|minum air;mengikat sepatu`)],
[2,'Menyelesaikan pertengkaran','Ending a quarrel',after([note('Cara berdamai','1. Tenangkan diri.','2. Dengarkan ceritanya.','3. Katakan perasaanmu tanpa mengejek.','4. Cari jalan yang adil.')],()=>[...order('Yang pertama di paling bawah',['Tenangkan diri;Dengarkan teman;Katakan perasaanmu;Sepakati jalan keluar'],1)(),...bank(`Mana kalimat yang baik saat bertengkar?|Aku sedih karena kamu tidak menungguku.|Kamu selalu jahat!;Aku tidak mau bicara lagi.
Dua anak berebut satu bola. Jalan yang adil adalah …|bermain bergantian|yang kuat yang mendapat;bolanya dibuang#ball
Menjadi penengah berarti …|membantu kedua pihak bicara|membela teman dekat;menyuruh mereka berkelahi
Kalau pertengkaran menjadi berbahaya, kita …|memanggil orang dewasa|merekamnya;ikut memukul
Meminta maaf yang tulus berarti …|mengakui salah dan memperbaikinya|berkata maaf sambil mengejek;menunggu dimarahi
Memaafkan teman membuat hati kita …|lega|makin marah;kosong`)()])]]);
