import { useGameSounds } from "@/hooks/useGameSound";
import { SoundKey } from "@/types/enums";

import styles from "./inputButton.module.scss";

type Props = {
  content: string;
  action: () => void;
  disabled?: boolean;
};

export const InputButton: React.FC<Props> = ({ action, content, disabled }) => {
  const { playSound } = useGameSounds();

  const handleClick = () => {
    if (disabled) return;
    playSound(SoundKey.Click);
    action();
  };

  return (
    <button
      className={styles["inputButton"]}
      onClick={handleClick}
      disabled={disabled}
    >
      {content}
    </button>
  );
};
