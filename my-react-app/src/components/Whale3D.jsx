import { useRef } from 'react';
import { Canvas, useFrame, useLoader } from '@react-three/fiber';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader';
import { useThree } from '@react-three/fiber';
import whaleModel from '../assets/whale.glb';

function WhaleModel() {
  const ref = useRef();
  const gltf = useLoader(GLTFLoader, whaleModel);
  const { mouse } = useThree();  // remove viewport

  useFrame((state) => {  // remove delta
    if (!ref.current) return;
    // Smoothly rotate toward mouse position
    ref.current.rotation.y += (mouse.x * 0.5 - ref.current.rotation.y) * 0.05;
    ref.current.rotation.x += (-mouse.y * 0.3 - ref.current.rotation.x) * 0.05;
    // Gentle floating bob
    ref.current.position.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.3;
  });

  return (
    <primitive
      ref={ref}
      object={gltf.scene}
      scale={1.5}
      position={[0, 0, 0]}
    />
  );
}

export default function Whale3D() {
  return (
    <div style={{
      position: 'fixed',
      inset: 0,
      zIndex: 1,
      pointerEvents: 'none'
    }}>
      <Canvas camera={{ position: [0, 0, 10], fov: 45 }}>
        <ambientLight intensity={0.5} />
        <directionalLight position={[10, 10, 5]} intensity={1} />
        <WhaleModel />
      </Canvas>
    </div>
  );
}