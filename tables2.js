// The rules of five more family games: matching cards, family bingo, the fox detective, boat routes and pirate islands. No screen and no database; tableui2.js draws them. How a state S is built is told in tables.js. An event has its own number in n, so what it tells must have another name (no).
import{TABLES,base,rnd,tell,arrive,here,racing,byScore}from'./tables.js';
const any=l=>l[rnd(l.length)],mix=l=>{l=[...l];for(let i=l.length;i>1;){const j=rnd(i--);[l[i],l[j]]=[l[j],l[i]]}return l};
const byPoints=f=>(S,ps)=>S.seat.filter(i=>ps[i]&&!ps[i].out).sort((a,b)=>f(S,b)-f(S,a)||S.seat.indexOf(a)-S.seat.indexOf(b));

// ---- Matching cards ----
// A card is two letters: the colour (r b g y, or w for the rainbow card) and 1 to 6, + (the next player takes two cards) or * (the rainbow card). The pile of new cards never ends. Nobody waits for a turn: every right answer is a move.
export const SUITS=['r','b','g','y'],ROUNDS=[3,5,7],DEAL=[5,7],MOST=12;
const newCard=()=>{const x=Math.random(),c=any(SUITS);return x<.07?'w*':x<.15?c+'+':c+(1+rnd(6))};
export const fits=(card,top,col)=>card[0]==='w'||card[0]===col||card[1]===top[1]&&card[1]!=='*';
const deal=S=>{S.no++;S.top=any(SUITS)+(1+rnd(6));S.col=S.top[0];for(const i of S.seat)S.hand[i]=Array.from({length:DEAL[S.old[i]?1:0]},newCard)};
const cards={max:6,init(ids,opt,id,ps={}){const S=base(ids);S.of=ROUNDS[opt]||ROUNDS[0];S.no=0;S.hand={};S.won={};S.left={};S.old={};for(const i of ids){S.won[i]=0;S.left[i]=0;S.old[i]=!!(ps[i]&&ps[i].old)}deal(S);return S},
over:(S,ps)=>S.no>S.of||!here(S,ps).length,rank:byPoints((S,i)=>S.won[i]*1e4-S.left[i])};
export const playables=(S,w)=>S.no>S.of?[]:[...new Set(S.hand[w])].filter(c=>fits(c,S.top,S.col));
// The colour a player has most of, for the rainbow card when nobody chooses.
export const bestSuit=(S,w)=>[...SUITS].sort((a,b)=>S.hand[w].filter(c=>c[0]===b).length-S.hand[w].filter(c=>c[0]===a).length)[0];
const lay=(S,w,card,col)=>{S.hand[w].splice(S.hand[w].indexOf(card),1);S.top=card;S.col=card[0]==='w'?SUITS.includes(col)?col:bestSuit(S,w):card[0];const e={k:'lay',w,card,col:S.col,left:S.hand[w].length,o:'',no:S.no};
if(card[1]==='+'){const s=S.seat,o=s[(s.indexOf(w)+1)%s.length];if(o!==w&&S.hand[w].length){e.o=o;for(let i=0;i<2&&S.hand[o].length<MOST;i++)S.hand[o].push(newCard())}}
tell(S,e);if(!S.hand[w].length){S.won[w]++;for(const i of S.seat)S.left[i]+=S.hand[i].length;tell(S,{k:'round',w,no:S.no});if(S.no<S.of)deal(S);else S.no++;return{ok:true,round:true}}return{ok:true}};
// seen: the top card and its colour as the player saw them. Somebody else may have put down a card meanwhile; that must not spoil the move.
export const cardLay=(S,w,card,col,no,seen)=>{if(S.no!==no||S.no>S.of||!S.hand[w].includes(card)||!fits(card,S.top,S.col)&&!fits(card,seen[0],seen[1]))return{late:true};return lay(S,w,card,col)};
// Takes one new card. When it fits, it is put down at once.
export const cardDraw=(S,w,no)=>{if(S.no!==no||S.no>S.of)return{late:true};const c=newCard();if(S.hand[w].length>=MOST)S.hand[w].shift();S.hand[w].push(c);if(fits(c,S.top,S.col))return{card:c,laid:true,...lay(S,w,c)};tell(S,{k:'draw',w,left:S.hand[w].length});return{card:c}};

