import { useNavigate } from '@tanstack/react-router';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { BookOpen, Trophy, Play } from 'lucide-react';
import { useGetAllHighScores } from '../hooks/useQueries';

export default function MenuPage() {
  const navigate = useNavigate();
  const { data: highScores } = useGetAllHighScores();

  return (
    <div className="min-h-screen bg-gradient-to-br from-[oklch(0.85_0.15_120)] via-[oklch(0.90_0.12_90)] to-[oklch(0.88_0.18_60)] flex flex-col">
      <header className="bg-[oklch(0.45_0.20_25)] text-white py-6 shadow-lg border-b-4 border-[oklch(0.35_0.25_25)]">
        <div className="container mx-auto px-4">
          <h1 className="text-5xl font-black text-center tracking-tight" style={{ fontFamily: 'Impact, sans-serif' }}>
            MATH CLASSROOM
          </h1>
          <p className="text-center text-lg mt-2 font-bold">Learn Math or Face the Consequences!</p>
        </div>
      </header>

      <main className="flex-1 container mx-auto px-4 py-12 flex flex-col items-center justify-center gap-8">
        <Card className="w-full max-w-2xl bg-[oklch(0.95_0.05_60)] border-4 border-[oklch(0.35_0.25_25)] shadow-2xl">
          <CardHeader className="text-center bg-[oklch(0.75_0.18_50)] border-b-4 border-[oklch(0.35_0.25_25)]">
            <CardTitle className="text-4xl font-black" style={{ fontFamily: 'Impact, sans-serif' }}>
              <BookOpen className="inline-block mr-3 mb-1" size={40} />
              Welcome to Class!
            </CardTitle>
            <CardDescription className="text-lg font-bold text-[oklch(0.25_0.15_25)]">
              Solve math problems to collect notebooks and escape!
            </CardDescription>
          </CardHeader>
          <CardContent className="pt-8 pb-8 space-y-6">
            <div className="space-y-4">
              <h3 className="text-xl font-black text-center" style={{ fontFamily: 'Impact, sans-serif' }}>
                HOW TO PLAY:
              </h3>
              <ul className="space-y-3 text-base font-bold">
                <li className="flex items-start gap-3">
                  <span className="bg-[oklch(0.65_0.22_25)] text-white rounded-full w-7 h-7 flex items-center justify-center flex-shrink-0 font-black">
                    1
                  </span>
                  <span>Use WASD keys to move and mouse to look around</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="bg-[oklch(0.65_0.22_25)] text-white rounded-full w-7 h-7 flex items-center justify-center flex-shrink-0 font-black">
                    2
                  </span>
                  <span>Find and solve math problems scattered throughout the classroom</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="bg-[oklch(0.65_0.22_25)] text-white rounded-full w-7 h-7 flex items-center justify-center flex-shrink-0 font-black">
                    3
                  </span>
                  <span>Collect 7 notebooks to unlock the exit door</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="bg-[oklch(0.70_0.25_25)] text-white rounded-full w-7 h-7 flex items-center justify-center flex-shrink-0 font-black">
                    ⚠
                  </span>
                  <span className="text-[oklch(0.50_0.22_25)]">
                    Wrong answers make the teacher chase you!
                  </span>
                </li>
              </ul>
            </div>

            <Button
              onClick={() => navigate({ to: '/game' })}
              size="lg"
              className="w-full text-2xl py-8 font-black bg-[oklch(0.55_0.25_120)] hover:bg-[oklch(0.50_0.25_120)] text-white border-4 border-[oklch(0.35_0.25_120)] shadow-lg"
              style={{ fontFamily: 'Impact, sans-serif' }}
            >
              <Play className="mr-3" size={32} />
              START GAME
            </Button>
          </CardContent>
        </Card>

        {highScores && highScores.length > 0 && (
          <Card className="w-full max-w-2xl bg-[oklch(0.95_0.05_60)] border-4 border-[oklch(0.35_0.25_25)] shadow-2xl">
            <CardHeader className="bg-[oklch(0.80_0.18_60)] border-b-4 border-[oklch(0.35_0.25_25)]">
              <CardTitle className="text-2xl font-black flex items-center justify-center gap-3" style={{ fontFamily: 'Impact, sans-serif' }}>
                <Trophy className="text-[oklch(0.65_0.25_60)]" size={32} />
                HIGH SCORES
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-6">
              <div className="space-y-2">
                {highScores.slice(0, 5).map(([playerId, score], index) => (
                  <div
                    key={playerId}
                    className="flex justify-between items-center p-3 bg-[oklch(0.90_0.08_60)] rounded border-2 border-[oklch(0.35_0.25_25)]"
                  >
                    <span className="font-black text-lg">
                      #{index + 1} {playerId.slice(0, 8)}...
                    </span>
                    <span className="font-black text-xl text-[oklch(0.55_0.25_120)]">
                      {Number(score)} notebooks
                    </span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}
      </main>

      <footer className="bg-[oklch(0.45_0.20_25)] text-white py-6 border-t-4 border-[oklch(0.35_0.25_25)]">
        <div className="container mx-auto px-4 text-center">
          <p className="font-bold">
            © {new Date().getFullYear()} Math Classroom Game • Built with ❤️ using{' '}
            <a
              href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="underline hover:text-[oklch(0.85_0.15_60)]"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </footer>
    </div>
  );
}
