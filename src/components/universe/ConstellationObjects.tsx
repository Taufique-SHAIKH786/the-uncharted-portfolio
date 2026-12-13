import React, { useMemo, useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float, Html } from '@react-three/drei';
import * as THREE from 'three';
import { ConstellationNode, ConstellationObjectId, ExperienceMode } from '../../types/portfolio';

interface ConstellationObjectProps {
  node: ConstellationNode;
  selected: boolean;
  mode: ExperienceMode;
  onSelect: (id: ConstellationObjectId, worldPos: THREE.Vector3) => void;
  registerPosition: (id: ConstellationObjectId, pos: THREE.Vector3) => void;
}

const chromeMatProps = {
  color: '#d9dde3',
  metalness: 0.92,
  roughness: 0.16,
};

const darkMetalProps = {
  color: '#252930',
  metalness: 0.85,
  roughness: 0.28,
};

const platinumWireProps = {
  color: '#c7ccd2',
  transparent: true,
  opacity: 0.45,
};

/** 01 — PRECISION: Metallic Archery Arrow & Concentric Target */
const PrecisionSculpture: React.FC<{ hovered: boolean }> = ({ hovered }) => {
  const arrowRef = useRef<THREE.Group>(null);
  useFrame(({ clock }) => {
    if (arrowRef.current) {
      arrowRef.current.position.x = Math.sin(clock.getElapsedTime() * 1.6) * 0.18;
    }
  });
  return (
    <group scale={hovered ? 1.16 : 1}>
      {/* Concentric metallic target rings */}
      <mesh rotation={[0, Math.PI / 2, 0]} position={[0.45, 0, 0]}>
        <torusGeometry args={[0.72, 0.028, 16, 48]} />
        <meshStandardMaterial {...chromeMatProps} />
      </mesh>
      <mesh rotation={[0, Math.PI / 2, 0]} position={[0.45, 0, 0]}>
        <torusGeometry args={[0.42, 0.022, 16, 40]} />
        <meshStandardMaterial {...darkMetalProps} />
      </mesh>
      <mesh rotation={[0, Math.PI / 2, 0]} position={[0.45, 0, 0]}>
        <torusGeometry args={[0.14, 0.02, 12, 24]} />
        <meshStandardMaterial color="#ffffff" emissive="#c7ccd2" emissiveIntensity={0.45} metalness={0.9} roughness={0.1} />
      </mesh>

      {/* Metallic Archery Arrow */}
      <group ref={arrowRef} rotation={[0, 0, -Math.PI / 2]}>
        {/* Shaft */}
        <mesh position={[0, -0.05, 0]}>
          <cylinderGeometry args={[0.022, 0.022, 1.55, 16]} />
          <meshStandardMaterial {...chromeMatProps} />
        </mesh>
        {/* Broadhead tip */}
        <mesh position={[0, 0.82, 0]}>
          <coneGeometry args={[0.095, 0.26, 4]} />
          <meshStandardMaterial color="#ffffff" metalness={0.98} roughness={0.08} />
        </mesh>
        {/* Fletching vanes */}
        {[0, (Math.PI * 2) / 3, (Math.PI * 4) / 3].map((ang, i) => (
          <mesh key={i} position={[0, -0.68, 0]} rotation={[0, ang, 0]}>
            <boxGeometry args={[0.16, 0.24, 0.012]} />
            <meshStandardMaterial {...darkMetalProps} />
          </mesh>
        ))}
      </group>
    </group>
  );
};

