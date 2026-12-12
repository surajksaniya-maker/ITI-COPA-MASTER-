# ITI MASTER

ITI MASTER is an online and offline MCQ test app for COPA, Stenographer (English), Electrician, Fitter, Welder, and Mechanic Electric Vehicle (MEV). It offers trade-specific Theory, Employability Skills, Workshop Calculation & Science, and Engineering Drawing practice.

## Main files
- `index.html` — app interface and application logic
- `manifest.json` — installable app name and PWA settings
- `iti-copa-icon.svg`, `iti_copa_master_icon_192.png`, and `iti_copa_master_icon_512.png` — app/favicon and install icons referenced by the page and manifest
- `sw.js` — offline cache and service worker
- `firestore.rules` — Firebase Firestore rules for profile-based automatic group enrollment, assigned Instructor groups, announcements/reactions, Polls/votes, Events/RSVPs, and Live Tests
- `firestore.rules.txt` — readable copy of the deployable rules
- `firestore.indexes.json` — composite indexes for exact group-scoped roster, announcements, polls, events, and Live Test queries
- `assetlinks.json` — Android Digital Asset Links configuration

## This update
- The Home and Chapter-wise subject chooser now show all subjects belonging to the Trade selected in Student Profile; there is no separate subject multi-select.
- Main Admin Login appears only for the signed-in Main Admin Gmail; Sub Admin Login appears only for an active, matching Sub Admin account. The 3-dot menu rechecks the signed-in account's Firestore role whenever it opens, so a newly assigned Sub Admin can see the option without a hardcoded email. The Admin form is bound to that signed-in email, and role-check failures stay on the Admin screen instead of forcing a Student-login loop. Unverified accounts can request/resend Firebase's verification email from that screen.
- Complete student profiles automatically join the matching Institute + Trade + Batch + Year group, including before an Instructor is assigned. Existing signed-in students are synced on login or when they save their Profile.
- When a Main Admin assigns an Instructor later, the Instructor's Sub Admin Panel can see the entire matching roster, including previously enrolled students. On Main Admin Group-panel initialization, legacy Instructor assignments are migrated to explicit scope/group pairs and existing records are backfilled. The panel also retains the optional manual-add tool and scoped announcements.
- Student group status appears lower on Home and names the actual group, such as “COPA Group.” Main Admin/Instructor-only controls remain hidden until permissions are resolved.
- `index.html` preserves the admin-menu login/logout behavior, role-based permissions, profile selectors, Trade-specific practice, swipe navigation, and active-quiz exit confirmation.
- `firestore.rules` allows a signed-in student to write only their own validated profile and membership. Instructor access remains limited to exact assigned scope/group pairs; students cannot manage other members or assignments. **Publish these rules in Firebase Console → Firestore Database → Rules** for cloud enrollment to work. Deploy the included composite indexes if a Firestore query prompts for one. No live Firebase deployment was performed for this package.
- The Instructor & Groups workspace now has a searchable group directory with Trade and Batch/Year filters and selected-group tabs for Overview, Students, Announcements, Live Tests, Settings, and Polls & Events. Instructors can publish scoped polls/events and close/cancel their own items; Main Admin retains management access. Announcement pinning is supported. Roster, assignments, and settings remain Instructor/Main Admin controls.
- Student Home opens a WhatsApp-inspired, non-chat group workspace for the student’s saved group. It includes group information, a read-only member list, pinned/recent announcements and reactions, searchable group content, local update-badge mute, scoped polls/votes, event RSVPs, and a link to existing Trade Notes. It does not add live chat, audio/video calls, push notifications, or a group-media store. Trade Notes are existing learning materials, not group-uploaded shared media.
- `firestore.indexes.json` includes composite indexes for Instructor-scoped Poll/Event management. Student group reads use the single-field `groupKey` index so these sections do not depend on new composite indexes. Publish `firestore.rules`; deploy the included composite indexes for Instructor management. No live Firebase deployment or emulator test was performed.
- `sw.js` uses cache version `v15` so installed copies can receive the refreshed group workspace.

## Branding
The visible app name, page title, install name, share text, About screen, and footer use **ITI MASTER**.

## Important
Keep the existing Firebase project configuration, Android package name, signing fingerprint, storage keys, and icon file paths unchanged. They are technical identifiers, not the displayed app name.

Upload these updated files to the same website/repository paths, keeping the existing icon files in place.
