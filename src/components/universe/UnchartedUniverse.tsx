import React, { Suspense, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Environment, OrbitControls, Sparkles } from '@react-three/drei';
import * as THREE from 'three';
import { CONSTELLATION_NODES } from '../../data/portfolioData';
import { ConstellationObjectId, ExperienceMode } from '../../types/portfolio';
import { ConstellationObject } from './ConstellationObjects';

interface UnchartedUniverseProps {
  mode: ExperienceMode;
  selectedId: ConstellationObjectId | null;
  onSelectObject: (id: ConstellationObjectId | null) => void;
}

/** Central Metallic TS Monogram & Architectural Gyroscope Core */
const CentralMonogramCore: React.FC<{ mode: ExperienceMode }> = ({ mode }) => {
  const ring1Ref = useRef<THREE.Mesh>(null);
  const ring2Ref = useRef<THREE.Mesh>(null);
  const coreRef = useRef<THREE.Group>(null);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (ring1Ref.current) {
      ring1Ref.current.rotation.z = t * 0.14;
      ring1Ref.current.rotation.x = Math.PI * 0.35 + Math.sin(t * 0.3) * 0.08;
    }
    if (ring2Ref.current) {
      ring2Ref.current.rotation.y = -t * 0.2;
      ring2Ref.current.rotation.z = Math.PI * 0.22;
    }
    if (coreRef.current) {
      coreRef.current.rotation.y = Math.sin(t * 0.35) * 0.28;
    }
  });

  const visibleScale = mode === 'orbit' ? 1.05 : mode === 'cinematic' ? 0.72 : 0.85;

  return (
    <group scale={visibleScale}>
      {/* Central Sculpted Metallic "TS" Monogram Totem */}
      <group ref={coreRef}>
        {/* Architectural T */}
        <mesh position={[-0.36, 0.42, 0]}>
          <boxGeometry args={[0.76, 0.11, 0.14]} />
          <meshStandardMaterial color="#f4f1ea" metalness={0.96} roughness={0.12} />
        </mesh>
        <mesh position={[-0.36, -0.08, 0]}>
          <boxGeometry args={[0.13, 0.96, 0.14]} />
          <meshStandardMaterial color="#d8dde4" metalness={0.95} roughness={0.14} />
        </mesh>

        {/* Architectural S (Monolithic Geometric Bars) */}
        <mesh position={[0.38, 0.42, 0]}>
          <boxGeometry args={[0.56, 0.11, 0.14]} />
          <meshStandardMaterial color="#f4f1ea" metalness={0.96} roughness={0.12} />
        </mesh>
        <mesh position={[0.16, 0.18, 0]}>
          <boxGeometry args={[0.11, 0.44, 0.14]} />
          <meshStandardMaterial color="#c7ccd2" metalness={0.92} roughness={0.18} />
        </mesh>
        <mesh position={[0.38, -0.02, 0]}>
          <boxGeometry args={[0.56, 0.11, 0.14]} />
          <meshStandardMaterial color="#f4f1ea" metalness={0.96} roughness={0.12} />
        </mesh>
        <mesh position={[0.6, -0.26, 0]}>
          <boxGeometry args={[0.11, 0.44, 0.14]} />
          <meshStandardMaterial color="#c7ccd2" metalness={0.92} roughness={0.18} />
        </mesh>
        <mesh position={[0.38, -0.48, 0]}>
          <boxGeometry args={[0.56, 0.11, 0.14]} />
          <meshStandardMaterial color="#f4f1ea" metalness={0.96} roughness={0.12} />
        </mesh>
      </group>

      {/* Outer Metallic Gyroscope Rings */}
      <mesh ref={ring1Ref}>
        <torusGeometry args={[2.1, 0.016, 16, 100]} />
        <meshStandardMaterial color="#c7ccd2" metalness={0.95} roughness={0.15} transparent opacity={0.48} />
      </mesh>
      <mesh ref={ring2Ref}>
        <torusGeometry args={[1.65, 0.012, 16, 90]} />
        <meshStandardMaterial color="#8e95a0" metalness={0.9} roughness={0.22} transparent opacity={0.35} />
      </mesh>
    </group>
  );
};

