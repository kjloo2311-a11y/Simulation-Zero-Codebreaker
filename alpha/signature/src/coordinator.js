// Public feedback only. No puzzle objects, targets, or callbacks into the game.
const E='ECHO',V='VERITAS',live=bindings.filter(d=>d.live),cache=new Map();
const universe=Array.from({length:10000},(_,i)=>String(i).padStart(4,'0')).filter(s=>new Set(s).size===4);
function assess(rows,actor,protocol){
 if(protocol==='cipher'){
  if(actor===E)return {turns:rows.length,rejected:[...new Set(rows.filter(x=>!x.correct).map(x=>x.guess))]};
  const counts=new Map();
  for(const row of rows)if(!row.correct)counts.set(row.guess,(counts.get(row.guess)||0)+1);
  return {turns:rows.length,duplicates:[...counts.values()].some(n=>n>1),distinct:counts.size};
 }
 const key=actor+JSON.stringify(rows);
 if(!cache.has(key)){
  const pool=actor===V?VR.evidence(rows):universe.filter(s=>rows.every(r=>{
   let a=0,hits=0;for(let i=0;i<4;i++){a+=+(s[i]===r.guess[i]);hits+=+s.includes(r.guess[i])}
   return a===r.A&&hits===a+r.B
  }));
  if(!pool.length)throw Error('Impossible feedback');
  if(cache.size>=64)cache.delete(cache.keys().next().value);
  cache.set(key,pool);
 }
 return cache.get(key)
}
function classify(rows,protocol,e,v,pair){
 if(protocol!=='number'||!e||!v)return null;
 const n=rows.length,digits=[...'0123456789'];
 const same=e.length===v.length&&e.every((s,i)=>s===v[i]);
 if(!same)return null;
 if(pair==='RE01'&&n>1&&!v.includes(assess(rows.slice(0,-1),E,protocol)[0]))return 'Correction';
 if(pair==='RE02'&&e.length>1&&v.includes(e[0])&&v.includes(e[1]))return 'Hypothesis Testing';
 if(pair==='RE03'&&n>=2)return 'Evidence Comparison';
 const fixed=digits.some(d=>v.every(x=>!x.includes(d))&&e.every(x=>!x.includes(d)));
 if(pair==='RE04'&&fixed&&digits.some(d=>e.some(x=>x.includes(d))&&e.some(x=>!x.includes(d))))return 'Strategy Conflict';
 if(pair==='RE05'&&fixed)return 'Agreement';
 return null
}
function start(config,echo,veritas,rng=Math.random){
 if(!C.configs.includes(config))throw Error('configuration');
 P.chemistry(echo,veritas);
 const actors=config==='Dual AI'?[E,V]:[config==='ECHO Only'?E:config==='VERITAS Only'?V:rng()<.5?E:V];
 return {config,echo,veritas,actors,round:0,end:false,lines:[],facts:[],event:null,joined:false}
}
function ledger(s,index,protocol){
 const b=B.create(C.levels[index],protocol,s.actors);
 const charge=key=>b.recordHint({actor:s.actors[0],kind:'hint',verified:true,id:key,factKey:key,factType:protocol==='number'?'direction':'fragment'});
 for(const key of s.facts)if(!charge(key))throw Error('ledger');
 return {allows:b.allows,snapshot:b.snapshot,pay(key){if(s.end||!charge(key))return false;s.facts.push(key);return true}}
}
function turn(s,index,protocol,mode,publicRows,memory,rng=Math.random){
 const n=publicRows.length,limit=C.limits[index],level=C.levels[index],number=protocol==='number';
 if(s.end||n!==s.round+1||n>limit||!level||!C.modes.includes(mode)||(!number&&protocol!=='cipher'))throw Error('Invalid turn');
 const rows=publicRows.map(({guess,A,B,correct})=>{
 if(typeof guess!=='string'||(number?!/^\d{4}$/.test(guess)||new Set(guess).size!==4||!Number.isInteger(A)||!Number.isInteger(B)||A<0||B<0||A+B>4:!(/^[A-Z ]{1,80}$/.test(guess))||typeof correct!=='boolean'))throw Error('Invalid evidence');
 return number?{guess,A,B}:{guess,correct}
 });
 const last=rows.at(-1),win=number?last.A===4:last.correct;
 s.round=n;s.lines=[];s.event=null;s.joined=false;s.repeat=false;
 if(win||n===limit){s.end=true;return {result:win?'win':'loss'}}
 const events=n===limit-1?['last']:[];
 if(s.config==='Adaptive AI'&&s.actors.length===1&&rng()<C.probability(level,mode,n,events,true)){
 s.actors.push(s.actors[0]===V?E:V);s.joined=true
 }
 const states={};
 for(const actor of s.actors)states[actor]=assess(rows,actor,protocol);
 if(!number){
  const echoRepeat=states[E]&&states[E].rejected.length<n;
  const checked=states[V]?.duplicates;
  if(states[E]&&states[V]&&echoRepeat!==checked)throw Error('Inconsistent records');
  s.repeat=Boolean(checked??echoRepeat);
 }
 const dual=s.actors.length===2,quiet=['Silent','On Demand'].includes(mode);
 const type=classify(rows,protocol,states[E],states[V],P.chemistry(s.echo,s.veritas).encounterCandidate);
 const event=RE.create({echo:s.echo,veritas:s.veritas,rng}).evaluate({round:n,dual,type,authorized:!!type&&!quiet,terminal:false,jointVerified:number&&type==='Agreement'});
 s.event=event?.id||null;
 const debate=dual&&!quiet&&rng()<C.probability(level,mode,n,events);
 const min=[2,2,2,3,3,2][index],max=[2,3,4,5,6,4][index];
 const count=quiet?0:debate?(mode==='Minimal'?2:min+Math.floor(rng()*(max-min+1))):s.actors[0]===V?1:0;
 for(let i=0;i<count;i++){
 const actor=s.actors[i%s.actors.length];
 const allowed=actor===E?['debate','hypothesis']:debate?['debate','verification','hypothesis']:['verification','hypothesis'];
 const pool=live.filter(d=>d.speaker===actor&&allowed.includes(d.event)&&!memory.slice(-5).includes(d.id)&&!s.recent?.some(x=>x.id===d.id&&n-x.n<d.cooldown));
 if(!pool.length)break;
 const offset=actor===V?P.profiles.findIndex(p=>p.id===s.veritas):P.echo.indexOf(s.echo);
 const d=pool[(offset+Math.floor(rng()*pool.length))%pool.length];
 s.lines.push(d.id);memory.push(d.id);if(memory.length>5)memory.shift();
 s.recent=[...(s.recent||[]).filter(x=>n-x.n<3),{id:d.id,n}]
 }
 return {type,debate,turns:s.actors.map(a=>number?n:states[a].turns),budget:ledger(s,index,protocol).snapshot(),result:null}
}
module.exports={start,turn,ledger,P,C,RE,live};
