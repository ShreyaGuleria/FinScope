import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from '../src/App';

jest.mock('../src/components/FinanceChart', () => ({ __esModule: true, default: () => null }));

beforeEach(() => {
  window.history.replaceState(null, '', '/dashboard');
  localStorage.clear();
  localStorage.setItem('finscope_rates_cache', JSON.stringify({
    rates: { INR: 1, USD: 0.02 }, updatedAt: new Date().toISOString(),
  }));
});

test('drills down in the real dashboard and opens the matching category history', async () => {
  const user = userEvent.setup();
  const now = new Date();
  const date = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-01`;
  localStorage.setItem('finscope_transactions', JSON.stringify([
    { id: 1, type: 'Expense', category: 'Food & Dining', amount: 500, description: 'Lunch with friends', date },
    { id: 2, type: 'Expense', category: 'Shopping', amount: 200, description: 'New notebook', date },
  ]));
  render(<App />);

  await user.click(await screen.findByRole('button', { name: 'Food & Dining' }));
  const details = within(screen.getByRole('dialog', { name: 'Food & Dining' }));
  expect(details.getAllByText('₹500.00')).toHaveLength(2);
  expect(details.getByText('Lunch with friends')).toBeVisible();
  expect(details.queryByText('New notebook')).toBeNull();
  await user.click(details.getByRole('link', { name: 'View all transactions' }));

  expect(await screen.findByRole('heading', { name: 'Transactions' })).toBeVisible();
  expect(screen.getByRole('combobox', { name: 'Filter by category' })).toHaveValue('Food & Dining');
  expect(screen.getByText('Lunch with friends')).toBeVisible();
  expect(screen.queryByText('New notebook')).toBeNull();
  expect(new URLSearchParams(window.location.search).get('category')).toBe('Food & Dining');
});

test('walks through the demo pages and keeps sample edits out of personal storage', async () => {
  const user = userEvent.setup();
  const personal = [{ id: 1, type: 'Expense', category: 'Shopping', amount: 300, description: 'My real purchase', date: '2026-01-01' }];
  localStorage.setItem('finscope_transactions', JSON.stringify(personal));
  localStorage.setItem('finscope_budgets', JSON.stringify({ Shopping: 3200 }));
  render(<App />);

  await user.click(await screen.findByRole('link', { name: 'Start demo tour' }));
  expect(await screen.findByRole('heading', { name: '1 of 3 · Dashboard' })).toBeVisible();
  expect(screen.queryByText('My real purchase')).toBeNull();
  await user.click(screen.getByRole('button', { name: 'Food & Dining' }));
  await user.click(within(screen.getByRole('dialog')).getByRole('link', { name: 'View all transactions' }));
  expect(await screen.findByRole('combobox', { name: 'Filter by category' })).toHaveValue('Food & Dining');
  expect(window.location.pathname).toBe('/demo/transactions');

  await user.click(screen.getByRole('link', { name: 'Resume tour' }));
  await user.click(await screen.findByRole('link', { name: 'Next · Budgets' }));
  expect(await screen.findByRole('heading', { name: 'Monthly Budgets' })).toBeVisible();
  await user.click(screen.getByRole('button', { name: 'Edit budget for Shopping' }));
  const budget = within(screen.getByRole('dialog'));
  const input = budget.getByRole('spinbutton');
  await user.clear(input);
  await user.type(input, '120');
  await user.click(budget.getByRole('button', { name: 'Save' }));
  expect(JSON.parse(localStorage.getItem('finscope_budgets'))).toEqual({ Shopping: 3200 });

  await user.click(screen.getByRole('link', { name: 'Next · Simulator' }));
  expect(await screen.findByRole('heading', { name: 'Financial Simulator' })).toBeVisible();
  await user.click(screen.getByRole('link', { name: 'Finish tour' }));
  expect(await screen.findByText('My real purchase')).toBeVisible();
  expect(window.location.pathname).toBe('/dashboard');
  expect(JSON.parse(localStorage.getItem('finscope_transactions'))).toEqual(personal);
});
