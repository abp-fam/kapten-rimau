// The rules of the long family games: Ludo, island traders, the trail of surprises, the treasure trail and congklak. No screen and no database, so that they can be tested by themselves. tableui.js draws them.
// The state S of a game is one plain object that all phones share (together.js keeps it in the room under `win` and changes it in transactions). Firestore allows no list inside a list.
// S = {v: counts the changes, seat: [player ids], tk: {id: number of the player's last action}, fin: [who has arrived, in order], ev: [the last things that happened, {n, k: kind, w: who, ...}], ...}
export const base=ids=>({v:0,seat:[...ids],tk:{},fin:[],ev:[],en:0});
export const rnd=n=>Math.floor(Math.random()*n);
export const tell=(S,e)=>{S.ev=[...S.ev,{...e,n:++S.en}].slice(-8)};
export const arrive=(S,w)=>{if(!S.fin.includes(w))S.fin.push(w)};
// Changes the state once for each number tk, so that an action that is sent twice counts once. f returns something for the screen.
export const once=(S,w,tk,f)=>{if((S.tk[w]||0)>=tk)return{old:true};const out=f(S);S.tk[w]=tk;S.v++;return out||{}};
// Who still plays: not left and not silent. ps are the players of the room, with gone.
export const here=(S,ps)=>S.seat.filter(i=>ps[i]&&!ps[i].out&&!ps[i].gone);
// A game with arrivals goes on until three have arrived, or until only one is still on the way.
export const arrived3=(fin,rest)=>!rest||fin>=3||fin>=1&&rest<=1;
export const racing=(S,ps)=>arrived3(S.fin.length,here(S,ps).filter(i=>!S.fin.includes(i)).length);
export const byScore=(S,ps,f)=>{const l=S.seat.filter(i=>ps[i]&&(!ps[i].out||S.fin.includes(i)));return l.sort((a,b)=>{const x=S.fin.indexOf(a),y=S.fin.indexOf(b);return x>=0&&y>=0?x-y:x>=0?-1:y>=0?1:f(S,b)-f(S,a)||S.seat.indexOf(a)-S.seat.indexOf(b)})};

// ---- Ludo ----
// A piece is at -1 (in its house), 0 to 50 (on the way around, counted from its own start), 51 to 55 (the coloured way home) or 56 (home). The first piece starts on the way. Unlike on paper, a piece may throw more than it needs to get home.
export const HOME=56,SAFE=[0,8],LUDO_MAX=4;
export const ring=(c,x)=>(c*13+x)%52;
const ludo={max:LUDO_MAX,
init(ids,opt){const S=base(ids);S.col={};S.pc={};ids.forEach((i,n)=>{S.col[i]=ids.length===2?n*2:n;S.pc[i]=Array.from({length:opt?4:2},(_,j)=>j?-1:0)});return S},
over:racing,rank:(S,ps)=>byScore(S,ps,(S,i)=>S.pc[i].reduce((a,x)=>a+x+1,0))};
export const ludoMoves=(S,w,d)=>S.pc[w].map((x,j)=>x===HOME||x<0&&d!==6?-1:j).filter(j=>j>=0);
export const ludoYard=(S,w)=>S.pc[w].every(x=>x<0||x===HOME);
export const ludoMove=(S,w,j,d)=>{const l=ludoMoves(S,w,d);if(!l.length)return{none:true};if(!l.includes(j))j=l[0];const x=S.pc[w][j],to=x<0?0:Math.min(HOME,x+d),hit=[];S.pc[w][j]=to;
if(to<=50&&!SAFE.includes(to%13)){const r=ring(S.col[w],to);for(const o of S.seat)if(o!==w)S.pc[o].forEach((y,z)=>{if(y>=0&&y<=50&&ring(S.col[o],y)===r){S.pc[o][z]=-1;hit.push(o)}})}
tell(S,{k:'ludo',w,j,from:x,to,hit:[...new Set(hit)]});if(S.pc[w].every(y=>y===HOME))arrive(S,w);return{to,hit}};

