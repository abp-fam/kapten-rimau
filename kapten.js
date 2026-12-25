// "Kapten berkata" and "Lipat dan titik", after the national maths and PJOK books for Grade 1 (method only; words and pictures are our own).
// kapten: listen, then put a thing in its place. The boards are simon, fold and dots in boards11.js. Add skills at the END.
import{P,svg}from'./art.js';
import{mix,any,R,T,Q,lang,opts}from'./quiz.js';
import{maker,cap}from'./civic.js';
import{room,SPOTS,paper,dotted}from'./scenes.js';
const some=(a,n)=>mix(a).slice(0,n);
const THINGS={ball:'bola',cat:'kucing',hat:'topi',apple:'apel',closedBook:'buku',car:'mobil',bird:'burung',fish:'ikan',key:'kunci',cup:'cangkir',shoe:'sepatu',duck:'bebek',egg:'telur',flower:'bunga',banana:'pisang',spoon:'sendok',star:'bintang',rabbit:'kelinci'};
export const named=p=>THINGS[p]||p;
const NAME={shelf:'di atas rak',table:'di atas meja',under:'di bawah meja',box:'di dalam kotak',left:'di sebelah kiri kotak',right:'di sebelah kanan kotak',tl:'di kiri atas',tm:'di tengah atas',tr:'di kanan atas',ml:'di kiri tengah',mm:'tepat di tengah',mr:'di kanan tengah',bl:'di kiri bawah',bm:'di tengah bawah',br:'di kanan bawah'};
const HEAD='Kapten berkata: ',base=(items,zones,steps,more)=>({t:'simon',L:'id:',items,zones,names:NAME,steps,rule:'Dengar, lalu lakukan',say:'Dengar baik-baik.',miss:'Kapten berkata',key:steps.map(s=>s.say).join(' '),...more});
const put=(i,z)=>`taruh ${named(i)} ${NAME[z]}.`;
// A card of the lesson: the thing already in its place.
const see=(z,map)=>{const p=any(['ball','cat','apple']);return{t:'teach',text:`${cap(NAME[z])}`,art:room({[z]:p},map),say:[`${cap(named(p))} ada ${NAME[z]}.`]}};
const lesson=(f,make)=>()=>[...f(),...make()];
const game=(n,make)=>()=>Array.from({length:n},make);
// The first round is with help.
const helped=(n,make)=>()=>[{...make(),guide:1},...Array.from({length:n},make)];
// Every command is one thing and one place. trap: some commands do not come from the captain.
const places=(zones,n=3,o={})=>()=>{const it=some(Object.keys(THINGS),4),z=some(zones,Math.min(n,zones.length)),steps=z.map((x,i)=>({i:it[i],z:x,say:HEAD+put(it[i],x)}));if(o.trap){const at=R(0,steps.length-1);steps[at]={...steps[at],stop:1,say:cap(put(it[at],z[at]))}}
if(o.all){const s=HEAD+steps.map((x,i)=>put(x.i,x.z).replace('.','')).join(', lalu ')+'.';return base(it,zones,steps,{all:s,key:s,map:o.map})}return base(it,zones,steps,{map:o.map,...(o.trap?{stop:1}:{})})};
const tapOne=()=>{const it=some(Object.keys(THINGS),6),l=it.slice(0,3);return base(it,[],l.map(i=>({i,say:`${HEAD}ketuk ${named(i)}!`})))};
// Walking on the map with nine squares.
const DIR=[['ke kanan',1,0],['ke kiri',-1,0],['ke atas',0,-1],['ke bawah',0,1]];
const walk=()=>{const it=some(Object.keys(THINGS),5),a=it[4],from=R(0,8),x=from%3,y=from/3|0,used=new Set([from]),steps=[];for(let k=0;k<200&&steps.length<2;k++){const u=any(DIR.slice(0,2)),v=any(DIR.slice(2)),n=R(0,2),m=R(0,2),X=x+u[1]*n,Y=y+v[2]*m,to=Y*3+X;if(!n&&!m||X<0||X>2||Y<0||Y>2||used.has(to))continue;used.add(to);const i=it[steps.length],way=[n&&`${n} kotak ${u[0]}`,m&&`${m} kotak ${v[0]}`].filter(Boolean).join(', lalu ');steps.push({i,z:SPOTS[to],say:`${HEAD}dari ${named(a)}, jalan ${way}. Taruh ${named(i)} di situ.`})}
return base(it.slice(0,4),SPOTS,steps,{map:1,pre:{[SPOTS[from]]:a}})};
const iff=()=>{const it=some(Object.keys(THINGS),4),Z=['shelf','table','under','box'],steps=[0,1,2].map(k=>{const[a,b]=some(Z,2),x=R(3,30),y=x+any([-3,-2,-1,1,2,4]),i=it[k],big=Math.random()<.5,yes=big?x>y:x<y;return{i,z:yes?a:b,say:`${HEAD}kalau ${x} lebih ${big?'besar':'kecil'} dari ${y}, taruh ${named(i)} ${NAME[a]}. Kalau tidak, ${NAME[b]}.`}});
// Two things never go to the same place.
const seen=new Set,ok=steps.filter(s=>!seen.has(s.z)&&seen.add(s.z));return base(it,Z,ok)};
export const kapten=maker('kapten',[
[0,'Ketuk yang disebut','Tap what you hear',helped(2,tapOne)],
[0,'Atas dan bawah','Above and below',lesson(()=>[see('table'),see('under'),see('shelf')],game(3,places(['shelf','table','under'],2)))],
[0,'Di dalam dan di luar','Inside and outside',lesson(()=>[see('box'),see('table')],game(3,places(['box','table','under'],3)))],
[0,'Kiri dan kanan','Left and right',lesson(()=>[see('left'),see('right')],game(4,places(['left','right'],2)))],
[0,'Semua tempat','Every place',helped(3,places(['shelf','table','under','box','left','right'],3))],
[1,'Kapten berkata, atau bukan?','Did the captain say it?',lesson(()=>[{t:'teach',text:'Kapten berkata…',art:`<div class="lv"><p><b>Kapten berkata:</b> taruh bola di atas meja. ➡️ Lakukan!</p><p>Taruh bola di atas meja. ➡️ ✋ Diam!</p></div>`,say:['Kalau kapten berkata, lakukan. Kalau tidak ada kata kapten berkata, diam saja.']}],game(4,places(['shelf','table','under','box','left','right'],3,{trap:1})))],
[1,'Dua perintah','Two orders',helped(4,places(['shelf','table','under','box','left','right'],2,{all:1}))],
[1,'Peta sembilan kotak','A map of nine squares',lesson(()=>[see('tl',1),see('br',1),see('mm',1)],game(3,places(SPOTS,3,{map:1})))],
[2,'Tiga perintah','Three orders',helped(3,places(['shelf','table','under','box','left','right'],3,{all:1}))],
[2,'Berjalan di peta','Walk on the map',lesson(()=>[{t:'teach',text:'Dari kucing, jalan 2 kotak ke kanan.',art:room({ml:'cat',mr:'ball'},1),say:['Dari kucing, jalan 2 kotak ke kanan. Di situ tempat bola.']}],game(3,walk))],
[2,'Kalau … kalau tidak …','If … or else …',helped(3,iff)]]);
// ---- Fold a paper ----
const V=[50,4,50,96],H=[4,50,96,50];
const FOLDS={sq:{ok:[[V],[H],[[8,8,92,92]]],no:[[[34,8,34,92]],[[8,30,92,30]],[[10,30,90,70]]]},rect:{ok:[[V],[H]],no:[[[30,20,30,80]],[[4,38,96,38]],[[72,20,72,80]]]},circle:{ok:[[V],[H],[[20,20,80,80]]],no:[[[30,12,30,88]],[[12,68,88,68]]]}};
const FOUR={sq:{ok:[[V,H],[[31,8,31,92],V,[69,8,69,92]]],no:[[V,[8,30,92,30]],[[26,8,26,92],V],[[8,38,92,38],[8,62,92,62]]]},circle:{ok:[[V,H]],no:[[[30,12,30,88],V,[70,12,70,88]],[[50,8,50,92],[12,30,88,30]]]},rect:{ok:[[V,H],[[27,20,27,80],V,[73,20,73,80]]],no:[[[20,20,20,80],V],[V,[4,36,96,36]]]}};
const pickFold=(set,n)=>()=>some(Object.keys(set).flatMap(k=>set[k].ok.map(l=>[k,l])),6).map(([k,l])=>{const a=paper(k,l),ask=T(`Garis mana yang membagi kertas jadi ${n} bagian sama besar?`,`Which fold makes ${n} equal parts?`);return{t:'num',...Q(`<p class="qask">${ask}</p>`,ask,a,mix([a,...some(set[k].no,2).map(x=>paper(k,x))])),after:T(`${n} bagian sama besar`,`${n} equal parts`)}});
const card=(text,art,say)=>({t:'teach',text,art:`<div class="ill11">${art}</div>`,say:[lang()+(say||text)]});
const fold=(shape,n)=>{const a=2**n,ask=T('Ada berapa bagian?','How many parts are there?');return{t:'fold',L:lang(),shape,n,steps:[1],rule:T(`Lipat kertas ${n} kali, lalu buka.`,`Fold the paper ${n===1?'once':n===2?'twice':n+' times'}, then open it.`),say:'',ask2:ask,a:String(a),o:mix([...new Set([a,a+1,n===1?3:n,n===3?6:a*2])]).map(String),after:T(`${a} bagian sama besar`,`${a} equal parts`),miss:T('Bagian','Parts'),key:T(`Lipat ${n} kali: ${a} bagian`,`${n} folds: ${a} parts`)}};
const parts=l=>()=>[{...fold('rect',l[0]),guide:1},...l.map(n=>fold(any(['sq','rect']),n))];
const fr=(n,k)=>T(['','','setengah','','seperempat','','','','seperdelapan'][n],['','','one half','','one quarter','','','','one eighth'][n]);
const share=()=>[2,4,8,2,4,8].map((n,i)=>{const c=n===8?4:2,r=n===2?1:2,g=`<div class="fr11" style="grid-template-columns:repeat(${c},1fr);grid-template-rows:repeat(${r},1fr)">${Array.from({length:n},(_,j)=>`<i class="${j?'':'on'}"></i>`).join('')}</div>`,ask=i<3?T('Berapa bagian yang berwarna?','How much is coloured?'):T('Apa nama bagian yang berwarna?','What is the coloured part called?');return{t:'num',...Q(g+`<p class="qask">${ask}</p>`,ask,i<3?`1/${n}`:fr(n),mix(i<3?['1/2','1/4','1/8']:[2,4,8].map(x=>fr(x)))),after:`1/${n} = ${fr(n)}`}});
// ---- Both sides the same ----
const D1=[8,8,92,92],MIRROR=[['heart',V,[H,D1]],['tri',V,[H,[20,20,80,92]]],['arrow',H,[V,D1]],['A',V,[H,D1]],['B',H,[V,D1]],['leaf',H,[D1,[26,10,26,90]]]];
const mirror=()=>mix(MIRROR).map(([k,l,no])=>{const ask=T('Garis mana yang membuat kedua sisi sama?','Which fold makes both sides match?'),a=paper(k,[l]);return{t:'num',...Q(`<p class="qask">${ask}</p>`,ask,a,mix([a,...no.map(x=>paper(k,[x]))])),after:T('Kedua sisi sama','Both sides match')}});
// ---- Join the dots ----
const NAMES={tri:['segitiga','a triangle'],rtri:['segitiga siku-siku','a right triangle'],quad:['segi empat','a shape with 4 corners'],sq:['persegi','a square'],rect:['persegi panjang','a rectangle'],box:['persegi atau persegi panjang','a square or rectangle'],par:['jajargenjang','a parallelogram'],trap:['trapesium','a trapezium'],five:['segi lima','a pentagon'],six:['segi enam','a hexagon']};
// One example of every shape. It is shown pale after two mistakes.
const SEE={tri:[[1,0],[2,2],[0,2]],rtri:[[0,0],[2,2],[0,2]],sq:[[0,0],[2,0],[2,2],[0,2]],rect:[[0,0],[2,0],[2,1],[0,1]],par:[[1,0],[3,0],[2,2],[0,2]],trap:[[1,0],[2,0],[3,2],[0,2]],five:[[1,0],[2,1],[2,2],[0,2],[0,1]],six:[[1,0],[2,0],[3,1],[2,2],[1,2],[0,1]],box:[[0,0],[2,0],[2,1],[0,1]]};
const make=(kind,n=4,area)=>{const w=T(...NAMES[kind]),rule=area?T(`Buat ${w} yang berisi ${area} kotak.`,`Make ${w} with ${area} squares in it.`):T(`Sambung titiknya jadi ${w}.`,`Join the dots to make ${w}.`);let s=SEE[kind];if(area){const a=[1,2,3,4].find(a=>area%a===0&&area/a<n)||1,b=area/a;s=[[0,0],[b,0],[b,a],[0,a]]}return{t:'dots',L:lang(),n,kind,area,steps:[1],rule,say:'',see:s,after:cap(w)+(area?T(`, ${area} kotak`,`, ${area} squares`):'')+'!',miss:cap(w),key:cap(w),pic:dotted(n,s)}};
const COPY=[[[1,0],[2,2],[0,2]],[[0,0],[2,0],[2,2],[0,2]],[[0,0],[2,1],[0,2]],[[0,0],[2,0],[2,1],[0,1]],[[1,0],[2,1],[1,2],[0,1]],[[0,0],[1,0],[2,2],[0,2]],[[0,1],[1,0],[2,1],[2,2],[0,2]]];
const copy=()=>some(COPY,4).map(like=>({t:'dots',L:lang(),n:3,like,steps:[1],rule:T('Sambung titiknya seperti gambar yang pudar.','Join the dots like the pale picture.'),say:'',after:T('Sama persis!','Just the same!'),miss:T('Sambung titik','Join the dots'),key:T('Ikuti gambarnya','Follow the picture'),pic:dotted(3,like)}));
const show=(...ks)=>()=>ks.map(k=>card(cap(T(...NAMES[k])),dotted(4,SEE[k]),T(...{tri:['Segitiga punya 3 sudut.','A triangle has 3 corners.'],rtri:['Segitiga siku-siku punya satu sudut seperti sudut buku.','A right triangle has one corner like the corner of a book.'],sq:['Persegi punya 4 sisi yang sama panjang.','A square has 4 equal sides.'],rect:['Persegi panjang punya 2 sisi panjang dan 2 sisi pendek.','A rectangle has 2 long sides and 2 short sides.'],par:['Jajargenjang punya 2 pasang sisi yang sejajar.','A parallelogram has 2 pairs of parallel sides.'],trap:['Trapesium punya satu pasang sisi yang sejajar.','A trapezium has one pair of parallel sides.'],five:['Segi lima punya 5 sudut.','A pentagon has 5 corners.'],six:['Segi enam punya 6 sudut.','A hexagon has 6 corners.']}[k])));
const boxes=(...a)=>()=>a.map(x=>make('box',5,x));
export const lipat=maker('lipat',[
[0,'Lipat jadi dua','Fold in two',lesson(()=>[card(T('Sama besar','Equal parts'),paper('sq',[V]),T('Dilipat di tengah, kedua bagian sama besar.','Folded in the middle, both parts are equal.')),card(T('Tidak sama besar','Not equal'),paper('sq',[[30,8,30,92]]),T('Garis ini tidak di tengah. Bagiannya tidak sama besar.','This line is not in the middle. The parts are not equal.'))],pickFold(FOLDS,2))],
[0,'Tiru gambarnya','Copy the picture',lesson(()=>[card(T('Sambung titik','Join the dots'),dotted(3,COPY[0]),T('Ketuk titik satu per satu. Ketuk titik pertama lagi untuk menutup.','Tap the dots one by one. Tap the first dot again to close.'))],copy)],
[0,'Lipat dan hitung','Fold and count',parts([1,2,1,2])],
[0,'Buat segitiga','Make triangles',lesson(show('tri'),()=>[make('tri',3),make('tri'),{...make('tri'),rule:T('Buat segitiga yang lain.','Make a different triangle.')}])],
[0,'Persegi dan persegi panjang','Squares and rectangles',lesson(show('sq','rect'),()=>[make('sq',3),make('rect'),make('sq'),make('rect')])],
[1,'Lipat jadi empat','Fold in four',lesson(()=>[card(T('4 bagian sama besar','4 equal parts'),paper('sq',[V,H]))],pickFold(FOUR,4))],
[1,'Setengah, seperempat, seperdelapan','Half, quarter, eighth',lesson(()=>[card(T('Dilipat sekali: setengah','Fold once: one half'),paper('rect',[V])),card(T('Dilipat dua kali: seperempat','Fold twice: one quarter'),paper('rect',[V,H]))],()=>mix(share()))],
[1,'Lipat tiga kali','Fold three times',parts([2,3,3])],
[1,'Kedua sisi sama','Both sides the same',lesson(()=>[card(T('Sisi kiri dan kanan sama','Left and right match'),paper('heart',[V]))],mirror)],
[1,'Segitiga siku-siku dan segi lima','Right triangles and pentagons',lesson(show('rtri','five'),()=>[make('rtri'),make('five'),make('rtri'),make('six')])],
[2,'Jajargenjang dan trapesium','Parallelograms and trapeziums',lesson(show('par','trap'),()=>[make('par'),make('trap'),make('par',5),make('trap',5)])],
[2,'Hitung kotaknya','Count the squares',lesson(()=>[card(T('6 kotak','6 squares'),dotted(4,[[0,0],[3,0],[3,2],[0,2]]),T('Persegi panjang ini berisi 2 kali 3, jadi 6 kotak.','This rectangle holds 2 times 3, so 6 squares.'))],boxes(4,6,8,12))]]);
