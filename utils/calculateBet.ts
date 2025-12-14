export const divide = (betAmount: string) => {
  const calculateBet = Number(betAmount) / 2;
  if (calculateBet <= 0) {
    return "0";
  } else {
    return calculateBet.toFixed(2).toString();
  }
};

export const multiply = (betAmount: string) => {
  const calculateBet = Number(betAmount) * 2;
  if (calculateBet > 1000) {
    return "1000";
  } else {
    return calculateBet.toFixed(2).toString();
  }
};
