import os
from pathlib import Path
from playwright.sync_api import sync_playwright
from PIL import Image
base=Path.cwd()
os.environ['TEMP']=os.environ['TMP']=str(base/'checks')
with sync_playwright() as p:
 b=p.chromium.launch(channel='chrome',args=['--enable-unsafe-swiftshader'])
 for w,h in [(1366,768),(390,844)]:
  ctx=b.new_context(viewport={'width':w,'height':h},is_mobile=w<500,has_touch=w<500,offline=True)
  page=ctx.new_page()
  page.on('pageerror',lambda e:print('error',str(e)))
  page.set_default_timeout(2500)
  page.goto((base/'审阅/index.html').as_uri())
  def shot(label):
   name=f'checks/{w}-{label}'
   page.screenshot(path=name+'.png',full_page=True)
   img=Image.open(name+'.png')
   img.thumbnail((920,720));img.save(name+'-s.png')
  def click(a):page.locator('[data-action="'+a+'"]').first.click()
  shot('practice')
  click('dir');shot('dir');click('close')
  for i in range(3):click('tag:'+str(i))
  click('start');shot('locate');click('pick:core');click('trial:edge');click('trial:core');shot('trial')
  click('verify');shot('verify');click('decide:0');shot('done')
  ctx.close()
 b.close()
