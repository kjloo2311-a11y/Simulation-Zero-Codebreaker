const assert=require('node:assert/strict'),D=require('./engine'),P=D.P,zero=()=>0;
let count=0;
for(const [id,rule] of Object.entries(D.RE.rules)){
 const pair=[['Glitch','Sentinel'],['Observer','Paradox'],['Original','Origin'],['Dry Wit','Judicial'],['Analytical','Rational']][+id.slice(2)-1];
 const [echo,veritas]=pair;
 for(const patch of [{authorized:false},{terminal:true},{dual:false},{type:'forged'}]){
  const re=D.RE.create({echo,veritas,rng:zero});
  assert.equal(re.evaluate({round:1,dual:true,type:rule[1],authorized:true,jointVerified:true,...patch}),null);count++;
 }
 if(id==='RE05')assert(!D.RE.create({echo,veritas,rng:zero}).evaluate({round:1,dual:true,type:rule[1],authorized:true,jointVerified:false}));
 const s=D.start('Dual AI',...pair),memory=[],history=[{guess:'4567',A:0,B:0}];
 D.turn(s,4,'number','Balanced',history,memory,zero);
 if(!s.event){
 history.push({guess:'0123',A:0,B:4});
 D.turn(s,4,'number','Balanced',history,memory,zero)
 }
 assert.equal(s.event,id);console.log(id,rule[1],'verified');
}
for(const bad of ['0000','1','abcd','12345']){
 const s=D.start('Dual AI','Calm','Precise');assert.throws(()=>D.turn(s,0,'number','Balanced',[{guess:bad,A:0,B:0}],[],zero));count++
}
for(const [i,n] of [10,3,2,1,0,3].entries())for(const k of ['number','cipher']){
 const s=D.start('Adaptive AI','Calm','Rational',zero),b=D.ledger(s,i,k);
 for(let j=0;j<n;j++)assert(b.pay('id'+j));
 if(i)assert(!b.pay('over'));
 const rows=[],memory=[];
 for(let j=0;j<3;j++){
 rows.push(k==='number'?{guess:'4567',A:0,B:0}:{guess:'WRONG',correct:false});
 const r=D.turn(s,i,k,'Detailed',rows,memory,j===2?zero:()=>.99);
 if(j===2){assert(s.joined);assert.deepEqual(r.turns,[3,3]);assert.equal(r.budget.spent,n);assert.equal(r.budget.actors.length,2)}
 }
}
console.log('Rejected invalid or unauthorized inputs',count,'and unverified consensus. Delayed joins and shared limits checked for both protocols across six levels.');
