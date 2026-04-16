// Задача на массивы: сложение двух матриц NxN
// Пример: matrixAddition([[1,2],[1,2]], [[2,3],[2,3]]) -> [[3,5],[3,5]]

export const matrixAddition = (matrixA, matrixB) => {
  return matrixA.map((row, i) =>
    row.map((val, j) => val + matrixB[i][j])
  );
};
