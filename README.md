# JM² Digital Solutions — Website

A horizontal, single-page site. Nothing to build or install — it's plain HTML, CSS,
and JavaScript, so it runs anywhere a browser can open a file.

## File structure

```
jm2-digital/
├── index.html          → all page content (Home, Process, Team, Arsenal, Demo, Contact)
├── styles.css           → all styling
├── script.js             → horizontal navigation logic
├── assets/
│   └── rknine-preview.png   → real screenshot used for the RKnine AI project card
└── README.md            → this file
```

## Option 1 — Just open it (fastest)

Double-click `index.html`. It opens directly in your browser and works fully —
navigation, images, and links all load locally. Good for a quick look, but some
browsers restrict local file access slightly, so Option 2 is better for real use/testing.

## Option 2 — Run a local server (recommended)

This avoids any browser file-access quirks and mirrors how it'll behave once hosted.

**If you have Python installed** (most computers do):
```bash
cd jm2-digital
python3 -m http.server 8000
```
Then open **http://localhost:8000** in your browser.

**If you have Node.js installed instead:**
```bash
cd jm2-digital
npx serve .
```
Then open the URL it prints (usually **http://localhost:3000**).

## Option 3 — Deploy it live (free)

The site is a static site, so it deploys to **Netlify** or **Render** in a couple of minutes:

**Netlify:**
1. Go to [app.netlify.com/drop](https://app.netlify.com/drop)
2. Drag the whole `jm2-digital` folder into the browser window
3. Netlify gives you a live URL immediately — you can add your custom domain
   from Site settings → Domain management afterward

**Render:**
1. Push this folder to a GitHub repo
2. On Render, create a new **Static Site**, connect the repo
3. Leave the build command empty and set the publish directory to `/`

## How the navigation works

- Click any item in the top nav (Home / Process / Team / Arsenal / Demo / Contact)
  to slide horizontally to that section — no vertical scrolling between sections.
- The thin line under the nav bar is a live progress tracker: the amber dot
  moves along it and lights up each node as you pass it, echoing the studio's
  own workflow diagram.
- Left/Right arrow keys move between sections too, and swiping works on touch devices.

## Editing content later

- **Team, skills, and copy** all live directly in `index.html` — search for the
  section by its `id` (`#team`, `#arsenal`, etc.) and edit the text in place.
- **Colors and fonts** are defined once at the top of `styles.css` under `:root`
  — change a value there and it updates everywhere.
- **Project previews** in the Demo section: three of the four (ACareLearn,
  CyberAlex22, Speemark) currently use a generated placeholder tile rather than
  a real screenshot, since those sites weren't reachable to capture automatically.
  To swap in real screenshots: take a screenshot of each live site, save it into
  `assets/`, then in `index.html` replace the relevant `<a class="work-preview
  work-preview--generated" ...>` block with the same `<img>` pattern used for the
  RKnine card.

## Notes on what still needs your input

- The Figma design link you shared wasn't reachable from this environment
  (private/unindexed link), so this was designed fresh rather than cloned from
  it. If you export the Figma frames as images, send them over and I can match
  colors/spacing more closely.
- Real screenshots for ACareLearn, CyberAlex22, and Speemark can be swapped in
  any time using the steps above.
