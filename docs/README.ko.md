<div align="center">
  <img src="../public/icon.svg" width="96" height="96" alt="Kurs 로고">

  # Kurs

  **한 줄로 끝나는 USD ⇄ RUB 환산.**

  `15 usd in rub`를 입력하고 Enter를 누르면 러시아 중앙은행의 오늘 환율로 결과를 보여 줍니다.

  [English](../README.md) · [Русский](README.ru.md) · [Español](README.es.md) · [한국어](README.ko.md)

  [![데모](https://img.shields.io/badge/데모-d9911.github.io%2F3205-0f766e?style=for-the-badge)](https://d9911.github.io/3205/)
  [![CI](https://github.com/d9911/3205/actions/workflows/deploy.yml/badge.svg)](https://github.com/d9911/3205/actions/workflows/deploy.yml)
</div>

| 라이트 테마 | 다크 테마 |
| --- | --- |
| ![환산기, 라이트 테마](screenshots/converter-light.png) | ![환산기, 다크 테마](screenshots/converter-dark.png) |
| ![환율, 라이트 테마](screenshots/rates-light.png) | ![환율, 다크 테마](screenshots/rates-dark.png) |

## 기능

- **일반 텍스트 입력.** `15 usd in rub`, `15,5 руб в usd`, `1 000 $`, `99.90 rub to usd`. 통화 없이 숫자만 쓰면 외화 금액으로 처리합니다.
- **오늘의 환율 페이지.** `1 USD = 83.29 RUB`, 전날 대비 변동, 중앙은행 고시 날짜를 보여 줍니다.
- **브라우저 언어에 따른 기준 통화.** 원래 과제의 요구대로 러시아어 브라우저는 루블, 그 외는 달러가 기본입니다.
- **라이트와 다크 테마.** 첫 방문에는 시스템 설정을 따르고, 선택을 기억하며, 로드 시 깜빡임이 없습니다.
- **영어와 러시아어 인터페이스.** 헤더에서 전환할 수 있습니다.
- **명확한 상태 표시.** 로딩, 다시 시도 버튼이 있는 오류 화면, 404 페이지.
- **설치 가능한 PWA.** 홈 화면이나 Dock에 추가할 수 있으며, 앱 화면과 마지막으로 불러온 환율은 오프라인에서도 동작합니다.
- **접근성.** 키보드 사용, 보이는 포커스, 본문 바로가기 링크, 결과용 라이브 영역, AA 대비, 320px부터 동작.

## 기술 스택

| 영역 | 선택 |
| --- | --- |
| UI | React 19, TypeScript (strict), CSS Modules, Manrope |
| 데이터 | Redux Toolkit과 RTK Query (캐시, 로딩 및 오류 상태) |
| 라우팅 | React Router, GitHub Pages용 해시 히스토리 |
| 빌드 | Vite, vite-plugin-pwa (Workbox) |
| 품질 | ESLint (flat config, FSD import 경계), Prettier, Steiger |
| CI/CD | GitHub Actions: typecheck, lint, build, Pages 배포 |
| 환율 | [cbr-xml-daily.ru](https://www.cbr-xml-daily.ru/), 러시아 중앙은행 데이터의 JSON 미러 |

## 아키텍처

코드는 [Feature-Sliced Design](https://feature-sliced.design/)을 따릅니다. 레이어는 자신보다 아래 레이어만 import하고, 다른 슬라이스는 `index.ts`를 통해서만 가져옵니다. 두 규칙 모두 ESLint와 Steiger가 검사합니다.

```
src/
├── app/        프로바이더, store, 라우터, 루트 레이아웃, 전역 스타일
├── pages/      converter, rates, not-found
├── widgets/    app-header
├── features/   convert-currency, switch-theme, switch-locale
├── entities/   rate: RTK Query 엔드포인트, 환산 계산, RateGate
└── shared/     api, config, i18n, lib (쿼리 파서, 포맷팅), ui
```

## 빠른 시작

Node.js 24 이상이 필요합니다.

```bash
npm install
npm run dev
```

| 스크립트 | 설명 |
| --- | --- |
| `npm run dev` | http://localhost:5173 에서 개발 서버 실행 |
| `npm run build` | 타입 검사 후 `dist/`에 프로덕션 빌드 |
| `npm run preview` | 프로덕션 빌드 미리보기 |
| `npm run typecheck` | TypeScript 검사만 실행 |
| `npm run lint` | ESLint와 Steiger (FSD 규칙) |
| `npm run format` | Prettier와 ESLint 자동 수정 |

## 히스토리

이 프로젝트는 테스트 과제로 시작했습니다. `15 usd in rub`를 이해하는 환산기와 최신 환율 페이지, 두 페이지로 구성되며 기준 통화는 브라우저 언어로 정합니다. 버전 2에서는 Create React App과 기존 Redux를 Vite, TypeScript, Redux Toolkit, FSD로 다시 작성했고, 원래 코드의 버그를 고쳤습니다. 텍스트 입력이 없었고, 로딩 중에 오류 화면이 나왔으며, 영어나 러시아어가 아닌 브라우저에서 앱이 멈췄고, 금액을 반올림하지 않고 잘라냈습니다.
