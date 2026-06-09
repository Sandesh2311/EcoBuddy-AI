import { fireEvent, render, screen } from '@testing-library/react';
import { vi } from 'vitest';
import ErrorBoundary from '../components/ErrorBoundary';

function Thrower() {
  throw new Error('render failure');
}

describe('ErrorBoundary', () => {
  it('displays fallback UI and reloads the page on button press', () => {
    const originalLocation = window.location;
    const reloadSpy = vi.fn();
    // Replace location with a mock object that includes reload.
    delete window.location;
    window.location = { ...originalLocation, reload: reloadSpy };

    render(
      <ErrorBoundary>
        <Thrower />
      </ErrorBoundary>,
    );

    expect(screen.getByText(/Something went wrong/i)).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /Reload app/i }));
    expect(reloadSpy).toHaveBeenCalled();

    window.location = originalLocation;
  });
});
