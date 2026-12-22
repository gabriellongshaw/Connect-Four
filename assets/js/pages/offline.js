import { initPlayPage } from '../components/playpage.js';
import { bindBack } from '../components/nav.js';
import { initConfetti, resizeConfetti } from '../components/confetti.js';
import { initOfflineRefs, startOfflineGame, handleOfflineMove, restartOfflineGame, clearOfflineBoard } from '../modes/offline.js';
import { mountCursor } from '../components/cursor.js';
import { ROWS, COLS } from '../components/board.js';
import { audio } from '../core/audio.js';

document.addEventListener('DOMContentLoaded', () => {
  initPlayPage();
  initConfetti();

  const boardEl = document.getElementById('board');

  initOfflineRefs({
    boardEl,
    infoEl: document.getElementById('info'),
    subInfoEl: document.getElementById('sub-info'),
    restartBtn: document.getElementById('restart-btn'),
    leaderboardEl: document.getElementById('leaderboard')
  });

  boardEl.style.display = 'grid';
  startOfflineGame();

  bindBack('../play/', () => clearOfflineBoard());

  document.getElementById('restart-btn').addEventListener('click', () => restartOfflineGame());

  boardEl.addEventListener('click', e => {
    const cell = e.target.closest('.cell');
    if (!cell) return;
    handleOfflineMove(Number(cell.dataset.col));
  });

  mountCursor({
    boardEl,
    rows: ROWS,
    cols: COLS,
    mode: 'column',
    start: [0, 3],
    onSelect: (row, col) => handleOfflineMove(col)
  });

  window.addEventListener('resize', resizeConfetti);
});