export const rand = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;
export const shuffle = (list) => {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) {
    const j = rand(0, i);
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};

export const OPS = {
  add: { name: 'Addition', symbol: '+', word: 'plus', emoji: '🍎' },
  sub: { name: 'Subtraction', symbol: '−', word: 'minus', emoji: '🎈' },
  mul: { name: 'Multiplication', symbol: '×', word: 'times', emoji: '⭐' },
  div: { name: 'Division', symbol: '÷', word: 'divided by', emoji: '🍪' },
};

export const LEVELS = { easy: 5, medium: 10, hard: 20 };

// Answers are always whole numbers and never negative.
export function makeQuestion(op, level) {
  const max = LEVELS[level];
  const tableMax = Math.min(max, 12);
  let a = rand(1, max);
  let b = rand(1, max);
  let answer;
  if (op === 'add') answer = a + b;
  if (op === 'sub') {
    if (b > a) [a, b] = [b, a];
    answer = a - b;
  }
  if (op === 'mul') {
    a = rand(1, tableMax);
    b = rand(1, tableMax);
    answer = a * b;
  }
  if (op === 'div') {
    b = rand(1, tableMax);
    answer = rand(1, tableMax);
    a = b * answer;
  }
  return { a, b, answer };
}

export function makeChoices(answer) {
  const choices = new Set([answer]);
  while (choices.size < 4) {
    const n = answer + rand(-5, 5);
    if (n >= 0) choices.add(n);
  }
  return shuffle([...choices]);
}
