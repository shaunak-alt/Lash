# Shine Bright Tomorrow

An immersive, full-screen adventure to hype your favorite human before her interview. Boot into an intro screen, smack through XP-era pop ups, vibe with a Taylor Swift/Mama pep talk, survive a chaotic "House of Migo" dinner interrogation, then bloom a plant to unlock the love letter.

## Game flow
- **Boot Screen** – Cinematic intro that removes all UI chrome and asks the only important question: “Ready my pretty Lashiya baby?”
- **Scene 1 · Stress Test 95** – Retro XP pop-ups interrogate her stress levels. Choosing the calm, bozo-free branch awards the first gulp.
- **Scene 2 · Mama Didn’t Raise a Quitter** – Taylor lyric + recorded voice note convinces her to collect another gulp.
- **Scene 3 · House of Migo** – Candlelight dinner ultimatum: study-first discipline earns water, but goofy options trigger extra dialog and apologies.
- **Scene 4 · Garden Finale** – Pour the jug, bloom the plant, open the envelope for the love letter, then click the door knob to reveal the exit blessing.

Keep following the prompts until the plant blossoms—only then will the letter and exit door messages fully unlock.

## Quick start

```powershell
cd "c:\Users\shaun\OneDrive\Desktop\random"
npm install
npm run dev
```

Visit the printed URL (defaults to `http://localhost:5173`) and click through the scenes in order. Each completed scene fills the water jug shown in the top-right corner. Once the jug is full, water the plant to reveal the envelope and love letter.

## Build for sharing

```powershell
cd "c:\Users\shaun\OneDrive\Desktop\random"
npm run build
npm run preview
```

`vite` outputs the static site to `dist/`. Deploy those files anywhere that serves HTML.

## Notes
- This project is a single-page experience—state resets on refresh so you can replay the scenes.
- Fonts load from Google Fonts (`Space Grotesk`).
- Scene copy, animations, and timing live inside `src/style.css` and `src/main.js` for quick tweaks.
