// A number of two digits with a number of one digit, done with bars of ten and single beads, as in Montessori: ten ones become a bar, and a bar opens into ten ones.
// The questions are here, the board is in boards8.js. The four skills are added to the END of the topics; order puts them before the skill with the same sums in numbers only.
import'./upper.js';
import{MATH,mix,T,Q,big,lang}from'./quiz.js';
import{MATHS}from'./lessons.js';
const WORD={'+':['tambah','plus'],'−':['kurang','minus'],'×':['kali','times'],'÷':['dibagi','divided by']};
// x + y, x − y and x ÷ y: y has one digit. x × y: x groups of y, as in the rest of the game, and y has two digits.
export const bundle=(op,x,y,guide)=>{const a={'+':x+y,'−':x-y,'×':x*y,'÷':x/y}[op],sum=`${x} ${op} ${y}`,w=`${x} ${T(...WORD[op])} ${y}`,say=w+'. '+{'+':T(`Tambahkan ${y} satuan.`,`Add ${y} ones.`),'−':T(`Ambil ${y} satuan.`,`Take away ${y} ones.`),'×':T(`Taruh ${y} sebanyak ${x} kali.`,`Put down ${y}, ${x} times.`),'÷':T(`Bagi sama banyak ke ${y} piring. Mulai dari puluhan.`,`Share equally on ${y} plates. Start with the tens.`)}[op];
// The wrong answers are what comes out when a ten is forgotten or counted twice.
const o=mix([a,...[op==='−'?a+10:a-10,op==='−'?a-10:a+10,a+1,a-1,a+2].filter(v=>v>0).slice(0,3)]).map(String),spoken=w+T(` sama dengan ${a}`,` equals ${a}`);
return{t:'bundle',op,x,y,L:lang(),a:String(a),sum,ask:sum,rule:`<span class="sum">${sum}</span>`,say,o,after:`${sum} = ${a}`,spoken,miss:sum,flat:{t:'num',...Q(big(sum),w,a,o,spoken)},...(guide?{guide:1}:{})}};
// All sums that fit on the board, in two lists: easy ones, and ones where a ten is made or opened.
const all=(op,xs,ys,ok)=>{const l=[[],[]];for(const x of xs)for(const y of ys){const k=ok(x,y);if(k!==undefined)l[k].push([x,y])}return()=>[...mix(l[0]).slice(0,2),...mix(l[1]).slice(0,4)].map(([x,y])=>bundle(op,x,y))};
const from=(a,b)=>Array.from({length:b-a+1},(_,i)=>a+i),u=n=>n%10;
const add=(id,before,s)=>{const l=MATH[id],c=MATHS.find(c=>c.id===id),order=l.map((_,i)=>i);order.splice(l.findIndex(x=>x.k===before),0,l.length);l.push(s);c.order=order};
const skill=(d,k,id,en,make)=>({d,k,n:[id,en],make});
add('plus','plus6',skill(0,'plus_t1','Puluhan tambah satuan','Two digits plus one digit',all('+',from(12,89),from(2,9),(x,y)=>u(x)?+(u(x)+y>9):undefined)));
add('minus','minus6',skill(0,'minus_t1','Puluhan kurang satuan','Two digits minus one digit',all('−',from(21,89),from(2,9),(x,y)=>u(x)===y?undefined:+(u(x)<y))));
add('times','times_2x1',skill(1,'times_t1','Kali dengan puluhan dan satuan','Times with tens and ones',all('×',[2,3,4],from(11,39),(x,y)=>x*y<100&&u(y)&&u(y)*x<21?+(u(y)*x>9):undefined)));
add('divide','divide_2',skill(1,'divide_t1','Bagi puluhan dan satuan','Share tens and ones',all('÷',from(22,99),[2,3,4],(x,y)=>x%y||x<y*10||!u(x)||(x/10|0)%y>1?undefined:(x/10|0)%y)));
