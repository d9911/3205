<div align="center">
  <img src="public/icon.svg" width="104" height="104" alt="Kurs logo">

# Kurs

**USD ⇄ RUB in one line.**

Type `15 usd in rub`, press Enter and get the answer at today’s Central Bank of Russia rate.

[English](README.md) · [Русский](docs/README.ru.md) · [Español](docs/README.es.md) · [한국어](docs/README.ko.md)

[![Live demo](https://img.shields.io/badge/Live%20demo-d9911.github.io%2F3205-0f766e?style=for-the-badge)](https://d9911.github.io/3205/)
[![CI](https://github.com/d9911/3205/actions/workflows/deploy.yml/badge.svg)](https://github.com/d9911/3205/actions/workflows/deploy.yml)
[![MIT](https://img.shields.io/badge/License-MIT-c9513e)](LICENSE)

![React](https://img.shields.io/badge/React%2019-149ECA?logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)
![Redux Toolkit](https://img.shields.io/badge/RTK%20Query-764ABC?logo=redux&logoColor=white)
![React Router](https://img.shields.io/badge/React%20Router-CA4245?logo=reactrouter&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-646CFF?logo=vite&logoColor=white)
![PWA](https://img.shields.io/badge/PWA-5A0FC8?logo=pwa&logoColor=white)
![Vitest](https://img.shields.io/badge/Vitest-6E9F18?logo=vitest&logoColor=white)
![FSD](https://img.shields.io/badge/Feature--Sliced%20Design-6C5CE7)

</div>

![Kurs converter in the desktop browser, dark theme](docs/screenshots/converter-dark.png)

<p align="center">
  <img src="docs/screenshots/phone-ru-light.png" width="240" alt="Converter in Russian, light theme, on a phone">
  <img src="docs/screenshots/phone-en-dark.png" width="240" alt="Today’s rate in English, dark theme, on a phone">
</p>

## Features

- **Plain-language input.** `15 usd in rub`, `15,5 руб в usd`, `1 000 $`, `rub usd 100`. A bare number counts as the foreign currency.
- **Shareable results.** The query lives in the URL (`#/?q=15+usd+in+rub`), so you can send a link and the Back button works. A Copy button puts the result on the clipboard.
- **Today’s rate page.** The dollar rate, the change since the previous day and the date of the Central Bank quote.
- **Base currency from the browser language**, as the original task asked: Russian browsers get rubles, everything else gets dollars.
- **Light and dark themes.** Follows the system on the first visit, remembers your choice, no flash on load.
- **English and Russian interface** with a switcher in the header.
- **Clear states.** Loading, an error with a retry button, a 404 page and an error screen instead of a blank page if something crashes. The rate refetches when you come back to the tab.
- **Installable PWA.** Add it to the home screen or dock; the app shell and the last loaded rate work offline.
- **Accessible.** Keyboard first, visible focus, a skip link, live region for results, AA contrast, works from 320 px.

<p align="center">
  <img src="docs/screenshots/converter-light.png" width="49%" alt="Converter in Russian, light theme">
  <img src="docs/screenshots/rates-light.png" width="49%" alt="Today’s rate in Russian, light theme">
</p>

## Stack

| Area    | Choice                                                                                         |
| ------- | ---------------------------------------------------------------------------------------------- |
| UI      | React 19, TypeScript (strict), CSS Modules, Manrope                                            |
| Data    | Redux Toolkit with RTK Query (caching, loading and error states)                               |
| Routing | React Router, hash history for GitHub Pages                                                    |
| Build   | Vite, vite-plugin-pwa (Workbox)                                                                |
| Quality | ESLint (flat config, FSD import boundaries), Prettier, Steiger, Vitest                         |
| CI/CD   | GitHub Actions: typecheck, lint, test, build, deploy to Pages                                  |
| Rates   | [cbr-xml-daily.ru](https://www.cbr-xml-daily.ru/), a JSON mirror of the Central Bank of Russia |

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

### Why it is built this way

- **RTK Query** gives caching, loading and error states, a request timeout and refetch on focus without hand-written reducers.
- **Hash routing.** GitHub Pages has no server fallback, so `/rates` opened directly would be a 404. With `#/rates` every link works.
- **No i18n library.** Two languages and forty strings fit in one typed file; a missing key is a type error.
- **Feature profiles.** `VITE_FEATURE_PROFILE=production|development` (default `production`) picks a column in `src/shared/config/features.ts`. Turning a feature off hides it and keeps the code. Vite inlines the value, so a change needs a rebuild.

## Quick start

Requires Node.js 24 or newer.

```bash
npm install
npm run dev
```

| Script              | What it does                                |
| ------------------- | ------------------------------------------- |
| `npm run dev`       | Dev server at http://localhost:5173         |
| `npm run build`     | Typecheck and production build into `dist/` |
| `npm run preview`   | Serve the production build                  |
| `npm run typecheck` | TypeScript only                             |
| `npm run lint`      | ESLint and Steiger (FSD rules)              |
| `npm test`          | Vitest, runs once                           |
| `npm run format`    | Prettier and ESLint autofix                 |

## History

This started as a test assignment: two pages, a converter that understands `15 usd in rub` and a page with fresh rates, with the base currency taken from the browser language. Version 2 rewrote it from Create React App and plain Redux to Vite, TypeScript, Redux Toolkit and FSD, and fixed the bugs of the original: the missing text query, an error screen during loading, a crash on non-English and non-Russian browsers and amounts that were truncated instead of rounded.

## License

[![MIT](https://img.shields.io/badge/License-MIT-c9513e)](LICENSE)

[MIT](LICENSE) · Copyright © 2022–2026 d9911. Rates come from the Central Bank of Russia via [cbr-xml-daily.ru](https://www.cbr-xml-daily.ru/).
