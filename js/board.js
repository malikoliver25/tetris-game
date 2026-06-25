import { COLS, ROWS } from './constants.js';
import { getCells } from './pieces.js';

export function createBoard() {
  return Array.from({ length: ROWS }, () => Array(COLS).fill(0));
}

export function isValidPosition(board, piece) {
  const cells = getCells(piece);
  for (const { row, col } of cells) {
    if (col < 0 || col >= COLS || row >= ROWS) {
      return false;
    }
    if (row >= 0 && board[row][col]) {
      return false;
    }
  }
  return true;
}

export function lockPiece(board, piece) {
  const cells = getCells(piece);
  for (const { row, col } of cells) {
    if (row >= 0) {
      board[row][col] = piece.type;
    }
  }
}

export function clearLines(board) {
  let linesCleared = 0;
  for (let row = ROWS - 1; row >= 0; row--) {
    if (board[row].every((cell) => cell !== 0)) {
      board.splice(row, 1);
      board.unshift(Array(COLS).fill(0));
      linesCleared++;
      row++;
    }
  }
  return linesCleared;
}
