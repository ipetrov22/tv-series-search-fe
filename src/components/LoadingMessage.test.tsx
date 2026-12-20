import { act, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { LoadingMessage } from './LoadingMessage';

describe('LoadingMessage', () => {
  afterEach(() => {
    vi.useRealTimers();
  });

  it('tells the user when loading is slow', () => {
    vi.useFakeTimers();
    render(<LoadingMessage />);
    expect(screen.getByText('Loading…')).toBeInTheDocument();

    act(() => {
      vi.advanceTimersByTime(3000);
    });

    expect(screen.getByText('Loading… This is taking longer than usual.')).toBeInTheDocument();
  });
});
