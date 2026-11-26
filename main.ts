// Front page for Thursday 26 November 2026: copies the pre-rendered entry.png to the output folder.
// The picture is drawn from source/page.html (HTML + SVG) with headless Chrome; see README.md.
import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const png = readFileSync(new URL('./entry.png', import.meta.url));

// The gate takes a whole PNG of at most 1 MiB: fail loudly here rather than hand over a bad file.
const PNG_SIGNATURE = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
if (!png.subarray(0, 8).equals(PNG_SIGNATURE)) throw new Error('entry.png is not a PNG');
if (png.length > 1024 * 1024) throw new Error(`entry.png is ${png.length} bytes, over 1 MiB`);

writeFileSync(join(outDir, 'entry.png'), png);
