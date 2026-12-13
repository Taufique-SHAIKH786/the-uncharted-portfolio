import React, { Suspense, useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Float, Html, Sparkles } from '@react-three/drei';
import * as THREE from 'three';
import {
  EMOTIONAL_DIMENSIONS,
  EmotionalDimensionId,
  PURSUIT_WORLDS,
  WorldId,
} from '../../data/worldsData';
import { SpatialVideoPortal } from './SpatialVideoPortal';

interface FourWorldsCanvasProps {
  /** Normalized scroll progress through The Pursuit (0.0 -> 1.0) */
  pursuitProgress: number;
  activeWorld: WorldId;
  activeEmotion: EmotionalDimensionId;
}

/**
 * THE SIGNATURE TRANSITION SYSTEM:
 * One continuous platinum-silver 3D light trail connecting all 4 worlds:
 * - World 01 (Freedom): Horizontal distant horizon
 * - World 02 (Aim): Razor-straight arrow trajectory
 * - World 03 (Discipline): Controlled diagonal metallic blade trail
 * - World 04 (Expression): Flowing calligraphic ink stroke
 * - Finale: Converges into the sculpted metallic TS Monogram!
 */
const SignatureLightTrail: React.FC<{ progress: number }> = ({ progress }) => {
  const tubeGeo = useMemo(() => {
    const curve = new THREE.CatmullRomCurve3([
      // World 01 — Horizon sweep
      new THREE.Vector3(-12, -2.4, 8),
      new THREE.Vector3(-5, -2.2, 2),
      new THREE.Vector3(0, -2.1, -4),
      new THREE.Vector3(6, -1.6, -12),
      // World 02 — Straight piercing arrow trajectory
      new THREE.Vector3(0, 0.0, -20),
      new THREE.Vector3(0, 0.0, -32),
      new THREE.Vector3(0, 0.0, -40),
      // World 03 — Controlled metallic diagonal blade arc
      new THREE.Vector3(-4.2, -1.4, -48),
      new THREE.Vector3(0, 0.4, -56),
      new THREE.Vector3(4.5, 2.2, -64),
      // World 04 — Flowing calligraphic ink ribbon
      new THREE.Vector3(2.8, -1.2, -74),
      new THREE.Vector3(-3.4, 1.4, -82),
      new THREE.Vector3(2.2, 0.3, -90),
      // Convergence into TS Monogram
      new THREE.Vector3(0, 0, -102),
    ]);
    return new THREE.TubeGeometry(curve, 220, 0.032, 8, false);
  }, []);

  const matRef = useRef<THREE.MeshBasicMaterial>(null);
  useFrame(({ clock }) => {
    if (matRef.current) {
      matRef.current.opacity = 0.48 + Math.sin(clock.getElapsedTime() * 2.2) * 0.14;
    }
  });

  return (
    <mesh geometry={tubeGeo}>
      <meshBasicMaterial
        ref={matRef}
        color="#e6eaef"
        transparent
        opacity={0.55 + progress * 0.25}
      />
    </mesh>
  );
};

/** WORLD 01: THE FREEDOM — Vast Terrain + Enormous Architectural Gateway + Horse-Riding Portal */
const WorldFreedom: React.FC<{ active: boolean; isMobile: boolean }> = ({ active, isMobile }) => {
  const terrainGeo = useMemo(() => {
    const geo = new THREE.PlaneGeometry(76, 48, isMobile ? 28 : 56, isMobile ? 20 : 38);
    const pos = geo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const y = pos.getY(i);
      // Keep central canyon clear for the gateway & video portal; hills rise on outer flanks
      const corridor = Math.min(1, Math.abs(x) / 14);
      const elevation =
        (Math.sin(x * 0.22) * Math.cos(y * 0.18) * 2.4 + Math.sin(x * 0.08) * 1.4) * corridor;
      pos.setZ(i, elevation);
    }
    geo.computeVertexNormals();
    return geo;
  }, [isMobile]);

  return (
    <group position={[0, 0, 0]}>
      {/* Vast Undulating Obsidian Terrain */}
      <mesh
        geometry={terrainGeo}
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, -3.5, -2]}
      >
        <meshStandardMaterial
          color="#13161b"
          metalness={0.7}
          roughness={0.55}
          wireframe
          transparent
          opacity={0.34}
        />
      </mesh>

      {/* Enormous Architectural Gateway Arches (Camera flies directly through!) */}
      {[7.5, 4.2].map((zPos, i) => (
        <group key={i} position={[0, 0.2, zPos]}>
          <mesh position={[-5.4, 0, 0]}>
            <boxGeometry args={[0.38, 8.2, 0.6]} />
            <meshStandardMaterial color="#1f232a" metalness={0.88} roughness={0.22} />
          </mesh>
          <mesh position={[5.4, 0, 0]}>
            <boxGeometry args={[0.38, 8.2, 0.6]} />
            <meshStandardMaterial color="#1f232a" metalness={0.88} roughness={0.22} />
          </mesh>
          <mesh position={[0, 4.1, 0]}>
            <boxGeometry args={[11.2, 0.34, 0.6]} />
            <meshStandardMaterial color="#c7ccd2" metalness={0.95} roughness={0.14} />
          </mesh>
        </group>
      ))}

      {/* Curved Panoramic Horse-Riding Spatial Cinema Portal */}
      <SpatialVideoPortal
        src="/videos/freedom-horse.mp4"
        active={active}
        position={[0, 0.1, -3.6]}
        width={12.4}
        height={6.9}
        curved
        selectiveSkinWarmth={0.12}
      />

      {/* Horizon Silver Particles */}
      <Sparkles
        count={isMobile ? 40 : 110}
        scale={[22, 8, 16]}
        position={[0, 0.5, -1]}
        size={1.6}
        speed={0.35}
        opacity={0.45}
        color="#d8dde4"
      />
    </group>
  );
};

