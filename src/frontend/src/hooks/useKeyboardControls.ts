import { useEffect, useState } from 'react';

export function useKeyboardControls() {
  const [keys, setKeys] = useState({
    forward: false,
    backward: false,
    left: false,
    right: false,
  });

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      switch (e.code) {
        case 'KeyW':
          setKeys((prev) => ({ ...prev, forward: true }));
          break;
        case 'KeyS':
          setKeys((prev) => ({ ...prev, backward: true }));
          break;
        case 'KeyA':
          setKeys((prev) => ({ ...prev, left: true }));
          break;
        case 'KeyD':
          setKeys((prev) => ({ ...prev, right: true }));
          break;
      }
    };

    const handleKeyUp = (e: KeyboardEvent) => {
      switch (e.code) {
        case 'KeyW':
          setKeys((prev) => ({ ...prev, forward: false }));
          break;
        case 'KeyS':
          setKeys((prev) => ({ ...prev, backward: false }));
          break;
        case 'KeyA':
          setKeys((prev) => ({ ...prev, left: false }));
          break;
        case 'KeyD':
          setKeys((prev) => ({ ...prev, right: false }));
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
    };
  }, []);

  return keys;
}
