// Two English topics for children who meet English for the first time. "My first English" follows the seven units of the children's Kelas 1 book,
// "Can you? Let's go!" is about abilities, invitations and short talks. The word themes and grammar steps follow the public lists of
// Pre A1 Starters (Basic), A1 Movers (Medium) and A2 Flyers (Hard). All sentences and pictures are our own.
// en(text, meaning) also tells mean.js the Indonesian meaning.
import{P,svg,ear}from'./art.js';
import{mix}from'./quiz.js';
import{en}from'./year2.js';
const some=(a,n)=>mix(a).slice(0,n),read=x=>`<p class="read">${x}</p>`,rows=s=>s.trim().split('\n').map(x=>x.split('|'));
// ---- Pictures made from other pictures: _s small, _2 and _3 more than one, _no crossed out, _sh only a shadow ----
const small=k=>`<g transform="translate(32 34) scale(.36)">${P[k]}</g>`,more={
_s:small,_2:k=>`<g transform="translate(0 26) scale(.5)">${P[k]}</g><g transform="translate(50 26) scale(.5)">${P[k]}</g>`,
_3:k=>[[25,2],[0,50],[50,50]].map(([x,y])=>`<g transform="translate(${x} ${y}) scale(.48)">${P[k]}</g>`).join(''),
_no:k=>`<g opacity=".75">${P[k]}</g><path d="M14 14l72 72M86 14L14 86" stroke="#d6281e" stroke-width="9" stroke-linecap="round"/>`,
_sh:k=>`<g style="filter:brightness(0) opacity(.8)">${P[k]}</g>`};
const art=k=>{const m=/^(.+?)(_s|_2|_3|_no|_sh)$/.exec(k);if(m&&!P[k])P[k]=more[m[2]](m[1]);return k};
const q=(ask,say,a,o,after,x)=>({t:'num',ask,say:[say],a,o:mix([...new Set([a,...o])]),after:after||a,...x});
const learn=([p,t])=>({t:'learn',ask:svg(P[p]),a:t,learn:t});
// Picture, sentence, meaning. Learn three, use those, learn three more, then all together, then build one and say one.
const set=(s,more=1)=>{const l=rows(s).map(([p,t,m])=>{en(t.replace(/[.,!?]/g,''),m);return[art(p),en(t,m)]}),oth=(x,i,n)=>some(l.filter(y=>y[0]!==x[0]&&y[1]!==x[1]),n).map(y=>y[i]);
const ways=[x=>q(svg(P[x[0]]),en('Which one is right?','Mana yang benar?'),x[1],oth(x,1,2)),x=>q(ear,x[1],x[0],oth(x,0,3),x[1],{pics:true}),x=>q(read(x[1]),x[1],x[0],oth(x,0,3),x[1],{pics:true})];
return()=>{const m=mix(l),a=m.slice(0,3),b=m.slice(3,6),words=t=>t.replace(/[.,!?]/g,'').split(' '),long=m.filter(x=>words(x[1]).length>2&&words(x[1]).length<7),out=[...a.map(learn),...mix(a).map((x,i)=>ways[i%2](x)),...b.map(learn),...mix(b).map((x,i)=>ways[(i+1)%3](x)),...some(l,2).map((x,i)=>ways[i+1](x))];
if(long.length&&more){const w=words(long[0][1]);out.push({t:'sent',w:long[0][0],seq:w,at:0,o:mix(w)});out.push({t:'say',w:words(long[long.length-1][1]).join(' '),p:long[long.length-1][0]})}return out}};
// Picture, question, meaning, right answer = meaning, wrong answers. The first two are shown with their answer.
const pr=s=>{const[a,b]=s.split('=');return en(a,b)};
const talk=(s,note)=>{const l=rows(s).map(([p,t,m,a,w])=>({p:art(p),t:en(t,m),a:pr(a),w:w.split(';').map(pr)})),n=note&&en(...note);
return()=>{const m=mix(l);return[...(n?[{t:'teach',text:n,art:m.slice(0,2).map(x=>`<div class="yn"><p>${svg(P[x.p])}<b>${x.t}</b><i class="y">${x.a}</i></p></div>`).join(''),say:[n,...m.slice(0,2).flatMap(x=>[x.t,x.a])]}]:m.slice(0,2).map(x=>({t:'learn',ask:svg(P[x.p])+read(x.t),a:x.a,learn:[x.t,x.a]}))),...m.slice(0,8).map(x=>q(svg(P[x.p])+read(x.t),x.t,x.a,x.w))]}};
// Short texts: title|picture|text|meaning, then one line for each question.
const texts=(...l)=>()=>some(l,3).flatMap(([p,t,m,...qs])=>[{t:'passage',title:en('Read and answer','Baca dan jawab'),p:art(p),text:en(t,m)},...qs.map(x=>{const[s,sm,a,w]=x.split('|');return q(`<p class="read sm">${t}</p><p class="qask">${en(s,sm)}</p>`,s,pr(a),w.split(';').map(pr))})]);
const s=(n,d,make)=>({n,d,make});
export const first=[
s('Hello! How are you?',0,talk(`wave|Hello!|Halo!|Hi!=Hai!|Goodbye!=Selamat tinggal!;I am seven.=Umurku tujuh tahun.
sunrise|Good morning!|Selamat pagi!|Good morning!=Selamat pagi!|Good night!=Selamat tidur!;Thank you.=Terima kasih.
happy|How are you?|Apa kabar?|I am fine, thank you.=Aku baik, terima kasih.|I am Budi.=Aku Budi.;Good night!=Selamat tidur!
moon|Good night!|Selamat tidur!|Good night!=Selamat tidur!|Good morning!=Selamat pagi!;I am fine.=Aku baik.
gift|This is for you.|Ini untukmu.|Thank you!=Terima kasih!|Goodbye!=Selamat tinggal!;Hello!=Halo!
wave|Goodbye!|Selamat tinggal!|See you!=Sampai jumpa!|Hello!=Halo!;Thank you!=Terima kasih!
boy|Nice to meet you.|Senang bertemu denganmu.|Nice to meet you too.=Senang bertemu denganmu juga.|Good night!=Selamat tidur!;I am seven.=Umurku tujuh tahun.
sad|Are you OK?|Kamu baik-baik saja?|No, I am sad.=Tidak, aku sedih.|Yes, I am happy.=Ya, aku senang.;I am Rina.=Aku Rina.`,['Say hello and answer.','Ucapkan halo dan jawab.'])),
s('My name is …',0,talk(`boy|What is your name?|Siapa namamu?|My name is Dito.=Namaku Dito.|I am fine.=Aku baik.;Goodbye!=Selamat tinggal!
girl|Who are you?|Kamu siapa?|I am Rina.=Aku Rina.|I am seven.=Umurku tujuh tahun.;It is red.=Warnanya merah.
boy|Who is he?|Siapa dia?|He is Dito.=Dia Dito.|She is Rina.=Dia Rina.;I am fine.=Aku baik.
girl|Who is she?|Siapa dia?|She is Rina.=Dia Rina.|He is Dito.=Dia Dito.;It is a book.=Itu buku.
robot|What is its name?|Siapa namanya?|Its name is Kiwi.=Namanya Kiwi.|I am Rina.=Aku Rina.;She is Rina.=Dia Rina.
teacher|Who is she?|Siapa dia?|She is my teacher.=Dia guruku.|He is my father.=Dia ayahku.;I am seven.=Umurku tujuh tahun.
catpic|Who is this?|Siapa ini?|This is my cat.=Ini kucingku.|This is my father.=Ini ayahku.;I am a girl.=Aku anak perempuan.
girl|Are you a boy or a girl?|Kamu anak laki-laki atau perempuan?|I am a girl.=Aku anak perempuan.|I am a boy.=Aku anak laki-laki.;I am fine.=Aku baik.`,['Tell your name.','Sebutkan namamu.'])),
s('My number is ten',0,set(`one|My number is one.|Nomorku satu.
two|My number is two.|Nomorku dua.
three|My number is three.|Nomorku tiga.
four|My number is four.|Nomorku empat.
five|I am five years old.|Umurku lima tahun.
six|I am six years old.|Umurku enam tahun.
seven|I am seven years old.|Umurku tujuh tahun.
eight|I am eight years old.|Umurku delapan tahun.
nine|My number is nine.|Nomorku sembilan.
ten|My number is ten.|Nomorku sepuluh.`)),
s('I have a book',0,set(`book|I have a book.|Aku punya sebuah buku.
book_3|I have three books.|Aku punya tiga buku.
pen|I have a pen.|Aku punya sebuah pena.
pencil_2|I have two pencils.|Aku punya dua pensil.
bag|I have a bag.|Aku punya sebuah tas.
ruler|I have a ruler.|Aku punya sebuah penggaris.
crayon_3|I have three crayons.|Aku punya tiga krayon.
scissors|I have scissors.|Aku punya gunting.`)),
s('What color is it?',0,set(`red_car|The car is red.|Mobil itu merah.
blue_car|The car is blue.|Mobil itu biru.
yellow_balloon|The balloon is yellow.|Balon itu kuning.
green_balloon|The balloon is green.|Balon itu hijau.
pink_bag|The bag is pink.|Tas itu merah muda.
black_bag|The bag is black.|Tas itu hitam.
orange_shirt|The shirt is orange.|Baju itu jingga.
purple_cup|The cup is purple.|Cangkir itu ungu.`)),
s('A big circle, a small square',0,set(`circle|It is a big circle.|Ini lingkaran besar.
circle_s|It is a small circle.|Ini lingkaran kecil.
square|It is a big square.|Ini persegi besar.
square_s|It is a small square.|Ini persegi kecil.
triangle|It is a big triangle.|Ini segitiga besar.
triangle_s|It is a small triangle.|Ini segitiga kecil.
star|It is a big star.|Ini bintang besar.
star_s|It is a small star.|Ini bintang kecil.
heart_s|It is a small heart.|Ini hati kecil.`)),
s('This is my family',0,set(`father|This is my father.|Ini ayahku.
woman|This is my mother.|Ini ibuku.
baby|This is my baby brother.|Ini adik bayiku.
boy|This is my brother.|Ini saudara laki-lakiku.
girl|This is my sister.|Ini saudara perempuanku.
grandfather|This is my grandfather.|Ini kakekku.
grandmother|This is my grandmother.|Ini nenekku.
dogpic|This is my dog.|Ini anjingku.`)),
s('Touch your nose',0,set(`nose|Touch your nose.|Sentuh hidungmu.
earpic|Touch your ear.|Sentuh telingamu.
mouth|Open your mouth.|Buka mulutmu.
eyepic|Close your eye.|Pejamkan matamu.
hand|Raise your hand.|Angkat tanganmu.
foot|Stamp your foot.|Hentakkan kakimu.
arm|Bend your arm.|Tekuk lenganmu.
tooth|Brush your teeth.|Sikat gigimu.`)),
s('I like it, I do not like it',0,set(`banana|I like bananas.|Aku suka pisang.
banana_no|I do not like bananas.|Aku tidak suka pisang.
fish|I like fish.|Aku suka ikan.
fish_no|I do not like fish.|Aku tidak suka ikan.
milk|I like milk.|Aku suka susu.
milk_no|I do not like milk.|Aku tidak suka susu.
carrot|I like carrots.|Aku suka wortel.
onion_no|I do not like onions.|Aku tidak suka bawang.`)),
s('Yes, it is. No, it is not.',0,talk(`catpic|Is it a cat?|Apakah ini kucing?|Yes, it is.=Ya.|No, it is not.=Bukan.
catpic|Is it a dog?|Apakah ini anjing?|No, it is not.=Bukan.|Yes, it is.=Ya.
apple|Is it an apple?|Apakah ini apel?|Yes, it is.=Ya.|No, it is not.=Bukan.
banana|Is it an egg?|Apakah ini telur?|No, it is not.=Bukan.|Yes, it is.=Ya.
red_car|Is the car red?|Apakah mobilnya merah?|Yes, it is.=Ya.|No, it is not.=Bukan.
blue_cup|Is the cup yellow?|Apakah cangkirnya kuning?|No, it is not.=Bukan.|Yes, it is.=Ya.
elephant|Is it big?|Apakah ini besar?|Yes, it is.=Ya.|No, it is not.=Bukan.
antpic|Is it an elephant?|Apakah ini gajah?|No, it is not.=Bukan.|Yes, it is.=Ya.
bird|Is it a bird?|Apakah ini burung?|Yes, it is.=Ya.|No, it is not.=Bukan.`,['Look at the picture. Answer yes or no.','Lihat gambarnya. Jawab ya atau bukan.'])),
s('He is happy, he is sad',0,set(`happy|He is happy.|Dia senang.
sad|He is sad.|Dia sedih.
angry|He is angry.|Dia marah.
tired|He is tired.|Dia lelah.
scared|He is scared.|Dia takut.
sick|He is sick.|Dia sakit.
cold|He is cold.|Dia kedinginan.
hot|He is hot.|Dia kepanasan.`)),
s('Can I have some milk?',0,set(`milk|Can I have some milk?|Boleh minta susu?
water|Can I have some water?|Boleh minta air?
bread|Can I have some bread?|Boleh minta roti?
apple|Can I have an apple?|Boleh minta apel?
cake|Can I have some cake?|Boleh minta kue?
rice|Can I have some rice?|Boleh minta nasi?
book|Can I have the book?|Boleh minta bukunya?
ball|Can I have the ball?|Boleh minta bolanya?`)),
s('My garden is colorful',0,texts(
['garden','This is my garden. The flowers are red and yellow. The tree is green. I can see a butterfly.','Ini kebunku. Bunganya merah dan kuning. Pohonnya hijau. Aku bisa melihat kupu-kupu.','What color is the tree?|Apa warna pohonnya?|green=hijau|red=merah;blue=biru','What can I see?|Apa yang bisa aku lihat?|a butterfly=seekor kupu-kupu|a cat=seekor kucing;a fish=seekor ikan'],
['dogpic','I have a dog. His name is Bobo. He is brown. Bobo likes the ball.','Aku punya seekor anjing. Namanya Bobo. Warnanya cokelat. Bobo suka bola.','What is the name of the dog?|Siapa nama anjingnya?|Bobo=Bobo|Kiwi=Kiwi;Dito=Dito','What does Bobo like?|Bobo suka apa?|the ball=bola|the book=buku;the cat=kucing'],
['bag','My bag is blue. I have two books and a pencil in my bag. I go to school.','Tasku biru. Aku punya dua buku dan satu pensil di dalam tas. Aku pergi ke sekolah.','What color is the bag?|Apa warna tasnya?|blue=biru|green=hijau;red=merah','How many books do I have?|Berapa buku yang aku punya?|two=dua|one=satu;three=tiga'],
['girl','Hello! I am Rina. I am seven years old. I have a baby brother. I like rice and fish.','Halo! Aku Rina. Umurku tujuh tahun. Aku punya adik bayi laki-laki. Aku suka nasi dan ikan.','How old is Rina?|Berapa umur Rina?|seven=tujuh|five=lima;ten=sepuluh','What does Rina like?|Rina suka apa?|rice and fish=nasi dan ikan|cake and milk=kue dan susu;bread=roti'])),
s('What is the weather like?',1,set(`sunny|It is sunny and warm.|Hari cerah dan hangat.
rainy|It is raining. Take an umbrella.|Hujan turun. Bawalah payung.
snow|It is snowing. Wear a coat.|Salju turun. Pakailah mantel.
wind|It is windy. Hold your hat.|Angin bertiup. Pegang topimu.
storm|There is a storm. Stay inside.|Ada badai. Tetaplah di dalam.
cloud|It is cloudy today.|Hari ini berawan.
rainbow|Look! There is a rainbow.|Lihat! Ada pelangi.`,0)),
s('What is the matter?',1,talk(`tooth|What is the matter?|Ada apa?|I have a toothache.=Aku sakit gigi.|I have a headache.=Aku sakit kepala.;I am hungry.=Aku lapar.
earpic|What is the matter?|Ada apa?|I have an earache.=Aku sakit telinga.|I have a toothache.=Aku sakit gigi.;I am happy.=Aku senang.
sick|How do you feel?|Bagaimana perasaanmu?|I feel sick.=Aku merasa sakit.|I am at school.=Aku di sekolah.;It is sunny.=Hari cerah.
doctor|Who helps sick people?|Siapa yang menolong orang sakit?|a doctor=dokter|a farmer=petani;a pilot=pilot
water|I am thirsty.|Aku haus.|Drink some water.=Minumlah air.|Wear a hat.=Pakailah topi.;Go to bed.=Pergilah tidur.
bread|I am hungry.|Aku lapar.|Eat some bread.=Makanlah roti.|Open the window.=Bukalah jendela.;Ride a bike.=Naiklah sepeda.
tired|I am very tired.|Aku sangat lelah.|Go to bed.=Pergilah tidur.|Kick the ball.=Tendang bolanya.;Eat some bread.=Makanlah roti.
cold|I am cold.|Aku kedinginan.|Put on your coat.=Pakailah mantelmu.|Take off your coat.=Lepaskan mantelmu.;Drink some water.=Minumlah air.`)),
s('In our town',1,talk(`library|Where can I read books?|Di mana aku bisa membaca buku?|in the library=di perpustakaan|in the hospital=di rumah sakit;in the factory=di pabrik
hospital|Where do nurses work?|Di mana perawat bekerja?|in a hospital=di rumah sakit|in a park=di taman;in a bank=di bank
farm|Where do cows live?|Di mana sapi tinggal?|on a farm=di peternakan|in a bank=di bank;in a library=di perpustakaan
shop|Where do we buy milk?|Di mana kita membeli susu?|at the shop=di toko|at the beach=di pantai;at the mosque=di masjid
playground|Where can we play on the swings?|Di mana kita bisa bermain ayunan?|at the playground=di taman bermain|at the bank=di bank;at the hospital=di rumah sakit
bus|Where do we wait for the bus?|Di mana kita menunggu bus?|at the bus stop=di halte bus|in the kitchen=di dapur;on the beach=di pantai
beach|Where can we find shells?|Di mana kita bisa menemukan kerang?|on the beach=di pantai|in the bank=di bank;in the classroom=di kelas
bank|Where do people keep money?|Di mana orang menyimpan uang?|in a bank=di bank|in a park=di taman;on a farm=di peternakan`)),
s('A day out',1,texts(
['beach','Last Sunday we went to the beach. My brother found a big shell. Mum made sandwiches. It was very windy, so my hat flew away!','Hari Minggu lalu kami pergi ke pantai. Kakakku menemukan kerang besar. Ibu membuat roti isi. Angin sangat kencang, jadi topiku terbang!','When did they go to the beach?|Kapan mereka pergi ke pantai?|last Sunday=hari Minggu lalu|yesterday=kemarin;last Friday=hari Jumat lalu','What did the brother find?|Apa yang ditemukan kakaknya?|a shell=kerang|a hat=topi;a fish=ikan','Why did the hat fly away?|Mengapa topinya terbang?|It was windy.=Angin bertiup kencang.|It was raining.=Hujan turun.;It was hot.=Udara panas.'],
['farm','Our class visited a farm. We fed the goats and saw a baby horse. The farmer was kind. She gave us some fresh milk.','Kelas kami mengunjungi peternakan. Kami memberi makan kambing dan melihat anak kuda. Petaninya baik. Ia memberi kami susu segar.','What did the class feed?|Hewan apa yang diberi makan?|the goats=kambing|the horse=kuda;the ducks=bebek','What did the farmer give them?|Apa yang diberikan petani?|milk=susu|eggs=telur;bread=roti'],
['train','Tom and his aunt took the train to the city. The journey was two hours long. Tom looked out of the window and counted bridges. He saw nine.','Tom dan bibinya naik kereta ke kota. Perjalanannya dua jam. Tom melihat ke luar jendela dan menghitung jembatan. Ia melihat sembilan.','How long was the journey?|Berapa lama perjalanannya?|two hours=dua jam|nine hours=sembilan jam;one day=satu hari','What did Tom count?|Apa yang dihitung Tom?|bridges=jembatan|trains=kereta;people=orang'])),
s('What is it made of?',2,talk(`key|What is the key made of?|Kunci itu terbuat dari apa?|metal=logam|paper=kertas;wool=wol
book|What is the book made of?|Buku itu terbuat dari apa?|paper=kertas|glass=kaca;metal=logam
scarf|What is the scarf made of?|Syal itu terbuat dari apa?|wool=wol|glass=kaca;wood=kayu
window|What are windows made of?|Jendela terbuat dari apa?|glass=kaca|wool=wol;paper=kertas
ladder|What is this ladder made of?|Tangga ini terbuat dari apa?|wood=kayu|paper=kertas;glass=kaca
medal|What is the first prize medal made of?|Medali juara satu terbuat dari apa?|gold=emas|silver=perak;wood=kayu
newspaper|What is a newspaper made of?|Koran terbuat dari apa?|paper=kertas|metal=logam;wool=wol
mirror|What is a mirror made of?|Cermin terbuat dari apa?|glass=kaca|wool=wol;bread=roti`)),
s('If it rains …',2,talk(`rainy|If it rains, …|Kalau hujan turun, …|we use an umbrella.=kita memakai payung.|we go to the beach.=kita pergi ke pantai.;we water the plants.=kita menyiram tanaman.
sunny|If it is hot, …|Kalau udara panas, …|we drink more water.=kita minum lebih banyak air.|we wear a coat.=kita memakai mantel.;we light a fire.=kita menyalakan api.
plant|If you do not water a plant, …|Kalau tanaman tidak disiram, …|it dries out.=tanamannya mengering.|it grows faster.=tanamannya tumbuh lebih cepat.;it sings.=tanamannya bernyanyi.
ice|If ice gets warm, …|Kalau es menjadi hangat, …|it melts.=es itu meleleh.|it gets harder.=es itu makin keras.;it burns.=es itu terbakar.
sick|If you feel sick, …|Kalau kamu merasa sakit, …|tell an adult.=beri tahu orang dewasa.|run faster.=lari lebih cepat.;eat candy.=makan permen.
stop|If the light is red, …|Kalau lampunya merah, …|we stop.=kita berhenti.|we cross.=kita menyeberang.;we run.=kita berlari.
book|If I finish my homework, …|Kalau PR-ku selesai, …|I can play.=aku boleh bermain.|I cannot sleep.=aku tidak bisa tidur.;I am late.=aku terlambat.`)),
s('What are you going to do?',2,set(`swim|I am going to swim tomorrow.|Besok aku akan berenang.
cooking|She is going to cook dinner.|Ia akan memasak makan malam.
train|We are going to take the train.|Kami akan naik kereta.
rainy|Look at the clouds. It is going to rain.|Lihat awannya. Sebentar lagi hujan.
book|I am going to read before bed.|Aku akan membaca sebelum tidur.
football|They are going to play football.|Mereka akan bermain sepak bola.
tent|We are going to sleep in a tent.|Kami akan tidur di tenda.`,0)),
s('A letter from a friend',2,texts(
['letter','Hi Rina, I have just moved to a new house near a lake. My bedroom is smaller than before, but I can see the water from my window. You should visit us in July. Love, Sari','Hai Rina, aku baru saja pindah ke rumah baru dekat danau. Kamarku lebih kecil dari yang dulu, tetapi aku bisa melihat air dari jendela. Kamu sebaiknya mengunjungi kami di bulan Juli. Salam sayang, Sari','Where is the new house?|Di mana rumah barunya?|near a lake=dekat danau|near a school=dekat sekolah;in a forest=di hutan','What can Sari see from her window?|Apa yang bisa dilihat Sari dari jendelanya?|the water=air danau|a mountain=gunung;a station=stasiun','What does Sari want?|Apa yang diinginkan Sari?|She wants Rina to visit.=Ia ingin Rina berkunjung.|She wants a bigger house.=Ia ingin rumah yang lebih besar.;She wants a pet.=Ia ingin hewan peliharaan.'],
['tent','We were putting up our tent when it started to rain. Everything got wet. Dad laughed and said, "Shall we sleep in the car?" In the end we told stories there until midnight. It was the best night of the holiday.','Kami sedang mendirikan tenda ketika hujan mulai turun. Semuanya basah. Ayah tertawa dan berkata, "Bagaimana kalau kita tidur di mobil?" Akhirnya kami bercerita di sana sampai tengah malam. Itu malam terbaik selama liburan.','What were they doing when it started to rain?|Apa yang sedang mereka lakukan ketika hujan mulai turun?|putting up a tent=mendirikan tenda|telling stories=bercerita;driving home=pulang naik mobil','Where did they sleep?|Di mana mereka tidur?|in the car=di mobil|in a hotel=di hotel;in the tent=di tenda','How did the writer feel about the night?|Bagaimana perasaan penulis tentang malam itu?|very happy=sangat senang|angry=marah;scared=takut'],
['robot','My uncle is an engineer. He has made a robot that can sort rubbish. It looks like a small fridge with arms. If you give it a bottle, it puts the bottle in the right box. I might become an engineer too.','Pamanku seorang insinyur. Ia membuat robot yang bisa memilah sampah. Bentuknya seperti kulkas kecil dengan lengan. Kalau kamu memberinya botol, robot itu memasukkannya ke kotak yang benar. Mungkin aku juga akan menjadi insinyur.','What does the robot do?|Apa yang dilakukan robot itu?|It sorts rubbish.=Robot itu memilah sampah.|It cooks food.=Robot itu memasak.;It fixes cars.=Robot itu memperbaiki mobil.','What does the robot look like?|Seperti apa bentuk robot itu?|a small fridge=kulkas kecil|a big car=mobil besar;a bottle=botol']))];
// ---- Can you? Let's go! ----
const SH='bird=burung elephant=gajah fish=ikan rabbit=kelinci snake=ular giraffe=jerapah butterfly=kupu-kupu crab=kepiting horse=kuda duck=bebek'.split(' ').map(x=>x.split('=')),a=w=>/^[aeiou]/.test(w)?'an '+w:'a '+w;
const shadow=()=>{const l=some(SH,8).map(([w,m])=>[w,en(`It is ${a(w)}.`,`Itu ${m}.`)]);return[{t:'teach',text:en('Whose shadow is it?','Bayangan siapa ini?'),art:`<div class="yn"><p>${svg(P[art(l[0][0]+'_sh')])}${svg(P[l[0][0]])}<b>${l[0][1]}</b></p></div>`,say:['Whose shadow is it?',l[0][1]]},...l.map(([w,t],i)=>i%2?q(svg(P[art(w+'_sh')]),'Whose shadow is it?',t,some(l.filter(y=>y[0]!==w),2).map(y=>y[1])):q(svg(P[art(w+'_sh')]),'Whose shadow is it?',w,some(l.filter(y=>y[0]!==w),3).map(y=>y[0]),t,{pics:true}))]};
const Y='Yes, it can.=Ya, bisa.',N='No, it can’t.=Tidak bisa.';
export const canlet=[
s('I can jump',0,set(`run|I can run.|Aku bisa berlari.
swim|I can swim.|Aku bisa berenang.
climb|I can climb.|Aku bisa memanjat.
dance|I can dance.|Aku bisa menari.
bicycle|I can ride a bike.|Aku bisa naik sepeda.
write|I can write.|Aku bisa menulis.
clap|I can clap.|Aku bisa bertepuk tangan.
cooking|I can cook.|Aku bisa memasak.`)),
s('A bird can fly',0,set(`bird|A bird can fly.|Burung bisa terbang.
fish|A fish can swim.|Ikan bisa berenang.
frog|A frog can jump.|Katak bisa melompat.
monkey|A monkey can climb.|Monyet bisa memanjat.
horse|A horse can run.|Kuda bisa berlari.
snake|A snake can slide.|Ular bisa melata.
parrot|A parrot can talk.|Burung beo bisa berbicara.
bee|A bee can make honey.|Lebah bisa membuat madu.`)),
s('Can it fly?',0,talk(`bird|Can a bird fly?|Bisakah burung terbang?|${Y}|${N}
fish|Can a fish walk?|Bisakah ikan berjalan?|${N}|${Y}
frog|Can a frog jump?|Bisakah katak melompat?|${Y}|${N}
elephant|Can an elephant fly?|Bisakah gajah terbang?|${N}|${Y}
monkey|Can a monkey climb?|Bisakah monyet memanjat?|${Y}|${N}
snake|Can a snake clap?|Bisakah ular bertepuk tangan?|${N}|${Y}
duck|Can a duck swim?|Bisakah bebek berenang?|${Y}|${N}
chair|Can a chair run?|Bisakah kursi berlari?|${N}|${Y}
horse|Can a horse run?|Bisakah kuda berlari?|${Y}|${N}`,['Can means bisa. Answer yes or no.','Can artinya bisa. Jawab ya atau tidak.'])),
s('Can, can’t',0,set(`swim|He can swim.|Dia bisa berenang.
swim_no|He can’t swim.|Dia tidak bisa berenang.
climb|He can climb.|Dia bisa memanjat.
climb_no|He can’t climb.|Dia tidak bisa memanjat.
bicycle|He can ride a bike.|Dia bisa naik sepeda.
bicycle_no|He can’t ride a bike.|Dia tidak bisa naik sepeda.
guitar|He can play the guitar.|Dia bisa bermain gitar.
guitar_no|He can’t play the guitar.|Dia tidak bisa bermain gitar.`)),
s('Animal shadows',0,shadow),
s('Let’s go!',0,set(`park|Let’s go to the park!|Ayo ke taman!
beach|Let’s go to the beach!|Ayo ke pantai!
library|Let’s go to the library!|Ayo ke perpustakaan!
swim|Let’s go swimming!|Ayo berenang!
football|Let’s play football!|Ayo bermain sepak bola!
book|Let’s read a book!|Ayo membaca buku!
kite|Let’s fly a kite!|Ayo bermain layang-layang!
cooking|Let’s cook!|Ayo memasak!`)),
s('Good idea! No, thank you.',0,talk(`beach|Let’s go to the beach!|Ayo ke pantai!|Good idea!=Ide bagus!|It is a cat.=Itu kucing.;I am seven.=Umurku tujuh tahun.
football|Do you want to play?|Kamu mau bermain?|Yes, please.=Ya, mau.|Good night.=Selamat tidur.;It is red.=Warnanya merah.
cake|Do you want some cake?|Kamu mau kue?|No, thank you.=Tidak, terima kasih.|I am fine.=Aku baik.;Goodbye.=Selamat tinggal.
bicycle|Let’s ride our bikes!|Ayo naik sepeda!|OK, let’s go!=Oke, ayo!|My name is Rina.=Namaku Rina.;It is a circle.=Ini lingkaran.
trophy|I won the race!|Aku menang lomba!|Well done!=Hebat!|I am sorry.=Maaf.;Good morning.=Selamat pagi.
sad|I lost my ball.|Bolaku hilang.|Let me help you.=Aku bantu, ya.|Well done!=Hebat!;Good idea!=Ide bagus!
present|Today is my birthday!|Hari ini ulang tahunku!|Happy birthday!=Selamat ulang tahun!|Good night.=Selamat tidur.;No, thank you.=Tidak, terima kasih.
door|Can I come in?|Boleh aku masuk?|Yes, come in.=Ya, masuklah.|It is a door.=Itu pintu.;I like milk.=Aku suka susu.`)),
s('Clap your hands',0,set(`clap|Clap your hands!|Tepuk tanganmu!
stand|Stand up!|Berdiri!
sit|Sit down!|Duduk!
run|Run to me!|Lari ke sini!
wave|Wave to your friend!|Lambaikan tangan ke temanmu!
quiet|Be quiet, please!|Tolong tenang!
openBookA|Open your book!|Buka bukumu!
write|Write your name!|Tulis namamu!`)),
s('What is this? What is that?',0,talk(`lion|What is this?|Apa ini?|This is a lion.=Ini singa.|This is a lamp.=Ini lampu.;This is a bus.=Ini bus.
lamp|What is this?|Apa ini?|This is a lamp.=Ini lampu.|This is a lion.=Ini singa.;This is a shoe.=Ini sepatu.
crab|What is that?|Apa itu?|That is a crab.=Itu kepiting.|That is a chair.=Itu kursi.;That is a cake.=Itu kue.
rocket|What is that?|Apa itu?|That is a rocket.=Itu roket.|That is a crab.=Itu kepiting.;That is a bed.=Itu tempat tidur.
bed|What is that?|Apa itu?|That is a bed.=Itu tempat tidur.|That is a rocket.=Itu roket.;That is a bird.=Itu burung.
drum|What is this?|Apa ini?|This is a drum.=Ini drum.|This is a tree.=Ini pohon.;This is a lion.=Ini singa.
tree|What is that?|Apa itu?|That is a tree.=Itu pohon.|That is a drum.=Itu drum.;That is a bed.=Itu tempat tidur.
shoe|What is this?|Apa ini?|This is a shoe.=Ini sepatu.|This is a bird.=Ini burung.;This is a tree.=Ini pohon.`)),
s('Three little friends',0,texts(
['frog','This is a frog. It is green. It can jump and swim. It can’t fly.','Ini katak. Warnanya hijau. Katak bisa melompat dan berenang. Katak tidak bisa terbang.','What color is the frog?|Apa warna kataknya?|green=hijau|red=merah;black=hitam','What can the frog not do?|Apa yang tidak bisa dilakukan katak?|fly=terbang|jump=melompat;swim=berenang'],
['parrot','This is a parrot. It can fly. It can say hello. It likes bananas.','Ini burung beo. Burung ini bisa terbang. Burung ini bisa berkata halo. Burung ini suka pisang.','What can the parrot say?|Apa yang bisa dikatakan burung beo?|hello=halo|goodbye=selamat tinggal;thank you=terima kasih','What does it like?|Apa yang disukainya?|bananas=pisang|fish=ikan;bread=roti'],
['turtle','This is a turtle. It is slow. It can swim. Its house is on its back.','Ini kura-kura. Jalannya lambat. Kura-kura bisa berenang. Rumahnya ada di punggungnya.','Is the turtle fast or slow?|Kura-kura cepat atau lambat?|slow=lambat|fast=cepat','Where is its house?|Di mana rumahnya?|on its back=di punggungnya|in a tree=di pohon;in a shop=di toko'])),
s('Would you like to come?',1,talk(`present|Would you like to come to my party?|Maukah kamu datang ke pestaku?|Yes, I would love to.=Ya, aku mau sekali.|Yes, it is.=Ya, benar.;She is my aunt.=Dia bibiku.
football|Shall we play after school?|Bagaimana kalau kita bermain sepulang sekolah?|Sorry, I have to help my mum.=Maaf, aku harus membantu ibuku.|It is a ball.=Itu bola.;At the shop.=Di toko.
soup|Would you like some more soup?|Mau sup lagi?|No, thanks. I am full.=Tidak, terima kasih. Aku kenyang.|I am seven.=Umurku tujuh tahun.;It is windy.=Angin bertiup.
clock|What time shall we meet?|Jam berapa kita bertemu?|At four o’clock.=Jam empat.|At the park.=Di taman.;With my brother.=Bersama kakakku.
park|Where shall we meet?|Di mana kita bertemu?|At the park.=Di taman.|At four o’clock.=Jam empat.;By bus.=Naik bus.
bus|How shall we get there?|Bagaimana kita ke sana?|By bus.=Naik bus.|On Monday.=Hari Senin.;Because I am tired.=Karena aku lelah.
umbrella|It is raining. What shall we do?|Hujan turun. Apa yang kita lakukan?|Let’s stay inside.=Ayo tetap di dalam.|Let’s have a picnic.=Ayo piknik.;Let’s go to the beach.=Ayo ke pantai.
telephone|Can I speak to Rina, please?|Boleh aku bicara dengan Rina?|Just a moment, please.=Tunggu sebentar, ya.|You are Rina.=Kamu Rina.;I like Rina.=Aku suka Rina.`)),
s('When I was small',1,set(`baby|When I was small, I could not walk.|Waktu aku kecil, aku belum bisa berjalan.
walk|When I was one, I could walk.|Waktu umurku satu tahun, aku bisa berjalan.
swim|When I was six, I could swim.|Waktu umurku enam tahun, aku bisa berenang.
book|When I was five, I could not read.|Waktu umurku lima tahun, aku belum bisa membaca.
bicycle|When I was seven, I could ride a bike.|Waktu umurku tujuh tahun, aku bisa naik sepeda.
guitar|Now I can play the guitar.|Sekarang aku bisa bermain gitar.`,0)),
s('Better, faster, stronger',1,talk(`horse|Which can run faster, a horse or a turtle?|Mana yang berlari lebih cepat, kuda atau kura-kura?|a horse=kuda|a turtle=kura-kura
giraffe|Which is taller, a giraffe or a sheep?|Mana yang lebih tinggi, jerapah atau domba?|a giraffe=jerapah|a sheep=domba
whale|Which is bigger, a whale or a shark?|Mana yang lebih besar, paus atau hiu?|a whale=paus|a shark=hiu
elephant|Which is heavier, an elephant or a lion?|Mana yang lebih berat, gajah atau singa?|an elephant=gajah|a lion=singa
plane|Which is faster, a plane or a train?|Mana yang lebih cepat, pesawat atau kereta?|a plane=pesawat|a train=kereta
mouse|Which is smaller, a mouse or a cat?|Mana yang lebih kecil, tikus atau kucing?|a mouse=tikus|a cat=kucing
snail|Which is slower, a snail or a rabbit?|Mana yang lebih lambat, siput atau kelinci?|a snail=siput|a rabbit=kelinci
rocket|Which can go higher, a rocket or a kite?|Mana yang bisa lebih tinggi, roket atau layang-layang?|a rocket=roket|a kite=layang-layang`)),
s('Animals and what they can do',1,texts(
['octopus','An octopus lives in the sea. It has eight arms and three hearts. It can change its color to hide from big fish.','Gurita hidup di laut. Gurita punya delapan lengan dan tiga jantung. Gurita bisa mengubah warnanya untuk bersembunyi dari ikan besar.','How many arms does it have?|Berapa lengannya?|eight=delapan|three=tiga;six=enam','Why does it change its color?|Mengapa gurita mengubah warnanya?|to hide=untuk bersembunyi|to eat=untuk makan;to sleep=untuk tidur'],
['bat','Bats can fly, but they are not birds. They sleep in the day and wake up at night. Many bats eat insects.','Kelelawar bisa terbang, tetapi bukan burung. Kelelawar tidur di siang hari dan bangun di malam hari. Banyak kelelawar makan serangga.','When do bats sleep?|Kapan kelelawar tidur?|in the day=di siang hari|at night=di malam hari','What do many bats eat?|Apa yang dimakan banyak kelelawar?|insects=serangga|bread=roti;fish=ikan'],
['penguin','Penguins are birds, but they can’t fly. They can swim very well. On the ice they slide on their tummies.','Penguin adalah burung, tetapi tidak bisa terbang. Penguin pandai berenang. Di atas es mereka meluncur dengan perutnya.','What can penguins not do?|Apa yang tidak bisa dilakukan penguin?|fly=terbang|swim=berenang;slide=meluncur','How do they move on the ice?|Bagaimana mereka bergerak di atas es?|They slide.=Mereka meluncur.|They fly.=Mereka terbang.;They drive.=Mereka menyetir.'])),
s('You should, you should not',2,talk(`toothbrush|I often have a toothache.|Aku sering sakit gigi.|You should brush your teeth.=Kamu sebaiknya menyikat gigi.|You should eat more candy.=Kamu sebaiknya makan lebih banyak permen.;You should run faster.=Kamu sebaiknya lari lebih cepat.
sleep|I am always tired at school.|Aku selalu lelah di sekolah.|You should go to bed earlier.=Kamu sebaiknya tidur lebih awal.|You should watch TV all night.=Kamu sebaiknya menonton TV semalaman.;You should skip breakfast.=Kamu sebaiknya tidak sarapan.
book|I have a test tomorrow.|Besok aku ada ulangan.|You should study tonight.=Kamu sebaiknya belajar malam ini.|You should lose your book.=Kamu sebaiknya menghilangkan bukumu.;You should buy a hat.=Kamu sebaiknya membeli topi.
rainy|It is going to rain.|Sebentar lagi hujan.|You should take an umbrella.=Kamu sebaiknya membawa payung.|You should wash the car.=Kamu sebaiknya mencuci mobil.;You should water the garden.=Kamu sebaiknya menyiram kebun.
sad|I was rude to my friend.|Aku kasar kepada temanku.|You should say sorry.=Kamu sebaiknya minta maaf.|You should laugh.=Kamu sebaiknya tertawa.;You should run away.=Kamu sebaiknya lari.
money|I found a purse in the street.|Aku menemukan dompet di jalan.|You should take it to the police.=Kamu sebaiknya membawanya ke polisi.|You should keep the money.=Kamu sebaiknya menyimpan uangnya.;You should throw it away.=Kamu sebaiknya membuangnya.
shop|I am lost in a shop.|Aku tersesat di toko.|You should ask someone who works there.=Kamu sebaiknya bertanya kepada petugas di sana.|You should go home alone.=Kamu sebaiknya pulang sendiri.;You should hide.=Kamu sebaiknya bersembunyi.`)),
s('Have you ever …?',2,talk(`plane|Have you ever been on a plane?|Pernahkah kamu naik pesawat?|Yes, twice.=Ya, dua kali.|At the airport.=Di bandara.;Tomorrow morning.=Besok pagi.
elephant|Have you ever seen an elephant?|Pernahkah kamu melihat gajah?|No, I have never seen one.=Belum, aku belum pernah melihatnya.|Because it is big.=Karena gajah besar.;It eats grass.=Gajah makan rumput.
pizza|Has she eaten her lunch?|Apakah dia sudah makan siang?|Yes, she has just finished.=Ya, dia baru saja selesai.|It is a pizza.=Itu piza.;In the kitchen.=Di dapur.
book|Have you finished your homework?|Apakah PR-mu sudah selesai?|Not yet. I have one more page.=Belum. Masih ada satu halaman lagi.|It is on Monday.=Pada hari Senin.;My teacher is kind.=Guruku baik.
snow|Have you ever touched snow?|Pernahkah kamu menyentuh salju?|No, but I would like to.=Belum, tetapi aku ingin.|It is white.=Warnanya putih.;With my hands.=Dengan tanganku.
guitar|How long have you played the guitar?|Sudah berapa lama kamu bermain gitar?|For two years.=Selama dua tahun.|At two o’clock.=Jam dua.;Two metres.=Dua meter.
bicycle|Who has taken my bike?|Siapa yang mengambil sepedaku?|Your brother has.=Kakakmu.|Since last year.=Sejak tahun lalu.;Not yet.=Belum.`)),
s('What will you be?',2,texts(
['astronaut','Lina wants to be an astronaut. She knows it will not be easy. She will study science and learn to swim, because astronauts practise under water. She might fly to the moon one day.','Lina ingin menjadi astronaut. Ia tahu itu tidak akan mudah. Ia akan belajar sains dan belajar berenang, karena astronaut berlatih di dalam air. Mungkin suatu hari ia terbang ke bulan.','Why will Lina learn to swim?|Mengapa Lina akan belajar berenang?|Astronauts practise under water.=Astronaut berlatih di dalam air.|She lives near the sea.=Ia tinggal di dekat laut.;She does not like science.=Ia tidak suka sains.','Is it certain that she will fly to the moon?|Apakah pasti ia akan terbang ke bulan?|No, she might.=Tidak, baru mungkin.|Yes, next week.=Ya, minggu depan.;Yes, she has done it.=Ya, ia sudah melakukannya.'],
['chef','Adi has cooked with his grandmother since he was four. Last month he won a cooking contest at school. His soup was made of pumpkin and coconut milk. He says he will open a restaurant for the whole village.','Adi memasak bersama neneknya sejak umur empat tahun. Bulan lalu ia menang lomba memasak di sekolah. Supnya terbuat dari labu dan santan. Ia berkata akan membuka restoran untuk seluruh desa.','What was the soup made of?|Supnya terbuat dari apa?|pumpkin and coconut milk=labu dan santan|fish and rice=ikan dan nasi;carrots and eggs=wortel dan telur','When did he start cooking?|Kapan ia mulai memasak?|when he was four=waktu umurnya empat tahun|last month=bulan lalu;yesterday=kemarin','What is his plan?|Apa rencananya?|to open a restaurant=membuka restoran|to move to the city=pindah ke kota;to stop cooking=berhenti memasak'],
['firefighter','Mr Hadi is a firefighter. If the bell rings, he has one minute to get ready. He has helped hundreds of people, and once he saved a kitten from a roof. "You should never play with fire," he tells children.','Pak Hadi seorang pemadam kebakaran. Kalau bel berbunyi, ia punya satu menit untuk bersiap. Ia sudah menolong ratusan orang, dan pernah menyelamatkan anak kucing dari atap. "Jangan pernah bermain api," katanya kepada anak-anak.','How long does he have to get ready?|Berapa lama waktunya untuk bersiap?|one minute=satu menit|one hour=satu jam;ten minutes=sepuluh menit','What does he tell children?|Apa pesannya kepada anak-anak?|Do not play with fire.=Jangan bermain api.|Climb on the roof.=Panjatlah atap.;Ring the bell.=Bunyikan bel.']))];
