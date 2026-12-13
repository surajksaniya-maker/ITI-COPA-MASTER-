ITI MASTER — GROUP & AUTO-ENROLLMENT FIX

Files in this ZIP:
1. index.html                — student Group tabs, group Live Test entry, existing-student sync, corrected auto-enrollment status.
2. firestore.rules            — Trade + Batch + Year enforcement, scoped roster reads, secure existing-student backfill permissions.
3. firestore.indexes.json     — composite indexes used by cohort/group queries.
4. sw.js                      — cache version bumped to v19 so installed PWA devices refresh the updated app shell.

PUBLISH STEPS
A. GitHub Pages
- Replace the repository-root index.html with this index.html.
- Replace the repository-root sw.js with this sw.js.
- Commit and push the changes.

B. Firebase Firestore Rules
- Firebase Console > Firestore Database > Rules.
- Replace the complete rules with firestore.rules.
- Click Publish.

C. Firestore indexes
- Deploy firestore.indexes.json using Firebase CLI:
  firebase deploy --only firestore:indexes
- If Firebase CLI is not configured, open Firestore Database > Indexes and create the composite indexes shown in this JSON file.

D. Existing students
- After GitHub and Rules are published, sign in as the assigned Sub Admin.
- Open Admin Panel > Instructor & Groups > select the matching Institute/Trade/Batch/Year group > Members.
- Tap “Sync existing students”. The tool only enrolls registered profiles whose Institute, Trade, Batch and Year all match that selected Group.
- Students who sign in later are automatically enrolled when the matching Group exists.

IMPORTANT
- The files do not publish themselves. Live behavior changes only after GitHub and Firebase changes are deployed.
- This update does not alter student profile selections. It uses the existing saved profile values.
