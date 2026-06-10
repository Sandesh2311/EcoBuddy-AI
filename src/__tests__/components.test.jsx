import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import Button from '../components/Button';
import ChatMessageList from '../components/ChatMessageList';
import SessionSummaryCard from '../components/SessionSummaryCard';
import StatusStats from '../components/StatusStats';

describe('accessible UI primitives', () => {
  it('renders a button with accessible text content', () => {
    render(<Button>Send update</Button>);
    expect(screen.getByRole('button', { name: 'Send update' })).toBeInTheDocument();
  });

  it('renders chat messages for user and assistant avatars and displays typing state', () => {
    const messages = [
      { id: '1', role: 'assistant', text: 'Hello there!' },
      { id: '2', role: 'user', text: 'Hi EcoBuddy' },
    ];

    render(<ChatMessageList chatMessages={messages} loading listRef={{ current: null }} />);

    expect(screen.getByText('Hello there!')).toBeInTheDocument();
    expect(screen.getByText('Hi EcoBuddy')).toBeInTheDocument();
    expect(screen.getByLabelText('EcoBuddy is typing')).toBeInTheDocument();
  });

  it('renders session summary data correctly', () => {
    render(
      <SessionSummaryCard
        result={{
          category: 'moderate',
          totalTonnes: 4.2,
          ecoScore: 68,
          highestSource: { key: 'transportation' },
        }}
      />,
    );

    expect(screen.getByText('moderate footprint')).toBeInTheDocument();
    expect(screen.getByText('4.2t')).toBeInTheDocument();
    expect(screen.getByText('68/100')).toBeInTheDocument();
    expect(screen.getByText('transportation')).toBeInTheDocument();
  });

  it('renders status stats entries with labels and values', () => {
    const items = [
      { label: 'Eco score', value: '92' },
      { label: 'Saved', value: '12kg' },
    ];

    render(<StatusStats items={items} className="custom-stats" />);

    expect(screen.getByText('Eco score')).toBeInTheDocument();
    expect(screen.getByText('92')).toBeInTheDocument();
    expect(screen.getByText('Saved')).toBeInTheDocument();
    expect(screen.getByText('12kg')).toBeInTheDocument();
  });
});
