// Playing together from several phones of one family: a race for places, and a team boat. Every player gets questions at their own level.
// One document, families/{family}/room/now, holds the game. Each phone writes only its own player in it and listens for the others. The rules are in firestore.rules.
import{star,spk,svg,P,cub,whole,AVS}from'./art.js';
import{wearOf,boat,boatNo,isleAt,ISLES,treasure}from'./loot.js';
import{confetti,fanfare,smallChest}from'./isle.js';
import{beep,play}from'./sound.js';
import{guide as U}from'./quiz.js';
import{em}from'./signs.js';
import{FACT}from'./facts.js';
import{$,$$,esc,draw,quick,arabic,long}from'./app.js';
import*as D from'./store.js';
import{g}from'./store.js';
import*as Cloud from'./cloud.js';
import{LIMIT,AWAY,MAXP,farOf,newPace,order,prizeOf,STARS,TEAM,crew,over}from'./race.js';
const say=(id,en)=>play(U('id:','')+U(id,en));
const X='<svg viewBox="0 0 24 24" width="24"><path d="M5 5l14 14M19 5L5 19" stroke="#12343b" stroke-width="4" stroke-linecap="round"/></svg>';
let F,db,ref,room=null,host=null,uid='',fam='';
// host: {kid(): the child on this phone or null, map(), level(): is a level going on, resting(): may this child not play now, changed()}
export const ready=()=>!!ref;
// ---- The database ----
const load=async()=>{if(F)return;const[a,b,c]=await Promise.all([import('./vendor/firebase-app.js'),import('./vendor/firebase-auth.js'),import('./vendor/firebase-firestore.js')]);F=c;db=F.getFirestore(a.getApp());load.auth=b.getAuth(a.getApp());if(Cloud.local())F.connectFirestoreEmulator(db,'localhost',8080)};
let off=null,wait=0;// After a refusal the phone tries again in five minutes.
// Starts listening. Without the new rules, or without internet, nothing happens and the buttons stay hidden.
export const listen=async h=>{host=h;const f=Cloud.famId();if(!f||busyL||off&&f===fam||!off&&f===denied&&Date.now()<wait)return;stopListen();busyL=true;
try{await load();uid=load.auth.currentUser.uid;if(Cloud.role==='child')await F.setDoc(F.doc(db,'families',f,'members',uid),{kid:Cloud.links()[0].k});
fam=f;const r=F.doc(db,'families',f,'room','now');off=F.onSnapshot(r,s=>{const first=!ref;ref=r;room=s.exists()?s.data({serverTimestamps:'estimate'}):null;if(first)host.changed();heard()},()=>{const was=ref;refuse(f);off=ref=room=null;ringOff();if(was)host.changed()})}catch(e){ref=null;refuse(f)}busyL=false};
let denied='',busyL=false;const refuse=f=>{denied=f;wait=Date.now()+3e5};
export const stopListen=()=>{if(off)off();off=ref=room=null;fam='';ringOff()};
const put=o=>F.updateDoc(ref,o).catch(()=>{}),mine=(o,id=me.id)=>put(Object.fromEntries(Object.entries(o).map(([k,v])=>[`p.${id}.${k}`,v])));
const age=r=>Date.now()-(r.at&&r.at.toMillis?r.at.toMillis():0);
// A game that nobody closed does not block the next one.
const fresh=r=>!!r&&(r.state==='open'&&age(r)<3e5||r.state==='go'&&age(r)<LIMIT+12e4)&&(r.state==='open'&&r.by[0]==='h'||Object.values(r.p).some(p=>!p.out));
// ---- Who plays on this phone ----
const PARENT='kapten-together';
const grown=()=>{try{return JSON.parse(localStorage.getItem(PARENT))}catch(e){return null}};
let me=null;// {id, k: the child, or the grown-up as a player, old}
const player=()=>{const k=host.kid();if(k)return{id:k.id,k,old:false};const g=grown();return g&&{id:'g'+uid,k:{...g,stars:0,best:{},open:{from:2},loot:{own:{},wear:g.wear||{},isle:{},page:{},tro:{}}},old:true}};
const card=m=>({name:m.k.name,fur:m.k.fur,wear:wearOf(m.k),boat:m.old?6:boatNo(m.k),old:m.old,n:0,ms:0,end:0,hb:0,out:false,far:farOf(m.old?m.k.pace:m.k.pace,m.k.open.from||0,m.old,m.k.open.far||0)});
const ship=(p,up)=>`<svg viewBox="0 0 200 200" aria-hidden="true">${boat(Math.max(0,Math.min(6,p.boat|0)),{fur:+p.fur||0,loot:{wear:p.wear||{}}},up)}</svg>`;
// ---- Open or join ----
let joining=false,pend=null;
const enter=async(g,only)=>{if(joining||!ref)return;me=only?null:player();if(!only&&!me)return;joining=true;ringOff();const id=crypto.randomUUID();
try{const at=await F.runTransaction(db,async t=>{const s=await t.get(ref),r=s.exists()?s.data():null;if(r&&fresh(r)){if(r.state==='go'&&!(me&&r.p[me.id]&&!r.p[me.id].out))return'busy';if(r.state==='open'&&me){if(!r.p[me.id]&&Object.keys(r.p).length>=MAXP)return'full';t.update(ref,{[`p.${me.id}`]:card(me)})}return'in:'+r.id}
t.set(ref,{id,g,by:me?me.id:'h'+uid,who:me?me.k.name:'',fur:me?me.k.fur:0,at:F.serverTimestamp(),state:'open',p:me?{[me.id]:card(me)}:{}});return'in:'+id});
joining=false;if(at.slice(0,3)!=='in:'){me=null;note(at==='full'?U('Kapalnya sudah penuh.','All boats are taken.'):U('Mereka sedang bermain. Tunggu sebentar, ya.','They are playing now. Wait a moment.'));return}
watching=!me;pend=at.slice(3);if(room)heard()}catch(e){joining=false;note(U('Tidak ada internet. Coba lagi nanti.','No internet. Try again later.'))}};
const note=t=>{const n=$('#tnote');if(n)n.textContent=t;play(U('id:','')+t)};
let watching=false,view=null;
const inside=()=>!!room&&(watching||!!me&&!!room.p[me.id]&&!room.p[me.id].out);
const leave=()=>{if(me&&room&&room.p[me.id]&&room.state!=='done')mine({out:true});else if(watching&&room&&room.state==='open')put({state:'done'});quit();host.map()};
const quit=()=>{if(view)view.stop();view=null;me=null;watching=false;pend=null};
// What to do when the game changes.
const heard=()=>{if(joining)return;if(pend){if(!room||room.id!==pend||!inside())return;pend=null}if(!room)return ringOff();if(!inside()){ring();return}ringOff();
if(view&&view.id===room.id&&view.state===room.state)return view.show();if(view&&view.id===room.id&&view.over)return;
if(room.state==='open')lobby();else if(room.state==='go')game();else if(view)view.show();else quit()};
// ---- The phone rings ----
let rang='';
const ringOff=()=>{const e=document.getElementById('ring');if(e)e.remove()};
const ring=()=>{const k=host.kid(),open=room.state==='open'&&fresh(room),again=k&&room.state==='go'&&fresh(room)&&room.p[k.id]&&!room.p[k.id].out;
if(!open&&!again||host.resting()||Cloud.role==='parent'&&!document.querySelector('.ghead'))return ringOff();if(rang===room.id+room.state)return;if(document.getElementById('ring'))ringOff();rang=room.id+room.state;
const d=document.createElement('div'),team=room.g==='team',who=room.who||U('Ayah atau Ibu','A parent');d.id='ring';d.setAttribute('role','alertdialog');d.setAttribute('aria-label',U('Ajakan bermain','An invitation to play'));
d.innerHTML=`<span class="rface">${cub(+room.fur||0,room.p[room.by]?.wear)}</span><span class="rtxt"><b>${esc(who)}</b>${team?U('mengajak naik kapal bersama!','asks you to sail together!'):U('mengajak balapan!','asks you to race!')}</span><button class="go" id="rin" aria-label="${U('Ikut','Join')}">${em(team?'⛵':'🏁',U('Ikut','Join'))}</button><button class="ib" id="rno" aria-label="${U('Tidak sekarang','Not now')}">${X}</button>`;document.body.append(d);
navigator.vibrate?.([200,100,200]);beep(659,784,659,784,1047);if(!host.level()&&!host.quiet())setTimeout(()=>{if(d.isConnected)say(`${who} ${team?'mengajak naik kapal bersama':'mengajak balapan'}! Ketuk tombol merah untuk ikut.`,`${who} ${team?'asks you to sail together':'asks you to race'}! Tap the red button to join.`)},900);
d.querySelector('#rno').onclick=ringOff;d.querySelector('#rin').onclick=()=>{if(!player()){ringOff();return askName(()=>enter(room.g))}host.leaveLevel();enter(room.g)};
setTimeout(()=>{if(d.isConnected)d.remove()},6e4)};
// ---- Choose a game ----
export const menu=()=>{draw(`<div class="top"><button class="ib" id="back" aria-label="${U('Kembali','Back')}"><svg viewBox="0 0 24 24"><path d="M15 4l-8 8 8 8" fill="none" stroke="#12343b" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg></button><h2 style="flex:1">${U('Main bersama keluarga','Play with the family')}</h2><button class="ib red" id="help" aria-label="${U('Dengar','Listen')}">${spk}</button></div>${pickTwo()}<p id="tnote" aria-live="polite"></p>`);
const t=()=>say('Mau balapan, atau naik satu kapal bersama? HP keluargamu akan berdering.','Do you want to race, or sail one boat together? The phones of your family will ring.');$('#help').onclick=t;t();$('#back').onclick=host.map;bindTwo()};
const pickTwo=()=>{const k=host.kid()||{fur:0,loot:{wear:{}}},o={fur:0,loot:{wear:{head:'captain'}}};return`<div class="two2"><button id="grace"><svg viewBox="0 0 320 170" aria-hidden="true"><path d="M0 0h320v170H0z" fill="#aee9f0"/><path d="M0 60h320v110H0z" fill="#19b2c9"/><svg x="10" y="2" width="96" height="96" viewBox="0 0 200 200">${boat(2,o)}</svg><svg x="96" y="62" width="108" height="108" viewBox="0 0 200 200">${boat(3,k)}</svg><g transform="translate(232 40)"><path d="M0 0v110" stroke="#7a431b" stroke-width="7" stroke-linecap="round"/><path d="M4 0h60v40H4z" fill="#fff"/><path d="M4 0h15v10H4zM34 0h15v10H34zM19 10h15v10H19zM49 10h15v10H49zM4 20h15v10H4zM34 20h15v10H34zM19 30h15v10H19zM49 30h15v10H49z" fill="#12343b"/></g></svg><b>${em('🏁',U('Balapan','Race'))}</b></button>
<button id="gteam"><svg viewBox="0 0 320 170" aria-hidden="true"><path d="M0 0h320v170H0z" fill="#ffe7a0"/><path d="M0 84h320v86H0z" fill="#19b2c9"/><ellipse cx="282" cy="92" rx="54" ry="14" fill="#ffe2a0"/><svg x="250" y="24" width="66" height="66" viewBox="0 0 100 100">${P.palmT}</svg>${crewBoat([k,o].map(x=>({fur:x.fur,wear:wearOf(x)})),40,0,170)}</svg><b>${em('⛵',U('Satu kapal','One boat'))}</b></button></div>`};
const bindTwo=only=>{$('#grace').onclick=()=>enter('race',only&&only());$('#gteam').onclick=()=>enter('team',only&&only())};
// One boat with everybody on it.
const crewBoat=(ps,x,y,w)=>`<svg x="${x}" y="${y}" width="${w}" height="${w}" viewBox="0 0 200 200">${boat(4).replace(/<path d="M10 138h180/,m=>ps.slice(0,6).map((p,i,a)=>`<g transform="translate(${100-(a.length-1)*15+i*30-29} ${i%2?66:74})"><svg width="58" height="66" viewBox="-2 -24 104 128">${cub(+p.fur||0,p.wear||{}).replace(/^<svg[^>]*>|<\/svg>$/g,'')}</svg></g>`).join('')+m)}</svg>`;
// ---- Waiting for the others ----
const lobby=()=>{if(view)view.stop();const id=room.id,team=room.g==='team';draw(`<div class="top" id="tg"><button class="ib" id="back" aria-label="${U('Keluar','Leave')}">${X}</button><h2 style="flex:1">${team?em('⛵',U('Satu kapal','One boat')):em('🏁',U('Balapan','Race'))}</h2><span style="width:52px"></span></div><div class="dockp" id="dockp"></div><p id="tnote" class="big1" aria-live="polite"></p><div class="row" id="lgo"></div>`);$('#back').onclick=leave;
let n=0;view={id,state:'open',stop(){},show(){const ps=Object.entries(room.p).filter(x=>!x[1].out),boss=me&&room.by===me.id||watching||!room.p[room.by]&&!/^h/.test(room.by)||room.p[room.by]&&room.p[room.by].out;
$('#dockp').innerHTML=ps.map(([i,p])=>`<div class="${me&&i===me.id?'me':''}">${ship(p)}<b>${esc(p.name)}</b></div>`).join('')+(ps.length<MAXP?`<div class="wait0">${em('📱','')}<b>…</b></div>`:'');
if(ps.length>n&&n)beep(523,784);const enough=ps.length>1;$('#lgo').innerHTML=boss?`<button class="go ${enough?'glow':''}" id="tgo" ${enough?'':'disabled'}>${em('▶️',U('Mulai','Start'))}</button>`:'';
if(n!==ps.length||!n){const t=!enough?U('HP keluargamu berdering. Tunggu temanmu, ya.','The phones of your family are ringing. Wait for the others.'):boss?U('Semua siap? Ketuk Mulai.','Is everybody ready? Tap Start.'):U('Tunggu sebentar. Permainan segera mulai.','Wait a moment. The game starts soon.');$('#tnote').textContent=t;play(U('id:','')+t)}n=ps.length;
if($('#tgo'))$('#tgo').onclick=()=>{$('#tgo').disabled=true;put({state:'go',at:F.serverTimestamp()})}}};view.show()};
// ---- The game ----
const game=()=>{if(view)view.stop();const id=room.id,g=room.g,team=g==='team',m=me,mineP=m&&room.p[m.id],little=m&&!m.old&&!(m.k.open.from||0),from=performance.now()-(mineP?mineP.ms:0),now=()=>performance.now()-from;
let q=null,busy=true,done=false,beat=0,right=mineP?mineP.n:0,end=mineP?mineP.end:0,last={},snap=room.p,timer,warned=false;
draw(`<div class="top" id="tg"><button class="ib" id="back" aria-label="${U('Keluar','Leave')}">${X}</button><div class="lanes2 ${team?'crew':''}" id="lanes"></div></div><div class="tq" id="tq"></div>`);
document.getElementById('app').classList.add('tgame');$('#back').onclick=leave;const root=$('#tg'),alive=()=>root.isConnected;
// A phone that has been silent for a while is not waited for. It counts again as soon as it answers.
const people=()=>Object.fromEntries(Object.entries(snap).map(([i,p])=>{const h=last[i];if(!h||h.hb!==p.hb)last[i]={hb:p.hb,at:performance.now()};return[i,{...p,...(m&&i===m.id?{n:right,end}:{}),gone:!(m&&i===m.id)&&!p.end&&performance.now()-last[i].at>AWAY}]}));
const isle=m&&!m.old?isleAt(m.k):0,land=`<i class="isl"><svg viewBox="0 0 100 100" aria-hidden="true"><ellipse cx="50" cy="82" rx="48" ry="16" fill="${ISLES[isle].c[3]}"/><ellipse cx="50" cy="78" rx="38" ry="11" fill="${ISLES[isle].c[4]}"/><svg x="16" y="4" width="68" height="76" viewBox="0 0 100 100">${P[ISLES[isle].top]}</svg></svg></i>`;
const lanes=()=>{const ps=people(),ids=Object.keys(ps).filter(i=>!ps[i].out).sort((a,b)=>(m&&b===m.id)-(m&&a===m.id)||(a<b?-1:1));if(team){const at=crew(ps);if(!$('.crewb')||$('.crewb').dataset.n!==ids.join())$('#lanes').innerHTML=`<div class="lane2"><span class="crewb" data-n="${ids.join()}"><svg viewBox="0 0 200 200" aria-hidden="true">${crewBoat(ids.map(i=>ps[i]),0,0,200)}</svg></span>${land}</div>`;$('.crewb').style.setProperty('--x',at);$('#lanes').setAttribute('aria-label',Math.round(at*100)+'%');return}
$('#lanes').style.setProperty('--h',ids.length>4?'40px':ids.length>2?'54px':'70px');if($('#lanes').dataset.n!==ids.join()){$('#lanes').dataset.n=ids.join();$('#lanes').innerHTML=ids.map(i=>`<div class="lane2 ${m&&i===m.id?'me':''}" data-p="${esc(i)}"><span>${ship(ps[i])}</span><small>${esc(ps[i].name)}</small>${land}</div>`).join('')}
$$('.lane2').forEach(e=>{const p=ps[e.dataset.p];e.firstChild.style.setProperty('--x',p.end?1:Math.min(1,p.n/p.far));e.classList.toggle('home',!!p.end);e.classList.toggle('zz',p.gone)})};
const send=(o={})=>{if(m)mine({n:right,ms:Math.round(now()),end,hb:++beat,...o},m.id)};
const ask=()=>{if(!alive()||done)return;busy=false;q=quick(m.k,m.old);const o=q.o,p=q.pics||q.t==='find'||String(o[0])[0]==='<',big=Math.max(...o.map(x=>String(x)[0]==='<'?0:long(String(x).replace(/&\w+;/g,'.'))));
$('#tq').innerHTML=arabic(`<button class="pic ask" id="hear" aria-label="${U('Dengar lagi','Hear it again')}">${q.ask}<span class="sp">${spk}</span></button><div class="opts ${!p&&big>13?'one':''} ${o.length===3&&big<6?'tri':''}">${o.map((x,i)=>`<button class="tile ${String(x)[0]==='<'?'shp':q.pics||q.t==='find'?'':big<4?'':big>8?'long xl':'long'}" id="a${i}" data-i="${i}" ${p?`aria-label="${U('Gambar','Picture')} ${i+1}"`:''}>${q.pics||q.t==='find'?svg(P[x]):x}</button>`).join('')}</div>`);
const tell=()=>play(...q.say);$('#hear').onclick=tell;if(little||q.hear)tell();else play();$$('[data-i]').forEach(b=>b.onclick=()=>tap(b))};
const tap=b=>{if(busy||done||!alive())return;busy=true;const ok=q.o[+b.dataset.i]===q.a;
if(ok){b.classList.add('ok');right++;beep(523,659,784);if(!team&&right>=room.p[m.id].far&&!end){end=Math.max(1,Math.round(now()));send();lanes();return arrived()}send();lanes();check();setTimeout(ask,450);return}
b.classList.add('no');beep(220,180);$$('[data-i]').forEach(x=>{if(q.o[+x.dataset.i]===q.a)x.classList.add('hint')});setTimeout(ask,1800)};// A wrong answer means a short wait, so guessing does not win.
const cheer=()=>{$('#tq').innerHTML=`<div class="big happy win">${whole(m.k.fur,wearOf(m.k),1)}</div><h1>${U('Kamu sampai!','You arrived!')}</h1><p class="big1">${U('Beri semangat yang lain!','Cheer for the others!')}</p>`};
const arrived=()=>{cheer();fanfare();say('Kamu sampai di pulau! Beri semangat yang lain!','You reached the island! Cheer for the others!');check()};
const check=()=>{if(done||!alive())return;const ps=people();if(room&&room.id===id&&room.state==='done'||over(g,ps,now()))finish(ps)};
const finish=ps=>{done=true;busy=true;clearInterval(timer);view.over=true;if(m)mine({n:right,ms:Math.round(now()),end,hb:++beat},m.id);if(room&&room.id===id&&room.state==='go')put({state:'done'});if(!m&&!team&&!order(ps).length)return leave();setTimeout(()=>{if(alive())(team?teamEnd:podium)(ps)},700)};
const prize=(p,ms)=>{const k=m.k,out={};if(m.old){const s=grown();localStorage.setItem(PARENT,JSON.stringify({...s,pace:newPace(s.pace,right,ms)}));return out}
if(k.lastRace===id)return out;k.lastRace=id;const was=k.pace&&k.pace.best;k.pace=newPace(k.pace,right,ms);out.better=was&&k.pace.best>was;out.stars=team?TEAM:STARS[p];k.stars+=out.stars;if((team||p===1||p===2)&&daily(k))out.gift=treasure(k);D.save();Cloud.sync();return out};
const gift=(p,z)=>`<p class="life" id="tprize">${p?smallChest.replace('<svg',`<svg class="st c${p}"`):''} ${star} <b>+${z.stars}</b>${z.gift?` <span class="tgift">${svg(P[z.gift])}</span> <b>${FACT[z.gift][U(2,0)]}</b>`:''}</p>`;
const ends=other=>{$('#tagain').onclick=()=>again(g);$('#tother').onclick=()=>again(other);$('#thome').onclick=()=>{quit();host.map()}};
const again=g=>{const w=watching;if(view)view.stop();view=null;enter(g,w)};
const row=other=>`<p id="tnote" aria-live="polite"></p><div class="row"><button class="go" id="tagain">${em('🔁',U('Lagi','Again'))}</button><button class="go alt" id="tother">${other==='team'?em('⛵',U('Satu kapal','One boat')):em('🏁',U('Balapan','Race'))}</button><button class="go alt" id="thome" aria-label="${U('Beranda','Home')}">${em('🏠','')}</button></div>`;
// The three first places on a stand, everybody else next to it. Nobody is called last.
const podium=ps=>{const l=order(ps),top=l.slice(0,3),rest=l.slice(3),in3=m?l.indexOf(m.id):-1,p=m?prizeOf(ps,m.id):0,z=m?prize(p,ps[m.id].end||now()):null,one=i=>`<div class="pl${i+1} ${m&&top[i]===m.id?'me':''}">${whole(+ps[top[i]].fur||0,ps[top[i]].wear,1)}<b>${esc(ps[top[i]].name)}</b><i>${i+1}</i></div>`;
const head=in3===0?U('Kamu juara 1!','You are first!'):in3===1?U('Kamu juara 2!','You are second!'):in3===2?U('Kamu juara 3!','You are third!'):m?U('Hebat, kamu ikut berlayar!','Well done, you sailed the whole race!'):U('Semua sudah sampai!','The race is over!'),good=z&&(z.better?U('Kamu lebih cepat dari sebelumnya!','You were faster than ever before!'):U(`${right} jawaban benar!`,`${right} right answers!`));
document.getElementById('app').classList.remove('tgame');draw(`<h1 id="tg">${head}</h1><div class="podium">${[1,0,2].filter(i=>top[i]).map(one).join('')}</div>${rest.length?`<div class="fans">${rest.map(i=>`<div class="${m&&i===m.id?'me':''}">${whole(+ps[i].fur||0,ps[i].wear,1)}<b>${esc(ps[i].name)}</b></div>`).join('')}</div>`:''}${good?`<p class="big1"><b>${good}</b></p>`:''}${z&&z.stars?gift(p,z):''}${row('team')}${confetti(in3===0?60:26)}`);
ends('team');fanfare();if(m)play(U('id:','')+`${head} ${good}${z.gift?' '+U(`Kamu mendapat ${FACT[z.gift][2]}!`,`You got this: ${FACT[z.gift][0]}!`):''}`)};
const teamEnd=ps=>{const z=m?prize(0,now()):null,t=U('Kalian sampai bersama!','You got there together!');document.getElementById('app').classList.remove('tgame');
draw(`<h1 id="tg">${t}</h1><svg class="sea" viewBox="0 0 360 210" aria-hidden="true"><path d="M0 0h360v210H0z" fill="#aee9f0"/><path d="M0 120h360v90H0z" fill="#19b2c9"/><ellipse cx="280" cy="150" rx="96" ry="30" fill="#ffe2a0"/><ellipse cx="284" cy="142" rx="76" ry="20" fill="#74c95a"/><svg x="236" y="36" width="104" height="110" viewBox="0 0 100 100">${P.palmT}</svg>${crewBoat(Object.values(ps).filter(p=>!p.out),6,4,200)}</svg><p class="big1"><b>${Object.values(ps).filter(p=>p.n).map(p=>`${esc(p.name)} ${p.n}`).join(' + ')}</b></p>${z&&z.stars?gift(1,z):''}${row('race')}${confetti(60)}`);
ends('race');fanfare();play(U('id:','')+t+(z&&z.gift?' '+U(`Kamu mendapat ${FACT[z.gift][2]}!`,`You got this: ${FACT[z.gift][0]}!`):''))};
view={id,state:'go',over:false,stop(){clearInterval(timer);document.getElementById('app').classList.remove('tgame')},show(){if(done||!room||room.id!==id)return;snap=room.p;lanes();check()}};
lanes();const start=()=>{timer=setInterval(()=>{if(!alive()){view&&view.id===id&&(m&&!done&&mine({out:true},m.id),quit());return clearInterval(timer)}if(document.hidden)return;if(m&&!done&&now()-tick>15000){tick=now();send()}lanes();check()},1000);let tick=now();if(!m)$('#tq').innerHTML=`<p class="big1">${U('Beri semangat!','Cheer for them!')}</p>`;else if(end)cheer();else ask()};
if(mineP&&mineP.ms>3000)return start();
let c=3;const count=()=>{if(!alive())return;if(c){$('#tq').innerHTML=`<b class="count3">${c}</b>`;beep(c>0?440:880);c--;setTimeout(count,800)}else{beep(880,1047);start()}};count()};
// The first three games of a day also bring a treasure. After that there are stars only, so that lessons stay the main way to find treasures.
const daily=k=>{const d=D.today(),r=k.raced&&k.raced.d===d?k.raced:{d,n:0};if(r.n>=3)return false;k.raced={d,n:r.n+1};return true};
// ---- The grown-up's phone ----
const askName=then=>{const gp=grown()||{name:'',fur:0};let f=gp.fur;draw(`<h1 style="font-size:32px">${g('Main bersama anak','Play with your children')}</h1><form class="box" id="gf"><label for="gn">${g('Nama Anda di permainan','Your name in the game')}<input id="gn" maxlength="14" autocomplete="off" required value="${esc(gp.name)}" placeholder="Ibu, Ayah, …"></label><p style="text-align:left"><b>${g('Pilih avatar','Choose an avatar')}</b></p><div class="avs">${AVS.map(i=>`<button type="button" class="cub" data-f="${i}" aria-pressed="${i===f}">${cub(i,0)}</button>`).join('')}</div><button class="go">${g('Simpan','Save')}</button></form><div class="row"><button class="sm" id="cancel">${g('Kembali','Back')}</button></div>`);
$$('[data-f]').forEach(b=>b.onclick=()=>{f=+b.dataset.f;$$('[data-f]').forEach(x=>x.setAttribute('aria-pressed',x===b))});$('#cancel').onclick=host.map;$('#gf').onsubmit=e=>{e.preventDefault();const n=$('#gn').value.trim();if(!n)return;localStorage.setItem(PARENT,JSON.stringify({...gp,name:n,fur:f}));then()}};
// The panel on the grown-ups page. k is the child shown there, keep saves the child.
let only=false;
export const panel=(box,k,keep)=>{if(!ref){box.innerHTML=`<h3>${g('Main bersama','Play together')}</h3><p class="note">${g('Balapan dan satu kapal bersama dari beberapa HP. Ini bisa dipakai setelah aturan keamanan yang baru diterbitkan di Firebase. Setelah itu, buka lagi halaman ini.','A race and a team boat from several phones. This works after the new safety rules are published in Firebase. Then open this page again.')}</p>`;return}
const gp=grown(),far=k.open.far||0;box.innerHTML=`<h3>${g('Main bersama','Play together')}</h3><p class="note">${g('Semua HP keluarga yang sedang membuka permainan akan berdering. Setiap orang mendapat soal sesuai tingkatnya.','Every phone of your family that has the game open rings. Everyone gets questions at their own level.')}</p><div class="pickr"><button class="sm" id="pme" aria-pressed="${!only}">${g('Saya ikut main','I play too')}</button><button class="sm" id="phost" aria-pressed="${only}">${g('Saya hanya memulai','I only start it')}</button>${gp?`<button class="sm" id="pname">${g('Nama saya','My name')}: ${esc(gp.name)}</button>`:''}</div><div class="acts"><button class="sm main" id="prace">🏁 ${g('Mulai balapan','Start a race')}</button><button class="sm main" id="pteam">⛵ ${g('Mulai satu kapal','Start a team boat')}</button></div><p id="tnote" aria-live="polite"></p>
<h4>${g(`Jarak ${esc(k.name)} saat balapan`,`${esc(k.name)}'s way in a race`)}</h4><p class="note">${g('Pemain yang cepat berlayar lebih jauh, supaya semua sampai hampir bersamaan. Permainan menghitungnya dari balapan sebelumnya.','Fast players sail further, so that everyone arrives at about the same time. The game works this out from earlier races.')}</p><div class="pickr">${[[-1,g('Lebih dekat','Shorter')],[0,g('Otomatis','Automatic')],[1,g('Lebih jauh','Longer')]].map(([v,t])=>`<button class="sm" data-far="${v}" aria-pressed="${far===v}">${t}</button>`).join('')}</div>`;
const q=s=>box.querySelector(s),go=t=>()=>{const f=()=>enter(t,only);!only&&!grown()?askName(f):f()};q('#prace').onclick=go('race');q('#pteam').onclick=go('team');q('#pme').onclick=()=>{only=false;panel(box,k,keep)};q('#phost').onclick=()=>{only=true;panel(box,k,keep)};if(gp)q('#pname').onclick=()=>askName(host.map);
box.querySelectorAll('[data-far]').forEach(b=>b.onclick=()=>{k.open.far=+b.dataset.far;keep(k);panel(box,k,keep)})};
