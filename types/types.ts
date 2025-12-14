import { StaticImageData } from "next/image";

import { Risks } from "./enums";

export type BoardCard = {
  id: number;
  image: StaticImageData;
  multiplier?: string;
};

export type TopCard = BoardCard & { flipped: boolean };

export type GameStore = {
  betAmount: string;
  balance: number;
  activeRisk: Risks;

  topCards: TopCard[];
  bottomRow: BoardCard[];
  isShuffling: boolean;
  isRevealing: boolean;
  winAmount: number;
  revealIntervalId?: NodeJS.Timeout | null;
  revealIndex: number;
  winningIndices: number[];
  losingIndices: number[];
  awaitRevealSound: boolean;
  selectedBottomIndex: number | null;
  swappingIndices: [number, number] | null;
  isSoundEnabled: boolean;
  toggleSound: () => void;

  setBetAmount: (event: React.ChangeEvent<HTMLInputElement>) => void;
  divideBet: () => void;
  multiplyBet: () => void;
  maxBet: () => void;

  setActiveRisk: (risk: Risks) => void;

  initTopRow: () => void;
  shuffleTopRow: () => void;
  startRevealing: () => void;
  revealNextTopCard: () => void;

  resetGame: () => void;
  startBetFlow: () => void;
  selectOrSwapBottom: (index: number) => void;
};
