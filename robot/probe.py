import json,os,sys
from playwright.sync_api import sync_playwright
os.makedirs('out',exist_ok=True)
reqs=[]
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page()
    def onresp(r):
        try:
            if r.request.resource_type in('xhr','fetch','script','document'):
                body=''
                if r.request.resource_type in('xhr','fetch'):
                    try: body=r.text()[:20000]
                    except Exception as e: body='ERR '+str(e)
                reqs.append({'u':r.url,'m':r.request.method,'t':r.request.resource_type,'s':r.status,'pd':r.request.post_data,'b':body})
        except Exception as e: pass
    pg.on('response',onresp)
    for name,url in [('liga','https://www.hoqueipatins.fecapa.cat/?liga=4781'),('acta','https://www.hoqueipatins.fecapa.cat/?liga=4781&partido=153603')]:
        pg.goto(url,wait_until='networkidle',timeout=90000);pg.wait_for_timeout(6000)
        open(f'out/{name}.html','w').write(pg.content())
        open(f'out/{name}.txt','w').write(pg.inner_text('body'))
    b.close()
json.dump(reqs,open('out/reqs.json','w'),ensure_ascii=False,indent=1)
print(len(reqs))
