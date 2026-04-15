import { Transform } from 'stream';

export const transform = () =>
  new Promise((resolve, reject) => {
    const reverseTransform = new Transform({
      transform(chunk, _encoding, callback) {
        const reversed = chunk.toString().split('').reverse().join('');
        callback(null, reversed);
      },
    });

    process.stdin.pipe(reverseTransform).pipe(process.stdout);
    process.stdin.on('end', resolve);
    process.stdin.on('error', reject);
  });
