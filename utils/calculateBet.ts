const MIN_BET_CENTS = 100;
const MAX_BET_CENTS = 100000;

export const formatBetAmount = (betAmountCents: number) =>
  (betAmountCents / 100).toFixed(2);

export const divide = (betAmountCents: number) =>
  Math.max(MIN_BET_CENTS, Math.round(betAmountCents / 2));

export const multiply = (betAmountCents: number) =>
  Math.min(MAX_BET_CENTS, betAmountCents * 2);
