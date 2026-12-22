import { World } from './world.js';
import { isDark } from '../core/theme.js';
import { paletteDefaults } from '../core/boardcolors.js';

export function createScene(theme) {
  return new World(theme);
}

function setup(canvas) {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const w = canvas.clientWidth;
  const h = canvas.clientHeight;
  if (!w || !h) return null;
  if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
  }
  const ctx = canvas.getContext('2d');
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, w, h);
  return { ctx, w, h };
}

const shade = (hex, amount) => {
  const n = parseInt(hex.slice(1), 16);
  const mix = c => Math.round(amount < 0 ? c * (1 + amount) : c + (255 - c) * amount);
  return `rgb(${mix((n >> 16) & 255)},${mix((n >> 8) & 255)},${mix(n & 255)})`;
};

export function drawPiece(ctx, cx, cy, r, color, style = 'glossy') {
  ctx.save();
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.clip();
  if (style === 'outline') {
    ctx.fillStyle = color + '33';
    ctx.fillRect(cx - r, cy - r, r * 2, r * 2);
    ctx.restore();
    ctx.strokeStyle = color;
    ctx.lineWidth = Math.max(1.5, r * 0.22);
    ctx.beginPath();
    ctx.arc(cx, cy, r - ctx.lineWidth / 2, 0, Math.PI * 2);
    ctx.stroke();
    return;
  }
  if (style === 'flat') {
    ctx.fillStyle = color;
    ctx.fillRect(cx - r, cy - r, r * 2, r * 2);
  } else if (style === 'glass') {
    ctx.fillStyle = color + 'aa';
    ctx.fillRect(cx - r, cy - r, r * 2, r * 2);
    const g = ctx.createLinearGradient(cx - r, cy - r, cx + r, cy + r);
    g.addColorStop(0, 'rgba(255,255,255,0.65)');
    g.addColorStop(0.45, 'rgba(255,255,255,0)');
    ctx.fillStyle = g;
    ctx.fillRect(cx - r, cy - r, r * 2, r * 2);
  } else {
    const g = ctx.createRadialGradient(cx - r * 0.36, cy - r * 0.36, r * 0.1, cx, cy, r);
    g.addColorStop(0, shade(color, style === 'gem' ? 0.5 : 0.2));
    g.addColorStop(0.55, color);
    g.addColorStop(1, shade(color, -0.25));
    ctx.fillStyle = g;
    ctx.fillRect(cx - r, cy - r, r * 2, r * 2);
  }
  if (style === 'ring') {
    ctx.strokeStyle = 'rgba(0,0,0,0.28)';
    ctx.lineWidth = r * 0.14;
    ctx.beginPath();
    ctx.arc(cx, cy, r * 0.62, 0, Math.PI * 2);
    ctx.stroke();
  } else if (style === 'dimple') {
    ctx.fillStyle = 'rgba(0,0,0,0.22)';
    ctx.beginPath();
    ctx.arc(cx, cy, r * 0.34, 0, Math.PI * 2);
    ctx.fill();
  } else if (style === 'stripe') {
    ctx.fillStyle = 'rgba(255,255,255,0.3)';
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(-Math.PI / 4);
    ctx.fillRect(-r, -r * 0.28, r * 2, r * 0.56);
    ctx.restore();
  } else if (style === 'gem') {
    ctx.strokeStyle = 'rgba(255,255,255,0.45)';
    ctx.lineWidth = Math.max(1, r * 0.08);
    ctx.beginPath();
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      ctx.moveTo(cx, cy);
      ctx.lineTo(cx + Math.cos(a) * r, cy + Math.sin(a) * r);
    }
    ctx.stroke();
  }
  ctx.restore();
}

const PREVIEW_CELLS = ['.......', '.......', '...2...', '..121..', '.2112..', '12121..'].map(row => [...row].map(v => (v === '.' ? 0 : Number(v))));

export const boardHeight = w => ((w - w * 0.07) / 7) * 6 + w * 0.07;

export function boardColors(look) {
  const base = paletteDefaults(isDark());
  return { frame: look.board.frame || base.frame, cell: look.board.cell || base.cell };
}

export function drawBoard(ctx, look, { x, y, w, cells = PREVIEW_CELLS, falling = null, glow = null, time = 0 }) {
  const cols = 7;
  const rows = 6;
  const pad = w * 0.035;
  const cell = (w - pad * 2) / cols;
  const h = cell * rows + pad * 2;
  const colors = boardColors(look);
  ctx.fillStyle = colors.frame;
  ctx.beginPath();
  ctx.roundRect(x - w / 2, y, w, h, w * 0.06);
  ctx.fill();
  ctx.strokeStyle = 'rgba(0,0,0,0.12)';
  ctx.lineWidth = 1;
  ctx.stroke();
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const cx = x - w / 2 + pad + cell * (c + 0.5);
      const cy = y + pad + cell * (r + 0.5);
      ctx.fillStyle = colors.cell;
      ctx.beginPath();
      ctx.arc(cx, cy, cell * 0.44, 0, Math.PI * 2);
      ctx.fill();
      const v = cells[r][c];
      if (v === 1 || v === 2) {
        const lit = glow && glow.some(([gr, gc]) => gr === r && gc === c);
        drawPiece(ctx, cx, cy, cell * (lit ? 0.4 + Math.sin(time * 8) * 0.03 : 0.4), v === 1 ? look.skin.p1 : look.skin.p2, look.finish.style);
      }
    }
  }
  if (falling) {
    const cx = x - w / 2 + pad + cell * (falling.col + 0.5);
    const top = y - cell;
    const end = y + pad + cell * (falling.row + 0.5);
    drawPiece(ctx, cx, top + (end - top) * falling.t * falling.t, cell * 0.4, falling.player === 1 ? look.skin.p1 : look.skin.p2, look.finish.style);
  }
  return h;
}

export function drawLook(canvas, base, look, { scene } = {}) {
  const view = setup(canvas);
  if (!view) return;
  const { ctx, w, h } = view;
  if (scene) {
    if (scene.w !== w || scene.h !== h) scene.resize(w, h);
    scene.draw(ctx);
  }
  const bw = Math.min(w * 0.82, h * 1.15);
  const bh = (bw / 7) * 6 + bw * 0.07;
  drawBoard(ctx, look, { x: w / 2, y: Math.max(6, (h - bh) / 2), w: bw });
}