// ---- Family bingo ----
// Everybody has 16 different numbers from 1 to 30. A right answer draws a ball, and the ball counts for all. The first full line (across, down or corner to corner) brings 1 star, the first full card 3 stars and the end of the round.
export const BALLS=30,BINGO=[2,3,5],LINES=[...[0,1,2,3].flatMap(i=>[[0,1,2,3].map(j=>i*4+j),[0,1,2,3].map(j=>j*4+i)]),[0,5,10,15],[3,6,9,12]];
const newRound=S=>{S.no++;S.called=[];S.line=false;for(const i of S.seat)S.card[i]=mix([...Array(BALLS).keys()].map(x=>x+1)).slice(0,16)};
const bingo={max:6,init(ids,opt){const S=base(ids);S.of=BINGO[opt]||BINGO[0];S.no=0;S.card={};S.star={};S.hits={};for(const i of ids){S.star[i]=0;S.hits[i]=0}newRound(S);return S},
over:(S,ps)=>S.no>S.of||!here(S,ps).length,rank:byPoints((S,i)=>S.star[i]*1e4+S.hits[i])};
export const lines=(S,w)=>LINES.filter(l=>l.every(q=>S.called.includes(S.card[w][q])));
export const ballsLeft=S=>[...Array(BALLS).keys()].map(x=>x+1).filter(n=>!S.called.includes(n));
// n is the ball the player saw. When it has been called meanwhile, another one is drawn.
export const bingoBall=(S,w,n,no)=>{if(S.no!==no||S.no>S.of)return{late:true};const l=ballsLeft(S);if(!l.includes(n))n=any(l);S.called.push(n);const on=S.seat.filter(i=>S.card[i].includes(n));for(const i of on)S.hits[i]++;tell(S,{k:'ball',w,no:n,on});
if(!S.line){const f=S.seat.filter(i=>lines(S,i).length);if(f.length){S.line=true;for(const i of f)S.star[i]++;tell(S,{k:'line',w:'',l:f})}}
const f=S.seat.filter(i=>S.card[i].every(x=>S.called.includes(x)));if(f.length){for(const i of f)S.star[i]+=3;tell(S,{k:'full',w:'',l:f});if(S.no<S.of)newRound(S);else S.no++}return{n}};

// ---- The fox detective: everybody together ----
// 16 foxes, and one of them has taken the treasure. Paw prints on the die bring clues; the fox on the die (6) runs one step nearer to its den. A clue asks one thing about the thief, and all foxes that do not fit are turned over.
export const TRAITS=['h1','h2','e1','e2','c0','c1','c2'],SUSPECTS=16,CASES=[3,5,7];
export const has=(s,t)=>s[{h:0,e:1,c:2}[t[0]]]===t[1];
const need=n=>[0,5,7,9,11,13,15][n]||15,den=n=>[0,4,5,5,6,6,7][n]||7;
const newCase=S=>{S.no++;const l=[];for(const h of'012')for(const e of'012')for(const c of'012')l.push(h+e+c);S.sus=mix(l).slice(0,SUSPECTS);S.thief=rnd(SUSPECTS);S.off=[];S.asked=[];S.paw=0;S.fox=0;S.need=need(S.seat.length);S.len=den(S.seat.length)};
const fox={max:6,init(ids,opt){const S=base(ids);S.of=CASES[opt]||CASES[0];S.no=0;S.got=[];newCase(S);return S},over:(S,ps)=>S.got.length>=S.of||!here(S,ps).length,rank:(S,ps)=>S.seat.filter(i=>ps[i]&&!ps[i].out)};
const caseEnd=(S,ok)=>{S.got.push(ok?1:0);tell(S,{k:'case',w:'',ok:!!ok,face:S.sus[S.thief]});if(S.got.length<S.of)newCase(S)};
export const open=S=>S.sus.map((_,i)=>i).filter(i=>!S.off.includes(i));
// The questions that still tell something: some of the foxes fit and some do not.
export const askable=S=>TRAITS.filter(t=>{const l=open(S).filter(i=>has(S.sus[i],t)).length;return l&&l<open(S).length});
const flee=S=>{S.fox++;if(S.fox>=S.len){caseEnd(S,0);return true}return false};
// The throw. Prints that come while somebody is still choosing a question count for the next one. Returns ask: true when there are paw prints enough for a clue.
export const foxRoll=(S,w,d,no)=>{if(S.no!==no||S.got.length>=S.of)return{late:true};if(d===6){tell(S,{k:'flee',w,at:S.fox+1});return{fox:true,lost:flee(S)}}S.paw=Math.min(S.need*2,S.paw+d);tell(S,{k:'paw',w,d,at:S.paw});return{ask:S.paw>=S.need}};
export const foxAsk=(S,w,t,no)=>{if(S.no!==no||S.paw<S.need||!askable(S).includes(t))return{late:true};S.paw-=S.need;const yes=has(S.sus[S.thief],t),gone=open(S).filter(i=>has(S.sus[i],t)!==yes);S.asked.push(t);S.off.push(...gone);tell(S,{k:'clue',w,t,yes,gone});if(open(S).length===1){caseEnd(S,1);return{yes,gone,caught:true}}return{yes,gone}};
// A guess before all clues are there. A wrong one costs a step of the fox.
export const foxGuess=(S,w,i,no)=>{if(S.no!==no||S.paw<S.need||S.off.includes(i))return{late:true};S.paw-=S.need;if(i===S.thief){tell(S,{k:'guess',w,i,ok:true});caseEnd(S,1);return{caught:true}}S.off.push(i);tell(S,{k:'guess',w,i,ok:false});if(!flee(S)&&open(S).length===1)caseEnd(S,1);return{wrong:true}};
export const foxWon=S=>S.got.filter(x=>x).length>S.got.filter(x=>!x).length;

