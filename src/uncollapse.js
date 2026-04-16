// Задача на строки: разбить "склеенные" английские цифры на отдельные слова
// Пример: "eightsix" -> "eight six"

const DIGITS = ['zero','one','two','three','four','five','six','seven','eight','nine'];

export const uncollapse = (str) => {
  const result = [];
  let remaining = str;

  while (remaining.length > 0) {
    let found = false;
    for (const digit of DIGITS) {
      if (remaining.startsWith(digit)) {
        result.push(digit);
        remaining = remaining.slice(digit.length);
        found = true;
        break;
      }
    }
    // Если ни одна цифра не найдена — пропускаем символ
    if (!found) remaining = remaining.slice(1);
  }

  return result.join(' ');
};
