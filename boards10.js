// The boards for methods.js: make 10 first, tables that grow, times cards in two piles, and story sums in steps. (Checking a minus sum uses the columns of boards9.js.)
import{P,svg,spk}from'./art.js';
import{play,beep}from'./sound.js';
import{$,$$}from'./app.js';
import{T as M}from'./quiz.js';
import{voiced}from'./columns.js';
import{card as cardOf}from'./methods.js';
const bar=(rule,t,id='rl')=>`<div class="rulebar"><b id="${id}">${rule}</b><button class="ib red" id="hear" aria-label="${t.T('Dengar lagi','Hear it again')}">${spk}</button></div>`;
const tiles=(o,cls='')=>`<div class="opts ${cls}" id="op10">${o.map((v,i)=>`<button class="tile ${String(v).length>3?'long':''}" data-n10="${v}" id="n${i}">${v}</button>`).join('')}</div>`;
const big=s=>`<span class="sum">${s}</span>`,unhint=()=>$$('.hint').forEach(b=>b.classList.remove('hint')),hint=v=>$$('[data-n10]').forEach(b=>b.classList.toggle('hint',b.dataset.n10===String(v)));
// The voice finishes the whole sum before the level goes on.
const end=(t,el,ms=1700)=>setTimeout(()=>{if(el.isConnected)t.done(1)},ms);
// ---- Make 10 first ----
// + : the loose beads fill the box of ten, the rest stays outside. − : the beads come out of the full box. Moving costs nothing, only a wrong answer does.
export const ten=(q,h,t)=>{const plus=q.op==='+',need=plus?q.more:q.y;let k=0,ask=false,over=false;const say=s=>play(q.L+voiced(s));
t.draw(h+bar(q.rule,t)+`<button class="box10" id="box"></button><button class="loose10" id="loose"></button><p id="msg" class="msg8" aria-live="polite"></p>${tiles(q.o,'hide10')}`);
const START=plus?M(`Kotaknya sudah berisi ${q.x}. Isi dulu sampai 10.`,`The box has ${q.x}. Fill it up to 10 first.`):M(`${q.y} tidak bisa diambil dari ${q.rest}. Ambil ${q.y} dari 10.`,`You cannot take ${q.y} from ${q.rest}. Take ${q.y} from the 10.`);
const END=plus?M(`Sudah 10, sisa ${q.rest}. ${q.end} = ?`,`That makes 10, with ${q.rest} left. ${q.end} = ?`):M(`Sisa ${q.more} di kotak dan ${q.rest} di luar. ${q.end} = ?`,`${q.more} left in the box and ${q.rest} outside. ${q.end} = ?`);
const look=()=>{const gold=plus?q.x:10-k,blue=plus?k:0,out=plus?q.y-k:q.rest;$('#box').innerHTML=Array.from({length:10},(_,i)=>`<i class="${i<gold?'ob':i<gold+blue?'ob blue10':''}"></i>`).join('');$('#loose').innerHTML=`<i class="ob ${plus?'blue10':''}"></i>`.repeat(out);
$('#box').setAttribute('aria-label',`${M('Kotak sepuluh','Box of ten')}: ${gold+blue}`);$('#loose').setAttribute('aria-label',`${M('Di luar kotak','Outside the box')}: ${out}`);$(plus?'#loose':'#box').classList.toggle('go8',!ask)};
const tap=()=>{if(t.busy()||ask)return;k++;beep(420+k*40);if(k<need){look();return say(String(k+(plus?q.x:0)))}
ask=true;look();beep(523,784);t.say(END);$('#rl').innerHTML=big(plus?`${q.x} + ${q.more} + ${q.rest}`:q.end+' = ?');$('#op10').classList.remove('hide10');say(END);if(q.guide)hint(q.a)};
$('#box').onclick=$('#loose').onclick=tap;$('#hear').onclick=()=>say(over?q.spoken:ask?END:q.say+' '+START);look();t.say(START);say(q.say+' '+START);
$$('[data-n10]').forEach(b=>b.onclick=()=>{if(t.busy()||!ask||over)return;if(b.dataset.n10!==q.a){if(q.guide)beep(330);else t.wrong(b,q.miss);b.disabled=true;if(!t.busy()){t.say(END);hint(q.a)}return}
over=true;unhint();b.classList.add('ok');t.say(`${q.end} = ${q.a}`);$('#rl').innerHTML=big(q.after);beep(523,659);say(q.spoken);end(t,b)})};
// ---- Times tables that grow ----
const PETAL=n=>`<svg viewBox="0 0 100 100">${Array.from({length:n},(_,i)=>`<ellipse cx="50" cy="22" rx="${n>7?11:14}" ry="20" fill="${i%2?'#f49ac1':'#e8649b'}" transform="rotate(${i*360/n} 50 50)"/>`).join('')}<circle cx="50" cy="50" r="14" fill="#ffc93c"/></svg>`;
const wheel=(x,y,r)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#fff" stroke="#16302b" stroke-width="6"/>`;
const TRI=`<svg viewBox="0 0 100 100"><path d="M26 34l44 6 6 34M70 40L40 70H26M26 34v36" fill="none" stroke="#e8452c" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><path d="M62 28h18" stroke="#16302b" stroke-width="6" stroke-linecap="round"/><path d="M16 32h22" stroke="#2f73c9" stroke-width="8" stroke-linecap="round"/>${wheel(76,74,15)}${wheel(16,79,10)}${wheel(42,79,10)}</svg>`;
const TABLE='<svg viewBox="0 0 100 100"><path d="M20 40v46M80 40v46M36 34v36M64 34v36" stroke="#8a5426" stroke-width="8" stroke-linecap="round"/><path d="M26 20h48l20 24H6z" fill="#d9934a"/><path d="M6 44h88v8H6z" fill="#b06f2f"/></svg>';
export const grow=(q,h,t)=>{let i=0,over=false,bad=0;const n=q.n,say=s=>play(q.L+voiced(s)),pic=q.fig==='petals'?PETAL(n):q.fig==='tricycle'?TRI:q.fig==='table4'?TABLE:svg(P[q.fig]);
t.draw(h+bar('',t)+`<div class="crowd10" id="crowd"></div><div class="chain10" id="chain"></div><p id="msg" class="msg8" aria-live="polite"></p><div class="opts tri" id="op10"></div>`);
const tip=()=>n===5&&q.to===10?M('Lihat: hasil kali 5 selalu berakhir 0 atau 5.','Look: the answers of times 5 always end in 0 or 5.'):n===9&&q.to===10?M('Rahasia kali 9: 5 + 4 = 9, 6 + 3 = 9, 7 + 2 = 9.','The secret of times 9: 5 + 4 = 9, 6 + 3 = 9, 7 + 2 = 9.'):M(`Setiap kali bertambah ${n}.`,`It grows by ${n} every time.`);
const why=s=>s.k>1?M(`${s.a-n} tambah ${n} lagi. Jadi ${s.a}.`,`${s.a-n} and ${n} more. That makes ${s.a}.`):M(`Satu gambar punya ${n} ${q.part}.`,`One picture has ${n} ${q.part}.`);
const look=()=>{const s=q.steps[i],k=over?q.to:s.k;$('#crowd').innerHTML=Array.from({length:k},(_,j)=>`<span class="${j===k-1&&!over?'new10':''}">${pic}<small>${'<i></i>'.repeat(n)}</small></span>`).join('');$('#crowd').classList.toggle('two10',q.to>5);
$('#chain').innerHTML=q.steps.map((x,j)=>`${j||q.from>1?`<small>+${n}</small>`:'<small></small>'}<b class="${j<i?'done10':j===i?'now10':''}">${j<i?x.a:j===i?'?':''}</b><u>${x.k} × ${n}</u>`).map(x=>`<span>${x}</span>`).join('');
$('#rl').innerHTML=over?M(`Kali ${n}`,`Times ${n}`):big(`${s.k} × ${n} = ?`)};
const ask=()=>{const s=q.steps[i];bad=0;look();$('#op10').innerHTML=s.o.map((v,j)=>`<button class="tile" data-n10="${v}" id="n${j}">${v}</button>`).join('');const text=`${s.k} × ${n} = ?`;
if(q.guide){t.say(why(s));hint(s.a);say(text+' '+why(s))}else{t.say('');say(text)}
$$('[data-n10]').forEach(b=>b.onclick=()=>{if(t.busy()||over)return;if(+b.dataset.n10!==s.a){if(q.guide)beep(330);else t.wrong(b,`${s.k} × ${n}`);b.disabled=true;bad++;if(!t.busy()){t.say(why(s));hint(s.a);say(why(s))}return}
i++;beep(440+i*50);if(i<q.steps.length)return ask();over=true;unhint();b.classList.add('ok');look();const s1=tip();t.say(s1);beep(523,784);say(s1);end(t,b,3200)})};
$('#hear').onclick=()=>{const s=q.steps[i];say(over?tip():`${s.k} × ${n} = ?`+(q.guide||bad?' '+why(s):''))};ask()};
// ---- Times cards ----
// A card that is right at once goes on the pile "I know it", another one on "practise again". The missed cards stay in kid.cards on this phone, so they come back in the next round.
const key=q=>q.x+'x'+q.y;
const piles=d=>`<div class="piles10"><div class="known10"><b>${d.known}</b><span>${M('Sudah bisa','I know it')}</span></div><div class="again10"><b>${d.again.length}</b><span>${M('Latih lagi','Practise again')}</span></div></div>`;
const groups=q=>`<span class="grps10">${`<i>${'<u></u>'.repeat(q.y)}</i>`.repeat(q.x)}</span>`;
export const card=(q,h,t)=>{const d=q.deck,mine=t.kid.cards||(t.kid.cards={}),say=s=>play(q.L+voiced(s));// In a boss level a card comes alone, without piles.
const two=d&&t.deck(d).length>1;let missed=false,over=false;
// The first card of a round: the cards missed last time take the place of others.
if(d&&!q.i&&!d.ready){d.ready=true;const l=t.deck(d),has=l.map(key),old=d.all.filter(([x,y])=>mine[x+'x'+y]&&!has.includes(x+'x'+y)).slice(0,5);l.filter(c=>!mine[key(c)]).slice(0,old.length).forEach((c,j)=>{const{sk,i}=c;Object.assign(c,cardOf(...old[j],d),{sk,i})})}
t.draw(h+bar(M('Berapa hasilnya?','What is the answer?'),t)+`<div class="card10" id="card">${big(q.sum)}<div id="grp"></div></div><p id="msg" class="msg8" aria-live="polite"></p>${tiles(q.o)}${two?piles(d):''}`);
$('#hear').onclick=()=>say(over?q.spoken:q.say);say(q.say);const show=()=>{$('#grp').innerHTML=groups(q);const s=M(`${q.x} kelompok, isinya ${q.y}.`,`${q.x} groups of ${q.y}.`);t.say(s);hint(q.a)};if(q.guide)show();
$$('[data-n10]').forEach(b=>b.onclick=()=>{if(t.busy()||over)return;if(b.dataset.n10!==q.a){missed=true;if(q.guide)beep(330);else t.wrong(b,q.miss);b.disabled=true;if(!t.busy())show();return}
over=true;unhint();b.classList.add('ok');$('#card').innerHTML=big(q.after);beep(523,659);say(q.spoken);
if(d){if(missed){d.again.push(q);mine[key(q)]=1}else{d.known++;delete mine[key(q)]}if(two)$('#card').classList.add(missed?'toagain':'toknown');const p=$('.piles10');if(p)p.outerHTML=piles(d)}end(t,b,1500)})};
export const recard=(q,h,t)=>{const d=q.deck,l=[...d.again],say=s=>play(q.L+voiced(s));let tries=0;
if(!l.length){const s=M('Semua kartu sudah bisa!','You know all the cards!');t.draw(h+bar(s,t)+piles(d)+'<p id="msg" class="msg8" aria-live="polite"></p>');$('#hear').onclick=()=>say(s);say(s);beep(523,659,784);return end(t,$('.piles10'),1900)}
t.draw(h+bar(M('Latih lagi. Tidak mengurangi hati.','Practise again. It costs no hearts.'),t)+`<div class="card10" id="card"></div><p id="msg" class="msg8" aria-live="polite"></p><div class="opts" id="op10"></div><div id="pp"></div>`);
const next=()=>{$('#pp').innerHTML=piles(d);if(!l.length||tries>9)return end(t,$('#card'),700);const c=l[0];let shown=false,over=false;tries++;$('#card').innerHTML=big(c.sum)+groups(c);t.say(M(`${c.x} kelompok, isinya ${c.y}.`,`${c.x} groups of ${c.y}.`));$('#op10').innerHTML=c.o.map((v,j)=>`<button class="tile" data-n10="${v}" id="n${j}">${v}</button>`).join('');say(c.say);$('#hear').onclick=()=>say(over?c.spoken:c.say);
$$('[data-n10]').forEach(b=>b.onclick=()=>{if(over)return;if(b.dataset.n10!==c.a){shown=true;beep(330);b.disabled=true;return hint(c.a)}
over=true;unhint();b.classList.add('ok');beep(523,659);say(c.spoken);$('#card').innerHTML=big(c.after);l.shift();
// Still not known: the card goes under the pile and comes once more.
if(shown)l.push(c);else{d.again=d.again.filter(x=>x!==c);d.known++}setTimeout(()=>{if(b.isConnected)next()},1500)})};next()};
// ---- Story sums in steps ----
// The bar shows how the numbers belong together: parts and whole, or equal parts.
const box=(s,w,c='')=>`<span class="${c}" style="flex:${w}">${s}</span>`,line=l=>`<div>${l}</div>`;
const model=(q,a)=>{const{kind,x,y}=q,r=a||'?',u=a?'':'ask10';return`<div class="bar10">${kind==='join'?line(box(r,1,'all10 '+u))+line(box(x,x+4)+box(y,y+4,'b10')):kind==='give'?line(box(x,1,'all10'))+line(box(r,x-y+4,u)+box(y,y+4,'off10')):kind==='more'?line(box(`${q.who[0]}: ${x}`,1))+line(box(`${q.who[1]}: ${y}`,y+6,'b10')+box(r,x-y+4,u)):kind==='each'?line(box(r,1,'all10 '+u))+line(box(y,1).repeat(x)):line(box(x,1,'all10'))+line(box(r,1,u).repeat(y))}</div>`};
const SIGN={'+':['tambah','plus'],'−':['kurang','minus'],'×':['kali','times'],'÷':['bagi','divide']},WHY={join:['Dapat lagi, jadi tambah.','More comes, so plus.'],give:['Ada yang pergi, jadi kurang.','Some go away, so minus.'],more:['Mencari selisih, jadi kurang.','We look for the difference, so minus.'],each:['Kelompoknya sama banyak, jadi kali.','The groups are equal, so times.'],share:['Dibagi sama rata, jadi bagi.','Shared equally, so divide.']};
export const story=(q,h,t)=>{let step=0,known=0,over=false;const say=s=>play(q.L+voiced(s)),ASK=[M('Apa yang kita tahu? Ketuk dua kalimat.','What do we know? Tap two sentences.'),M('Apa yang ditanya? Ketuk kalimatnya.','What is asked? Tap the sentence.'),M('Tambah, kurang, atau yang lain?','Plus, minus or something else?'),M('Sekarang hitung.','Now work it out.')];if(q.signs.length<3)ASK[2]=M('Tambah atau kurang?','Plus or minus?');
t.draw(h+bar('',t)+`<div class="tell10">${q.lines.map((l,i)=>`<button data-l="${i}" id="l${i}">${l[0]}</button>`).join('')}</div><div id="mod"></div><p id="msg" class="msg8" aria-live="polite"></p><div class="opts" id="op10"></div>`);
const lines=$$('[data-l]'),HELP=[M('Cari kalimat yang ada angkanya.','Look for the sentences with a number.'),M('Cari kalimat yang bertanya. Ada tanda tanya.','Look for the question. It has a question mark.'),M(...WHY[q.kind])];
const glow=()=>{if(step<2)lines.forEach((b,i)=>b.classList.toggle('hint',q.lines[i][1]===step+1&&!b.classList.contains('know10')))};
const ask=quiet=>{unhint();$('#rl').textContent=ASK[step];t.say(q.guide&&HELP[step]||'');if(!quiet)say(ASK[step]+(q.guide&&HELP[step]?' '+HELP[step]:''));
if(step===2){$('#mod').innerHTML=model(q);$('#op10').className='opts '+(q.signs.length>2?'four10':'');$('#op10').innerHTML=q.signs.map((s,i)=>`<button class="tile" data-n10="${s}" id="n${i}" aria-label="${M(...SIGN[s])}">${s}</button>`).join('');bind(q.op,s=>HELP[2],()=>{step=3;ask()})}
if(step===3){$('#rl').innerHTML=big(`${q.x} ${q.op} ${q.y} = ?`);$('#op10').className='opts four10';$('#op10').innerHTML=q.o.map((v,i)=>`<button class="tile" data-n10="${v}" id="n${i}">${v}</button>`).join('');bind(q.a,()=>M('Lihat gambarnya, lalu hitung lagi.','Look at the picture and count again.'),b=>{over=true;b.classList.add('ok');$('#rl').innerHTML=big(q.after);$('#mod').innerHTML=model(q,q.a);say(q.spoken);end(t,b)})}
if(q.guide){glow();if(step===2)hint(q.op);if(step===3)hint(q.a)}};
const bind=(right,why,go)=>$$('[data-n10]').forEach(b=>b.onclick=()=>{if(t.busy()||over)return;if(b.dataset.n10!==right){if(q.guide)beep(330);else t.wrong(b,q.miss);b.disabled=true;if(!t.busy()){const s=why();t.say(s);hint(right);say(s)}return}beep(523,659);unhint();go(b)});
lines.forEach((b,i)=>b.onclick=()=>{if(t.busy()||over)return;const kind=q.lines[i][1];if(step>1||b.classList.contains('know10'))return say(q.lines[i][0]);
if(kind!==step+1){if(q.guide)beep(330);else t.wrong(b,q.miss);if(!t.busy()){t.say(HELP[step]);say(HELP[step]);glow()}return}
b.classList.remove('hint');b.classList.add(step?'ask10':'know10');beep(480+known*60,660);if(!step&&++known<2){say(q.lines[i][0]);return}
// What is not needed fades away.
if(step)lines.forEach((x,j)=>x.classList.toggle('gone10',!q.lines[j][1]));step++;ask()});
$('#hear').onclick=()=>say(over?q.spoken:step<3?q.say+' '+ASK[step]:`${q.x} ${q.op} ${q.y} = ?`);ask(1);say(q.say+' '+ASK[0]+(q.guide?' '+HELP[0]:''))};
