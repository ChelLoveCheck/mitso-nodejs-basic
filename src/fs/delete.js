import { access, unlink } from 'fs/promises';
import { join } from 'path';
import { fileURLToPath } from 'url';

const __dirname = fileURLToPath(new URL('.', import.meta.url));

export const deleteFile = async () => {
  const filePath = join(__dirname, 'files', 'fileToRemove.txt');
  try {
    await access(filePath);
  } catch {
    throw new Error('FS operation failed');
  }
  await unlink(filePath);
};
