import React, { useState } from "react";
import "./GuessingGame.css";

function GuessingGame() {
  const [randomVal, setRandomVal] = useState(Math.ceil(Math.random() * 100));
  const [guess, setGuess] = useState(9);
  const [input, setInput] = useState("");
  const [message, setMessage] = useState("You have 10 attempts.");
  const [color, setColor] = useState("black");
  const [disabled, setDisabled] = useState(false);

  const handleSubmit = () => {
    const num = parseInt(input, 10);
    if (isNaN(num)) return;

    if (guess === 0) {
      if (num === randomVal) {
        setMessage(`🎉 Congratulations! You got it on the last attempt!`);
        setColor("green");
      } else {
        setMessage(`😢 You lost! The number was ${randomVal}.`);
      }
      setDisabled(true);
      return;
    }

    if (num === randomVal) {
      setMessage(`🎉 Congratulations! You got it in ${10 - guess} attempts!`);
      setColor("green");
      setDisabled(true);
      return;
    }

    setColor("red");
    if (num < randomVal) {
      setMessage(`Your guess is too low! Try again. ${guess} attempts remaining.`);
    } else {
      setMessage(`Your guess is too high! Try again. ${guess} attempts remaining.`);
    }
    setGuess((prev) => prev - 1);
  };

  const handleReset = () => {
    setRandomVal(Math.ceil(Math.random() * 100));
    setGuess(9);
    setInput("");
    setMessage("Value has been reset. You have 10 attempts.");
    setColor("black");
    setDisabled(false);
  };

  return (
    <div className="container">
      <h1>Guessing Game</h1>
      <p>Guess a number between 1 and 100</p>
      <input
        type="number"
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />
      <br />
      <button onClick={handleSubmit} disabled={disabled}>
        <strong>Submit Guess</strong>
      </button>
      <button onClick={handleReset}>Reset</button>
      <p id="display" style={{ color }}>{message}</p>
    </div>
  );
}

export default GuessingGame;
