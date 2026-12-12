# Design rules

These are the rules the site is built on.
Follow them when adding a page, a section or a component, so new work blends in with what is already there.
The whole design lives in two files: `site/assets/css/style.css` and `site/assets/js/site.js`.

## Folders

- `site/` is what is published at hchauhan.me, exactly as it is. Nothing outside it is served.
- `site/index.html` and `site/resume.html` are the two top-level pages. `site/404.html` is shown for any address that does not exist.
- `site/case-studies/` holds one page per case study.
- `site/assets/` holds everything the pages load, by type: `css/`, `js/`, `img/` and `pdf/`.
- Links between pages and to assets are relative, so a page works wherever the site is served from. The one exception is `404.html`: it is shown for a missing address at any depth, so its links start with `/`.
- `tools/check-links.js` checks every local link and anchor. The deploy runs it and stops if one is broken.

## Principles

- Clarity first. A reader should understand what is being shown without decoding the layout.
- Structure comes from rules (thin lines), white space and type. Boxes are the exception.
- One accent colour, used sparingly: labels, links, numbers and the active state.
- Motion is rare. One signature animation on the home page, a soft fade on scroll, and small hover feedback.
- Plain HTML, CSS and JavaScript. No framework, no build step, no extra dependency without a clear reason.
- Every page must read correctly without JavaScript, on a phone, and with reduced motion turned on.

## Tokens

All colours and fonts are CSS variables at the top of `style.css`.
Never hard-code a colour or a font in a page or in a component rule.
Every colour token has a light and a dark value, so a component built from tokens works in both themes without extra work.

| Token | Light | Dark | Use |
| --- | --- | --- | --- |
| `--bg` | `#fbfbfd` | `#0c111d` | Page background |
| `--surface` | `#fff` | `#131a2a` | Cards, diagram boxes, the phone menu |
| `--ink` | `#0e1525` | `#eef1f8` | Headings, strong text, solid buttons |
| `--body` | `#414a5c` | `#b4bccb` | Running text |
| `--mute` | `#6b7588` | `#8a94a8` | Secondary text, small labels |
| `--line` | `#e4e7ec` | `#232c40` | Rules and borders |
| `--line2` | `#cfd4de` | `#343f58` | Stronger borders, diagram outlines |
| `--acc` | `#3b4fd8` | `#8c9cff` | The accent |
| `--acc-soft` | `#eceefc` | `#1c2447` | Accent background: active menu item, highlighted diagram node |
| `--acc-mid` | `#b9c1f5` | `#3d4a8c` | Accent border |
| `--tint` | `#f4f5fb` | `#161d2e` | Quiet panels, tag pills, row hover |
| `--on-ink`, `--on-acc` | `#fff` | `#0c111d` | Text on a solid ink or accent background |
| `--edge` | `#64748b` | `#7f8aa3` | Diagram arrows |
| `--bar` | `#cdd3df` | `#364058` | The "before" bar in a chart |
| `--panel`, `--panel-edge` | `#0e1525` | `#131a2a`, `#232c40` | The contact panel |

Smaller token groups follow the same pattern: `--nav-bg` and `--shade` for the navigation pill and its shadow, and `--no-*`, `--yes-*`, `--part-*` for the three verdict badges.

Five values are the same in both themes: `--night`, `--night-body`, `--night-line`, `--paper` and `--paper-soft`.
They are for the two places that do not change with the theme: the contact panel, which is always dark, and logo tiles, which are always white.

## Themes

- The site has a light and a dark theme. The round button in the navigation pill switches between them.
- The site always starts in light, whatever the visitor's system setting. A click on the button is saved in the browser and applies from then on, on every page.
- The theme is the `data-theme` attribute on `<html>`. A one-line script in each page's `<head>` sets it before the first paint, so there is no flash of the wrong theme.
- The dark values sit inside `@media screen`, so a printed page or PDF is always light.
- The button needs JavaScript, so it is hidden when the script has not run. Without JavaScript the site is light.
- Never write a rule for one theme only. If a component needs a colour the tokens do not have, add a token with both values.
- Screenshots are not recoloured. Pick or crop them so they sit well on both backgrounds.

## Type

Three families, each with one job.

- `--head` (Newsreader, serif): headings, titles, the brand name, big numbers. Weight 500, slightly tight letter spacing.
- `--sans` (Inter): running text, buttons, menu items. Body is 16px with a 1.7 line height.
- `--mono` (JetBrains Mono): small labels, dates, tags, counters. Usually uppercase with wide letter spacing.

