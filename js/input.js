export function setupInput(game) {
  const resetBtn = document.getElementById('reset-btn');
  resetBtn.addEventListener('click', () => game.resetFromPause());

  document.addEventListener('keydown', (event) => {
    const key = event.key;

    if (game.isGameOver) {
      if (key === 'Enter') {
        game.restart();
      }
      return;
    }

    if (key === 'p' || key === 'P') {
      event.preventDefault();
      game.togglePause();
      return;
    }

    if (game.isPaused) {
      if (key === 'r' || key === 'R') {
        event.preventDefault();
        game.resetFromPause();
      }
      return;
    }

    switch (key) {
      case 'ArrowLeft':
      case 'a':
      case 'A':
        event.preventDefault();
        game.moveLeft();
        break;
      case 'ArrowRight':
      case 'd':
      case 'D':
        event.preventDefault();
        game.moveRight();
        break;
      case 'ArrowDown':
      case 's':
      case 'S':
        event.preventDefault();
        game.moveDown();
        break;
      case 'ArrowUp':
      case 'w':
      case 'W':
        event.preventDefault();
        game.rotate();
        break;
    }
  });
}
