from PIL import Image,ImageDraw,ImageFont
from pathlib import Path
d=Path('evidence')
items=[('V3.0   /   NUMBER','screens/before-number-390.png'),('V4.0   /   DUAL AI','screens/after-number-390.png'),('V4.0   /   VERITAS','veritas.png'),('V4.0   /   ADAPTIVE','adaptive.png')]
images=[Image.open(d/p).convert('RGB') for t,p in items]
out=Image.new('RGB',(4*414+24,max(i.height for i in images)+96),'#171716')
pen=ImageDraw.Draw(out)
for j,((t,p),im) in enumerate(zip(items,images)):
 x=24+414*j;out.paste(im,(x,70));pen.text((x,24),t,font=ImageFont.truetype('DejaVuSans.ttf',20),fill='#c4cdd6' if j>=2 else '#d4b98c')
out.save(d/'Signature-Comparison.jpg',quality=92)
out.thumbnail((960,700));out.save('/tmp/actual.jpg',quality=90)
