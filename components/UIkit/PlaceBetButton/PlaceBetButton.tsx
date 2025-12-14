import styles from "./placeBetButton.module.scss";

type Props = {
  disabled?: boolean;
  onClick?: () => void;
};

export const PlaceBetButton: React.FC<Props> = ({ disabled, onClick }) => {
  return (
    <button
      className={styles["placeBetButton"]}
      disabled={disabled}
      onClick={onClick}
    >
      Place Bet
    </button>
  );
};
