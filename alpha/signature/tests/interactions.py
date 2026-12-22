from playwright.sync_api import sync_playwright
from pathlib import Path
import os,json,shutil
results=[];errors=[]
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.getenv('CHROME',shutil.which('chromium')),args=['--no-sandbox'])
 p=b.new_page(offline=True,viewport=dict(width=375,height=812));p.set_default_timeout(2500)
 p.on('pageerror',lambda e:errors.append(str(e)))
 p.add_init_script("Math.random=()=>0.01")
 p.goto(next(Path('.').glob('*.html')).resolve().as_uri())
 def click(a,v=None):
  p.locator('button[data-action="'+a+'"]'+('' if v==None else '[data-value="'+str(v)+'"]')+':visible').first.click()
 click('begin');click('language','en');click('finish-guide')
 for i,(c,m) in enumerate(zip(['ECHO Only','VERITAS Only','Random AI','Dual AI','Adaptive AI'],['Silent','On Demand','Minimal','Balanced','Detailed'])):
  click('go','lab');click('config',c);click('open-modes');click('mode',m)
  click('go','play');click('go','levels');click('level',i)
  click('digit',0);assert p.locator('[data-action=submit]').is_disabled()
  for d in '123':click('digit',d)
  if p.evaluate("board.save().target==='0123'"):click('delete');click('digit',4)
  click('submit')
  assert p.evaluate("sessionFor('number').config") == c
  if i<2:assert not p.locator('.exchange').count()
  if i==1:click('ask','talk');assert 'VERITAS' in p.locator('.assistant').inner_text()
  if i==3:click('ask','hint');assert p.locator('[data-value=hint]').is_disabled()
  if i==4:assert p.evaluate("sessionFor('number').joined")
  click('go','play');click('go','signals');click('signal',i)
  assert p.evaluate("sessionFor('cipher').config")==c
  if i%2:
   for j in range(p.evaluate('levels[ci][2]')):
    p.fill('#answer','WRONG');click('verify')
   assert p.evaluate('ended()&&!round.won')
  else:
   p.fill('#answer',p.evaluate('signals[round.id].answer'));p.press('#answer','Enter')
   assert p.evaluate('round.won')
  assert p.locator('[data-action=verify]').is_disabled()
  results.append([c,m,i,'both protocols'])
  print(results[-1],flush=True)
 assert not errors
 Path('evidence/interactions.json').write_text(json.dumps(dict(checks=results,errors=errors),indent=2))