// ---- The trail of surprises (after the old game of the goose) ----
// 81 squares in a spiral. What a square does: wind = go the same number again, gift = throw again, swap = change places, nap = one right answer to wake up, well = two right answers to climb out, back = go back, up = a short cut.
export const GOAL=81;
export const TRICK={5:['wind'],9:['gift'],12:['up',21],16:['nap'],19:['swap'],23:['wind'],27:['back',17],31:['gift'],34:['well'],38:['wind'],41:['swap'],45:['up',54],48:['nap'],52:['back',40],56:['wind'],59:['gift'],63:['well'],66:['swap'],69:['wind'],72:['back',60],75:['nap'],78:['back',65]};
const goose={max:6,init(ids){const S=base(ids);S.pos={};S.nap={};ids.forEach(i=>{S.pos[i]=0;S.nap[i]=0});return S},over:racing,rank:(S,ps)=>byScore(S,ps,(S,i)=>S.pos[i])};
// A right answer of somebody who sleeps or sits in the well. Returns how many more are needed.
export const gooseWake=(S,w)=>{S.nap[w]=Math.max(0,S.nap[w]-1);tell(S,{k:'wake',w,left:S.nap[w]});return{left:S.nap[w]}};
export const gooseMove=(S,w,d)=>{let at=S.pos[w],again=false,to=Math.min(GOAL,at+d);const path=[to],what=[];
for(let i=0;i<4;i++){const t=TRICK[to];if(!t||to===GOAL)break;const[k,x]=t;what.push(k);if(k==='wind')to=Math.min(GOAL,to+d);else if(k==='up'||k==='back')to=x;else{if(k==='gift')again=true;if(k==='nap')S.nap[w]=1;if(k==='well')S.nap[w]=2;break}path.push(to)}
let wi='';if(what.at(-1)==='swap'){const l=S.seat.filter(i=>i!==w&&!S.fin.includes(i)&&S.pos[i]>0),up=l.filter(i=>S.pos[i]>to).sort((a,b)=>S.pos[a]-S.pos[b]),dn=l.filter(i=>S.pos[i]<to).sort((a,b)=>S.pos[b]-S.pos[a]);wi=up[0]||dn[0]||'';if(wi){const p=S.pos[wi];S.pos[wi]=to;to=p}}
S.pos[w]=to;tell(S,{k:'goose',w,from:at,path,what:what.join(),wi,to});if(to===GOAL)arrive(S,w);return{again,to,what,wi}};

// ---- Island traders ----
// 20 squares around the sea. Everybody gets the same number of throws; then the coins and the worth of the islands are counted. Nobody drops out: who has too little pays what there is.
export const SEA=[['port'],['isle',2],['isle',2],['luck'],['isle',3],['isle',3],['isle',4],['luck'],['isle',4],['isle',5],['rest'],['isle',5],['isle',6],['luck'],['isle',6],['isle',7],['isle',7],['luck'],['isle',8],['isle',8]];
export const PAY=5,HELP=10,START=20,THROWS=[20,40,60],LUCKS=7,CASTLE=4;
// An island grows from one house to three, and then becomes a castle. A castle is worth more, but guests pay no more than for three houses, so that nobody falls too far behind in a long game.
export const rent=(sq,l)=>[0,Math.ceil(SEA[sq][1]/2),SEA[sq][1],SEA[sq][1]*2,SEA[sq][1]*2][l];
export const worth=(S,i)=>S.c[i]+Object.entries(S.own).filter(([,o])=>o.o===i).reduce((a,[q,o])=>a+SEA[q][1]*o.l,0);
const trade={max:6,init(ids,opt){const S=base(ids);S.pos={};S.c={};S.t={};S.own={};S.of=THROWS[opt]||THROWS[0];ids.forEach(i=>{S.pos[i]=0;S.c[i]=START;S.t[i]=0});return S},
over:(S,ps)=>here(S,ps).every(i=>S.t[i]>=S.of),rank:(S,ps)=>S.seat.filter(i=>ps[i]&&!ps[i].out).sort((a,b)=>worth(S,b)-worth(S,a)||S.c[b]-S.c[a]||S.seat.indexOf(a)-S.seat.indexOf(b))};
const give=(S,a,b,n)=>{n=Math.min(n,S.c[a]);S.c[a]-=n;if(b)S.c[b]+=n;return n};
// Whoever has the least gets HELP more at the harbour.
const least=(S,w)=>S.seat.every(i=>i===w||worth(S,i)>worth(S,w));
// luck is the number of the message in the chest. Returns what the square was, and with can: true the player may buy the island.
export const tradeMove=(S,w,d,luck=rnd(LUCKS))=>{const from=S.pos[w],was=S.c[w];let to=(from+d)%SEA.length,pay=0;if(from+d>=SEA.length){pay=PAY+(least(S,w)?HELP:0);S.c[w]+=pay}S.pos[w]=to;S.t[w]++;const[k,p]=SEA[to],e={k:'trade',w,from,d,to,pay,sq:k,was:was+pay,n1:0,o:'',lk:-1};let can=false;
if(k==='isle'){const o=S.own[to];if(!o){can=S.c[w]>=p;e.act=can?'free':'poor'}else if(o.o===w){e.act=o.l<CASTLE?++o.l===CASTLE?'castle':'up':'max'}else{e.act='rent';e.o=o.o;e.n1=give(S,w,o.o,rent(to,o.l))}}
if(k==='rest'){S.c[w]+=1;e.n1=1}
if(k==='luck'){e.lk=luck;const all=S.seat.filter(i=>i!==w);if(luck===0)S.c[w]+=e.n1=3;if(luck===1)S.c[w]+=e.n1=4;if(luck===2)e.n1=give(S,w,'',2);if(luck===3)for(const i of all)e.n1+=give(S,i,w,1);if(luck===4)for(const i of all)e.n1+=give(S,w,i,1);if(luck===5){S.pos[w]=0;S.c[w]+=e.n1=PAY}if(luck===6){const q=Object.keys(S.own).filter(q=>S.own[q].o===w&&S.own[q].l<CASTLE)[0];if(q){S.own[q].l++;e.q=+q}else S.c[w]+=e.n1=2}}
e.now=S.c[w];tell(S,e);return{...e,can}};
export const tradeBuy=(S,w,sq)=>{const p=SEA[sq][1];if(S.own[sq]||S.c[w]<p)return{no:true};S.c[w]-=p;S.own[sq]={o:w,l:1};tell(S,{k:'buy',w,to:sq,n1:p,now:S.c[w]});return{ok:true}};

