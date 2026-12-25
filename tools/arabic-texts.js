// Prints every Arabic text the game can say, as JSON, for arabic-voice.py. Serve the game first: python3 -m http.server 8123
const{chromium}=require('playwright');(async()=>{const b=await chromium.launch(),p=await b.newPage();await p.goto('http://localhost:8123/');await p.waitForTimeout(1500);
const all=await p.evaluate(async()=>{const A=await import('./app.js'),E=await import('./early.js'),{arabicIn}=await import('./sound.js'),n=new Set,add=s=>arabicIn(s).forEach(x=>n.add(x));
const walk=v=>{if(typeof v==='string'){for(const m of v.matchAll(/data-say="([^"]*)"/g))add(m[1]);v.split(/<[^>]*>/).forEach(add)}else if(v&&typeof v==='object')Object.values(v).forEach(walk)};
// The questions are made by chance, so many are drawn, and the lone syllables are listed in full.
for(const sub of['arab','fikih','pai'])for(const c of A.catsOf(sub))for(const s of[...c.skills.keys(),...(E.earlyOf(c)||{levels:[]}).levels.map((l,i)=>'e'+i)])for(let i=0;i<200;i++)walk(A.sample(c,s));
const C=[...'بتجدرزسفكلمن'],V=[...'\u064e\u0650\u064f'];for(const c of C){for(const m of[...V,'\u064eا','\u0650ي','\u064fو','\u064b','\u064d','\u064c'])n.add(c+m);for(const v of V)for(const e of C)if(e!==c)n.add(c+v+e+'\u0652')}
return[...n].sort()});console.log(JSON.stringify(all));await b.close()})();
