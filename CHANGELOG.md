# @alpwisestudio/ui

## 0.9.0

### Minor Changes

- 3431ff8: Brand refresh, from the new studio site.

  - **Light theme**: the page background is now Brina (`--brina`, #F2F6FC) instead of white, with matching lines and text. `surface-raised` stays white. `--primary-soft` and `--success` are adjusted to stay readable on it. Every app using the light theme will look different after this update. New utilities: `bg-brina`, `bg-brina-deep`, `border-brina-line`.
  - **Fonts**: new `--font-display` token (and `font-display` utility) for headings and large numbers, plus an optional `--tracking-display`. Both default to what was there before, so products stay in Host Grotesk. `ProductLogo` uses the new `--font-logo` and no longer follows `--font-sans`.
  - **Buttons**: on hover the colour rises from the bottom (`primary`, `outline`, `glass`) and the arrow leaves and comes back. `outline` fills with the text colour, `glass` with white.
  - **Links**: navbar and footer links draw a line underneath on hover and focus.
  - **Logo**: new `lockup="icon"`, the Snodo icon. `lockup="mark"` (the A alone) is deprecated. The icon and the wordmark are also available as SVG files, black and white, under `@alpwisestudio/ui/brand/*`.
  - **`StickyNavbar`**: new navbar that narrows into a glass bar with the icon on scroll, with a full-screen mobile menu.
  - **Footer**: the wordmark is solid white; side padding is 16px on phones.

## 0.8.1

### Patch Changes

- 04b36cb: Touch screens (`pointer: coarse`): buttons, icon buttons, selects, segmented controls and checkboxes are at least 44px, and field text is 16px so iOS Safari no longer zooms the page on focus. Nothing changes with a mouse.

## 0.8.0

### Minor Changes

- f3707cc: `AppShell` can collapse its sidebar to icons (`collapsible`, with `collapsed`, `defaultCollapsed` and `onCollapsedChange` so the app can remember the choice). From 1024px a panel button next to the logo narrows it to 60px with an animation: the logo and the labels fade, counts become a small badge on the icon, items get a tooltip and the account menu stays as the initials square. Add the `panel-left` icon, `Kbd` (a keyboard key for shortcut hints) and `Banner` (a full-width strip at the top of a page, `info`, `warning` or `danger`, with an optional action).

## 0.7.0

### Minor Changes

- e5a68a2: Add `NavMenu`, a navbar item that also opens on mouse hover (a small chevron shows there is a menu and turns when open; a line draws under the open item) that opens a dropdown of links grouped in sections, each with a short description. `Navbar` renders it for any item with `dropdown` (`NavItem.dropdown`). The button has `aria-expanded`, Esc closes and returns focus, a click outside or on a link closes, arrow keys move between links. The panel is glass (translucent night, blur, light edge) like the compact navbar, and opens with a reveal and staggered items.

### Patch Changes

- e5a68a2: Button `arrow`: uses the `arrow-right` icon instead of a text glyph, centred on the label.
- e5a68a2: Services: the arrow in each linked row is the `arrow-right` icon instead of a text glyph, so it sits exactly in the centre of its square (the glyph sat a little low).

## 0.6.1

### Patch Changes

- ba3e2db: The "Obbligatorio" marker on Field labels uses the muted text color, so it stays readable on glass over photos.

## 0.6.0

### Minor Changes

- 385e610: Add `Select`, a dropdown drawn by the design system (WAI-ARIA select-only combobox) with `field` and `filter` variants, option counts, hints and disabled options, and `Segmented`, a radio group for two or three mutually exclusive choices. Add the `chevron-down` icon.

## 0.5.0

### Minor Changes

- 0b58d3f: Add `SidebarAccountMenu`, `SidebarAccountItem`, `SidebarAccountSeparator`, and `ThemeToggle` `variant="subtle"` for a compact popover account menu at the bottom of the app sidebar.

### Patch Changes

- c25f0fe: SidebarAccountMenu: il menu segue il bottone nel DOM (ordine di Tab corretto), `role="group"` al posto di `dialog`, angoli vivi, nome a 13px, hover e stato aperto visibili anche in Chiaro.

## 0.4.0

### Minor Changes

- 2a2689a: Bagliore dell'orizzonte: token `--horizon-glow`, classe `.al-glow` e utility `bg-horizon-glow`, per il pannello di accesso dei prodotti (Alpwise book, staff). `.al-glow` sfuma ai lati, così accanto al form la luce non è tagliata netta.
- 2a2689a: Sidebar delle app Alpwise, quella di Alpwise book e staff: `AppShell` (sidebar fissa da 1024px, cassetto su mobile con Esc, velo e blocco dello scorrimento), `SidebarGroup`, `SidebarNav` (icona, numero, "Presto", `linkAs` per next/link), `SidebarAccount`, `SidebarTools`, `initials` e `ProductLogo` (lettering "Alpwise" con BOOK o STAFF accanto).
- 2a2689a: Loghi dei prodotti con le proporzioni del vecchio logo di staff: in `ProductLogo` e nel wordmark completo (`<Logo />`, footer) il nome (BOOK, STAFF, QUOTA, STUDIO) è Host Grotesk 500 alto 30/84 del lettering, spaziatura .12em, distanza 24/84, sulla linea di base del lettering. Il lettering "Alpwise" non cambia.
- 2a2689a: `ThemeToggle`: scelta Scuro / Chiaro delle app, con la chiave di localStorage dell'app. Intestazioni delle tabelle in `text-muted` nel tema Chiaro (contrasto AA).

## 0.3.0

### Minor Changes

- b745248: Consulting direction from the "Alpwise · consulenza, tema scuro" canvas.

  - New `--night` (#06080B) as the dark background (`--bg`), the footer and the start of `--horizon`.
  - One font: Host Grotesk. DM Mono is removed (font files and `@font-face`); `--font-mono` is now an alias of `--font-sans`. Numbers, times and dates use `tabular-nums`.
  - Labels in Host Grotesk 500, sentence case, no trailing slash: new `Kicker` component and `.al-kicker` class. `Mono` and `.al-mono` stay as deprecated aliases with the new style. Tags, table headers, specs, errors and trees follow (no more `└─`).
  - Photos and glass: `Photo` (`.al-photo`, full-width photo with night scrim and 12-column grid), `Glass` (`.al-glass`, panel that turns fields and labels light and translucent), `Button variant="glass"` (`.al-btn-glass`). Tokens `--photo-scrim`, `--photo-scrim-soft`, `--glass*`.
  - `Hero` takes `image` and `kicker`: with a photo the secondary button is glass. `Navbar clear` uses a glass call to action.
  - `Head`: label on top, big title on the left, lead on the right. `Services`: big numbered rows with an optional `href` and arrow. `Accordion` is now a client component: one item open at a time, the panel slides open and the answer fades in, buttons with `aria-expanded` and closed panels `inert` (`size="lg"`: numbered FAQ with a + that turns into −; new `headingLevel` prop). Service rows with a link get a hover state: other rows dim, the title slides, a primary line draws under the row and the arrow becomes a filled button. `Footer`: `kicker`, `tagline`, `cta`, link columns, legal row and a faint wordmark. `CaseStudy` link is an outline button.
  - Tailwind: `night`, `glass*` colors, `text-kicker`, `bg-photo-scrim`, `backdrop-blur-glass`.

## 0.2.0

### Minor Changes

- d3d2043: Change `--horizon` to a night gradient that ends in brand blue (`sky-700`) instead of white. The light band at the bottom is gone, so white text and labels pass contrast at any height (≥ 5.8:1); black labels on the bottom of the horizon should become white.

## 0.1.2

### Patch Changes

- Publish on npmjs.com as a public package instead of GitHub Packages: no token or `.npmrc` needed to install. Proprietary `LICENSE`, OFL license texts for Host Grotesk and DM Mono in `fonts/`.

## 0.1.1

### Patch Changes

- 60e8c14: Type `darkMode` and `fontSize` in the Tailwind preset as tuples so the preset satisfies `Config` from `tailwindcss`.
