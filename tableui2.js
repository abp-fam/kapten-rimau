// The boards and the turns of matching cards, family bingo, the fox detective, boat routes and pirate islands. The rules are in tables2.js; tableui.js tells what a board is made of.
import{cub}from'./art.js';
import{beep}from'./sound.js';
import{guide as U}from'./quiz.js';
import{die}from'./ladder.js';
import{smallChest}from'./isle.js';
import{UI,tiles,pic,sign,word,head,disc,at,ISLANDS,COLS}from'./tableui.js';
import*as T from'./tables2.js';
const st5=n=>'⭐'.repeat(n),nm=(l,n)=>l.map(n).join(', ');

// ---- Matching cards ----
const SC={r:'#e8452c',b:'#2f7fe0',g:'#2fa84f',y:'#ffc21f',w:'#fff'},SN={r:['merah','red'],b:['biru','blue'],g:['hijau','green'],y:['kuning','yellow']};
// Every colour also has a shape, for those who cannot tell the colours apart.
const SH={r:'M0-6l6 11h-12z',b:'M-5-5h10v10h-10z',g:'M0-6a6 6 0 1 0 .1 0z',y:'M0-7l2 5h5l-4 3 2 5-5-3-5 3 2-5-4-3h5z'};
const suit=(c,x,y,k=1)=>`<path transform="translate(${x} ${y}) scale(${k})" d="${SH[c]}" fill="${SC[c]}" stroke="#12343b" stroke-width="${1/k}"/>`;
// A card with its middle at x, y; w wide and 1.4 times as high.
const cardArt=(c,x,y,w,off)=>{const h=w*1.4,k=w/44,X=x-w/2,Y=y-h/2;return`<g ${off?'opacity=".45"':''}><rect x="${X}" y="${Y}" width="${w}" height="${h}" rx="${w*.16}" fill="${SC[c[0]]}" stroke="#12343b" stroke-width="1.500"/>${c[0]==='w'?`${T.SUITS.map((s,i)=>`<path d="M${x} ${y}h${(i%2?1:-1)*w*.38}v${(i>1?1:-1)*h*.38}h${(i%2?-1:1)*w*.38}z" fill="${SC[s]}"/>`).join('')}<circle cx="${x}" cy="${y}" r="${w*.2}" fill="#fff"/>${sign('🌈',x,y,w*.3)}`:`<ellipse cx="${x}" cy="${y}" rx="${w*.38}" ry="${h*.36}" fill="#fff"/>${word(c[1]==='+'?'+2':c[1],x,y+w*.18,w*(c[1]==='+'?.46:.6))}${suit(c[0],X+w*.17,Y+w*.18,k*.6)}`}</g>`};
const handAt=(i,n)=>{const l=n>6?6:n,r=i/6|0,k=r?n-6:l;return[160+((i%6)-(k-1)/2)*52,n>6?206+r*70:236]};
const cards={box:[320,320],rest:n=>250+n*46,
still(S,ps,me){const h=S.hand[me]||[],c=S.col;return`<path d="M0 0h320v320H0z" fill="#0f7f8f"/><rect x="82" y="14" width="156" height="136" rx="22" fill="${SC[c]}" opacity=".35"/><g transform="rotate(-8 128 82)"><rect x="98" y="38" width="62" height="87" rx="10" fill="#12343b" stroke="#fff" stroke-width="3"/>${sign('🐯',129,82,34)}</g>${cardArt(S.top,196,82,64)}${S.top[0]==='w'?`<circle cx="250" cy="82" r="17" fill="#fff" stroke="#12343b" stroke-width="2"/>${suit(c,250,82,1.8)}`:''}
${me in S.hand?h.map((x,i)=>{const[X,Y]=handAt(i,h.length);return cardArt(x,X,Y,46)}).join(''):S.seat.filter(i=>ps[i]).map((i,n)=>head(ps[i],50+(n%3)*110,196+(n/3|0)*60,34)+word('× '+S.hand[i].length,86+(n%3)*110,204+(n/3|0)*60,18,'style="fill:#fff"')).join('')}`},
pieces:()=>[],
async show(e,b){const D=b.D;if(e.k!=='lay'||e.no!==D.no)return;D.top=e.card;D.col=e.col;const h=D.hand[e.w],i=h.indexOf(e.card);if(i>=0)h.splice(i,1);b.paint();beep(520,700);await b.wait(500)},
line:(e,n)=>e.k==='round'?['🏆',`${n(e.w)} memenangkan babak ${e.no}!`,`${n(e.w)} wins round ${e.no}!`]:e.k!=='lay'?null:e.o?['➕',`${n(e.o)} mengambil 2 kartu dari ${n(e.w)}!`,`${n(e.o)} takes 2 cards from ${n(e.w)}!`]:e.left===1?['☝️',`Kartu ${n(e.w)} tinggal satu!`,`${n(e.w)} has only one card left!`]:e.card[0]==='w'?['🌈',`${n(e.w)} memilih warna ${SN[e.col][0]}.`,`${n(e.w)} chooses ${SN[e.col][1]}.`]:null,
hits:(e,me)=>e.k==='lay'&&e.o===me?['➕',U('Kamu mendapat 2 kartu!','You get 2 cards!')]:null,
score:(S,i)=>`🏆${S.won[i]} 🃏${S.hand[i].length}`,total:(S,i)=>`🏆 ${S.won[i]}`,top:S=>`🃏 ${U('Babak','Round')} ${Math.min(S.of,S.no)}/${S.of}`,
async turn(c){const S=structuredClone(c.S()),no=S.no,l=T.playables(S,c.me),h=S.hand[c.me];
if(!l.length){c.txt(U('Tidak ada yang cocok. Ambil satu kartu!','Nothing matches. Take a card!'),1);await c.pick([],[[1,`🃏 ${U('Ambil','Take')}`]],1);const r=await c.act(S=>T.cardDraw(S,c.me,no));if(r.late)return c.txt(U('Babaknya sudah selesai. Ada kartu baru!','The round is over. Here are new cards!'),1);c.txt(r.laid?U('Kartunya cocok, langsung ditaruh!','It matches and goes down at once!'):U('Kartunya disimpan dulu.','Keep it for later.'),1);await c.settle();return c.wait(1300)}
c.txt(U('Pilih kartu yang warnanya atau angkanya sama!','Choose a card with the same colour or number!'),1);
const i=await c.pick(h.map((x,i)=>i).filter(i=>l.includes(h[i])).map(i=>{const[x,y]=handAt(i,h.length);return{v:i,x,y,s:48,h:67}}),[],h.indexOf(l.find(x=>x[0]!=='w')||l[0]),3e4),card=h[i];let col='';
if(card[0]==='w'&&h.length>1){c.txt(U('Pilih warnanya!','Choose the colour!'),1);col=T.SUITS[await c.pick([],T.SUITS.map((s,j)=>[j,`<svg viewBox="-9 -9 18 18" width="34" height="34">${suit(s,0,0)}</svg><span class="sr7">${U(...SN[s])}</span>`]),T.SUITS.indexOf(T.bestSuit(S,c.me)))]}
const r=await c.act(x=>T.cardLay(x,c.me,card,col,no,[S.top,S.col]));c.txt(r.late?U('Babaknya sudah selesai. Ada kartu baru!','The round is over. Here are new cards!'):r.round?`🏆 ${U('Kartumu habis! Kamu memenangkan babak ini!','No cards left! You win the round!')}`:'',1);await c.settle();return c.wait(r.round?1800:500)}};

