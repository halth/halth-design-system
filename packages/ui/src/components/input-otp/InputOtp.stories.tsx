import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';

import { InputOtp } from './InputOtp';

const meta = {
  title: 'Components/InputOtp',
  component: InputOtp,
  tags: ['autodocs'],
  args: {
    length: 4,
    label: 'Code',
    description: 'Sent to •••• 006',
    onChange: fn(),
    onComplete: fn(),
  },
} satisfies Meta<typeof InputOtp>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Compact: Story = {};

export const Fill: Story = { args: { layout: 'fill' } };

export const SixDigits: Story = { args: { length: 6 } };

export const Invalid: Story = {
  args: { value: '1234', isInvalid: true, errorMessage: 'That code is not right. Request a new one.' },
};

export const Disabled: Story = { args: { isDisabled: true } };

export const Mobile: Story = {
  args: { layout: 'fill' },
  globals: { viewport: { value: 'mobile', isRotated: false } },
};

export const AllVariants: Story = {
  name: 'All variants',
  render: (args) => (
    <div className="flex flex-col gap-6">
      <InputOtp {...args} />
      <InputOtp {...args} layout="fill" />
      <InputOtp {...args} isInvalid errorMessage="That code is not right. Request a new one." />
    </div>
  ),
};
