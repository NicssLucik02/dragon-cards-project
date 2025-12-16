import { GameStore } from "@/types/types";
import { divide, multiply } from "@/utils/calculateBet";

type SetFn = (
  partial: Partial<GameStore> | ((state: GameStore) => Partial<GameStore>),
) => void;

export const betActions = (set: SetFn, get: () => GameStore) => ({
  divideBet: () => {
    set({ betAmount: divide(get().betAmount).toString() });
  },

  maxBet: () => {
    set({ betAmount: "1000" });
  },

  multiplyBet: () => {
    set({ betAmount: multiply(get().betAmount) });
  },

  setBetAmount: (event: React.ChangeEvent<HTMLInputElement>) => {
    let newValue = Number(event.target.value);

    if (newValue >= 1000) {
      newValue = 1000;
    } else if (newValue < 1) {
      set({ betAmount: "1" });
      return;
    }

    set({ betAmount: newValue.toString() });
  },
});
