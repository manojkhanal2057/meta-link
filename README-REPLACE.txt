# MetaLink — Inner page banner patch

## Replace just these files in your existing React + Tailwind project
- `src/pages/InnerPages.jsx` (replace)
- `src/styles.css` (replace, if unchanged since the earlier supplied hero-slider project)
- Copy `public/images/banners/` into your project's `public/images/banners/` (new files)

Changes: 6 independent banners for Plans, Business, Services, About, Support, Contact. The page content, forms, routes, and hero slider are untouched.

Current photos load from `images.unsplash.com` and need an internet connection. Included `.svg` graphics are offline fallbacks. Replace the `photo` values in `pageBanners` with your own licensed `/images/banners/name.jpg` paths when real imagery is approved.

If you have since edited `src/styles.css`, **do not overwrite it**. Add the Phase 4 CSS block from the bottom of this package's stylesheet to your current CSS instead.

Run: `npm run dev` or `npm run build` in your project root.
