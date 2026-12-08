import pathlib,json,time,mimetypes
from urllib.parse import urlparse,unquote
from playwright.sync_api import sync_playwright
R=pathlib.Path(__file__).resolve().parents[1]
url='https://odyssey.test/'
def route(r):
 path=unquote(urlparse(r.request.url).path).lstrip('/') or 'index.html';f=R/'game'/path
 if not f.is_file():r.fulfill(status=404,body='missing');return
 mime=mimetypes.guess_type(f.name)[0] or 'application/octet-stream'
 if f.suffix=='.mjs':mime='text/javascript'
 r.fulfill(status=200,content_type=mime,body=f.read_bytes())
checks=[]
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path='/usr/bin/chromium',headless=True,args=['--no-sandbox','--autoplay-policy=no-user-gesture-required']);p=b.new_page(viewport={'width':1200,'height':850});errors=[];p.on('pageerror',lambda e:errors.append(str(e)))
 p.route('https://odyssey.test/**',route);p.goto(url);p.wait_for_function('window.odysseyStatus');assert p.evaluate('odysseyStatus().mode')=='title';checks.append('title loads');p.screenshot(path=str(R/'docs/title-desktop.png'))
 p.click('#continue');p.click('#enter');p.wait_for_function("odysseyStatus().mode==='play'");assert p.locator('[data-key=aura]').is_disabled();checks.append('clean start human, aura locked');
 p.wait_for_timeout(650);p.screenshot(path=str(R/'docs/skate-desktop.png'))
 # Actual keyboard movement and jump, no mutable debug surface.
 p.keyboard.down('d');p.wait_for_timeout(650);p.keyboard.up('d');p.keyboard.press('Space');p.wait_for_timeout(950);p.keyboard.press('f');p.wait_for_timeout(100);assert p.evaluate('odysseyStatus().world.x')>200;checks.append('keyboard traversal and jump');
 p.wait_for_function("odysseyStatus().audio==='rendered'",timeout=10000);checks.append('decoded synchronized score active');
 # Controlled QA fixtures to isolate cinematic/consent flows. Test save state only, not gameplay claims.
 def fixture(s):
  p.evaluate('(s)=>localStorage.setItem("tenkoshi.odyssey.v1",JSON.stringify(s))',s);p.reload();p.wait_for_function('window.odysseyStatus');p.click('#continue')
 fixture({'level':0,'room':3,'pending':['C00'],'seen':[],'completed':['P01'],'pace':'manual'});p.wait_for_function("odysseyStatus().scene==='C00'");p.wait_for_timeout(350);p.screenshot(path=str(R/'docs/opening-desktop.png'));p.click('#next');assert p.evaluate('odysseyStatus().shot')==1;p.click('#prev');assert p.evaluate('odysseyStatus().shot')==0;p.click('#skip');p.wait_for_function("odysseyStatus().level==='P02'");checks.append('manual scene back/next/skip and level transition');
 fixture({'level':9,'room':3,'pending':['C07'],'downloaded':True,'seen':[],'completed':['L04','L05']});p.click('#skip');p.wait_for_function("odysseyStatus().mode==='consent'");assert p.evaluate('odysseyStatus().bonded')==False;p.click('#accept');p.wait_for_function("odysseyStatus().level==='L06'");p.click('#enter');assert p.evaluate('odysseyStatus().bonded');assert not p.locator('[data-key=aura]').is_disabled();checks.append('skip C07 still requires explicit consent, unlock L06');
 p.reload();p.wait_for_function('window.odysseyStatus');p.click('#continue');p.click('#enter');assert p.evaluate('odysseyStatus().bonded');checks.append('save reload preserves bond');
 # phone landscape view and touch action
 q=b.new_page(viewport={'width':862,'height':369},is_mobile=True,has_touch=True);q.on('pageerror',lambda e:errors.append(str(e)));q.route('https://odyssey.test/**',route);q.goto(url);q.wait_for_function('window.odysseyStatus');q.tap('#continue');q.tap('#enter');q.wait_for_timeout(500);q.screenshot(path=str(R/'docs/skate-phone.png'));box=q.locator('#viewport').bounding_box();assert box['width']>400 and box['height']>180;q.tap('[data-key=jump]');q.wait_for_timeout(100);assert q.evaluate('odysseyStatus().world.y')<430;checks.append('phone landscape playfield and touch jump');
 assert not errors,errors;checks.append('no browser JS exceptions in smoke runs');b.close()
out={'checks':checks,'passed':len(checks),'notes':'Chromium headless desktop and emulated phone using in-memory route responses; fixtures only for scene/bond flows. No physical-device or listening test.'};(R/'docs/BROWSER_TEST_RESULTS.json').write_text(json.dumps(out,indent=2));print(json.dumps(out,indent=2))
