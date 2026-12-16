# Trivia v1

Trivia and party games on one phone. Plain HTML, CSS and JavaScript, no build step.

## Run it
    cd trivia-v1
    python3 -m http.server 8080
Open http://localhost:8080. The service worker and install prompt need https, so use any static host (Netlify, Vercel, Cloudflare Pages, GitHub Pages) for the real thing.

## Structure
- `index.html`: loads everything in order
- `css/styles.css`: styles, light and dark
- `js/app.js`: game engine, catalog, trivia, party games
- `js/content.js`: extra prompts and questions (add content here)
- `js/bluff.js`: Fake Answer game
- `js/boot.js`: starts the app and registers the service worker
- `manifest.webmanifest`, `sw.js`, `icons/`: installable app and offline support

## Add a game
1. Add an entry to `PG` (name, glyph, colour, one-liner) and `INFO` (tags, players, `how` steps for the tutorial).
2. Add it to `NEWG` with an engine type (`deck`, `words`, `bomb`, `roles`, `bluff`), or write a new engine.
3. Add content to `DK`, `WD`, or its own array.

## Install on a phone or tablet
Open the hosted site, then Share > Add to Home Screen (iOS) or Install app (Android and desktop Chrome).

## Not yet built
Home-screen widget (needs a native wrapper such as Capacitor), accounts, online play, and the remaining games and categories from your list.

## Hosting
Any static host works. Upload the contents of this folder (the folder that holds `index.html`).
- **Netlify (quickest):** drag this folder onto Netlify Drop. `netlify.toml` is already set up.
- **Cloudflare Pages:** create a project with direct upload, then upload the folder.
- **GitHub Pages:** push this folder to a repo's `main` branch, then in Settings > Pages set the source to GitHub Actions. `.github/workflows/pages.yml` does the rest.

After deploying, open the https address on your phone and use Add to Home Screen (iOS) or Install app (Android).

## Shipping updates
Installed copies cache files for offline use. When you change any file, bump the cache name in `sw.js` (for example `trivia-v2`), otherwise people keep seeing the old version.
