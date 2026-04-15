import { Worker } from 'worker_threads';
import { cpus } from 'os';
import { join } from 'path';
import { fileURLToPath } from 'url';

const __dirname = fileURLToPath(new URL('.', import.meta.url));

export const runWorkers = () =>
  new Promise((resolve) => {
    const coresCount = cpus().length;
    const results = new Array(coresCount).fill(null);
    let completed = 0;

    for (let i = 0; i < coresCount; i++) {
      const workerData = 10 + i;
      const worker = new Worker(join(__dirname, 'worker.js'), { workerData });

      ((index) => {
        worker.on('message', (data) => {
          results[index] = { status: 'resolved', data };
        });
        worker.on('error', () => {
          results[index] = { status: 'error', data: null };
        });
        worker.on('exit', () => {
          completed++;
          if (completed === coresCount) {
            console.log(results);
            resolve(results);
          }
        });
      })(i);
    }
  });
