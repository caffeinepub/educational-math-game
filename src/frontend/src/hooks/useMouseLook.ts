import { useEffect, useState } from 'react';

const SENSITIVITY = 0.002;
const MAX_PITCH = Math.PI / 2 - 0.1;

export function useMouseLook() {
  const [rotation, setRotation] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (document.pointerLockElement) {
        setRotation((prev) => ({
          x: Math.max(-MAX_PITCH, Math.min(MAX_PITCH, prev.x - e.movementY * SENSITIVITY)),
          y: prev.y - e.movementX * SENSITIVITY,
        }));
      }
    };

    document.addEventListener('mousemove', handleMouseMove);

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  return { rotation };
}
