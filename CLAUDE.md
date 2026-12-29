# VSTEP learning site

Static site for GitHub Pages, with Firebase for sign-in and saved data. No build step: edit `index.html` directly.

## Files
- `index.html`: the whole site (pathway, tests, test editor, progress, teacher view) and the Firebase adapter script.
- `firebase-config.js`: Firebase web app config. The values are public by design.
- `firestore.rules`: database access rules. The teacher's email is a placeholder.
- `tests/check.py`: browser test using a fake Firebase. Run: `pip install playwright && playwright install chromium && python tests/check.py`

## Status
- Live at https://kfcbach.github.io/vstep/ from branch `main`, folder `/`. A push to `main` redeploys it.
- Firebase project `vstep-e6933`: Google sign-in on, `kfcbach.github.io` authorized, Firestore in `asia-southeast1`, rules published.
- Passes `tests/check.py`, which uses a fake Firebase.
- Still to check with two Google accounts: a learner can save a score, cannot see Teacher view or others' scores, and cannot add tests; the teacher can do all of these.

## To change the rules
Edit `firestore.rules`, then publish it in the Firebase console (Firestore > Rules) with `PUT-TEACHER-EMAIL-HERE` replaced by the teacher's Google email. Pushing does not publish rules. Do not commit the real email: this repository is public.

## Data
- `attempts/{uid}`: `{list: [{id, skill, name, score, right?, total?, at}], name}`; one document per learner, last 500 results.
- `marks/{uid}`: `{list: [{id, skill, name, score, at}]}`; the teacher's Writing and Speaking marks for that learner. Only the teacher writes; the learner can read their own.
- `tests/{id}`: `{title, skill, minutes, passages, src, at}`, each passage `{title, text, audio?, qs}`; only the teacher writes.
- `teacher/me`: need not exist. Being allowed to read it is how the page recognises the teacher.

## Listening audio
In the test editor, put `Audio: audio/file.mp3` (a file in this repository's `audio/` folder) or `Audio: https://...` (a direct link to a sound file) under a `## ` title. Saved as `audio` on that passage. The repository is public, so only add recordings we have the right to publish, never real exam recordings.

## Known limits
- Anyone with a Google account can sign in and appear in Teacher view.
- Learners write their own score records, and test answers are in the page source: use for practice, not graded exams.
- Listening recordings can be replayed freely, and there is no upload button: files are added to `audio/` by hand. No automatic marking of Writing or Speaking.
- The teacher can only mark learners who have saved a score at least once, because that is when they appear in Teacher view.
- Data saved on the Claude-hosted version does not move over.
