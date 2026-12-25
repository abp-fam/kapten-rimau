// Five ways of teaching sums that schools use, taken from the national maths books for Grade 1 and 2 (method only, words and pictures are our own):
// ten() makes 10 first (9 + 4 = 10 + 3) and takes from the 10 (13 − 8 = 2 + 3); grow() builds a times table, one group more each time; deckOf() is a set of times cards with two piles, "known" and "practise again";
// check() finds out if a minus sum is right by adding back; story() asks what we know and what is asked before anything is counted. The boards are in boards10.js.
import{column}from'./columns.js';
import{MATH,mix,any,T,Q,big,lang,near,R,opts}from'./quiz.js';
import{MATHS}from'./lessons.js';
const WORD={'+':['tambah','plus'],'−':['kurang','minus'],'×':['kali','times'],'÷':['dibagi','divided by']},is=a=>T(` sama dengan ${a}`,` equals ${a}`);
const base=(t,op,x,y,a,more)=>{const sum=`${x} ${op} ${y}`,w=`${x} ${T(...WORD[op])} ${y}`,o=near(a,1,1).map(String);
return{t,op,x,y,L:lang(),a:String(a),o,sum,ask:sum,rule:`<span class="sum">${sum}</span>`,say:w+'.',after:`${sum} = ${a}`,spoken:w+is(a),miss:sum,flat:{t:'num',...Q(big(sum),w,a,o,w+is(a))},...more}};
const help=g=>g?{guide:1}:{};
// ---- Make 10 first ----
// +: x is the bigger number, 6 to 9, and part of y fills it up to 10. −: x is 11 to 18, and y is taken from the 10 because the loose ones are too few.
export const ten=(op,x,y,guide)=>{const a=op==='+'?x+y:x-y,more=op==='+'?10-x:10-y,rest=op==='+'?y-more:x-10;
return base('ten',op,x,y,a,{more,rest,end:op==='+'?`10 + ${rest}`:`${more} + ${rest}`,...help(guide)})};
// ---- Times tables that grow ----
// Row k is k groups of n: k × n, as in the rest of the game. The picture has n of the same thing.
const FIG={2:['bicycle',['roda','wheels']],3:['tricycle',['roda','wheels']],4:['table4',['kaki','legs']],5:['hand',['jari','fingers']],6:['bee',['kaki','legs']],7:['petals',['kelopak','petals']],8:['spider',['kaki','legs']],9:['petals',['kelopak','petals']]};
export const grow=(n,from,to,guide)=>base('grow','×',to,n,to*n,{n,from,to,fig:FIG[n][0],part:T(...FIG[n][1]),steps:Array.from({length:to-from+1},(_,i)=>{const k=from+i,a=k*n;return{k,a,o:mix([a,...mix([a+n,a-n,a+1,a-1].filter(v=>v>0)).slice(0,2)])}}),
sum:T(`Kali ${n}: ${from} sampai ${to}`,`Times ${n}: ${from} to ${to}`),say:T(`Setiap kali bertambah ${n}.`,`It grows by ${n} every time.`),after:Array.from({length:to-from+1},(_,i)=>`${from+i} × ${n} = ${(from+i)*n}`).join(', '),...help(guide)});
// ---- Times cards in two piles ----
export const card=(x,y,deck,guide)=>base('card','×',x,y,x*y,{o:opts(x*y,x*y+y,x*y-y,x*y+x,x*y+1).map(String),deck,...help(guide)});
// A round: 8 cards of these tables, then the pile "practise again" once more, without losing hearts. all is every card of the tables: the board swaps in the ones this child missed last time.
export const deckOf=(...by)=>{const all=by.flatMap(y=>[2,3,4,5,6,7,8,9].map(x=>[x,y])),deck={all,n:8,known:0,again:[]};
return[...mix(all).slice(0,8).map(([x,y],i)=>({...card(x,y,deck),i})),{t:'recard',L:lang(),deck,guide:1,sum:T('Latih lagi','Practise again'),ask:'',say:T('Kartu yang belum bisa keluar lagi.','The cards you missed come back.'),after:'',miss:''}]};
// ---- Is it right? Add back ----
// Captain Rimau says x − y = c. The child adds c + y in columns: only the right answer brings x back.
export const check=(x,y,c,guide)=>{const right=c===x-y,claim=`${x} − ${y} = ${c}`,q=column('+',Math.max(c,y),Math.min(c,y),guide);
return{...q,sum0:q.sum,claim,right,x0:x,sum:`${claim}?`,ask:claim,miss:`${x} − ${y}`,say:T(`Kapten menulis ${x} kurang ${y} sama dengan ${c}. Periksa dengan tambah.`,`The captain wrote ${x} minus ${y} equals ${c}. Check it with plus.`),
after:`${q.after}. ${right?T(`Kembali jadi ${x}, jadi benar.`,`Back to ${x}, so it is right.`):T(`Bukan ${x}, jadi salah. ${x} − ${y} = ${x-y}`,`Not ${x}, so it is wrong. ${x} − ${y} = ${x-y}`)}`}};
const claims=()=>{const out=[],seen=new Set;for(let i=0;out.length<5&&i<500;i++){const x=R(41,98),y=R(12,x-14),a=x-y,wrong=mix([a+1,a-1,a+10,a-10,...(x%10<y%10?[(x/10|0)*10-(y/10|0)*10+y%10-x%10]:[])]).find(c=>c>11&&c+y<100&&c!==a),c=out.length%2?wrong:a;if(!c||seen.has(x)||x%10===y%10)continue;seen.add(x);out.push(check(x,y,c))}return mix(out)};
// ---- What do we know? What is asked? ----
const WHO=['Ani','Budi','Siti','Ali','Mei','Raju','Lina','Adam'],THING=[['mangga','mangoes'],['kue','cakes'],['kelereng','marbles'],['buku','books'],['telur','eggs'],['pensil','pencils'],['balon','balloons'],['stiker','stickers']];
// Sentences that do not help: the child has to leave them out.
const EXTRA=[['Hari ini cuacanya cerah.','The weather is nice today.'],['Seekor kucing tidur di kursi.','A cat is asleep on the chair.'],['Mereka duduk di halaman.','They sit in the garden.'],['Hari ini hari Minggu.','Today is Sunday.'],['Ibu sedang memasak.','Mother is cooking.']];
// kind: join and give change a number, more compares two, each has equal boxes, share divides.
export const story=(kind,x,y,extra,signs,guide)=>{const[p,r]=mix(WHO),[id,en]=any(THING),op={join:'+',give:'−',more:'−',each:'×',share:'÷'}[kind],a={'+':x+y,'−':x-y,'×':x*y,'÷':x/y}[op];
const[k1,k2,ask]={join:[T(`${p} punya ${x} ${id}.`,`${p} has ${x} ${en}.`),T(`${r} memberi ${y} ${id} lagi.`,`${r} gives ${p} ${y} more.`),T(`Berapa ${id} ${p} sekarang?`,`How many ${en} does ${p} have now?`)],
give:[T(`${p} punya ${x} ${id}.`,`${p} has ${x} ${en}.`),T(`${y} ${id} diberikan kepada ${r}.`,`${p} gives ${y} of them to ${r}.`),T(`Berapa sisa ${id} ${p}?`,`How many ${en} does ${p} have left?`)],
more:[T(`${p} punya ${x} ${id}.`,`${p} has ${x} ${en}.`),T(`${r} punya ${y} ${id}.`,`${r} has ${y} ${en}.`),T(`Berapa lebihnya milik ${p}?`,`How many more does ${p} have?`)],
each:[T(`Ada ${x} kotak.`,`There are ${x} boxes.`),T(`Setiap kotak berisi ${y} ${id}.`,`Every box has ${y} ${en} in it.`),T(`Berapa ${id} semuanya?`,`How many ${en} are there in all?`)],
share:[T(`Ada ${x} ${id}.`,`There are ${x} ${en}.`),T(`Semuanya dibagi rata kepada ${y} anak.`,`They are shared equally by ${y} children.`),T(`Berapa ${id} untuk setiap anak?`,`How many ${en} does every child get?`)]}[kind];
const lines=[[k1,1],[k2,1],[ask,2]];if(extra)lines.splice(R(0,2),0,[T(...any(EXTRA)),0]);const text=lines.map(l=>l[0]).join(' ');
return base('story',op,x,y,a,{kind,who:[p,r],lines,signs,steps:['know','ask','sign','sum'],o:near(a,1,1).map(String),ask:text,say:text,after:`${x} ${op} ${y} = ${a}`,flat:{t:'num',...Q(`<p class="read">${text}</p>`,text,a,near(a,1,1))},...help(guide)})};
// ---- The skills ----
const from=(a,b)=>Array.from({length:b-a+1},(_,i)=>a+i),pairs=(xs,ys,ok)=>xs.flatMap(x=>ys.filter(y=>ok(x,y)).map(y=>[x,y]));
const PLUS=pairs(from(6,9),from(2,9),(x,y)=>y<=x&&x+y>10),MINUS=pairs(from(11,17),from(3,9),(x,y)=>x-10<y&&x-y>1);
const add=(id,at,s,after)=>{const c=MATHS.find(c=>c.id===id),l=MATH[id],o=c.order||(c.order=l.map((_,i)=>i));o.splice(o.indexOf(l.findIndex(x=>x.k===at))+(after?1:0),0,l.length);l.push(s)};
const skill=(d,k,id,en,make)=>({d,k,n:[id,en],make});
add('plus','plus3',skill(0,'plus_mt','Jadikan 10 dulu','Make 10 first',()=>mix(PLUS).slice(0,6).sort((p,q)=>q[0]-p[0]).map(([x,y])=>ten('+',x,y))));
add('minus','minus3',skill(0,'minus_mt','Ambil dari 10','Take from the 10',()=>mix(MINUS).slice(0,6).sort((p,q)=>q[1]-p[1]).map(([x,y])=>ten('−',x,y))));
add('minus','minus6',skill(0,'minus_ck','Periksa dengan tambah','Check with plus',claims),1);
// The pattern first, then four sums of the same table without it.
const table=(...by)=>()=>{const n=any(by);return[grow(n,1,5),grow(n,6,10),...mix(from(2,9)).slice(0,4).map(x=>{const q=card(x,n);return{...q.flat,miss:q.sum}})]};
add('times','times1',skill(0,'times_g1','Pola kali 2 dan 5','The pattern of 2 and 5',table(2,5)));
add('times','times3',skill(1,'times_g2','Pola kali 3 dan 4','The pattern of 3 and 4',table(3,4)));
add('times','times3',skill(1,'times_d1','Kartu kali 2 sampai 5','Times cards 2 to 5',()=>deckOf(2,3,4,5)),1);
add('times','times4',skill(1,'times_g3','Pola kali 6 sampai 9','The pattern of 6 to 9',table(6,7,8,9)));
add('times','times5',skill(1,'times_d2','Kartu kali 6 sampai 9','Times cards 6 to 9',()=>deckOf(6,7,8,9)),1);
const lessThan=(lo,hi)=>{const x=R(lo,hi);return[x,R(2,x-2)]},two=(lo,hi)=>{const c=R(lo,hi),x=R(2,c-2);return[x,c-x]};
const TELL={join:hi=>two(6,hi),give:hi=>lessThan(6,hi),more:hi=>lessThan(6,hi),each:()=>[R(2,6),R(2,9)],share:()=>{const y=R(2,6);return[y*R(2,9),y]}};
const tell=(kinds,hi,signs,extra)=>()=>mix(kinds).map((k,i)=>story(k,...TELL[k](hi),extra||i>2,signs));
add('word','word_20',skill(0,'word_s0','Apa yang kita tahu?','What do we know?',tell(['join','give','join','give','more'],20,['+','−'])));
add('word','word_p100',skill(1,'word_s1','Pilih, lalu hitung','Choose, then work it out',tell(['join','give','more','each','share'],60,['+','−','×','÷'],1)));
