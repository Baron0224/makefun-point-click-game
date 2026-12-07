// World data: scenes, hotspots, items and dialogue for Gull Rock.
// A hotspot is { id, label, rect, kind, ... }.
// kind: 'take' (collect an item), 'go' (change scene), 'talk' (NPC),
// 'examine' (a line of description), 'use' (an item puzzle).
export const SCENES = {
  cottage: {
    name: "Keeper's Cottage",
    intro: 'Rain on the roof. The lamp is dark, and a ship is due before dawn.',
    hotspots: [
      { id: 'key', label: 'Brass key', rect: [150, 190, 100, 70], kind: 'take', item: 'key',
        takeLine: 'Took the brass key. It is cut for an old lock — the gate, most likely.' },
      { id: 'oil', label: 'Oil can', rect: [520, 390, 120, 80], kind: 'take', item: 'oil',
        takeLine: 'Took the oil can. It sloshes — enough for one long night.' },
      { id: 'matches', label: 'Matches', rect: [880, 150, 90, 50], kind: 'take', item: 'matches',
        takeLine: 'Took the matches. Four left. Strike them like you mean it.' },
      { id: 'marta', label: 'Marta', rect: [1030, 270, 120, 210], kind: 'talk', npc: 'marta' },
      { id: 'note', label: "Keeper's note", rect: [640, 400, 100, 60], kind: 'examine',
        line: 'Marta’s note: “Oil the lamp. Clean the lens. Then light it. The gate key hangs by the door.”' },
      { id: 'door', label: 'Door to the cliff', rect: [50, 300, 120, 230], kind: 'go', to: 'cliff' },
    ],
  },
  cliff: {
    name: 'Cliff Path',
    intro: 'Wind off the sea. The lamp room waits at the top of the rock.',
    hotspots: [
      { id: 'gull', label: 'Seagull', rect: [190, 200, 130, 90], kind: 'talk', npc: 'gull' },
      { id: 'cloth', label: 'Lens cloth', rect: [420, 420, 140, 90], kind: 'take', item: 'cloth',
        takeLine: 'Took the lens cloth from the bush. Soft, grey, patient with soot.' },
      { id: 'gate', label: 'Rusted gate', rect: [700, 210, 160, 250], kind: 'use', needs: 'key',
        needLine: 'The gate is rusted shut. It wants the brass key.',
        doneLine: 'The brass key turns with a scream of rust. The gate stands open.',
        repeatLine: 'The gate stands open. The steps climb to the lamp room.',
        flag: 'gateOpen' },
      { id: 'pathup', label: 'Steps to the lamp', rect: [760, 300, 130, 180], kind: 'go', to: 'lamp',
        needsFlag: 'gateOpen', blockedLine: 'The rusted gate blocks the steps. It needs the brass key.' },
      { id: 'back', label: 'Back to the cottage', rect: [50, 380, 120, 160], kind: 'go', to: 'cottage' },
    ],
  },
  lamp: {
    name: 'Lamp Room',
    intro: 'The great lamp squats dark in its glass house. The sea waits below.',
    hotspots: [
      { id: 'lens', label: 'Sooty lens', rect: [600, 170, 120, 120], kind: 'use', needs: 'cloth',
        needLine: 'The lens is black with soot. No light would get through it.',
        doneLine: 'Wiped the lens clean. It shines like held water.',
        repeatLine: 'The lens is clean. It shines like held water.',
        flag: 'lensClean', afterFlag: 'lampLit',
        afterLine: 'The lens is already clean. It shines like held water.' },
      { id: 'light', label: 'Light the lamp', rect: [620, 300, 90, 90], kind: 'use', needs: 'matches',
        needLine: 'A naked flame would do it — if the lamp had oil and a clean lens.',
        needsFlags: ['lampOiled', 'lensClean'],
        needsFlagsLine: 'Not yet. The lamp needs oil, and its lens needs cleaning, before a match means anything.',
        doneLine: 'Struck the match. The wick catches — and the light goes out over the sea.',
        flag: 'lampLit' },
      { id: 'lamp', label: 'The great lamp', rect: [550, 110, 190, 360], kind: 'use', needs: 'oil',
        needLine: 'The lamp’s tank is dry. It needs oil first.',
        doneLine: 'Poured the oil in. The wick drinks it up.',
        repeatLine: 'The lamp is oiled and waiting. Clean the lens, then light it.',
        flag: 'lampOiled', afterFlag: 'lampLit',
        afterLine: 'The lamp is lit. Its beam turns out over the black water.' },
      { id: 'stairs', label: 'Steps down', rect: [50, 400, 130, 150], kind: 'go', to: 'cliff' },
    ],
  },
};

// NPC lines. Each NPC answers with the first line whose `when` fits the flags.
export const NPC_LINES = {
  marta: [
    { when: (f) => f.lampLit, speaker: 'Marta',
      text: 'There it is — the light, turning. You did it, keeper. The ship will see it.' },
    { when: (f) => f.gateOpen, speaker: 'Marta',
      text: 'Gate’s open, then. Oil the lamp, clean the lens, and light it. In that order, mind.' },
    { when: (f) => f.key, speaker: 'Marta',
      text: 'You’ve got the key. The gate up the cliff is rusted — that key is the only thing that opens it.' },
    { when: () => true, speaker: 'Marta',
      text: 'You’re the new keeper? Then listen: oil the lamp, clean the lens, then light it. The key hangs by the door.' },
  ],
  gull: [
    { when: (f) => f.cloth, speaker: 'Seagull',
      text: 'Kree! You found the cloth. The old keeper left it in my bush. Fair trade — I keep the bush.' },
    { when: (f) => f.gateOpen, speaker: 'Seagull',
      text: 'Kree! The gate is open! Up the steps, keeper. The lamp is waiting.' },
    { when: () => true, speaker: 'Seagull',
      text: 'Kree! Something grey is caught in my bush. It smells of lamp oil and old storms.' },
  ],
};

export const ENDING = {
  title: 'THE LIGHT IS LIT',
  lines: [
    'The beam turns out over the black water, slow and gold.',
    'Far below, the ship answers with its own small light.',
    'Gull Rock keeps its promise for one more night.',
  ],
};