// ---- The sea of the two last games: ten islands and the ways between them, [from, to, colour, length] ----
// Everybody may use every way, so that nobody can be shut in.
export const LANES=[[0,1,'r',2],[1,2,'b',2],[0,3,'g',1],[1,3,'y',2],[1,4,'g',2],[2,4,'r',1],[2,7,'y',3],[3,4,'b',3],[3,5,'r',2],[3,6,'g',2],[4,6,'y',1],[4,7,'b',2],[5,6,'b',3],[5,8,'y',2],[6,8,'r',2],[6,7,'g',3],[6,9,'b',1],[7,9,'r',2],[8,9,'g',3]],LAND=10;
const own=(S,w)=>Object.keys(S.lane).filter(l=>S.lane[l].includes(w)).map(Number);
// The cheapest way from a to b: {n: what is still missing, l: the lanes}. Lanes a player has cost nothing.
export const course=(S,w,a,b)=>{const mine=own(S,w),d=Array(LAND).fill(1e9),from={},left=new Set(d.keys());d[a]=0;while(left.size){const q=[...left].sort((x,y)=>d[x]-d[y])[0];left.delete(q);LANES.forEach(([x,y,,n],i)=>{if(x!==q&&y!==q)return;const z=x===q?y:x,c=d[q]+(mine.includes(i)?0:n);if(c<d[z]){d[z]=c;from[z]=[q,i]}})}const l=[];for(let q=b;q!==a;q=from[q][0])l.unshift(from[q][1]);return{n:d[b],l:l.filter(i=>!mine.includes(i))}};

// ---- Boat routes ----
// A right answer brings two coloured cards or one route. Every route costs as many cards of its colour as it has parts; the rainbow (w) stands for any colour. Each player has one order at a time: join two islands. After four orders the player sails to a new sea and starts again without routes. Who has done all orders has arrived.
export const ORDERS=[4,8,12],SEA4=4,HAND=3;
const drawTo=(S,w,n)=>{const l=Array.from({length:n},()=>Math.random()<.14?'w':any(SUITS));for(const c of l)S.hand[w][c]++;return l};
const order=(S,w)=>{const l=[];for(let a=0;a<LAND;a++)for(let b=a+1;b<LAND;b++){const n=course(S,w,a,b).n;if(n)l.push({a,b,n})}if(!l.length)return null;const good=l.filter(x=>x.n>=3&&x.n<=5);return any(good.length?good:l)};
const route={max:6,init(ids,opt){const S=base(ids);S.of=ORDERS[opt]||ORDERS[0];S.lane={};S.hand={};S.goal={};S.done={};for(const i of ids){S.hand[i]={r:0,b:0,g:0,y:0,w:0};S.done[i]=0;drawTo(S,i,HAND);const o=order(S,i);S.goal[i]={a:o.a,b:o.b}}return S},
over:racing,rank:(S,ps)=>byScore(S,ps,(S,i)=>S.done[i]*100+own(S,i).length)};
export const canSail=(S,w)=>LANES.map((_,i)=>i).filter(i=>!(S.lane[i]||[]).includes(w)&&S.hand[w][LANES[i][2]]+S.hand[w].w>=LANES[i][3]);
// A good route to build: one on the cheapest way of the order.
export const routeHint=(S,w)=>{const g=S.goal[w],l=course(S,w,g.a,g.b).l,c=canSail(S,w);return l.find(i=>c.includes(i))??-1};
export const routeCards=(S,w)=>{const l=drawTo(S,w,2);tell(S,{k:'take',w});return{l}};
export const routeSail=(S,w,i)=>{if(!canSail(S,w).includes(i))return{no:true};const[,,c,n]=LANES[i],h=S.hand[w],a=Math.min(h[c],n);h[c]-=a;h.w-=n-a;(S.lane[i]=S.lane[i]||[]).push(w);tell(S,{k:'sail',w,i});let done=0;
while(!S.fin.includes(w)){const g=S.goal[w];if(course(S,w,g.a,g.b).n)break;S.done[w]++;done++;tell(S,{k:'order',w,no:S.done[w]});if(S.done[w]>=S.of){arrive(S,w);break}let o=S.done[w]%SEA4?order(S,w):null;if(!o){for(const x in S.lane)S.lane[x]=S.lane[x].filter(y=>y!==w);tell(S,{k:'sea',w});o=order(S,w)}S.goal[w]={a:o.a,b:o.b}}return{ok:true,done}};

