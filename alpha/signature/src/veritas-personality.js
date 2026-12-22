'use strict';
const profiles=Object.freeze([
 ['Rational','理性',30,false],['Skeptical','质疑',25,false],['Precise','精确',20,false],['Judicial','裁决',15,false],['Paradox','悖论',5,true],['Sentinel','监察者',4,true],['Origin','原始人格',1,true]
].map(([id,zh,weight,hidden])=>Object.freeze({id,zh,weight,hidden})));
const echo=['Calm','Dry Wit','Mysterious','Analytical','Glitch','Observer','Original'];
function select({manual=null,previous=null,rng=Math.random}={}){
 if(manual!==null){const p=profiles.find(p=>p.id===manual&&!p.hidden);if(!p)throw Error('Invalid manual personality');return p.id;}
 const pool=profiles.filter(p=>p.id!==previous), total=pool.reduce((s,p)=>s+p.weight,0), r=rng();if(!Number.isFinite(r)||r<0||r>=1)throw Error('Invalid random value');let n=r*total;for(const p of pool){n-=p.weight;if(n<0)return p.id;}return pool.at(-1).id;
}
function create(options){return {personality:select(options),state:'Idle'};}
const rare={'Glitch|Sentinel':'RE01','Observer|Paradox':'RE02','Original|Origin':'RE03','Dry Wit|Judicial':'RE04','Analytical|Rational':'RE05'};
function chemistry(e,v){if(!echo.includes(e)||!profiles.some(p=>p.id===v))throw Error('Invalid pair');return {pair:e+'|'+v,encounterCandidate:rare[e+'|'+v]||null};}
module.exports={profiles,echo,select,create,chemistry};
