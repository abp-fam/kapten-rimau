// Which subject a child gets now. The grown-up can pick one for today, set a timetable by day and hour, or let the subjects take turns.
// Everything is kept in kid.open, which the parent's phone writes: hide [ids], ok [ids of subjects that wait for a check and may be shown], now {sub,day}, table {weekday:{hour:sub}}, turn 'day' | 'hour' | 'kid', pause.
import{SUBS}from'./lessons.js';
import{today}from'./store.js';
export const shown=k=>{const h=k.open.hide||[],l=SUBS.filter(s=>!h.includes(s.id)&&(!s.wait||(k.open.ok||[]).includes(s.id)));return l.length?l:SUBS.slice(0,1)};
// The same for one topic of a subject that is shown already.
export const seen=(k,c)=>!c.wait||(k.open.ok||[]).includes(c.id);
const has=(k,id)=>shown(k).some(s=>s.id===id);
// The timetable entry that counts at this time: the latest one that has started today.
const planned=(k,d)=>{const day=(k.open.table||{})[d.getDay()]||{},hs=Object.keys(day).map(Number).filter(h=>h<=d.getHours()).sort((a,b)=>b-a);const id=hs.length?day[hs[0]]:'';return has(k,id)?id:''};
const dayNo=d=>Math.floor(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/864e5);
// Returns a subject id, or '' when the child may choose.
// What a child may choose alone, set for each child: the subject, the topic, the difficulty. Without any of them the game decides.
// The topic is open.pick; before there were three settings it stood for the subject too, so it counts for the subject until that one is set.
export const free=k=>{const o=k.open;return{sub:o.pickS===undefined?!!o.pick:!!o.pickS,topic:!!o.pick,hard:!!o.pickD}};
export const setFree=(k,f)=>{k.open.pickS=f.sub;k.open.pick=f.topic;k.open.pickD=f.hard};
const turned=(k,d,l)=>(dayNo(d)*(k.open.turn==='hour'?24:1)+(k.open.turn==='hour'?d.getHours():0))%l.length;
// The subjects of this moment: [] when the child may choose any, else one, or two to choose from.
// Two: the grown-up set a subject (the timetable, or the one for today). The child sees that one first, and next to it the subject the game picks for this day or hour. They are never the same.
export const nowSubs=(k,d=new Date())=>{const l=shown(k),n=k.open.now,pick=n&&n.day===today(d)&&has(k,n.sub)?n.sub:'';if(l.length===1)return[l[0].id];if(free(k).sub)return pick?[pick]:[];
const set=pick||planned(k,d),i=turned(k,d,l),id=l[i].id;if(k.open.turn==='kid')return set?[set]:[];return set?[set,id===set?l[(i+1)%l.length].id:id]:[id]};
// The next moment the subjects change, looking one week ahead.
export const nextChange=(k,from=new Date())=>{const now=nowSubs(k,from).join(),d=new Date(from);d.setMinutes(0,0,0);for(let i=0;i<169;i++){d.setHours(d.getHours()+1);const s=nowSubs(k,d);if(s.join()!==now)return{subs:s,at:new Date(d)}}return null};
// Show or hide a subject that waits for a grown-up's check.
export const allow=(k,id,on)=>{const l=(k.open.ok||[]).filter(x=>x!==id);k.open.ok=on?[...l,id]:l;if(on)k.open.hide=(k.open.hide||[]).filter(x=>x!==id)};
