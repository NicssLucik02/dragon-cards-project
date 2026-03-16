import { topRow } from "@/constants/constants";
import { GAME_CONFIG } from "@/constants/gameConfig";
import { GameStore } from "@/types/types";
import { calculateWin } from "@/utils/calculateWin";

type SetFn = (
  partial: Partial<GameStore> | ((state: GameStore) => Partial<GameStore>),
) => void;

export const shuffleActions = (set: SetFn, get: () => GameStore) => ({
  revealNextTopCard: () => {
    const state = get();
    if (state.revealIndex >= state.topCards.length) {
      if (state.revealIntervalId) clearInterval(state.revealIntervalId);
      const result = calculateWin(get);
      set({
        balance: result.newBalance ?? state.balance,
        isRevealing: false,
        losingIndices: result.losingIndices,
        revealIntervalId: null,
        winAmount: result.winAmount,
        winningIndices: result.winningIndices,
      });
      return;
    }

    const newCards = [...state.topCards];
    newCards[state.revealIndex] = {
      ...newCards[state.revealIndex],
      flipped: true,
    };
    set({ revealIndex: state.revealIndex + 1, topCards: newCards });
  },

  shuffleTopRow: () => {
    const { revealIntervalId } = get();
    if (revealIntervalId) clearInterval(revealIntervalId);
    const arr = [...topRow];
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    set({
      awaitRevealSound: false,
      isRevealing: false,
      isShuffling: true,
      losingIndices: [],
      revealIndex: 0,
      selectedBottomIndex: null,
      topCards: arr.map((c) => ({ ...c, flipped: false })),
      winAmount: 0,
      winningIndices: [],
    });
    setTimeout(() => {
      set({ awaitRevealSound: true, isShuffling: false });
    }, GAME_CONFIG.SHUFFLE_DELAY_MS);
  },

  startRevealing: () => {
    const { isRevealing, revealIntervalId } = get();
    if (revealIntervalId) clearInterval(revealIntervalId);
    if (isRevealing) return;
    const interval = setInterval(() => {
      get().revealNextTopCard();
    }, GAME_CONFIG.REVEAL_INTERVAL_MS);
    set({
      awaitRevealSound: false,
      isRevealing: true,
      revealIntervalId: interval,
    });
  },
});
