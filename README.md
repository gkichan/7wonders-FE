# 7 Wonders statistics dashboard

A static dashboard built with browser-native JavaScript, HTML, and CSS. It has
no Node.js, package manager, framework, or build step. The sample values are in
`src/dashboard-data.js`.

## Run locally

Open `index.html` directly in a browser. The page makes no external requests.

## GitHub Pages

The workflow in `.github/workflows/deploy.yml` publishes the static files on
each push to `master`. In the repository's **Settings → Pages**, set the build
and deployment source to **GitHub Actions**.
