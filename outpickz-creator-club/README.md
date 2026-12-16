# OUTPICKZ Creator Club – Next.js + CSS

Responsive implementation of the supplied white-and-pink reference. Uses
the Next.js App Router, React JSX, CSS and Lucide icons. Local WebP assets are
cropped from the approved design mockup (not original high-resolution photography).

## Run locally

Use Node 20 or newer.

```sh
npm install
npm run dev
```

Open http://localhost:3000.

For a production build, run `npm run build` followed by `npm start`.

## Files
- `app/page.jsx` — navigation, hero, sections, footer, FAQ and application dialog.
- `app/globals.css` — all styling, breakpoints and theme variables.
- `app/layout.jsx` — root layout and metadata.
- `public/images/` — image assets extracted from the supplied mockup.

## Integration
1. Replace `public/images/logo.webp` with the official transparent OUTPICKZ
   logo, and swap the crops for original, high-resolution assets when available.
2. Copy `.env.example` to `.env.local`. Set the live store URL, application
   form URL, and social profile URLs. Restart the dev server.
3. Footer paths in `footerGroups` are suggested routes: replace them with the
   exact routes from your existing Outpickz website. Without a store or the
   existing routes, these links will not resolve in this standalone landing page.
4. Apply Now and Join the Creator Club use the configured application form URL,
   or open a front-end application dialog that prepares an email draft to the
   brand contact. There is no backend/database or automatic submission.
5. Social icons are non-interactive until their real URLs are configured.

The layout is an original implementation of the provided design, not a flattened
screenshot. All text, icons, links, sections, and buttons are editable JSX/CSS.