// ---- Family bingo ----
const R=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
// The number of a ball as each player gets it: the number itself, a sum, or for grown-ups two steps. [text, spoken in Indonesian, spoken in English]
export const ballSum=(n,tier)=>{if(!tier||n<3)return[String(n),n,n];if(tier<3){if(Math.random()<.5){const a=R(1,n-1);return[`${a} + ${n-a}`,`${a} tambah ${n-a}`,`${a} plus ${n-a}`]}const b=R(2,tier>1?20:9);return[`${n+b} − ${b}`,`${n+b} kurang ${b}`,`${n+b} minus ${b}`]}
const f=R(2,9),q=Math.max(1,Math.round(n/f)),r=n-f*q;return r?[`${f} × ${q} ${r>0?'+':'−'} ${Math.abs(r)}`,`${f} kali ${q} ${r>0?'tambah':'kurang'} ${Math.abs(r)}`,`${f} times ${q} ${r>0?'plus':'minus'} ${Math.abs(r)}`]:[`${f} × ${q}`,`${f} kali ${q}`,`${f} times ${q}`]};
const BC=['#e8452c','#2f7fe0','#2fa84f','#eba900','#8e4ec6'],ball=(n,x,y,r)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${BC[n%5]}" stroke="#12343b" stroke-width="1.500"/><circle cx="${x}" cy="${y}" r="${r*.64}" fill="#fff"/>${word(n,x,y+r*.3,r*.84)}`;
const sqAt=q=>[42+q%4*72,88+(q/4|0)*66];
const bingo={box:[300,325],rest:n=>265+n*46,
still(S,ps,me){const l=S.called.slice(-6).reverse(),mine=S.card[me],full=mine?T.lines(S,me).flat():[];return`<path d="M0 0h300v325H0z" fill="#6d3fae"/>${l.map((n,i)=>ball(n,i?70+i*42:34,26,i?16:22)).join('')}${mine?mine.map((n,q)=>{const[x,y]=sqAt(q),on=S.called.includes(n);return`<rect x="${x-33}" y="${y-30}" width="66" height="60" rx="12" fill="${full.includes(q)?'#ffd23e':on?'#c9f0c0':'#fffdf7'}" stroke="#12343b" stroke-width="1.500"/>${on?sign('⭐',x,y,44):''}${word(n,x,y+9,26)}`}).join(''):[...Array(T.BALLS)].map((_,i)=>S.called.includes(i+1)?ball(i+1,30+i%6*48,80+(i/6|0)*50,20):`<circle cx="${30+i%6*48}" cy="${80+(i/6|0)*50}" r="18" fill="#ffffff33"/>`).join('')}`},
pieces:()=>[],
async show(e,b){if(e.k!=='ball')return;if(!b.D.called.includes(e.no))b.D.called.push(e.no);b.paint();beep(...(e.on.includes(b.me)?[659,880]:[440]));await b.wait(350)},
line:(e,n)=>e.k==='line'?['⭐',`Satu baris penuh: ${nm(e.l,n)}!`,`A full line: ${nm(e.l,n)}!`]:e.k==='full'?['🎉',`BINGO! Kartu penuh: ${nm(e.l,n)}!`,`BINGO! A full card: ${nm(e.l,n)}!`]:null,
hits:(e,me)=>e.k==='full'&&e.l.includes(me)?['🎉','BINGO! +3 ⭐']:e.k==='line'&&e.l.includes(me)?['⭐',U('Satu baris penuh! +1','A full line! +1')]:null,
score:(S,i)=>`⭐${S.star[i]} 🎱${S.card[i].filter(n=>S.called.includes(n)).length}`,total:(S,i)=>`⭐ ${S.star[i]}`,top:S=>`🎱 ${U('Babak','Round')} ${Math.min(S.of,S.no)}/${S.of}`,
async turn(c){const S=structuredClone(c.S()),no=S.no,left=T.ballsLeft(S),n=left[Math.floor(Math.random()*left.length)],my=S.card[c.me],q=my.indexOf(n),[t,id,en]=ballSum(n,c.tier),plain=t===String(n);
c.txt(`🎱 <b>${t}</b><br>${U('Cari di kartumu!','Look for it on your card!')}`,U(`${id}. Cari di kartumu!`,`${en}. Look for it on your card!`));
const v=await c.pick(my.map((x,i)=>i).filter(i=>!S.called.includes(my[i])).map(i=>{const[x,y]=sqAt(i);return{v:i,x,y,s:66,h:60}}),[[-1,`❌ ${U('Tidak ada','Not there')}`]],q,3e4),ok=v===q,r=await c.act(x=>T.bingoBall(x,c.me,n,no));
if(r.late)return c.txt(U('Babaknya sudah selesai. Ada kartu baru!','The round is over. Here is a new card!'),1);ok?beep(659,784):beep(300,260);
c.txt(r.n!==n?U(`Bola ${n} sudah diambil. Bolamu ${r.n}!`,`Ball ${n} was already taken. Yours is ${r.n}!`):`${plain?`<b>${n}</b>`:`<b>${t} = ${n}</b>`} ${ok?U('Betul!','Right!'):q<0?U('Angka ini tidak ada di kartumu.','This number is not on your card.'):U('Ini dia!','Here it is!')}`,1);await c.settle();return c.wait(1300)}};