/** 02 — INNOVATION: Rotating Futuristic Tech Core with Circuit Lattice */
const InnovationSculpture: React.FC<{ hovered: boolean }> = ({ hovered }) => {
  const outerRef = useRef<THREE.Mesh>(null);
  const innerRef = useRef<THREE.Mesh>(null);
  useFrame((_, dt) => {
    if (outerRef.current) {
      outerRef.current.rotation.y += dt * 0.45;
      outerRef.current.rotation.x += dt * 0.22;
    }
    if (innerRef.current) {
      innerRef.current.rotation.y -= dt * 0.7;
    }
  });
  return (
    <group scale={hovered ? 1.16 : 1}>
      <mesh ref={innerRef}>
        <octahedronGeometry args={[0.42, 0]} />
        <meshStandardMaterial {...chromeMatProps} />
      </mesh>
      <mesh ref={outerRef}>
        <icosahedronGeometry args={[0.72, 1]} />
        <meshStandardMaterial {...platinumWireProps} wireframe />
      </mesh>
      <mesh rotation={[Math.PI / 3, 0.4, 0]}>
        <torusGeometry args={[0.88, 0.015, 12, 64]} />
        <meshStandardMaterial {...chromeMatProps} />
      </mesh>
    </group>
  );
};

/** 03 — FREEDOM: Sculpted Architectural Metallic Horse Bust & Kinetic Arc */
const FreedomSculpture: React.FC<{ hovered: boolean }> = ({ hovered }) => {
  const horseCurve = useMemo(() => {
    return new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.35, -0.55, 0),
      new THREE.Vector3(-0.22, -0.05, 0.05),
      new THREE.Vector3(-0.08, 0.45, 0.04),
      new THREE.Vector3(0.24, 0.56, 0),
      new THREE.Vector3(0.55, 0.3, -0.02),
    ]);
  }, []);
  const maneCurve = useMemo(() => {
    return new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.55, -0.45, -0.06),
      new THREE.Vector3(-0.42, 0.12, -0.08),
      new THREE.Vector3(-0.18, 0.58, -0.04),
      new THREE.Vector3(0.08, 0.72, 0),
    ]);
  }, []);

  return (
    <group scale={hovered ? 1.18 : 1}>
      {/* Sculpted Chrome Neck & Head Arc */}
      <mesh>
        <tubeGeometry args={[horseCurve, 36, 0.13, 12, false]} />
        <meshStandardMaterial {...chromeMatProps} />
      </mesh>
      {/* Flowing Mane Ribbon */}
      <mesh>
        <tubeGeometry args={[maneCurve, 32, 0.055, 10, false]} />
        <meshStandardMaterial {...darkMetalProps} />
      </mesh>
      {/* Sculpted Ears */}
      <mesh position={[0.02, 0.72, 0.07]} rotation={[0, 0, -0.2]}>
        <coneGeometry args={[0.045, 0.22, 6]} />
        <meshStandardMaterial {...chromeMatProps} />
      </mesh>
      <mesh position={[0.02, 0.72, -0.07]} rotation={[0, 0, -0.2]}>
        <coneGeometry args={[0.045, 0.22, 6]} />
        <meshStandardMaterial {...chromeMatProps} />
      </mesh>
      {/* Sweeping Equestrian Motion Ring */}
      <mesh rotation={[Math.PI * 0.42, 0.2, 0]} position={[0, -0.42, 0]}>
        <torusGeometry args={[0.78, 0.016, 12, 56]} />
        <meshStandardMaterial color="#c7ccd2" metalness={0.9} roughness={0.2} transparent opacity={0.65} />
      </mesh>
    </group>
  );
};

