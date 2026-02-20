import { useFrame, useThree } from '@react-three/fiber';
import { useRef, useEffect } from 'react';
import * as THREE from 'three';
import { useKeyboardControls } from '../../hooks/useKeyboardControls';
import { useMouseLook } from '../../hooks/useMouseLook';
import { useGameProgressStore } from '../../store/gameProgressStore';

const MOVE_SPEED = 5;
const PLAYER_HEIGHT = 1.6;

export default function PlayerController() {
  const { camera } = useThree();
  const { forward, backward, left, right } = useKeyboardControls();
  const { rotation } = useMouseLook();
  const velocity = useRef(new THREE.Vector3());
  const { hasWon, hasLost } = useGameProgressStore();

  useEffect(() => {
    camera.position.set(0, PLAYER_HEIGHT, 15);
    camera.rotation.order = 'YXZ';
  }, [camera]);

  useFrame((state, delta) => {
    if (hasWon || hasLost) return;

    // Apply mouse rotation
    camera.rotation.y = rotation.y;
    camera.rotation.x = rotation.x;

    // Calculate movement direction
    const direction = new THREE.Vector3();
    const frontVector = new THREE.Vector3(0, 0, (backward ? 1 : 0) - (forward ? 1 : 0));
    const sideVector = new THREE.Vector3((left ? 1 : 0) - (right ? 1 : 0), 0, 0);

    direction
      .subVectors(frontVector, sideVector)
      .normalize()
      .multiplyScalar(MOVE_SPEED * delta)
      .applyEuler(new THREE.Euler(0, camera.rotation.y, 0));

    // Update position with collision detection
    const newPosition = camera.position.clone().add(direction);

    // Simple boundary collision (keep player in room)
    if (Math.abs(newPosition.x) < 19 && Math.abs(newPosition.z) < 19) {
      camera.position.add(direction);
    }

    // Keep camera at player height
    camera.position.y = PLAYER_HEIGHT;
  });

  return null;
}
