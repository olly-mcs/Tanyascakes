# Tanya's Patisserie website: notes for Claude

Bespoke wedding cake maker in Blandford, Dorset (Tanya). Moving from Wix to Netlify. A Studio DT1 build (Starter plan).
Brand words: vintage, inclusive, bespoke. Colours come from the logo: plum `#612080` and gold `#e3ad1c`, on cream and blush.
Fonts: Fraunces (light, headings) + Nunito Sans (body), self-hosted in `src/fonts/`. Chosen to differ from studiodt1.co.uk (Cormorant Garamond + Jost + Allison): don't use those here.

Built with [Eleventy](https://www.11ty.dev/). Netlify runs `npm run build` and publishes `_site/` (see `netlify.toml`).

```bash
npm install
npm start        # http://localhost:8080
npm run build
```

## Where things live

| What | File |
| --- | --- |
| Business details, nav, closing band, footer text, switches | `src/_data/site.yml` |
| Page copy and photos (Home, About, page headings, contact form choices, shared town-page text) | `src/_data/pages/*.yml` (each page names its file with `pageKey`, which also sets its Google title and description) |
| Gallery photos (My Bakes page, home page "featured") | `src/_data/bakes.yml` + photos in `src/images/bakes/` |
| FAQs (FAQ page, with FAQ search data) | `src/_data/faqs.yml` |
| Reviews (Reviews page; the first also shows on the home page) | `src/_data/reviews.yml` |
| What I bake landing pages (wedding cakes, dessert tables, cupcakes & treats, celebration cakes, postal treat boxes, allergen-friendly bakes) | `src/_data/services.yml`, template `src/services.njk`. Their FAQs are drafts for Tanya to confirm. They also feed the home page slider and the footer's "What I bake" column |
| Local landing pages (`/wedding-cakes-<slug>/`) | `src/_data/areas.yml`, template `src/areas.njk` |
| Blog posts (`/blog/<file>/`; old `/inspiration/` links redirect) | `src/blog/*.md` (shared settings in `blog.11tydata.js`) |
| Page layout, meta tags | `src/_includes/layouts/base.njk` |
| Header, footer + closing CTA, cookie banner | `src/_includes/header.njk`, `footer.njk`, `cookie-banner.njk` |
| Search engine data (Bakery, Article, FAQPage) | `src/_includes/schema.njk` |
| Styles (type scale and colours at the top) | `src/css/site.css` |
| Menu, cookie banner, gallery filter and lightbox | `src/js/site.js` |
| Privacy policy, terms | `src/privacy-policy.md`, `src/terms.md` (layout `layouts/legal.njk`) |
| Redirects from old Wix URLs | `netlify.toml` |

## Pages CMS

Tanya edits the site in [Pages CMS](https://app.pagescms.org), configured in `.pages.yml`. Each save is a commit to `main`, and Netlify republishes.
- Copy lives in YAML data files, not in templates. When you add text to a template, put it in the matching data file and add a field to `.pages.yml`.
  Keep every key in the data files described in `.pages.yml` (the config also has `content.merge: true`, so undescribed keys survive a save, but they can't be edited).
- Titles use the `inline` filter (a line break stays a line break). Headings are plain text: no italic accent words (Tanya's preference). Longer text uses the `md` filter (Markdown paragraphs and links).
- On town pages, `{town}` in the shared text (`pages/towns.yml`) and in each town's `localText` becomes the town's name (`town` filter).
- Image fields hold full paths such as `/images/bakes/x.jpg`, which is what the CMS writes. Uploads go into `src/images/` (photos default to `src/images/bakes/`) at any size.
- Saving a list file in the CMS rewrites it, so YAML comments in data files may be lost. Put guidance in field `description`s in `.pages.yml` instead.

## Photos

Photos are plain rectangles. No arch, oval or other masks: the only shaped photos are the tilted three-tier cake stack on town pages.
The home hero is a full-width photo (`src/images/hero/`, built at 960/1600/2400px via `eleventy:widths`) with the title over it.

## Illustrations

Hand-drawn baking illustrations in plum line art live in `src/images/illustrations/` (transparent PNGs, `eleventy:ignore`).
Include them with `{% set illo = "scales" %}{% set illoClass = "illo--head" %}{% include "illo.njk" %}`. Use one per page or section, beside photos rather than on top of them.
`rolling-pin-filled.png` has a cream fill so it can cross the candy-stripe closing band. Tanya didn't want the measuring cups, so they aren't included.
Current uses: whisk (home welcome), rolling pin (closing band), stand mixer (About), piping bag (My Bakes, Wedding cakes), sieve (Dessert tables), cupcake case (Cupcakes & treats), scales (FAQs), star cutter (Blog), heart cutter (Reviews, Thank you), flour (Contact), egg (404).

The home page passes `journalStrip: true`, which shows the latest three posts under the closing band (in `footer.njk`).


Images go through `@11ty/eleventy-img` at build time: every `<img>` is resized (480/960/1600px) and given WebP automatically.
- Don't put `width`/`height` on content images: the plugin reads them as the size to produce. It adds the right ones itself.
- Always give a `sizes` attribute.
- Add `eleventy:ignore` to skip processing (the logo uses it to keep its transparency).
- Originals in `src/images/` are kept at most 2000px on the long edge.

Photos marked "onethousandwords" in `bakes.yml` are by that photographer: keep the credit.

## Placeholder copy

This is a sample build. Lorem ipsum copy and the sample reviews carry a visible "Placeholder copy" tag
(`src/_includes/placeholder-tag.njk`). Find them with `grep -rn "placeholder" src`.
Before launch: replace them, delete `placeholder: true` from reviews and posts, then set `showPlaceholderTags: false` in `site.yml`.


The legal pages are drafts with [square-bracket] gaps for Tanya to fill in, plus a "Draft for review" note to remove.

## Contact form

Netlify Forms, form name `enquiry`, with a honeypot field. It redirects to `/thank-you/`. Turn on email notifications in Netlify under Forms.

## Cookies

The site sets no tracking cookies. The banner stores the visitor's choice in localStorage (`tp-cookie-consent`).
Any analytics must load only inside `loadOptionalScripts()` in `src/js/site.js`, and be listed in the privacy policy.

## Rules for changes

- Use the type scale variables (`--fs-*`) and colour variables in `site.css` instead of new values.
- Reuse the existing blocks (`page-head`, `split`, `promises`, `cards`, `mosaic`, `prose`, `callout`, `faq`).
- Target searches: "wedding cake Dorset", "buttercream cakes Dorset", "baker Dorset". Keep titles and descriptions specific.
- Run `npm run build` before committing, and make sure it passes.

## Logo and icing drip

- `site.logoStyle` (Site settings in Pages CMS): `single` uses `images/logo-plum.png` in the header and `images/logo-white.png` in the footer; `colour` uses the original `images/logo.png`.
- `site.icingDrip` turns on the wavy edge under the header: the cream menu colour flows down in a few big, flat waves edged with lilac (`images/icing-drip.svg`, made by `python3 scripts/icing-drip.py > src/images/icing-drip.svg`; the wave points, edge thickness and colours are at the top of the script).
- On scroll the header slides away and returns as a centred pill (`is-pill`, set in `src/js/site.js`; styles under "Header on scroll" in `site.css`). The icing drip only shows on the full header at the top of the page.
- The FAQs scales are animated (`src/_includes/illo-scales.njk`): three layers in `src/images/illustrations/scales/` (body, needle, bowl). Hover, or tap on phones, presses the bowl and swings the needle.
- The About page stand mixer shakes its bowl on hover or tap (`src/_includes/illo-mixer.njk`, layers in `src/images/illustrations/mixer/`).
- `site.clientPreview: true` switches off every link on the home page (for sending the client a single-page preview). Set it to `false` to go live. Placeholder tags are hidden with `showPlaceholderTags: false`.
