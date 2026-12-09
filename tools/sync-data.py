#!/usr/bin/env python3
"""Copy data/roadmap.json into the constants in index.html. Usage: python3 tools/sync-data.py [--check]"""
import json, sys
SPEC = [('PHASES','phases',None),('SKILLS','skills',None),('SKILL_MS','skill_milestones',(',',':')),
        ('SKILL_GROUPS','skill_groups',(',',':')),('IDEAS','project_ideas',None),('RANKS','ranks',None)]
d = json.load(open('data/roadmap.json', encoding='utf-8'))
L = open('index.html', encoding='utf-8').read().split('\n')
changed = False
for k, n, sep in SPEC:
    if n not in d: continue
    new = 'const %s=%s;' % (k, json.dumps(d[n], separators=sep))
    idx = [i for i, l in enumerate(L) if l.startswith('const %s=' % k)]
    if not idx: print('missing const', k); sys.exit(1)
    if L[idx[0]] != new: changed = True; L[idx[0]] = new
if '--check' in sys.argv:
    print('out of sync' if changed else 'in sync'); sys.exit(1 if changed else 0)
open('index.html', 'w', encoding='utf-8').write('\n'.join(L))
print('updated' if changed else 'no change')
