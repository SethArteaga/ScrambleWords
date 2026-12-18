import { useEffect, useState } from "react";

const useTrafficLight = () => {
  const colors = {
    red: "bg-red-500 animate-pulse",
    yellow: "bg-yellow-500 animate-pulse",
    green: "bg-green-500 animate-pulse",
  };

  // type TrafficLightColors = 'red' | 'yellow' | 'green';
  type TrafficLightColors = keyof typeof colors;

  const [light, setLight] = useState<TrafficLightColors>("red");
  const [countdown, setCountdown] = useState(5);

  // countdown effect
  useEffect(() => {
    if (countdown === 0) return;
    const intervalId = setInterval(() => {
      setCountdown((prev) => prev - 1);
    }, 1000);

    return () => {
      clearInterval(intervalId);
    };
  }, [countdown]);

  //Change light color effect
  useEffect(() => {
    if (countdown > 0) return;
    setCountdown(5);
    if (light === "red") {
      setLight("green");
      return;
    }
    if (light === "yellow") {
      setLight("red");
      return;
    }
    if (light === "green") {
      setLight("yellow");
      return;
    }
  }, [countdown, light]);

  return {
    //Props
    countdown,
    colors,
    light,
    // Computed
    percentage: (countdown / 5) * 100,
    greenLight: light === 'green' ? colors.green : 'bg-gray-500',
    redLight: light === 'red' ? colors.green : 'bg-gray-500',
    yellowLight: light === 'yellow' ? colors.green : 'bg-gray-500',

    // Methods
  };
};

export default useTrafficLight;
