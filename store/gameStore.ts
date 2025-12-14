import { create } from "zustand";
import { persist } from "zustand/middleware";

import {
  bottomRow as bottomRowConst,
  topRow as topRowConst,
} from "@/constants/constants";
import { Risks } from "@/types/enums";
import { GameStore } from "@/types/types";
import { riskMultipliers } from "@/utils/riskMultipliers";

import { betActions } from "./actions/betActions";
import { betFlowActions } from "./actions/betFlowActions";
import { initActions } from "./actions/initActions";
import { riskActions } from "./actions/riskActions";
import { shuffleActions } from "./actions/shuffleAction";
import { swapActions } from "./actions/swapActions";

export const useGameStore = create<GameStore>()(
  persist(
    (set, get) => ({
      activeRisk: Risks.Low,
      awaitRevealSound: false,
      balance: 1000,
      betAmount: "1.00",
      bottomRow: bottomRowConst.map((c, i) => {
        const ms = riskMultipliers(Risks.Low, bottomRowConst.length);
        const v = ms[i] as number | "Lost";
        return { ...c, multiplier: typeof v === "number" ? `${v}x` : "Lost" };
      }),
      isRevealing: false,
      isShuffling: false,
      isSoundEnabled: true,
      losingIndices: [],
      revealIndex: 0,
      revealIntervalId: null,
      selectedBottomIndex: null,
      swappingIndices: null,
      toggleSound: () => {
        const current = get().isSoundEnabled;
        set({ isSoundEnabled: !current });
      },
      topCards: topRowConst.map((c) => ({ ...c, flipped: false })),
      winAmount: 0,
      winningIndices: [],

      ...betActions(set, get),
      ...riskActions(set),
      ...initActions(set, get),
      ...shuffleActions(set, get),
      ...betFlowActions(set, get),
      ...swapActions(set, get),
    }),

    {
      name: "game-storage",
      partialize: (state) => ({
        balance: state.balance,
        isSoundEnabled: state.isSoundEnabled,
      }),
    },
  ),
);
