import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { FinanceProvider } from '../src/context/FinanceContext';
import Simulator from '../src/pages/Simulator';

test('converts INR to USD and back using the same cached rate', async () => {
  localStorage.clear();
  localStorage.setItem('finscope_rates_cache', JSON.stringify({
    rates: { INR: 1, USD: 0.02 }, updatedAt: '2026-12-01T00:00:00Z',
  }));
  const user = userEvent.setup();
  render(<FinanceProvider><Simulator /></FinanceProvider>);
  const amount = screen.getByLabelText('Amount to Convert');
  await user.clear(amount);
  await user.type(amount, '2500');
  expect(screen.getByText('$50.00')).toBeVisible();
  await user.click(screen.getByRole('button', { name: 'Swap currencies' }));
  await user.clear(amount);
  await user.type(amount, '50');
  expect(screen.getByText('₹2,500.00')).toBeVisible();
});
