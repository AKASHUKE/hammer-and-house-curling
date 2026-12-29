// Hammer & House — a curling duel (Node 22, standard library only).
// The game is this directory's game/ folder: plain static files a desktop
// browser loads offline (game/index.html, everything inline, no library and
// no network request). This entrypoint hands it in: it copies game/ and
// screenshots/ from beside this file to the output directory and writes
// dossier.json, the summary the judge reads, with the vendored make.fun
// library in vendor/makefun-game.ts (copied unchanged from the kit).
//
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError, type DossierCaps } from './vendor/makefun-game.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const GAME_TITLE = 'Hammer & House — a curling duel';
console.log(`${GAME_TITLE}: handing in game/ and screenshots/ to ${out}`);

mkdirSync(out, { recursive: true });
cpSync(join(here, 'game'), join(out, 'game'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) {
  cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });
}

// The scorer's own caps: at most 4 screenshots, each at most 256 KiB, and
// generous limits on the game/ tree (this entry is a single HTML file).
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

try {
  writeFileSync(join(out, 'dossier.json'), buildDossier(out, caps));
  console.log(`${GAME_TITLE}: dossier.json written to ${join(out, 'dossier.json')} — entry ready to hand in.`);
} catch (err) {
  if (!(err instanceof DossierError)) throw err;
  console.error(`${GAME_TITLE}: no dossier.json written: ${err.message}`);
  process.exitCode = 1;
}
