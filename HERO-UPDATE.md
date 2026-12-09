# MetaLink homepage hero update

Changed files:
- `src/pages/Home.jsx`: replaced only the original dark hero block with `<HeroSlider />`; all other homepage sections preserved.
- `src/components/HeroSlider.jsx`: NEW, responsive image carousel with 3 slides, arrows, dots, swipe, pause on hover and focus, reduced motion support.
- `src/styles.css`: added slider transition styles to the end.

Images currently load from Unsplash at runtime. For a stable production launch, obtain licensed company-specific photos, store them under `public/images/hero/`, and replace the three URLs in `HeroSlider.jsx` with `/images/hero/your-file.webp`.

Run `npm install`, `npm run dev`, and `npm run build` locally to validate.
