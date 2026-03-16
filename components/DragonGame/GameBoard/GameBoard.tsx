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

import { BottomRowMultiplier } from "./BottomRow/BottomRowMultiplier";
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

            <div style={{ position: "relative" }}>
              <div
                className={styles["gameBoardFieldRow"]}
                style={{
                  height: "100%",
                  left: 0,
                  pointerEvents: "none",
                  position: "absolute",
                  top: 0,
                  width: "100%",
                  zIndex: 0,
                }}
              >
                {bottomRow.map((card, i) => (
                  <BottomRowMultiplier
                    key={i}
                    index={i}
                    multiplier={card.multiplier}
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
                  <div
                    className={styles["gameBoardFieldRow"]}
                    style={{ position: "relative", zIndex: 1 }}
                  >
                    {bottomRow.map((card, i) => (
                      <SortableBottomRow
                        key={card.id}
                        id={card.id}
                        image={card.image}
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
    </div>
  );
};
