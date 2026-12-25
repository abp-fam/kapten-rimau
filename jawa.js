// Bahasa Jawa for beginners, explained in Indonesian. The order follows muatan lokal Bahasa Jawa in primary school: greetings, words, polite speech, Javanese letters, songs and wayang.
// Words are written as text: javanese|indonesian|picture. In questions, Javanese words stand between { and }.
// Every Javanese text is wrapped in two invisible marks, so that sound.js knows which words to say the Javanese way.
// Add skills at the END of a topic, because k is made from the place in the list.
import{P,svg,ear}from'./art.js';
import{mix}from'./quiz.js';
import{R,some,any,cap,text,ask,q,uniq,maker}from'./civic.js';
import{MEAN}from'./arab.js';
export const J=s=>'\u2063'+s+'\u2064';
const jv=s=>s.replace(/\{([^}]*)\}/g,(_,w)=>J(w)),keep=w=>(MEAN.set(w.a,w.i),w);
const deck=s=>s.trim().split('\n').map(x=>{const[a,i,p]=x.split('|');return keep({a:J(a),i,p})});
const but=(l,x,n)=>some(l.filter(y=>y.a!==x.a&&y.i!==x.i),n),long=x=>Math.max(...String(x).replace(/<[^>]*>|[\u2063\u2064]/g,"").split(/[\s-]+/).map(w=>w.length)),big=x=>`<b class="jw ${long(x)>9?'xlong':long(x)>6?'long':''}">${x}</b>`,mean=w=>`${w.a} = ${w.i}`;
const EAR=`<span class="earp">${ear}</span>`,TAP='Lihat dan dengar. Ketuk untuk mendengar lagi.';
const cards=(l,t)=>({t:'teach',quiet:1,text:t||TAP,art:`<div class="wgrid jav">${l.map(w=>`<button type="button" class="wcard" data-say="${w.a}">${w.p?svg(P[w.p]):''}${w.s?`<b class="aks">${w.s}</b>`:''}${big(w.a)}<span>${w.i}</span></button>`).join('')}</div>`,say:l.map(w=>`${w.a}. ${w.i}`)});
const tell=(t,art,say)=>({t:'teach',text:jv(t),art:art||'',say:[jv(say||t)]});
// Learn a few, use those, learn a few more, then all together.
const steps=(l,n,f,last)=>{const out=[],s=some(l,Math.min(l.length,n*2));for(let i=0;i<s.length;i+=n){const p=s.slice(i,i+n);out.push(cards(p),...mix(p).map(w=>f(w,s)))}return[...out,...mix(some(s,last??3)).map(w=>f(w,s,1))]};
const show=(w,l)=>q(svg(P[w.p])+ask('Apa bahasa Jawanya?'),`Apa bahasa Jawanya ${w.i}?`,w.a,but(l,w,2).map(x=>x.a),{after:mean(w)});
const find=(w,l)=>q(big(w.a)+ask('Mana gambarnya?'),`${w.a}. Mana gambarnya?`,svg(P[w.p]),but(l,w,3).map(x=>svg(P[x.p])),{after:mean(w)});
const read=(w,l)=>q(big(w.a)+ask('Apa artinya?'),`${w.a}. Apa artinya?`,w.i,but(l,w,2).map(x=>x.i),{after:mean(w)});
const hear=(w,l)=>q(EAR+ask('Mana tulisannya?'),`${w.a}. Mana tulisannya?`,w.a,but(l,w,2).map(x=>x.a),{after:mean(w)});
const write=(w,l)=>q(text(cap(w.i))+ask('Apa bahasa Jawanya?'),`Apa bahasa Jawanya ${w.i}?`,w.a,but(l,w,2).map(x=>x.a),{after:mean(w)});
const meet=l=>()=>steps(l,3,(w,s,x)=>(x||Math.random()<.5?find:show)(w,s));
const words=l=>()=>steps(l,3,(w,s,x)=>(x?write:any([read,read,hear]))(w,s));
const reads=(...ls)=>words(ls.flat());
const pairs=(...ls)=>()=>[0,1].map(()=>{const l=[];for(const w of mix(ls.flat()))if(l.length<4&&!l.some(x=>x[1]===w.i))l.push([w.a,w.i]);return{t:'join',L:'id:',pairs:l,left:mix(l.map(x=>x[0])),right:mix(l.map(x=>x[1]))}});
const hit=(t,rule,yes,no)=>()=>[0,1].map(d=>({t,L:'id:',d,need:5,rule,say:rule,yes:yes.map(w=>w.a),no:no.map(w=>w.a)}));
const group=(rule,a,b,A,B)=>()=>[0,1].map(()=>({t:'sort',L:'id:',d:1,bins:[a,b],rule,say:rule,miss:a,items:mix([...some(A,4).map(w=>[w.a,0]),...some(B,4).map(w=>[w.a,1])])}));
const row=(rule,say,l,n)=>()=>[0,1].map(()=>{const i=R(0,l.length-n),s=l.slice(i,i+n).map(w=>w.a);return{t:'tower',L:'id:',rule,say,miss:'Urutan',seq:s,keys:mix(s)}});
// Sentences: parts joined by ; then the meaning and a picture.
const lines=s=>s.trim().split('\n').map(x=>{const[a,i,p]=x.split('|');return keep({w:a.split(';').map(J),a:J(a.replace(/;/g,' ')),i,p})});
const build=l=>()=>some(l.filter(x=>x.w.length>2),3).map(x=>({t:'phrase',L:'id:',rtl:1,p:x.p,rule:x.i,say:`${x.i}. ${x.a}`,after:x.a,miss:x.a,seq:x.w,keys:mix(x.w)}));
const senses=l=>()=>{const s=some(l,6);return[0,3].flatMap(i=>[...s.slice(i,i+3).map(x=>({t:'teach',text:x.i,art:(x.p?svg(P[x.p]):'')+big(x.a),say:[`${x.a}. ${x.i}`]})),...mix(s.slice(i,i+3)).map(x=>q(big(x.a)+ask('Apa artinya?'),`${x.a}. Apa artinya?`,x.i,but(l,x,2).map(y=>y.i),{after:mean(x)}))])};
// Facts: question|right|wrong;wrong. A lesson card comes first when one is given.
const facts=(s,n=7)=>{const l=jv(s).trim().split('\n').map(x=>x.split('|'));return()=>some(l,n).map(([a_,a,w])=>q(text(a_),a_,a,w.split(';'),{fact:1}))};
const after=(first,f)=>()=>[...first(),...f()];
// ---- Greetings ----
const HELLO=deck(`Sugeng enjing|Selamat pagi|sunrise
Sugeng siang|Selamat siang|sun
Sugeng sonten|Selamat sore|sunny
Sugeng dalu|Selamat malam|moon
Sugeng rawuh|Selamat datang|door
Sugeng tindak|Selamat jalan|wave`),NICE=deck(`Matur nuwun|Terima kasih|gift
Sami-sami|Sama-sama|happy
Nuwun sewu|Permisi|walk
Mangga|Silakan|door
Nyuwun pangapunten|Mohon maaf|sad
Inggih|Ya|check
Mboten|Tidak|cross`),WHO=deck(`aku|saya
kowe|kamu
dheweke|dia
kanca|teman
bocah|anak
wong|orang`),ASKW=deck(`sapa|siapa
apa|apa saja
ngendi|di mana
kapan|kapan waktunya
pira|berapa
kepriye|bagaimana
geneya|mengapa`).filter(w=>w.i!=='apa saja'&&w.i!=='kapan waktunya');
const O=[['sapa','sopo','siapa'],['lima','limo','lima'],['sega','sego','nasi'],['kanca','konco','teman'],['dina','dino','hari'],['kula','kulo','saya'],['bisa','biso','bisa'],['dawa','dowo','panjang']];
// ---- Family and body ----
const FAM=deck(`bapak|ayah|father
simbah kakung|kakek|grandfather
simbah putri|nenek|grandmother
bocah lanang|anak laki-laki|boy
bocah wadon|anak perempuan|girl`),FAM2=deck(`mas|kakak laki-laki
mbakyu|kakak perempuan
adhi|adik
putu|cucu
paklik|paman
bulik|bibi
pakdhe|kakak ayah atau ibu
budhe|kakak perempuan ayah atau ibu`),BODY=deck(`mripat|mata|eyepic
kuping|telinga|earpic
irung|hidung|nose
tutuk|mulut|mouth
untu|gigi|tooth
sikil|kaki|foot
lengen|lengan|arm`),BODY2=deck(`sirah|kepala
bathuk|dahi
weteng|perut
driji|jari
gulu|leher
geger|punggung
dhengkul|lutut
ilat|lidah
lambe|bibir`),FEEL=deck(`seneng|senang|happy
susah|sedih|sad
nesu|marah|angry
kesel|lelah|tired
wedi|takut|scared
lara|sakit|sick`);
// ---- Numbers and colors ----
const NUM='siji loro telu papat lima enem pitu wolu sanga sepuluh sewelas rolas telulas patbelas limalas nembelas pitulas wolulas sangalas'.split(' ').map((a,i)=>({a:J(a),n:i+1,i:String(i+1)}));
const TENS=[[20,'rong puluh'],[21,'selikur'],[22,'rolikur'],[25,'selawe'],[30,'telung puluh'],[40,'patang puluh'],[50,'seket'],[60,'sewidak'],[70,'pitung puluh'],[80,'wolung puluh'],[90,'sangang puluh'],[100,'satus']].map(([n,a])=>({a:J(a),n,i:String(n)}));
const KNUM='setunggal kalih tiga sekawan gangsal enem pitu wolu sanga sedasa'.split(' ').map((a,i)=>({a:J(a),n:i+1,i:String(i+1)}));
const numq=(w,l)=>Math.random()<.5?q(big(w.n)+ask('Apa bahasa Jawanya?'),'Apa bahasa Jawanya angka ini?',w.a,but(l,w,2).map(x=>x.a),{after:mean(w)}):q(big(w.a)+ask('Angka berapa ini?'),`${w.a}. Angka berapa ini?`,w.i,but(l,w,2).map(x=>x.i),{after:mean(w)});
const nums=l=>()=>{const s=some(l,6).sort((a,b)=>a.n-b.n);return[cards(s.slice(0,3)),...mix(s.slice(0,3)).map(w=>numq(w,l)),cards(s.slice(3)),...mix(s.slice(3)).map(w=>numq(w,l)),...some(s,2).map(w=>numq(w,l))]};
const count=()=>uniq(8,()=>{const w=NUM[R(0,9)],p=any(['apple','duck','flower','fish','star','egg']);return q(`<div class="many">${svg(P[p]).repeat(w.n)}</div>`+ask('Ada berapa?'),'Ada berapa?',w.a,but(NUM.slice(0,10),w,2).map(x=>x.a),{after:mean(w)})});
const sum=(op,hi)=>()=>uniq(8,()=>{let a=R(2,hi-1),b=op==='+'?R(1,hi-a):R(1,a-1);const r=op==='+'?a+b:a-b;return q(big(`${NUM[a-1].a} ${op} ${NUM[b-1].a}`)+ask('Berapa hasilnya?'),`${NUM[a-1].a} ${op==='+'?'ditambah':'dikurangi'} ${NUM[b-1].a}. Berapa hasilnya?`,NUM[r-1].a,but(NUM.slice(0,hi),NUM[r-1],2).map(x=>x.a),{after:mean(NUM[r-1])})});
const COL=deck(`abang|merah|red
ijo|hijau|green
ireng|hitam|black
wungu|ungu|purple
klawu|abu-abu|grey
jambon|merah muda|pink`),PAINT=()=>uniq(6,()=>{const w=any(COL),n=w.p,[p,j]=any([['shirt','klambi'],['bag','tas'],['balloon','balon'],['car','montor']]);return q(svg(P[n+'_'+p])+ask('Warnanya apa?'),jv(`{${j}}. Warnanya apa?`),w.a,but(COL,w,2).map(x=>x.a),{after:mean(w)})});
// ---- Animals and food ----
const ANI=deck(`pitik|ayam|chicken
bebek|itik|duck
wedhus|kambing|goat
jaran|kuda|horse
iwak|ikan|fish
manuk|burung|bird
kodhok|katak|frog`),WILD=deck(`macan|harimau|tigerpic
kethek|monyet|monkey
ula|ular|snake
baya|buaya|crocodile
bulus|kura-kura|turtle
truwelu|kelinci|rabbit
yuyu|kepiting|crab
tawon|lebah|bee`),EAT=deck(`sega|nasi|rice
endhog|telur|egg
gedhang|pisang|banana
pelem|mangga|mango
lombok|cabai|chilli
krambil|kelapa|coconut
brambang|bawang merah|onion
banyu|air|water`),YOUNG=deck(`kuthuk|anak ayam
pedhet|anak sapi
gudel|anak kerbau
belo|anak kuda
cempe|anak kambing
cemeng|anak kucing
meri|anak itik
precil|anak katak
cindhil|anak tikus
gogor|anak harimau`),TASTE=deck(`legi|manis
pait|pahit
asin|rasa garam
kecut|asam
pedhes|pedas
gurih|rasa santan`).filter(w=>!/^rasa/.test(w.i));
// ---- Home, school, directions and time ----
const HOME=deck(`omah|rumah|house
lawang|pintu|door
andha|tangga|ladder
sendhok|sendok|spoon
kaca|cermin|mirror
peturon|tempat tidur|bed
damar|lampu minyak|lantern`),THING=deck(`klambi|baju|shirt
kathok|celana|jeans
potelot|pensil|pencil
garisan|penggaris|ruler
layangan|layang-layang|kite
pit|sepeda|bicycle
sepur|kereta api|train`),SKY=deck(`srengenge|matahari|sun
rembulan|bulan|moon
lintang|bintang|star
udan|hujan|rain
kali|sungai|river
godhong|daun|leaf
kembang|bunga|flower
watu|batu|rock
geni|api|fire`),WAY=deck(`lor|utara
kidul|selatan
wetan|timur
kulon|barat`),SIDE=deck(`kiwa|kiri
tengen|kanan
ndhuwur|atas
ngisor|bawah
ngarep|depan
mburi|belakang
njero|dalam
njaba|luar`),TIME=deck(`esuk|pagi
awan|siang
bengi|malam
wingi|kemarin
dina iki|hari ini
sesuk|besok`),PAS='Legi Pahing Pon Wage Kliwon'.split(' ').map(a=>({a:J(a),i:a})),DAY='Senen Selasa Rebo Kemis Jemuwah Setu Minggu'.split(' ').map((a,n)=>keep({a:J(a),i:['Senin','Selasa','Rabu','Kamis','Jumat','Sabtu','Minggu'][n]}));
// The compass: north is up.
const compass=(at,all)=>`<svg viewBox="0 0 200 200" class="cmp"><circle cx="100" cy="100" r="58" fill="#fff" stroke="#0b7285" stroke-width="5"/><path d="M100 54l13 46-13 46-13-46z" fill="#f2b61f"/><path d="M100 54l13 46H87z" fill="#d6336c"/>${[[100,20],[100,180],[180,100],[20,100]].map(([x,y],i)=>`<circle cx="${x}" cy="${y}" r="17" fill="${at===i?'#d6336c':'#cfe8ee'}"/>${all?`<text x="${x}" y="${y+5}" font-size="14" font-weight="700" text-anchor="middle" fill="#0a3d4d">${WAY[i].a}</text>`:at===i?`<text x="${x}" y="${y+7}" font-size="20" font-weight="700" text-anchor="middle" fill="#fff">?</text>`:''}`).join('')}</svg>`;
const ways=()=>[{t:'teach',text:'Bagian atas gambar adalah utara.',art:compass(-1,1),say:WAY.map(w=>`${w.a}. ${w.i}`)},cards(WAY),...mix([0,1,2,3]).map(i=>q(compass(i)+ask('Arah mana tanda tanya ini?'),'Arah mana tanda tanya ini?',WAY[i].a,but(WAY,WAY[i],2).map(x=>x.a),{after:mean(WAY[i])})),...mix(WAY).map(w=>read(w,WAY))];
// ---- Describing and doing ----
const OPP=[['gedhe','besar','cilik','kecil'],['dhuwur','tinggi','cendhek','pendek'],['abot','berat','entheng','ringan'],['adoh','jauh','cedhak','dekat'],['anyar','baru','lawas','lama'],['panas','panas sekali','adhem','dingin'],['resik','bersih','reged','kotor'],['banter','cepat','alon','pelan'],['padhang','terang','peteng','gelap'],['wani','berani','wedi','takut'],['akeh','banyak','sithik','sedikit'],['teles','basah','garing','kering']].map(([a,b,c,d])=>[keep({a:J(a),i:b}),keep({a:J(c),i:d})]);
const ADJ=OPP.flat().filter(w=>w.i!=='panas sekali'),DO=deck(`mangan|makan|eatA
ngombe|minum|drinkcup
turu|tidur|sleep
adus|mandi|shower
mlaku|berjalan|walk
mlayu|berlari|run
lungguh|duduk|sit
ngadeg|berdiri|stand`),DO2=deck(`maca|membaca|book
nulis|menulis|write
njoged|menari|dance
nembang|bernyanyi|singer
nglangi|berenang|swim
ngguyu|tertawa|laugh
nyapu|menyapu|broom
mikir|berpikir|think`);
const against=()=>{const s=some(OPP,4),all=OPP.flat();return[0,2].flatMap(i=>[...s.slice(i,i+2).map(([x,y])=>({t:'teach',text:'Lawan kata',art:`<div class="wgrid jav">${[x,y].map(w=>`<button type="button" class="wcard" data-say="${w.a}">${big(w.a)}<span>${w.i}</span></button>`).join('')}</div>`,say:[`${x.a}, ${x.i}. ${y.a}, ${y.i}`]})),...mix(s.slice(i,i+2)).flatMap(([x,y])=>[[x,y],[y,x]].map(([u,v])=>q(ask('Apa lawan kata ini?')+big(u.a)+text(u.i),`Apa lawan kata ${u.a}?`,v.a,but(all.filter(w=>w!==u),v,2).map(w=>w.a),{after:`${u.a} × ${v.a}`})))])};
// ---- Ngoko and krama: ngoko|krama|krama inggil|indonesian|picture ----
const POL=`mangan|nedha|dhahar|makan|eatA
turu|tilem|sare|tidur|sleep
adus|adus|siram|mandi|shower
ngadeg|ngadeg|jumeneng|berdiri|stand
maca|maos|maos|membaca|book
lunga|kesah|tindak|pergi|walk
teka|dugi|rawuh|datang|wave
mulih|wangsul|kondur|pulang|house
ngombe|ngombe|ngunjuk|minum|drinkcup
ndeleng|ningali|mirsani|melihat|eyes
tuku|tumbas|mundhut|membeli|shop
nggawa|mbekta|ngasta|membawa|bag
lara|sakit|gerah|sakit|sick`.split('\n').map(x=>{const[n,k,i,m,p]=x.split('|');return{n:J(n),k:J(k),i:J(i),m,p}});
const PB=`sirah|mustaka|kepala
irung|grana|hidung
kuping|talingan|telinga
untu|waja|gigi
tangan|asta|tangan
sikil|ampeyan|kaki
rambut|rikma|rambut
jeneng|asma|nama
omah|dalem|rumah
klambi|ageman|baju`.split('\n').map(x=>{const[n,i,m]=x.split('|');return{n:J(n),i:J(i),m}});
const PW=`banyu|toya|air
sega|sekul|nasi
omah|griya|rumah
jeneng|nami|nama
abang|abrit|merah
ireng|cemeng|hitam
putih|pethak|putih
gedhe|ageng|besar
cilik|alit|kecil
apik|sae|bagus
adoh|tebih|jauh
cedhak|celak|dekat
anyar|enggal|baru
akeh|kathah|banyak
esuk|enjing|pagi
bengi|dalu|malam`.split('\n').map(x=>{const[n,k,m]=x.split('|');return{n:J(n),k:J(k),m}});
const LV=[`<div class="lv"><p><b>${J('Ngoko')}</b> untuk teman atau adik.</p><p><b>${J('Krama')}</b> untuk orang yang lebih tua atau belum dikenal.</p><p><b>${J('Krama inggil')}</b> untuk menyebut kegiatan atau badan orang yang kita hormati.</p></div>`,`Bahasa Jawa punya tingkatan. ${J('Ngoko')} untuk teman atau adik. ${J('Krama')} untuk orang yang lebih tua atau belum dikenal. ${J('Krama inggil')} untuk menyebut kegiatan atau badan orang yang kita hormati.`];
const levels=()=>({t:'teach',text:'Bicara sopan dalam bahasa Jawa',art:LV[0],say:[LV[1]]});
const SELF=()=>({t:'teach',text:'Ingat!',art:`<div class="lv"><p>Untuk diri sendiri, jangan memakai ${J('krama inggil')}.</p><p>✓ ${J('Kula nedha.')}</p><p>✗ ${J('Kula dhahar.')}</p><p>✓ ${J('Bapak dhahar.')}</p></div>`,say:[`Untuk diri sendiri, jangan memakai ${J('krama inggil')}. Yang benar: ${J('Kula nedha')}. ${J('Bapak dhahar')}.`]});
const table=(l,c)=>({t:'teach',quiet:1,text:'Baca dan dengar. Ketuk untuk mendengar lagi.',art:`<div class="wgrid jav">${l.map(w=>`<button type="button" class="wcard" data-say="${w.n}, ${w[c]}">${w.p?svg(P[w.p]):''}${big(w.n)}${big('→ '+w[c])}<span>${w.m}</span></button>`).join('')}</div>`,say:l.map(w=>`${w.n}, ${c==='k'?'kramanya':'krama inggilnya'} ${w[c]}. ${w.m}`)});
const polite=(l,c,name)=>()=>{const d=l.filter(w=>w.n!==w[c]),s=some(d,6),f=w=>{const o=some(d.filter(x=>x!==w),2);return Math.random()<.6?q(big(w.n)+text(w.m)+ask(jv(`Apa {${name}}-nya?`)),jv(`${w.n}. Apa {${name}} nya?`),w[c],o.map(x=>x[c]),{after:`${w.n} → ${w[c]}`}):q(big(w[c])+ask(jv(`Apa {ngoko}-nya?`)),jv(`${w[c]}. Apa {ngoko} nya?`),w.n,o.map(x=>x.n),{after:`${w[c]} → ${w.n}`})};return[table(s.slice(0,3),c),...mix(s.slice(0,3)).map(f),table(s.slice(3),c),...mix(s.slice(3)).map(f)]};
const WHOM=[['Simbah','i','kakek atau nenek'],['Bapak','i','ayah'],['Ibu guru','i','ibu guru'],['Kula','k','saya'],['Aku','n','saya, kepada teman'],['Adhi','n','adik']];
const suit=()=>[levels(),SELF(),...uniq(7,()=>{const[a,c,who]=any(WHOM),w=any(POL.filter(x=>new Set([x.n,x.k,x.i]).size===3));return q(svg(P[w.p])+text(`${J(a)} ...`)+ask(`Mana yang tepat untuk ${who}?`),`${J(a)}. ${cap(w.m)}. Mana yang tepat untuk ${who}?`,w[c],[w.n,w.k,w.i].filter(x=>x!==w[c]),{after:`${J(a+' '+w[c].slice(1,-1))}`})})];
// ---- Sentences ----
const S1=lines(`aku;mangan;sega|Saya makan nasi|rice
adhi;ngombe;susu|Adik minum susu|milk
klambiku;abang|Baju saya merah|red_shirt
omahku;resik|Rumah saya bersih|house
aku;duwe;kucing;loro|Saya punya dua kucing|cat
jaran;mlayu;banter|Kuda berlari cepat|horse
manuk;mabur;ing;langit|Burung terbang di langit|bird
kucing;turu;ing;kursi|Kucing tidur di kursi|cat
aku;lunga;menyang;sekolah|Saya pergi ke sekolah|school
srengenge;metu;saka;wetan|Matahari terbit dari timur|sunrise
gajah;kuwi;gedhe|Gajah itu besar|elephant
adhi;dolanan;bal|Adik bermain bola|ball`),S2=lines(`kula;nedha;sekul|Saya makan nasi|rice
Bapak;dhahar;sekul|Ayah makan nasi|father
Ibu;tindak;dhateng;peken|Ibu pergi ke pasar|shop
nami;kula;Budi|Nama saya Budi|boy
kula;badhe;sekolah|Saya mau sekolah|school
griya;kula;celak;sekolah|Rumah saya dekat sekolah|house
Bapak;maos;koran|Ayah membaca koran|newspaper
Simbah;sare;wonten;kamar|Kakek tidur di kamar|grandfather
kula;mundhut;pirsa|x|x
kula;saking;Semarang|Saya dari Semarang|wave
kula;tumbas;roti|Saya membeli roti|bread
asma;panjenengan;sinten?|Siapa nama Anda?|wave`).filter(x=>x.i!=='x');
const REPLY=`{Sugeng enjing!} Apa jawabannya?|{Sugeng enjing!}|{Sugeng dalu!};{Sugeng tindak!}
{Matur nuwun.} Apa jawabannya?|{Sami-sami.}|{Sugeng dalu.};{Nuwun sewu.}
{Asmanipun sinten?} Apa jawabannya?|{Nami kula Sari.}|{Kula saking Solo.};{Kula sampun nedha.}
{Dalemipun pundi?} Apa jawabannya?|{Griya kula ing Solo.}|{Nami kula Budi.};{Matur nuwun.}
{Sampun nedha?} Apa jawabannya?|{Inggih, sampun.}|{Sugeng sonten.};{Nami kula Budi.}
{Pripun kabaripun?} Apa jawabannya?|{Sae, matur nuwun.}|{Sugeng tindak.};{Griya kula tebih.}
Lewat di depan orang tua, kita berkata apa?|{Nuwun sewu.}|{Sugeng dalu.};{Matur nuwun.}
Diberi hadiah oleh nenek, kita berkata apa?|{Matur nuwun.}|{Mboten.};{Mangga.}
Kita berbuat salah, kita berkata apa?|{Nyuwun pangapunten.}|{Sami-sami.};{Sugeng rawuh.}
Tamu datang ke rumah, kita berkata apa?|{Sugeng rawuh.}|{Sugeng tindak.};{Sugeng dalu.}`;
const STO=[['Aku Sari. Kucingku jenenge Manis. Manis wulune putih. Manis seneng ngombe susu.',['Apa warna bulu kucingnya?','putih','hitam;merah'],['Manis suka minum apa?','susu','teh;air kelapa']],
['Dina iki Minggu. Mas Budi nyapu latar. Mbak Rini masak sega. Aku ngumbah sepedha.',['Hari apa ini?','Minggu','Senin;Jumat'],['Siapa yang memasak nasi?','Mbak Rini','Mas Budi;aku']],
['Udane deres. Adhi lali nggawa payung. Klambine teles kabeh. Adhi mulih banjur ganti klambi.',['Mengapa baju adik basah?','lupa membawa payung','jatuh ke sungai;mandi di kolam'],['Apa yang adik lakukan di rumah?','ganti baju','makan nasi;menyapu']],
['Budi duwe wedhus telu lan pitik lima. Saben esuk Budi menehi pakan. Kabeh padha lemu.',['Ada berapa kambing Budi?','3','5;8'],['Kapan Budi memberi makan?','setiap pagi','setiap malam;setiap sore']],
['Aku lan kanca-kanca dolan menyang kali. Banyune bening. Iwake akeh. Sorene aku mulih.',['Bagaimana airnya?','jernih','kotor;panas'],['Kapan aku pulang?','sore','pagi;malam']],
['Nami kula Dewi. Griya kula celak sekolah. Kula mlampah dhateng sekolah. Kanca kula kathah.',['Bagaimana Dewi pergi ke sekolah?','berjalan kaki','naik bus;naik sepeda'],['Di mana rumah Dewi?','dekat sekolah','jauh dari sekolah;di pasar']],
['Simbah kagungan kebon amba. Ing kebon ana wit pelem. Peleme legi. Aku diparingi loro.',['Pohon apa di kebun?','mangga','pisang;kelapa'],['Bagaimana rasanya?','manis','asam;pahit']],
['Semut nyambut gawe saben dina. Walang mung nyanyi. Nalika mangsa udan, semut duwe panganan akeh.',['Siapa yang rajin bekerja?','semut','belalang;burung'],['Apa yang dilakukan belalang?','hanya bernyanyi','mencari makanan;tidur']]];
const story=()=>some(STO,3).flatMap(([s,...qs])=>[{t:'teach',text:'Baca ceritanya',art:text(J(s)),say:[J(s)]},...qs.map(([a_,a,w])=>q(text(J(s))+ask(a_),a_,a,w.split(';'),{fact:1}))]);
// ---- Aksara Jawa ----
// a(x) turns syllables such as "ga jah" into Javanese letters: consonant, vowel (a i u e é o), then h, r, ng or a closing consonant.
const AK={h:'ꦲ',n:'ꦤ',c:'ꦕ',r:'ꦫ',k:'ꦏ',d:'ꦢ',t:'ꦠ',s:'ꦱ',w:'ꦮ',l:'ꦭ',p:'ꦥ',dh:'ꦝ',j:'ꦗ',y:'ꦪ',ny:'ꦚ',m:'ꦩ',g:'ꦒ',b:'ꦧ',th:'ꦛ',ng:'ꦔ'},VO={a:'',i:'ꦶ',u:'ꦸ',e:'ꦼ','é':'ꦺ',o:'ꦺꦴ'},EN={'':'',h:'ꦃ',r:'ꦂ',ng:'ꦁ'};
const a=x=>x.split(' ').map(s=>{const[,c,v,e]=s.match(/^(ng|ny|dh|th|[a-z])([aiueéo])(.*)$/);return AK[c]+VO[v]+(EN[e]??AK[e]+'꧀')}).join('');
const ABC=Object.keys(AK).map(c=>({a:J(c+'a'),i:c+'a',s:AK[c]})),akb=x=>`<b class="aks">${x}</b>`;
const acard=(l,t)=>({t:'teach',quiet:1,text:t||'Lihat aksaranya dan dengar bunyinya. Ketuk untuk mendengar lagi.',art:`<div class="wgrid jav">${l.map(w=>`<button type="button" class="wcard" data-say="${w.a}">${akb(w.s)}<span>${w.i}</span></button>`).join('')}</div>`,say:l.map(w=>w.a)});
const aq=(w,l)=>Math.random()<.5?q(akb(w.s)+ask('Bagaimana membacanya?'),'Bagaimana membacanya?',w.i,but(l,w,3).map(x=>x.i),{after:`${akb(w.s)} = ${w.a}`}):q(EAR+text(`<b>${w.i}</b>`)+ask('Mana aksaranya?'),`${w.a}. Mana aksaranya?`,akb(w.s),but(l,w,3).map(x=>akb(x.s)),{after:`${akb(w.s)} = ${w.a}`});
const abc=(i,j)=>()=>{const l=ABC.slice(i,j),out=[];for(let k=0;k<l.length;k+=5){const p=l.slice(k,k+5);out.push(acard(p),...some(p,4).map(w=>aq(w,l)))}return[...out,...some(l,3).map(w=>aq(w,l))]};
const AW=s=>s.split(';').map(x=>{const[w,l,i]=x.split('|');return{a:J(l||w.replace(/ /g,'')),i:l||w.replace(/ /g,''),s:a(w),m:i}});
const PLAIN=AW('sa pa|sapa|siapa;ma ta|mata|mata;ka ca|kaca|kaca;la wa|lawa|kelelawar;ga wa|gawa|bawa;ba sa|basa|bahasa;ra ga|raga|badan;da wa|dawa|panjang;ja la|jala|jala;ta ta|tata|tata'),VOW=AW('bu ku|buku|buku;sa pi|sapi|sapi;ro ti|roti|roti;se ga|sega|nasi;lé lé|lele|ikan lele;si ji|siji|satu;lo ro|loro|dua;te lu|telu|tiga;di na|dina|hari;gu la|gula|gula;to pi|topi|topi;tu ku|tuku|membeli'),SHUT=AW('ga jah|gajah|gajah;pa sar|pasar|pasar;ku cing|kucing|kucing;gu nung|gunung|gunung;ba pak|bapak|ayah;ma nuk|manuk|burung;ti kus|tikus|tikus;ka pal|kapal|kapal;pi tik|pitik|ayam;wa yang|wayang|wayang;sa wah|sawah|sawah;la yar|layar|layar'),PSG=AW('lam pu|lampu|lampu;tan pa|tanpa|tanpa;wek tu|wektu|waktu;sim bah|simbah|kakek atau nenek;hak sa ra|aksara|huruf;sap ta|sapta|tujuh');
const arw=l=>()=>{const s=some(l,Math.min(6,l.length)),f=w=>Math.random()<.55?q(akb(w.s)+ask('Bagaimana membacanya?'),'Bagaimana membacanya?',w.i,but(l,w,2).map(x=>x.i),{after:`${w.a} = ${w.m}`}):q(text(`<b>${w.i}</b>`)+ask('Mana tulisannya?'),`${w.a}. Mana tulisannya?`,akb(w.s),but(l,w,2).map(x=>akb(x.s)),{after:`${w.a} = ${w.m}`});return[acard(s.slice(0,3)),...mix(s.slice(0,3)).map(f),acard(s.slice(3)),...mix(s.slice(3)).map(f),...some(s,2).map(f)]};
const SAND=[['wulu','i','i'],['suku','u','u'],['taling','é','é'],['pepet','e','e'],['taling tarung','o','o'],['wignyan','ah','h'],['layar','ar','r'],['cecak','ang','ng']].map(([n,v,s])=>({n,s,show:c=>a(c+v),lat:c=>(c+v).replace('é','é')}));
const sign=l=>()=>{const one=x=>{const c=any(['k','s','b','t','p']);return[{t:'teach',text:jv(`{${x.n}}`),art:`${akb(`${AK[c]} → ${x.show(c)}`)}<p class="qask">${c}a → ${x.lat(c)}</p>`,say:[jv(`{${x.n}}. {${c}a}, menjadi {${x.lat(c)}}`)]}]};
const f=x=>{const c=any(['k','s','b','t','p','l']),o=l.filter(y=>y!==x);return Math.random()<.5?q(akb(x.show(c))+ask('Bagaimana membacanya?'),'Bagaimana membacanya?',x.lat(c),some(o,2).map(y=>y.lat(c)),{after:J(x.lat(c))}):q(text(`<b>${c}a</b> → <b>${x.lat(c)}</b>`)+ask('Mana tulisannya?'),jv(`{${x.lat(c)}}. Mana tulisannya?`),akb(x.show(c)),some(o,2).map(y=>akb(y.show(c))),{after:J(x.lat(c))})};return[...l.flatMap(one),...mix([...l,...l]).slice(0,7).map(f)]};
const DG='꧐꧑꧒꧓꧔꧕꧖꧗꧘꧙',adg=n=>String(n).replace(/\d/g,d=>DG[d]),AN=[0,1,2,3,4,5,6,7,8,9].map(n=>({a:n?NUM[n-1].a:J('nol'),i:String(n),s:DG[n]}));
const digits=()=>[acard(AN.slice(0,5),'Angka Jawa'),...some(AN.slice(0,5),3).map(w=>aq(w,AN.slice(0,5))),acard(AN.slice(5),'Angka Jawa'),...some(AN.slice(5),3).map(w=>aq(w,AN)),...uniq(2,()=>{const n=R(10,99),o=[n+1,n>10?n-1:n+2,n+10];return q(akb(adg(n))+ask('Angka berapa ini?'),'Angka berapa ini?',n,o,{after:`${n}`})})];
// ---- From the first year at school: introducing yourself, what are they doing, letters in order, games, reyog ----
const KEN=lines(`jenengku;Sari|Namaku Sari|girl
umurku;pitung;taun|Umurku tujuh tahun|cake
aku;kelas;siji|Aku kelas satu|school
kancaku;akeh|Temanku banyak|hug
omahku;cedhak;sekolah|Rumahku dekat sekolah|house
aku;seneng;dolanan;bal|Aku suka bermain bola|ball
aku;mangkat;sekolah;mlaku|Aku berangkat sekolah berjalan kaki|walk
iki;kancaku|Ini temanku|boy`);
const LAGI=[['eatA','mangan','makan'],['drinkcup','ngombe','minum'],['sleep','turu','tidur'],['shower','adus','mandi'],['broom','nyapu','menyapu'],['toothbrush','sikatan','menyikat gigi'],['write','nulis','menulis'],['book','maca','membaca'],['run','mlayu','berlari'],['dance','njoged','menari'],['swim','nglangi','berenang'],['cooking','masak','memasak']];
const doing=()=>{const N=['Budi','Rini','Tia','Diki'],s=some(LAGI,6),f=x=>{const n=any(N);return q(svg(P[x[0]])+text(J(n+' lagi ...')),`${J(n+' lagi apa')}?`,J(x[1]),some(LAGI.filter(y=>y!==x),2).map(y=>J(y[1])),{after:`${J(`${n} lagi ${x[1]}`)} = ${n} sedang ${x[2]}`})};return[{t:'teach',text:`${J('Lagi')} artinya sedang`,art:svg(P[s[0][0]])+big(J('Budi lagi '+s[0][1]))+text(`Budi sedang ${s[0][2]}`),say:[`${J('Lagi')} artinya sedang. ${J('Budi lagi '+s[0][1])}. Budi sedang ${s[0][2]}.`]},cards(s.slice(0,3).map(x=>keep({a:J(x[1]),i:x[2],p:x[0]}))),...mix(s.slice(0,3)).map(f),cards(s.slice(3).map(x=>keep({a:J(x[1]),i:x[2],p:x[0]}))),...mix(s.slice(3)).map(f),...some(s,2).map(f)]};
const rakit=s=>{const l=deck(s);return()=>{const g=some(l,5);return[cards(g.slice(0,3)),cards(g.slice(3)),...g.map(w=>{const x=w.a.slice(1,-1);let k=mix([...x]);for(let i=0;i<9&&k.join('')===x;i++)k=mix([...x]);return{t:'phrase',L:'id:',rtl:1,p:w.p,rule:cap(w.i),say:`${w.i}. ${w.a}`,after:w.a,miss:w.a,seq:[...x],keys:k}})]}};
const TANYA=`___ jenengmu?|{Sapa}|{Pira};{Kapan}
___ omahmu?|{Ngendi}|{Sapa};{Pira}
___ umurmu?|{Pira}|{Sapa};{Ngendi}
___ kabarmu?|{Kepriye}|{Pira};{Ngendi}
___ kowe nangis?|{Geneya}|{Pira};{Sapa}
___ kowe mulih?|{Kapan}|{Pira};{Sapa}
Jam ___ kowe mangkat sekolah?|{pira}|{sapa};{ngendi}
Iki ___? Iki buku.|{apa}|{sapa};{kapan}`.replace(/^([^|]+)/gm,'{$1}');
const KAD=`Siapa {simbah kakung}?|ayah dari ayah atau ibu|adik ayah atau ibu;kakak laki-laki
Siapa {simbah putri}?|ibu dari ayah atau ibu|adik perempuan;kakak perempuan
Siapa {bulik}?|adik perempuan ayah atau ibu|kakak ayah atau ibu;nenek
Siapa {paklik}?|adik laki-laki ayah atau ibu|kakak ayah atau ibu;kakek
Siapa {pakdhe}?|kakak laki-laki ayah atau ibu|adik ayah atau ibu;kakek
Siapa {budhe}?|kakak perempuan ayah atau ibu|adik ayah atau ibu;nenek
Siapa {kangmas}?|kakak laki-laki|adik laki-laki;paman
Siapa {adhi}?|saudara yang lebih muda|saudara yang lebih tua;kakek`;
const GAME=`{Egrang} dimainkan dengan apa?|tongkat bambu|bola;karet
{Dhakon} dimainkan dengan apa?|papan berlubang dan biji|layang-layang;tali
{Bakiak} dimainkan dengan apa?|sandal kayu panjang untuk beberapa anak|bola;biji
Dalam {engklek}, anak melompat di mana?|di kotak-kotak di tanah|di atas pohon;di kolam
{Bentengan} dimainkan bagaimana?|dua kelompok menjaga benteng|sendirian;dengan boneka
{Dhelikan} adalah permainan apa?|petak umpet|lompat tali;lari
{Layangan} dimainkan di mana?|di lapangan yang berangin|di dalam kamar;di dapur
Kalau bermain dengan teman, kita harus apa?|{rukun}|{tukaran};{nesu}`;
const REY=`{Reyog} berasal dari mana?|Ponorogo|Bali;Papua
Hewan apa yang ada di topeng besar {reyog}?|harimau atau singa|ikan;gajah
Hiasan di atas topeng besar itu dari bulu apa?|merak|ayam;bebek
Siapa penari lincah bertopeng merah?|{Bujang Ganong}|{Semar};{Gathotkaca}
Penari berkuda dalam {reyog} disebut apa?|{jathil}|{dhalang};{sindhen}
Raja dalam cerita {reyog} adalah siapa?|{Klana Sewandana}|{Arjuna};{Petruk}
Lelaki kuat berbaju hitam dalam {reyog} disebut apa?|{warok}|{sindhen};{jathil}`;
// ---- Songs, wayang and sayings ----
const DOL=`Lagu {Menthok-Menthok} bercerita tentang hewan apa?|entok|kuda;ikan
Lagu {Jaranan} bercerita tentang apa?|kuda|bulan;padi
Lagu {Padhang Bulan} mengajak anak bermain kapan?|malam terang bulan|siang yang panas;pagi yang hujan
{Cublak-Cublak Suweng} adalah lagu untuk apa?|bermain tebak-tebakan|tidur siang;berbaris
Dalam {Cublak-Cublak Suweng}, benda kecil disembunyikan di mana?|di dalam genggaman tangan|di atas pohon;di dalam sungai
Lagu {Gundhul-Gundhul Pacul} berasal dari mana?|Jawa|Papua;Bali
{Pacul} dipakai untuk apa?|mencangkul tanah|memancing ikan;menjahit baju
{Tembang dolanan} adalah lagu untuk siapa?|anak-anak yang bermain|raja saja;tentara`;
const MAC=`{Macapat} adalah apa?|puisi Jawa yang ditembangkan|tarian perang;alat musik
{Guru gatra} adalah jumlah apa?|baris dalam satu bait|penyanyi;alat musik
{Guru wilangan} adalah jumlah apa?|suku kata dalam satu baris|bait dalam satu buku;baris
{Guru lagu} adalah apa?|bunyi vokal di akhir baris|nama penyanyi;nada tertinggi
{Pocung} punya berapa baris?|4|7;10
{Gambuh} punya berapa baris?|5|4;9
{Kinanthi} punya berapa baris?|6|4;10
{Mijil} punya berapa baris?|6|5;9
{Pangkur} punya berapa baris?|7|4;5
{Sinom} punya berapa baris?|9|6;7
{Dhandhanggula} punya berapa baris?|10|4;6
Tembang macapat mana yang sering berisi teka-teki?|{Pocung}|{Durma};{Megatruh}`;
const RID=`{Pitik walik saba kebon.} Apa jawabannya?|nanas|ayam;kelapa
{Duwe rambut ora duwe sirah.} Apa jawabannya?|jagung|pisang;semangka
{Sega sakepel dirubung tinggi.} Apa jawabannya?|salak|apel;jeruk
{Emboke wuda, anake tapihan.} Apa jawabannya?|bambu|kambing;ikan
{Yen cilik dadi kanca, yen gedhe dadi mungsuh.} Apa jawabannya?|api|adik;hujan
{Dudu watu dudu gunung, yen mlaku lembehan irung.} Apa jawabannya?|gajah|kuda;ular`;
const RIDT={'{Pitik walik saba kebon}':'Ayam berbulu terbalik di kebun. Itu nanas, karena daunnya mencuat.','{Duwe rambut ora duwe sirah}':'Punya rambut tetapi tidak punya kepala. Itu jagung.','{Sega sakepel dirubung tinggi}':'Nasi sekepal dikerumuni kutu. Itu salak.','{Yen cilik dadi kanca, yen gedhe dadi mungsuh}':'Kalau kecil jadi teman, kalau besar jadi musuh. Itu api.'};
const PAR=`{Wajik klethik, gula jawa.} Lanjutannya apa?|{Luwih becik sing prasaja.}|{Dadi murid kudu sregep.};{Dadi guru kudu sabar.}
{Ngasah arit nganti landhep.} Lanjutannya apa?|{Dadi murid kudu sregep.}|{Luwih becik sing prasaja.};{Ketemu pisan gawe gela.}
{Tawon madu ngisep sekar.} Lanjutannya apa?|{Dadi guru kudu sabar.}|{Dadi murid kudu sregep.};{Ketemu pisan gawe gela.}
{Suwe ora jamu, jamu godhong tela.} Lanjutannya apa?|{Suwe ora ketemu, ketemu pisan gawe gela.}|{Dadi murid kudu sregep.};{Luwih becik sing prasaja.}
{Parikan} mirip dengan apa?|pantun|cerita panjang;surat
Bagian pertama {parikan} disebut apa?|sampiran|isi;judul
Bagian kedua {parikan} berisi apa?|pesan atau isi|nama penyair;angka`;
const BAS=deck(`Alon-alon waton kelakon|Pelan-pelan asal tercapai
Rukun agawe santosa|Hidup rukun membuat kita kuat
Jer basuki mawa beya|Keberhasilan butuh usaha dan biaya
Becik ketitik ala ketara|Baik dan buruk akhirnya terlihat
Sepi ing pamrih, rame ing gawe|Rajin bekerja tanpa mengharap imbalan
Kacang ora ninggal lanjaran|Anak meniru sifat orang tuanya
Kebo nyusu gudel|Orang tua belajar dari yang muda
Tut wuri handayani|Dari belakang memberi dorongan`);
const PUN=`Siapa ayah para {punakawan}?|{Semar}|{Petruk};{Bagong}
Siapa yang tinggi dan berhidung panjang?|{Petruk}|{Semar};{Bagong}
{Punakawan} terdiri dari berapa tokoh?|4|2;7
Yang termasuk {punakawan} adalah siapa?|{Gareng}|{Arjuna};{Bima}
Orang yang memainkan wayang disebut apa?|{dhalang}|{sindhen};{petani}
Layar putih untuk wayang disebut apa?|{kelir}|{gong};{blangkon}
Musik yang mengiringi wayang adalah apa?|{gamelan}|{angklung};piano
Wayang kulit dibuat dari apa?|kulit hewan|kaca;kertas
Penyanyi perempuan dalam gamelan disebut apa?|{sindhen}|{dhalang};{kelir}
Lampu untuk wayang kulit disebut apa?|{blencong}|{kelir};{kendhang}`;
const PAN=`{Pandhawa} berjumlah berapa orang?|5|3;100
Siapa {Pandhawa} yang tertua?|{Yudhistira}|{Arjuna};{Sadewa}
Nama lain {Bima} adalah siapa?|{Werkudara}|{Janaka};{Puntadewa}
Nama lain {Yudhistira} adalah siapa?|{Puntadewa}|{Werkudara};{Janaka}
Nama lain {Arjuna} adalah siapa?|{Janaka}|{Werkudara};{Semar}
Siapa {Pandhawa} yang kembar?|{Nakula lan Sadewa}|{Bima lan Arjuna};{Yudhistira lan Bima}
Siapa yang terkenal pandai memanah?|{Arjuna}|{Bima};{Semar}
Siapa yang bertubuh besar dan punya kuku {Pancanaka}?|{Bima}|{Nakula};{Arjuna}
Siapa ayah {Gathotkaca}?|{Bima}|{Arjuna};{Sadewa}
{Gathotkaca} terkenal bisa apa?|terbang|menghilang;memasak
Musuh {Pandhawa} disebut apa?|{Kurawa}|{Punakawan};{Dhalang}`;
const note=(t,...l)=>()=>[{t:'teach',text:t,art:`<div class="lv">${l.map(x=>`<p>${jv(x)}</p>`).join('')}</div>`,say:l.map(jv)}];
// ---- The topics ----
export const sopan=maker('jws',[
[0,'Salam','Greetings',meet(HELLO)],
[0,'Terima kasih dan permisi','Thank you and excuse me',meet(NICE)],
[0,'Huruf a dibaca o','When a sounds like o',()=>{const s=some(O,6);return[{t:'teach',text:'Rahasia bahasa Jawa',art:`<div class="lv"><p>Huruf <b>a</b> di akhir kata sering dibaca seperti <b>o</b> pada kata <b>tolong</b>.</p><p>Tulis: <b>${J('sapa')}</b></p><p>Baca: <b>sopo</b></p></div>`,say:[`Huruf a di akhir kata sering dibaca seperti o. ${J('sapa')}. ${J('lima')}. ${J('sega')}.`]},cards(s.slice(0,3).map(([w,r,i])=>({a:J(w),i:`dibaca ${r}`}))),...s.map(([w,r,i])=>q(big(J(w))+ask('Bagaimana membacanya?'),'Bagaimana membacanya?',r,[w,r.replace(/o/g,'u')],{after:`${J(w)} = ${i}`}))]}],
[0,'Aku, kowe, kanca','Me, you, friends',words(WHO)],
[1,'Kata tanya','Question words',words(ASKW)],
[1,'Kapan salam ini dipakai?','Which greeting fits?',()=>[cards(HELLO.slice(0,4)),...mix(HELLO.slice(0,4)).map(w=>q(svg(P[w.p])+ask('Salam apa yang tepat?'),`${w.i}. Salam apa yang tepat?`,w.a,but(HELLO.slice(0,4),w,2).map(x=>x.a),{after:mean(w)})),...facts(REPLY.split('\n').slice(6).join('\n'),4)()]],
[1,'Pasangkan salamnya','Match the greetings',pairs(HELLO,NICE)],
[1,'Pasangkan kata orang dan tanya','Match people and questions',pairs(WHO,ASKW)],
[2,'Jawab dengan sopan','Answer politely',after(()=>[cards(NICE.slice(0,3)),cards(NICE.slice(3))],facts(REPLY))],
[2,'Baca semua kata sopan','Read all the polite words',reads(NICE,WHO,ASKW)],
[0,'Ayo kenalan','Let us meet',senses(KEN)],
[1,'Susun kalimat kenalan','Build an introduction',build(KEN)],
[1,'Kata tanya yang tepat','The right question word',after(()=>[cards(ASKW.slice(0,3)),cards(ASKW.slice(3))],facts(TANYA))]]);
export const badan=maker('jwb',[
[0,'Keluargaku','My family',meet(FAM)],
[0,'Anggota badan','Parts of the body',meet(BODY)],
[0,'Perasaan','Feelings',meet(FEEL)],
[0,'Kakak, adik, paman','Brothers, sisters, uncles',words(FAM2)],
[1,'Kepala sampai lutut','Head to knees',words(BODY2)],
[1,'Badan atau keluarga?','Body or family?',group('Ini badan atau keluarga?','Badan','Keluarga',[...BODY,...BODY2],[...FAM,...FAM2])],
[1,'Tangkap nama badan','Catch the body words',hit('grab','Tangkap kata tentang badan',[...BODY,...BODY2],[...FAM,...FEEL])],
[1,'Pasangkan artinya','Match the meanings',pairs(BODY,BODY2,FAM2)],
[2,'Baca kata keluarga dan badan','Read family and body words',reads(FAM2,BODY2,FEEL)],
[2,'Badan orang yang dihormati','The body, politely',polite(PB.slice(0,7),'i','krama inggil')],
[1,'Siapa pakdhe dan bulik?','Who is who in the family?',after(note('Keluarga besar','{Pakdhe} dan {budhe} adalah kakak ayah atau ibu.','{Paklik} dan {bulik} adalah adik ayah atau ibu.','{Simbah kakung} dan {simbah putri} adalah kakek dan nenek.','{Kangmas} adalah kakak laki-laki.'),facts(KAD))]]);
export const wilangan=maker('jww',[
[0,'Siji sampai lima','One to five',()=>[cards(NUM.slice(0,3)),...NUM.slice(0,3).map(w=>numq(w,NUM.slice(0,5))),cards(NUM.slice(3,5)),...NUM.slice(3,5).map(w=>numq(w,NUM.slice(0,5))),...some(NUM.slice(0,5),3).map(w=>numq(w,NUM.slice(0,5)))]],
[0,'Enem sampai sepuluh','Six to ten',nums(NUM.slice(4,10))],
[0,'Hitung bendanya','Count the things',()=>[cards(NUM.slice(0,5)),cards(NUM.slice(5,10)),...count()]],
[0,'Warna','Colors',meet(COL)],
[0,'Warnanya apa?','What color is it?',()=>[cards(COL.slice(0,3)),cards(COL.slice(3)),...PAINT()]],
[1,'Urutkan angkanya','Put the numbers in order',row('Angka terkecil di bawah','Susun dari angka yang paling kecil.',NUM.slice(0,10),4)],
[1,'Tambah','Plus',sum('+',10)],
[1,'Sewelas sampai sangalas','Eleven to nineteen',nums(NUM.slice(10))],
[1,'Pasangkan warna','Match the colors',pairs(COL,NUM.slice(0,10))],
[2,'Kurang','Minus',sum('−',19)],
[2,'Selawe, seket, satus','Bigger numbers',nums(TENS)],
[2,'Angka krama','Polite numbers',nums(KNUM.filter(w=>![6,7,8,9].includes(w.n)))]]);
export const kewan=maker('jwk',[
[0,'Hewan di sekitar','Animals nearby',meet(ANI)],
[0,'Hewan liar','Wild animals',meet(WILD)],
[0,'Makanan dan minuman','Food and drink',meet(EAT)],
[1,'Hewan atau makanan?','Animal or food?',group('Ini hewan atau makanan?','Hewan','Makanan',[...ANI.filter(w=>!/ayam|ikan|itik/.test(w.i)),...WILD],EAT)],
[1,'Nama anak hewan','Baby animals',words(YOUNG)],
[1,'Rasa','Tastes',words(TASTE)],
[1,'Tangkap hewannya','Catch the animals',hit('grab','Tangkap nama hewan',[...ANI,...WILD],EAT)],
[1,'Pasangkan artinya','Match the meanings',pairs(ANI,WILD,EAT)],
[2,'Pasangkan anak hewan','Match the baby animals',pairs(YOUNG)],
[2,'Baca kata hewan dan makanan','Read animal and food words',reads(YOUNG,EAT,WILD,TASTE)]]);
export const omah=maker('jwo',[
[0,'Di rumah','At home',meet(HOME)],
[0,'Barang-barangku','My things',meet(THING)],
[0,'Langit dan alam','Sky and nature',meet(SKY)],
[0,'Kiri, kanan, atas, bawah','Left, right, up, down',words(SIDE)],
[1,'Lor, kidul, wetan, kulon','North, south, east, west',ways],
[1,'Pagi, siang, malam','Morning, noon, night',words(TIME)],
[1,'Rumah atau alam?','Home or nature?',group('Ini benda di rumah atau di alam?','Di rumah','Di alam',HOME,SKY)],
[1,'Pasangkan artinya','Match the meanings',pairs(HOME,THING,SKY,SIDE)],
[2,'Urutkan nama hari','Put the days in order',after(()=>[cards(DAY.slice(0,4)),cards(DAY.slice(4))],row('Hari yang lebih dulu di bawah','Susun nama hari. Mulai dari yang lebih dulu.',DAY,4))],
[2,'Hari pasaran','The five market days',after(note('Hari pasaran Jawa','Ada lima hari pasaran.','{Legi, Pahing, Pon, Wage, Kliwon.}','Setelah {Kliwon} kembali ke {Legi}.'),()=>[...PAS.slice(0,4).map((w,i)=>q(big(w.a)+ask('Setelah ini hari pasaran apa?'),`Setelah ${w.a}, hari pasaran apa?`,PAS[i+1].a,some(PAS.filter((_,j)=>j!==i&&j!==i+1),2).map(x=>x.a),{after:`${w.a}, ${PAS[i+1].a}`})),q(ask('Ada berapa hari pasaran?'),'Ada berapa hari pasaran?','5',['7','12']),...row('Mulai dari yang lebih dulu, dari bawah','Susun hari pasaran. Mulai dari yang lebih dulu.',PAS,4)().slice(0,1)])]]);
export const lakon=maker('jwl',[
[0,'Kegiatanku','What I do',meet(DO)],
[0,'Belajar dan bermain','Learn and play',meet(DO2)],
[0,'Lawan kata','Opposites',against],
[1,'Kalimat pendek','Short sentences',senses(S1)],
[1,'Kegiatan atau sifat?','Doing or describing?',group('Ini kegiatan atau sifat?','Kegiatan','Sifat',[...DO,...DO2],ADJ)],
[1,'Susun kalimat','Build the sentence',build(S1)],
[1,'Pasangkan artinya','Match the meanings',pairs(DO,DO2,ADJ)],
[2,'Cerita pendek','Short stories',story],
[2,'Baca kata sifat','Read describing words',words(ADJ)],
[0,'Lagi apa?','What are they doing?',doing],
[0,'Susun hurufnya','Put the letters in order',rakit(`buku|buku|book
turu|tidur|sleep
omah|rumah|house
sapu|sapu|broom
roti|roti|bread
klambi|baju|shirt
iwak|ikan|fish`)],
[1,'Susun kata kegiatan','Build the action words',rakit(`mlaku|berjalan|walk
mangan|makan|eatA
nembang|bernyanyi|singer
dolanan|bermain|ball
ngombe|minum|drinkcup
layangan|layang-layang|kite`)]]);
export const unggah=maker('jwu',[
[0,'Tiga tingkat bahasa','Three levels of speech',()=>[levels(),...facts(`Kita berbicara dengan teman sebaya. Pakai apa?|{ngoko}|{krama inggil};bahasa isyarat
Kita berbicara dengan nenek. Pakai apa?|{krama}|{ngoko};berteriak
Kita berbicara dengan Ibu guru. Pakai apa?|{krama}|{ngoko};bahasa bayi
Kita bertemu orang yang belum dikenal. Pakai apa?|{krama}|{ngoko};diam saja
Mengapa kita memakai {krama}?|untuk menghormati|supaya cepat;supaya lucu
Kita bermain dengan adik. Pakai apa?|{ngoko}|{krama inggil};bahasa isyarat`,6)()]],
[0,'Kata krama yang mudah','Easy polite words',polite(PW.slice(0,8),'k','krama')],
[0,'Makan, tidur, mandi','Eat, sleep, wash',polite(POL.slice(0,6),'i','krama inggil')],
[1,'Kata krama lainnya','More polite words',polite(PW.slice(8),'k','krama')],
[1,'Kegiatan orang tua','What elders do',polite(POL.slice(5),'i','krama inggil')],
[1,'Pasangkan ngoko dan krama','Match casual and polite',()=>[0,1].map(()=>{const l=some(PW,4).map(w=>[w.n,w.k]);return{t:'join',L:'id:',pairs:l,left:mix(l.map(x=>x[0])),right:mix(l.map(x=>x[1]))}})],
[1,'Ngoko atau krama?','Casual or polite?',()=>[0,1].map(()=>{const s=some(PW,8),r='Ini kata ngoko atau krama?';return{t:'sort',L:'id:',d:1,bins:['Ngoko','Krama'],rule:r,say:jv('Ini kata {ngoko} atau {krama}?'),miss:'Ngoko',items:s.map((w,i)=>i%2?[w.k,1]:[w.n,0])}})],
[1,'Kalimat sopan','Polite sentences',senses(S2)],
[2,'Untuk siapa?','Who is it about?',suit],
[2,'Susun kalimat sopan','Build polite sentences',build(S2)]]);
export const carakan=maker('jwa',[
[0,'Ha na ca ra ka','Ha na ca ra ka',abc(0,5)],
[0,'Da ta sa wa la','Da ta sa wa la',abc(5,10)],
[0,'Pa dha ja ya nya','Pa dha ja ya nya',abc(10,15)],
[0,'Ma ga ba tha nga','Ma ga ba tha nga',abc(15,20)],
[0,'Sepuluh aksara pertama','The first ten letters',abc(0,10)],
[1,'Sepuluh aksara berikutnya','The next ten letters',abc(10,20)],
[1,'Baca dua aksara','Read two letters',arw(PLAIN)],
[1,'Sandhangan vokal','Vowel signs',sign(SAND.slice(0,5))],
[1,'Angka Jawa','Javanese digits',digits],
[2,'Baca kata dengan sandhangan','Read words with vowel signs',arw(VOW)],
[2,'Sandhangan penutup','Closing signs',sign(SAND.slice(5))],
[2,'Kata dengan huruf mati','Words that end in a consonant',arw(SHUT)],
[2,'Pasangan','Stacked letters',after(()=>[{t:'teach',text:'Pasangan',art:`<div class="lv"><p>${akb(a('lam pu'))}</p><p><b>${J('Pasangan')}</b> membuat aksara di depannya menjadi huruf mati.</p><p>${J('lam')} + ${J('pu')} = ${J('lampu')}</p></div>`,say:[jv('{Pasangan} membuat aksara di depannya menjadi huruf mati. {lampu}.')]}],arw(PSG))]]);
export const budaya=maker('jwt',[
[0,'Tembang dolanan','Children’s songs',after(note('Tembang dolanan','{Tembang dolanan} adalah lagu untuk anak-anak yang bermain.','{Menthok-Menthok} tentang entok. {Jaranan} tentang kuda.','{Padhang Bulan}: bermain di malam terang bulan.','{Cublak-Cublak Suweng}: menebak benda kecil di dalam genggaman.','{Pacul} adalah cangkul.'),facts(DOL))],
[0,'Wayang dan punakawan','Wayang and its clowns',after(()=>[...note('Pertunjukan wayang','{Dhalang} memainkan wayang.','{Kelir} adalah layar putihnya. {Blencong} adalah lampunya.','{Gamelan} adalah musiknya. {Sindhen} adalah penyanyinya.','Wayang kulit dibuat dari kulit hewan.')(),...note('Empat punakawan','{Semar} adalah ayah.','{Gareng, Petruk, Bagong} adalah anaknya.','{Petruk} tinggi dan berhidung panjang.')()],facts(PUN))],
[1,'Pandhawa lima','The five Pandhawa',after(()=>[...note('Lima bersaudara Pandhawa','{Yudhistira} yang tertua. Nama lainnya {Puntadewa}.','{Bima} besar dan kuat, berkuku {Pancanaka}. Nama lainnya {Werkudara}.','{Arjuna} pandai memanah. Nama lainnya {Janaka}.','{Nakula lan Sadewa} kembar.')(),...note('Tokoh lain','{Gathotkaca} adalah anak {Bima}. Ia bisa terbang.','Musuh {Pandhawa} disebut {Kurawa}.')()],facts(PAN))],
[1,'Cangkriman, teka-teki Jawa','Javanese riddles',after(()=>some(Object.entries(RIDT),3).map(([k,v])=>({t:'teach',text:'Teka-teki',art:`${big(jv(k))}${text(v)}`,say:[jv(k)+'. '+v]})),facts(RID,6))],
[1,'Pepatah Jawa','Javanese sayings',()=>{const s=some(BAS,5);return[0,3].flatMap(i=>[...s.slice(i,i+3).map(x=>({t:'teach',text:x.i,art:big(x.a),say:[`${x.a}. ${x.i}`]})),...mix(s.slice(i,i+3)).map(x=>q(big(x.a)+ask('Apa artinya?'),`${x.a}. Apa artinya?`,x.i,but(BAS,x,2).map(y=>y.i),{after:mean(x)}))])}],
[1,'Urutan Pandhawa','The Pandhawa in order',after(note('Dari yang tertua','{Yudhistira, Bima, Arjuna, Nakula, Sadewa.}'),()=>row('Yang tertua di bawah','Susun Pandhawa. Mulai dari yang tertua.','Yudhistira Bima Arjuna Nakula Sadewa'.split(' ').map(x=>({a:J(x)})),4)())],
[2,'Parikan, pantun Jawa','Javanese rhymes',after(()=>[...note('Parikan','{Parikan} mirip pantun.','Bagian pertama adalah sampiran. Bagian kedua adalah isi.')(),...some([['Wajik klethik, gula jawa.','Luwih becik sing prasaja.','Lebih baik hidup sederhana.'],['Ngasah arit nganti landhep.','Dadi murid kudu sregep.','Menjadi murid harus rajin.'],['Tawon madu ngisep sekar.','Dadi guru kudu sabar.','Menjadi guru harus sabar.'],['Suwe ora jamu, jamu godhong tela.','Suwe ora ketemu, ketemu pisan gawe gela.','Lama tidak bertemu, sekali bertemu malah kecewa.']],4).map(([x,y,z])=>({t:'teach',text:'Parikan',art:big(J(x))+big(J(y))+text(z),say:[J(x),J(y),'id:'+z]}))],facts(PAR,6))],
[0,'Dolanan tradisional','Traditional games',after(()=>[...note('Dolanan','{Egrang}: berjalan dengan tongkat bambu.','{Dhakon}: papan berlubang dan biji.','{Bakiak}: sandal kayu panjang untuk beberapa anak.')(),...note('Dolanan','{Engklek}: melompat di kotak-kotak di tanah.','{Bentengan}: dua kelompok menjaga benteng.','{Dhelikan}: petak umpet.','{Rukun}: tidak bertengkar.')()],facts(GAME))],
[1,'Reyog Ponorogo','Reyog from Ponorogo',after(()=>[...note('Reyog Ponorogo','{Reyog} berasal dari Ponorogo, Jawa Timur.','Topeng besarnya berkepala harimau atau singa, dengan bulu merak.')(),...note('Penari reyog','{Bujang Ganong}: lincah dan bertopeng merah.','{Jathil}: penari berkuda.','{Warok}: lelaki kuat berbaju hitam.','{Klana Sewandana}: sang raja.')()],facts(REY))],
[2,'Tembang macapat','Macapat songs',after(()=>[...note('Tembang macapat','{Macapat} adalah puisi Jawa yang ditembangkan.','{Guru gatra}: jumlah baris dalam satu bait.','{Guru wilangan}: jumlah suku kata dalam satu baris.','{Guru lagu}: bunyi vokal di akhir baris.')(),...note('Jumlah barisnya','{Pocung} 4, {Gambuh} 5.','{Kinanthi} 6, {Mijil} 6.','{Pangkur} 7, {Sinom} 9.','{Dhandhanggula} 10.','{Pocung} sering berisi teka-teki.')()],facts(MAC,8))]]);
