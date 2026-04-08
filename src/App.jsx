import { useState } from "react";
import "./App.css";

function App() {
  const [playerScore, setPlayerScore] = useState(0);
  const [computerScore, setComputerScore] = useState(0);
  const [playerStreak, setPlayerStreak] = useState(0);
  const [computerStreak, setComputerStreak] = useState(0);
  const [result, setResult] = useState("");

  const play = (user) => {
    const choices = ["stone", "paper", "scissors"];
    const computer = choices[Math.floor(Math.random() * 3)];

    if (user === computer) {
      setResult(`Draw! Computer chose ${computer}`);
      setPlayerStreak(0);
      setComputerStreak(0);
    } 
    else if (
      (user === "stone" && computer === "scissors") ||
      (user === "paper" && computer === "stone") ||
      (user === "scissors" && computer === "paper")
    ) {
      setResult(`You Win! Computer chose ${computer}`);
      setPlayerScore((prev) => prev + 1);
      setPlayerStreak((prev) => prev + 1);
      setComputerStreak(0);
    } 
    else {
      setResult(`You Lose! Computer chose ${computer}`);
      setComputerScore((prev) => prev + 1);
      setComputerStreak((prev) => prev + 1);
      setPlayerStreak(0);
    }
  };

  const resetGame = () => {
    setPlayerScore(0);
    setComputerScore(0);
    setPlayerStreak(0);
    setComputerStreak(0);
    setResult("");
  };

  return (
    <div className="container">
      <h1>Stone Paper Scissors</h1>

      <div className="buttons">
        <button onClick={() => play("stone")}>🪨 Stone</button>
        <button onClick={() => play("paper")}>📄 Paper</button>
        <button onClick={() => play("scissors")}>✂️ Scissors</button>
      </div>

      <h2>{result}</h2>

      <div className="score">
        <h3>Player</h3>
        <p>Score: {playerScore}</p>
        <p>Streak: {playerStreak}</p>

        <h3>Computer</h3>
        <p>Score: {computerScore}</p>
        <p>Streak: {computerStreak}</p>
      </div>

      <button className="reset" onClick={resetGame}>
        🔄 Refresh
      </button>
    </div>
  );
}

export default App;