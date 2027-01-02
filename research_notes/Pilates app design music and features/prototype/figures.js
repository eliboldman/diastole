// Exercise figures: joint positions, drawn by one function. Footbar is on the right. y grows downward; carriage top is 86, floor 98.
// h head, s shoulder, p hip, k knee, f foot, e elbow, w wrist; 2 = other limb; b spine bend; car = carriage start; x = extras
const POSE={
breath:{h:[47,78],s:[62,79],p:[102,80],k:[124,54],f:[142,83],e:[80,83],w:[97,84],car:34},
foot:{h:[41,78],s:[56,79],p:[95,80],k:[126,52],f:[166,52],e:[74,83],w:[92,84],car:28},
bridge:{h:[41,80],s:[55,80],p:[98,58],k:[132,44],f:[166,52],e:[74,84],w:[92,84],b:-4,car:28},
hundred:{h:[49,60],s:[62,71],p:[99,80],k:[130,58],f:[160,37],e:[82,68],w:[104,67],b:7,car:38,x:'strap'},
straps:{h:[46,78],s:[61,79],p:[101,79],k:[120,46],f:[138,12],e:[80,83],w:[97,84],car:34,x:'fstrap'},
kneel:{h:[97,3],s:[97,20],p:[99,54],k:[101,83],f:[132,84],e:[79,34],w:[60,42],car:62,x:'strap'},
scooter:{h:[157,5],s:[144,18],p:[108,42],k:[124,68],f:[118,96],k2:[92,66],f2:[58,78],e:[158,35],w:[168,50],car:36},
mermaid:{h:[127,30],s:[112,44],p:[94,78],k:[124,82],f:[98,84],e:[140,52],w:[167,50],e2:[134,16],w2:[158,20],b:-9,car:56},
pull:{h:[38,46],s:[54,53],p:[97,56],k:[127,56],f:[158,54],e:[74,64],w:[94,64],b:5,car:40,x:'long'},
lunge:{h:[126,4],s:[122,22],p:[112,58],k:[146,62],f:[146,96],k2:[84,82],f2:[56,82],e:[144,38],w:[167,50],car:44},
roll:{h:[136,84],s:[128,66],p:[104,46],k:[107,72],f:[106,96],e:[126,80],w:[120,93],b:-13,car:20,nobar:1},
short:{h:[70,8],s:[78,23],p:[98,54],k:[126,55],f:[156,73],e:[96,34],w:[80,36],b:7,car:58,x:'short'},
plank:{h:[172,16],s:[158,25],p:[108,50],k:[80,66],f:[52,81],e:[163,38],w:[168,50],car:38},
side:{h:[43,70],s:[58,76],p:[97,76],k:[130,56],f:[166,52],k2:[120,82],f2:[100,84],e:[50,84],w:[36,82],car:28},
twist:{h:[95,26],s:[95,43],p:[96,79],k:[124,76],f:[102,84],e:[76,44],w:[57,45],e2:[115,42],w2:[134,41],car:56},
elephant:{h:[141,60],s:[134,44],p:[104,20],k:[100,52],f:[95,83],e:[152,48],w:[168,50],b:-3,car:52},
knees:{h:[145,32],s:[131,37],p:[93,56],k:[101,83],f:[71,84],e:[150,45],w:[168,50],b:-8,car:50},
teaser:{h:[72,20],s:[79,35],p:[98,79],k:[130,52],f:[160,26],e:[100,38],w:[122,36],b:4,car:56}};
const BUILD=[[15,12,9,7,8],[18,14,10,8,8.5],[21,16,12,9,8.5]];
function figure(id,build=1,eq=true){const o=POSE[id];if(!o)return'';const[t,th,sh,ar,hd]=BUILD[build%3],P=a=>a.join(' '),
 ln=(d,w)=>`<path d="${d}" stroke="var(--keyline,#fff)" stroke-width="${w+3.5}"/><path d="${d}" stroke-width="${w}"/>`,
 mx=(o.s[0]+o.p[0])/2,my=(o.s[1]+o.p[1])/2,dx=o.p[0]-o.s[0],dy=o.p[1]-o.s[1],l=Math.hypot(dx,dy)||1,b=(o.b||0)*2,c=[mx+dy/l*b,my-dx/l*b];
 let e='';if(eq){e=`<g stroke="var(--kit,#827c8c)" fill="none" stroke-width="2.6"><path d="M8 98H190"/><path d="M${o.car} 89H${o.car+78}" stroke-width="5"/>${o.nobar?'':'<path d="M182 98L168 53"/><path d="M164 53h9" stroke-width="5"/>'}`;
  if(o.x=='long')e+='<rect x="44" y="65" width="76" height="20" rx="3"/>';if(o.x=='short')e+='<rect x="84" y="65" width="30" height="20" rx="3"/>';
  if(o.x=='strap')e+=`<path d="M12 62L${P(o.w)}" stroke-width="1.8"/>`;if(o.x=='fstrap')e+=`<path d="M12 62L${P(o.f)}" stroke-width="1.8"/>`;e+='</g>'}
 const leg=(k,f)=>`<path d="M${P(o.p)}L${P(k)}L${P(f)}" stroke="var(--keyline,#fff)" stroke-width="${th+3}"/><path d="M${P(o.p)}L${P(k)}" stroke-width="${th}"/><path d="M${P(k)}L${P(f)}" stroke-width="${sh}"/>`;
 return`<g fill="none" stroke-linecap="round" stroke-linejoin="round">${e}<g stroke="currentColor">${o.w2?ln(`M${P(o.s)}L${P(o.e2)}L${P(o.w2)}`,ar):''}${o.k2?leg(o.k2,o.f2):''}${leg(o.k,o.f)}<path d="M${P(o.s)}Q${P(c)} ${P(o.p)}" stroke-width="${t}"/><path d="M${P(o.s)}L${P(o.h)}" stroke-width="${ar}"/>${ln(`M${P(o.s)}L${P(o.e)}L${P(o.w)}`,ar)}</g><circle cx="${o.h[0]}" cy="${o.h[1]}" r="${hd}" fill="currentColor"/></g>`}
if(typeof module!='undefined')module.exports={POSE,figure};
