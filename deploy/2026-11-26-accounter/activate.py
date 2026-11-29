import os
import re
import shutil
import stat
import subprocess
from pathlib import Path
from urllib.request import urlopen

def nginx(*args):
    subprocess.run(['chroot', '/host', '/usr/sbin/nginx', *args], check=True)

def get(url):
    with urlopen(url, timeout=10) as response:
        return response.read()

conf = Path('/host/etc/nginx/sites-available/bafc.co.il.conf')
original = conf.read_text()
marker = '    location / {\n'
current_upstream = 'proxy_pass http://127.0.0.1:3002;'
assert original.count(marker) == 1 and original.count(current_upstream) == 1
assert '# BAFC Accounter' not in original
assert b'href="/accounter"' in get('http://127.0.0.1:3022/')
nginx('-t')
backup = conf.with_name(conf.name + '.before-accounter-20261126')
if backup.exists():
    assert backup.read_text() == original
else:
    with backup.open('x') as f:
        f.write(original)
dist = Path('/dist')
target = Path('/host/var/www/bafc-apps/accounter')
assert (dist / 'index.html').is_file()
assert not any(p.is_symlink() for p in dist.rglob('*'))
target.parent.mkdir(mode=0o755, parents=True, exist_ok=True)
if target.exists():
    assert {x.relative_to(dist) for x in dist.rglob('*')} == {x.relative_to(target) for x in target.rglob('*')}
    assert all(x.read_bytes() == (target / x.relative_to(dist)).read_bytes() for x in dist.rglob('*') if x.is_file())
else:
    shutil.copytree(dist, target)
target.chmod(0o755)
for p in target.rglob('*'):
    p.chmod(0o755 if p.is_dir() else 0o644)
snippet = Path('/release/nginx-accounter.conf').read_text()
new = original.replace(marker, snippet + marker).replace(current_upstream, 'proxy_pass http://127.0.0.1:3022;')
def write_conf(content):
    tmp = conf.with_name(conf.name + '.accounter.tmp')
    with tmp.open('x') as f:
        f.write(content)
    tmp.chmod(stat.S_IMODE(conf.stat().st_mode))
    os.replace(tmp, conf)

try:
    write_conf(new)
    nginx('-t')
    nginx('-s', 'reload')
    from time import sleep
    sleep(2)
    site = 'https://bafc.co.il'
    home = get(site + '/')
    assert home.count(b'href="/accounter"') >= 2
    for path in ('/accounter', '/accounter/login', '/accounter/auth/callback'):
        page = get(site + path)
        assert b'<title>Accounter</title>' in page
    js = re.search(rb'src="(/accounter/assets/[^"]+\.js)"', page)
    assert js and len(get(site + js[1].decode())) > 1000
    assert len(get(site + '/audit')) > 100
    print('Verified desktop/mobile menu links, interface, login and callback routes, JS assets, and Audit HTTP 200.')
except Exception:
    write_conf(original)
    nginx('-t')
    nginx('-s', 'reload')
    raise