/** WORLD 02: THE AIM — Concentric 3D Target Rings + Controlled Silver Light Beam + Archery Portal */
const WorldAim: React.FC<{ active: boolean; isMobile: boolean }> = ({ active, isMobile }) => {
  const ringsRef = useRef<THREE.Group>(null);
  useFrame(({ clock }) => {
    if (ringsRef.current) {
      ringsRef.current.children.forEach((child, idx) => {
        child.rotation.z = clock.getElapsedTime() * (idx % 2 === 0 ? 0.14 : -0.18);
      });
    }
  });

  return (
    <group position={[0, 0, -28]}>
      {/* Receding Concentric Architectural Target Rings */}
      <group ref={ringsRef}>
        {[
          { r: 6.4, z: 6.5, op: 0.25 },
          { r: 5.2, z: 3.4, op: 0.38 },
          { r: 4.1, z: 0.8, op: 0.55 },
        ].map((ring, idx) => (
          <mesh key={idx} position={[0, 0, ring.z]}>
            <torusGeometry args={[ring.r, 0.025, 16, 96]} />
            <meshStandardMaterial
              color="#d9dde3"
              metalness={0.95}
              roughness={0.12}
              transparent
              opacity={ring.op}
            />
          </mesh>
        ))}
      </group>

      {/* Controlled Silver Guiding Beam */}
      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 0, 2.5]}>
        <cylinderGeometry args={[0.012, 0.012, 12, 12]} />
        <meshBasicMaterial color="#ffffff" transparent opacity={0.4} />
      </mesh>

      {/* Spatial Archery Video Portal */}
      <SpatialVideoPortal
        src="/videos/aim-archery.mp4"
        active={active}
        position={[0, 0, -3.2]}
        width={11.4}
        height={6.4}
        selectiveSkinWarmth={0.1}
      />

      <Sparkles
        count={isMobile ? 30 : 85}
        scale={[14, 9, 12]}
        size={1.4}
        speed={0.2}
        opacity={0.4}
        color="#f4f1ea"
      />
    </group>
  );
};

/** WORLD 03: THE DISCIPLINE — Architectural Training Hall + Reflective Floor + Sword Portal */
const WorldDiscipline: React.FC<{ active: boolean; isMobile: boolean }> = ({ active, isMobile }) => {
  const colsRef = useRef<THREE.Group>(null);
  useFrame(({ clock }) => {
    if (colsRef.current) {
      const breathe = Math.sin(clock.getElapsedTime() * 0.7) * 0.12;
      colsRef.current.position.y = breathe;
    }
  });

  return (
    <group position={[0, 0, -56]}>
      {/* Dark Reflective Obsidian Training Floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -3.3, 0]}>
        <planeGeometry args={[40, 26]} />
        <meshStandardMaterial color="#0b0d10" metalness={0.92} roughness={0.14} />
      </mesh>

      {/* Geometric Architectural Monolith Columns flanking the hall */}
      <group ref={colsRef}>
        {[-6.2, 6.2].map((x) =>
          [5.2, 1.4, -2.4].map((z, idx) => (
            <mesh key={`${x}-${idx}`} position={[x, 0.4, z]}>
              <boxGeometry args={[0.42, 7.6, 0.42]} />
              <meshStandardMaterial color="#252930" metalness={0.9} roughness={0.2} />
            </mesh>
          ))
        )}
      </group>

      {/* Controlled Metallic Sword-Training Portal with Mirrored Floor Reflection */}
      <SpatialVideoPortal
        src="/videos/discipline-sword.mp4"
        active={active}
        position={[0, 0.1, -3.0]}
        width={11.2}
        height={6.3}
        selectiveSkinWarmth={0.08}
        mirroredFloor
      />

      <Sparkles
        count={isMobile ? 25 : 75}
        scale={[14, 7, 12]}
        size={1.3}
        speed={0.18}
        opacity={0.35}
        color="#c7ccd2"
      />
    </group>
  );
};

