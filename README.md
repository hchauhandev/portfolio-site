# Portfolio site

The source of [hchauhan.me](https://hchauhan.me), my portfolio: a home page, four case studies and a resume.

It is plain HTML, CSS and JavaScript.
There is no framework and no build step, so what is in `site/` is exactly what is served.

## Folders

```
portfolio-site/
├─ site/                  everything published at hchauhan.me, and nothing else
│  ├─ index.html          home page
│  ├─ resume.html         resume, also the source of the PDF
│  ├─ 404.html            shown for any address that does not exist
│  ├─ case-studies/       one page per case study
│  └─ assets/
│     ├─ css/             style.css for the site, resume.css for the resume sheet
│     ├─ js/              site.js, shared by every page
│     ├─ img/             favicon, logos, and one folder of images per case study
│     └─ pdf/             the resume download
├─ tools/
│  └─ check-links.js      checks every local link and anchor
├─ .github/workflows/     the deploy
├─ .claude/               local preview server and its launch config
└─ DESIGN.md              the design rules the pages follow
```

## Preview locally

```
node .claude/serve.js site 4173
```

Then open `http://localhost:4173`.
A missing address shows the site's own 404 page, the same way the live site does.

## Check links

```
node tools/check-links.js site
```

It reads every page, follows each local link and file reference, and reports any file or anchor that does not exist.

## Deploy

Every push to `main` runs `.github/workflows/deploy.yml`.
The workflow runs the link check, then publishes the `site/` folder to GitHub Pages.
If a link is broken the deploy stops and the live site stays as it was.

## Adding or changing a page

Read `DESIGN.md` first.
It holds the layout rules, the components and the steps for adding a page.
