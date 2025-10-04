import { useState } from 'react';
import { Dices } from 'lucide-react';
import './App.css';

function App() {
  const [player1Score, setPlayer1Score] = useState(0);
  const [player2Score, setPlayer2Score] = useState(0);
  const [currentPlayer, setCurrentPlayer] = useState(1);
  const [turnScore, setTurnScore] = useState(0);
  const [lastRoll, setLastRoll] = useState(null);
  const [winner, setWinner] = useState(null);
  const [isRolling, setIsRolling] = useState(false);

  const rollDice = () => {
    if (winner) return;
    
    setIsRolling(true);
    setTimeout(() => {
      const roll = Math.floor(Math.random() * 6) + 1;
      setLastRoll(roll);
      
      if (roll === 1) {
        setTurnScore(0);
        setTimeout(() => {
          setCurrentPlayer(currentPlayer === 1 ? 2 : 1);
          setLastRoll(null);
        }, 1500);
      } else {
        const newTurnScore = turnScore + roll;
        setTurnScore(newTurnScore);
      }
      setIsRolling(false);
    }, 300);
  };

  const hold = () => {
    if (winner || turnScore === 0) return;
    
    const newScore = (currentPlayer === 1 ? player1Score : player2Score) + turnScore;
    
    if (currentPlayer === 1) {
      setPlayer1Score(newScore);
    } else {
      setPlayer2Score(newScore);
    }
    
    if (newScore >= 100) {
      setWinner(currentPlayer);
    } else {
      setCurrentPlayer(currentPlayer === 1 ? 2 : 1);
      setTurnScore(0);
      setLastRoll(null);
    }
  };

  const resetGame = () => {
    setPlayer1Score(0);
    setPlayer2Score(0);
    setCurrentPlayer(1);
    setTurnScore(0);
    setLastRoll(null);
    setWinner(null);
  };

  const getDiceDots = (num) => {
    const positions = {
      1: [[50, 50]],
      2: [[25, 25], [75, 75]],
      3: [[25, 25], [50, 50], [75, 75]],
      4: [[25, 25], [25, 75], [75, 25], [75, 75]],
      5: [[25, 25], [25, 75], [50, 50], [75, 25], [75, 75]],
      6: [[25, 25], [25, 50], [25, 75], [75, 25], [75, 50], [75, 75]]
    };
    
    return positions[num] || [];
  };

  return (
    <div className="game-container">
      <div className="game-card">
        
        <div className="game-header">
          <div className="title-container">
            <Dices className="dice-icon" />
            <h1 className="title">Pig</h1>
          </div>
          <p className="subtitle">First to 100 wins!</p>
        </div>

        {winner && (
          <div className="winner-banner">
            <p className="winner-text">
              Player {winner} Wins! 🎉
            </p>
          </div>
        )}

        <div className="game-board">
          
          <div className={`player-side ${currentPlayer === 1 && !winner ? 'active' : ''}`}>
            <div className="player-content">
              
              <div className="player-info">
                <h2 className="player-name">Player 1</h2>
                
                {currentPlayer === 1 && !winner && (
                  <div className="turn-score-box">
                    <p className="turn-score-label">Turn Score</p>
                    <p className="turn-score-value player1">{turnScore}</p>
                  </div>
                )}
              </div>

              <div className="score-box">
                <p className="score-label">Score</p>
                <p className="score-value">{player1Score}</p>
              </div>
            </div>
          </div>

          <div className={`player-side ${currentPlayer === 2 && !winner ? 'active' : ''}`}>
            <div className="player-content">
              
              <div className="player-info">
                <h2 className="player-name">Player 2</h2>
                
                {currentPlayer === 2 && !winner && (
                  <div className="turn-score-box">
                    <p className="turn-score-label">Turn Score</p>
                    <p className="turn-score-value player2">{turnScore}</p>
                  </div>
                )}
              </div>

              <div className="score-box">
                <p className="score-label">Score</p>
                <p className="score-value">{player2Score}</p>
              </div>
            </div>
          </div>

          <div className="dice-container">
            {lastRoll && (
              <div className="dice-wrapper">
                <div className={`dice ${isRolling ? 'rolling' : ''} ${lastRoll === 1 ? 'lost' : 'normal'}`}>
                  <svg viewBox="0 0 100 100">
                    {getDiceDots(lastRoll).map((pos, i) => (
                      <circle 
                        key={i} 
                        cx={pos[0]} 
                        cy={pos[1]} 
                        r="8" 
                        fill="white"
                        className="dice-dot"
                      />
                    ))}
                  </svg>
                </div>
                {lastRoll === 1 && (
                  <p className="lost-message">Turn Lost!</p>
                )}
              </div>
            )}
          </div>
        </div>

        <div className="controls">
          <div className="button-group">
            {!winner ? (
              <>
                <button
                  onClick={rollDice}
                  disabled={isRolling}
                  className="btn btn-roll"
                >
                  {isRolling ? 'Rolling...' : 'Roll'}
                </button>
                
                <button
                  onClick={hold}
                  disabled={turnScore === 0}
                  className="btn btn-hold"
                >
                  Hold
                </button>
              </>
            ) : null}
            
            <button
              onClick={resetGame}
              className="btn btn-new"
            >
              New Game
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;