/** WORLD 04: THE EXPRESSION — Silent Poetic Universe of Ink, Calligraphy, Urdu/Hindi/English Words & Notebook Video */
const WorldExpression: React.FC<{
  active: boolean;
  activeEmotion: EmotionalDimensionId;
  isMobile: boolean;
}> = ({ active, activeEmotion, isMobile }) => {
  const emotionMeta =
    EMOTIONAL_DIMENSIONS.find((d) => d.id === activeEmotion) || EMOTIONAL_DIMENSIONS[0];

  const inkRibbonGeo = useMemo(() => {
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-6.5, -1.8, 3.0),
      new THREE.Vector3(-3.2, 2.2, 0.8),
      new THREE.Vector3(0.4, -0.9, 1.8),
      new THREE.Vector3(3.8, 2.4, -0.6),
      new THREE.Vector3(6.8, -1.2, 2.2),
    ]);
    return new THREE.TubeGeometry(curve, 100, 0.045, 10, false);
  }, []);

  const floatingWords = useMemo(
    () => [
      { text: 'عشق', pos: [-5.2, 2.1, 2.2] as [number, number, number], font: 'urdu' },
      { text: 'ख़ामोशी', pos: [5.1, 1.8, 1.8] as [number, number, number], font: 'hindi' },
      { text: 'FALSAFA', pos: [-4.9, -2.0, 2.6] as [number, number, number], font: 'mono' },
      { text: 'جنون', pos: [5.0, -1.9, 2.1] as [number, number, number], font: 'urdu' },
    ],
    []
  );

  return (
    <group position={[0, 0, -84]}>
      {/* Emotion-Responsive Atmospheric Light */}
      <pointLight
        position={[0, 2.4, 4]}
        intensity={emotionMeta.lightIntensity * 2.2}
        color={emotionMeta.atmosphereHex}
        distance={24}
      />

      {/* Flowing 3D Silver Ink Stroke */}
      <Float speed={1.1} rotationIntensity={0.08} floatIntensity={0.25}>
        <mesh geometry={inkRibbonGeo}>
          <meshStandardMaterial
            color={emotionMeta.atmosphereHex}
            metalness={0.94}
            roughness={0.14}
            transparent
            opacity={0.72}
          />
        </mesh>
      </Float>

      {/* Floating 3D Multilingual Typography (Urdu, Hindi, English) */}
      {active &&
        floatingWords.map((w) => (
          <Float key={w.text} speed={1.4} floatIntensity={0.4} position={w.pos}>
            <Html center distanceFactor={13} style={{ pointerEvents: 'none' }}>
              <span
                className={`select-none text-[#F4F1EA]/65 drop-shadow-[0_0_16px_rgba(255,255,255,0.2)] ${
                  w.font === 'urdu'
                    ? 'text-2xl'
                    : w.font === 'hindi'
                      ? 'text-xl'
                      : 'font-mono-tech text-xs tracking-[0.3em]'
                }`}
                style={
                  w.font === 'urdu'
                    ? { fontFamily: '"Noto Nastaliq Urdu", serif' }
                    : w.font === 'hindi'
                      ? { fontFamily: '"Noto Serif Devanagari", serif' }
                      : undefined
                }
              >
                {w.text}
              </span>
            </Html>
          </Float>
        ))}

      {/* Poetry-Writing Notebook Spatial Video Portal */}
      <SpatialVideoPortal
        src="/videos/expression-poetry.mp4"
        active={active}
        position={[0, 0.25, -2.8]}
        width={10.8}
        height={6.1}
        selectiveSkinWarmth={0.14}
      />

      {/* Silver Ink Dust Particles */}
      <Sparkles
        count={isMobile ? 45 : 130}
        scale={[18, 10, 14]}
        size={1.7}
        speed={0.15}
        opacity={0.5}
        color={emotionMeta.atmosphereHex}
      />
    </group>
  );
};

