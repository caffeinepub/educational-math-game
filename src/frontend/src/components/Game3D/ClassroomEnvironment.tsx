import { useTexture } from '@react-three/drei';
import * as THREE from 'three';
import MathProblemMarker from './MathProblemMarker';
import ExitDoor from './ExitDoor';
import AICharacter from './AICharacter';

export default function ClassroomEnvironment() {
  const floorTexture = useTexture('/assets/generated/floor-texture.dim_512x512.png');
  const wallTexture = useTexture('/assets/generated/wall-texture.dim_1024x512.png');

  floorTexture.wrapS = floorTexture.wrapT = THREE.RepeatWrapping;
  floorTexture.repeat.set(8, 8);
  wallTexture.wrapS = wallTexture.wrapT = THREE.RepeatWrapping;
  wallTexture.repeat.set(4, 2);

  const problemPositions = [
    { id: 1, position: [5, 1.5, -8] as [number, number, number] },
    { id: 2, position: [-5, 1.5, -8] as [number, number, number] },
    { id: 3, position: [8, 1.5, 0] as [number, number, number] },
    { id: 4, position: [-8, 1.5, 0] as [number, number, number] },
    { id: 5, position: [5, 1.5, 8] as [number, number, number] },
    { id: 6, position: [-5, 1.5, 8] as [number, number, number] },
    { id: 7, position: [0, 1.5, 5] as [number, number, number] },
  ];

  return (
    <>
      <ambientLight intensity={0.6} />
      <directionalLight position={[10, 10, 5]} intensity={0.8} castShadow />
      <pointLight position={[0, 5, 0]} intensity={0.5} />

      {/* Floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
        <planeGeometry args={[40, 40]} />
        <meshStandardMaterial map={floorTexture} />
      </mesh>

      {/* Ceiling */}
      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 5, 0]}>
        <planeGeometry args={[40, 40]} />
        <meshStandardMaterial color="#e8e8e8" />
      </mesh>

      {/* Walls - Main room */}
      {/* North wall */}
      <mesh position={[0, 2.5, -20]} castShadow receiveShadow>
        <boxGeometry args={[40, 5, 0.5]} />
        <meshStandardMaterial map={wallTexture} />
      </mesh>

      {/* South wall */}
      <mesh position={[0, 2.5, 20]} castShadow receiveShadow>
        <boxGeometry args={[40, 5, 0.5]} />
        <meshStandardMaterial map={wallTexture} />
      </mesh>

      {/* East wall */}
      <mesh position={[20, 2.5, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.5, 5, 40]} />
        <meshStandardMaterial map={wallTexture} />
      </mesh>

      {/* West wall */}
      <mesh position={[-20, 2.5, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.5, 5, 40]} />
        <meshStandardMaterial map={wallTexture} />
      </mesh>

      {/* Interior walls for rooms */}
      <mesh position={[10, 2.5, -10]} castShadow receiveShadow>
        <boxGeometry args={[0.5, 5, 10]} />
        <meshStandardMaterial map={wallTexture} />
      </mesh>

      <mesh position={[-10, 2.5, -10]} castShadow receiveShadow>
        <boxGeometry args={[0.5, 5, 10]} />
        <meshStandardMaterial map={wallTexture} />
      </mesh>

      <mesh position={[10, 2.5, 10]} castShadow receiveShadow>
        <boxGeometry args={[0.5, 5, 10]} />
        <meshStandardMaterial map={wallTexture} />
      </mesh>

      <mesh position={[-10, 2.5, 10]} castShadow receiveShadow>
        <boxGeometry args={[0.5, 5, 10]} />
        <meshStandardMaterial map={wallTexture} />
      </mesh>

      {/* Math problem markers */}
      {problemPositions.map((problem) => (
        <MathProblemMarker key={problem.id} problemId={problem.id} position={problem.position} />
      ))}

      {/* Exit door */}
      <ExitDoor position={[0, 0, -19]} />

      {/* AI Character */}
      <AICharacter />
    </>
  );
}
