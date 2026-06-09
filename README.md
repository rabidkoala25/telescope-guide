# 🔭 Stargazer's Handbook — Telescope Club Guide

A fully self-contained, GitHub Pages–hosted guide for telescope club members. No backend, no build step, no frameworks — pure HTML, CSS, and vanilla JS that works straight out of the box.

---

## 🚀 Deploying to GitHub Pages

1. **Create a new repository** on GitHub (e.g. `telescope-guide`)
2. **Upload** the contents of this folder to the repository (or `git push`)
3. Go to **Settings → Pages**
4. Set **Source** to `Deploy from a branch`, Branch: `main`, Folder: `/ (root)`
5. Click **Save** — your site will be live at `https://rabidkoala25.github.io/telescope-guide/`

> The `.nojekyll` file at the root tells GitHub Pages to serve the files directly without Jekyll processing.

---

## 📁 Repository Structure

```
telescope-guide/
├── index.html                  ← Home page
├── .nojekyll                   ← Disables Jekyll on GitHub Pages
│
├── assets/
│   ├── css/style.css           ← All styles (one file, no build step)
│   ├── js/main.js              ← All JS (search, lightbox, etc.)
│   ├── images/                 ← JPG, PNG, WebP, GIF images
│   ├── videos/                 ← MP4 and WebM video files
│   └── diagrams/               ← SVG diagram files
│
├── sections/                   ← Main guide sections
│   ├── choosing-telescope.html
│   ├── mounts.html
│   ├── eyepieces.html
│   ├── setup.html              ← Fully populated example
│   ├── collimation.html
│   ├── moon.html
│   ├── planets.html
│   ├── dso.html
│   ├── star-hopping.html
│   ├── astrophotography.html
│   └── maintenance.html
│
├── appendix/
│   ├── glossary.html           ← Full glossary with live filter
│   ├── quick-reference.html    ← Tables + interactive calculator
│   └── resources.html
│
└── templates/
    └── page-template.html      ← Copy this to make any new page
```

---

## ✏️ Adding a New Page

1. **Copy** `templates/page-template.html` to `sections/` or `appendix/`
2. **Rename** it (e.g. `sections/double-stars.html`)
3. **Edit** the fields marked with `★` at the top
4. **Write** your content in the marked CONTENT AREA
5. **Register** the page in `assets/js/main.js` — find the `SEARCH_INDEX` array and add an entry:
   ```js
   {
     title: "Double Stars",
     url: "sections/double-stars.html",
     section: "Observing",
     keywords: ["double stars", "binary", "splitting", "Albireo", "Mizar"],
     body: "How to observe double stars. Best pairs for different apertures."
   }
   ```
6. **Add a link** in the sidebar `<nav>` block in your new page AND in all existing pages

---

## 🖼️ Embedding Media

### Images
Place files in `assets/images/`. Reference as `../assets/images/filename.jpg`.

**Single image with caption:**
```html
<figure class="media-figure">
  <img src="../assets/images/saturn-rings.jpg" alt="Saturn with rings" data-lightbox>
  <figcaption>Figure 1. Saturn imaged at 200× magnification.</figcaption>
</figure>
```

**Image gallery (auto lightbox-enabled):**
```html
<div class="image-grid">
  <img src="../assets/images/photo-1.jpg" alt="Caption 1">
  <img src="../assets/images/photo-2.jpg" alt="Caption 2">
  <img src="../assets/images/photo-3.jpg" alt="Caption 3">
</div>
```

### Videos (local files — no external service needed)
Place `.mp4` and `.webm` files in `assets/videos/`.

```html
<div class="video-wrap">
  <video controls poster="../assets/images/poster.jpg">
    <source src="../assets/videos/collimation-demo.mp4"  type="video/mp4">
    <source src="../assets/videos/collimation-demo.webm" type="video/webm">
  </video>
  <div class="video-caption">Video 1. Collimating a Newtonian reflector.</div>
</div>
```

### Diagrams (SVG)
Place `.svg` files in `assets/diagrams/`, or use inline SVG.

```html
<div class="diagram-wrap">
  <img src="../assets/diagrams/optical-path.svg" alt="Newtonian optical path diagram">
  <div class="diagram-caption">Diagram 1. Light path in a Newtonian reflector.</div>
</div>
```

---

## 🔍 Search

The search index lives in `assets/js/main.js` in the `SEARCH_INDEX` constant. Every page you add needs an entry — see the template comments for the format. Search works entirely client-side with no server required.

---

## 📖 Glossary Keywords

To add an inline keyword tooltip to any page:

```html
The <span class="keyword" data-term="aperture">aperture</span> is critical.
```

The `data-term` must match a key in the `GLOSSARY` object in `assets/js/main.js`. To add new terms, just add them to that object.

---

## 🎨 Callout Boxes

Four styles are available:

```html
<div class="callout info">
  <span class="callout-icon">ℹ️</span>
  <div class="callout-body">
    <div class="callout-title">Note</div>
    Informational content.
  </div>
</div>
```

Replace `info` with `warning`, `danger`, or `tip` for different colours.

---

## 🔗 Internal Links

```html
<!-- Link to another page -->
<a href="../sections/collimation.html">Collimation guide</a>

<!-- Link to a specific section heading on another page -->
<a href="../sections/setup.html#polar-alignment">Polar alignment</a>

<!-- Link to a glossary entry -->
<a href="../appendix/glossary.html#aperture">aperture</a>
```

Heading IDs are set by the `id` attribute on `<h2>` and `<h3>` tags.

---

## 🖨️ Print / PDF

Every page has print styles that hide the sidebar, header, and footer, and render cleanly in black-and-white. Use your browser's Print → Save as PDF to create printable handouts.

---

## ✅ Accessibility

- All images have `alt` text
- Keyboard navigation is fully supported (Tab, Arrow keys in search)
- `prefers-reduced-motion` is respected
- Sufficient colour contrast throughout (WCAG AA compliant)
- Semantic HTML (`<main>`, `<nav>`, `<header>`, `aria-*` attributes)

---

## 🤝 Contributing

Found an error or want to add a section? Open an issue or submit a pull request on GitHub. Speak to the committee if you'd like write access to the repository.
