<div align="center">
  <img src="public/icon.svg" width="96" height="96" alt="Kurs logo">

  # Kurs

  **USD ⇄ RUB in one line.**

  Type `15 usd in rub`, press Enter, get the answer at today’s Central Bank of Russia rate.

  [English](README.md) · [Русский](docs/README.ru.md) · [Español](docs/README.es.md) · [한국어](docs/README.ko.md)

  [![Live demo](https://img.shields.io/badge/Live%20demo-d9911.github.io%2F3205-0f766e?style=for-the-badge)](https://d9911.github.io/3205/)
  [![CI](https://github.com/d9911/3205/actions/workflows/deploy.yml/badge.svg)](https://github.com/d9911/3205/actions/workflows/deploy.yml)
</div>

| Light | Dark |
| --- | --- |
| ![Converter, light theme](docs/screenshots/converter-light.png) | ![Converter, dark theme](docs/screenshots/converter-dark.png) |
| ![Rates, light theme](docs/screenshots/rates-light.png) | ![Rates, dark theme](docs/screenshots/rates-dark.png) |

## Features

- **Plain-language input.** `15 usd in rub`, `15,5 руб в usd`, `1 000 $`, `99.90 rub to usd`. A bare number counts as the foreign currency.
- **Today’s rate page.** `1 USD = 83.29 RUB`, the change since the previous day and the date of the Central Bank quote.
- **Base currency from the browser language**, as the original task asked: Russian browsers get rubles, everything else gets dollars.
- **Light and dark themes.** Follows the system on the first visit, remembers your choice, no flash on load.
- **English and Russian interface** with a switcher in the header.
- **Honest states.** Loading, an error with a retry button and a 404 page.
- **Installable PWA.** Add it to the home screen or dock; the app shell and the last loaded rate work offline.
- **Accessible.** Keyboard first, visible focus, a skip link, live region for results, AA contrast, works from 320 px.

## Stack

| Area | Choice |
| --- | --- |
| UI | React 19, TypeScript (strict), CSS Modules, Manrope |
| Data | Redux Toolkit with RTK Query (caching, loading and error states) |
| Routing | React Router, hash history for GitHub Pages |
| Build | Vite, vite-plugin-pwa (Workbox) |
| Quality | ESLint (flat config, FSD import boundaries), Prettier, Steiger |
| CI/CD | GitHub Actions: typecheck, lint, build, deploy to Pages |
| Rates | [cbr-xml-daily.ru](https://www.cbr-xml-daily.ru/), a JSON mirror of the Central Bank of Russia |

## Architecture

The code follows [Feature-Sliced Design](https://feature-sliced.design/). A layer imports only the layers below it, and other slices only through their `index.ts`. ESLint and Steiger enforce both rules.

```
src/
├── app/        providers, store, router, root layout, global styles
├── pages/      converter, rates, not-found
├── widgets/    app-header
├── features/   convert-currency, switch-theme, switch-locale
├── entities/   rate: RTK Query endpoint, conversion math, RateGate
└── shared/     api, config, i18n, lib (query parser, formatting), ui
```

## Quick start

Requires Node.js 24 or newer.

```bash
npm install
npm run dev
```

| Script | What it does |
| --- | --- |
| `npm run dev` | Dev server at http://localhost:5173 |
| `npm run build` | Typecheck and production build into `dist/` |
| `npm run preview` | Serve the production build |
| `npm run typecheck` | TypeScript only |
| `npm run lint` | ESLint and Steiger (FSD rules) |
| `npm run format` | Prettier and ESLint autofix |

## History

This started as a test assignment: two pages, a converter that understands `15 usd in rub` and a page with fresh rates, with the base currency taken from the browser language. Version 2 rewrote it from Create React App and plain Redux to Vite, TypeScript, Redux Toolkit and FSD, and fixed the bugs of the original: the missing text query, an error screen during loading, a crash on non-English and non-Russian browsers and amounts that were truncated instead of rounded.
