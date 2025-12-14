import { useCallback, useEffect, useRef } from "react";

import { useGameStore } from "@/store/gameStore";
import { SoundKey } from "@/types/enums";

const soundMap: Record<SoundKey, string> = {
  [SoundKey.Bet]: "/sounds/bet.mp3",
  [SoundKey.Click]: "/sounds/click.wav",
  [SoundKey.Flip]: "/sounds/card-flip.mp3",
  [SoundKey.Result]: "/sounds/result.mp3",
  [SoundKey.Reveal]: "/sounds/reveal.mp3",
  [SoundKey.Shuffle]: "/sounds/card-flip.mp3",
};

export const useGameSounds = () => {
  const { isSoundEnabled, toggleSound } = useGameStore();
  const audioRefs = useRef<Record<SoundKey, HTMLAudioElement | null>>({
    [SoundKey.Bet]: null,
    [SoundKey.Click]: null,
    [SoundKey.Flip]: null,
    [SoundKey.Result]: null,
    [SoundKey.Reveal]: null,
    [SoundKey.Shuffle]: null,
  });

  useEffect(() => {
    Object.entries(soundMap).forEach(([key, src]) => {
      const audio = new Audio(src);
      audio.preload = "auto";
      audio.volume = 0.6;
      audioRefs.current[key as SoundKey] = audio;
    });

    const currentAudios = audioRefs.current;
    return () => {
      Object.values(currentAudios).forEach((audio) => {
        if (audio) {
          audio.pause();
          audio.src = "";
        }
      });
    };
  }, []);

  const playSound = useCallback(
    (key: SoundKey) => {
      if (!isSoundEnabled) return;

      const audio = audioRefs.current[key];
      if (audio) {
        audio.currentTime = 0;
        audio.play().catch(() => {});
      }
    },
    [isSoundEnabled],
  );

  const playSoundAndWait = useCallback(
    async (key: SoundKey) => {
      if (!isSoundEnabled) return;
      const audio = audioRefs.current[key];
      if (!audio) return;
      audio.currentTime = 0;
      await audio.play().catch(() => {});
      await new Promise<void>((resolve) => {
        const handler = () => resolve();
        audio.addEventListener("ended", handler, { once: true });
      });
    },
    [isSoundEnabled],
  );

  const clickSound = () => {
    playSound(SoundKey.Click);
    toggleSound();
  };

  return {
    clickSound,
    isSoundEnabled,
    playSound,
    playSoundAndWait,
    toggleSound,
  };
};
