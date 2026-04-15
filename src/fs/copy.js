import { access, cp } from 'fs/promises';
import { join } from 'path';
import { fileURLToPath } from 'url';

const __dirname = fileURLToPath(new URL('.', import.meta.url));

export const copy = async () => {
  const src = join(__dirname, 'files');
  const dest = join(__dirname, 'files_copy');

  try {
    await access(src);
  } catch {
    throw new Error('FS operation failed');
  }

  try {
    await access(dest);
    throw new Error('FS operation failed');
  } catch (err) {
    if (err.message === 'FS operation failed') throw err;
  }

  await cp(src, dest, { recursive: true });
};
