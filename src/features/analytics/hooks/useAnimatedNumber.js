import { useEffect, useState } from "react";
import { animate } from "framer-motion";

export const useAnimatedNumber = (targetValue = 0, duration = 0.7) => {
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    const numericTarget = Number(targetValue) || 0;
    const isFloat = !Number.isInteger(numericTarget);

    const controls = animate(0, numericTarget, {
      duration,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (latest) => {
        setDisplayValue(
          isFloat ? Number(latest.toFixed(1)) : Math.round(latest)
        );
      },
    });

    return () => controls.stop();
  }, [targetValue, duration]);

  return displayValue;
};
