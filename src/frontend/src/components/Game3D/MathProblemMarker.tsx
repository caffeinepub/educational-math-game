import { useRef, useState } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { useTexture, Billboard, Text } from '@react-three/drei';
import * as THREE from 'three';
import MathProblemDialog from '../UI/MathProblemDialog';
import { useGameProgressStore } from '../../store/gameProgressStore';

interface MathProblemMarkerProps {
  problemId: number;
  position: [number, number, number];
}

export default function MathProblemMarker({ problemId, position }: MathProblemMarkerProps) {
  const meshRef = useRef<THREE.Mesh>(null);
  const { camera } = useThree();
  const [showDialog, setShowDialog] = useState(false);
  const [isNearby, setIsNearby] = useState(false);
  const notebookTexture = useTexture('/assets/generated/notebook-icon.dim_128x128.png');
  const { solvedProblems } = useGameProgressStore();

  const isSolved = solvedProblems.includes(problemId);

  useFrame(() => {
    if (meshRef.current && !isSolved) {
      const distance = camera.position.distanceTo(new THREE.Vector3(...position));
      setIsNearby(distance < 3);

      // Rotate the marker
      meshRef.current.rotation.y += 0.02;
    }
  });

  if (isSolved) return null;

  return (
    <>
      <Billboard position={position}>
        <mesh ref={meshRef} onClick={() => isNearby && setShowDialog(true)}>
          <planeGeometry args={[1, 1]} />
          <meshBasicMaterial map={notebookTexture} transparent side={THREE.DoubleSide} />
        </mesh>
      </Billboard>

      {isNearby && !showDialog && (
        <Billboard position={[position[0], position[1] + 0.8, position[2]]}>
          <Text fontSize={0.3} color="#ffffff" outlineWidth={0.05} outlineColor="#000000">
            Click to solve
          </Text>
        </Billboard>
      )}

      {showDialog && <MathProblemDialog problemId={problemId} onClose={() => setShowDialog(false)} />}
    </>
  );
}
