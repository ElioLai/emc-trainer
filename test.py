import os
from pathlib import Path
from playwright.sync_api import sync_playwright
from PIL import Image
base=Path.cwd()
os.environ['TEMP']=os.environ['TMP']=str(base/'checks')
with sync_playwright() as p:
 browser=p.chromium.launch(channel='chrome',args=['--enable-unsafe-swiftshader','--no-first-run'])
 for w,h in [(1366,800),(390,844)]:
  ctx=browser.new_context(viewport={'width':w,'height':h},is_mobile=w<500,has_touch=w<500,offline=True)
  pg=ctx.new_page()
  errors=[]
  pg.on('pageerror',lambda e:errors.append(str(e)))
  pg.on('request',lambda r:errors.append(r.url) if r.url.startswith('http') else None)
  pg.set_default_timeout(4000)
  pg.goto((base/'审阅/index.html').as_uri()+'?mode=basics')
  def click(a):
   l=pg.locator(f'[data-a="{a}"]').first
   if w<500:l.tap()
   else:l.click()
  def shot(name):
   file=f'checks/{w}-{name}.png'
   pg.screenshot(path=file,full_page=True)
   im=Image.open(file);im.thumbnail((820,650));im.save(f'checks/{w}-small.png')
  shot('start')
  print(w,errors,pg.locator('#lab').get_attribute('class'),flush=True)
  assert not errors and not pg.locator('.flat').count()
  pg.mouse.move(w*.3,230);pg.mouse.down();pg.mouse.move(w*.45,250);pg.mouse.up()
  click('ab0');click('ab1');click('view0');click('view1')
  click('guide');click('layer2');click('sub1');click('sub2');click('close')
  click('lang');assert 'ferrite' in pg.locator('aside').inner_text();click('lang')
  for j in range(5):
   click('dir');click('case'+str(j))
   for r in range(2):
    assert pg.locator('[data-a=start]').first.is_disabled()
    for i in range(3):click('tag'+str(i))
    if j==2 and r==0:pg.screenshot(path=f'checks/{w}-eft.png',full_page=True)
    click('start')
    for n in range(3):
     click('pick1');assert pg.locator('.warn').is_visible()
     click('pick2');assert pg.locator('.warn').is_visible()
     click('pick0')
    if j==0 and r==0:pg.screenshot(path=f'checks/{w}-review.png',full_page=True)
    current=pg.locator('aside h3').inner_text()
    if r==0:
     prev=current;click('again')
    else:assert current!=prev
   click('record');pg.locator('textarea').fill('Test '+str(j));click('close')
   pg.reload();click('record');assert pg.locator('textarea').input_value()=='Test '+str(j);click('close')
   assert pg.evaluate('document.documentElement.scrollWidth<=innerWidth')
   print(w,j,'pass',flush=True)
  assert '5/5' in pg.locator('header').inner_text() and not errors,errors
  ctx.close()
 browser.close()

import http.server,threading,functools
handler=functools.partial(http.server.SimpleHTTPRequestHandler,directory=str(base/'审阅'))
with http.server.ThreadingHTTPServer(('127.0.0.1',0),handler) as server,sync_playwright() as p:
 threading.Thread(target=server.serve_forever,daemon=True).start()
 browser=p.chromium.launch(channel='chrome',args=['--disable-webgl'])
 pg=browser.new_page()
 pg.goto(f'http://127.0.0.1:{server.server_port}/index.html?mode=basics')
 pg.evaluate('navigator.serviceWorker.ready.then(()=>true)')
 pg.context.set_offline(True);pg.reload()
 assert pg.locator('.flat').count() and pg.locator('.tag').count()==3
 pg.locator('.tag').first.click()
 assert pg.locator('.evidence.open').count()==1
 print('localhost cached offline reload + no WebGL pass')
 browser.close();server.shutdown()
