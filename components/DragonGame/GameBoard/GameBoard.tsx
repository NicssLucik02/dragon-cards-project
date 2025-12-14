import { Card } from "@/components/UIkit/Card/Card";
import { VolumeButton } from "@/components/UIkit/VolumeButton/VolumeButton";
import { useRevealSound } from "@/hooks/useRevealSound";
import { useGameStore } from "@/store/gameStore";

import { BottomRow } from "./BottomRow/BottomRow";
import styles from "./gameBoard.module.scss";

export const GameBoard = () => {
  const { bottomRow, topCards } = useGameStore();
  useRevealSound();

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

            <div className={styles["gameBoardFieldRow"]}>
              {bottomRow.map((card, i) => (
                <BottomRow
                  key={card.id}
                  image={card.image}
                  multiplier={card.multiplier}
                  index={i}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
