import Image, { StaticImageData } from "next/image";

import Back from "@/assets/images/Back.png";

import styles from "./card.module.scss";

type Props = {
  backgroundImage: StaticImageData;
  reversed?: boolean;
  index?: number;
  hoverable?: boolean;
  active?: boolean;
};

export const Card: React.FC<Props> = ({
  active = false,
  backgroundImage,
  hoverable = true,
  reversed,
}) => {
  return (
    <div className={`${styles["card"]} ${active ? styles["active"] : ""}`}>
      <div
        className={`${styles["cardContent"]} ${reversed ? styles["cardContentReversed"] : ""}`}
      >
        <div className={styles["cardContentBack"]}>
          <Image
            src={Back}
            alt="Card"
            width={100}
            height={100}
            className={styles["cardContentImage"]}
          />
        </div>
        <div
          className={`${styles["cardContentFront"]} ${hoverable && !active ? styles["cardContentFrontHoverable"] : ""}`}
        >
          <Image
            src={backgroundImage}
            alt="Card"
            width={100}
            height={100}
            draggable={false}
            className={styles["cardContentImage"]}
          />
        </div>
      </div>
    </div>
  );
};
