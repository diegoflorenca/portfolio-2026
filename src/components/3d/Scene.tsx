import { Canvas } from '@react-three/fiber';
import { Environment, ContactShadows } from '@react-three/drei';
import { useState } from 'react';
import { Polaroid } from './Polaroid';

const PHOTOS = Array.from({ length: 12 }, (_, i) => ({
  id: i,
  position: [(Math.random() - 0.5) * 8, 0.05 + i * 0.01, (Math.random() - 0.5) * 5 + 1] as [number, number, number],
  rotation: [-Math.PI / 2, 0, (Math.random() - 0.5) * Math.PI] as [number, number, number],
  url: `https://picsum.photos/id/${10 + i}/600/600`,
  caption: `Figure ${i+1} \n . \n Visual Data Sample`,
  url: 'https://' + 'picsum.photos/id/' + (50 + i) + '/600/600',
  url: `https://picsum.photos/id/${10 + i}/600/600`
}));

export const Scene = () => {
  const [activeId, setActiveId] = useState<number | null>(null);

  return (
    <Canvas camera={{ position: [0, 8, 4], fov: 50 }}>
      {/* Background matches CSS background */}
      <color attach="background" args={['#F3F3EF']} />
      
      <ambientLight intensity={0.8} />
      <pointLight position={[10, 20, 10]} intensity={1.5} />
      
      <group onPointerMissed={() => setActiveId(null)}>
        {PHOTOS.map((photo) => (
          <Polaroid
            key={photo.id}
            {...photo}
            isActive={activeId === photo.id}
            onSelect={() => setActiveId(photo.id)}
          />
        ))}
      </group>
      
      <ContactShadows resolution={1024} scale={50} blur={2} opacity={0.4} far={10} color="#8a8a8a" />
      
      <Environment preset="studio" />
    </Canvas>
  );
};