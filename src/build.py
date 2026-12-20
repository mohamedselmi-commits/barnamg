import re,sys,os
D=os.path.dirname(os.path.abspath(__file__))
r=lambda f:open(os.path.join(D,f),encoding='utf-8').read()
COACH=os.environ.get('COACH_URL','')
if not COACH:
    p=os.path.join(D,'coach_url.txt')
    if os.path.exists(p): COACH=open(p).read().strip()
head=r('head.html').replace('/*CSS*/',r('style.css'))
app=r('content.js')+'\n'+r('app.js'); eng=r('engine.js'); ins=r('install.js')
ex=r('ex.js').strip(); alt=r('alt.js').strip()
an_old=r('an_old.js').strip()
an_old=re.sub(r'^const AN=\{\s*','',an_old); an_old=re.sub(r'\};\s*$','',an_old).rstrip().rstrip(',')
an=an_old+',\n'+r('an_new.js').strip().rstrip(',')+',\n'+r('an_alt.js').strip().rstrip(',')+',\n'+r('an_v2.js').strip().rstrip(',')
eng=eng.replace('/*AN*/',an)
app=(app.replace('/*ENGINE*/',eng).replace('/*INSTALL*/',ins).replace('/*EX*/',ex).replace('/*ALT*/',alt)
 .replace('/*MUSCLE*/',r('muscle.js')).replace('/*XLSX*/',r('xlsx.js')).replace('/*PHOTOS*/',r('photos.js')).replace('/*GYM*/',r('gym.js')).replace('/*COACH*/',COACH))
for m in ['/*ENGINE*/','/*INSTALL*/','/*EX*/','/*ALT*/','/*AN*/','/*MUSCLE*/','/*XLSX*/','/*PHOTOS*/','/*GYM*/','/*COACH*/','/*CSS*/']: assert m not in app and m not in head, m
out=head+'{\n'+app+'\n}\n</script>\n</body>\n</html>\n'
open(os.path.join(D,'..','index.html'),'w',encoding='utf-8').write(out)
print('built',len(out),'coach' if COACH else 'no-coach-url')
