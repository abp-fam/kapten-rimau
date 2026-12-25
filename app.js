import{P,svg,star,spk,heart,ear,cub,captain,whole}from'./art.js';
import{WORD,NUM,FOOD,CATS as TOPICS,MATHS,INDO,TECH,CIVIC,ARTS,ARAB,JAWA,FIKIH,PAI,SUBS,STROKES,GROUPS,MATHGROUPS}from'./lessons.js';
import{BAND}from'./bands.js';
import'./upper.js';
import'./methods.js';
import{guide as U,MATH,mname,lang,words,round,PACKS,speakEn,PAIR}from'./quiz.js';
import{HOW}from'./how.js';
import*as Board1 from'./games.js';
import*as Board2 from'./play.js';
import*as Board3 from'./lab.js';
import*as Board4 from'./teach.js';
import*as Board5 from'./boards5.js';
import*as Board6 from'./boards6.js';
import*as Board7 from'./boards7.js';
import{bundle}from'./boards8.js';
import{column}from'./boards9.js';
import*as Board10 from'./boards10.js';
import*as Board11 from'./boards11.js';
import{breakTime,moveBreak,finished}from'./moves.js';
import{ISLES,isNew,wearOf,chests,toChest,boat,boatNo,BOATS,PER,levelsDone,cupOf,purse,wishOf,keepAvatar}from'./loot.js';
import{openChest,treasures,island,sea,arrive,isleName,boatGoal,confetti,fanfare,newCup,smallChest,wonHeart,wishBar}from'./isle.js';
import{shop as starShop}from'./shop.js';
import{shown,seen,nowSubs,nextChange,free}from'./turn.js';
import{duo}from'./duo.js';
import{steady,easyTap}from'./steady.js';
import*as Cloud from'./cloud.js';
import*as Fam from'./together.js';
import*as D from'./store.js';
import{play,hush,beep,first,flush}from'./sound.js';
import{signOf,em}from'./signs.js';
import{judge,waiting,GOOD}from'./effort.js';
import{mistake,settle,holes,due,convert,leaky,base,REST}from'./revise.js';
import{earlyOf,past,earlyDone,basicOpen}from'./early.js';
import{mean,aloud}from'./mean.js';
import{topicName,groupName,levelName}from'./names.js';
import{MEAN}from'./arab.js';
import{checks,listen,record,match,quiet}from'./speak.js';
import{mayLook,ownPage}from'./look.js';
import{admin,setup,gate,parentHome,gamesHome}from'./admin.js';
const Board={...Board1,...Board2,...Board3,...Board5,...Board6,...Board7,...Board10,...Board11,bundle,column,teach:Board4.teach};
D.kidPhone.is=()=>Cloud.role==='child';
const{S,save}=D,app=document.getElementById('app');
export const $=q=>app.querySelector(q),$$=q=>[...app.querySelectorAll(q)];
export const esc=s=>String(s).replace(/[&<>"']/g,c=>`&#${c.charCodeAt(0)};`);
// Arabic text gets its own letters and size, and reads from right to left.
export const AR=/[\u0600-\u06ff]+(?:[ .،]+[\u0600-\u06ff]+)*\.?/g,arabic=h=>h.replace(/>[^<]*[\u0600-\u06ff][^<]*/g,s=>s.replace(AR,x=>`<bdi class="ar" lang="ar">${x}</bdi>`)),long=x=>String(x).replace(/[\u064b-\u0652\u0670\u0640]/g,'').length;
export const draw=h=>{document.body.classList.remove('grown');app.innerHTML=/[\u0600-\u06ff]/.test(h)?arabic(h):h;window.scrollTo(0,0)};
export const say2=n=>n==='yoyo'?'yo-yo':n;
const mix=a=>{a=[...a];for(let i=a.length;i-->1;){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const mmss=ms=>{const s=Math.ceil(ms/1000);return`${s/60|0}:${String(s%60).padStart(2,'0')}`};
const PEN='<path d="M20 80l6-22L70 14l16 16-44 44z" fill="#ffc93c"/><path d="M78 22l8 8-44 44-8-8z" fill="#e09a12"/><path d="M20 80l6-22 16 16z" fill="#f8e2c4"/><path d="M20 80l2.500-9 6.500 6.500z"/><path d="M64 20l6-6 16 16-6 6z" fill="#e8452c"/><path d="M16 92h62" stroke="#2f9be0" stroke-width="5" stroke-linecap="round" stroke-dasharray="1 10"/>';
const MIC='<rect x="34" y="8" width="32" height="52" rx="16" fill="#e8452c"/><path d="M42 24h16M42 36h16" stroke="#fff" stroke-width="4" stroke-linecap="round"/><path d="M22 46c0 38 56 38 56 0M50 75v15M34 92h32" fill="none" stroke="#16302b" stroke-width="7" stroke-linecap="round"/>';
const pic=p=>p==='EAR'?ear:p==='TIGER'?cub(0,0):svg(p==='MIC'?MIC:p==='PEN'?PEN:P[p]);
const BACK='<svg viewBox="0 0 24 24"><path d="M15 4l-8 8 8 8" fill="none" stroke="#16302b" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg>';
let kid=null,G=null,run=0,busy=false,clock=null,mate=null,tab='eng';
// Maths levels come from quiz.js. Their names follow the maths language.
const quizCats=(l,sub)=>l.map(c=>build({...c,math:1,sub,name:D.ID()?c.id_name:c.name,note:''},MATH[c.id]));
const maths=()=>quizCats(MATHS,'math');
// The topics of one subject.
export const catsOf=sub=>sub==='math'?maths():sub==='indo'?quizCats(INDO,'indo'):sub==='info'?quizCats(TECH,'info'):sub==='pkn'?quizCats(CIVIC,'pkn'):sub==='seni'?quizCats(ARTS,'seni'):sub==='arab'?quizCats(ARAB,'arab'):sub==='jawa'?quizCats(JAWA,'jawa'):sub==='fikih'?quizCats(FIKIH,'fikih'):sub==='pai'?quizCats(PAI,'pai'):ENG.map(topicName);
export const allCats=()=>SUBS.flatMap(s=>catsOf(s.id));
export const subName=id=>{const s=SUBS.find(s=>s.id===id);return D.ID()?s.id_name:s.name};
// Every topic has 50 levels, then a hard and a super hard challenge. A topic's list in lessons.js, english.js or quiz.js holds its skills;
// here each skill is spread over several levels, so it comes back after other skills with new questions.
// Early (-1), for children of 4 and 5, is not part of them: see early.js. d is the difficulty (0 Basic, 1 Medium, 2 Hard), s the skill, r how often the skill has come before, k the name its result is saved under.
export const tierName=d=>D.g(['Awal','Dasar','Menengah','Sulit'],['Early','Basic','Medium','Hard'])[d+1];
const COUNT=50,built={};
const tierOf=(c,i)=>{const l=c.skills[i],b=BAND[c.id]?.[i];return b!==undefined?+b:l.d??(Array.isArray(l)&&/\|\d$/.test(l[0])?+l[0].slice(-1):+c.tiers[i])};
const build=(c,skills)=>{const o={...c,skills};if(built[c.id])return{...o,levels:built[c.id]};const N=skills.length,ord=(c.order||skills.map((_,i)=>i)).map(i=>[i,tierOf(o,i)]),out=[];
for(const d of[0,1,2]){const l=ord.filter(x=>x[1]===d).map(x=>x[0]),tierSlots=[];for(const s of l){const at=ord.findIndex(x=>x[0]===s),n=(COUNT/N|0)+(at<COUNT%N?1:0),j=l.indexOf(s);for(let r=0;r<n;r++)tierSlots.push({s,r,d,at:j+r*1.6,k:(skills[s].k||c.id+s)+(r?'.'+r:'')})}out.push(...tierSlots.sort((a,b)=>a.at-b.at||a.r-b.r));if(d===2)out.push({x:1,r:0,d,k:c.id+'_hard'},{x:2,r:0,d,k:c.id+'_super'});if(l.length||d===2)out.push({x:3,r:0,d,k:c.id+'_boss'+d})}
return{...o,levels:built[c.id]=out}};
let ENG=TOPICS.map(c=>build(c,c.gen?MATH[c.id]:c.levels));
export const tier=(c,i)=>c.levels[i].d;
export const key=(c,i)=>c.levels[i].k;
// A difficulty of a topic is passed when its boss has given up. undefined: the topic has nothing at this difficulty.
export const passed=(k,c,d)=>{const b=c.levels.find(l=>l.x===3&&l.d===d);return b?k.best[b.k]>0:undefined};
// A child who starts with Early moves on only with good results: a level counts when 80% is right alone.
export const little=k=>(k.open.from||0)<0;
export const inTier=(c,d)=>c.levels.map((_,i)=>i).filter(i=>c.levels[i].d===d);
// ---- Play time is counted for the grown-ups page, only while a child is in the game and the screen is on ----
setInterval(()=>{if(!kid||document.hidden||$('#cd'))return;D.tick(kid,1);if(mate)D.tick(mate,1)},1000);
const stop=()=>{first('');run++;busy=false;mate=null;app.classList.remove('duo');hush();clearInterval(clock);quiet()};
const stat=()=>`<div class="stat"><span aria-label="${D.hearts(kid)} ${U('hati','hearts')}">${Array.from({length:Math.max(S.set.hearts,kid.hearts)},(_,i)=>heart(i<kid.hearts)).join('')}</span><button id="purse" aria-label="${U('Toko bintang','Star shop')}: ${purse(kid)} ${U('bintang','stars')}">${star} ${purse(kid)} <i aria-hidden="true">🛒</i></button></div>`;
// ---- Who is playing ----
let ask=null;addEventListener('beforeinstallprompt',e=>{e.preventDefault();ask=e;const b=$('#inst');if(b)b.hidden=false});
export const who=()=>{stop();speakEn(false);kid=G=null;unfolded.clear();if(Cloud.role==='parent')return parentHome();if(Cloud.role==='none'||Cloud.role==='child'&&!S.kids.length)return setup();if(Cloud.role==='local'&&(!S.pin||!S.kids.length))return setup();
draw(`<h1>Kapten Rimau</h1><div class="big">${captain()}</div><h2>${em('👋',U('Siapa yang main?','Who is playing?'))}</h2>
${S.kids.map((k,i)=>`<button class="cat" id="k${i}" data-k="${i}">${cub(k.fur,wearOf(k))}<span><b>${esc(k.name)}</b></span>${star} ${purse(k)}</button>`).join('')}
<div class="row" style="margin-top:auto"><button class="sm" id="inst" ${ask?'':'hidden'}>${U('Pasang di HP ini','Install on this phone')}</button>${Cloud.role==='child'?'':`<button class="sm" id="adm">${U('Orang tua','Grown-ups')}</button>`}</div>`);
$$('[data-k]').forEach(b=>b.onclick=()=>{kid=S.kids[+b.dataset.k];beep(520);map()});
if($('#adm'))$('#adm').onclick=()=>gate(admin);// A second child on this phone: only a grown-up knows to hold the tiger, and it needs a new code.
if(Cloud.role==='child'){let t;const b=$('.big');b.onpointerdown=()=>{clearTimeout(t);t=setTimeout(()=>setup('join'),3e3)};b.onpointerup=b.onpointerleave=b.onpointercancel=()=>clearTimeout(t);b.oncontextmenu=e=>e.preventDefault()}$('#inst').onclick=async()=>{if(ask){ask.prompt();ask=null;$('#inst').hidden=true}}};
// ---- A wrong answer ----
// Small children tap on without looking. So a wrong answer stops the game for a moment: a big picture and a voice, and taps do nothing until it is gone.
const oops=lost=>{const o=document.createElement('div'),r=run;o.className='oops';o.setAttribute('role','status');o.innerHTML=`<div><div class="shake">${whole(kid.fur,wearOf(kid))}</div>${lost?`<div class="hbreak" aria-label="${U('Hatimu berkurang satu','You lost one heart')}"><i>${heart(true)}</i><b>−1</b></div><div class="left">${Array.from({length:Math.max(S.set.hearts,kid.hearts)},(_,i)=>heart(i<kid.hearts)).join('')}</div>`:''}<b class="ox">${U('Ups!','Oops!')}</b></div>`;
for(const e of['click','pointerdown','pointerup'])o.addEventListener(e,x=>{x.stopPropagation();x.preventDefault()});document.body.append(o);navigator.vibrate?.(200);
if(kid.hearts>0)setTimeout(()=>{if(r===run)play(uiLang()+U('Ups! Pelan-pelan. Lihat baik-baik, lalu coba lagi.','Oops! Slow down. Look carefully, then try again.'))},250);
setTimeout(()=>{o.remove()},lost?2600:1500)};
// ---- Hearts gone ----
const empty=()=>{stop();if(G)lost={kid,c:G.c,i:G.i,fix:G.fix&&G.redo};G=null;draw(`<h1>${U('Istirahat dulu','Time to rest')}</h1><div class="big rest">${cub(kid.fur,wearOf(kid))}<b>z</b><b>z</b><b>z</b></div><div class="left gone">${heart(false).repeat(S.set.hearts)}</div><p class="clock"><span class="mend">${heart(true)}</span> <span id="cd"></span></p><div class="row"><button class="go alt" id="out">${em('👍','OK')}</button></div>`);
const f=()=>{if(D.hearts(kid)>0)return filled();$('#cd').textContent=mmss(D.heartWait(kid))};$('#out').onclick=who;clock=setInterval(f,500);f();beep(330,262,196);play(uiLang()+U('Hatimu habis. Istirahat dulu, ya. Nanti hatimu kembali.','Your hearts are gone. Take a rest. They will come back.'))};
// A heart came back while the child was waiting.
const filled=()=>{stop();draw(`<h1>${U('Hatimu kembali!','You have a heart!')}</h1><div class="big happy win">${whole(kid.fur,wearOf(kid),1)}</div><p class="bigheart">${heart(true)}</p><div class="row"><button class="go" id="on">${em(lost&&lost.kid===kid?'🔁':'▶️',U('Coba lagi','Try again'))}</button></div>${confetti()}`);fanfare();play(uiLang()+U('Hatimu kembali! Ayo main lagi!','You have a heart! Let us play again!'));// The level that was lost starts again from its first question.
$('#on').onclick=()=>{const l=lost;l&&l.kid===kid?l.fix?start(l.c,l.i,l.fix,1):start(l.c,l.i,(kid.redo&&kid.redo[l.c.sub||'eng']||{}).n||1):map()}};
// The grown-up pressed Pause on their own phone.
const paused=()=>{stop();G=null;draw(`<h1>${U('Istirahat dulu','Time for a break')}</h1><div class="big">${cub(kid.fur,wearOf(kid))}</div><p id="pausedp">${U('Permainan sedang dijeda oleh orang tua.','A grown-up has paused the game.')}</p><div class="row"><button class="go alt" id="out">${em('👍','OK')}</button></div>`);$('#out').onclick=who;play(uiLang()+U('Istirahat dulu, ya. Permainan sedang dijeda.','Time for a break. The game is paused.'))};
const allowed=()=>{if(kid.open.pause){paused();return false}if(D.hearts(kid)<=0){empty();return false}return true};
// ---- Map ----
// The child picks English or maths; the game picks the topic, so that children do not only play what they like. It stays on a topic for
// RUN levels, then moves to the topic that has waited longest. A skill that got three stars skips its repeats for now, so nobody is held back.
// The grown-up sets where a child starts (open.from) and what the child may choose: free() in turn.js. A child who may choose the difficulty but not the topic picks it on the home page (k.want).
const RUN=3;
const isOpen=(c,i)=>{if(c.early)return i===0||kid.open.all||free(kid).hard&&!c.levels[i].r||past(kid,c.levels[i-1])||past(kid,c.levels[i]);if(!i&&!free(kid).hard&&!kid.open.all&&!kid.best[key(c,0)]&&!basicOpen(kid,c,catsOf(c.sub||'eng')))return false;const l=inTier(c,tier(c,i)),n=l.indexOf(i);const boss=tier(c,i)&&c.levels.find(x=>x.x===3&&x.d===tier(c,i)-1);return n===0&&(!boss||free(kid).hard||kid.best[boss.k]>0||(kid.open.from||0)>=tier(c,i))||kid.open.all||kid.best[key(c,i)]>0||n>0&&kid.best[key(c,l[n-1])]>0};
const subject=(k,sub)=>{k.plan=k.plan||{};return k.plan[sub]||(k.plan[sub]={c:'',n:0,at:0,last:{}})};
export const nextUp=(k,sub)=>{const p=subject(k,sub),all=catsOf(sub).filter(c=>seen(k,c)),early=all.map(earlyOf).filter(Boolean),b=k.best,from=k.open.from||0,want=free(k).hard&&!free(k).topic?k.want:undefined,again=waiting(k,sub,[...early,...all]),
// A child who starts with Early: the Early levels of a topic first, then its Basic levels.
cats=want===-1&&early.length?early:from<0&&want===undefined?all.flatMap(c=>earlyDone(k,c)?basicOpen(k,c,all)?[c]:[]:[earlyOf(c)]):all;if(again&&(want===undefined||tier(again.c,again.i)===want))return again;
// A skill with many mistakes comes back as a revision round, after every REST ordinary levels.
const fix=(p.r??REST)>=REST&&due(k,[...early,...all]).find(x=>want===undefined||tier(x.c,x.i)===want);if(fix)return{...revision(fix),sub};
const fit=l=>want===undefined?l.d>=from:l.d===want,ways=[(c,l)=>fit(l)&&!b[l.k]&&(!l.r||(b[l.k.replace(/\.(\d+)$/,(_,n)=>n>1?'.'+(n-1):'')]||0)<3),(c,l)=>fit(l)&&!b[l.k],...(want===undefined?[]:[(c,l)=>l.d===want&&b[l.k]<3,(c,l)=>l.d===want]),(c,l)=>!b[l.k],(c,l)=>b[l.k]<3,()=>true];
for(const ok of ways){const can=cats.map(c=>[c,c.levels.findIndex(l=>ok(c,l))]).filter(x=>x[1]>=0);if(!can.length)continue;const now=can.find(x=>x[0].id===p.c);if(now&&p.n<RUN)return{c:now[0],i:now[1],sub};
const rest=can.filter(x=>x!==now),pool=rest.length?rest:can,[c,i]=pool.reduce((x,y)=>(p.last[y[0].id]||0)<(p.last[x[0].id]||0)?y:x);return{c,i,sub}}};
// How a revision round starts. The number of rounds played so far changes the kind of questions.
const revision=x=>({c:x.c,i:x.i,redo:x.t+1,fix:1});
// Called when a level is finished: moves the plan on.
const planned=c=>{const p=subject(kid,c.sub||'eng');if(p.c!==c.id){p.c=c.id;p.n=0}p.n++;p.last[c.id]=++p.at};
const top0=()=>`<div class="top"><button class="ib" id="back" aria-label="${U('Ganti pemain','Change player')}">${BACK}</button>${mayLook()?`<button class="mebtn" id="me0" aria-label="${U('Ubah nama dan avatar','Change name and avatar')}: ${esc(kid.name)}"><span class="mepic">${cub(kid.fur,wearOf(kid))}</span><b>${esc(kid.name)}</b><i aria-hidden="true">✏️</i></button>`:`<h2 style="flex:1;text-align:left">${esc(kid.name)}</h2>${kid.open.pick?`<div style="width:64px">${cub(kid.fur,wearOf(kid))}</div>`:''}`}<button class="ib red" id="help" aria-label="${U('Dengar','Listen')}">${spk}</button></div>${stat()}`;
const icon=c=>c.sign?`<b class="sign" style="--n:${Math.max(1,[...c.sign].length)}">${c.sign}</b>`:pic(c.pic);
// English and Maths have many topics, so these stand in groups that open with a tap. A group with one topic shows the topic itself. What is open stays open until the game is closed or another child plays.
const unfolded=new Set,groupsOf=(sub,cats)=>(sub==='eng'?GROUPS.map(g=>[g,cats.filter(c=>c.group===g)]):sub==='math'?Object.entries(MATHGROUPS).map(([g,ids])=>[g,cats.filter(c=>ids.split(' ').includes(c.id.replace(/_.*/,'')))]):[]).filter(x=>x[1].length);
// Reading, words and "Kapten berkata" moved from Maths to Bahasa Indonesia. A level of theirs that waits to be repeated moves along, or Maths would wait for it for ever.
const moved=k=>{const z=k.redo&&k.redo.math;if(z&&INDO.some(c=>c.id===z.c)){delete k.redo.math;k.redo.indo=k.redo.indo||z;save()}};
const map=()=>{stop();moved(kid);if(!kid.weak)oldMisses();speakEn(false);G=null;keepAvatar(kid);if(!allowed())return;if(tab==='two')return twoPage();if(!kid.open.pick)return home();const at=nowSubs(kid),subs=at.length?at.map(id=>shown(kid).find(s=>s.id===id)):shown(kid);if(!subs.some(s=>s.id===tab))tab=subs[0].id;const ALL=catsOf(tab).filter(c=>seen(kid,c)),CATS=little(kid)&&!free(kid).hard?ALL.filter(c=>earlyOf(c)||basicOpen(kid,c,ALL)):ALL,part=c=>little(kid)&&!earlyDone(kid,c)?earlyOf(c):c,gs=groupsOf(tab,CATS);const item=c=>`<button class="cat" id="c${CATS.indexOf(c)}" data-c="${CATS.indexOf(c)}">${icon(c)}<span><b>${c.name}</b>${c.note}</span>${done(kid,part(c))}/${part(c).levels.length}</button>`;
draw(`${top0()}${chests(kid)?chestBtn():''}${fixBtn(subs.map(s=>s.id))}
<div class="tabs" role="group" aria-label="${U('Pilih pelajaran','Choose a subject')}">${[...subs.map(s=>[s.id,subName(s.id),`<b>${s.sign}</b>`])].map(([k,n,i])=>`<button id="tab-${k}" data-tab="${k}" aria-pressed="${k===tab}"><span aria-hidden="true">${i}</span>${n}</button>`).join('')}</div>
${gs.map(([id,l],n)=>l.length>1?`<section class="tgrp"><h2><button class="grpb" id="grp${n}" data-g="${id}" aria-expanded="${unfolded.has(tab+id)}" aria-controls="in${n}">${icon(l[0])}<span>${groupName(id)}<small>${l.length} ${U('topik','topics')}</small></span></button></h2><div class="grpin" id="in${n}" ${unfolded.has(tab+id)?'':'hidden'}>${l.map(item).join('')}</div></section>`:item(l[0])).join('')}${CATS.filter(c=>!gs.some(x=>x[1].includes(c))).map(item).join('')}
${dock0()}`);bindPrizes();bindFix(subs.map(s=>s.id));app.dataset.home=homeKey();greet(gs.length?U('Ketuk satu kelompok, lalu pilih permainannya.','Tap a group, then pick a game.'):U('Ketuk permainan yang kamu mau.','Tap the game you want.'));
$$('[data-g]').forEach(b=>b.onclick=()=>{const id=tab+b.dataset.g,on=!unfolded.has(id);if(on)unfolded.add(id);else unfolded.delete(id);b.setAttribute('aria-expanded',on);$('#'+b.getAttribute('aria-controls')).hidden=!on;if(on)play(uiLang()+groupName(b.dataset.g))});
$('#back').onclick=who;$$('[data-tab]').forEach(b=>b.onclick=()=>{tab=b.dataset.tab;map();if(tab!=='two')play(uiLang()+subName(tab))});$$('[data-c]').forEach(b=>b.onclick=()=>levels(CATS[+b.dataset.c]))};
// The child's own page: the subject of this moment, or a choice when the grown-up allows it.
const clockT=d=>d.toLocaleTimeString('en',{hour:'numeric',minute:'2-digit'});
// True once when the hearts are full again after some were lost, also when the game was closed in between.
const heartsBack=()=>{const id='kapten-low-'+kid.id,full=D.hearts(kid)>=S.set.hearts,low=localStorage.getItem(id);if(!full)localStorage.setItem(id,1);else localStorage.removeItem(id);return full&&!!low};
const home=()=>{const at=nowSubs(kid),ch=at.length?nextChange(kid):null,days=ch?Math.round((new Date(ch.at).setHours(0,0,0,0)-new Date().setHours(0,0,0,0))/864e5):0,L=S.set.menu!=='en',subs=at.length?at:shown(kid).map(s=>s.id),names=l=>l.map(subName).join(U(' atau ',' or '));
const btn=sub=>{const n=nextUp(kid,sub),i=n.c.levels[n.i];return`<button class="next0 ${sub}" id="go-${sub}"><i aria-hidden="true">${SUBS.find(s=>s.id===sub).sign}</i><span><b>${subName(sub)}</b><small>${n.fix?'🔨 '+U('Tambal kapal','Fix the boat')+': ':''}${n.c.name}, ${i.x===3?'👾 '+(L?BOSS[i.d][1]:BOSS[i.d][2]):i.x?(i.x>1?U('super sulit','super hard'):U('sulit','hard')):(i.e?U('Awal','Early')+' ':'level ')+(n.i+1)}</small></span><em class="playb" aria-hidden="true"></em></button>`};
const when=!ch||!ch.subs.length?'':days===0?(L?`Jam ${ch.at.getHours()}.00: ${names(ch.subs)}`:`At ${clockT(ch.at)}: ${names(ch.subs)}`):days===1?(L?`Besok: ${names(ch.subs)}`:`Tomorrow: ${names(ch.subs)}`):'';
const fullNow=heartsBack();draw(`${top0()}${fullNow?`<button class="full0" id="full0">${heart(true)}<span>${U('Hatimu sudah penuh!','Your hearts are full!')}</span></button>`:''}${sea(kid,U)}${chests(kid)?chestBtn():''}${wishBar(kid,U,L)}${free(kid).hard?tierRow(kid.want??(kid.open.from||0),()=>''):''}${subs.map(btn).join('')}${/* not twice on one page */subs.some(s=>nextUp(kid,s).fix)?'':fixBtn(subs)}${when?`<p class="later">${em('⏰',when)}</p>`:''}${dock0()}${chests(kid)||subs.length>1||wishOf(kid)?'':boatGoal(kid,U,L)}`);bindPrizes();bindFix(subs);if(fullNow){fanfare();$('.stat').classList.add('full');$('#full0').onclick=e=>e.currentTarget.remove()}greet(fullNow?U('Hatimu sudah penuh! Ayo bermain lagi.','Your hearts are full! Let us play again.'):chests(kid)?U('Ada peti harta untukmu! Ketuk petinya.','There is a treasure chest for you! Tap the chest.'):subs.length>1?U('Ketuk pelajaran yang kamu mau.','Tap what you want to play.'):U(`Ayo bermain ${subName(subs[0])}! Ketuk tombol besar.`,`Let us play ${subName(subs[0])}! Tap the big button.`));app.dataset.home=homeKey();save();
$('#back').onclick=who;for(const sub of subs)$('#go-'+sub).onclick=()=>{const n=nextUp(kid,sub);start(n.c,n.i,n.redo,n.fix)};$$('[data-d]').forEach(b=>b.onclick=()=>{kid.want=+b.dataset.d;save();map();$('#d'+kid.want).focus();play(uiLang()+tierName(kid.want))});};
// Say what to do on this page, but not again and again within a minute. The speaker button always says it.
let said='',saidAt=0;
const greet=t=>{$('#help').onclick=()=>play(uiLang()+t);if(t!==said||Date.now()-saidAt>6e4)play(uiLang()+t);said=t;saidAt=Date.now()};
// Rewards: the chest that waits, and the ways to the treasures and the island.
const rewards=next=>({k:kid,T:U,L:S.set.menu!=='en',save,home:map,next});
let lost=null;
// The button for the revision game. subs: the subjects the child can play now.
const fixes=subs=>due(kid,subs.flatMap(s=>{const l=catsOf(s).filter(c=>seen(kid,c));return[...l.map(earlyOf).filter(Boolean),...l]}));
const fixBtn=subs=>{const l=fixes(subs);return l.length?`<button class="fixb" id="fix">${leaky(boatNo(kid),l[0].n)}<span><b>${em('🔨',U('Tambal kapal','Fix the boat'))}</b><small>${l[0].c.name}</small></span><em class="playb" aria-hidden="true"></em></button>`:''};
const bindFix=subs=>{if($('#fix'))$('#fix').onclick=()=>{const x=fixes(subs)[0];if(!x)return map();const n=revision(x);start(n.c,n.i,n.redo,n.fix)}};
const chestBtn=()=>`<button class="go chestb" id="chest"><span class="cx1" aria-hidden="true">${smallChest}</span> ${U('Buka peti harta','Open the treasure chest')}${chests(kid)>1?` (${chests(kid)})`:''}</button>`;
// The places a child can always go to stay at the bottom of the screen, on the home page, the topics and the levels.
const dock0=()=>`<nav class="nav0" aria-label="${U('Tempat lain','Other places')}">${[['mine','👑',U('Hartaku','Treasures'),(kid.loot&&kid.loot.fresh||[]).some(x=>!x.startsWith('isle'))],['myisle','🏝️',U('Pulauku','My island'),ISLES.some((_,i)=>isNew(kid,i))||(kid.loot&&kid.loot.fresh||[]).some(x=>x.startsWith('isle'))],['toko','🛒',U('Toko','Shop')],['tab-two','👫',U('2 pemain','2 players')],...(Fam.ready()?[['fam','👨‍👩‍👧‍👦',U('Keluarga','Family')]]:[])].map(([id,e,t,fresh])=>`<button id="${id}" ${fresh?'data-new':''}>${em(e,'')}<span>${t}</span></button>`).join('')}</nav>`;
const bindPrizes=()=>{if($('#fam'))$('#fam').onclick=Fam.menu;$('#tab-two').onclick=()=>{tab='two';map()};if($('#me0'))$('#me0').onclick=()=>ownPage(kid,BACK,saved=>{map();if(saved)Cloud.sync()},()=>starShop(rewards(),'av'));if($('#wish'))$('#wish').onclick=()=>{const w=wishOf(kid);starShop(rewards(),kid.loot.wish[0],w.id)};$('#toko').onclick=()=>starShop(rewards());$('#purse').onclick=()=>starShop(rewards());$('#mine').onclick=()=>treasures(rewards());$('#myisle').onclick=()=>island(rewards());if($('#chest'))$('#chest').onclick=()=>openChest(rewards())};
const homeKey=()=>JSON.stringify([Fam.ready(),kid.id,kid.name,kid.fur,S.set.looks,nowSubs(kid),kid.open,D.hearts(kid)]);
// Keep up with the clock and with what the grown-up changed. A level that has started may be finished first, except when the game is paused.
const keepUp=()=>{if(!kid)return;if(kid.open.pause){if(!$('#pausedp'))paused()}else if($('#pausedp')||!G&&($('.next0,.tabs')&&app.dataset.home!==homeKey()))map()};
setInterval(()=>{if(!document.hidden)keepUp()},1e4);
// Playing together from several phones: together.js asks here for the child, a question at the child's level, and the way back.
const famHost={kid:()=>kid||(Cloud.role==='child'&&S.kids.length===1?S.kids[0]:null),level:()=>!!G,quiet:()=>!!mate,resting:()=>!!mate||!!(famHost.kid()||S.kids[0])?.open.pause||Cloud.role==='child'&&!famHost.kid(),leaveLevel:()=>{const k=famHost.kid();stop();G=null;if(Cloud.role==='child')kid=k},map:()=>Cloud.role==='parent'?gamesHome():kid?map():who(),changed:()=>{if(kid&&!G&&$('.next0'))map();else if($('#tog'))admin()}};
const famOn=()=>{if(Cloud.role==='child'||Cloud.role==='parent'&&Cloud.state==='ok'&&S.kids.length)Fam.listen(famHost);else Fam.stopListen()};
setInterval(()=>{if(!document.hidden)famOn()},5e3);
// One question with a few answers to choose from. It comes from what the child has already learned; a new child gets the first skills of the level where they start.
const START=[[['count',0,1,2],['plus',0,1],['letters',0,1],['words',1,2]],[['plus',5,6,7],['minus',4,5,6],['times',1,2,3]],[['times',4,5,6,7],['divide',2,3,4]]],pools={};
// Topics without short questions.
const LONG=/^(sempoa|kilat|jig|cross|maze|story|kapten|paint)$/;
// reads: a grown-up also gets questions to read, but no long passages.
const textOf=q=>q.ask.replace(/<svg[^]*<\/svg>/g,'').replace(/<[^>]+>/g,''),short=(c,s,reads)=>noTeach(quizOf(c,s)).map(q=>q.flat||q).filter(q=>/^(num|find|pick)$/.test(q.t)&&(q.t!=='num'||q.o.length>1&&q.o.length<5&&(reads?!/psg|textp/.test(q.ask)&&textOf(q).length<130:!/class="read/.test(q.ask))));
const oneOf=q=>{const o=mix(q.o);if(q.t==='find')return{t:'find',ask:ear,o,a:q.w,say:[q.w],hear:1};if(q.t==='pick')return{t:'pick',ask:svg(P[WORD[q.c]]),o,a:q.c,say:['/'+q.c,say2(WORD[q.c]),'/'+q.c],hear:1};
return{...q,o,say:Array.isArray(q.say)?q.say:[lang()+q.say],hear:/^\s*$|EAR/.test(q.ask)||q.ask===ear}};
// A grown-up gets Medium and Hard questions from every subject that at least one child of the family can see. The subjects take turns in a mixed order, and a question does not come back soon.
let turnG=[],lastG='';const askedG=[],emptyG=new Set;
const grownQuick=()=>{const kids=S.kids,subs=SUBS.filter(s=>kids.length?kids.some(k=>shown(k).includes(s)):!s.wait).map(s=>s.id);
for(let t=0;t<200;t++){turnG=turnG.filter(s=>subs.includes(s));if(!turnG.length){turnG=mix(subs);if(turnG.length>1&&turnG[0]===lastG)turnG.push(turnG.shift())}
const sub=turnG[0],all=catsOf(sub).filter(c=>!LONG.test(c.id)&&(kids.length?kids.some(k=>shown(k).some(s=>s.id===sub)&&seen(k,c)):!c.wait)).map(c=>{const l=c.skills.map((_,s)=>[c,s]).filter(([c,s])=>!emptyG.has(c.id+s)),h=l.filter(([c,s])=>tierOf(c,s)>0);return h.length||/^(math|eng)$/.test(sub)?h:l}).filter(l=>l.length);
if(!all.length){turnG.shift();continue}
// First the topic, then the skill, so that topics with few hard skills come as often as the others.
const[c,s]=mix(mix(all)[0])[0];speakEn(voiceOf(c));const qs=short(c,s,true);if(!qs.length){emptyG.add(c.id+s);continue}
const q=mix(qs).find(q=>!askedG.includes(q.ask+q.say+(q.w||q.c||q.a)));if(!q)continue;
askedG.push(q.ask+q.say+(q.w||q.c||q.a));if(askedG.length>60)askedG.shift();lastG=turnG.shift();return{...oneOf(q),sub}}};
export const quick=(k,old)=>{const adult=old&&grownQuick();if(adult)return adult;const from=k.open.from||0,subs=shown(k).map(s=>s.id),id=k.id+subs+from+Object.keys(k.best).length;let pool=pools[id];
// A child who starts with Early gets Early questions.
if(from<0&&!old){const E=subs.flatMap(catsOf).filter(c=>seen(k,c)).map(earlyOf).filter(Boolean);for(let t=0;t<40&&E.length;t++){const c=mix(E)[0],l=mix(c.levels)[0];speakEn(voiceOf(c));const q=mix(l.make(3).map(q=>q.flat||q).filter(q=>q.t==='num'))[0];if(q)return{...q,say:Array.isArray(q.say)?q.say:[lang()+q.say],hear:1}}}
if(!pool){const all=subs.flatMap(catsOf).filter(c=>seen(k,c)&&!LONG.test(c.id)),l=all.flatMap(c=>c.skills.map((_,s)=>[c,s,tierOf(c,s)]));
pool=l.filter(([c,s,d])=>d>=Math.min(from,1)&&k.best[c.skills[s].k||c.id+s]);
// Too few skills learned so far: first steps for a beginner, quick sums for the others.
if(pool.length<6)pool=[...pool,...START[Math.max(0,from)].flatMap(([id,...ss])=>{const c=catsOf('math').find(c=>c.id===id)||ENG.find(c=>c.id===id);return ss.filter(s=>c&&c.skills[s]).map(s=>[c,s,0])})];if(!pool.length)pool=[[catsOf('math')[0],0,0]];pools[id]=pool}
for(let t=0;t<60;t++){const[c,s]=pool[Math.random()*pool.length|0];speakEn(voiceOf(c));const l=short(c,s);if(l.length)return oneOf(mix(l)[0])}
const a=1+(Math.random()*5|0),b=1+(Math.random()*4|0);return{t:'num',ask:`<span class="sum">${a} + ${b}</span>`,a:String(a+b),o:mix([a+b,a+b+1,a+b+2,Math.max(0,a+b-1)].map(String)),say:[uiLang()+U(`${a} tambah ${b}`,`${a} plus ${b}`)]}};
const twoPage=()=>{draw(`<div class="top"><button class="ib" id="back" aria-label="${U('Kembali','Back')}">${BACK}</button><h2 style="flex:1">${U('2 pemain','2 players')}</h2><span style="width:52px"></span></div>${twoMenu()}`);$('#back').onclick=()=>{tab='eng';map()};twoBind();const t=U('Dua pemain. Pilih permainannya, lalu ketuk tombol merah.','Two players. Choose the game, then tap the red button.');if(said!==t)play(uiLang()+t);said=t};
const done=(k,c)=>c.levels.filter((l,i)=>k.best[key(c,i)]||l.e&&past(k,l)).length;
// A boss waits at the end of Basic, Medium and Hard, with questions from every skill of that part.
const BOSS=[['octopus','Gurita Raksasa','Giant Octopus'],['shark','Hiu Besar','Big Shark'],['dragon','Naga Laut','Sea Dragon']];
export const title=(c,i)=>{const v=c.levels[i];if(v.e)return D.g(...v.n)+(v.r?D.g(' (lagi)',' (again)'):'');if(v.x===3)return D.g('Bos: '+BOSS[v.d][1],'Boss: '+BOSS[v.d][2]);if(v.x)return v.x>1?D.g('Tantangan super sulit','Super hard challenge'):D.g('Tantangan sulit','Hard challenge');return skill(c,v.s)+(v.r?' '+(v.r+1):'')};
const skill=(c,i)=>{const l=c.skills[i];if(c.math||c.gen)return mname(l);if(l.n)return levelName(l.n);if(typeof l==='string')return l[0]==='#'?l.slice(1).replace(/ /g,', '):c.id==='letters'?[...l].map(x=>x.toUpperCase()+x).join(' '):l.includes(' ')?l.split(' ').join(', '):[...l].join(' ');return c.id==='spell'?l.slice(0,3).map(x=>x.split('=')[0]).join(', '):levelName(l[0].replace(/\|\d$/,''))};
let pickD=0;
// The three difficulties, each with a sign for children who cannot read.
const tierRow=(on,small)=>`<div class="tiers" role="group" aria-label="${U('Pilih tingkatnya','Choose how hard')}">${[...(little(kid)?[-1]:[]),0,1,2].map(k=>`<button id="d${k}" data-d="${k}" aria-pressed="${k===on}">${em(['🐣','🌱','🌟','🔥'][k+1],tierName(k))}${small(k)}</button>`).join('')}</div>`;
const levels=(c0,d)=>{const base=c0.base||c0,e=little(kid)?earlyOf(base):null;d=d??(e&&!earlyDone(kid,base)?-1:undefined);if(d<0&&!e)d=undefined;const c=d<0?e:base;stop();G=null;if(!allowed())return;speakEn(voiceOf(c));const first=[0,1,2].findIndex(d=>inTier(base,d).some(i=>!kid.best[key(base,i)]));pickD=d??(first<0?2:first);draw(`<div class="top"><button class="ib" id="back" aria-label="${U('Kembali','Back')}">${BACK}</button><h2 style="flex:1">${c.name}</h2><span style="width:52px"></span></div>${stat()}
${tierRow(pickD,k=>{if(k<0)return e?`<small>${earlyDone(kid,base)?'✓ ':''}${done(kid,e)} ${U('dari','of')} ${e.levels.length}</small>`:'<small>–</small>';const c=base,l=inTier(c,k);return`<small>${passed(kid,c,k)?'✓ ':''}${l.filter(i=>kid.best[key(c,i)]).length} ${U('dari','of')} ${l.length}</small>`})}
${inTier(c,pickD).map(i=>{const o=isOpen(c,i),b=kid.best[key(c,i)]||0;return`<button class="lvl" id="l${i}" data-l="${i}" ${o?'':'disabled'}><b>${i+1}. ${title(c,i)}</b><span>${o?star.repeat(b)||`<span aria-label="${U('Main','Play')}">▶️</span>`:`<span aria-label="${U('Terkunci','Locked')}">🔒</span>`}</span></button>`}).join('')}${dock0()}`);bindPrizes();
if(d===undefined)play(uiLang()+c.name+'. '+(free(kid).hard?U('Pilih tingkatnya, lalu ketuk level.','Choose how hard, then tap a level.'):U('Ketuk level yang terbuka.','Tap an open level.')));
$('#back').onclick=map;$$('[data-d]').forEach(b=>b.onclick=()=>{levels(c,+b.dataset.d);$('#d'+pickD).focus();play(uiLang()+tierName(pickD))});$$('[data-l]').forEach(b=>b.onclick=()=>start(c,+b.dataset.l))};
// ---- Build a round of questions ----
const AZ=Object.keys(WORD);
const near=c=>/[ckq]/.test(c)?/[ckq]/:/[sz]/.test(c)?/[sz]/:new RegExp(c);
const others=(c,pool,n)=>mix([...pool].filter(x=>!near(c).test(x))).slice(0,n);
// The questions of one level. A repeat leaves out the teaching cards and adds questions from earlier skills; the two challenges mix the hardest skills.
const BOARD=/match|shop|jig|cross|maze|join|xword|page|trace|whack|grab|sort|piano|blend|passage|cook|rocket|tower|phrase|tune|beads|flash|coder|gate|hop|pairs|scale|house|search|simon|paint|lines|fold|dots/,noTeach=l=>l.filter(q=>!/^(meet|meetw|learn|teach)$/.test(q.t)&&!q.guide&&!q.demo);
// A level that is repeated because it was too hard: the lesson again, then new questions, and for letters and words another kind of question each time.
const vary=(c,v,n)=>{const l=c.skills[v.s];if(c.id==='letters'&&typeof l==='string'&&n%3){const a=[...l],f=n%3===1?x=>({t:'pop',c:x,say:'/'+x,tell:'',o:mix([x,...others(x,AZ,3)])}):x=>({t:'hear',c:x,o:mix([x,...others(x,AZ.filter(y=>y!=='x'),3)])}),ok=n%3===1?a:a.filter(x=>x!=='x');return[...a.map(x=>({t:'meet',c:x})),...mix([...ok,...mix(ok).slice(0,3)]).map(f)]}
if(c.id==='words'&&Array.isArray(l)&&n%2){const w=l.slice(1);return[...w.map(x=>({t:'meetw',w:x})),...mix([...w,...mix(w)]).slice(0,8).map(x=>({t:'num',ask:`<div class="vpic">${svg(P[x])}</div>`,say:say2(x),a:say2(x),after:say2(x),o:mix([x,...mix(w.filter(y=>y!==x)).slice(0,3)]).map(say2)}))]}
return Board4.lesson(quizOf(c,v.s),()=>quizOf(c,v.s),l)};
const make=(c,i,redo)=>{const v=c.levels[i];if(v.e)return v.make(v.r?3:2,!v.r||!!redo);if(redo&&!v.x)return vary(c,v,redo);if(v.x===3){let p=c.skills.map((_,s)=>s).filter(s=>tierOf(c,s)===v.d);if(!p.length)p=[c.skills.length-1];p=mix(p);const all=s=>noTeach(quizOf(c,s));if(p.some(s=>all(s).some(q=>BOARD.test(q.t)))){while(p.length<3)p=[...p,...p];return[{t:'boss',d:v.d},...p.slice(0,3).flatMap(s=>{const q=all(s);return q.every(x=>BOARD.test(x.t))?q.slice(0,parts(q[0])>1?1:3):q.slice(0,8)})]}
while(p.length<10)p=[...p,...p];const seen=new Set,out=[];for(const s of p){if(out.length>9)break;const q=mix(all(s)).find(q=>!seen.has(q.say+'|'+q.ask+'|'+(q.w||q.c||q.a)));if(q){seen.add(q.say+'|'+q.ask+'|'+(q.w||q.c||q.a));out.push(q)}}return[{t:'boss',d:v.d},...out]}
if(v.x){const l=c.skills.map((_,s)=>s).filter(s=>tierOf(c,s)===2),p=l.length?l:[c.skills.length-1],t=mix(p).map(s=>noTeach(quizOf(c,s)));if(t.some(x=>x.some(q=>BOARD.test(q.t))))return t.slice(0,v.x).flat();
return mix(t.map(x=>mix(x).slice(0,Math.ceil(v.x*8/p.length)+1)).flat()).slice(0,v.x>1?15:10)}
const q=quizOf(c,v.s);if(!v.r)return Board4.lesson(q,()=>quizOf(c,v.s),c.skills[v.s]);if(q.some(x=>BOARD.test(x.t)))return q;const main=mix(noTeach(q)),old=[...new Set(c.levels.slice(0,i).map(x=>x.s))].filter(s=>s!==undefined&&s!==v.s);if(!old.length)return main;return mix([...main.slice(0,6),...mix(noTeach(quizOf(c,mix(old)[0]))).slice(0,1+v.r)])};
// For the grown-ups' check page: the lesson and the questions of one skill, as a child gets them the first time.
export const sample=(c,s)=>{speakEn(voiceOf(c));if(typeof s==='string')return earlyOf(c).levels[+s.slice(1)].make(3,true);return Board4.lesson(quizOf(c,s),()=>quizOf(c,s),c.skills[s])};sample.title=(c,s)=>skill(c,s);sample.lang=c=>{speakEn(voiceOf(c));return lang()};
// Every question carries the skill it belongs to (sk), so a mistake in a mixed level counts for the right skill.
const quizOf=(c,i)=>rawQuiz(c,i).map(q=>({...q,sk:c.skills[i].k||c.id+i}));
const rawQuiz=(c,i)=>{const l=c.skills[i];if(c.math||c.gen)return round(c.id,i);if(l.make)return l.make();
if(c.id==='sent')return mix(l.slice(1)).map(x=>{const[s,p]=x.split('|'),w=s.split(' ');let o=mix(w);for(let k=0;k<5&&o.join()===w.join();k++)o=mix(w);return{t:'sent',w:p,seq:w,at:0,o}});
if(c.id==='say')return(/Count/.test(l[0])?l.slice(1):mix(l.slice(1))).map(x=>{const[w,p,ask]=x.split('|');return{t:'say',w,p,ask}});
if(c.id==='match')return[{t:'match',w:l[1],set:l.slice(1)}];
if(c.id==='numw')return mix(l.slice(1)).slice(0,6).map(n=>{const w=NUM[n];let o=mix(w);for(let k=0;k<5&&o.join('')===w;k++)o=mix(w);return{t:'spell',num:n,w,seq:[...w],at:0,o}});
if(c.id==='shop')return[0,1].map(()=>{const[,n,lo,hi,st=1]=l,f=mix(Object.keys(FOOD)).slice(0,n),q=mix(Array.from({length:(hi-lo)/st+1|0},(_,i)=>lo+i*st)).slice(0,n);return{t:'shop',w:'apple',list:f.map((x,i)=>[x,q[i]]),left:mix(q),right:mix(f)}});
if(c.id==='pop'){const many=l.includes(' '),all=many?l.split(' '):[...l],caps=!many&&/[A-Z]/.test(l),snd=many&&all.every(x=>x.length<4)&&all.includes(all[0])&&/^(sh|ar)/.test(l);return mix([...all,...mix(all)]).slice(0,8).map(x=>({t:'pop',c:x,say:many&&!snd?x:'/'+x.toLowerCase(),tell:caps?(x<'a'?'Big letter':'Small letter'):'',o:mix([x,...(many?mix(all.filter(y=>y!==x)).slice(0,3):caps?[x<'a'?x.toLowerCase():x.toUpperCase(),...others(x.toLowerCase(),AZ,2).map((y,i)=>i?y:y.toUpperCase())]:others(x,AZ,3))])}))}
if(c.id==='letters'){const seen=c.skills.slice(0,i+1).join('');return[...l].map(x=>({t:'meet',c:x})).concat(mix([...l,...mix(l).slice(0,2)]).map(x=>({t:'pick',c:x,o:mix([x,...others(x,seen,i?3:2)])})))}
if(c.id==='listen')return mix([...l,...others('!',AZ,8-l.length)]).filter(x=>x!=='x').map(x=>({t:'hear',c:x,o:mix([x,...others(x,AZ.filter(y=>y!=='x'),3)])}));
if(c.id==='write')return l[0]==='#'?l.slice(1).split(' ').flatMap(w=>[...w].map((x,i)=>({t:'trace',c:x,word:w,i}))):[...l].map(x=>({t:'trace',c:x}));
if(c.id==='words'){const w=l.slice(1);return w.map(x=>({t:'meetw',w:x})).concat(mix([...w,...mix(w)]).slice(0,8).map(x=>({t:'find',w:x,o:mix([x,...mix(w.filter(y=>y!==x)).slice(0,3)])})))}
return mix(l).map(x=>{const[w,p]=x.split('=');return{t:'spell',w,p:p||w,whole:tierOf(c,i)>0,seq:[...w],at:0,o:mix([...w,...others('!',AZ.filter(x=>!w.includes(x)&&!(/[ck]/.test(w)&&/[ckq]/.test(x))),i&&w.length<8?2:1)])}})};
// English topics are in English, a topic with `only` is in Indonesian, and the rest follows the parent's choice.
const voiceOf=c=>c.only?'id':!c.math;
const start=(c,i,redo,fix)=>{if(!allowed())return;speakEn(voiceOf(c));const q=make(c,i,redo),steps=HOW[c.id];if(steps&&!redo&&!c.early&&c.levels[i].x!==3&&(i===0||!done(kid,c)))q.unshift({t:'how',title:c.name,steps:steps[U(0,1)]});if(fix)q.unshift({t:'leak'});lost=null;G={c,i,redo,fix:fix&&{k:key(c,i),n:holes(kid,key(c,i))},told:new Set,from:kid.stars,n:0,win:0,own:0,ask:0,of:0,q:q.map(q=>({...q,bad:0}))};G.of=G.q.filter(q=>!q.guide&&!q.demo&&!/meet|teach|trace|learn|match|page|how|boss|leak|blend|passage/.test(q.t)).length;if(c.levels[i].x===3){G.boss=c.levels[i].d;G.hp=G.q.reduce((n,q)=>n+(/boss|page|passage|blend|trace/.test(q.t)?0:BOARD.test(q.t)?parts(q):1),0)}G.q.forEach((q,n)=>{const x=G.q[n+1];if(q.t==='teach'&&x&&!/^(teach|meet)$/.test(x.t)&&!x.guide&&!x.demo)q.last=1});show()};
const TEACH={meet:['Dengar dan tirukan','Listen and say it'],pick:['Huruf yang mana?','Which letter?'],hear:['Cari bunyi awalnya','Find the first sound'],trace:['Tulis hurufnya','Trace the letter'],meetw:['Dengar dan tirukan','Listen and say it'],find:['Cari gambarnya','Find it'],spell:['Susun katanya','Build the word'],sent:['Susun kalimatnya','Make the sentence'],match:['Cari pasangannya','Find the pairs'],shop:['Baca, lalu cocokkan','Read, then match'],pop:['Pecahkan balonnya','Pop the letter you hear'],say:['Ucapkan','Say it out loud'],page:['Dengar dan baca','Listen and read'],join:['Cari pasangannya','Mix and match'],xword:['Teka-teki silang','Crossword']};
const top=()=>`<div class="top"><button class="ib" id="back" aria-label="${U('Berhenti','Stop this level')}">${BACK}</button><div class="bar" role="progressbar" aria-label="${U('Kemajuan','Progress')}" aria-valuemin="0" aria-valuemax="${G.q.length}" aria-valuenow="${G.n}"><i style="width:${G.n/G.q.length*100}%"></i></div><b>${heart(true)} ${D.hearts(kid)}</b></div>${G.boss!==undefined&&G.q[G.n].t!=='boss'?bossBar():''}${G.fix&&G.q[G.n].t!=='leak'?fixBar():''}<h2><button class="askb" id="askb"><i class="em" aria-hidden="true">${signOf(G.q[G.n])[0]}</i><span>${head(G.q[G.n])}</span></button></h2>`;
// The boss gets weaker with every answer that is right the first time. It gives up when 80% is right.
const bossBar=()=>`<div class="bossb"><span class="${G.own?'hurt':''}">${svg(P[BOSS[G.boss][0]])}</span><div role="img" aria-label="${U('Tenaga bos','Boss power')}"><i style="width:${Math.max(0,100-(G.hp?G.own/(G.hp*.8):G.n/G.q.length)*100)}%"></i></div></div>`;
// The child's boat in a revision round: a hole for every mistake, a patch for every answer that was right alone.
const open0=()=>Math.max(0,holes(kid,G.fix.k)-G.own);
const fixBar=()=>`<div class="bossb fixbar">${leaky(boatNo(kid),open0(),holes(kid,G.fix.k))}<b role="img" aria-label="${open0()} ${U('lubang di kapal','holes in the boat')}">${em('🕳️',open0())}</b></div>`;
const order=q=>{const s=U(...signOf(q).slice(1));return s&&uiLang()+s};
const uiLang=()=>U('id:','');
const NAMES={search:['Cari kata','Word search'],share:['Bagi ke piring','Share on the plates'],bundle:['Puluhan dan satuan','Tens and ones'],column:['Cara bersusun','Sums in columns'],ten:['Kotak sepuluh','Box of ten'],grow:['Pola kali','Times pattern'],card:['Kartu kali','Times cards'],recard:['Latih lagi','Practise again'],story:['Soal cerita','Story sum'],gather:['Gabungkan','Put them together'],feed:['Beri makan harimau','Feed the tiger'],fill:['Isi setiap piring','Fill every plate'],blend:['Baca bersama','Read it in parts'],passage:['Baca sendiri','Read it yourself'],whack:['Pukul tikus','Whack the mole'],sort:['Kelompokkan','Sort them'],piano:['Piano ajaib','Magic piano'],join:['Cari pasangannya','Mix and match'],cook:['Dapur','Kitchen'],rocket:['Roket','Rocket'],tower:['Menara','Tower'],tune:['Tirukan nadanya','Copy the notes'],phrase:['Susun kalimatnya','Build the sentence'],beads:['Sempoa','Sempoa'],flash:['Sempoa kilat','Flash sempoa'],coder:['Beri arah','Give directions'],gate:['Gerbang angka','Number gates'],hop:['Garis bilangan','Number line'],pairs:['Pasangan angka','Number pairs'],scale:['Timbangan','Balance scale'],house:['Rangkai bangun','Build with shapes'],simon:['Kapten berkata','The captain says'],paint:['Dengar dan warnai','Listen and colour'],lines:['Sambung lagu','Finish the song'],fold:['Lipat kertas','Fold the paper'],dots:['Sambung titik','Join the dots']};
const head=q=>q.t==='recard'?U(...NAMES.recard):!q.guide&&q.claim?U('Periksa','Check it'):!q.guide&&q.t==='column'&&q.op==='÷'?U('Bagi kurung','Long division'):q.guide?U('Coba bersama','Try it together'):q.demo?U('Lihat dulu caranya','Watch how it works'):q.t==='teach'?U('Belajar dulu','Learn first'):NAMES[q.t]?U(...NAMES[q.t]):q.t==='grab'?(q.ball?U('Tangkap bola','Catch the ball'):U('Keranjang kata','Word basket')):TEACH[q.t]?U(...TEACH[q.t]):(q.t==='learn'?words().learn:q.t==='how'?U('Cara bermain','How to play'):q.t==='boss'?U('Bos!','Boss!'):q.t==='leak'?U('Tambal kapal','Fix the boat'):q.t==='jig'?U('Susun gambarnya','Build the picture'):q.t==='cross'?U('Teka-teki silang angka','Number crossword'):q.t==='maze'?U('Bantu harimau keluar','Help the tiger get out'):words().q);
// What a word or sentence means in Indonesian: in the English subject and in Bahasa Arab, when the instructions are in Indonesian too.
const means=x=>{if(!G||!x||uiLang()!=='id:')return;const m=voiceOf(G.c)===true?mean(x,G.c.id):/arab|jawa/.test(G.c.sub)?MEAN.get(String(x).replace(/\.$/,'')):0;return m&&m.toLowerCase()!==String(x).toLowerCase()?m:undefined};
const pair=(w,m)=>`<b class="mw">${w}</b> = ${m}`;
// The meaning of a whole question. It is left out where it would give the answer away.
const asksFor=q=>{if(!G||voiceOf(G.c)!==true)return;const s=Array.isArray(q.say)?q.say.join(' '):q.say,t=q.t;
if(t==='num')return q.pics||q.o.some(x=>String(x)[0]==='<')?PAIR.get(s)&&means(s):/ /.test(s||'')&&String(s).replace(/[.!?]$/,'')!==String(q.a).replace(/[.!?]$/,'')?means(s)||(q.after&&/ \S+ /.test(q.after)&&q.after!==q.a?means(q.after):undefined):undefined;
return t==='page'||t==='passage'?means(q.text):t==='say'?means(q.ask||q.w):t==='sent'?means(q.seq.join(' ')):t==='spell'?means(q.w):t==='phrase'?means(q.after||q.seq.join(' ')):t==='teach'?undefined:q.rule&&means(q.rule)};
const talk=q=>play(...(Array.isArray(q.say)?q.say:[lang()+q.say]));
// The line under a new word, and what the voice adds after it.
const line=m=>m?`<p class="mean">${em('🇮🇩',m)}</p>`:'',note=x=>line(x&&means(say2(x))),voice=x=>{const m=x&&means(say2(x));return m?[aloud(m)]:[]};
const card=(inner,small)=>`<button class="pic" id="hear" aria-label="${U('Dengar lagi','Hear it again')}" ${small?'style="width:min(46vw,20vh,200px)"':''}><span id="art" class="in">${inner}</span><span class="sp">${spk}</span></button>`;
const ask1=()=>{stop();if(!allowed())return;const q=G.q[G.n],t=q.t,r=run,again=f=>{$('#hear').onclick=f;f()},o=order(q);let h=top();
// The voice says what to do the first time each kind of question comes in a level. A tap on the sign says it again.
if(o&&!G.told.has(o)){G.told.add(o);first(o)}
if(t==='boss'){const b=BOSS[q.d],s=U(`${b[1]} menghadang! Jawab dengan benar supaya dia menyerah.`,`The ${b[2]} is in your way! Answer well and it gives up.`);draw(h+`<div class="bossp">${svg(P[b[0]])}</div><h1>${U(b[1],b[2])}</h1><p class="big1">${s}</p><div class="row"><button class="ib red" id="hear" aria-label="${U('Dengar lagi','Hear it again')}">${spk}</button><button class="go" id="next">${em('⚔️',U('Lawan!','Go!'))}</button></div>`);beep(196,185,175,165);again(()=>play(uiLang()+s))}
else if(t==='leak'){const s=U('Kapalmu bocor! Setiap jawaban yang benar menambal satu lubang.','Your boat has holes! Every right answer closes one.');draw(h+`<div class="bossp">${leaky(boatNo(kid),G.fix.n,G.fix.n,kid)}</div><p class="big1"><b>${G.c.name}</b><br>${s}</p><div class="row"><button class="ib red" id="hear" aria-label="${U('Dengar lagi','Hear it again')}">${spk}</button><button class="go" id="next">${em('🔨',U('Ayo tambal!','Fix it!'))}</button></div>`);again(()=>play(uiLang()+s))}
else if(t==='meet'){h+=`<p class="huge">${q.c.toUpperCase()} ${q.c}</p>${card(svg(P[WORD[q.c]]))}<p class="tag"><b style="font-size:26px">${say2(WORD[q.c])}</b></p>${note(WORD[q.c])}<div class="row"><button class="go" id="next">${U('Lanjut','Next')} <i class="em" aria-hidden="true">➡️</i></button></div>`;draw(h);again(()=>play('/'+q.c,'/'+q.c,say2(WORD[q.c]),...voice(WORD[q.c])))}
else if(t==='meetw'){h+=`${card(svg(P[q.w]))}<p class="huge" style="font-size:56px">${say2(q.w)}</p>${note(q.w)}<div class="row"><button class="go" id="next">${U('Lanjut','Next')} <i class="em" aria-hidden="true">➡️</i></button></div>`;draw(h);again(()=>play(q.w,q.w,...voice(q.w)))}
else if(t==='pick'){h+=`${card(svg(P[WORD[q.c]]))}${tiles(q.o)}`;draw(h);again(()=>play('/'+q.c,say2(WORD[q.c]),'/'+q.c))}
else if(t==='hear'){h+=`${card(ear,1)}${pics(q.o.map(x=>[x,WORD[x]]))}`;draw(h);again(()=>play('/'+q.c,'/'+q.c))}
else if(t==='find'){h+=`${card(ear,1)}${pics(q.o.map(x=>[x,x]))}`;draw(h);again(async()=>{if(!await play(q.w)&&r===run&&$('#art')){$('#art').innerHTML=`<span class="peek" style="font-size:32px">${q.w}</span>`}})}
else if(t==='spell'){h+=`${q.num?card(`<b class="numb">${q.num}</b>`,1):card(svg(P[q.p||q.w]))}<div class="slots ${q.seq.length>5?'many9':''}" style="--k:${q.seq.length}">${[...q.w].map((x,i)=>`<span class="slot ${i<q.at?'on':''}">${i<q.at?x:''}</span>`).join('')}</div>${tiles(q.o,q.num||q.o.length>5?'letters':'')}`;draw(h);again(()=>play((q.L||'')+q.w))}
else if(t==='sent'){const full=q.seq.join(' ')+(/^(What|Is|Where|How|Can)/.test(q.seq[0])?'?':'.');h+=`${card(svg(P[q.w]),1)}<p class="line ${q.seq.length>6?'tight':''}">${q.seq.map((x,i)=>`<span class="slot ${i<q.at?'on':''}">${i<q.at?x:''}</span>`).join('')}</p><p id="msg" aria-live="polite"></p><div class="row ${q.o.length>6?'tightr':''}">${q.o.map((x,i)=>`<button class="tile wordt" id="t${i}" data-t="${x}">${x}</button>`).join('')}</div>`;draw(h);again(()=>play(full))}
else if(t==='pop'){h+=`<button class="sm" id="hear" style="align-self:center" aria-label="${U('Dengar lagi','Hear it again')}">${spk.replace('<svg','<svg class="spk"')} </button><p id="msg" aria-live="polite">${q.tell||''}</p><div class="sky">${q.o.map((x,i)=>`<button class="bal" id="t${i}" data-t="${x}" style="--x:${4+i*24.5}%;${x.length>2?'font-size:'+Math.min(30,92/x.length+6)+'px;':''}--c:${['#e8452c','#2f73c9','#d9730f','#7b4fc9'][i]};--d:${[-2,-9,-5.5,-13][i]}s">${x}</button>`).join('')}</div>`;draw(h);again(()=>q.say[0]==='/'?play(q.say,q.say):play(q.say))}
else if(t==='learn'){const said=[q.learn].flat().filter(x=>typeof x==='string'&&!/^[/~]/.test(x)),each=said.map(means),m=each.length&&each.every(Boolean)?each.join(' '):means(said.join(' '))||means(q.sub)||(q.pics?undefined:means(q.a));h+=`<div class="pic ask">${q.ask}</div>${q.sub?`<p class="huge" style="font-size:44px">${q.sub}</p>`:`<div class="huge" style="font-size:min(${q.pics?38:String(q.a).length<4?88:56}px,${(150/Math.max(6,String(q.a).replace(/<[^>]*>|&\w+;/g,'.').length)).toFixed(1)}vw)">${q.pics?svg(P[q.a]):q.a}</div>`}${line(m)}<div class="row"><button class="ib red" id="hear" aria-label="${U('Dengar lagi','Hear it again')}">${spk}</button><button class="go" id="next">${words().next}</button></div>`;draw(h);again(()=>play(...[q.learn].flat().map((x,i)=>Array.isArray(q.learn)?x:lang()+x),...(m?[aloud(m)]:[])))}
else if(t==='num'){/* one size for every answer, so the size gives nothing away */const big=Math.max(...q.o.map(x=>x[0]==='<'?0:long(String(x).replace(/&\w+;/g,'.'))));h+=`<button class="pic ask" id="hear" aria-label="${U('Dengar lagi','Hear it again')}">${q.ask}<span class="sp">${spk}</span></button><p id="msg" aria-live="polite"></p><div class="opts ${G.c.early?'early':''} ${q.o.some(x=>x[0]!=='<'&&long(x)>13)&&!q.pics?'one':''} ${q.o.length===3&&!q.o.some(x=>x[0]!=='<'&&long(x)>5)?'tri':''}">${q.o.map((x,i)=>`<button class="tile ${x[0]==='<'?'shp':q.pics?'':big<4?'':big>8?'long xl':'long'}" id="t${i}" data-t="${esc(x)}" ${q.pics||x[0]==='<'?`aria-label="${U('Gambar','Picture')} ${i+1}"`:''}>${q.pics?svg(P[x]):x}</button>`).join('')}</div>`;draw(h);again(()=>talk(q))}
else if(t==='match'){cards(q,h)}
else if(t==='shop'){shop(q,h)}
else if(t==='say'){speak(q,h)}
else if(Board[t]){board(q,h)}
else{trace(q,h)}
flush();
// A flag button under the question: tap it to see and hear the question in Indonesian.
const am=asksFor(q);if(am&&$('h2')){$('h2').classList.add('withid');$('h2').insertAdjacentHTML('beforeend',`<button class="idb" id="idb" aria-label="Artinya dalam bahasa Indonesia" aria-expanded="false">🇮🇩</button>`);$('#idb').onclick=()=>{if(!$('#mean')){$('h2').insertAdjacentHTML('afterend',`<p class="mean ${am.length>90?'less':''}" id="mean">${am}</p>`);$('#idb').setAttribute('aria-expanded',true)}play(...(am.match(/[^.!?]+[.!?]*"?/g)||[am]).map(x=>aloud(x.trim())))}}
if($('#askb'))$('#askb').onclick=()=>o?play(o):$('#hear')&&$('#hear').click();$('#back').onclick=()=>kid.open.pick?levels(G.c,tier(G.c,G.i)):map();if($('#next'))$('#next').onclick=step;
$$('[data-t]').forEach(b=>b.onclick=()=>answer(b))};
const tiles=(o,cls)=>`<p id="msg" aria-live="polite"></p><div class="row ${cls||(o.length>4?'five':'')}">${o.map((x,i)=>`<button class="tile" id="t${i}" data-t="${x}">${x}</button>`).join('')}</div>`;
const pics=o=>`<p id="msg" aria-live="polite"></p><div class="pics">${o.map(([v,p],i)=>`<button id="t${i}" data-t="${v}" aria-label="${U('Gambar','Picture')} ${i+1}">${svg(P[p])}</button>`).join('')}</div>`;
const step=()=>{if(!G)return;G.n++;G.n<G.q.length?show():safely(finish,map)};
// ---- Never stuck ----
// A question that cannot be shown is left out, and the level goes on. Without this the old screen stays, with buttons that do nothing.
const safely=(f,other)=>{try{f()}catch(e){console.error(e);other()}};
const show=()=>safely(ask1,()=>{if(!G)return map();const[q]=G.q.splice(G.n,1),n=q.guide||q.demo||/meet|teach|trace|learn|match|page|how|boss|leak|blend|passage/.test(q.t)?0:1;G.of-=n;if(G.hp&&n)G.hp=Math.max(1,G.hp-(BOARD.test(q.t)?parts(q):1));G.n<G.q.length?show():G.ask?safely(finish,map):map()});
// The arrow that goes on: after a right answer with a long text, and as a way out of a question that takes too long or has an error.
const arrowOn=skip=>{if(!G||$('#go1')||$('#next'))return;app.insertAdjacentHTML('beforeend',`<button class="go onward ${skip?'alt':''}" id="go1" aria-label="${skip?U('Lewati','Skip'):U('Lanjut','Next')}">${skip?'⏭️':'➡️'}</button>`);$('#go1').onclick=step};
const goOn=ms=>{const r=run;setTimeout(()=>{if(r===run)step()},ms);if(ms>2600)setTimeout(()=>{if(r===run)arrowOn()},1500)};
addEventListener('error',()=>arrowOn(1));addEventListener('unhandledrejection',()=>arrowOn(1));
// Looks once a second: a level that has been waiting for 12 seconds goes on by itself, and a question that takes 2 minutes can be skipped.
let sat={};setInterval(()=>{if(document.hidden||!G)return;if(sat.run!==run)sat={run,busy:0,all:0};sat.all++;sat.busy=busy?sat.busy+1:0;if(sat.busy>12){sat={};if(D.hearts(kid)<=0)empty();else step()}else if(sat.all===120)arrowOn(1)},1000);
// A mistake counts for the skill of the question. One question with one answer counts once, however often the child taps; a board counts at most once for each of its steps.
const missed=()=>{const q=G.q[G.n],v=G.c.levels[G.i],k=q.sk||(v.x?'':base(v.k));q.miss0=(q.miss0||0)+1;if(k&&q.miss0<=(BOARD.test(q.t)?parts(q):1))mistake(kid,k)};
// The mistakes from before revise.js, counted by label: look at the questions of the skills this child has played, the weakest first, then at the other skills of the same topics.
const oldMisses=()=>{const own=kid.own||{},mine=new Set([...Object.keys(kid.best),...Object.keys(own),...(kid.log||[]).map(x=>x.k)].map(base)),low=k=>own[k]?own[k][0]/Math.max(1,own[k][0]+own[k][1]):1,l=[],rest=[];
for(const c of allCats()){const e=earlyOf(c),all=[...c.skills.map((_,s)=>({k:c.skills[s].k||c.id+s,c,i:c.levels.findIndex(v=>v.s===s&&!v.r),make:()=>rawQuiz(c,s)})),...(e?e.levels.flatMap((v,i)=>v.r?[]:[{k:v.k,c:e,i,make:()=>v.make(3)}]):[])];if(!all.some(x=>mine.has(x.k)))continue;for(const x of all)(mine.has(x.k)?l:rest).push(x)}
const labels=x=>()=>{const o=new Set;speakEn(voiceOf(x.c));o.add(title(x.c,x.i));for(let n=0;n<4;n++)for(const q of x.make())for(const v of[q.miss,q.a,q.w,q.c,q.after,q.t==='shop'?q.list.map(y=>NUM[y[1]]):0,q.t==='sent'?q.seq.join(' '):q.seq,q.set,q.words&&q.words.map(y=>y.w||y),q.items&&q.items.map(y=>Array.isArray(y)?y[0]:y)].flat())if(typeof v==='string')o.add(v);return o};
convert(kid,[...l.sort((a,b)=>low(a.k)-low(b.k)),...rest].map(x=>({k:x.k,labels:labels(x)})));save()};
// ---- Boards from games.js: puzzle, crosswords, maze, joining, story pages, how to play ----
const board=(q,h)=>{const r=run,say=t=>{if($('#msg'))$('#msg').innerHTML=t};
Board[q.t](q,h,{draw,say,T:U,fur:kid.fur,kid,
// The other cards of the same deck in this level (boards10.js).
deck:d=>G.q.filter(x=>x.deck===d&&x.t==='card'),lang:uiLang(),busy:()=>busy,
// A right step on a board: show and say what the word means.
got:(v,quiet)=>{const w=typeof v==='string'&&v.replace(/pic$/,''),m=w&&means(w);if(!m)return false;G.last=pair(w,m);const el=$('#msg')||$('#mean');if(el)el.innerHTML=arabic('<i></i>'+G.last);else $('h2').insertAdjacentHTML('afterend',`<p class="mean" id="mean">${G.last}</p>`);if(!quiet)play(w,aloud(m));return true},
means:v=>{const m=means(v);return m?[aloud(m)]:[]},
wrong:(b,what)=>{beep(220,180);b.classList.remove('no');void b.offsetWidth;b.classList.add('no');missed();q.bad++;const lost=q.bad%4===1;if(lost)D.loseHeart(kid);save();oops(lost);$('.top b').innerHTML=`${heart(true)} ${kid.hearts}`;say(words().again);if(kid.hearts<=0){busy=true;setTimeout(()=>{if(r===run)empty()},2500)}},
done:n=>{if(!q.guide&&!/page|passage|blend|teach|how/.test(q.t))tally(q,parts(q));busy=true;if(q.bad<2&&!q.guide)G.win++;if(!q.guide)kid.stars+=n;save();say(arabic(star.repeat(n)+(G.last?` <span>${G.last}</span>`:'')));beep(523,659,784);const slow=G.last?1400:0;G.last='';goOn(1800+slow)}})};
const answer=b=>{if(busy)return;const q=G.q[G.n],v=q.t==='num'?q.o[+b.id.slice(1)]:b.dataset.t.replace(/[<>]/g,x=>x==='<'?'&lt;':'&gt;').replace(/&amp;/g,'&'),many=q.t==='spell'||q.t==='sent',want=many?q.seq[q.at]:q.t==='find'?q.w:q.t==='num'?q.a:q.c;
if(v!==want){beep(220,180);b.classList.remove('no');void b.offsetWidth;b.classList.add('no');missed();
const lost=!q.bad++;if(lost)D.loseHeart(kid);save();oops(lost);b.disabled=true;$('.top b').innerHTML=`${heart(true)} ${kid.hearts}`;$('#msg').textContent=words().again;
// What the sum means, in pictures.
if(q.aid&&!$('.aid')&&$('.ask .sum'))$('.ask .sum').insertAdjacentHTML('afterend',`<span class="aid">${q.aid}</span>`);
$$('[data-t]').forEach(x=>x.classList.toggle('hint',((q.t==='num'?q.o[+x.id.slice(1)]:x.dataset.t)===want)&&x.style.visibility!=='hidden'));
if(kid.hearts<=0){busy=true;const r=run;setTimeout(()=>{if(r===run)empty()},2500)}return}
$$('.hint').forEach(x=>x.classList.remove('hint'));$('#msg').textContent='';
if(many){const s=$$('.slot')[q.at];s.textContent=v;s.classList.add('on');b.style.visibility='hidden';q.at++;/* A word or letter tapped too early may be the right one now. */$$('[data-t]').forEach(x=>{x.disabled=false});if(q.at<q.seq.length){if(q.num||q.whole)beep(620);else play(q.t==='spell'?'/'+v:v);return}}
good(q,b)};
const spoken=w=>{const T=(id,en)=>lang()?id:en;return String(w).replace(/[.,](?=\d{3})/g,'').replace(/&gt;/,T('lebih besar','is greater than')).replace(/&lt;/,T('lebih kecil','is less than')).replace(/−/g,'-')};
// Answers right alone (own) out of all answers (ask) in this level. A board has several steps, so each step counts.
const tally=(q,n)=>{G.ask+=n;G.own+=n>1?Math.max(0,n-q.bad):q.bad?0:1};
const parts=q=>q.need||(/whack|grab/.test(q.t)?6:(q.list||q.seq||q.hid||q.set||q.items||q.pairs||q.path||q.words||q.steps||[]).length||1);
const good=(q,b)=>{if(q.t!=='trace')tally(q,1);busy=true;if(b)b.classList.add('ok');if(!q.bad)G.win++;kid.stars++;save();beep(523,659,784);const w=q.t==='num'?q.after||q.a:q.t==='sent'?q.seq.join(' '):q.t==='trace'?(q.word?(q.i===q.word.length-1?q.word:''):NUM[+q.c]||(/\d/.test(q.c)?'zero':say2(WORD[q.c.toLowerCase()]))):say2(q.w||WORD[q.c]||q.c);const m=means(w);if($('#msg'))$('#msg').innerHTML=arabic(`<i>${star}</i> <span>${m?pair(w,m):w}</span>`);
const r=run;setTimeout(()=>{if(r===run)play(...(q.t==='spell'&&!q.num&&!q.whole?[...q.w].map(x=>'/'+x):[]),q.t==='num'?lang()+spoken(w):q.t==='pop'?q.say:(w&&q.L||'')+w,...(m?[aloud(m)]:[]))},350);goOn((m?Math.min(4500,900+m.length*65):0)+(q.t==='spell'&&!q.num&&!q.whole?3200:q.t==='num'?Math.min(4200,1700+String(w).length*55):q.t==='trace'&&q.word&&!w?700:2000))};
// ---- Speaking: tap the microphone and say it. A miss never costs a heart, and after three tries the child can move on ----
const speak=(q,h)=>{const r=run,model=()=>q.ask&&!q.bad?play(q.ask):play(q.w),here=()=>r===run&&!!$('#mic'),say=t=>{$('#msg').textContent=t};let stopRec=null,state='ready';
draw(h+`${card(pic(q.p),1)}${q.ask?`<h2>${q.ask}</h2>`:''}<p class="line said" id="line" ${q.ask?'hidden':''}>${q.w.split(' ').map(x=>`<span>${say2(x)}</span>`).join('')}</p><p id="msg" aria-live="polite">${U('Ketuk mikrofon, lalu ucapkan','Tap the microphone and speak')}</p><button class="mic" id="mic" aria-label="${U('Bicara','Speak')}">${svg(MIC)}</button><div class="row"><button class="sm" id="next">${em('⏭️',U('Lewati','Skip'))}</button></div>`);
$('#hear').onclick=()=>{if(state==='ready')model()};model();
const set=s=>{state=s;$('#mic').className='mic '+s;$('#hear').disabled=s!=='ready'};
const reveal=()=>{$('#line').hidden=false};
const enough=()=>{$('#next').innerHTML=em('➡️',U('Lanjut','Next'));$('#next').className='go'};
// No checking on this phone: hear the right words, then your own voice.
const echo=async()=>{hush();set('on');say(U('Bicara sekarang. Ketuk lagi kalau selesai.','Speak now. Tap again to stop.'));const o=await record(f=>{stopRec=f});stopRec=null;if(!here())return;
if(o.error)return fail(o.error);set('wait');reveal();say(U('Dengar: aku dulu, lalu kamu','Listen: first me, then you'));await play(q.w);if(!here())return URL.revokeObjectURL(o.url);
const a=new Audio(o.url);await new Promise(ok=>{a.onended=a.onerror=ok;a.play().catch(ok);setTimeout(ok,5000)});URL.revokeObjectURL(o.url);if(!here())return;
if(!q.echo){q.echo=true;G.of--;kid.stars++;save()}set('ready');beep(523,659);$('#msg').innerHTML=`${star} ${U('Bagus sekali!','Good speaking!')}`;enough()};
const fail=e=>{set('ready');if(e==='off'){say(U('Mikrofonnya mati. Minta orang dewasa mengizinkannya.','The microphone is off. Ask a grown-up to allow it for this game.'));enough()}else if(e==='none')say(U('Suaramu belum terdengar. Mendekat, lalu coba lagi.','I did not hear you. Come closer and try again.'));else if(e==='gone')say(U('Ketuk mikrofonnya lagi. Kamu akan mendengar suaramu.','Tap the microphone again. You will hear your own voice.'))};
let local=!checks();
$('#mic').onclick=async()=>{if(busy)return;if(stopRec)return stopRec();if(state!=='ready')return;if(local)return echo();
hush();set('on');say(U('Aku mendengarkan…','I am listening…'));const o=await listen();if(!here())return;if(o.error){if(o.error==='gone')local=true;return fail(o.error)}
const m=match(q.w,o.heard);reveal();$$('#line span').forEach((s,i)=>s.classList.toggle('on',m.ok||m.hit[i]));
if(m.ok){set('done');return good(q)}
q.bad++;set('ready');beep(330,294);if(q.bad>=3){if(q.bad===3){missed();save()}say(U('Bagus! Kamu boleh lanjut.','Good try! You can go on now.'));enough()}else say(U('Hampir! Dengar, lalu ucapkan lagi.','Almost! Listen, then say it again.'));play(q.w)}};
// ---- Memory cards: each pair is a picture and its word ----
const cards=(q,h)=>{const d=mix(q.set.flatMap(w=>[[w,1],[w,0]]));draw(h+`<p id="msg" aria-live="polite">${U('Buka dua kartu','Turn two cards')}</p><div class="mem" style="--n:${d.length>8?3:2}">${d.map(([w,p],i)=>`<button id="m${i}" data-m="${i}" aria-label="${U('Kartu','Card')} ${i+1}"></button>`).join('')}</div>`);
let open=[],left=q.set.length,lock=false;const face=i=>{const[w,p]=d[i],b=$('#m'+i);b.classList.add('up');b.setAttribute('aria-label',p?'Picture':w);b.innerHTML=p?svg(P[w]):`<b style="font-size:${Math.min(26,Math.round(150/w.length))}px">${w}</b>`};
$$('[data-m]').forEach(b=>b.onclick=()=>{const i=+b.dataset.m;if(lock||busy||b.classList.contains('up'))return;face(i);play(d[i][0]);open.push(i);if(open.length<2)return;const[x,y]=open,r=run;open=[];
if(d[x][0]===d[y][0]){beep(523,784);const w=d[x][0],m=means(say2(w));if(m){$('#msg').innerHTML=pair(say2(w),m);play(w,aloud(m))}for(const j of[x,y])$('#m'+j).classList.add('got');if(!--left){busy=true;kid.stars+=3;save();$('#msg').innerHTML=star.repeat(3)+(m?' '+pair(say2(w),m):'');setTimeout(()=>{if(r===run)step()},m?2800:1500)}}
else{lock=true;setTimeout(()=>{if(r!==run)return;for(const j of[x,y]){const c=$('#m'+j);c.classList.remove('up');c.innerHTML='';c.setAttribute('aria-label',`${U('Kartu','Card')} ${j+1}`)}lock=false},1300)}})};
// ---- Shopping list: read how many of each food, then join the number to the picture ----
const shop=(q,h)=>{const parts=q.list.map(([f,n])=>`${NUM[n]} ${n===1?f:FOOD[f]}`),text=`Hi! I am at the market. I want ${parts.slice(0,-1).join(', ')} and ${parts[parts.length-1]}.`;
draw(h+`<div class="box talk"><p>${text}</p><button class="ib red" id="hear" aria-label="${U('Dengar','Hear it')}">${spk}</button></div><p id="msg" aria-live="polite">${U('Ketuk angka, lalu makanannya','Tap a number, then its food')}</p><div class="join"><div>${q.left.map(n=>`<button class="tile" id="n${n}" data-n="${n}" aria-pressed="false">${n}</button>`).join('')}</div><div>${q.right.map(f=>`<button class="tile" id="f-${f}" data-f="${f}" aria-label="Picture of ${f}">${svg(P[f])}</button>`).join('')}</div></div>`);
$('#hear').onclick=()=>play(text);play(text);let pick=null,todo=q.list.length;const say=t=>{$('#msg').textContent=t};
$$('[data-n]').forEach(b=>b.onclick=()=>{if(busy||b.disabled)return;pick=b;$$('[data-n]').forEach(x=>x.setAttribute('aria-pressed',x===b));play(NUM[+b.dataset.n])});
$$('[data-f]').forEach(b=>b.onclick=()=>{if(busy||b.disabled)return;if(!pick)return say(U('Ketuk angkanya dulu','Tap a number first'));const n=+pick.dataset.n,f=b.dataset.f,ok=q.list.some(x=>x[0]===f&&x[1]===n);
if(!ok){beep(220,180);b.classList.add('no');setTimeout(()=>b.classList.remove('no'),400);missed();const lost=!q.bad++;if(lost)D.loseHeart(kid);save();oops(lost);$('.top b').innerHTML=`${heart(true)} ${kid.hearts}`;say(U(`Cari "${NUM[n]}" di daftar`,`Find "${NUM[n]}" in the list`));if(kid.hearts<=0){busy=true;const r=run;setTimeout(()=>{if(r===run)empty()},2500)}return}
for(const x of[pick,b]){x.disabled=true;x.classList.add('ok');x.insertAdjacentHTML('beforeend',`<small>${x===b?n:svg(P[f])}</small>`)}pick.setAttribute('aria-pressed',false);pick=null;beep(523,784);
if(!--todo){tally(q,q.list.length);busy=true;if(!q.bad)G.win++;kid.stars+=2;save();$('#msg').innerHTML=star.repeat(2);const r=run;setTimeout(()=>{if(r===run)step()},1500)}else play(`${NUM[n]} ${n===1?f:FOOD[f]}`)})};
// ---- Two players on one phone ----
let two={g:0,p:0,m:-1};
const twoMenu=()=>{const ks=S.kids.filter(k=>k!==kid);if(two.m>=ks.length)two.m=-1;return`<div class="box"><h2>${em('👥',U('Siapa lagi yang main?','Who else is playing?'))}</h2><div class="pickr">${ks.map((k,i)=>`<button class="sm" id="mate${i}" data-v="${i}" data-k2="m" aria-pressed="${two.m===i}">${esc(k.name)}</button>`).join('')}<button class="sm" id="guest" data-v="-1" data-k2="m" aria-pressed="${two.m===-1}">${U('Teman','A friend')}</button></div>
<h2>${em('🎮',U('Main apa?','Which game?'))}</h2><div class="pickr">${[em('🪢',U('Tarik tambang','Tug of war')),em('🐯🍖',U('Beri makan harimau, bersama-sama','Feed the tiger, as a team')),em('🏁',U('Balapan sampai 10','Race to 10'))].map((n,i)=>`<button class="sm" id="game${i}" data-v="${i}" data-k2="g" aria-pressed="${two.g===i}">${n}</button>`).join('')}</div>
<h2>${em('🤔',U('Soal apa?','Which questions?'))}</h2><div class="pickr">${PACKS.map((p,i)=>`<button class="sm" id="pack${i}" data-v="${i}" data-k2="p" aria-pressed="${two.p===i}">${U(p[3],p[0])}</button>`).join('')}</div></div><p>${U('Letakkan HP di tengah. Duduklah berhadapan.','Put the phone flat between you and sit on opposite sides.')}</p><div class="row"><button class="go" id="duogo">${em('▶️',U('Main','Play'))}</button></div>`};
const twoBind=()=>{$$('[data-k2]').forEach(b=>b.onclick=()=>{two[b.dataset.k2]=+b.dataset.v;const y=scrollY;map();scrollTo(0,y)});
$('#duogo').onclick=()=>{const m=S.kids.filter(k=>k!==kid)[two.m]||null;stop();mate=m;const r=run;
duo({T:U,race:two.g===2,team:two.g===1,pack:PACKS[two.p],a:kid,b:m,alive:()=>r===run,home:map,win:l=>{for(const[k,n]of l)if(k)k.stars+=n;save()}})}};
// ---- Tracing ----
const trace=(q,h)=>{const ss=STROKES[q.c],NS='http://www.w3.org/2000/svg';
const lo=q.c.toLowerCase(),voice=q.word?[(q.L||'')+q.word]:/\d/.test(q.c)?[NUM[+q.c]||'zero']:['/'+lo,say2(WORD[lo])];
draw(h+`${q.word?`<p class="wline">${[...q.word].map((x,i)=>`<span class="${i===q.i?'on':i<q.i?'was':''}">${x}</span>`).join('')}</p>`:''}<svg class="pad ${q.word?'less':''}" id="pad" viewBox="0 0 100 124" role="img" aria-label="${U('Tulis huruf','Trace the letter')} ${q.c}"><path d="M6 90H94" stroke="#e8452c" stroke-width="1"/><path d="M6 42H94" stroke="#2f9be0" stroke-width="1" stroke-dasharray="3 3"/>${ss.map(d=>`<path d="${d}" fill="none" stroke="#dfe8e2" stroke-width="13" stroke-linecap="round" stroke-linejoin="round"/>`).join('')}<g id="ink"></g><path id="dash" fill="none" stroke="#7fae9b" stroke-width="2" stroke-dasharray="1 5" stroke-linecap="round"/><circle id="dot" r="6.500" fill="#e8452c" stroke="#fff" stroke-width="2"/></svg><p id="msg" aria-live="polite">${U('Mulai dari titik merah','Start at the red dot')}</p><div class="row"><button class="sm" id="hear">${em('👂',U('Dengar','Hear it'))}</button><button class="sm" id="redo">${em('🔁',U('Ulangi','Start again'))}</button></div>`);
$('#hear').onclick=()=>play(...voice);if(!q.i)$('#hear').click();$('#redo').onclick=()=>show();
const pad=$('#pad'),dot=$('#dot'),dash=$('#dash');let s=0,pts=[],k=0,ink,down=false,tries=0;
const next=()=>{if(s>=ss.length){busy=true;dot.remove();dash.remove();return good(q)}
dash.setAttribute('d',ss[s]);const n=dash.getTotalLength(),m=Math.max(1,Math.round(n/2.5));pts=Array.from({length:m+1},(_,i)=>dash.getPointAtLength(n*i/m));k=0;ink=document.createElementNS(NS,'polyline');for(const[a,v]of Object.entries({fill:'none',stroke:'#0f7a55','stroke-width':11,'stroke-linecap':'round','stroke-linejoin':'round'}))ink.setAttribute(a,v);$('#ink').append(ink);place()};
const place=()=>{const p=pts[Math.min(k,pts.length-1)];dot.setAttribute('cx',p.x);dot.setAttribute('cy',p.y);if(k)ink.setAttribute('points',pts.slice(0,k+1).map(p=>`${p.x},${p.y}`).join(' '))};
// The ink moves only when the finger is close to the next point, so strokes go the right way and in order.
const at=e=>{const b=pad.getBoundingClientRect();return{x:(e.clientX-b.left)/b.width*100,y:(e.clientY-b.top)/b.height*124}};
const move=p=>{let c=0;while(k<pts.length&&c++<8&&Math.hypot(p.x-pts[k].x,p.y-pts[k].y)<12+Math.min(12,tries*3))k++;place();if(k>=pts.length){down=false;tries=0;s++;beep(500+s*90);next()}};
pad.onpointerdown=e=>{if(busy)return;e.preventDefault();try{pad.setPointerCapture(e.pointerId)}catch(x){}down=true;move(at(e))};
pad.onpointermove=e=>{if(!down||busy)return;for(const x of(e.getCoalescedEvents&&e.getCoalescedEvents().length?e.getCoalescedEvents():[e])){if(!down)break;move(at(x))}};
// Every time the finger is lifted before the end, it may be a little further from the line.
pad.onpointerup=pad.onpointercancel=()=>{if(down)tries++;down=false};next()};
// ---- End of a level ----
// A heart is won with every 3rd level passed for the first time, together with the chest, and by beating a boss for the first time. Never more than one for one level.
const finish=()=>{const{c,i,fix}=G,all=G.of,r=all?G.win/all:1,boss=G.boss,v0=c.levels[i],shut=!v0.x&&settle(kid,base(v0.k),G.own,Math.max(G.ask,all),!!fix),left=fix?holes(kid,fix.k):0,good=fix?shut:!(little(kid)||c.early)||!G.ask||G.own/G.ask>=GOOD,won=boss===undefined?good:G.own>=G.hp*.8,s=boss!==undefined?won?3:1:r>=.9?3:r>=.6?2:1,kk=key(c,i),was=boatNo({stars:G.from});stop();
const best=kid.best[kk]||0;if(won)kid.best[kk]=Math.max(kid.best[kk]||0,s);const beat=boss!==undefined&&won&&!best;if(beat){kid.stars+=25}const sub=c.sub||'eng',how=judge(kid,sub,c.id,kk,G.own,G.ask,!!fix),plan0=subject(kid,sub);plan0.r=fix?0:(plan0.r||0)+1;if(shut&&fix)kid.stars+=10;if(!kid.open.pick&&!G.redo)planned(c);const full=c.early?0:[0,1,2].filter(d=>inTier(c,d).every(j=>kid.best[key(c,j)])).length,cup=newCup(kid,c.id,Math.max(full,beat?boss+1:0)),life=won&&!best&&(beat||levelsDone(kid)%PER===0)&&D.winHeart(kid),ship=boatNo(kid);save();
// The next level: the same one again when it did not count yet; an Early level that is behind the child is skipped.
const nx=c.early?c.levels.findIndex((l,j)=>j>i&&!past(kid,l)):i+1,after=fix?shut?undefined:i:boss===undefined&&!won&&!best?i:nx>0&&nx<c.levels.length?nx:undefined,at=nowSubs(kid),mine=c.sub||'eng',auto=kid.open.pick?null:nextUp(kid,!at.length||at.includes(mine)?mine:at[0]),on=auto||after!==undefined,on1=()=>auto?start(auto.c,auto.i,auto.redo,auto.fix):fix?start(c,after,kid.weak[fix.k][2]+1,1):start(c,after),
// After some levels the child moves a little first (moves.js).
k0=kid,go=()=>breakTime()?moveBreak({draw,U,kid:k0,wear:wearOf(k0),go:on1,prize(){k0.stars++;save()}}):on1();finished();
const m=fix?shut?U('Kapalmu utuh lagi!','Your boat is whole again!'):left<fix.n?U('Lubangnya berkurang!','Fewer holes now!'):U('Kapalnya masih bocor. Nanti kita tambal lagi.','The boat still has holes. We will fix it again later.'):boss!==undefined?won?U('Bosnya menyerah!','The boss gives up!'):U('Bosnya masih kuat. Ayo coba lagi!','The boss is still strong. Try again!'):how==='pass'?U('Kamu sudah bisa sendiri!','You can do it by yourself!'):U(['Bagus, coba terus!','Hebat!','Luar biasa!'][s-1],['Good try!','Well done!','Amazing!'][s-1]),w=G.win,next=on?{label:em('➡️',kid.open.pick?after===i?U('Coba lagi','Try again'):U('Level berikutnya','Next level'):U('Lanjut','Next')),go}:null,n=chests(kid)?PER:toChest(kid),big=cup||ship>was;G=null;
draw(`<h1>${boss!==undefined?m:cup?U('Piala baru!','A new trophy!'):ship>was?U('Kapal baru!','A new boat!'):m}</h1><div class="big happy win ${!cup&&ship>was?'wide':''}">${cup?cupOf(cup):ship>was?arrive(kid,ship):fix?leaky(ship,left,fix.n,kid):boss!==undefined&&!won?svg(P[BOSS[boss][0]]):whole(kid.fur,wearOf(kid),1)}</div>${fix?`<p class="life" aria-label="${U('Lubang di kapal','Holes in the boat')}: ${fix.n}, ${U('sekarang','now')} ${left}">🕳️ <b>${fix.n}</b> ➡️ <b>${left}</b>${shut?` ${star} <b>+10</b>`:''}</p>`:''}${beat?`<p class="life">${star} <b>+25</b> ${smallChest.replace('<svg','<svg class="st"')} <b>+1</b></p>`:''}${big?`<p class="big1"><b>${cup?c.name:BOATS[ship][S.set.menu==='en'?1:2]}</b></p>`:''}<p class="stars3" aria-label="${s} ${U('bintang','stars')}">${[1,2,3].map(x=>`<i class="${x<=s?'on':''}" style="animation-delay:${x*260}ms">${star}</i>`).join('')}</p>${all?`<p><b>${U(`${w} dari ${all} langsung benar`,`${w} of ${all} right first time`)}</b></p>`:''}
${wonHeart(life,U)}<div class="tochest" role="img" aria-label="${n} / ${PER}">${Array.from({length:PER},(_,x)=>`<i class="${x<n?'on':''}">${x<n?'✓':''}</i>`).join('')}${smallChest}</div>${auto&&!chests(kid)?`<p>${auto.sub!==(c.sub||'eng')?U('Sekarang waktunya','Now it is time for')+' '+subName(auto.sub):auto.fix?U('Tambal kapal','Fix the boat'):auto.redo||auto.c.id===c.id&&auto.i===i?U('Coba lagi, soal baru','Try again, new questions'):auto.c.id===c.id?U('Level berikutnya','Next level'):U('Topik baru','New topic')}: <b>${auto.c.name}</b></p>`:''}
<div class="row">${ship>was?`<button class="go" id="toisle">${em('🏝️',isleName(ship,S.set.menu!=='en'))}</button>`:''}${chests(kid)?chestBtn():''}${on?`<button class="go ${chests(kid)?'alt':''}" id="next">${next.label}</button>`:''}<button class="go alt" id="again" aria-label="${U('Ulangi level ini','Play this level again')}">${em('🔁','')}</button><button class="go alt" id="home" aria-label="${U('Beranda','Home')}">${em('🏠','')}</button></div>${s===3||big?confetti(beat?60:26):''}`);
if(big)fanfare();else beep(523,659,784,1047);play(uiLang()+`${m} ${cup?U('Kamu mendapat piala baru!','You won a new trophy!'):ship>was?U('Kamu mendapat kapal baru!','You have a new boat!'):''} ${ship>was?U(`Kapalmu sampai di ${isleName(ship,1)}!`,`Your boat has reached ${isleName(ship,0)}!`):''} ${life==='stars'?U(`Hatimu sudah ${D.MOST}, jadi kamu mendapat ${D.SWAP} bintang.`,`You already have ${D.MOST} hearts, so you get ${D.SWAP} stars.`):life?U('Kamu mendapat satu hati.','You get one more heart.'):''} ${chests(kid)?U('Ada peti harta untukmu! Ketuk petinya.','There is a treasure chest for you! Tap the chest.'):how==='again'&&auto&&auto.redo&&!auto.fix?U('Ayo coba lagi dengan soal baru. Ketuk panah.','Let us try again with new questions. Tap the arrow.'):on?s<3?U('Ketuk panah untuk lanjut, atau tombol putar untuk mencoba lagi.','Tap the arrow to go on, or the round arrows to try again.'):U('Ketuk panah untuk lanjut.','Tap the arrow to go on.'):''}`.replace(/ +/g,' ').trim());if($('#chest'))$('#chest').onclick=()=>openChest(rewards(next));if($('#toisle'))$('#toisle').onclick=()=>island(rewards(),ship);if($('#next'))$('#next').onclick=go;if($('#again'))$('#again').onclick=()=>fix&&!shut?start(c,i,kid.weak[fix.k][2]+1,1):start(c,i,(kid.redo[sub]||{}).n||1);$('#home').onclick=map;Cloud.sync()};
// Child's phone: swap results and rules with the family account every 30 seconds while it is in use.
const swap=async()=>{const n=S.kids.length;if(Cloud.role!=='child')return;Cloud.playing(kid?kid.id:'');await Cloud.sync();if(kid&&!S.kids.includes(kid)||!S.kids.length||S.kids.length!==n&&!kid)who();else keepUp()};
setInterval(()=>{if(!document.hidden)swap()},3e4);
document.addEventListener('visibilitychange',()=>{if(document.hidden){hush();if(Cloud.role==='child')Cloud.push()}else swap()});
D.loadVoices();
draw(`<h1>Kapten Rimau</h1><div class="big">${captain()}</div><p id="load">${U('Sebentar, ya…','Loading…')}</p>`);
steady(()=>kid);easyTap(()=>kid&&!document.body.classList.contains('grown'));
// Which release this phone runs: the name of its saved files (V in sw.js). The grown-ups page shows it.
if(window.caches)caches.keys().then(k=>{Cloud.release(Math.min(...k.map(x=>+(/^tiger-(\d+)$/.exec(x)||[])[1]).filter(Boolean)))}).catch(()=>{});
// A new release: the phone or computer fetches it by itself, and the page opens again as soon as nobody is in a level or typing.
const keepNew=()=>{const sw=navigator.serviceWorker,had=sw.controller;let fresh=false;const swapIn=()=>{if(fresh&&!$('.ghead')&&!G&&!mate&&!busy&&!$('form,.chest,select:focus,textarea,#tg'))location.reload()};
sw.addEventListener('controllerchange',()=>{if(had)fresh=true;swapIn()});setInterval(swapIn,5e3);
sw.register('sw.js',{updateViaCache:'none'}).then(r=>{const look=()=>{if(!document.hidden&&r)r.update().catch(()=>{})};document.addEventListener('visibilitychange',look);setInterval(look,9e5)}).catch(()=>{})};
Cloud.boot().then(r=>{D.keep.on=r!=='parent';who();if(r==='child')swap();famOn()}).catch(()=>{if(S.kids.length&&Cloud.links().length){who()}else $('#load').textContent=U('Permainan belum bisa dibuka. Periksa internet, lalu buka lagi.','The game could not start. Check the internet and open it again.')});
if('serviceWorker'in navigator&&window.isSecureContext&&!/claude/.test(location.hostname))keepNew();
if(navigator.storage&&navigator.storage.persist)navigator.storage.persist().catch(()=>{});
