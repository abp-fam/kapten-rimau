// Teach first, then play. lesson() gives the cards a child sees before a new skill's first level, and teach() shows one card.
// A card: {t:'teach', art, frames, text, say}. frames are pictures that follow each other, such as beads that move.
// SAY holds lessons written by hand, by the skill's saved name. Every other skill gets worked examples made from its own questions.
import{P,svg,spk,ear}from'./art.js';
import{play}from'./sound.js';
import{$,$$}from'./app.js';
import{abacus,PARTS,partOf}from'./skills2.js';
import{lang,guide as U,plates,tryIt}from'./quiz.js';
import{em}from'./signs.js';
import{lessons5}from'./newmath.js';
import{bundle}from'./tens.js';
import{column}from'./columns.js';
import{ten,grow,card as times,check,story}from'./methods.js';
const T=(id,en)=>lang()==='id:'?id:en;
const plain=x=>String(x).replace(/<svg[\s\S]*?<\/svg>/g,' ').replace(/<[^>]*>/g,' ').replace(/&\w+;/g,' ').replace(/\s+/g,' ').trim();
const esc=x=>String(x).replace(/"/g,'&quot;');
const nice=v=>String(v).replace(/pic$/,'').replace(/([a-z])([A-Z])/,'$1 $2').toLowerCase();
// ---- Written lessons ----
// [frames as numbers on the beads, rods, Indonesian, English]
const bead=(ns,rods,id,en)=>({t:'teach',frames:ns.map(n=>[abacus(n,rods),n]),text:T(id,en)});
const card=(art,id,en)=>({t:'teach',art,text:T(id,en)});
// The child does it with help: the beads to tap light up, and a mistake costs nothing.
const put=(n,tip)=>({text:`${T('Buat angka','Make the number')} ${n}`,say:T(`Buat angka ${n}. Ketuk manik yang menyala.`,`Make the number ${n}. Tap the beads that light up.`),goal:n,tip:tip||''});
const then=(text,id,en,goal)=>({text,say:T(id,en),goal,tip:''});
const guide=(rods,...steps)=>({t:'beads',L:lang(),rods,start:0,steps,guide:1,live:1,miss:'Sempoa'});
const pairs=k=>`<div class="pairs">${Array.from({length:k/2|0},(_,i)=>`<b>${i+1} + ${k-i-1}</b>`).join('')}</div>`;
const SAY={
plus_mt:()=>[ten('+',9,4,1)],minus_mt:()=>[ten('−',13,8,1)],minus_ck:()=>[check(36,17,19,1)],times_g1:()=>[grow(2,1,3,1)],times_g2:()=>[grow(3,1,3,1)],times_g3:()=>[grow(6,1,3,1)],times_d1:()=>[times(3,2,0,1)],times_d2:()=>[times(3,6,0,1)],word_s0:()=>[story('join',5,3,0,['+','−'],1)],word_s1:()=>[story('each',3,4,1,['+','−','×','÷'],1)],
plus_t1:()=>[bundle('+',27,5,1)],plus_c1:()=>[column('+',27,5,1)],plus6:()=>[column('+',38,24,1)],plus7:()=>[column('+',256,178,1)],minus_t1:()=>[bundle('−',32,5,1)],minus_c1:()=>[column('−',32,5,1)],minus6:()=>[column('−',53,27,1)],
times_t1:()=>[bundle('×',3,14,1)],times_2x1:()=>[column('×',14,3,1)],times_3x1:()=>[column('×',126,3,1)],divide_t1:()=>[bundle('÷',42,3,1)],divide_2:()=>[column('÷',42,3,1)],divide_3:()=>[column('÷',435,3,1)],
plus0:()=>[tryIt('+',2,2)],plus1:()=>[tryIt('+',4,3)],plus2:()=>[tryIt('+',5,3)],plus_ten:()=>[tryIt('+',7,3)],plus3:()=>[ten('+',9,3,1)],
minus0:()=>[tryIt('−',4,1)],minus1:()=>[tryIt('−',7,3)],minus2:()=>[tryIt('−',8,3)],minus3:()=>[ten('−',12,4,1)],
times0:()=>[tryIt('×',3,2)],times_rep:()=>[tryIt('×',3,4)],times1:()=>[tryIt('×',2,5)],times2:()=>[tryIt('×',5,2)],
divide0:()=>[plates(6,3,1)],divide1:()=>[plates(8,2,1)],divide2:()=>[plates(10,5,1)],divide3:()=>[plates(12,4,1)],divide_rest:()=>[plates(7,2,1)],
sempoa_1:()=>[bead([0],1,'Ini sempoa. Manik yang menempel di palang tengah dihitung. Sekarang belum ada, jadi nol.','This is a sempoa. Beads that touch the middle bar count. None do now, so it is zero.'),bead([1,2,3,4],1,'Setiap manik merah bernilai 1. Dorong ke atas: satu, dua, tiga, empat.','Each red bead is worth 1. Push them up: one, two, three, four.'),guide(1,put(3))],
sempoa_2:()=>[bead([0,5],1,'Manik biru di atas bernilai 5. Turunkan ke palang, jadi lima.','The blue bead on top is worth 5. Pull it down to the bar and you have five.'),bead([5,6,7,8,9],1,'Lima ditambah manik merah: enam, tujuh, delapan, sembilan.','Five and some red beads: six, seven, eight, nine.'),guide(1,put(7))],
sempoa_3:()=>[bead([3],1,'Lihat manik biru dulu. Kalau tidak turun, hitung manik merah saja. Ini tiga.','Look at the blue bead first. If it is not down, count only the red ones. This is three.'),bead([8],1,'Manik biru turun, jadi lima. Ada tiga manik merah. Lima tambah tiga sama dengan delapan.','The blue bead is down, so five. There are three red ones. Five plus three is eight.')],
sempoa_4:()=>[bead([0,5,8],1,'Untuk membuat delapan: turunkan manik biru, lalu dorong tiga manik merah.','To make eight: pull down the blue bead, then push up three red beads.'),guide(1,put(8))],
sempoa_5:()=>[bead([2,4],1,'Tambah artinya mendorong manik lagi. Dua tambah dua sama dengan empat.','Plus means push more beads. Two plus two is four.'),bead([1,6],1,'Satu tambah lima: turunkan manik biru. Jadi enam.','One plus five: pull down the blue bead. That makes six.'),guide(1,put(2),then('2 + 2','Tambah dua','Plus two',4))],
sempoa_6:()=>[bead([4,1],1,'Kurang artinya melepas manik dari palang. Empat kurang tiga sama dengan satu.','Minus means move beads away from the bar. Four minus three is one.'),bead([8,3],1,'Delapan kurang lima: naikkan manik biru. Sisa tiga.','Eight minus five: push the blue bead up. Three are left.'),guide(1,put(8),then('8 − 2','Kurang dua','Minus two',6))],
sempoa_7:()=>[bead([1,10],2,'Tiang kanan untuk satuan. Tiang kiri untuk puluhan. Satu manik di kiri bernilai 10.','The right rod is for ones. The left rod is for tens. One bead on the left is worth 10.'),bead([30,34],2,'Tiga puluhan dan empat satuan. Jadi tiga puluh empat.','Three tens and four ones. That makes thirty-four.')],
sempoa_8:()=>[bead([20,26],2,'Untuk membuat 26: buat 2 di tiang puluhan, lalu 6 di tiang satuan.','To make 26: make 2 on the tens rod, then 6 on the ones rod.'),guide(2,put(26))],
sempoa_9:()=>[card(pairs(5),'Teman kecil adalah pasangan yang jumlahnya 5. Satu dan empat. Dua dan tiga.','Friends of 5 are pairs that make 5. One and four. Two and three.'),bead([4,9,7],1,'4 + 3: manik merahnya tidak cukup. Tambah 5, lalu kembalikan 2, temannya 3. Jadi 7.','4 + 3: there are not enough red beads. Add 5, then give back 2, the friend of 3. That makes 7.'),guide(1,put(4),then('+5','Turunkan manik lima','Pull down the five bead',9),then('−2','Kembalikan dua','Give back two',7))],
sempoa_10:()=>[bead([7,2,4],1,'7 − 3: manik merahnya tidak cukup. Ambil 5, lalu tambah 2, temannya 3. Jadi 4.','7 − 3: there are not enough red beads. Take away 5, then add 2, the friend of 3. That makes 4.'),guide(1,put(7),then('−5','Naikkan manik lima','Push up the five bead',2),then('+2','Tambah dua','Plus two',4))],
sempoa_11:()=>[card(pairs(10)+'<b>5 + 5</b>','Teman besar adalah pasangan yang jumlahnya 10. Satu dan sembilan, dua dan delapan, tiga dan tujuh, empat dan enam, lima dan lima.','Friends of 10 are pairs that make 10. One and nine, two and eight, three and seven, four and six, five and five.'),bead([8,18,14],2,'8 + 6: tiang satuan tidak cukup. Tambah 10, lalu kembalikan 4, temannya 6. Jadi 14.','8 + 6: the ones rod is too full. Add 10, then give back 4, the friend of 6. That makes 14.'),guide(2,put(9),then('+10','Tambah satu puluhan','Add one ten',19),then('−3','Kembalikan tiga','Give back three',16))],
sempoa_12:()=>[bead([14,4,8],2,'14 − 6: satuannya tidak cukup. Ambil 10, lalu tambah 4, temannya 6. Jadi 8.','14 − 6: there are not enough ones. Take away 10, then add 4, the friend of 6. That makes 8.'),guide(2,put(12),then('−10','Ambil satu puluhan','Take away one ten',2),then('+1','Tambah satu','Plus one',3))],
sempoa_13:()=>[card(pairs(5),'Teman 5: satu dan empat, dua dan tiga.','Friends of 5: one and four, two and three.'),card(pairs(10)+'<b>5 + 5</b>','Teman 10: satu dan sembilan, dua dan delapan, tiga dan tujuh, empat dan enam, lima dan lima.','Friends of 10: one and nine, two and eight, three and seven, four and six, five and five.')],
sempoa_14:()=>[bead([1,10,100],3,'Tiang ketiga dari kanan untuk ratusan. Satu, sepuluh, seratus.','The third rod from the right is for hundreds. One, ten, one hundred.'),bead([200,250,253],3,'Dua ratusan, lima puluhan, tiga satuan. Jadi 253.','Two hundreds, five tens, three ones. That makes 253.')],
sempoa_15:()=>[bead([23,33,37],2,'23 + 14: tambah puluhannya dulu, jadi 33. Lalu tambah 4, jadi 37.','23 + 14: add the tens first and get 33. Then add 4 and get 37.'),guide(2,put(21),then('+30','Tambah tiga puluh','Plus thirty',51),then('+6','Tambah enam','Plus six',57))],
sempoa_16:()=>[bead([48,28,23],2,'48 − 25: ambil puluhannya dulu, jadi 28. Lalu ambil 5, jadi 23.','48 − 25: take away the tens first and get 28. Then take away 5 and get 23.'),guide(2,put(38),then('−10','Kurang sepuluh','Minus ten',28),then('−2','Kurang dua','Minus two',26))],
sempoa_17:()=>[bead([20,25,22],2,'Kerjakan satu per satu, dan jangan kosongkan maniknya. 20, tambah 5, kurang 3. Jadi 22.','Do one at a time and keep the beads where they are. 20, plus 5, minus 3. That makes 22.')],
sempoa_18:()=>[bead([0,12,24,36],3,'Kali artinya menambah angka yang sama berkali-kali. 3 × 12: tambah 12 tiga kali. Jadi 36.','Times means adding the same number again and again. 3 × 12: add 12 three times. That makes 36.')],
sempoa_19:()=>PARTS.map(([k,id,en])=>card(partOf(k)+`<b>${T(id,en)}</b>`,...{frame:['Ini bingkai. Bingkai menjaga sempoa tetap kuat.','This is the frame. It holds the sempoa together.'],rod:['Ini tiang. Manik bergeser di tiang.','This is a rod. The beads slide along it.'],bead:['Ini manik. Manik dipakai untuk menghitung.','This is a bead. We count with the beads.'],beam:['Ini palang tengah. Manik yang menempel di sini dihitung.','This is the middle bar. Beads that touch it count.']}[k])),
sempoa_20:()=>[card(abacus(3,1)+'<b class="hand">👍</b>','Ibu jari menaikkan manik merah.','The thumb pushes red beads up.'),card(abacus(5,1)+'<b class="hand">👇</b>','Telunjuk menurunkan dan menaikkan manik biru. Telunjuk juga menurunkan manik merah.','The pointing finger moves the blue bead down and up. It also pulls red beads down.'),card(abacus(7,1)+'<b class="hand">👍👇</b>','Untuk 6, 7, 8 dan 9 pakai ibu jari dan telunjuk bersama-sama.','For 6, 7, 8 and 9 use the thumb and the pointing finger together.')],
sempoa_21:()=>[bead([1,2,4],1,'Hitung dari atas ke bawah. Satu, tambah satu, tambah dua. Jadi empat.','Count from top to bottom. One, plus one, plus two. That makes four.'),guide(1,put(1),then('+1','Tambah satu','Plus one',2),then('+2','Tambah dua','Plus two',4))],
sempoa_22:()=>[bead([2,3,1],1,'Tanda kurang artinya melepas manik. Dua, tambah satu, kurang dua. Jadi satu.','A minus sign means moving beads away. Two, plus one, minus two. That makes one.'),guide(1,put(3),then('−2','Kurang dua','Minus two',1),then('+1','Tambah satu','Plus one',2))],
sempoa_23:()=>[bead([4,9,7],1,'Tambah lima: turunkan manik biru. Empat, tambah lima, kurang dua. Jadi tujuh.','Plus five: pull the blue bead down. Four, plus five, minus two. That makes seven.'),guide(1,put(3),then('+5','Tambah lima','Plus five',8),then('−2','Kurang dua','Minus two',6))],
sempoa_24:()=>[bead([1,10,100,1000],4,'Semakin ke kiri, nilainya semakin besar. Satuan, puluhan, ratusan, ribuan.','The further left, the bigger the value. Ones, tens, hundreds, thousands.'),bead([3,30,300,3000],4,'Tiga manik yang sama: tiga, tiga puluh, tiga ratus, tiga ribu.','The same three beads: three, thirty, three hundred, three thousand.')],
kilat_1:()=>[bead([3],1,'Lihat maniknya baik-baik, lalu tutup mata. Bayangkan maniknya di kepalamu.','Look at the beads, then close your eyes. See the beads in your head.')],
kilat_2:()=>[bead([7],1,'Ingat dulu manik birunya: lima. Lalu ingat manik merahnya: dua. Jadi tujuh.','First remember the blue bead: five. Then the red ones: two. That is seven.')],
kilat_3:()=>[bead([2,3],1,'Bayangkan 2 manik. Lalu datang + 1. Dorong satu manik di kepalamu. Jadi 3.','See 2 beads in your head. Then comes + 1. Push one more bead in your head. That makes 3.')],
kilat_4:()=>[bead([46],2,'Ingat tiang kiri dulu: empat puluh. Lalu tiang kanan: enam. Jadi 46.','Remember the left rod first: forty. Then the right rod: six. That is 46.')],
polakode_1:()=>[card('','Pola adalah gambar yang berulang. Ucapkan keras-keras: merah, biru, merah, biru. Lalu kamu tahu yang berikutnya.','A pattern is something that repeats. Say it out loud: red, blue, red, blue. Then you know what comes next.')],
polakode_6:()=>[card('<div class="pairs"><b>★ = B</b><b>☀ = U</b></div><b class="ans">★ ☀ = BU</b>','Setiap tanda mewakili satu huruf. Ganti tandanya satu per satu, lalu baca katanya.','Each sign stands for one letter. Change the signs one by one, then read the word.')],
polakode_7:()=>[card('<b class="ans">■ ■ □ □ □ ■</b>','Komputer menyimpan gambar sebagai kode. Ini dibaca: 2 hitam, 3 putih, 1 hitam.','Computers keep pictures as codes. This one reads: 2 black, 3 white, 1 black.')],
polakode_8:()=>[card('<div class="pairs"><b>A → B</b><b>B → C</b><b>C → D</b></div>','Kode rahasia bisa dibuat dengan menggeser huruf. Kalau digeser satu, A jadi B.','You can make a secret code by moving the letters along. Move one step and A becomes B.')],
polakode_9:()=>[card('<div class="pairs"><b>4</b><b class="off">2</b><b>1</b></div><b class="ans">4 + 1 = 5</b>','Komputer berhitung dengan lampu nyala dan mati. Jumlahkan angka lampu yang menyala saja.','Computers count with lights that are on or off. Add only the numbers under the lights that are on.')],
polakode_10:()=>[card('<div class="pairs"><b>8</b><b class="off">4</b><b>2</b><b class="off">1</b></div><b class="ans">8 + 2 = 10</b>','Sekarang ada empat lampu: 8, 4, 2 dan 1. Jumlahkan yang menyala.','Now there are four lights: 8, 4, 2 and 1. Add the ones that are on.')],
urut_6:()=>[card('','Baca dari atas ke bawah. Cari langkah yang datang terlalu cepat, lalu tukar dengan tetangganya.','Read from top to bottom. Find the step that comes too soon and swap it with its neighbor.')],
urut_7:()=>[card('<div class="pairs"><b>3</b><b class="off">5</b><b class="off">4</b><b>8</b></div><b class="ans">5 ↔ 4</b>','Bandingkan dua angka yang bersebelahan. Kalau yang kiri lebih besar, tukar.','Compare two numbers side by side. If the left one is bigger, swap them.')],
urut_11:()=>[card('<b class="ans">1 … 10 … 20</b>','Tebak angka di tengah. Lalu kamu bisa membuang setengah angka yang lain sekaligus.','Guess the number in the middle. Then you can throw away half of the other numbers at once.')],
jika_1:()=>[card('','Komputer mengikuti aturan: jika ini terjadi, lakukan itu. Lihat warnanya dulu, lalu cari aturannya.','Computers follow rules: if this happens, do that. Look at the color first, then find its rule.')],
jika_2:()=>[card('','BUKAN merah artinya semua warna boleh, kecuali merah.','NOT red means any color is fine except red.')],
jika_3:()=>[card('','DAN artinya keduanya harus benar. Lingkaran DAN merah: harus lingkaran, dan harus merah.','AND means both must be true. A circle AND red: it must be a circle, and it must be red.')],
jika_4:()=>[card('','Jika cocok, lakukan yang pertama. Kalau bukan, lakukan yang kedua.','If it fits, do the first thing. If not, do the second thing.')],
jika_5:()=>[card('','ATAU artinya salah satu saja sudah cukup.','OR means that one of them is enough.')],
jika_6:()=>[card('<b class="ans">2 × 3 = 6</b>','Ulangi 2 kali: lompat, lompat, lompat. Ada 3 lompatan setiap kali, jadi 6 lompatan.','Repeat 2 times: jump, jump, jump. There are 3 jumps each time, so 6 jumps.')],
jika_7:()=>[card('<div class="pairs"><b>5</b><b>+ 2</b></div><b class="ans">7</b>','Bayangkan kotak yang menyimpan angka. Skor 5, lalu skor tambah 2. Sekarang isinya 7.','Think of a box that keeps a number. The score is 5, then the score plus 2. Now it holds 7.')],
jika_9:()=>[card('<b class="ans">2 × 3 × 1 = 6</b>','Hitung yang di dalam kurung dulu. Lalu kalikan dengan ulangan di luar.','Work out the part in the brackets first. Then multiply by the repeat outside.')],
jika_10:()=>[card('','Periksa angkanya dulu: lebih besar atau tidak? Lalu ikuti satu aturan saja.','Check the number first: is it more or not? Then follow only one rule.')]};
// ---- Lessons made from the questions themselves ----
const pic=k=>k&&P[k]?svg(P[k]):'';
const tag=(html,say,cls='')=>`<button type="button" class="ltag ${cls}" data-say="${esc(say)}">${html}</button>`;
const face=(q,v)=>q.pics&&P[v]?tag(svg(P[v]),nice(v),'pc'):tag(v,plain(v));
const seq=l=>`<ol class="steps">${l.map(x=>`<li>${x}</li>`).join('')}</ol>`;
const example=q=>{const a=q.after||q.a;return{t:'teach',ex:1,mean:plain(a),art:`<div class="ex">${q.ask}</div><div class="ansb"><small>${U('Jawabannya','The answer is')}</small><b class="ans ${plain(q.a).length>13?'less':''}">${q.pics?svg(P[q.a]):q.a}</b></div>`,say:Array.isArray(q.say)?[...q.say,plain(a)||null].filter(Boolean):[q.say,plain(a)].filter(Boolean)}};
const some=(l,n)=>l.slice(0,n);
const GOOD=()=>T('Ini yang benar','These are right'),BAD=()=>T('Bukan yang ini','Not these');
const groups=l=>l.map(([h,x])=>`<div class="lgrp"><b>${h}</b><div class="tags">${x}</div></div>`).join('');
// Cards for one kind of board, or nothing when the board teaches by itself (stories, tracing, speaking).
const FROM={
whack:q=>[{t:'teach',text:q.rule,art:groups([[GOOD(),some(q.yes,4).map(v=>face(q,v)).join('')],[BAD(),some(q.no,3).map(v=>face(q,v)).join('')]]),say:[q.say]}],
sort:q=>[{t:'teach',text:q.rule,art:groups(q.bins.map((b,i)=>[b,some(q.items.filter(x=>x[1]===i),q.items.some(x=>!q.pics&&String(x[0]).length>12)?2:3).map(x=>face(q,x[0])).join('')])),say:[q.say]}],
tower:q=>[{t:'teach',text:q.rule,art:`${pic(q.p)}<ol class="steps up">${q.seq.map(x=>`<li>${x}</li>`).reverse().join('')}</ol>`,say:[q.say,...q.seq.map(plain)]}],
piano:q=>[{t:'teach',text:q.rule,art:`${pic(q.p)}<div class="tags">${q.seq.map((x,i)=>tag(x,q.snd[i])).join('')}</div>`,say:[q.say,...q.snd]}],
tune:q=>[{t:'teach',text:'Dengar nadanya. Nada di sebelah kanan lebih tinggi. Ketuk untuk mendengar satu per satu.',art:`<div class="tags">${q.notes.slice(0,q.span).map((n,i)=>tag(q.names[i],'~'+n+'*2')).join('')}</div>`,say:['~'+q.notes.slice(0,q.span).map(n=>n+'*1.6').join(' ')]}],
phrase:(q,all)=>all.filter(x=>x.t==='phrase').map(x=>({t:'teach',text:x.after,art:pic(x.p)+(x.rtl?`<p class="qask">${x.rule}</p>`:''),say:[x.say]})),
cook:q=>[{t:'teach',text:q.title,art:q.steps.slice(0,2).map(s=>`<div class="lgrp"><b>${s.text}</b><div class="tags cook">${pic(s.v).repeat(Math.min(s.n,20))}</div></div>`).join(''),say:q.steps.slice(0,2).map(s=>s.say)}],
rocket:q=>q.list.slice(0,2).map(x=>example({...x,ask:`<p class="read">${x.ask}</p>`})),
join:q=>[{t:'teach',text:T('Yang ini berpasangan','These go together'),art:`<div class="rows">${q.pairs.map(p=>`<div>${p.map(x=>x[0]==='*'?tag(pic(x.slice(1)),nice(x.slice(1)),'pc'):tag(x,x)).join('<i>+</i>')}</div>`).join('')}</div>`,say:q.pairs.flatMap(p=>p.map(x=>x[0]==='*'?nice(x.slice(1)):x))}],
match:q=>words(q.set.map(w=>[w,w])),
search:q=>words(q.words.map(o=>[o.w,o.p])),
xword:q=>words(q.words.map(o=>[o.w,o.p])),
shop:q=>words(q.list.map(([f])=>[f,f])),
spell:(q,all)=>words(all.filter(x=>x.t==='spell').map(x=>[x.w,x.num?'':x.p||x.w,x.num])),
sent:(q,all)=>all.filter(x=>x.t==='sent').slice(0,2).map(x=>{const s=x.seq.join(' ')+(/^(What|Is|Where|How|Can)/.test(x.seq[0])?'?':'.');return{t:'teach',text:s,art:pic(x.w),say:[s]}}),
say:(q,all)=>words(all.filter(x=>x.t==='say'&&P[x.p]).map(x=>[x.w,x.p])),
hear:(q,all)=>[...new Set(all.map(x=>x.c))].slice(0,3).map(c=>({t:'meet',c})),
pop:(q,all)=>{const l=[...new Set(all.map(x=>x.c))];return[{t:'teach',text:T('Dengar dulu','Listen first'),art:`<div class="tags">${l.map(c=>{const x=all.find(y=>y.c===c);return tag(c,x.say)}).join('')}</div>`,say:l.map(c=>all.find(y=>y.c===c).say)}]},
maze:q=>[{t:'teach',text:plain(q.rule),art:`<div class="tags">${q.path.slice(0,5).map(([x,y])=>`<b class="ltag">${q.g[y][x]}</b>`).join('<i>›</i>')}</div>`,say:[plain(q.rule),...q.path.slice(0,5).map(([x,y])=>plain(q.g[y][x]))]}],
jig:q=>q.set.slice(0,2).map(([v,k])=>({t:'teach',text:T('Hitung dulu, lalu cari kotaknya','Work it out, then find its square'),art:`<b class="ans">${plain(k)} = ${plain(v)}</b>`,say:[`${plain(k)} = ${plain(v)}`]})),
flash:q=>[{t:'teach',text:q.rule,art:typeof q.show[0]==='number'?abacus(q.show[0],q.rods)+`<b class="ans">${q.a}</b>`:`<b class="ans">${q.show.join(' ')} = ${q.a}</b>`,say:[q.rule,typeof q.show[0]==='number'?q.a:`${q.show.join(' ')} = ${q.a}`]}],
cross:q=>{const v=q.v;return[{t:'teach',text:T('Setiap baris adalah satu soal. Setiap kolom juga. Cari baris yang hanya kurang satu angka.','Every row is a sum, and so is every column. Look for a row with only one number missing.'),art:`<b class="ans">${v[0]} ${q.op} ${v[1]} = ${v[2]}</b><b class="ans">${v[3]} ${q.op} ${v[4]} = ${v[5]}</b>`}]},
coder:q=>[{...q,demo:1}],...lessons5};
FROM.grab=FROM.whack;
// The card that explains one board, for the grown-ups' check page.
export const explain=(q,all)=>FROM[q.t]?FROM[q.t](q,all.filter(x=>x===q||x.t!==q.t)):[];
const words=l=>{const u=l.filter((x,i)=>l.findIndex(y=>y[0]===x[0])===i);return[{t:'teach',text:T('Lihat dan dengar. Ketuk untuk mendengar lagi.','Look and listen. Tap one to hear it again.'),quiet:1,art:`<div class="wgrid">${u.map(([w,p,n])=>`<button type="button" class="wcard" data-say="${esc(nice(w))}">${n?`<b class="n">${n}</b>`:pic(p)}<span>${nice(w)}</span></button>`).join('')}</div>`,say:u.map(x=>nice(x[0]))}]};
const TAUGHT=/^(meet|meetw|learn|teach|blend|page|passage|trace)$/;
// qs: the questions of the first round. again() makes another round, so an example is not also a question. skill: the skill itself. k is its saved name, and tell a short lesson in both languages.
export const lesson=(qs,again,skill)=>{const k=skill.k,own=SAY[k]?SAY[k]():skill.tell?[card('',...skill.tell)]:[];
if(!own.length&&qs.some(q=>TAUGHT.test(q.t)))return qs;
const first=qs.find(q=>q.t!=='num'&&FROM[q.t]),num=qs.filter(q=>q.t==='num');
// Facts to know: learn three, answer those three, and so on.
if(num.length&&num.every(q=>q.fact)){const out=[...own];for(let i=0;i<num.length;i+=3){const p=num.slice(i,i+3);out.push(...p.map(example),...[...p].sort(()=>Math.random()-.5))}return out}
if(num.length&&num[0].two){const g=num[0].two;return[...own,{t:'teach',text:g.ask,art:groups(g.names.map(n=>[n,some(num.filter(q=>q.a===n),2).map(q=>tag(plain(q.item),plain(q.item),'wide')).join('')])),say:g.names.flatMap(n=>[n,...some(num.filter(q=>q.a===n),2).map(q=>plain(q.item))])},...qs]}
if(first)return[...own,...FROM[first.t](first,qs),...qs];
if(own.some(x=>/beads|grow/.test(x.t))||!num.length)return[...own,...qs];
const seen=new Set(num.map(q=>q.ask+q.a)),ex=[];for(let i=0;i<6&&ex.length<2;i++)for(const q of again())if(q.t==='num'&&ex.length<2&&!seen.has(q.ask+q.a)&&!ex.some(x=>x.ask===q.ask)){ex.push(q);seen.add(q.ask+q.a)}
if(!ex.length)ex.push(num[0]);return[...own,...(/^sempoa/.test(k)?[]:ex.map(example)),...qs]};
// ---- The card on the screen ----
export const teach=(q,h,t)=>{const len=String(q.text||'').length,fr=q.frames,says=q.say||[q.text];
t.draw(h+`<div class="box lesson">${q.text?`<p class="lt ${len>90?'less':''}">${q.text}</p>`:''}${fr?`<div id="fr" class="fr"></div>`:q.art?`<div class="art">${q.art}</div>`:''}</div><div class="row"><button class="ib red" id="hear" aria-label="${t.T('Dengar lagi','Hear it again')}">${spk}</button><button class="go" id="next">${q.last?t.T('Ayo main!','Let\'s play!'):t.T('Lanjut','Next')} <i class="em" aria-hidden="true">➡️</i></button></div>`);
const L=lang(),tail=q.quiet?[]:t.means(q.text||q.mean),say=()=>play(...says.map(s=>L&&!/^([/~]|id:)/.test(s)?L+s:s),...tail);if(tail.length&&!$('.lesson').textContent.includes(tail[0].slice(3)))$('.lesson').insertAdjacentHTML('beforeend',`<p class="mean">${em('🇮🇩',tail[0].slice(3))}</p>`);$('#hear').onclick=say;say();
$$('[data-say]').forEach(b=>b.onclick=()=>play(L&&!/^[/~]/.test(b.dataset.say)?L+b.dataset.say:b.dataset.say));
if(fr){let i=0;const box=$('#fr'),put=()=>{box.innerHTML=fr[i][0]+`<b class="ans">${fr[i][1]}</b>`};put();if(fr.length>1){const id=setInterval(()=>{if(!box.isConnected)return clearInterval(id);i=(i+1)%fr.length;put()},1500)}}};
