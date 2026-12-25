// Pictures for the boards in boards11.js, without any game rules: the room of "Kapten berkata", the things to colour, folded paper and dots.
import{P,svg}from'./art.js';
// ---- The room, 320 x 230: a shelf, a table and a box. Places are the middles of the things that stand there ----
export const PLACE={shelf:[262,44],table:[82,82],under:[82,176],box:[232,140],left:[166,182],right:[290,182]};
const BACK='<path d="M0 0h320v170H0z" fill="#fff3d6"/><path d="M0 170h320v60H0z" fill="#e2b98a"/><path d="M0 168h320v5H0z" fill="#c98f55"/><path d="M206 72h108v8H206z" fill="#a5602c"/><path d="M216 80v12M304 80v12" stroke="#7a431b" stroke-width="5"/><path d="M18 110h128v12H18z" fill="#a5602c"/><path d="M28 122h11v86H28zM125 122h11v86h-11z" fill="#7a431b"/><path d="M198 128h68v14h-68z" fill="#8a5a2a"/>',
FRONT='<path d="M196 152h72v58h-72z" fill="#d79a55"/><path d="M190 146h84v14h-84z" fill="#b87a38"/><path d="M226 172h12v14h-12z" fill="#8a5a2a"/>';
export const SPOTS=['tl','tm','tr','ml','mm','mr','bl','bm','br'];
// Where a place is, in per cent of the picture.
export const at=(z,map)=>{if(!map)return[PLACE[z][0]/3.2,PLACE[z][1]/2.3];const i=SPOTS.indexOf(z);return[(i%3+.5)*100/3,((i/3|0)+.5)*100/3]};
const thing=(p,z,map)=>{const[x,y]=at(z,map);return`<span class="th11" style="left:${x}%;top:${y}%">${svg(P[p])}</span>`};
// placed: {place: picture}. more: buttons on top.
export const room=(placed,map,more='')=>`<div class="room11 ${map?'map11':''}">${map?SPOTS.map(()=>'<i></i>').join(''):`<svg class="bg11" viewBox="0 0 320 230" aria-hidden="true">${BACK}</svg>`}${Object.entries(placed).map(([z,p])=>thing(p,z,map)).join('')}${map?'':`<svg class="bg11 fr11" viewBox="0 0 320 230" aria-hidden="true">${FRONT}</svg>`}${more}</div>`;
// ---- Things to colour. c is the colour of the part that changes ----
export const PAINT={red:'#e02d1b',blue:'#1f73d8',green:'#1f9e4a',yellow:'#ffd21f',orange:'#ff8a1c',purple:'#7b3fc4',pink:'#ff8fc0',brown:'#7a4322',black:'#2a2a2a'};
const S='stroke="#12343b" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"';
const DRAW={
bag:c=>`<path d="M34 36q0-26 16-26t16 26" fill="none" ${S}/><path d="M16 34h68l6 54H10z" fill="${c}" ${S}/><path d="M36 52h28" ${S}/>`,
hat:c=>`<path d="M26 68q-4-46 24-46t24 46z" fill="${c}" ${S}/><ellipse cx="50" cy="70" rx="42" ry="11" fill="${c}" ${S}/>`,
ball:c=>`<circle cx="50" cy="50" r="38" fill="${c}" ${S}/><path d="M50 12q-22 38 0 76M50 12q22 38 0 76" fill="none" ${S}/>`,
fish:c=>`<path d="M68 50l26-22v44z" fill="${c}" ${S}/><path d="M6 50q32-42 68 0-36 42-68 0z" fill="${c}" ${S}/><circle cx="26" cy="45" r="4"/>`,
car:c=>`<path d="M8 66V52l16-4 10-18h32l14 18 12 4v14z" fill="${c}" ${S}/><path d="M38 36h11v12H31zM55 36h8l9 12H55z" fill="#fff" ${S}/><circle cx="28" cy="68" r="10" fill="#555" ${S}/><circle cx="72" cy="68" r="10" fill="#555" ${S}/>`,
cup:c=>`<path d="M72 36q22-2 20 14t-22 18" fill="none" ${S}/><path d="M16 24h60l-6 58q-1 6-7 6H29q-6 0-7-6z" fill="${c}" ${S}/>`,
shirt:c=>`<path d="M34 14q16 12 32 0l26 16-12 20-10-5v43H30V45l-10 5L8 30z" fill="${c}" ${S}/>`,
flower:c=>`<path d="M50 50v44M50 80q-16-2-18-14 14 0 18 14z" fill="#fff" ${S}/><g fill="${c}" ${S}>${[0,72,144,216,288].map(r=>`<ellipse cx="50" cy="20" rx="11" ry="15" transform="rotate(${r} 50 38)"/>`).join('')}</g><circle cx="50" cy="38" r="9" fill="#fff" ${S}/>`,
star:c=>`<path d="M50 8l13 28 30 4-22 20 6 31-27-15-27 15 6-31L7 40l30-4z" fill="${c}" ${S}/>`,
kite:c=>`<path d="M50 6l30 34-30 38-30-38z" fill="${c}" ${S}/><path d="M50 6v72M20 40h60M50 78q-16 6-4 16" fill="none" ${S}/>`,
balloon:c=>`<path d="M50 74q8 10-2 22" fill="none" ${S}/><path d="M50 6c36 0 36 42 0 68-36-26-36-68 0-68z" fill="${c}" ${S}/>`,
apple:c=>`<path d="M50 28q-10-9-24-4-18 8-14 34 6 32 26 32 6 0 12-3 6 3 12 3 20 0 26-32 4-26-14-34-14-5-24 4z" fill="${c}" ${S}/><path d="M50 28q0-12 6-20" fill="none" ${S}/>`,
tree:c=>`<path d="M42 56h16v38H42z" fill="#fff" ${S}/><circle cx="50" cy="36" r="30" fill="${c}" ${S}/>`,
boat:c=>`<path d="M8 62h84L78 86H22z" fill="${c}" ${S}/><path d="M50 60V10l30 42H50" fill="#fff" ${S}/>`,
box:c=>`<path d="M12 30h76v56H12z" fill="${c}" ${S}/><path d="M12 48h76M44 48v14h12V48" fill="none" ${S}/>`,
roof:c=>`<path d="M4 88L50 14l46 74z" fill="${c}" ${S}/>`,wall:c=>`<path d="M6 6h88v88H6z" fill="${c}" ${S}/>`,door:c=>`<path d="M14 6h72v88H14z" fill="${c}" ${S}/><circle cx="70" cy="52" r="5"/>`,window:c=>`<path d="M8 8h84v84H8z" fill="${c}" ${S}/><path d="M50 8v84M8 50h84" ${S}/>`,sun:c=>`<circle cx="50" cy="50" r="26" fill="${c}" ${S}/><path d="M50 4v12M50 84v12M4 50h12M84 50h12M18 18l8 8M74 74l8 8M82 18l-8 8M26 74l-8 8" fill="none" ${S}/>`};
export const THING=Object.keys(DRAW);
// One part of the picture {id, o: the kind of thing, x, y, w, h}, 320 x 230. pick: a button for the board.
const one=(p,c,pick)=>`<g ${pick?`data-p="${p.id}" id="p-${p.id}" role="button"`:''}>${pick?`<path d="M${p.x} ${p.y}h${p.w}v${p.h||p.w}h-${p.w}z" fill="#fff" fill-opacity="0"/>`:''}<svg x="${p.x}" y="${p.y}" width="${p.w}" height="${p.h||p.w}" viewBox="0 0 100 100" ${p.h?'preserveAspectRatio="none"':''}>${DRAW[p.o](c||'#fff')}</svg></g>`;
export const drawing=(parts,col={},pick,ground)=>`<svg class="draw11" viewBox="0 0 320 230" ${pick?'':'aria-hidden="true"'}><path d="M0 0h320v230H0z" fill="#eefaff"/>${ground||''}${parts.map(p=>one(p,PAINT[col[p.id]],pick)).join('')}</svg>`;
export const TABLE='<path d="M24 118h140v10H24zM36 128h9v84h-9zM143 128h9v84h-9z" fill="#c98f55"/>';
// ---- Paper with fold lines, 100 x 100. lines: [x1, y1, x2, y2] ----
const SHAPE={sq:'M12 12h76v76H12z',rect:'M4 24h92v52H4z',circle:'M50 10a40 40 0 010 80 40 40 0 010-80z',tri:'M50 10L92 88H8z',heart:'M50 88Q8 58 12 32 22 10 50 32 78 10 88 32 92 58 50 88z',arrow:'M6 36h46V14l42 36-42 36V64H6z',A:'M40 10h20l28 80H70l-6-18H36l-6 18H12z',B:'M16 10h42q24 0 24 20 0 14-12 19 16 5 16 21 0 20-26 20H16z',leaf:'M10 50Q50 4 90 50 50 96 10 50z'};
export const paper=(k,lines)=>`<svg viewBox="0 0 100 100" aria-hidden="true"><path d="${SHAPE[k]}" fill="#ffd98a" stroke="#d9730f" stroke-width="3" stroke-linejoin="round"/><path d="${lines.map(l=>`M${l[0]} ${l[1]}L${l[2]} ${l[3]}`).join('')}" stroke="#c2203c" stroke-width="3.500" stroke-dasharray="6 5" stroke-linecap="round"/></svg>`;
// ---- Dots: n x n points, 300 x 300 ----
export const dotAt=(n,x,y)=>[(x+.5)*300/n,(y+.5)*300/n];
export const figure=(n,l,close)=>l.length?`<path d="M${l.map(([x,y])=>dotAt(n,x,y).join(' ')).join('L')}${close?'z':''}" fill="${close?'#ffd23e':'none'}" fill-opacity=".65" stroke="#e8452c" stroke-width="7" stroke-linejoin="round" stroke-linecap="round"/>`:'';
export const dotted=(n,l,close=1,back='')=>`<svg class="dotb11" viewBox="0 0 300 300" aria-hidden="true"><path d="M0 0h300v300H0z" fill="#fffdf7"/>${back}${figure(n,l,close)}${Array.from({length:n*n},(_,i)=>{const[x,y]=dotAt(n,i%n,i/n|0);return`<circle cx="${x}" cy="${y}" r="7" fill="#12343b"/>`}).join('')}</svg>`;
