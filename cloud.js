// Family accounts. The parent signs in with Google on their own phone; each child's phone joins with a one-time code.
// The parent writes name, limits, extra time and unlocks. The child's phone writes stars, hearts, time and results.
import*as CF from'./config.js';
const{CONFIG,GOOGLE_ID}=CF;
import*as D from'./store.js';
import{joinLoot}from'./loot.js';
import{joinOwn,joinLog}from'./effort.js';
import{joinWeak}from'./revise.js';
const{S}=D,ROLE='tiger-cub-links';
let A,F,auth,db;
export let role='local';
export const links=()=>{try{return JSON.parse(localStorage.getItem(ROLE))||[]}catch(e){return[]}};
const setLinks=l=>localStorage.setItem(ROLE,JSON.stringify(l));
const ref=(...p)=>F.doc(db,...p),col=(...p)=>F.collection(db,...p);
const MINE=['name','fur','extra','open','gift','voiceAt','lookAt'],THEIRS=['stars','hearts','at','best','miss','days','wore','seen','plan','loot','own','log','redo','on','pace','look','want','medal','weak','ver','hp'];
const pick=(o,ks)=>Object.fromEntries(ks.filter(k=>o[k]!==undefined).map(k=>[k,o[k]]));
export const boot=async()=>{if(!CONFIG)return role='local';
const[a,b,c]=await Promise.all([import('./vendor/firebase-app.js'),import('./vendor/firebase-auth.js'),import('./vendor/firebase-firestore-lite.js')]);A=b;F=c;
const{emulator,...cfg}=CONFIG,app=a.initializeApp(cfg);auth=A.getAuth(app);db=F.getFirestore(app);
if(emulator){A.connectAuthEmulator(auth,'http://localhost:9099',{disableWarnings:true});F.connectFirestoreEmulator(db,'localhost',8080)}
await Promise.all([auth.authStateReady(),askModel()]);await back();return setRole()};
// What kind of phone or computer this is, for the list of phones on the grown-ups page. Chrome on Android tells the model; an iPhone only says that it is an iPhone.
const kind=()=>{const u=navigator.userAgent;return/iPad/.test(u)||/Mac/.test(u)&&navigator.maxTouchPoints>1&&!/iPhone|iPod/.test(u)?'iPad':/iPhone|iPod/.test(u)?'iPhone':/Android/.test(u)?'Android':/CrOS/.test(u)?'Chromebook':/Windows/.test(u)?'Windows':/Mac/.test(u)?'Mac':/Linux/.test(u)?'Linux':''};
let model=kind();const askModel=async()=>{try{const m=(await navigator.userAgentData.getHighEntropyValues(['model'])).model;if(m)model=`${model} ${m}`.trim().slice(0,40)}catch(e){}};
const setRole=()=>{const u=auth.currentUser;role=!u?'none':u.isAnonymous?(links().length?'child':'none'):'parent';return role};
export const email=()=>auth.currentUser&&auth.currentUser.email||'';
// ---- Parent ----
// An iPhone loses the Firebase pop-up window, above all in an app on the home screen. There the whole page goes to Google and comes back with a key in the address.
// The address of the game must be listed under "Authorized redirect URIs" of the web client in the Google Cloud console.
const STATE='kapten-google',apple=()=>/iPhone|iPad|iPod/.test(navigator.userAgent)||/Mac/.test(navigator.userAgent)&&navigator.maxTouchPoints>1;
export let failed='';
const leaveFor=()=>{const state=[...crypto.getRandomValues(new Uint8Array(16))].map(x=>x.toString(16).padStart(2,'0')).join('');localStorage.setItem(STATE,state);
location.assign('https://accounts.google.com/o/oauth2/v2/auth?'+new URLSearchParams({client_id:GOOGLE_ID,redirect_uri:location.origin+location.pathname.replace(/index\.html$/,''),response_type:'token',scope:'openid email profile',prompt:'select_account',state}));return new Promise(()=>{})};
const back=async()=>{const h=new URLSearchParams(location.hash.slice(1));if(!h.has('state'))return;history.replaceState(null,'',location.pathname);const want=localStorage.getItem(STATE);localStorage.removeItem(STATE);
if(h.get('error')==='access_denied'){failed=D.g('Halaman masuk ditutup.','Sign-in was closed.');return}
if(!want||h.get('state')!==want||!h.get('access_token')){failed=D.g('Belum bisa masuk. Coba lagi.','Sign-in did not work. Please try again.');return}
try{await A.signInWithCredential(auth,A.GoogleAuthProvider.credential(null,h.get('access_token')))}catch(e){failed=D.g('Belum bisa masuk. Periksa internet, lalu coba lagi.','Sign-in did not work. Check the internet and try again.')}};
export const google=async()=>{if(GOOGLE_ID&&apple())return leaveFor();if(auth.currentUser)await A.signOut(auth);await A.signInWithPopup(auth,new A.GoogleAuthProvider());return setRole()};
// Signing out also forgets the passcode of this phone.
export const leave=async()=>{await A.signOut(auth);localStorage.removeItem('kapten-parent-pin');sessionStorage.removeItem('kapten-seen');D.reset();return setRole()};
const me=()=>auth.currentUser.uid;
// The family on this page: the parent's own, or the one they joined. `team` is false until the new firestore.rules are published.
let home='';export let team=true;export let parents=[];
// Where this account stands with the main admin: 'ok', 'tell' (the note was not accepted yet), 'wait' (not let in yet) or 'stop'.
// `chief` is the main admin. `guard` is false until the new firestore.rules are published; the game then works as before.
export let state='ok',chief=false,guard=false;
const standing=async()=>{state='ok';chief=false;guard=false;let a;try{a=await F.getDoc(ref('access',me()))}catch(e){if(!gone(e))throw e;return}
guard=true;const[c,p]=await Promise.all([F.getDoc(ref('admins',me())),F.getDoc(ref('people',me()))]);chief=c.exists();const told=p.exists()&&p.data().told;if(!chief&&!told){state='tell';return}
await agree(told||Date.now());if(a.exists()&&!a.data().ok)state='stop'};
export const agree=(told=Date.now())=>F.setDoc(ref('people',me()),{email:email(),at:Date.now(),told});
export const myId=()=>me();
// For together.js: is this a test on a computer?
export const local=()=>!!(CONFIG&&CONFIG.emulator);
// The family of this phone, for a parent and for a child.
export const famId=()=>role==='parent'?fam():role==='child'?(links()[0]||{}).f||'':'';
export const mine=()=>fam()===me();
const fam=()=>home||me();
const findHome=async()=>{home='';team=true;let h;try{h=await F.getDoc(ref('homes',me()))}catch(e){if(!gone(e))throw e;team=false;return}
if(!h.exists())return;const f=h.data().fam;try{if((await F.getDoc(ref('families',f,'parents',me()))).exists())home=f;else throw{code:'permission-denied'}}catch(e){if(!gone(e))throw e;await F.deleteDoc(ref('homes',me()))}};
export const inviteCode=()=>oneCode({kid:'',parent:true});
// Returns 'ok', 'wrong' or 'own'. The parent's own list of children stays saved and comes back after leaving.
export const joinFamily=async code=>{const d=await F.getDoc(ref('codes',code));if(!d.exists()||!d.data().parent||d.data().exp.toMillis()<Date.now())return'wrong';const f=d.data().fam;if(f===me())return'own';
await F.setDoc(ref('families',f,'parents',me()),{email:auth.currentUser.email,code,at:F.serverTimestamp()});await F.setDoc(ref('homes',me()),{fam:f});await F.deleteDoc(ref('codes',code)).catch(()=>{});return'ok'};
export const leaveFamily=async()=>{const f=home;await F.deleteDoc(ref('homes',me()));if(f)await F.deleteDoc(ref('families',f,'parents',me()));home=''};
export const removeParent=id=>F.deleteDoc(ref('families',me(),'parents',id));
export const loadFamily=async()=>{await standing();if(state==='ok'){await findHome();if(guard)try{await F.getDoc(ref('families',fam()))}catch(e){if(!gone(e))throw e;state=home?'stop':'wait'}}
if(state!=='ok'){S.kids.splice(0);return}const f=fam(),[top,kids,prog,ln]=await Promise.all([F.getDoc(ref('families',f)),F.getDocs(col('families',f,'kids')),F.getDocs(col('families',f,'progress')),F.getDocs(col('families',f,'links'))]);
parents=team?(await F.getDocs(col('families',f,'parents'))).docs.map(d=>({id:d.id,email:d.data().email})):[];
if(top.exists()){Object.assign(S.set,top.data().set);D.capSet()}else await F.setDoc(ref('families',f),{set:S.set});
const pr=Object.fromEntries(prog.docs.map(d=>[d.id,d.data()]));
S.kids.splice(0,S.kids.length,...listOf(kids,pr,ln));phones=phonesOf(pr,ln)};
// The children's phones of this family, the one used last first: {id, links, kids: [ids], m: model or '', at: last use or 0, since: connected}.
// A link is named {account of the phone}_{child}. What a phone tells about itself is in the child's progress, hp = {account: {m, at}}. A phone with a release from before this list tells nothing.
export let phones=[];
const phonesOf=(pr,ln)=>{const o={};for(const d of ln.docs){const{kid,at}=d.data(),id=d.id.slice(0,-kid.length-1),h=((pr[kid]||{}).hp||{})[id]||{},p=o[id]=o[id]||{id,links:[],kids:[],m:'',at:0,since:0};p.links.push(d.id);p.kids.push(kid);p.since=Math.max(p.since,at&&at.toMillis?at.toMillis():0);if(+h.at>p.at){p.at=+h.at;p.m=String(h.m||'')}}
return Object.values(o).sort((a,b)=>b.at-a.at||b.since-a.since)};
export const dropPhone=async p=>{await Promise.all(p.links.map(l=>F.deleteDoc(ref('families',fam(),'links',l))));phones=phones.filter(x=>x!==p);for(const k of S.kids)if(p.kids.includes(k.id))k.phones--};
const listOf=(kids,pr,ln)=>kids.docs.map(d=>D.ownLook({...D.newKid('',0),...pr[d.id],...pick(d.data(),MINE),id:d.id,born:d.data().born||0,phones:ln.docs.filter(l=>l.data().kid===d.id).length})).sort((a,b)=>a.born-b.born);
// ---- Main admin ----
// All accounts: {waiting, fams, stopped}. A family is {id, email, ok, parents, kids}.
export const everyone=async()=>{const[pp,ac,fs]=await Promise.all(['people','access','families'].map(n=>F.getDocs(col(n)))),P=Object.fromEntries(pp.docs.map(d=>[d.id,d.data()])),K=Object.fromEntries(ac.docs.map(d=>[d.id,d.data().ok])),joined=new Set;
const fams=await Promise.all(fs.docs.map(async d=>{const f=d.id,[ks,pr,ps,ln]=await Promise.all(['kids','progress','parents','links'].map(n=>F.getDocs(col('families',f,n))));for(const p of ps.docs)joined.add(p.id);
return{id:f,me:f===me(),email:(P[f]||{}).email||'',ok:K[f]!==false,parents:ps.docs.map(p=>({id:p.id,email:p.data().email,ok:K[p.id]!==false})),kids:listOf(ks,Object.fromEntries(pr.docs.map(x=>[x.id,x.data()])),ln)}}));
const rest=pp.docs.filter(d=>d.id!==me()&&!joined.has(d.id)&&!fams.some(f=>f.id===d.id)).map(d=>({id:d.id,email:d.data().email,ok:K[d.id]}));
// A parent who shares another family and has no children of their own is listed only there.
return{fams:fams.filter(f=>f.me||f.kids.length||!joined.has(f.id)).sort((a,b)=>b.me-a.me||a.email.localeCompare(b.email)),waiting:rest.filter(x=>x.ok===undefined),started:rest.filter(x=>x.ok===true),stopped:rest.filter(x=>x.ok===false)}};
export const letIn=(id,ok)=>F.setDoc(ref('access',id),{ok,at:Date.now()});
export const saveOpen=(f,k)=>F.updateDoc(ref('families',f,'kids',k.id),{open:k.open});
export const saveKid=k=>F.setDoc(ref('families',fam(),'kids',k.id),{...pick(k,MINE),set:S.set,born:k.born||(k.born=Date.now())});
export const saveSet=async()=>{await F.setDoc(ref('families',fam()),{set:S.set});await Promise.all(S.kids.map(saveKid))};
export const unlink=async id=>{const f=fam(),ln=await F.getDocs(col('families',f,'links'));await Promise.all(ln.docs.filter(l=>l.data().kid===id).map(l=>F.deleteDoc(l.ref)))};
export const removeKid=async id=>{const f=fam(),v=await F.getDocs(col('families',f,'kids',id,'voice'));await unlink(id);await Promise.all(v.docs.map(d=>F.deleteDoc(d.ref)));await F.deleteDoc(ref('families',f,'progress',id));await F.deleteDoc(ref('families',f,'kids',id))};
const oneCode=async more=>{for(let i=0;;i++){const c=String(crypto.getRandomValues(new Uint32Array(1))[0]%1e8).padStart(8,'0');try{await F.setDoc(ref('codes',c),{fam:fam(),...more,exp:F.Timestamp.fromMillis(Date.now()+15*6e4)});return c}catch(e){if(i>2)throw e}}};
export const newCode=kid=>oneCode({kid});
const b64=b=>new Promise((ok,no)=>{const r=new FileReader;r.onload=()=>ok(r.result);r.onerror=no;r.readAsDataURL(b)});
export const sendVoice=async(c,blob,kids=S.kids)=>{const data=blob&&await b64(blob);await Promise.all(kids.map(async k=>{const r=ref('families',fam(),'kids',k.id,'voice',c);await(data?F.setDoc(r,{data}):F.deleteDoc(r));k.voiceAt=Date.now();await saveKid(k)}))};
export const sendAllVoices=async k=>{for(const[c,b]of await D.allVoices())await sendVoice(c,b,[k])};
// ---- Child's phone ----
export const join=async code=>{if(!auth.currentUser||!auth.currentUser.isAnonymous){if(auth.currentUser)await A.signOut(auth);await A.signInAnonymously(auth)}
const d=await F.getDoc(ref('codes',code));if(!d.exists()||d.data().parent||d.data().exp.toMillis()<Date.now())return false;const{fam,kid}=d.data();
await F.setDoc(ref('families',fam,'links',me()+'_'+kid),{kid,code,at:F.serverTimestamp()});
const l=links().filter(x=>x.k!==kid);if(!l.length)D.reset();setLinks([...l,{f:fam,k:kid}]);await pull();setRole();return true};
const max=(a={},b={})=>{const o={...a};for(const k in b)o[k]=Math.max(o[k]||0,b[k]);return o};
// Two phones of one child: each phone's own newest note.
const joinHp=(a={},b={})=>{const o={...a};for(const k in b)if(!o[k]||b[k].at>o[k].at)o[k]=b[k];return o};
const gone=e=>e&&e.code==='permission-denied';
let voices=null;
export const pull=async()=>{for(const{f,k}of links()){try{const[a,p]=await Promise.all([F.getDoc(ref('families',f,'kids',k)),F.getDoc(ref('families',f,'progress',k))]);if(!a.exists())throw{code:'permission-denied'};
let kid=S.kids.find(x=>x.id===k),fresh=!kid;if(fresh){kid=D.newKid('',0);kid.id=k;S.kids.push(kid)}
const r=p.exists()?p.data():{},was=kid.voiceGot||0;if(fresh)Object.assign(kid,pick(r,THEIRS));else{kid.stars=Math.max(kid.stars,r.stars||0);if(r.look&&r.look.at>((kid.look||{}).at||0))kid.look=r.look;if(r.loot)kid.loot=joinLoot(kid.loot,r.loot);kid.own=joinOwn(kid.own,r.own);kid.log=joinLog(kid.log,r.log);kid.weak=joinWeak(kid.weak,r.weak);kid.hp=joinHp(kid.hp,r.hp);if(!kid.weak)delete kid.weak;for(const m of['best','miss','days','medal'])kid[m]=max(kid[m],r[m])}
Object.assign(kid,pick(a.data(),MINE));D.ownLook(kid);Object.assign(S.set,a.data().set);D.capSet();if((kid.gift||0)>(kid.seen||0)){kid.seen=kid.gift;D.fillHearts(kid)}
if((kid.voiceAt||0)>was&&!voices){voices=F.getDocs(col('families',f,'kids',k,'voice')).then(async q=>{const got={};for(const d of q.docs)got[d.id]=await(await fetch(d.data().data)).blob();await D.setVoices(got);kid.voiceGot=kid.voiceAt;D.save()}).catch(()=>{}).finally(()=>{voices=null})}
}catch(e){if(gone(e)){
// The main admin stopped this family: the phone still has its link. The game pauses and keeps everything, so that it can go on later.
let held=false;try{held=(await F.getDoc(ref('families',f,'links',me()+'_'+k))).exists()}catch(x){if(!gone(x)){D.save();return false}}
if(held){const kid=S.kids.find(x=>x.id===k);if(kid)kid.open={...kid.open,pause:true};continue}
setLinks(links().filter(x=>x.k!==k));const i=S.kids.findIndex(x=>x.id===k);if(i>=0)S.kids.splice(i,1)}else{D.save();return false}}}
D.save();setRole();return true};
// The child whose page is open, given by app.js: `on` tells the grown-ups who is playing now.
// The release this phone runs, for the grown-ups page. 0 when it is not known.
export let ver=0;export const release=v=>{ver=isFinite(v)?v:0};
let now='';export const playing=id=>{now=id};
export const push=async()=>{for(const{f,k}of links()){const kid=S.kids.find(x=>x.id===k);if(!kid)continue;if(k===now&&!document.hidden)kid.on=Date.now();if(ver)kid.ver=ver;kid.hp={...kid.hp,[me()]:{m:model,at:Date.now()}};await F.setDoc(ref('families',f,'progress',k),pick(kid,THEIRS)).catch(()=>{})}};
export const sync=async()=>{if(role!=='child')return true;const ok=await pull();if(ok)await push();return ok};
