import classNames from "classnames";

import { Risks } from "@/types/enums";

import styles from "./riskButton.module.scss";

type Props = {
  content: string;
  activeRisk: Risks;
  risk: Risks;
  action?: (risk: Risks) => void;
  disabled?: boolean;
};

export const RiskButton: React.FC<Props> = ({
  action,
  activeRisk,
  content,
  disabled,
  risk,
}) => {
  return (
    <button
      className={classNames(styles["riskButton"], {
        [styles["active"]]: activeRisk === risk,
      })}
      disabled={disabled}
      onClick={() => {
        if (!disabled) action?.(risk);
      }}
    >
      {content}
    </button>
  );
};
