import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';

import { Button } from '../button';
import { HalthCardsPill } from './HalthCardsPill';

const meta = {
  title: 'Components/HalthCardsPill',
  component: HalthCardsPill,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Someone’s HaltH wallet at a glance: the HaltH logomark, then an `AttributeChip` per card (payment method, health fund card, Medicare card). Cards on file show their `CardLogo`; missing ones a dashed "+ Payment", "+ Insurance" or "+ Medicare" chip. Pass `onOpenCard` and `onAddCard` to make the chips buttons. Map the API’s wallet cards into `cards` in the app.',
      },
    },
  },
  args: {
    cards: {
      payment_method: { brand: 'visa' },
      health_fund_card: { brand: 'BUPA' },
      medicare_card: {},
    },
    onOpenCard: fn(),
    onAddCard: fn(),
  },
} satisfies Meta<typeof HalthCardsPill>;

export default meta;
type Story = StoryObj<typeof meta>;

export const AllCards: Story = { name: 'All cards' };

export const SomeCardsMissing: Story = {
  name: 'Some cards missing',
  args: { cards: { payment_method: { brand: 'mastercard' } } },
};

export const NoCards: Story = { name: 'No cards', args: { cards: {} } };

export const ReadOnly: Story = {
  name: 'Read only',
  args: {
    cards: { payment_method: { brand: 'visa' }, medicare_card: {} },
    onOpenCard: undefined,
    onAddCard: undefined,
  },
};

export const ClientOnHalth: Story = {
  name: 'Client on HaltH',
  args: { isMember: true, cards: { payment_method: { brand: 'amex' }, health_fund_card: { brand: 'TEST' } } },
};

export const InviteClient: Story = {
  name: 'Invite client',
  args: {
    isMember: false,
    cards: {},
    invite: (
      <Button size="xs" variant="secondary" onPress={fn()}>
        Invite to HaltH
      </Button>
    ),
  },
};
