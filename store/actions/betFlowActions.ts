import { BoardCard, GameStore } from "@/types/types";

type SetFn = (
  partial: Partial<GameStore> | ((state: GameStore) => Partial<GameStore>),
) => void;

export const betFlowActions = (set: SetFn, get: () => GameStore) => ({
  startBetFlow: () => {
    const { balance, betAmount, isRevealing, isShuffling } = get();
    const bet = Number(betAmount) || 0;
    if (bet <= 0 || bet > balance || isShuffling || isRevealing) return;

    set({ balance: balance - bet });
    const prevTop = get().topCards;
    const closedTop = prevTop.map((c: BoardCard) => ({ ...c, flipped: false }));
    set({
      awaitRevealSound: false,
      isRevealing: false,
      isShuffling: true,
      losingIndices: [],
      topCards: closedTop,
      winAmount: 0,
      winningIndices: [],
    });
    setTimeout(() => {
      get().shuffleTopRow();
    }, 1200);
  },
});
