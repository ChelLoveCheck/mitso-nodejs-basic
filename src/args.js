// Парсим аргументы командной строки вручную без внешних библиотек
// Поддерживает форматы: -t value, --task value, --task=value

export const parseArgs = () => {
  const args = process.argv.slice(2);
  const result = { task: null, input: null, output: null };

  for (let i = 0; i < args.length; i++) {
    const arg = args[i];

    if (arg === '-t' || arg === '--task') {
      result.task = args[++i];
    } else if (arg.startsWith('--task=')) {
      result.task = arg.split('=')[1];
    } else if (arg === '-i' || arg === '--input') {
      result.input = args[++i];
    } else if (arg.startsWith('--input=')) {
      result.input = arg.split('=')[1];
    } else if (arg === '-o' || arg === '--output') {
      result.output = args[++i];
    } else if (arg.startsWith('--output=')) {
      result.output = arg.split('=')[1];
    }
  }

  return result;
};
