# ERMS Field

The iPad field app for ERMS (site diagrams, samples, photo log, chain of custody).
Open it in Safari and use Share > Add to Home Screen. Sign in with your ERMS login.

No secrets live here: job data is read from ERMS with each user's own login.


## Editing
Each page is marked for one or more ERMS report types (Report button in the top bar, or Panel > Setup); on send, ERMS gets one diagram and photo log per report type, plus the untagged pages. The schedule for today and the next two days is downloaded every 5 minutes while there is signal.

Edit `index.src.html`, then run `node build.js` to make `index.html` (the published copy, rewritten so it also runs on older iPads). Bump `V` in `sw.js` with each release.
