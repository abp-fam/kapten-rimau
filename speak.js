// Speaking: listen to the child and decide if the words were said.
// Checking uses the browser's speech recognition; Chrome sends that sound to Google. With S.set.local on, nothing leaves the phone:
// the child records, then hears the right words and their own voice.
import{NUM}from'./lessons.js';
import{S}from'./store.js';
const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
let broken=false,end=null;
export const checks=()=>!!SR&&!broken&&!S.set.local;
export const quiet=()=>{if(end)end()};
// Words that sound the same, or that recognisers often write for a young child's word.
const SAME={to:'two',too:'two',for:'four',won:'one',ate:'eight',read:'red',blew:'blue',son:'sun',aunt:'ant',kat:'cat',sicks:'six',tin:'ten',eye:'i',sea:'see',grey:'gray',wring:'ring',wan:'van',colour:'color',hallo:'hello',its:'it is',whats:'what is',im:'i am',dont:'do not'};
const words=t=>t.toLowerCase().replace(/[’']/g,'').replace(/-/g,' ').replace(/\d+/g,n=>NUM[+n]||n).replace(/[^a-z ]/g,' ').split(' ').filter(Boolean).flatMap(w=>(SAME[w]||w).split(' '));
const far=(a,b)=>{let r=Array.from({length:b.length+1},(_,i)=>i);for(let i=1;i<=a.length;i++){const n=[i];for(let j=1;j<=b.length;j++)n[j]=Math.min(r[j]+1,n[j-1]+1,r[j-1]+(a[i-1]!==b[j-1]));r=n}return r[b.length]};
const like=(a,b)=>a===b||a===b+'s'||a+'s'===b||b.length>4&&far(a,b)<=(b.length>6?2:1);
const SMALL=['a','an','the','is','it','i','my','am'];
// Which words of the target were heard. Small words may be missed, because recognisers drop them; every main word must be there.
export const match=(target,heard)=>{const want=target.split(' ').map(w=>words(w).join(' '));let best={ok:false,hit:want.map(()=>false),n:-1};
for(const h of heard){const got=words(h),hit=want.map(w=>w.split(' ').every(x=>got.some(g=>like(g,x))||got.join('')===x)),n=hit.filter(Boolean).length;
const ok=want.every((w,i)=>hit[i]||SMALL.includes(w));if(ok&&!best.ok||ok===best.ok&&n>best.n)best={ok,hit,n}}return best};
// Resolves with {heard:[…]} or {error}. 'off' means the microphone is not allowed, 'none' means nothing was heard, 'gone' means checking does not work here.
export const listen=()=>new Promise(done=>{const r=new SR(),heard=[];let err='',over=false;const fin=o=>{if(over)return;over=true;clearTimeout(t1);clearTimeout(t2);end=null;done(o)};
const t1=setTimeout(()=>{try{r.stop()}catch(e){}},8000),t2=setTimeout(()=>{fin(heard.length?{heard}:{error:'none'});try{r.abort()}catch(e){}},12000);
end=()=>{fin({error:'left'});try{r.abort()}catch(e){}};
r.lang='en-GB';r.maxAlternatives=6;r.interimResults=false;r.continuous=false;
r.onresult=e=>{for(const x of e.results)for(const a of x)heard.push(a.transcript);fin({heard})};
r.onerror=e=>{err=e.error};
r.onend=()=>{if(heard.length)return fin({heard});if(/^(network|service-not-allowed|language-not-supported)$/.test(err)){broken=err!=='network';return fin({error:'gone'})}fin({error:/not-allowed|audio-capture/.test(err)?'off':'none'})};
try{r.start()}catch(e){fin({error:'gone'})}});
// Record up to 4 seconds on the phone. Resolves with {url} or {error}. Call the function passed to `ready` to finish early.
export const record=ready=>new Promise(async done=>{let st,left=false;end=()=>{left=true;if(st)st.getTracks().forEach(t=>t.stop());end=null;done({error:'left'})};
try{st=await navigator.mediaDevices.getUserMedia({audio:true});if(left)return st.getTracks().forEach(t=>t.stop());
const parts=[],m=new MediaRecorder(st),stop=()=>{if(m.state!=='inactive')m.stop()},t=setTimeout(stop,4000);m.ondataavailable=e=>parts.push(e.data);
m.onstop=()=>{clearTimeout(t);st.getTracks().forEach(x=>x.stop());if(left)return;end=null;done({url:URL.createObjectURL(new Blob(parts,{type:m.mimeType}))})};m.start();ready(stop)}catch(e){if(!left){end=null;done({error:'off'})}}});
