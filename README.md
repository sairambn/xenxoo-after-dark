# Xenzo 2.O

Official website for **Xenzo 2.O**, the technical and cultural festival by the Department of AI and ML, Jeppiaar Engineering College.

Live site: **https://xenxoo-after-dark-henna.vercel.app/**

Zero build step — pure HTML, CSS, and modular ES JavaScript with custom editorial artwork, transparent Mustang showcase cutout, vintage armory/workbench backdrops, crew contact-sheet photography, **lazy-loaded Firebase Firestore**, and **automatic Google Drive pass saving**.

## Structure

```
.
├── index.html          # Critical boot shell, modulepreload, non-blocking fonts, SEO
├── vercel.json         # Zero-build static deployment & cache/security headers
├── firestore.rules     # Hardened Cloud Firestore rules (public create, private reads)
├── apps-script/
│   └── Code.gs         # Google Drive auto-saver + Sheet logger (bound to Xenzo 2.O Passes)
├── css/styles.css      # Editorial Obsidian / Bone / Crimson / Brass design system
├── js/
│   ├── data.js         # Single source of truth (FEST_CONFIG, CLOUD_CONFIG, events, crew)
│   ├── firebase.js     # Lazy-loaded Firebase v11 Firestore client (0 KB initial cost)
│   ├── drive.js        # Automatic Google Drive PNG pass uploader
│   ├── icons.js        # Inline SVG icon library
│   ├── store.js        # LocalStorage state, unique Pass ID (`XZ2-XXXXXX`), mute toggle
│   ├── pass.js         # 1080×1920 Instagram Story PNG generator (Canvas)
│   └── app.js          # Hash router, parallax dive, Mustang stage, map & modals
├── art/                # Painted Chennai opener, Mustang cutout & vintage textures
├── crew/               # High-res crew portraits (1200×1500 WebP)
└── thumb/              # Optimized card thumbnails (400×500 WebP)
```

## Activating Firebase + Google Drive Auto-Save

1. **Firebase Firestore:**
   - Open your Firebase Console → Project Settings → Your apps → Web app.
   - Paste `apiKey`, `authDomain`, `projectId`, `storageBucket`, `messagingSenderId`, and `appId` into `CLOUD_CONFIG.firebase` in [`js/data.js`](./js/data.js).
   - Paste [`firestore.rules`](./firestore.rules) into Firebase Console → Firestore Database → Rules → Publish.

2. **Google Drive Auto-Save (`Xenzo 2.O Passes`):**
   - Folder already created: https://drive.google.com/drive/folders/1G8RtOdj61oMaeLSF4fe9zaubhOAzLL9w
   - Open https://script.google.com/ → New project → paste [`apps-script/Code.gs`](./apps-script/Code.gs).
   - Click **Deploy → New deployment → Web app** (*Execute as: Me*, *Who has access: Anyone*).
   - Paste the Web App `/exec` URL into `CLOUD_CONFIG.driveEndpoint` in [`js/data.js`](./js/data.js).
   - Every saved pass and registration will automatically upload its `1080×1920` Story PNG to **`Xenzo 2.O Passes`** and append a row to **`Xenzo 2.O Pass Log`** (Google Sheet inside that same folder).

## Credits

Department of Artificial Intelligence and Machine Learning  
Jeppiaar Engineering College
