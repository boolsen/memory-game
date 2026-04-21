import Header from './components/Header.jsx'
import GameArea from './components/GameArea.jsx'
import { useState } from "react";
import './styles/reset.css';
import './styles/styles.css';

function App() {
  const [currentScore, setCurrentScore] = useState(0);
  const [highScore, setHighScore] = useState(0);

  function updateScore(actions) {
    if (actions.reset) {
      if (currentScore > highScore) {
        setHighScore(currentScore);
      }
      setCurrentScore(0);
    }

    if (actions.increment) {
      setCurrentScore(currentScore + 1);
    }
  }

  return (
    <>
      <Header currentScore={currentScore} highScore={highScore} />
      <GameArea updateScore={updateScore} />
    </>
  )
}

export default App