/** 04 — DISCIPLINE: Premium Forged Silver Sword */
const DisciplineSculpture: React.FC<{ hovered: boolean }> = ({ hovered }) => {
  const swordRef = useRef<THREE.Group>(null);
  useFrame(({ clock }) => {
    if (swordRef.current) {
      swordRef.current.rotation.y = clock.getElapsedTime() * 0.55;
    }
  });
  return (
    <group ref={swordRef} rotation={[0.15, 0, 0.32]} scale={hovered ? 1.18 : 1}>
      {/* Tapered Forged Blade */}
      <mesh position={[0, 0.34, 0]}>
        <boxGeometry args={[0.095, 1.35, 0.026]} />
        <meshStandardMaterial color="#f0f2f5" metalness={0.98} roughness={0.08} />
      </mesh>
      {/* Razor Tip */}
      <mesh position={[0, 1.12, 0]} rotation={[0, Math.PI / 4, 0]}>
        <coneGeometry args={[0.068, 0.22, 4]} />
        <meshStandardMaterial color="#ffffff" metalness={0.98} roughness={0.05} />
      </mesh>
      {/* Crossguard */}
      <mesh position={[0, -0.34, 0]}>
        <boxGeometry args={[0.46, 0.055, 0.07]} />
        <meshStandardMaterial {...darkMetalProps} />
      </mesh>
      {/* Grip */}
      <mesh position={[0, -0.58, 0]}>
        <cylinderGeometry args={[0.036, 0.032, 0.42, 12]} />
        <meshStandardMaterial color="#181b20" metalness={0.6} roughness={0.5} />
      </mesh>
      {/* Pommel */}
      <mesh position={[0, -0.82, 0]}>
        <octahedronGeometry args={[0.075, 0]} />
        <meshStandardMaterial {...chromeMatProps} />
      </mesh>
    </group>
  );
};

/** 05 — EXPRESSION: Flowing Metallic Calligraphy & Silver Strokes */
const ExpressionSculpture: React.FC<{ hovered: boolean }> = ({ hovered }) => {
  const stroke1 = useMemo(
    () =>
      new THREE.CatmullRomCurve3([
        new THREE.Vector3(-0.75, -0.35, 0.2),
        new THREE.Vector3(-0.3, 0.45, -0.15),
        new THREE.Vector3(0.25, -0.25, 0.25),
        new THREE.Vector3(0.75, 0.4, -0.1),
      ]),
    []
  );
  const stroke2 = useMemo(
    () =>
      new THREE.CatmullRomCurve3([
        new THREE.Vector3(-0.6, 0.3, -0.25),
        new THREE.Vector3(0.0, -0.45, 0.15),
        new THREE.Vector3(0.65, 0.12, 0.22),
      ]),
    []
  );
  const groupRef = useRef<THREE.Group>(null);
  useFrame(({ clock }) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = Math.sin(clock.getElapsedTime() * 0.5) * 0.55;
    }
  });
  return (
    <group ref={groupRef} scale={hovered ? 1.18 : 1}>
      <mesh>
        <tubeGeometry args={[stroke1, 48, 0.045, 12, false]} />
        <meshStandardMaterial {...chromeMatProps} />
      </mesh>
      <mesh>
        <tubeGeometry args={[stroke2, 40, 0.03, 10, false]} />
        <meshStandardMaterial {...darkMetalProps} />
      </mesh>
      <mesh position={[0.75, 0.4, -0.1]}>
        <sphereGeometry args={[0.075, 16, 16]} />
        <meshStandardMaterial color="#ffffff" emissive="#c7ccd2" emissiveIntensity={0.4} metalness={0.9} roughness={0.1} />
      </mesh>
    </group>
  );
};

/** 06 — CREATION: Interlocking Interactive Project Monoliths */
const CreationSculpture: React.FC<{ hovered: boolean }> = ({ hovered }) => {
  const ref = useRef<THREE.Group>(null);
  useFrame((_, dt) => {
    if (ref.current) {
      ref.current.rotation.y += dt * 0.35;
    }
  });
  return (
    <group ref={ref} scale={hovered ? 1.16 : 1}>
      <mesh position={[-0.32, 0.12, 0.1]}>
        <boxGeometry args={[0.32, 0.85, 0.16]} />
        <meshStandardMaterial {...chromeMatProps} />
      </mesh>
      <mesh position={[0.1, -0.05, -0.18]} rotation={[0, 0.4, 0]}>
        <boxGeometry args={[0.38, 0.62, 0.22]} />
        <meshStandardMaterial {...darkMetalProps} />
      </mesh>
      <mesh position={[0.42, 0.22, 0.18]} rotation={[0.2, -0.3, 0]}>
        <boxGeometry args={[0.24, 0.52, 0.24]} />
        <meshStandardMaterial {...chromeMatProps} />
      </mesh>
    </group>
  );
};

