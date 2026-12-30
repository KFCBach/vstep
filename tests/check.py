import io, wave
import re
from pathlib import Path
from playwright.sync_api import sync_playwright
# fake Firebase modules served in place of the real SDK
FAKE = {
'app': 'export const initializeApp = c => c;',
'auth': '''export const getAuth = () => ({authStateReady: async () => {}, get currentUser() { const u = sessionStorage.who; return u ? {uid: u, displayName: u === 't' ? 'Teacher' : 'Lan', email: u + '@x'} : null }});
export class GoogleAuthProvider {}
export const signInWithPopup = async () => { sessionStorage.who = 'u2' };
export const signOut = async () => { delete sessionStorage.who };''',
'firestore': '''const data = () => JSON.parse(sessionStorage.fs || '{}'), subs = [];
const deny = p => { const me = sessionStorage.who; if (p.startsWith('teacher') && me !== 't') throw Error('permission-denied') };
const denyWrite = p => { if (p.startsWith('marks/') && sessionStorage.who !== 't') throw Error('permission-denied') };
const snap = p => ({id: p.split('/').pop(), exists: () => p in data(), data: () => data()[p], metadata: {fromCache: false}});
const write = (p, v) => { const d = data(); if (v) d[p] = v; else delete d[p]; sessionStorage.fs = JSON.stringify(d); subs.forEach(f => f()) };
export const getFirestore = () => 0;
export const doc = (_, ...p) => p.join('/');
export const collection = (_, c) => ({c});
export const getDoc = async p => { deny(p); return snap(p) };
export const setDoc = async (p, v) => { denyWrite(p); write(p, v) };
export const deleteDoc = async p => { denyWrite(p); write(p) };
export const onSnapshot = (r, ok) => { const f = () => ok(r.c ? {docs: Object.keys(data()).filter(p => p.startsWith(r.c + '/')).map(snap)} : snap(r)); subs.push(f); setTimeout(f) };'''}
buf = io.BytesIO()
with wave.open(buf, 'wb') as w: # 5 seconds of silence
    w.setparams((1, 1, 8000, 40000, 'NONE', ''))
    w.writeframes(b'\x80' * 40000)
