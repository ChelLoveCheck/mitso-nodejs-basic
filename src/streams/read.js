import { createReadStream } from 'fs';
import { join } from 'path';
import { fileURLToPath } from 'url';

const __dirname = fileURLToPath(new URL('.', import.meta.url));

export const read = () =>
  new Promise((resolve, reject) => {
    const stream = createReadStream(join(__dirname, 'fileToRead.txt'));
    stream.pipe(process.stdout);
    stream.on('end', resolve);
    stream.on('error', reject);
  });
