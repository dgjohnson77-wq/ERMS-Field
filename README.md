# ERMS Field

The iPad field app for ERMS (site diagrams, samples, photo log, chain of custody).
Open it in Safari and use Share > Add to Home Screen. Sign in with your ERMS login.

No secrets live here: job data is read from ERMS with each user's own login.


## Editing
Edit `index.src.html`, then run `node build.js` to make `index.html` (the published copy, rewritten so it also runs on older iPads). Bump `V` in `sw.js` with each release.
