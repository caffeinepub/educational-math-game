import { Button } from '@/components/ui/button';
import { Maximize, Minimize } from 'lucide-react';
import { useFullscreen } from '../../hooks/useFullscreen';

export default function FullscreenButton() {
  const { isFullscreen, toggleFullscreen } = useFullscreen();

  return (
    <Button
      onClick={toggleFullscreen}
      size="icon"
      className="absolute top-4 right-4 bg-[oklch(0.95_0.05_60)] hover:bg-[oklch(0.90_0.08_60)] border-2 border-[oklch(0.35_0.25_25)]"
      title={isFullscreen ? 'Exit Fullscreen' : 'Enter Fullscreen'}
    >
      {isFullscreen ? <Minimize size={20} /> : <Maximize size={20} />}
    </Button>
  );
}