Scale in use:

| Element | Size |
| --- | --- |
| Home hero title | 3.7rem (2.5rem on phones) |
| Article title | 2.9rem (2.15rem on phones) |
| Section statement and article section heading | 2 to 2.1rem |
| Row title (case study, project) | 1.5rem |
| Sub heading inside a section | 1.12 to 1.32rem |
| Running text | 0.93 to 1rem |
| Mono label | 0.68 to 0.78rem |

Bold text is always ink colour at weight 600.
Use `.kw` for a key term and `.num` for a number worth noticing.
Never mark the same thing twice.

## Layout

There are two page types.

**Home page** (`main.wrap.home`): 1120px wide.
Every section is a two-column grid: a 190px label column and a content column.
The label is the section's `h2`, with a mono number above it, and it stays in view while the section scrolls.
Sections are separated by a rule and 76px of space.

**Article page** (`article.doc`): 820px wide, single column.
Used by every case study.
Sections are separated by a rule, and each one opens with `.sh`: a mono eyebrow and a serif heading.

**Resume page** (`main.resume` with `article.sheet`): a sheet of paper inside the site frame.
It keeps the look of a typeset LaTeX resume and does not use the site tokens: white paper, black ink, dark blue contact links, in both themes.
Its rules live in `resume.css`, which only `resume.html` loads.

- Fonts: Latin Modern Roman for the text and CMU Serif for the small-capital section headings, both loaded from jsDelivr with pinned versions.
- Every length is in `em` of the sheet font size. On screen `1em` is 15px, in print it is 9.9626pt, so the screen sheet and the A4 page break lines at the same words.
- Order: name, contact rows, Summary, Technical Skills, Experience, Projects, Education, Achievements.
- A role, project or school is an `.rs-row`: bold name on the left, date or stack in italics on the right.
- A heading and its bullets sit in an `.rs-block`, which is never split across two pages.
- Print is A4 with 36pt margins and the page number in the foot.
- `site/assets/pdf/Harsh_Singh_Chauhan_Resume.pdf` is the download. It is printed from `resume.html`, never edited by hand. Print it again after every change to the resume:
  `chrome --headless=new --no-pdf-header-footer --virtual-time-budget=9000 --print-to-pdf=site/assets/pdf/Harsh_Singh_Chauhan_Resume.pdf http://localhost:4173/resume.html`

All page types share the same navigation pill, the same footer and the same script.

## Navigation

- One fixed pill at the top of every page. It shrinks slightly and gains a shadow after scrolling.
- The menu lists the home page sections. On article pages the same links point to `index.html#section`.
- The menu item for the section in view is marked. A home section without its own menu item names its parent with `data-nav`.
- The right end of the pill holds the theme button, then Resume.
- Below 900px the menu becomes a "Menu" button that opens a dropdown. Resume moves into the dropdown, and the theme button stays in the pill.
- The pill must fit on one line down to 320px wide. The name shortens with an ellipsis before anything is pushed out.
- Every element that a link can jump to needs a `scroll-margin-top`, so the heading is not hidden under the pill.

## Components

Use what exists before adding anything.

| Need | Use |
| --- | --- |
| Several parallel short items | `.areas` (home) or `.pains` (article): a two-column ruled grid |
| A numbered list of featured work | `.cases`: ruled rows with a serif number. The row is a link only when there is a page to open |
| Problem, approach and outcome | `dl.rows`: mono label on the left, text on the right |
| A list of documents or outputs | `.doclist`: title, a mono note on the right, one line of description |
| Jobs and products | `.roles`, with `.product` blocks inside a role |
| Label and value pairs | `.facts`, `.skills` or `.meta` |
| Steps of a method | `ol.method` (article) or the stepper (home, once only) |
| A timeline | `ol.flow` |
| A design decision | `.card.dec` with `.why` and `.alt` |
| A comparison | `.tbl` inside `.card > .tbl-wrap` |
| A before and after measurement | `.card.bars`: grey is before, accent is after |
| A side remark | `.aside`: at most one per section |
| A concept the reader may not know | `aside.concept`: a 120 by 84 line drawing, a mono tag, the term, two plain sentences and a "Here" line. At most one per section, about three per page |
| A pointer to a related page | An inline link on the words that name it, inside the sentence. No card or box |
| The source code of a piece of work | `p.src` directly under the `meta` block: the label "Source code", then the GitHub mark and `owner/repository on GitHub` as the link. Once per page, never buried in a paragraph |
| A link to another site | `target="_blank" rel="noopener"` on every link that leaves the site, so it opens in a new tab. Links between the site's own pages stay in the same tab |
| An email link | A plain `mailto:` link in the markup, nothing else. `site.js` adds the rest to every `mailto:` link: a click still opens the visitor's mail app, and it also copies the address and shows the `.mailnote` note with the address and an "Open in Gmail" link. A page cannot tell whether the visitor has a mail app, so it does both |
| Scope and limits | `.limits` |
| Technologies | `ul.tags` |
| A link that moves on | `.go` |

