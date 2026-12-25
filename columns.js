// The written way schools teach sums: cara bersusun for plus, minus and times (ones first, then tens, with menyimpan and meminjam) and bagi kurung (porogapit) for divide.
// column() makes one question: the cells on the squared paper and the steps, one digit each. The board is in boards9.js.
// The bars and beads of tens.js stand beside the sum as the picture of what is carried or borrowed: with help on, and after a mistake.
import'./tens.js';
import{MATH,T,Q,big,lang,near,R}from'./quiz.js';
import{MATHS}from'./lessons.js';
const WORD={'+':['tambah','plus'],'−':['kurang','minus'],'×':['kali','times'],'÷':['dibagi','divided by']};
// The same text for the voice, with the signs as words.
export const voiced=s=>s.replace(/ ([+−×÷]) /g,(_,o)=>` ${T(...WORD[o])} `).replace(/ = \?/g,'?').replace(/ = /g,T(' sama dengan ',' equals '));
const digits=n=>[...String(n)].map(Number).reverse(),write=d=>T(`Tulis ${d}.`,`Write ${d}.`),PLACE=[['Satuan','Ones'],['Puluhan','Tens'],['Ratusan','Hundreds']],place=i=>T(...PLACE[i]);
const beads=n=>n<100?[n/10|0,n%10]:null;
// cells: {r, c (from the right), t text, k first step at which it shows, off step after which it is struck out, cls}. steps: {r, c, d digit, p question, full explanation, small, pic, borrow}.
const upright=(op,x,y)=>{const a=digits(x),b=digits(y),cells=[],steps=[],n=a.length;a.forEach((t,c)=>cells.push({r:1,c,t,k:0}));b.forEach((t,c)=>cells.push({r:2,c,t,k:0}));let hold=0;
if(op==='−'){for(let c=0;c<n;c++){let v=a[c]-hold,s=b[c];const lent=hold;hold=0;if(s!==undefined&&v<s){const up=a[c+1];
steps.push({borrow:1,p:`${v} − ${s} = ?`,full:T(`${v} − ${s} tidak bisa. Pinjam 1 puluhan.`,`${v} − ${s} does not work. Borrow 1 ten.`),pic:[beads(x)]});
const k=steps.length;cells.find(z=>z.r===1&&z.c===c).off=k;cells.find(z=>z.r===1&&z.c===c+1).off=k;cells.push({r:0,c,t:v+10,k,cls:'sm9'},{r:0,c:c+1,t:up-1,k,cls:'sm9'});v+=10;hold=1}
const d=v-(s||0);if(c===n-1&&!d&&c)break;
steps.push({r:3,c,d,p:s===undefined?(lent?T(`${place(c)}: tinggal berapa?`,`${place(c)}: how many are left?`):T(`Turunkan ${v}.`,`Bring down ${v}.`)):`${v} − ${s} = ?`,full:s===undefined?write(d):`${v} − ${s} = ${d}. ${write(d)}`,pic:x<100?[c?[v,(x-y)%10]:hold?[a[1]-1,v]:beads(x)]:0})}}
else for(let c=0;c<n;c++){const s=op==='+'?a[c]+(b[c]||0)+hold:a[c]*y+hold,plain=op==='+'&&b[c]===undefined&&!hold,e=op==='+'?[a[c],b[c],hold||undefined].filter(z=>z!==undefined).join(' + '):`${y} × ${a[c]}${hold?' + '+hold:''}`,last=c===n-1,u=s%10,t=s/10|0,was=hold;hold=0;
const pic=op==='+'&&n<3?(c?[[a[1]+was,(x+y)%10],...(b[1]?[[b[1],0]]:[])]:[beads(x),beads(y)]):op==='×'&&n<3&&a[0]*y<21&&a[1]*y<10?(c?[[a[1]*y+was,(x*y)%10]]:[[a[1]*y,a[0]*y]]):0;
const full=plain?write(s):`${e} = ${s}. ${t?last?write(s):T(`Tulis ${u}, simpan ${t}.`,`Write ${u}, carry ${t}.`):write(u)}`;
steps.push({r:3,c,d:u,p:plain?T(`Turunkan ${s}.`,`Bring down ${s}.`):e+' = ?',full,pic});
if(t&&!last){steps.push({r:0,c:c+1,d:t,small:1,p:T(`${e} = ${s}. Simpan berapa?`,`${e} = ${s}. How many do you carry?`),full,pic:op==='+'&&n<3?[[a[1]+(b[1]||0),s]]:pic});hold=t}
if(t&&last)steps.push({r:3,c:c+1,d:t,p:T(`${e} = ${s}. Tulis juga puluhannya.`,`${e} = ${s}. Write the tens too.`),full,pic})}
return{cells,steps,rows:4,cols:Math.max(n+1,...steps.map(s=>(s.c||0)+1)),line:[2]}};
// Bagi kurung: how many times does it fit, take that away, bring the next digit down. The product writes itself.
const bracket=(x,y)=>{const a=digits(x).reverse(),n=a.length,col=i=>n-1-i,cells=a.map((t,i)=>({r:1,c:col(i),t,k:0})),steps=[],line=[];let rem=0,r=2,on=false;
for(let i=0;i<n;i++){const v=rem*10+a[i];if(i&&on)cells.push({r:r-1,c:col(i),t:a[i],k:steps.length,cls:'down9'});rem=v;if(!on&&v<y&&i<n-1)continue;on=true;
const q=v/y|0,p=q*y,left=v-p,pic=v<100&&x<100?[i?[0,v]:[v,x%10]]:0;
steps.push({r:0,c:col(i),d:q,p:T(`${v} ÷ ${y}: muat berapa kali?`,`${v} ÷ ${y}: how many times does it fit?`),full:T(`${q} × ${y} = ${p}. ${write(q)}`,`${q} × ${y} = ${p}. ${write(q)}`),pic});
const k=steps.length;digits(p).forEach((t,j)=>cells.push({r,c:col(i)+j,t,k,cls:'prod9'}));line.push({r,k,c:col(i),n:String(v).length});
digits(left).forEach((d,j,l)=>steps.push({r:r+1,c:col(i)+l.length-1-j,d:l[l.length-1-j],p:`${v} − ${p} = ?`,full:`${v} − ${p} = ${left}. ${write(left)}`,pic}));r+=2;rem=left}
return{cells,steps,rows:r,cols:n+1,line,by:y}};
export const column=(op,x,y,guide)=>{const a={'+':x+y,'−':x-y,'×':x*y,'÷':x/y}[op],sum=`${x} ${op} ${y}`,w=voiced(sum),spoken=w+T(` sama dengan ${a}`,` equals ${a}`);
return{t:'column',op,x,y,a:String(a),L:lang(),sum,ask:sum,rule:`<span class="sum">${sum}</span>`,say:w,after:`${sum} = ${a}`,spoken,miss:sum,...(op==='÷'?bracket(x,y):upright(op,x,y)),flat:{t:'num',...Q(big(sum),w,a,near(a,1,1),spoken)},...(guide?{guide:1}:{})}};
// ---- The skills ----
const u=n=>n%10,pick=(n,f)=>{const out=[],seen=new Set;for(let i=0;out.length<n&&i<400;i++){const s=f();if(!s||seen.has(s.join()))continue;seen.add(s.join());out.push(s)}return out};
// easy: nothing to carry or borrow. The first two of a round are easy, the other four are not.
const set=(op,f,hard,n=6)=>()=>[...pick(2,()=>{const s=f();return hard(...s)?0:s}),...pick(n-2,()=>{const s=f();return hard(...s)?s:0})].map(s=>column(op,...s));
const replace=(id,k,make)=>{MATH[id].find(l=>l.k===k).make=make};
const add=(id,after,s)=>{const c=MATHS.find(c=>c.id===id),l=MATH[id],o=c.order;o.splice(o.indexOf(l.findIndex(x=>x.k===after))+1,0,l.length);l.push(s)};
const carry=(x,y)=>u(x)+u(y)>9,lend=(x,y)=>u(x)<u(y);
add('plus','plus_t1',{d:0,k:'plus_c1',n:['Cara bersusun','Sums in columns'],make:set('+',()=>[R(12,89),R(2,9)],carry)});
add('minus','minus_t1',{d:0,k:'minus_c1',n:['Cara bersusun','Sums in columns'],make:set('−',()=>[R(21,98),R(2,9)],lend)});
replace('plus','plus6',set('+',()=>{const x=R(12,87);return[x,R(11,99-x)]},carry));
replace('minus','minus6',set('−',()=>{const x=R(31,98);return[x,R(11,x-3)]},lend));
replace('times','times_2x1',set('×',()=>[R(12,99),R(2,9)],(x,y)=>u(x)*y>9));
replace('divide','divide_2',()=>[...pick(4,()=>{const y=R(2,8),q=R(11,48);return q*y<100&&[q*y,y]}),...pick(2,()=>{const y=R(3,9),q=R(12,99);return q*y>99&&[q*y,y]})].map(([x,y])=>column('÷',x,y)));
