import os
from playwright.sync_api import sync_playwright
from pathlib import Path
import json,shutil
from PIL import Image,ImageChops
root=Path('evidence');shots=root/'screens';shots.mkdir(exist_ok=True)
report=[];errors=[]
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.getenv('CHROME',shutil.which('chromium')),args=['--no-sandbox'])
 print(b.version,flush=True)
 for ver,path in [('before',Path('src/Signature-V3.html')),('after',next(Path('.').glob('*.html')))]:
  ctx=b.new_context(viewport={'width':390,'height':844},offline=True)
  p=ctx.new_page();p.set_default_timeout(2200);p.on('pageerror',lambda e:errors.append(str(e)))
  p.goto(path.resolve().as_uri())
  def click(a,v=None):
   sel='button[data-action="'+a+'"]'+('' if v==None else '[data-value="'+str(v)+'"]')
   p.locator(sel).first.click()
  def shot(name):
   for w in (320,360,375,390,430,768,1024,1366,1920):
    p.set_viewport_size(dict(width=w,height=844 if w<768 else 960))
    issues=p.evaluate("""()=>{let r=[],all=[...document.querySelectorAll('button,input,h1,h2,h3,p,dd,.persona,.label')].filter(x=>x.offsetWidth&&x.checkVisibility()&&!x.classList.contains("visually-hidden"));
    if(document.documentElement.scrollWidth>innerWidth)r.push('page');
    for(let x of all){if(x.scrollWidth>x.clientWidth+2||x.scrollHeight>x.clientHeight+2)r.push(x.tagName+' '+x.innerText.slice(0,24))}
    let buttons=all.filter(x=>x.tagName==='BUTTON'&&!x.closest('nav'));
    buttons.forEach((x,i)=>buttons.slice(i+1).forEach(y=>{let a=x.getBoundingClientRect(),b=y.getBoundingClientRect();if(Math.min(a.right,b.right)-Math.max(a.left,b.left)>2&&Math.min(a.bottom,b.bottom)-Math.max(a.top,b.top)>2)r.push('overlap '+x.innerText)}));return r}""")
    suffix=f'{name}-{w}.png';f=shots/(ver+'-'+suffix)
    p.evaluate('window.scrollTo(0,0)')
    if w<=600 and name!='splash':
     p.set_viewport_size(dict(width=w,height=p.evaluate('document.documentElement.scrollHeight')))
    p.screenshot(path=f,full_page=True,animations='disabled')
    record=dict(version=ver,screen=name,width=w,issues=issues)
    if ver=='after':
     x,y=Image.open(shots/('before-'+suffix)),Image.open(f)
     record.update(heights=[x.height,y.height],bbox=ImageChops.difference(x.convert('RGB'),y.convert('RGB')).getbbox())
    report.append(record)
    if issues:print(record,flush=True)
   print(ver,name,errors,flush=True)
  p.add_init_script('Math.random=()=>0.01')
  shot('splash');click('begin');click('language','en');click('finish-guide')
  if ver=='after':
   click('go','lab');click('config','Dual AI');click('vselect','Rational');click('go','play')
  click('go','levels');shot('levels');click('level',1);shot('number')
  def play(g):
   for d in g:click('digit',d)
   click('submit')
  target=p.evaluate("board.save().target")
  play(target);shot('victory')
  click('go','play');click('go','levels');click('level',4)
  bad='0123' if p.evaluate("board.save().target")!='0123' else '4567'
  for i in range(4):play(bad)
  shot('failure');click('go','play');click('go','signals');click('signal',1);shot('cipher')
  click('go','lab');shot('lab');click('go','archive');shot('archive');click('go','settings');shot('settings')
  click('language','zh');click('go','play');click('go','signals');click('signal',1)
  p.fill('#answer','123');click('verify');assert p.evaluate('round.rows.length')==0
  p.fill('#answer','WRONG');click('verify');click('ask','hint')
  assert p.evaluate('round.used')==1
  raw=p.evaluate("localStorage.getItem(PREF+SAVE_KEY)")
  if ver=='before':legacy=raw
  else:
   p.reload();click('begin');click('go','signals');click('signal',1)
   assert p.evaluate("round.used===1&&lang==='zh'&&round.rows.length===1&&sessionFor('cipher').actors.length===2")
   click('go','lab');click('config','VERITAS Only');click('go','play');click('go','levels');click('level',2)
   assert p.locator('.assistant .diamond').count()==1
   p.set_viewport_size(dict(width=390,height=844))
   assert p.evaluate("getComputedStyle(document.querySelector('.diamond'),'::after').animationName==='scanV'")
   p.emulate_media(reduced_motion='reduce')
   assert p.evaluate("getComputedStyle(document.querySelector('.diamond'),'::after').animationName==='none'")
   p.emulate_media(reduced_motion='no-preference')
   p.set_viewport_size(dict(width=390,height=p.evaluate('document.documentElement.scrollHeight')))
   p.screenshot(path=root/'veritas.png',full_page=True,animations='disabled')
   click('go','lab');click('config','Adaptive AI');click('go','play');click('go','levels');click('level',3)
   play('1234' if p.evaluate("board.save().target")!='1234' else '4567')
   assert p.evaluate("sessionFor('number').actors.length===2")
   p.set_viewport_size(dict(width=390,height=p.evaluate('document.documentElement.scrollHeight')))
   p.screenshot(path=root/'adaptive.png',full_page=True,animations='disabled')
   p.add_init_script("localStorage.clear();localStorage.setItem('simulation-zero.signature.v24.progress.v3',"+json.dumps(legacy)+")")
   p.reload();click('begin');click('go','signals');click('signal',1)
   assert p.evaluate("round.used===1&&lang==='zh'&&sessionFor('cipher').config==='ECHO Only'")
   assert legacy==p.evaluate("localStorage.getItem('simulation-zero.signature.v24.progress.v3')")
  ctx.close()
 (root/'browser.json').write_text(json.dumps(dict(chromium=b.version,errors=errors,views=report),indent=2))
 assert not errors and not any(x['issues'] for x in report)
