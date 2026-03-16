import { BoardCard, GameStore } from "@/types/types";

type SetFn = (
  partial: Partial<GameStore> | ((state: GameStore) => Partial<GameStore>),
) => void;

export const swapActions = (set: SetFn, get: () => GameStore) => ({
  reorderBottomRow: (newOrder: BoardCard[]) => {
    const { awaitRevealSound, isRevealing, isShuffling } = get();
    if (isShuffling || isRevealing || awaitRevealSound) return;
    set({
      bottomRow: newOrder,
      selectedBottomIndex: null,
    });
  },

  selectBottomIndex: (index: number) => {
    const { awaitRevealSound, isRevealing, isShuffling, selectedBottomIndex } =
      get();
    if (isShuffling || isRevealing || awaitRevealSound) return;
    set({
      selectedBottomIndex: selectedBottomIndex === index ? null : index,
    });
  },
});
