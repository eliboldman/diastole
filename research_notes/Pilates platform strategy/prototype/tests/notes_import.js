// [line, want: null=heading (not an exercise) or {n:name regex,q:springs,m:minutes or undefined,two}]
const T=[['WARM UP',null],['Warm-up (8 min):',null],['Main block',null],['Tues 9am North',null],['Side A',null],
['Footwork - 2 red 1 blue - 7 min',{n:/^Footwork/,q:'rrb',m:7}],['Footwork 2R 1B x10 each position',{n:/^Footwork/,q:'rrb'}],['footwork (2R+1B) heels, toes, V',{n:/^footwork/i,q:'rrb'}],
['Bridging 1 red + 1 blue',{n:/^Bridging/,q:'rb'}],['Hundred on R+B',{n:/^Hundred/,q:'rb'}],['Long stretch - red & blue',{n:/^Long stretch/,q:'rb'}],['Scooter 1R L/R 3 mins',{n:/^Scooter/,q:'r',m:3,two:true}],
['Scooter each leg, 1 red',{n:/^Scooter/,q:'r',two:true}],['Mermaid B 90 sec',{n:/^Mermaid/,q:'b',m:2}],['Elephant 1:30 RB',{n:/^Elephant$/,q:'rb',m:2}],['Plank 30s',{n:/^Plank$/,q:'',m:1}],
['Kneeling arms, blue spring, 10 reps',{n:/^Kneeling arms/,q:'b'}],['Chest expansion 8-10 reps',{n:/^Chest expansion$/,q:''}],['Teaser x5',{n:/^Teaser$/,q:''}],['3x10 squats on platform',{n:/^squats on platform$/i,q:''}],
['Feet in straps: circles, frogs, openings 2R',{n:/^Feet in straps/,q:'rr'}],['Knee stretches 1 heavy 1 light',{n:/^Knee stretches$/,q:null}],['Short box - no springs',{n:/^Short box/,q:''}],['Breathing 2 min',{n:/^Breathing/,q:'',m:2}],
['☐ Side splits 1Y',{n:/^Side splits$/,q:'y'}],['✅ Lunges w/ arms, 1 green, 4min/side',{n:/^Lunges w\/ arms$/,q:'g',m:8,two:true}],['Green band pulls 3 min',{n:/^Green band pulls$/,q:'',m:3}],['Blue ball squeeze',{n:/^Blue ball squeeze$/,q:''}],['Playlist: chill tues',null]];
const H=[['Thursday flow - Harbour',null],['COOL DOWN',null],['Abs:',null],['Music: new mix',null],['Side 2',null],['remember towels!!',null],
['Footwork (toes/arches/heels/tendon stretch) 3 springs',{n:/^Footwork/,q:null}],['4) Hundred  1r1b  3min',{n:/^Hundred/,q:'rb',m:3}],['bridging w/ ball, 2 reds and a blue',{n:/^bridging w\/ ball/i,q:'rrb'}],['Running 2R1B 1 minute',{n:/^Running$/,q:'rrb',m:1}],
['Long box: pulling straps 1 blue x8',{n:/^Long box/,q:'b'}],['Swan on box 1B',{n:/^Swan on box$/,q:'b'}],['Plank to pike 1R 45 secs',{n:/^Plank to pike$/,q:'r',m:1}],['Down stretch (1R 1B)',{n:/^Down stretch$/,q:'rb'}],
['Standing splits 1 yellow per side 2 mins',{n:/^Standing splits$/,q:'y',two:true}],['Scooter 1R1B R then L',{n:/^Scooter/,q:'rb',two:true}],['- [ ] Mermaid, one blue',{n:/^Mermaid/,q:'b'}],['Reverse lunge 12 reps each leg G',{n:/^Reverse lunge$/,q:'g',two:true}],
['Single leg footwork 1R1B 2 min/leg',{n:/^Single leg footwork$/,q:'rb',m:4,two:true}],['Frogs 2R, 10x',{n:/^Frogs$/,q:'rr'}],['Roll-down',{n:/^Roll-?\s?down/,q:''}],['Arms facing front: hug a tree, salute (blue)',{n:/^Arms facing front/,q:'b'}],['Rowing series 1B or 1Y',{n:/^Rowing series/,q:null}],['5 min footwork RRB',{n:/^Footwork/i,q:'rrb',m:5}],['Stomach massage round/flat/reach 2R1B',{n:/^Stomach massage/,q:'rrb'}]];
const s=require('fs').readFileSync(process.argv[2],'utf8');const g=(a,b)=>s.slice(s.indexOf(a),s.indexOf(b));
const read=new Function(g('const L=','function read')+g('function read','const B=')+';return [read,L]')();const[rd,L]=read;for(const[nm,T_]of[['tuned',T],['HELD OUT',H]]){let bad=0;
for(const[l,w]of T_){const r=rd(l)[0];let e=[];if(!w){if(r)e.push('heading became '+r.name)}else if(!r)e.push('dropped');else{if(!w.n.test(r.name))e.push('name='+r.name);if(w.q!==null&&r.q!==w.q)e.push('springs='+r.q);if(w.m&&r.m!==w.m)e.push('min='+r.m);if(!!w.two!==!!r.two)e.push('two='+r.two)}
 if(e.length){bad++;console.log('MISS',JSON.stringify(l),e.join(' | '))}}
console.log(nm,`${T_.length-bad}/${T_.length} lines read correctly`);
}