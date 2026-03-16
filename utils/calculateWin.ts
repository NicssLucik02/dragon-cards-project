import { GameStore } from "@/types/types";

export function calculateWin(get: () => GameStore) {
  const state = get();
  const matches: number[] = [];
  for (let i = 0; i < state.topCards.length; i++) {
    if (state.topCards[i].image === state.bottomRow[i].image) {
      matches.push(i);
    }
  }

  const betAmountCents = state.betAmountCents;
  const lostMatches = matches.filter(
    (i) => (state.bottomRow[i].multiplier ?? "Lost") === "Lost",
  );
  if (lostMatches.length > 0) {
    return {
      losingIndices: lostMatches,
      newBalance: state.balance,
      winAmount: 0,
      winningIndices: [],
    };
  }

  let payoutCents = 0;
  const winners: number[] = [];
  matches.forEach((i) => {
    const multStr = state.bottomRow[i].multiplier ?? "Lost";
    const m = parseFloat(multStr);
    if (!isNaN(m) && m > 0) {
      payoutCents += Math.round(betAmountCents * m);
      winners.push(i);
    }
  });

  return {
    losingIndices: [],
    newBalance: state.balance + payoutCents / 100,
    winAmount: payoutCents / 100,
    winningIndices: winners,
  };
}
