import { describe, expect, it } from 'vitest';

import { parseQuery } from './parse-query';

// Only the new trailing-amount form ("rub usd 100"); the rest of the parser is unchanged.
describe('parseQuery: amount at the end', () => {
  it('reads "rub usd 100"', () => {
    expect(parseQuery('rub usd 100', 'USD')).toEqual({ ok: true, amount: 100, from: 'RUB', to: 'USD' });
  });
  it('reads "$100" and "usd 1 000,5"', () => {
    expect(parseQuery('$100', 'RUB')).toEqual({ ok: true, amount: 100, from: 'USD', to: 'RUB' });
    expect(parseQuery('usd 1 000,5', 'RUB')).toEqual({ ok: true, amount: 1000.5, from: 'USD', to: 'RUB' });
  });
  it('still rejects text without a number', () => {
    expect(parseQuery('usd in rub', 'USD')).toEqual({ ok: false, error: 'amount' });
  });
});
