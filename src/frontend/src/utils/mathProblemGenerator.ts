export interface MathProblem {
  question: string;
  answer: number;
  operation: 'addition' | 'subtraction' | 'multiplication' | 'division';
}

export function generateMathProblem(): MathProblem {
  const operations: MathProblem['operation'][] = ['addition', 'subtraction', 'multiplication', 'division'];
  const operation = operations[Math.floor(Math.random() * operations.length)];

  let num1: number, num2: number, answer: number, question: string;

  switch (operation) {
    case 'addition':
      num1 = Math.floor(Math.random() * 50) + 1;
      num2 = Math.floor(Math.random() * 50) + 1;
      answer = num1 + num2;
      question = `${num1} + ${num2} = ?`;
      break;

    case 'subtraction':
      num1 = Math.floor(Math.random() * 50) + 20;
      num2 = Math.floor(Math.random() * (num1 - 1)) + 1;
      answer = num1 - num2;
      question = `${num1} - ${num2} = ?`;
      break;

    case 'multiplication':
      num1 = Math.floor(Math.random() * 12) + 1;
      num2 = Math.floor(Math.random() * 12) + 1;
      answer = num1 * num2;
      question = `${num1} × ${num2} = ?`;
      break;

    case 'division':
      num2 = Math.floor(Math.random() * 10) + 2;
      answer = Math.floor(Math.random() * 10) + 1;
      num1 = num2 * answer;
      question = `${num1} ÷ ${num2} = ?`;
      break;

    default:
      num1 = 1;
      num2 = 1;
      answer = 2;
      question = '1 + 1 = ?';
  }

  return { question, answer, operation };
}
