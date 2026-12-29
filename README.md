# VRY OS 21.0

Vamshi R Yadav’s portfolio is a React and TypeScript workstation. Vite builds the site. The desktop, apps and notebook use DOM and SVG. A lazy Three.js scene projects the room lighting onto a modelled monitor, dials and individual keys. Low graphics and browsers without WebGL use the same artwork with HTML controls. The room is designed for a seated viewpoint. The paper curl is a CSS animation.

## Local development

Use Node 22.12 or newer, or Node 20.19+ on the 20.x line. No credentials, backend or environment variables are required.

```sh
npm ci
npm run dev -- --host 127.0.0.1
npm run build
npm run preview -- --host 127.0.0.1
```

For a production build and browser checks, install Chromium with `npx playwright install chromium` and run `npm test`. With an existing Google Chrome installation, use `CHROME_CHANNEL=chrome npm test`. The test starts and closes its own loopback preview server.

## Navigation

- Use **Skip intro** or Escape to go straight to the desktop. The notebook replays when you reload the homepage or return to its tab on desktop or mobile. Open apps keep their place. Direct routes and reduced motion bypass it.
- Open **VRY** for every app. The corners icon toggles room and focus views. Escape closes menus or leaves focus mode. Drag a window title or its lower right corner. On mobile, swipe down on a title to minimise and use the stacked layers icon to switch apps.
- Sound starts after a user gesture. Volume, motion, display and graphics settings are local to this browser. Small and large screens use separate preferences. Clear site storage to reset discovery progress.
- The terminal is a local command simulator. Type `help` to list commands, Tab to complete and arrow keys to recall history. The system monitor uses animation frames, viewport dimensions and navigation timing.

## Content and configuration

- Edit `src/data.ts` for profile links, the résumé path, original portfolio records and full blog posts. Replace the PDF in `public/resume` when updating the résumé.
- Edit `src/catalog.ts` for the ten case studies, project slugs, stack and app names. Invoice QC links to the public profile README. No standalone public repository was confirmed for it. Project outcomes come from existing portfolio material.
- `src/App.tsx` manages windows, routes and room interactions. `src/Apps.tsx` implements the portfolio apps. `src/audio.ts` defines preferences and synthesises audio. `src/Artwork.tsx` draws the wing and desktop icons. `src/Intro.tsx` contains the pen paths.
- `vite.config.ts` writes static HTML for the home page, individual blog posts and project routes. Keep the published origin in that file and `index.html` aligned if the domain changes.

## Preview deployment

Build with `npm ci && npm run build`. Serve `dist/` at the site root with static files taking priority and an SPA fallback to `/index.html`. Vercel configuration is checked in. Use a preview branch for testing. Verify direct visits to `/blog/backend-for-aiml`, `/projects/batdesk`, `/resume` and `/contact` before promoting a build.

## Credits

The notebook and workstation WebP textures are AI-assisted edits of the supplied reference images. The wing mesh, glyph paths, interface icons and Web Audio effects are generated locally. The original PDF and writing belong to Vamshi R Yadav. Project screenshots come from [CineTrack](https://github.com/vamshir21/CineTrack/blob/main/docs/screenshots/library_stats.jpg) and [LeanBoard](https://github.com/vamshir21/project-tracker/blob/main/images/img2.png). Project descriptions also draw on the [GitHub profile](https://github.com/vamshir21/vamshir21) and linked project repositories.

Fontsource supplies Anton, IBM Plex Mono, Space Grotesk, VT323 and Caveat under the SIL Open Font License. Lucide supplies control icons under the ISC license. Three.js is MIT licensed. PDF.js is Apache-2.0 licensed.

## Mobile workstation

Phones and small tablets load the interface in `src/mobile` instead of the desktop window manager. The mobile entry point shares the notebook pen paths and timing, portfolio apps, audio engine, PDF viewer and content catalogue. The portrait artwork is generated from the supplied references and stored as compressed WebP. Lighting is baked into the room with live CSS perspective layers, weather, a working CRT and HTML controls. The phone does not load desktop Three.js assets.

- Tap or swipe up on the notebook to advance. Skip opens the room. Tap the CRT to enter, or use a direct project or article URL.
- **Home** restores the greeting. **Apps** lists running tasks and all apps. Minimise retains state. Closing an app clears its session. Long-press the blueprint for system options.
- Tap **Sound** to toggle audio. Hold it for the volume settings. Phones default to muted and save their own preferences under `vry.phone`. The discovery log is shared. Phones replay the notebook on loading or resuming the room or launcher. Open apps and direct links keep their place. Reduced motion skips automatic playback.
- Swipe through the CineTrack and LeanBoard galleries. Additional screenshots are from [CineTrack](https://github.com/vamshir21/CineTrack/blob/main/docs/screenshots/hero_home.jpg) and [LeanBoard](https://github.com/vamshir21/project-tracker/blob/main/images/img1.png). Pinch inside the résumé to change magnification.
- Run `npm test` for three desktop and eight mobile viewport checks. Set `PREVIEWS` to an existing directory to collect screenshots. Set `PHONES_ONLY=1` to skip desktop checks. Chromium emulation exercises gestures and a shortened visual area for keyboard input. Verify the physical keyboard, browser chrome and safe-area insets on target devices before release.
