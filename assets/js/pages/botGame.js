import { initPlayPage } from '../components/playpage.js';
import { bindBack } from '../components/nav.js';
import { initConfetti, resizeConfetti, stopConfetti } from '../components/confetti.js';
import { initBotRefs, setBotDifficulty, startBotGame, handleBotMove, restartBotGame, resetBotLeaderboard, clearBotBoard, setHooks } from '../modes/bot.js';
import { mountCursor } from '../components/cursor.js';
import { ROWS, COLS } from '../components/board.js';
import { profile } from '../core/profile.js';
import { LEVELS } from '../game/rules.js';
import { recordHooks } from '../components/record.js';

document.addEventListener('DOMContentLoaded', () => {
  initPlayPage();
  initConfetti();

  const params = new URLSearchParams(location.search);
  const requested = params.get('difficulty');
  const difficulty = LEVELS.includes(requested) ? requested : 'medium';

  const boardEl = document.getElementById('board');

  initBotRefs({
    boardEl,
    infoEl: document.getElementById('info'),
    subInfoEl: document.getElementById('sub-info'),
    restartBtn: document.getElementById('restart-btn'),
    leaderboardEl: document.getElementById('leaderboard')
  });

  setHooks(recordHooks(document.getElementById('award')));
  setBotDifficulty(difficulty);
  resetBotLeaderboard();
  boardEl.style.display = 'grid';
  startBotGame();

  bindBack('../../play/', () => {
    stopConfetti();
    clearBotBoard();
  });

  document.getElementById('restart-btn').addEventListener('click', () => restartBotGame());

  boardEl.addEventListener('click', e => {
    const cell = e.target.closest('.cell');
    if (!cell) return;
    handleBotMove(Number(cell.dataset.col));
  });

  mountCursor({
    boardEl,
    rows: ROWS,
    cols: COLS,
    mode: 'column',
    start: [0, 3],
    onSelect: (row, col) => handleBotMove(col)
  });

  window.addEventListener('resize', resizeConfetti);
  profile.subscribe(() => {});
});