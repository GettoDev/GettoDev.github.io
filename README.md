# GettoDev / GettoWeb

Official website of **GettoDev**, an indie game development studio creating nostalgic arcade and retro gaming experiences. Passion for video games since 1998.

**Live site:** https://gettodev.github.io

## What's inside

A fully static site (no backend required for the frontend) that showcases the studio's games and tools:

- **Browser games** — 10 catalog titles playable directly on the site, each with its own landing page (`<game>.html`) and an in-page overlay player
- **Pugo32** — presentation page for Pugo32, a custom 2D virtual console (RISC-V RV32IMACF @ 133 MHz, Rust emulator)
- **VirCon32 Web Emulator** — a web port of the 32-bit Vircon virtual console, with a curated selection of homebrew ROMs
- **NullPointer.Type (PALUGO)** — a Rust + WebAssembly shoot-em-up with online leaderboards
- **Legacy game showcases** — Maidhen and Pies Frescos tribute pages
- **Guestbook (SmartGB) and contact pages** — all bilingual (English / Español via `?lang=es`)

## Games

| Game | Engine / Tech | Status |
|---|---|---|
| Bubbla Boing | Godot 4.3 → HTML5/WASM | Released |
| Go Mafalda | Godot 3.6.2 → HTML5/WASM | Released |
| Neon Directive | Godot 4.3 → HTML5/WASM | Released |
| NullPointer.Type (PALUGO) | Rust → wasm-bindgen | Released |
| Run Snowball Run | Godot 3.6.2 → HTML5/WASM | Released |
| Sonic Speed Run | Godot 3.6.2 → HTML5/WASM | Released |
| Run Mario Run | Godot 3.6.2 → HTML5/WASM | Released |
| Dandys World Memory | Godot 3.6.2 → HTML5/WASM | Released |
| Brum Brum Carrera | Godot 3.6.2 → HTML5/WASM | In development (alpha) |
| Super Robot X | Godot 4.3 → HTML5/WASM | In development (beta) |

Game metadata (descriptions, controls, thumbnails, iframes) lives in a single source of truth: [`data/games.js`](data/games.js). Adding a game only requires a new entry there plus its build output in `games/<id>/`.

## Tech stack

- **Frontend:** semantic HTML + Tailwind CSS (compiled via `npm run build`), vanilla JavaScript
- **Games:** Godot 3.6.2 and Godot 4.3 HTML5 exports (`.wasm` + `.pck`) and Rust compiled with `wasm-bindgen --target web`
- **Emulator:** VirCon32 compiled to WebAssembly/Emscripten (`emulators/vircon32web/`)
- **Backend (external):** NullPointer.Type leaderboards run on a PHP + MySQL deployment on [alwaysdata](https://alwaysdata.net), separate from this repository (all `*.php` files are git-ignored)
- **i18n:** `data-en` / `data-es` attributes + `js/language-switcher.js`; language persists in `localStorage` and is also selectable via the `?lang=es` URL parameter
- **Analytics:** Google Analytics 4 (`G-L9BPQC22FF`)

## Project structure

```
├── index.html               # Landing page (game grid rendered from data/games.js)
├── <game>.html              # Per-game landing pages (10 catalog titles)
├── pugo32.html              # Pugo32 virtual console presentation
├── about-us.html            # Studio info
├── contact.html             # Contact page
├── guestbook.html           # Guestbook (SmartGB iframe)
├── retro-reviews.html       # Retro game reviews
├── maidhen.html             # Legacy game showcase
├── pies-frescos.html        # Legacy game showcase
├── ut99.html                # UT99 mod page
├── not_found.html           # 404 page
├── data/games.js            # Single source of truth for all catalog games
├── js/language-switcher.js  # EN/ES switching (?lang=, localStorage, aria-pressed)
├── css/                     # (empty, reserved)
├── games/                   # Playable game builds
│   ├── <game>/index.html    # Godot exports or wasm-bindgen loaders
│   ├── nullpointer/         # PALUGO (Rust pkg/ + loader.js)
│   └── deltawave/           # Unlisted JS canvas prototype
├── emulators/vircon32web/   # VirCon32 WASM emulator + web UI
├── roms/                    # VirCon32 homebrew ROMs (.v32)
├── assets/                  # Images: banners, thumbs, badges, team, ui, games, pugo32
├── input.css / output.css   # Tailwind source / compiled output
├── tailwind.config.js       # Custom palette + animations
├── sitemap.xml / robots.txt / ads.txt   # SEO
├── .htaccess                # WebP mime type (Apache/WAMP local dev)
└── package.json             # Only build tooling (Tailwind)
```

## Connect

- https://gettodev.github.io
- Instagram: https://instagram.com/gettodev
- GameJolt: https://gamejolt.com/@GettoDev
- Itch.io: https://gettodev.itch.io/
- Email: gettodev@proton.me

---

© 2026 GettoDev. All rights reserved. Made with passion for retro gaming since 1998.
