import React, { useEffect, useRef } from 'react';
import { ExperienceMode } from '../types/portfolio';

interface ScrollPortraitCanvasProps {
  mode: ExperienceMode;
  onFrameChange?: (frame: number, progress: number) => void;
}

const TOTAL_FRAMES = 180;

function getFrameUrl(idx: number): string {
  return `/frames/ezgif-frame-${String(idx + 1).padStart(3, '0')}.jpg`;
}

export const ScrollPortraitCanvas: React.FC<ScrollPortraitCanvasProps> = ({
  mode,
  onFrameChange,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const onFrameRef = useRef(onFrameChange);
  onFrameRef.current = onFrameChange;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: false });
    if (!ctx) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const frames: (ImageBitmap | HTMLImageElement | null)[] = new Array(TOTAL_FRAMES).fill(null);
    const loaded: boolean[] = new Array(TOTAL_FRAMES).fill(false);

    let currentFrame = 0;
    let lastDrawn = -1;
    let lastTime = performance.now();
    let rafId = 0;
    let cancelled = false;

    let vw = window.innerWidth;
    let vh = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      vw = window.innerWidth;
      vh = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(vw * dpr);
      canvas.height = Math.round(vh * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';
      lastDrawn = -1;
    };

    const drawCover = (source: ImageBitmap | HTMLImageElement, alpha: number) => {
      const iw = 'width' in source && source.width ? source.width : 1280;
      const ih = 'height' in source && source.height ? source.height : 720;
      const scale = Math.max(vw / iw, vh / ih);
      const dw = iw * scale;
      const dh = ih * scale;
      const ox = (vw - dw) * 0.5;
      const oy = (vh - dh) * (vw < vh ? 0.34 : 0.46);
      ctx.globalAlpha = alpha;
      ctx.drawImage(source, ox, oy, dw, dh);
      ctx.globalAlpha = 1;
    };

    const nearestLoaded = (idx: number): number => {
      if (loaded[idx]) return idx;
      for (let d = 1; d < TOTAL_FRAMES; d++) {
        if (idx - d >= 0 && loaded[idx - d]) return idx - d;
        if (idx + d < TOTAL_FRAMES && loaded[idx + d]) return idx + d;
      }
      return -1;
    };

    const renderFrame = (floatIdx: number) => {
      const clamped = Math.max(0, Math.min(TOTAL_FRAMES - 1, floatIdx));
      const base = Math.floor(clamped);
      const next = Math.min(TOTAL_FRAMES - 1, base + 1);
      const frac = clamped - base;

      const resolvedBase = nearestLoaded(base);
      if (resolvedBase === -1) return;

      ctx.fillStyle = '#08090B';
      ctx.fillRect(0, 0, vw, vh);
      drawCover(frames[resolvedBase]!, 1);

      if (
        !prefersReduced &&
        frac > 0.015 &&
        frac < 0.985 &&
        resolvedBase === base &&
        loaded[next] &&
        next !== base
      ) {
        drawCover(frames[next]!, frac);
      }

      lastDrawn = clamped;
    };

    const buildLoadOrder = (): number[] => {
      const order = [0];
      const seen = new Set<number>([0]);
      for (const stride of [6, 3, 1]) {
        for (let i = 0; i < TOTAL_FRAMES; i += stride) {
          if (!seen.has(i)) {
            seen.add(i);
            order.push(i);
          }
        }
      }
      return order;
    };

    const loadOne = async (idx: number) => {
      if (cancelled) return;
      const url = getFrameUrl(idx);
      try {
        if (typeof createImageBitmap === 'function') {
          const res = await fetch(url);
          if (!res.ok) return;
          const blob = await res.blob();
          if (cancelled) return;
          const bmp = await createImageBitmap(blob);
          if (cancelled) {
            bmp.close();
            return;
          }
          frames[idx] = bmp;
        } else {
          await new Promise<void>((resolve, reject) => {
            const img = new Image();
            img.decoding = 'async';
            img.onload = () => {
              frames[idx] = img;
              resolve();
            };
            img.onerror = reject;
            img.src = url;
          });
        }
        loaded[idx] = true;
        if (idx === 0) renderFrame(0);
      } catch {
        // Nearest-frame fallback handles any missing frame smoothly
      }
    };

    const preloadAll = async () => {
      const order = buildLoadOrder();
      await loadOne(order.shift()!);
      const CONCURRENCY = 10;
      let cursor = 0;
      const worker = async () => {
        while (cursor < order.length && !cancelled) {
          const i = order[cursor++];
          await loadOne(i);
        }
      };
      await Promise.all(Array.from({ length: CONCURRENCY }, () => worker()));
      lastDrawn = -1;
    };

    const tick = (now: number) => {
      if (cancelled) return;
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const progress = Math.max(0, Math.min(1, window.scrollY / maxScroll));
      const target = progress * (TOTAL_FRAMES - 1);

      if (prefersReduced) {
        currentFrame = target;
      } else {
        const damping = 1 - Math.exp(-9.5 * dt);
        currentFrame += (target - currentFrame) * damping;
        if (Math.abs(target - currentFrame) < 0.004) currentFrame = target;
      }

      if (Math.abs(currentFrame - lastDrawn) > 0.002) {
        renderFrame(currentFrame);
        onFrameRef.current?.(Math.round(currentFrame) + 1, currentFrame / (TOTAL_FRAMES - 1));
      }

      rafId = requestAnimationFrame(tick);
    };

    resize();
    window.addEventListener('resize', resize, { passive: true });
    preloadAll();
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelled = true;
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      frames.forEach((f) => {
        if (f && 'close' in f && typeof f.close === 'function') f.close();
      });
    };
  }, []);

  const canvasOpacity =
    mode === 'orbit' ? 'opacity-25' : mode === 'cinematic' ? 'opacity-90' : 'opacity-65';

  return (
    <>
      <canvas
        ref={canvasRef}
        aria-label="Full-screen monochrome portrait scroll cinema of Taufique Shaikh"
        className={`fixed inset-0 w-screen h-[100dvh] z-0 pointer-events-none grayscale contrast-115 transition-opacity duration-700 ${canvasOpacity}`}
      />
      {/* Dramatic Chiaroscuro & Architectural Geometric Shadow Overlay */}
      <div
        aria-hidden="true"
        className={`fixed inset-0 z-[1] pointer-events-none transition-opacity duration-700 ${
          mode === 'orbit' ? 'opacity-90' : mode === 'cinematic' ? 'opacity-50' : 'opacity-75'
        }`}
        style={{
          background:
            'radial-gradient(ellipse at 50% 42%, rgba(8,9,11,0.08) 28%, rgba(8,9,11,0.82) 85%, rgba(8,9,11,0.96) 100%), linear-gradient(125deg, rgba(8,9,11,0.55) 0%, rgba(8,9,11,0.12) 44%, rgba(8,9,11,0.78) 100%)',
        }}
      />
    </>
  );
};
