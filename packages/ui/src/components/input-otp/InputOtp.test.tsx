import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import { InputOtp } from './InputOtp';

describe('InputOtp', () => {
  // input-otp checks for password manager badges, which jsdom can't lay out.
  beforeAll(() => {
    document.elementFromPoint = () => null;
  });

  it('calls onComplete once every digit is entered', async () => {
    const onComplete = vi.fn();
    render(<InputOtp length={4} label="Code" description="Sent to •••• 006" onComplete={onComplete} />);
    const input = screen.getByRole('textbox', { name: 'Code' });
    await userEvent.type(input, '12a34');
    expect(onComplete).toHaveBeenCalledWith('1234');
    expect(input).toHaveAccessibleDescription('Sent to •••• 006');
  });

  it('shows the error instead of the description while invalid', () => {
    render(
      <InputOtp
        length={4}
        aria-label="Code"
        description="Sent to •••• 006"
        errorMessage="That code is not right."
        isInvalid
      />
    );
    expect(screen.getByRole('textbox', { name: 'Code' })).toHaveAccessibleDescription('That code is not right.');
  });
});
