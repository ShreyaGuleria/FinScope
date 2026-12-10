import { getSmartInsights } from '../src/utils/insights';

const options = { referenceDate: new Date(2026, 0, 15), formatAmount: (amount) => `$${amount}` };

test('compares across the year boundary and calculates savings, budget use and largest expense', () => {
  const dining = { type: 'Expense', category: 'Food & Dining' };
  const records = [
    { ...dining, amount: 100, date: '2025-12-03' },
    { ...dining, description: 'Dinner', amount: 120, date: '2026-01-02' },
    { type: 'Income', amount: 400, date: '2026-01-01' },
  ];
  expect(getSmartInsights(records, { 'Food & Dining': 150 }, options)).toEqual([
    { type: 'warning', message: 'Food & Dining is up 20% vs last month ($120 vs $100).' },
    { type: 'success', message: 'Outstanding savings rate of 70% this month ($280 saved).' },
    { type: 'warning', message: 'Food & Dining is near its limit (80% of budget used).' },
    { type: 'info', message: 'Largest expense this month: "Dinner" at $120.' },
  ]);
});

test('handles expenses without income and flags a category that exceeds its limit', () => {
  const records = [{ type: 'Expense', category: 'Shopping', amount: 150, date: '2026-01-03' }];
  const insights = getSmartInsights(records, { Shopping: 100 }, options);
  expect(insights[1].message).toBe('No income logged this month yet. Expenses recorded: $150.');
  expect(insights[2].message).toContain('exceeded its monthly budget (150% used)');
});
