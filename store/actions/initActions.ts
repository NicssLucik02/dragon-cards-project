import { topRow, bottomRow } from "@/constants/constants";
import { GameStore } from "@/types/types";
import { riskMultipliers } from "@/utils/riskMultipliers";

type SetFn = (
  partial: Partial<GameStore> | ((state: GameStore) => Partial<GameStore>),
) => void;

export const initActions = (set: SetFn, get: () => GameStore) => ({
  initTopRow: () => {
    const { revealIntervalId } = get();
    if (revealIntervalId) clearInterval(revealIntervalId);
    const ms = riskMultipliers(get().activeRisk, bottomRow.length);
    set({
      awaitRevealSound: false,
      bottomRow: bottomRow.map((c, i) => {
        const v = ms[i] as number | "Lost";
        return { ...c, multiplier: typeof v === "number" ? `${v}x` : "Lost" };
      }),
      isRevealing: false,
      isShuffling: false,
      losingIndices: [],
      revealIndex: 0,
      revealIntervalId: null,
      topCards: topRow.map((c) => ({ ...c, flipped: false })),
      winAmount: 0,
      winningIndices: [],
    });
  },

  resetGame: () => {
    const { revealIntervalId } = get();
    if (revealIntervalId) clearInterval(revealIntervalId);
    get().initTopRow();
  },
});
