# tetris-game# Tetris

A minimal browser-based Tetris game built with plain HTML, CSS, and JavaScript. No build step or dependencies required.

## How to Play

- **Move left/right:** Arrow keys or A/D
- **Soft drop:** Arrow down or S
- **Rotate:** Arrow up or W
- **Pause / resume:** P
- **Reset (while paused):** R or the Reset button
- **Restart after game over:** Enter

Clear full rows to score points. The game ends when new pieces can no longer spawn.

## Difficulty

Drop speed increases as you clear lines: every 5 lines cleared, pieces fall 50ms faster. The minimum drop interval is 200ms.

## How to Run

Because the game uses ES modules, run it through a local web server:

```bash
cd Tetris
python3 -m http.server 8000
```

Then open [http://localhost:8000](http://localhost:8000) in your browser.

Alternatively, use any static file server (e.g. VS Code Live Server, `npx serve`).

## Project Structure

```
index.html       # Page shell and UI
css/style.css    # Layout and styling
js/
  constants.js   # Board size, colors, timing
  pieces.js      # Tetromino shapes and rotation
  board.js       # Grid logic, collision, line clearing
  input.js       # Keyboard controls
  game.js        # Game loop, rendering, score
```