// ---- The treasure trail: everybody together against the octopus ----
// A map is a text of N*N squares: . sand, # rock, K key, T chest. Every captain walks; keys and the chest count for all. Face 6 of the die is the octopus: it swims one step nearer to the chest.
export const N=9,HOMESQ=N*(N-1)+(N>>1),MAPS=[3,5];
const near=q=>[q%N?q-1:-1,q%N<N-1?q+1:-1,q-N,q+N].filter(x=>x>=0&&x<N*N);
// The shortest ways from one square: {square: the one before it}, up to max steps.
export const ways=(map,from,max=99)=>{const prev={[from]:-1};let l=[from];for(let s=0;s<max&&l.length;s++){const n=[];for(const q of l)for(const x of near(q))if(!(x in prev)&&map[x]!=='#'){prev[x]=q;n.push(x)}l=n}return prev};
export const way=(prev,to)=>{const l=[];for(let q=to;q>=0&&prev[q]!==-1;q=prev[q])l.unshift(q);return l};
export const newMap=players=>{for(;;){const m=Array(N*N).fill('.'),free=()=>{let q;do q=rnd(N*(N-2));while(m[q]!=='.');return q};for(let i=0;i<13;i++)m[free()]='#';m[rnd(N)+N*rnd(2)]='T';const keys=2+players;for(let i=0;i<keys;i++)m[free()]='K';const w=ways(m,HOMESQ);if(m.includes('T')&&m.every((x,q)=>x!=='K'&&x!=='T'||q in w))return m.join('')}};
const LEN=n=>[0,5,6,7,8,9,10][n]||10;
const setMap=S=>{S.map=newMap(S.seat.length);S.no++;S.oct=0;S.len=LEN(S.seat.length);for(const i of S.seat)S.pos[i]=HOMESQ};
const trail={max:6,init(ids,opt){const S=base(ids);S.pos={};S.no=0;S.of=MAPS[opt?1:0];S.got=[];setMap(S);return S},over:(S,ps)=>S.got.length>=S.of||!here(S,ps).length,rank:(S,ps)=>S.seat.filter(i=>ps[i]&&!ps[i].out)};
export const keysLeft=S=>[...S.map].filter(x=>x==='K').length;
// The team wins with more chests than the octopus.
export const trailWon=S=>S.got.filter(x=>x).length>S.got.filter(x=>!x).length;
const mapEnd=(S,ok)=>{S.got.push(ok?1:0);tell(S,{k:'map',w:'',ok:!!ok,no:S.no});if(S.got.length<S.of)setMap(S)};
// no is the number of the map the player saw; when another captain has finished it meanwhile, nothing happens.
export const trailGo=(S,w,to,d,no)=>{if(S.no!==no||S.got.length>=S.of)return{late:true};const p=ways(S.map,S.pos[w],d);if(!(to in p))return{late:true};const l=way(p,to),m=[...S.map];let keys=0;for(const q of l)if(m[q]==='K'){m[q]='.';keys++}S.map=m.join('');const from=S.pos[w];S.pos[w]=to;tell(S,{k:'walk',w,from,path:l,keys,left:keysLeft(S)});if(m[to]==='T'&&!keysLeft(S)){mapEnd(S,1);return{chest:true}}return{keys}};
export const trailOcto=(S,w,no)=>{if(S.no!==no||S.got.length>=S.of)return{late:true};S.oct++;tell(S,{k:'octo',w,at:S.oct});if(S.oct>=S.len){mapEnd(S,0);return{lost:true}}return{}};
// A good square to go to, for a hint: the one nearest to a key, or to the chest when there are no more keys.
export const trailHint=(S,w,d)=>{const p=ways(S.map,S.pos[w],d),want=keysLeft(S)?'K':'T';let best=null,b=1e9;for(const q in p){if(+q===S.pos[w])continue;const l=way(p,+q),got=l.filter(x=>S.map[x]===want).length,f=ways(S.map,+q);let dist=99;for(const t in f)if(S.map[t]===want&&!l.includes(+t))dist=Math.min(dist,way(f,+t).length);if(want==='K'&&got&&got===keysLeft(S))dist=0;const s=dist-(want==='T'&&S.map[q]==='T'?99:got*20);if(s<b){b=s;best=+q}}return best};

