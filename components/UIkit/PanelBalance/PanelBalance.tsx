import { useGameStore } from "@/store/gameStore";

import styles from "./panelBalance.module.scss";

export const PanelBalance = () => {
  const { balance } = useGameStore();
  return (
    <div className={styles["panelBalance"]}>
      <span className={styles["panelBalanceLabel"]}>Balance:</span>
      <span className={styles["panelBalanceAmount"]}>{balance.toFixed(2)}</span>
    </div>
  );
};