/** Camera Rig: Smoothly evolves with scroll, mouse parallax, mode & clicked constellation object */
const CameraRig: React.FC<{
  mode: ExperienceMode;
  selectedId: ConstellationObjectId | null;
  positionsRef: React.MutableRefObject<Record<string, THREE.Vector3>>;
}> = ({ mode, selectedId, positionsRef }) => {
  const { camera } = useThree();
  const lookTarget = useRef(new THREE.Vector3(0, 0, 0));
  const desiredPos = useRef(new THREE.Vector3(0, 0.6, 12.5));
  const mouse = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      mouse.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.current.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, []);

  useFrame((_, dt) => {
    const smooth = 1 - Math.exp(-4.5 * Math.min(dt, 0.05));

    if (selectedId && positionsRef.current[selectedId]) {
      const objPos = positionsRef.current[selectedId];
      // Focus camera cleanly in front of the selected 3D object
      const radial = objPos.clone().normalize().multiplyScalar(3.6);
      desiredPos.current.copy(objPos).add(radial).add(new THREE.Vector3(0, 0.45, 2.2));
      camera.position.lerp(desiredPos.current, smooth);
      lookTarget.current.lerp(objPos, smooth);
      camera.lookAt(lookTarget.current);
      return;
    }

    if (mode === 'orbit') {
      // OrbitControls manages camera in orbit mode when no specific node is locked
      return;
    }

    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const p = Math.max(0, Math.min(1, window.scrollY / maxScroll));

    const baseZ = mode === 'cinematic' ? 14.5 : 12.2;
    const angle = p * Math.PI * 1.15;
    desiredPos.current.set(
      Math.sin(angle) * 3.8 + mouse.current.x * 1.15,
      0.8 - p * 2.2 + mouse.current.y * 0.75,
      baseZ - Math.sin(p * Math.PI) * 2.4
    );

    camera.position.lerp(desiredPos.current, smooth);
    lookTarget.current.lerp(new THREE.Vector3(mouse.current.x * 0.35, -p * 0.9, 0), smooth);
    camera.lookAt(lookTarget.current);
  });

  return null;
};

export const UnchartedUniverse: React.FC<UnchartedUniverseProps> = ({
  mode,
  selectedId,
  onSelectObject,
}) => {
  const [isMobile, setIsMobile] = useState(false);
  const [webglSupported, setWebglSupported] = useState(true);
  const positionsRef = useRef<Record<string, THREE.Vector3>>({});

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener('resize', check, { passive: true });
    try {
      const testCanvas = document.createElement('canvas');
      const ok = !!(testCanvas.getContext('webgl2') || testCanvas.getContext('webgl'));
      setWebglSupported(ok);
    } catch {
      setWebglSupported(false);
    }
    return () => window.removeEventListener('resize', check);
  }, []);

  const registerPosition = useCallback((id: ConstellationObjectId, pos: THREE.Vector3) => {
    if (!positionsRef.current[id]) {
      positionsRef.current[id] = pos.clone();
    } else {
      positionsRef.current[id].copy(pos);
    }
  }, []);

  const handleSelect = useCallback(
    (id: ConstellationObjectId) => {
      onSelectObject(selectedId === id ? null : id);
    },
    [onSelectObject, selectedId]
  );

  if (!webglSupported) return null;

  return (
    <div
      className={`fixed inset-0 z-[3] transition-opacity duration-700 ${
        mode === 'orbit' ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-85'
      }`}
    >
      <Canvas
        dpr={isMobile ? [1, 1.35] : [1, 2]}
        camera={{ position: [0, 0.6, 12.2], fov: isMobile ? 56 : 44 }}
        gl={{ alpha: true, antialias: !isMobile, powerPreference: 'high-performance' }}
        onPointerMissed={() => {
          if (selectedId) onSelectObject(null);
        }}
      >
        <Suspense fallback={null}>
          {/* Dramatic Monochromatic Studio Lighting */}
          <ambientLight intensity={0.45} />
          <directionalLight position={[8, 10, 8]} intensity={2.2} color="#ffffff" />
          <directionalLight position={[-8, -4, 4]} intensity={1.1} color="#c7ccd2" />
          <pointLight position={[0, 4, 6]} intensity={1.4} color="#f4f1ea" />
          <Environment preset="studio" />

          {/* Subtle Silver Dust Particles (Reduced on mobile for performance) */}
          <Sparkles
            count={isMobile ? 45 : 130}
            scale={[18, 12, 14]}
            size={1.6}
            speed={0.25}
            opacity={0.42}
            color="#c7ccd2"
          />

          {/* Central Metallic TS Monogram Core */}
          <CentralMonogramCore mode={mode} />

          {/* Six Independently Animated Personal Constellation Objects */}
          {CONSTELLATION_NODES.map((node) => (
            <ConstellationObject
              key={node.id}
              node={node}
              selected={selectedId === node.id}
              mode={mode}
              onSelect={handleSelect}
              registerPosition={registerPosition}
            />
          ))}

          <CameraRig mode={mode} selectedId={selectedId} positionsRef={positionsRef} />

          {/* Interactive Drag Orbit in ORBIT mode */}
          {mode === 'orbit' && !selectedId && (
            <OrbitControls
              enablePan={false}
              enableDamping
              dampingFactor={0.06}
              minDistance={7}
              maxDistance={19}
            />
          )}
        </Suspense>
      </Canvas>
    </div>
  );
};
