// Pointer input: hover labels, hotspot clicks, inventory selection.
import { SCENE, INVENTORY } from './config.js';
import { SCENES } from './world.js';

function canvasPoint(canvas, event) {
  const rect = canvas.getBoundingClientRect();
  const x = ((event.clientX - rect.left) / rect.width) * canvas.width;
  const y = ((event.clientY - rect.top) / rect.height) * canvas.height;
  return { x, y };
}

function hitHotspot(state, x, y) {
  if (y > SCENE.height) return null;
  for (const hs of SCENES[state.scene].hotspots) {
    if (hs.kind === 'take' && state.flags[hs.item]) continue;
    if (hs.id === 'pathup' && !state.flags.gateOpen) continue;
    if (hs.id === 'gate' && state.flags.gateOpen) continue;
    const [hx, hy, hw, hh] = hs.rect;
    if (x >= hx && x <= hx + hw && y >= hy && y <= hy + hh) return hs;
  }
  return null;
}

function hitInventory(state, x, y) {
  if (y < INVENTORY.y) return null;
  for (let i = 0; i < state.inv.length; i++) {
    const ix = 300 + i * 180;
    if (x >= ix && x <= ix + 160 && y >= INVENTORY.y + 12 && y <= INVENTORY.y + 68) {
      return state.inv[i];
    }
  }
  return null;
}

export function attachInput(canvas, state, handlers) {
  canvas.addEventListener('mousemove', (event) => {
    const { x, y } = canvasPoint(canvas, event);
    const hs = hitHotspot(state, x, y);
    const item = hs ? null : hitInventory(state, x, y);
    state.hover = hs ? hs.id : null;
    canvas.style.cursor = hs || item ? 'pointer' : 'default';
    handlers.onHover();
  });

  canvas.addEventListener('mouseleave', () => {
    state.hover = null;
    handlers.onHover();
  });

  canvas.addEventListener('click', (event) => {
    const { x, y } = canvasPoint(canvas, event);
    if (state.flags.lampLit && state.ending) {
      handlers.onRestart();
      return;
    }
    const item = hitInventory(state, x, y);
    if (item) {
      state.selected = state.selected === item ? null : item;
      handlers.onSelect(item);
      return;
    }
    const hs = hitHotspot(state, x, y);
    if (hs) handlers.onHotspot(hs);
  });
}
