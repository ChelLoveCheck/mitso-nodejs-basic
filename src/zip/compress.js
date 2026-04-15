import { createGzip } from 'zlib';
import { createReadStream, createWriteStream } from 'fs';
import { join } from 'path';
import { fileURLToPath } from 'url';

const __dirname = fileURLToPath(new URL('.', import.meta.url));

export const compress = () =>
  new Promise((resolve, reject) => {
    const src = createReadStream(join(__dirname, 'fileToCompress.txt'));
    const dest = createWriteStream(join(__dirname, 'archive.gz'));
    const gzip = createGzip();

    src.pipe(gzip).pipe(dest);
    dest.on('finish', resolve);
    dest.on('error', reject);
  });
