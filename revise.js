// Revision: skills that a child keeps getting wrong come back as the game "Tambal kapal" (Fix the boat). Every mistake is a hole in the child's boat.
// kid.weak = {skill: [open mistakes, time of the last change, revision rounds played]}. The skill is the name its result is saved under, without the number of the repeat.
// A mistake in any level adds one. In a revision round every answer that is right alone takes one away, and 80% right alone closes the skill: 0 mistakes.
import{GOOD,base}from'./effort.js';
import{svg}from'./art.js';
import{boat}from'./loot.js';
// From this many mistakes on, a skill is revised. Between two revision rounds a subject gives REST ordinary levels.
export const MANY=3,REST=2;
const KEEP=80,MAX=30;
const put=(kid,k,n,t)=>{const w=kid.weak=kid.weak||{},o=w[k]||[0,0,0];w[k]=[Math.min(MAX,n),Math.max(Date.now(),o[1]+1),t??o[2]];
// The saved data stays small: closed skills go first, then those with the fewest mistakes, but never the one that just changed.
const l=Object.entries(w);if(l.length>KEEP)delete w[l.filter(x=>x[0]!==k).sort((a,b)=>a[1][0]-b[1][0]||a[1][1]-b[1][1])[0][0]]};
export const holes=(kid,k)=>((kid.weak||{})[k]||[0])[0];
export const mistake=(kid,k)=>put(kid,k,holes(kid,k)+1);
// The end of a level. own: right alone, of: all answers. Returns true when the skill is closed.
// An ordinary level closes a skill too, but does not lower the number: a child who is right half of the time still needs the revision.
export const settle=(kid,k,own,of,fix)=>{const n=holes(kid,k),ok=of?own/of>=GOOD:fix;if(fix)put(kid,k,ok?0:Math.max(1,n-own),kid.weak[k]?kid.weak[k][2]+1:1);else if(ok&&n&&of>3)put(kid,k,0);return!!ok};
// The skills with open mistakes, as levels the game can start: {c, i, k, n, t}. cats are topics, also those of Early.
export const weakIn=(kid,cats)=>{const w=kid.weak||{};return cats.flatMap(c=>c.levels.flatMap((l,i)=>!l.r&&!l.x&&w[l.k]?[{c,i,k:l.k,n:w[l.k][0],t:w[l.k][2]}]:[]))};
// What to revise, first the skills that had the fewest rounds, so that one hard skill does not keep the others waiting.
export const due=(kid,cats)=>weakIn(kid,cats).filter(x=>x.n>=MANY).sort((a,b)=>a.t-b.t||b.n-a.n);
// Two phones of one child: the newest change of each skill counts, because the numbers go down as well as up.
export const joinWeak=(a,b)=>{if(!a||!b)return a||b;const o={...a};for(const k in b)if(!o[k]||b[k][1]>o[k][1])o[k]=b[k];return o};
// Before this game the mistakes were counted by label ("map", "Beri arah") in kid.miss. This finds the skill for each label, once.
// skills: [{k, labels()}] in the order to look in. Labels that fit no skill are left out.
export const convert=(kid,skills)=>{const left=new Map(Object.entries(kid.miss||{}).filter(x=>x[1]>1)),w={};
for(const{k,labels}of left.size?skills:[]){const l=labels();for(const[x,n]of left)if(l.has(x)){w[k]=[Math.min(MAX,((w[k]||[0])[0])+n),1,0];left.delete(x)}if(!left.size)break}kid.weak=w};
export{base};
// The boat with n holes in its hull; all: how many there were at the start, so closed ones show a patch. At most ten are drawn. With kid: the whole boat with the child on it, else only the hull.
const AT=[[100,154],[62,154],[138,154],[81,173],[119,173],[28,154],[172,154],[43,173],[157,173],[100,173]];
export const leaky=(ship,n,all=n,kid)=>{const m=Math.min(AT.length,Math.max(n,all)),open=Math.min(m,n);return`<svg viewBox="${kid?'0 0 200 200':'0 126 200 70'}" aria-hidden="true">${boat(ship,kid,1)}${AT.slice(0,m).map(([x,y],i)=>i>=open?`<g transform="translate(${x} ${y}) rotate(${i%2?12:-8})"><rect x="-10" y="-7" width="20" height="14" rx="3" fill="#ffd9a0" stroke="#7a431b" stroke-width="2.500"/><path d="M-5 0h.1M5 0h.1" stroke="#7a431b" stroke-width="4" stroke-linecap="round"/></g>`:`<g transform="translate(${x} ${y})"><circle r="7" fill="#12343b" stroke="#fff" stroke-width="2.500"/><path d="M0 2q6 8 0 12-6-4 0-12z" fill="#4fcfdd"/></g>`).join('')}</svg>`};
