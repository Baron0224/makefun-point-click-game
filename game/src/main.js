// Game state and wiring for The Last Light of Gull Rock.
import { VIEW } from './config.js';
import { SCENES, NPC_LINES } from './world.js';
import { render } from './render.js';
import { attachInput } from './input.js';
import { sounds } from './audio.js';
import { applyShot } from './shots.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');

export function freshState() {
  return {
    scene: 'cottage',
    inv: [],
    flags: {},
    selected: null,
    hover: null,
    ending: false,
    dialogue: { speaker: 'Wren', text: SCENES.cottage.intro },
  };
}

const state = freshState();

function say(speaker, text) {
  state.dialogue = { speaker, text };
}

function npcLine(npc) {
  const lines = NPC_LINES[npc];
  for (const entry of lines) {
    if (entry.when(state.flags)) return entry;
  }
  return lines[lines.length - 1];
}

function useHotspot(hs) {
  // Item puzzles: a hotspot that needs an item.
  if (hs.kind === 'use') {
    if (hs.flag && state.flags[hs.flag]) {
      if (hs.afterFlag && state.flags[hs.afterFlag]) {
        say('Wren', hs.afterLine);
      } else {
        say('Wren', hs.repeatLine || 'That is already done.');
      }
      sounds.click();
      return;
    }
    if (hs.needsFlags) {
      const missing = hs.needsFlags.filter((f) => !state.flags[f]);
      if (missing.length > 0) {
        say('Wren', hs.needsFlagsLine);
        sounds.wrong();
        return;
      }
    }
    const hasItem = state.inv.includes(hs.needs);
    const selectedRight = state.selected === hs.needs;
    if (!hasItem) {
      say('Wren', hs.needLine);
      sounds.wrong();
      return;
    }
    if (state.selected && !selectedRight) {
      say('Wren', `That does not work here. The ${hs.label.toLowerCase()} needs something else.`);
      sounds.wrong();
      return;
    }
    state.flags[hs.flag] = true;
    state.selected = null;
    say('Wren', hs.doneLine);
    if (hs.flag === 'lampLit') {
      state.ending = true;
      sounds.light();
    } else {
      sounds.unlock();
    }
    return;
  }
  if (hs.kind === 'take') {
    state.inv.push(hs.item);
    state.flags[hs.item] = true;
    say('Wren', hs.takeLine);
    sounds.take();
    return;
  }
  if (hs.kind === 'go') {
    if (hs.needsFlag && !state.flags[hs.needsFlag]) {
      say('Wren', hs.blockedLine);
      sounds.wrong();
      return;
    }
    state.scene = hs.to;
    state.selected = null;
    say('Wren', SCENES[hs.to].intro);
    sounds.click();
    return;
  }
  if (hs.kind === 'talk') {
    const line = npcLine(hs.npc);
    say(line.speaker, line.text);
    sounds.click();
    return;
  }
  if (hs.kind === 'examine') {
    say('Wren', hs.line);
    sounds.click();
  }
}

function draw() {
  render(ctx, state, state.hover);
}

attachInput(canvas, state, {
  onHover: draw,
  onSelect: (item) => {
    const name = item.charAt(0).toUpperCase() + item.slice(1);
    say('Wren', `Holding the ${name.toLowerCase()} — click a hotspot to use it there.`);
    draw();
  },
  onHotspot: (hs) => {
    useHotspot(hs);
    draw();
  },
  onRestart: () => {
    const next = freshState();
    Object.assign(state, next);
    draw();
  },
});

// Deterministic screenshots: ?shot=start|play|end presets the state,
// and ?seed= is accepted and ignored — the game has no randomness.
applyShot(state, window.location.search);
draw();

// Keep the canvas painted even if a font loads late.
if (document.fonts && document.fonts.ready) {
  document.fonts.ready.then(draw);
}
