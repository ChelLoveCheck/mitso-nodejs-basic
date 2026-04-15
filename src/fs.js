import { resolve, join, basename } from 'path';
import { rename, unlink, writeFile } from 'fs/promises';
import { createReadStream, createWriteStream } from 'fs';

// Прочитать файл и вывести в консоль через Readable stream
export const cat = (currentDir, filePath) => {
  if (!filePath) throw new Error('Invalid input');
  const fullPath = resolve(currentDir, filePath);

  return new Promise((res, rej) => {
    const stream = createReadStream(fullPath, { encoding: 'utf-8' });
    stream.on('data', (chunk) => process.stdout.write(chunk));
    stream.on('end', () => {
      process.stdout.write('\n');
      res();
    });
    stream.on('error', rej);
  });
};

// Создать пустой файл в текущей директории
export const add = async (currentDir, fileName) => {
  if (!fileName) throw new Error('Invalid input');
  const fullPath = join(currentDir, fileName);
  await writeFile(fullPath, '', { flag: 'wx' }); // wx — ошибка если файл уже есть
};

// Переименовать файл (содержимое не меняется)
export const rn = async (currentDir, filePath, newName) => {
  if (!filePath || !newName) throw new Error('Invalid input');
  const fullPath = resolve(currentDir, filePath);
  const newPath = join(resolve(currentDir, filePath, '..'), newName);
  await rename(fullPath, newPath);
};

// Скопировать файл через Readable + Writable stream
export const cp = (currentDir, filePath, destDir) => {
  if (!filePath || !destDir) throw new Error('Invalid input');
  const srcPath = resolve(currentDir, filePath);
  const destPath = resolve(currentDir, destDir, basename(filePath));

  return new Promise((res, rej) => {
    const readable = createReadStream(srcPath);
    const writable = createWriteStream(destPath, { flags: 'wx' });
    readable.pipe(writable);
    writable.on('finish', res);
    writable.on('error', rej);
    readable.on('error', rej);
  });
};

// Переместить файл = скопировать + удалить оригинал
export const mv = async (currentDir, filePath, destDir) => {
  await cp(currentDir, filePath, destDir);
  await unlink(resolve(currentDir, filePath));
};

// Удалить файл
export const rm = async (currentDir, filePath) => {
  if (!filePath) throw new Error('Invalid input');
  const fullPath = resolve(currentDir, filePath);
  await unlink(fullPath);
};
