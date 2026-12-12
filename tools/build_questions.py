"""בונה את site/questions.json (מה שהמשחק טוען) מכל בנקי השאלות המאושרים ב־questions/ch*.json.
כל בנק מגדיר זוגות (שאלה ראשית, שאלת גיבוי) בשדה slots (או prototype_slots בבנק של פרק 1)."""
import json, pathlib
root = pathlib.Path(__file__).resolve().parent.parent
slots, bonus = [], []
for f in sorted((root / 'questions').glob('ch*.json')):
    bank = json.loads(f.read_text(encoding='utf-8'))
    byid = {q['id']: q for q in bank['questions']}
    for main, backup in bank.get('slots') or bank.get('prototype_slots', []):
        s = {'course': byid[main].get('course', 'pom'), 'main': byid[main]}
        if backup: s['backup'] = byid[backup]
        slots.append(s)
    for b in bank.get('bonus', []):
        bonus.append(dict(byid[b], course=byid[b].get('course', 'pom')))
    print(f.name, len(slots), 'slots so far')
# הנושאים (קורסים) שאפשר לבחור במסך הפתיחה. נושא בלי שאלות מוצג כ"בקרוב"
courses = [{'id': 'pom', 'name': 'מבוא לפו״מ'}, {'id': 'thought', 'name': 'מחשבה מדינית'}, {'id': 'history', 'name': 'היסטוריה פוליטית'}]
out = {'_note': 'נוצר אוטומטית מ־questions/ch*.json. לא לערוך ידנית.', 'courses': courses, 'slots': slots, 'bonus': bonus}
(root / 'site/questions.json').write_text(json.dumps(out, ensure_ascii=False, indent=1), encoding='utf-8')
print(len(slots), 'slots,', len(bonus), 'bonus')
