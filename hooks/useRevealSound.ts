import { useEffect, useRef } from "react";

import { useGameStore } from "@/store/gameStore";
import { SoundKey } from "@/types/enums";

import { useGameSounds } from "./useGameSound";

export const useRevealSound = () => {
  const {
    awaitRevealSound,
    isRevealing,
    isShuffling,
    revealIndex,
    startRevealing,
    winAmount,
  } = useGameStore();
  const { playSound } = useGameSounds();
  const wasRevealingRef = useRef(false);
  const prevRevealIndexRef = useRef(0);

  useEffect(() => {
    if (isShuffling) playSound(SoundKey.Shuffle);
  }, [isShuffling, playSound]);

  useEffect(() => {
    if (awaitRevealSound) {
      startRevealing();
    }
  }, [awaitRevealSound, startRevealing]);

  useEffect(() => {
    if (isRevealing && revealIndex > prevRevealIndexRef.current) {
      playSound(SoundKey.Flip);
    }
    prevRevealIndexRef.current = revealIndex;
  }, [revealIndex, isRevealing, playSound]);

  useEffect(() => {
    if (!isRevealing && wasRevealingRef.current && winAmount > 0) {
      playSound(SoundKey.Result);
    }
    wasRevealingRef.current = isRevealing;
  }, [isRevealing, winAmount, playSound]);
};
