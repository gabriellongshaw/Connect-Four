export const ACTIONS = [
  { id: 'left', label: 'Left', hint: 'Move the column highlight left' },
  { id: 'right', label: 'Right', hint: 'Move the column highlight right' },
  { id: 'place', label: 'Place', hint: 'Drop or place a piece on the highlighted spot' }
];

export const TOUCH_SCHEMES = {};
export const DEFAULT_TOUCH = {};
export const TOUCH_ROWS = [];
export const TOUCH_NOTE = '';

export const DEFAULT_KEYS = {
  left: ['ArrowLeft', 'KeyA', ''],
  right: ['ArrowRight', 'KeyD', ''],
  place: ['Space', '', '']
};

export const DEFAULT_PAD = {
  left: [14, -1],
  right: [15, -1],
  place: [0, -1]
};

export const stickActions = () => [];

export const PAD_NOTE = 'In menus the D-pad moves, A selects and B goes back.';