// Sums in columns: the board for columns.js. One box at a time lights up; the child taps the digit that belongs there. In minus there is a button for borrowing.
import{spk,cub}from'./art.js';
import{play,beep}from'./sound.js';
import{$,$$}from'./app.js';
import{T as M}from'./quiz.js';
import{voiced}from'./columns.js';
import{bars,dots}from'./boards8.js';
export const column=(q,h,t)=>{let k=0,over=false,shown=!!q.guide,miss=0;const N=q.steps.length,minus=q.op==='−',div=q.op==='÷';
t.draw(h+`<div class="rulebar"><b id="rl"></b><button class="ib red" id="hear" aria-label="${t.T('Dengar lagi','Hear it again')}">${spk}</button></div>${q.claim?`<div class="claim10" id="claim"><i>${cub(t.fur,0)}</i><b>${q.claim}</b></div>`:''}<div class="paper9"><div class="grid9${q.rows>7?' tall9':''}" id="g9" style="--c:${q.cols+(div?1:0)};--r:${q.rows}"></div><div class="pic9" id="p9"></div></div><p id="msg" class="msg8" aria-live="polite"></p><div class="keys9">${[1,2,3,4,5,6,7,8,9,0].map(n=>`<button class="tile" data-k9="${n}" id="k${n}">${n}</button>`).join('')}${minus?`<button class="tile lend9" id="lend">${M('Pinjam 1 puluhan','Borrow 1 ten')}</button>`:''}</div>`);
const say=s=>play(q.L+voiced(s)),W=q.cols+(div?1:0),at=(r,c)=>`grid-area:${r+1}/${W-c}`;
const draw=()=>{const s=q.steps[k],cells=q.cells.filter(z=>z.k<=k).map(z=>`<span class="${z.cls||''} ${z.off!==undefined&&k>=z.off?'cut9':''}" style="${at(z.r,z.c)}">${z.t}</span>`);
// Written digits, the box whose turn it is and, in the sums that stand upright, the empty boxes of the answer.
q.steps.forEach((x,i)=>{if(x.borrow||i>k&&(div||x.small||x.c>=q.cols-1))return;cells.push(`<span class="in9 ${x.small?'sm9':''} ${i===k?'now9':i<k?'done9':''}" style="${at(x.r,x.c)}">${i<k?x.d:''}</span>`)});
if(div)cells.push(`<span style="${at(1,q.cols)}">${q.by}</span><i class="roof9" style="grid-area:2/2/3/${W+1}"></i>`,...q.line.filter(l=>l.k<=k).map(l=>`<i class="ln9" style="grid-area:${l.r+1}/${W-l.c-l.n+1}/${l.r+2}/${W-l.c+1}"></i>`));
else cells.push(`<span class="op9" style="${at(2,q.cols-1)}">${q.op}</span><i class="ln9" style="grid-area:3/1/4/${W+1}"></i>`);
$('#g9').innerHTML=cells.join('');$('#rl').textContent=over?q.claim?`${q.sum0} = ${q.a}`:q.after:s.p;
const p=s&&shown&&s.pic;$('#p9').innerHTML=p?p.map(([a,b])=>`<div><span class="ts">${bars(a)}</span><span class="os">${dots(b)}</span></div>`).join('<b>+</b>'):''
};
const ask=()=>{const s=q.steps[k];draw();if(q.guide){t.say(s.full);say(s.full);$$('.keys9 .hint').forEach(b=>b.classList.remove('hint'));$(s.borrow?'#lend':'#k'+s.d).classList.add('hint')}else say(s.p)};
const good=()=>{k++;miss=0;$$('.keys9 .hint').forEach(b=>b.classList.remove('hint'));$$('.keys9 button').forEach(b=>{b.disabled=false});if(!q.guide){shown=false;t.say('')}beep(480+k*40);if(k<N)return ask();
over=true;$$('.keys9 .hint').forEach(b=>b.classList.remove('hint'));draw();t.say('');$('#g9').classList.add('ok9');beep(523,659);if(q.claim)return judge();say(q.spoken);
// Time to hear the whole sum before the level goes on.
const g=$('#g9');setTimeout(()=>{if(g.isConnected)t.done(1)},1700)};
// Checking a minus sum (check in methods.js): the plus sum is done, now the child says if the captain was right.
const judge=()=>{const s=M(`Apakah ${q.claim} benar?`,`Is ${q.claim} right?`);$('.keys9').innerHTML=`<button class="tile lend9 yes9" id="yes">${M('Benar','Right')} ✓</button><button class="tile lend9 yes9" id="no">${M('Salah','Wrong')} ✗</button>`;const hintIt=()=>{$(q.right?'#yes':'#no').classList.add('hint')},tip=M(`Dapat ${q.a}. Soalnya mulai dari ${q.x0}. Sama?`,`We got ${q.a}. The sum starts with ${q.x0}. Is it the same?`);
t.say(tip);say(tip);if(q.guide)hintIt();for(const[id,v]of[['#yes',true],['#no',false]])$(id).onclick=()=>{const b=$(id);if(t.busy()||b.dataset.off)return;if(v!==q.right){if(q.guide)beep(330);else t.wrong(b,q.miss);b.dataset.off=1;b.disabled=true;if(!t.busy()){t.say(tip);hintIt()}return}
$$('.keys9 button').forEach(x=>{x.dataset.off=1;x.classList.remove('hint')});b.classList.add('ok');$('#claim').classList.add(q.right?'yes10':'no10');const e=q.after.slice(q.after.indexOf('. ')+2);t.say(e);beep(523,659);say(e);setTimeout(()=>{if(b.isConnected)t.done(1)},2600)};$('#rl').textContent=s};
const no=b=>{const s=q.steps[k];if(q.guide){beep(330);return t.say(s.full)}t.wrong(b,q.miss);miss++;shown=true;draw();b.disabled=true;if(t.busy())return;t.say(s.full);$(s.borrow?'#lend':'#k'+s.d).classList.add('hint')};
$('#hear').onclick=()=>say(over?q.claim?$('#rl').textContent:q.spoken:q.guide||miss?q.steps[k].full:q.steps[k].p);
$$('[data-k9]').forEach(b=>b.onclick=()=>{if(t.busy()||over)return;const s=q.steps[k];if(!s.borrow&&+b.dataset.k9===s.d)good();else no(b)});
if(minus)$('#lend').onclick=()=>{if(t.busy()||over)return;if(q.steps[k].borrow)return good();
// Borrowing when it is not needed is no mistake in the sum, so it costs nothing.
beep(330);const s=M('Tidak perlu pinjam di sini.','No need to borrow here.');t.say(s);say(s)};
ask();if(q.claim)say(q.say+' '+q.steps[0].p)};
