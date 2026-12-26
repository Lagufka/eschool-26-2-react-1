function TimerControls({ isRunning, onToggle, onBack, onForward }) {
  return (
    <div className="timer-controls">
      <button className="button button--ghost" onClick={onBack}>
        −5 сек
      </button>
      <button className="button" onClick={onToggle}>
        {isRunning ? "Стоп" : "Старт"}
      </button>
      <button className="button button--ghost" onClick={onForward}>
        +5 сек
      </button>
    </div>
  );
}

export default TimerControls;
