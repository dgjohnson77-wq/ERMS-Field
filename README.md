# ERMS Field

The iPad field app for ERMS (site diagrams, samples, photo log, chain of custody).
Open it in Safari and use Share > Add to Home Screen. Sign in with your ERMS login.

No secrets live here: job data is read from ERMS with each user's own login.


## Editing
Each page is marked for one or more ERMS report types (Report button in the top bar, or Panel > Setup); on send, ERMS gets one diagram and photo log per report type, plus the untagged pages. The schedule for today and the next two days is downloaded every 5 minutes while there is signal.

Edit `index.src.html`, then run `node build.js` to make `index.html` (the published copy, rewritten so it also runs on older iPads). Bump `V` in `sw.js` with each release.

## App Store app (iPad / iPhone)
The same app is packaged as a native app with Capacitor and built in the cloud by Codemagic (no Mac needed).
- `capacitor.config.json`: app ID `com.vectorenvironmental.ermsfield`, name "ERMS Field".
- `scripts/prepare-www.js`: copies the built app into `www/` and bundles the PDF libraries into `www/lib/` so they work offline.
- `codemagic.yaml`: builds, signs and uploads to TestFlight. Codemagic needs an App Store Connect API key, connected in
  Codemagic as the integration "ERMS App Store Connect". No keys live in this repository.
- In the app, PDFs are saved to Files › On My iPad › ERMS Field, or shared with the share sheet.
