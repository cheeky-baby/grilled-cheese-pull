import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), "Mayo the outside of sourdough, fill with sharp cheddar, Gruyère and a smear of Dijon, cook low 4 minutes per side, lid on the last minute, rest 60 seconds so the pull stretches, not spills.");
