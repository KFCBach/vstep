"""Checks firestore.rules in the Firestore emulator. Needs Java 21.
curl -fo emulator.jar https://storage.googleapis.com/firebase-preview-drop/emulator/cloud-firestore-emulator-v1.19.8.jar
python tests/check_rules.py emulator.jar
"""
import base64, json, subprocess, sys, tempfile, time
from pathlib import Path
from urllib import error, request

PORT = 8089
BASE = f'http://127.0.0.1:{PORT}'
opener = request.build_opener(request.ProxyHandler({}))
b64 = lambda d: base64.urlsafe_b64encode(json.dumps(d).encode()).decode().rstrip('=')
def token(uid, verified=True):
    return b64({'alg': 'none'}) + '.' + b64({'sub': uid, 'user_id': uid, 'email': uid + '@x.test', 'email_verified': verified}) + '.'
def allowed(who, method, path):
    req = request.Request(f'{BASE}/v1/projects/demo-vstep/databases/(default)/documents/{path}', method=method,
        data=b'{"fields": {}}' if method == 'PATCH' else None, headers={'Content-Type': 'application/json', **({'Authorization': 'Bearer ' + who} if who else {})})
    try:
        opener.open(req, timeout=10)
        return True
    except error.HTTPError as e:
        if e.code == 404: # allowed to look, nothing there
            return True
        assert e.code == 403, (method, path, e.code, e.read())
        return False

teacher, lan, nam, unverified, guest = token('teacher'), token('lan'), token('nam'), token('teacher', False), None
R, W, D = 'GET', 'PATCH', 'DELETE'
CASES = [ # who, action, path, allowed
    (lan, W, 'attempts/lan', True), (lan, R, 'attempts/lan', True), (nam, R, 'attempts/lan', False), (nam, W, 'attempts/lan', False),
    (nam, D, 'attempts/lan', False), (lan, R, 'attempts', False), (teacher, R, 'attempts', True), (teacher, W, 'attempts/lan', False),
    (teacher, W, 'marks/lan', True), (lan, R, 'marks/lan', True), (lan, W, 'marks/lan', False), (lan, D, 'marks/lan', False), (nam, R, 'marks/lan', False), (lan, R, 'marks', False),
    (teacher, W, 'tests/a', True), (lan, R, 'tests', True), (lan, W, 'tests/a', False), (lan, D, 'tests/a', False),
    (teacher, R, 'teacher/me', True), (lan, R, 'teacher/me', False), (unverified, R, 'teacher/me', False), (unverified, W, 'tests/a', False),
    (guest, R, 'tests', False), (guest, R, 'attempts/lan', False), (guest, W, 'attempts/lan', False), (teacher, W, 'other/a', False),
]
text = (Path(__file__).resolve().parent.parent / 'firestore.rules').read_text(encoding='utf-8')
assert text.count('PUT-TEACHER-EMAIL-HERE') == 1, 'the public file must keep the placeholder, not a real email'
with tempfile.TemporaryDirectory() as tmp:
    rules = Path(tmp) / 'test.rules'
    rules.write_text(text.replace('PUT-TEACHER-EMAIL-HERE', 'teacher@x.test'), encoding='utf-8')
    java = subprocess.Popen(['java', '-jar', sys.argv[1], '--host', '127.0.0.1', '--port', str(PORT), '--rules', str(rules)], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    try:
        for _ in range(60):
            assert java.poll() is None, 'the emulator stopped: check Java and that port 8089 is free'
            try:
                opener.open(BASE, timeout=1)
                break
            except OSError:
                time.sleep(.5)
        for who, method, path, want in CASES:
            name = {teacher: 'teacher', lan: 'lan', nam: 'nam', unverified: 'unverified teacher', guest: 'guest'}[who]
            assert allowed(who, method, path) == want, f'{name} {method} {path} should be {"allowed" if want else "refused"}'
    finally:
        java.terminate()
        java.wait()
print(f'all {len(CASES)} rules checks passed')
