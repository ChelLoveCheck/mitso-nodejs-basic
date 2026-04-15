import { access, readdir } from 'fs/promises';
import { join } from 'path';
import { fileURLToPath } from 'url';

const __dirname = fileURLToPath(new URL('.', import.meta.url));

export const list = async () => {
  const dir = join(__dirname, 'files');
  try {
    await access(dir);
  } catch {
    throw new Error('FS operation failed');
  }
  const files = await readdir(dir);
  console.log(files);
};
