import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { StaticImageData } from "next/image";

import { Card } from "@/components/UIkit/Card/Card";
import { useBottomState } from "@/hooks/useBottomState";
import { useGameStore } from "@/store/gameStore";

import styles from "./bottomRow.module.scss";

type Props = {
  id: number;
  image: StaticImageData;
  index: number;
  disabled: boolean;
};

export const SortableBottomRow: React.FC<Props> = ({
  disabled,
  id,
  image,
  index,
}) => {
  const { disabled: slotDisabled, isSelected } = useBottomState({
    index,
  });

  const selectBottomIndex = useGameStore((state) => state.selectBottomIndex);

  const {
    attributes,
    isDragging,
    listeners,
    setNodeRef,
    transform,
    transition,
  } = useSortable({
    animateLayoutChanges: () => false,
    disabled,
    id,
  });

  const style = {
    cursor: disabled ? "not-allowed" : isDragging ? "grabbing" : "grab",
    opacity: isDragging ? 0.7 : 1,
    transform: CSS.Transform.toString(transform),
    transition: transition ? `${transition}, opacity 0.2s` : "opacity 0.2s",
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
        onClick={() => {
          if (disabled || slotDisabled || isDragging) return;
          selectBottomIndex(index);
        }}
        {...attributes}
        {...(!disabled ? listeners : {})}
      >
        <Card
          backgroundImage={image}
          reversed={true}
          index={index}
          active={isSelected || isDragging}
        />
      </div>
    </div>
  );
};
