import { drawBoard } from './preview.js';

const MOVES = [3, 2, 3, 4, 3, 5, 3];
const FALL = 0.34;
const GAP = 0.5;
const HOLD = 2.4;

export class Demo {
  constructor() {
    this.reset();
  }

  reset() {
    this.cells = Array.from({ length: 6 }, () => Array(7).fill(0));
    this.step = 0;
    this.timer = 0.6;
    this.falling = null;
    this.glow = null;
    this.time = 0;
  }

  update(dt) {
    this.time += dt;
    if (this.falling) {
      this.falling.t += dt / FALL;
      if (this.falling.t >= 1) {
        const { col, row, player } = this.falling;
        this.cells[row][col] = player;
        this.falling = null;
        this.timer = GAP;
        if (this.step === MOVES.length) {
          this.glow = [[5, 3], [4, 3], [3, 3], [2, 3]];
          this.timer = HOLD;
        }
      }
      return;
    }
    this.timer -= dt;
    if (this.timer > 0) return;
    if (this.step === MOVES.length) {
      this.reset();
      return;
    }
    const col = MOVES[this.step];
    const player = this.step % 2 === 0 ? 1 : 2;
    let row = 5;
    while (row >= 0 && this.cells[row][col]) row -= 1;
    this.step += 1;
    this.falling = { col, row, player, t: 0 };
  }

  draw(ctx, look, { x, y, w }) {
    drawBoard(ctx, look, { x, y, w, cells: this.cells, falling: this.falling, glow: this.glow, time: this.time });
  }
}