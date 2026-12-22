from pathlib import Path
import json,re
def read(n):return (Path('src')/n).read_text()
s=read('Signature-V3.html')
def sub(a,b):
 global s
 assert a in s,a
 s=s.replace(a,b)
bundle='const D=(()=>{\nconst bindings='+json.dumps(json.loads(read('bindings.json')),ensure_ascii=False,separators=(',',':'))+';\n'
for name,file in zip(['P','VR','B','RE','C','A'],['veritas-personality','veritas-reasoning','budget','encounters','probability','coordinator']):
 code=re.sub("require\\('[^']+'\\)",'P',read(file+'.js')).replace('const P=P;','').replace('module.exports=','return ')
 bundle+='const '+name+'=(()=>{\n'+code+'\n})();\n'
bundle+='return A;})();'
sub('fresh();initializeProgress();render();',bundle+'\n'+read('signature.js')+'\nfresh();initializeProgress();render();')
sub('</style>',read('signature.css')+'</style>')
sub('V3.0','V4.0 Alpha')
sub("if(o.rows.length>n||!Number.isSafeInteger(o.spent)", "if(o.action==='hint'&&!o.spent||o.rows.length>n||!Number.isSafeInteger(o.spent)")
sub('const chosen=stored||(automatic','const chosen=stored||tones[D.P.echo.indexOf(sessions.get(obj)?.echo)]||(automatic')
sub('ECHO is a local rules-based character','ECHO and VERITAS are local rules-based characters')
sub('ECHO 是本地','ECHO 与 VERITAS 是本地')
sub('simulation-zero.signature.v24.','simulation-zero.signature.v40.')
sub('const raw=readPref(SAVE_KEY);',"""let raw=readPref(SAVE_KEY);
 if(!raw)try{raw=localStorage.getItem('simulation-zero.signature.v24.progress.v3')}catch{}""")
sub("prefs:{language:","prefs:{config,manualV,memory,classified,vSeen,lastV,language:")
sub('persona:v?.[0]','ai:sessions.get(obj),persona:v?.[0]')
sub('persona:m.persona}', 'ai:m.ai,persona:m.persona}')
sub('const s=JSON.parse(raw),p=s?.prefs;',"""const s=JSON.parse(raw),p=s?.prefs;
 if(p?.config!==undefined){
 if(!D.C.configs.includes(p.config)||p.manualV!==null&&!D.P.profiles.slice(0,4).some(x=>x.id===p.manualV)||!Array.isArray(p.memory)||p.memory.length>5||p.memory.some(id=>!D.live.some(x=>x.id===id)))throw Error('preferences');
 safeList(p.classified,Object.keys(D.RE.rules));safeList(p.vSeen,D.P.profiles.map(x=>x.id));
 }""")
sub("if(m.final&&o.guess", "m.ai=validAI(m,hist.length,idx,'number',o.spent,m.final);if(m.final&&o.guess")
sub('m.final=w>=0||o.rows.length>=levels[idx][2];',"m.final=w>=0||o.rows.length>=levels[idx][2];m.ai=validAI(m,o.rows.length,idx,'cipher',o.used,m.final);")
sub('const p=s.p;',"""const p=s.p;
 config=p.config||'Random AI';manualV=p.config?p.manualV:null;memory=p.config?p.memory:[];classified=p.config?p.classified:[];vSeen=p.config?p.vSeen:[];lastV=vSeen.includes(p.lastV)?p.lastV:null;""")
sub('function install(obj,m){','function install(obj,m){if(m.ai)sessions.set(obj,m.ai);')
sub('seen.clear();savedIds.clear();',"config='Random AI';manualV=lastV=null;memory=[];classified=[];vSeen=[];seen.clear();savedIds.clear();")
sub("history.push({...r,guess});","history.push({...r,guess});if(!restoring)advance('number');")
sub("round.won=v===x.answer;","round.won=v===x.answer;advance('cipher');")
sub("const identity=identify(k);","const ai=sessionFor(k),identity=ai.actors.includes('ECHO')?identify(k):tones[0];")
sub("if(!finished||win)line=intro","if(ai.actors[0]==='ECHO'&&(!finished||win))line=intro")
start=s.index("+orb+'<h2>ECHO · A04")
s=s[:start]+"+present(k,ai,a,line,detail,identity)"+s[s.index("+(silent?'':'<div class=\"row echo-actions",start):]
sub(" identify(k);\n if(hints"," sessionFor(k);\n if(hints")
sub('identity:identify(k)',"ai:sessionFor(k),identity:sessionFor(k).actors.includes('ECHO')?identify(k):tones[0]")
sub("[t('ECHO personality','ECHO 人格'),nameOf(r.identity)],","...r.ai.actors.map(x=>[x+t(' personality',' 人格'),x==='ECHO'?nameOf(r.identity):vName(r.ai)]),")
sub('<blockquote>ECHO · A04<br>',"""<blockquote>'+labelAI(r.ai)+'<br>""")
sub('return t(r.identity[9],r.identity[10])',"""return (r.ai.actors[0]==='ECHO'?t(r.identity[9],r.identity[10]):t('Verified.','验证完成。'))""")
sub("case 'allocation':","""case 'config':if(D.C.configs.includes(v))config=v;render();break;
 case 'vselect':manualV=D.P.profiles.slice(0,4).some(x=>x.id===v)?v:null;render();break;
 case 'allocation':""")
sub("case 'ask':if(page", """case 'ask':if(!['number','cipher'].includes(page)||(page==='number'?done():ended()))return;
 if(v==='hint'&&!pay(page==='number'?'number':'cipher')){
 if(page==='number'&&spent)action='hint';if(page==='cipher'&&round.used)cipherAction='hint';render();return}
 if(page""")
sub("btn('Analyze','分析','ask','analysis')+btn('Talk','对话','ask','talk')","btn('Analyze','分析','ask','analysis',{disabled:num?done():ended()})+btn('Talk','对话','ask','talk',{disabled:num?done():ended()})")
sub("case 'hint':hint=true;cipherAction='hint';render();$('answer')?.focus();break;","")
sub('ECHO laboratory','AI laboratory');sub('ECHO 实验室','AI 实验室')
sub('When ECHO speaks','When AI speaks');sub('决定 ECHO 何时','决定 AI 何时')
sub('${personality()}</div><div class="panel"><h3>', '${personality()}${vControls()}</div><div class="panel">${labExtra()}<h3>')
sub("achievementPanel()+collection()", "achievementPanel()+extraArchive()+collection()")
Path('Simulation-Zero-V4.0-Alpha-Signature.html').write_text(s)
Path('tests/engine.js').write_text(bundle+'\nmodule.exports=D;')
