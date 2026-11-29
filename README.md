# GettoDev / GettoWeb

Official website of **GettoDev**, an indie game development studio creating nostalgic arcade and retro gaming experiences. Passion for video games since 1998.

🌐 **Live site:** https://gettodev.github.io

## What's inside

A fully static site (no backend required for the frontend) that showcases the studio's games and tools:

- **Browser games** — HTML5 titles playable directly on the site via an in-page modal player
- **VirCon32 Web Emulator** — a web port of the 32-bit Vircon virtual console, with a curated selection of homebrew ROMs
- **PALUGO / NullPointer.Type** — a Rust + WebAssembly shoot-em-up with online leaderboards
- **Retro reviews, legacy games, UT99 mod, guestbook and contact pages** — all bilingual (English / Español)

## Games

| Game | Tech | Status |
|---|---|---|
| Bubbla Boing | Godot 4 → HTML5/WASM | Released |
| Go Mafalda | Godot 4 → HTML5/WASM | Released |
| Neon Directive | Rust → wasm-bindgen | Released |
| NullPointer.Type (PALUGO) | Rust → wasm-bindgen | Released |
| Run Snowball Run | Godot 4 → HTML5/WASM | Released |
| Sonic Speed Run | Godot 4 → HTML5/WASM | Released |
| Run Mario Run | Godot 4 → HTML5/WASM | Released |
| Dandys World Memory | Godot 4 → HTML5/WASM | Released |
| Brum Brum Carrera | Godot 4 → HTML5/WASM | In development |
| Super Robot X | Godot 4 → HTML5/WASM | In development |

Game metadata (descriptions, controls, thumbnails, iframes) lives in a single source of truth: [`data/games.js`](data/games.js). Adding a game only requires a new entry there plus its build output in `games/<id>/`.

## Tech stack

- **Frontend:** semantic HTML + Tailwind CSS (compiled via `npm run build`), vanilla JavaScript
- **Games:** Godot 4 HTML5 exports (`.wasm` + `.pck`) and Rust compiled with `wasm-bindgen --target web`
- **Emulator:** VirCon32 compiled to WebAssembly/Emscripten (`emulators/vircon32web/`)
- **Backend (optional):** PHP + MySQL on [alwaysdata](https://alwaysdata.net) for NullPointer.Type leaderboards (`games/nullpointer/nullpointer_*.php`)
- **i18n:** `data-en` / `data-es` attributes + `js/language-switcher.js`, persisted in `localStorage`
- **Analytics:** Google Analytics 4

## Project structure

```
├── index.html               # Landing page (game grid rendered from data/games.js)
├── about-us.html            # Studio info
├── contact.html             # Contact page
├── guestbook.html           # Guestbook
├── retro-reviews.html       # Retro game reviews
├── maidhen.html             # Legacy game
├── pies-frescos.html        # Legacy game
├── ut99.html                # UT99 mod page
├── data/games.js            # Single source of truth for all games
├── js/language-switcher.js  # EN/ES switching
├── css/                     # (reserved)
├── games/                   # Playable game builds
│   ├── <game>/index.html    # Godot exports or wasm-bindgen loaders
│   └── nullpointer/         # PALUGO + PHP leaderboard backend
├── emulators/vircon32web/   # VirCon32 WASM emulator + web UI
├── roms/                    # VirCon32 homebrew ROMs (.v32)
├── assets/                  # Images: banners, thumbs, badges, team, ui
├── input.css / output.css   # Tailwind source / compiled output
├── tailwind.config.js       # Custom palette + animations
├── sitemap.xml / robots.txt / ads.txt   # SEO
└── package.json             # Only build tooling (Tailwind)
```

## Getting started

### Requirements

- Node.js (for the Tailwind build only)
- Any static file server or Apache (the site is developed under WAMP)

### Run locally

```bash
git clone https://github.com/GettoDev/GettoDev.github.io.git
cd GettoDev.github.io
npm install
npm run build      # compiles input.css → output.css
```

Then serve the folder with any static server, e.g.:

```bash
npx serve .
# or with Python: python -m http.server 8000
```

Open `http://localhost:8000` (or your WAMP vhost) and everything works offline — games, emulator and ROMs are all self-hosted.

> `output.css` is committed, so the site also works without running the build. Re-run `npm run build` after changing `input.css` or the `content` globs in `tailwind.config.js`.

## ROM selection

`roms/` ships a curated set of 7 VirCon32 homebrew titles (~210 MB total). The quick-load buttons in `emulators/vircon32web/Vircon32Web.html` are kept in sync with the files on disk — if you add or remove a `.v32`, update the button list accordingly. Note GitHub's 100 MB per-file limit when adding new ROMs.

## Leaderboard backend (optional)

NullPointer.Type saves scores to a MySQL database through three PHP endpoints deployed separately on alwaysdata:

- `nullpointer_guardar.php` — POST score
- `nullpointer_obtener.php` — GET ranking (JSON)
- `nullpointer_ranking.php` — HTML ranking page

Configuration is resolved in this order: `config.local.php` (git-ignored, never commit it) → `DB_*`/`PALUGO_*` environment variables → non-secret defaults in `nullpointer_config.php`. For local development, create `games/nullpointer/config.local.php` with your own credentials.

## Deployment

The site is served by **GitHub Pages** directly from this repository (`main` branch). Push to `main` and Pages rebuilds automatically.

## Connect

- 🌐 https://gettodev.github.io
- 📸 [Instagram](https://instagram.com/gettodev)
- 🎮 [GameJolt](https://gamejolt.com/@GettoDev)
- 🕹️ [Itch.io](https://gettodev.itch.io/)
- ✉️ gettodev@proton.me

---

© 2026 GettoDev. All rights reserved. Made with passion for retro gaming since 1998.
