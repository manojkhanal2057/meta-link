# MetaLink ISP — Frontend audit (9 Dec 2026)

## Audit result: FRONTEND DESIGN REVIEW BUILD CANDIDATE — NOT LIVE PRODUCTION READY

Based on the supplied source ZIP, not a deployed website. No live backend has been connected.

### Changes implemented
- Original assets: self-hosted SVG illustrations for home hero, Wi-Fi, business, six news/blog/offer items, and shared internal detail page banners. No external image fetch required for these sections.
- All major routes retain React Router layout and existing content. Shared interior detail banner background and compact heading scale.
- Standardized shared section heading to responsive 27 / 32 / 36 px and core hero to 30–40px.
- Contact inquiry dropdown now supports Billing Inquiry and Customer Account; query values sync when navigating on the same page.
- Apache SPA fallback .htaccess included in public assets.
- Logo/navbar kept unchanged.

### Outstanding blockers BEFORE public ISP launch
1. No real billing or customer login, no contact inquiry storage/delivery and no job application backend.
2. Plan pricing, services, job listings, news, reviews/testimonials and published claims are illustrative and MUST be reviewed/approved by the company.
3. Legal terms/privacy/FUP/refund content are placeholders, require legal review.
4. Verify company legal name, address, approved service locations, support channels and working hours.
5. Replace SVG conceptual illustrations with appropriately licensed local photos where authentic business/product imagery is available.
6. Recheck on actual mobile/tablet/desktop browser, keyboard and screen-reader; inspect link navigation and upload/form flows.
7. Verify SEO/meta, OG images, Google indexing and analytics only after brand/domain is confirmed.
8. Build with npm ci && npm run build; deploy *dist/* to cPanel public_html and test deep links and SSL.

### Nepal ISP website pattern comparison
- WorldLink: residential plan compare/buy, help and FAQs, package term details.
- Vianet: consumer/business products, coverage/service-center information, support pages.
- DishHome: packages, home internet/TV and FAQ.
MetaLink matches the information architecture (home + plans + business + help + coverage + company); does not yet match transactional operations or verified commercial material.

### Source references
https://worldlink.com.np/
https://www.vianet.com.np/
https://dishhome.com.np/