ROOT = Path(__file__).resolve().parent.parent
KEY = 'DCBADABAACDCAADCBACADBDCABDBACDDAABAACDC'
with sync_playwright() as p:
    b = p.chromium.launch()
    ctx = b.new_context(viewport={'width': 1200, 'height': 900})
    configured = [False]
    def serve(route):
        u = route.request.url
        if 'gstatic.com/firebasejs' in u:
            return route.fulfill(body=FAKE[u.split('firebase-')[-1][:-3]], content_type='text/javascript', headers={'access-control-allow-origin': '*'})
        if u.startswith('https://site.test/'):
            name = u.split('site.test/')[1].split('#')[0].split('?')[0] or 'index.html'
            if name.startswith('audio/'):
                return route.abort() if 'missing' in name else route.fulfill(body=buf.getvalue(), content_type='audio/wav')
            body = open(str(ROOT / name), encoding='utf-8').read()
            if name == 'firebase-config.js' and not configured[0]:
                body = re.sub(r'apiKey: ".*?"', 'apiKey: ""', body)
            return route.fulfill(body=body, content_type='text/javascript' if name.endswith('.js') else 'text/html; charset=utf-8')
        route.abort()
    ctx.route('**/*', serve)
    pg = ctx.new_page()
    errors = []
    pg.on('pageerror', lambda e: errors.append(str(e)))
    url = 'https://site.test/'

    pg.goto(url + '#progress')
    pg.wait_for_selector('text=Sign-in is not set up yet')
    configured[0] = True
    pg.reload()
    pg.click('text=Sign in with Google')
    pg.wait_for_selector('text=Sign out')
    assert not pg.is_visible('#teacher-tab'), 'learner sees teacher button'
    pg.fill('#log-score', '7')
    pg.click('#log-btn')
    pg.wait_for_selector('text=Score saved.')
    pg.goto(url + '#test')
    for i, a in enumerate(KEY, 1):
        pg.check(f'#q{i}{a}')
    pg.click('#submit')
    pg.wait_for_selector('text=Saved to your progress.')
    pg.click('text=Sign out')
    pg.wait_for_selector('text=Sign in with Google')
    assert pg.evaluate('localStorage.getItem("vstep-reading")') is None, 'answers left behind'

    pg.evaluate("sessionStorage.who = 't'")
    pg.goto(url + '#teacher')
    pg.reload()
    pg.wait_for_selector('#learners td')
    row = pg.inner_text('#learners')
    assert 'Lan' in row and '10.0 C1' in row and '7.0 B2' in row, row

    # the teacher marks a learner, and the learner sees the mark but cannot delete it
    pg.click('[aria-label="View Lan"]')
    pg.wait_for_selector('text=Enter a mark for Lan')
    assert pg.eval_on_selector_all('#log-skill option:not([disabled])', 'o => o.map(x => x.value)') == ['Writing', 'Speaking']
    for skill, score in ('Speaking', '6.5'), ('Writing', '8.5'):
        pg.select_option('#log-skill', skill)
        pg.fill('#log-score', score)
        pg.fill('#log-note', skill + ' task')
        pg.click('#log-btn')
        pg.wait_for_selector(f'#history >> text=Teacher’s mark: {skill} task')
        pg.wait_for_selector('text=Mark saved.')
    saved = pg.evaluate("JSON.parse(sessionStorage.fs)")
    assert [m['score'] for m in saved['marks/u2']['list']] == [6.5, 8.5], saved
    assert len(saved['attempts/u2']['list']) == 2 and 'attempts/t' not in saved, saved
    pg.evaluate("sessionStorage.who = 'u2'")
    pg.reload()
    pg.wait_for_selector('#history >> text=Teacher’s mark: Speaking task')
    assert '8.5 C1' in pg.inner_text('#cards') and '6.5 B2' in pg.inner_text('#cards')
    marks = pg.locator('#history tr', has_text='Teacher’s mark')
    assert marks.count() == 2 and marks.locator('button').count() == 0, 'learner can delete a mark'
    assert pg.inner_text('#log-title') == 'Add a score' and pg.locator('#history button').count() == 2
    pg.evaluate("sessionStorage.who = 't'")
    pg.reload()
    pg.select_option('#who', 'u2')
    pg.wait_for_selector('text=Enter a mark for Lan')
    speaking = pg.locator('#history tr', has_text='Speaking task').locator('button')
    speaking.click()
    speaking.click()
    pg.wait_for_function("!document.querySelector('#history').innerText.includes('Speaking task')")
    assert [m['score'] for m in pg.evaluate("JSON.parse(sessionStorage.fs)")['marks/u2']['list']] == [8.5]
    pg.goto(url + '#new')
    pg.wait_for_selector('#e-title', state='visible')
    assert not pg.is_visible('#e-gen') and not pg.is_visible('#e-tidy')
    pg.fill('#e-title', 'Mine')
    pg.fill('#e-text', '1. Q?\nA. a\nB. b\nC. c\nD. d\nAnswer: A')
    pg.click('#e-save')
    pg.wait_for_selector('#list >> text=Mine')

    # a listening test with audio: bad lines are refused, then it is added and taken
    pg.goto(url + '#new')
    pg.fill('#e-title', 'Listen')
    pg.select_option('#e-skill', 'Listening')
    Q = '\n1. Q?\nA. a\nB. b\nC. c\nD. d\nAnswer: A\n'
    for bad, why in [('Audio: http://x/a.mp3' + Q, 'must start with'), (Q + 'Audio: audio/1.wav', 'one "Audio:" line')]:
        pg.fill('#e-text', '## Part 1\n' + bad)
        pg.click('#e-save')
        assert why in pg.inner_text('#e-msg'), bad
    pg.fill('#e-text', ''.join(f'## Part {n}\nAudio: audio/{n}.wav\n{Q}' for n in (1, 2, 'missing')))
    pg.click('#e-save')
    pg.click('article:has-text("Listen") >> text=Take test')
    pg.wait_for_selector('text=This recording could not be loaded')
    pg.wait_for_function("[...document.querySelectorAll('audio')].slice(0, 2).every(a => a.duration === 5)")
    paused = "[...document.querySelectorAll('audio')].map(a => a.paused)"
    pg.evaluate("document.querySelectorAll('audio')[0].play()")
    pg.evaluate("document.querySelectorAll('audio')[1].play()")
    pg.wait_for_function("document.querySelectorAll('audio')[0].paused")
    assert pg.evaluate(paused) == [True, False, True], 'two recordings at once'
    for i in (1, 2, 3):
        pg.check(f'#q{i}A')
    pg.click('#submit')
    pg.wait_for_selector('text=Saved to your progress.')
    pg.click('#tabs >> text=My progress')
    pg.wait_for_selector('#history >> text=Listen')
    assert '10.0 (3/3)' in pg.inner_text('#history')
    assert all(pg.evaluate(paused)), 'audio plays on after leaving the test'
    # every score from 0.0 to 10.0 has exactly one row in the starting stage table
    pg.evaluate("sessionStorage.who = 'u2'")
    pg.goto(url + '#test')
    pg.reload()
    rows = pg.evaluate("[...document.querySelector('#start table').rows].slice(1).map(r => [...r.cells].map(c => c.textContent))")
    def stages(score):
        found = []
        for label, stage, _ in rows:
            n = [float(x) for x in re.findall(r'\d+\.\d', label)]
            if 'Below' in label and score < n[0] or 'above' in label and score >= n[0] or len(n) == 2 and n[0] <= score <= n[1]:
                found.append(stage)
        return found
    for score in (n / 10 for n in range(101)):
        assert len(stages(score)) == 1, f'{score} has stages {stages(score)}'
    # the result page names the same stage as the table; 23 and 33 of 40 used to fall between rows
    for right in (15, 23, 33):
        if pg.is_visible('#again'):
            pg.click('#again')
        for i, a in enumerate(KEY, 1):
            pg.check(f'#q{i}{a if i <= right else "BCDA"["ABCD".index(a)]}')
        pg.click('#submit')
        pg.wait_for_selector('text=Saved to your progress.')
        result = pg.inner_text('#result')
        score = float(re.search(r'([\d.]+) out of 10', result)[1])
        assert f'Start reading at {stages(score)[0]} ' in result, result

    # a submitted result stays as marked when the teacher later changes the key; a new try uses the new key
    pg.goto(url + '#tests')
    pg.click('article:has-text("Mine") >> text=Take test')
    pg.check('#q1A')
    pg.click('#submit')
    pg.wait_for_selector('text=1 of 1 correct: 10.0')
    pg.wait_for_selector('text=Saved to your progress.')
    # edited in storage, as from the teacher's own computer
    pg.evaluate('''() => { const d = JSON.parse(sessionStorage.fs), k = Object.keys(d).find(k => d[k].title === 'Mine');
        d[k].passages[0].qs[0].a = 'B'; sessionStorage.fs = JSON.stringify(d) }''')
    pg.reload()
    pg.wait_for_selector('text=Saved to your progress.')
    assert '1 of 1 correct: 10.0' in pg.inner_text('#result'), pg.inner_text('#result')
    assert pg.inner_text('#f1 .mark') == 'Correct'
    pg.click('#again')
    pg.check('#q1A')
    pg.click('#submit')
    pg.wait_for_selector('text=0 of 1 correct: 0.0')
    pg.wait_for_selector('text=Saved to your progress.')

    # vocabulary: later levels stay locked until the one before is passed, missed words come back, and guest progress moves to the account
    pg.click('text=Sign out')
    pg.wait_for_selector('text=Sign in with Google')
    pg.goto(url + '#vocab')
    pg.wait_for_selector('.levels')
    assert pg.locator('.levels a').count() == 1 and pg.locator('.levels li').count() == 15
    bank = pg.evaluate("""() => Object.values(VOCAB).flat().map(l => l.words.trim().split('\\n').map(x => x.split('|').map(y => y.trim())))""")
    words = [w for level in bank for w in level]
    assert len({w[0] for w in words}) == len(words) == 225, 'a word is used twice'
    for w in words:
        assert len(w) == 5 and all(w), w
        assert len(re.findall(rf'\b{re.escape(w[0])}\b', w[4])) == 1, f'example must contain the word once: {w}'
    defs = {w[3]: w[0] for w in words}
    assert len(defs) == len(words), 'two words share a meaning'
    pg.goto(url + '#vocab-b1-2-test')
    pg.wait_for_selector('text=This level is locked')
    def vocab_test(level, wrong=()):
        """answers the open level's test, missing the given words or the given number of questions; returns the words asked"""
        pg.goto(url + f'#vocab-{level}-test')
        pg.wait_for_selector('#v-quiz')
        asked = []
        for f in pg.locator('#v-quiz fieldset').all():
            legend = f.locator('legend').inner_text()
            meaning = re.search('“(.+)”', legend)
            word = defs[meaning[1]] if meaning else re.search('What does (.+) mean', legend)[1]
            options = f.locator('input').evaluate_all('o => o.map(x => x.value)')
            answer = word if meaning else next(d for d, w in defs.items() if w == word)
            assert len(set(options)) == 4 and answer in options, options
            miss = len(asked) < wrong if isinstance(wrong, int) else word in wrong
            f.locator('input').nth(next(i for i, o in enumerate(options) if (o != answer) == miss)).check()
            asked.append(word)
        pg.click('#v-quiz [type=submit]')
        pg.wait_for_selector('#v-result')
        return asked
    assert len(vocab_test('b1-1', 4)) == 15
    assert 'not passed yet' in pg.inner_text('#v-result')
    pg.goto(url + '#vocab')
    assert pg.locator('.levels a').count() == 1, '11 of 15 must not open the next level'
    vocab_test('b1-1', ['chore', 'queue'])
    assert '13 of 15 correct: you passed' in pg.inner_text('#v-result')
    pg.reload()
    asked = vocab_test('b1-2')
    assert len(asked) == 20 and {'chore', 'queue'} <= set(asked), asked
    pg.goto(url + '#vocab')
    assert pg.locator('.levels a').count() == 3
    pg.click('text=Sign in with Google')
    pg.wait_for_selector('text=Sign out')
    pg.wait_for_function("JSON.parse(sessionStorage.fs)['attempts/u2'].vocab?.passed['b1-2'] === 100 && !localStorage['vstep-vocab']")
    vocab_test('b1-3')
    pg.wait_for_selector('text=Saved to your account.')
    before = pg.evaluate("JSON.parse(sessionStorage.fs)")['attempts/u2']
    assert before['list'], 'saving vocabulary lost the scores'
    pg.goto(url + '#progress')
    pg.fill('#log-score', '5')
    pg.click('#log-btn')
    pg.wait_for_selector('text=Score saved.')
    after = pg.evaluate("JSON.parse(sessionStorage.fs)")['attempts/u2']
    assert after['vocab'] == before['vocab'] and len(after['list']) == len(before['list']) + 1, 'saving a score lost the vocabulary'
    pg.click('text=Sign out')
    pg.wait_for_selector('text=Sign in with Google')
    pg.goto(url + '#vocab')
    pg.wait_for_selector('.levels')
    assert pg.locator('.levels a').count() == 1, 'progress left behind after sign-out'
    assert not errors, errors
    b.close()
print('all checks passed')
