import { useEffect, useRef, useState } from "react";

import { GAME_CONFIG } from "@/constants/gameConfig";
import { SoundKey } from "@/types/enums";

import { useGameSounds } from "./useGameSound";

export const useDragonIntro = () => {
  const [isIntroFinished, setIsIntroFinished] = useState(false);
  const [mounted, setMounted] = useState(false);
  const { playSound } = useGameSounds();
  const introTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  type Particle = {
    tx: number;
    ty: number;
    delay: number;
    ix: number;
    iy: number;
    irot: number;
  };

  const [particles, setParticles] = useState<Particle[]>([]);

  useEffect(() => {
    let rafId = 0;
    rafId = requestAnimationFrame(() => setMounted(true));
    playSound(SoundKey.Reveal);
    if (introTimeoutRef.current) clearTimeout(introTimeoutRef.current);
    introTimeoutRef.current = setTimeout(
      () => setIsIntroFinished(true),
      GAME_CONFIG.INTRO_DURATION_MS,
    );
    return () => {
      cancelAnimationFrame(rafId);
      if (introTimeoutRef.current) clearTimeout(introTimeoutRef.current);
      introTimeoutRef.current = null;
    };
  }, [playSound]);

  useEffect(() => {
    if (!mounted) return;
    const count = GAME_CONFIG.PARTICLE_COUNT;
    const radius = GAME_CONFIG.PARTICLE_RADIUS;
    const next: Particle[] = Array.from({ length: count }).map((_, i) => {
      const angle = (i / count) * Math.PI * 2;
      const tx = Math.cos(angle) * radius;
      const ty = Math.sin(angle) * radius;
      const ix = Math.random() * 1600 - 800;
      const iy = Math.random() * 1600 - 800;
      const irot = Math.random() * 360;
      return { delay: i * 0.02 + 0.1, irot, ix, iy, tx, ty };
    });
    let rafId = 0;
    rafId = requestAnimationFrame(() => setParticles(next));
    return () => cancelAnimationFrame(rafId);
  }, [mounted]);

  return [mounted, isIntroFinished, particles] as const;
};
