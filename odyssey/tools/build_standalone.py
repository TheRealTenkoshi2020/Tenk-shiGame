from pathlib import Path
import base64,json,re,mimetypes
R=Path(__file__).resolve().parents[1];G=R/'game'
assets={str(p.relative_to(G)):f'data:{mimetypes.guess_type(str(p))[0] or "application/octet-stream"};base64,'+base64.b64encode(p.read_bytes()).decode() for p in (G/'assets').rglob('*') if p.is_file() and p.parent.name!="films"}
code=[]
for name in ['engine','evolution','art-contract','production-art','render','audio','recorded-score','strategy','app']:
 s=(G/'src'/f'{name}.mjs').read_text();s=re.sub(r'import\s*\{[^}]+\}\s*from\s*[\'\"][^\'\"]+[\'\"];','',s);s=re.sub(r'\bexport\s+(?=(const|function|class)\b)','',s);s=s.replace('i.src=path','i.src=asset(path)').replace("esc(art)+'\" alt=","esc(asset(art))+'\" alt=").replace('link.href=sc.video','link.href=asset(sc.video)').replace('im.src=url','im.src=asset(url)').replace('fetch(path)','fetch(asset(path))').replace("v.src=scene.video||''","v.src=asset(scene.video||'')").replace('src="${src}"','src="${asset(src)}"').replace("D('still').src=url||'assets/rooms/P04-1.webp'","D('still').src=asset(url||'assets/rooms/P04-1.webp')")
 if name=='app':
  s=re.sub(r'const \[levels,scenes,score\]=await Promise\.all\(.*?\);','const [levels,scenes,score,artPack]=OD_DATA;',s,count=1) if False else s
  a=s.index('const [levels,scenes,score,artPack]');b=s.index('const artErrors=',a);s=s[:a]+'const [levels,scenes,score,artPack]=OD_DATA;\n'+s[b:]
  s=s.replace('localStorage.getItem(key)','safeStorage.getItem(key)').replace('localStorage.setItem(key,','safeStorage.setItem(key,')
 code.append(s)
base=(G/'index.html').read_text().replace('<link rel="stylesheet" href="style.css">','<style>'+(G/'style.css').read_text()+'</style>');base=re.sub(r'<script type="module" src="src/app\.mjs(?:\?[^\"]*)?"></script>','',base)
data=[json.loads((G/'src'/f'{n}.json').read_text()) for n in ['campaign','scenes','score','production-art']]
pre='const OD_DATA='+json.dumps(data,ensure_ascii=False,separators=(',',':'))+';\nconst OD_ASSETS='+json.dumps(assets,separators=(',',':'))+';\nconst asset=p=>OD_ASSETS[p]||(p.startsWith("assets/films/")?"game/"+p:p);\nconst safeStorage=(()=>{try{const s=window.localStorage;s.setItem("__odtest","1");s.removeItem("__odtest");return s}catch{let m=new Map();return {getItem:k=>m.get(k)||null,setItem:(k,v)=>m.set(k,v)}}})();\n'
script=(pre+'\n'.join(code)).replace('</script','<\\/script');html=base.replace('</body>','<script type="module">'+script+'</script></body>');(R/'PLAY_ODYSSEY.html').write_text(html);print('standalone MB',len(html)/1e6)
