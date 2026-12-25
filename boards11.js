// Boards after the national Grade 1 books: "Kapten berkata" (simon), listen and colour (paint), song lines (lines), folding paper (fold) and joining dots (dots).
// The questions come from kapten.js, paint.js and lagu.js, the pictures from scenes.js. q.guide is the round with help: a mistake costs nothing.
import{P,svg,spk}from'./art.js';
import{play,beep}from'./sound.js';
import{$,$$}from'./app.js';
import{T as M}from'./quiz.js';
import{room,at,PAINT,drawing,dotAt,figure}from'./scenes.js';
import{named}from'./kapten.js';
const MSG='<p id="msg" class="msg8" aria-live="polite"></p>';
const bar=(t,x)=>`<div class="rulebar"><b id="rl">${x}</b><button class="ib red" id="hear" aria-label="${t.T('Dengar lagi','Hear it again')}">${spk}</button></div>`;
const dotsOf=(n,of)=>of>1?`<p class="score">${Array.from({length:of},(_,i)=>`<i class="${i<n?'on':''}"></i>`).join('')}</p>`:'';
// ---- Kapten berkata: listen, take the thing, put it in its place ----
// q.steps: [{i: thing, z: place or nothing, say, stop: the captain did not speak}]. q.all: the steps are said together, once.
export const simon=(q,h,t)=>{let k=0,sel='',miss=0;const placed={...q.pre},step=()=>q.steps[k],said=()=>q.all||step().say,hear=()=>play(q.L+said());
const zones=q.steps.some(s=>s.z),left=()=>q.items.filter(p=>!Object.values(placed).includes(p));
t.draw(h+bar(t,said())+`<div id="sc"></div><div id="rm"></div>${MSG}<div class="tray11" id="ty"></div>${q.stop?`<div class="row"><button class="go alt" id="st">✋ ${t.T('Diam','Stay still')}</button></div>`:''}`);
const show=()=>{$('#sc').innerHTML=dotsOf(k,q.steps.length);
if(zones)$('#rm').innerHTML=room(placed,q.map,q.zones.map(z=>{const[x,y]=at(z,q.map);return placed[z]?'':`<button class="zn11 ${sel?'on':''}" data-z="${z}" id="z-${z}" style="left:${x}%;top:${y}%" aria-label="${q.names[z]}"></button>`}).join(''));
$('#ty').innerHTML=left().map(p=>`<button data-i11="${p}" id="i-${p}" aria-pressed="${p===sel}" aria-label="${named(p)}">${svg(P[p])}</button>`).join('');bind()};
const help=()=>{if(!q.guide&&miss<2)return;const s=step();if(s.stop)return $('#st').classList.add('hint');const e=!sel||sel!==s.i?$('#i-'+s.i):$('#z-'+s.z);if(e)e.classList.add('hint')};
const next=b=>{sel='';miss=0;k++;t.say('');beep(523,784);if(k>=q.steps.length){show();t.done(2);return}show();$('#rl').innerHTML=said();if(!q.all){const e=$('#rm');setTimeout(()=>{if(e.isConnected&&step())hear()},450)};help()};
const bad=(b,what)=>{miss++;if(q.guide){beep(330)}else t.wrong(b,q.miss);if(t.busy())return;t.say(what);show();help()};
const bind=()=>{$$('[data-i11]').forEach(b=>b.onclick=()=>{if(t.busy())return;const s=step(),p=b.dataset.i11;if(s.stop)return bad(b,t.T('Kapten tidak berkata apa-apa. Diam saja!','The captain said nothing. Stay still!'));
if(!s.z){if(p!==s.i)return bad(b,`${t.T('Itu','That is')} ${named(p)}.`);placed['done'+k]=p;return next()}
sel=sel===p?'':p;beep(480);show();help()});
$$('[data-z]').forEach(b=>b.onclick=()=>{if(t.busy())return;const s=step();if(!sel){t.say(t.T('Ketuk bendanya dulu.','Tap the thing first.'));return beep(330)}
if(sel!==s.i){const w=sel;sel='';return bad(b,`${t.T('Itu','That is')} ${named(w)}. ${t.T('Dengar lagi.','Listen again.')}`)}if(b.dataset.z!==s.z)return bad(b,`${t.T('Itu','That is')} ${q.names[b.dataset.z]}.`);placed[s.z]=sel;next()})};
if($('#st'))$('#st').onclick=()=>{if(t.busy())return;if(!step().stop)return bad($('#st'),t.T('Kapten berkata, jadi lakukan!','The captain said it, so do it!'));next()};
$('#hear').onclick=hear;show();help();hear()};
// ---- Listen and colour ----
// q.steps: [{p: [parts that are right], c: colour, say}]. A part stays in its colour.
export const paint=(q,h,t)=>{let k=0,c='',miss=0;const col={},step=()=>q.steps[k],hear=()=>play(step().say);
t.draw(h+bar(t,step().say)+`<div id="sc"></div><div id="dr"></div>${MSG}<div class="pal11">${q.colors.map(x=>`<button data-c11="${x}" id="c-${x}" aria-pressed="false" aria-label="${x}" style="--c:${PAINT[x]}"></button>`).join('')}</div>`);
const show=()=>{$('#sc').innerHTML=dotsOf(k,q.steps.length);$('#dr').innerHTML=drawing(q.parts,col,1,q.ground);$$('[data-p]').forEach(b=>b.onclick=()=>tap(b))};
const pick=x=>{c=x;$$('[data-c11]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.c11===c))};
const help=()=>{if(miss<2)return;$('#c-'+step().c).classList.add('hint');const e=$('#p-'+step().p.find(x=>!col[x]));if(e)e.classList.add('glow11')};
const tap=b=>{if(t.busy())return;const p=b.dataset.p,s=step();if(col[p])return;if(!c){beep(330);return t.say(t.T('Pilih warnanya dulu.','Choose a colour first.'))}
const okP=s.p.includes(p),okC=c===s.c;if(!okP||!okC){miss++;t.wrong(b,s.say);if(!t.busy()){t.say(okP?t.T('Bendanya benar, warnanya belum.','Right thing, but not the right colour.'):okC?t.T('Warnanya benar, bendanya belum.','Right colour, but not the right thing.'):t.T('Dengar lagi, ya.','Listen again.'));hear();help()}return}
col[p]=c;beep(523,784);if((s.n||1)>s.p.filter(x=>col[x]).length)return show();miss=0;$$('.hint').forEach(e=>e.classList.remove('hint'));k++;show();t.say('');if(k===q.steps.length){k--;return t.done(2)}$('#rl').textContent=step().say;pick('');const e=$('#sc');setTimeout(()=>{if(e.isConnected)hear()},450)};
$$('[data-c11]').forEach(b=>b.onclick=()=>{if(t.busy())return;pick(b.dataset.c11);beep(520);play(c)});$('#hear').onclick=hear;show();hear()};
// ---- Song lines: what comes next? The song grows from the top down ----
export const lines=(q,h,t)=>{let k=q.from||0;const L=q.seq,one=(x,i)=>`${q.pics&&q.pics[i]?svg(P[q.pics[i]]):''}<span>${x}</span>`,hear=()=>play(q.L+(k?L[k-1]:q.say));
t.draw(h+bar(t,q.rule)+`<ol class="song11" id="sg"></ol>${MSG}<div class="ln11">${q.keys.map(i=>`<button data-l11="${i}" id="ln${i}">${one(L[i],i)}</button>`).join('')}</div>`);
const show=()=>{$('#sg').innerHTML=L.slice(0,k).map((x,i)=>`<li>${one(x,i)}</li>`).join('')+(k<L.length?'<li class="now11">🎵 …</li>':'');$('#sg').scrollTop=1e4};
$$('[data-l11]').forEach(b=>b.onclick=()=>{if(t.busy())return;const i=+b.dataset.l11;if(L[i]!==L[k]){t.wrong(b,q.miss);if(!t.busy())play(q.L+L[i]);return}b.remove();$$('.hint').forEach(e=>e.classList.remove('hint'));k++;show();t.say('');beep(460+k*50);play(q.L+L[k-1]);if(k===L.length)t.done(2)});
$('#hear').onclick=hear;show();play(q.L+q.say,...(k?L.slice(0,k).map(x=>q.L+x):[]))};
// ---- Fold a paper, open it and count the parts ----
export const fold=(q,h,t)=>{let k=0,open=false;const SIZE=[[1,1],[.5,1],[.5,.5],[.25,.5]],ask=t.T,say=s=>play(q.L+s);
t.draw(h+bar(t,q.rule)+`<div class="fold11"><div id="pp" class="pp11 ${q.shape}"></div></div>${MSG}<div class="row" id="fb"></div><div class="opts" id="fo"></div>`);
const cells=n=>{const c=[1,2,2,4][n],r=[1,1,2,2][n];return`<div class="cr11" style="grid-template-columns:repeat(${c},1fr);grid-template-rows:repeat(${r},1fr)">${'<i></i>'.repeat(c*r)}</div>`};
const show=()=>{const[x,y]=open?[1,1]:SIZE[k];$('#pp').style.width=x*100+'%';$('#pp').style.height=y*100+'%';$('#pp').innerHTML=open?cells(k):'';$('#pp').classList.toggle('thick11',!open&&k>0)};
const btn=()=>{$('#fb').innerHTML=open?'':k<q.n?`<button class="go" id="fl">📄 ${ask('Lipat','Fold')} ${k+1}</button>`:`<button class="go" id="op">👐 ${ask('Buka','Open')}</button>`;
if($('#fl'))$('#fl').onclick=()=>{if(t.busy())return;k++;beep(420+k*60);show();btn();t.say(k<q.n?ask('Lipat lagi, ujung bertemu ujung.','Fold again, edge to edge.'):ask('Berapa bagiannya nanti? Tebak dulu, lalu buka!','How many parts will there be? Guess, then open!'))};
if($('#op'))$('#op').onclick=()=>{if(t.busy())return;open=true;beep(523,659);show();btn();$('#rl').textContent=q.ask2;say(q.ask2);t.say('');
if(q.guide)$$('.cr11 i').forEach((e,i)=>e.textContent=i+1);
$('#fo').classList.toggle('tri',q.o.length===3);$('#fo').innerHTML=q.o.map((x,i)=>`<button class="tile ${String(x).length>5?'long':''}" data-n11="${i}">${x}</button>`).join('');$$('[data-n11]').forEach(b=>b.onclick=()=>{if(t.busy())return;if(q.o[+b.dataset.n11]!==q.a){if(q.guide)beep(330);else t.wrong(b,q.miss);if(!t.busy()){b.disabled=true;$$('.cr11 i').forEach((e,i)=>e.textContent=i+1);t.say(ask('Hitung bagiannya.','Count the parts.'))}return}b.classList.add('ok');t.done(1);t.say(q.after);say(q.spoken||q.after)})}};
show();btn();$('#hear').onclick=()=>say(open?q.ask2:q.rule);say(q.rule)};
// ---- Join the dots ----
const cut=l=>{let p=l;for(let go=true;go;){go=false;for(let i=0;i<p.length&&p.length>2;i++){const[a,b,c]=[p[(i+p.length-1)%p.length],p[i],p[(i+1)%p.length]];if((b[0]-a[0])*(c[1]-b[1])===(b[1]-a[1])*(c[0]-b[0])){p=p.filter((_,j)=>j!==i);go=true;break}}}return p};
const turn=(a,b,c)=>Math.sign((b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]));
const cross=(a,b,c,d)=>turn(a,b,c)*turn(a,b,d)<0&&turn(c,d,a)*turn(c,d,b)<0;
// What was drawn: {n: corners, area, right: right angles, par: pairs of parallel sides, same: equal sides, ok: the lines do not cross}.
export const shapeOf=l=>{const p=cut(l),n=p.length,v=p.map((a,i)=>[p[(i+1)%n][0]-a[0],p[(i+1)%n][1]-a[1]]);let ok=n>2;for(let i=0;i<n;i++)for(let j=i+2;j<n;j++)if((j+1)%n!==i&&cross(p[i],p[i+1],p[j],p[(j+1)%n]))ok=false;
const area=Math.abs(p.reduce((s,a,i)=>s+a[0]*p[(i+1)%n][1]-a[1]*p[(i+1)%n][0],0))/2,right=v.filter((a,i)=>{const b=v[(i+1)%n];return a[0]*b[0]+a[1]*b[1]===0}).length,par=n===4?[0,1].filter(i=>v[i][0]*v[i+2][1]===v[i][1]*v[i+2][0]).length:0;
return{p,n,area,right,par,same:new Set(v.map(a=>a[0]**2+a[1]**2)).size===1,ok:ok&&area>0}};
const key=l=>cut(l).map(String).sort().join('|');
export const fits=(q,l)=>{const s=shapeOf(l);if(!s.ok)return false;if(q.like)return key(l)===key(q.like);return{tri:s.n===3,rtri:s.n===3&&s.right===1,quad:s.n===4,sq:s.n===4&&s.right===4&&s.same,rect:s.n===4&&s.right===4&&!s.same,box:s.n===4&&s.right===4,par:s.n===4&&s.par===2&&s.right===0,trap:s.n===4&&s.par===1,five:s.n===5,six:s.n===6}[q.kind]&&(!q.area||s.area===q.area)};
const what=(s,t)=>!s.ok?t.T('Garisnya bersilangan.','The lines cross.'):s.n===3?t.T('Itu segitiga.','That is a triangle.'):s.n===4&&s.right===4?s.same?t.T('Itu persegi.','That is a square.'):t.T('Itu persegi panjang.','That is a rectangle.'):s.n===4&&s.par===2?t.T('Itu jajargenjang.','That is a parallelogram.'):s.n===4&&s.par===1?t.T('Itu trapesium.','That is a trapezium.'):t.T(`Itu punya ${s.n} sudut.`,`That has ${s.n} corners.`);
export const dots=(q,h,t)=>{const n=q.n;let l=[],over=false,miss=0;const say=()=>play(q.L+q.rule);
t.draw(h+bar(t,q.rule)+`<div class="dots11" id="dt"></div>${MSG}<div class="row"><button class="go alt" id="cl">↩️ ${t.T('Ulangi','Start again')}</button></div>`);
const show=(close,see)=>{$('#dt').innerHTML=`<svg viewBox="0 0 300 300"><path d="M0 0h300v300H0z" fill="#fffdf7"/>${q.area?Array.from({length:(n-1)*(n-1)},(_,i)=>{const[x,y]=dotAt(n,i%(n-1),i/(n-1)|0),w=300/n;return`<path d="M${x} ${y}h${w}v${w}h-${w}z" fill="none" stroke="#c9dbe2" stroke-width="2"/>`}).join(''):''}${q.like||see?`<g opacity=".3">${figure(n,q.like||see,1)}</g>`:''}${figure(n,l,close)}${Array.from({length:n*n},(_,i)=>{const[x,y]=dotAt(n,i%n,i/n|0),j=l.findIndex(a=>a[0]===i%n&&a[1]===(i/n|0));return`<circle cx="${x}" cy="${y}" r="${j===0?12:9}" fill="${j<0?'#12343b':j?'#e8452c':'#1f9e4a'}"/>`}).join('')}</svg>${Array.from({length:n*n},(_,i)=>`<button data-d11="${i}" id="d${i}" style="left:${(i%n+.5)*100/n}%;top:${((i/n|0)+.5)*100/n}%" aria-label="${i%n+1}, ${(i/n|0)+1}"></button>`).join('')}`;
$$('[data-d11]').forEach(b=>b.onclick=()=>tap(+b.dataset.d11,b))};
const tap=(i,b)=>{if(t.busy()||over)return;const a=[i%n,i/n|0],j=l.findIndex(x=>x+''===a+'');if(j<0){l.push(a);beep(440+l.length*40);show();t.say(l.length>2?t.T('Ketuk titik hijau untuk menutup.','Tap the green dot to close it.'):'');return}
if(j===l.length-1){l.pop();beep(360);return show()}if(j||l.length<3)return beep(330);
show(1);if(fits(q,l)){over=true;t.done(2);t.say(q.after);play(q.L+q.after);return}const s=what(shapeOf(l),t),was=l;miss++;t.wrong($('#dt'),q.miss);if(t.busy())return;t.say(q.like?t.T('Belum sama. Ikuti gambar yang pudar.','Not the same yet. Follow the pale picture.'):s+' '+(q.area?t.T('Lihat juga jumlah kotaknya.','Look at the number of squares too.'):t.T('Coba lagi.','Try again.')));l=[];setTimeout(()=>{if(!over&&$('#dt')&&!l.length)show(0,miss>1&&q.see)},900)};
$('#cl').onclick=()=>{if(over||t.busy())return;l=[];t.say('');show(0,miss>1&&q.see)};$('#hear').onclick=say;show();say()};
