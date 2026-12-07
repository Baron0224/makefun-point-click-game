// Screenshot states for the entry's screenshots.
// ?shot=start  the cottage at the start, keeper and Marta in frame.
// ?shot=play   the cliff path mid-game, two items in the inventory.
// ?shot=end    the lamp room with the lamp lit and the ending shown.
import { SCENES } from './world.js';

export function applyShot(state, query) {
  const shot = new URLSearchParams(query).get('shot');
  if (!shot) return false;
  if (shot === 'start') {
    state.scene = 'cottage';
    state.dialogue = { speaker: 'Wren', text: SCENES.cottage.intro };
    return true;
  }
  if (shot === 'play') {
    state.scene = 'cliff';
    state.inv = ['key', 'oil'];
    state.flags.key = true;
    state.flags.oil = true;
    state.flags.gateOpen = true;
    state.dialogue = { speaker: 'Seagull', text: 'Kree! The gate is open! Up the steps, keeper. The lamp is waiting.' };
    return true;
  }
  if (shot === 'end') {
    state.scene = 'lamp';
    state.inv = ['key', 'oil', 'cloth', 'matches'];
    state.flags.key = true;
    state.flags.oil = true;
    state.flags.cloth = true;
    state.flags.matches = true;
    state.flags.gateOpen = true;
    state.flags.lampOiled = true;
    state.flags.lensClean = true;
    state.flags.lampLit = true;
    // No ending overlay here: the shot must show the lit lamp room
    // itself — scene, character, hotspots, dialogue, inventory.
    state.ending = false;
    state.dialogue = { speaker: 'Wren', text: 'The lamp is lit. Its beam turns out over the black water.' };
    return true;
  }
  return false;
}
