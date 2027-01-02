// Scores importer.js on lines gathered from published class notes. node tests/real_lines.js [show]
// Publishers are split in two by hash: "tune" may be looked at while fixing, "held" may not.
const fs=require('fs'),path=require('path'),vm=require('vm');const d=path.resolve(__dirname,'..');const L=JSON.parse(fs.readFileSync(d+'/../experiments/note_lines.json'));const rows=Array.isArray(L)?L:L.lines;
const src=fs.readFileSync(d+'/src.html','utf8');const base=src.slice(src.indexOf('const BASE='),src.indexOf('\n',src.indexOf('const BASE=')));const col=src.match(/COL=\{[^}]*\}/)[0];
const read=vm.runInNewContext(`const ${col};${base}\n${fs.readFileSync(d+'/importer.js','utf8')}\n;(t=>{const a=read(t);return JSON.stringify({a,s:a.skipped})})`);
const host=u=>{try{return new URL(u).hostname.replace(/^www\./,'')}catch{return String(u)}},H=s=>[...s].reduce((h,c)=>(h*31+c.charCodeAt(0))>>>0,7);const R={};
const W=t=>String(t||'').toLowerCase().replace(/[’']/g,'').match(/[a-z0-9.]+/g)||[];
for(const r of rows){const g=H(r.publisher||host(r.source))%2?'held':'tune',k=(r.provenance=='retyped_from_description'?'retyped ':'genuine ')+g,q=R[k]??={lines:0,exercises:0,'name right':0,'springs right':0,'spring words kept':0,'wrong colour':0,'time right':0,'settings lines':0,'joined to move above':0,'headings, comments':0,'kept out of moves':0};q.lines++;const e=r.expect,w=[];
 if(!e&&r.kind=='setting'){q['settings lines']++;const o=JSON.parse(read('Footwork\n'+r.line));if(o.a.length==1&&!o.s.length)q['joined to move above']++;else w.push('setting became a move')}
 else if(!e){q['headings, comments']++;const o=JSON.parse(read('Footwork\n'+r.line));if(o.a.length==1)q['kept out of moves']++;else w.push('made a move: '+o.a[1].name)}
 else{q.exercises++;const o=JSON.parse(read(r.line)),x=o.a[0];if(!x)w.push('missed');else{const all=W([x.name,x.note,x.full].join(' ')),nm=x.x>=0?W(x.name+' '+x.note+' '+r.line):W(x.name),en=W(e.name);if(o.a.length==1&&en.every(z=>nm.includes(z))&&W(x.name).length<=en.length+2)q['name right']++;else w.push('name: '+x.name);
  const es=[...(e.springs||'')].sort().join(''),gs=[...(x.q||'')].sort().join('');if(es==gs)q['springs right']++;else{w.push('springs '+(gs||'none')+' not '+(es||'none'));if(gs)q['wrong colour']++}
  if(!e.springs_text||es&&es==gs||W(e.springs_text).every(z=>all.includes(z)))q['spring words kept']++;else w.push('lost "'+e.springs_text+'"');
  if(e.minutes==null||x.m==Math.max(1,Math.ceil(e.minutes))||e.sides&&x.m==Math.max(1,Math.ceil(e.minutes*2)))q['time right']++;else w.push('minutes '+x.m+' not '+e.minutes)}}
 if(w.length&&process.argv[2]&&g=='tune')console.log(k,'|',w.join('; '),'|',r.line.slice(0,120))}
console.table(R)
