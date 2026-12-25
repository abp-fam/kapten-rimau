// The rules of playing together, without any screen or database, so that they can be tested by themselves.
// A player is {name, fur, wear, boat, n: right answers, far: answers needed to arrive, ms: time since the start, end: time of arrival or 0, sk: when a grown-up stopped early, after somebody else had won, or 0, out, old: a grown-up, hb: a counter that shows the phone is still there, c: coins, b: extra tickles}.
export const LIMIT=180000,AWAY=45000,MAXP=6;
// How many right answers a player needs. Someone who is quick in earlier races sails further, so that all arrive at about the same time.
// pace = {s: seconds per right answer, best: most right answers per minute}. adj is what the grown-up chose: -1 shorter, 1 longer.
const TARGET=75;
export const farOf=(pace,tier,old,adj=0)=>{const n=pace&&pace.s?Math.round(TARGET/pace.s):old?14:[8,10,11][tier]||8;return Math.max(5,Math.min(24,Math.round(n*(1+.3*adj))))};
export const newPace=(pace,n,ms)=>{if(!n||ms<5000)return pace;const s=Math.max(2,Math.min(30,ms/1000/n)),r=n/(ms/60000);return{s:Math.round((pace&&pace.s?(pace.s+s)/2:s)*10)/10,best:Math.round(Math.max(r,pace&&pace.best||0)*10)/10}};
const part=p=>Math.min(1,p.n/p.far);
// The order of arrival. Boats still at sea come after those that arrived, the nearest first. Players who left are not in the list.
export const order=ps=>Object.entries(ps).filter(([,p])=>!p.out).sort(([a,p],[b,q])=>!!q.end-!!p.end||(p.end&&q.end?p.end-q.end:part(q)-part(p))||(a<b?-1:1)).map(x=>x[0]);
// Prizes go to the first three children. When a grown-up is among the first three, the prize goes to the next child. 0 = the small gift.
export const prizeOf=(ps,id,l=order(ps))=>{if(ps[id].old)return 0;const i=l.filter(x=>!ps[x].old).indexOf(id);return i<0||i>2?0:i+1};
export const STARS=[3,15,10,6],TEAM=10;
// The team boat: every right answer brings it nearer. Players who left are not needed any more, but what they did still counts.
export const crew=(ps,far=1)=>{const all=Object.values(ps),n=Math.max(1,all.filter(p=>!p.out&&!p.gone).length);return Math.min(1,all.reduce((s,p)=>s+(p.n+(p.b||0))/p.far,0)/n/far)};
// ---- The games. together: everybody wins or nobody. time: the game stops by itself after this many milliseconds. ----
export const GAMES={race:{},team:{together:true},boss:{together:true,time:150000},coins:{time:90000},tug:{time:120000}};
// Tickling the octopus takes a little more than the way of the team boat, and two answers close together count double.
export const BOSS=1.25,PAIR=4000,boss=ps=>crew(ps,BOSS);
// Collecting coins: who needs fewer answers in a race gets more for each one. Every fifth right answer in a row is golden and counts three times.
export const coin=(far,row)=>Math.max(2,Math.round(60/far))*(row&&row%5===0?3:1);
// Tug of war: two sides, drawn again for every game, with the grown-ups spread over both. Returns {player: 0 or 1}.
const hash=t=>[...t].reduce((h,c)=>Math.imul(h^c.charCodeAt(0),16777619)>>>0,2166136261);
export const sides=(id,ps)=>{const l=Object.keys(ps).sort((a,b)=>!!ps[b].old-!!ps[a].old||hash(id+a)-hash(id+b)),o={};l.forEach((x,i)=>o[x]=(i+hash(id))%2);return o};
// Where the rope is: -1 = side 0 has won, 1 = side 1. The average of a side counts, so one player can stand against two.
export const rope=(id,ps)=>{const s=sides(id,ps),v=[0,1].map(t=>{const l=Object.keys(ps).filter(i=>s[i]===t),here=l.filter(i=>!ps[i].out&&!ps[i].gone).length;return here?l.reduce((a,i)=>a+ps[i].n/ps[i].far,0)/here:-1});if(v[0]<0&&v[1]<0)return 0;if(v[0]<0)return 1;if(v[1]<0)return-1;return Math.max(-1,Math.min(1,(v[1]-v[0])/.7))};
// The order after collecting coins.
export const rich=ps=>Object.entries(ps).filter(([,p])=>!p.out).sort(([a,p],[b,q])=>(q.c||0)-(p.c||0)||(a<b?-1:1)).map(x=>x[0]);
// Is it over? gone marks players whose phone has been silent for a while. ms is the time since the start on this phone.
export const over=(g,ps,ms,id='')=>{const here=Object.values(ps).filter(p=>!p.out&&!p.gone);if(!here.length)return true;if(g==='team')return crew(ps)>=1;if(g==='boss')return boss(ps)>=1||ms>=GAMES.boss.time;if(g==='tug')return Math.abs(rope(id,ps))>=1||ms>=GAMES.tug.time;if(g==='coins')return ms>=GAMES.coins.time+12000||ms>=GAMES.coins.time&&here.every(p=>p.end);return ms>=LIMIT||here.every(p=>p.end||p.sk)};
// ---- The leaderboard and the prizes that add up ----
// Points for the leaderboard: by place, or the same for everybody who worked together.
export const POINTS=[1,5,3,2],JOINT=3,WON=4;
// The names of the counters: everything, this month, this week (a week starts on Monday and is named after that day).
const two=n=>String(n).padStart(2,'0');
export const monthOf=d=>`${d.getFullYear()}-${two(d.getMonth()+1)}`;
export const weekOf=d=>{const m=new Date(d.getFullYear(),d.getMonth(),d.getDate()-(d.getDay()+6)%7);return`w${m.getFullYear()}-${two(m.getMonth()+1)}-${two(m.getDate())}`};
// The players of one period with points, the best first. Equal points share a place.
export const ranking=(p,when)=>{const l=Object.entries(p||{}).map(([id,x])=>({id,...x,s:(x.t||{})[when]||{}})).filter(x=>x.s.g).sort((a,b)=>(b.s.p||0)-(a.s.p||0)||(b.s.ok||0)-(a.s.ok||0)||(a.id<b.id?-1:1));l.forEach((x,i)=>x.place=i&&(l[i-1].s.p||0)===(x.s.p||0)?l[i-1].place:i+1);return l};
// The family's chest: every right answer of anybody is one coin. Each step brings a new thing to the family's island, and the steps get longer.
export const step=n=>40+20*n,THINGS=12;
export const chest=coins=>{let n=0,c=coins||0;while(c>=step(Math.min(n,THINGS))){c-=step(Math.min(n,THINGS));n++}return{n,have:c,need:step(Math.min(n,THINGS))}};
