# Rayver S. Reyes — Portfolio

A static portfolio site: plain HTML, CSS and JavaScript with no framework and no runtime dependencies.
`index.html` is generated from small source files, and the generated file is committed so the site can be
hosted as-is (Netlify, Vercel, GitHub Pages, XAMPP).

## Structure

```
portfolio/
├── index.html              GENERATED — do not edit by hand
├── src/
│   ├── template.html       Page skeleton; lists the sections in order
│   ├── head.html           <head>: meta tags, fonts, social cards
│   └── partials/           One file per section
│       ├── header.html  hero.html  about.html  experience.html  skills.html
│       ├── certificates.html  achievements.html  education.html  gallery.html
│       └── contact.html  footer.html  lightbox.html
├── css/
│   ├── base.css            Design tokens (colors, fonts), reset, typography
│   ├── layout.css          Header/nav, section wrapper, footer
│   ├── components.css      Buttons, labels, links, scroll-reveal
│   ├── lightbox.css        Certificate / photo viewer
│   └── sections/           One stylesheet per section (hero, about, experience, ...)
├── js/
│   ├── main.js             Entry point (ES module)
│   ├── nav.js              Mobile menu, header state, active section link
│   ├── reveal.js           Fade-in on scroll
│   └── lightbox.js         Viewer for certificates and gallery
├── scripts/
│   └── build.mjs           Builds index.html from src/ (Node, no dependencies)
└── assets/                 Photos, certificates, gallery, favicon, social preview
```

## Editing

1. Change content in `src/partials/<section>.html`, styles in `css/`, behavior in `js/`.
2. Rebuild `index.html`:

```bash
node scripts/build.mjs           # build once
node scripts/build.mjs --watch   # rebuild automatically while you edit
node scripts/build.mjs --check   # fails if index.html is out of date
```

3. Commit the changes **including the regenerated `index.html`**.

The build stitches the partials together and adds a short content hash to the CSS/JS URLs, so browsers never
combine new markup with stale styles.

### Common tasks

- **Add a certificate:** copy a `<article class="cert">` block in `src/partials/certificates.html`, put the
  image in `assets/certificates/`, and fill in the `data-cert-*` attributes (the viewer reads these).
- **Add a gallery photo:** copy a `<figure class="shot">` block in `src/partials/gallery.html`.
- **Add a section:** create `src/partials/<name>.html`, add an `@include` line to `src/template.html`,
  create `css/sections/<name>.css`, and list it in `STYLES` in `scripts/build.mjs`.
- **Change colors or fonts:** edit the variables at the top of `css/base.css`.

## Preview locally

With XAMPP, open `http://localhost/portfolio/`. Or from the project folder:

```bash
python -m http.server 8000     # then open http://localhost:8000
```

The site uses ES modules, so open it through a server rather than double-clicking `index.html`.

## Deploying

Publish the repository root as static files; there is no build step on the host.
