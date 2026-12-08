// Memecoin pitch entry, one nap-backed line.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
const line = '$NAPCOIN: the first memecoin backed entirely by naps — stake nothing, sleep eight hours, and wake up emotionally leveraged.';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), line + '\n');
