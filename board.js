// The family's leaderboard, the family's own island and the medals of a child, only as pictures and tables. together.js keeps the numbers.
import{P,cub,svg}from'./art.js';
import{smallChest}from'./isle.js';
import{guide as U}from'./quiz.js';
import{esc}from'./app.js';
import{g}from'./store.js';
import{chest,ranking,monthOf,weekOf}from'./race.js';
// What the family's coins bring to the island, in this order: name of the picture, Indonesian, English, x, y, size on a field of 360 by 210.
export const FAMILY=[['palmT','pohon kelapa','a palm tree',250,30,92],['tent','tenda','a tent',70,92,58],['fire','api unggun','a campfire',150,128,34],['flag','bendera','a flag',196,58,46],['boat','perahu','a boat',8,140,56],['parrot','burung nuri','a parrot',40,20,40],['swing','ayunan','a swing',206,112,46],['drum','gendang','a drum',118,146,30],['monkey','monyet','a monkey',262,120,42],['house','rumah','a house',136,66,60],['rainbow','pelangi','a rainbow',92,0,84],['castle','istana','a castle',180,18,64]];
const put=([p,,,x,y,w])=>`<svg x="${x}" y="${y}" width="${w}" height="${w}" viewBox="0 0 100 100">${P[p]}</svg>`;
export const famName=n=>n<=FAMILY.length?FAMILY[n-1][U(1,2)]:U('bintang emas','a gold star');
// The island with everything the family has so far. Things further back are drawn first.
export const famIsle=coins=>{const n=chest(coins).n,l=FAMILY.slice(0,n).sort((a,b)=>(a[0]!=='rainbow')-(b[0]!=='rainbow')||a[4]+a[5]-b[4]-b[5]);return`<svg class="sea" viewBox="0 0 360 210" role="img" aria-label="${U('Pulau keluarga','The family island')}: ${FAMILY.slice(0,n).map(x=>x[U(1,2)]).join(', ')}"><path d="M0 0h360v210H0z" fill="#aee9f0"/><path d="M0 112h360v98H0z" fill="#19b2c9"/><ellipse cx="190" cy="158" rx="150" ry="44" fill="#ffe2a0"/><ellipse cx="190" cy="146" rx="126" ry="32" fill="#74c95a"/>${l.map(put).join('')}</svg>`};
// How far the family is on the way to the next thing.
export const famBar=coins=>{const c=chest(coins),x=FAMILY[c.n];return`<div class="famb"><i>${smallChest}</i><div><b>🪙 ${c.have} / ${c.need}</b><span class="bar1"><u style="width:${Math.round(c.have/c.need*100)}%"></u></span></div><i>${x?svg(P[x[0]]):'<b class="em">⭐</b>'}</i></div>`};
export const goldStars=coins=>Math.max(0,chest(coins).n-FAMILY.length);
// ---- Medals. They are kept with the child: m1, m2, m3 for places among the children, j for a win together, g for the number of games. ----
export const MED=[['m1','🥇'],['m2','🥈'],['m3','🥉'],['j','🤝']];
export const medals=(m,t)=>{const N=[t('medali emas','gold medals'),t('medali perak','silver medals'),t('medali perunggu','bronze medals'),t('menang bersama','wins together')];return MED.map(([k,e],i)=>`<span class="med ${(m||{})[k]?'':'none0'}" role="img" aria-label="${(m||{})[k]||0} ${N[i]}"><i>${e}</i><b>${(m||{})[k]||0}</b></span>`).join('')};
// ---- The leaderboard ----
export const now3=()=>[weekOf(new Date()),monthOf(new Date()),'a'];
export const rows=(b,when,me)=>ranking(b.p,when).map(x=>`<li class="${x.id===me?'me':''}"><i>${x.place}</i><span class="rk">${cub(+x.fur||0,x.wear||{})}</span><b>${esc(x.name||'?')}</b><em>${MED.slice(0,3).filter(([k])=>x.s[k]).map(([k,e])=>`${e}${x.s[k]}`).join(' ')}</em><strong>${x.s.p||0}</strong></li>`).join('');
// For the grown-ups: every month that was played, with the numbers behind the points.
const MON=()=>g(['Januari','Februari','Maret','April','Mei','Juni','Juli','Agustus','September','Oktober','November','Desember'],['January','February','March','April','May','June','July','August','September','October','November','December']);
export const periods=b=>{const s=new Set;for(const x of Object.values(b.p||{}))for(const t in x.t||{})if(/^\d{4}-\d\d$/.test(t))s.add(t);return[[weekOf(new Date()),g('Minggu ini','This week')],...[...s].sort().reverse().map(t=>[t,`${MON()[+t.slice(5)-1]} ${t.slice(0,4)}`]),['a',g('Semua','All')]]};
export const table=(b,when)=>{const l=ranking(b.p,when);if(!l.length)return`<p class="note">${g('Belum ada permainan keluarga di waktu ini.','No family games in this time yet.')}</p>`;
return`<div class="ftabw"><table class="ptab ftab"><thead><tr><th>${g('Pemain','Player')}</th><th>${g('Poin','Points')}</th><th>${g('Main','Games')}</th><th>${g('Benar','Right')}</th><th>🥇</th><th>🥈</th><th>🥉</th><th>🤝</th></tr></thead><tbody>${l.map(x=>`<tr><th>${x.place}. ${esc(x.name||'?')}</th><td class="some">${x.s.p||0}</td><td>${x.s.g||0}</td><td>${x.s.ok||0}</td>${MED.map(([k])=>`<td>${x.s[k]||0}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`};
