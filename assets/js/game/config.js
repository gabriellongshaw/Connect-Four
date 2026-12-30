export const GAME = {
  id: 'connectfour',
  name: 'Connect Four',
  author: 'Gabriel Longshaw',
  boardgame: true,

  title: 'Connect Four | Drop Four in a Row',
  description: 'The classic drop game. Play on one device, online with a room code, or against a bot from easy to impossible. Earn coins, unlock pieces, finishes, boards and skies, and climb the leaderboard.',
  manifestDescription: 'The classic drop game. Play friends or a bot, earn coins, shop for pieces and boards, and climb the leaderboard.',
  keywords: 'Connect Four, four in a row, board game, web game, browser game, Gabriel Longshaw',
  tagline: 'Drop four in a row.',
  siteUrl: 'https://www.gabriellongshaw.co.uk/projects/connect-four/',
  preview: { width: 1200, height: 630, alt: 'Connect Four: a board with red and yellow discs and a Play button' },
  orientation: null,

  playPath: 'play/',
  guide: true,

  theme: { light: '#f2f8ff', dark: '#071526', accent: '#1a8cff' },
  toast: {
    light: '--bg:#ffffff;--fg:#0b1f3a;--meta:rgba(11,31,58,.7);--line:#bfdbfe;--soft:#dbeafe;--soft-hover:#bfdbfe;--accent:#0b5fcc;--on-accent:#ffffff;--shadow:0 10px 30px rgba(26,140,255,.22),0 2px 8px rgba(11,31,58,.08)',
    dark: '--bg:#10294a;--fg:#dbeafe;--meta:rgba(219,234,254,.6);--line:#1e3a6b;--soft:#12305a;--soft-hover:#1e3a6b;--accent:#60a5fa;--on-accent:#071526;--shadow:0 10px 30px rgba(0,0,0,.45),0 2px 8px rgba(0,0,0,.3)'
  },

  firestore: false,
  apiUrl: 'https://connectfour-gray.vercel.app/api/game',
  origins: ['https://connectfour-gray.vercel.app'],

  csp: {
    playPages: ['online/create-game/index.html', 'online/join-game/index.html'],
    play: { script: 'https://cdnjs.cloudflare.com https://cdn.jsdelivr.net' }
  },

  release: { repo: 'gabriellongshaw/connect-four', tagPrefix: 'v' },

  copy: {
    players: 'players',
    bestLabel: 'Total points',
    runsLabel: 'Games',
    lookDesc: 'Your pieces, finish, board and sky',
    lookAria: 'Connect Four look',
    shopDescription: 'Customise Connect Four with pieces, finishes, boards and skies.'
  },
  messages: {
    saveError: {
      anon: 'Guest saves are not enabled yet. Sign in to save your coins.',
      server: 'The server could not load your save. Try again soon.',
      offline: 'Could not reach the server. Check your connection.'
    }
  },

  overrides: []
};