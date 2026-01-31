import { useRef, useState, useMemo } from 'react';
import { useFrame, type ThreeEvent } from '@react-three/fiber';
import { useCursor, Text, Image } from '@react-three/drei';
import * as THREE from 'three';

interface PolaroidProps {
  position: [number, number, number];
  rotation: [number, number, number];
  url: string;
  caption: string;
  isActive: boolean;
  onSelect: () => void;
}

export const Polaroid = ({ position, rotation, url, caption, isActive, onSelect }: PolaroidProps) => {
  const group = useRef<THREE.Group>(null);
  const [hovered, setHover] = useState(false);
  const [flipped, setFlipped] = useState(false);
  
  useCursor(hovered);

  // If not active, reset flipped state
  useFrame(() => {
     if (!isActive && flipped) setFlipped(false);
  });

  const targetPosition = useMemo(() => new THREE.Vector3(...position), [position]);
  // Active position is closer to camera and centered
  const activePosition = useMemo(() => new THREE.Vector3(0, 0, 4), []); 
  
  const targetRotation = useMemo(() => new THREE.Euler(...rotation), [rotation]);
  // Active rotation depends on flip state
  // We offset it slightly so it doesn't look too perfect/artificial
  const frontRotation = new THREE.Euler(0, 0, 0);
  const backRotation = new THREE.Euler(0, Math.PI, 0);

  // Physics-like movement using simple lerp
  useFrame((state, delta) => {
    if (!group.current) return;

    // Movement smoothing
    const step = 4 * delta;
    
    // Position
    const currentTargetPos = isActive ? activePosition : targetPosition;
    // Add a tiny floating effect when active
    if (isActive) {
        currentTargetPos.y += Math.sin(state.clock.elapsedTime) * 0.02;
    }
    group.current.position.lerp(currentTargetPos, step);
    
    // Rotation
    let targetRot = targetRotation;
    if (isActive) {
        targetRot = flipped ? backRotation : frontRotation;
    }
    
    group.current.rotation.x = THREE.MathUtils.lerp(group.current.rotation.x, targetRot.x, step);
    group.current.rotation.y = THREE.MathUtils.lerp(group.current.rotation.y, targetRot.y, step);
    group.current.rotation.z = THREE.MathUtils.lerp(group.current.rotation.z, targetRot.z, step);
  });

  const handleClick = (e: ThreeEvent<MouseEvent>) => {
    e.stopPropagation();
    if (isActive) {
        setFlipped(!flipped);
    } else {
        onSelect();
    }
  };

  return (
    <group 
      ref={group}
      onPointerOver={() => setHover(true)}
      onPointerOut={() => setHover(false)}
      onClick={handleClick}
    >
      {/* Physical Photo Paper - Front */}
      <mesh position={[0, 0, 0]} castShadow receiveShadow>
         <boxGeometry args={[3, 3.6, 0.02]} />
         <meshStandardMaterial color="#f8f8f8" roughness={0.8} />
      </mesh>
      
      {/* The Image Itself */}
      <Image position={[0, 0.25, 0.02]} url={url} scale={[2.6, 2.6]} />
      
      {/* Shadow/Border effect (simple) */}
    
      {/* Back Side */}
      <mesh position={[0, 0, -0.01]} rotation={[0, Math.PI, 0]}>
         <planeGeometry args={[3, 3.6]} />
         <meshStandardMaterial color="#f0f0f0" roughness={1} />
      </mesh>
      
      {/* Handwritten Caption */}
      <Text
        position={[0, 0, -0.02]}
        rotation={[0, Math.PI, 0]}
        fontSize={0.15}
        color="#272C30"
        maxWidth={2.6}
        textAlign="center"
        anchorX="center"
        anchorY="middle"
      >
        {caption}
      </Text>
      
      {/* "Flip to read" hint when active and not flipped */}
      {isActive && !flipped && (
        <Text
             position={[0, -1.6, 0.1]}
             fontSize={0.1}
             color="#E3831F"
        >
            (Click to flip)
        </Text>
      )}
    </group>
  );
};