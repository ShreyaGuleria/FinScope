import { render, screen, waitForElementToBeRemoved, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { FinanceProvider } from '../src/context/FinanceContext';
import Transactions from '../src/pages/Transactions';
import { exportToCsv } from '../src/utils/exportCsv';

jest.mock('../src/utils/exportCsv');

beforeEach(() => {
  localStorage.clear();
  jest.clearAllMocks();
});

test('adds, searches, exports, deletes and restores transactions in the provider', async () => {
  const user = userEvent.setup();
  render(<MemoryRouter><FinanceProvider><Transactions /></FinanceProvider></MemoryRouter>);

  for (const [description, amount] of [['Pizza lunch', '500'], ['Apartment rent', '8000']]) {
    await user.type(screen.getByLabelText('Description'), description);
    await user.type(screen.getByLabelText('Amount (₹)'), amount);
    await user.click(screen.getByRole('button', { name: 'Save Transaction' }));
    expect(screen.getByText(description)).toBeVisible();
  }

  await user.type(screen.getByRole('textbox', { name: 'Search descriptions' }), 'PIZZA');
  const exportButton = screen.getByRole('button', { name: 'Export CSV' });
  expect(exportButton).toBeDisabled();
  expect(screen.getByText('Apartment rent')).toBeVisible();
  await waitForElementToBeRemoved(() => screen.queryByText('Apartment rent'));
  expect(screen.queryByText('Apartment rent')).toBeNull();
  await user.click(exportButton);
  expect(exportToCsv).toHaveBeenCalledWith([
    expect.objectContaining({ description: 'Pizza lunch', amount: 500, category: 'Food & Dining' }),
  ]);

  await user.click(screen.getByRole('button', { name: 'Delete transaction' }));
  expect(screen.getByText('No matching transactions found.')).toBeVisible();
  await user.click(screen.getByRole('button', { name: 'Undo' }));
  expect(screen.getByText('Pizza lunch')).toBeVisible();
});

test('returns to page one when a filter changes', async () => {
  const user = userEvent.setup();
  render(<MemoryRouter><FinanceProvider><Transactions /></FinanceProvider></MemoryRouter>);
  await user.click(screen.getByRole('button', { name: 'Load demo data' }));
  const pages = within(screen.getByRole('navigation', { name: 'Pagination' }));
  await user.click(pages.getByRole('button', { name: 'Page 2' }));
  expect(pages.getByRole('button', { current: 'page' })).toHaveAccessibleName('Page 2');
  await user.selectOptions(screen.getByRole('combobox', { name: 'Sort transactions' }), 'oldest');
  expect(pages.getByRole('button', { current: 'page' })).toHaveAccessibleName('Page 1');
});
