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
  'converter.lead': 'Write it the way you would say it, like “15 usd in rub”, and press Enter.',
  'converter.label': 'What to convert',
  'converter.placeholder': '15 usd in rub',
  'converter.submit': 'Convert',
  'converter.examples': 'Try:',
  'converter.swap': 'Swap direction',
  'converter.copy': 'Copy',
  'converter.copied': 'Copied',
  'converter.hint': 'Just a number? I’ll treat it as {currency}.',
  'converter.error.empty': 'Type something like “15 usd in rub”.',
  'converter.error.amount': 'I need an amount here, for example “15 usd in rub” or “rub usd 100”.',
  'converter.error.currency': 'I only know dollars and rubles so far: usd, $, rub, ₽.',
  'converter.error.same': 'That’s the same currency twice. Try “usd in rub”.',
  'converter.rateNote': 'at the CBR rate of {date}',

  'rates.title': 'Today’s rate',
  'rates.base': 'Base currency',
  'rates.updated': 'Central Bank of Russia, {date}',
  'rates.change': 'vs. {date}',

  'state.loading': 'Loading today’s rate…',
  'state.error': 'The Central Bank rate didn’t load. Check your connection and try again.',
  'state.retry': 'Try again',

  'notFound.title': 'Page not found',
  'notFound.text': 'There is nothing at this address.',
  'notFound.back': 'Back to the converter',
  'crash.title': 'Something broke',
  'crash.text': 'The page hit an error. Reload it, and if that does not help, try again later.',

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
  'converter.lead': 'Напишите, как говорите, например «15 usd in rub», и нажмите Enter.',
  'converter.label': 'Что конвертировать',
  'converter.placeholder': '15 usd in rub',
  'converter.submit': 'Перевести',
  'converter.examples': 'Например:',
  'converter.swap': 'Поменять направление',
  'converter.copy': 'Скопировать',
  'converter.copied': 'Скопировано',
  'converter.hint': 'Только число? Тогда считаю, что это {currency}.',
  'converter.error.empty': 'Напишите что-нибудь вроде «15 usd in rub».',
  'converter.error.amount': 'Не вижу суммы. Попробуйте «15 usd in rub» или «rub usd 100».',
  'converter.error.currency': 'Пока я знаю только доллары и рубли: usd, $, rub, руб, ₽.',
  'converter.error.same': 'Валюта указана дважды. Попробуйте «usd в rub».',
  'converter.rateNote': 'по курсу ЦБ на {date}',

  'rates.title': 'Курс на сегодня',
  'rates.base': 'Базовая валюта',
  'rates.updated': 'Центробанк РФ, {date}',
  'rates.change': 'к {date}',

  'state.loading': 'Загружаю курс…',
  'state.error': 'Курс ЦБ не загрузился. Проверьте интернет и попробуйте ещё раз.',
  'state.retry': 'Повторить',

  'notFound.title': 'Страница не найдена',
  'notFound.text': 'По этому адресу ничего нет.',
  'notFound.back': 'К конвертеру',
  'crash.title': 'Что-то сломалось',
  'crash.text': 'На странице случилась ошибка. Обновите её, а если не поможет, загляните позже.',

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
