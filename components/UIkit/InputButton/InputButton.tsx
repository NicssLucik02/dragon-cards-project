import { useGameSounds } from "@/hooks/useGameSound";
import { SoundKey } from "@/types/enums";

import styles from "./inputButton.module.scss";

type Props = {
  content: string;
  action: () => void;
};

export const InputButton: React.FC<Props> = ({ action, content }) => {
  const handleClick = () => {
    playSound(SoundKey.Click);
    action();
  };
  const { playSound } = useGameSounds();
  return (
    <button className={styles["inputButton"]} onClick={handleClick}>
      {content}
    </button>
  );
};
