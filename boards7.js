// Sharing onto plates (divide): the child puts the things on the plates one by one, the same number on each, and then says how many are on one plate.
// Drag a thing to a plate, tap a thing and then a plate, or tap a plate to give it the next thing. Uneven plates cost no heart: evening them out is the lesson.
import{P,svg,spk}from'./art.js';
import{play,beep}from'./sound.js';
import{$,$$}from'./app.js';
import{T as M}from'./quiz.js';
export const share=(q,h,t)=>{let held=null,stage=0,drag=null;
t.draw(h+`<div class="rulebar"><b id="rl">${q.rule}</b><button class="ib red" id="hear" aria-label="${t.T('Dengar lagi','Hear it again')}">${spk}</button></div><div class="tray7" id="tray">${Array.from({length:q.n},(_,i)=>`<button class="it7" data-it="${i}" id="it${i}" aria-label="${t.T('Benda','Thing')} ${i+1}">${svg(P[q.p])}</button>`).join('')}</div><p id="msg" aria-live="polite"></p><div class="plates7 n${q.by}">${Array.from({length:q.by},(_,i)=>`<div class="pl7" id="pl${i}"><button data-pl="${i}" id="pb${i}"></button><div class="on7"></div></div>`).join('')}</div><div class="opts" id="op7" style="visibility:hidden">${q.o.map((x,i)=>`<button class="tile" data-n7="${x}" id="n${i}">${x}</button>`).join('')}</div>`);
const tray=$('#tray'),plates=$$('.pl7'),on=p=>p.querySelector('.on7'),count=p=>on(p).children.length,say=x=>play(q.L+x);
const hear=()=>say(stage?M('Satu piring isinya berapa?','How many are on one plate?'):q.say);$('#hear').onclick=hear;hear();
const off=()=>$$('.glow').forEach(e=>e.classList.remove('glow')),hold=el=>{if(held)held.classList.remove('held');held=el;if(el)el.classList.add('held')};
// Every change: name the plates for a screen reader and, with help on, light up the next thing and the plate whose turn it is.
const look=()=>{off();plates.forEach((p,i)=>{on(p).classList.toggle('many7',count(p)>(q.by===2?6:4));p.firstChild.setAttribute('aria-label',`${t.T('Piring','Plate')} ${i+1}: ${count(p)}`)});if(q.guide&&!stage&&tray.children.length){(held||tray.firstElementChild).classList.add('glow');plates.reduce((a,p)=>count(p)<count(a)?p:a).classList.add('glow')}};look();
const check=()=>{const c=plates.map(count),left=tray.children.length,even=c.every(x=>x===c[0]);
if(even&&left===q.n-q.a*q.by)return ask();if(left)return;
const top=Math.max(...c);plates.forEach((p,i)=>p.classList.toggle('glow',c[i]===top));const s=M('Belum sama banyak. Pindahkan dari piring yang menyala.','Not the same yet. Move one from a glowing plate.');t.say(s);beep(330);say(s)};
const give=(el,p)=>{hold(null);if(el.parentNode===on(p))return look();on(p).append(el);t.say('');beep(420+count(p)*60);look();check()};
// The plates are even: now the sum, with the plates to count.
const ask=()=>{stage=1;off();plates.forEach(p=>p.classList.add('even'));const l=[...tray.children];tray.classList.add('sum7');tray.innerHTML=`<b>${q.sum} = ?</b>`;if(l.length){const r=document.createElement('span');r.className='left7';r.textContent=M('Sisa','Left over')+': ';r.append(...l);tray.append(r)}$('#op7').style.visibility='';beep(523,659);t.say(M('Sama banyak! Satu piring isinya berapa?','All the same! How many are on one plate?'));say(M('Sama banyak! Satu piring isinya berapa?','All the same! How many are on one plate?'))};
$$('[data-pl]').forEach(b=>b.onclick=()=>{if(t.busy()||stage)return;const el=held||tray.firstElementChild;if(el)give(el,plates[+b.dataset.pl])});
$$('[data-it]').forEach(el=>{el.onclick=()=>{if(t.busy()||stage||Date.now()-(el.moved||0)<400)return;const p=el.closest('.pl7');
// A thing on a plate is in the way of the plate: while there is something to give, a tap on it means the plate.
if(p&&(held&&held!==el||tray.children.length))return give(held||tray.firstElementChild,p);hold(held===el?null:el);beep(520);if(q.guide)look()};
el.onpointerdown=e=>{if(t.busy()||stage||drag)return;drag={id:e.pointerId,x:e.clientX,y:e.clientY,go:0};
el.onpointermove=m=>{if(!drag||m.pointerId!==drag.id)return;const x=m.clientX-drag.x,y=m.clientY-drag.y;if(!drag.go&&Math.hypot(x,y)<12)return;if(!drag.go){drag.go=1;hold(null);el.setPointerCapture?.(m.pointerId);el.classList.add('drag')}el.style.transform=`translate(${x}px,${y}px) scale(1.15)`};
const end=u=>{if(!drag||u.pointerId!==drag.id)return;const went=drag.go;drag=null;el.onpointermove=el.onpointerup=el.onpointercancel=null;if(!went)return;el.moved=Date.now();el.style.transform='';el.classList.remove('drag');if(u.type!=='pointerup')return;
const inside=e=>{const r=e.getBoundingClientRect();return u.clientX>r.left-8&&u.clientX<r.right+8&&u.clientY>r.top-8&&u.clientY<r.bottom+8},p=plates.find(inside);if(p)give(el,p);else if(el.parentNode!==tray&&inside(tray)){tray.append(el);beep(400);look()}};el.onpointerup=el.onpointercancel=end}});
$$('[data-n7]').forEach(b=>b.onclick=()=>{if(t.busy()||stage!==1)return;const right=+b.dataset.n7===q.a;
if(!right){if(q.guide){beep(330);t.say(M('Hitung isi satu piring.','Count the things on one plate.'))}else t.wrong(b,q.miss);b.disabled=true;plates[0].classList.add('glow');$$('[data-n7]').forEach(x=>x.classList.toggle('hint',+x.dataset.n7===q.a));return}
stage=2;off();t.say('');$$('.hint').forEach(x=>x.classList.remove('hint'));b.classList.add('ok');tray.querySelector('b').textContent=q.after;beep(523,659);say(q.spoken);
// Time to hear the whole sum before the level goes on.
setTimeout(()=>{if(b.isConnected)t.done(1)},1500)})};
