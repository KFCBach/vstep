# VSTEP learning site

Static site for GitHub Pages, with Firebase for sign-in and saved data. No build step: edit `index.html` directly.

## Files
- `index.html`: the whole site (pathway, tests, test editor, writing hand-in, progress, teacher view) and the Firebase adapter script.
- `firebase-config.js`: Firebase web app config. The values are public by design.
- `vocab.js`: the starting vocabulary words, by band and level. The layout and editing rules are at the top of the file.
- `lessons.js`: the Classroom lessons. The layout and editing rules are at the top of the file.
- `reading.js`: the two Reading practice tests that ship with the site and work signed out. The editing rules are at the top of the file.
- `vi.js`: Vietnamese for the page, matched by its English wording. The rules are at the top of the file.
- `firestore.rules`: database access rules. The teacher's email is a placeholder.
- `tests/check.py`: browser test using a fake Firebase. Run: `pip install playwright && playwright install chromium && python tests/check.py`
- `tests/check_rules.py`: runs the real `firestore.rules` in Google's local test database. Needs Java 21. Run it after every rules change; the two commands are at the top of the file.

## Status
- Live at https://kfcbach.github.io/vstep/ from branch `main`, folder `/`. A push to `main` redeploys it.
- Firebase project `vstep-e6933`: Google sign-in on, `kfcbach.github.io` authorized, Firestore in `asia-southeast1`, rules published.
- Passes `tests/check.py`, which uses a fake Firebase.
- Still to check with two Google accounts: a learner can save a score, cannot see Teacher view or others' scores, and cannot add tests; the teacher can do all of these.

## To change the rules
Edit `firestore.rules`, then publish it in the Firebase console (Firestore > Rules) with `PUT-TEACHER-EMAIL-HERE` replaced by the teacher's Google email. Pushing does not publish rules. Do not commit the real email: this repository is public.

## Data
- `attempts/{uid}`: `{list: [{id, skill, name, score, right?, total?, at}], name, vocab?}`; one document per learner, last 500 results. `vocab` is `{passed: {levelId: best percent}, words: {word: [times right in a row, last tested]}}`.
- `attempts/{uid}.essays`: `[{id, kind: letter|essay, task, text, at}]`, Writing the learner handed in, up to 600 KB. It sits in `attempts` because the published rules already let only that learner write it and only they and the teacher read it.
- `marks/{uid}`: `{list: [{id, skill, name, score, at, essay?, note?}]}`; the teacher's Writing and Speaking marks for that learner. `essay` is the id of the handed-in piece and `note` is the comment on it. Only the teacher writes; the learner can read their own.
- Every save goes through `update`, a Firestore transaction, so it fails with a message when offline. A plain `getDoc` and `setDoc` would let an old copy overwrite newer results. `rev` on each document is a random number that tells the page its own save has arrived.
- `tests/{id}`: `{title, skill, minutes, passages, src, at}`, each passage `{title, text, audio?, qs}`; only the teacher writes.
- `teacher/me`: need not exist. Being allowed to read it is how the page recognises the teacher.

## Vocabulary
Levels run B1 1-5, B2 1-5, C1 1-5 in one chain. Passing a test (80%) opens the next level. A test has the level's words plus up to 5 from earlier levels: words missed last time first, then the longest overdue. Signed-out progress stays in the browser (`vstep-vocab`) and moves to the account at sign-in. The lock is in the page only, like the test answers.

The teacher edits words and levels in the Manage words tab. The first change saves the whole list to `tests/vocab` (`{levels: [{id, band, title, words: [{w, pos, vi, def, ex}]}], ...}`), which then replaces `vocab.js` for everyone signed in. It sits in `tests` because the published rules already let only the teacher write there; the page keeps it out of the test list. Signed-out visitors still get `vocab.js`. Level ids never change, so moving or renaming a level keeps learners' progress.

## Classroom
25 Listening and 25 Reading lessons, open in any order: method, worked example, 6 practice questions, a note on every answer. 80% (5 of 6) passes. Vocabulary tests and lessons share `quiz()`. A passed lesson is saved in `vocab.passed` under its id (`l-...` for Listening, `r-...` for Reading; the first letter decides the skill), next to the vocabulary levels, so sign-in, merging and offline saving work the same way. Lesson ids never change. The `seen` line says where a question type was seen: keep it honest, because no official list of types exists. Write all texts and questions new, and avoid making the right answer the longest one (`tests/check.py` limits this). Writing and Speaking lessons are planned.

In a Listening lesson each `text` is the script of `audio/<id>-<n>.mp3` (0 is the worked example, then the practice recordings), and stays hidden until the learner submits. The recordings are computer voices (Kokoro, Apache 2.0). After changing a script, make its recording again; the generator is kept outside this repository, in the project folder `classroom-listening/`.

## Vietnamese
The Tiếng Việt button in the menu switches instructions, labels, messages and lesson explanations; the choice stays in the browser (`vstep-lang`). Write every screen and lesson in English as before, then add the Vietnamese to `vi.js`: `tests/check.py` fails if a lesson text or a sentence on a screen has none. Mark exam texts, questions, answers and learners' writing with `EN` or `translate:false` so they are never translated. Never read text back from the page in code, because it may be Vietnamese.

## Listening audio
In the test editor, put `Audio: audio/file.mp3` (a file in this repository's `audio/` folder) or `Audio: https://...` (a direct link to a sound file) under a `## ` title. Saved as `audio` on that passage. The repository is public, so only add recordings we have the right to publish, never real exam recordings.

## Known limits
- Anyone with a Google account can sign in and appear in Teacher view.
- Learners write their own score records, and test answers are in the page source: use for practice, not graded exams.
- Listening recordings can be replayed freely, and there is no upload button: files are added to `audio/` by hand. No automatic marking of Writing or Speaking. Speaking recordings cannot be handed in.
- Learners can delete Writing they handed in, even after it is marked. The mark stays.
- The teacher can only mark learners who have saved a score or handed in Writing, because that is when they appear in Teacher view.
- Data saved on the Claude-hosted version does not move over.
