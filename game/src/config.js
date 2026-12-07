// Shared constants for The Last Light of Gull Rock.
// One canvas, three scenes, a dialogue bar and an inventory strip.
export const VIEW = { width: 1280, height: 720 };
export const SCENE = { x: 0, y: 0, width: 1280, height: 560 };
export const DIALOGUE = { x: 0, y: 560, width: 1280, height: 80 };
export const INVENTORY = { x: 0, y: 640, width: 1280, height: 80 };

export const COLORS = {
  duskSkyTop: '#2b3a67',
  duskSkyBottom: '#e08a4e',
  seaDeep: '#16324a',
  seaLight: '#2e6b8a',
  cottageWall: '#6b4a35',
  cottageFloor: '#4a3226',
  cliffRock: '#5c5648',
  cliffGrass: '#4d6b3a',
  lampMetal: '#2f3a44',
  lampGlass: '#ffe9a8',
  lampLit: '#fff3c4',
  dialogueBg: '#101820',
  dialogueLine: '#33475c',
  inventoryBg: '#0c1218',
  text: '#f2ead8',
  textDim: '#b8ab90',
  accent: '#ffd27a',
};

export const ITEMS = {
  key: { name: 'Brass key', blurb: 'Heavy, cold, and cut for an old lock.' },
  oil: { name: 'Oil can', blurb: 'Sloshes. Enough for one long night.' },
  cloth: { name: 'Lens cloth', blurb: 'Soft, grey, and patient with soot.' },
  matches: { name: 'Matches', blurb: 'Four left. Strike them like you mean it.' },
};