// ---- The fox detective ----
const HAT=['','tophat','cap'],EYE=['','glasses','patch'],COAT=[9,109,209];
const suspect=(s,x,y,w)=>head({fur:COAT[s[2]],wear:{...(+s[0]?{head:HAT[s[0]]}:{}),...(+s[1]?{face:EYE[s[1]]}:{})}},x,y,w);
const ASK={h1:['memakai topi tinggi','wears a top hat'],h2:['memakai topi merah','wears a red cap'],e1:['memakai kacamata','wears glasses'],e2:['memakai penutup mata','wears an eye patch'],c0:['berwarna jingga','is orange'],c1:['berwarna biru','is blue'],c2:['berwarna hijau','is green']},NOT={h1:'does not wear a top hat',h2:'does not wear a red cap',e1:'does not wear glasses',e2:'does not wear an eye patch',c0:'is not orange',c1:'is not blue',c2:'is not green'};
const face=t=>suspect(t[0]==='h'?t[1]+'00':t[0]==='e'?'0'+t[1]+'0':'00'+t[1],0,0,40),faceAt=i=>[40+i%4*80,86+(i/4|0)*66];
const paws=(x,y)=>`<g transform="translate(${x} ${y})" fill="#7a431b"><ellipse cy="3" rx="5" ry="4"/><circle cx="-5" cy="-2" r="2"/><circle cx="-1.800" cy="-5" r="2"/><circle cx="1.800" cy="-5" r="2"/><circle cx="5" cy="-2" r="2"/></g>`;
const fox={box:[320,358],rest:()=>390,
die:n=>n<6?die(n):`<svg viewBox="0 0 100 100" aria-hidden="true"><rect x="4" y="4" width="92" height="92" rx="20" fill="#fff" stroke="#12343b" stroke-width="5"/>${pic('fox',14,14,72)}</svg>`,
still(S){const w=230/S.len;return`<path d="M0 0h320v358H0z" fill="#dff3d8"/><rect x="4" y="5" width="312" height="36" rx="18" fill="#7bbf5a"/>${[...Array(S.len)].map((_,i)=>`<circle cx="${50+w*(i+1)-w/2}" cy="23" r="6" fill="${i<S.fox?'#e8452c':'#ffffffbb'}"/>`).join('')}<path d="M282 38a16 18 0 0 1 32 0z" fill="#5a3416"/>${S.sus.map((s,i)=>{const[x,y]=faceAt(i),off=S.off.includes(i);return`<rect x="${x-37}" y="${y-31}" width="74" height="62" rx="10" fill="${off?'#a9b8b0':'#fffdf7'}" stroke="#12343b" stroke-width="1.200"/>${off?sign('❌',x,y,26):suspect(s,x,y+5,46)}`}).join('')}
<rect x="4" y="322" width="312" height="32" rx="16" fill="#ffe2a0"/><rect x="4" y="322" width="${Math.max(32,312*Math.min(1,S.paw/S.need))}" height="32" rx="16" fill="#ffc21f" opacity="${S.paw?1:0}"/>${[...Array(S.need)].map((_,i)=>paws(18+i*(270/Math.max(1,S.need-1)),338)).join('')}${sign('🔎',304,338,18)}`},
pieces:S=>[{key:'fox',x:S.fox?50+230/S.len*(S.fox-.5):24,y:23,sq:'fox',html:pic('fox',-17,-17,34)}],
async show(e,b){const D=b.D;if(e.k==='paw'){D.paw=e.at;b.paint();beep(480,600);await b.wait(400)}if(e.k==='flee'){D.fox=e.at;b.paint();beep(262,220);await b.wait(600)}if(e.k==='clue'){D.paw=Math.max(0,D.paw-D.need);for(const i of e.gone){D.off.push(i);b.paint();beep(420);await b.wait(130)}}if(e.k==='guess'&&!e.ok){D.off.push(e.i);D.paw=Math.max(0,D.paw-D.need);b.paint();beep(300,240);await b.wait(400)}if(e.k==='case'){e.ok?beep(523,659,784,1047):beep(440,370,294);await b.wait(2000)}},
line:(e,n)=>e.k==='flee'?['🦊','Rubah itu lari satu langkah ke sarangnya!','The fox runs one step nearer to its den!']:e.k==='clue'?['🔎',`Pencurinya ${e.yes?'':'tidak '}${ASK[e.t][0]}.`,`The thief ${e.yes?ASK[e.t][1]:NOT[e.t]}.`]:e.k==='guess'?e.ok?['🎯',`${n(e.w)} menebak dengan benar!`,`${n(e.w)} guessed right!`]:['🎯',`Bukan yang itu. Rubah lari satu langkah!`,'Not that one. The fox runs one step!']:e.k==='case'?e.ok?['🎉','Rubahnya tertangkap! Hartanya kembali!','The fox is caught! The treasure is back!']:['🦊','Rubah itu sudah sampai di sarangnya!','The fox has reached its den!']:null,
hits:e=>e.k==='case'?e.ok?['🎉',U('Rubahnya tertangkap!','The fox is caught!')]:['🦊',U('Rubahnya lolos!','The fox got away!')]:null,
score:()=>'',top:S=>`🔎 ${U('Kasus','Case')} ${Math.min(S.of,S.got.length+1)}/${S.of}${S.got.length?' · ':''}${S.got.map(x=>x?'🎉':'🦊').join('')}`,
async turn(c){const no=c.S().no,d=await c.dice();c.txt(d===6?'🦊':`🐾 <b>${d}</b>`);const r=await c.act(S=>T.foxRoll(S,c.me,d,no));await c.settle();if(!r.ask)return c.wait(d===6?1100:500);
const S=structuredClone(c.S()),l=T.askable(S),o=T.open(S);if(S.no!==no||S.paw<S.need||!l.length)return;c.txt(U('Tanya apa? Apakah pencurinya…','What do you ask? Does the thief look like this…'),1);
let v=await c.pick([],[...l.map(t=>[T.TRAITS.indexOf(t),`<svg viewBox="-24 -32 48 54" width="50" height="56">${face(t)}</svg><small>${U(...ASK[t])}</small>`]),...(o.length<=4?[[99,`🎯 ${U('Tebak!','Guess!')}`]]:[])],T.TRAITS.indexOf(l[0]),3e4),x;
if(v===99){c.txt(U('Siapa pencurinya?','Who is the thief?'),1);v=await c.pick(o.map(i=>{const[x,y]=faceAt(i);return{v:i,x,y,s:74,h:62}}),[],o[0],3e4);x=await c.act(S=>T.foxGuess(S,c.me,v,no))}else x=await c.act(S=>T.foxAsk(S,c.me,T.TRAITS[v],no));
c.txt(x.late?U('Teman lain sudah lebih dulu bertanya!','Somebody else has already asked!'):x.wrong?U('Bukan yang itu!','Not that one!'):x.caught?`🎉 ${U('Tertangkap!','Caught!')}`:x.yes?`✅ ${U('Ya!','Yes!')}`:`❌ ${U('Tidak!','No!')}`,1);await c.settle();return c.wait(900)}};

