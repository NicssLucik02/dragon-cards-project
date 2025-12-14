import { GameStore } from "@/types/types";

type SetFn = (
  partial: Partial<GameStore> | ((state: GameStore) => Partial<GameStore>),
) => void;

export const swapActions = (set: SetFn, get: () => GameStore) => ({
  selectOrSwapBottom: (index: number) => {
    const { isRevealing, isShuffling, selectedBottomIndex } = get();
    if (isShuffling || isRevealing) return;

    if (selectedBottomIndex === null) {
      set({ selectedBottomIndex: index });
      return;
    }
    if (selectedBottomIndex === index) {
      set({ selectedBottomIndex: null });
      return;
    }

    set({ swappingIndices: [selectedBottomIndex, index] });
    setTimeout(() => {
      const state = get();
      const arr = [...state.bottomRow];
      const [a, b] = state.swappingIndices ?? [];
      if (a === undefined || b === undefined) {
        set({ selectedBottomIndex: null, swappingIndices: null });
        return;
      }
      const imageA = arr[a].image;
      const imageB = arr[b].image;
      arr[a] = { ...arr[a], image: imageB };
      arr[b] = { ...arr[b], image: imageA };
      set({ bottomRow: arr, selectedBottomIndex: null, swappingIndices: null });
    }, 200);
  },
});
