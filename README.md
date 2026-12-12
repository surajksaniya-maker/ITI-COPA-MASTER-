# ITI MASTER

ITI MASTER is an online/offline MCQ practice app for COPA, Stenographer (English), Electrician, Fitter, Welder, and Mechanic Electric Vehicle (MEV).

## Main files
- `index.html` — app interface and application logic
- `manifest.json` and `sw.js` — installable app settings and offline cache
- `iti-copa-icon.svg`, `iti_copa_master_icon_192.png`, `iti_copa_master_icon_512.png` — app icons
- `firestore.rules` — deployable Firestore security rules
- `firestore.rules.txt` — synchronized readable copy of the rules
- `firestore.indexes.json` — composite indexes used by group roster, announcement, poll, event, and Live Test queries
- `assetlinks.json` — Android Digital Asset Links configuration
- `SUB_ADMIN_SETUP_HINDI.md` — setup and use instructions in Hindi

## This update
- **Main Admin appoints Sub Admins, assigns one Trade, and controls granular section permissions.** The existing per-section permission model remains in place.
- A Sub Admin with the **Instructor & Groups** permission can create, open, edit, and manage groups in their assigned Trade. Main Admin no longer has to assign every group or instructor individually.
- Groups are keyed by Institute + Trade + Batch + Year. Sub Admins assigned to the same Trade and granted Groups permission can access that Trade's group directory; they cannot access other Trades through these rules.
- The group roster reader merges matching `group_members` and `users` documents, so existing members and complete student profiles can appear in the student list. Roster reads and writes remain scoped to the selected group and authorized Trade.
- Instructor & Groups uses progressive navigation: select a group, then open its Overview, Students, Announcements, Live Tests, Settings, or Polls & Events section. Group tools use nested accordions, search, and batch/year filtering. Visual redesign is limited to Instructor & Groups; unrelated Admin panels were not redesigned.
- Redundant instructional prose around Admin options was reduced while labels, permissions, status, and functional controls remain.
- Firebase Auth uses same-browser local persistence. The app stores a per-user route snapshot and restores the last screen, Admin section, group/tab, student-group tab, filters, and open accordions after refresh. In-progress quizzes are checkpointed; a Live Test is revalidated against Firestore before the app resumes it.
- Existing legacy Sub Admin roles with one Trade in `assignedScopes` are migrated to an explicit `assignedTrade` when Main Admin opens the Sub Admin management section. Roles with multiple legacy Trades need Main Admin review and one Trade selection.
- `sw.js` uses cache version `v17` to refresh installed copies.

## Firebase setup and deployment status
Publish `firestore.rules` in Firebase Console → Firestore Database → Rules, and deploy `firestore.indexes.json` if Firebase reports a missing composite index. The included rules enforce active role status, expiry, the Groups permission, and assigned-Trade boundaries. The Rules file, its `.txt` copy, and the rule-copy template inside Admin Settings are synchronized.

**Validation in this workspace:** the inline JavaScript passed module-aware/classic syntax checks, the index JSON parsed, and the Firestore Emulator Rules tests passed for active expiry, Groups permission, shared same-Trade access, cross-Trade denial, roster queries, Live Test ownership, and Main Admin access. The emulator is a simulated project; it is not your live Firebase deployment.

**No Firebase rules or indexes were deployed from this workspace, and no live-project/browser test was performed.** Do not treat this source package as deployed until the rules/indexes are published and signed-in tests are run in the target Firebase project.

## Branding and identifiers
The displayed app name is **ITI MASTER**. Keep the existing Firebase project configuration, Android package name, signing fingerprint, storage keys, and icon paths unchanged; they are technical identifiers.
