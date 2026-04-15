import { workerData, parentPort } from 'worker_threads';

// Получаем число от главного потока и возводим в квадрат
const result = workerData ** 2;

parentPort.postMessage(result);
