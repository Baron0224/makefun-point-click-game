// Canvas painting for Gull Rock. Every scene is drawn with plain canvas
// shapes and gradients — no image files, no network.
import { SCENE, DIALOGUE, INVENTORY, COLORS, ITEMS } from './config.js';
import { SCENES, ENDING } from './world.js';

function sky(ctx, top, bottom) {
  const g = ctx.createLinearGradient(0, 0, 0, SCENE.height);
  g.addColorStop(0, top);
  g.addColorStop(1, bottom);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, SCENE.width, SCENE.height);
}

function sea(ctx, y, top, bottom) {
  const g = ctx.createLinearGradient(0, y, 0, SCENE.height);
  g.addColorStop(0, top);
  g.addColorStop(1, bottom);
  ctx.fillStyle = g;
  ctx.fillRect(0, y, SCENE.width, SCENE.height - y);
  ctx.strokeStyle = 'rgba(255,255,255,0.25)';
  ctx.lineWidth = 2;
  for (let i = 0; i < 5; i++) {
    const wy = y + 18 + i * 26;
    ctx.beginPath();
    ctx.moveTo(40 + i * 90, wy);
    ctx.quadraticCurveTo(140 + i * 90, wy - 8, 260 + i * 90, wy);
    ctx.stroke();
  }
}

function sun(ctx, x, y, r, color) {
  const g = ctx.createRadialGradient(x, y, 4, x, y, r);
  g.addColorStop(0, color);
  g.addColorStop(1, 'rgba(255,180,90,0)');
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
}

function ground(ctx, y, color) {
  ctx.fillStyle = color;
  ctx.fillRect(0, y, SCENE.width, SCENE.height - y);
}

