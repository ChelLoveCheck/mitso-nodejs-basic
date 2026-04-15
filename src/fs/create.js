import { access, writeFile } from 'fs/promises';
import { join } from 'path';
import { fileURLToPath } from 'url';

const __dirname = fileURLToPath(new URL('.', import.meta.url));

export const create = async () => {
  const filePath = join(__dirname, 'files', 'fresh.txt');
  try {
    await access(filePath);
    throw new Error('FS operation failed');
  } catch (err) {
    if (err.message === 'FS operation failed') throw err;
    await writeFile(filePath, 'I am fresh and young');
  }
};
