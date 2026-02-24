import React from "react";
import "./Cell.css";

function Cell({ data, onClick, isGameOver }) {
  // 1. האם זו פצצה שצריך לחשוף כי המשחק נגמר?
  const isRevealedBomb = isGameOver && data.isBomb;

  // 2. בניית ה-Class (הצבעים)
  // אנחנו בודקים: אם זה מוצג כפצצה (או בגלל לחיצה או בגלל סוף משחק) -> אדום
  // אחרת, אם יש עליו X -> כחול כהה
  const cellClass = `cell ${
    (data.isShow || isRevealedBomb) ? 'bomb-active' : 
    data.hasX ? 'x-active' : ''
  }`;

  // 3. מה מצויר בפנים?
  const cellContent = () => {
    if (data.isShow || isRevealedBomb) return "💣";
    if (data.hasX) return "X";
    return "";
  };

  return (
    // אם המשחק נגמר, אנחנו מבטלים את ה-onClick כדי שלא יהיה אפשר להמשיך ללחוץ
    <div className="cell-container" onClick={isGameOver ? null : onClick}>
      <div className={cellClass}>{cellContent()}</div>
    </div>
  );
}

export default Cell;