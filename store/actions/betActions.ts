import { GameStore } from "@/types/types";
import { divide, formatBetAmount, multiply } from "@/utils/calculateBet";

type SetFn = (
  partial: Partial<GameStore> | ((state: GameStore) => Partial<GameStore>),
) => void;

export const betActions = (set: SetFn, get: () => GameStore) => ({
  divideBet: () => {
    const betAmountCents = divide(get().betAmountCents);
    set({
      betAmount: formatBetAmount(betAmountCents),
      betAmountCents,
    });
  },

  maxBet: () => {
    const betAmountCents = 100000;
    set({
      betAmount: formatBetAmount(betAmountCents),
      betAmountCents,
    });
  },

  multiplyBet: () => {
    const betAmountCents = multiply(get().betAmountCents);
    set({
      betAmount: formatBetAmount(betAmountCents),
      betAmountCents,
    });
  },

  setBetAmount: (event: React.ChangeEvent<HTMLInputElement>) => {
    const next = Number(event.target.value);

    if (!Number.isFinite(next)) {
      set({
        betAmount: "1.00",
        betAmountCents: 100,
      });
      return;
    }

    let betAmountCents = Math.round(next * 100);
    if (betAmountCents > 100000) betAmountCents = 100000;
    if (betAmountCents < 100) betAmountCents = 100;

    set({
      betAmount: formatBetAmount(betAmountCents),
      betAmountCents,
    });
  },
});
