// Sums by moving things, for children who do not know yet what plus, minus, times and divide mean. hands() in quiz.js makes the questions.
// + (gather): put both groups in one basket. − (feed): give things to the tiger and see what is left. × (fill): the same number on every plate. ÷ (share): share onto plates until they are even.
// Then the child counts and taps the answer. Drag a thing, tap it, or tap the place where it goes. Moving things never costs a heart, only a wrong answer does.
import{P,svg,spk,cub}from'./art.js';
import{play,beep}from'./sound.js';
import{$,$$}from'./app.js';
import{T as M}from'./quiz.js';
const move=(q,h,t)=>{let held=null,stage=0,drag=null,k=0;const op=q.op,one=op==='+'||op==='−';
const thing=()=>`<button class="it7" data-it="${k}" id="it${k}" aria-label="${t.T('Benda','Thing')} ${++k}">${svg(P[q.p])}</button>`;
t.draw(h+`<div class="rulebar"><b id="rl">${q.rule}</b><button class="ib red" id="hear" aria-label="${t.T('Dengar lagi','Hear it again')}">${spk}</button></div><div class="tray7 ${op==='+'?'two7':''}" id="tray">${q.piles.map(n=>`<div class="pile7">${Array.from({length:n},thing).join('')}</div>`).join('<b class="plus7">+</b>')}</div><p id="msg" aria-live="polite"></p><div class="plates7 n${q.by}">${Array.from({length:q.by},(_,i)=>`<div class="pl7 ${{'+':'basket7','−':'tiger7'}[op]||''}" id="pl${i}"><button data-pl="${i}" id="pb${i}"></button>${op==='−'?`<span class="cub7">${cub(0,0)}</span>`:''}<div class="on7"></div>${op==='×'?'<span class="gap7"></span>':''}</div>`).join('')}</div><div class="opts k${q.o.length}" id="op7">${q.o.map((x,i)=>`<button class="tile" data-n7="${x}" id="n${i}">${x}</button>`).join('')}</div>`);
const tray=$('#tray'),plates=$$('.pl7'),on=p=>p.querySelector('.on7'),count=p=>on(p).children.length,rest=()=>[...tray.querySelectorAll('.it7')],say=x=>play(q.L+x);
const NAME={'+':t.T('Keranjang','Basket'),'−':t.T('Harimau','Tiger')}[op]||t.T('Piring','Plate'),END={'+':M('Sekarang ada berapa semuanya?','How many are there now?'),'−':M('Sisanya berapa?','How many are left?'),'×':M('Ada berapa semuanya?','How many are there in all?'),'÷':M('Sama banyak! Satu piring isinya berapa?','All the same! How many are on one plate?')}[op];
const hear=()=>say(stage?END:q.say);$('#hear').onclick=hear;hear();
const off=()=>$$('.glow').forEach(e=>e.classList.remove('glow')),hold=el=>{if(held)held.classList.remove('held');held=el;if(el)el.classList.add('held')};
// The place whose turn it is: the emptiest plate when sharing, else the first one that is not full.
const turn=()=>op==='÷'?plates.reduce((a,p)=>count(p)<count(a)?p:a):plates.find(p=>count(p)<q.cap);
// Every change: name the places for a screen reader and, with help on, light up the next thing and where it goes.
const look=()=>{off();if(op==='×')plates.forEach(p=>{/* empty places show how many go on a plate */p.querySelector('.gap7').innerHTML='<i></i>'.repeat(q.cap-count(p))});plates.forEach((p,i)=>{on(p).classList.toggle('many7',count(p)>(one?10:q.by===2?6:4));p.classList.toggle('full7',op==='×'&&count(p)===q.cap);p.firstChild.setAttribute('aria-label',`${NAME}${one?'':' '+(i+1)}: ${count(p)}`)});const r=rest();if(q.guide&&!stage&&r.length){(held||r[0]).classList.add('glow');const p=turn();if(p)p.classList.add('glow')}};look();
const check=()=>{const c=plates.map(count),left=rest().length;
if(op==='÷'?c.every(x=>x===c[0])&&left===q.n-q.a*q.by:c.every(x=>x===q.cap))return ask();if(op!=='÷'||left)return;
const top=Math.max(...c);plates.forEach((p,i)=>p.classList.toggle('glow',c[i]===top));const s=M('Belum sama banyak. Pindahkan dari piring yang menyala.','Not the same yet. Move one from a glowing plate.');t.say(s);beep(330);say(s)};
const give=(el,p)=>{hold(null);if(el.parentNode===on(p))return look();if(count(p)>=q.cap){beep(330);return t.say(M(`Piring ini sudah ${q.cap}. Isi piring lain.`,`This plate has ${q.cap}. Fill another one.`))}on(p).append(el);t.say('');beep(420+count(p)*40);if(op!=='÷')say(count(p));look();check()};
// The things are in place: now the sum, with everything there to count.
const ask=()=>{stage=1;off();plates.forEach(p=>p.classList.add('even'));const l=rest();if(op==='−')$('#rl .sum').textContent=`${q.sum} = ?`;else{tray.classList.remove('two7');tray.classList.add('sum7');tray.innerHTML=`<b>${q.sum} = ?</b>`;if(l.length){const r=document.createElement('span');r.className='left7';r.textContent=M('Sisa','Left over')+': ';r.append(...l);tray.append(r)}}
$('#op7').classList.add('on');t.say(END);
// Let the voice finish the last number first.
setTimeout(()=>{if(stage===1&&tray.isConnected){beep(523,659);say(END)}},op==='÷'?0:800)};
$$('[data-pl]').forEach(b=>b.onclick=()=>{if(t.busy()||stage)return;const el=held||rest()[0];if(el)give(el,plates[+b.dataset.pl])});
$$('[data-it]').forEach(el=>{const home=el.parentNode;el.onclick=()=>{if(t.busy()||stage||el.moved)return;const p=el.closest('.pl7');
// Only sharing leaves a choice of where to put a thing. In the other sums a tap sends it there.
if(op!=='÷'){if(!p)give(el,turn());else if(rest().length)give(rest()[0],p);return}
// A thing on a plate is in the way of the plate: while there is something to give, a tap on it means the plate.
if(p&&(held&&held!==el||rest().length))return give(held||rest()[0],p);hold(held===el?null:el);beep(520);if(q.guide)look()};
// moved: the click that a browser sends after a drag is not a tap.
el.onpointerdown=e=>{el.moved=0;if(t.busy()||stage||drag)return;drag={id:e.pointerId,x:e.clientX,y:e.clientY,go:0};
el.onpointermove=m=>{if(!drag||m.pointerId!==drag.id)return;const x=m.clientX-drag.x,y=m.clientY-drag.y;if(!drag.go&&Math.hypot(x,y)<12)return;if(!drag.go){drag.go=1;hold(null);el.setPointerCapture?.(m.pointerId);el.classList.add('drag')}el.style.transform=`translate(${x}px,${y}px) scale(1.15)`};
const end=u=>{if(!drag||u.pointerId!==drag.id)return;const went=drag.go;drag=null;el.onpointermove=el.onpointerup=el.onpointercancel=null;if(!went)return;el.moved=1;el.style.transform='';el.classList.remove('drag');if(u.type!=='pointerup'||stage)return;
const inside=e=>{const r=e.getBoundingClientRect();return u.clientX>r.left-8&&u.clientX<r.right+8&&u.clientY>r.top-8&&u.clientY<r.bottom+8},p=plates.find(inside);if(p)give(el,p);else if(el.closest('.pl7')&&inside(tray)){home.append(el);beep(400);look()}};el.onpointerup=el.onpointercancel=end}});
$$('[data-n7]').forEach(b=>b.onclick=()=>{if(t.busy()||stage!==1)return;const right=+b.dataset.n7===q.a;
if(!right){if(q.guide){beep(330);t.say(M('Hitung satu per satu.','Count them one by one.'))}else t.wrong(b,q.miss);b.disabled=true;
// Number the things that are to be counted.
(op==='−'?tray:op==='÷'?plates[0]:$('.plates7')).classList.add('numd');$$('[data-n7]').forEach(x=>x.classList.toggle('hint',+x.dataset.n7===q.a));return}
stage=2;off();t.say('');$$('.hint').forEach(x=>x.classList.remove('hint'));b.classList.add('ok');(op==='−'?$('#rl .sum'):tray.querySelector('b')).textContent=q.after;beep(523,659);say(q.spoken);
// Time to hear the whole sum before the level goes on.
setTimeout(()=>{if(b.isConnected)t.done(1)},1500)})};
export{move as gather,move as feed,move as fill,move as share};
