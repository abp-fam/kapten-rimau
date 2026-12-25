// More PAI: the prophets, and when to say basmalah and hamdalah. Always in Indonesian. Both topics are hidden from the children until a grown-up has checked them (`wait` in lessons.js).
// Prophets are never drawn: the pictures show things from their stories. Prayers stand between marks and are never read aloud, see islam.js. Add skills at the END.
import{P,svg}from'./art.js';
import{mix}from'./quiz.js';
import{some,any,text,ask,q,maker,bank,two,sort,order,uniq,R}from'./civic.js';
import{note,after}from'./islam.js';
const D=s=>'\u2061'+s+'\u2062';
const NABI='Adam Idris Nuh Hud Saleh Ibrahim Lut Ismail Ishak Yakub Yusuf Ayub Syuaib Musa Harun Zulkifli Daud Sulaiman Ilyas Ilyasa Yunus Zakaria Yahya Isa Muhammad'.split(' ');
const row=(from,to)=>note(`Nabi ke-${from} sampai ke-${to}`,NABI.slice(from-1,to).map((n,i)=>`${from+i}. ${n}`).join(' &nbsp; '));
const nextOf=(lo,hi)=>()=>uniq(6,()=>{const i=R(lo-1,hi-2);return q(text(`Nabi ${NABI[i]}`)+ask('Siapa nabi berikutnya?'),`Siapa nabi sesudah Nabi ${NABI[i]}?`,NABI[i+1],some(NABI.slice(lo-1,hi).filter((_,j)=>j+lo-1!==i&&j+lo-1!==i+1),2),{after:`Nabi ${NABI[i]}, lalu Nabi ${NABI[i+1]}`})});
const tower=(lo,hi)=>()=>[0,1].map(()=>{const i=R(lo-1,hi-4),s=NABI.slice(i,i+4);return{t:'tower',L:'id:',rule:'Yang lebih dulu di paling bawah',say:'Urutkan nama nabi. Yang lebih dulu di paling bawah.',miss:'Urutan nabi',seq:s,keys:mix(s)}});
const learn=(lo,hi)=>after([row(lo,hi)],()=>[...nextOf(lo,hi)(),...tower(lo,hi)()]);
const STORY=[['Nuh','boat','Nabi Nuh membuat kapal besar sebelum banjir datang.'],['Yunus','whale','Nabi Yunus berada di dalam perut ikan besar, lalu berdoa.'],['Sulaiman','antpic','Nabi Sulaiman memahami bahasa hewan, juga bahasa semut.'],['Ibrahim','fire','Nabi Ibrahim tidak terbakar oleh api, dengan izin Allah.'],['Musa','sea11','Nabi Musa memukulkan tongkatnya dan laut terbelah, dengan izin Allah.'],['Yusuf','well','Nabi Yusuf dimasukkan ke dalam sumur oleh saudara-saudaranya.'],['Daud','iron11','Nabi Daud melunakkan besi, dengan izin Allah.'],['Saleh','camel11','Nabi Saleh diberi mukjizat unta betina.']];
Object.assign(P,{
sea11:'<path d="M4 20h92v66H4z" fill="#ffe2a0"/><path d="M4 20h30q-8 16 2 32t-4 34H4zM96 20H66q8 16-2 32t4 34h28z" fill="#2f9be0"/><path d="M10 34q8-6 16 0M10 54q8-6 16 0M10 72q8-6 14 0M76 34q8-6 14 0M74 54q8-6 16 0M78 72q8-6 14 0" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/>',
iron11:'<path d="M20 70h60v14H20z" fill="#5b6d77"/><path d="M14 44h56q18 0 20 12-14 2-22 14H34q0-14-20-26z" fill="#758c99"/><path d="M34 14h30v14H34z" fill="#3c4a52"/><path d="M58 26l16 18" stroke="#8c4a26" stroke-width="7" stroke-linecap="round"/>',
camel11:'<path d="M20 56q4-16 16-14 6-22 18-22t16 22q14 2 14 18v28h-8V66H34v22h-8V64q-10-2-12-18V28h-8v-8q14-4 16 8z" fill="#c98f55"/><circle cx="12" cy="22" r="2"/>'});
const card=([n,p,s])=>({t:'teach',text:`Nabi ${n}`,art:svg(P[p]),say:[s]});
const tales=l=>()=>[...l.map(card),...mix(l).map((x,i)=>i%2?q(svg(P[x[1]])+ask('Ini kisah nabi siapa?'),'Gambar ini mengingatkan kita pada kisah nabi siapa?',`Nabi ${x[0]}`,some(l.filter(y=>y!==x),2).map(y=>`Nabi ${y[0]}`),{after:x[2]}):q(text(`Nabi ${x[0]}`)+ask('Mana gambar dari kisahnya?'),`Mana gambar dari kisah Nabi ${x[0]}?`,svg(P[x[1]]),some(l.filter(y=>y!==x),3).map(y=>svg(P[y[1]])),{after:x[2]}))];
export const nabi=maker('pnb',[
[0,'Kisah para nabi 1','Stories of the prophets 1',tales(STORY.slice(0,4))],
[0,'Kisah para nabi 2','Stories of the prophets 2',tales(STORY.slice(4))],
[0,'Nabi ke-1 sampai ke-5','Prophets 1 to 5',learn(1,5)],
[0,'Mengenal nabi','About the prophets',after([note('Nabi dan rasul','Nabi dan rasul adalah <b>utusan Allah</b>.','Kita mengenal <b>25</b> nabi dan rasul.','Nabi pertama adalah <b>Nabi Adam</b>.','Nabi terakhir adalah <b>Nabi Muhammad saw.</b>')],bank(`Nabi yang pertama adalah …|Nabi Adam|Nabi Musa;Nabi Isa
Nabi yang terakhir adalah …|Nabi Muhammad saw.|Nabi Adam;Nabi Nuh
Jumlah nabi dan rasul yang wajib kita ketahui adalah …|25|10;99
Nabi dan rasul adalah utusan …|Allah|raja;malaikat
Nabi mengajak manusia untuk …|menyembah Allah|menyembah patung;mengumpulkan harta
Percaya kepada nabi dan rasul termasuk rukun …|iman|Islam;tetangga
Sesudah menyebut nama Nabi Muhammad, kita membaca …|selawat|pantun;angka`))],
[1,'Nabi ke-6 sampai ke-12','Prophets 6 to 12',learn(6,12)],
[1,'Nabi ke-13 sampai ke-19','Prophets 13 to 19',learn(13,19)],
[1,'Nabi ke-20 sampai ke-25','Prophets 20 to 25',learn(20,25)],
[1,'Sifat wajib rasul','Qualities of the messengers',after([note('Empat sifat wajib rasul','<b>Sidik</b>: jujur','<b>Amanah</b>: dapat dipercaya','<b>Tablig</b>: menyampaikan','<b>Fatanah</b>: cerdas')],bank(`Sidik artinya …|jujur|cerdas;kuat
Amanah artinya …|dapat dipercaya|kaya;menyampaikan
Tablig artinya …|menyampaikan|tidur;jujur
Fatanah artinya …|cerdas|sabar;dapat dipercaya
Mengembalikan barang temuan meniru sifat …|amanah|fatanah;tablig
Berkata apa adanya meniru sifat …|sidik|fatanah;tablig
Rajin belajar supaya pandai meniru sifat …|fatanah|sidik;amanah`))],
[2,'Ulul azmi','Ulul azmi',after([note('Rasul ulul azmi','Lima rasul yang sangat sabar dan teguh:','Nuh, Ibrahim, Musa, Isa, dan Muhammad.')],bank(`Rasul ulul azmi berjumlah …|lima|dua;sepuluh
Ulul azmi berarti rasul yang sangat …|sabar dan teguh|kaya;tinggi
Manakah yang termasuk ulul azmi?|Nabi Nuh|Nabi Yusuf;Nabi Yunus
Manakah yang termasuk ulul azmi? Pilih satu.|Nabi Ibrahim|Nabi Hud;Nabi Lut
Manakah yang bukan ulul azmi?|Nabi Yahya|Nabi Musa;Nabi Isa
Nabi Musa menerima kitab …|Taurat|Zabur;Injil
Nabi Daud menerima kitab …|Zabur|Injil;Taurat
Nabi Isa menerima kitab …|Injil|Zabur;Al-Qur’an
Nabi Muhammad saw. menerima kitab …|Al-Qur’an|Taurat;Injil#quran`))],
[2,'Meneladani para nabi','Learning from the prophets',bank(`Nabi Ayub sakit lama tetapi tetap …|sabar|marah;sombong
Nabi Sulaiman kaya dan berkuasa, tetapi tetap …|bersyukur|kikir;malas
Nabi Yusuf memaafkan saudara-saudaranya. Kita belajar …|memaafkan|membalas;melupakan keluarga
Nabi Ibrahim dan Nabi Ismail membangun …|Kakbah|Menara;Istana#kakbah
Nabi Yunus berdoa dan memohon ampun saat …|di dalam perut ikan besar|di atas gunung;di pasar
Ayah Nabi Yusuf adalah …|Nabi Yakub|Nabi Lut;Nabi Hud
Ayah Nabi Sulaiman adalah …|Nabi Daud|Nabi Musa;Nabi Isa`)]]);
// ---- Basmalah and hamdalah ----
const pray=(t,ar,lat,mean,use)=>({t:'teach',text:t,art:`<b class="arw">${D(ar)}</b><span class="lat">${lat}</span><p class="mn">${mean}</p>`,say:[`${t}. ${use} Bacalah bersama ayah, ibu, atau guru.`,`Artinya: ${mean}`]});
const BAS=pray('Basmalah','بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ','Bismillāhir-raḥmānir-raḥīm','Dengan nama Allah Yang Maha Pengasih, Maha Penyayang','Dibaca sebelum memulai.'),HAM=pray('Hamdalah','اَلْحَمْدُ لِلّٰهِ رَبِّ الْعٰلَمِيْنَ','Al-ḥamdu lillāhi rabbil-‘ālamīn','Segala puji bagi Allah, Tuhan seluruh alam','Dibaca sesudah selesai dan saat bersyukur.');
const WHEN=`Sebelum makan, kita membaca …|basmalah|hamdalah#rice
Sesudah makan, kita membaca …|hamdalah|basmalah#rice
Sebelum belajar, kita membaca …|basmalah|hamdalah#book
Sesudah selesai belajar, kita membaca …|hamdalah|basmalah#book
Mendapat hadiah, kita mengucap …|hamdalah|basmalah#present
Sebelum minum, kita membaca …|basmalah|hamdalah#drinkcup
Sembuh dari sakit, kita mengucap …|hamdalah|basmalah#happy
Sebelum menulis, kita membaca …|basmalah|hamdalah#pencil
Selamat sampai di rumah, kita mengucap …|hamdalah|basmalah#house
Sebelum memakai sepatu, kita membaca …|basmalah|hamdalah#shoe`;
export const basmalah=maker('pbh',[
[0,'Kapan membaca basmalah?','When to say basmalah',after([BAS],bank(WHEN))],
[0,'Kapan membaca hamdalah?','When to say hamdalah',after([HAM],bank(WHEN))],
[0,'Sebelum atau sesudah?','Before or after?',after([BAS,HAM],sort('Basmalah atau hamdalah?','basmalah','hamdalah','mau makan;mau minum;mau belajar;mau menulis;mau bepergian;mau bekerja','selesai makan;selesai belajar;mendapat hadiah;sembuh dari sakit;sampai dengan selamat;hujan turun setelah kemarau'))],
[1,'Artinya','What they mean',after([BAS,HAM],bank(`Basmalah artinya “Dengan nama …”|Allah|guru;ayah
Hamdalah artinya “Segala puji bagi …”|Allah|manusia;raja
Ar-Rahman artinya Allah Maha …|Pengasih|Mendengar;Melihat
Ar-Rahim artinya Allah Maha …|Penyayang|Kaya;Mendengar
Hamdalah adalah tanda kita …|bersyukur|marah;lupa
Basmalah dibaca di awal Surah …|Al-Fatihah|tidak ada surah;hanya surah terakhir#quran
Hamdalah terdapat dalam Surah Al-Fatihah ayat …|2|7;5#quran`))],
[1,'Ucapan yang tepat','The right words',after([note('Ucapan yang baik','<b>Subhanallah</b>: kagum pada ciptaan Allah','<b>Astagfirullah</b>: memohon ampun','<b>Insyaallah</b>: saat berjanji','<b>Alhamdulillah</b>: bersyukur')],bank(`Berjanji datang besok, kita mengucap …|insyaallah|astagfirullah;alhamdulillah
Melihat ciptaan Allah yang indah, kita mengucap …|subhanallah|astagfirullah;insyaallah#rainbow
Menyesal berbuat salah, kita mengucap …|astagfirullah|alhamdulillah;insyaallah
Mendapat nilai baik, kita mengucap …|alhamdulillah|astagfirullah;insyaallah#star
Bertemu teman muslim, kita mengucap …|assalamualaikum|astagfirullah;subhanallah#wave
Sesudah bersin, kita mengucap …|alhamdulillah|insyaallah;astagfirullah`))],
[2,'Adab dan syukur','Good manners and thanks',bank(`Kalau lupa membaca basmalah sebelum makan, kita …|membacanya saat ingat|berhenti makan seharian;tidak perlu membacanya#rice
Bersyukur dengan perbuatan contohnya …|memakai nikmat untuk kebaikan|menyimpan semuanya sendiri;membuang makanan
Makan sebaiknya dengan tangan …|kanan|kiri;dua-duanya#hand
Basmalah tidak dibaca untuk perbuatan yang …|buruk|baik;sulit
Orang yang bersyukur tidak suka …|mengeluh|berbagi;menolong
Membaca basmalah membuat kita ingat bahwa semua terjadi dengan izin …|Allah|teman;diri sendiri`)],
[2,'Yang mana dulu?','Which one first?',order('Yang pertama di paling bawah',['Mencuci tangan;Membaca basmalah;Makan;Membaca hamdalah','Membaca basmalah;Membuka buku;Belajar;Membaca hamdalah','Membaca basmalah;Menulis surat;Membaca hamdalah;Mengirim surat'],2)]]);
