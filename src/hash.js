import { createHash } from 'crypto';
import { createReadStream } from 'fs';
import { resolve } from 'path';

// Вычисляет SHA256 хэш файла и выводит его в консоль в виде hex
export const hash = (currentDir, filePath) => {
  if (!filePath) throw new Error('Invalid input');
  const fullPath = resolve(currentDir, filePath);

  return new Promise((res, rej) => {
    const hash = createHash('sha256');
    const stream = createReadStream(fullPath);

    stream.on('data', (chunk) => hash.update(chunk));
    stream.on('end', () => {
      console.log(hash.digest('hex'));
      res();
    });
    stream.on('error', rej);
  });
};
