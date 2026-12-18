<div align="center">
  <img src="../public/icon.svg" width="96" height="96" alt="Logotipo de Kurs">

  # Kurs

  **USD ⇄ RUB en una línea.**

  Escribe `15 usd in rub`, pulsa Enter y obtén el resultado con el tipo de cambio de hoy del Banco Central de Rusia.

  [English](../README.md) · [Русский](README.ru.md) · [Español](README.es.md) · [한국어](README.ko.md)

  [![Demo](https://img.shields.io/badge/Demo-d9911.github.io%2F3205-0f766e?style=for-the-badge)](https://d9911.github.io/3205/)
  [![CI](https://github.com/d9911/3205/actions/workflows/deploy.yml/badge.svg)](https://github.com/d9911/3205/actions/workflows/deploy.yml)
</div>

| Tema clara | Tema oscuro |
| --- | --- |
| ![Conversor, tema claro](screenshots/converter-light.png) | ![Conversor, tema oscuro](screenshots/converter-dark.png) |
| ![Tipo de cambio, tema claro](screenshots/rates-light.png) | ![Tipo de cambio, tema oscuro](screenshots/rates-dark.png) |

## Funciones

- **Consultas en texto normal.** `15 usd in rub`, `15,5 руб в usd`, `1 000 $`, `99.90 rub to usd`. Un número sin moneda se toma en la moneda extranjera.
- **Página del tipo de cambio.** `1 USD = 83.29 RUB`, la variación respecto al día anterior y la fecha de la cotización del Banco Central.
- **Moneda base según el idioma del navegador**, como pedía la tarea original: los navegadores en ruso reciben rublos y el resto, dólares.
- **Temas claro y oscuro.** Sigue al sistema en la primera visita, recuerda tu elección y no parpadea al cargar.
- **Interfaz en inglés y ruso** con un selector en la cabecera.
- **Estados claros.** Carga, error con botón de reintento y página 404.
- **PWA instalable.** Se puede añadir a la pantalla de inicio o al Dock; la aplicación y el último tipo de cambio cargado funcionan sin conexión.
- **Accesible.** Uso con teclado, foco visible, enlace para saltar al contenido, región en vivo para el resultado, contraste AA, funciona desde 320 px.

## Tecnologías

| Área | Elección |
| --- | --- |
| UI | React 19, TypeScript (strict), CSS Modules, Manrope |
| Datos | Redux Toolkit con RTK Query (caché, estados de carga y de error) |
| Rutas | React Router, historial con hash para GitHub Pages |
| Build | Vite, vite-plugin-pwa (Workbox) |
| Calidad | ESLint (flat config, límites de importación FSD), Prettier, Steiger |
| CI/CD | GitHub Actions: typecheck, lint, build y despliegue en Pages |
| Tipos de cambio | [cbr-xml-daily.ru](https://www.cbr-xml-daily.ru/), espejo JSON del Banco Central de Rusia |

## Arquitectura

El código sigue [Feature-Sliced Design](https://feature-sliced.design/). Una capa solo importa las capas inferiores, y otros slices solo a través de su `index.ts`. ESLint y Steiger comprueban ambas reglas.

```
src/
├── app/        proveedores, store, router, layout raíz, estilos globales
├── pages/      converter, rates, not-found
├── widgets/    app-header
├── features/   convert-currency, switch-theme, switch-locale
├── entities/   rate: endpoint de RTK Query, cálculo de conversión, RateGate
└── shared/     api, config, i18n, lib (parser de consultas, formato), ui
```

## Inicio rápido

Necesita Node.js 24 o superior.

```bash
npm install
npm run dev
```

| Script | Qué hace |
| --- | --- |
| `npm run dev` | Servidor de desarrollo en http://localhost:5173 |
| `npm run build` | Comprobación de tipos y build de producción en `dist/` |
| `npm run preview` | Sirve el build de producción |
| `npm run typecheck` | Solo TypeScript |
| `npm run lint` | ESLint y Steiger (reglas FSD) |
| `npm run format` | Prettier y correcciones automáticas de ESLint |

## Historia

Empezó como una prueba técnica: dos páginas, un conversor que entiende `15 usd in rub` y una página con el tipo de cambio actual, con la moneda base tomada del idioma del navegador. La versión 2 lo reescribió de Create React App y Redux clásico a Vite, TypeScript, Redux Toolkit y FSD, y corrigió los errores del original: faltaba la consulta de texto, se mostraba una pantalla de error durante la carga, fallaba en navegadores que no estaban en inglés ni en ruso y los importes se truncaban en lugar de redondearse.
