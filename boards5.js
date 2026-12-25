// The boards of the five maths games in newmath.js. They work like the ones in games.js.
import{P,svg,spk,cub}from'./art.js';
import{play,beep}from'./sound.js';
import{$,$$}from'./app.js';
import{f}from'./quiz.js';
import{doOp,opText,fits,line,scales,picture,icon,SHAPE}from'./newmath.js';
import{T as M}from'./quiz.js';
const MSG='<p id="msg" aria-live="polite"></p>',head=(q,t,x='')=>`<div class="rulebar">${x}<b id="rl">${q.rule}</b><button class="ib red" id="hear" aria-label="${t.T('Dengar lagi','Hear it again')}">${spk}</button></div>`;
const hearIt=q=>{const g=()=>play(q.L+q.say);$('#hear').onclick=g;g()};
// Boat: one of two gates in every row. After the last gate the harbor counts the crates.
export const gate=(q,h,t)=>{let n=q.start,k=0;const N=q.rows.length;t.draw(h+head(q,t)+`<div class="river" style="--n:${N}"><div class="aim"><i aria-hidden="true">🎯</i><b>${f(q.goal)}</b></div>${q.rows.map((r,i)=>`<div class="gates" id="r${i}">${r.map((o,j)=>`<button data-g="${i}-${j}" id="g${i}-${j}">${opText(o)}</button>`).join('')}</div>`).reverse().join('')}<div class="ship" id="shp"><span>${svg(P.boat)}</span><b id="num"></b></div></div>${MSG}`);hearIt(q);
const put=()=>{$('#num').textContent=f(n);$$('.gates').forEach(r=>{const i=+r.id.slice(1);r.classList.toggle('now',i===k);r.querySelectorAll('button').forEach(b=>{b.disabled=i!==k})})},again=()=>{n=q.start;k=0;$$('.gates .on').forEach(b=>b.classList.remove('on'));put()};put();
$$('[data-g]').forEach(b=>b.onclick=()=>{if(t.busy())return;const[i,j]=b.dataset.g.split('-').map(Number);if(i!==k)return;t.say('');n=doOp(n,q.rows[i][j]);b.classList.add('on');k++;beep(440+k*90);put();const s=$('#shp');s.classList.remove('hop');void s.offsetWidth;s.classList.add('hop');if(k<N)return;if(n===q.goal)return t.done(2);const got=n;t.wrong(s,q.miss);if(!t.busy()){t.say(t.T(`Jadi ${f(got)}, bukan ${f(q.goal)}. Coba gerbang lain.`,`That makes ${f(got)}, not ${f(q.goal)}. Try other gates.`));again()}})};
// Number line: tap where the tiger lands, or how many hops it needs.
export const hop=(q,h,t)=>{const hops=q.ask==='hops',o=hops?[...new Set([q.n,q.n+1,Math.max(1,q.n-1),q.n+2])].sort((a,b)=>a-b):[];t.draw(h+head(q,t)+`<div class="hopb"><div class="hopin"><div id="ln">${line(q,0)}</div><span class="hopper" id="hp">${cub(t.fur)}</span></div></div>${MSG}${hops?`<div class="opts">${o.map(x=>`<button class="tile" data-n="${x}">${x}</button>`).join('')}</div>`:`<div class="marks" style="--n:${Math.ceil(q.marks.length/(q.marks.length>6?2:1))}">${q.marks.map((m,i)=>`<button class="tile ${m.length>4?'xl':m.length>3?'long':''}" data-k="${i}" ${i===q.a?'aria-current="true"':''}>${m}</button>`).join('')}</div>`}`);hearIt(q);
const at=i=>{$('#hp').style.left=`${(12+i*316/(q.marks.length-1))/3.4}%`};at(q.a);
const run=()=>{t.done(2);let i=0;const go=()=>{if(!$('#hp')||i>=q.n)return;i++;at(q.a+(q.back?-1:1)*i*q.by);$('#ln').innerHTML=line(q,i);beep(440+i*50);setTimeout(go,Math.min(300,1500/q.n))};go()};
const no=b=>{t.wrong(b,q.miss);if(!t.busy()&&q.bad>1)$('#ln').innerHTML=line(q,1)};
$$('[data-n]').forEach(b=>b.onclick=()=>{if(t.busy())return;if(+b.dataset.n===q.n){b.classList.add('ok');run()}else no(b)});$$('[data-k]').forEach(b=>b.onclick=()=>{if(t.busy())return;if(+b.dataset.k===q.b){b.classList.add('ok');run()}else no(b)})};
// Pairs: tap two cards that make the number.
export const pairs=(q,h,t)=>{let on=null,left=q.cards.length/2;t.draw(h+head(q,t)+`<div class="goalb">${q.sign==='×'?'? × ?':'? + ?'} = <b>${q.goal}</b></div>${MSG}<div class="mem p8">${q.cards.map((c,i)=>`<button data-c="${i}" id="c${i}" aria-pressed="false">${c}</button>`).join('')}</div>`);hearIt(q);
$$('[data-c]').forEach(b=>b.onclick=()=>{if(t.busy()||b.disabled)return;const i=+b.dataset.c;if(on===i){on=null;b.setAttribute('aria-pressed',false);return}if(on===null){on=i;b.setAttribute('aria-pressed',true);t.say('');beep(520);return}
const a=$('#c'+on),x=q.cards[on],y=q.cards[i];on=null;a.setAttribute('aria-pressed',false);if(!fits(q,x,y)){t.wrong(b,q.miss);return}for(const e of[a,b]){e.disabled=true;e.classList.add('got')}beep(523,784);t.say(`${x} ${q.sign} ${y} = ${q.goal}`);if(!--left)t.done(2)})};
// Scale: put weights on the right pan, then check. In Basic levels the beam moves right away.
export const scale=(q,h,t)=>{let on=[];const sum=()=>q.add+on.reduce((a,i)=>a+q.w[i],0);t.draw(h+head(q,t)+`<div id="sc5"></div>${MSG}<div class="wts">${q.w.map((w,i)=>`<button data-w5="${i}" id="w${i}" aria-pressed="false">${f(w)}${q.un}</button>`).join('')}</div><div class="row"><button class="go" id="ok">⚖️ ${t.T('Cek','Check')}</button></div>`);hearIt(q);
const put=see=>{const s=sum();$('#sc5').innerHTML=scales(q.left,on.length?(q.live||see||on.length+(q.add?1:0)<2?f(s)+q.un:[...(q.add?[q.add]:[]),...on.map(i=>q.w[i])].map(f).join('+')):q.add?f(q.add):'?',q.live||see?Math.sign(s-q.goal):on.length?0:-1)};put();
$$('[data-w5]').forEach(b=>b.onclick=()=>{if(t.busy())return;const i=+b.dataset.w5;on=on.includes(i)?on.filter(x=>x!==i):[...on,i];b.setAttribute('aria-pressed',on.includes(i));beep(on.includes(i)?520:400);t.say('');put()});
$('#ok').onclick=()=>{if(t.busy())return;if(!on.length)return t.say(t.T('Pilih beban dulu','Choose a weight first'));const s=sum();put(1);if(s===q.goal){t.done(2);return}t.wrong($('#sc5'),q.miss);if(!t.busy())t.say(s>q.goal?t.T('Kanan terlalu berat','The right side is too heavy'):t.T('Kanan terlalu ringan','The right side is too light'))}};
// Shapes: the glowing hole is filled by the right shape, name or clue.
export const house=(q,h,t)=>{const full=[];let at=0;const lab=k=>M(SHAPE[k][0],SHAPE[k][1]);t.draw(h+head(q,t)+`<div id="pc" class="pcb"></div>${MSG}<div class="tray5 m-${q.mode}">${q.tray.map(k=>`<button class="tile" data-s5="${k}" aria-label="${lab(k)}">${q.mode==='pic'?icon(k):q.mode==='name'?lab(k):M(SHAPE[k][2],SHAPE[k][3])}</button>`).join('')}</div>`);hearIt(q);
const put=()=>{$('#pc').innerHTML=picture(q,full,at);$$('[data-hole]').forEach(e=>e.onclick=()=>{if(!t.busy()){at=+e.dataset.hole;put()}})};put();
$$('[data-s5]').forEach(b=>b.onclick=()=>{if(t.busy())return;const k=b.dataset.s5;if(q.hid[at][0]!==k){t.wrong(b,lab(q.hid[at][0]));return}full.push(at);beep(523,784);t.say(lab(k));at=q.hid.findIndex((_,i)=>!full.includes(i));put();if(at<0)return t.done(2);play(q.L+lab(k))})};
