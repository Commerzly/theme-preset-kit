# Bundled static assets

Images shipped **inside** the theme and rendered by the storefront: hero/marketing
banners, section artwork, illustrations, icons, default placeholders — anything the
theme's own components draw.

This folder is copied verbatim into the built theme (`dist/theme/assets/`) and ships
in `theme.zip`. Reference the files from components via the `@assets` webpack alias:

```tsx
import homeHero from "@assets/banners/home-hero.jpg";
// or a relative import
import homeHero from "./assets/banners/home-hero.jpg";
```

## Optional manifest (`theme.config.json`)

List reusable banners/images so the platform (and merchants) can discover and swap
them. `src` is relative to the theme root and **must** live under `assets/`:

```json
"assets": {
  "banners": [
    { "key": "home-hero", "src": "assets/banners/home-hero.jpg", "label": "Homepage hero", "alt": "Season sale" }
  ],
  "images": [
    { "key": "about-team", "src": "assets/images/about-team.jpg", "label": "About page team photo" }
  ]
}
```

Rules enforced by `npm run validate`:

- each entry needs `key`, `src`, `label` (`alt` optional)
- `key` unique across banners + images
- `src` under `assets/`, no `..`, and the file must exist here
- image extensions only (`.png/.jpg/.jpeg/.webp/.gif/.svg`)

The manifest is optional — files imported directly by components work without being
listed. Suggested layout: `assets/banners/` for marketing banners, `assets/images/`
for everything else.
