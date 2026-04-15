import { resolve, join, parse } from 'path';
import { readdir, stat } from 'fs/promises';
import { homedir } from 'os';

// Переход на уровень вверх (не выше корневого каталога)
export const up = (currentDir) => {
  const parent = resolve(currentDir, '..');
  // Если уже в корне — не меняем директорию
  if (parent === currentDir) return currentDir;
  return parent;
};

// Переход в указанную директорию (относительный или абсолютный путь)
export const cd = async (currentDir, targetPath) => {
  if (!targetPath) throw new Error('Invalid input');

  const newDir = resolve(currentDir, targetPath);

  // Проверяем что директория существует и это именно папка
  const info = await stat(newDir);
  if (!info.isDirectory()) throw new Error('Not a directory');

  return newDir;
};

// Вывод содержимого текущей директории в виде таблицы
export const ls = async (currentDir) => {
  const entries = await readdir(currentDir, { withFileTypes: true });

  // Разделяем на папки и файлы
  const dirs = entries
    .filter((e) => e.isDirectory())
    .map((e) => ({ name: e.name, type: 'directory' }))
    .sort((a, b) => a.name.localeCompare(b.name));

  const files = entries
    .filter((e) => e.isFile())
    .map((e) => ({ name: e.name, type: 'file' }))
    .sort((a, b) => a.name.localeCompare(b.name));

  // Сначала папки, потом файлы
  console.table([...dirs, ...files]);
};
