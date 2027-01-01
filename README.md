# Caption Editor – Free Demo

Browser-based caption/subtitle editor. Static HTML/CSS/JS, no backend, works on GitHub Pages. Everything runs locally in the browser; clips are never uploaded.

**[Buy the full version](https://tpt12.gumroad.com/l/subcap)** <!-- TODO: real Gumroad link (also set BUY_URL in app.js) -->

## Free vs paid

| | Free demo | Full version |
|---|---|---|
| Clip length | first 60 s | unlimited |
| Cues | up to 10 | unlimited |
| Live caption preview | yes, watermarked | no watermark |
| Load your own clip | yes | yes |
| Export | watermarked .txt only | **SRT and VTT**, clean |
| Caption styles / fonts | – | yes |

## Run locally

Open `index.html` in a browser (no build step). Or serve it: `python -m http.server` and visit http://localhost:8000.

## Deploy

Live on GitHub Pages: https://tpt-ai.github.io/subtitle-caption-editor/ . Deploys from `master` through `.github/workflows/pages.yml`. The paid source is not in this repo.

## Licence

Dual-licensed under MIT OR Apache-2.0. See [LICENSE](LICENSE), [LICENSE-MIT](LICENSE-MIT) and [LICENSE-APACHE](LICENSE-APACHE).

The paid full version is sold separately on Gumroad and is not covered by this licence.
