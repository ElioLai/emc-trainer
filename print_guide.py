from pathlib import Path
import os,subprocess, pymupdf as fitz
from playwright.sync_api import sync_playwright
from PIL import Image
root=Path.cwd()
folder=root/'checks'
os.environ['TEMP']=os.environ['TMP']=str(folder)
guide=root/'审阅/整改速查.html'
pdf=root/'审阅/EMC整改速查.pdf'
with sync_playwright() as p:
 b=p.chromium.launch(channel='chrome')
 for w in [390,1280]:
  pg=b.new_page(viewport={'width':w,'height':852},is_mobile=w<700,has_touch=w<700,offline=True)
  pg.goto(guide.as_uri())
  pg.set_default_timeout(3500)
  assert pg.locator('section:not([data-name=start]) article a[href^="index.html?lab="]').count()==60
  assert pg.locator('article[id^=ref-]').count()==38
  assert pg.evaluate('document.documentElement.scrollWidth<=innerWidth')
  pg.screenshot(path=folder/f'guide-{w}.png')
  pg.locator('input').fill('磁环')
  assert 0<pg.locator('article:visible').count()<60
  pg.locator('select').select_option('CE')
  pg.locator('a[href^="index.html?lab=CE1"]').last.click()
  assert 'CE1' in pg.url and pg.locator('h2').inner_text().startswith('套上磁环')
  pg.goto(guide.as_uri())
  if w==1280:
   pg.evaluate("""()=>document.querySelectorAll('a[href^="index.html"]').forEach(a=>{a.removeAttribute('href');a.textContent=a.textContent.replace('↗','')})""")
   pg.pdf(path=pdf,prefer_css_page_size=True,print_background=True,outline=True,tagged=True)
 b.close()
with fitz.open(pdf) as doc:
 print(len(doc),'pages')
 for n,page in enumerate(doc):
  txt=page.get_text()
  print(n+1,len(txt),txt[:24].encode('unicode_escape').decode(),len(page.get_links()))
  links=[l.get('uri','') for l in page.get_links()]
  assert not any(u.startswith('file:') for u in links)
  assert txt.strip()
 if len(doc)==20:
  assert all('整改速查' in p.get_text() for p in doc)
  assert '外接线一动' in doc[1].get_text()
 subprocess.run(['pdftoppm','-scale-to','600','-png',str(pdf),str(folder/'sheet')],check=True)
 contact=Image.new('RGB',(5*221,4*320),'#c6d3e4')
 for i in range(len(doc)):
  im=Image.open(folder/f'sheet-{i+1:02d}.png');im.thumbnail((218,314))
  contact.paste(im,(i%5*221,i//5*320))
 contact.save(folder/'sheets.png')
