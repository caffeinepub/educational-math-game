import { Canvas } from '@react-three/fiber';
import { Suspense, useState } from 'react';
import ClassroomEnvironment from '../components/Game3D/ClassroomEnvironment';
import PlayerController from '../components/Game3D/PlayerController';
import ProgressHUD from '../components/UI/ProgressHUD';
import WinScreen from '../components/UI/WinScreen';
import GameOverScreen from '../components/UI/GameOverScreen';
import FullscreenButton from '../components/UI/FullscreenButton';
import GameLayout from '../components/UI/GameLayout';
import { useGameProgressStore } from '../store/gameProgressStore';
import { Loader2 } from 'lucide-react';

export default function GamePage() {
  const { hasWon, hasLost } = useGameProgressStore();
  const [isPointerLocked, setIsPointerLocked] = useState(false);

  return (
    <GameLayout>
      <div className="w-full h-screen relative bg-black">
        <Canvas
          camera={{ fov: 75, near: 0.1, far: 1000 }}
          onPointerDown={(e) => {
            if (!isPointerLocked && e.target instanceof HTMLCanvasElement) {
              e.target.requestPointerLock();
            }
          }}
          onCreated={({ gl }) => {
            gl.domElement.addEventListener('pointerlockchange', () => {
              setIsPointerLocked(document.pointerLockElement === gl.domElement);
            });
          }}
        >
          <Suspense fallback={null}>
            <ClassroomEnvironment />
            <PlayerController />
          </Suspense>
        </Canvas>

        {!isPointerLocked && !hasWon && !hasLost && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/50 pointer-events-none">
            <div className="bg-[oklch(0.95_0.05_60)] p-8 rounded-lg border-4 border-[oklch(0.35_0.25_25)] shadow-2xl pointer-events-auto">
              <p className="text-2xl font-black text-center" style={{ fontFamily: 'Impact, sans-serif' }}>
                Click to Start
              </p>
              <p className="text-center mt-2 font-bold">Use WASD to move, Mouse to look</p>
            </div>
          </div>
        )}

        {isPointerLocked && !hasWon && !hasLost && (
          <>
            <ProgressHUD />
            <FullscreenButton />
          </>
        )}

        {hasWon && <WinScreen />}
        {hasLost && <GameOverScreen />}

        <div className="absolute bottom-4 left-4 text-white text-sm font-bold bg-black/50 px-3 py-2 rounded">
          Press ESC to unlock mouse
        </div>
      </div>
    </GameLayout>
  );
}