// ---- The sea with ten islands ----
const POS=[[44,46],[166,38],[294,50],[102,112],[222,110],[42,182],[164,182],[296,178],[96,250],[232,250]],KEY=[1,2,4,5,6,8,9,14,18,19],isl=q=>U(ISLANDS[KEY[q]][1],ISLANDS[KEY[q]][2]);
const mid=i=>{const[a,b]=T.LANES[i],[x,y]=POS[a],[u,v]=POS[b];return[(x+u)/2,(y+v)/2]};
// The ways: in coloured parts for the boat routes, plain for the pirates. The ways of the player of this phone are gold underneath; everybody who uses a way stands beside its middle.
const lane=(S,ps,me,i,plain)=>{const[a,b,c,n]=T.LANES[i],[x,y]=POS[a],[u,v]=POS[b],L=Math.hypot(u-x,v-y),dx=(u-x)/L,dy=(v-y)/L,s=x+dx*25,t=y+dy*25,l=L-50,deg=Math.atan2(dy,dx)*57.296,w=S.lane[i]||[];
return`${w.includes(me)?`<path d="M${s} ${t}L${s+dx*l} ${t+dy*l}" stroke="#ffd23e" stroke-width="17" stroke-linecap="round"/>`:''}${plain?`<path d="M${s} ${t}L${s+dx*l} ${t+dy*l}" stroke="#fff" stroke-width="4" stroke-dasharray="2 9" stroke-linecap="round"/>`:[...Array(n)].map((_,k)=>{const p=l*(k+.5)/n;return`<g transform="translate(${s+dx*p} ${t+dy*p}) rotate(${deg})"><rect x="${-l/n/2+1.500}" y="-5.500" width="${l/n-3}" height="11" rx="4" fill="${SC[c]}" stroke="#12343b"/></g>`}).join('')}`};
const crews=(S,ps,me)=>T.LANES.map((_,i)=>{const w=(S.lane[i]||[]).filter(p=>ps[p]),[x,y]=mid(i),[a,b]=T.LANES[i],h=Math.abs(POS[a][0]-POS[b][0])>Math.abs(POS[a][1]-POS[b][1]);return w.map((p,k)=>{const d=(k-(w.length-1)/2)*13;return`<g transform="translate(${x+(h?d:0)} ${y+(h?0:d)})">${disc(ps[p],S.seat.indexOf(p),7.5,false)}</g>`}).join('')}).join('');
const island=(q,on)=>{const[x,y]=POS[q];return`${on?`<circle cx="${x}" cy="${y}" r="27" fill="#ffd23e" stroke="#e8452c" stroke-width="3"/>`:''}<ellipse cx="${x}" cy="${y+9}" rx="24" ry="13" fill="#ffe2a0"/><ellipse cx="${x}" cy="${y+6}" rx="19" ry="9" fill="#74c95a"/>${pic(ISLANDS[KEY[q]][0],x-15,y-19,30)}`};
const SEA='<path d="M0 0h340v330H0z" fill="#19b2c9"/>',strip=l=>`<rect x="6" y="286" width="328" height="40" rx="14" fill="#fffdf7"/>${l.map((h,i)=>`<g transform="translate(${8+(i+.5)*(324/l.length)} 306)">${h}</g>`).join('')}`;

