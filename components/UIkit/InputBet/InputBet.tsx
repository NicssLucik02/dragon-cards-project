import { InputButton } from "../InputButton/InputButton";

import styles from "./inputBet.module.scss";

type Props = {
  betAmount: string;
  setBetAmount: (event: React.ChangeEvent<HTMLInputElement>) => void;
  divideBet: () => void;
  multiplyBet: () => void;
  maxBet: () => void;
};

export const InputBet: React.FC<Props> = ({
  betAmount,
  divideBet,
  maxBet,
  multiplyBet,
  setBetAmount,
}) => {
  return (
    <div className={styles["inputBetContainer"]}>
      <input
        className={styles["inputBet"]}
        type="number"
        value={betAmount}
        onChange={setBetAmount}
        placeholder="0.00"
      />
      <div className={styles["inputBetButtons"]}>
        <InputButton content="1/2" action={divideBet} />
        <InputButton content="X2" action={multiplyBet} />
        <InputButton content="Max" action={maxBet} />
      </div>
    </div>
  );
};
