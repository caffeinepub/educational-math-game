import { useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { Billboard } from '@react-three/drei';
import { useTexture } from '@react-three/drei';
import * as THREE from 'three';
import { useAICharacterStore } from '../../store/aiCharacterStore';
import { useGameProgressStore } from '../../store/gameProgressStore';

export default function AICharacter() {
  const meshRef = useRef<THREE.Mesh>(null);
  const { camera } = useThree();
  const teacherTexture = useTexture('/assets/generated/teacher-character.dim_256x256.png');
  const { isActive, position, speed } = useAICharacterStore();
  const { setHasLost } = useGameProgressStore();

  useFrame((state, delta) => {
    if (!isActive || !meshRef.current) return;

    // Move toward player
    const targetPosition = camera.position.clone();
    const currentPosition = new THREE.Vector3(...position);
    const direction = targetPosition.sub(currentPosition).normalize();

    const newPosition: [number, number, number] = [
      position[0] + direction.x * speed * delta,
      1.6,
      position[2] + direction.z * speed * delta,
    ];

    useAICharacterStore.getState().setPosition(newPosition);

    // Check if caught player
    const distance = camera.position.distanceTo(new THREE.Vector3(...newPosition));
    if (distance < 1.5) {
      setHasLost(true);
    }
  });

  if (!isActive) return null;

  return (
    <Billboard position={position}>
      <mesh ref={meshRef}>
        <planeGeometry args={[2, 2]} />
        <meshBasicMaterial map={teacherTexture} transparent side={THREE.DoubleSide} />
      </mesh>
    </Billboard>
  );
}
