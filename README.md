# ITI MASTER

ITI MASTER is an online/offline MCQ practice app for COPA, Stenographer (English), Electrician, Fitter, Welder, and Mechanic Electric Vehicle (MEV).

## Main files
- `index.html` — app interface and application logic
- `manifest.json` and `sw.js` — installable app settings and offline cache
- `iti-copa-icon.svg`, `iti_copa_master_icon_192.png`, `iti_copa_master_icon_512.png` — app icons
- `firestore.rules` and `firestore.rules.txt` — deployable and synchronized Firestore Rules copies
- `firestore.indexes.json` — composite indexes for published student Live Tests and Sub Admin-owned Trade queries
- `assetlinks.json` — Android Digital Asset Links configuration
- `SUB_ADMIN_SETUP_HINDI.md` — setup and use instructions in Hindi

## This update
- **Instructor & Groups has been removed** from the app, Sub Admin permission model, and Firestore Rules. No group records or other live Firebase data were deleted.
- Main Admin can create a Live Test for any available Trade. A Sub Admin can create and manage Live Tests only for their assigned Trade; Firestore Rules enforce the owner, permission, and Trade boundaries as well as the UI. When Main Admin opens Sub Admin management, a legacy role with exactly one distinct Trade in `assignedScopes` is migrated to explicit `assignedTrade`; roles with multiple legacy Trades require Main Admin to review and choose one.
- The Admin Lock view now follows **All Trades → Trade → Subject → Topics / Chapters**. Main Admin can browse all Trades; trade-scoped Sub Admins remain limited to their Assigned Trade. Existing Monthly Test, Previous Paper, Other / Legacy Subject, and Live Test lock categories remain available.
- Active Sub Admin Topic Lock access is limited to the assigned Trade. Live Test lock updates are limited to the Sub Admin's own tests in that Trade.
- Live Tests can target Allowed Trade, Batch, and Year. Student eligibility is based on the saved Student Profile fields Trade, Batch, and Year—not group membership or approval fields.
- Students have separate Live Tests and Live Test History views. History includes published, ended tests matching their Trade / Batch / Year and shows the saved attempt result or **Not attempted**.
- Roll / Registration Number remains optional in Student signup and Profile.
- Live Test titles now come from the selected Topic / Chapter. Creation and editing use time-only fields, use today's local date, and require End after Start on the same day. The free-text Instructions field is removed, and Exam Security options are collapsed by default.
- Batch and Year audience selectors appear immediately after the question-bank Trade and use the same native dropdown styling. The optional Allowed Trade filter remains in its earlier collapsed section after Passcode.
- Authenticated refreshes keep the loading screen up until the session is restored, then open Home without flashing the Login screen. Nonessential helper copy has been reduced.
- The `sw.js` cache version is `v25` so installed copies fetch the updated app.

## Firebase setup and deployment status
1. Review the target Firebase project and back up any data you may want to keep.
2. Publish `firestore.rules` in Firebase Console → Firestore Database → Rules.
3. Deploy `firestore.indexes.json` if needed (the file contains the Live Test indexes used by this version).
4. After publishing, test sign-up/profile saves and Live Tests with Main Admin, assigned-Trade Sub Admin, and Student accounts in the target project.

**Workspace validation:** Existing Firestore Rules checks used a simulated Emulator and are not a live-project test. Current Node syntax checks passed. JSDOM harnesses with mocked Firebase checked signed-in/signed-out startup, Live Test create/edit title and same-day time rules, Home entry/tabs, visible safety warnings, and the All Trades → Trade → Subject → Topics Lock flow (including trade-scoped Sub Admin visibility and a topic lock write) with no JavaScript errors. Mocked JSDOM does not verify real Firebase restoration or Firestore behavior on a device.

**The Rules and indexes in this package have not been deployed to your live Firebase project.** Until the Rules are published, the project’s current live Rules remain authoritative. No live Firestore records have been deleted or migrated from this workspace.

## Existing topic-lock records
New `topicLocks` writes include a `trade` field. Active Sub Admins can only read lock documents tagged with their exact Assigned Trade and can create/update lock records only for that Trade. Existing topic-lock records without a `trade` field are still readable by Students and Main Admin, but are hidden from Sub Admins and cannot be updated by them. Main Admin should review each legacy document's `subject`, determine its Trade, and set the correct `trade` value; do not guess when the subject is ambiguous. This workspace does not migrate or write any live lock records.

## Optional cleanup of legacy group data
This update does **not** delete legacy group records or migrate group data. The Sub Admin screen can add `assignedTrade` to a legacy role with one distinct Trade, but it leaves the old `assignedScopes` field intact. The removed group collections are no longer used by the app, and the new Rules contain no access grants for them. If you want to remove old records:

1. Export/back up the Firestore data first and confirm that no reports or records need to be retained.
2. In Firebase Console → Firestore Database → Data, review the legacy collections: `instructor_groups`, `student_requests`, `group_members`, `announcements`, `group_polls`, and `group_events`.
3. Archive or delete only the collections you have approved for removal. Check nested subcollections (for example, announcement reactions, poll votes, and event RSVPs) before deleting.
4. If desired, separately review old group-related profile fields on `users` such as `scopeId`, `groupScopeId`, `groupKey`, and `approvalStatus`; this package does not remove them. A single-Trade `assignedScopes` role is given an explicit `assignedTrade` when Main Admin opens Sub Admin management, but the legacy field remains. Multiple-Trade roles are not auto-migrated; review and save one Trade before removing any legacy role metadata.

Do not delete old records until you have a verified backup and have confirmed the retention requirements for your organization.

## Branding and identifiers
The displayed app name is **ITI MASTER**. Keep the existing Firebase project configuration, Android package name, signing fingerprint, storage keys, and icon paths unchanged; they are technical identifiers.
