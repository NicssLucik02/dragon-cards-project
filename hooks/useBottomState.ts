import { useGameStore } from "@/store/gameStore";

type UseBottomSlotStateProps = {
  index: number;
  fallbackMultiplier?: string;
};

export const useBottomState = ({
  fallbackMultiplier,
  index,
}: UseBottomSlotStateProps) => {
  const {
    awaitRevealSound,
    bottomRow,
    isRevealing,
    isShuffling,
    losingIndices,
    selectedBottomIndex,
    winningIndices,
  } = useGameStore();

  const displayMultiplier = bottomRow[index]?.multiplier ?? fallbackMultiplier;
  const isWinner = winningIndices.includes(index);
  const isLost = losingIndices.includes(index);
  const isSelected = selectedBottomIndex === index;
  const disabled = isShuffling || isRevealing || awaitRevealSound;

  return {
    disabled,
    displayMultiplier,
    isLost,
    isSelected,
    isWinner,
  };
};
