# Korean Chingu

A mobile-first, offline-capable TOPIK I and TOPIK II grammar, vocabulary, and short practice guide. It uses plain HTML, CSS, and JavaScript so it can be hosted as a static site without a build step.

## Use it

The GitHub Actions workflow deploys the site from `main` to GitHub Pages. In the repository's **Settings → Pages**, set **Source** to **GitHub Actions**. After the first deployment, open the HTTPS site once while online so the service worker can cache the interface and grammar data. Adding it to your phone's home screen is optional. Core study remains available offline.

- **iPhone:** Open the HTTPS site in Safari, tap Share, then **Add to Home Screen**.
- **Android:** Open the HTTPS site in Chrome, open the menu, then **Install app** or **Add to Home screen**.

The app uses no remote fonts or images; the illustrated Seoul routes are bundled locally. Vocabulary is grouped into practical topics and can be searched by Hangul, romanization, and English meaning. The **Play** section offers short rounds about Seoul travel, everyday routines, and TOPIK-style questions. Level labels are study guidance, not an official TOPIK syllabus.

### Optional account sync

Account sync uses Google sign-in and Cloud Firestore. Opening Sync prepares the Firebase SDK. Tap Continue with Google to open a separate sign-in window, then look for **Synced just now** after the first confirmed save. The SDK also loads when restoring a connected session. Local study works offline. Synced data is limited to route stamps, completed grammar, saved grammar and words, word and phrase review schedules, Korean text size, and theme. Freddie topics and personal context stay in the browser on that device. Google may process synced progress; Firebase Analytics is not enabled.

Before enabling account sync, fill the public web-app values in `firebase-config.js`, enable Google as an Authentication provider, add the GitHub Pages domain to Firebase's authorized domains, create a Firestore database, and publish `firestore.rules`. The rules restrict each progress document to its signed-in owner. Never put a Firebase service-account key in this static site.

With Sync off, saved entries and study history remain in the current browser and may be removed when site data is cleared. With Sync on, new changes sync when online; offline changes remain local until a connection returns.

## Local preview

Any static file server can serve this folder. For example, run `python3 -m http.server 8000` from this directory and open `http://localhost:8000` on the same computer. Service workers are supported on localhost; for phone installation and offline caching, use an HTTPS host.

## Content

Grammar entries live in `grammar.js`; vocabulary entries live in `vocabulary.js`; Freddie examples live in `freddie-examples.js`. Keep all content bundled locally so search and examples keep working offline.

## Play and offline audio

Home-screen launches go directly to Play. In a browser, open Play or use the `?play` link. Choose a conversation and tap Play. The Seoul collection has ten situations, including a café in Seongsu, a taxi to COEX, a stop at GS25 and a reunion with friends. Switch to **Freddie’s day** or open [the six everyday conversations](https://lenguajelabs-design.github.io/Korean-Chingu/?play=freddie) to practice life in China, teaching at an international school, building apps for teachers and learning languages with AI. Each has six exchanges and its own stamp. Replays rotate through the lines. You can also choose a map stop, a short review, or filter Words and tap **Practice this set**. Options includes a words-only mode for map stops.

On a keyboard, press **1–4** to answer in the order shown or **Enter** to continue after feedback. In sentence rounds, press the numbers on the word tiles, **Backspace** to undo the last tile and **Enter** to check. In speaking rounds, **Enter** plays the model and **1–3** rate your attempt.

Tap **Download audio** in Play on each device, or use **Offline setup**. Keep the app open until the Audio ready badge appears. The separate audio pack is about 66 MB. Previously downloaded clips are reused. Interrupted downloads can resume. If you install the home-screen app, check the badge there too. Before traveling, switch to airplane mode, reopen the app, try a slow clip and finish a conversation. Browser storage can be evicted or cleared.

For practice, tap Record twice or hold it while speaking. Only the current take remains in memory, and leaving the exercise discards it. Enable the optional pronunciation comparison in Play options. It appears only when the browser supports local recognition with Korean already installed. You can self-rate every speaking exercise without microphone access. Recordings, trip dates, daily counts and XP stay local. Review history includes whether you practiced saying an item. With Google sync enabled, update the app on all devices before doing reviews so older clients do not overwrite newer review fields.

## v2 development

Run `npm ci` and `npx playwright install chromium webkit` for local tooling. The site still ships as plain files. `npm run preview` starts localhost on port 8019. Run `npm run bump` after changing app files to refresh the offline file list. `npm run smoke` exercises the offline study flow. Regenerate the tiger icons with `node scripts/icons.mjs`.

Run `npm test`, `npm run validate` and `npm run smoke` before merging. The synthetic microphone test runs in Chromium. For a phone audit, start the preview and run `npx lighthouse 'http://127.0.0.1:8019/?play' --only-categories=accessibility,performance,best-practices`. Only main deploys to Pages.

Dialogue data lives in `phrases.js`, `city-lines.js` and `everyday-korean.js`. Keep existing IDs and row order stable for review history. New content is marked `review: true` for a human language pass. The 200 travel cards in `travel-words.js` have individual examples. Retired cards in `previous-words.js` preserve older bookmarks and review IDs. Never give a replacement word the ID of a retired card.

To regenerate the two Korean voices, create a local Python 3.10+ environment, install `edge-tts` there and run `python scripts/gen-audio.py`. Generation sends published study text to the speech service. It skips existing clips and writes the audio manifest on success. Commit changed audio with the corresponding data, then run `npm run bump`. The player can use a local Korean voice if a clip is missing. The service worker caches the shell separately from the optional audio pack.
