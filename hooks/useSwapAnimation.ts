import { useEffect, useState } from "react";

type UseSwapAnimationProps = {
  index: number;
  swappingIndices: [number, number] | null;
  containerRef?: React.RefObject<HTMLElement | null>;
};

export const useSwapAnimation = ({
  containerRef,
  index,
  swappingIndices,
}: UseSwapAnimationProps) => {
  const [swapX, setSwapX] = useState(0);
  const [disableTransition, setDisableTransition] = useState(false);

  const activeSwap =
    !!swappingIndices &&
    [swappingIndices[0], swappingIndices[1]].includes(index);

  useEffect(() => {
    if (!activeSwap) {
      const resetId = setTimeout(() => {
        setDisableTransition(true);
        setSwapX(0);
        requestAnimationFrame(() => {
          setDisableTransition(false);
        });
      }, 0);
      return () => clearTimeout(resetId);
    }

    const targetIndex =
      swappingIndices![0] === index ? swappingIndices![1] : swappingIndices![0];
    const currentEl =
      containerRef?.current ??
      (document.querySelector(
        `[data-bottom-index="${index}"]`,
      ) as HTMLElement | null);
    const targetEl = document.querySelector(
      `[data-bottom-index="${targetIndex}"]`,
    ) as HTMLElement | null;

    if (!currentEl || !targetEl) return;

    const fromRect = currentEl.getBoundingClientRect();
    const toRect = targetEl.getBoundingClientRect();
    const deltaX = toRect.left - fromRect.left;

    requestAnimationFrame(() => {
      setDisableTransition(false);
      setSwapX(deltaX);
    });

    return () => {};
  }, [activeSwap, swappingIndices, index, containerRef]);

  return {
    isSwapping: activeSwap,
    style: {
      transform: activeSwap ? `translateX(${swapX}px)` : undefined,
      transition: disableTransition ? "none" : "transform .2s ease",
    },
  };
};
