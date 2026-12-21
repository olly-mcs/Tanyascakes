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
| Business details, nav, placeholder-tag switch | `src/_data/site.js` |
| Gallery photos (My Bakes page, home page "featured") | `src/_data/bakes.yml` + photos in `src/images/bakes/` |
| FAQs (FAQ page, with FAQ search data) | `src/_data/faqs.yml` |
| Reviews (Reviews page; the first also shows on the home page) | `src/_data/reviews.yml` |
| Local landing pages (`/wedding-cakes-<slug>/`) | `src/_data/areas.yml`, template `src/areas.njk` |
| Blog / Inspiration articles | `src/inspiration/*.md` (shared settings in `inspiration.11tydata.js`) |
| Page layout, meta tags | `src/_includes/layouts/base.njk` |
| Header, footer + closing CTA, cookie banner | `src/_includes/header.njk`, `footer.njk`, `cookie-banner.njk` |
| Search engine data (Bakery, Article, FAQPage) | `src/_includes/schema.njk` |
| Styles (type scale and colours at the top) | `src/css/site.css` |
| Menu, cookie banner, gallery filter and lightbox | `src/js/site.js` |
| Privacy policy, terms | `src/privacy-policy.md`, `src/terms.md` (layout `layouts/legal.njk`) |
| Redirects from old Wix URLs | `netlify.toml` |

## Photos

Images go through `@11ty/eleventy-img` at build time: every `<img>` is resized (480/960/1600px) and given WebP automatically.
- Don't put `width`/`height` on content images: the plugin reads them as the size to produce. It adds the right ones itself.
- Always give a `sizes` attribute.
- Add `eleventy:ignore` to skip processing (the logo uses it to keep its transparency).
- Originals in `src/images/` are kept at most 2000px on the long edge.

Photos marked "onethousandwords" in `bakes.yml` are by that photographer: keep the credit.

## Placeholder copy

This is a sample build. Lorem ipsum copy and the sample reviews carry a visible "Placeholder copy" tag
(`src/_includes/placeholder-tag.njk`). Find them with `grep -rn "placeholder" src`.
Before launch: replace them, delete `placeholder: true` from reviews and posts, then set `showPlaceholderTags: false` in `site.js`.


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
