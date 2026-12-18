import { useEffect, useReducer } from "react";

type TrafficLightColor = "red" | "yellow" | "green";

interface TrafficLightState {
  light: TrafficLightColor;
  countdown: number;
}

const trafficLightReducer = (state: TrafficLightState): TrafficLightState => {
  if (state.countdown > 1) {
    return { ...state, countdown: state.countdown - 1 };
  }

  const nextLight: Record<TrafficLightColor, TrafficLightColor> = {
    red: "green",
    green: "yellow",
    yellow: "red",
  };

  return { light: nextLight[state.light], countdown: 5 };
};

const useTrafficLight = () => {
  const colors = {
    red: "bg-red-500 animate-pulse",
    yellow: "bg-yellow-500 animate-pulse",
    green: "bg-green-500 animate-pulse",
  };

  const [{ light, countdown }, dispatch] = useReducer(trafficLightReducer, {
    light: "red",
    countdown: 5,
  });

  useEffect(() => {
    const intervalId = setInterval(dispatch, 1000);
    return () => clearInterval(intervalId);
  }, []);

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
