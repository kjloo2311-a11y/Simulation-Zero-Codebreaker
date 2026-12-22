'use strict';
const P=require('../dev02/veritas-personality');
const rules=Object.freeze({RE01:[.0032,'Correction','Signal Anomaly','信号异常'],RE02:[.0025,'Hypothesis Testing','Unseen Observer','未见观察者'],RE03:[.0002,'Evidence Comparison','Original Protocol','原始协议'],RE04:[.03,'Strategy Conflict','Logical Conflict','逻辑冲突'],RE05:[.06,'Agreement','Perfect Consensus','完美共识']});
// Trusted reasoning adapter supplies context; never expose its internal evidence.
function create({echo,veritas,rng=Math.random,unlocked=[]}){
 const id=P.chemistry(echo,veritas).encounterCandidate;
 if(!Array.isArray(unlocked)||unlocked.some(x=>!Object.hasOwn(rules,x)))throw Error('Invalid archive');
 const archive=new Set(unlocked);let last=0,ended=false;
 return Object.freeze({evaluate(e){
 if(!e||!Number.isSafeInteger(e.round)||e.round<=last||ended)return null;
 last=e.round;if(e.terminal){ended=true;return null;}
 if(!id||e.dual!==true||e.authorized!==true||e.type!==rules[id][1]|| (id==='RE05'&&e.jointVerified!==true))return null;
 const r=rng();if(!Number.isFinite(r)||r<0||r>=1)throw Error('Invalid RNG');
 if(r>=rules[id][0])return null;
 const first=!archive.has(id);archive.add(id);return {id,first,text:{en:rules[id][2],zh:rules[id][3]}};
 },archive:()=>[...archive]});
}
module.exports={create,rules};
