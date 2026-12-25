// Saved data on this device. cloud.js copies it to the family account when sign-in is switched on.
const KEY='tiger-cub-1';
export const today=(d=new Date())=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
export const S={pin:'',set:{hearts:5,wait:10,lang:'id',menu:'id'},kids:[]};
export const keep={on:true};
try{const o=JSON.parse(localStorage.getItem(KEY));if(o&&Array.isArray(o.kids)&&o.set)Object.assign(S,o)}catch(e){}
// Nobody has more than MOST hearts: not by the grown-up's setting, and not by winning them. A heart won above that turns into SWAP stars.
export const MOST=9,SWAP=5;
export const capSet=()=>{S.set.hearts=Math.min(MOST,S.set.hearts)};capSet();
export const save=()=>{if(keep.on)try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
export const reset=()=>{Object.assign(S,{pin:'',set:Object.assign(S.set,{hearts:5,wait:10,lang:'id',menu:'id',looks:true,local:false})});S.kids.length=0;save()};
// The language of the menus. A child's phone follows the family's choice (S.set.menu). A grown-up's phone keeps its own choice.
const TONGUE='kapten-menu';export const kidPhone={is:()=>false};
export const ID=()=>kidPhone.is()?S.set.menu!=='en':localStorage.getItem(TONGUE)!=='en';
export const setID=id=>localStorage.setItem(TONGUE,id?'id':'en');
// A text for the grown-ups' pages in both languages.
export const g=(id,en)=>ID()?id:en;
export const newKid=(name,fur)=>({id:Date.now().toString(36)+Math.random().toString(36).slice(2,6),name,fur,stars:0,hearts:S.set.hearts,at:0,best:{},open:{},miss:{},days:{},extra:{}});
// A child may change their own name and avatar on their phone. It is kept in k.look, because the family's own list belongs to the grown-ups; the newest change counts.
export const setLook=(k,name,fur)=>{k.name=name;k.fur=fur;k.look={name,fur,at:Math.max(Date.now(),(k.lookAt||0)+1)};save()};
export const ownLook=k=>{const l=k.look;if(l&&l.name&&l.at>(k.lookAt||0)){k.name=String(l.name).slice(0,14);k.fur=+l.fur||0}return k};
// A grown-up's change is newer than any change by the child.
export const settled=k=>{k.lookAt=Math.max(Date.now(),((k.look||{}).at||0)+1)};
export const hash=async t=>[...new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode('tiger-cub:'+t)))].map(x=>x.toString(16).padStart(2,'0')).join('');
// Hearts: one comes back every S.set.wait minutes.
// The only prize with a heart is every second treasure chest (isle.js). Hearts won there may go above the family's setting, up to MOST. Those do not come back by waiting. Returns 'heart', or 'stars' when the heart became stars.
export const winHeart=k=>{const h=hearts(k);if(h>=MOST){k.stars+=SWAP;save();return'stars'}k.hearts=h+1;if(k.hearts>=S.set.hearts)k.at=0;save();return'heart'};
// Fill the hearts, without taking away any that were won.
export const fillHearts=k=>{k.hearts=Math.max(hearts(k),S.set.hearts);k.at=0};
export const hearts=k=>{const max=S.set.hearts,step=S.set.wait*6e4,now=Date.now();
if(k.at>now)k.at=now;
if(k.hearts>MOST){k.stars+=(k.hearts-MOST)*SWAP;k.hearts=MOST;save()}
if(k.hearts>=max)k.at=0;else{if(!k.at)k.at=now;const n=Math.floor((now-k.at)/step);if(n>0){k.hearts=Math.min(max,k.hearts+n);k.at=k.hearts>=max?0:k.at+n*step;save()}}return k.hearts};
export const heartWait=k=>Math.max(0,k.at+S.set.wait*6e4-Date.now());
export const loseHeart=k=>{hearts(k);k.hearts=Math.max(0,k.hearts-1);if(!k.at&&k.hearts<S.set.hearts)k.at=Date.now();save()};
// Play time per day, in seconds, for the grown-ups page.
export const used=(k,d=today())=>k.days[d]||0;
export const tick=(k,s)=>{const d=today();k.days[d]=used(k,d)+s;const ks=Object.keys(k.days).sort();while(ks.length>60)delete k.days[ks.shift()];save()};
// Grown-up voice recordings live in IndexedDB.
const db=()=>new Promise((ok,no)=>{const r=indexedDB.open('tiger-cub-voice',1);r.onupgradeneeded=()=>r.result.createObjectStore('v');r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)});
const act=async(m,f)=>{const d=await db();return new Promise((ok,no)=>{const t=d.transaction('v',m),r=f(t.objectStore('v'));t.oncomplete=()=>{d.close();ok(r.result)};t.onerror=()=>{d.close();no(t.error)}})};
export const voice={};
export const loadVoices=async()=>{try{const ks=await act('readonly',s=>s.getAllKeys());for(const k of ks)voice[k]=URL.createObjectURL(await act('readonly',s=>s.get(k)))}catch(e){}};
export const allVoices=async()=>{const o=[];for(const k of Object.keys(voice))o.push([k,await act('readonly',s=>s.get(k))]);return o};
export const setVoices=async m=>{for(const k of Object.keys(voice))if(!m[k])await dropVoice(k);for(const k in m)await putVoice(k,m[k])};
export const putVoice=async(k,b)=>{await act('readwrite',s=>s.put(b,k));voice[k]=URL.createObjectURL(b)};
export const dropVoice=async k=>{await act('readwrite',s=>s.delete(k));delete voice[k]};
