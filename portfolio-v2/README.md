# EndexFolio — immersive V2 preview

A separate scroll-driven portfolio prototype lives at `portfolio-v2/index.html`. **This does not replace the live site.** It has no third-party JavaScript dependencies and uses only hosted Google Fonts.

## Preview
Open `portfolio-v2/index.html` in a browser, or publish the `portfolio-v2` folder as a temporary preview on Netlify. Do not point the production domain at this prototype before replacing its sample project entries.

## Add real projects
Edit the `const projects = [...] ` array near the bottom of `portfolio-v2/index.html`.

Each item uses:
- `title`: project name
- `type`: e.g. BRAND / IDENTITY, VIDEO / MOTION, CAMPAIGN / DIGITAL
- `description`: a truthful 1–3 sentence case study summary
- `image`: relative image path such as `assets/robotics-rebrand.webp` (or `null` to show a numbered placeholder)
- `color`: fallback background
- `word`: placeholder index

To upload images using GitHub: open `portfolio-v2`, create or navigate to an `assets` folder via **Add file → Upload files**, select images and commit. Use optimized WebP or JPEG images, ideally around 1600px wide and less than ~500 KB where possible.

The current three entries are **sample placeholders**, not claimed client projects. Do not leave the placeholder descriptions on a public job application site.

## Effects
- Oversized typography compresses and travels as the hero is scrolled
- Marquee moves based on actual scroll distance
- Sections reveal with staggered slide/fade motion
- Progress line follows the page
- Project cards have interactive hover motion
- Lightweight pointer tracker on desktop
- Reduced-motion preferences are respected

## Integration
Your existing deployed source was not available from the connected repository, so this is an independent prototype. To integrate with an existing portfolio, share its source repository or the deployed HTML/CSS/JS files. Avoid inserting the older `scroll-motion.js` on this prototype; its effects would duplicate V2 animation behavior.

## Design intent
Bold typography, meaningful transitions and high-impact project presentation. Keep case-study content and accessibility more important than motion.
