// Movement breaks between levels, after the national PJOK books for Grade 1: stand up, copy the tiger while the game counts to ten. No hearts, no wrong answers, and it can always be skipped.
// The grown-up switches the breaks off with S.set.moves, see admin.js.
import{whole}from'./art.js';
import{$}from'./app.js';
import{em}from'./signs.js';
import{play,beep,hush}from'./sound.js';
import{S}from'./store.js';
export const EVERY=3,movesOn=()=>S.set.moves!==false;
// Sign, name, what to do, and the way the tiger moves (style.css). All are done on the spot.
const MOVES=[['🌳',['Pohon','Tree'],['Berdiri tegak. Angkat tangan, lalu goyang ke kiri dan ke kanan.','Stand tall. Lift your arms and sway left and right.'],'sway'],
['🦩',['Bangau','Stork'],['Berdiri dengan satu kaki. Jaga badanmu supaya tidak jatuh.','Stand on one leg. Keep your balance.'],'stork'],
['🐸',['Katak','Frog'],['Jongkok, lalu lompat kecil di tempat.','Squat down, then make small jumps on the spot.'],'hop'],
['✈️',['Pesawat','Plane'],['Rentangkan tanganmu. Miring ke kiri, lalu ke kanan.','Stretch out your arms. Lean left, then right.'],'plane'],
['🦒',['Jerapah','Giraffe'],['Berdiri di ujung kaki. Tangan setinggi-tingginya!','Stand on your toes. Reach as high as you can!'],'tall'],
['🐘',['Gajah','Elephant'],['Bungkukkan badan. Ayunkan tangan seperti belalai.','Bend down. Swing your arms like a trunk.'],'trunk'],
['🥁',['Jalan di tempat','March'],['Jalan di tempat. Kiri, kanan, kiri, kanan!','March on the spot. Left, right, left, right!'],'march'],
['🎈',['Balon','Balloon'],['Tarik napas pelan-pelan, lalu tiup pelan-pelan.','Breathe in slowly, then blow out slowly.'],'breathe']];
let done=0,last=-1;
export const finished=()=>{done++};
// Is it time for a break? go is what comes after it.
export const breakTime=()=>movesOn()&&done>=EVERY;
const NUM=[['satu','one'],['dua','two'],['tiga','three'],['empat','four'],['lima','five'],['enam','six'],['tujuh','seven'],['delapan','eight'],['sembilan','nine'],['sepuluh','ten']];
export const moveBreak=({draw,U,kid,wear,go,prize})=>{done=0;let n;do n=Math.random()*MOVES.length|0;while(n===last);last=n;const[s,name,how,cls]=MOVES[n],L=U('id:','');let k=0,on=false;
draw(`<h1>${U('Ayo bergerak!','Let us move!')}</h1><div class="mv11 ${cls}" id="mv"><span class="mvs11" aria-hidden="true">${s}</span><div class="mvt11">${whole(kid.fur,wear,1)}</div><b class="mvn11" id="mvn" aria-live="polite"></b></div><h2>${U(...name)}</h2><p class="big1" id="mvh">${U(...how)}</p><div class="row" id="mvr"><button class="go" id="mvgo">${em('▶️',U('Mulai','Start'))}</button><button class="go alt" id="mvskip">${em('⏭️',U('Lewati','Skip'))}</button></div>`);
const root=$('#mv'),here=()=>root.isConnected,leave=()=>{hush();go()};play(L+`${U('Ayo bergerak!','Let us move!')} ${U(...how)} ${U('Ketuk Mulai kalau sudah siap.','Tap Start when you are ready.')}`);
const count=()=>{if(!here()||!on)return;if(k===10)return end();$('#mvn').textContent=k+1;beep(k%2?523:440);play(L+U(...NUM[k]));k++;setTimeout(count,cls==='breathe'||cls==='stork'?1900:1500)};
const end=()=>{on=false;root.classList.remove('go11');prize();$('#mvn').textContent='⭐';beep(523,659,784,1047);$('#mvh').textContent=U('Hebat! Badanmu segar lagi.','Great! Your body is fresh again.');$('#mvr').innerHTML=`<button class="go glow" id="mvnext">${em('➡️',U('Lanjut','Next'))}</button>`;$('#mvnext').onclick=leave;play(L+U('Hebat! Badanmu segar lagi. Ketuk panah untuk lanjut.','Great! Your body is fresh again. Tap the arrow to go on.'))};
$('#mvgo').onclick=()=>{if(on)return;on=true;root.classList.add('go11');$('#mvgo').remove();setTimeout(count,500)};$('#mvskip').onclick=leave};
