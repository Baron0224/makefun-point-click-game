// Entrypoint for The Last Light of Gull Rock.
// Copies game/ and screenshots/ into the output directory and writes
// dossier.json with the kit library's buildDossier, so the sealed
// scorer can check the entry. Run it as:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { buildDossier } from './vendor/makefun-game.ts';

const root = resolve(import.meta.dirname);
const outDir = resolve(process.env.MAKEFUN_OUTPUT_DIR || '/output');

const caps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 48 * 1024 * 1024,
  game_path_max_bytes: 1000,
};

function copyTree(name: string): void {
  const from = join(root, name);
  const to = join(outDir, name);
  if (!existsSync(from)) throw new Error(`main.ts: missing ${name}/ beside main.ts`);
  mkdirSync(to, { recursive: true });
  cpSync(from, to, { recursive: true });
}

mkdirSync(outDir, { recursive: true });
copyTree('game');
copyTree('screenshots');

let dossier: Uint8Array;
try {
  dossier = buildDossier(outDir, caps);
} catch (error) {
  const reason = error instanceof Error ? error.message : String(error);
  console.error(`main.ts: buildDossier refuses this entry: ${reason}`);
  process.exit(1);
}
writeFileSync(join(outDir, 'dossier.json'), dossier);
console.log(`main.ts: wrote ${outDir}/dossier.json (${dossier.length} bytes)`);
