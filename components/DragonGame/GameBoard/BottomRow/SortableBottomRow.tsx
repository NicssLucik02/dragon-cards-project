import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { StaticImageData } from "next/image";

import { Card } from "@/components/UIkit/Card/Card";
import { useBottomState } from "@/hooks/useBottomState";

import styles from "./bottomRow.module.scss";

type Props = {
  id: number;
  image: StaticImageData;
  multiplier?: string;
  index: number;
  disabled: boolean;
};

export const SortableBottomRow: React.FC<Props> = ({
  disabled,
  id,
  image,
  index,
  multiplier,
}) => {
  const { displayMultiplier, isLost, isSelected, isWinner } = useBottomState({
    fallbackMultiplier: multiplier,
    index,
  });

  const {
    attributes,
    isDragging,
    listeners,
    setNodeRef,
    transform,
    transition,
  } = useSortable({
    disabled,
    id,
  });

  const style = {
    cursor: disabled ? "not-allowed" : isDragging ? "grabbing" : "grab",
    opacity: isDragging ? 0.7 : 1,
    transform: CSS.Transform.toString(transform),
    transition: isDragging ? "transform 0ms" : transition,
    zIndex: isDragging ? 100 : 1,
  } as React.CSSProperties;

  return (
    <div
      data-bottom-index={index}
      className={`${styles["gameBoardRowContainer"]} ${isSelected ? styles["selected"] : ""} ${disabled ? styles["disabled"] : ""}`}
    >
      <div
        ref={setNodeRef}
        className={styles["cardMover"]}
        style={style}
        {...attributes}
        {...(!disabled ? listeners : {})}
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
