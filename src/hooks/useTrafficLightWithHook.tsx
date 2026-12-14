import { useEffect, useState } from "react";

const colors = {
  red: `bg-red-500 animate-pulse`,
  yellow: `bg-yellow-500 animate-pulse`,
  green: `bg-green-500 animate-pulse`,
};

type ColorsType = keyof typeof colors;

export const useTrafficLightWithEffect = (initialColor: ColorsType) => {
  // Estados
  const [light, setLight] = useState<ColorsType>(initialColor);
  const [countDown, setCountDown] = useState(5);

  //countDown effect
  useEffect(() => {
    //counter
    const interval = setInterval(() => {
      console.log(countDown);

      setCountDown((prev) => prev - 1);
    }, 1000);

    return () => {
      console.log(`clean up!`);
      clearInterval(interval);
    };
  }, [countDown]);

  //change light color effect
  useEffect(() => {
    if (countDown > 0) return;
    setCountDown(5);
    if (light === `red`) {
      setLight(`green`);
      return;
    }
    if (light === `yellow`) {
      setLight(`red`);
      return;
    }
    if (light === `green`) {
      setLight(`yellow`);
      setCountDown(3);
      return;
    }
  }, [countDown, light]);

  return {
    //Props
    colors,
    light,
    countDown,
    //Computed
    porcentage: (countDown / 5) * 100,
    greenLight: light === "green" ? colors.green : "bg-gray-500",
    yellowLight: light === "yellow" ? colors.yellow : "bg-gray-500",
    redLight: light === "red" ? colors.red : "bg-gray-500",
  };
};
