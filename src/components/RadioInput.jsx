function RadioInput({ radionName, trackedValue, setTrackedValue, choices}) {
  return (
    <div>
      {choices.map((choice) => (
        <label key={choice.value}>
          <input type="radio" name={radionName} value={choice.value} checked={trackedValue === choice.value} onChange={(e) => {setTrackedValue(e.target.value)}}/>
          {choice.name}
        </label>
      ))}
    </div>
  );
}

export default RadioInput;
