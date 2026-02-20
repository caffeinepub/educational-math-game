import { createPortal } from 'react-dom';
import { useNavigate } from '@tanstack/react-router';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Trophy, Home, RotateCcw } from 'lucide-react';
import { useGameProgressStore } from '../../store/gameProgressStore';

export default function WinScreen() {
  const navigate = useNavigate();
  const { collectedItems, reset } = useGameProgressStore();

  const handleRestart = () => {
    reset();
    window.location.reload();
  };

  const content = (
    <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50">
      <Card className="w-full max-w-2xl bg-[oklch(0.95_0.05_60)] border-4 border-[oklch(0.35_0.25_25)] shadow-2xl">
        <CardHeader className="text-center bg-[oklch(0.75_0.18_120)] border-b-4 border-[oklch(0.35_0.25_120)]">
          <CardTitle className="text-5xl font-black text-white" style={{ fontFamily: 'Impact, sans-serif' }}>
            <Trophy className="inline-block mr-3 mb-2" size={48} />
            YOU ESCAPED!
          </CardTitle>
        </CardHeader>
        <CardContent className="pt-8 pb-8 space-y-6">
          <div className="text-center space-y-4">
            <p className="text-3xl font-black" style={{ fontFamily: 'Impact, sans-serif' }}>
              Congratulations!
            </p>
            <p className="text-xl font-bold">You collected all {collectedItems} notebooks and escaped the classroom!</p>
          </div>

          <div className="flex gap-4">
            <Button
              onClick={handleRestart}
              size="lg"
              className="flex-1 text-xl font-black bg-[oklch(0.55_0.25_120)] hover:bg-[oklch(0.50_0.25_120)] border-2 border-[oklch(0.35_0.25_120)]"
              style={{ fontFamily: 'Impact, sans-serif' }}
            >
              <RotateCcw className="mr-2" />
              Play Again
            </Button>
            <Button
              onClick={() => navigate({ to: '/' })}
              size="lg"
              variant="outline"
              className="flex-1 text-xl font-black border-2 border-[oklch(0.35_0.25_25)]"
              style={{ fontFamily: 'Impact, sans-serif' }}
            >
              <Home className="mr-2" />
              Main Menu
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );

  return createPortal(content, document.body);
}
