# Two Clocks, One Story — New Game

A brand-new explorable 3D story game built from the preview build at
https://lee03hunter-ctrl.github.io/two-skies-story-preview/ (commit 08cade2).

Walk Lee's Scotland home, street and shore, and Yulia's Irkutsk home and snowy
market street; have their calls and video calls across eight hours, take photos,
collect keepsakes and finish "the list we never finished" item by item, ending in
the imagined airport meeting (in-story, like the preview).

- Eight chapters, third-person exploration (joystick/touch, WASD/arrows, drag to look)
- Dialogue choices with Lee/Yulia reply lines, EN/RU throughout
- Photo mode with a persistent in-browser album, keepsakes, Our list panel
- No-WebGL devices get a story-mode fallback with the preview's illustrations
- Progress saves locally in the browser (key: two-clocks-new-v1)

## Run / test
- `npm run dev` — develop
- `npm run build` — production build into dist/
- `node test-new.mjs` — Playwright: full Chromium 390x844 playthrough, WebKit 320x568, no-WebGL fallback

## Layout
- `main.js` engine/UI/state, `story.js` chapters+dialogue, `worlds.js` 3D environments,
  `assets.js` canvas portraits/props/avatars, `public/settings/` fallback illustrations,
  `public/assets/kitten-call.webp` Lee's actual kitten photo from the preview source.
- `package-new.py` builds hosting/source/standalone artifacts into `artifacts/`.
