# Pangasinan Heritage — A Digital Showcase

A minimalist, mobile-first React + Vite website promoting cultural awareness and
tourism for Alaminos' Hundred Islands, Bolinao's Lighthouse, and Balungao's Hot
Spring — built with **Atomic Design** (atoms → molecules → organisms).

---

## 1. Beginner-friendly setup guide

This section assumes you have never installed Node.js or run a React project
before. Follow it in order.

### Step 1 — Install Node.js

Vite (the tool that runs this project) needs **Node.js**, which also installs
`npm` (Node's package manager) automatically.

1. Go to [nodejs.org](https://nodejs.org).
2. Download the **LTS** version (the button says "Recommended for Most Users").
   Do not pick the "Current" version — LTS is more stable for learning.
3. Run the installer and click through with the default options.
4. Restart your computer if the installer asks you to.

**Check it worked:** open a terminal (see Step 2) and run:

```bash
node -v
npm -v
```

You should see version numbers (e.g. `v20.11.0` and `10.2.4`). If you see
"command not found" instead, restart your computer and try again — Node
sometimes needs a fresh terminal session to be recognized.

### Step 2 — Install VS Code and open a terminal

1. Download [Visual Studio Code](https://code.visualstudio.com/) and install it.
2. Open VS Code.
3. Open the built-in terminal: menu bar → **Terminal → New Terminal**
   (or the shortcut `` Ctrl+` `` on Windows/Linux, `` Cmd+` `` on Mac).
   Every command below is typed into this terminal panel.

### Step 3 — Open this project in VS Code

1. Unzip the submitted `.zip` file somewhere you can find it, e.g. your Desktop.
2. In VS Code: **File → Open Folder…** → select the `source-code` folder
   (the one containing `package.json`).
3. The Explorer sidebar on the left should now show `src`, `public`,
   `package.json`, and so on.

### Step 4 — Install the project's dependencies

Still in the VS Code terminal, run:

```bash
npm install
```

This reads `package.json` and downloads React, Vite, and the other packages
the project needs into a new `node_modules` folder. This step needs an
internet connection and can take a minute or two the first time. It only
needs to be run once (or again if `package.json` changes).

### Step 5 — Run the project

```bash
npm run dev
```

Vite will start a local development server and print a URL in the terminal,
usually:

```
Local:   http://localhost:5173/
```

Hold **Ctrl** (or **Cmd** on Mac) and click the link, or copy it into your
browser. You should see the Pangasinan Heritage website. Leave the terminal
running — closing it stops the server. Any file you save in `src/` will
instantly update in the browser (this is called Hot Module Replacement).

To stop the server, click into the terminal and press `Ctrl + C`.

### Step 6 — Build for deployment (optional)

When you're ready to produce the optimized, production-ready files (for
static hosting or a JAMstack deploy target like Netlify or Vercel):

```bash
npm run build
```

This creates a `dist/` folder with minified HTML/CSS/JS, ready to upload.
Preview that production build locally with:

```bash
npm run preview
```

---

## 2. Project structure

```
source-code/
├── index.html              Entry HTML file Vite loads first
├── package.json             Project metadata + dependency list + scripts
├── vite.config.js           Vite build/dev-server configuration
├── public/                  Static files copied as-is (not processed by Vite)
└── src/
    ├── main.jsx              Mounts <App /> into index.html's #root div
    ├── App.jsx                Top-level layout: orders every section
    ├── assets/images/         The three heritage-site photographs
    ├── data/                  Plain JS content files (heritageSites.js, travelTips.js)
    ├── hooks/                 Reusable logic (useReveal.js — scroll-in animation)
    ├── styles/
    │   ├── tokens.css          Design tokens: color, type, spacing variables
    │   └── global.css          Reset, utilities, accessibility defaults
    └── components/
        ├── atoms/              Smallest building blocks (Button, Heading, Image, Icon, NavLink)
        ├── molecules/          Small groups of atoms (HeritageCard, TouristCard, SearchBar)
        └── organisms/          Full page sections (Navbar, HeroSection, Footer, etc.)
```

**Why this structure?** Content lives in `data/` as plain JavaScript objects,
completely separate from the components that render it. To add a fourth
heritage site later, you only edit `src/data/heritageSites.js` and drop a
photo into `src/assets/images/` — no component code changes needed.

## 3. Key commands reference

| Command | What it does |
|---|---|
| `npm install` | Downloads all dependencies (run once, or after pulling changes) |
| `npm run dev` | Starts the local dev server with live reload |
| `npm run build` | Builds the optimized production files into `dist/` |
| `npm run preview` | Serves the `dist/` build locally, to sanity-check before deploying |
| `npm run lint` | Checks the code for common mistakes with ESLint |

## 4. Basic troubleshooting

**"npm: command not found" / "node: command not found"**
Node.js isn't installed, or your terminal hasn't picked up the new
installation yet. Reinstall from [nodejs.org](https://nodejs.org), then fully
close and reopen VS Code (not just the terminal panel).

**`npm install` fails with permission errors (Mac/Linux)**
Avoid running `npm install` with `sudo`. If you see `EACCES` errors, it
usually means Node was installed in a way that needs elevated permissions for
every command — reinstalling Node via [nvm](https://github.com/nvm-sh/nvm)
(Node Version Manager) fixes this permanently.

**Browser shows a blank white page**
Open the browser's DevTools console (`F12` or right-click → Inspect →
Console) and look for a red error message — it almost always names the exact
file and line. Common cause: a typo in an `import` path (paths are
case-sensitive, even on Windows/Mac where the file system usually isn't).

**Port 5173 is already in use**
Another process (maybe a previous `npm run dev` you forgot to stop) is using
it. Either stop that terminal with `Ctrl + C`, or just let Vite pick the next
free port — it will print the new URL automatically.

**Changes aren't showing up in the browser**
Make sure the terminal running `npm run dev` is still open and hasn't shown
an error. If it has, fix the error shown, save the file again, and Vite will
recompile automatically.

**Images aren't loading**
Confirm the photo files are still inside `src/assets/images/` with the exact
filenames referenced in `src/data/heritageSites.js`
(`hundred-islands.webp`, `bolinao-lighthouse.png`, `balungao-hotspring.jpg`) —
Vite needs images imported from inside `src/`, not referenced by a raw
`/public` path, for them to be optimized in the production build.

---

## 5. Accessibility & performance notes

- All images use `loading="lazy"` except the hero photo (`loading="eager"`),
  which loads immediately since it's above the fold.
- Every interactive element (nav links, buttons, the mobile menu toggle) has
  a visible keyboard focus ring and correct `aria-*` attributes.
- Animations respect `prefers-reduced-motion` and are skipped entirely for
  visitors who have that setting turned on.
- Color contrast between text and backgrounds was chosen to meet WCAG 2.1 AA
  guidance (4.5:1 for body text).
