# Marketplace screenshots & thumbnail

Preview images shown on the theme's marketplace listing. These are **not** shipped
to the storefront — they are packaged into `theme.zip` under `screenshots/` and read
by the review/listing UI.

Declare them in `theme.config.json`:

```json
"thumbnail": "./screenshots/thumbnail.png",
"screenshots": {
  "desktop": "./screenshots/desktop.png",
  "tablet":  "./screenshots/tablet.png",
  "mobile":  "./screenshots/mobile.png",
  "dark":    "./screenshots/dark-mode.png"
}
```

Drop the matching files in this folder. `npm run validate` warns for any declared
image that is missing.

## Recommended files & sizes

| File             | Purpose                       | Recommended size |
| ---------------- | ----------------------------- | ---------------- |
| `thumbnail.png`  | Gallery card (square)         | 800 × 800        |
| `desktop.png`    | Full homepage, desktop        | 1600 × 1000      |
| `tablet.png`     | Homepage, tablet              | 1024 × 1366      |
| `mobile.png`     | Homepage, mobile              | 750 × 1334       |
| `dark-mode.png`  | Dark scheme (if `darkMode`)   | 1600 × 1000      |

Formats: `.png`, `.jpg`, `.webp`. Keep the whole package under 50 MB — compress
large screenshots.
