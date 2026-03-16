import { type DragEndEvent } from "@dnd-kit/core";
import { arrayMove } from "@dnd-kit/sortable";

import { useGameStore } from "@/store/gameStore";

export const useBottomDnd = () => {
  const { bottomRow, isRevealing, isShuffling, reorderBottomRow } =
    useGameStore();

  const disabled = isShuffling || isRevealing;
  const ids = bottomRow.map((c) => c.id);

  const handleDragEnd = (event: DragEndEvent) => {
    if (disabled) return;

    const { active, over } = event;
    if (!over || active.id === over.id) return;

    const oldIndex = bottomRow.findIndex((card) => card.id === active.id);
    const newIndex = bottomRow.findIndex((card) => card.id === over.id);

    if (oldIndex === -1 || newIndex === -1) return;

    const newOrder = arrayMove(bottomRow, oldIndex, newIndex);
    const fixedOrder = newOrder.map((card, index) => ({
      ...card,
      multiplier: bottomRow[index].multiplier,
    }));

    reorderBottomRow(fixedOrder);
  };

  return {
    bottomRow,
    disabled,
    handleDragEnd,
    ids,
  };
};
