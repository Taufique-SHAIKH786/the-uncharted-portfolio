import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface SpatialVideoPortalProps {
  src: string;
  active: boolean;
  position: [number, number, number];
  rotation?: [number, number, number];
  width?: number;
  height?: number;
  curved?: boolean;
  opacity?: number;
  selectiveSkinWarmth?: number;
  mirroredFloor?: boolean;
}

const VERTEX_SHADER = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

/**
 * Unified Luxury Monochromatic Film-Grading Shader:
 * - Harmonizes colour, cinematic, and B&W footage into one Obsidian-Platinum visual universe.
 * - Preserves natural contrast & facial detail with a gentle cinematic S-curve.
 * - Organic radial + edge feathering dissolves the portal into the 3D environment (zero harsh rectangle!).
 */
const FRAGMENT_SHADER = /* glsl */ `
  uniform sampler2D uTexture;
  uniform float uOpacity;
  uniform float uWarmth;
  uniform float uTime;
  uniform float uReady;
  varying vec2 vUv;

  void main() {
    vec4 tex = texture2D(uTexture, vUv);

    // Rec.709 perceptual luminance for crisp monochrome grading
    float luma = dot(tex.rgb, vec3(0.2126, 0.7152, 0.0722));

    // Subtle cinematic S-curve contrast without crushing facial detail
    float graded = smoothstep(0.03, 0.97, luma);
    graded = mix(luma, graded, 0.55);

    // Platinum-silver monochrome tint
    vec3 mono = mix(vec3(0.031, 0.035, 0.043), vec3(0.94, 0.945, 0.96), graded);

    // Optional ultra-subtle warmth retention so skin tones stay natural when desired
    vec3 finalRgb = mix(mono, tex.rgb * vec3(0.92, 0.90, 0.88), uWarmth);

    // Soft organic vignette feathering on all 4 edges so video merges seamlessly into 3D space
    vec2 centered = vUv * 2.0 - 1.0;
    float edgeX = smoothstep(1.0, 0.74, abs(centered.x));
    float edgeY = smoothstep(1.0, 0.72, abs(centered.y));
    float radial = smoothstep(1.38, 0.62, length(centered));
    float feather = edgeX * edgeY * mix(0.72, 1.0, radial);

    // Subtle fallback shimmer before video frame is ready
    float shimmer = 0.04 + 0.02 * sin(uTime * 1.8 + vUv.x * 6.0);
    vec3 outColor = mix(vec3(shimmer), finalRgb, uReady);

    gl_FragColor = vec4(outColor, feather * uOpacity);
  }
`;

