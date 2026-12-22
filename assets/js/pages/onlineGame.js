import { initPlayPage } from '../components/playpage.js';
import { bindBack } from '../components/nav.js';
import { navigateTo } from '../core/transition.js';
import { initConfetti, resizeConfetti, stopConfetti } from '../components/confetti.js';
import { initOnlineRefs, loadGameSession, clearGameSession, startOnlineGame, handleOnlineMove, requestOnlineRestart, leaveOnlineGame, clearOnlineBoard, setHooks } from '../modes/online.js';
import { waitForAuth } from '../core/rooms.js';
import { mountCursor } from '../components/cursor.js';
import { ROWS, COLS } from '../components/board.js';
import { recordHooks } from '../components/record.js';

document.addEventListener('DOMContentLoaded', async () => {
  initPlayPage();
  initConfetti();

  const boardEl = document.getElementById('board');

  initOnlineRefs({
    boardEl,
    infoEl: document.getElementById('info'),
    subInfoEl: document.getElementById('sub-info'),
    restartBtn: document.getElementById('restart-btn'),
    statusEl: null,
    leaderboardEl: document.getElementById('leaderboard')
  });

  bindBack('../../play/', async () => {
    await leaveOnlineGame();
    stopConfetti();
    clearOnlineBoard();
  });

  try {
    await waitForAuth();
  } catch (err) {
    console.error('Auth failed:', err);
    navigateTo('../../play/');
    return;
  }

  if (!loadGameSession()) {
    navigateTo('../../play/');
    return;
  }

  clearGameSession();

  setHooks(recordHooks(document.getElementById('award')));
  boardEl.style.display = 'grid';
  startOnlineGame();

  document.getElementById('restart-btn').addEventListener('click', () => requestOnlineRestart());

  boardEl.addEventListener('click', e => {
    const cell = e.target.closest('.cell');
    if (!cell) return;
    handleOnlineMove(Number(cell.dataset.col));
  });

  mountCursor({
    boardEl,
    rows: ROWS,
    cols: COLS,
    mode: 'column',
    start: [0, 3],
    onSelect: (row, col) => handleOnlineMove(col)
  });

  window.addEventListener('resize', resizeConfetti);
});