import { useBottomState } from "@/hooks/useBottomState";

import styles from "./bottomRow.module.scss";

type Props = {
  index: number;
  multiplier?: string;
};

export const BottomRowMultiplier: React.FC<Props> = ({ index, multiplier }) => {
  const { displayMultiplier, isLost, isWinner } = useBottomState({
    fallbackMultiplier: multiplier,
    index,
  });

  return (
    <div className={styles["gameBoardRowContainer"]}>
      <div style={{ height: 200, width: "100%" }} />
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
