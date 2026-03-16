import Image from "next/image";

import { useGameSounds } from "@/hooks/useGameSound";

import styles from "./volumeButton.module.scss";

export const VolumeButton = () => {
  const { isSoundEnabled, toggleSound } = useGameSounds();

  return (
    <div className={styles["volumeButton"]}>
      <button
        className={styles["volumeButtonContent"]}
        onClick={toggleSound}
        aria-label={isSoundEnabled ? "Sound on" : "Sound off"}
      >
        <Image
          src={isSoundEnabled ? "/icons/SoundOn.svg" : "/icons/SoundOff.svg"}
          alt="Volume button"
          width={25}
          height={25}
        />
      </button>
    </div>
  );
};
