import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import { HalthCardsPill } from './HalthCardsPill';

describe('HalthCardsPill', () => {
  it('shows cards on file and dashed chips for missing ones', () => {
    render(<HalthCardsPill cards={{ payment_method: { brand: 'visa' } }} onOpenCard={vi.fn()} onAddCard={vi.fn()} />);
    expect(screen.getByRole('button', { name: 'Payment method' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Add insurance details' })).toHaveTextContent('+ Insurance');
    expect(screen.getByRole('button', { name: 'Add medicare details' })).toHaveTextContent('+ Medicare');
  });

  it('calls onOpenCard and onAddCard with the card type', async () => {
    const onOpenCard = vi.fn();
    const onAddCard = vi.fn();
    render(<HalthCardsPill cards={{ medicare_card: {} }} onOpenCard={onOpenCard} onAddCard={onAddCard} />);
    await userEvent.click(screen.getByRole('button', { name: 'Medicare card' }));
    await userEvent.click(screen.getByRole('button', { name: 'Add payment details' }));
    expect(onOpenCard).toHaveBeenCalledWith('medicare_card');
    expect(onAddCard).toHaveBeenCalledWith('payment_method');
  });

  it('has no buttons without handlers', () => {
    render(<HalthCardsPill cards={{ payment_method: { brand: 'visa' } }} />);
    expect(screen.queryByRole('button')).not.toBeInTheDocument();
  });

  it.each([
    [undefined, 'HaltH wallet'],
    [true, 'On HaltH'],
    [false, 'Not on HaltH yet'],
  ])('labels the logomark when isMember is %s', (isMember, alt) => {
    render(<HalthCardsPill cards={{}} isMember={isMember} />);
    expect(screen.getByRole('img', { name: alt })).toBeInTheDocument();
  });

  it('shows the invite instead of the chips when there are no cards', () => {
    render(<HalthCardsPill cards={{}} onAddCard={vi.fn()} invite={<button type="button">Invite to HaltH</button>} />);
    expect(screen.getByRole('button', { name: 'Invite to HaltH' })).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: /^Add / })).not.toBeInTheDocument();
  });

  it('ignores the invite once there is a card', () => {
    render(<HalthCardsPill cards={{ medicare_card: {} }} invite={<button type="button">Invite to HaltH</button>} />);
    expect(screen.queryByRole('button', { name: 'Invite to HaltH' })).not.toBeInTheDocument();
  });
});
