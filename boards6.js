// The word search board, used by year2.js: tap the letters of each word one by one.
import{P,svg,spk}from'./art.js';
import{play,beep}from'./sound.js';
import{$,$$}from'./app.js';
export const search=(q,h,t)=>{let k=0,i=0,miss=0;t.draw(h+`<div class="rulebar"><b id="rl">${q.rule}</b><button class="ib red" id="hear" aria-label="${t.T('Dengar lagi','Hear it again')}">${spk}</button></div><div class="sw" id="sw" aria-live="polite"></div><p id="msg" aria-live="polite"></p><div class="sg" style="--n:${q.n}">${q.g.map((r,y)=>r.map((c,x)=>`<button data-l="${x}-${y}" id="s${x}-${y}">${c}</button>`).join('')).join('')}</div>`);
const say=(w,...more)=>play((q.L||'')+w,...more),now=()=>q.words[k],cell=()=>$('#s'+now().at[i].join('-')),show=()=>{const w=now();$('#sw').innerHTML=`${svg(P[w.p])}<b>${[...w.w].map((c,j)=>`<i class="${j<i?'on':''}">${c}</i>`).join('')}</b><small>${k+1} / ${q.words.length}</small>`},word=()=>{show();say(now().w,...t.means(now().w))};
$('#hear').onclick=()=>say(now().w);play((q.L||'')+q.say,(q.L||'')+now().w);show();
$$('[data-l]').forEach(b=>b.onclick=()=>{if(t.busy())return;const w=now(),c=cell();if(b!==c){miss++;if(b.textContent===w.w[i]){beep(300);t.say(t.T('Hurufnya benar, tetapi bukan yang ini. Cari di tempat lain.','Right letter, but not this one. Look somewhere else.'))}else t.wrong(b,w.w);if(miss>1&&!t.busy())c.classList.add('glow');return}
c.classList.remove('glow');c.classList.add('sel');i++;beep(460+i*50);t.say('');if(i<w.w.length){show();return}
show();for(const a of w.at){const e=$('#s'+a.join('-'));e.classList.remove('sel');e.classList.add('got')}i=0;miss=0;k++;if(k===q.words.length){k--;i=w.w.length;show();t.got(w.w);return t.done(2)}t.got(w.w,1);word()})};
