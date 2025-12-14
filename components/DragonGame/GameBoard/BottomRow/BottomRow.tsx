import { StaticImageData } from "next/image";
import { useRef } from "react";

import { Card } from "@/components/UIkit/Card/Card";
import { useBottomState } from "@/hooks/useBottomState";
import { useSwapAnimation } from "@/hooks/useSwapAnimation";
import { useGameStore } from "@/store/gameStore";

import styles from "./bottomRow.module.scss";

type Props = {
  image: StaticImageData;
  multiplier?: string;
  index: number;
};

export const BottomRow: React.FC<Props> = ({ image, index, multiplier }) => {
  const { selectOrSwapBottom, swappingIndices } = useGameStore();

  const { disabled, displayMultiplier, isLost, isSelected, isWinner } =
    useBottomState({
      fallbackMultiplier: multiplier,
      index,
    });
  const ref = useRef<HTMLDivElement>(null);
  const { isSwapping, style } = useSwapAnimation({
    containerRef: ref,
    index,
    swappingIndices,
  });

  const handleClick = () => {
    if (!disabled) {
      selectOrSwapBottom(index);
    }
  };

  return (
    <div
      ref={ref}
      data-bottom-index={index}
      className={`${styles["gameBoardRowContainer"]} ${isSelected ? styles["selected"] : ""} ${disabled ? styles["disabled"] : ""}`}
      onClick={handleClick}
    >
      <div
        className={`${styles["cardMover"]} ${isSwapping ? styles["swapping"] : ""}`}
        style={style}
      >
        <Card
          backgroundImage={image}
          reversed={true}
          index={index}
          active={isSelected}
        />
      </div>
      {displayMultiplier && (
        <div
          className={`${styles["gameBoardRowMultiplier"]} ${isWinner ? styles["gameBoardRowMultiplierWinner"] : ""} ${isLost ? styles["lost"] : ""}`}
        >
          {displayMultiplier}
        </div>
      )}
    </div>
  );
};