export const SpatialVideoPortal: React.FC<SpatialVideoPortalProps> = ({
  src,
  active,
  position,
  rotation = [0, 0, 0],
  width = 11.2,
  height = 6.3,
  curved = false,
  opacity = 0.96,
  selectiveSkinWarmth = 0.08,
  mirroredFloor = false,
}) => {
  const matRef = useRef<THREE.ShaderMaterial>(null);
  const mirrorMatRef = useRef<THREE.ShaderMaterial>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const textureRef = useRef<THREE.VideoTexture | null>(null);
  const [hasLoadedOnce, setHasLoadedOnce] = useState(false);

  // Lazy-load video ONLY when its world becomes active (never loads all 4 simultaneously)
  useEffect(() => {
    if (active && !hasLoadedOnce) {
      setHasLoadedOnce(true);
    }
  }, [active, hasLoadedOnce]);

  useEffect(() => {
    if (!hasLoadedOnce) return;

    const video = document.createElement('video');
    video.src = src;
    video.crossOrigin = 'anonymous';
    video.loop = true;
    video.muted = true;
    video.playsInline = true;
    video.preload = 'metadata';

    const tex = new THREE.VideoTexture(video);
    tex.minFilter = THREE.LinearFilter;
    tex.magFilter = THREE.LinearFilter;
    tex.colorSpace = THREE.SRGBColorSpace;

    videoRef.current = video;
    textureRef.current = tex;

    const onCanPlay = () => {
      if (matRef.current) {
        matRef.current.uniforms.uTexture.value = tex;
        matRef.current.uniforms.uReady.value = 1.0;
      }
      if (mirrorMatRef.current) {
        mirrorMatRef.current.uniforms.uTexture.value = tex;
        mirrorMatRef.current.uniforms.uReady.value = 1.0;
      }
    };

    video.addEventListener('loadeddata', onCanPlay);
    video.load();

    return () => {
      video.removeEventListener('loadeddata', onCanPlay);
      video.pause();
      video.removeAttribute('src');
      video.load();
      tex.dispose();
      videoRef.current = null;
      textureRef.current = null;
    };
  }, [hasLoadedOnce, src]);

  // Play only when active in viewport, pause immediately when off-world to conserve GPU
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (active) {
      video.play().catch(() => {
        // Autoplay fallback handled gracefully
      });
    } else {
      video.pause();
    }
  }, [active, hasLoadedOnce]);

  // Build either a subtle curved panoramic cinema surface or crisp spatial plane
  const geometry = useMemo(() => {
    const geo = new THREE.PlaneGeometry(width, height, curved ? 32 : 1, 1);
    if (curved) {
      const pos = geo.attributes.position;
      for (let i = 0; i < pos.count; i++) {
        const x = pos.getX(i);
        const bend = (x * x) * 0.022;
        pos.setZ(i, -bend);
      }
      pos.needsUpdate = true;
      geo.computeVertexNormals();
    }
    return geo;
  }, [width, height, curved]);

  const uniforms = useMemo(
    () => ({
      uTexture: { value: new THREE.DataTexture(new Uint8Array([8, 9, 11, 255]), 1, 1) },
      uOpacity: { value: 0.0 },
      uWarmth: { value: selectiveSkinWarmth },
      uTime: { value: 0 },
      uReady: { value: 0.0 },
    }),
    [selectiveSkinWarmth]
  );

  const mirrorUniforms = useMemo(
    () => ({
      uTexture: { value: new THREE.DataTexture(new Uint8Array([8, 9, 11, 255]), 1, 1) },
      uOpacity: { value: 0.0 },
      uWarmth: { value: selectiveSkinWarmth * 0.5 },
      uTime: { value: 0 },
      uReady: { value: 0.0 },
    }),
    [selectiveSkinWarmth]
  );

  useFrame(({ clock }, dt) => {
    const targetOp = active ? opacity : 0.0;
    const smooth = 1 - Math.exp(-4.5 * Math.min(dt, 0.05));

    if (matRef.current) {
      matRef.current.uniforms.uTime.value = clock.getElapsedTime();
      matRef.current.uniforms.uOpacity.value = THREE.MathUtils.lerp(
        matRef.current.uniforms.uOpacity.value,
        targetOp,
        smooth
      );
    }
    if (mirrorMatRef.current) {
      mirrorMatRef.current.uniforms.uTime.value = clock.getElapsedTime();
      mirrorMatRef.current.uniforms.uOpacity.value = THREE.MathUtils.lerp(
        mirrorMatRef.current.uniforms.uOpacity.value,
        active ? opacity * 0.22 : 0.0,
        smooth
      );
    }
  });

  return (
    <group position={position} rotation={rotation}>
      <mesh geometry={geometry}>
        <shaderMaterial
          ref={matRef}
          vertexShader={VERTEX_SHADER}
          fragmentShader={FRAGMENT_SHADER}
          uniforms={uniforms}
          transparent
          depthWrite={false}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* Subtle controlled architectural reflection on obsidian floor (World 03 — Discipline) */}
      {mirroredFloor && (
        <mesh
          geometry={geometry}
          position={[0, -height * 0.96, 0]}
          scale={[1, -0.78, 1]}
        >
          <shaderMaterial
            ref={mirrorMatRef}
            vertexShader={VERTEX_SHADER}
            fragmentShader={FRAGMENT_SHADER}
            uniforms={mirrorUniforms}
            transparent
            depthWrite={false}
            side={THREE.DoubleSide}
          />
        </mesh>
      )}
    </group>
  );
};
