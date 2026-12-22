const levels=['Easy','Normal','Hard','Expert','Nightmare','Daily'];
const modes=['Silent','Minimal','Balanced','Detailed','On Demand'];
const configs=['ECHO Only','VERITAS Only','Random AI','Dual AI','Adaptive AI'];
const bonus={repeat:15,stagnation:20,major:15,refuted:25,disagreement:20,last:30};
const limits=[10,8,6,5,4,8], hints=[Infinity,3,2,1,0,3];
function probability(level,mode,round,events=[],arrival=false){const i=levels.indexOf(level);if(i<0||!modes.includes(mode)||!Number.isInteger(round)||round<1||round>limits[i])throw Error('Invalid context');if(mode==='Silent'||mode==='On Demand'||round===limits[i])return 0;const e=Math.max(0,...events.map(x=>bonus[x]||0));if(mode==='Minimal'&&!e&&!arrival)return 0;const p=round/limits[i], progress=p<=.25?0:p<=.5?10:p<=.75?20:30;return Math.min(90,([10,20,35,50,65,30][i]*(arrival?0:1)+(arrival?[5,15,30,45,60,25][i]:0)+progress+e+(mode==='Detailed'?15:0))*(mode==='Minimal'?.5:1))/100;}
module.exports={levels,modes,configs,limits,probability}