**When to use a box.**
A `.card` is for self-contained material that is not running text: a diagram, a table, a chart, a summary, a decision.
Lists, rows and anything that repeats down the page use rules, not boxes.
Do not nest a card in a card.

**Buttons.**
Pill shaped.
One solid primary button per group, the rest outlined.

**Logos and images.**
A logo sits in a 48px white rounded tile with a thin border, so logos of different shapes look consistent.
The tile stays white in the dark theme, because logos are drawn for a white background.
Give every image an `alt` text.
No screenshots of client systems.
A screenshot of my own tool goes in `figure.fig.card` as an `img` inside a link to the full-size file, with a full `alt` text and a one-line `figcaption`.
Images live in `site/assets/img/<page>/`, and logos in `site/assets/img/logos/`.

## Diagrams

- Inline SVG inside `figure.fig.card`, with an `aria-label` on the SVG and a one-line `figcaption`.
- `viewBox="0 0 700 H"`. The diagram scales with the column and scrolls sideways on phones.
- Use the shared classes only: `.node`, `.node.hl` for the highlighted box, `.edge`, `.edge.dash`, `.el` for an arrow label, `.grp` and `.gl` for a group and its label.
- Plain boxes with grey outlines, the accent only for the one thing the diagram is about.
- No colours set inside the SVG. The arrowhead keeps a `fill` attribute as a fallback, and the stylesheet overrides it with `--edge`.

## Motion

- The process stepper on the home page is the one signature animation. Do not add a second.
- Sections fade in once as they enter the view. Opacity only, 0.7s, no movement. Content visible on load never fades.
- Hover feedback is small: a row tints and shifts 14px, an arrow slides 6px, a button lifts 1px.
- Everything is switched off under `prefers-reduced-motion`.
- Nothing may depend on an animation to be readable. Text is in the markup, and the script only chooses what to show.

## Responsive and print

- 900px: home sections collapse to one column, labels stop sticking, the menu becomes a button, the stepper becomes a vertical list.
- 640px: two-column grids become one, label and value pairs stack, tables and diagrams scroll sideways inside their own box.
- The page itself must never scroll sideways.
- Print hides the navigation, footer and buttons.
- The resume prints as two A4 pages that match the PDF download. After any change to it, print the PDF again and compare.

## Writing rules that affect layout

- No em dash. Use a plain dash or a full stop.
- No HTML comments in pages.
- Keep table cells and labels short. A label that wraps is a label that is too long.
- Use `.nb` or a non-breaking space to keep short compounds together, for example ".NET 10" or "full-stack".

## Adding a page

1. Copy the `<head>`, the navigation, the footer and the two script tags at the end of `<body>` from an existing page of the same type. The second tag is the GoatCounter visitor counter, and a page without it is not counted. A case study goes in `site/case-studies/`, so copy from another case study: its links to shared files start with `../`.
2. Use `article.doc` and open with `.back`, `.eyebrow`, `h1`, `.lead`, then `.meta`.
3. Build the body from the components above. Add CSS only when nothing fits, and add it to `style.css`, never inline.
4. Link the page from the home page, and add a "next" link from the neighbouring page.
5. Run `node tools/check-links.js site` and fix anything it reports.
6. Check it at 1280px and 375px wide, in both themes: no console errors, no sideways scroll, anchors clear the navigation, images load.

## Adding a component

1. Check the table above first. Most needs are already covered.
2. Build it from the tokens: no new colour, no new font, no new radius beyond 12 to 14px for panels and 999px for pills.
3. Decide whether it is a row (rules) or a box (card) using the rule above.
4. Give it a phone layout in the same change, and look at it in both themes.
5. Add it to the table in this file.
