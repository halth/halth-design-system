import { type ReactNode, useId } from 'react';

import { InputOTP as HeroInputOTP, REGEXP_ONLY_DIGITS } from '@heroui/react';

import { cn } from '../../lib/cn';
import { FIELD_DESCRIPTION_CLASS, FIELD_ERROR_CLASS, FIELD_LABEL_CLASS } from '../../lib/field';
import { typographyVariants } from '../typography';

export interface InputOtpProps {
  /** How many digits, e.g. 4 for an SMS sign-in code. */
  length: number;
  value?: string;
  onChange?: (value: string) => void;
  /** Called once every slot is filled, e.g. to verify the code without a button press. */
  onComplete?: (value: string) => void;
  /** Shown above the slots. Without one, pass `aria-label`. */
  label?: ReactNode;
  'aria-label'?: string;
  /** Help text under the slots, e.g. "Sent to •••• 006". */
  description?: ReactNode;
  /** Shown instead of the description while `isInvalid`. */
  errorMessage?: ReactNode;
  isInvalid?: boolean;
  isDisabled?: boolean;
  autoFocus?: boolean;
  /** `fill` stretches the slots across the width. Defaults to `compact`. */
  layout?: 'compact' | 'fill';
  /** Width and placement only. */
  className?: string;
}

/** A one-time code entered one digit per slot, as used for SMS sign-in. */
export function InputOtp({
  length,
  label,
  description,
  errorMessage,
  isInvalid,
  layout = 'compact',
  className,
  ...props
}: InputOtpProps) {
  const id = useId();
  const labelId = `${id}-label`;
  const helpId = `${id}-help`;
  const help = isInvalid && errorMessage ? errorMessage : description;
  const isFill = layout === 'fill';

  return (
    <div className={cn('flex flex-col gap-1', !isFill && 'items-center', className)}>
      {label && (
        <span id={labelId} className={FIELD_LABEL_CLASS}>
          {label}
        </span>
      )}
      <HeroInputOTP
        {...props}
        maxLength={length}
        pattern={REGEXP_ONLY_DIGITS}
        inputMode="numeric"
        isInvalid={isInvalid}
        aria-labelledby={label ? labelId : undefined}
        aria-describedby={help ? helpId : undefined}
        className={isFill ? 'w-full' : 'justify-center'}
      >
        <HeroInputOTP.Group className={cn('gap-3', isFill && 'w-full')}>
          {Array.from({ length }, (_, index) => (
            <HeroInputOTP.Slot
              key={index}
              index={index}
              className={cn(
                'h-14 rounded-tile border-none bg-secondary text-primary shadow-none',
                typographyVariants({ variant: 'subtitle', weight: 'semibold' }),
                isFill ? 'flex-1' : 'w-12 flex-none'
              )}
            />
          ))}
        </HeroInputOTP.Group>
      </HeroInputOTP>
      {help && (
        <span
          id={helpId}
          className={isInvalid && errorMessage ? FIELD_ERROR_CLASS : FIELD_DESCRIPTION_CLASS}
        >
          {help}
        </span>
      )}
    </div>
  );
}
