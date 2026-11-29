import json
import subprocess
old = json.loads(subprocess.check_output(['docker','inspect','bafc-next']))[0]
assert old['Config']['Image'] == 'bafc-next:2026-09-08'
args = ['docker','run','-d','--name','bafc-next-accounter-nav','--restart','unless-stopped','-p','127.0.0.1:3022:3000']
internal = {'PATH','NODE_VERSION','YARN_VERSION','NODE_ENV','PORT'}
for value in old['Config']['Env']:
    if value.partition('=')[0] not in internal:
        args += ['--env', value]
args += ['bafc-next:accounter-nav-20261126']
p = subprocess.run(args, capture_output=True)
assert p.returncode == 0, 'Candidate container could not start'
print('Candidate started')
