// Hand-in program for "The Fog of Kopi Hill".
// Copies game/ and screenshots/ into the output directory and writes dossier.json there with the
// kit's unchanged buildDossier, so the judge's view is built from exactly these files.
// Local run:  MAKEFUN_OUTPUT_DIR=out node main.ts   (the grader uses /output)

import { cpSync, existsSync, mkdirSync, readdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError, type DossierCaps } from './vendor/makefun-game.ts';

const root = fileURLToPath(new URL('.', import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

mkdirSync(outDir, { recursive: true });
cpSync(join(root, 'game'), join(outDir, 'game'), { recursive: true });

// Only the JPEG/PNG screenshots go out, and never more than the bounty allows.
const shotDir = join(root, 'screenshots');
const shots = existsSync(shotDir) ? readdirSync(shotDir).filter((n) => /\.(jpe?g|png)$/i.test(n) && !n.startsWith('.')).sort() : [];
if (shots.length === 0 || shots.length > caps.screenshots!.max) {
  console.error(`expected 1-${caps.screenshots!.max} screenshots, found ${shots.length}`);
  process.exit(1);
}
mkdirSync(join(outDir, 'screenshots'), { recursive: true });
for (const name of shots) cpSync(join(shotDir, name), join(outDir, 'screenshots', name));

try {
  const dossier = buildDossier(outDir, caps);
  writeFileSync(join(outDir, 'dossier.json'), dossier);
  console.log(`dossier.json: ${dossier.byteLength} bytes, ${shots.length} screenshots -> ${outDir}`);
} catch (err) {
  const detail = err instanceof DossierError ? `dossier limit hit: ${err.message}` : String(err);
  console.error(detail);
  process.exit(1);
}
