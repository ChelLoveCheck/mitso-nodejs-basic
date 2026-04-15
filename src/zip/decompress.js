import { createGunzip } from 'zlib';
import { createReadStream, createWriteStream } from 'fs';
import { join } from 'path';
import { fileURLToPath } from 'url';

const __dirname = fileURLToPath(new URL('.', import.meta.url));

export const decompress = () =>
  new Promise((resolve, reject) => {
    const src = createReadStream(join(__dirname, 'archive.gz'));
    const dest = createWriteStream(join(__dirname, 'fileToCompress.txt'));
    const gunzip = createGunzip();

    src.pipe(gunzip).pipe(dest);
    dest.on('finish', resolve);
    dest.on('error', reject);
  });
