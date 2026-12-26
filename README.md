# Xenzo 2.O

Official website for **Xenzo 2.O**, the technical and cultural festival by the Department of AI and ML, Jeppiaar Engineering College.

Live site: **https://xenxoo-after-dark-henna.vercel.app/**

Zero build step — pure HTML, CSS, and modular ES JavaScript with custom editorial artwork, transparent Mustang showcase cutout, vintage armory/workbench backdrops, and crew contact-sheet photography.

## Structure

```
.
├── index.html          # SEO & Open Graph entry point, editorial Google Fonts
├── vercel.json         # Zero-build static deployment & cache/security headers
├── css/styles.css      # Editorial Obsidian / Bone / Crimson / Brass design system
├── js/
│   ├── data.js         # Single source of truth (FEST_CONFIG, events, crew, schedule)
│   ├── icons.js        # Inline SVG icon library
│   ├── store.js        # LocalStorage state, mute toggle & Web Audio fanfare
│   ├── pass.js         # 1080×1920 Instagram Story PNG generator (Canvas)
│   └── app.js          # Hash router, parallax dive, Mustang stage, map & modals
├── art/                # Painted Chennai opener, Mustang cutout & vintage textures
├── crew/               # High-res crew portraits (1200×1500 WebP)
└── thumb/              # Optimized card thumbnails (400×500 WebP)
```

## Updating Fest Details & Going Live

Edit `FEST_CONFIG` at the top of [`js/data.js`](./js/data.js):

- Fill in `date`, `venue`, `registerBy`, `fee`, and `prizePool`.
- Set `registrationEndpoint` to your Formspree, Google Apps Script, or API POST URL to automatically enable live form submissions on `#register`.

## Running Locally

```bash
python -m http.server 8000
```

Then open `http://localhost:8000`.

## Deploying

Push to `main` — Vercel automatically deploys as a zero-build static site via [`vercel.json`](./vercel.json).

## Credits

Department of Artificial Intelligence and Machine Learning  
Jeppiaar Engineering College