export const ConstellationObject: React.FC<ConstellationObjectProps> = ({
  node,
  selected,
  mode,
  onSelect,
  registerPosition,
}) => {
  const groupRef = useRef<THREE.Group>(null);
  const [hovered, setHovered] = useState(false);

  // Create subtle particle trail ring for this object's orbit
  const trailPoints = useMemo(() => {
    const pts: number[] = [];
    const count = 48;
    for (let i = 0; i < count; i++) {
      const a = (i / count) * Math.PI * 2;
      const x = Math.cos(a) * node.orbitRadius;
      const z = Math.sin(a) * node.orbitRadius;
      const y = Math.sin(a) * node.orbitRadius * Math.sin(node.orbitTilt) + node.yOffset;
      pts.push(x, y, z);
    }
    return new Float32Array(pts);
  }, [node.orbitRadius, node.orbitTilt, node.yOffset]);

  useFrame(({ clock }) => {
    if (!groupRef.current) return;
    const t = clock.getElapsedTime();
    const angle = node.initialAngle + t * node.orbitSpeed;
    const x = Math.cos(angle) * node.orbitRadius;
    const z = Math.sin(angle) * node.orbitRadius;
    const y =
      Math.sin(angle) * node.orbitRadius * Math.sin(node.orbitTilt) +
      node.yOffset +
      Math.sin(t * 1.4 + node.initialAngle) * 0.16;

    groupRef.current.position.set(x, y, z);
    registerPosition(node.id, groupRef.current.position);
  });

  const renderSculpture = () => {
    switch (node.id) {
      case 'precision':
        return <PrecisionSculpture hovered={hovered || selected} />;
      case 'innovation':
        return <InnovationSculpture hovered={hovered || selected} />;
      case 'freedom':
        return <FreedomSculpture hovered={hovered || selected} />;
      case 'discipline':
        return <DisciplineSculpture hovered={hovered || selected} />;
      case 'expression':
        return <ExpressionSculpture hovered={hovered || selected} />;
      case 'creation':
        return <CreationSculpture hovered={hovered || selected} />;
    }
  };

  return (
    <group>
      {/* Subtle Orbit Particle Trail */}
      <points>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={trailPoints.length / 3}
            array={trailPoints}
            itemSize={3}
          />
        </bufferGeometry>
        <pointsMaterial
          color="#c7ccd2"
          size={selected ? 0.045 : 0.025}
          transparent
          opacity={selected ? 0.48 : 0.16}
        />
      </points>

      {/* Independently Animated 3D Object */}
      <group
        ref={groupRef}
        onPointerOver={(e) => {
          e.stopPropagation();
          setHovered(true);
          document.body.style.cursor = 'pointer';
        }}
        onPointerOut={() => {
          setHovered(false);
          document.body.style.cursor = '';
        }}
        onClick={(e) => {
          e.stopPropagation();
          if (groupRef.current) {
            onSelect(node.id, groupRef.current.position.clone());
          }
        }}
      >
        <Float speed={1.6} rotationIntensity={0.25} floatIntensity={0.25}>
          {renderSculpture()}
        </Float>

        {/* Minimal Floating Label on Hover, Selection, or in Orbit Mode */}
        {(hovered || selected || mode === 'orbit') && (
          <Html
            position={[0, -1.25, 0]}
            center
            distanceFactor={12}
            style={{ pointerEvents: 'none' }}
          >
            <div
              className={`px-2.5 py-1 rounded-sm border backdrop-blur-md whitespace-nowrap font-mono-tech text-[10px] tracking-[0.22em] uppercase transition-all ${
                selected || hovered
                  ? 'bg-[#08090B]/90 border-white/60 text-white shadow-[0_0_20px_rgba(255,255,255,0.2)]'
                  : 'bg-[#08090B]/65 border-[#C7CCD2]/25 text-[#C7CCD2]/85'
              }`}
            >
              {node.code} — {node.title}
            </div>
          </Html>
        )}
      </group>
    </group>
  );
};
