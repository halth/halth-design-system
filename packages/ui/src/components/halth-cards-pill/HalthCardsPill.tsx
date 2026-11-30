import type { ReactNode } from 'react';

import { cn } from '../../lib/cn';
import { AttributeChip } from '../attribute-chip';
import { CardLogo } from '../card-logo';
import { Typography } from '../typography';

/** The HaltH logomark at the start of the pill. */
export const HALTH_LOGOMARK_URL = 'https://static.halth.com/assets/logo/halth-green.png';

/** The wallet cards the pill shows, in order. Values match the API's `WalletCardType`. */
export const HALTH_CARDS_PILL_CARD_TYPES = ['payment_method', 'health_fund_card', 'medicare_card'] as const;

export type HalthCardsPillCardType = (typeof HALTH_CARDS_PILL_CARD_TYPES)[number];

/** Cards on file, keyed by type. `brand` is the payment brand (`visa`) or health fund ID (`BUPA`). */
export type HalthCardsPillCards = Partial<Record<HalthCardsPillCardType, { brand?: string }>>;

const CARD_LABELS: Record<HalthCardsPillCardType, { onFile: string; missing: string }> = {
  payment_method: { onFile: 'Payment method', missing: 'Payment' },
  health_fund_card: { onFile: 'Health fund card', missing: 'Insurance' },
  medicare_card: { onFile: 'Medicare card', missing: 'Medicare' },
};

export interface HalthCardsPillProps {
  cards: HalthCardsPillCards;
  /** Opens a card that is on file, e.g. at the matching checkout step. */
  onOpenCard?: (type: HalthCardsPillCardType) => void;
  /** Adds a missing card. Without it, missing cards still show but can't be pressed. */
  onAddCard?: (type: HalthCardsPillCardType) => void;
  /**
   * Whether the person is a HaltH member, for the logomark's alt text ("On HaltH" or
   * "Not on HaltH yet"). Leave it unset when it's the member's own wallet.
   */
  isMember?: boolean;
  /** Shown instead of the card chips when there are no cards at all, e.g. an invite button. */
  invite?: ReactNode;
  className?: string;
}

function logomarkAlt(isMember: boolean | undefined) {
  if (isMember === undefined) return 'HaltH wallet';
  return isMember ? 'On HaltH' : 'Not on HaltH yet';
}

/**
 * Someone's HaltH wallet at a glance: the HaltH logomark, then a chip per card.
 * Cards on file show their `CardLogo`; missing ones a dashed "+ Insurance" etc.
 */
export function HalthCardsPill({ cards, onOpenCard, onAddCard, isMember, invite, className }: HalthCardsPillProps) {
  const hasAnyCard = HALTH_CARDS_PILL_CARD_TYPES.some((type) => cards[type]);

  return (
    <div
      className={cn(
        'flex w-fit flex-wrap items-center gap-1.5 rounded-pill bg-brand-green-75 px-2 py-1.5',
        className
      )}
    >
      <img src={HALTH_LOGOMARK_URL} alt={logomarkAlt(isMember)} className="mr-0.5 ml-1 h-[19px] w-8 object-contain" />
      {!hasAnyCard && invite
        ? invite
        : HALTH_CARDS_PILL_CARD_TYPES.map((type) =>
            cards[type] ? (
              <AttributeChip
                key={type}
                label={CARD_LABELS[type].onFile}
                onPress={onOpenCard && (() => onOpenCard(type))}
                className="border-transparent"
              >
                <CardLogo type={type} brand={cards[type]?.brand} />
              </AttributeChip>
            ) : (
              <MissingCardChip key={type} type={type} onPress={onAddCard && (() => onAddCard(type))} />
            )
          )}
    </div>
  );
}

function MissingCardChip({ type, onPress }: { type: HalthCardsPillCardType; onPress?: () => void }) {
  const label = CARD_LABELS[type].missing;

  return (
    <AttributeChip
      label={`Add ${label.toLowerCase()} details`}
      onPress={onPress}
      className="w-auto border-dashed border-primary bg-transparent px-2 [--button-bg:transparent]"
    >
      <Typography as="span" variant="caption" weight="medium" tone="brand">
        {`+ ${label}`}
      </Typography>
    </AttributeChip>
  );
}
