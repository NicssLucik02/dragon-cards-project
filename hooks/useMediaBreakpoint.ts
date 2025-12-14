import { useEffect, useState } from "react";

export const useMediaBreakpoint = (bp = 1024) => {
  const [isSmall, setIsSmall] = useState(false);

  useEffect(() => {
    const update = () => {
      setIsSmall(window.innerWidth <= bp);
    };

    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, [bp]);

  return isSmall;
};
