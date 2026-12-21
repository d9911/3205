import { otherCurrency, type Currency } from '@/shared/config';

export type ParseError = 'empty' | 'amount' | 'currency' | 'same';
export type ParsedQuery = { ok: true; amount: number; from: Currency; to: Currency } | { ok: false; error: ParseError };

const ALIASES: [RegExp, Currency][] = [
  [/^(usd|\$|dollars?|долл[а-яё]*|бакс[а-яё]*)$/, 'USD'],
  [/^(rub|₽|руб[а-яё]*|р)$/, 'RUB'],
];
const CONNECTORS = new Set(['in', 'to', 'into', 'as', 'в', 'во', 'на', '=', '->', '→']);

const toCurrency = (word: string) => ALIASES.find(([re]) => re.test(word))?.[1];

/**
 * Reads queries like "15 usd in rub", "15,5 руб в usd", "1 000 $", "rub usd 100".
 * With no currency, the amount is foreign money converted into `base`.
 */
export function parseQuery(input: string, base: Currency): ParsedQuery {
  let text = input.trim().toLowerCase();
  if (!text) return { ok: false, error: 'empty' };

  // "rub usd 100", "$100": move a trailing number to the front.
  const trailing = text.match(/^(\D+?)\s*(\d[\d\s]*(?:[.,]\d+)?)$/);
  if (trailing) text = `${trailing[2]} ${trailing[1]}`;

  const match = text.match(/^(\d[\d\s]*(?:[.,]\d+)?)(.*)$/);
  if (!match) return { ok: false, error: 'amount' };

  const amount = Number(match[1]!.replace(/[\s]/g, '').replace(',', '.'));
  if (!Number.isFinite(amount)) return { ok: false, error: 'amount' };

  const words = match[2]!
    .replace(/([$₽])/g, ' $1 ')
    .split(/\s+/)
    .map((w) => w.replace(/\.$/, ''))
    .filter((w) => w && !CONNECTORS.has(w));
  const currencies = words.map(toCurrency);
  if (currencies.length > 2 || currencies.some((c) => !c)) return { ok: false, error: 'currency' };

  const from = (currencies[0] ?? otherCurrency(base)) as Currency;
  const to = (currencies[1] ?? otherCurrency(from)) as Currency;
  if (from === to) return { ok: false, error: 'same' };

  return { ok: true, amount, from, to };
}