// ---- Boat routes ----
const route={box:[340,330],rest:n=>265+n*46,
still(S,ps,me){const g=!S.fin.includes(me)&&S.goal[me],h=S.hand[me];return`${SEA}${T.LANES.map((_,i)=>lane(S,ps,me,i)).join('')}${POS.map((_,q)=>island(q,g&&(g.a===q||g.b===q))).join('')}${crews(S,ps,me)}${h?strip(['r','b','g','y','w'].map(c=>cardArt(c==='w'?'w*':c+' ',-13,0,22)+(c==='w'?'':suit(c,-13,0))+word('× '+h[c],17,6,17))):''}`},
pieces:()=>[],
async show(e,b){if(e.k==='sail'){(b.D.lane[e.i]=b.D.lane[e.i]||[]).push(e.w);b.paint();beep(523,659);await b.wait(500)}if(e.k==='order'){beep(659,784,1047);await b.wait(500)}},
line:(e,n)=>e.k==='order'?['📦',`Pesanan ke-${e.no} ${n(e.w)} selesai!`,`${n(e.w)} has done order ${e.no}!`]:e.k==='sea'?['🌊',`${n(e.w)} berlayar ke laut baru!`,`${n(e.w)} sails to a new sea!`]:null,
hits:()=>null,score:(S,i)=>`📦 ${S.done[i]}/${S.of}`,
top:(S,i)=>{const g=S.goal[i];return!g||S.fin.includes(i)?'':`📦 ${[g.a,g.b].map(q=>isl(q).replace(/Pulau | Island/,'')).join(' ↔ ')}`},
async turn(c){const S=structuredClone(c.S()),l=T.canSail(S,c.me),h=T.routeHint(S,c.me),g=S.goal[c.me],ask=U(`Hubungkan ${isl(g.a)} dan ${isl(g.b)}.`,`Join ${isl(g.a)} and ${isl(g.b)}.`);const t=l.length?U('Ketuk satu jalur, atau ambil kartu.','Tap a route, or take cards.'):U('Kumpulkan kartu dulu!','Collect cards first!');c.txt(t,`${ask} ${t}`);
const v=await c.pick(l.map(i=>{const[x,y]=mid(i);return{v:i,x,y,r:17,hint:i===h&&!c.old}}),[[-1,`🃏 ${U('Ambil 2 kartu','Take 2 cards')}`]],h,3e4);
if(v<0){const r=await c.act(S=>T.routeCards(S,c.me));c.txt(`<svg viewBox="0 0 ${r.l?r.l.length*40:40} 50" height="58">${(r.l||[]).map((x,i)=>cardArt(x==='w'?'w*':x+' ',20+i*40,25,32)+(x==='w'?'':suit(x,20+i*40,25,1.500))).join('')}</svg>`);beep(520,620);await c.settle();return c.wait(1100)}
const r=await c.act(S=>T.routeSail(S,c.me,v));if(r.done)c.txt(`📦 ${U('Pesanan selesai!','The order is done!')}`,1);await c.settle();return c.wait(r.done?1500:700)}};

