import { BookOpen } from 'lucide-react';
import { useGameProgressStore } from '../../store/gameProgressStore';

export default function ProgressHUD() {
  const { collectedItems } = useGameProgressStore();

  return (
    <div className="absolute top-4 left-1/2 -translate-x-1/2 bg-[oklch(0.95_0.05_60)] px-6 py-3 rounded-lg border-4 border-[oklch(0.35_0.25_25)] shadow-2xl">
      <div className="flex items-center gap-3">
        <BookOpen size={32} className="text-[oklch(0.55_0.25_120)]" />
        <div>
          <p className="text-sm font-bold text-[oklch(0.35_0.25_25)]">Notebooks Collected</p>
          <p className="text-3xl font-black" style={{ fontFamily: 'Impact, sans-serif' }}>
            {collectedItems} / 7
          </p>
        </div>
      </div>
    </div>
  );
}
