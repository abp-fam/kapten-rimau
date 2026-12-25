// The stage before Basic, for children of about 4 or 5 who cannot read yet. tierName calls it Awal / Early.
// Short rounds: three or four new things, then six questions with only two answers to choose from. The second time there are three answers and no lesson.
// Every answer is a picture, a number or one letter, and every question is spoken. A level counts only when 80% is right alone (see finish in app.js).
// EARLY holds, for each topic that suits this age, a list of [Indonesian name, English name, maker]. Results are saved as <topic>_e<place>, so add new ones at the END.
import{P,svg,ear}from'./art.js';
import{T,mix,R,handsOf,tryIt,plates}from'./quiz.js';
import{WORD}from'./lessons.js';
import{J}from'./jawa.js';
const N=6,EAR=`<span class="earp">${ear}</span>`,read=x=>`<p class="read">${x}</p>`;
// n questions about the things in l, each one as often as the others.
const each=(l,f,n=N)=>{const out=[];while(out.length<n)out.push(...mix(l));return out.slice(0,n).map(f)};
const but=(l,x,n)=>mix(l.filter(y=>y!==x)).slice(0,n);
const num=(ask,say,a,o,more)=>({t:'num',ask,say,a:String(a),o:mix([a,...o]).map(String),...more});
const learn=(ask,a,say,more)=>({t:'learn',ask,a:String(a),learn:say,...more});
// ---- Words with a picture: hear the word, tap its picture. s is 'word:picture' or 'word/English word:picture'. ----
const deck=(s,which=x=>T(`Mana ${x}?`,`Where is the ${x}?`))=>(k,first)=>{const l=s.split(',').map(x=>{const[w,p=w]=x.split(':'),[i,e=i]=w.split('/');return{w:T(i,e),p}});
return[...(first?l.map(x=>learn(svg(P[x.p]),x.w,x.w)):[]),...each(l,x=>num(EAR+read(x.w),which(x.w),x.p,but(l,x,k-1).map(y=>y.p),{pics:true,after:x.w}))]};
const english=s=>deck(s,x=>x);
// Arabic and Javanese words: word=meaning:picture.
const tongue=(s,wrap=x=>x)=>(k,first)=>{const l=s.split(',').map(x=>{const[a,r]=x.split('='),[i,p]=r.split(':');return{a:wrap(a),i,p}});
return[...(first?l.map(x=>learn(svg(P[x.p]),x.a,[`id:${x.a}. ${x.i}`])):[]),...each(l,x=>num(EAR+`<b class="jw">${x.a}</b>`,`${x.a}. Mana gambarnya?`,x.p,but(l,x,k-1).map(y=>y.p),{pics:true,after:`${x.a} = ${x.i}`}))]};
const jawa=s=>tongue(s,J);
// ---- Letters ----
const letters=s=>(k,first)=>{const l=[...s];return[...(first?l.map(c=>({t:'meet',c})):[]),...each(l,(c,i)=>({t:first||i%2?'pick':'hear',c,o:mix([c,...but(l,c,k-1)])}))]};
const VOWEL={a:['apel','apple'],i:['ikan','fish'],u:['ular','snake'],e:['ember','bucket'],o:['orang','person']};
const vowels=s=>(k,first)=>{const l=[...s];return[...(first?l.map(c=>learn(svg(P[VOWEL[c][1]]),c,`${c}. ${c}. ${VOWEL[c][0]}.`)):[]),...each(l,c=>num(first?svg(P[VOWEL[c][1]]):EAR,`${c}. Mana huruf ${c}?`,c,but(l,c,k-1),{after:c}))]};
// Letters at the start of a word.
const START={b:['bola','ball'],m:['mobil','car'],s:['sapi','cow']};
const begin=s=>(k,first)=>{const l=[...s];return[...(first?l.map(c=>learn(svg(P[START[c][1]]),c,`Huruf ${c}. ${START[c][0]}.`)):[]),...each(l,c=>num(first?svg(P[START[c][1]]):EAR,`Huruf ${c}, seperti ${START[c][0]}. Mana huruf ${c}?`,c,but(l,c,k-1),{after:c}))]};
// ---- Numbers ----
const THING=['cat','fish','ball','egg','star','hat','apple','flower'],thing=()=>THING[R(0,THING.length-1)],from=(a,b)=>Array.from({length:b-a+1},(_,i)=>a+i);
const many=(n,p=thing())=>`<span class="many" style="--n:${n<5?n:3}">${svg(P[p]).repeat(n)}</span>`;
const WORDS=[['satu','one'],['dua','two'],['tiga','three'],['empat','four'],['lima','five']],word=n=>T(...WORDS[n-1]),aloud=n=>from(1,n).map(word).join(', ');
const count=(a,b)=>(k,first)=>{const l=from(a,b);return[...(first?l.slice(-3).map(n=>learn(many(n),n,aloud(n)+'.')):[]),...each(l,n=>num(many(n),T('Ada berapa?','How many?'),n,but(l,n,k-1),{after:String(n)}))]};
const digits=(a,b)=>(k,first)=>{const l=from(a,b);return[...(first?l.map(n=>learn(many(n),n,word(n))):[]),...each(l,n=>num(EAR,T(`Mana angka ${word(n)}?`,`Where is number ${word(n)}?`),n,but(l,n,k-1),{after:String(n)}))]};
// Sums by moving things: one together with help, then five with k answers to choose from.
const moving=(op,[x,y],l)=>(k,first)=>[...(first?[op==='÷'?plates(x*y,x,1,2):tryIt(op,x,y,2)]:[]),...handsOf(op,l.length<5?[...l,...but(l,0,5-l.length)]:l,5,{few:k})];
// ---- Look and compare ----
const YES=()=>T('Betul!','Yes, that one!'),small=(p,s,x=(100-100*s)/2,y=x)=>`<g transform="translate(${x} ${y}) scale(${s})">${P[p]}</g>`;
const same=(k,first)=>{const t=T('Mana yang sama?','Which one is the same?'),l=['cat','ball','apple','car','star','fish','hat','flower'];return[...(first?mix(l).slice(0,2).map(p=>learn(svg(P[p])+svg(P[p]),T('sama','the same'),T('Dua gambar ini sama.','These two pictures are the same.'))):[]),...each(l,p=>num(svg(P[p]),t,p,but(l,p,k-1),{pics:true,after:YES()}))]};
const odd=(k,first)=>{const t=T('Mana yang berbeda?','Which one is different?'),l=['cat','ball','apple','car','star','fish','hat','flower'];return[...(first?mix(l).slice(0,2).map((p,i,a)=>learn(svg(P[p])+svg(P[p])+svg(P[a[1-i]]),a[1-i],T('Yang ini berbeda.','This one is different.'),{pics:true})):[]),...each(l,p=>{const x=but(l,p,1)[0],o=mix([x,p,p]);return{t:'num',ask:read(t),say:t,a:x,o,pics:true,after:YES()}})]};
// Two pictures side by side. pair() gives [the picture for the first word, the picture for the second word].
const compare=(a,b,pair)=>(k,first)=>{const A=T(...a),B=T(...b),ask=x=>T(`Mana yang ${x}?`,`Which one is ${x}?`);return[...(first?pair().flatMap((s,i)=>[learn(s,i?B:A,i?B:A)]):[]),...each([0,1],i=>{const p=pair(k),x=i?B:A;return num(read(ask(x)),ask(x),p[i],[p[1-i]],{after:x})})]};
const sizes=()=>{const p=thing();return[svg(small(p,.98)),svg(small(p,.4))]};
const heap=(n,p)=>svg(from(0,n-1).map(i=>small(p,.3,2+i%3*33,2+(i/3|0)*33)).join(''));
const heaps=k=>{const p=thing();return k===3?[heap(R(6,9),p),heap(R(3,4),p)]:[heap(R(7,9),p),heap(R(1,2),p)]};
const bar=(n,c)=>svg(`<rect x="${50-n/2}" y="40" width="${n}" height="20" rx="8" fill="${c}"/>`),bars=()=>{const c=mix(['#e8452c','#2f73c9','#2f9e44'])[0];return[bar(96,c),bar(32,c)]};
const pattern=(k,first)=>{const t=T('Apa gambar berikutnya?','What comes next?'),l=['cat','ball','apple','star','fish','flower'],make=()=>{const[a,b,c]=mix(l),n=R(4,5),s=from(0,n).map(i=>i%2?b:a);return{ask:`<span class="many" style="--n:${n+1}">${s.slice(0,n).map(x=>svg(P[x])).join('')}<b class="qm">?</b></span>`,a:s[n],o:[s[n]===a?b:a,c].slice(0,k-1)}};
return[...(first?[0,1].map(make).map(x=>learn(x.ask,x.a,T('Gambarnya bergantian. Berikutnya ini.','The pictures take turns. This one comes next.'),{pics:true})):[]),...from(1,N).map(make).map(x=>num(x.ask,t,x.a,x.o,{pics:true,after:YES()}))]};
const kinds=(k,first)=>{const g=[[T('hewan','animal'),['cat','dog','fish','bird','cow']],[T('buah','fruit'),['apple','banana','orange','grapes']],[T('kendaraan','vehicle'),['car','bus','train','plane']]];return[...(first?g.slice(0,k).map(([n,l])=>learn(`<span class="many" style="--n:3">${l.slice(0,3).map(p=>svg(P[p])).join('')}</span>`,n,n)):[]),...each(g.slice(0,k),x=>{const t=T(`Mana ${x[0]}?`,`Which one is ${/^[aeiou]/.test(x[0])?'an':'a'} ${x[0]}?`);return num(read(t),t,mix(x[1])[0],g.slice(0,k).filter(y=>y!==x).map(y=>mix(y[1])[0]),{pics:true,after:x[0]})})]};
const arrow=r=>svg(`<g transform="rotate(${r} 50 50)"><path d="M50 8l34 36H64v46H36V44H16z" fill="#0b7f95"/></g>`);
const ways=l=>(k,first)=>[...(first?l.map(([r,i,e])=>learn(arrow(r),T(i,e),T(i,e))):[]),...each(l,x=>num(EAR+read(T(x[1],x[2])),T(`Mana panah ke ${x[1]}?`,`Which arrow goes ${x[2]}?`),arrow(x[0]),but(l,x,k-1).map(y=>arrow(y[0])),{after:T(x[1],x[2])}))];
const flag=(k,first)=>{const t='Mana bendera Indonesia?';return[...(first?[learn(svg(P.benderaID),'merah putih','Ini bendera Indonesia. Merah di atas, putih di bawah.')]:[]),...each(['benderaX1','benderaX2','benderaX3'],p=>num(read(t),t,'benderaID',[p,...but(['benderaX1','benderaX2','benderaX3'],p,1)].slice(0,k-1),{pics:true,after:'merah putih'}),5)]};
// ---- The topics ----
export const EARLY={
letters:[['a, b, c','a, b, c',letters('abc')],['d, e, f','d, e, f',letters('def')],['g, h, i','g, h, i',letters('ghi')],['m, s, t','m, s, t',letters('mst')]],
words:[['Kucing, anjing, ikan','Cat, dog, fish',english('cat,dog,fish')],['Bola, topi, buku','Ball, hat, book',english('ball,hat,book:closedBook')],['Apel, pisang, telur','Apple, banana, egg',english('apple,banana,egg')],['Mata, hidung, mulut','Eyes, nose, mouth',english('eye:eyepic,nose,mouth')]],
colour:[['Merah, biru, kuning','Red, blue, yellow',english('red:red_balloon,blue:blue_balloon,yellow:yellow_balloon')],['Hijau, hitam, putih','Green, black, white',english('green:green_car,black:black_car,white:white_car')]],
ecount:[['Satu sampai tiga','One to three',digits(1,3)],['Ada berapa? 1 sampai 3','How many? 1 to 3',count(1,3)],['Tiga sampai lima','Three to five',digits(3,5)]],
verb:[['Lari, renang, tidur','Run, swim, sleep',english('run,swim,sleep')],['Duduk, menulis, menari','Sit, write, dance',english('sit,write,dance')]],
count:[['Hitung 1 sampai 3','Count 1 to 3',count(1,3)],['Angka 1, 2, 3','Numbers 1, 2, 3',digits(1,3)],['Hitung 1 sampai 5','Count 1 to 5',count(1,5)],['Angka 3, 4, 5','Numbers 3, 4, 5',digits(3,5)]],
baca:[['Huruf a dan i','Letters a and i',vowels('ai')],['Huruf a, i, u','Letters a, i, u',vowels('aiu')],['Huruf u, e, o','Letters u, e, o',vowels('ueo')]],
ihr:[['Huruf b dan m','Letters b and m',begin('bm')],['Huruf b, m, s','Letters b, m, s',begin('bms')]],
iko:[['Sapi, kambing, bebek','Cow, goat, duck',deck('sapi:cow,kambing:goat,bebek:duck')],['Nasi, telur, susu','Rice, egg, milk',deck('nasi:rice,telur:egg,susu:milk')]],
ika:[['Makan, tidur, mandi','Eat, sleep, wash',deck('makan:yum,tidur:sleep,mandi:shower',x=>`Mana yang sedang ${x}?`)]],
plus:[['Tambah satu','One more',moving('+',[2,1],[[1,1],[2,1],[3,1],[4,1]])],['Gabungkan ke keranjang','Put them together',moving('+',[2,2],[[1,2],[2,2],[1,3],[2,3],[3,2],[1,4]])]],
minus:[['Harimau makan satu','The tiger eats one',moving('−',[3,1],[[2,1],[3,1],[4,1],[5,1]])],['Harimau makan lagi','The tiger eats more',moving('−',[4,2],[[3,2],[4,2],[5,2],[4,3],[5,3],[3,1]])]],
times:[['Isi setiap piring','Fill every plate',moving('×',[2,2],[[2,1],[2,2],[3,1],[2,3],[3,2]])]],
divide:[['Bagi sama banyak','Share them equally',moving('÷',[2,2],[[2,1],[2,2],[2,3],[3,1],[3,2]])]],
shape:[['Lingkaran, persegi, segitiga','Circle, square, triangle',deck('lingkaran/circle:circle,persegi/square:square,segitiga/triangle:triangle')]],
pattern:[['Mana yang sama?','Which is the same?',same],['Mana yang berbeda?','Which is different?',odd],['Bergantian','Taking turns',pattern]],
measure:[['Besar dan kecil','Big and small',compare(['besar','big'],['kecil','small'],sizes)],['Banyak dan sedikit','Many and few',compare(['banyak','more'],['sedikit','fewer'],heaps)],['Panjang dan pendek','Long and short',compare(['panjang','long'],['pendek','short'],bars)]],
time:[['Pagi, siang, malam','Morning, midday, night',deck('pagi/morning:sunrise,siang/midday:sun,malam/night:moon',x=>T(`Mana gambar ${x}?`,`Which picture shows ${x}?`))]],
klas:[['Hewan, buah, kendaraan','Animals, fruit, vehicles',kinds]],
benda:[['Buku, bola, sepatu','Book, ball, shoe',deck('buku/book:closedBook,bola/ball:ball,sepatu/shoe:shoe')],['Payung, kunci, sendok','Umbrella, key, spoon',deck('payung/umbrella:umbrella,kunci/key:key,sendok/spoon:spoon')]],
alat:[['Komputer, telepon, televisi','Computer, telephone, television',deck('komputer/computer:computer,telepon/telephone:telephone,televisi/television:television')]],
arah:[['Atas dan bawah','Up and down',ways([[0,'atas','up'],[180,'bawah','down']])],['Kiri dan kanan','Left and right',ways([[270,'kiri','left'],[90,'kanan','right']])]],
negeri:[['Bendera merah putih','The red and white flag',flag]],
kapten:[['Ketuk yang disebut kapten','Tap what the captain says',deck('bola:ball,kucing:cat,topi:hat',x=>`Kapten berkata: ketuk ${x}!`)],['Atas dan bawah','Up and down',ways([[0,'atas','up'],[180,'bawah','down']])]],
rasa:[['Senang, sedih, marah','Happy, sad, angry',deck('senang:happy,sedih:sad,marah:angry',x=>`Mana wajah yang ${x}?`)]],
sila:[['Bintang, pohon beringin, padi dan kapas','Star, banyan tree, rice and cotton',deck('bintang:sila1,pohon beringin:sila3,padi dan kapas:sila5')],['Rantai dan kepala banteng','Chain and bull\'s head',deck('rantai:sila2,kepala banteng:sila4,bintang:sila1')]],
aturan:[['Kebiasaan baik di rumah','Good habits at home',deck('sikat gigi:toothbrush,mandi:shower,tidur:sleep',x=>`Mana gambar ${x}?`)]],
warna:[['Merah, kuning, biru','Red, yellow, blue',deck('merah:red_shirt,kuning:yellow_shirt,biru:blue_shirt',x=>`Mana warna ${x}?`)],['Hijau, hitam, putih','Green, black, white',deck('hijau:green_cup,hitam:black_cup,putih:white_cup',x=>`Mana warna ${x}?`)]],
musik:[['Gendang, gitar, gong','Drum, guitar, gong',deck('gendang,gitar:guitar,gong')]],
tari:[['Lari, tepuk tangan, menari','Run, clap, dance',deck('lari:run,tepuk tangan:clap,menari:dance',x=>`Mana gambar ${x}?`)]],
ara:[['Kucing, ikan, burung','Cat, fish, bird',tongue('قِطَّةٌ=kucing:cat,سَمَكٌ=ikan:fish,طَائِرٌ=burung:bird')],['Apel, pisang, anggur','Apple, banana, grapes',tongue('تُفَّاحٌ=apel:apple,مَوْزٌ=pisang:banana,عِنَبٌ=anggur:grapes')]],
arr:[['Ayah, ibu, kakek','Father, mother, grandfather',tongue('أَبٌ=ayah:father,أُمٌّ=ibu:woman,جَدٌّ=kakek:grandfather')]],
arg:[['Mata, hidung, tangan','Eyes, nose, hand',tongue('عَيْنٌ=mata:eyepic,أَنْفٌ=hidung:nose,يَدٌ=tangan:hand')]],
jwk:[['Ayam, ikan, burung','Chicken, fish, bird',jawa('pitik=ayam:chicken,iwak=ikan:fish,manuk=burung:bird')],['Bebek, kambing, lebah','Duck, goat, bee',jawa('bebek=itik:duck,wedhus=kambing:goat,tawon=lebah:bee')]],
jwb:[['Mata, telinga, hidung','Eyes, ear, nose',jawa('mripat=mata:eyepic,kuping=telinga:earpic,irung=hidung:nose')],['Ayah, kakek, nenek','Father, grandfather, grandmother',jawa('bapak=ayah:father,simbah kakung=kakek:grandfather,simbah putri=nenek:grandmother')]],
fkb:[['Air, sabun, sikat gigi','Water, soap, toothbrush',deck('air:tap,sabun:soap,sikat gigi:toothbrush')]],
fkr:[['Kakbah, masjid, Al-Qur’an','Kaaba, mosque, Qur’an',deck('Kakbah:kakbah,masjid:mosque,Al-Qur’an:quran')]],
pim:[['Ciptaan Allah','Made by Allah',deck('matahari:sun,bulan:moon,gunung:mountain',x=>`Allah menciptakan ${x}. Mana gambar ${x}?`)],['Ciptaan Allah, bagian 2','Made by Allah, part 2',deck('bunga:flower,ikan:fish,burung:bird',x=>`Allah menciptakan ${x}. Mana gambar ${x}?`)]]};
// The Early levels of a topic, in the shape of a topic, so the game can play them. Undefined when the topic has none. They are not part of the topic's 55 levels.
const made={};
export const earlyOf=c=>{const l=EARLY[c.id];if(!l)return;const base=c.base||c;return{...base,base,early:1,levels:made[c.id]=made[c.id]||l.flatMap(([id,en,make],i)=>[0,1].map(r=>({e:1,d:-1,s:-1,r,n:[id,en],make,k:`${c.id}_e${i}${r?'.1':''}`})))}};
// A level is behind the child when it is passed, or when the round before it was perfect: three stars skip the second round.
export const past=(k,l)=>k.best[l.k]>0||l.r>0&&k.best[l.k.slice(0,-2)]===3;
export const earlyDone=(k,c)=>{const e=earlyOf(c);return!e||e.levels.every(l=>past(k,l))};
// Basic opens topic by topic: a topic with Early levels when they are done, any other topic when all Early levels of the subject are done.
export const basicOpen=(k,c,cats)=>(k.open.from||0)>=0||(earlyOf(c)?earlyDone(k,c):cats.every(x=>earlyDone(k,x)));
