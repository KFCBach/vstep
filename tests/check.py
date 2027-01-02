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
const denyWrite = p => { if (/^(marks|tests)[/]/.test(p) && sessionStorage.who !== 't') throw Error('permission-denied') };
const snap = p => ({id: p.split('/').pop(), exists: () => p in data(), data: () => data()[p]});
const write = (p, v) => { const d = data(); if (v) d[p] = v; else delete d[p]; sessionStorage.fs = JSON.stringify(d); subs.forEach(f => f()) };
export const getFirestore = () => 0;
export const doc = (_, ...p) => p.join('/');
export const collection = (_, c) => ({c});
export const getDoc = async p => { deny(p); return snap(p) };
export const runTransaction = async (_, fn) => { if (sessionStorage.offline) throw Error('unavailable'); await fn({get: async p => snap(p), set: (p, v) => { denyWrite(p); write(p, v) }}) };
export const setDoc = async (p, v) => { denyWrite(p); write(p, v) };
export const deleteDoc = async p => { denyWrite(p); write(p) };
export const onSnapshot = (r, ok) => { const f = () => ok(r.c ? {docs: Object.keys(data()).filter(p => p.startsWith(r.c + '/')).map(snap)} : snap(r)); subs.push(f); setTimeout(f); return () => subs.splice(subs.indexOf(f), 1) };'''}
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

    # the shipped Reading tests work signed out
    for t in pg.evaluate('window.READING'):
        parts = t['src'].split('## ')[1:]
        qs = [{'o': [m[k] for k in 'abcd'], 'a': m['key']} for m in re.finditer(r'^\d+\. .+\nA\. (?P<a>.+)\nB\. (?P<b>.+)\nC\. (?P<c>.+)\nD\. (?P<d>.+)\nAnswer: (?P<key>[A-D])$', t['src'], re.M)]
        assert [len(re.findall('^Answer:', x, re.M)) for x in parts] == [10] * 4 and len(qs) == 40, t['id']
        assert 1900 <= sum(len(re.split(r'\n\d+\. ', x)[0].split('\n', 1)[1].split()) for x in parts) <= 2500, t['id']
        assert all(len(set(q['o'])) == 4 for q in qs), t['id']
        assert all(7 <= sum(q['a'] == a for q in qs) <= 13 for a in 'ABCD'), t['id']
        longest = sum(len(q['o']['ABCD'.index(q['a'])]) > max(len(o) for o in q['o'] if o != q['o']['ABCD'.index(q['a'])]) for q in qs)
        assert longest <= 14, f"{t['id']}: the right answer is the longest one {longest} times"
        pg.goto(url + '#tests')
        pg.click(f'article:has-text("{t["title"]}") >> text=Take test')
        for i, q in enumerate(qs, 1):
            pg.check(f"#q{i}{q['a']}")
        pg.click('#submit')
        pg.wait_for_selector('text=40 of 40 correct: 10.0 out of 10')
        pg.click('#again')
        assert pg.inner_text('#answered') == '0 of 40 answered'

    # highlighting a word in a passage looks it up
    def highlight(word):
        pg.evaluate("""word => { for (const a of document.querySelectorAll('#view-run article, #view-vocab article, #view-vocab fieldset')) { const w = document.createTreeWalker(a, 4);
            while (w.nextNode()) { const n = w.currentNode, i = n.data.indexOf(word); if (i < 0) continue;
                n.parentElement.scrollIntoView({block: 'center'}); getSelection().setBaseAndExtent(n, i, n, i + word.length); return } } throw Error('no ' + word) }""", word)
    def looked_up(word, *expected):
        highlight(word)
        pg.wait_for_selector('#dict.ask')
        assert pg.inner_text('#dict') == 'Translate'
        pg.click('#dict button')
        pg.wait_for_function('t => document.querySelector("#dict:not([hidden])")?.textContent.includes(t)', arg=expected[0], timeout=5000)
        shown = pg.inner_text('#dict')
        assert all(t in shown for t in expected) and '[object' not in shown, (word, shown)
    pg.goto(url + '#run-reading-1')
    looked_up('volunteers', 'tình nguyện viên', 'without payment', 'Example:', 'Synonyms:', 'unpaid worker')
    assert '/english-vietnamese/volunteer' in pg.get_attribute('#dict a:has-text("Vietnamese")', 'href')
    pg.click('#dict .top button')
    looked_up('olunteer', 'tình nguyện viên') # part of a word
    looked_up('take part', 'tham gia')
    looked_up('broken', 'vỡ', '\nbreak\n') # its own meaning and the verb
    looked_up('neighbour', 'From the Vocabulary tab', 'hàng xóm', 'Our neighbour feeds the cat')
    box = pg.locator('#dict').bounding_box()
    assert box['x'] >= 0 and box['y'] >= 0 and box['x'] + box['width'] <= 1200 and box['y'] + box['height'] <= 900, box
    pg.click('#dict h3 >> nth=0') # reading the panel does not close it
    pg.wait_for_timeout(400)
    assert pg.is_visible('#dict')
    pg.click('#dict .top button')
    assert not pg.is_visible('#dict')
    looked_up('volunteers', 'tình nguyện viên')
    pg.click('h1:visible')
    pg.wait_for_selector('#dict', state='hidden')
    looked_up('volunteers', 'tình nguyện viên')
    pg.goto(url + '#tests')
    assert not pg.is_visible('#dict')

    # it works on the Vocabulary pages too, and the word can be heard
    pg.evaluate("window.said = []; speechSynthesis.speak = u => said.push([u.text, u.lang]); document.querySelector('#view-run').replaceChildren()")
    pg.goto(url + '#vocab-b1-1')
    looked_up('borrow', 'From the Vocabulary tab', 'mượn')
    pg.wait_for_selector('#dict .sounds >> text=/ˈbɒrəʊ/')
    assert 'ˈbɑːroʊ' in pg.inner_text('#dict .sounds') and 'ˈhaʊshəʊld' in pg.inner_text('#view-vocab')
    pg.click('#dict [aria-label="Listen to borrow (UK)"]')
    pg.click('#dict .top button')
    pg.click('#view-vocab [aria-label="Listen to household (US)"]')
    assert pg.evaluate('said') == [['borrow', 'en-GB'], ['household', 'en-US']], pg.evaluate('said')
    pg.goto(url + '#vocab-b1-1-test')
    for where in '#view-vocab legend', '#view-vocab label span':
        pg.locator(where).first.scroll_into_view_if_needed()
        word = pg.evaluate('''where => { const w = document.createTreeWalker(document.querySelector(where), 4); let n;
            while (n = w.nextNode()) { const all = [...n.data.matchAll(/[a-z]{4,}/g)], m = all[all.length - 1]; if (m) { getSelection().setBaseAndExtent(n, m.index, n, m.index + m[0].length); return m[0] } } }''', where)
        pg.click('#dict.ask button')
        pg.wait_for_selector('#dict .top h2')
        assert pg.inner_text('#dict h2') == word
        pg.click('#dict .top button')

    pg.evaluate("sessionStorage.who = 't'")
    pg.goto(url + '#teacher')
    pg.reload()
    pg.wait_for_selector('#learners td')
    row = pg.inner_text('#learners')
    assert 'Lan' in row and '10.0 on track for C1' in row and '7.0 on track for B2' in row, row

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
    assert '8.5 on track for C1' in pg.inner_text('#cards') and '6.5 on track for B2' in pg.inner_text('#cards')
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
    pg.click('#history summary')
    assert 'Part 1: 1/1 · Part 2: 1/1 · Part 3: 1/1' in pg.inner_text('#history') and 'Every answer is right.' in pg.inner_text('#history')
    assert all(pg.evaluate(paused)), 'audio plays on after leaving the test'
    # every score from 0.0 to 10.0, rounded to the nearest 0.5, has exactly one row in the starting stage table
    pg.evaluate("sessionStorage.who = 'u2'")
    pg.goto(url + '#test')
    pg.reload()
    rows = pg.evaluate("[...document.querySelector('#start table').rows].slice(1).map(r => [...r.cells].map(c => c.textContent))")
    def stages(score):
        found, score = [], int(score * 2 + .5) / 2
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

    # the last result (33 of 40) keeps the score of each passage and the wrong answers, and broken saved data does not break the page
    pg.evaluate('''() => { const d = JSON.parse(sessionStorage.fs);
        d['attempts/u2'].list.push({id: 'bad', skill: 'Listening', name: 'Broken', score: 1, at: 1, picked: 'AB', key: 'A', sizes: 'x'}); sessionStorage.fs = JSON.stringify(d) }''')
    pg.goto(url + '#progress')
    pg.reload()
    pg.locator('#history summary').first.click()
    row = pg.locator('#history details').first
    assert 'Passage 1: 10/10 · Passage 2: 10/10 · Passage 3: 10/10 · Passage 4: 3/10' in row.inner_text(), row.inner_text()
    assert row.locator('li').count() == 7 and row.locator('li').first.get_attribute('value') == '34', row.inner_text()
    assert re.search(r'Answered [A-D]\. \w.*\nRight answer ' + KEY[33] + r'\. \w', row.inner_text()), row.inner_text()
    pg.evaluate("dispatchEvent(new Event('hashchange'))")
    assert pg.locator('#history details[open]').count() == 1, 'a redraw closed the open result'
    assert 'Broken' in pg.inner_text('#history')
    pg.evaluate('''() => { const d = JSON.parse(sessionStorage.fs); d['attempts/u2'].list.pop(); sessionStorage.fs = JSON.stringify(d) }''')

    # a submitted result stays as marked when the teacher later changes the key; a new try uses the new key
    pg.goto(url + '#tests')
    pg.click('article:has-text("Mine") >> text=Take test')
    pg.wait_for_selector('#view-run h1 >> text=Mine')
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

    # vocabulary: every level is open from the start, missed words come back, and guest progress moves to the account
    pg.click('text=Sign out')
    pg.wait_for_selector('text=Sign in with Google')
    pg.goto(url + '#vocab')
    pg.wait_for_selector('.levels')
    assert pg.locator('.levels a').count() == pg.locator('.levels li').count() == 15, 'every level is open'
    bank = pg.evaluate("""() => Object.values(VOCAB).flat().map(l => l.words.trim().split('\\n').map(x => x.split('|').map(y => y.trim())))""")
    words = [w for level in bank for w in level]
    assert len({w[0] for w in words}) == len(words) == 225, 'a word is used twice'
    for w in words:
        assert len(w) == 5 and all(w), w
        assert len(re.findall(rf'\b{re.escape(w[0])}\b', w[4])) == 1, f'example must contain the word once: {w}'
    defs = {w[3]: w[0] for w in words}
    assert len(defs) == len(words), 'two words share a meaning'
    def vocab_test(level, wrong=()):
        """answers a level's test, missing the given words or the given number of questions; returns the words asked"""
        pg.goto(url + f'#vocab-{level}-test')
        pg.wait_for_selector('#view-vocab .quiz')
        asked = []
        for f in pg.locator('#view-vocab .quiz fieldset').all():
            legend = f.locator('legend').inner_text()
            meaning = re.search('“(.+)”', legend)
            word = defs[meaning[1]] if meaning else re.search('What does (.+) mean', legend)[1]
            options = f.locator('input').evaluate_all('o => o.map(x => x.value)')
            answer = word if meaning else next(d for d, w in defs.items() if w == word)
            assert len(set(options)) == 4 and answer in options, options
            miss = len(asked) < wrong if isinstance(wrong, int) else word in wrong
            f.locator('input').nth(next(i for i, o in enumerate(options) if (o != answer) == miss)).check()
            asked.append(word)
        pg.click('#view-vocab .quiz [type=submit]')
        pg.wait_for_selector('#view-vocab .quiz-result')
        return asked
    assert len(vocab_test('b1-1', 4)) == 15
    assert 'not passed yet' in pg.inner_text('#view-vocab .quiz-result')
    pg.goto(url + '#vocab')
    assert 'Passed' not in pg.inner_text('.levels >> nth=0'), '11 of 15 is not a pass'
    assert len(vocab_test('c1-5')) == 20, 'the last level works before any other is passed'
    vocab_test('b1-1', ['chore', 'queue'])
    assert '13 of 15 correct: you passed' in pg.inner_text('#view-vocab .quiz-result')
    pg.reload()
    asked = vocab_test('b1-2')
    assert len(asked) == 20 and {'chore', 'queue'} <= set(asked), asked
    pg.goto(url + '#vocab')
    assert pg.locator('.levels a', has_text='Passed').count() == 3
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
    assert pg.locator('.levels a', has_text='Passed').count() == 0, 'progress left behind after sign-out'

    # classroom: complete lessons, feedback on every answer, 5 of 6 passes, and guest progress moves to the account
    lessons = pg.evaluate("LESSONS")
    assert len({l['id'] for l in lessons}) == len(lessons)
    longest = 0
    for l in lessons:
        assert l['band'] in ('B1', 'B2', 'C1') and all(l[k] for k in ('title', 'seen', 'learn', 'steps', 'traps')), l['id']
        qs = [q for part in l['practice'] for q in part['qs']]
        assert len(qs) == 6, l['id']
        for q in [*([l['example']['q']] if 'q' in l['example'] else []), *qs]:
            options = [o.split(' | ') for o in q[1:]]
            assert len(options) == 4 and all(len(o) == 2 and all(o) for o in options) and len({o[0] for o in options}) == 4, q
            longest += len(options[0][0]) > max(len(o[0]) for o in options[1:])
        for text in [l['learn'], l['example']['think'], *l['steps'], *l['traps'], *[part['text'] for part in l['practice']], *[q[0] for q in qs]]:
            assert text.count('**') % 2 == 0, f'unclosed bold: {text[:60]}'
    assert longest < len(lessons) * 7 * .45, f'the right answer is the longest one in {longest} of {len(lessons) * 7} questions'
    # every Listening part has its recording, and no recording is left over
    hear = [l for l in lessons if l['id'].startswith('l-')]
    read = [l for l in lessons if l['id'].startswith('r-')]
    write = [l for l in lessons if l['id'].startswith(('w-', 'e-'))]
    grammar = [l for l in lessons if l['id'].startswith('g-')]
    speak = [l for l in lessons if l['id'].startswith('s-')]
    groups = hear, read, write, speak, grammar
    assert all(groups) and sum(map(len, groups)) == len(lessons)
    # a model letter or essay is as long as the exam asks
    for l in write + speak:
        assert l['task'] and l['check'] and l['example']['label'] and l['example']['prompt'], l['id']
        assert l in write or l['taskLabel'], l['id']
        if 'taskLabel' not in l:
            assert len(l['example']['text'].split()) >= (120 if l['id'].startswith('w-') else 250), l['id']
    clips = {f"{l['id']}-{n}.mp3" for l in hear for n in range(len(l['practice']) + 1)}
    assert clips == {f.name for f in (Path(__file__).parent.parent / 'audio').glob('l-*.mp3')}
    plain = lambda text: ' '.join(text.replace('**', '').split())
    def take_lesson(l, wrong=0):
        """answers the lesson, missing the first questions"""
        pg.goto(url + '#class-' + l['id'])
        pg.wait_for_function('t => document.querySelector("#view-class h1")?.textContent === t', arg=l['title'])
        qs = [q for part in l['practice'] for q in part['qs']]
        for n, (q, f) in enumerate(zip(qs, pg.locator('#view-class .quiz fieldset').all())):
            right = q[1].split(' | ')[0]
            options = f.locator('input').evaluate_all('o => o.map(x => x.value)')
            if right.startswith('['):
                assert options == ['[A]', '[B]', '[C]', '[D]'], options
            f.locator('input').nth(next(i for i, o in enumerate(options) if (o != right) == (n < wrong))).check()
        assert '[object' not in pg.text_content('#view-class'), l['id']
        # a script stays closed until the answers are in
        script = plain(l['practice'][-1]['text'])
        assert (script in plain(pg.inner_text('#view-class'))) != (l in hear), l['id']
        assert pg.locator('#view-class .quiz audio').count() == (len(l['practice']) if l in hear else 0), l['id']
        pg.click('#view-class .quiz [type=submit]')
        pg.wait_for_selector('#view-class .quiz-result')
        assert script in plain(pg.inner_text('#view-class')), l['id']
        # each note must sit beside its own answer
        for q, f in zip(qs, pg.locator('#view-class .quiz fieldset').all()):
            shown = f.locator('label').evaluate_all("o => o.map(x => [x.querySelector('input').value, x.querySelector('.why').textContent])")
            assert sorted(shown) == sorted(o.split(' | ') for o in q[1:]), shown
        return pg.inner_text('#view-class .quiz-result')
    all_passed = lambda: all(f'{len(x)} of {len(x)} lessons passed' in pg.inner_text('#view-class') for x in groups)
    take_lesson(lessons[0], 2)
    assert '4 of 6 correct: not passed yet' in pg.inner_text('#view-class .quiz-result')
    pg.goto(url + '#class')
    assert all(f'0 of {len(x)} lessons passed' in pg.inner_text('#view-class') for x in groups) and pg.locator('#view-class .levels a').count() == len(lessons)
    assert '5 of 6 correct: lesson passed' in take_lesson(lessons[0], 1)
    for l in lessons[1:]:
        assert '6 of 6 correct' in take_lesson(l), l['id']
    pg.goto(url + '#class')
    assert all_passed() and 'Passed 83%' in pg.inner_text('#view-class')
    pg.click('text=Sign in with Google')
    pg.wait_for_selector('text=Sign out')
    pg.wait_for_function("JSON.parse(sessionStorage.fs)['attempts/u2'].vocab.passed['l-part3'] === 100 && !localStorage['vstep-vocab']")
    kept = pg.evaluate("JSON.parse(sessionStorage.fs)")['attempts/u2']
    assert kept['vocab']['passed']['b1-3'] == 100 and kept['vocab']['words'] == after['vocab']['words'] and kept['list'] == after['list'], 'lessons lost other progress'
    assert all_passed()
    pg.evaluate("sessionStorage.offline = 1")
    take_lesson(lessons[0])
    pg.wait_for_selector('#view-class >> text=Saved in this browser only.')
    pg.evaluate("delete sessionStorage.offline")
    pg.click('#view-class >> text=Try saving again')
    pg.wait_for_selector('#view-class >> text=Saved to your account.')
    pg.click('text=Sign out')
    pg.wait_for_selector('text=Sign in with Google')
    pg.goto(url + '#class')
    pg.wait_for_selector(f'text=0 of {len(read)} lessons passed')
    # a Writing lesson opens its task on the Writing page, but never over unfinished work
    pg.goto(url + '#class-w-layout')
    pg.click('text=Write and hand in')
    pg.wait_for_selector('#h-task', state='visible')
    first = next(l for l in write if l['id'] == 'w-layout')['task']
    assert pg.input_value('#h-task') == first and pg.input_value('#h-kind') == 'letter'
    pg.fill('#h-text', 'Dear Ben,')
    pg.goto(url + '#class-e-effects')
    pg.click('text=Write and hand in')
    pg.wait_for_selector('text=You have unfinished work on the Writing page.')
    assert pg.input_value('#h-task') == first and pg.input_value('#h-text') == 'Dear Ben,'
    pg.evaluate("document.querySelector('#h-text').value = ''")
    pg.click('text=Write and hand in')
    pg.wait_for_selector('#h-task', state='visible')
    assert pg.input_value('#h-kind') == 'essay' and pg.input_value('#h-task') != first
    pg.fill('#h-task', '')
    pg.select_option('#h-kind', 'letter')
    pg.goto(url + '#class-e-plan')
    pg.wait_for_selector('#your-turn')
    assert pg.locator('text=Write and hand in').count() == 0
    # recordings load, and starting one stops the other
    pg.goto(url + '#class-l-format')
    pg.wait_for_selector('#view-class audio')
    playing = pg.evaluate("""async () => { const a = [...document.querySelectorAll('#view-class audio')].slice(0, 2)
        a.forEach(x => x.muted = true); await a[0].play(); await a[1].play(); return a.map(x => !x.paused && x.duration > 3) }""")
    assert playing == [False, True], playing

    # the teacher manages the words, and learners get the changed list
    pg.goto(url + '#words')
    pg.wait_for_selector('text=Only the teacher can change the word list.')
    assert not pg.is_visible('#words-tab') and not pg.is_visible('#w-main')
    pg.evaluate("sessionStorage.who = 't'")
    pg.reload()
    pg.click('#words-tab')
    pg.wait_for_selector('#w-table >> text=borrow')
    def word(**fields):
        for k, v in fields.items():
            pg.fill('#w-' + k, v)
        pg.click('#w-save')
    def levels():
        return pg.evaluate("JSON.parse(sessionStorage.fs)['tests/vocab']?.levels")
    for bad, why in [(dict(w='', vi='x', **{'def': 'y', 'ex': 'z'}), 'Enter the word.'), (dict(w='Queue'), 'already in B1 level 1'),
                     (dict(w='kettle', **{'def': 'extremely tired'}), '“exhausted” already has this meaning'), (dict(**{'def': 'a pot for boiling water', 'ex': 'Two kettles.'}), 'must contain “kettle”')]:
        word(**bad)
        assert why in pg.inner_text('#w-err'), why
    assert levels() is None, 'a refused word was saved'
    word(ex='Kettle on! Put the kettle on (the big one).')
    pg.wait_for_selector('text=Added “kettle” in B1 level 1.')
    assert len(levels()) == 15 and len(levels()[0]['words']) == 16
    # edit in place, then move to another level
    pg.click('[aria-label="Edit borrow"]')
    word(vi='mượn đồ')
    pg.wait_for_selector('text=Saved “borrow” in B1 level 1.')
    assert levels()[0]['words'][0]['vi'] == 'mượn đồ'
    pg.click('[aria-label="Edit borrow"]')
    pg.select_option('#w-to', 'b1-2')
    word()
    pg.wait_for_selector('text=Saved “borrow” in B1 level 2.')
    assert [len(l['words']) for l in levels()[:3]] == [15, 16, 15]
    remove = pg.locator('#w-table tr', has_text='chore').locator('text=Remove')
    remove.click()
    assert len(levels()[0]['words']) == 15, 'removed without confirming'
    pg.click('text=Confirm remove')
    pg.wait_for_selector('text=Removed “chore”.')
    # levels: move, add, rename, delete
    pg.click('[aria-label="Move Study and work up"]')
    pg.wait_for_selector('text=Moved “Study and work”.')
    assert [l['id'] for l in levels()[:2]] == ['b1-2', 'b1-1']
    assert pg.is_disabled('[aria-label="Move Education up"]'), 'a level cannot leave its group'
    pg.fill('#w-topic', 'Kitchn')
    pg.click('#w-lsave')
    pg.wait_for_selector('text=Added “Kitchn”.')
    assert [l['title'] for l in levels()].index('Kitchn') == 5 and pg.is_visible('#w-empty')
    pg.click('[aria-label="Rename Kitchn"]')
    pg.fill('#w-topic', 'Kitchen')
    pg.click('#w-lsave')
    pg.wait_for_selector('text=Saved the new name.')
    pg.locator('#w-levels tr', has_text='Society').locator('text=Delete').click()
    pg.click('text=Confirm delete with 15 words')
    pg.wait_for_selector('text=Deleted “Society”.')
    assert len(levels()) == 15 and levels()[5]['title'] == 'Kitchen'
    pg.goto(url + '#tests')
    pg.wait_for_selector('#list >> text=Mine')
    assert not pg.locator('#list >> text=Word list').count(), 'the word list shows as a test'
    # a learner sees the new order without the empty level, keeps passed levels, and is tested on the new word
    pg.evaluate("sessionStorage.who = 'u2'")
    pg.goto(url + '#vocab')
    pg.reload()
    pg.wait_for_selector('.levels')
    assert pg.locator('.levels li').count() == 14 and 'Kitchen' not in pg.inner_text('.stages')
    assert pg.inner_text('.levels a').startswith('Level 1: Study and work') and pg.locator('.levels a').count() == 14
    assert pg.locator('.levels li', has_text='Passed').count() == 4, 'passed levels must survive the new order'
    defs['a pot for boiling water'] = 'kettle'
    asked = vocab_test('b1-1')
    assert 'kettle' in asked and 'chore' not in asked, asked
    for f in pg.locator('#view-vocab .quiz fieldset').all():
        assert 'kettle on' not in f.locator('p').first.inner_text().lower() or 'What does' in f.locator('legend').inner_text(), 'the answer is in the sentence'

    # offline: a finished test says it was not saved, and signing out asks before losing it
    pg.evaluate("sessionStorage.offline = 1")
    pg.goto(url + '#tests')
    pg.click('article:has-text("Listen") >> text=Take test')
    if pg.is_visible('#again'):
        pg.click('#again')
    pg.check('#q1A')
    pg.click('#submit')
    pg.click('#submit')
    pg.wait_for_selector('text=Your score was not saved.')
    pg.click('text=Sign out')
    pg.wait_for_selector('text=Lose unsaved work and sign out')
    pg.evaluate("delete sessionStorage.offline")
    pg.click('text=Try saving again')
    pg.wait_for_selector('text=Saved to your progress.')

    # an edited test: answers given to the old version are dropped, an untouched open one is replaced, a started one is left alone
    edit = '''([q, at]) => { const d = JSON.parse(sessionStorage.fs), k = Object.keys(d).find(k => d[k].title === 'Mine');
        Object.assign(d[k], {at}); d[k].passages[0].qs[0].q = q; sessionStorage.fs = JSON.stringify(d) }'''
    redraw = "import('https://www.gstatic.com/firebasejs/12.19.0/firebase-firestore.js').then(m => m.setDoc('attempts/u2', JSON.parse(sessionStorage.fs)['attempts/u2']))"
    pg.goto(url + '#tests')
    pg.click('article:has-text("Mine") >> text=Take test')
    pg.wait_for_selector('#view-run h1 >> text=Mine')
    pg.check('#q1A')
    pg.evaluate(edit, ['Second version?', 2])
    pg.evaluate(redraw)
    assert 'Q?' in pg.inner_text('#f1 legend') and pg.is_checked('#q1A'), 'a started test changed under the learner'
    pg.reload()
    pg.wait_for_selector('text=Your teacher changed this test')
    assert 'Second version?' in pg.inner_text('#f1 legend') and not pg.is_checked('#q1A')
    pg.evaluate(edit, ['Third version?', 3])
    pg.evaluate(redraw)
    pg.wait_for_selector('#f1 >> text=Third version?')

    # a score typed today is the latest one, and Teacher view says the learner typed it
    pg.goto(url + '#progress')
    pg.evaluate('''() => { const d = JSON.parse(sessionStorage.fs);
        d['attempts/u2'].list = [{id: 'x', skill: 'Listening', score: 5, right: 5, total: 10, at: Date.now() - 1000, name: 'Test'}]; sessionStorage.fs = JSON.stringify(d) }''')
    pg.reload()
    pg.select_option('#log-skill', 'Listening')
    pg.fill('#log-score', '8')
    pg.click('#log-btn')
    pg.wait_for_selector('text=Score saved.')
    assert '8.0 on track for B2' in pg.inner_text('#cards')
    pg.evaluate("sessionStorage.who = 't'")
    pg.goto(url + '#teacher')
    pg.reload()
    pg.wait_for_selector('#learners td')
    row = pg.inner_text('#learners')
    assert 'Lan' in row and '8.0 on track for B2 (self)' in row and '8.5 on track for C1 (self)' not in row, row

    # the teacher edits a test they have just opened, and gets the new version
    pg.goto(url + '#tests')
    pg.click('article:has-text("Mine") >> text=Take test')
    pg.wait_for_selector('#view-run h1 >> text=Mine')
    pg.check('#q1A')
    pg.goto(url + '#tests')
    pg.click('article:has-text("Mine") >> text=Edit')
    pg.fill('#e-text', '1. Fourth version?\nA. a\nB. b\nC. c\nD. d\nAnswer: A')
    pg.click('#e-save')
    pg.click('article:has-text("Mine") >> text=Take test')
    pg.wait_for_selector('#f1 >> text=Fourth version?')
    assert not pg.is_checked('#q1A')

    # a learner hands in Writing; the teacher reads and marks it; the learner sees the mark and comment
    fs = lambda: pg.evaluate("JSON.parse(sessionStorage.fs)")
    def sign_in(who, view):
        pg.evaluate("w => { if (w) sessionStorage.who = w; else delete sessionStorage.who }", who)
        pg.goto(url + view)
        pg.reload()
    sign_in(None, '#writing')
    pg.wait_for_selector('text=Sign in to hand in your work')
    assert pg.is_disabled('#h-send')
    pg.fill('#h-task', 'Write to <b>Minh</b>.')
    pg.fill('#h-text', 'Dear Minh,\n\nSee you <i>soon</i>.')
    sign_in('u2', '#writing')
    pg.wait_for_function("!document.querySelector('#h-send').disabled")
    assert pg.input_value('#h-text').startswith('Dear Minh'), 'the draft was lost at sign-in'
    kept = fs()['attempts/u2']
    pg.evaluate("sessionStorage.offline = 1")
    pg.click('#h-send')
    assert 'has 5 words' in pg.inner_text('#h-msg'), pg.inner_text('#h-msg')
    pg.click('#h-send')
    pg.wait_for_selector('text=Not handed in.')
    pg.click('text=Sign out')
    pg.wait_for_selector('text=Lose unsaved work and sign out')
    pg.evaluate("delete sessionStorage.offline")
    pg.click('#h-send')
    pg.wait_for_selector('text=Handed in. Your teacher')
    pg.wait_for_selector('#h-list >> text=Waiting for a mark')
    assert pg.input_value('#h-text') == '' and pg.evaluate("localStorage['vstep-essay']") is None
    now = fs()['attempts/u2']
    assert now['list'] == kept['list'] and now['vocab'] == kept['vocab'] and len(now['essays']) == 1, 'handing in lost other data'
    # a second learner who has no scores, with one broken entry that must not break Teacher view
    pg.evaluate("""() => { const d = JSON.parse(sessionStorage.fs);
        d['attempts/u3'] = {name: 'Nam', list: [], essays: [null, {id: 'bad', kind: 'toString', task: 1}, {id: 'e3', kind: 'essay', task: 'Q', text: 'word '.repeat(260), at: 5}]};
        sessionStorage.fs = JSON.stringify(d) }""")
    pg.goto(url + '#mark-u3-e3')
    pg.wait_for_selector('text=Only the teacher can see this.')
    sign_in('t', '#teacher')
    pg.wait_for_selector('#essays td')
    assert [x.split('\t')[0] for x in pg.locator('#essays tr').all_inner_texts()[1:]] == ['Nam', 'Lan']
    assert 'Nam' in pg.inner_text('#learners')
    pg.locator('#essays tr', has_text='Lan').locator('a').click()
    pg.wait_for_selector('#m-work >> text=Dear Minh')
    assert 'See you <i>soon</i>.' in pg.inner_text('#m-work') and '(5 words)' in pg.inner_text('#m-work')
    def parts(*marks):
        for i, n in enumerate(marks):
            pg.locator('#m-parts input').nth(i).fill(n)
    for bad in '', '11', '6.2':
        parts('6', '6', '6', bad)
        pg.click('#m-save')
        assert 'Give all four parts a mark' in pg.inner_text('#m-msg')
    old = len(fs()['marks/u2']['list'])
    parts('7', '6', '6', '5')
    assert 'Mark for this piece: 6.0' in pg.inner_text('#m-total')
    pg.fill('#m-note', 'Good start.')
    pg.evaluate(redraw)
    assert pg.input_value('#m-note') == 'Good start.', 'a redraw wiped the comment'
    pg.click('#m-save')
    pg.wait_for_selector('#essays >> text=6.0 on track for B2')
    # marking again replaces the mark, also when the page is opened directly
    pg.locator('#essays tr', has_text='Lan').locator('a').click()
    pg.reload()
    pg.wait_for_selector('#m-main', state='visible')
    assert [x.input_value() for x in pg.locator('#m-parts input').all()] == ['7', '6', '6', '5'] and pg.input_value('#m-note') == 'Good start.'
    parts('7', '6.5', '6.5', '6')
    pg.click('#m-save')
    pg.wait_for_selector('#essays >> text=6.5 on track for B2')
    assert len(fs()['marks/u2']['list']) == old + 1, fs()['marks/u2']
    assert '6.5 on track for B2 (letter only)' in pg.inner_text('#learners'), pg.inner_text('#learners')
    # Writing = (letter + 2 x essay) / 3, rounded to 0.5, from the newest pieces; an older piece marked later does not count
    pg.evaluate('''() => { const d = JSON.parse(sessionStorage.fs), l = d['marks/u2'].list, at = Date.now();
        l.push({id: 'n2', skill: 'Writing', name: 'Essay', essay: 'z2', score: 8, at: at + 1}, {id: 'n1', skill: 'Writing', name: 'Essay', essay: 'a1', score: 2, at: at + 2});
        sessionStorage.fs = JSON.stringify(d) }''')
    sign_in('t', '#teacher')
    pg.wait_for_selector('#learners >> text=7.5 on track for B2')
    # one mark from before the four parts is kept until all four are filled in
    pg.evaluate('''() => { const d = JSON.parse(sessionStorage.fs);
        d['marks/u3'] = {list: [{id: 'o', skill: 'Writing', name: 'Essay', essay: 'e3', score: 5.5, at: 9}]}; sessionStorage.fs = JSON.stringify(d) }''')
    sign_in('t', '#mark-u3-e3')
    pg.wait_for_selector('text=Earlier mark: 5.5.')
    sign_in('u2', '#writing')
    pg.click('#h-list >> text=6.5 on track for B2')
    pg.wait_for_selector('#h-list >> text=Good start.')
    assert 'Task fulfilment: 7.0 · Organisation: 6.5 · Vocabulary: 6.5 · Grammar: 6.0' in pg.inner_text('#h-list')
    pg.click('#h-list >> text=Delete')
    pg.click('#h-list >> text=Confirm delete')
    pg.wait_for_selector('#h-empty', state='visible')
    pg.goto(url + '#progress')
    pg.wait_for_selector('#history >> text=Teacher’s mark: Letter or email')
    assert 'Letter 6.5 · Essay 8.0 (counts double)' in pg.inner_text('#cards'), pg.inner_text('#cards')
    assert 'Best 8.5 · 3 results' in pg.inner_text('#cards'), 'a letter on its own was counted as a full Writing score: ' + pg.inner_text('#cards')

    # Vietnamese: the button translates every screen, leaves exam texts and saved data in English, keeps open work, and switches back exactly
    vi = pg.evaluate("VI")
    keys = [s for l in lessons for s in (l['title'], l['seen'], *l['learn'].split('\n\n'), *l['steps'], *l['traps'], l['example']['think'],
            *([l['example']['label'], *l['check']] if 'task' in l else []), *([l['taskLabel']] if 'taskLabel' in l else []),
            *(o.split(' | ')[1] for q in [*([l['example']['q']] if 'q' in l['example'] else []), *(q for part in l['practice'] for q in part['qs'])] for o in q[1:]))]
    assert not (gone := [k for k in keys if k not in vi]), f'no Vietnamese in vi.js for: {gone[:3]}'
    for k, v in vi.items():
        assert v and v.count('**') % 2 == 0 and set(re.findall(r'{(\d)}', v)) <= {str(n + 1) for n in range(len(re.findall(r'{n?}', k)))}, k
    english = """() => { const out = [], w = document.createTreeWalker(document.body, 4);
        while (w.nextNode()) { const n = w.currentNode, e = n.parentElement, s = n.nodeValue.trim();
            if (!e.closest('script,style,pre,[data-en]') && e.translate && e.checkVisibility() && /[a-z]{2,} [a-z]{2,}/i.test(s.replace(/“.*?”/g, '')) && !/[^\\x00-\\x7f–—…“”’→·]/.test(s)) out.push(s) }
        return out }"""
    def all_vietnamese(where):
        pg.wait_for_timeout(50)
        left = [s for s in pg.evaluate(english) if s not in vi.values()]
        assert not left, f'{where} still shows English: {left}'
    sign_in(None, '#pathway')
    before = pg.inner_text('body')
    pg.click('#lang')
    assert 'Lộ trình học VSTEP' in pg.inner_text('h1') and pg.evaluate("document.documentElement.lang") == 'vi'
    all_vietnamese('pathway')
    pg.click('#lang')
    assert pg.inner_text('body') == before, 'switching back changed the page'
    pg.click('#lang')
    # a lesson, switched while answering
    pg.goto(url + '#class')
    pg.reload()
    pg.wait_for_selector('text=Đã đạt 0/25 bài học.')
    all_vietnamese('classroom')
    for l in lessons:
        pg.goto(url + '#class-' + l['id'])
        pg.wait_for_function('t => document.querySelector("#view-class h1")?.textContent === t', arg=vi[l['title']])
        assert l['practice'][0]['qs'][0][0].replace('**', '') in pg.inner_text('#view-class'), 'a question was translated'
        pg.eval_on_selector_all('#view-class details', 'd => d.forEach(x => x.open = true)')
        all_vietnamese(l['id'])
    pg.locator('#view-class .quiz input').first.check()
    pg.click('#lang')
    assert pg.inner_text('#view-class h1') == lessons[-1]['title'] and pg.locator('#view-class .quiz input').first.is_checked()
    pg.click('#lang')
    pg.click('#view-class .quiz [type=submit]')
    pg.wait_for_selector('text=Còn 5 câu chưa trả lời.')
    pg.click('#view-class .quiz [type=submit]')
    pg.wait_for_selector('#view-class .quiz-result')
    all_vietnamese('lesson result')
    pg.goto(url + '#vocab-b1-1-test')
    pg.wait_for_selector('#view-vocab .quiz')
    pg.click('#view-vocab .quiz [type=submit]')
    pg.click('#view-vocab .quiz [type=submit]')
    pg.wait_for_selector('#view-vocab .quiz-result')
    all_vietnamese('vocabulary test')
    for h in '#vocab', '#vocab-b1-1', '#vocab-b1-2', '#tests', '#writing', '#progress', '#teacher', '#words', '#mark-x-y', '#new', '#run-none':
        pg.goto(url + h)
        all_vietnamese(h)
    pg.goto(url + '#test')
    passage = pg.evaluate("JSON.parse(document.querySelector('#builtin').textContent).passages[0].text.split('\\n')[0]")
    assert passage in pg.inner_text('#view-run'), 'a passage was translated'
    highlight('morning')
    pg.click('#dict >> text=Dịch')
    pg.wait_for_selector('#dict >> text=buổi sáng')
    all_vietnamese('dictionary')
    pg.click('#dict .top button')
    pg.click('#go')
    pg.check('#q1D')
    pg.click('#lang')
    assert pg.is_checked('#q1D') and pg.inner_text('#answered') == '1 of 40 answered'
    pg.click('#lang')
    assert pg.inner_text('#answered') == 'Đã trả lời 1/40'
    pg.click('#submit')
    pg.click('#submit')
    pg.wait_for_selector('text=Đúng 1/40 câu')
    all_vietnamese('test result')
    # a menu shows Vietnamese but saves the English name
    sign_in('u2', '#progress')
    pg.wait_for_selector('#log', state='visible')
    assert 'Nghe' in pg.inner_text('#log-skill')
    pg.select_option('#log-skill', 'Listening')
    pg.fill('#log-score', '7.5')
    pg.click('#log-btn')
    pg.wait_for_selector('text=Đã lưu điểm.')
    assert fs()['attempts/u2']['list'][-1]['skill'] == 'Listening', fs()['attempts/u2']['list'][-1]
    pg.eval_on_selector_all('#history details', 'd => d.forEach(x => x.open = true)')
    all_vietnamese('my progress')
    sign_in('t', '#teacher')
    pg.wait_for_selector('#essays td')
    all_vietnamese('teacher view')
    pg.locator('#essays a').first.click()
    pg.wait_for_selector('#m-main', state='visible')
    all_vietnamese('marking')
    pg.goto(url + '#progress')
    pg.select_option('#who', 'u2')
    all_vietnamese('a learner’s progress')
    pg.goto(url + '#words')
    pg.wait_for_selector('#w-table td')
    pg.locator('#w-table button').first.click()
    all_vietnamese('manage words')
    assert pg.input_value('#w-pos') in ('noun', 'verb', 'adjective', 'adverb', 'phrasal verb', 'phrase')
    pg.goto(url + '#new')
    pg.wait_for_selector('#e-title', state='visible')
    pg.fill('#e-title', 'Nghe 2')
    pg.select_option('#e-skill', 'Listening')
    pg.fill('#e-text', '1. Q?\nA. a\nB. b\nC. c\nD. d\nAnswer: A')
    all_vietnamese('test editor')
    pg.click('#e-save')
    pg.wait_for_selector('#list >> text=Nghe 2')
    assert [d['skill'] for k, d in fs().items() if d.get('title') == 'Nghe 2'] == ['Listening']
    all_vietnamese('tests')
    assert not errors, errors
    b.close()
print('all checks passed')
