// How well a child does alone. An answer counts as alone when it was right the first time. After a wrong answer the game shows the way, so the next answer counts as helped.
// kid.own = {skill: [alone, helped, times played]}, kid.log = the last levels, kid.redo = {subject: the level that must be repeated}.
export const GOOD=.8;const LOW=.25,KEEP=40;
export const base=k=>k.replace(/\.\d+$/,'');
// Called at the end of a level. Below 25% alone the level comes back with new questions, until the child gets 80% alone.
// Returns 'again' when it must be repeated, 'pass' when a repeat worked, or ''.
export const judge=(kid,sub,topic,key,alone,of,fix)=>{if(!of)return'';const o=(kid.own=kid.own||{})[base(key)]||[0,0,0];kid.own[base(key)]=[o[0]+alone,o[1]+of-alone,o[2]+1];
(kid.log=kid.log||[]).unshift({t:Date.now(),c:topic,k:key,a:alone,of});kid.log.length=Math.min(KEEP,kid.log.length);
kid.redo=kid.redo||{};const z=kid.redo[sub],r=alone/of;if(z&&z.k===key){if(r>=GOOD){delete kid.redo[sub];return'pass'}z.n++;return'again'}
// A revision round (fix, see revise.js) has its own way to come back.
if(fix)return r>=GOOD?'pass':'';if(r<LOW&&!z&&!/_boss/.test(key)){kid.redo[sub]={k:key,c:topic,n:1};return'again'}return''};
// The level that waits to be repeated in a subject.
export const waiting=(kid,sub,cats)=>{const z=kid.redo&&kid.redo[sub],c=z&&cats.find(c=>c.id===z.c&&c.levels.some(l=>l.k===z.k)),i=c?c.levels.findIndex(l=>l.k===z.k):-1;return i<0?null:{c,i,sub,redo:z.n}};
// Two phones of one child: keep the longer record of each skill, and the newest levels of both.
export const joinOwn=(a={},b={})=>{const o={...a};for(const k in b)if(!o[k]||b[k][2]>o[k][2])o[k]=b[k];return o};
export const joinLog=(a=[],b=[])=>{const s=new Set;return[...a,...b].sort((x,y)=>y.t-x.t).filter(x=>!s.has(x.t+x.k)&&s.add(x.t+x.k)).slice(0,KEEP)};