// ---- Congklak ----
// h: 0 to 6 are the holes of the first player and 7 the store, 8 to 14 and 15 those of the second. Seeds go around hole by hole, past the other's store.
export const SEEDS=5;
const congklak={max:2,init(ids,opt,id=''){const S=base(ids);S.h=Array.from({length:16},(_,i)=>i%8===7?0:SEEDS);S.turn=ids[[...id].reduce((a,c)=>a+c.charCodeAt(0),0)%ids.length];S.end=false;return S},
over:(S,ps)=>S.end||S.seat.some(i=>!ps[i]||ps[i].out||ps[i].idle),rank:(S,ps)=>S.seat.filter(i=>ps[i]).sort((a,b)=>!!ps[a].out-!!ps[b].out||S.h[store(S,b)]-S.h[store(S,a)])};
export const store=(S,w)=>S.seat.indexOf(w)*8+7;
export const holes=(S,w)=>{const o=S.seat.indexOf(w)*8;return[0,1,2,3,4,5,6].map(i=>o+i).filter(i=>S.h[i])};
// Every step of one turn, for the rules and for the moving picture: [{h, at, k}]. k: take = the seeds of a hole are taken up, drop = one seed falls, catch = an empty own hole wins the seeds opposite. The last one also has again.
export const sow=(h0,i)=>{const h=[...h0],s=i>>3,mine=s*8+7,other=(1-s)*8+7,out=[];let hand=h[i],at=i,again=false;h[i]=0;out.push({h:[...h],at,k:'take',hand});for(let n=0;n<400;){do at=(at+1)%16;while(at===other);h[at]++;hand--;n++;out.push({h:[...h],at,k:'drop',hand});if(hand)continue;if(at===mine){again=true;break}if(h[at]>1){hand=h[at];h[at]=0;out.push({h:[...h],at,k:'take',hand});continue}
const opp=14-at;if(at>>3===s&&h[opp]){h[mine]+=h[opp]+1;h[opp]=h[at]=0;out.push({h:[...h],at,k:'catch',hand:0})}break}out.at(-1).again=again;return out};
const side=(h,s)=>[0,1,2,3,4,5,6].reduce((a,i)=>a+h[s*8+i],0);
export const sowMove=(S,w,i)=>{if(S.turn!==w||S.end||!holes(S,w).includes(i))return{no:true};const was=[...S.h],l=sow(was,i),z=l.at(-1);S.h=z.h;tell(S,{k:'sow',w,i,h0:was,again:!!z.again,catch:z.k==='catch'});S.turn=z.again?w:S.seat.find(x=>x!==w);
if(!side(S.h,0)||!side(S.h,1)){for(const s of[0,1]){S.h[s*8+7]+=side(S.h,s);for(let j=0;j<7;j++)S.h[s*8+j]=0}S.end=true}return{again:z.again&&!S.end}};
export const even=S=>S.h&&S.h[7]===S.h[15];

export const TABLES={ludo,trade,goose,trail,congklak};
