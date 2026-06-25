import {
  COLS,
  ROWS,
  CELL_SIZE,
  INITIAL_DROP_INTERVAL_MS,
  MIN_DROP_INTERVAL_MS,
  DROP_INTERVAL_STEP_MS,
  LINES_PER_SPEED_INCREASE,
  SCORE_PER_LINE,
  COLORS,
} from './constants.js';
import { createBoard, isValidPosition, lockPiece, clearLines } from './board.js';
import { randomPieceType, createPiece, getCells, rotatePiece, movePiece } from './pieces.js';
import { setupInput } from './input.js';

class Game {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.scoreEl = document.getElementById('score');
    this.gameOverEl = document.getElementById('game-over');
    this.pausedEl = document.getElementById('paused');
    this.animationFrameId = null;
    this.lastDropTime = 0;
    this.state = 'running';
    this.resetGameState();
  }

  get isGameOver() {
    return this.state === 'gameOver';
  }

  get isPaused() {
    return this.state === 'paused';
  }

  get isRunning() {
    return this.state === 'running';
  }

  resetGameState() {
    this.board = createBoard();
    this.score = 0;
    this.totalLinesCleared = 0;
    this.dropIntervalMs = INITIAL_DROP_INTERVAL_MS;
    this.state = 'running';
    this.activePiece = createPiece(randomPieceType());
    this.lastDropTime = performance.now();
    this.updateScore();
    this.gameOverEl.classList.add('hidden');
    this.pausedEl.classList.add('hidden');
  }

  restart() {
    this.resetGameState();
    this.startLoop();
  }

  resetFromPause() {
    if (this.state !== 'paused') return;
    this.resetGameState();
    this.startLoop();
  }

  togglePause() {
    if (this.state === 'gameOver') return;

    if (this.state === 'running') {
      this.state = 'paused';
      this.stopLoop();
      this.pausedEl.classList.remove('hidden');
      return;
    }

    if (this.state === 'paused') {
      this.state = 'running';
      this.pausedEl.classList.add('hidden');
      this.lastDropTime = performance.now();
      this.startLoop();
    }
  }

  updateDropInterval() {
    const tiers = Math.floor(this.totalLinesCleared / LINES_PER_SPEED_INCREASE);
    this.dropIntervalMs = Math.max(
      MIN_DROP_INTERVAL_MS,
      INITIAL_DROP_INTERVAL_MS - tiers * DROP_INTERVAL_STEP_MS
    );
  }

  spawnPiece() {
    this.activePiece = createPiece(randomPieceType());
    if (!isValidPosition(this.board, this.activePiece)) {
      this.state = 'gameOver';
      this.gameOverEl.classList.remove('hidden');
    }
  }

  moveLeft() {
    const moved = movePiece(this.activePiece, -1, 0);
    if (isValidPosition(this.board, moved)) {
      this.activePiece = moved;
    }
  }

  moveRight() {
    const moved = movePiece(this.activePiece, 1, 0);
    if (isValidPosition(this.board, moved)) {
      this.activePiece = moved;
    }
  }

  moveDown() {
    const moved = movePiece(this.activePiece, 0, 1);
    if (isValidPosition(this.board, moved)) {
      this.activePiece = moved;
      return true;
    }
    return false;
  }

  rotate() {
    const rotated = rotatePiece(this.activePiece);
    if (isValidPosition(this.board, rotated)) {
      this.activePiece = rotated;
    }
  }

  lockActivePiece() {
    lockPiece(this.board, this.activePiece);
    const lines = clearLines(this.board);
    this.totalLinesCleared += lines;
    this.score += lines * SCORE_PER_LINE;
    this.updateDropInterval();
    this.updateScore();
    this.spawnPiece();
  }

  tickDrop() {
    if (!this.moveDown()) {
      this.lockActivePiece();
    }
  }

  updateScore() {
    this.scoreEl.textContent = this.score;
  }

  drawCell(col, row, color) {
    const x = col * CELL_SIZE;
    const y = row * CELL_SIZE;
    this.ctx.fillStyle = color;
    this.ctx.fillRect(x + 1, y + 1, CELL_SIZE - 2, CELL_SIZE - 2);
    this.ctx.strokeStyle = 'rgba(0, 0, 0, 0.3)';
    this.ctx.strokeRect(x + 1, y + 1, CELL_SIZE - 2, CELL_SIZE - 2);
  }

  drawBoard() {
    for (let row = 0; row < ROWS; row++) {
      for (let col = 0; col < COLS; col++) {
        const cell = this.board[row][col];
        if (cell) {
          this.drawCell(col, row, COLORS[cell]);
        }
      }
    }
  }

  drawActivePiece() {
    if (!this.activePiece) return;
    const cells = getCells(this.activePiece);
    const color = COLORS[this.activePiece.type];
    for (const { row, col } of cells) {
      if (row >= 0) {
        this.drawCell(col, row, color);
      }
    }
  }

  render() {
    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
    this.drawBoard();
    if (this.state !== 'gameOver') {
      this.drawActivePiece();
    }
  }

  update(timestamp) {
    if (this.state === 'running') {
      if (timestamp - this.lastDropTime >= this.dropIntervalMs) {
        this.tickDrop();
        this.lastDropTime = timestamp;
      }
    }
    this.render();
    this.animationFrameId = requestAnimationFrame((t) => this.update(t));
  }

  startLoop() {
    if (this.animationFrameId !== null) return;
    this.lastDropTime = performance.now();
    this.animationFrameId = requestAnimationFrame((t) => this.update(t));
  }

  stopLoop() {
    if (this.animationFrameId !== null) {
      cancelAnimationFrame(this.animationFrameId);
      this.animationFrameId = null;
    }
  }

  start() {
    setupInput(this);
    this.startLoop();
  }
}

const canvas = document.getElementById('game-canvas');
const game = new Game(canvas);
game.start();
