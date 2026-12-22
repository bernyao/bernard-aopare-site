# Bernard Aopare — portfolio

A plain HTML, CSS and JavaScript site. There's no build step, so whatever is in this folder is the site.

## Folder map

| Path | What it is |
|---|---|
| `index.html` | Home page |
| `project.html` | Template for every project page (`/work/<slug>`) |
| `case.html` | Template for case studies (`/case/<slug>`) |
| `about.html`, `play.html`, `contact.html` | The other pages |
| `brand/` | The two brand guideline pages |
| `data/projects.json` | **All projects.** Edit this to add or change work |
| `data/case-studies.json` | The Ledger and Transit case studies |
| `data/games.json` | The games on the Play page |
| `images/` | All images (see below) |
| `assets/css/site.css` | Colours, type and layout |
| `assets/js/` | `site.js` holds the shared parts (nav, footer, the b.a mark, dark mode); there's one file per page |
| `_redirects` | Gives projects tidy URLs like `/work/ledger` (Netlify / Cloudflare Pages) |

## Adding a project

1. Make a folder: `images/projects/<slug>/`. The slug is short and lowercase with dashes, e.g. `grad-portraits`.
2. Put the images in it: `cover.jpg` (card, landscape 4:3), `hero.jpg` (16:9, optional), and gallery images `01.jpg`, `02.jpg`…
3. Copy an existing project of the same kind in `data/projects.json` and change the text.
   * **Order matters.** Projects show in the order they appear in the file.
   * `"featured": true` makes it the "Selected work" card for its discipline. Use one per discipline.
   * `showcase` picks the middle section: `product`, `graphic`, `film`, `photo`, `ba-identity`, or `hatter-pantry`.
   * `heroStyle` is `image` or `film` (the other two are for the b.a and Hatter Pantry pages).
   * Photography with more than 3 gallery images becomes a carousel automatically.

Any image that's missing shows a labelled placeholder, so you can add text first and photos later.

Keep photos around **1800 px on the long side** and under ~500 KB. On a Mac you can do this with Preview → Tools → Adjust Size, or in the terminal: `sips -Z 1800 *.jpg`.

## Images still to add

These are referenced in the data but aren't in the folder yet:

* `images/projects/hand-art-center/`: `cover.jpg`, `hero.jpg`, `01.jpg`–`06.jpg`
* `images/projects/grad-portraits/`: `cover.jpg`, `01.jpg`–`11.jpg`
* `images/about/portrait.jpg`
* Project images (before/after, stills, case-study images) for the placeholder projects. Set their paths in the JSON files (`cover`, `hero`, `images.a/b/c`, `gallery`).
* Game screenshots: set `screens` in `data/games.json` (three image paths per game).

## Preview on your computer

```bash
cd path/to/this/folder
python3 -m http.server 8000
```

Then open http://localhost:8000. The tidy `/work/…` links only work once deployed; locally, use `project.html?slug=ledger`.

## Deploy (Netlify, free)

1. Push this folder to a GitHub repository.
2. On netlify.com: **Add new site → Import an existing project → GitHub**, and pick the repo.
3. Leave the build command empty and set the publish directory to `/`, then deploy.
4. **Contact form:** Netlify detects the form automatically. Under **Site configuration → Forms → Form notifications**, add an email notification to bernardaopare@gmail.com.
5. **Domain:** go to **Domain management → Add a domain**, then follow the DNS steps Netlify shows.

After that, every push to GitHub updates the live site in about a minute.

## Deploying on Vercel instead

`vercel.json` already handles the pretty URLs (`/about`, `/work/<slug>`, `/case/<slug>`, `/brand/...`).

1. vercel.com → **Add New → Project** → import the GitHub repo.
2. Framework preset: **Other**. Leave build command and output directory empty. Deploy.
3. Domains: **Project → Settings → Domains** → add your domain and follow the DNS steps.

Vercel has no built-in form inbox, so on Vercel the contact form opens a pre-filled email to bernardaopare@gmail.com. (On Netlify it uses Netlify Forms.)
