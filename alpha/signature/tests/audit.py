from pathlib import Path
import json,re,hashlib,sys,zipfile
root=Path(sys.argv[1])
files={}
def audit(path,b):
 d={'bytes':len(b),'sha256':hashlib.sha256(b).hexdigest()}
 files[path]=d
 if path.endswith('.html'):
  s=b.decode()
  d.update({k:len(re.findall(v,s)) for k,v in {'buttons':'<button','animations':'@keyframes','media':'@media','localStorage':'localStorage','functions':'function ','script':'<script','style':'<style'}.items()})
  for tag in ['style','script']:
   d[tag+'Bytes']=sum(len(x.encode()) for x in re.findall('<'+tag+'[^>]*>(.*?)</'+tag+'>',s,re.S))
  d['functionsNamed']=re.findall(r'function (\w+)\(',s)
 if path.endswith('.json'):
  j=json.loads(b);d['entries']=len(j)
for f in sorted(root.iterdir()):
 if not f.is_file():continue
 audit(f.name,f.read_bytes())
 if f.suffix=='.zip':
  with zipfile.ZipFile(f) as z:
   assert not z.testzip()
   for p in z.namelist():audit('zip/'+p,z.read(p))
print(json.dumps(files,indent=2))
