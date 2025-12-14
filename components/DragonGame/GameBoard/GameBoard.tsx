import {
  DndContext,
  closestCenter,
  PointerSensor,
  useSensor,
  useSensors,
} from "@dnd-kit/core";
import {
  SortableContext,
  horizontalListSortingStrategy,
} from "@dnd-kit/sortable";

import { Card } from "@/components/UIkit/Card/Card";
import { VolumeButton } from "@/components/UIkit/VolumeButton/VolumeButton";
import { useBottomDnd } from "@/hooks/useBottomDnd";
import { useRevealSound } from "@/hooks/useRevealSound";
import { useGameStore } from "@/store/gameStore";

import { SortableBottomRow } from "./BottomRow/SortableBottomRow";
import styles from "./gameBoard.module.scss";

export const GameBoard = () => {
  const { topCards } = useGameStore();
  useRevealSound();

  const { bottomRow, disabled, handleDragEnd, ids } = useBottomDnd();

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8,
      },
    }),
  );

  return (
    <div className={styles["gameBoard"]}>
      <VolumeButton />

      <div className={styles["gameBoardContainer"]}>
        <div className={styles["gameBoardField"]}>
          <div className={styles["gameBoardFieldRows"]}>
            <div className={styles["gameBoardFieldRow"]}>
              {topCards.map((card) => (
                <Card
                  key={card.id}
                  backgroundImage={card.image}
                  reversed={card.flipped}
                  hoverable={false}
                />
              ))}
            </div>

            <DndContext
              sensors={sensors}
              collisionDetection={closestCenter}
              onDragEnd={handleDragEnd}
            >
              <SortableContext
                items={ids}
                strategy={horizontalListSortingStrategy}
              >
                <div className={styles["gameBoardFieldRow"]}>
                  {bottomRow.map((card, i) => (
                    <SortableBottomRow
                      key={card.id}
                      id={card.id}
                      image={card.image}
                      multiplier={card.multiplier}
                      index={i}
                      disabled={disabled}
                    />
                  ))}
                </div>
              </SortableContext>
            </DndContext>
          </div>
        </div>
      </div>
    </div>
  );
};
