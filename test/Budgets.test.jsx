import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { FinanceProvider } from '../src/context/FinanceContext';
import Budgets from '../src/pages/Budgets';

test('saves a budget and reports near-limit spending in the current month', async () => {
  localStorage.clear();
  localStorage.setItem('finscope_currency', JSON.stringify('USD'));
  localStorage.setItem('finscope_transactions', JSON.stringify([
    { id: 'dinner', type: 'Expense', category: 'Food & Dining', amount: 900, date: new Date().toISOString().slice(0, 10) },
  ]));
  const user = userEvent.setup();
  render(<FinanceProvider><Budgets /></FinanceProvider>);
  await user.click(screen.getByRole('button', { name: 'Set budget for Food & Dining' }));
  const dialog = within(screen.getByRole('dialog'));
  await user.type(dialog.getByRole('spinbutton', { name: /monthly limit in USD/i }), '12');
  await user.click(dialog.getByRole('button', { name: 'Save' }));
  expect(screen.getByText('Near Limit')).toBeVisible();
  expect(screen.getByRole('progressbar', { name: 'Overall spending', value: { now: 90 } })).toBeVisible();
  expect(JSON.parse(localStorage.getItem('finscope_budgets'))['Food & Dining']).toBeCloseTo(1000);
  await user.click(screen.getByRole('button', { name: 'Edit budget for Food & Dining' }));
  expect(screen.getByRole('spinbutton', { name: /monthly limit in USD/i })).toHaveValue(12);
});
