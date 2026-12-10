import { act, renderHook } from '@testing-library/react';
import useDebounce from '../src/hooks/useDebounce';

test('publishes only the latest value after 300 ms and cleans up on unmount', () => {
  jest.useFakeTimers();
  try {
    const { result, rerender, unmount } = renderHook(({ value }) => useDebounce(value), {
      initialProps: { value: 'initial' },
    });
    rerender({ value: 'first' });
    act(() => jest.advanceTimersByTime(200));
    rerender({ value: 'latest' });
    act(() => jest.advanceTimersByTime(299));
    expect(result.current).toBe('initial');
    act(() => jest.advanceTimersByTime(1));
    expect(result.current).toBe('latest');
    rerender({ value: 'pending' });
    unmount();
    expect(jest.getTimerCount()).toBe(0);
  } finally {
    jest.useRealTimers();
  }
});
