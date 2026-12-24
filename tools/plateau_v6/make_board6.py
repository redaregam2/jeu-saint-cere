# Plateau v6 (en ligne) : la case 5 « La Bave » glisse à droite, posée sur la rivière, pour laisser la place au Jardin public en 3D.
import json
B = json.load(open('/home/claude/work/board/board5.json')); SP = {s['id']: s for s in B['spaces']}
SP['5']['x'] = round(SP['5']['x'] + 18, 1)
json.dump(B, open('/home/claude/work/board/board6.json', 'w'), ensure_ascii=False, indent=0)
print('case 5 →', SP['5']['x'], SP['5']['y'])
