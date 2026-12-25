// Tens and ones: the board for tens.js. Two columns hold bars of ten beads and single beads. The child taps, and the voice says each step:
// + and × put beads in, and ten ones are tied into a bar; − takes ones out and opens a bar when there are none left; ÷ shares the bars first, opens the one that is left and shares the ones.
// Moving never costs a heart, only a wrong answer does.
import{spk,cub}from'./art.js';
import{play,beep}from'./sound.js';
import{$,$$}from'./app.js';
import{T as M}from'./quiz.js';
export const bars=n=>'<i class="tb"></i>'.repeat(n),dots=n=>'<i class="ob"></i>'.repeat(n);const ten=n=>n/10|0;
export const bundle=(q,h,t)=>{const{op,x,y}=q,by=op==='÷'?y:0,has0=op==='×'?[0,0]:[ten(x),x%10];let[tens,ones]=has0,src=op==='+'?y:op==='×'?x:0,need=op==='−'?y:0,took=0,gave=[0,0],done=false,told='',goal='',end=0;
t.draw(h+`<div class="rulebar"><b id="rl">${q.rule}</b><button class="ib red" id="hear" aria-label="${t.T('Dengar lagi','Hear it again')}">${spk}</button></div>
${op==='÷'?'':`<div class="src8" id="src"></div>`}<div class="mat8"><button id="tn"><small>${M('Puluhan','Tens')}<b></b></small><span class="ts"></span></button><button id="on"><small>${M('Satuan','Ones')}<b></b></small><span class="os"></span></button></div>${op==='÷'?`<div class="share8" style="--c:${by}">${'<div class="p8b"><span class="ts"></span><span class="os"></span><small></small></div>'.repeat(by)}</div>`:''}<p id="msg" class="msg8" aria-live="polite"></p><div class="opts" id="op7">${q.o.map((v,i)=>`<button class="tile" data-n8="${v}" id="n${i}">${v}</button>`).join('')}</div>`);
const say=s=>play(q.L+s),END={'+':M('Sekarang ada berapa?','How many are there now?'),'−':M('Sisanya berapa?','How many are left?'),'×':M('Ada berapa semuanya?','How many are there in all?'),'÷':M('Satu piring isinya berapa?','How many are on one plate?')}[op];
// What to do now: [where to tap, what the voice says]. Nothing left to do: the question.
const next=()=>op==='+'||op==='×'?ones>9?['on',M('Sudah 10 satuan! Ketuk untuk mengikatnya jadi satu puluhan.','Ten ones! Tap them to tie them into one ten.')]:src?['src',op==='+'?M('Ketuk manik di atas untuk menambahkannya.','Tap the beads at the top to add them.'):M(`Ketuk kartu ${y}.`,`Tap a card with ${y}.`)]:null
:op==='−'?!need?null:ones?['on',M('Ketuk satuan untuk mengambilnya.','Tap the ones to take them away.')]:['tn',M('Satuannya habis. Ketuk satu puluhan untuk membukanya jadi 10 satuan.','No ones left. Tap a ten to open it into 10 ones.')]
:tens>=by?['tn',M('Bagikan puluhan: satu untuk setiap piring.','Share the tens: one for every plate.')]:tens?['tn',M('Puluhannya kurang. Ketuk untuk membukanya jadi 10 satuan.','Not enough tens. Tap to open one into 10 ones.')]:ones?['on',M('Sekarang bagikan satuan: satu untuk setiap piring.','Now share the ones: one for every plate.')]:null;
const count=(e,n)=>{e.textContent=q.guide||end?n:''};
const look=()=>{$('#tn .ts').innerHTML=bars(tens);$('#on .os').innerHTML=dots(ones);count($('#tn small b'),tens);count($('#on small b'),ones);
if(op==='+')$('#src').innerHTML=Array.from({length:src},(_,i)=>`<button data-s8 id="s${i}" aria-label="${M('Satuan','One')}"><i class="ob"></i></button>`).join('');
if(op==='×')$('#src').innerHTML=Array.from({length:src},(_,i)=>`<button class="card8" data-s8 id="s${i}" aria-label="${y}"><span class="ts">${bars(ten(y))}</span><span class="os">${dots(y%10)}</span></button>`).join('');
if(op==='−')$('#src').innerHTML=`<span class="cub8">${cub(0,0)}</span><span class="os">${dots(took)}${'<i class="ob no8"></i>'.repeat(need)}</span>`;
$$('.p8b').forEach((p,i)=>{p.children[0].innerHTML=bars(gave[0]);p.children[1].innerHTML=dots(gave[1]);p.children[2].textContent=!i&&(q.guide||end)&&gave[0]?`${gave[0]*10} + ${gave[1]}`:''});
$$('[data-s8]').forEach(b=>b.onclick=()=>tap('src'));
const n=next();for(const id of['tn','on'])$('#'+id).classList.toggle('go8',!!n&&n[0]===id);if($('#src'))$('#src').classList.toggle('go8',!!n&&n[0]==='src');
if(!n&&!done){done=true;$('#rl .sum').textContent=`${q.sum} = ?`;$('#op7').classList.add('on');t.say(END);setTimeout(()=>{if(done&&!end&&$('#op7'))say(END)},400);return}
if(n&&n[1]!==told){told=n[1];t.say(told);if(goal)say(told);goal=n[0]}};
const tap=id=>{if(t.busy()||done)return;const n=next();if(!n)return;if(n[0]!==id){beep(330);say(n[1]);return}
if(id==='src'){src--;if(op==='+')ones++;else{tens+=ten(y);ones+=y%10}beep(440+ones*20)}
else if(op==='+'||op==='×'){ones-=10;tens++;beep(523,784)}
else if(op==='−'){if(id==='on'){ones--;need--;took++;beep(400+took*30)}else{tens--;ones=10;beep(784,523)}}
else if(id==='tn'&&tens>=by){tens-=by;gave[0]++;beep(523)}else if(id==='tn'){tens--;ones+=10;beep(784,523)}else{ones-=by;gave[1]++;beep(620)}
look()};
$('#tn').onclick=()=>tap('tn');$('#on').onclick=()=>tap('on');
$('#hear').onclick=()=>say(done?END:q.say+' '+told);look();say(q.say+(told?' '+told:''));
$$('[data-n8]').forEach(b=>b.onclick=()=>{if(t.busy()||!done||end===2)return;
if(b.dataset.n8!==q.a){if(!q.guide)t.wrong(b,q.miss);else beep(330);end=1;b.disabled=true;look();if(!t.busy())t.say(M('Hitung puluhan dulu, lalu satuan.','Count the tens first, then the ones.'));$$('[data-n8]').forEach(o=>o.classList.toggle('hint',o.dataset.n8===q.a));return}
end=2;t.say('');$$('.hint').forEach(o=>o.classList.remove('hint'));b.classList.add('ok');$('#rl .sum').textContent=q.after;look();beep(523,659);say(q.spoken);
// Time to hear the whole sum before the level goes on.
setTimeout(()=>{if(b.isConnected)t.done(1)},1700)})};
