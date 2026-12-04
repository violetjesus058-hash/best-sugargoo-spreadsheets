# Best Sugargoo Spreadsheets

An independent, English-language everyday wardrobe discovery guide for men and women. Graphite, warm stone and muted-denim editorial design, useful collection routes, a category/budget/season link builder, a browser-only manual budget planner, four long-form shopping guides, and a Discord community entrance. Not a store or an official Sugargoo website.

## Develop and build

Use Node.js 22 and pnpm 10.15.1.

```bash
corepack enable
corepack prepare pnpm@10.15.1 --activate
pnpm install --frozen-lockfile
pnpm run dev --host 0.0.0.0 --port 3000
pnpm run build
pnpm run check
```

VitePress generates complete static HTML into `.vitepress/dist`. There is no server, database, account flow, payment flow or backend required. Fonts and page images are self-hosted in `public/`.

## Cloudflare Pages

Connect this public repository, choose the `main` production branch, set the build command to `pnpm run build` and the output directory to `.vitepress/dist`. Use Node.js 22 and pnpm 10.15.1 in the build environment. The included lockfile must be kept in sync with `package.json`.

The intended canonical origin is `https://best-sugargoo-spreadsheets.com`, based on the site-owner domain convention. Configure that domain in your hosting account before public indexing. If deploying under another permanent origin, update the domain in `.vitepress/theme/site-data.js` and `public/robots.txt`, then rebuild. Canonicals and sitemap entries use clean paths without a trailing slash except `/`. Connecting or publishing a Cloudflare project is not performed by this repository.

## Content and interaction

Routes: `/`, `/capsule-wardrobe`, `/size-and-fit`, `/shipping-budget`, `/guide`, `/about`, `/privacy-policy`. `public/manus-routes.json` mirrors the public route list. Unknown routes use the generated `404.html`, which contains `noindex` metadata. Configure the host to preserve actual 404 responses.

`Finder.vue` builds a real catalog URL with supported category, item budget and season filters. `BudgetPlanner.vue` adds four manual USD entries, rejects missing/negative/non-finite/out-of-range values, and clearly labels the figures as an example rather than a live quote. Neither tool sends its entries to a backend or persists them. Native details elements provide accessible FAQ and mobile navigation. No product search or QC verifier is simulated.

Every ProductSite link uses `view=styles`, `platform=sugargoo`, `utm_source=best_sugargoo_spreadsheets`, `utm_medium=referral` and section campaigns, plus `target="_blank" rel="nofollow sponsored noopener noreferrer"`. Platform selection changes buying links, not the catalog inventory. Prices, stock, restrictions, photos and policies can change.

`SiteFooter.vue` is shared across every route. The near-black directory footer contains a site introduction and catalog CTA, supported category navigation, Browse and Help groups, a six-column brand index on wide screens, two-column independence/referral/external-content disclosures, and copyright/legal links. Mobile stacks the large groups and uses two columns for brands. Footer campaigns are `footer_cta`, `footer_category`, `footer_browse` and `footer_brand`. No agent signup destination or coupon is invented.

## Editorial and assets

Catalog images are labeled as category illustrations, not QC evidence, purchase endorsements or direct links to pictured items. Source records are in `scripts/asset-sources.json`. The neutral everyday wardrobe concept and geometric catalog-card symbol are original generated illustrations. Categories are shared browsing routes, not gender filters: users must check each listing's cut and measurements. Manrope is self-hosted under its bundled SIL Open Font License. Brand names in navigation and marks visible in catalog photos belong to their respective owners and imply no affiliation or authenticity.

The source includes no custom analytics tag, advertising pixel, unsupported coupon amount, fabricated inventory count, daily-update promise or guaranteed shipping/return claim. Hosting-platform analytics can be configured separately. The share-image design is deferred; Open Graph currently uses the site icon as a minimal fallback.

`pnpm run check` audits built static metadata, schema, internal and outbound links, resources and direct interaction logic without a browser. GitHub Actions builds and runs these checks on pushes and pull requests.