// ---- Pirate islands ----
const GS={wood:['🌴','kayu','wood'],sail:['🧵','tali','rope'],food:['🍌','buah','fruit'],gold:['🪙','emas','gold']},gs=t=>GS[t][0],cost=k=>Object.keys(T.COST[k]).map(gs).join('');
const HP=[[-20,-14],[20,-14],[-24,4],[24,4],[-14,19],[14,19]];
const pirate={box:[340,330],rest:n=>265+n*46,
still(S,ps,me){const b=S.bag[me];return`${SEA}${T.LANES.map((_,i)=>lane(S,ps,me,i,1)).join('')}${POS.map(([x,y],q)=>{const[t,n]=T.ISLE[q];return`<ellipse cx="${x}" cy="${y+5}" rx="28" ry="21" fill="#ffe2a0"/><ellipse cx="${x}" cy="${y+3}" rx="22" ry="15" fill="#74c95a"/>${sign(gs(t),x+7,y-1,19)}<circle cx="${x-9}" cy="${y-1}" r="9" fill="#fff" stroke="#12343b"/>${word(n,x-9,y+4,13)}${S.ghost===q?sign('👻',x,y-2,34):''}${S.seat.filter(i=>ps[i]).map((i,k)=>S.hut[i].includes(q)?`<path transform="translate(${x+HP[S.seat.indexOf(i)][0]} ${y+HP[S.seat.indexOf(i)][1]})" d="M-7 0l7-7 7 7v6h-14z" fill="${COLS[S.seat.indexOf(i)]}" stroke="${i===me?'#ffd23e':'#fff'}" stroke-width="${i===me?2.500:1}"/>`:'').join('')}`}).join('')}${crews(S,ps,me)}${b?strip(T.GOODS.map(t=>sign(gs(t),-14,0,24)+word('× '+b[t],18,6,18))):''}`},
pieces:()=>[],
async show(e,b){const D=b.D;if(e.k==='boat'){(D.lane[e.i]=D.lane[e.i]||[]).push(e.w);b.paint();beep(523,659);await b.wait(500)}if(e.k==='hut'){D.hut[e.w].push(e.q);b.paint();beep(523,659,784);await b.wait(500)}if(e.k==='anchor'){D.ghost=e.q;b.paint();beep(330,262);await b.wait(500)}},
line:(e,n)=>e.k==='hut'?['🏠',`${n(e.w)} membangun rumah ke-${e.no}!`,`${n(e.w)} builds hut number ${e.no}!`]:e.k==='boat'?['⛵',`${n(e.w)} membuat perahu.`,`${n(e.w)} makes a boat.`]:e.k==='anchor'?['👻',`${n(e.w)} memindahkan kapal hantu!`,`${n(e.w)} moves the ghost ship!`]:null,
hits:()=>null,score:(S,i)=>`🏠 ${S.hut[i].length}/${S.of}`,top:()=>`⛵ = ${cost('boat')} · 🏠 = ${cost('hut')}`,
async turn(c){const d=await c.dice();c.txt(`<b>${d}</b>`);const r=await c.act(S=>T.pirateRoll(S,c.me,d));await c.settle();
if(r.ghost){c.txt(U('Kapal hantu! Pilih satu pulau. Kamu mendapat satu hasilnya.','The ghost ship! Choose an island. You get one thing from there.'),1);const l=POS.map((_,q)=>q).filter(q=>q!==c.S().ghost),far=l.filter(q=>!c.S().hut[c.me].includes(q));const q=await c.pick(l.map(q=>({v:q,x:POS[q][0],y:POS[q][1],r:27})),[],far[0],3e4);await c.act(S=>T.pirateGhost(S,c.me,q));await c.settle()}
else if(r.got){const l=r.find?[r.find]:r.got.map(x=>x.t);c.txt(`<b>${d}</b> ${r.find?U('Di pantai kamu menemukan','On the beach you find'):U('Kamu mendapat','You get')} ${l.map(gs).join(' ')}`,U(`${r.find?'Di pantai kamu menemukan':'Kamu mendapat'} ${l.map(t=>GS[t][1]).join(', ')}.`,`${r.find?'On the beach you find':'You get'} ${l.map(t=>GS[t][2]).join(', ')}.`));beep(659,784);await c.wait(1100)}
for(let k=0;k<4;k++){const S=structuredClone(c.S()),hs=T.canPay(S,c.me,'hut')?T.hutsFor(S,c.me):[],bs=T.canPay(S,c.me,'boat')?T.boatsFor(S,c.me):[],s=T.swapFor(S,c.me);if(!hs.length&&!bs.length&&!s)return c.wait(500);
c.txt(hs.length?U('Kamu bisa membangun rumah! Ketuk pulaunya.','You can build a hut! Tap the island.'):bs.length?U('Kamu bisa membuat perahu! Ketuk jalurnya.','You can make a boat! Tap the way.'):U('Mau menukar barang?','Do you want to swap goods?'),1);
const v=await c.pick([...hs.map(q=>({v:100+q,x:POS[q][0],y:POS[q][1],r:27,hint:true})),...bs.map(i=>{const[x,y]=mid(i);return{v:i,x,y,r:17}})],[...(s?[[-1,`${gs(s.from)}${gs(s.from)} ➡️ ${gs(s.to)}`]]:[]),[-2,`👜 ${U('Simpan','Keep')}`]],hs.length?100+hs[0]:s&&!bs.length?-1:hs.length||T.hutsFor(S,c.me).length?-2:bs[0]??-2,3e4);
if(v===-2)return;if(v===-1){await c.act(S=>T.pirateSwap(S,c.me,s.from,s.to));await c.settle();continue}
await c.act(S=>v>=100?T.pirateHut(S,c.me,v-100):T.pirateBoat(S,c.me,v));await c.settle();return c.wait(700)}}};

