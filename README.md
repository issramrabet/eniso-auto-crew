# ENISo AUTO-Crew — Website

A React + Vite site for the club. Carbon black / red / white, **English + French**,
**dark + light mode**, a projects section with a picture/video slot per project,
and a "driver-card" board wall.

## 1. Install & run

You need [Node.js](https://nodejs.org) (LTS, 18+). In this folder:

```bash
npm install
npm run dev        # opens http://localhost:5173 — edits update live
npm run build      # creates dist/ — upload its contents to any static host
npm run preview    # test the built site locally
```

No extra packages are needed for the language / theme / projects features.

## 2. Language (EN / FR)

- The **EN | FR** switch is in the navbar. First visit uses the browser's language
  (English browsers → EN, everything else → FR); after that the visitor's choice is remembered.
- **Interface text** (buttons, headings, form labels): `src/i18n/translations.js`.
  Every key exists twice, once under `en` and once under `fr`.
  In a component: `const { t } = useLang()` → `t('nav.projects')`.
- **Content text** (projects, board roles, news, FAQ, divisions) is translated inside
  its own data file as `{ en: '…', fr: '…' }`.
- Missing a translation? In `npm run dev` the browser console prints
  `Missing translation key: …`.

## 3. Dark / light mode

- The sun/moon button in the navbar switches it; the choice is remembered. Default = dark.
  (To follow the visitor's system setting instead, edit the small script in `index.html`.)
- Colors are CSS variables at the top of `src/index.css`. They use the same names as the
  club-site style guide: `--bg --bg-2 --card --text --muted --accent --border`.
  Dark values are in `:root`, light values in `:root[data-theme='light']`.
  Old names (`--carbon`, `--white`, `--red`…) still work as aliases.
- Sections built on dark photos/videos (Hero, ENISo, Join) stay dark in light mode on
  purpose — add the class `on-dark` to any element that should do the same.
- Your logo files are **white**; in light mode they are automatically flipped to dark
  with a CSS filter (`--logo-filter`). If you make a dark version of the logo, remove
  that filter.

## 4. Projects — adding a picture or a demo video

Edit nothing in the code. Drop files in the project's folder:

```
src/assets/projects/<project-name>/cover.jpg   ← picture on the card
src/assets/projects/<project-name>/demo.mp4    ← video shown when the card is opened
```

Full details (sizes, formats, YouTube option) are in `src/assets/projects/README.md`.
Project names, descriptions and tools: `src/data/projects.js`.
While running `npm run dev`, projects without media show the exact file path to use.

> ⚠ `smart-vehicle-dashboard` and `cad-fundamentals` have **placeholder descriptions** —
> check them and add the tools you used (look for `TODO` in `projects.js`).

## 5. The Board

`src/data/board.js` — name, role (EN + FR), photo and `fit`.

- The **first** member gets the large tile (the President). Order in the file = order on the page.
- Photos: `public/images/crew/<file>.jpg` (same files as before).
- `fit: { z, x, y }` zooms/shifts a photo so every face has the same size and position,
  whatever the original framing. For a new member start with `{ z: 1, x: 0, y: 0 }`
  and adjust until the face sits in the upper-middle of the tile.

## 6. Other content

| What | Where |
|---|---|
| Club description, mission / method / community | `src/i18n/translations.js` (`about.*`) |
| Team photo in About | `public/images/team.jpg` |
| ENISo paragraph | `src/i18n/translations.js` (`eniso.*`) |
| Divisions | `src/data/divisions.js` |
| News & events | `src/data/news.js` |
| FAQ | `src/data/faq.js` |
| Achievements | `src/data/achievements.js` — the section stays **hidden until you add an entry** |
| Social links + labels | `src/data/socials.js` (feeds Contact, News and the footer) |
| Order of sections | `src/App.jsx` |

## 7. Images

Everything else lives in `public/images/`:

| What | Path |
|---|---|
| Logo (navbar + footer) | `logo.png` — white, transparent background |
| Club emblem (reveal) | `crew-logo.png` — white, transparent background |
| Covered car | `car.png` — transparent background |
| ENISo background photo | `eniso.jpg` |
| Hero / Join videos | `video.mp4` / `video2.mp4` |
| Team photo (About) | `team.jpg` |
| Board photos | `crew/<name>.jpg` |
| Custom cursor | `cursors/car-cursor.png`, `cursors/car-pointer.png` — 32×32 px PNG, transparent |

## 8. Join form

`src/components/Join.jsx` sends registrations to Formspree (`FORM_ENDPOINT` at the top).
Each email now also contains the divisions the person picked and their message.

## 9. Project structure

```
index.html                 ← sets the saved theme before first paint
public/images/             ← logo, car, videos, board photos, team photo, cursors
src/
├─ main.jsx · App.jsx · index.css
├─ context/                LangContext.jsx · ThemeContext.jsx
├─ i18n/                   translations.js
├─ assets/projects/        <project-name>/cover.jpg + demo.mp4
├─ data/                   board · projects · projectMedia · divisions · news · faq · achievements · socials
└─ components/
   ├─ Navbar · Toggles (language + theme)
   ├─ Hero · About · Divisions · Projects · EnisoIntro
   ├─ Board · News · Achievements · Faq
   ├─ Join · Contact · Reveal · Footer
   └─ SectionHeader · DivisionIcon · Particles · SocialIcons
```
