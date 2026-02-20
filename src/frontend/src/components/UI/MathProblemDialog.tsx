import { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { generateMathProblem } from '../../utils/mathProblemGenerator';
import { useSubmitAnswer } from '../../hooks/useQueries';
import { useGameProgressStore } from '../../store/gameProgressStore';
import { useAICharacterStore } from '../../store/aiCharacterStore';
import { Loader2 } from 'lucide-react';

interface MathProblemDialogProps {
  problemId: number;
  onClose: () => void;
}

export default function MathProblemDialog({ problemId, onClose }: MathProblemDialogProps) {
  const [problem] = useState(() => generateMathProblem());
  const [answer, setAnswer] = useState('');
  const [feedback, setFeedback] = useState<'correct' | 'incorrect' | null>(null);
  const { mutate: submitAnswer, isPending } = useSubmitAnswer();
  const { addSolvedProblem, incrementCollectedItems } = useGameProgressStore();
  const { activate } = useAICharacterStore();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const userAnswer = parseInt(answer);
    const isCorrect = userAnswer === problem.answer;

    setFeedback(isCorrect ? 'correct' : 'incorrect');

    const playerId = 'player-' + Math.random().toString(36).substr(2, 9);
    submitAnswer(
      { playerId, problemId: BigInt(problemId), isCorrect },
      {
        onSuccess: () => {
          if (isCorrect) {
            addSolvedProblem(problemId);
            incrementCollectedItems();
            setTimeout(() => {
              onClose();
            }, 1500);
          } else {
            activate();
            setTimeout(() => {
              onClose();
            }, 2000);
          }
        },
      }
    );
  };

  const dialogContent = (
    <Dialog open={true} onOpenChange={onClose}>
      <DialogContent className="bg-[oklch(0.95_0.05_60)] border-4 border-[oklch(0.35_0.25_25)]">
        <DialogHeader>
          <DialogTitle className="text-3xl font-black" style={{ fontFamily: 'Impact, sans-serif' }}>
            Math Problem #{problemId}
          </DialogTitle>
          <DialogDescription className="text-lg font-bold">Solve this problem to collect a notebook!</DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="bg-[oklch(0.90_0.08_60)] p-6 rounded-lg border-2 border-[oklch(0.35_0.25_25)]">
            <p className="text-4xl font-black text-center" style={{ fontFamily: 'Impact, sans-serif' }}>
              {problem.question}
            </p>
          </div>

          <div className="space-y-2">
            <Label htmlFor="answer" className="text-lg font-bold">
              Your Answer:
            </Label>
            <Input
              id="answer"
              type="number"
              value={answer}
              onChange={(e) => setAnswer(e.target.value)}
              placeholder="Enter your answer"
              className="text-2xl font-bold border-2 border-[oklch(0.35_0.25_25)]"
              disabled={isPending || feedback !== null}
              autoFocus
            />
          </div>

          {feedback === 'correct' && (
            <div className="bg-[oklch(0.75_0.18_120)] text-white p-4 rounded-lg border-2 border-[oklch(0.35_0.25_120)] text-center">
              <p className="text-2xl font-black">✓ CORRECT!</p>
              <p className="font-bold">Notebook collected!</p>
            </div>
          )}

          {feedback === 'incorrect' && (
            <div className="bg-[oklch(0.65_0.22_25)] text-white p-4 rounded-lg border-2 border-[oklch(0.35_0.25_25)] text-center">
              <p className="text-2xl font-black">✗ WRONG!</p>
              <p className="font-bold">The teacher is coming!</p>
            </div>
          )}

          <Button
            type="submit"
            disabled={!answer || isPending || feedback !== null}
            className="w-full text-xl font-black bg-[oklch(0.55_0.25_120)] hover:bg-[oklch(0.50_0.25_120)] border-2 border-[oklch(0.35_0.25_120)]"
            style={{ fontFamily: 'Impact, sans-serif' }}
          >
            {isPending ? (
              <>
                <Loader2 className="mr-2 animate-spin" />
                Checking...
              </>
            ) : (
              'Submit Answer'
            )}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );

  return createPortal(dialogContent, document.body);
}
