// Kata dan kalimat: games about Indonesian words, syllables and sentences, after the children's Bahasa Indonesia book for Kelas 1, and on to Standard 6.
// The topic sits in the maths subject next to `baca`, because Indonesian reading sits there. Add skills at the END.
import{P,svg}from'./art.js';
import{mix}from'./quiz.js';
import{texts}from'./reading.js';
import{R,some,any,cap,text,ask,q,uniq,maker,bank}from'./civic.js';
import{note,after}from'./islam.js';
// Words cut into syllables, with their picture.
const W='lam-pu=lamp li-lin=candle bo-la=ball bu-ku=book ka-ki=foot sa-pi=cow ku-da=horse to-pi=hat ro-ti=bread ba-ju=shirt gi-gi=tooth ti-kus=mouse i-kan=fish a-yam=chicken ru-mah=house mo-bil=car be-bek=duck ka-tak=frog je-ruk=orange a-pel=apple ge-las=drinkcup bu-rung=bird ku-cing=cat pi-sang=banana pa-yung=umbrella bin-tang=star kam-bing=goat ja-gung=corn mo-nyet=monkey gu-nung=mountain le-bah=bee se-mut=antpic ga-jah=elephant si-nga=lion kun-ci=key pin-tu=door kur-si=chair sen-dok=spoon gar-pu=fork ka-pal=ship bu-lan=moon bu-nga=flower po-hon=tree te-lur=egg to-mat=tomato wor-tel=carrot na-nas=pineapple mang-ga=mango u-lar=snake pen-sil=pencil se-pe-da=bicycle se-pa-tu=shoe ke-re-ta=train jen-de-la=window bo-ne-ka=doll ke-lin-ci=rabbit pe-sa-wat=plane ke-la-pa=coconut ke-pi-ting=crab ha-ri-mau=tigerpic se-mang-ka=watermelon ka-ca-ma-ta=glasses te-le-vi-si=television ma-ta-ha-ri=sun he-li-kop-ter=helicopter tas=bag jam=clock bus=bus'.split(' ').map(x=>{const[w,p]=x.split('='),s=w.split('-');return{s,w:s.join(''),p}});
const long=(a,b=a)=>W.filter(x=>x.s.length>=a&&x.s.length<=b),big=x=>`<span class="sum ${x.length>9?'sm2':''}">${x}</span>`,dots=x=>x.s.join(' · ');
const show=l=>l.map(x=>({t:'teach',text:dots(x),art:svg(P[x.p]),say:[x.s.join(', '),x.w]}));
// ---- Syllables ----
const LW='la|lampu|lamp li|lilin|candle le|lebah|bee li|lima|five la|laba-laba|spider le|lemon|lemon lo|lonceng|bell'.split(' ').map(x=>{const[a,w,p]=x.split('|');return{s:[a],w,p}});
const huruf=(c,w)=>after([note(`Huruf ${c.toUpperCase()} ${c}`,`<b>${[...'aiueo'].map(v=>c+v).join(' &nbsp; ')}</b>`)],()=>{const S=[...'aiueo'].map(v=>c+v);return[...mix(S).map(x=>q(big('?'),x,x,some(S.filter(y=>y!==x),2))),...mix(w).slice(0,4).map(x=>q(svg(P[x.p])+ask('Suku kata awalnya apa?'),`${x.w}. Suku kata awalnya apa?`,x.s[0],some(S.filter(y=>y!==x.s[0]),2)))]});
const starts=c=>W.filter(x=>x.s[0].length===2&&x.s[0][0]===c);
const blank=(x,i)=>x.s.map((y,j)=>j===i?'<u class="gapw">&nbsp;?&nbsp;</u>':y).join('');
const missing=(l,at)=>()=>[...show(some(l,2)),...some(l,7).map(x=>{const i=at===-1?x.s.length-1:at===1?R(0,x.s.length-1):0,a=x.s[i],o=some([...new Set(W.map(y=>y.s[i===0?0:y.s.length-1]))].filter(y=>y!==a&&Math.abs(y.length-a.length)<2&&!W.some(z=>z.w===x.s.map((v,j)=>j===i?y:v).join(''))),2);return q(svg(P[x.p])+`<p class="read">${blank(x,i)}</p>`,`${x.w}. Suku kata apa yang hilang?`,a,o,{after:x.w})})];
const count=l=>()=>[note('Hitung suku kata','Ucapkan katanya pelan-pelan. Tepuk tangan di setiap bagian.','bo · la: 2 tepuk','se · pe · da: 3 tepuk'),...some(l,8).map(x=>q(svg(P[x.p])+text(x.w)+ask('Berapa suku kata?'),`${x.w}. Berapa suku kata?`,x.s.length,[1,2,3,4].filter(n=>n!==x.s.length).slice(0,3),{after:dots(x)}))];
// Move the cut to a wrong place, but never to one that is also right.
const cuts=x=>{const w=x.w,good=x.s.join('-'),out=new Set;for(let i=1;i<w.length;i++)out.add(w.slice(0,i)+'-'+w.slice(i));out.delete(good);return[...out].filter(c=>!/(^|-)[^aiueo]+(-|$)/.test(c)||c.length<6)};
const split=()=>[note('Memisahkan suku kata','Setiap suku kata punya satu bunyi vokal: a, i, u, e, atau o.','lampu menjadi lam-pu','burung menjadi bu-rung. Huruf ng tetap bersama.'),...some(long(2),8).map(x=>q(svg(P[x.p])+text(x.w)+ask('Bagaimana memisahkannya?'),`${x.w}. Bagaimana memisahkannya?`,x.s.join('-'),some(cuts(x),2)))];
const joinup=()=>uniq(8,()=>{const x=any(long(2,3));return q(text(x.s.join(' + '))+ask('Jadi kata apa?'),x.s.join(', ')+'. Jadi kata apa?',x.w,some(long(2,3).filter(y=>y.w!==x.w&&y.p!==x.p),2).map(y=>y.w))});
// ---- Letters in a name ----
const HE=['gajah=elephant','ikan=fish','singa=lion','kuda=horse','sapi=cow','semut=antpic','lebah=bee','burung=bird','katak=frog','bebek=duck','tikus=mouse','ular=snake','kucing=cat','ayam=chicken','kelinci=rabbit','monyet=monkey'].map(x=>x.split('='));
const vowels=w=>[...new Set([...w].filter(c=>'aiueo'.includes(c)))].join(', ');
const VS=[...new Set(HE.map(x=>vowels(x[0])))];
const vok=()=>[note('Huruf vokal','Huruf vokal ada lima: <b>a, i, u, e, o</b>.','Dalam kata sapi ada huruf vokal a dan i.'),...some(HE,8).map(([w,p])=>q(svg(P[p])+text(w)+ask('Huruf vokalnya apa saja?'),`${w}. Huruf vokalnya apa saja?`,vowels(w),some(VS.filter(v=>[...v.split(', ')].sort().join()!==vowels(w).split(', ').sort().join()),2)))];
// ---- How animals move ----
const GERAK={terbang:'burung=bird lebah=bee kupu-kupu=butterfly',berenang:'ikan=fish paus=whale gurita=octopus',merayap:'ular=snake siput=snail cacing=worm',melompat:'katak=frog kelinci=rabbit kanguru=kangaroo',berlari:'kuda=horse zebra=zebra jerapah=giraffe'},GL=Object.entries(GERAK).flatMap(([g,l])=>l.split(' ').map(x=>[g,...x.split('=')]));
const gerak=()=>[...Object.entries(GERAK).map(([g,l])=>{const[w,p]=any(l.split(' ')).split('=');return{t:'teach',text:`${cap(w)} ${g}`,art:svg(P[p]),say:[`${w} ${g}`]}}),...some(GL,7).map(([g,w,p])=>q(svg(P[p])+text(`${cap(w)} …`),`Bagaimana ${w} bergerak?`,g,some(Object.keys(GERAK).filter(x=>x!==g&&!(g==='berlari'&&x==='melompat')&&!(g==='melompat'&&x!=='terbang'&&x!=='merayap')),2),{after:`${cap(w)} ${g}`}))];
// ---- True or not true about a picture ----
const TF=`bird|Burung bisa terbang.|Burung berkaki empat.
elephant|Gajah punya belalai.|Gajah lebih kecil dari semut.
fish|Ikan hidup di air.|Ikan hidup di pohon.
rainy|Hari sedang hujan.|Hari sedang panas terik.
sleep|Anak itu sedang tidur.|Anak itu sedang berlari.
run|Anak itu sedang berlari.|Anak itu sedang tidur.
red_shirt|Baju ini merah.|Baju ini hijau.
yellow_bag|Tas ini kuning.|Tas ini biru.
cry|Ada yang sedang menangis.|Ada yang sedang tertawa.
banana|Pisang adalah buah.|Pisang adalah sayur.
bicycle|Sepeda punya dua roda.|Sepeda punya empat roda.
moon|Bulan tampak di malam hari.|Bulan ini berbentuk kotak.`.split('\n').map(x=>x.split('|'));
const benar=()=>[note('Benar atau salah?','Lihat gambarnya. Baca kalimatnya.','Kalau kalimatnya cocok, pilih <b>benar</b>.','Kalau tidak cocok, pilih <b>salah</b>.'),...some(TF,8).map(([p,a,b],i)=>{const ok=i%2===0,s=ok?a:b;return q(svg(P[p])+text(s),s+' Benar atau salah?',ok?'benar':'salah',[ok?'salah':'benar'],{after:a})})];
// ---- Sentences ----
const SUS=['Ibu memasak nasi','Ayah membaca koran','Adik minum susu','Kucing itu tidur','Budi bermain bola','Sinta menyiram bunga','Kakak mencuci piring','Nenek menjahit baju'],SUS2=['Rani pergi ke sekolah naik sepeda','Ayah memperbaiki sepeda di halaman','Kami menanam pohon di kebun','Setiap pagi Adik minum segelas susu','Paman menangkap ikan di sungai','Bu Guru membacakan cerita untuk kami'];
const susun=l=>()=>[note('Menyusun kalimat','Kalimat memberi tahu <b>siapa</b> dan <b>melakukan apa</b>.','Huruf pertama kalimat adalah huruf besar.',`Contoh: ${l[0]}.`),...some(l,4).map(s=>{const w=s.split(' '),seq=w;return{t:'phrase',L:'id:',rule:'Susun kalimatnya',say:'Susun kalimatnya',after:s+'.',miss:'Susun kalimat',seq,keys:mix(seq)}})];
const list=(a,...l)=>()=>{const out=l.map(x=>{const[s,r,w]=x.split('|');return q(text(s)+ask(a),`${s.replace(/…/g,'')} ${a}`,r,w.split(';'),{fact:1})});return some(out,8)};
export const kata=maker('kat',[
[0,'La li lu le lo','La li lu le lo',huruf('l',LW)],
[0,'Ba bi bu be bo','Ba bi bu be bo',huruf('b',starts('b'))],
[0,'Ka ki ku ke ko','Ka ki ku ke ko',huruf('k',starts('k'))],
[0,'Suku kata awal yang hilang','Missing first part',missing(long(2),0)],
[0,'Suku kata akhir yang hilang','Missing last part',missing(long(2),-1)],
[0,'Gabungkan suku kata','Put the parts together',after([note('Menggabungkan suku kata','bo + la menjadi bola','sa + pi menjadi sapi')],joinup)],
[0,'Tepuk suku kata','Clap the parts',()=>count([...long(1),...some(long(2),5),...long(3),...long(4)])()],
[0,'Huruf vokal di nama hewan','Vowels in animal names',vok],
[0,'Bagaimana hewan bergerak?','How do animals move?',gerak],
[0,'Benar atau salah?','True or not true?',benar],
[0,'Susun kalimat pendek','Build a short sentence',susun(SUS)],
[0,'Tersesat di taman','Lost at the park',texts('id:',
['Tersesat di taman bermain','playground','Tono pergi ke taman bermain dengan Ayah. Tono melihat balon merah, lalu berlari mengejarnya. Sekarang Ayah tidak terlihat. Tono menangis. Ia bertanya kepada Pak Satpam.','Dengan siapa Tono pergi?|Ayah|Ibu;Kakek','Mengapa Tono menangis?|Ayah tidak terlihat.|Balonnya pecah.;Ia lapar.','Kepada siapa Tono bertanya?|Pak Satpam|temannya;penjual es'],
['Tidak ikut orang asing','shop','Lani menunggu Ibu di depan toko. Seorang yang tidak dikenal memberi permen. Lani berkata, "Tidak, terima kasih." Lani masuk ke toko dan mencari Ibu.','Di mana Lani menunggu?|di depan toko|di sekolah;di kebun','Apa yang diberikan orang itu?|permen|buku;bola','Apa yang dilakukan Lani?|mencari Ibu|ikut pergi;makan permen'],
['Kartu nama Dika','bag','Dika membawa kartu di dalam tasnya. Di kartu itu ada nama Dika dan nomor telepon Ibu. Di kebun binatang Dika tersesat. Petugas membaca kartunya, lalu menelepon Ibu.','Apa yang ada di dalam tas Dika?|kartu|roti;payung','Di mana Dika tersesat?|di kebun binatang|di pasar;di pantai','Siapa yang menelepon Ibu?|petugas|Dika;teman'])],
[1,'Pisahkan suku kata','Cut into parts',split],
[1,'Kata tanya','Question words',after([note('Kata tanya','<b>Apa</b> untuk benda. <b>Siapa</b> untuk orang.','<b>Di mana</b> untuk tempat. <b>Kapan</b> untuk waktu.','<b>Mengapa</b> untuk alasan. <b>Bagaimana</b> untuk cara. <b>Berapa</b> untuk jumlah.')],list('Kata tanya apa yang cocok?','… yang memasak nasi? Ibu.|Siapa|Kapan;Di mana','… kamu bermain? Di halaman.|Di mana|Siapa;Mengapa','… kita berangkat? Besok pagi.|Kapan|Siapa;Berapa','… Adik menangis? Karena jatuh.|Mengapa|Di mana;Kapan','… caramu ke sekolah? Naik sepeda.|Bagaimana|Siapa;Kapan','… harga buku ini? Lima ribu rupiah.|Berapa|Siapa;Di mana','… yang kamu makan? Roti.|Apa|Kapan;Di mana','… nama gurumu? Bu Sari.|Siapa|Berapa;Kapan'))],
[1,'Susun kalimat panjang','Build a longer sentence',susun(SUS2)],
[1,'Huruf besar dan titik','Capitals and full stops',after([note('Huruf besar','Dipakai di awal kalimat, nama orang, nama kota, nama hari, dan nama bulan.','Akhir kalimat diberi titik. Kalimat tanya diberi tanda tanya.')],list('Mana yang benar?','Kalimat tentang Budi|Budi pergi ke pasar.|budi pergi ke pasar.;Budi pergi ke Pasar','Kalimat tentang kota|Kami tinggal di Bandung.|Kami tinggal di bandung.;kami tinggal di Bandung.','Kalimat tentang hari|Hari ini hari Senin.|Hari ini hari senin.;hari ini hari Senin','Kalimat tanya|Siapa namamu?|Siapa namamu.;siapa namamu?','Kalimat tentang Rina|Rina dan Tono bermain.|Rina dan tono bermain.;rina dan Tono bermain.','Kalimat tanya tentang rumah|Di mana rumahmu?|di mana rumahmu?;Di mana rumahmu.','Kalimat tentang bulan|Sekolah libur di bulan Juli.|Sekolah libur di bulan juli.;sekolah libur di bulan Juli.'))],
[1,'Kata benda, kerja, dan sifat','Nouns, verbs, adjectives',after([note('Jenis kata','<b>Kata benda</b>: nama benda, orang, atau hewan. Contoh: meja.','<b>Kata kerja</b>: perbuatan. Contoh: menulis.','<b>Kata sifat</b>: keadaan. Contoh: tinggi.')],()=>some('meja|b guru|b sungai|b kelinci|b menulis|k berlari|k memasak|k tidur|k tinggi|s manis|s rajin|s dingin|s'.split(' '),8).map(x=>{const[w,t]=x.split('|'),N={b:'kata benda',k:'kata kerja',s:'kata sifat'};return q(text(w)+ask('Jenis kata apa?'),`${w}. Jenis kata apa?`,N[t],Object.values(N).filter(y=>y!==N[t]))}))],
[1,'Kata penghubung','Joining words',after([note('Kata penghubung','<b>dan</b> menggabungkan. <b>atau</b> memilih.','<b>tetapi</b> menunjukkan perbedaan.','<b>karena</b> memberi alasan. <b>supaya</b> memberi tujuan.')],bank(`Aku suka apel … jeruk. Aku makan keduanya.|dan|tetapi;karena
Kamu mau teh … susu? Pilih satu.|atau|karena;supaya
Tasnya kecil, … isinya banyak.|tetapi|atau;supaya
Ia tidak masuk sekolah … sakit.|karena|dan;atau
Kita belajar … menjadi pandai.|supaya|tetapi;atau
Hujan turun, … kami tetap berangkat.|tetapi|supaya;atau
Lantai basah … ember tumpah.|karena|atau;supaya
Cuci tanganmu … kuman hilang.|supaya|tetapi;atau`))],
[2,'Imbuhan me-, ber-, di-','Prefixes',after([note('Imbuhan','me + baca = membaca','me + tulis = menulis','me + sapu = menyapu','ber + main = bermain','di + makan = dimakan')],bank(`me + pukul = …|memukul|mempukul;menpukul
me + tulis = …|menulis|mentulis;metulis
me + sapu = …|menyapu|mensapu;mesapu
me + kirim = …|mengirim|mengkirim;menkirim
me + baca = …|membaca|menbaca;mebaca
me + ganti = …|mengganti|menganti;menyanti
Bola itu … oleh Budi.|ditendang|menendang;tertendangi
Kami … di lapangan setiap sore.|bermain|dimain;memain
Surat itu … oleh Ayah.|dibaca|membaca;berbaca`))],
[2,'Kata baku','Standard spelling',after([note('Kata baku','Kata baku ditulis sesuai kamus.','Tulis <b>apotek</b>, bukan apotik.','Tulis <b>nasihat</b>, bukan nasehat.')],list('Mana kata yang baku?','Tempat membeli obat|apotek|apotik;apotec','Pesan yang baik dari orang tua|nasihat|nasehat;nasihad','Selalu bergerak dan rajin|aktif|aktip;aktiv','Bulan kesebelas|November|Nopember;Nofember','Kendaraan roda empat untuk banyak orang|bus|bis;buss','Waktu atau masa|zaman|jaman;zamman','Belajar dengan melakukan langsung|praktik|praktek;praktig','Boleh melakukan sesuatu|izin|ijin;isin','Surat tanda lulus|ijazah|ijasah;izajah'))],
[2,'Pantun','Pantun',after([note('Pantun','Pantun punya empat baris.','Baris 1 dan 2 disebut <b>sampiran</b>. Baris 3 dan 4 disebut <b>isi</b>.','Bunyi akhirnya a-b-a-b.')],bank(`Satu bait pantun ada berapa baris?|empat|dua;enam
Baris ketiga dan keempat pantun disebut …|isi|sampiran;judul
Baris pertama dan kedua pantun disebut …|sampiran|isi;penutup
Rima pantun adalah …|a-b-a-b|a-a-b-b;a-b-b-c
“Jalan-jalan ke kota Blitar, jangan lupa membeli sukun. Kalau kamu ingin pintar, …”|belajarlah dengan tekun|mari pergi ke kebun raya;belilah sepatu baru
“Burung nuri terbang tinggi, hinggap sebentar di dahan pala. Rajin-rajin gosok gigi, …”|supaya sehat setiap masa|supaya bisa membeli roti;supaya cepat pergi
“Buah mangga buah pepaya, dibeli Ibu di hari Minggu. Jadi anak jangan bergaya, …”|lebih baik mencari ilmu|lebih baik makan pepaya;ayo kita ke pasar`))],
[2,'Kalimat langsung','Direct speech',after([note('Kalimat langsung','Ucapan orang ditulis di antara tanda petik.','Ibu berkata, “Ayo makan.”','Kalimat tidak langsung: Ibu mengajak kami makan.')],bank(`Mana kalimat langsung?|Ayah berkata, “Ayo berangkat.”|Ayah mengajak kami berangkat.;Ayah sudah berangkat.
Mana kalimat tidak langsung?|Rina berkata bahwa ia lapar.|Rina berkata, “Aku lapar.”;“Aku lapar,” kata Rina.
Ucapan orang ditulis di antara tanda …|petik|tanya;kurung
Dimas berkata, “Saya sakit.” Artinya …|Dimas berkata bahwa ia sakit.|Dimas berkata bahwa saya sakit.;Dimas bertanya siapa yang sakit.
Sebelum tanda petik pembuka, sesudah kata “berkata”, ada tanda …|koma|titik;seru
“Kapan kamu pulang?” tanya Ibu. Artinya …|Ibu bertanya kapan aku pulang.|Ibu menyuruh aku pulang.;Ibu sudah pulang.`))]]);
