const sessions=new WeakMap(),diamond='<div class="diamond" aria-hidden="true"></div>';
let config='Random AI',manualV=null,memory=[],classified=[],vSeen=[],lastV=null;
const vName=s=>t(s.veritas,D.P.profiles.find(x=>x.id===s.veritas).zh);
const labelAI=s=>s.actors.join(' · ');
const dataFor=k=>k==='number'?board:round;
function sessionFor(k){
 const o=dataFor(k);
 if(!sessions.has(o)){
  const s=D.start(config,D.P.echo[tones.indexOf(automatic?pick(previous[k]):tone)],D.P.select({manual:manualV,previous:lastV}));
  sessions.set(o,s);registerActors(k,s)
 }
 return sessions.get(o)
}
function registerActors(k,s){
 if(s.actors.includes('ECHO'))s.echo=D.P.echo[tones.indexOf(identify(k))];
 if(s.actors.includes('VERITAS')){lastV=s.veritas;if(!vSeen.includes(lastV))vSeen.push(lastV)}
}
function advance(k){
 const num=k==='number',s=sessionFor(k);
 const rows=num?history.map(x=>({guess:x.guess,A:x.a,B:x.b})):round.rows.map((guess,i)=>({guess,correct:round.won&&i===round.rows.length-1}));
 D.turn(s,num?level:ci,k,mode,rows,memory);
 if(s.joined)registerActors(k,s);
 if(s.event&&!classified.includes(s.event))classified.push(s.event)
}
function validAI(m,n,index,k,used,final){
 if(!m.ai){
 if(!n&&!used&&!m.persona)return null;
 const s=D.start('ECHO Only',D.P.echo[Math.max(0,tones.findIndex(a=>a[0]===m.persona))],'Rational');
 return {...s,round:n,end:final,facts:Array.from({length:Math.min(used,100)},(_,i)=>'old'+i)}
 }
 const a=m.ai,s=D.start(a.config,a.echo,a.veritas,()=>0);
 if(!Array.isArray(a.actors)||!['ECHO','VERITAS','ECHO,VERITAS','VERITAS,ECHO'].includes(a.actors.join())||a.actors.some(x=>!['ECHO','VERITAS'].includes(x))||
 (a.config==='Random AI'?a.actors.length!==1:a.config!=='Adaptive AI'&&a.actors.join()!==s.actors.join())||
 a.round!==n||a.end!==final||!Array.isArray(a.facts)||a.facts.length!==Math.min(used,100)||a.facts.some(x=>typeof x!=='string'||x.length>100||!x)||!Array.isArray(a.lines)||a.lines.length>6||a.lines.some(id=>!D.live.some(x=>x.id===id&&a.actors.includes(x.speaker))))throw Error('AI save');
 Object.assign(s,{actors:a.actors,round:n,end:final,facts:a.facts,lines:final?[]:a.lines,recent:(Array.isArray(a.recent)?a.recent:[]).filter(x=>x&&Number.isInteger(x.n)&&x.n<=n&&D.live.some(d=>d.id===x.id)).slice(-18)});
 D.ledger(s,index,k);return s
}
function pay(k){
 const num=k==='number',s=sessionFor(k),b=D.ledger(s,num?level:ci,k);
 let key;
 if(num){
 const d=board.deduction(),i=d.positions.findIndex(x=>x!==null);
 key=!history.length?'tutorial':i>=0?'pos'+i+d.positions[i]:d.excluded.length?'out'+d.excluded.join(''):d.required.length?'in'+d.required.join(''):'row'+history.at(-1).guess
 }else key='signal'+Math.min(round.used+1,Math.max(...signals[round.id].answer.split(' ').map(x=>x.length)));
 return b.pay(key)
}
function labExtra(){
 const opt=(en,zh,act,val,on)=>btn(en,zh,act,val,{pressed:on,className:on?'choice':''});
 return '<h3>'+t('AI configuration','AI 配置')+'</h3><div class="tonegrid">'+D.C.configs.map((x,i)=>opt(x,['仅 ECHO','仅 VERITAS','随机 AI','双 AI','自适应 AI'][i],'config',x,config===x)).join('')+'</div><p class="sub">'+t('Applies to new rounds. Adaptive starts with one voice.','新局生效。自适应模式以单个 AI 开始。')+'</p>'
}
function vControls(){
 return '<div class="platinum center">'+diamond+'<h2>VERITAS</h2><div class="tonegrid">'+[{id:'Random',zh:'随机'},...D.P.profiles.slice(0,4)].map(x=>btn(x.id,x.zh,'vselect',x.id,{pressed:(manualV||'Random')===x.id,className:(manualV||'Random')===x.id?'choice':''})).join('')+'</div></div>'
}
function extraArchive(){
 return '<h2>VERITAS · '+vSeen.length+'/7</h2><div class="collection">'+D.P.profiles.map(x=>'<div class="panel platinum">'+(vSeen.includes(x.id)?t(x.id,x.zh):'???')+'</div>').join('')+'</div><h2>'+t('Classified encounters','机密相遇')+' · '+classified.length+'/5</h2><p>'+Object.entries(D.RE.rules).map(([id,r])=>id+' · '+(classified.includes(id)?t(r[2],r[3]):'???')).join('　')+'</p>'
}
function present(k,s,a,line,detail,identity){
 const num=k==='number',b=D.ledger(s,num?level:ci,k),silent=mode==='Silent',quiet=silent||mode==='On Demand'&&!a;
 const lines=quiet||a||s.end?[]:s.lines.map(id=>D.live.find(d=>d.id===id));
 const speaker=lines.at(-1)?.speaker||s.actors[0],v=speaker==='VERITAS';
 const header=(v?diamond:orb)+'<h2 class="'+(v?'platinum':'')+'">'+(v?'VERITAS':'ECHO · A04')+'</h2><div class="persona">'+(v?vName(s):nameOf(identity))+(s.actors.length===2?' + '+s.actors.find(x=>x!==speaker):'')+'</div>';
 if(!quiet){
 if(!a&&s.end){line='';detail=''}
 if(a==='analysis'&&!b.allows(num?'count':'structure')){line=t('Only recorded attempts are available at this difficulty.','当前难度仅可回顾已提交的记录。');detail=''}
 if((!a||a==='talk')&&!s.end&&num&&s.round&&!b.allows('count')){line=t('Attempt recorded.','本次尝试已记录。');detail=''}
 if(!num&&!b.allows('structure'))detail='';
 if(!num&&!a&&s.repeat&&!s.end)detail=t('Your history includes a repeated attempt.','记录里有重复的尝试。');
 if(v&&!lines.length&&!s.end){
 const intro=[['Evidence first.','证据优先。'],['What could disprove that?','什么能推翻它？'],['Check each detail.','逐项核对。'],['Judgment reserved.','暂缓裁定。'],['Consider the opposite.','想想相反的可能。'],['Monitoring the record.','正在监测记录。'],['Return to the first premise.','回到最初的前提。']][D.P.profiles.findIndex(x=>x.id===s.veritas)];
 if(!a||a==='talk'){line=t(...intro);if(num||!s.repeat)detail=''}
 }
 }else if(!silent){line='';detail=''}
 const note=!quiet&&!a&&s.event?'<strong>'+t(...D.RE.rules[s.event].slice(2))+'</strong>':'';
 const speech=lines.length?'<div class="exchange" tabindex="0">'+lines.map(d=>'<p><b class="'+(d.speaker==='VERITAS'?'platinum':'')+'">'+d.speaker+'</b> · '+esc(d.text[lang])+'</p>').join('')+'</div>':(line?'<p>'+esc(line)+'</p>':'')+'<div class="note">'+detail+'</div>';
 return header+'<div aria-live="polite">'+note+speech+'</div>'
}
