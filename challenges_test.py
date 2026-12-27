from practice_test import sync_playwright,root,folder,url,browser_channel,snap
import functools,http.server,threading
answers=[[0,1,2],[1,0,1],[1,1,0],[1,3],[1,0,0],[1,2],[2,1,0],[1,1,2],[1,0,0],[1,1,1],[1,1,0]]
with sync_playwright() as pw:
 b=pw.chromium.launch(channel=browser_channel,args=['--disable-webgl'],downloads_path=str(folder))
 for w in [390,1366]:
  ctx=b.new_context(viewport={'width':w,'height':844},has_touch=w==390,is_mobile=w==390,offline=True)
  pg=ctx.new_page();pg.set_default_timeout(3000)
  errors=[]
  pg.on('pageerror',lambda e:errors.append(str(e)))
  pg.on('request',lambda r:errors.append(r.url) if r.url.startswith('http') else None)
  pg.goto(url+'?show=demo&lang='+('zh' if w==390 else 'en'))
  def click(a):
   l=pg.locator('[data-action="'+a+'"]').first
   if w==390:l.tap()
   else:l.click()
  assert pg.locator('#lab.flat').count()
  for i,cfg in enumerate(answers):
   click(f'bench:select-{i}');click('bench:job')
   assert not pg.locator('#bench .good').count()
   click('bench:hint')
   for j,v in enumerate(cfg):
    cmd=f'bench:set-{j}-{v}'
    target=pg.locator('[data-action="'+cmd+'"]')
    if target.is_enabled():click(cmd)
   assert pg.locator('#bench .good').is_visible(),i
   assert not pg.locator('.target .over').count()
   assert pg.evaluate("document.querySelector('dialog').scrollWidth<=document.querySelector('dialog').clientWidth+1")
   if i in [0,3,7]:snap(pg,f'job-{w}-{i}')
  click('close');pg.reload();click('close');click('log')
  assert '11/11' in pg.locator('dialog').inner_text()
  click('close')
  for i in range(3):click('tag:'+str(i))
  click('start');click('pick:core');click('trial:core');click('trial:seam');click('verify');click('decide:0')
  for answer in [1,2,3]:
   click('repeat')
   for i in range(3):click('tag:'+str(i))
   click('start');click('pick:core');click('trial:core');click('trial:seam');click('verify')
   click(f'decide:{answer}');assert pg.locator('aside .summary').count()
  assert not errors,errors
  print(w,'no WebGL offline, 11 tasks and 4 profiles passed',flush=True)
  ctx.close()
 ctx=b.new_context(offline=True,reduced_motion='reduce')
 pg=ctx.new_page()
 pg.add_init_script("Object.defineProperty(window,'localStorage',{get(){throw Error('blocked')}})")
 pg.goto(url)
 assert pg.locator('aside .warn').is_visible()
 assert pg.locator('#lab.running').count()==0
 pg.locator('#tags .tag').first.click()
 assert pg.locator('.evidence.open').count()
 print('storage unavailable and reduced motion passed',flush=True)
 ctx.close()
 handler=functools.partial(http.server.SimpleHTTPRequestHandler,directory=str(root/'审阅'))
 with http.server.ThreadingHTTPServer(('127.0.0.1',0),handler) as server:
  threading.Thread(target=server.serve_forever,daemon=True).start()
  base=f'http://127.0.0.1:{server.server_port}'
  pg=b.new_page()
  pg.goto(base+'/index.html?lab=CE1')
  pg.evaluate('navigator.serviceWorker.ready.then(()=>true)')
  pg.context.set_offline(True);pg.reload()
  assert '磁环' in pg.locator('aside h2').inner_text()
  pg.goto(base+'/index.html?show=quiz')
  assert pg.locator('.quizOpt').count()==3
  pg.goto(base+'/index.html?mode=basics')
  assert pg.locator('[data-a=fixes]').count()
  pg.goto(base+'/整改速查.html')
  assert pg.locator('article[id^=ref-]').count()==38
  print('PWA cached offline, practice, quiz, intro, quick reference passed',flush=True)
  server.shutdown()
 b.close()