// Wren, the keeper: a small figure that reads by silhouette.
export function drawKeeper(ctx, x, y, scale) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  ctx.fillStyle = '#2c2118';
  ctx.beginPath(); ctx.arc(0, -78, 13, 0, Math.PI * 2); ctx.fill(); // head
  ctx.fillStyle = '#7a5a34'; // wide-brim hat
  ctx.beginPath(); ctx.ellipse(0, -88, 24, 7, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillRect(-11, -104, 22, 16);
  ctx.fillStyle = '#3d5a43'; // coat
  ctx.beginPath();
  ctx.moveTo(-16, -64); ctx.lineTo(16, -64); ctx.lineTo(22, 0); ctx.lineTo(-22, 0);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#2c2118'; // legs
  ctx.fillRect(-14, 0, 10, 26);
  ctx.fillRect(4, 0, 10, 26);
  ctx.fillStyle = '#ffd27a'; // lantern glow in hand
  ctx.beginPath(); ctx.arc(26, -40, 7, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
}

function drawMarta(ctx, x, y) {
  ctx.save();
  ctx.translate(x, y);
  ctx.fillStyle = '#5a3a4a';
  ctx.beginPath(); ctx.arc(0, -78, 13, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#8a8f98'; // grey bun
  ctx.beginPath(); ctx.arc(0, -90, 9, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#6e2f3c'; // shawl
  ctx.beginPath();
  ctx.moveTo(-20, -64); ctx.lineTo(20, -64); ctx.lineTo(28, 0); ctx.lineTo(-28, 0);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#3a2a22';
  ctx.fillRect(-16, 0, 12, 24);
  ctx.fillRect(4, 0, 12, 24);
  ctx.restore();
}

function drawGull(ctx, x, y, flap) {
  ctx.save();
  ctx.translate(x, y);
  ctx.fillStyle = '#f4f6f8';
  ctx.beginPath(); ctx.ellipse(0, 0, 26, 14, 0, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(24, -10, 9, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#f2a541'; // beak
  ctx.beginPath(); ctx.moveTo(32, -12); ctx.lineTo(44, -8); ctx.lineTo(32, -5); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#20242a';
  ctx.beginPath(); ctx.arc(26, -12, 2, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#dfe6ec';
  ctx.lineWidth = 5;
  ctx.beginPath(); ctx.moveTo(-6, -6); ctx.quadraticCurveTo(-26, -26 - flap, -44, -10); ctx.stroke();
  ctx.restore();
}

function hotspotGlow(ctx, rect, hovered) {
  const [x, y, w, h] = rect;
  ctx.save();
  ctx.strokeStyle = hovered ? COLORS.accent : 'rgba(255,210,122,0.45)';
  ctx.lineWidth = hovered ? 3 : 2;
  ctx.setLineDash([8, 6]);
  ctx.strokeRect(x, y, w, h);
  ctx.restore();
}

function paintCottage(ctx, state) {
  sky(ctx, COLORS.duskSkyTop, '#7a4a52');
  sun(ctx, 1080, 130, 90, '#ffb45a');
  ctx.fillStyle = COLORS.cottageWall;
  ctx.fillRect(0, 180, SCENE.width, 380);
  ctx.fillStyle = '#54382a';
  ctx.fillRect(0, 180, SCENE.width, 14);
  ground(ctx, 470, COLORS.cottageFloor);
  // Window with the dusk sea.
  ctx.fillStyle = '#1c2f45';
  ctx.fillRect(400, 220, 220, 150);
  ctx.fillStyle = COLORS.seaLight;
  ctx.fillRect(410, 290, 200, 70);
  ctx.fillStyle = '#e08a4e';
  ctx.fillRect(410, 230, 200, 60);
  ctx.strokeStyle = '#54382a';
  ctx.lineWidth = 8;
  ctx.strokeRect(400, 220, 220, 150);
  ctx.beginPath(); ctx.moveTo(510, 220); ctx.lineTo(510, 370); ctx.moveTo(400, 295); ctx.lineTo(620, 295); ctx.stroke();
  // Fireplace.
  ctx.fillStyle = '#3a2f2a';
  ctx.fillRect(990, 300, 150, 170);
  ctx.fillStyle = '#1a1210';
  ctx.fillRect(1010, 350, 110, 120);
  ctx.fillStyle = '#ff9a3c';
  ctx.beginPath(); ctx.moveTo(1030, 470); ctx.quadraticCurveTo(1065, 400, 1100, 470); ctx.closePath(); ctx.fill();
  // Table with oil can and note.
  ctx.fillStyle = '#5a3d28';
  ctx.fillRect(500, 430, 260, 16);
  ctx.fillRect(520, 446, 14, 24);
  ctx.fillRect(726, 446, 14, 24);
  // Door to the cliff.
  ctx.fillStyle = '#3d2b1e';
  ctx.fillRect(50, 300, 120, 230);
  ctx.fillStyle = '#2a1d13';
  ctx.fillRect(62, 312, 96, 218);
  ctx.fillStyle = COLORS.accent;
  ctx.beginPath(); ctx.arc(150, 420, 6, 0, Math.PI * 2); ctx.fill();
  // Key hook by the door.
  ctx.strokeStyle = '#c8b28a';
  ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(180, 190); ctx.lineTo(180, 210); ctx.stroke();
  if (!state.flags.key) {
    ctx.fillStyle = '#e8c85a';
    ctx.beginPath(); ctx.arc(180, 228, 10, 0, Math.PI * 2); ctx.fill();
    ctx.fillRect(176, 228, 8, 22);
  }
  // Oil can on the table.
  if (!state.flags.oil) {
    ctx.fillStyle = '#7d8894';
    ctx.fillRect(540, 390, 60, 44);
    ctx.beginPath(); ctx.moveTo(600, 396); ctx.lineTo(628, 380); ctx.lineTo(628, 392); ctx.closePath(); ctx.fill();
  }
  // Matches on the mantel.
  if (!state.flags.matches) {
    ctx.fillStyle = '#b03a2e';
    ctx.fillRect(880, 150, 60, 34);
    ctx.fillStyle = '#f2ead8';
    ctx.font = '12px system-ui, sans-serif';
    ctx.fillText('MATCHES', 884, 172);
  }
  // Note on the table.
  ctx.fillStyle = '#efe6cc';
  ctx.fillRect(650, 410, 60, 40);
  ctx.strokeStyle = '#8a7a5a';
  ctx.lineWidth = 1;
  ctx.strokeRect(650, 410, 60, 40);
  drawMarta(ctx, 1090, 470);
  drawKeeper(ctx, 340, 470, 1);
}

function paintCliff(ctx, state) {
  sky(ctx, COLORS.duskSkyTop, COLORS.duskSkyBottom);
  sun(ctx, 220, 120, 80, '#ffb45a');
  sea(ctx, 330, COLORS.seaLight, COLORS.seaDeep);
  ctx.fillStyle = COLORS.cliffRock;
  ctx.beginPath();
  ctx.moveTo(0, 560); ctx.lineTo(0, 380); ctx.lineTo(420, 340);
  ctx.lineTo(760, 360); ctx.lineTo(1080, 330); ctx.lineTo(1280, 360);
  ctx.lineTo(1280, 560); ctx.closePath(); ctx.fill();
  ctx.fillStyle = COLORS.cliffGrass;
  ctx.beginPath();
  ctx.moveTo(0, 400); ctx.lineTo(420, 360); ctx.lineTo(760, 380);
  ctx.lineTo(1080, 350); ctx.lineTo(1280, 380); ctx.lineTo(1280, 400);
  ctx.lineTo(1080, 372); ctx.lineTo(760, 400); ctx.lineTo(420, 382); ctx.lineTo(0, 420);
  ctx.closePath(); ctx.fill();
  // The lighthouse, far up the rock.
  ctx.fillStyle = '#e8e2d4';
  ctx.fillRect(1120, 180, 70, 160);
  ctx.fillStyle = '#33302a';
  ctx.fillRect(1112, 160, 86, 22);
  ctx.fillStyle = state.flags.lampLit ? COLORS.lampLit : '#2a343c';
  ctx.fillRect(1128, 128, 54, 32);
  if (state.flags.lampLit) {
    ctx.fillStyle = 'rgba(255,240,180,0.25)';
    ctx.beginPath(); ctx.moveTo(1155, 144); ctx.lineTo(1280, 60); ctx.lineTo(1280, 220); ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.moveTo(1155, 144); ctx.lineTo(900, 90); ctx.lineTo(900, 200); ctx.closePath(); ctx.fill();
  }
  // Bush with the cloth.
  ctx.fillStyle = '#2f5230';
  ctx.beginPath(); ctx.arc(480, 470, 46, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(440, 490, 30, 0, Math.PI * 2); ctx.fill();
  if (!state.flags.cloth) {
    ctx.fillStyle = '#c9c9c9';
    ctx.fillRect(462, 440, 44, 30);
  }
  // Rusted gate: folded open against its left post once unlocked.
  ctx.save();
  ctx.strokeStyle = state.flags.gateOpen ? '#8a7a5a' : '#6e4a2a';
  ctx.lineWidth = 8;
  const barXs = state.flags.gateOpen ? [706, 716, 726, 736, 746] : [716, 748, 780, 812, 844];
  for (const bx of barXs) {
    ctx.beginPath(); ctx.moveTo(bx, 220); ctx.lineTo(bx, 460); ctx.stroke();
  }
  const railEnd = state.flags.gateOpen ? 760 : 860;
  ctx.beginPath(); ctx.moveTo(700, 250); ctx.lineTo(railEnd, 250); ctx.moveTo(700, 430); ctx.lineTo(railEnd, 430); ctx.stroke();
  ctx.restore();
  if (!state.flags.gateOpen) {
    ctx.fillStyle = '#e8c85a';
    ctx.beginPath(); ctx.arc(780, 340, 12, 0, Math.PI * 2); ctx.fill();
  }
  drawGull(ctx, 250, 250, state.flags.cloth ? 4 : 10);
  drawKeeper(ctx, 580, 520, 1);
  // Back door at the cliff foot.
  ctx.fillStyle = '#3d2b1e';
  ctx.fillRect(50, 380, 120, 160);
  ctx.fillStyle = '#2a1d13';
  ctx.fillRect(62, 392, 96, 148);
}

function paintLamp(ctx, state) {
  sky(ctx, '#1c2a44', '#4a5a7a');
  sea(ctx, 420, COLORS.seaLight, COLORS.seaDeep);
  // Lamp room walls and windows.
  ctx.fillStyle = '#232d38';
  ctx.fillRect(0, 0, SCENE.width, 560);
  ctx.fillStyle = '#31404f';
  ctx.fillRect(60, 60, 200, 220);
  ctx.fillRect(1020, 60, 200, 220);
  ctx.fillStyle = '#7a5a6e';
  ctx.fillRect(72, 72, 176, 196);
  ctx.fillRect(1032, 72, 176, 196);
  ctx.fillStyle = COLORS.seaLight;
  ctx.fillRect(72, 180, 176, 88);
  ctx.fillRect(1032, 180, 176, 88);
  // Floor.
  ctx.fillStyle = '#1a222b';
  ctx.fillRect(0, 470, SCENE.width, 90);
  // The great lamp.
  ctx.fillStyle = COLORS.lampMetal;
  ctx.fillRect(600, 380, 90, 90);
  ctx.fillRect(560, 110, 170, 24);
  ctx.fillStyle = state.flags.lampLit ? COLORS.lampLit : '#20262e';
  ctx.beginPath(); ctx.arc(645, 240, 92, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = COLORS.lampMetal;
  ctx.lineWidth = 10;
  ctx.beginPath(); ctx.arc(645, 240, 92, 0, Math.PI * 2); ctx.stroke();
  if (state.flags.lampLit) {
    const g = ctx.createRadialGradient(645, 240, 20, 645, 240, 260);
    g.addColorStop(0, 'rgba(255,240,180,0.55)');
    g.addColorStop(1, 'rgba(255,240,180,0)');
    ctx.fillStyle = g;
    ctx.beginPath(); ctx.arc(645, 240, 260, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = 'rgba(255,240,180,0.35)';
    ctx.beginPath(); ctx.moveTo(700, 240); ctx.lineTo(1280, 120); ctx.lineTo(1280, 360); ctx.closePath(); ctx.fill();
  } else if (!state.flags.lensClean) {
    // Soot over the glass.
    ctx.fillStyle = 'rgba(10,10,12,0.55)';
    ctx.beginPath(); ctx.arc(645, 240, 92, 0, Math.PI * 2); ctx.fill();
  }
  // Stairs down.
  ctx.fillStyle = '#2c3844';
  for (let i = 0; i < 4; i++) ctx.fillRect(50, 470 - i * 22, 130 - i * 18, 20);
  drawKeeper(ctx, 420, 470, 1);
}

const PAINTERS = { cottage: paintCottage, cliff: paintCliff, lamp: paintLamp };

function wrapText(ctx, text, maxWidth) {
  const words = text.split(' ');
  const lines = [];
  let line = '';
  for (const word of words) {
    const test = line ? `${line} ${word}` : word;
    if (ctx.measureText(test).width > maxWidth && line) {
      lines.push(line);
      line = word;
    } else {
      line = test;
    }
  }
  if (line) lines.push(line);
  return lines;
}

export function render(ctx, state, hover) {
  ctx.clearRect(0, 0, 1280, 720);
  const scene = SCENES[state.scene];
  PAINTERS[state.scene](ctx, state);
  // Hotspot outlines.
  for (const hs of scene.hotspots) {
    if (hs.kind === 'take' && state.flags[hs.item]) continue;
    if (hs.id === 'pathup' && !state.flags.gateOpen) continue;
    if (hs.id === 'gate' && state.flags.gateOpen) continue;
    hotspotGlow(ctx, hs.rect, hover === hs.id);
  }
  // Hover label.
  if (hover) {
    const hs = scene.hotspots.find((h) => h.id === hover);
    if (hs) {
      ctx.font = '16px system-ui, sans-serif';
      const w = ctx.measureText(hs.label).width + 20;
      const [x, y] = hs.rect;
      ctx.fillStyle = 'rgba(10,16,22,0.85)';
      ctx.fillRect(Math.min(x, 1280 - w - 8), Math.max(y - 34, 4), w, 26);
      ctx.fillStyle = COLORS.accent;
      ctx.fillText(hs.label, Math.min(x, 1280 - w - 8) + 10, Math.max(y - 34, 4) + 18);
    }
  }
  // Scene name.
  ctx.font = '600 15px system-ui, sans-serif';
  ctx.fillStyle = 'rgba(242,234,216,0.75)';
  ctx.fillText(scene.name, 16, 28);
  // Dialogue bar.
  ctx.fillStyle = COLORS.dialogueBg;
  ctx.fillRect(DIALOGUE.x, DIALOGUE.y, DIALOGUE.width, DIALOGUE.height);
  ctx.fillStyle = COLORS.dialogueLine;
  ctx.fillRect(DIALOGUE.x, DIALOGUE.y, DIALOGUE.width, 2);
  ctx.font = '600 16px system-ui, sans-serif';
  ctx.fillStyle = COLORS.accent;
  ctx.fillText(state.dialogue.speaker, 24, DIALOGUE.y + 28);
  ctx.font = '17px system-ui, sans-serif';
  ctx.fillStyle = COLORS.text;
  const lines = wrapText(ctx, state.dialogue.text, DIALOGUE.width - 48);
  lines.slice(0, 2).forEach((ln, i) => ctx.fillText(ln, 24, DIALOGUE.y + 54 + i * 22));
  // Inventory strip.
  ctx.fillStyle = COLORS.inventoryBg;
  ctx.fillRect(INVENTORY.x, INVENTORY.y, INVENTORY.width, INVENTORY.height);
  ctx.fillStyle = COLORS.dialogueLine;
  ctx.fillRect(INVENTORY.x, INVENTORY.y, INVENTORY.width, 2);
  ctx.font = '600 14px system-ui, sans-serif';
  ctx.fillStyle = COLORS.textDim;
  ctx.fillText('INVENTORY', 24, INVENTORY.y + 30);
  ctx.fillText('Click an item, then a hotspot, to use it.', 24, INVENTORY.y + 56);
  state.inv.forEach((itemId, i) => {
    const x = 300 + i * 180;
    const y = INVENTORY.y + 12;
    const selected = state.selected === itemId;
    ctx.fillStyle = selected ? '#3a2f14' : '#1c2836';
    ctx.strokeStyle = selected ? COLORS.accent : '#44586e';
    ctx.lineWidth = selected ? 3 : 2;
    ctx.beginPath();
    ctx.roundRect(x, y, 160, 56, 8);
    ctx.fill();
    ctx.stroke();
    drawItemIcon(ctx, itemId, x + 28, y + 28);
    ctx.font = '15px system-ui, sans-serif';
    ctx.fillStyle = COLORS.text;
    ctx.fillText(ITEMS[itemId].name, x + 52, y + 34);
  });
  // Ending overlay.
  if (state.flags.lampLit && state.ending) {
    ctx.fillStyle = 'rgba(8,12,18,0.82)';
    ctx.fillRect(0, 0, 1280, 720);
    ctx.textAlign = 'center';
    ctx.fillStyle = COLORS.accent;
    ctx.font = '700 44px system-ui, sans-serif';
    ctx.fillText(ENDING.title, 640, 250);
    ctx.fillStyle = COLORS.text;
    ctx.font = '20px system-ui, sans-serif';
    ENDING.lines.forEach((ln, i) => ctx.fillText(ln, 640, 310 + i * 34));
    ctx.fillStyle = COLORS.textDim;
    ctx.font = '16px system-ui, sans-serif';
    ctx.fillText('Click anywhere to play again.', 640, 470);
    ctx.textAlign = 'left';
  }
}

export function drawItemIcon(ctx, itemId, x, y) {
  ctx.save();
  ctx.translate(x, y);
  if (itemId === 'key') {
    ctx.strokeStyle = '#e8c85a';
    ctx.lineWidth = 4;
    ctx.beginPath(); ctx.arc(-6, 0, 9, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(3, 0); ctx.lineTo(16, 0); ctx.moveTo(12, 0); ctx.lineTo(12, 7); ctx.moveTo(16, 0); ctx.lineTo(16, 7); ctx.stroke();
  } else if (itemId === 'oil') {
    ctx.fillStyle = '#7d8894';
    ctx.fillRect(-14, -8, 24, 16);
    ctx.beginPath(); ctx.moveTo(10, -4); ctx.lineTo(18, -9); ctx.lineTo(18, -3); ctx.closePath(); ctx.fill();
  } else if (itemId === 'cloth') {
    ctx.fillStyle = '#c9c9c9';
    ctx.beginPath(); ctx.moveTo(-14, -8); ctx.lineTo(14, -8); ctx.lineTo(10, 8); ctx.lineTo(-10, 8); ctx.closePath(); ctx.fill();
  } else if (itemId === 'matches') {
    ctx.fillStyle = '#b03a2e';
    ctx.fillRect(-14, -8, 28, 16);
    ctx.fillStyle = '#f2ead8';
    ctx.fillRect(-10, -4, 20, 3);
  }
  ctx.restore();
}
