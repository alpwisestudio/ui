---
"@alpwisestudio/ui": minor
---

Brand refresh, from the new studio site.

- **Light theme**: the page background is now Brina (`--brina`, #F2F6FC) instead of white, with matching lines and text. `surface-raised` stays white. `--primary-soft` and `--success` are adjusted to stay readable on it. Every app using the light theme will look different after this update. New utilities: `bg-brina`, `bg-brina-deep`, `border-brina-line`.
- **Fonts**: new `--font-display` token (and `font-display` utility) for headings and large numbers, plus an optional `--tracking-display`. Both default to what was there before, so products stay in Host Grotesk. `ProductLogo` uses the new `--font-logo` and no longer follows `--font-sans`.
- **Buttons**: on hover the colour rises from the bottom (`primary`, `outline`, `glass`) and the arrow leaves and comes back. `outline` fills with the text colour, `glass` with white.
- **Links**: navbar and footer links draw a line underneath on hover and focus.
- **Logo**: new `lockup="icon"`, the Snodo icon. `lockup="mark"` (the A alone) is deprecated. The icon and the wordmark are also available as SVG files, black and white, under `@alpwisestudio/ui/brand/*`.
- **`StickyNavbar`**: new navbar that narrows into a glass bar with the icon on scroll, with a full-screen mobile menu.
- **Footer**: the wordmark is solid white; side padding is 16px on phones.
