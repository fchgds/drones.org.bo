// Convierte los originales de WordPress (carpeta pasada como argumento) a WebP en public/images/logos.
// Uso: node scripts/optimize-images.mjs <carpeta-originales>
import sharp from 'sharp';
import { readdir, mkdir } from 'node:fs/promises';
import path from 'node:path';

const src = process.argv[2];
const out = 'public/images/logos';
const MAX = 600; // ancho máximo; los logos se muestran a ~250px
await mkdir(out, { recursive: true });
for (const f of await readdir(src)) {
  if (!/\.(png|jpe?g)$/i.test(f) || f.startsWith('cropped-')) continue;
  const name = f.replace(/\.(png|jpe?g)$/i, '').toLowerCase() + '.webp';
  const info = await sharp(path.join(src, f))
    .resize({ width: MAX, height: MAX, fit: 'inside', withoutEnlargement: true })
    .webp({ quality: 85 })
    .toFile(path.join(out, name));
  console.log(name, info.width, 'x', info.height, info.size, 'B');
}
