import { access, readFile } from 'fs/promises';
import { join } from 'path';
import { fileURLToPath } from 'url';

const __dirname = fileURLToPath(new URL('.', import.meta.url));

export const read = async () => {
  const filePath = join(__dirname, 'files', 'fileToRead.txt');
  try {
    await access(filePath);
  } catch {
    throw new Error('FS operation failed');
  }
  const content = await readFile(filePath, 'utf-8');
  console.log(content);
};
