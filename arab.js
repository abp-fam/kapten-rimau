// Bahasa Arab for beginners, explained in Indonesian. Themes follow Bahasa Arab for the madrasah (MI): introductions, family, home, school, food, animals, body, jobs.
// Words are written as text: arabic|how it sounds|indonesian|picture. Arabic inside any text is spoken by the Arabic voice (see play in sound.js).
// Add skills at the END of a topic, because k is made from the place in the list.
import{P,svg,ear}from'./art.js';
import{mix}from'./quiz.js';
import{R,some,any,cap,text,ask,q,uniq,maker}from'./civic.js';
// MEAN keeps what every Arabic word and sentence means, for the boards.
export const MEAN=new Map;const keep=w=>(MEAN.set(w.a.replace(/;/g,''),w.i),w);
const deck=s=>s.trim().split('\n').map(x=>{const[a,l,i,p]=x.split('|');return keep({a,l,i,p})});
const but=(l,x,n)=>some(l.filter(y=>y!==x),n),big=(x,d='rtl')=>`<b class="arw" dir="${d}">${x}</b>`,lat=x=>`<small class="lat">${x}</small>`,mean=w=>`${w.a} = ${w.i}`;
const EAR=`<span class="earp">${ear}</span>`;
// A lesson card with up to four words. Every word can be tapped.
const wcard=l=>({t:'teach',quiet:1,text:'Lihat dan dengar. Ketuk untuk mendengar lagi.',art:`<div class="wgrid arg">${l.map(w=>`<button type="button" class="wcard" data-say="${w.a}">${w.p?svg(P[w.p]):''}${big(w.a)}${lat(w.l)}<span>${w.i}</span></button>`).join('')}</div>`,say:l.map(w=>`${w.a}. ${w.i}`)});
// Learn a few, use those, learn a few more, then all together.
const steps=(l,n,f,last)=>{const out=[],s=some(l,Math.min(l.length,n*2));for(let i=0;i<s.length;i+=n){const p=s.slice(i,i+n);out.push(wcard(p),...mix(p).map(w=>f(w,s)))}return[...out,...mix(some(s,last??3)).map(w=>f(w,s,1))]};
const show=(w,l)=>q(svg(P[w.p])+ask('Apa bahasa Arabnya?'),`Apa bahasa Arabnya ${w.i}?`,w.a,but(l,w,2).map(x=>x.a),{after:mean(w)});
const find=(w,l)=>q(big(w.a)+lat(w.l)+ask('Mana gambarnya?'),`${w.a}. Mana gambarnya?`,svg(P[w.p]),but(l,w,3).map(x=>svg(P[x.p])),{after:mean(w)});
const read=(w,l)=>q(big(w.a)+ask('Apa artinya?'),`${w.a}. Apa artinya?`,w.i,but(l,w,2).map(x=>x.i),{after:mean(w)});
const hear=(w,l)=>q(EAR+lat(w.l)+ask('Mana tulisannya?'),`${w.a}. Mana tulisannya?`,w.a,but(l,w,2).map(x=>x.a),{after:mean(w)});
const write=(w,l)=>q(text(cap(w.i))+ask('Apa bahasa Arabnya?'),`Apa bahasa Arabnya ${w.i}?`,w.a,but(l,w,2).map(x=>x.a),{after:mean(w)});
const meet=l=>()=>steps(l,3,(w,s,x)=>(x||Math.random()<.5?find:show)(w,s));
const reads=(...ls)=>()=>{const l=some(ls.flat(),6);return steps(l,3,(w,s,x)=>(x?write:any([read,read,hear]))(w,s),3)};
const pairs=(...ls)=>()=>[0,1].map(()=>{const l=some(ls.flat(),4).map(w=>[w.a,w.i]);return{t:'join',L:'id:',pairs:l,left:mix(l.map(x=>x[0])),right:mix(l.map(x=>x[1]))}});
const hit=(t,rule,yes,no)=>()=>[0,1].map(d=>({t,L:'id:',d,need:5,rule,say:rule,yes:yes.map(w=>w.a),no:no.map(w=>w.a)}));
const group=(rule,a,b,A,B)=>()=>[0,1].map(()=>({t:'sort',L:'id:',d:1,bins:[a,b],rule,say:rule,miss:a,items:mix([...some(A,4).map(w=>[w.a,0]),...some(B,4).map(w=>[w.a,1])])}));
// Sentences: parts joined by ; then the meaning and a picture.
const lines=s=>s.trim().split('\n').map(x=>{const[a,i,p]=x.split('|');return keep({w:a.split(';'),a:a.replace(/;/g,' '),i,p})});
const build=l=>()=>some(l,3).map(x=>({t:'phrase',L:'id:',rtl:1,p:x.p,rule:x.i,say:`${x.i}. ${x.a}`,after:x.a,miss:x.a,seq:x.w,keys:mix(x.w)}));
const senses=l=>()=>{const s=some(l,6);return[0,3].flatMap(i=>[...s.slice(i,i+3).map(x=>({t:'teach',text:x.i,art:(x.p?svg(P[x.p]):'')+big(x.a),say:[`${x.a}. ${x.i}`]})),...mix(s.slice(i,i+3)).map(x=>q(big(x.a)+ask('Apa artinya?'),`${x.a}. Apa artinya?`,x.i,but(l,x,2).map(y=>y.i),{after:`${x.a} = ${x.i}`}))])};
const facts=s=>{const l=s.trim().split('\n').map(x=>x.split('|'));return()=>some(l,6).map(([t,a_,a,w])=>q((t?big(t):'')+ask(a_),`${t?t+' ':''}${a_}`,a,w.split(';'),{fact:1}))};
// ---- Letters ----
const ABC='ا alif أَلِفْ,ب ba بَاءْ,ت ta تَاءْ,ث tsa ثَاءْ,ج jim جِيمْ,ح ḥa حَاءْ,خ kha خَاءْ,د dal دَالْ,ذ dzal ذَالْ,ر ra رَاءْ,ز zai زَايْ,س sin سِينْ,ش syin شِينْ,ص shad صَادْ,ض dhad ضَادْ,ط tha طَاءْ,ظ zha ظَاءْ,ع ‘ain عَيْنْ,غ ghain غَيْنْ,ف fa فَاءْ,ق qaf قَافْ,ك kaf كَافْ,ل lam لَامْ,م mim مِيمْ,ن nun نُونْ,و wau وَاوْ,ه ha هَاءْ,ي ya يَاءْ'.split(',').map(x=>{const[c,l,s]=x.split(' ');return{c,l,s}});
const L=s=>[...s].map(c=>ABC.find(x=>x.c===c));
const lcard=l=>({t:'teach',quiet:1,text:'Lihat hurufnya dan dengar namanya. Ketuk untuk mendengar lagi.',art:`<div class="wgrid arg">${l.map(x=>`<button type="button" class="wcard" data-say="${x.s}">${big(x.c)}<span>${x.l}</span></button>`).join('')}</div>`,say:l.map(x=>x.s)});
const which=(x,l)=>q(EAR+text(`Huruf <b>${x.l}</b>`)+ask('Mana hurufnya?'),`${x.s}. Mana hurufnya?`,x.c,but(l,x,3).map(y=>y.c),{after:`${x.s} = ${x.l}`});
const name=(x,l)=>q(big(x.c)+ask('Apa nama huruf ini?'),'Apa nama huruf ini?',x.l,but(l,x,2).map(y=>y.l),{after:`${x.s} = ${x.l}`});
const letters=s=>()=>{const l=L(s),out=[];for(let i=0;i<l.length;i+=4){const p=l.slice(i,i+4);out.push(lcard(p),...mix(p).map((x,j)=>(j%2?name:which)(x,l)))}return[...out,...some(l,3).map(x=>name(x,l))]};
const NEXT='بتثنيسشصضطظعغفقكلمهجحخ',form=(c,i)=>[c+'ـ','ـ'+c+'ـ','ـ'+c][i],PLACE=['di awal','di tengah','di akhir'];
const dots='ب satu titik di bawah;ت dua titik di atas;ث tiga titik di atas;ج satu titik di tengah;خ satu titik di atas;ن satu titik di atas;ي dua titik di bawah;ش tiga titik di atas;ق dua titik di atas;ف satu titik di atas'.split(';').map(x=>[x[0],x.slice(2)]);
const JOIN='بَيْتٌ بَابٌ كِتَابٌ قَلَمٌ شَمْسٌ قَمَرٌ جَبَلٌ أَسَدٌ مَوْزٌ عِنَبٌ سَمَكٌ يَدٌ وَلَدٌ بِنْتٌ فِيلٌ'.split(' ').map(w=>({w,bare:w.replace(/[\u064b-\u0652]/g,'')}));
export const huruf=maker('arh',[
[0,'Alif sampai tsa, jim, ha, kha','Letters 1 to 7',letters('ابتثجحخ')],
[0,'Dal sampai syin','Letters 8 to 13',letters('دذرزسش')],
[0,'Shad sampai ghain','Letters 14 to 19',letters('صضطظعغ')],
[0,'Fa sampai ya','Letters 20 to 28',letters('فقكلمنوهي')],
[0,'Hitung titiknya','Count the dots',()=>[{t:'teach',text:'Banyak huruf bentuknya sama. Titiknya yang berbeda.',art:`<div class="wgrid arg">${L('بتثن').map(x=>`<button type="button" class="wcard" data-say="${x.s}">${big(x.c)}<span>${x.l}</span></button>`).join('')}</div>`},...some(dots,8).map(([c,d])=>{const x=L(c)[0];return q(big(c)+ask('Di mana titiknya?'),'Di mana titiknya?',d,some([...new Set(dots.map(y=>y[1]))].filter(y=>y!==d),2),{after:`${x.s} = ${x.l}, ${d}`})})]],
[1,'Huruf yang mirip','Letters that look alike',()=>{const g=some(['بتثن','جحخ','دذ','رز','سش','صض','طظ','عغ','فق'],4);return g.flatMap(s=>{const l=L(s),o=l.length>2?l:[...l,...some(ABC.filter(x=>!l.includes(x)),1)];return[lcard(l),...some(l,2).map(x=>which(x,o))]})}],
[1,'Urutan huruf','The order of the letters',()=>[{t:'teach',quiet:1,text:'Ini urutan huruf Arab, dari kanan ke kiri.',art:`<div class="abjad" dir="rtl">${ABC.map(x=>`<button type="button" class="ltag" data-say="${x.s}">${x.c}</button>`).join('')}</div>`,say:['Ini urutan huruf Arab, dari kanan ke kiri.']},...uniq(8,()=>{const i=R(0,24),s=ABC.slice(i,i+3),a=ABC[i+3];return q(`<p class="read" dir="rtl">${big(s.map(x=>x.c).join(' ')+' …')}</p>`+ask('Huruf apa yang berikutnya?'),`${s.map(x=>x.s).join('. ')}. Huruf apa yang berikutnya?`,a.c,some(ABC.filter(x=>x!==a&&!s.includes(x)),3).map(x=>x.c),{after:`${a.s} = ${a.l}`})})]],
[1,'Bentuk huruf dalam kata','Shapes inside a word',()=>{const l=some([...NEXT],4).map(c=>L(c)[0]);return[...l.slice(0,2).map(x=>({t:'teach',text:`Huruf ${x.l} berubah bentuk saat disambung.`,art:`<div class="wgrid arg">${[2,1,0].map(i=>`<div class="wcard">${big(form(x.c,i))}<span>${PLACE[i]}</span></div>`).join('')}</div>`,say:[`Huruf ${x.s} berubah bentuk saat disambung.`]})),...uniq(8,()=>{const x=any(L(NEXT)),i=R(0,2);return q(big(form(x.c,i))+ask('Ini huruf apa?'),'Ini huruf apa?',x.c,some(L(NEXT).filter(y=>y!==x),3).map(y=>y.c),{after:`${x.s} = ${x.l}, ${PLACE[i]}`})})]}],
[2,'Sambung hurufnya','Join the letters',()=>[{t:'teach',text:'Huruf Arab ditulis bersambung, dari kanan ke kiri.',art:`<div dir="rtl">${big('ب + ي + ت')}</div>${big('بيت')}`,say:['Huruf Arab ditulis bersambung, dari kanan ke kiri. بَيْتٌ']},...some(JOIN,8).map(x=>q(`<div dir="rtl">${big([...x.bare].join(' + '))}</div>`+ask('Kalau disambung menjadi …'),'Kalau disambung menjadi apa?',x.bare,but(JOIN,x,2).map(y=>y.bare),{after:x.w}))]],
[2,'Tidak mau disambung','Letters that do not join',()=>[{t:'teach',text:'Enam huruf ini tidak menyambung ke huruf sesudahnya.',art:`<div class="wgrid arg">${L('ادذرزو').map(x=>`<button type="button" class="wcard" data-say="${x.s}">${big(x.c)}<span>${x.l}</span></button>`).join('')}</div>`},{t:'sort',L:'id:',d:1,bins:['Menyambung','Tidak menyambung'],rule:'Apakah huruf ini menyambung ke huruf sesudahnya?',say:'Apakah huruf ini menyambung ke huruf sesudahnya?',miss:'Huruf sambung',items:mix([...some([...'بتجسعفكلمن'],5).map(c=>[c,0]),...some([...'ادذرزو'],5).map(c=>[c,1])])},{t:'whack',L:'id:',d:1,need:5,rule:'Pukul huruf yang tidak menyambung ke huruf sesudahnya',say:'Pukul huruf yang tidak menyambung ke huruf sesudahnya',yes:[...'ادذرزو'],no:[...'بتجسعفكلمن']}]]]);
// ---- Vowel signs and reading ----
const C='ب b,ت t,ج j,د d,ر r,ز z,س s,ف f,ك k,ل l,م m,ن n'.split(',').map(x=>x.split(' ')),A='\u064e',I='\u0650',U='\u064f';
const SHORT=[[A,'a'],[I,'i'],[U,'u']],LONG=[[A+'ا','aa'],[I+'ي','ii'],[U+'و','uu']],TAN=[['\u064b','an'],['\u064d','in'],['\u064c','un']];
const sylls=(...ks)=>()=>{const cs=some(C,2),all=ks.flat(),cd=cs.map(([c,l])=>({t:'teach',quiet:1,text:'Tandanya memberi bunyi vokal. Ketuk untuk mendengar.',art:`<div class="wgrid arg">${all.map(([m,v])=>`<button type="button" class="wcard" data-say="${c+m}">${big(c+m)}<span>${l+v}</span></button>`).join('')}</div>`,say:all.map(([m])=>c+m)}));
return[...cd,...uniq(8,()=>{const[c,l]=Math.random()<.6?any(cs):any(C),[m,v]=any(all),o=some(all.filter(x=>x[1]!==v),2);return Math.random()<.5?q(big(c+m)+ask('Bagaimana bacanya?'),'Bagaimana bacanya?',l+v,o.map(x=>l+x[1]),{after:`${c+m} = ${l+v}`}):q(EAR+text(`<b>${l+v}</b>`)+ask('Mana tulisannya?'),`${c+m}. Mana tulisannya?`,c+m,o.map(x=>c+x[0]),{after:`${c+m} = ${l+v}`})})]};
const SOUND=deck(`بَابٌ|baabun|pintu
بَيْتٌ|baitun|rumah
كِتَابٌ|kitaabun|buku
قَلَمٌ|qalamun|pena
قَمَرٌ|qamarun|bulan
جَبَلٌ|jabalun|gunung
مَوْزٌ|mauzun|pisang
فِيلٌ|fiilun|gajah
سَمَكٌ|samakun|ikan
أَسَدٌ|asadun|singa
بِنْتٌ|bintun|anak perempuan
وَلَدٌ|waladun|anak laki-laki`),DOUBLE=deck(`أُمٌّ|ummun|ibu
جَدٌّ|jaddun|kakek
قِطَّةٌ|qiththatun|kucing
تُفَّاحٌ|tuffaahun|apel
سَيَّارَةٌ|sayyaaratun|mobil
دَرَّاجَةٌ|darraajatun|sepeda
حَمَّامٌ|hammaamun|kamar mandi
مُدَرِّسٌ|mudarrisun|guru`);
const say=l=>()=>steps(l,3,w=>Math.random()<.5?q(big(w.a)+ask('Bagaimana bacanya?'),'Bagaimana bacanya?',w.l,but(l,w,2).map(x=>x.l),{after:mean(w)}):hear(w,l),2);
const PART=deck(`بَا;بٌ|baabun|pintu
كِ;تَا;بٌ|kitaabun|buku
قَ;لَ;مٌ|qalamun|pena
قَ;مَ;رٌ|qamarun|bulan
جَ;بَ;لٌ|jabalun|gunung
سَ;مَ;كٌ|samakun|ikan
أَ;سَ;دٌ|asadun|singa
وَ;لَ;دٌ|waladun|anak laki-laki
عِ;نَ;بٌ|‘inabun|anggur`).filter(x=>x.a.split(';').length>2).map(x=>({w:x.a.split(';'),a:x.a.replace(/;/g,''),l:x.l,i:x.i}));
export const harakat=maker('arb',[
[0,'Tanda a dan i','The signs for a and i',sylls(SHORT.slice(0,2),[SHORT[2]])],
[0,'Baca a, i, u','Read a, i, u',sylls(SHORT)],
[0,'Bunyi panjang','Long sounds',sylls(LONG)],
[1,'Pendek atau panjang?','Short or long?',sylls(SHORT,LONG)],
[1,'Tanwin: an, in, un','Tanwin: an, in, un',sylls(TAN)],
[1,'Baca kata pendek','Read short words',say(SOUND)],
[1,'Susun bunyinya','Build the word',()=>some(PART,3).map(x=>({t:'phrase',L:'id:',rtl:1,near:1,rule:`${cap(x.i)}: ${x.l}`,say:`Susun kata ${x.a}`,after:x.a,miss:x.a,seq:x.w,keys:mix(x.w)}))],
[2,'Tanda dobel (syaddah)','The doubling sign',()=>[{t:'teach',text:'Tanda ّ artinya huruf itu dibaca dobel.',art:big('أُمٌّ')+lat('um-mun'),say:['Tanda ini artinya huruf itu dibaca dobel. أُمٌّ']},...say(DOUBLE)()]],
[2,'Huruf mati (sukun)','The sign for no vowel',()=>[{t:'teach',text:'Tanda ْ artinya huruf itu tidak punya vokal.',art:big('بِنْتٌ')+lat('bin-tun'),say:['Tanda ini artinya huruf itu tidak punya vokal. بِنْتٌ']},...uniq(8,()=>{const[c,l]=any(C),[e,m]=any(C.filter(x=>x[0]!==c)),[s,v]=any(SHORT),t=c+s+e+'\u0652';return q(big(t)+ask('Bagaimana bacanya?'),'Bagaimana bacanya?',l+v+m,SHORT.filter(x=>x[0]!==s).map(x=>l+x[1]+m),{after:`${t} = ${l+v+m}`})})]],
[2,'Baca kata panjang','Read longer words',()=>{const l=deck(`مَدْرَسَةٌ|madrasatun|sekolah
مِفْتَاحٌ|miftaahun|kunci
مِسْطَرَةٌ|mistharatun|penggaris
مَسْجِدٌ|masjidun|masjid
حَقِيبَةٌ|haqiibatun|tas
مُسْلِمٌ|muslimun|muslim
بُرْتُقَالٌ|burtuqaalun|jeruk
طَائِرَةٌ|thaa’iratun|pesawat
مِصْبَاحٌ|mishbaahun|lampu`);return say(l)()}]]);
// ---- Greetings and introductions ----
const HELLO=deck(`السَّلَامُ عَلَيْكُمْ|assalaamu ‘alaikum|semoga keselamatan untukmu
صَبَاحُ الْخَيْرِ|shabaahul khair|selamat pagi
مَسَاءُ الْخَيْرِ|masaa’ul khair|selamat sore
أَهْلًا وَسَهْلًا|ahlan wa sahlan|selamat datang
شُكْرًا|syukran|terima kasih
عَفْوًا|‘afwan|sama-sama
مَعَ السَّلَامَةِ|ma‘as salaamah|selamat jalan
إِلَى اللِّقَاءِ|ilal liqaa’|sampai jumpa`),WHO=deck(`أَنَا|anaa|saya
أَنْتَ|anta|kamu (laki-laki)
أَنْتِ|anti|kamu (perempuan)
هُوَ|huwa|dia (laki-laki)
هِيَ|hiya|dia (perempuan)
نَحْنُ|nahnu|kami
هُمْ|hum|mereka`),ASKW=deck(`مَا|maa|apa
مَنْ|man|siapa
أَيْنَ|aina|di mana
كَيْفَ|kaifa|bagaimana
كَمْ|kam|berapa
مَتَى|mataa|kapan`);
const REPLY=`السَّلَامُ عَلَيْكُمْ|Apa jawabannya?|وَعَلَيْكُمُ السَّلَامُ|صَبَاحُ النُّورِ;عَفْوًا
صَبَاحُ الْخَيْرِ|Apa jawabannya?|صَبَاحُ النُّورِ|مَسَاءُ النُّورِ;عَفْوًا
مَسَاءُ الْخَيْرِ|Apa jawabannya?|مَسَاءُ النُّورِ|صَبَاحُ النُّورِ;شُكْرًا
شُكْرًا|Apa jawabannya?|عَفْوًا|صَبَاحُ النُّورِ;مَعَ السَّلَامَةِ
كَيْفَ حَالُكَ؟|Kabarmu ditanya. Apa jawabannya?|أَنَا بِخَيْرٍ|اِسْمِي أَحْمَدُ;عَفْوًا
مَا اسْمُكَ؟|Namamu ditanya. Apa jawabannya?|اِسْمِي أَحْمَدُ|أَنَا بِخَيْرٍ;صَبَاحُ النُّورِ`,REPLY2=`مِنْ أَيْنَ أَنْتَ؟|Kamu ditanya berasal dari mana. Apa jawabannya?|أَنَا مِنْ إِنْدُونِيسِيَا|أَنَا بِخَيْرٍ;هٰذَا كِتَابٌ
مَنْ هٰذَا؟|Siapa ini? Apa jawabannya?|هٰذَا أَبِي|هٰذَا قَلَمٌ;أَنَا بِخَيْرٍ
مَا هٰذَا؟|Apa ini? Apa jawabannya?|هٰذَا كِتَابٌ|هٰذَا أَبِي;اِسْمِي أَحْمَدُ
كَمْ عُمْرُكَ؟|Umurmu ditanya. Apa jawabannya?|عُمْرِي ثَمَانِي سَنَوَاتٍ|اِسْمِي أَحْمَدُ;أَنَا مِنْ إِنْدُونِيسِيَا
أَيْنَ تَسْكُنُ؟|Tempat tinggalmu ditanya. Apa jawabannya?|أَسْكُنُ فِي جَاكَرْتَا|أَنَا بِخَيْرٍ;هٰذَا أَخِي
هَلْ هٰذَا قَلَمٌ؟|Apakah ini pena? Kalau ya, apa jawabannya?|نَعَمْ، هٰذَا قَلَمٌ|لَا، هٰذَا كِتَابٌ;أَنَا بِخَيْرٍ`;
const ME=lines(`اِسْمِي;أَحْمَدُ|Nama saya Ahmad|boy
اِسْمِي;فَاطِمَةُ|Nama saya Fatimah|girl
أَنَا;تِلْمِيذٌ|Saya seorang murid|boy
أَنَا;مِنْ;إِنْدُونِيسِيَا|Saya dari Indonesia|benderaID
أَسْكُنُ;فِي;جَاكَرْتَا|Saya tinggal di Jakarta|house
كَيْفَ;حَالُكَ؟|Apa kabarmu?|wave
مَا;اسْمُكَ؟|Siapa namamu?|wave
أَنَا;بِخَيْرٍ|Saya baik-baik saja|happy`),ME3=[...ME.filter(x=>x.w.length>2),...lines(`مِنْ;أَيْنَ;أَنْتَ؟|Dari mana kamu?|globe
هٰذَا;صَدِيقِي;أَحْمَدُ|Ini teman saya Ahmad|boy
هِيَ;مِنْ;إِنْدُونِيسِيَا|Dia (perempuan) dari Indonesia|girl`)];
export const salam=maker('ars',[
[0,'Salam','Greetings',()=>steps(HELLO.slice(0,6),2,(w,s)=>(Math.random()<.6?read:hear)(w,s),2)],
[0,'Terima kasih dan sampai jumpa','Thank you and goodbye',()=>steps(HELLO.slice(4),2,(w,s)=>(Math.random()<.6?read:hear)(w,s),3)],
[0,'Saya, kamu, dia','I, you, he, she',()=>steps(WHO.slice(0,5),3,(w,s)=>any([read,hear,write])(w,WHO),2)],
[0,'Jawab salamnya','Answer the greeting',facts(REPLY)],
[1,'Perkenalan','Introducing yourself',senses(ME)],
[1,'Kata tanya','Question words',()=>steps(ASKW,3,(w,s,x)=>(x?write:read)(w,s))],
[1,'Pasangkan artinya','Match the meanings',pairs(WHO.filter(w=>w.a!=='أَنْتِ'),ASKW)],
[1,'Jawab pertanyaannya','Answer the question',facts(REPLY2)],
[2,'Susun kalimat perkenalan','Build an introduction',build(ME3)],
[2,'Percakapan','A conversation',()=>[...facts(REPLY)().slice(0,3),...facts(REPLY2)().slice(0,3)]]]);
// ---- Words by theme ----
const FAM=deck(`أَبٌ|abun|ayah|father
أُمٌّ|ummun|ibu|woman
جَدٌّ|jaddun|kakek|grandfather
جَدَّةٌ|jaddatun|nenek|grandmother
أَخٌ|akhun|saudara laki-laki|boy
أُخْتٌ|ukhtun|saudara perempuan|girl`),HOME=deck(`بَيْتٌ|baitun|rumah|house
بَابٌ|baabun|pintu|door
نَافِذَةٌ|naafidzatun|jendela|window
كُرْسِيٌّ|kursiyyun|kursi|chair
سَرِيرٌ|sariirun|tempat tidur|bed
مِصْبَاحٌ|mishbaahun|lampu|lamp
مِفْتَاحٌ|miftaahun|kunci|key
سَاعَةٌ|saa‘atun|jam|clock`),HOME2=deck(`هَاتِفٌ|haatifun|telepon|telephone
مِرْآةٌ|mir’aatun|cermin|mirror
تِلْفَازٌ|tilfaazun|televisi|television
مِلْعَقَةٌ|mil‘aqatun|sendok|spoon
صَحْنٌ|shahnun|piring|plate
كُوبٌ|kuubun|cangkir|cup
حَمَّامٌ|hammaamun|kamar mandi|bath`),ROOM=deck(`غُرْفَةٌ|ghurfatun|kamar
مَطْبَخٌ|mathbakhun|dapur
حَدِيقَةٌ|hadiiqatun|taman
حَمَّامٌ|hammaamun|kamar mandi
بَيْتٌ|baitun|rumah
بَابٌ|baabun|pintu`);
const HOMES=lines(`هٰذَا;أَبِي|Ini ayah saya|father
هٰذِهِ;أُمِّي|Ini ibu saya|woman
هٰذَا;بَيْتِي|Ini rumah saya|house
هٰذَا;بَيْتٌ;كَبِيرٌ|Ini rumah yang besar|house
هٰذِهِ;غُرْفَةٌ;نَظِيفَةٌ|Ini kamar yang bersih|bed
أُمِّي;فِي;الْمَطْبَخِ|Ibu saya di dapur|cooking
أَبِي;فِي;الْبَيْتِ|Ayah saya di rumah|house
جَدِّي;فِي;الْحَدِيقَةِ|Kakek saya di taman|grandfather`);
export const rumahku=maker('arr',[
[0,'Keluargaku','My family',meet(FAM)],
[0,'Di rumah','At home',meet(HOME)],
[0,'Benda di rumah','Things at home',meet(HOME2)],
[1,'Keluarga atau benda?','Family or thing?',group('Ini keluarga atau benda di rumah?','Keluarga','Benda',FAM,HOME)],
[1,'Baca kata rumah','Read the home words',reads(FAM,HOME)],
[1,'Pasangkan artinya','Match the meanings',pairs(FAM,HOME,HOME2)],
[1,'Tangkap keluarganya','Catch the family',hit('grab','Tangkap kata tentang keluarga',FAM,[...HOME,...HOME2])],
[2,'Ruangan di rumah','Rooms',()=>steps(ROOM,3,(w,s)=>any([read,hear,write])(w,s))],
[2,'Ini ayahku','This is my father',senses(HOMES)],
[2,'Susun kalimat rumah','Build home sentences',build(HOMES.filter(x=>x.w.length>2))]]);
const SCH=deck(`كِتَابٌ|kitaabun|buku|closedBook
قَلَمٌ|qalamun|pena|pen
مِسْطَرَةٌ|mistharatun|penggaris|ruler
حَقِيبَةٌ|haqiibatun|tas|bag
مِقَصٌّ|miqashshun|gunting|scissors
كُرَةٌ|kuratun|bola|ball
حَاسُوبٌ|haasuubun|komputer|computer`),SCH2=deck(`مَدْرَسَةٌ|madrasatun|sekolah|school
مُدَرِّسٌ|mudarrisun|guru|teacher
مَكْتَبَةٌ|maktabatun|perpustakaan|library
مَسْجِدٌ|masjidun|masjid|mosque
مُسْتَشْفًى|mustasyfan|rumah sakit|hospital
دُكَّانٌ|dukkaanun|toko|shop
مَصْنَعٌ|mashna‘un|pabrik|factory`),COL=deck(`أَحْمَرُ|ahmaru|merah|red
أَزْرَقُ|azraqu|biru|blue
أَخْضَرُ|akhdharu|hijau|green
أَصْفَرُ|ashfaru|kuning|yellow
أَسْوَدُ|aswadu|hitam|black
أَبْيَضُ|abyadhu|putih|white
بُنِّيٌّ|bunniyyun|cokelat|brown`),ITEM=[['كِتَابٌ','Buku',''],['قَلَمٌ','Pena',''],['قَمِيصٌ','Baju','shirt'],['كُوبٌ','Cangkir','cup']];
const SCHS=lines(`هٰذَا;كِتَابٌ;جَدِيدٌ|Ini buku yang baru|closedBook
هٰذَا;قَلَمٌ;أَحْمَرُ|Ini pena merah|pen
هٰذِهِ;مَدْرَسَةٌ;كَبِيرَةٌ|Ini sekolah yang besar|school
الْقَلَمُ;فِي;الْحَقِيبَةِ|Pena itu di dalam tas|bag
الْكِتَابُ;عَلَى;الْمَكْتَبِ|Buku itu di atas meja|closedBook
أَذْهَبُ;إِلَى;الْمَدْرَسَةِ|Saya pergi ke sekolah|school
هٰذَا;مُدَرِّسِي|Ini guru saya|teacher
هٰذِهِ;حَقِيبَتِي|Ini tas saya|bag`);
const paint=()=>uniq(8,()=>{const w=any([ITEM[2],ITEM[3]]),c=any(COL.slice(0,7)),t=`${w[0]} ${c.a}`,pic=x=>svg(P[x.p+'_'+w[2]]);return Math.random()<.5?q(big(t)+ask('Mana gambarnya?'),`${t}. Mana gambarnya?`,pic(c),but(COL,c,3).map(pic),{after:`${t} = ${w[1].toLowerCase()} ${c.i}`}):q(pic(c)+ask('Mana kata yang cocok?'),'Mana kata yang cocok?',t,but(COL,c,2).map(x=>`${w[0]} ${x.a}`),{after:`${t} = ${w[1].toLowerCase()} ${c.i}`})});
export const sekolahku=maker('ark',[
[0,'Alat sekolah','School things',meet(SCH)],
[0,'Warna','Colors',meet(COL)],
[0,'Tempat','Places',meet(SCH2)],
[1,'Baca kata sekolah','Read the school words',reads(SCH,COL)],
[1,'Warna atau alat?','Color or thing?',group('Ini warna atau alat sekolah?','Warna','Alat sekolah',COL,SCH)],
[1,'Baju merah','A red shirt',()=>[wcard(COL.slice(0,4)),wcard(COL.slice(4)),...paint()]],
[1,'Pasangkan artinya','Match the meanings',pairs(SCH,SCH2,COL)],
[1,'Pukul warnanya','Whack the colors',hit('whack','Pukul kata tentang warna',COL,[...SCH,...SCH2])],
[2,'Kalimat di sekolah','School sentences',senses(SCHS)],
[2,'Susun kalimat sekolah','Build school sentences',build(SCHS.filter(x=>x.w.length>2))]]);
const FRU=deck(`تُفَّاحٌ|tuffaahun|apel|apple
مَوْزٌ|mauzun|pisang|banana
بُرْتُقَالٌ|burtuqaalun|jeruk|orange
عِنَبٌ|‘inabun|anggur|grapes
مَانْجُو|maanjuu|mangga|mango
بِطِّيخٌ|biththiikhun|semangka|watermelon`),FOODS=deck(`خُبْزٌ|khubzun|roti|bread
أَرُزٌّ|aruzzun|nasi|rice
حَلِيبٌ|haliibun|susu|milk
مَاءٌ|maa’un|air|water
بَيْضَةٌ|baidhatun|telur|egg
كَعْكٌ|ka‘kun|kue|cake`),ANI=deck(`قِطَّةٌ|qiththatun|kucing|cat
بَقَرَةٌ|baqaratun|sapi|cow
دَجَاجَةٌ|dajaajatun|ayam|chicken
أَرْنَبٌ|arnabun|kelinci|rabbit
سَمَكٌ|samakun|ikan|fish
طَائِرٌ|thaa’irun|burung|bird
حِصَانٌ|hishaanun|kuda|horse`),ZOO=deck(`أَسَدٌ|asadun|singa|lion
فِيلٌ|fiilun|gajah|elephant
قِرْدٌ|qirdun|monyet|monkey
نَمِرٌ|namirun|harimau|tigerpic
زَرَافَةٌ|zaraafatun|jerapah|giraffe
فَرَاشَةٌ|faraasyatun|kupu-kupu|butterfly
نَحْلَةٌ|nahlatun|lebah|bee`),SKY=deck(`شَمْسٌ|syamsun|matahari|sun
قَمَرٌ|qamarun|bulan|moon
نَجْمٌ|najmun|bintang|starpic
شَجَرَةٌ|syajaratun|pohon|tree
زَهْرَةٌ|zahratun|bunga|flower
جَبَلٌ|jabalun|gunung|mountain
مَطَرٌ|matharun|hujan|rainy`);
const LIKES=lines(`أَنَا;أُحِبُّ;الْمَوْزَ|Saya suka pisang|banana
أَنَا;أُحِبُّ;التُّفَّاحَ|Saya suka apel|apple
أَنَا;آكُلُ;الْخُبْزَ|Saya makan roti|bread
أَنَا;أَشْرَبُ;الْحَلِيبَ|Saya minum susu|milk
هٰذَا;فِيلٌ;كَبِيرٌ|Ini gajah yang besar|elephant
هٰذِهِ;قِطَّةٌ;صَغِيرَةٌ|Ini kucing yang kecil|cat
هٰذِهِ;زَهْرَةٌ;جَمِيلَةٌ|Ini bunga yang indah|flower
الْقِطَّةُ;تَحْتَ;الْكُرْسِيِّ|Kucing itu di bawah kursi|cat`);
export const alamku=maker('ara',[
[0,'Buah','Fruit',meet(FRU)],
[0,'Hewan di sekitar','Animals nearby',meet(ANI)],
[0,'Makanan dan minuman','Food and drink',meet(FOODS)],
[0,'Hewan di kebun binatang','Animals at the zoo',meet(ZOO)],
[1,'Langit dan alam','Sky and nature',meet(SKY)],
[1,'Hewan atau makanan?','Animal or food?',group('Ini hewan atau makanan dan minuman?','Hewan','Makanan',[...ANI,...ZOO].filter(w=>w.i!=='ikan'&&w.i!=='ayam'),[...FRU,...FOODS])],
[1,'Baca kata alam','Read the nature words',reads(FRU,ANI,ZOO)],
[1,'Tangkap buahnya','Catch the fruit',hit('grab','Tangkap kata tentang buah',FRU,[...ANI,...ZOO])],
[1,'Pasangkan artinya','Match the meanings',pairs(FRU,FOODS,ANI,ZOO,SKY)],
[2,'Saya suka pisang','I like bananas',senses(LIKES)],
[2,'Susun kalimatnya','Build the sentences',build(LIKES)]]);
const BODY=deck(`عَيْنٌ|‘ainun|mata|eyepic
أُذُنٌ|udzunun|telinga|earpic
أَنْفٌ|anfun|hidung|nose
فَمٌ|famun|mulut|mouth
يَدٌ|yadun|tangan|hand
رِجْلٌ|rijlun|kaki|legpic
سِنٌّ|sinnun|gigi|tooth`),WEARS=deck(`قَمِيصٌ|qamiishun|kemeja|shirt
قُبَّعَةٌ|qubba‘atun|topi|cappic
حِذَاءٌ|hidzaa’un|sepatu|shoe
جَوْرَبٌ|jaurabun|kaus kaki|sock
نَظَّارَةٌ|nazhzhaaratun|kacamata|glasses`),DO=deck(`يَأْكُلُ|ya’kulu|makan|eatA
يَشْرَبُ|yasyrabu|minum|drinkA
يَنَامُ|yanaamu|tidur|sleep
يَكْتُبُ|yaktubu|menulis|write
يَجْلِسُ|yajlisu|duduk|sit
يَسْبَحُ|yasbahu|berenang|swim
يَجْرِي|yajrii|berlari|run
يَغْسِلُ|yaghsilu|mencuci|washA`),JOB=deck(`طَبِيبٌ|thabiibun|dokter|doctor
مُدَرِّسٌ|mudarrisun|guru|teacher
فَلَّاحٌ|fallaahun|petani|farmer
شُرْطِيٌّ|syurthiyyun|polisi|police
طَبَّاخٌ|thabbaakhun|koki|chef
طَيَّارٌ|thayyaarun|pilot|pilot`),RIDE=deck(`سَيَّارَةٌ|sayyaaratun|mobil|car
دَرَّاجَةٌ|darraajatun|sepeda|bicycle
حَافِلَةٌ|haafilatun|bus|bus
قِطَارٌ|qithaarun|kereta|train
طَائِرَةٌ|thaa’iratun|pesawat|plane
سَفِينَةٌ|safiinatun|kapal|ship`);
const ACTS=lines(`أَبِي;طَبِيبٌ|Ayah saya dokter|doctor
أَخِي;يَكْتُبُ;الدَّرْسَ|Saudara laki-laki saya menulis pelajaran|write
أَخِي;يَشْرَبُ;الْمَاءَ|Saudara laki-laki saya minum air|drinkA
أُخْتِي;تَأْكُلُ;الْخُبْزَ|Saudara perempuan saya makan roti|eatA
الطَّبِيبُ;فِي;الْمُسْتَشْفَى|Dokter itu di rumah sakit|doctor
أَذْهَبُ;إِلَى;الْمَدْرَسَةِ;بِالْحَافِلَةِ|Saya pergi ke sekolah naik bus|bus
الْفَلَّاحُ;فِي;الْمَزْرَعَةِ|Petani itu di ladang|farmer`);
export const badanku=maker('arg',[
[0,'Anggota badan','Parts of the body',meet(BODY)],
[0,'Pakaian','Clothes',meet(WEARS)],
[0,'Kendaraan','Transport',meet(RIDE)],
[1,'Kegiatan','Actions',meet(DO)],
[1,'Pekerjaan','Jobs',meet(JOB)],
[1,'Badan atau kendaraan?','Body or transport?',group('Ini anggota badan atau kendaraan?','Badan','Kendaraan',BODY,RIDE)],
[1,'Pukul pekerjaannya','Whack the jobs',hit('whack','Pukul kata tentang pekerjaan',JOB,[...BODY,...RIDE])],
[1,'Baca kata kegiatan','Read the action words',reads(DO,JOB)],
[1,'Pasangkan artinya','Match the meanings',pairs(BODY,DO,JOB,RIDE,WEARS)],
[2,'Ayahku dokter','My father is a doctor',senses(ACTS)],
[2,'Susun kalimatnya','Build the sentences',build(ACTS.filter(x=>x.w.length>2))]]);
// ---- Numbers ----
const DIG='٠١٢٣٤٥٦٧٨٩',ard=n=>[...String(n)].map(x=>DIG[+x]).join(''),NUMS=deck(`صِفْرٌ|shifrun|nol
وَاحِدٌ|waahidun|satu
اِثْنَانِ|itsnaani|dua
ثَلَاثَةٌ|tsalaatsatun|tiga
أَرْبَعَةٌ|arba‘atun|empat
خَمْسَةٌ|khamsatun|lima
سِتَّةٌ|sittatun|enam
سَبْعَةٌ|sab‘atun|tujuh
ثَمَانِيَةٌ|tsamaaniyatun|delapan
تِسْعَةٌ|tis‘atun|sembilan
عَشَرَةٌ|‘asyaratun|sepuluh
أَحَدَ عَشَرَ|ahada ‘asyara|sebelas
اِثْنَا عَشَرَ|itsnaa ‘asyara|dua belas
ثَلَاثَةَ عَشَرَ|tsalaatsata ‘asyara|tiga belas
أَرْبَعَةَ عَشَرَ|arba‘ata ‘asyara|empat belas
خَمْسَةَ عَشَرَ|khamsata ‘asyara|lima belas
سِتَّةَ عَشَرَ|sittata ‘asyara|enam belas
سَبْعَةَ عَشَرَ|sab‘ata ‘asyara|tujuh belas
ثَمَانِيَةَ عَشَرَ|tsamaaniyata ‘asyara|delapan belas
تِسْعَةَ عَشَرَ|tis‘ata ‘asyara|sembilan belas
عِشْرُونَ|‘isyruuna|dua puluh`).map((w,n)=>({...w,n})),TENS=[NUMS[10],NUMS[20],...deck(`ثَلَاثُونَ|tsalaatsuuna|tiga puluh
أَرْبَعُونَ|arba‘uuna|empat puluh
خَمْسُونَ|khamsuuna|lima puluh
سِتُّونَ|sittuuna|enam puluh
سَبْعُونَ|sab‘uuna|tujuh puluh
ثَمَانُونَ|tsamaanuuna|delapan puluh
تِسْعُونَ|tis‘uuna|sembilan puluh
مِائَةٌ|mi’atun|seratus`).map((w,i)=>({...w,n:30+i*10}))];
const ncard=l=>({t:'teach',quiet:1,text:'Lihat dan dengar. Ketuk untuk mendengar lagi.',art:`<div class="wgrid arg">${l.map(w=>`<button type="button" class="wcard" data-say="${w.a}">${big(ard(w.n))}${big(w.a)}${lat(w.l)}<span>${w.n}</span></button>`).join('')}</div>`,say:l.map(w=>`${w.a}. ${w.i}`)});
const eq=w=>`${w.a} = ${w.n}`,THINGS=['apple','banana','star','ball','fish','flower','car'];
const numq=(w,l)=>any([()=>q(big(w.a)+lat(w.l)+ask('Angka berapa ini?'),`${w.a}. Angka berapa ini?`,ard(w.n),but(l,w,3).map(x=>ard(x.n)),{after:eq(w)}),()=>q(big(ard(w.n))+ask('Angka berapa ini?'),'Angka berapa ini?',String(w.n),but(l,w,3).map(x=>x.n),{after:eq(w)}),()=>q(text(w.n)+ask('Apa bahasa Arabnya?'),`Apa bahasa Arabnya ${w.i}?`,w.a,but(l,w,2).map(x=>x.a),{after:eq(w)})])();
const nums=(l,n=3)=>()=>{const out=[],s=some(l,Math.min(l.length,n*2)).sort((a,b)=>a.n-b.n);for(let i=0;i<s.length;i+=n){const p=s.slice(i,i+n);out.push(ncard(p),...mix(p).map(w=>numq(w,l)))}return[...out,...some(s,2).map(w=>numq(w,l))]};
const countq=()=>uniq(8,()=>{const w=NUMS[R(1,10)],p=any(THINGS);return q(`<div class="many">${svg(P[p]).repeat(w.n)}</div>`+ask('Ada berapa?'),'Ada berapa?',w.a,but(NUMS.slice(1,11),w,2).map(x=>x.a),{after:eq(w)})});
const sum=(op,hi)=>()=>uniq(8,()=>{let a=R(1,hi-1),b=op==='+'?R(1,hi-a):R(1,a);if(op==='−'&&a===b)a++;const r=op==='+'?a+b:a-b,o=some([r-2,r-1,r+1,r+2].filter(x=>x>=0&&x<=20),3);return q(`<div dir="ltr">${big(`${ard(a)} ${op} ${ard(b)}`,'ltr')}</div>`+ask('Berapa hasilnya?'),`${NUMS[a].i} ${op==='+'?'ditambah':'dikurangi'} ${NUMS[b].i} berapa?`,ard(r),o.map(ard),{after:eq(NUMS[r])})});
const order=l=>()=>[0,1].map(()=>{const i=R(0,l.length-4),s=l.slice(i,i+4).map(w=>w.a);return{t:'tower',L:'id:',rule:'Angka terkecil di bawah',say:'Susun dari angka yang paling kecil.',miss:'Urutan angka',seq:s,keys:mix(s)}});
export const angka=maker('arn',[
[0,'Satu sampai lima','One to five',nums(NUMS.slice(1,6))],
[0,'Enam sampai sepuluh','Six to ten',nums(NUMS.slice(6,11))],
[0,'Hitung bendanya','Count the things',()=>[ncard(NUMS.slice(1,5)),ncard(NUMS.slice(5,8)),ncard(NUMS.slice(8,11)),...countq()]],
[0,'Angka Arab','Arabic digits',()=>[{t:'teach',quiet:1,text:'Angka Arab ditulis begini, dari kiri ke kanan.',art:`<div class="wgrid arg five">${NUMS.slice(0,10).map(w=>`<button type="button" class="wcard" data-say="${w.a}">${big(ard(w.n))}<span>${w.n}</span></button>`).join('')}</div>`,say:['Angka Arab ditulis begini, dari kiri ke kanan.']},...uniq(8,()=>{const n=R(0,9),o=some([0,1,2,3,4,5,6,7,8,9].filter(x=>x!==n),3);return Math.random()<.5?q(big(ard(n))+ask('Angka berapa ini?'),'Angka berapa ini?',n,o,{after:eq(NUMS[n])}):q(text(n)+ask('Mana angka Arabnya?'),`Mana angka Arab untuk ${NUMS[n].i}?`,ard(n),o.map(ard),{after:eq(NUMS[n])})})]],
[1,'Urutkan angkanya','Put the numbers in order',order(NUMS.slice(1,11))],
[1,'Tambah','Plus',sum('+',10)],
[1,'Kurang','Minus',sum('−',10)],
[1,'Sebelas sampai dua puluh','Eleven to twenty',nums(NUMS.slice(11,21))],
[2,'Puluhan','Tens',nums(TENS)],
[2,'Baca angka besar','Read bigger numbers',()=>[{t:'teach',text:'Angka Arab dibaca dari kiri ke kanan, seperti angka biasa.',art:big('٤٧')+'<b class="ans">47</b>',say:['Angka Arab dibaca dari kiri ke kanan. Ini empat puluh tujuh.']},...uniq(8,()=>{const n=R(12,99),o=[+[...String(n)].reverse().join(''),n+10,n-1,n+1,n-10].filter(x=>x>9&&x<100&&x!==n);return q(big(ard(n))+ask('Angka berapa ini?'),'Angka berapa ini?',n,[...new Set(o)].slice(0,3))})]],
[2,'Hitung sampai dua puluh','Sums to twenty',()=>[...sum('+',20)().slice(0,4),...sum('−',20)().slice(0,4)]]]);
// ---- Grammar and reading ----
const MAS=[...HOME,...SCH,...ANI,...ZOO].filter(w=>!/ةٌ$/.test(w.a)&&w.i!=='ikan'),FEM=[...HOME,...HOME2,...SCH,...ANI,...ZOO].filter(w=>/ةٌ$/.test(w.a));
const PREP=deck(`فِي|fii|di dalam|inA
عَلَى|‘alaa|di atas|onA
تَحْتَ|tahta|di bawah|underA
بِجَانِبِ|bijaanibi|di samping|besideA`),PREP2=[...PREP,...deck(`أَمَامَ|amaama|di depan
وَرَاءَ|waraa’a|di belakang`)],ADJ=[['كَبِيرٌ','kabiirun','besar','صَغِيرٌ','shaghiirun','kecil'],['جَدِيدٌ','jadiidun','baru','قَدِيمٌ','qadiimun','lama'],['نَظِيفٌ','nazhiifun','bersih','وَسِخٌ','wasikhun','kotor'],['طَوِيلٌ','thawiilun','panjang','قَصِيرٌ','qashiirun','pendek'],['سَرِيعٌ','sarii‘un','cepat','بَطِيءٌ','bathii’un','lambat'],['حَارٌّ','haarrun','panas','بَارِدٌ','baaridun','dingin']];
const ADJW=ADJ.flatMap(x=>[{a:x[0],l:x[1],i:x[2]},{a:x[3],l:x[4],i:x[5]}]);
const thisq=()=>mix([...some(MAS,4).map(w=>[w,0]),...some(FEM,4).map(w=>[w,1])]).map(([w,f])=>{const o=['هٰذَا','هٰذِهِ'];return q(svg(P[w.p])+big('… '+w.a)+ask(`Ini ${w.i}. Kata mana yang cocok?`),`Ini ${w.i}. Kata mana yang cocok?`,o[f],[o[1-f]],{after:`${o[f]} ${w.a}`})});
const ALL=[...HOMES,...SCHS,...LIKES,...ACTS].filter(x=>x.w.length>2);
const gap=()=>some(ALL,8).map(x=>{const i=R(1,x.w.length-1),pool=[...new Set(ALL.map(y=>y.w[Math.min(i,y.w.length-1)]))].filter(w=>!x.w.includes(w)&&!ALL.some(y=>y!==x&&y.w.length===x.w.length&&y.w[i]===w&&y.w.every((v,j)=>j===i||v===x.w[j])));return q(text(x.i)+big(x.w.map((w,j)=>j===i?'…':w).join(' ')),`${x.i}. Kata apa yang hilang?`,x.w[i],some(pool,2),{after:x.a})});
const STORY=[['اِسْمِي أَحْمَدُ. أَنَا تِلْمِيذٌ. أَسْكُنُ فِي جَاكَرْتَا.',['Siapa namanya?','Ahmad','Umar;Ali'],['Di mana dia tinggal?','Jakarta','Bandung;Surabaya'],['Dia seorang …','murid','guru;dokter']],
['أَنَا فَاطِمَةُ. أَبِي طَبِيبٌ. أُمِّي مُدَرِّسَةٌ.',['Apa pekerjaan ayahnya?','dokter','guru;petani'],['Apa pekerjaan ibunya?','guru','dokter;koki']],
['هٰذِهِ غُرْفَتِي. غُرْفَتِي نَظِيفَةٌ. فِي الْغُرْفَةِ سَرِيرٌ وَكُرْسِيٌّ.',['Bagaimana kamarnya?','bersih','kotor;kecil'],['Apa yang ada di kamar?','tempat tidur dan kursi','lampu dan jam;pintu dan cermin']],
['فِي الْحَدِيقَةِ شَجَرَةٌ كَبِيرَةٌ. تَحْتَ الشَّجَرَةِ قِطَّةٌ صَغِيرَةٌ.',['Di mana kucingnya?','di bawah pohon','di atas pohon;di dalam rumah'],['Bagaimana pohonnya?','besar','kecil;kotor']],
['أَنَا أُحِبُّ الْفَوَاكِهَ. أُحِبُّ التُّفَّاحَ وَالْمَوْزَ. أَخِي يُحِبُّ الْعِنَبَ.',['Buah apa yang saya suka?','apel dan pisang','anggur dan jeruk;mangga dan semangka'],['Buah apa yang disukai saudara laki-laki saya?','anggur','apel;pisang']],
['أَذْهَبُ إِلَى الْمَدْرَسَةِ بِالْحَافِلَةِ. فِي حَقِيبَتِي كِتَابٌ وَقَلَمٌ.',['Naik apa ke sekolah?','bus','sepeda;kereta'],['Apa isi tasnya?','buku dan pena','roti dan susu;bola dan topi']]];
const HELP=deck(`شَجَرَةٌ|syajaratun|pohon|tree
حَدِيقَةٌ|hadiiqatun|taman|flower
نَظِيفَةٌ|nazhiifatun|bersih|cleanA
أُحِبُّ|uhibbu|saya suka|hug
أَسْكُنُ|askunu|saya tinggal|house
أَذْهَبُ|adzhabu|saya pergi|walk`);
export const kalimat=maker('arl',[
[0,'Ini … (hadza dan hadzihi)','This is … (hadza and hadzihi)',()=>[{t:'teach',text:'“Ini” ada dua: هٰذَا untuk kata biasa, dan هٰذِهِ untuk kata yang berakhir ة.',art:`${big('هٰذَا كِتَابٌ')}${big('هٰذِهِ حَقِيبَةٌ')}`,say:['Ini ada dua. هٰذَا كِتَابٌ. Lalu, هٰذِهِ حَقِيبَةٌ']},...thisq()]],
[0,'Di dalam, di atas, di bawah','In, on, under',()=>[...steps(PREP,2,(w,s)=>any([find,show])(w,PREP)),...mix(PREP).map(w=>read(w,PREP2))]],
[0,'Hadza atau hadzihi?','Hadza or hadzihi?',group('Pakai hadza atau hadzihi?','هٰذَا','هٰذِهِ',MAS,FEM)],
[1,'Kata sifat','Describing words',()=>steps(ADJW,3,(w,s,x)=>any([read,hear,write])(w,s))],
[1,'Lawan kata','Opposites',()=>some(ADJ,6).map(x=>{const r=Math.random()<.5,[a,b]=r?[0,3]:[3,0];return q(big(x[a])+text(cap(x[a+2]))+ask('Apa lawan katanya?'),`${x[a]}, ${x[a+2]}. Apa lawan katanya?`,x[b],some(ADJW.filter(w=>w.a!==x[a]&&w.a!==x[b]),2).map(w=>w.a),{after:`${x[b]} = ${x[b+2]}`,fact:1})})],
[1,'Di mana?','Where is it?',()=>[wcard(PREP2.slice(0,3)),wcard(PREP2.slice(3)),...uniq(8,()=>{const w=any(PREP2);return any([read,write,hear])(w,PREP2)})]],
[1,'Arti kalimat','What the sentence means',senses(ALL)],
[1,'Susun kalimat','Build the sentence',build(ALL)],
[2,'Kata yang hilang','The missing word',gap],
[2,'Baca cerita pendek','Read a short story',()=>[wcard(HELP.slice(0,3)),wcard(HELP.slice(3)),...some(STORY,3).flatMap(([s,...qs])=>some(qs,2).map(([a_,a,w])=>q(`<p class="read ars" dir="rtl">${s}</p>`+ask(a_),`${s} ${a_}`,a,w.split(';'))))]]]);
