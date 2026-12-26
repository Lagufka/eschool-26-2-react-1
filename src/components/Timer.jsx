import { useEffect, useState } from "react";
import TimerDisplay from "./TimerDisplay";
import TimerControls from "./TimerControls";

function Timer() {
  const [seconds, setSeconds] = useState(0);
  const [isRunning, setIsRunning] = useState(false);

  useEffect(() => {
    if (!isRunning) {
      return;
    }

    const intervalId = setInterval(() => {
      setSeconds((s) => s + 1);
    }, 1000);

    return () => {
      clearInterval(intervalId);
    };
  }, [isRunning]);

  const toggleTimer = () => {
    setIsRunning((running) => !running);
  };

  const moveBack = () => {
    setSeconds((s) => Math.max(0, s - 5));
  };

  const moveForward = () => {
    setSeconds((s) => s + 5);
  };

  return (
    <div>
      <h3>Таймер</h3>
      <TimerDisplay seconds={seconds} />
      <TimerControls
        isRunning={isRunning}
        onToggle={toggleTimer}
        onBack={moveBack}
        onForward={moveForward}
      />
    </div>
  );
}

export default Timer;
