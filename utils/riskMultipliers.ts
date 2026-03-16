import { Risks } from "@/types/enums";

export function riskMultipliers(
  risk: Risks,
  length: number,
): (number | "Lost")[] {
  switch (risk) {
    case Risks.Low: {
      const arr: (number | "Lost")[] = ["Lost", 1, 2, 1, 2.5, 1.5];
      return arr.slice(0, length);
    }
    case Risks.Medium: {
      const arr: (number | "Lost")[] = ["Lost", 3, 5, "Lost", 6, 1.5];
      return arr.slice(0, length);
    }
    case Risks.High: {
      const arr: (number | "Lost")[] = ["Lost", "Lost", 25, "Lost", 50, "Lost"];
      return arr.slice(0, length);
    }
    case Risks.Classic: {
      const arr: (number | "Lost")[] = ["Lost", 3.5, 4, "Lost", 10, 7];
      return arr.slice(0, length);
    }
    default:
      return Array.from({ length }, () => 1);
  }
}
