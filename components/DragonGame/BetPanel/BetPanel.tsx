import { InputBet } from "@/components/UIkit/InputBet/InputBet";
import { PanelBalance } from "@/components/UIkit/PanelBalance/PanelBalance";
import { PlaceBetButton } from "@/components/UIkit/PlaceBetButton/PlaceBetButton";
import { RiskButton } from "@/components/UIkit/RiskButton/RiskButton";
import { useGameSounds } from "@/hooks/useGameSound";
import { useGameStore } from "@/store/gameStore";
import { Risks } from "@/types/enums";
import { SoundKey } from "@/types/enums";

import styles from "./betPanel.module.scss";

type Props = {
  isSmall: boolean;
};

export const BetPanel: React.FC<Props> = ({ isSmall }) => {
  const {
    activeRisk,
    awaitRevealSound,
    betAmount,
    betAmountCents,
    divideBet,
    isRevealing,
    isShuffling,
    maxBet,
    multiplyBet,
    setActiveRisk,
    setBetAmount,
    startBetFlow,
  } = useGameStore();
  const { playSound } = useGameSounds();
  const handleRiskAction = (r: Risks) => {
    playSound(SoundKey.Click);
    setActiveRisk(r);
  };
  const handlePlaceBetAction = () => {
    if (!placeDisabled) {
      playSound(SoundKey.Reveal);
      playSound(SoundKey.Bet);
      startBetFlow();
    }
  };
  const riskDisabled = isShuffling || isRevealing || awaitRevealSound;
  const placeDisabled = riskDisabled || betAmountCents <= 0;

  return (
    <div className={styles["betPanel"]}>
      <div className={styles["betPanelContainer"]}>
        <div className={styles["betPanelTop"]}>
          <p className={styles["betPanelTopLabel"]}>Bet Amount</p>
          <div className={styles["betPanelTopMaxBetContainer"]}>
            <p className={styles["betPanelTopMaxBet"]}>Max Bet: 1000.00</p>
            <span className={styles["betPanelTopMaxBetCurrency"]}>$</span>
          </div>

          <InputBet
            betAmount={betAmount}
            setBetAmount={setBetAmount}
            divideBet={divideBet}
            multiplyBet={multiplyBet}
            maxBet={maxBet}
            disabled={riskDisabled}
          />
        </div>

        <div className={styles["betPanelRisk"]}>
          <div className={styles["betPanelRiskLabel"]}>Risk</div>
          <div className={styles["betPanelRiskButtons"]}>
            <RiskButton
              content="Low"
              activeRisk={activeRisk}
              risk={Risks.Low}
              action={handleRiskAction}
              disabled={riskDisabled}
            />
            <RiskButton
              content="Medium"
              activeRisk={activeRisk}
              risk={Risks.Medium}
              action={handleRiskAction}
              disabled={riskDisabled}
            />
            <RiskButton
              content="High"
              activeRisk={activeRisk}
              risk={Risks.High}
              action={handleRiskAction}
              disabled={riskDisabled}
            />
            <RiskButton
              content="Classic"
              activeRisk={activeRisk}
              risk={Risks.Classic}
              action={handleRiskAction}
              disabled={riskDisabled}
            />
          </div>
        </div>

        <PlaceBetButton
          disabled={placeDisabled}
          onClick={handlePlaceBetAction}
        />

        {!isSmall && <PanelBalance />}
      </div>
    </div>
  );
};
