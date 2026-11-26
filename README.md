# Ringwise website

A Next.js static site (`out/`) in the app's dark theme: black canvas, #FF4A1F accent, Barlow Condensed italic headings and Inter for body text.

- `npm run dev` runs it on :3400.
- `npm run build` writes plain HTML to `out/`, which you can host on Vercel, Netlify or Cloudflare Pages.
- **Domain:** set `NEXT_PUBLIC_SITE_URL`. It defaults to https://ringwiseai.com, which is NOT bought yet; ringwise.com and ringwise.app belong to someone else. The domain drives canonicals, the sitemap, robots and llms.txt.
- **Facts:** all live in `lib/site.ts`, feature pages and Learn guides in `lib/content.ts`. Pages, JSON-LD and llms.txt read from these, so update the facts there.
- **Privacy/Terms:** copies of the app's `Ringwise/App/Resources/Legal/*.md` in `content/legal/`. Run `npm run legal` after editing them in the app.
- **SEO/AI:**
  - each page has a title, meta description, canonical and Open Graph image.
  - JSON-LD covers MobileApplication, Organization, FAQPage, HowTo, Article and BreadcrumbList.
  - `sitemap.xml` and `robots.txt` let every crawler in.
  - `/llms.txt` and `/llms-full.txt` give AI assistants a plain-text summary.
