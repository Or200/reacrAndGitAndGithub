import React from "react";
import "./StatsBar.css";

function StatsBar({ bombs, time, size }) {
  const formatTime = (totalSeconds) => {
    const minutes = Math.floor(totalSeconds / 60); // כמה פעמים נכנס 60?
    const seconds = totalSeconds % 60; // מה השארית שנשארה?

    // padding: אם השניות הן פחות מ-10, אנחנו רוצים להוסיף 0 לפני (למשל 09 במקום 9)
    const displaySeconds = seconds < 10 ? `0${seconds}` : seconds;
    const displayMinutes = minutes < 10 ? `0${minutes}` : minutes;

    return `${displayMinutes}:${displaySeconds}`;
  };
  return (
    <div className="stats-container">
      <div className="stat-item">
        <span className="stat-label">BOMBS</span>
        <span className="stat-value">{bombs}</span>
      </div>

      <div className="stat-item">
        <span className="stat-label">TIME</span>
        <span className="stat-value">{formatTime(time)}</span>
      </div>

      <div className="stat-item">
        <span className="stat-label">SIZE</span>
        <span className="stat-value">{size}</span>
      </div>
    </div>
  );
}

export default StatsBar;
