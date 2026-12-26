import{voice}from'./store.js';
let turn=0,cur=null,busy=null,free=()=>{},dumb=false;
export const hush=()=>{turn++;busy=null;free();if(cur){cur.pause();cur=null}if(window.speechSynthesis)speechSynthesis.cancel()};
const wait=ms=>new Promise(r=>setTimeout(r,ms));
// Waits until what is being said is finished, so that a game does not cut off its own voice. The time a sentence takes differs a lot between phones, so do not guess it with a timer. Never longer than `most`, in case a phone does not report the end, and not at all on a phone without a voice.
export const spoken=async(most=16e3)=>{const end=performance.now()+most;while(busy&&!dumb){const left=end-performance.now();if(left<=0)return;await Promise.race([busy,wait(left)])}};
// An iPhone plays a sound file outside a tap only from a player that has been started by a tap before. So there is one player for all files, and the first tap starts it with a silent sound.
const player=typeof Audio==='undefined'?null:new Audio(),NONE='data:audio/wav;base64,UklGRiYAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQIAAACAgA==';
if(player){const TAPS=['touchend','click'],unlock=()=>{if(cur)return;player.onended=player.onpause=player.onerror=null;player.src=NONE;player.play().then(()=>TAPS.forEach(t=>removeEventListener(t,unlock,true))).catch(()=>{})};TAPS.forEach(t=>addEventListener(t,unlock,true))}
// The end of the sound before can be reported late, when the next one is already playing; that is not a pause of the next one.
const file=(src,end,bad)=>{const a=cur=player;a.onended=end;a.onpause=()=>{if(a.paused)end()};a.onerror=bad;a.src=src;a.play().catch(bad)};
// One letter sound: the grown-up's recording if there is one, else the built-in sound.
const phon=c=>new Promise(ok=>{file(voice[c]||`sounds/${c}.mp3`,ok,ok);setTimeout(ok,4000)});
const word=(t,L='en',at)=>new Promise(ok=>{const s=window.speechSynthesis;if(!s||!window.SpeechSynthesisUtterance)return ok(false);
const t0=turn,u=new SpeechSynthesisUtterance(t),v=s.getVoices(),b=L==='id'?v.find(x=>/^(id|in)\b/i.test(x.lang)):L==='jv'?v.find(x=>/^(jv|jw)\b/i.test(x.lang)):L==='ar'?v.find(x=>/^ar/i.test(x.lang)):v.find(x=>/en[-_](GB|MY)/i.test(x.lang))||v.find(x=>/^en/i.test(x.lang));let on=false;if(L==='ar'&&v.length&&!b)return ok(false);
if(b)u.voice=b;u.lang=b?b.lang:L==='id'?'id-ID':L==='ar'?'ar-SA':'en-GB';u.rate=L==='id'?.9:L==='ar'?.7:.75;u.onstart=()=>{on=true;dumb=false;if(at)follow(t,u,at)};u.onend=()=>ok(true);u.onerror=()=>ok(on);word.u=u;s.speak(u);setTimeout(()=>{if(!on){if(t0===turn)dumb=true;ok(false)}},2500);let more=10;const late=()=>on&&t0===turn&&s.speaking&&more--?setTimeout(late,1000):ok(on);setTimeout(late,Math.max(7000,t.length*140))});
// Say which word is being read. Some phones report it; on the others the time is worked out from the word lengths.
const follow=(t,u,at)=>{const ws=t.split(' '),me=turn;let real=false,ms=0;const pos=c=>t.slice(0,c).split(' ').length-1;u.onboundary=e=>{if(e.name&&e.name!=='word')return;real=true;if(me===turn)at(pos(e.charIndex))};
ws.forEach((w,i)=>{setTimeout(()=>{if(!real&&me===turn)at(i)},ms);ms+=(150+w.length*68+(/[.!?,]"?$/.test(w)?330:0))/.75*.82});setTimeout(()=>{if(me===turn)at(-1)},ms+400)};
export const tell=(t,at)=>{hush();intro='';return word(t,'en',at)};
// A text with Arabic in it is spoken in turns: the Arabic parts by the Arabic voice, the rest by the other voice.
// Javanese words stand between two invisible marks. A Javanese voice reads them when the phone has one; otherwise the Indonesian voice gets a spelling that comes close.
const JV=/(\u2063[^\u2064]*\u2064)/;
export const near=x=>x.toLowerCase().replace(/dh/g,'d').replace(/th/g,'t').replace(/[éè]/g,'e').replace(/[a-z]+/g,w=>w==='ora'||w.length<2||!/a$/.test(w)?w:w.slice(0,-1).replace(/a((?:ng|ny|m|n)?[^aeiou]|ng|ny)$/,'o$1')+'o');
const jparts=x=>x.replace(/^id:/,'').split(JV).map(s=>s[0]==='\u2063'?s.slice(0,-1):s.trim().replace(/^[=.,?!… ×→]+/,'')).filter(s=>/[\p{L}\p{N}]/u.test(s));
const jword=s=>{const v=window.speechSynthesis&&speechSynthesis.getVoices().find(x=>/^(jv|jw)\b/i.test(x.lang));return v?word(s,'jv'):word(near(s),'id')};
const ARAB=/[\u0600-\u06ff]/,parts=x=>x.replace(/^id:/,'').replace(/ـ/g,'').split(/([\u0600-\u06ff]+(?:[ .،]+[\u0600-\u06ff]+)*)/).map(s=>s.trim().replace(/^[=.,?!… ]+/,'')).filter(s=>/[\p{L}\p{N}]/u.test(s));
// The Arabic voice comes with the game, because many phones have none: arab.mp3s holds all clips one after the other, arab.json says where each text is. Made by tools/arabic-voice.py.
let pack;const clips=()=>pack=pack||Promise.all([fetch('sounds/arab.json').then(r=>r.ok?r.json():Promise.reject()),fetch('sounds/arab.mp3s').then(r=>r.ok?r.blob():Promise.reject())]).catch(()=>{pack=null});
export const clipsOf=(t,at)=>{const l=t.split('.').map(x=>x.trim()).filter(Boolean),one=x=>at[x]?[x]:x.split(/ +/);const out=l.flatMap(one);return out.length&&out.every(x=>at[x])?out:null};
const clip=b=>new Promise(ok=>{const u=URL.createObjectURL(b),end=v=>()=>{clearTimeout(late);URL.revokeObjectURL(u);ok(v)},late=setTimeout(()=>end(false)(),12e3);file(u,end(true),end(false))});
const arab=async t=>{const me=turn,p=await clips(),l=p&&clipsOf(t,p[0]);if(me!==turn)return true;if(!l)return word(t,'ar');for(const x of l){const[from,n]=p[0][x];if(!await clip(p[1].slice(from,from+n,'audio/mpeg')))return me===turn?word(t,'ar'):true;if(me!==turn)return true;await wait(90)}return true};
export const arabicIn=x=>parts(x.replace(/\u2061[^\u2062]*\u2062/g,'')).filter(p=>ARAB.test(p));
// Play a list in order: '/a' is the sound of a letter, 'id:' text is spoken in Indonesian, anything else in English. Resolves false if the phone has no voice.
// A spoken instruction waits here and is said before the next thing that is played.
let intro='';
export const first=t=>{intro=t},flush=()=>{if(intro)play()};
// Text between U+2061 and U+2062 is a prayer in Arabic. It is shown, but the computer voice never reads it.
export const play=(...list)=>{hush();const me=busy=new Promise(ok=>{free=ok});return read(list).finally(()=>{if(busy===me){busy=null;free()}})};
const read=async list=>{if(intro){list=[intro,...list];intro=''}const t=turn;let ok=true;for(const x0 of list){if(t!==turn)return true;const x=x0.replace(/\u2061[^\u2062]*\u2062/g,'').replace(/ {2,}/g,' ');if(!x.replace(/^id:/,'').trim())continue;if(x[0]==='~')await tones(x.slice(1),()=>t===turn);else if(x[0]==='/')await phon(x.slice(1));else if(JV.test(x)){for(const p of jparts(x)){if(t!==turn)return true;ok=await(p[0]==='\u2063'?jword(p.slice(1)):word(p,'id'))&&ok}}else if(ARAB.test(x)){for(const p of parts(x)){if(t!==turn)return true;ok=await(ARAB.test(p)?arab(p):word(p,x.startsWith('id:')?'id':'en'))&&ok}}else ok=await(x.startsWith('id:')?word(x.slice(3),'id'):word(x))&&ok;await wait(120)}return ok};
// '~262*2 0 330@.1': notes one after the other. The number is the pitch (0 is silence), *n the length and @n how loud.
const tones=async(s,on)=>{for(const x of s.split(' ')){const[,f,l,v]=x.match(/^(\d+)(?:\*([\d.]+))?(?:@([\d.]+))?$/),d=.26*(+l||1);if(!on())return;if(+f)note(+f,d,+v||.2);await wait(d*1000)}};
const note=(f,d,v)=>{try{ac=ac||new(window.AudioContext||window.webkitAudioContext)();ac.resume();const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime;o.type='triangle';o.frequency.value=f;g.gain.setValueAtTime(.001,t);g.gain.linearRampToValueAtTime(v,t+.02);g.gain.exponentialRampToValueAtTime(.001,t+d*.92);o.connect(g).connect(ac.destination);o.start(t);o.stop(t+d)}catch(e){}};
let ac;export const beep=(...f)=>{try{ac=ac||new(window.AudioContext||window.webkitAudioContext)();ac.resume();f.forEach((h,i)=>{const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime+i*.11;o.type='triangle';o.frequency.value=h;g.gain.setValueAtTime(.14,t);g.gain.exponentialRampToValueAtTime(.001,t+.2);o.connect(g).connect(ac.destination);o.start(t);o.stop(t+.22)})}catch(e){}};
