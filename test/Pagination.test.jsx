import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Pagination from '../src/components/Pagination';

test('shows nearby pages and end points with compact gaps', async () => {
  const user = userEvent.setup();
  const onPageChange = jest.fn();
  const { rerender } = render(<Pagination currentPage={10} totalPages={20} onPageChange={onPageChange} />);
  expect(screen.getByRole('button', { current: 'page' })).toHaveAccessibleName('Page 10');
  expect(screen.getAllByText('…')).toHaveLength(2);
  expect(screen.queryByRole('button', { name: 'Page 5' })).toBeNull();
  await user.click(screen.getByRole('button', { name: 'Page 20' }));
  expect(onPageChange).toHaveBeenCalledWith(20);
  rerender(<Pagination currentPage={20} totalPages={20} onPageChange={onPageChange} />);
  expect(screen.getByRole('button', { name: 'Next page' })).toBeDisabled();
  rerender(<Pagination currentPage={1} totalPages={1} onPageChange={onPageChange} />);
  expect(screen.queryByRole('navigation')).toBeNull();
});
