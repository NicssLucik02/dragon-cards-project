import { Risks } from "@/types/enums";
import { BoardCard, GameStore } from "@/types/types";
import { riskMultipliers } from "@/utils/riskMultipliers";

type SetFn = (
  partial: Partial<GameStore> | ((state: GameStore) => Partial<GameStore>),
) => void;

export const riskActions = (set: SetFn) => ({
  setActiveRisk: (risk: Risks) => {
    set((state: GameStore) => {
      const ms = riskMultipliers(risk, state.bottomRow.length);
      const updated = state.bottomRow.map((c: BoardCard, i: number) => {
        const v = ms[i] as number | "Lost";
        return { ...c, multiplier: typeof v === "number" ? `${v}x` : "Lost" };
      });
      return { activeRisk: risk, bottomRow: updated };
    });
  },
});
