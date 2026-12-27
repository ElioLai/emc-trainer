from practice_test import sync_playwright,root,folder,url,browser_channel,snap
import json,functools,http.server,threading
with sync_playwright() as pw:
 browser=pw.chromium.launch(channel=browser_channel,args=['--enable-unsafe-swiftshader'],downloads_path=str(folder))
 errors=[]
 def setup(w,h):
  global ctx,pg
  ctx=browser.new_context(viewport={'width':w,'height':h},is_mobile=w<700,has_touch=w<700,offline=True)
  pg=ctx.new_page();pg.set_default_timeout(3500)
  pg.on('pageerror',lambda e:errors.append(str(e)))
  pg.on('request',lambda r:errors.append(r.url) if r.url.startswith('http') else None)
 def click(k):
  el=pg.locator('[data-action="'+k+'"]').first
  if w<700:el.tap()
  else:el.click()
 def fit(name):
  bad=pg.evaluate("""()=>['header','article','aside','dialog[open]','.segments','.tools','.phaseLine','.dataGrid'].flatMap(a=>Array.from(document.querySelectorAll(a)).filter(e=>e.clientWidth&&e.scrollWidth>e.clientWidth+1).map(e=>[a,e.scrollWidth,e.clientWidth]))""")
  if bad:
   snap(pg,'bad-'+str(w)+'-'+name)
   print('OVERFLOW',w,name,bad,flush=True)
   errors.append((w,name,bad))
  assert pg.evaluate('document.documentElement.scrollWidth<=innerWidth'),name
 def labels(name):
  bad=pg.evaluate("""()=>{const boxes=[...document.querySelectorAll('.tag span')].map(e=>e.getBoundingClientRect());const zone=document.querySelector('#lab').getBoundingClientRect();return boxes.some((v,i)=>v.x<0||v.right>innerWidth||v.y<zone.top||v.bottom>zone.bottom||boxes.some((u,j)=>j<i&&u.x<v.right&&v.x<u.right&&u.y<v.bottom&&v.y<u.bottom))}""")
  if bad:
   snap(pg,'labels-'+str(w)+'-'+name)
   print('OVERLAP',w,name,flush=True)
   errors.append(('labels',w,name))
 for w,h in [(320,650),(360,740),(412,915),(768,1024),(915,412),(1024,768),(1920,1080)]:
  setup(w,h);pg.goto(url+'?lab=PROX1&lang=en')
  fit('initial');labels('initial')
  click('top');labels('top')
  if w in [320,915,1920]:snap(pg,'layout-'+str(w))
  click('reset')
  for k in ['dir','kit','refs','log','demo','guide','quiz']:
   click(k);fit(k)
   if k=='demo':
    for i in [0,2,3,8,10]:
     click('bench:select-'+str(i));fit(k+str(i))
   click('close')
  click('lang');fit('zh')
  click('basics');pg.wait_for_selector('[data-a=fixes]');fit('intro')
  pg.locator('[data-a=fixes]').click();pg.wait_for_selector('[data-action=home]')
  fit('return')
  print('layout checked',w,flush=True)
  ctx.close()
 for w in [390,1366]:
  setup(w,844)
  pg.goto(url+'?show=quiz'+('&lang=en' if w>900 else ''))
  snap(pg,'assessment-'+str(w))
  def quiz():return pg.evaluate("JSON.parse(localStorage.getItem('emc.lab.fixes.v2')).quiz")
  q=quiz()
  for i,x in enumerate(q['deck']):
   click('quizPick:'+str((x['index']+int(i%2==0))%3))
   assert pg.locator('.quizOpt[disabled]').count()==3
   if i==0:
    snap(pg,'assessment-feedback-'+str(w));pg.reload();pg.wait_for_selector('.quizOpt:disabled')
   click('quizNext')
  assert '6 / 13' in pg.locator('dialog h2').inner_text()
  assert pg.locator('dialog details').count()==7
  snap(pg,'assessment-summary-'+str(w))
  click('quizAgain')
  other=quiz()
  assert all(x['index']!=next(y for y in other['deck'] if y['group']==x['group'])['index'] for x in q['deck'])
  for x in other['deck']:
   click('quizPick:'+str(x['index']));click('quizNext')
  assert '13 / 13' in pg.locator('dialog h2').inner_text()
  click('close');click('log')
  with pg.expect_download() as file:click('saveAll')
  path=folder/f'assessment-{w}.txt';file.value.save_as(path)
  assert path.read_text(encoding='utf8').count(' — ')==26
  click('close')
  print('two assessment rounds',w,flush=True)
  ctx.close()
 browser.close()
 print('layout and quiz errors',errors,flush=True)
 assert not errors
