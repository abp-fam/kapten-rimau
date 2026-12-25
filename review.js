// "Check the lessons": grown-ups read every lesson and its questions with the right answers, without playing.
// The examples come from the same code as the game, so what is shown here is what the child gets.
import{P,svg,spk}from'./art.js';
import{$,$$,esc,draw,arabic,catsOf,subName,sample,tierName,tier,title}from'./app.js';
import{earlyOf}from'./early.js';
import{play,hush}from'./sound.js';
import{lang,HANDS}from'./quiz.js';
import{SUBS}from'./lessons.js';
import{g}from'./store.js';
import{explain}from'./teach.js';
let sub='',top='';
const pic=k=>k&&P[k]?svg(P[k]):'';
const right=x=>`<b class="rgt">✓ ${x}</b>`;
// What one question says, and its right answer.
const look=(q,all)=>{const L=q.L!==undefined&&q.L!=='x'?q.L:lang(),say=(Array.isArray(q.say)?q.say:q.say?[L+q.say]:q.w?[L+q.w]:q.c?['/'+q.c]:[]);
if(q.t==='teach'){const v=q.say||[q.text];return{h:`${q.text?`<p>${q.text}</p>`:''}${q.frames?q.frames.map(f=>f[0]).join(''):q.art||''}`,say:v.map(s=>L&&!/^([/~]|id:)/.test(s)?L+s:s),lesson:1}}
if(q.t==='learn')return{h:`${q.ask}${right(q.pics?pic(q.a):q.a)}`,say:Array.isArray(q.learn)?q.learn:[L+q.learn],lesson:1};
if(q.t==='meet'||q.t==='meetw')return{h:`${q.c?`<p>${q.c.toUpperCase()} ${q.c}</p>`:pic(q.w)}<p>${q.w||''}</p>`,say,lesson:1};
if(q.t==='num')return{h:`${q.ask}<div class="ropts">${q.o.map(x=>{const v=q.pics?pic(x):x;return x===q.a?right(v):`<span>${v}</span>`}).join('')}</div>`,say};
if(q.t==='passage'||q.t==='page')return{h:`${q.title?`<p><b>${q.title}</b></p>`:''}${pic(q.p||q.w)}<p>${q.text}</p>`,say:[L+q.text],lesson:1};
if(q.t==='blend')return{h:`${pic(q.p)}<p>${q.parts.join(' · ')}</p>${right(q.w)}`,say,lesson:1};
if(q.t==='pick'||q.t==='hear'||q.t==='pop'||q.t==='find')return{h:`<div class="ropts">${q.o.map(x=>{const v=q.t==='find'||q.t==='hear'&&P[x]?pic(x)||x:x;return x===(q.c||q.w)?right(v):`<span>${v}</span>`}).join('')}</div>`,say};
if(q.t==='trace')return{h:`<p>${q.word||q.c}</p>`,say};
if(q.t==='say')return{h:`${pic(q.p)}${q.ask?`<p>${q.ask}</p>`:''}${right(q.w)}`,say:[q.w]};
if(q.t==='beads')return{h:q.steps.map(s=>`<p>${s.text}</p>${right(s.goal)}`).join(''),say:[L+q.steps[0].say]};
if(q.t==='recard')return{h:''};
if(q.key)return{h:`${q.t==='simon'||q.t==='lines'?'':`<p>${q.t==='paint'?'':q.rule}</p>`}${q.t==='lines'?`<p><b>${q.title}</b></p>`:''}${q.pic?`<div class="rpic11">${q.pic}</div>`:''}${right(q.key)}`,say:q.t==='paint'?q.steps.map(s=>s.say):[L+(q.t==='simon'?q.key:q.say||q.rule)]};
if(HANDS.test(q.t))return{h:`<p><b>${q.sum}</b></p><p>${q.say}</p>${right(q.after)}`,say:[L+q.say],lesson:!!q.guide};
const c=explain(q,all).filter(x=>x.t==='teach')[0];if(c)return{...look(c,all),lesson:0};
return{h:`<p>${q.rule||q.title||q.text||(q.seq||[]).join(' ')||g('Ini teka-teki yang bergerak. Mainkan untuk melihatnya.','This one is a moving puzzle. Play it to see it.')}</p>`,say}};
export const review=(back,show)=>{hush();const subs=SUBS;if(!subs.some(s=>s.id===sub))sub=subs[0].id;const cats=catsOf(sub);if(!cats.some(c=>c.id===top))top=cats[0].id;const c=cats.find(x=>x.id===top);
draw(`<div class="ghead"><div><h1>${g('Periksa pelajaran','Check the lessons')}</h1></div><button class="sm" id="rback">${g('Kembali','Back')}</button></div>
<section class="panel"><p class="note">${g('Baca apa yang akan dilihat anak-anak. Jawaban yang benar berwarna hijau. Kebanyakan soal selalu berubah, jadi ini hanya contoh.','Read what the children will see. The right answer is green. Most questions change every time, so these are examples.')}</p><div class="two2"><label>${g('Pelajaran','Subject')}<select id="rs">${subs.map(s=>`<option value="${s.id}" ${s.id===sub?'selected':''}>${subName(s.id)}</option>`).join('')}</select></label><label>${g('Topik','Topic')}<select id="rt">${cats.map(x=>`<option value="${x.id}" ${x.id===top?'selected':''}>${x.name}</option>`).join('')}</select></label></div>${SUBS.find(s=>s.id===sub).wait?show.on(sub)?`<p class="note">${g('Anak-anak bisa memainkan pelajaran ini.','The children can play this subject.')}</p><div class="acts"><button class="sm" id="rok">${g('Sembunyikan lagi','Hide it again')}</button></div>`:`<p class="note"><b>${g('Disembunyikan dari anak-anak.','Hidden from the children.')}</b> ${g('Baca pelajarannya di sini, atau minta ustaz atau ustazah membacanya. Doa ditampilkan, tetapi tidak dibacakan oleh komputer.','Read the lessons here, or ask an ustaz or ustazah to read them. The prayers are shown but not read aloud by the computer.')}</p><div class="acts"><button class="sm main" id="rok">${g('Sudah saya periksa. Tampilkan untuk anak-anak','I have checked it. Show it to the children')}</button></div>`:''}${c.wait?show.topic(c.id)?`<p class="note">${g('Anak-anak bisa memainkan topik ini.','The children can play this topic.')}</p><div class="acts"><button class="sm" id="rot">${g('Sembunyikan topik ini lagi','Hide this topic again')}</button></div>`:`<p class="note"><b>${g('Topik ini baru dan disembunyikan dari anak-anak.','This topic is new and hidden from the children.')}</b> ${g('Baca dulu, atau minta ustaz atau ustazah membacanya.','Read it first, or ask an ustaz or ustazah to read it.')}</p><div class="acts"><button class="sm main" id="rot">${g('Topik ini sudah saya periksa. Tampilkan','I have checked this topic. Show it')}</button></div>`:''}</section>
<div class="rlist">${(earlyOf(c)||{levels:[]}).levels.map((l,i)=>l.r?'':`<details class="panel" data-sk="e${i}"><summary><span>${title(earlyOf(c),i)}<small>${tierName(-1)}</small></span></summary><div></div></details>`).join('')}${c.skills.map((_,s)=>{const i=c.levels.findIndex(l=>l.s===s);return[tier(c,i),s,i]}).sort((a,b)=>a[2]-b[2]).map(([d,s])=>`<details class="panel" data-sk="${s}"><summary><span>${sample.title(c,s)}<small>${tierName(d)}</small></span></summary><div></div></details>`).join('')}</div>`);
document.body.classList.add('grown');$('#rback').onclick=()=>{hush();back()};
if($('#rok'))$('#rok').onclick=()=>{show.set(sub,!show.on(sub));review(back,show)};
if($('#rot'))$('#rot').onclick=()=>{show.set(c.id,!show.topic(c.id));review(back,show)};
$('#rs').onchange=e=>{sub=e.target.value;top='';review(back,show)};$('#rt').onchange=e=>{top=e.target.value;review(back,show)};
$$('[data-sk]').forEach(d=>{const s=d.dataset.sk[0]==='e'?d.dataset.sk:+d.dataset.sk,box=d.querySelector('div'),fill=()=>{let all;try{all=sample(c,s)}catch(e){box.textContent=g('Pelajaran ini belum bisa ditampilkan.','This lesson could not be shown.');return}
const seen=new Set,rows=all.map(q=>look(q,all)).filter(r=>{if(!r.h||seen.has(r.h))return false;seen.add(r.h);return true});
box.innerHTML=rows.map((r,i)=>`<div class="rrow ${r.lesson?'les':''}"><small>${r.lesson?g('Pelajaran','Lesson'):g('Soal','Question')}</small><div>${arabic(r.h)}</div>${r.say&&r.say.length?`<button class="ib red" data-hear="${i}" aria-label="${g('Dengar','Hear it')}">${spk}</button>`:''}</div>`).join('')+`<button class="sm" data-more>${g('Contoh lain','Other examples')}</button>`;
box.querySelectorAll('[data-hear]').forEach(b=>b.onclick=()=>play(...rows[+b.dataset.hear].say));
box.querySelectorAll('.rrow [data-say]').forEach(b=>b.onclick=()=>{const t=b.dataset.say,L=sample.lang(c);play(L&&!/^[/~]/.test(t)?L+t:t)});box.querySelector('[data-more]').onclick=fill};
d.ontoggle=()=>{if(d.open&&!box.innerHTML)fill()}})};
