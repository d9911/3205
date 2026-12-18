<div align="center">
  <img src="../public/icon.svg" width="96" height="96" alt="Логотип Kurs">

  # Kurs

  **USD ⇄ RUB в одну строку.**

  Напишите `15 usd in rub`, нажмите Enter и получите ответ по сегодняшнему курсу ЦБ РФ.

  [English](../README.md) · [Русский](README.ru.md) · [Español](README.es.md) · [한국어](README.ko.md)

  [![Демо](https://img.shields.io/badge/Демо-d9911.github.io%2F3205-0f766e?style=for-the-badge)](https://d9911.github.io/3205/)
  [![CI](https://github.com/d9911/3205/actions/workflows/deploy.yml/badge.svg)](https://github.com/d9911/3205/actions/workflows/deploy.yml)
</div>

| Светлая тема | Тёмная тема |
| --- | --- |
| ![Конвертер, светлая тема](screenshots/converter-light.png) | ![Конвертер, тёмная тема](screenshots/converter-dark.png) |
| ![Курс, светлая тема](screenshots/rates-light.png) | ![Курс, тёмная тема](screenshots/rates-dark.png) |

## Возможности

- **Запрос обычным текстом.** `15 usd in rub`, `15,5 руб в usd`, `1 000 $`, `99.90 rub to usd`. Число без валюты считается в иностранной валюте.
- **Страница курса.** `1 USD = 83,29 RUB`, изменение к предыдущему дню и дата курса ЦБ.
- **Базовая валюта по языку браузера**, как требовало исходное ТЗ: русский браузер получает рубли, остальные доллары.
- **Светлая и тёмная темы.** При первом визите берётся системная, выбор запоминается, при загрузке ничего не мигает.
- **Интерфейс на английском и русском** с переключателем в шапке.
- **Честные состояния.** Загрузка, ошибка с кнопкой «Повторить» и страница 404.
- **PWA.** Можно установить на главный экран или в Dock; оболочка приложения и последний загруженный курс работают без сети.
- **Доступность.** Работа с клавиатуры, видимый фокус, ссылка «Перейти к содержимому», live-регион для результата, контраст AA, вёрстка от 320 px.

## Стек

| Область | Выбор |
| --- | --- |
| UI | React 19, TypeScript (strict), CSS Modules, Manrope |
| Данные | Redux Toolkit и RTK Query (кэш, состояния загрузки и ошибки) |
| Роутинг | React Router, hash-история для GitHub Pages |
| Сборка | Vite, vite-plugin-pwa (Workbox) |
| Качество | ESLint (flat config, границы импортов FSD), Prettier, Steiger |
| CI/CD | GitHub Actions: typecheck, lint, build, деплой на Pages |
| Курсы | [cbr-xml-daily.ru](https://www.cbr-xml-daily.ru/), JSON-зеркало данных ЦБ РФ |

## Архитектура

Код разложен по [Feature-Sliced Design](https://feature-sliced.design/). Слой импортирует только нижние слои, а чужие слайсы только через их `index.ts`. Оба правила проверяют ESLint и Steiger.

```
src/
├── app/        провайдеры, store, роутер, корневой layout, глобальные стили
├── pages/      converter, rates, not-found
├── widgets/    app-header
├── features/   convert-currency, switch-theme, switch-locale
├── entities/   rate: эндпоинт RTK Query, расчёт конвертации, RateGate
└── shared/     api, config, i18n, lib (парсер запроса, форматирование), ui
```

## Быстрый старт

Нужен Node.js 24 или новее.

```bash
npm install
npm run dev
```

| Скрипт | Что делает |
| --- | --- |
| `npm run dev` | Dev-сервер на http://localhost:5173 |
| `npm run build` | Проверка типов и продакшен-сборка в `dist/` |
| `npm run preview` | Раздача продакшен-сборки |
| `npm run typecheck` | Только TypeScript |
| `npm run lint` | ESLint и Steiger (правила FSD) |
| `npm run format` | Prettier и автоисправления ESLint |

## История

Проект начинался как тестовое задание: две страницы, конвертер, который понимает `15 usd in rub`, и страница со свежим курсом, а базовая валюта берётся из языка браузера. Во второй версии он переписан с Create React App и чистого Redux на Vite, TypeScript, Redux Toolkit и FSD. Заодно исправлены баги оригинала: не было текстового запроса, во время загрузки показывался экран ошибки, приложение падало в браузерах не на русском и не на английском, а суммы обрезались вместо округления.
