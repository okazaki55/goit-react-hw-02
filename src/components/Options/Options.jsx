function Options({ good, neutral, bad, reset }) {
  return (
    <>
      <button onClick={good}>Good</button>
      <button onClick={neutral}>Neutral</button>
      <button onClick={bad}>Bad</button>
      <button onClick={reset}>Reset</button>
    </>
  );
}

export default Options;
