import type { Meta, StoryObj } from '@storybook/react-vite';

import { BookingCard } from '../booking-card';
import { PromoCard } from './PromoCard';

const securityTile = (
  <img
    src="https://static.halth.com/assets/helpImages/security-promo-vertical.png"
    alt=""
    className="absolute -top-2 -left-0.75 size-44 max-w-none"
  />
);

const businessTile = (
  <div className="flex size-full items-center justify-center bg-primary">
    <img src="https://static.halth.com/assets/logo/halth-white.png" alt="" className="size-11 object-contain" />
  </div>
);

const meta = {
  title: 'Components/PromoCard',
  component: PromoCard,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'A compact link card: an 88px square artwork tile on the left, a one-line title and a two-line subtitle. Sized to sit in a list with booking cards, such as "More from HaltH" on the member Home. Set `isExternal` for pages outside the app so they open in a new tab.',
      },
    },
  },
  args: {
    href: 'https://trust.halth.com',
    tile: securityTile,
    title: 'Bank level security',
    subtitle: 'Find out more about HaltH security',
    isExternal: true,
  },
} satisfies Meta<typeof PromoCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Security: Story = {};

export const HalthForBusiness: Story = {
  name: 'HaltH for Business',
  args: {
    href: 'https://halth.com',
    tile: businessTile,
    title: 'HaltH for Business',
    subtitle: 'Run your practice on HaltH',
  },
};

export const LongText: Story = {
  name: 'Long text',
  args: {
    title: 'Your data is safe with HaltH, stored in Australia and never sold to anyone',
    subtitle:
      'How we protect your health and payment details, who can see them and how to download or delete everything we hold about you',
  },
};

export const InApp: Story = {
  name: 'In-app link',
  args: { href: '/wallet', isExternal: false, title: 'Add your Medicare card', subtitle: 'Claim your rebate on the spot' },
};

export const Mobile: Story = { globals: { viewport: { value: 'mobile', isRotated: false } } };

export const WithBookingCards: Story = {
  name: 'With booking cards',
  render: (args) => (
    <div className="flex max-w-xl flex-col gap-2 rounded-container bg-stone-100 p-4">
      <BookingCard
        client={{ name: 'Jordan Lee' }}
        time="9:30 AM"
        details={{ appointment: 'Initial consult (60 min)', provider: 'Dr Sam Patel' }}
      />
      <PromoCard {...args} />
    </div>
  ),
};
