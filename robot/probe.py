import os,requests,json
os.makedirs('out',exist_ok=True)
H={'User-Agent':'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124 Safari/537.36','Referer':'https://www.hoqueipatins.fecapa.cat/'}
B='https://www.server2.sidgad.es/new_portal/assets/js/'
log={}
for f in ['sidgad-core.js','sidgad-router.js','sidgad-league.js','acta/sidgad-acta-common.js','acta/sidgad-hp-acta.js','sidgad-estadisticas.js','sidgad-clasificacion.js']:
    try:
        r=requests.get(B+f,headers=H,timeout=30);log[f]=r.status_code
        open('out/'+f.replace('/','_'),'w').write(r.text)
    except Exception as e: log[f]=str(e)
json.dump(log,open('out/log.json','w'))
