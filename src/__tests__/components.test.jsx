import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import Button from '../components/Button';

describe('accessible UI primitives', () => {
  it('renders a button with accessible text content', () => {
    render(<Button>Send update</Button>);
    expect(screen.getByRole('button', { name: 'Send update' })).toBeInTheDocument();
  });
});
