"""Full user-path checks with a separate local Chrome process. Never contacts a live instrument."""
import os,json,subprocess,sys
from pathlib import Path
from playwright.sync_api import sync_playwright
from PIL import Image
root=Path.cwd()
folder=root/'checks'
folder.mkdir(exist_ok=True)
os.environ['TEMP']=os.environ['TMP']=str(folder)
browser_channel='chrome'
url=(root/'审阅/index.html').as_uri()
api="""import {missions} from './missions.js';import {methods} from './methods.js';import {dispositions} from './trials.js';console.log(JSON.stringify({missions,methods,dispositions}))"""
src=json.loads(subprocess.check_output(['node','--input-type=module','-e',api]).decode('utf8'))
missions=src['missions']
def snap(page,name,thumb=(940,750)):
 file=folder/(name+'.png')
 page.screenshot(path=file,full_page=True,animations='disabled')
 im=Image.open(file);im.thumbnail(thumb);im.save(folder/(name+'-s.png'))
def trial(p,w,en,quick=False):
 context=p.new_context(viewport={'width':w,'height':844 if w<700 else 768},is_mobile=w<700,has_touch=w<700,offline=True,accept_downloads=True)
 page=context.new_page()
 errors=[]
 page.on('pageerror',lambda e:errors.append(str(e)))
 page.on('request',lambda r:errors.append(r.url) if r.url.startswith('http') else None)
 page.set_default_timeout(5000)
 page.goto(url+('?lang=en' if en else ''))
 def click(k):
  target=page.locator('[data-action="'+k+'"]').first
  if w<700:target.tap()
  else:target.click()
 def word(s):return s.split('|')[int(en)]
 def fit():
  assert not errors,errors
  assert page.evaluate('document.documentElement.scrollWidth<=innerWidth'),page.url
  assert page.evaluate("Array.from(document.querySelectorAll('dialog[open],aside,header,article')).every(e=>e.scrollWidth<=e.clientWidth+1)")
 def choose(txt):
  target=page.locator('aside .option').filter(has_text=txt)
  assert target.count()==1,txt
  if w<700:target.tap()
  else:target.click()
 snap(page,f'{w}-start-v2'+('-en' if en else ''))
 assert page.locator('#lab.flat').count()==0
 click('expand');click('top');click('reset');click('expand')
 click('guide');click('layer:1');click('layer:2');click('topic:2');click('close')
 click('kit');fit();snap(page,f'library-{w}')
 for lookup,k in [('猪尾巴','screen'),('Y 电容','leak'),('加磁环','core'),('单点接地','return')]:
  page.locator('#search').fill(lookup);assert page.locator('[data-action="detail:'+k+'"]').count()
 page.locator('#search').fill(word('磁环|ferrite'))
 assert page.locator('.catalogRow').count()>0
 click('detail:core');click('returnKit');click('close')
 click('dir');page.locator('#search').fill('RE1');click('go:RE1')
 if not en:
  for n in range(11):
   click('demo');click('bench:select-'+str(n))
   assert page.locator('.apparatus svg').count()==1
   if n==3:click('bench:set-1-1')
   before=page.locator('.apparatus').inner_html()
   click('bench:set-0-1')
   if n!=0:assert before!=page.locator('.apparatus').inner_html(),n
   if n==0:click('bench:set-2-2')
   if n in [0,1,2,5,8]:snap(page,f'{w}-demo{n}')
   fit();click('bench:reset');click('close')
 print('navigation, library, guide, demo and initial checks passed',w,flush=True)
 done=[0]*4
 for j,m in enumerate(missions):
  if quick and m['n']!=1 and j!=59:continue
  if quick:
   click('dir');click('go:'+m['id'])
  assert word(m['title'])==page.locator('aside h2').inner_text(),m['id']
  assert page.locator('[data-action=start]').is_disabled()
  if m['n']==1:snap(page,f"{w}-scene-{m['group']}",(512,400))
  for i in range(3):click('tag:'+str(i))
  assert page.locator('.evidence.open').count()==3
  if j==0:
   page.reload()
   assert page.locator('.evidence.open').count()==3
  click('start')
  targets=m['choices']
  name=word(m['primary']['title'])
  if m['n']==1:
   choose(word(src['methods'][targets[1]]['clue']))
   assert page.locator('[role=status]').count()
  choose(word(m['primary']['clue']))
  assert page.locator('[data-action=verify]').is_disabled()
  choose(word(src['methods'][targets[2]]['title']))
  assert page.locator('[data-action=verify]').is_disabled()
  if j==0:
   choose(word(src['methods'][targets[1]]['title']))
   assert page.locator('[data-action=verify]').is_disabled()
  choose(name)
  assert page.locator('[data-action=verify]').is_enabled()
  if w>900:assert page.locator('[data-action=verify]').evaluate('(e)=>e.getBoundingClientRect().bottom<=innerHeight+1')
  if j==0:
   click('phase:2');click('phase:0');click('phase:1');snap(page,f'{w}-trial-v2'+('-en' if en else ''))
   page.reload();assert page.locator('[data-action=verify]').is_enabled()
  if w>900:assert page.locator('[data-action=verify]').evaluate('(e)=>e.getBoundingClientRect().bottom<=innerHeight+1')
  click('verify')
  grid=page.locator('.miniData' if w<901 else '#plot')
  a,b,c,d,e,f=[int(x) for x in grid.locator('.cell b').all_inner_texts()]
  result=2 if abs(a-c)>3 else 3 if a-b<=3 else 1 if e>d+3 else 0
  if m['n']==1:
   choose(word(src['dispositions'][(result+1)%4][0]));assert page.locator('[role=status]').count()
  choose(word(src['dispositions'][result][0]))
  assert page.locator('.summary').is_visible()
  done[result]+=1
  fit()
  if j==0:
   snap(page,f'{w}-final-v2'+('-en' if en else ''))
   click('recap');page.locator('textarea').fill('本地试学 A < B & C')
   with page.expect_download() as got:click('saveOne')
   fpath=folder/('export-'+str(w)+'.txt')
   got.value.save_as(fpath)
   assert '本地试学 A < B & C' in fpath.read_text(encoding='utf8')
   click('close');page.reload();click('recap')
   assert page.locator('textarea').input_value()=='本地试学 A < B & C'
   click('close');click('guide');click('layer:3');assert page.locator('dialog .warn').count();click('close')
  if m['n']==1:print(w,m['id'],done,flush=True)
  if not quick and j+1<len(missions):click('next')
 if not quick:
  assert sum(done)==60
  assert '60' in page.locator('#title .sub').inner_text()
  click('log')
  assert page.locator('dialog .catalogRow').count()==60
  click('close')
 fit()
 print('PASS',w,'total',sum(done),'verdicts',done,flush=True)
 context.close()
if __name__=='__main__':
 with sync_playwright() as pw:
  b=pw.chromium.launch(channel=browser_channel,args=['--enable-unsafe-swiftshader'],downloads_path=str(folder))
  try:
   if 'mobile' not in sys.argv:trial(b,1366,False,'quick' in sys.argv)
   if 'desktop' not in sys.argv:trial(b,390,'chinese' not in sys.argv,'quick' in sys.argv)
  finally:b.close()
