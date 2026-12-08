# Mahjong Master

Mahjong Solitaire PWA with four variations, plays offline, saves progress in localStorage.

## Run locally

```bash
python -m http.server
```

Open http://localhost:8000

## Deploy to GitHub Pages

Push to a repo, then:

1. Settings > Pages > Deploy from branch `main` / root
2. Open the project URL

All paths are relative so the subpath works.

## Install on a phone

Chrome menu > Add to Home screen / Install app

## Offline

Service worker in `sw.js`; bump the CACHE version in `sw.js` when files change.

## Layout

- `js/` = ES modules
- `css/` = styles
- `assets/` = art
- `sw.js` = offline cache
