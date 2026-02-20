export interface MathProblem {
  id: number;
  question: string;
  answer: number;
  operation: 'addition' | 'subtraction' | 'multiplication' | 'division';
  position: [number, number, number];
}