// ---- Pirate islands ----
// Every island has a number and gives one kind of goods: wood, sail, food or gold. A throw brings goods from the own huts on the islands of that number. A boat goes along a way from an own hut; a hut stands where an own boat has arrived. A 6 is the ghost ship: it anchors at an island, which gives nothing while it is there.
export const GOODS=['wood','sail','food','gold'],HUTS=[5,7,9],ISLE=[['wood',1],['food',2],['sail',3],['gold',4],['wood',5],['sail',1],['food',4],['wood',2],['gold',3],['food',5]];
export const COST={boat:{wood:1,sail:1},hut:{wood:1,food:1,gold:1}},FULL=9;
const START_AT=[[0,9],[7,3],[5,2],[1,8],[4,5],[6,0]];
const pirate={max:6,init(ids,opt){const S=base(ids);S.of=HUTS[opt]||HUTS[0];S.lane={};S.hut={};S.bag={};S.ghost=-1;ids.forEach((i,n)=>{S.hut[i]=[...START_AT[n]];S.bag[i]={wood:1,sail:1,food:1,gold:1}});return S},
over:racing,rank:(S,ps)=>byScore(S,ps,(S,i)=>S.hut[i].length*100+own(S,i).length)};
const gain=(S,i,t,n)=>{const v=Math.min(n,FULL-S.bag[i][t]);S.bag[i][t]+=v;return v};
export const canPay=(S,w,c)=>Object.entries(COST[c]).every(([t,n])=>S.bag[w][t]>=n);
export const boatsFor=(S,w)=>LANES.map((_,i)=>i).filter(i=>!(S.lane[i]||[]).includes(w)&&LANES[i].slice(0,2).some(q=>S.hut[w].includes(q))&&!LANES[i].slice(0,2).every(q=>S.hut[w].includes(q)));
export const hutsFor=(S,w)=>[...new Set(own(S,w).flatMap(i=>LANES[i].slice(0,2)))].filter(q=>!S.hut[w].includes(q));
export const pirateRoll=(S,w,d)=>{const got=[];if(d===6){tell(S,{k:'ghost',w});return{ghost:true}}for(const q of S.hut[w])if(ISLE[q][1]===d&&S.ghost!==q&&gain(S,w,ISLE[q][0],1))got.push({q,t:ISLE[q][0]});
// Nothing from the huts: a small find on the beach, so that every right answer brings something.
let find='';if(!got.length){find=GOODS.reduce((a,t)=>S.bag[w][t]<S.bag[w][a]?t:a);gain(S,w,find,1)}tell(S,{k:'goods',w,d,got,find});return{got,find}};
export const pirateGhost=(S,w,q)=>{S.ghost=q;const n=gain(S,w,ISLE[q][0],1);tell(S,{k:'anchor',w,q});return{n}};
const pay=(S,w,c)=>{for(const[t,n]of Object.entries(COST[c]))S.bag[w][t]-=n};
export const pirateBoat=(S,w,i)=>{if(!canPay(S,w,'boat')||!boatsFor(S,w).includes(i))return{no:true};pay(S,w,'boat');(S.lane[i]=S.lane[i]||[]).push(w);tell(S,{k:'boat',w,i});return{ok:true}};
export const pirateHut=(S,w,q)=>{if(!canPay(S,w,'hut')||!hutsFor(S,w).includes(q))return{no:true};pay(S,w,'hut');S.hut[w].push(q);tell(S,{k:'hut',w,q,no:S.hut[w].length});if(S.hut[w].length>=S.of)arrive(S,w);return{ok:true}};
// Two of one kind for one of another. swaps: {from: to} that would help towards what the player wants next.
export const wants=(S,w)=>COST[hutsFor(S,w).length?'hut':'boat'];
export const swapFor=(S,w)=>{const c=wants(S,w),miss=GOODS.filter(t=>(c[t]||0)>S.bag[w][t]),from=GOODS.filter(t=>S.bag[w][t]-(c[t]||0)>=2).sort((a,b)=>S.bag[w][b]-S.bag[w][a]);return miss.length&&from.length?{from:from[0],to:miss[0]}:null};
export const pirateSwap=(S,w,a,b)=>{if(a===b||S.bag[w][a]<2)return{no:true};S.bag[w][a]-=2;S.bag[w][b]++;tell(S,{k:'swap',w,a,b});return{ok:true}};

Object.assign(TABLES,{cards,bingo,fox,route,pirate});
