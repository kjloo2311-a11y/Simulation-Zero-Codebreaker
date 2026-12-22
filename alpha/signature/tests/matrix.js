const fs=require('fs'),assert=require('node:assert/strict'),D=require('./engine'),{P,C,RE}=D;
const html=fs.readFileSync('Simulation-Zero-V4.0-Alpha-Signature.html','utf8');
assert(html.includes(fs.readFileSync('tests/engine.js','utf8').split('\nmodule.exports=D;')[0]));
const zero=()=>0, batches=[],events={};let index=0;
const cases=Array.from({length:30},()=>[]);
for(const e of P.echo)for(const {id:v} of P.profiles)for(const c of C.configs)for(const [i,l] of C.levels.entries())for(const k of ['number','cipher'])for(const m of C.modes)cases[Math.floor(index++/490)].push([e,v,c,i,k,m]);
for(const [batch,list] of cases.entries()){
 const b={batch,passed:0,failed:0,rounds:0,joins:0,dialogues:0,errors:[]};
 for(const args of list)try{
 const [e,v,c,i,k,m]=args,num=k==='number',quiet=['Silent','On Demand'].includes(m),memory=[];
 for(const win of [true,false]){
 const s=D.start(c,e,v,zero),rows=[],limit=C.limits[i],len=win?2:limit;
 let ledger=D.ledger(s,i,k);
 assert.equal(ledger.pay('a'),i!==4);assert(!ledger.pay('a'));
 for(let j=1;j<=len;j++){
 const end=j===len,ok=end&&win;
 rows.push(num?ok?{guess:'0123',A:4,B:0}:j===1?{guess:'4567',A:0,B:0}:{guess:'8901',A:0,B:2}:{guess:ok?'ZERO':'WRONG',correct:ok});
 const recent=memory.slice(),r=D.turn(s,i,k,m,rows,memory,zero);b.rounds++;
 assert.equal(r.result,end?win?'win':'loss':null);
 if(end||quiet){assert.equal(s.lines.length,0);assert.equal(s.event,null)}
 if(!end){
 assert.deepEqual(r.budget.actors,s.actors);assert.equal(r.budget.spent,i===4?0:1);assert.deepEqual(r.turns,s.actors.map(()=>j));
 if(c==='Adaptive AI'&&!quiet)assert.equal(s.actors.length,2);
 if(s.joined)b.joins++;
 if(s.event){assert(num&&s.actors.length===2&&r.type===RE.rules[s.event][1]);events[s.event]=(events[s.event]||0)+1}
 for(const id of s.lines){let d=D.live.find(x=>x.id===id);assert(s.actors.includes(d.speaker)&&d.text.en&&d.text.zh);assert(!recent.slice(-5).includes(id));recent.push(id);b.dialogues++}
 }
 }
 assert.throws(()=>D.turn(s,i,k,m,rows,memory));assert(!ledger.pay('b'));
 }
 b.passed++
 }catch(err){b.failed++;if(b.errors.length<3)b.errors.push({args,error:err.message})}
 batches.push(b);fs.writeFileSync('evidence/batch-'+String(batch).padStart(2,'0')+'.json',JSON.stringify(b))
}
const results={events,batches};for(const key of ['passed','failed','rounds','joins','dialogues'])results[key]=batches.reduce((n,b)=>n+b[key],0);
fs.writeFileSync('evidence/results.json',JSON.stringify(results,null,2));console.log({...results,batches:undefined});assert.equal(results.passed,14700);
