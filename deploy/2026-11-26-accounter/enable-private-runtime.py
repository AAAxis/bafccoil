import json
import os
import stat
import subprocess
from pathlib import Path
from time import sleep
from urllib.request import Request, urlopen

def nginx(*args):
    subprocess.run(['chroot','/host','/usr/sbin/nginx',*args],check=True)
def check(endpoint):
    payload = b'{"query":"{myMemberships{id}}"}'
    for headers in ({}, {'X-Dev-Auth':'00000000-0000-0000-0000-000000000000'}, {'Authorization':'Bearer invalid'}):
        request = Request(endpoint,data=payload,headers={'Content-Type':'application/json', **headers})
        with urlopen(request,timeout=6) as response:
            body=json.load(response)
        assert body['data'] is None and body['errors'][0]['extensions']['code']=='UNAUTHENTICATED'
check('http://127.0.0.1:3024/graphql')
conf=Path('/host/etc/nginx/sites-available/bafc.co.il.conf')
old=conf.read_text()
start=old.index('    location = /accounter/graphql {')
end=old.index('\n    }',start)+len('\n    }')
assert '127.0.0.1:3023/graphql' in old[start:end]
replacement='''    location = /accounter/graphql {
        proxy_pass http://127.0.0.1:3024/graphql;
        proxy_http_version 1.1;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_buffering off;
        client_max_body_size 25m;
    }'''
backup=conf.with_name(conf.name+'.before-accounter-private-runtime-20261126')
with backup.open('x') as f:
    f.write(old)
def write(contents):
    tmp=conf.with_name(conf.name+'.accounter-auth.tmp')
    with tmp.open('x') as f:
        f.write(contents)
    tmp.chmod(stat.S_IMODE(conf.stat().st_mode))
    os.replace(tmp,conf)
try:
    write(old[:start]+replacement+old[end:])
    nginx('-t')
    nginx('-s','reload')
    sleep(2)
    check('https://bafc.co.il/accounter/graphql')
    for page in ('/accounter/login','/audit'):
        with urlopen('https://bafc.co.il'+page,timeout=6) as response:
            assert response.status == 200
    print('Public API connected. Anonymous requests denied internally and over HTTPS. Login page and Audit returned HTTP 200.')
except Exception:
    write(old)
    nginx('-t')
    nginx('-s','reload')
    raise
