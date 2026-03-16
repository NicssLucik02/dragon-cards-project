import { InputButton } from "../InputButton/InputButton";

import styles from "./inputBet.module.scss";

type Props = {
  betAmount: string;
  setBetAmount: (event: React.ChangeEvent<HTMLInputElement>) => void;
  divideBet: () => void;
  multiplyBet: () => void;
  maxBet: () => void;
  disabled?: boolean;
};

export const InputBet: React.FC<Props> = ({
  betAmount,
  disabled,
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
        disabled={disabled}
        placeholder="0.00"
      />
      <div className={styles["inputBetButtons"]}>
        <InputButton content="1/2" action={divideBet} disabled={disabled} />
        <InputButton content="X2" action={multiplyBet} disabled={disabled} />
        <InputButton content="Max" action={maxBet} disabled={disabled} />
      </div>
    </div>
  );
};
