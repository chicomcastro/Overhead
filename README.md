# Overhead

<img src="https://media.giphy.com/media/gf6cdSoWFHU7h8WEh3/giphy.gif" width="400">  <img src="https://media.giphy.com/media/elJopZSmWUj3l5UWQM/giphy.gif" width="400">

<img src="https://media.giphy.com/media/QvdtfdGUijNjRjVJks/giphy.gif" width="400">  <img src="https://media.giphy.com/media/Md4kdHRfcWkaPgJbFv/giphy.gif" width="400">

Tower defense game — you are the Wizard. Defend your tower from waves of knights trying to rescue the princess. Build magical spheres along the path to stop them.

## Play

| Version | Where | What it is |
|---|---|---|
| **Overhead 3D** (2026) | [GitHub Pages](https://chicomcastro.github.io/Overhead/3d/) · [Claude artifact](https://claude.ai/artifact/EzNMANBtAWwFt1VX2b4cYP) | The 2017 game rebuilt for the browser, with its original models, a campaign and co-op. In Portuguese. |
| **Overhead 2D** (2026) | [GitHub Pages](https://chicomcastro.github.io/Overhead/) | Top-down remaster in a single JS file. Installable as a PWA and playable offline. |
| **Original** (2017) | [itch.io](https://chicomcastro.itch.io/overhead) | The Unity game that went to SBGames. |

Both browser versions run on desktop and mobile, with nothing to install.

## Overhead 3D

<img src="docs/imagens/3d-reino.jpg" width="400">  <img src="docs/imagens/3d-floresta.jpg" width="400">

<img src="docs/imagens/3d-vulcao.jpg" width="400">  <img src="docs/imagens/3d-oceano.jpg" width="400">

Towers charge while the wizard is away and explode when he lands on them. The whole game is about where to jump next.

- **Campaign:** 4 worlds, 24 stages and 4 bosses, on a map you walk through.
- **3 wizards:** Umbra, Boreal and Ígnea, each with a power and runes of their own.
- **Co-op for two:** on the same computer, with a split keyboard or gamepads. Online co-op is experimental, runs only inside Claude and still needs a backend for GitHub Pages.
- **The duel:** the wizards level up separately and, in the end, fight each other for the princess.

## Repository

| Folder | Contents |
|---|---|
| [`web/3d/`](web/3d/) | 3D version (three.js, no build step) |
| [`web/`](web/) | 2D version |
| [`tools/3d/`](tools/3d/) | Bots that play every stage, difficulty calibration, model conversion |
| [`e2e/`](e2e/) | Browser tests for the 2D version |
| [`docs/`](docs/) | [Decision records](docs/adrs/) and backlogs ([3D](docs/BACKLOG-3D.md), [2D](docs/BACKLOG.md)) |
| [`unity/`](unity/) | Original 2017 project |

To run locally: `cd web && python3 -m http.server`, then open `/` for the 2D version or `/3d/` for the 3D one. Every push to `master` that touches `web/` is published to GitHub Pages.

## About

Overhead was a National finalist at the Brazilian Games Symposium 2017 (SBGames) in Best Game, Best Student Game and Best Technology.

Originally developed for CIG 2017, the [ITA](http://www.ita.br/) internal game development competition, where it won first place. It was also the only student game selected in the Best Game category at SBGames 2017.

## Credits

Created by Francisco Castro, Carlos Matheus and Luiz Henrique. Music by Francisco Castro.
