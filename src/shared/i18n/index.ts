import { createPersistentStore, oneOf } from '@/shared/lib';

const en = {
  'brand.tagline': 'USD ⇄ RUB at the Central Bank rate',
  'nav.converter': 'Converter',
  'nav.rates': 'Rates',
  'nav.label': 'Main',
  'theme.toLight': 'Switch to light theme',
  'theme.toDark': 'Switch to dark theme',
  'locale.label': 'Interface language',
  skip: 'Skip to content',

  'converter.title': 'Convert in one line',
  'converter.lead': 'Type an amount and two currencies, then press Enter.',
  'converter.label': 'What to convert',
  'converter.placeholder': '15 usd in rub',
  'converter.submit': 'Convert',
  'converter.examples': 'Try:',
  'converter.swap': 'Swap direction',
  'converter.hint': 'Without a currency the number counts as {currency}.',
  'converter.error.empty': 'Type something like “15 usd in rub”.',
  'converter.error.amount': 'Start with a positive number, for example “15 usd in rub”.',
  'converter.error.currency': 'Only US dollars and Russian rubles are supported: usd, $, rub, ₽.',
  'converter.error.same': 'Pick two different currencies.',
  'converter.rateNote': 'at the CBR rate of {date}',

  'rates.title': 'Today’s rate',
  'rates.base': 'Base currency',
  'rates.updated': 'Central Bank of Russia, {date}',
  'rates.change': 'vs. {date}',

  'state.loading': 'Loading today’s rate…',
  'state.error': 'Could not load the exchange rate. Check your connection and try again.',
  'state.retry': 'Try again',

  'notFound.title': 'Page not found',
  'notFound.text': 'There is nothing at this address.',
  'notFound.back': 'Back to the converter',

  'footer.source': 'Rates: Central Bank of Russia via cbr-xml-daily.ru',
};

type Messages = Record<keyof typeof en, string>;

const ru: Messages = {
  'brand.tagline': 'USD ⇄ RUB по курсу ЦБ',
  'nav.converter': 'Конвертер',
  'nav.rates': 'Курс',
  'nav.label': 'Основное меню',
  'theme.toLight': 'Включить светлую тему',
  'theme.toDark': 'Включить тёмную тему',
  'locale.label': 'Язык интерфейса',
  skip: 'Перейти к содержимому',

  'converter.title': 'Конвертация в одну строку',
  'converter.lead': 'Напишите сумму и две валюты и нажмите Enter.',
  'converter.label': 'Что конвертировать',
  'converter.placeholder': '15 usd in rub',
  'converter.submit': 'Перевести',
  'converter.examples': 'Например:',
  'converter.swap': 'Поменять направление',
  'converter.hint': 'Число без валюты считается в {currency}.',
  'converter.error.empty': 'Напишите что-нибудь вроде «15 usd in rub».',
  'converter.error.amount': 'Начните с положительного числа, например «15 usd in rub».',
  'converter.error.currency': 'Поддерживаются только доллары и рубли: usd, $, rub, руб, ₽.',
  'converter.error.same': 'Выберите две разные валюты.',
  'converter.rateNote': 'по курсу ЦБ на {date}',

  'rates.title': 'Курс на сегодня',
  'rates.base': 'Базовая валюта',
  'rates.updated': 'Центробанк РФ, {date}',
  'rates.change': 'к {date}',

  'state.loading': 'Загружаю курс…',
  'state.error': 'Не удалось загрузить курс. Проверьте подключение и попробуйте ещё раз.',
  'state.retry': 'Повторить',

  'notFound.title': 'Страница не найдена',
  'notFound.text': 'По этому адресу ничего нет.',
  'notFound.back': 'К конвертеру',

  'footer.source': 'Курсы: Центробанк РФ через cbr-xml-daily.ru',
};

const MESSAGES = { en, ru } satisfies Record<string, Messages>;

export const LOCALES = ['en', 'ru'] as const;
export type Locale = (typeof LOCALES)[number];
export type MessageKey = keyof Messages;

/** Browser language decides the default: ru* → Russian, anything else → English. */
export const browserLocale: Locale = typeof navigator !== 'undefined' && navigator.language?.toLowerCase().startsWith('ru') ? 'ru' : 'en';

export const localeStore = createPersistentStore<Locale>('kurs:locale', browserLocale, oneOf(LOCALES));
export const useLocale = localeStore.use;

export const translate = (locale: Locale, key: MessageKey, vars: Record<string, string> = {}) =>
  MESSAGES[locale][key].replace(/\{(\w+)\}/g, (_, name: string) => vars[name] ?? '');

export function useT() {
  const locale = useLocale();
  return (key: MessageKey, vars?: Record<string, string>) => translate(locale, key, vars);
}
