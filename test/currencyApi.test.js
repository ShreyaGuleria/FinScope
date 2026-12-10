import { formatCurrency, getExchangeRates, toINR } from '../src/utils/currencyApi';

const originalFetch = globalThis.fetch;

beforeEach(() => {
  localStorage.clear();
  globalThis.fetch = jest.fn();
});

afterEach(() => {
  globalThis.fetch = originalFetch;
});

test('formats INR amounts and reverses conversion for currency input', () => {
  const rates = { INR: 1, USD: 0.02 };
  expect(formatCurrency(1250, 'USD', rates)).toBe('$25.00');
  expect(formatCurrency(1250, 'unknown', rates)).toBe('₹1,250.00');
  expect(toINR(25, 'USD', rates)).toBe(1250);
  expect(toINR(25, 'INR', rates)).toBe(25);
});

test('stores live rates and reuses a fresh cache', async () => {
  globalThis.fetch.mockResolvedValue({
    ok: true, json: async () => ({ result: 'success', rates: { INR: 1, USD: 0.02 } }),
  });
  const live = await getExchangeRates();
  expect(live).toMatchObject({ source: 'live', rates: { USD: 0.02, EUR: 0.011 }, failed: false });
  expect(await getExchangeRates()).toEqual({ ...live, source: 'cached' });
  expect(globalThis.fetch).toHaveBeenCalledTimes(1);
});

test('uses stale cache when offline and reference rates when no cache exists', async () => {
  globalThis.fetch.mockRejectedValue(new Error('Offline'));
  const rates = { INR: 1, USD: 0.013 };
  const updatedAt = '2000-01-01T00:00:00Z';
  localStorage.setItem('finscope_rates_cache', JSON.stringify({ rates, updatedAt }));
  expect(await getExchangeRates()).toEqual({ rates, updatedAt, source: 'cached', failed: true });
  localStorage.clear();
  const fallback = await getExchangeRates();
  expect(fallback).toEqual({ rates: { INR: 1, USD: 0.012, EUR: 0.011, GBP: 0.0095 },
    updatedAt: null, source: 'fallback', failed: true });
  expect(formatCurrency(1000, 'USD', null)).toBe('$12.00');
  expect(toINR(12, 'USD', null)).toBeCloseTo(1000);
});
