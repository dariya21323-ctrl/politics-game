"""בונה את site/questions.json (מה שהמשחק טוען) מתוך questions/ch1.json (הבנק המאושר)."""
import json, pathlib
root = pathlib.Path(__file__).resolve().parent.parent
bank = json.loads((root / 'questions/ch1.json').read_text(encoding='utf-8'))
byid = {q['id']: q for q in bank['questions']}
slots = []
for main, backup in bank['prototype_slots']:
    s = {'main': byid[main]}
    if backup: s['backup'] = byid[backup]
    slots.append(s)
out = {'_note': 'נוצר אוטומטית מ־questions/ch1.json. לא לערוך ידנית.', 'slots': slots}
(root / 'site/questions.json').write_text(json.dumps(out, ensure_ascii=False, indent=1), encoding='utf-8')
print(len(slots), 'slots')
