import React, { useEffect, useState } from "react";
import Cell from "./Cell";
import "./Board.css";

function Board({ rows, cols, setBombs, isGameOver }) {
  const [gameBoard, setGameBoard] = useState([]);

  const createBoard = () => {
    let newBoard = [];

    for (let r = 0; r < rows; r++) {
      let row = [];
      for (let c = 0; c < cols; c++) {
        let cell = {
          isBomb: false,
          isShow: false,
          hasX: false,
        };
        row.push(cell);
      }
      newBoard.push(row);
    }
    const countBombs = (cols + rows) / 2;

    let count = 0;
    while (count < countBombs) {
      let randomRow = Math.floor(Math.random() * rows);
      let randomcol = Math.floor(Math.random() * cols);

      if (newBoard[randomRow][randomcol].isBomb === false) {
        newBoard[randomRow][randomcol].isBomb = true;
        count++;
      }
    }
    setGameBoard(newBoard);
  };

  useEffect(() => {
    createBoard();
  }, []);

  const handleCellClick = (r, c) => {
    let newBoard = [...gameBoard];
    let cell = newBoard[r][c];
    if (cell.isShow || cell.hasX) return;
    if (cell.isBomb) {
      cell.isShow = true;
      setBombs((prev) => prev - 1);
    } else {
      cell.hasX = true;
    }
    setGameBoard(newBoard);
  };

  return (
    <div className="board-grid">
      {gameBoard.map((row, rIdx) => (
        <div key={rIdx} className="board-row">
          {row.map((cell, cIdx) => (
            <Cell
              key={cIdx}
              data={cell}
              onClick={() => handleCellClick(rIdx, cIdx)}
              isGameOver={isGameOver}
            />
          ))}
        </div>
      ))}
    </div>
  );
}

export default Board;
