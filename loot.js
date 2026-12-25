// Rewards: a treasure chest after every 3 new levels, things to wear, a treasure book, the child's own island, boats and trophies.
// kid.loot = {n: chests opened, own: {id:1}, wear: {head,face,neck}, isle: {id:[x,y]}, at: island the child is on, been: {island: 1}, page: {book pages already celebrated}, tro: {topic: 1-3 shown}}.
// Nothing here is ever taken away. How many chests are waiting follows from the finished levels, so it cannot be lost either.
import{winHeart}from'./store.js';
import{P,svg,WEAR,body}from'./art.js';
export const PER=3;
// The first game gave a scarf, a hat and a crown for stars. Children who had them keep them.
export const bag=k=>{if(!k.loot||!k.loot.own){const own={},wear={};if(k.stars>=10){own.scarf=1;wear.neck='scarf'}if(k.stars>=25){own.sunhat=1;wear.head='sunhat'}if(k.stars>=50){own.crown=1;wear.head='crown'}k.loot={n:0,own,wear,isle:{},page:{},tro:{}}}return k.loot};
export const wearOf=k=>k.loot&&k.loot.wear||bag(k).wear;
export const levelsDone=k=>Object.values(k.best).filter(Boolean).length;
// Every boss that gave up brings one more chest.
const bosses=k=>Object.keys(k.best).filter(x=>/_boss\d$/.test(x)&&k.best[x]).length;
export const chests=k=>Math.max(0,Math.floor(levelsDone(k)/PER)+bosses(k)-bag(k).n);
export const toChest=k=>levelsDone(k)%PER;
// Treasure book: pages of 12 pictures.
export const BOOK=[['sea','The sea','Laut','fish shark octopus whale penguin turtle crab shell ship boat coconut island'],['jungle','The jungle','Hutan','lion monkey elephant giraffe zebra snake parrot frog butterfly spider bear tigerpic'],
['gold','Treasure','Harta karun','gem medal trophy money key bell lantern crownT ring present candle globe'],['sky','The sky','Langit','sun moon starpic rainbow cloud rocket plane helicopter balloon owl bird rainy'],
['farm','The farm','Peternakan','cow horse sheep goat chicken chick duck pig rabbit cat dog corn'],['toys','Toys and music','Mainan dan musik','guitar drum robot kitepic basketball doll yoyo football train racingCar camera book'],
['food','Food','Makanan','pizza cake icecream watermelon pineapple strawberry banana mango cookie candy lollipop sandwich'],['magic','Stories','Dongeng','dragon castle wolf fox volcanoT mushroom rose bat sparkles mirror hug rockT']].map(([id,en,ind,l])=>({id,en,ind,l:l.split(' ')}));
P.crownT=WEAR.find(w=>w[0]==='crown')[3+1].replace('<path','<g transform="translate(-45 28) scale(1.9)"><path')+'</g>';
P.volcanoT='<path d="M6 92l30-58h28l30 58z" fill="#7a4a30"/><path d="M36 34h28l8 16-10 8-8-7-9 9-7-10-9 2z" fill="#ff6a2b"/><path d="M42 34q-6-16 4-24 2 8 8 4 8 8 2 20z" fill="#ffc93c"/>';
P.rockT='<path d="M16 78l10-40 26-18 28 14 8 42z" fill="#7b5fc4"/><path d="M26 38l26-18 6 30-20 28z" fill="#a78ae6"/><path d="M58 50l22-16 8 42-50 2z" fill="#6446ad"/>';
// Things for the island: id, names, picture, size, first place (in % of the scene).
export const ISLE=[['palm','Palm tree','Pohon kelapa','palmT',30,16,44],['hut','Small house','Rumah kecil','house',30,70,40],['parrot','Parrot','Burung nuri','parrot',14,40,38],['fire','Campfire','Api unggun','fire',15,46,66],['tent','Tent','Tenda','tent',24,28,62],['turtle','Turtle','Kura-kura','turtle',14,64,74],['garden','Flowers','Bunga','flower',14,56,54],['shroom','Mushroom','Jamur','mushroom',15,84,60],['monkey','Monkey','Monyet','monkey',16,14,66],['lantern','Lantern','Lentera','lantern',12,60,38],
['drum','Drum','Gendang','drum',14,36,76],['tree','Big tree','Pohon besar','tree',30,50,34],['cat','Cat','Kucing','catpic',14,76,72],['slide','Slide','Perosotan','slideT',26,24,48],['fountain','Fountain','Air mancur','fountainT',22,50,60],['robot','Robot friend','Teman robot','robot',16,82,46],['light','Lighthouse','Mercusuar','lightT',32,88,36],['castle','Castle','Istana','castle',34,34,34],['dragon','Dragon','Naga','dragon',22,66,58],['rainbow','Rainbow','Pelangi','rainbow',40,50,20],
// The last number is the island it belongs to. The first thing of each island is a welcome present.
['f_butterfly','Butterfly','Kupu-kupu','butterfly',16,34,44,1],['f_bee','Bee','Lebah','bee',14,64,42,1],['f_rabbit','Rabbit','Kelinci','rabbit',16,24,66,1],['f_rose','Rose','Mawar','rose',14,74,62,1],['f_frog','Frog','Katak','frog',14,38,74,1],
['i_penguin','Penguin','Penguin','penguin',17,30,64,2],['i_igloo','Igloo','Iglo','igloo',28,70,50,2],['i_whale','Whale','Paus','whale',22,20,88,2],['i_snow','Snowflake','Kepingan salju','snow',14,40,24,2],['i_ice','Ice','Es','ice',14,68,70,2],
['j_tiger','Tiger','Harimau','tigerpic',18,30,64,3],['j_elephant','Elephant','Gajah','elephant',24,72,54,3],['j_giraffe','Giraffe','Jerapah','giraffe',26,26,46,3],['j_snake','Snake','Ular','snake',14,66,72,3],['j_lion','Lion','Singa','lion',18,50,44,3],
['p_crab','Crab','Kepiting','crab',15,30,70,4],['p_coin','Gold coin','Koin emas','treasure',14,66,68,4],['p_flag','Flag','Bendera','flag',16,74,46,4],['p_bat','Bat','Kelelawar','bat',16,28,26,4],['p_key','Key','Kunci','key',13,38,52,4],
['g_crown','Crown','Mahkota','crownT',20,30,60,5],['g_gem','Gem','Permata','gem',15,70,66,5],['g_trophy','Trophy','Piala','trophy',17,74,46,5],['g_money','Bag of money','Kantong uang','money',16,44,74,5],['g_bell','Bell','Lonceng','bell',15,46,44,5],
['r_rocket','Rocket','Roket','rocket',22,72,46,6],['r_star','Star','Bintang','starpic',16,28,62,6],['r_moon','Moon','Bulan','moon',17,22,24,6],['r_balloon','Balloon','Balon','balloon',15,34,40,6],['r_bird','Bird','Burung','bird',14,68,70,6]];
export const homeOf=x=>x[7]||0;
P.palmT='<path d="M46 98q-6-40 8-66" stroke="#a5662f" stroke-width="9" fill="none" stroke-linecap="round"/><path d="M54 32Q20 10 6 40q24-14 48-8zM54 32q34-26 44 6-26-14-44-6zM54 32q-24 4-26 34 12-22 26-34zM54 32q26 6 26 36-10-24-26-36zM54 32q-6-26 14-30-2 20-14 30z" fill="#2c9a48"/>';
P.slideT='<path d="M20 96V28M36 96V28M20 44h16M20 60h16M20 76h16" stroke="#8a4a20" stroke-width="6" stroke-linecap="round"/><path d="M28 24q18-6 26 26t38 38v8q-44 0-56-40-4-14-8-16z" fill="#ff5a4e"/>';
P.fountainT='<path d="M50 60Q30 10 20 56M50 60q20-50 30-4M50 60V20" fill="none" stroke="#7fe0f0" stroke-width="6" stroke-linecap="round"/><path d="M10 66h80q-4 26-24 26H34Q14 92 10 66z" fill="#9aa7b5"/><path d="M8 60h84v9H8z" fill="#c3ccd6"/>';
P.lightT='<path d="M34 96l6-60h20l6 60z" fill="#fff"/><path d="M37 66h26l2 14H35zM39 44h22l1 10H38z" fill="#e8452c"/><path d="M36 28h28v9H36z" fill="#2c3a4c"/><path d="M41 14h18v14H41z" fill="#ffd23e"/><path d="M38 14L50 3l12 11z" fill="#e8452c"/><path d="M61 20l32-9v20z" fill="#ffd23e" opacity=".5"/>';
// Boats come with stars, which the child earns in every level.
export const BOATS=[[0,'Raft','Rakit'],[150,'Wooden boat','Perahu kayu'],[400,'Blue sail','Layar biru'],[900,'Tiger sail','Layar harimau'],[1800,'Pirate ship','Kapal bajak laut'],[3500,'Golden ship','Kapal emas'],[6000,'Rainbow ship','Kapal pelangi']];
export const boatNo=k=>BOATS.filter(b=>k.stars>=b[0]).length-1;
// Every boat sails to its own island: id, names, colors (sky, sea, shallow water, beach, land), what stands on it on the child's own page, and the view behind it (360 x 400, the horizon is at 96).
const rays=(c,o)=>[-60,-30,0,30,60].map(a=>`<path d="M180 100L170 -60h20z" transform="rotate(${a} 180 100)" fill="${c}" opacity="${o}"/>`).join('');
const dots=(cs,l)=>l.map(([x,y],i)=>`<g transform="translate(${x} ${y})"><circle r="7" fill="${cs[i%cs.length]}"/><circle r="3" fill="#ffd23e"/></g>`).join('');
const AT=[[70,210],[108,254],[150,158],[196,268],[222,176],[262,252],[294,204],[132,206],[250,146]];
export const ISLES=[{en:'Coconut Island',id:'Pulau Kelapa',c:['#aee9f0','#19b2c9','#7fe0e4','#ffe2a0','#74c95a'],top:'palmT',far:'',near:''},
{en:'Flower Island',id:'Pulau Bunga',c:['#ffdcea','#3fb6dc','#a5e6ee','#ffe9bd','#93d860'],top:'rose',far:'<path d="M0 96q50-46 110 0zM230 96q60-56 130-6v6zM90 96q60-34 150 0z" fill="#f5a9c8"/>',near:dots(['#ff5a9d','#fff','#a86be0'],AT)},
{en:'Ice Island',id:'Pulau Es',c:['#d3e6fb','#3f8fce','#a9d8f3','#d9eefc','#ffffff'],top:'igloo',far:'<path d="M0 96l44-62 40 62zM250 96l50-74 60 74z" fill="#8fbfe6"/><path d="M44 34l16 25-14-5-16 8zM300 22l20 25-18-6-20 9z" fill="#fff"/>',near:'<path d="M20 330l26-18 34 12-8 18H26zM150 352l22-12 30 10-8 14h-38z" fill="#eaf6ff"/><path d="M96 190q30 10 60 0M200 250q34 10 70 0" stroke="#d3e6fb" stroke-width="6" fill="none" stroke-linecap="round"/>'},
{en:'Jungle Island',id:'Pulau Rimba',c:['#d5efbd','#1c9c94','#6fd0b0','#d9b36c','#2f8f45'],top:'tree',far:'<path d="M0 96V52q24-26 46 0 20-32 48-4 26-30 52 0 24-26 46 0 26-30 54 2 24-28 48 0 28-26 66 2v44z" fill="#5fae5a"/>',near:'<g fill="#1f7236"><path d="M60 200q-4-26 14-34 0 18-6 34zM68 200q6-22 26-22-6 16-20 24zM284 230q-4-26 14-34 0 18-6 34zM292 230q6-22 26-22-6 16-20 24zM170 160q-4-26 14-34 0 18-6 34zM178 160q6-22 26-22-6 16-20 24z"/></g>'},
{en:'Pirate Island',id:'Pulau Bajak Laut',c:['#4a3a78','#274b7a','#4b78a8','#c7a47c','#857289'],top:'volcanoT',far:'<circle cx="60" cy="40" r="20" fill="#ffe9a8"/><path d="M210 96l46-66h26l50 66z" fill="#2f2550"/><path d="M256 30h26l8 14-12 8-10-7-10 9-10-6z" fill="#ff6a2b"/><path d="M268 24q-10-10 0-20 10 10 0 20z" fill="#c9bfe6"/>',near:'<path d="M96 262l28-20M96 242l28 20" stroke="#e8452c" stroke-width="8" stroke-linecap="round"/><path d="M140 248q24-16 48-4t46-18" stroke="#fff3dc" stroke-width="5" stroke-dasharray="3 12" stroke-linecap="round" fill="none"/>'},
{en:'Golden Island',id:'Pulau Emas',c:['#ffe7a0','#1fa3b5','#8be0dc','#f2b632','#ffe27a'],top:'castle',far:rays('#fff',.45)+'<circle cx="180" cy="96" r="34" fill="#ffb52e"/>',near:'<g fill="#e09a16"><circle cx="90" cy="200" r="7"/><circle cx="104" cy="206" r="7"/><circle cx="240" cy="260" r="7"/><circle cx="254" cy="254" r="7"/><circle cx="150" cy="160" r="7"/><circle cx="286" cy="196" r="7"/></g>'},
{en:'Rainbow Island',id:'Pulau Pelangi',c:['#bfe0ff','#86bff2','#d5ecff','#ffffff','#ffd3ec'],top:'rainbow',far:['#e8452c','#ff9a3c','#ffd23e','#1f9e4a','#2f73c9','#7b3fc4'].map((c,i)=>`<circle cx="180" cy="130" r="${122-i*9}" fill="none" stroke="${c}" stroke-width="9"/>`).join(''),near:'<g fill="#fff"><path d="M14 330q0-20 22-18 8-18 28-8 20-6 22 14 14 2 10 14H20q-8 0-6-2zM140 368q0-18 20-16 8-14 24-6 18-4 20 12 12 2 8 12h-66q-8 0-6-2z"/></g>'}];
// The island where the child is. A child sails only to islands that a boat reached.
export const isleAt=k=>Math.min(bag(k).at||0,boatNo(k));
export const isNew=(k,i)=>i>0&&i<=boatNo(k)&&!(bag(k).been||{})[i];
// Go to an island. The first visit brings its welcome present.
export const sail=(k,i)=>{const l=bag(k),first=isNew(k,i);l.at=i;l.been={...l.been,[i]:1};if(first){const x=ISLE.find(x=>homeOf(x)===i);if(!l.own['i_'+x[0]]){l.own['i_'+x[0]]=1;l.isle[x[0]]=[x[5],x[6]]}return x}return null};
// A boat in a space of 200 x 200, with the avatar on it when k is given.
export const boat=(n,k,up)=>{const hull=['','#a5602c','#c8763a','#e8792c','#3b2a22','#ffc93c','#ff5a9d'][n],rim=['','#7a431b','#fff3dc','#3a1c0c','#ffd23e','#fff3b8','#ffd23e'][n],sail=['','','#4a93ea','#f7932b','#22302d','#fff3dc',''][n];
const stripes=n===3?'<path d="M112 62l24 4M112 84l34 4M112 106l26 3" stroke="#3a1c0c" stroke-width="6" stroke-linecap="round"/>':n===4?'<circle cx="124" cy="80" r="10" fill="#fff"/><path d="M118 86h12v8h-12z" fill="#fff"/><circle cx="120" cy="80" r="2.500"/><circle cx="128" cy="80" r="2.500"/>':n===5?'<circle cx="124" cy="82" r="11" fill="#ffc93c"/>':'';
const rb=n===6?['#e8452c','#ff9a3c','#ffd23e','#1f9e4a','#2f73c9','#7b3fc4'].map((c,i)=>`<path d="M108 ${34+i*15}h${14+i*8}l5 15h-${19+i*8}z" fill="${c}"/>`).join(''):'';
return`${n>1?`<path d="M104 150V22" stroke="#7a431b" stroke-width="7" stroke-linecap="round"/>${n===6?rb:`<path d="M108 32q48 34 52 92h-52z" fill="${sail}"/>`}${stripes}<path d="M104 20l22 7-22 8z" fill="#ff5a4e"/>`:''}${k?`<g transform="translate(${n>1?14:46} 38) scale(.72)">${body(k.fur,wearOf(k),up)}</g>`:''}
${n?`<path d="M10 138h180q-8 44-40 44H46q-30 0-36-44z" fill="${hull}"/><path d="M8 134h184v11H8z" fill="${rim}"/>${n>3?`<path d="M34 160h12M74 160h12M114 160h12M152 160h10" stroke="${rim}" stroke-width="9" stroke-linecap="round"/>`:'<path d="M26 162h146" stroke="#00000028" stroke-width="4"/>'}`:`<g fill="#b87a38" stroke="#7a431b" stroke-width="3">${[0,1,2,3].map(i=>`<rect x="24" y="${142+i*10}" width="152" height="11" rx="5"/>`).join('')}</g><path d="M50 140v44M150 140v44" stroke="#fff3dc" stroke-width="6"/>`}`};
// ---- What is in the next chest ----
const mix=a=>{a=[...a];for(let i=a.length;i-->1;){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const left={wear:l=>WEAR.map(w=>w[0]).filter(x=>!l.own[x]),isle:(l,k)=>{const at=isleAt(k),l0=ISLE.filter(x=>!l.own['i_'+x[0]]&&homeOf(x)<=boatNo(k)&&(!homeOf(x)||(l.been||{})[homeOf(x)])),here=l0.filter(x=>homeOf(x)===at);return(here.length?here:l0).map(x=>x[0]).slice(0,4)},book:l=>BOOK.flatMap(b=>b.l).filter(x=>!l.own['b_'+x])};
// Kinds take turns: something to wear (the child chooses one of three), a treasure, something for the island (first for the one where the child is). When a kind is complete the next one steps in.
export const kindOf=k=>{const l=bag(k),o=['wear','book','isle'];for(let i=0;i<3;i++){const x=o[(l.n+i)%3];if(left[x](l,k).length)return x}return'stars'};
export const offer=k=>{const l=bag(k),t=kindOf(k);return{t,o:t==='stars'?['stars']:mix(left[t](l,k)).slice(0,t==='wear'?3:1)}};
// Take the prize out of the chest. Returns true when a page of the treasure book is now full.
export const take=(k,t,id)=>{const l=bag(k);l.n++;winHeart(k,1);if(t==='stars'){k.stars+=10;return false}l.own[{wear:'',isle:'i_',book:'b_'}[t]+id]=1;if(t==='wear')l.wear={...l.wear,[WEAR.find(w=>w[0]===id)[1]]:id};if(t==='isle'){const x=ISLE.find(x=>x[0]===id);l.isle[id]=[x[5],x[6]]}
if(t==='book'){const p=BOOK.find(b=>b.l.includes(id));if(p.l.every(x=>l.own['b_'+x])&&!l.page[p.id]){l.page[p.id]=1;k.stars+=20;return true}}return false};
// A picture for the treasure book without a chest, won by playing together. Returns its name, or '' when the book is full.
export const treasure=k=>{const l=bag(k),id=mix(left.book(l))[0];if(!id)return'';l.own['b_'+id]=1;return id};
// Results from two phones of one child are put together, so that nothing is lost.
export const joinLoot=(a,b)=>{if(!b||!b.own)return a;if(!a||!a.own)return b;const tro={...b.tro};for(const t in a.tro)tro[t]=Math.max(tro[t]||0,a.tro[t]);return{n:Math.max(a.n,b.n),own:{...b.own,...a.own},wear:a.wear,isle:{...b.isle,...a.isle},at:a.at||0,been:{...b.been,...a.been},page:{...b.page,...a.page},tro}};
export const nameOf=(t,id,L)=>t==='wear'?WEAR.find(w=>w[0]===id)[L?3:2]:t==='isle'?ISLE.find(x=>x[0]===id)[L?2:1]:'';
export const picOf=(t,id)=>t==='wear'?(w=>`<svg viewBox="${id==='space'?'-4 -24 108 126':{head:'2 -24 96 56',face:'8 28 84 52',neck:'14 72 72 38'}[w[1]]}" aria-hidden="true">${w[4]}</svg>`)(WEAR.find(w=>w[0]===id)):svg(P[t==='isle'?ISLE.find(x=>x[0]===id)[3]:id]);
export const cupOf=n=>{const[a,b]=[['#d9925a','#a8622e'],['#d5dde6','#93a1b0'],['#ffc93c','#c98a00']][n-1];return`<svg viewBox="0 0 100 100" aria-hidden="true"><path d="M24 20H8q0 28 24 30M76 20h16q0 28-24 30" fill="none" stroke="${b}" stroke-width="7"/><path d="M22 12h56q2 46-28 50Q20 58 22 12z" fill="${a}"/><path d="M44 60h12v14H44z" fill="${b}"/><path d="M28 74h44v14H28z" fill="${b}"/><path transform="translate(35 18) scale(1.250)" d="M12 2l3 6.600 7 .8-5.200 4.800 1.400 7L12 17.600 5.800 21.200l1.400-7L2 9.400l7-.8z" fill="#fff"/></svg>`};
