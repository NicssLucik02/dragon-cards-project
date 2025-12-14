"use client";
import { useDragonIntro } from "@/hooks/useDragonIntro";
import { useMediaBreakpoint } from "@/hooks/useMediaBreakpoint";

import { PanelBalance } from "../UIkit/PanelBalance/PanelBalance";

import { BetPanel } from "./BetPanel/BetPanel";
import styles from "./dragonGame.module.scss";
import { DragonIntro } from "./DragonIntro/DragonIntro";
import { GameBoard } from "./GameBoard/GameBoard";

export const DragonGame = () => {
  const isSmall = useMediaBreakpoint();
  const [mounted, isIntroFinished, particles] = useDragonIntro();

  return (
    <>
      {mounted && (
        <DragonIntro
          mounted={mounted}
          isIntroFinished={isIntroFinished}
          particles={particles}
        />
      )}
      {isIntroFinished && (
        <section className={styles["dragonGame"]}>
          {isSmall && <PanelBalance />}
          <BetPanel isSmall={isSmall} />
          <GameBoard />
        </section>
      )}
    </>
  );
};