Object.assign(UI,{cards,bingo,fox,route,pirate});

// ---- The pictures on the buttons in the menu ----
const bg=f=>`<path d="M0 0h320v170H0z" fill="${f}"/>`;
Object.assign(tiles,{
cards:(a,b)=>`${bg('#0f7f8f')}${['r3','b3','g5','y+','w*'].map((c,i)=>`<g transform="rotate(${(i-2)*13} 160 250)">${cardArt(c,160,76,64)}</g>`).join('')}${at(a,34,136,0,22)}${at(b,286,136,1,22)}`,
bingo:(a,b)=>`${bg('#6d3fae')}${[7,12,3,25,18,9,30,1].map((n,i)=>{const x=94+i%4*44,y=62+(i>>2)*48;return`<rect x="${x-20}" y="${y-22}" width="40" height="44" rx="9" fill="${i%3?'#fffdf7':'#ffd23e'}"/>${word(n,x,y+8,22)}`}).join('')}${ball(12,36,44,28)}${ball(7,284,44,28)}${at(a,36,130,0)}${at(b,284,130,1)}`,
fox:(a,b)=>`${bg('#dff3d8')}${['100','012','201'].map((s,i)=>`<rect x="${62+i*68}" y="22" width="62" height="70" rx="12" fill="#fffdf7" stroke="#12343b" stroke-width="2"/>${suspect(s,93+i*68,64,50)}`).join('')}${[0,1,2,3,4].map(i=>paws(96+i*32,122+(i%2)*14)).join('')}${sign('🔎',286,56,50)}${at(a,34,136,0)}${at(b,286,136,1)}`,
route:(a,b)=>`${bg('#19b2c9')}${[['r',92,96,-24],['b',222,92,24]].map(([c,x,y,r])=>`<g transform="translate(${x} ${y}) rotate(${r})">${[-1,0,1].map(k=>`<rect x="${k*28-13}" y="-8" width="26" height="16" rx="5" fill="${SC[c]}" stroke="#12343b"/>`).join('')}</g>`).join('')}${[['coconut',38,112],['mango',160,60],['whale',282,112]].map(([p,x,y])=>`<ellipse cx="${x}" cy="${y+18}" rx="38" ry="16" fill="#ffe2a0"/><ellipse cx="${x}" cy="${y+13}" rx="30" ry="10" fill="#74c95a"/>${pic(p,x-25,y-36,50)}`).join('')}${at(a,110,142,0,19)}${at(b,212,142,1,19)}`,
pirate:(a,b)=>`${bg('#0a5468')}<ellipse cx="160" cy="124" rx="118" ry="34" fill="#ffe2a0"/><ellipse cx="160" cy="114" rx="92" ry="22" fill="#74c95a"/>${pic('palmT',62,34,86)}${[196,240].map((x,i)=>`<path d="M${x-20} 100l20-20 20 20v18h-40z" fill="${COLS[i]}" stroke="#fff" stroke-width="2"/>`).join('')}${smallChest.replace('<svg','<svg x="140" y="92" width="46" height="42"')}${sign('🏴‍☠️',36,38,44)}${sign('👻',286,38,44)}${at(a,34,136,0)}${at(b,286,136,1)}`});
