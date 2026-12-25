// "Sambung lagu": put the lines of a song in order. Only songs that are free for everybody: Indonesia Raya and Ibu Kita Kartini by W.R. Supratman, who died in 1938, and folk songs without a known writer.
// Songs of the last hundred years with a known writer, such as Garuda Pancasila or Satu Nusa Satu Bangsa, must not be copied here: only their names are used.
// The voice says the lines, it does not sing. Javanese stands between two invisible marks, see sound.js. Add skills at the END.
import{P,svg}from'./art.js';
import{mix}from'./quiz.js';
import{some,text,ask,q,maker,bank,sort,uniq,R}from'./civic.js';
const J=s=>'\u2063'+s+'\u2064',split=(s,f=x=>x)=>s.trim().split('\n').map(x=>{const[l,p]=x.split('#');return{l:f(l),p}});
const SONG={
kakatua:['Burung Kakatua','Maluku',split(`Burung kakatua#parrot
hinggap di jendela#window
Nenek sudah tua#grandmother
giginya tinggal dua#tooth`)],
bebek:['Potong Bebek Angsa','Nusa Tenggara Timur',split(`Potong bebek angsa#duck
masak di kuali#pot
Nona minta dansa#dance
dansa empat kali#four`)],
kambing:['Anak Kambing Saya','Nusa Tenggara Timur',split(`Mana di mana anak kambing saya?#goat
Anak kambing saya ada di pohon waru#tree
Mana di mana jantung hati saya?#heart
Jantung hati saya ada di kampung baru#house`)],
kartini:['Ibu Kita Kartini','',split(`Ibu kita Kartini
putri sejati
Putri Indonesia
harum namanya`)],
kartini2:['Ibu Kita Kartini','',split(`Wahai ibu kita Kartini
putri yang mulia
Sungguh besar cita-citanya
bagi Indonesia`)],
raya1:['Indonesia Raya','',split(`Indonesia tanah airku
tanah tumpah darahku
Di sanalah aku berdiri
jadi pandu ibuku`)],
raya2:['Indonesia Raya','',split(`Indonesia kebangsaanku
bangsa dan tanah airku
Marilah kita berseru
Indonesia bersatu`)],
raya3:['Indonesia Raya','',split(`Hiduplah tanahku, hiduplah negriku
bangsaku, rakyatku, semuanya
Bangunlah jiwanya, bangunlah badannya
untuk Indonesia Raya`)],
raya4:['Indonesia Raya','',split(`Indonesia Raya, merdeka, merdeka
tanahku, negriku yang kucinta
Indonesia Raya, merdeka, merdeka
Hiduplah Indonesia Raya`)],
gundul:['Gundul-Gundul Pacul','Jawa Tengah',split(`Gundul-gundul pacul, gembelengan
Nyunggi-nyunggi wakul, gembelengan
Wakul ngglimpang
Segane dadi sak latar`,J)],
ilir:['Lir-Ilir','Jawa Tengah',split(`Lir-ilir, lir-ilir
Tandure wis sumilir
Tak ijo royo-royo
Tak sengguh temanten anyar`,J)]};
const order=(id,from=0)=>{const[n,,l]=SONG[id];return{t:'lines',L:'id:',title:n,rule:`🎵 ${n}`,say:n,miss:n,from,seq:l.map(x=>x.l),pics:l.some(x=>x.p)?l.map(x=>x.p):0,keys:mix(l.map((_,i)=>i).slice(from)),key:l.map(x=>x.l).join('<br>')}};
// First the whole song, line by line, then the child puts it together: with the first line given, then alone.
const learn=(id,more='')=>{const[n,,l]=SONG[id];return{t:'teach',text:n,art:`<ol class="song11 all11">${l.map(x=>`<li>${x.p?svg(P[x.p]):''}<span>${x.l}</span></li>`).join('')}</ol>${more?`<p class="mn">${more}</p>`:''}`,say:[n+'.',...l.map(x=>x.l)]}};
const sing=(ids,notes={})=>()=>[...ids.flatMap(id=>[learn(id,notes[id]),order(id,1)]),...mix(ids).map(id=>order(id))];
const nextLine=ids=>()=>uniq(7,()=>{const[n,,l]=SONG[some(ids,1)[0]],i=R(0,l.length-2),a=l[i+1],b=x=>x.p?`<span class="sp11">${svg(P[x.p])}</span>`:'';return q(text(l[i].l)+ask('Apa lanjutannya?'),`${l[i].l}. Apa lanjutannya?`,a.p?svg(P[a.p]):a.l,(a.p?some(ids.flatMap(k=>SONG[k][2]).filter(x=>x.p&&x.p!==a.p),2).map(x=>svg(P[x.p])):some(l.filter((x,j)=>j!==i+1&&j!==i),2).map(x=>x.l)),{after:a.l})});
const gap=s=>{const l=s.trim().split('\n').map(x=>x.split('|'));return()=>some(l,7).map(([t,a,w])=>q(text(t.replace('_','<u class="gapw">&nbsp;?&nbsp;</u>'))+ask('Kata apa yang hilang?'),`${t.replace('_','…')} Kata apa yang hilang?`,a,w.split(';'),{after:t.replace('_',a)}))};
export const lagu=maker('lagu',[
[0,'Burung Kakatua','The cockatoo song',sing(['kakatua'])],
[0,'Potong Bebek Angsa','The duck song',sing(['bebek'])],
[0,'Anak Kambing Saya','My little goat',sing(['kambing'])],
[0,'Apa lanjutannya?','What comes next?',nextLine(['kakatua','bebek','kambing'])],
[1,'Ibu Kita Kartini','Our mother Kartini',sing(['kartini','kartini2'])],
[1,'Indonesia Raya, awal','Indonesia Raya, the beginning',sing(['raya1','raya2'],{raya1:'Tanah tumpah darah berarti tanah tempat kita lahir.',raya2:'Berseru berarti berkata dengan lantang.'})],
[1,'Kata yang hilang','The missing word',gap(`Burung kakatua, hinggap di _.|jendela|meja;pohon
Nenek sudah tua, giginya tinggal _.|dua|tiga;satu
Potong bebek angsa, masak di _.|kuali|kolam;dapur
Anak kambing saya ada di pohon _.|waru|mangga;kelapa
Ibu kita Kartini, putri _.|sejati|raja;desa
Putri Indonesia, harum _.|namanya|bunganya;bajunya
Indonesia tanah _.|airku|lautku;rumahku
Di sanalah aku berdiri, jadi _ ibuku.|pandu|anak;teman
Marilah kita berseru, Indonesia _.|bersatu|berlari;bernyanyi`)],
[1,'Lagu nasional atau lagu daerah?','National or regional song?',sort('Lagu nasional atau lagu daerah?','nasional','daerah','Indonesia Raya;Ibu Kita Kartini;Garuda Pancasila;Satu Nusa Satu Bangsa;Hari Merdeka','Burung Kakatua;Soleram;Ampar-Ampar Pisang;Gundul-Gundul Pacul;Apuse;Rasa Sayange')],
[1,'Dari daerah mana?','Where is it from?',bank(`Lagu “Ampar-Ampar Pisang” berasal dari …|Kalimantan Selatan|Papua;Bali#banana
Lagu “Apuse” berasal dari …|Papua|Jawa Barat;Riau
Lagu “Soleram” berasal dari …|Riau|Papua;Maluku
Lagu “Rasa Sayange” berasal dari …|Maluku|Bali;Jambi
Lagu “Anak Kambing Saya” berasal dari …|Nusa Tenggara Timur|Aceh;Banten#goat
Lagu “Gundul-Gundul Pacul” berasal dari …|Jawa Tengah|Papua;Sumatera Barat
Lagu “Manuk Dadali” berasal dari …|Jawa Barat|Maluku;Kalimantan Barat#bird
Lagu “Bungong Jeumpa” berasal dari …|Aceh|Bali;Papua#flower`)],
[2,'Indonesia Raya, akhir','Indonesia Raya, the end',sing(['raya3','raya4'],{raya3:'Bangunlah jiwanya, bangunlah badannya: kita menjadi baik di hati dan kuat di badan.'})],
[2,'Lagu Jawa','Javanese songs',sing(['gundul','ilir'],{gundul:'Wakul adalah bakul nasi. Kalau dibawa dengan sembrono, nasinya tumpah. Pesannya: jaga tanggung jawabmu.',ilir:'Tandur berarti tanaman padi yang mulai tumbuh hijau.'})],
[2,'Tentang lagu kebangsaan','About the national anthem',bank(`Pencipta lagu Indonesia Raya adalah …|W.R. Supratman|Ibu Sud;Kusbini
Lagu Indonesia Raya pertama kali diperdengarkan pada tanggal …|28 Oktober 1928|17 Agustus 1945;1 Juni 1945
Saat menyanyikan Indonesia Raya, kita …|berdiri tegak dengan sikap hormat|duduk santai;berjalan-jalan
Lagu Indonesia Raya mengiringi …|pengibaran bendera|makan siang;tidur#benderaID
W.R. Supratman memperdengarkan Indonesia Raya dengan alat musik …|biola|gendang;angklung
Lagu “Ibu Kita Kartini” mengenang Raden Ajeng Kartini, pejuang …|pendidikan bagi perempuan|olahraga;pelayaran
Hari Kartini diperingati setiap tanggal …|21 April|10 November;2 Mei
Lagu daerah biasanya memakai …|bahasa daerahnya|bahasa Inggris;angka saja`)]]);
