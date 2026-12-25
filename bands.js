// Which level each skill belongs to. Set by the family on 24 December 2026:
// 0 Basic = kindergarten to Standard 2, 1 Medium = Standard 3 and 4, 2 Hard = Standard 5 and 6.
// One digit per skill, in the order of the topic's list. This list wins over the d or tiers written next to a skill.
// A skill without a digit here, such as one added later, keeps its own d.
export const BAND={
// Maths
count:'00000 000000 11122 0 11',baca:'0000000 00000 11 1111',kata:'0000000000001111112222',value:'0000000 1111',plus:'00000 00000 1111',minus:'0000 0000 1111',
times:'00000 1111 11122',divide:'0000 111 1112',sempoa:'000000 0000111 11122 00000 1',kilat:'0000 11 122',word:'00000 0011 01 111112',
frac:'0000 111 11122',shape:'0000 000 1 11112',pattern:'0000 00111 2 1',time:'0000 000 1 1111',money:'000 00 111111',measure:'000 00 1 111',
data:'000 00 1 1111',tikus:'00000 00001 12121',bola:'00000 00001 12121',klas:'000 000 00001 12121 10',dapur:'0000 11122',
roket:'000 001 1112',menara:'000 0112122',nada:'000 0000 1121',jig:'000 000 1111',cross:'000 0111 21',maze:'000 0010 121',
gerbang:'0000 111 222',lompat:'00000 1111 222',sepuluh:'0000 111 222',timbang:'0000 111 222',rangka:'0000 111 22',
// English
letters:'000000 00000 1111 2',read:'000000 0000101 11122',small:'0000000 0001 111',words:'0000000 000000000 111112',
colour:'000000 000111122',sight:'0000 00101 1122',adj:'0000 0011 1122',verb:'0000 000 11 1112',say:'0000 00 11112 22',
talk:'0000 00111 222',gram:'0000 000101 112112',listen:'000000 00000 111',write:'000000 00 000000 000 111122',spell:'00000 000 111 122 22',
story:'000000000000000000000000 1111111111111111 22222222',numw:'00000 1000112',
ecount:'00000 00000 1112 0000 01121',emath:'0000 011111222',shop:'00011100112',sent:'000000 0 111 22',match:'0000 000 11221',
jumble:'000 000 1122',join:'0000 000 111 21',fill:'000 001 1122',xword:'000 011122',emaze:'000 000 112 00 0 0 111 22',
mole:'000000 01000111212',basket:'000000 01000111212',sorts:'000000 01000111212',piano:'0000 0011 1122',kitchen:'000 011 212',
first:'000000000000011112222',canlet:'00000000001111222',
home:'00000000000 11111 222',rocketE:'000 011 122',tower:'000 0011 22',pop:'000000 0000 0101 21 22',
// Informatics
arah:'00000 00111 11222',polakode:'000 0011 122',urut:'000 0011 1122',jika:'000 0011 122',alat:'000 011 12',aman:'000 001 122',pintar:'00 011 22',benda:'000001112',kom:'00001112',inet:'0001112',catat:'0000111222',alir:'00001122',
// Pancasila
sila:'0000 011 122',garuda:'000 011 22',nilai:'000 011 12',aturan:'000 011 22',beda:'00 011 22',negeri:'00 011 122',lahir:'0 011 222',gotong:'00 011 22',
// Art and culture
warna:'00 011 2',rupa:'00 01 2',solmi:'000 011 22',irama:'00 01 12',musik:'00 01 12',tari:'00 011 122',adat:'00 011 122',
// Arabic
arh:'00000 001 12',arb:'000 0111 122',ars:'0000 0111 22',arr:'000 0011 122',ark:'000 0011 1 22',ara:'0000 00111 22',arg:'000 001111 22',arn:'0000 0111 122',arl:'000 01111 22',
// Javanese
jws:'0000 1111 22 0 11',jwb:'0000 1111 22 1',jww:'00000 1111 222',jwk:'000 1111 222',jwo:'0000 1111 22',jwl:'000 1111 22 00 1',jwu:'000 11111 22',jwa:'00000 1111 2222',jwt:'00 1111 2 0 1 2',
// Fikih and PAI
fkr:'00000111222',fks:'000011122',fkb:'000011122',fki:'000011122',fkw:'0000011111222',fkt:'00001111222',fkh:'000011122',pim:'00000111122',pts:'000011122',pad:'000011122'};
for(const k in BAND)BAND[k]=BAND[k].replace(/ /g,'');
