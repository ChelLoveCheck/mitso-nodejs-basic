import { createWriteStream } from 'fs';
import { join } from 'path';
import { fileURLToPath } from 'url';

const __dirname = fileURLToPath(new URL('.', import.meta.url));

export const write = () =>
  new Promise((resolve, reject) => {
    const dest = createWriteStream(join(__dirname, 'fileToWrite.txt'));
    process.stdin.pipe(dest);
    dest.on('finish', resolve);
    dest.on('error', reject);
  });
