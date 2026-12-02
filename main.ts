import { cpSync, mkdirSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, resolve } from 'node:path';
import { buildDossier } from './vendor/makefun-game.ts';

const root = dirname(fileURLToPath(import.meta.url));
const output = resolve(process.env.MAKEFUN_OUTPUT_DIR || '/output');
mkdirSync(output, { recursive: true });
cpSync(resolve(root, 'game'), resolve(output, 'game'), { recursive: true, force: true, errorOnExist: false });
cpSync(resolve(root, 'screenshots'), resolve(output, 'screenshots'), { recursive: true, force: true, errorOnExist: false });
try {
  const dossier = buildDossier(output, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    game_max_files: 993,
    game_max_bytes: 50331648,
    game_path_max_bytes: 1000,
  });
  writeFileSync(resolve(output, 'dossier.json'), dossier);
  console.log(`Built Comet Courier dossier: ${output} (${dossier.length} bytes)`);
} catch (error) {
  const message = error instanceof Error ? error.message : String(error);
  console.error(`Dossier refused: ${message}`);
  process.exitCode = 1;
}
