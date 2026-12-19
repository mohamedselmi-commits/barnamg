import re,sys,os
D=os.path.dirname(os.path.abspath(__file__))
r=lambda f:open(os.path.join(D,f),encoding='utf-8').read()
head=r('head.html'); app=r('app.js'); eng=r('engine.js'); ins=r('install.js')
ex=r('ex.js').strip(); alt=r('alt.js').strip()
an_old=r('an_old.js').strip()
an_old=re.sub(r'^const AN=\{\s*','',an_old); an_old=re.sub(r'\};\s*$','',an_old).rstrip().rstrip(',')
an=an_old+',\n'+r('an_new.js').strip().rstrip(',')+',\n'+r('an_alt.js').strip().rstrip(',')
eng=eng.replace('/*AN*/',an)
app=app.replace('/*ENGINE*/',eng).replace('/*INSTALL*/',ins).replace('/*EX*/',ex).replace('/*ALT*/',alt)
for m in ['/*ENGINE*/','/*INSTALL*/','/*EX*/','/*ALT*/','/*AN*/']: assert m not in app, m
out=head+'{\n'+app+'\n}\n</script>\n</body>\n</html>\n'
open(os.path.join(D,'..','index.html'),'w',encoding='utf-8').write(out)
print('built',len(out))
