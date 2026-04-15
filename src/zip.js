import { createBrotliCompress, createBrotliDecompress } from 'zlib';
import { createReadStream, createWriteStream } from 'fs';
import { resolve, basename } from 'path';

// Сжать файл алгоритмом Brotli с использованием Streams API
export const compress = (currentDir, filePath, destPath) => {
  if (!filePath || !destPath) throw new Error('Invalid input');

  const srcFull = resolve(currentDir, filePath);
  const destFull = resolve(currentDir, destPath);

  return new Promise((res, rej) => {
    const readable = createReadStream(srcFull);
    const writable = createWriteStream(destFull);
    const brotli = createBrotliCompress();

    readable.pipe(brotli).pipe(writable);
    writable.on('finish', res);
    writable.on('error', rej);
    readable.on('error', rej);
  });
};

// Распаковать файл алгоритмом Brotli с использованием Streams API
export const decompress = (currentDir, filePath, destPath) => {
  if (!filePath || !destPath) throw new Error('Invalid input');

  const srcFull = resolve(currentDir, filePath);
  const destFull = resolve(currentDir, destPath);

  return new Promise((res, rej) => {
    const readable = createReadStream(srcFull);
    const writable = createWriteStream(destFull);
    const brotli = createBrotliDecompress();

    readable.pipe(brotli).pipe(writable);
    writable.on('finish', res);
    writable.on('error', rej);
    readable.on('error', rej);
  });
};
