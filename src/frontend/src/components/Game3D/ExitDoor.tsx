import { useRef, useState } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { Text } from '@react-three/drei';
import * as THREE from 'three';
import { useGameProgressStore } from '../../store/gameProgressStore';

interface ExitDoorProps {
  position: [number, number, number];
}

export default function ExitDoor({ position }: ExitDoorProps) {
  const meshRef = useRef<THREE.Mesh>(null);
  const { camera } = useThree();
  const [isNearby, setIsNearby] = useState(false);
  const { collectedItems, setHasWon } = useGameProgressStore();

  const isUnlocked = collectedItems >= 7;

  useFrame(() => {
    if (meshRef.current) {
      const doorPosition = new THREE.Vector3(position[0], position[1] + 2.5, position[2]);
      const distance = camera.position.distanceTo(doorPosition);
      setIsNearby(distance < 3);

      if (isNearby && isUnlocked && distance < 2) {
        setHasWon(true);
      }
    }
  });

  return (
    <group position={position}>
      <mesh ref={meshRef} position={[0, 2.5, 0]}>
        <boxGeometry args={[3, 5, 0.3]} />
        <meshStandardMaterial color={isUnlocked ? '#4ade80' : '#ef4444'} />
      </mesh>

      <Text
        position={[0, 3, 0.2]}
        fontSize={0.5}
        color="#ffffff"
        anchorX="center"
        anchorY="middle"
        outlineWidth={0.05}
        outlineColor="#000000"
      >
        {isUnlocked ? 'EXIT' : 'LOCKED'}
      </Text>

      {isNearby && (
        <Text
          position={[0, 1.5, 0.2]}
          fontSize={0.3}
          color="#ffffff"
          anchorX="center"
          anchorY="middle"
          outlineWidth={0.05}
          outlineColor="#000000"
        >
          {isUnlocked ? 'Walk through to escape!' : `Collect ${7 - collectedItems} more notebooks`}
        </Text>
      )}
    </group>
  );
}
