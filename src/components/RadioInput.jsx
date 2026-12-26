function RadioInput({ radionName, trackedValue, setTrackedValue, choices }) {
  return (
    <div className="radio-group">
      {choices.map((choice) => (
        <label className="radio-option" key={choice.value}>
          <input
            type="radio"
            name={radionName}
            value={choice.value}
            checked={trackedValue === choice.value}
            onChange={(e) => {
              setTrackedValue(e.target.value);
            }}
          />
          <span>{choice.name}</span>
        </label>
      ))}
    </div>
  );
}

export default RadioInput;
