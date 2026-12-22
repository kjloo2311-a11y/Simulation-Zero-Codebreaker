'use strict';
// Trusted controller boundary. No arbitrary text or secret-bearing payload is returned.
const limits={Easy:Infinity,Normal:3,Hard:2,Expert:1,Nightmare:0,Daily:3};
const free={number:{count:['Easy','Normal','Daily'],trend:['Easy','Normal','Hard','Daily'],ig:['Easy']},cipher:{frequency:['Easy','Normal','Daily'],structure:['Easy','Normal','Daily']}};
function create(level,protocol,initialActors=['ECHO']){
 if(!Array.isArray(initialActors)||!initialActors.length||initialActors.some(a=>!['ECHO','VERITAS'].includes(a)))throw Error('Invalid actors');
 if(!Object.hasOwn(limits,level)||!Object.hasOwn(free,protocol))throw Error('Invalid policy');
 const ids=new Set(),facts=new Set(),actors=new Set(initialActors);let spent=0;
 const allows=kind=>['generic','history'].includes(kind)||!!(Object.hasOwn(free[protocol],kind)&&free[protocol][kind].includes(level));
 return Object.freeze({allows,join(actor){if(!['ECHO','VERITAS'].includes(actor))return false;actors.add(actor);return true;},
 // A fact key must be canonicalized by the trusted hint engine, not the UI.
 recordHint(e){if(!e||e.verified!==true||e.kind!=='hint'||!actors.has(e.actor)||typeof e.id!=='string'||!e.id.trim()||typeof e.factKey!=='string'||!e.factKey.trim()||ids.has(e.id)||facts.has(e.factKey)||spent>=limits[level])return false;
 if(!['digit','position','direction','algorithm','key','mapping','fragment','method'].includes(e.factType))return false;
 if(!(protocol==='number'?['digit','position','direction']:['algorithm','key','mapping','fragment','method']).includes(e.factType))return false;
 ids.add(e.id);facts.add(e.factKey);spent++;return true;},
 // Only previously paid facts may be confirmed; no new fact is disclosed here.
 confirms(key){return facts.has(key);},
 snapshot(){return {spent,remaining:Number.isFinite(limits[level])?limits[level]-spent:null,ids:[...ids],factKeys:[...facts],actors:[...actors]};}
 });
}
module.exports={create};
