# Design rules

These are the rules the site is built on.
Follow them when adding a page, a section or a component, so new work blends in with what is already there.
The whole design lives in two files: `style.css` and `site.js`.

## Principles

- Clarity first. A reader should understand what is being shown without decoding the layout.
- Structure comes from rules (thin lines), white space and type. Boxes are the exception.
- One accent colour, used sparingly: labels, links, numbers and the active state.
- Motion is rare. One signature animation on the home page, a soft fade on scroll, and small hover feedback.
- Plain HTML, CSS and JavaScript. No framework, no build step, no extra dependency without a clear reason.
- Every page must read correctly without JavaScript, on a phone, and with reduced motion turned on.

## Tokens

All colours and fonts are CSS variables at the top of `style.css`.
Never hard-code a colour or a font in a page.

| Token | Value | Use |
| --- | --- | --- |
| `--bg` | `#fbfbfd` | Page background |
| `--surface` | `#fff` | Cards and the navigation pill |
| `--ink` | `#0e1525` | Headings, strong text, dark buttons |
| `--body` | `#414a5c` | Running text |
| `--mute` | `#6b7588` | Secondary text, small labels |
| `--line` | `#e4e7ec` | Rules and borders |
| `--line2` | `#cfd4de` | Stronger borders, diagram outlines |
| `--acc` | `#3b4fd8` | The accent |
| `--acc-soft` | `#eceefc` | Accent background: active menu item, highlighted diagram node |
| `--tint` | `#f4f5fb` | Quiet panels, tag pills, row hover |

The only colours outside this table are the three verdict badges (red, green, amber) in the hypothesis tables.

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
Used by every case study and the resume.
Sections are separated by a rule, and each one opens with `.sh`: a mono eyebrow and a serif heading.

Both page types share the same navigation pill, the same footer and the same script.

## Navigation

- One fixed pill at the top of every page. It shrinks slightly and gains a shadow after scrolling.
- The menu lists the home page sections. On article pages the same links point to `index.html#section`.
- The menu item for the section in view is marked. A home section without its own menu item names its parent with `data-nav`.
- Below 900px the menu becomes a "Menu" button that opens a dropdown. Resume moves into the dropdown.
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
| Scope and limits | `.limits` |
| Technologies | `ul.tags` |
| A link that moves on | `.go` |

**When to use a box.**
A `.card` is for self-contained material that is not running text: a diagram, a table, a chart, a summary, a decision.
Lists, rows and anything that repeats down the page use rules, not boxes.
Do not nest a card in a card.

**Buttons.**
Pill shaped.
One dark primary button per group, the rest outlined.

**Logos and images.**
A logo sits in a 48px white rounded tile with a thin border, so logos of different shapes look consistent.
Give every image an `alt` text.
No screenshots of client systems.

## Diagrams

- Inline SVG inside `figure.fig.card`, with an `aria-label` on the SVG and a one-line `figcaption`.
- `viewBox="0 0 700 H"`. The diagram scales with the column and scrolls sideways on phones.
- Use the shared classes only: `.node`, `.node.hl` for the highlighted box, `.edge`, `.edge.dash`, `.el` for an arrow label, `.grp` and `.gl` for a group and its label.
- White boxes, grey outlines, the accent only for the one thing the diagram is about.
- No colours set inside the SVG, except the arrowhead fill `#64748b`.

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
- Print hides the navigation, footer and buttons. The resume page is the PDF resume, so check it in print preview after any change to it.

## Writing rules that affect layout

- No em dash. Use a plain dash or a full stop.
- No HTML comments in pages.
- Keep table cells and labels short. A label that wraps is a label that is too long.
- Use `.nb` or a non-breaking space to keep short compounds together, for example ".NET 10" or "full-stack".

## Adding a page

1. Copy the `<head>`, the navigation, the footer and the script tag from an existing page of the same type.
2. Use `article.doc` and open with `.back`, `.eyebrow`, `h1`, `.lead`, then `.meta`.
3. Build the body from the components above. Add CSS only when nothing fits, and add it to `style.css`, never inline.
4. Link the page from the home page, and add a "next" link from the neighbouring page.
5. Check it at 1280px and 375px wide: no console errors, no sideways scroll, anchors clear the navigation, images load.

## Adding a component

1. Check the table above first. Most needs are already covered.
2. Build it from the tokens: no new colour, no new font, no new radius beyond 12 to 14px for panels and 999px for pills.
3. Decide whether it is a row (rules) or a box (card) using the rule above.
4. Give it a phone layout in the same change.
5. Add it to the table in this file.
