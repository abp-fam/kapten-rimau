// The rules of playing together, without any screen or database, so that they can be tested by themselves.
// A player is {name, fur, wear, boat, n: right answers, far: answers needed to arrive, ms: time since the start, end: time of arrival or 0, out, old: a grown-up, hb: a counter that shows the phone is still there}.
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
export const prizeOf=(ps,id)=>{if(ps[id].old)return 0;const i=order(ps).filter(x=>!ps[x].old).indexOf(id);return i<0||i>2?0:i+1};
export const STARS=[3,15,10,6],TEAM=10;
// The team boat: every right answer brings it nearer. Players who left are not needed any more, but what they did still counts.
export const crew=ps=>{const all=Object.values(ps),n=Math.max(1,all.filter(p=>!p.out&&!p.gone).length);return Math.min(1,all.reduce((s,p)=>s+p.n/p.far,0)/n)};
// Is it over? gone marks players whose phone has been silent for a while. ms is the time since the start on this phone.
export const over=(g,ps,ms)=>{const here=Object.values(ps).filter(p=>!p.out&&!p.gone);if(!here.length)return true;if(g==='team')return crew(ps)>=1;return ms>=LIMIT||here.every(p=>p.end)};
