import type { Currency } from '@/shared/config';

export const formatMoney = (value: number, currency: Currency, locale: string, maxDigits = 2) =>
  new Intl.NumberFormat(locale, {
    style: 'currency',
    currency,
    currencyDisplay: 'narrowSymbol',
    maximumFractionDigits: maxDigits,
    minimumFractionDigits: Math.min(2, maxDigits),
  }).format(value);

export const formatNumber = (value: number, locale: string, digits = 2) =>
  new Intl.NumberFormat(locale, { minimumFractionDigits: digits, maximumFractionDigits: digits }).format(value);

export const formatDate = (iso: string, locale: string) =>
  new Intl.DateTimeFormat(locale, { day: 'numeric', month: 'long', year: 'numeric' }).format(new Date(iso));
