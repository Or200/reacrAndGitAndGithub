import React, { useEffect, useState } from "react";
import StatsBar from "./components/StatsBar";
import Board from "./components/Board";

function App() {
  const rows = 10;
  const cols = 10;
  const countBombs = (cols + rows) / 2;
  const [bombs, setBombs] = useState(countBombs);
  const [time, setTime] = useState(60);
  const [isGameOver, setIsGameOver] = useState(false);

  const handleReset = () => {
    window.location.reload();
  };

  useEffect(() => {
    if (time <= 0) return;
    const timer = setInterval(() => {
      setTime((prev) => prev - 1);
    }, 1000);
    return () => clearInterval(timer);
  }, [time]);

  useEffect(() => {
    if (time === 0) {
      setIsGameOver(true); // מעדכנים שהמשחק נגמר
      setTimeout(() => {
        alert("בום! נגמר הזמן. הפסדת! 💥");
        handleReset();
      }, 100);
    }
    if (bombs === 0) {
      setIsGameOver(true);
      setTimeout(() => {
        alert("כל הכבוד! נטרלת את כל הפצצות! 🏆");
        handleReset();
      }, 100);
    }
  }, [time, bombs]);

  return (
   <div className="game-container">
  {/* חלונית ההגדרות החדשה */}
  <div className="settings-panel">
    <div className="setting-field">
      <span>Rows:</span>
      <input 
        type="number" 
        value={rows} 
        onChange={(e) => setRows(Number(e.target.value))} 
      />
    </div>
    <div className="setting-field">
      <span>Cols:</span>
      <input 
        type="number" 
        value={cols} 
        onChange={(e) => setCols(Number(e.target.value))} 
      />
    </div>
    <div className="setting-field">
      <span>Time:</span>
      <input 
        type="number" 
        value={time} 
        onChange={(e) => setTime(Number(e.target.value))} 
      />
    </div>
  </div>

  <StatsBar bombs={bombs} time={time} size={`${rows} x ${cols}`} />
  
  <p className="instruction">
    Locate and neutralize all bombs before time runs out.
  </p>
  
  <Board
    rows={rows}
    cols={cols}
    setBombs={setBombs}
    isGameOver={isGameOver}
  />
  
  <button className="restart-btn" onClick={handleReset}>
    Reset Game
  </button>
</div>
  );
}

export default App;
