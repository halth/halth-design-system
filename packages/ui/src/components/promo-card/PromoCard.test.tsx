import { render, screen } from '@testing-library/react';

import { PromoCard } from './PromoCard';

const props = {
  href: 'https://halth.com/business',
  tile: <img src="https://example.com/art.png" alt="" />,
  title: 'HaltH for Business',
  subtitle: 'Run your practice on HaltH',
};

describe('PromoCard', () => {
  it('is one link named by its title and subtitle', () => {
    render(<PromoCard {...props} />);
    const link = screen.getByRole('link', { name: /HaltH for Business.*Run your practice on HaltH/ });
    expect(link).toHaveAttribute('href', 'https://halth.com/business');
    expect(link).not.toHaveAttribute('target');
  });

  it('opens external links in a new tab', () => {
    render(<PromoCard {...props} isExternal />);
    const link = screen.getByRole('link', { name: /opens in a new tab/ });
    expect(link).toHaveAttribute('target', '_blank');
    expect(link).toHaveAttribute('rel', 'noopener noreferrer');
  });
});
