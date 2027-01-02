const ALIAS={breathing:0,'pelvic tilts':0,footwork:1,bridge:2,bridges:2,'pelvic curl':2,hundreds:3,'the hundred':3,'feet in straps':4,'kneeling chest expansion':5,mermaids:7,'eves lunge':9,lunge:9,'roll down':10,'short box':11,'short box series':11,plank:12,'side splits':-1,elephant:15,'knee stretch':16,'knee stretches':16,teaser:17};
const isHead=t=>{const k=t.replace(/\(.*?\)|\d+\s*min\w*/gi,'').replace(/[:\-–\s]+$/,'').trim();return/^(mon|tue|wed|thu|fri|sat|sun)[a-z]*\b/i.test(k)||/^(music|playlist|notes?|remember|props?|theme|level)\b/i.test(k)||/^(warm[- ]?up|cool[- ]?down|main( block| set)?|finisher|peak|(side|block|part|section|round)\s*(\d|[a-d]))$/i.test(k)||(/:\s*$/.test(t)&&k.split(' ').length<4)};
function read(text){let last=1;const skipped=[],out=[];text.split('\n').map(l=>l.trim()).filter(l=>/[a-z]{3}/i.test(l)).slice(0,60).forEach(l=>{
 let t=l.replace(/^(?:[-*•☐☑✅✔\uFE0F\s]|\[[ x]?\]|\d+[.)](?=\s))+/iu,''),q='',m=0;if(isHead(t)){skipped.push(l);return}
 const two=/(?:(?:both|each|per)\s+|\/)(?:side|leg|arm)s?\b|\bL\s*\/\s*R\b|\bR\s*\/\s*L\b|\b(R then L|L then R)\b/i.test(t),each=/(min\w*|m|sec\w*|s)\s*(\/|per|each)\s*(side|leg|arm)/i.test(t);
 t=t.replace(/,?\s*(?:(?:both|each|per)\s+|\/)(?:side|leg|arm)s?\b|\bL\s*\/\s*R\b|\bR\s*\/\s*L\b|\b(R then L|L then R)\b/gi,' ');
 t=t.replace(/\b(\d{1,2}):([0-5]\d)\b/,(_,a,b)=>{m=+a+b/60;return' '}).replace(/(\d+)\s*(?:minutes?|mins?|m)\b/i,(_,a)=>{m=m||+a;return' '}).replace(/(\d+)\s*(?:seconds?|secs?|s)\b/i,(_,a)=>{m=m||a/60;return' '});if(each)m*=2;
 const reps=[];t=t.replace(/\b\d+\s*x\s*\d+\b|\bx\s*\d+\b|\b\d+\s*x\b|\b\d+(?:\s*-\s*\d+)?\s*reps?\b/gi,r=>{reps.push(r.trim());return' '});
 const odd=[];t=t.replace(/\b(\d+\s*(heavy|medium|light)\b\s*)+|\b\d+\s*springs?\b|\b\d?\s*[rbyg]\s+or\s+\d?\s*[rbyg]\b/gi,r=>{odd.push('springs: '+r.trim());return' '});
 const put=(n,c)=>{q+=c.toLowerCase()[0].repeat(Math.min(5,n));return' '},num={a:1,one:1,two:2,three:3};
 t=t.replace(/\b(\d|a|one|two|three)\s*(red|blue|yellow|green)s?(?:\s+springs?)?\b/gi,(_,n,c)=>put(num[n.toLowerCase()]||+n,c)).replace(/(\d)\s*([rbyg])(?![a-z])/gi,(_,n,c)=>put(+n,c))
  .replace(/\b(red|blue|yellow|green)(?:\s*(?:&|\+|and)\s*(red|blue|yellow|green)\b|\s+springs?\b|(?=\s*[),]|\s*$))/gi,(_,c,d)=>{put(1,c);if(d)put(1,d);return' '})
  .replace(/(^|\s)([RBYG](?:\s*[+&]\s*[RBYG])+|[RBYG]{1,5})(?=\s|[),]|$)/g,(_,p,c)=>{[...c.replace(/[^RBYG]/g,'')].forEach(z=>put(1,z));return p});
 t=t.replace(/\(\s*[+&,]*\s*\)/g,' ').replace(/\s+(?:on|with|and)?\s*(?=[,:;(]|$)/gi,' ');
 const[h,...rest]=t.replace(/^[\s,:\-–]+/,'').split(/[,:;(]|\s[-–]+(?:\s|$)/),name=(h.replace(/[<>&"`]/g,'').replace(/'/g,'’').replace(/\s+/g,' ').replace(/[\s+\-–]+$/,'').trim().slice(0,50))||'Exercise',k=name.toLowerCase().replace(/-/g,' ');
 let x=ALIAS[k]??BASE.findIndex((y,i)=>y[0].toLowerCase()==k);if(x<0){const w=k.split(' ').filter(a=>a.length>3);x=BASE.findIndex((y,i)=>w.length>1&&w.every(a=>y[0].toLowerCase().includes(a)))}
 const same=x<0||BASE[x][0].toLowerCase().includes(k)||k=='footwork',note=[...(same?[]:['you wrote: '+name]),...rest,...reps,...odd].join(' ').replace(/[()+&<>]/g,' ').replace(/\s+/g,' ').trim().slice(0,80);
 if(x>=0)last=BASE[x][1];out.push({l,x,name,m:m?Math.max(1,Math.min(20,Math.ceil(m))):x>=0?BASE[x][2]:4,q:['r','b','y','g'].map(c=>[...q].filter(z=>z==c).join('')).join(''),two,note,b:last})});out.skipped=skipped;return out}

