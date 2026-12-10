# ITI MASTER

ITI MASTER is an online and offline MCQ test app for COPA, Stenographer (English), Electrician, Fitter, Welder, and Mechanic Electric Vehicle (MEV). It offers trade-specific Theory, Employability Skills, Workshop Calculation & Science, and Engineering Drawing practice.

## Main files
- `index.html` — app interface and application logic
- `manifest.json` — installable app name and PWA settings
- `sw.js` — offline cache and service worker
- `assetlinks.json` — Android Digital Asset Links configuration

## This update
- `index.html` contains the Trade-first practice flow, profile/signup selection controls, separate Batch and Year details, admin-menu visibility/state handling (including the logged-out menu fix), active-status indicators, Live Test history accordion, trade-aware test filtering, and refreshed bottom-tab styling. Horizontal swipes move one tab at a time in the displayed order (right-to-left advances; left-to-right reverses).
- `manifest.json` has an updated description for the six supported trades.
- `sw.js` uses cache version `v6` so installed copies can receive the refreshed app shell.
- `README.md` reflects the expanded Trade coverage.

## Branding
The visible app name, page title, install name, share text, About screen, and footer use **ITI MASTER**.

## Important
Keep the existing Firebase project configuration, Android package name, signing fingerprint, storage keys, and icon file paths unchanged. They are technical identifiers, not the displayed app name.

Upload these updated files to the same website/repository paths, keeping the existing icon files in place.
