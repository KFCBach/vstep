# VSTEP learning site

Static site for GitHub Pages, with Firebase for sign-in and saved data. No build step: edit `index.html` directly.

## Files
- `index.html`: the whole site (pathway, tests, test editor, progress, teacher view) and the Firebase adapter script.
- `firebase-config.js`: Firebase web app config. Empty for now; the values are public by design.
- `firestore.rules`: database access rules. The teacher's email is a placeholder.
- `tests/check.py`: browser test using a fake Firebase. Run: `pip install playwright && playwright install chromium && python tests/check.py`

## Status
- Passes `tests/check.py`. Never run against real Firebase, and the rules are untested.
- Not uploaded: the repository `KFCBach/vstep` had not been created.
- No Firebase project has been created by Claude.

## To deploy
1. Create the public repository: `gh repo create KFCBach/vstep --public --source . --push` (after `git init` and a first commit on `main`).
2. In the Firebase console, create a project (or `firebase projects:create`).
3. Authentication > Sign-in method: enable Google. Authentication > Settings > Authorized domains: add `kfcbach.github.io`.
4. Create a Firestore database in production mode.
5. Publish `firestore.rules` with `PUT-TEACHER-EMAIL-HERE` replaced by the teacher's Google email. Do not commit the real email: this repository is public.
6. Register a web app and copy its config into `firebase-config.js`, then commit and push.
7. GitHub Settings > Pages: deploy from branch `main`, folder `/`. Address: https://kfcbach.github.io/vstep/
8. Check with two Google accounts: a learner can save a score, cannot see Teacher view or others' scores, and cannot add tests; the teacher can do all of these.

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
