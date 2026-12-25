// Choosing an avatar, its colour and a name. The grown-ups' page (admin.js) and the child's own page use the same picker.
import{AVS,TINT,cub,whole,star}from'./art.js';
import*as D from'./store.js';
import{$,$$,esc,draw}from'./app.js';
import{wearOf,purse,avatarsOf,keepAvatar}from'./loot.js';
import{guide as U,speakEn}from'./quiz.js';
import{em}from'./signs.js';
import{medals}from'./board.js';
import{play,beep}from'./sound.js';
const COLOR={Blue:'Biru',Green:'Hijau',Pink:'Merah muda',Purple:'Ungu',Orange:'Jingga',Red:'Merah',Yellow:'Kuning',Brown:'Cokelat',White:'Putih'};
const SPK='<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M3 9v6h4l6 5V4L7 9z"/><path d="M16 8q3 4 0 8M19 5q5 7 0 14" fill="none" stroke="currentColor" stroke-width="2.200" stroke-linecap="round"/></svg>';
// t(indonesian, english) gives the texts. now() is the chosen number: the avatar plus 100 times the colour. The tiger is always gold.
// list: the avatars to choose from.
export const picker=(fur,t,changed=()=>{},list=AVS)=>{let f=AVS.includes(fur%100)?fur%100:0,hue=Math.floor(fur/100);const now=()=>f<3?f:f+100*hue,of=i=>i<3?i:i+100*hue;
const html=`<p style="text-align:left"><b>${t('Pilih avatar','Choose an avatar')}</b></p><div class="avs">${list.map(i=>`<button type="button" class="cub" id="f${i}" data-f="${i}" aria-pressed="${i===f}">${cub(of(i),0)}</button>`).join('')}</div><p style="text-align:left"><b>${t('Pilih warna','Choose a color')}</b> <span id="hnote" class="note"></span></p><div class="hues">${[[t('Warna asli','Own color')],...TINT.map(c=>[t(COLOR[c[0]],c[0]),c[1]])].map(([n,c],i)=>`<button type="button" id="h${i}" data-hue="${i}" aria-label="${n}" style="${i?`background:${c}`:''}">${i?'':t('Asli','Own')}</button>`).join('')}</div>`;
const paint=()=>{$$('[data-f]').forEach(x=>{const i=+x.dataset.f;x.setAttribute('aria-pressed',i===f);x.innerHTML=cub(of(i),0)});$$('[data-hue]').forEach(x=>{x.setAttribute('aria-pressed',+x.dataset.hue===(f<3?0:hue));x.disabled=f<3&&+x.dataset.hue>0});$('#hnote').textContent=f<3?t('Harimau selalu berwarna emas. Pilih avatar lain untuk mengganti warnanya.','The tiger is always gold. Pick another avatar to change its color.'):'';changed(now())};
const bind=()=>{$$('[data-f]').forEach(b=>b.onclick=()=>{f=+b.dataset.f;paint()});$$('[data-hue]').forEach(b=>b.onclick=()=>{hue=+b.dataset.hue;paint()});paint()};return{html,bind,now}};
// May children change their own name and avatar? A grown-up can switch it off.
export const mayLook=()=>D.S.set.looks!==false;
// The child's own page. done(saved) goes back to the map.
export const ownPage=(k,arrow,done,shop)=>{keepAvatar(k);const show=n=>{if($('#mebig'))$('#mebig').innerHTML=whole(n,wearOf(k),1)},p=picker(k.fur,U,show,avatarsOf(k)),say=()=>{speakEn(false);play(U('id:','')+U('Pilih gambar dan warna yang kamu suka. Lalu ketuk tombol centang.','Choose the picture and the colour you like. Then tap the tick.'))};
draw(`<div class="top"><button class="ib" id="back" aria-label="${U('Kembali','Back')}">${arrow}</button><h2 style="flex:1">${U('Ini aku','This is me')}</h2><button class="ib red" id="help" aria-label="${U('Dengar','Listen')}">${SPK}</button></div><div class="big" id="mebig"></div><div class="mymed"><span class="med">${star}<b>${purse(k)}</b></span>${medals(k.medal,U)}</div><form class="box" id="lf">${p.html}<button type="button" class="sm" id="moreav">${em('🛒',U('Avatar lain di toko bintang','More avatars in the star shop'))}</button><label for="nm">✏️ ${U('Namaku','My name')}<input id="nm" maxlength="14" autocomplete="off" required value="${esc(k.name)}"></label><button class="go mesave">${em('✅',U('Simpan','Save'))}</button></form>`);
p.bind();$('#moreav').onclick=shop;$('#back').onclick=()=>done(false);$('#help').onclick=say;say();
$('#lf').onsubmit=e=>{e.preventDefault();const n=$('#nm').value.trim();if(!n)return;D.setLook(k,n,p.now());beep(523,659,784);done(true)}};
