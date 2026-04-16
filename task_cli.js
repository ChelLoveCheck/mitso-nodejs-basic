import { createReadStream, createWriteStream } from 'fs';
import { pipeline } from 'stream/promises';
import { stat } from 'fs/promises';
import { parseArgs } from './src/args.js';
import { createTransformStream } from './src/transform.js';

// Парсим аргументы командной строки
const { task, input, output } = parseArgs();

// Флаг -t / --task обязателен
if (!task) {
  process.stderr.write('Error: --task (-t) is required\n');
  process.exit(1);
}

// Проверяем входной файл если задан
if (input) {
  try {
    const info = await stat(input);
    if (info.isDirectory()) throw new Error('Input is a directory');
  } catch (err) {
    process.stderr.write(`Error: cannot read input file "${input}": ${err.message}\n`);
    process.exit(1);
  }
}

// Проверяем выходной файл если задан
if (output) {
  try {
    const info = await stat(output).catch(() => null);
    if (info && info.isDirectory()) throw new Error('Output is a directory');
  } catch (err) {
    process.stderr.write(`Error: cannot write output file "${output}": ${err.message}\n`);
    process.exit(1);
  }
}

// Входной поток: файл или stdin
const inputStream = input ? createReadStream(input) : process.stdin;

// Выходной поток: файл или stdout
const outputStream = output ? createWriteStream(output) : process.stdout;

// Transform stream с выбранной задачей
const transformStream = createTransformStream(task);

// Запускаем pipeline: вход -> преобразование -> выход
try {
  await pipeline(inputStream, transformStream, outputStream);
} catch (err) {
  process.stderr.write(`Error: ${err.message}\n`);
  process.exit(1);
}
