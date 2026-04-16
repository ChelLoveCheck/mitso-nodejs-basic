import { Transform } from 'stream';
import { uncollapse } from './uncollapse.js';
import { matrixAddition } from './matrixAddition.js';

// Transform stream — накапливает входные данные и применяет нужную задачу
export const createTransformStream = (task) => {
  let buffer = '';

  return new Transform({
    transform(chunk, _encoding, callback) {
      buffer += chunk.toString();
      callback();
    },

    flush(callback) {
      const input = buffer.trim();
      let result;

      try {
        if (task === 'uncollapse') {
          result = uncollapse(input);

        } else if (task === 'matrixAddition') {
          // Входные данные: два JSON-массива через ":" 
          // Пример: [[1,2],[3,4]]:[[1,2],[3,4]]
          const [a, b] = input.split(':').map((s) => JSON.parse(s.trim()));
          result = JSON.stringify(matrixAddition(a, b));

        } else {
          callback(new Error(`Unknown task: ${task}`));
          return;
        }

        this.push(result + '\n');
        callback();
      } catch (err) {
        callback(new Error(`Failed to process input: ${err.message}`));
      }
    },
  });
};
