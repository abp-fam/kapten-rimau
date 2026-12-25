// Two children, one phone, sitting face to face. Each half has its own questions, and the top half is turned round.
import{cub}from'./art.js';
import{wearOf}from'./loot.js';
import{beep,hush}from'./sound.js';
import{$,$$,esc,draw}from'./app.js';
const PULL=5,FEED=20,RACE=10,SECS=180;
export const duo=o=>{const{team,race,a,b,T}=o,app=document.getElementById('app'),name=[a.name,b?b.name:T('Teman','Friend')],fur=[a.fur,b?b.fur:a.fur<3?3:0];let at=0,fed=0,right=[0,0],q=[],end=false,secs=SECS,timer;
draw(`<section class="side b" id="s1"></section><div class="mid"><button class="x" id="stop" aria-label="${T('Berhenti','Stop')}">✕</button><div id="mid"></div></div><section class="side a" id="s0"></section>`);app.classList.add('duo');hush();
$('#stop').onclick=()=>{clearInterval(timer);o.home()};
const mid=()=>{app.style.setProperty('--at',at);$('#mid').innerHTML=team?`<div style="display:flex;align-items:center;gap:12px"><span class="tug">${cub(a.fur,wearOf(a))}</span><span class="bowl" style="width:120px"><i style="width:${fed/FEED*100}%"></i></span><span>${fed}/${FEED}<br>${secs} s</span></div>`
:race?`<div class="lanes">${[1,0].map(s=>`<div class="lane l${s}" role="img" aria-label="${esc(name[s])}: ${right[s]}/${RACE}"><i style="left:${right[s]/RACE*100}%">${cub(fur[s])}</i></div>`).join('')}<b>🏁</b></div>`
:`<div style="display:flex;align-items:center;gap:14px"><span class="pips" aria-label="${name[1]}">${pips(-at,'z')}</span><span class="tug">${cub(0,{head:'captain'})}</span><span class="pips" aria-label="${name[0]}">${pips(at,'y')}</span><span>${secs}</span></div>`};
const pips=(n,c)=>Array.from({length:PULL},(_,i)=>`<i class="${i<n?c:''}"></i>`).join('');
const next=s=>{let n;do n=o.pack[2](race?4:3);while(q[s]&&n.ask===q[s].ask);q[s]=n;const el=$('#s'+s);el.classList.remove('wait');
el.innerHTML=`<p>${esc(name[s])}: ${n.say||T(o.pack[4],o.pack[1])}</p><div class="ask">${n.ask}</div><div class="opts ${race?'four':''}">${n.o.map((x,i)=>`<button class="tile ${String(x).length>3?'long':''}" id="d${s}${i}" data-v="${x}">${x}</button>`).join('')}</div>`;
el.querySelectorAll('.tile').forEach(t=>t.onpointerdown=t.onclick=()=>tap(s,t))};
const tap=(s,t)=>{const el=$('#s'+s);if(end||!o.alive()||el.classList.contains('wait'))return;el.classList.add('wait');
if(t.dataset.v===q[s].a){t.classList.add('ok');right[s]++;beep(s?700:523,s?900:784);if(team)fed++;else if(!race)at+=s?-1:1;mid();if(team?fed>=FEED:race?right[s]>=RACE:Math.abs(at)>=PULL)return finish();setTimeout(()=>{if(!end&&o.alive())next(s)},450)}
else{t.classList.add('no');beep(220,180);// A wrong answer means a short wait, so guessing does not win.
[...el.querySelectorAll('.tile')].find(x=>x.dataset.v===q[s].a).classList.add('hint');setTimeout(()=>{if(!end&&o.alive())next(s)},1800)}};
const finish=()=>{end=true;app.style.setProperty("--at",0);clearInterval(timer);const won=team?fed>=FEED:null,lead=race?right[0]-right[1]:at,w=lead>0?0:lead<0?1:-1;if(w<0&&!team)o.win([[a,3],[b,3]]);else if(team)o.win([[a,won?5:2],[b,won?5:2]]);else o.win([[w?b:a,5],[w?a:b,2]]);beep(523,659,784,1047);
const msg=team?[0,1].map(()=>won?T('Kalian berhasil bersama!','You did it together!'):T(`Waktunya habis. ${fed} dari ${FEED}!`,`Time is up. ${fed} of ${FEED}!`)):[0,1].map(s=>w<0?T('Seri!','It is a tie!'):s===w?T('Kamu menang!','You win!'):T('Permainan yang bagus!','Good game!'));
for(const s of[0,1])$('#s'+s).innerHTML=`<h1>${msg[s]}</h1><div style="width:min(38vw,15vh)">${cub(fur[s],s?b?wearOf(b):0:wearOf(a))}</div><p>${right[s]} ${T('jawaban benar','right answers')}</p>${s?'':`<div class="row"><button class="go" id="duogo2">${T('Lagi','Again')}</button><button class="go alt" id="duohome">${T('Beranda','Home')}</button></div>`}`;
$('#duogo2').onclick=()=>duo(o);$('#duohome').onclick=o.home};
next(0);next(1);mid();timer=setInterval(()=>{if(!o.alive()||end)return clearInterval(timer);if(document.hidden)return;secs--;mid();if(secs<=0)finish()},1000)};
