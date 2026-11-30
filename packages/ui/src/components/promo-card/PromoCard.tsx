import type { ReactNode } from 'react';

import { cn } from '../../lib/cn';
import { INTERACTIVE_CARD_CLASS } from '../card/Card';
import { Typography } from '../typography';

export interface PromoCardProps {
  href: string;
  /** The square artwork on the left, e.g. an `<img>` with `size-full object-cover`. Decorative. */
  tile: ReactNode;
  /** One line, cut off with an ellipsis. */
  title: string;
  /** Up to two lines, in brand green. */
  subtitle: string;
  /** Opens the link in a new tab, for pages outside the app (e.g. halth.com). */
  isExternal?: boolean;
  className?: string;
}

/**
 * A compact link card: 88px square artwork on the left, a title and a two-line subtitle.
 * Sized to sit in a list with booking cards, e.g. "More from HaltH" on the member Home.
 */
export function PromoCard({ href, tile, title, subtitle, isExternal = false, className }: PromoCardProps) {
  return (
    <a
      href={href}
      {...(isExternal && { target: '_blank', rel: 'noopener noreferrer' })}
      className={cn(
        INTERACTIVE_CARD_CLASS,
        'flex min-h-24 gap-3 border border-border p-2 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset',
        className
      )}
    >
      <div aria-hidden className="relative size-22 shrink-0 overflow-hidden rounded-tile">
        {tile}
      </div>
      <div className="flex min-w-0 flex-1 flex-col justify-center gap-0.5">
        <Typography as="span" variant="body" weight="medium" className="line-clamp-1">
          {title}
        </Typography>
        <Typography as="span" variant="bodySmall" weight="medium" tone="brand" className="line-clamp-2">
          {subtitle}
        </Typography>
        {isExternal && <span className="sr-only">(opens in a new tab)</span>}
      </div>
    </a>
  );
}
