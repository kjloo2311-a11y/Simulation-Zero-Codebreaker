const fs=require('fs'),vm=require('vm'),assert=require('assert/strict');
const html=fs.readFileSync(__dirname+'/../Simulation-Zero-V4.0-Alpha-Signature.html','utf8');
const js=html.match(/<script>([\s\S]*?)<\/script>/)[1];
let n=0;function check(name,fn){fn();console.log('PASS',++n,name)}
function session(storage=new Map(),blocked=false){
 const hadSave=storage.has('simulation-zero.signature.v40.progress.v3');
  const handlers={};const elements={};
  function element(id){return elements[id]??=( {id,innerHTML:'',dataset:{},style:{setProperty(){}},classList:{toggle(){}},setAttribute(){},addEventListener(x,f){handlers[x]=f},focus(){},showModal(){this.open=true},close(){this.open=false}} )}
  let c={document:{getElementById:element,querySelector:()=>element('mobile-mode'),documentElement:{}},window:{scrollTo(){}},localStorage:{getItem(k){if(blocked)throw Error('denied');return storage.get(k)??null},setItem(k,v){if(blocked)throw Error('denied');storage.set(k,v)},removeItem(k){if(blocked)throw Error('denied');storage.delete(k)}},getComputedStyle:()=>({display:'flex'})};
  vm.createContext(c);vm.runInContext(js,c);if(!hadSave)vm.runInContext("config='ECHO Only'",c);if(!hadSave)vm.runInContext("board=NumberEngine.create('normal','4271',8)",c);
  function click(action,value=''){let markup=element('screen').innerHTML+element('nav').innerHTML;let find=[...markup.matchAll(/<button\b[^>]*>/g)].filter(([tag])=>tag.includes('data-action="'+action+'"')&&tag.includes('data-value="'+value+'"')&&!/\sdisabled(?:\s|>)/.test(tag));if(!find.length)throw Error('Missing or disabled: '+action+' '+value+' '+markup);handlers.click({target:{closest:()=>({dataset:{action,value},disabled:false})}})}
  function input(value){handlers.input({target:{id:'answer',value}})}
  return {click,input,element,c,storage,state:()=>vm.runInContext('({lang,page,guess,history,cipherDraft,cipherResult,cipherSolved,mode,guideComplete,motion})',c),key(){handlers.keydown({target:{id:'answer'},key:'Enter',preventDefault(){}})}}
}
let s=session();
check('L01 first launch language choice after opening',()=>{assert.equal(s.state().page,'splash');s.click('begin');assert.equal(s.state().page,'language');assert.match(s.element('screen').innerHTML,/English/);assert.match(s.element('screen').innerHTML,/简体中文/)});
check('L02 Chinese button sets language before guide',()=>{s.click('language','zh');assert.equal(s.state().lang,'zh');assert.equal(s.c.document.documentElement.lang,'zh-CN');assert.match(s.element('screen').innerHTML,/游戏指南/)});
check('A01 guide opens Play selector',()=>{s.click('quiz','ok');assert.match(s.element('screen').innerHTML,/正确/);s.click('finish-guide');assert.equal(s.state().page,'play');assert.match(s.element('screen').innerHTML,/数字推演/);assert.match(s.element('screen').innerHTML,/文字解密/);assert.equal((s.element('nav').innerHTML.match(/class="navitem/g)||[]).length,4)});
check('A02 number independent page + localized status',()=>{s.click('go','levels');s.click('level','1');assert.match(s.element('screen').innerHTML,/剩余尝试/);assert.match(s.element('nav').innerHTML,/data-value="play" class="navitem current"/);s.click('digit','4');s.click('digit','7');s.click('digit','2');s.click('digit','9');s.click('submit');assert.equal(s.state().history[0].a,1);assert.equal(s.state().history[0].b,2);s.click('digit','8');s.click('go','play');assert.equal(s.state().page,'play')});
check('A03 cipher separate, hint and draft preserved',()=>{s.click('go','signals');s.click('signal','0');s.input('HE');s.click('ask','hint');assert.match(s.element('screen').innerHTML,/value="HE"/);assert.match(s.element('screen').innerHTML,/从右往左读/);s.input('WRONG');s.click('verify');assert.match(s.element('screen').innerHTML,/再试一次/)});
check('L03 settings language changes immediately',()=>{s.click('go','settings');s.click('language','en');assert.equal(s.state().lang,'en');assert.equal(s.state().page,'settings');assert.match(s.element('screen').innerHTML,/System settings/);assert.match(s.element('nav').innerHTML,/>Archive</);assert.equal(s.c.document.documentElement.lang,'en')});
check('L04 switch preserves number guess and history',()=>{s.click('go','play');s.click('go','levels');s.click('level','1');assert.equal(s.state().guess,'8');assert.equal(s.state().history.length,1);assert.match(s.element('screen').innerHTML,/Attempts left 7\/8/);s.click('go','play')});
check('L05 switch preserves cipher draft, hint and translated result',()=>{s.click('go','signals');s.click('signal','0');assert.match(s.element('screen').innerHTML,/value="WRONG"/);assert.match(s.element('screen').innerHTML,/Read from right to left/);assert.match(s.element('screen').innerHTML,/Try again/);s.input('evidence first');s.key();assert.match(s.element('screen').innerHTML,/Verified · EVIDENCE FIRST/);s.click('go','archive');assert.match(s.element('screen').innerHTML,/EVIDENCE FIRST/)});
check('L06 all main screens and AI Lab mode choice localized',()=>{s.click('go','lab');assert.match(s.element('screen').innerHTML,/AI laboratory/);s.click('mode','Detailed');assert.equal(s.state().mode,'Detailed');s.click('go','settings');s.click('language','zh');s.click('go','lab');assert.match(s.element('screen').innerHTML,/详细/);assert.match(s.element('screen').innerHTML,/更多分析信息/);s.click('open-modes');assert.equal(s.element('modeSheet').open,true);s.click('close-modes');assert.equal(s.element('modeSheet').open,false)});
check('L07 preference persists in session reload',()=>{let again=session(s.storage);assert.equal(again.state().lang,'zh');again.click('begin');assert.equal(again.state().page,'play');again.click('go','settings');again.click('language','en');assert.equal(session(s.storage).state().lang,'en')});
check('L08 storage unavailable does not break either language',()=>{let blocked=session(new Map(),true);blocked.click('begin');blocked.click('language','en');assert.match(blocked.element('screen').innerHTML,/Field guide/);blocked.click('finish-guide');blocked.click('go','settings');blocked.click('language','zh');assert.match(blocked.element('screen').innerHTML,/系统设置/);blocked.click('language','en');assert.match(blocked.element('screen').innerHTML,/System settings/)});
check('No inline event handlers, no remote resources; mobile CSS present',()=>{assert(!/\sonclick=/.test(html));assert(!/<(?:script|link|img)\b[^>]*\b(?:src|href)\s*=/.test(html));assert.match(html,/@media\(max-width:600px\)/);assert.match(html,/\.protocol-grid\{grid-template-columns:1fr/);assert.match(html,/position:fixed;bottom:0/)});
function start(m='Balanced'){let q=session();q.click('begin');q.click('language','zh');q.click('finish-guide');q.click('go','lab');q.click('mode',m);q.click('go','play');q.click('go','levels');q.click('level','1');return q}
function play(q,g){for(let d of g)q.click('digit',d);q.click('submit')}
function out(q){return q.element('screen').innerHTML.split('aria-live="polite">').pop().split('</div></div>')[0]}
check('repeat, loss, reset',()=>{let q=start();for(let i=0;i<8;i++){play(q,'0356');if(i===1)assert.match(out(q),/没变/)}console.log(out(q));assert.match(q.element('screen').innerHTML,/本局结束/);q.click('reset');assert.equal(q.state().history.length,0)})
check('tone independence, subtitles, persistence',()=>{let q=start();play(q,'0356');let lines=new Set();for(let v of ['calm','dry','logic','mystic']){q.click('go','lab');assert.match(q.element('screen').innerHTML,/何时开口/);assert.match(q.element('screen').innerHTML,/什么语气/);q.click('allocation','manual');q.click('tone',v);q.click('go','play');q.click('go','levels');q.click('level','1');lines.add(vm.runInContext('tone[0]',q.c));assert.equal(q.state().mode,'Balanced');assert.equal(q.state().history.length,1);assert.equal(vm.runInContext('tone[0]',session(q.storage).c),v)}assert.equal(lines.size,4)})
for(let [i,n,h] of [[0,10,Infinity],[1,8,3],[2,6,2],[3,5,1],[4,4,0],[5,8,3]])check('level '+i,()=>{
 let q=start();q.click('go','levels');q.click('level',String(i));let run=x=>vm.runInContext(x,q.c);
 assert.equal(run('board.snapshot().limit'),n);assert.equal(run('left()'),h);
 if(i!==5)run("board=NumberEngine.create('normal','4271',limit())")
 let g=run("level===5&&dailyCode(day)==='0356'?'1234':'0356'");
 play(q,g);assert.match(q.element('screen').innerHTML,new RegExp('剩余尝试 '+(n-1)+'/'+n))
 for(let j=0;j<Math.min(h,4);j++)q.click('ask','hint');
 if(h!==Infinity){assert.equal(run('left()'),Math.max(0,h-1));if(h<=1)assert.throws(()=>q.click('ask','hint'))}
 q.click('go','levels');q.click('level',i===0?'2':'0');q.click('go','levels');q.click('level',String(i));assert.equal(q.state().history.length,1)
 for(let j=1;j<n;j++)play(q,g);assert.equal(run('board.snapshot().status'),'lost');assert.match(q.element('screen').innerHTML,/未解出/)
 if(i===5){let r=session(q.storage);r.click('begin');r.click('go','levels');r.click('level','5');assert.equal(r.state().history.length,8);assert.equal(vm.runInContext('left()',r.c),2);assert.throws(()=>r.click('reset'))}
})
for(let i=0;i<6;i++)check('HT '+i,()=>{let q=start(),run=x=>vm.runInContext(x,q.c);q.click('go','play');q.click('go','signals');q.click('signal',String(i));for(let j=0;j<(i===5?1:3);j++){
q.input('');q.click('verify');assert.equal(run('round.rows.length'),0);
if(i===4)assert.throws(()=>q.click('ask','hint'));else q.click('ask','hint');
q.input('wrong');q.click('verify');q.input(run('signals[round.id].answer'));q.key();assert(run('round.won'));assert.equal(run('round.rows.length'),2);assert.throws(()=>q.click('verify'));if(i!==5)q.click('next-signal');else{let r=session(q.storage);r.click('begin');r.click('go','signals');r.click('signal','5');assert(vm.runInContext('round.won',r.c))}}})
check('HT limit and loss',()=>{let q=start();q.click('go','play');q.click('go','signals');q.click('signal','3');q.click('ask','hint');assert.throws(()=>q.click('ask','hint'));for(let n=0;n<5;n++){q.input('wrong');q.click('verify')}assert.throws(()=>q.click('verify'));q.key();assert.equal(vm.runInContext('round.rows.length',q.c),5);assert.match(q.element('screen').innerHTML,/本局机会已用完/);q.click('next-signal');assert.equal(vm.runInContext('round.used',q.c),0)})
check('random weights and repeat exclusion',()=>{let q=start();assert.equal(vm.runInContext("tones.map(v=>Array.from({length:100},(_,i)=>pick(null,(i+.5)/100)).filter(x=>x===v).length).join(',')",q.c),'25,20,20,20,8,5,2');assert(vm.runInContext('tones.every(v=>Array.from({length:100},(_,i)=>pick(v[0],(i+.5)/100)).every(x=>x!==v))',q.c))})
check('round lock, manual, independence',()=>{let q=start(),r=x=>vm.runInContext(x,q.c),id=()=>r("identify('number')[0]");let x=id();q.click('reset');assert.notEqual(id(),x);x=id();q.click('go','lab');q.click('allocation','manual');let target=x==='dry'?'logic':'dry';q.click('tone',target);q.click('go','play');q.click('go','signals');q.click('signal','0');assert.equal(r("identify('cipher')[0]"),target);q.click('go','play');q.click('go','levels');q.click('level','1');assert.equal(id(),x);q.click('reset');assert.equal(id(),target);assert.equal(vm.runInContext('automatic',session(q.storage).c),false)})
check('hidden discovery and archive persistence',()=>{let q=start();vm.runInContext('Math.random=()=>.9999',q.c);for(let i=0;i<2;i++)q.click('reset');q.click('go','archive');assert.match(q.element('screen').innerHTML,/原始人格/);let z=session(q.storage);z.click('begin');z.click('go','archive');assert.match(z.element('screen').innerHTML,/原始人格/)})
check('daily identity persists',()=>{let q=start();q.click('go','levels');q.click('level','5');let x=vm.runInContext("identify('number')[0]",q.c);let z=session(q.storage);z.click('begin');z.click('go','levels');z.click('level','5');assert.equal(vm.runInContext("identify('number')[0]",z.c),x)})
for(let m of ['Silent','Minimal','Balanced','Detailed','On Demand'])check(m,()=>{let q=start(m);for(let k of [0,1]){if(k){q.click('go','play');q.click('go','signals');q.click('signal','1')}let html=q.element('screen').innerHTML;assert.doesNotMatch(html,/需要线索时再叫我|需要时再叫我/);assert.equal((html.split('panel center assistant')[1].split('</section>')[0].match(/<button/g)||[]).length,m==='Silent'?0:3);assert.equal((html.match(/data-value="hint"/g)||[]).length,1);if(m!=='Silent'){q.click('ask','analysis');let first=out(q);q.click('ask','talk');assert.notEqual(out(q),first);assert.equal(vm.runInContext(k?'round.used':'spent',q.c),0)}q.click('ask','hint');assert.equal(vm.runInContext(k?'round.used':'spent',q.c),1)}})
check('defaults override legacy only',()=>{const q=session(new Map([['simulation-zero.signature.v40.mode','On Demand'],['simulation-zero.signature.v40.allocation','manual']]));assert.equal(vm.runInContext("mode==='Balanced'&&automatic",q.c),true);q.click('begin');q.click('language','zh');q.click('finish-guide');q.click('go','lab');q.click('mode','Detailed');q.click('allocation','manual');assert(vm.runInContext("mode==='Detailed'&&!automatic",session(q.storage).c))})
const run=(q,x)=>vm.runInContext(x,q.c);
const savekey='simulation-zero.signature.v40.progress.v3';
function target(q){return run(q,'board.save().target')}
function winNumber(q){play(q,target(q))}
function saved(q){return JSON.parse(q.storage.get(savekey))}
function recover(q,i){let r=session(q.storage);r.click('begin');r.click('go','levels');r.click('level',String(i));return r}
function signal(q,i){q.click('go','play');q.click('go','signals');q.click('signal',String(i))}
function award(q,id){return run(q,'unlocked.has('+JSON.stringify(id)+')')}
check('F01 result report fields and fixed completion time',()=>{
 let q=start();run(q,'stopClock();metaFor(board).ms=0;Date.now=()=>100000;startClock()');run(q,'Date.now=()=>175000');winNumber(q);
 let r=run(q,"resultData('number')");assert.equal(r.ms,75000);assert.equal(r.attempts,1);assert.equal(r.hints,0);assert(r.win);
 let h=q.element('screen').innerHTML;for(let text of ['推演报告','推演协议','难度','已用尝试','已用提示','推演用时','01:15','ECHO 人格','成就解锁'])assert(h.includes(text),text);
 run(q,'Date.now=()=>400000;render()');assert.equal(run(q,"resultData('number').ms"),75000);
})
check('F01 active time pauses outside game',()=>{
 let q=start();run(q,'stopClock();metaFor(board).ms=0;Date.now=()=>100000;startClock()');run(q,'Date.now=()=>110000');q.click('go','lab');run(q,'Date.now=()=>200000');q.click('go','play');q.click('go','levels');q.click('level','1');run(q,'Date.now=()=>205000');winNumber(q);assert.equal(run(q,"resultData('number').ms"),15000)
})
check('F01 cipher success/loss report parity',()=>{
 let q=start();signal(q,0);q.input('wrong');q.click('verify');q.input(run(q,'signals[round.id].answer'));q.click('verify');assert.equal(run(q,"resultData('cipher').attempts"),2);assert(run(q,"resultData('cipher').win"));assert.match(q.element('screen').innerHTML,/推演报告/);
 q.click('next-signal');for(let i=0;i<10;i++){q.input('wrong');q.click('verify')}assert.equal(run(q,"resultData('cipher').win"),false);assert.match(q.element('screen').innerHTML,/未解出/)
})
check('F02 first, pure, silent; no duplicate award after restore',()=>{
 let q=start('Silent');winNumber(q);for(let id of ['first','pure','silent'])assert(award(q,id),id);
 assert.equal(run(q,'unlocked.size')>=3,true);
 let newAwards=run(q,"JSON.stringify(resultData('number').awards)");
 let r=recover(q,1);assert.equal(run(r,"JSON.stringify(resultData('number').awards)"),newAwards);
 r.click('go','archive');assert.match(r.element('screen').innerHTML,/纯粹逻辑/);
 assert.equal(run(r,'unlocked.has("first")'),true)
})
check('F02 assistance disqualifies Pure Logic and Silent Victory',()=>{
 for(let interaction of ['Hint','Analyze','Talk']){
 let q=start(interaction==='Hint'?'Silent':'On Demand');q.click('ask',interaction==='Analyze'?'analysis':interaction.toLowerCase());winNumber(q);assert(!award(q,'pure'));assert(!award(q,'silent'));
 }
 let q=start('Balanced');play(q,target(q)==='0356'?'1234':'0356');winNumber(q);assert(!award(q,'pure'))
})
check('F02 last chance and nightmare awards',()=>{
 let q=start('On Demand');q.click('go','levels');q.click('level','4');let wrong=target(q)==='0356'?'1234':'0356';for(let i=0;i<3;i++)play(q,wrong);winNumber(q);assert(award(q,'last'));assert(award(q,'nightmare'));assert(award(q,'pure'));assert(!award(q,'silent'))
})
check('F02 cipher + daily operator awards',()=>{
 let q=start();signal(q,5);q.input(run(q,'signals[round.id].answer'));q.key();assert(award(q,'cipher'));assert(award(q,'daily'))
})
check('F02 real visible unlocks all transmissions and all seven personas',()=>{
 let q=start();
 for(let i=0;i<5;i++){signal(q,i);for(let j=0;j<3;j++){q.input(run(q,'signals[round.id].answer'));q.key();if(j<2)q.click('next-signal')}}
 assert(award(q,'complete'));assert.equal(run(q,'savedIds.size'),15);
 run(q,"for(const id of ['glitch','observer','original','calm','dry','mystic','logic']){previous.number=null;automatic=true;let i=tones.findIndex(v=>v[0]===id);Math.random=()=> (weights.slice(0,i).reduce((a,b)=>a+b,0)+weights[i]/2)/100;fresh();identify('number')}");
 assert(award(q,'seven'));assert(award(q,'unknown'));q.click('go','archive');assert.match(q.element('screen').innerHTML,/10|成就/);assert.match(q.element('screen').innerHTML,/七重回声/)
})
check('F04 spoiler-free share; copy fallback available',()=>{
 let q=start();winNumber(q);let value=run(q,"shareSummary('number')");assert(value.includes('SIMULATION ZERO'));assert(!value.includes(target(q)));q.click('share','number');assert.match(q.element('screen').innerHTML,/手动复制/);assert.match(q.element('screen').innerHTML,/id="shareText"/);
 signal(q,0);let answer=run(q,'signals[round.id].answer');q.input(answer);q.key();assert(!run(q,"shareSummary('cipher')").includes(answer));q.click('share','cipher');assert.match(q.element('screen').innerHTML,/分享文字/)
})
check('F05 sound is opt-in and audio calls are guarded',()=>{
 let q=start();assert.equal(run(q,'sound'),false);
 run(q,"globalThis.AudioContext=class{constructor(){this.currentTime=0;this.destination={};this.state='running'}createOscillator(){return {type:'',frequency:{},connect(){},start(){globalThis.toneCount=(globalThis.toneCount||0)+1},stop(){}}}createGain(){return {gain:{setValueAtTime(){},linearRampToValueAtTime(){},exponentialRampToValueAtTime(){}},connect(){}}}}");
 q.click('digit','0');assert.equal(run(q,'globalThis.toneCount||0'),0);
 q.click('go','settings');q.click('sound','on');assert(run(q,'globalThis.toneCount>0'));
 assert.equal(run(session(q.storage),'sound'),true);q.click('sound','off');let n=run(q,'globalThis.toneCount');q.click('go','play');q.click('go','levels');q.click('level','1');q.click('digit','1');assert.equal(run(q,'globalThis.toneCount'),n)
})
check('F06 restore active Number exact secret, guesses, hints, persona by difficulty',()=>{
 let q=start();play(q,'0356');q.click('ask','hint');q.click('digit','8');const t=target(q),p=run(q,"identify('number')[0]");
 q.click('go','levels');q.click('level','2');let t2=target(q);q.click('digit','9');let r=recover(q,1);
 assert.equal(target(r),t);assert.equal(r.state().guess,'8');assert.equal(r.state().history.length,1);assert.equal(run(r,'spent'),1);assert.equal(run(r,"identify('number')[0]"),p);
 r.click('go','levels');r.click('level','2');assert.equal(target(r),t2);assert.equal(r.state().guess,'9')
})
check('F06 restore active Cipher draft, history, hint count, persona',()=>{
 let q=start();signal(q,2);q.input('WRONG');q.click('verify');q.click('ask','hint');q.input('THE RE');let p=run(q,"identify('cipher')[0]");let r=session(q.storage);r.click('begin');r.click('go','signals');r.click('signal','2');assert.equal(r.state().cipherDraft,'THE RE');assert.equal(run(r,'round.used'),1);assert.equal(run(r,'round.rows.length'),1);assert.equal(run(r,"identify('cipher')[0]"),p)
})
check('F06 import restores settings and progress across devices',()=>{
 let q=start('On Demand');play(q,'0356');q.click('ask','hint');q.click('digit','8');q.click('go','lab');q.click('allocation','manual');q.click('tone','logic');q.click('go','settings');q.click('motion','off');q.click('sound','on');const raw=JSON.stringify(saved(q)),r=session();r.c.raw=raw;assert(run(r,'importBackup(raw)'));assert.equal(r.state().mode,'On Demand');assert.equal(run(r,'automatic'),false);assert.equal(run(r,'tone[0]'),'logic');assert.equal(run(r,'sound'),true);assert.equal(r.state().motion,false);r.click('go','play');r.click('go','levels');r.click('level','1');assert.equal(target(r),target(q));assert.equal(r.state().history.length,1);assert.equal(r.state().guess,'8');assert.equal(run(r,'spent'),1)
})
check('F06 invalid data never replaces live state, including XSS strings',()=>{
 let q=start();play(q,'0356');q.c.raw='not json';assert.equal(run(q,'importBackup(raw)'),false);assert.equal(q.state().history.length,1);
 const raw=saved(q),before=target(q);
 for(let alter of [o=>o.version=999,o=>o.prefs.mode='<script>alert(1)</script>',o=>o.number[0].target='1111',o=>o.number[0].rows=['abcd'],o=>o.number[0].spent=999,o=>o.number[0].meta.persona='<img src=x>']){
  let bad=JSON.parse(JSON.stringify(raw));alter(bad);q.c.raw=JSON.stringify(bad);assert.equal(run(q,'importBackup(raw)'),false);assert.equal(target(q),before);assert.equal(q.state().history.length,1)
 }
})
check('F06 export JSON fallback valid and does not leak via share',()=>{
 let q=start();q.click('go','settings');q.click('export-save');assert.match(q.element('screen').innerHTML,/下载不可用/);assert(run(q,'parseBackup(backupText).number instanceof Map'))
})
check('F06 cancellation, confirmed clear, clean reload',()=>{
 let q=start();winNumber(q);q.click('go','settings');q.click('clear-request');assert.match(q.element('screen').innerHTML,/清除本机所有/);q.click('clear-cancel');assert(award(q,'first'));assert.throws(()=>q.click('clear-confirm'));q.click('clear-request');q.click('clear-confirm');assert.equal(q.state().page,'splash');assert.equal(run(q,'unlocked.size'),0);assert.equal(run(q,'seen.size'),0);assert.equal(run(q,'savedIds.size'),0);let r=session(q.storage);assert.equal(run(r,'unlocked.size'),0);r.click('begin');assert.equal(r.state().page,'language')
})
check('F06 backward migration: V2 daily progress',()=>{
 let q=start();q.click('go','levels');q.click('level','5');const day=run(q,'day');const g=target(q)==='0356'?'1234':'0356';const m=new Map([['simulation-zero.signature.v40.language','zh'],['simulation-zero.signature.v40.guide','1'],['simulation-zero.signature.v40.challenge',JSON.stringify({day,rows:[g],spent:1})]]);let r=session(m);r.click('begin');r.click('go','levels');r.click('level','5');assert.equal(r.state().history.length,1);assert.equal(run(r,'spent'),1)
})
check('F06 blocked storage still permits backups and play',()=>{
 let q=session(new Map(),true);q.click('begin');q.click('language','zh');q.click('finish-guide');q.click('go','settings');assert.match(q.element('screen').innerHTML,/本地储存不可用/);q.click('export-save');assert(run(q,'parseBackup(backupText).number instanceof Map'))
})
check('F07 reduced motion and F08 About, no F03 statistics',()=>{
 let q=start();q.click('go','settings');assert.match(q.element('screen').innerHTML,/关于游戏/);assert.match(q.element('screen').innerHTML,/V4.0/);assert.match(q.element('screen').innerHTML,/不向服务器发送/);assert.match(html,/@media\(prefers-reduced-motion:reduce\)/);q.click('motion','off');assert.equal(q.state().motion,false);q.click('go','archive');assert.doesNotMatch(q.element('screen').innerHTML,/胜率|平均尝试|Personal Statistics|Win rate/)
})
