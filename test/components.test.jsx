import { useState } from 'react';
import { act, render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Modal from '../src/components/Modal';
import ProgressBar, { getProgressStatus } from '../src/components/ProgressBar';
import SummaryCard from '../src/components/SummaryCard';
import Toast from '../src/components/Toast';
import { FinanceProvider, useFinance } from '../src/context/FinanceContext';

test('SummaryCard shows its heading, formatted value and subtitle', () => {
  render(<SummaryCard title="Net savings" amount="₹1,500.00" subtitle="This month" color="green" />);
  const card = within(screen.getByRole('article'));
  for (const text of ['Net savings', '₹1,500.00', 'This month']) {
    expect(card.getByText(text)).toBeVisible();
  }
});

test.each([[0, 'safe'], [79.99, 'safe'], [80, 'warning'], [100, 'danger'], [140, 'danger']])(
  'getProgressStatus(%p) returns %s', (percent, expected) => {
    expect(getProgressStatus(percent)).toBe(expected);
  },
);

test('ProgressBar announces overspending and bounds the progress value', () => {
  render(<ProgressBar value={150} max={100} label="Dining budget" />);
  const bar = screen.getByRole('progressbar', { name: 'Dining budget', value: { now: 100, text: '150%' } });
  expect(bar.firstElementChild).toHaveStyle({ width: '100%' });
  expect(screen.getByText('150%')).toBeVisible();
});

function ModalExample() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button type="button" onClick={() => setOpen(true)}>Open settings</button>
      <Modal isOpen={open} onClose={() => setOpen(false)} title="Settings">Budget settings</Modal>
    </>
  );
}

test('Modal opens, receives focus, closes on Escape and restores focus', async () => {
  const user = userEvent.setup();
  render(<ModalExample />);
  const trigger = screen.getByRole('button', { name: 'Open settings' });
  expect(screen.queryByRole('dialog')).toBeNull();
  await user.click(trigger);
  const dialog = screen.getByRole('dialog', { name: 'Settings' });
  const close = within(dialog).getByRole('button', { name: 'Close dialog' });
  await waitFor(() => expect(close).toHaveFocus());
  await user.keyboard('{Escape}');
  expect(screen.queryByRole('dialog')).toBeNull();
  expect(trigger).toHaveFocus();
});

function ToastExample() {
  const { showToast } = useFinance();
  return (
    <>
      <button type="button" onClick={() => showToast('Saved', 'success')}>Save</button>
      <button type="button" onClick={() => showToast('Save failed', 'error')}>Fail</button>
      <Toast />
    </>
  );
}

test('Toast announces messages and supports dismissal and expiry', async () => {
  jest.useFakeTimers();
  localStorage.clear();
  try {
    const user = userEvent.setup({ advanceTimers: jest.advanceTimersByTime });
    render(<FinanceProvider><ToastExample /></FinanceProvider>);
    await user.click(screen.getByRole('button', { name: 'Save' }));
    const notification = screen.getByRole('status');
    expect(notification).toHaveTextContent('Saved');
    await user.click(within(notification).getByRole('button', { name: 'Dismiss notification' }));
    expect(screen.queryByRole('status')).toBeNull();
    await user.click(screen.getByRole('button', { name: 'Fail' }));
    expect(screen.getByRole('alert')).toHaveTextContent('Save failed');
    act(() => jest.advanceTimersByTime(3000));
    expect(screen.queryByRole('alert')).toBeNull();
  } finally {
    jest.useRealTimers();
  }
});