/** CONVERGENCE FINALE (z = -103): All Four Trails Unite into the Sculpted Metallic TS Monogram */
const ConvergenceMonogram: React.FC = () => {
  const ref = useRef<THREE.Group>(null);
  useFrame(({ clock }) => {
    if (ref.current) {
      ref.current.rotation.y = Math.sin(clock.getElapsedTime() * 0.45) * 0.35;
    }
  });
  return (
    <group ref={ref} position={[0, 0, -103]}>
      <mesh position={[-0.45, 0.52, 0]}>
        <boxGeometry args={[0.92, 0.13, 0.16]} />
        <meshStandardMaterial color="#f4f1ea" metalness={0.96} roughness={0.1} />
      </mesh>
      <mesh position={[-0.45, -0.08, 0]}>
        <boxGeometry args={[0.15, 1.15, 0.16]} />
        <meshStandardMaterial color="#d8dde4" metalness={0.95} roughness={0.14} />
      </mesh>
      <mesh position={[0.45, 0.52, 0]}>
        <boxGeometry args={[0.68, 0.13, 0.16]} />
        <meshStandardMaterial color="#f4f1ea" metalness={0.96} roughness={0.1} />
      </mesh>
      <mesh position={[0.18, 0.22, 0]}>
        <boxGeometry args={[0.13, 0.52, 0.16]} />
        <meshStandardMaterial color="#c7ccd2" metalness={0.92} roughness={0.16} />
      </mesh>
      <mesh position={[0.45, -0.02, 0]}>
        <boxGeometry args={[0.68, 0.13, 0.16]} />
        <meshStandardMaterial color="#f4f1ea" metalness={0.96} roughness={0.1} />
      </mesh>
      <mesh position={[0.72, -0.32, 0]}>
        <boxGeometry args={[0.13, 0.52, 0.16]} />
        <meshStandardMaterial color="#c7ccd2" metalness={0.92} roughness={0.16} />
      </mesh>
      <mesh position={[0.45, -0.58, 0]}>
        <boxGeometry args={[0.68, 0.13, 0.16]} />
        <meshStandardMaterial color="#f4f1ea" metalness={0.96} roughness={0.1} />
      </mesh>
      <mesh>
        <torusGeometry args={[2.2, 0.018, 16, 96]} />
        <meshStandardMaterial color="#c7ccd2" metalness={0.95} roughness={0.14} transparent opacity={0.55} />
      </mesh>
    </group>
  );
};

/** Smooth Scroll-Driven Cinematic Camera Flying Through All 4 Worlds */
const PursuitCameraRig: React.FC<{ progress: number }> = ({ progress }) => {
  const { camera } = useThree();
  const mouse = useRef({ x: 0, y: 0 });
  const targetPos = useRef(new THREE.Vector3(0, 0.4, 12));
  const lookAt = useRef(new THREE.Vector3(0, 0, -4));

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      mouse.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.current.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, []);

  useFrame((_, dt) => {
    const smooth = 1 - Math.exp(-5.5 * Math.min(dt, 0.05));
    // Dolly camera continuously from z = +12 (entering Freedom Gateway) to z = -94 (converging at TS Monogram)
    const camZ = 12 - progress * 106;
    const swayX = Math.sin(progress * Math.PI * 3) * 0.9 + mouse.current.x * 0.95;
    const swayY = Math.cos(progress * Math.PI * 2) * 0.25 + mouse.current.y * 0.5;

    targetPos.current.set(swayX, swayY, camZ);
    camera.position.lerp(targetPos.current, smooth);

    lookAt.current.lerp(new THREE.Vector3(mouse.current.x * 0.3, 0, camZ - 11), smooth);
    camera.lookAt(lookAt.current);
  });

  return null;
};

export const FourWorldsCanvas: React.FC<FourWorldsCanvasProps> = ({
  pursuitProgress,
  activeWorld,
  activeEmotion,
}) => {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener('resize', check, { passive: true });
    return () => window.removeEventListener('resize', check);
  }, []);

  return (
    <Canvas
      dpr={isMobile ? [1, 1.3] : [1, 1.85]}
      camera={{ position: [0, 0.4, 12], fov: isMobile ? 60 : 46, near: 0.1, far: 160 }}
      gl={{ alpha: true, antialias: !isMobile, powerPreference: 'high-performance' }}
      className="w-full h-full"
    >
      <color attach="background" args={['#08090B']} />
      <fog attach="fog" args={['#08090B', 9, 38]} />

      <ambientLight intensity={0.42} />
      <directionalLight position={[6, 10, 10]} intensity={1.8} color="#ffffff" />
      <directionalLight position={[-6, -4, -10]} intensity={0.9} color="#c7ccd2" />

      <Suspense fallback={null}>
        <SignatureLightTrail progress={pursuitProgress} />
        <WorldFreedom active={activeWorld === 'freedom'} isMobile={isMobile} />
        <WorldAim active={activeWorld === 'aim'} isMobile={isMobile} />
        <WorldDiscipline active={activeWorld === 'discipline'} isMobile={isMobile} />
        <WorldExpression
          active={activeWorld === 'expression'}
          activeEmotion={activeEmotion}
          isMobile={isMobile}
        />
        <ConvergenceMonogram />
        <PursuitCameraRig progress={pursuitProgress} />
      </Suspense>
    </Canvas>
  );
};
