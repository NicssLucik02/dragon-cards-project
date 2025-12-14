import { GameStore } from "@/types/types";

export function calculateWin(get: () => GameStore) {
  const state = get();
  const matches: number[] = [];
  for (let i = 0; i < state.topCards.length; i++) {
    if (state.topCards[i].image === state.bottomRow[i].image) {
      matches.push(i);
    }
  }

  const bet = Number(state.betAmount) || 0;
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

  let payout = 0;
  const winners: number[] = [];
  matches.forEach((i) => {
    const multStr = state.bottomRow[i].multiplier ?? "Lost";
    const m = parseFloat(multStr);
    if (!isNaN(m) && m > 0) {
      payout += bet * m;
      winners.push(i);
    }
  });

  return {
    losingIndices: [],
    newBalance: state.balance + payout,
    winAmount: payout,
    winningIndices: winners,
  };
}
