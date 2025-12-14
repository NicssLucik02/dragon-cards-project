import { AnimatePresence, motion } from "framer-motion";

import styles from "./dragonIntro.module.scss";

type Particle = {
  tx: number;
  ty: number;
  delay: number;
  ix: number;
  iy: number;
  irot: number;
};
type Props = {
  mounted: boolean;
  isIntroFinished: boolean;
  particles: Particle[];
};

export const DragonIntro: React.FC<Props> = ({
  isIntroFinished,
  mounted,
  particles,
}) => {
  if (!mounted) return null;

  return (
    <AnimatePresence>
      {!isIntroFinished && (
        <motion.div
          className={styles.dragonIntro}
          initial={{ opacity: 1 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <div className={styles.caveBackground}>
            <div className={styles.smokeOverlay} />
          </div>

          <AnimatePresence>
            {!isIntroFinished && (
              <motion.div
                className={styles.dragonScales}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
              >
                {particles.map((p, i) => (
                  <motion.div
                    key={i}
                    className={styles.scaleParticle}
                    initial={{
                      rotate: p.irot,
                      scale: 0,
                      x: p.ix,
                      y: p.iy,
                    }}
                    animate={{
                      rotate: 360,
                      scale: 1,
                      x: p.tx,
                      y: p.ty,
                    }}
                    transition={{
                      delay: p.delay,
                      duration: 0.9,
                      ease: "easeOut",
                    }}
                  />
                ))}
              </motion.div>
            )}
          </AnimatePresence>

          <motion.div
            className={styles.logo}
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, scale: 1.02, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
          >
            DRAGON CARDS
          </motion.div>

          <AnimatePresence>
            {!isIntroFinished && (
              <motion.div
                className={styles.fireOverlay}
                initial={{ clipPath: "circle(0% at 50% 50%)", opacity: 1 }}
                animate={{ clipPath: "circle(140% at 50% 50%)", opacity: 0.85 }}
                exit={{ opacity: 0 }}
                transition={{ delay: 0.6, duration: 1.6, ease: "easeInOut" }}
              />
            )}
          </AnimatePresence>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
