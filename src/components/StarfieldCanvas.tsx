import React, { useEffect, useRef } from 'react';

interface Point3D {
  x: number;
  y: number;
  z: number;
  layer: number; // 0 = infra base, 1 = cloud/container mid, 2 = application top
  nodeId: number; // > 0 marks a key measured architecture node
}

interface StarfieldCanvasProps {
  running?: boolean;
}

/**
 * Vantage 3D Point-Cloud Architectural Scan (object/steel dial).
 * Renders three stacked infrastructure layers as pure measured points (no connecting lines, no glow).
 * A light sweep plane glides across every 7s, lighting swept points and highlighting key system nodes in lime.
 */
export const StarfieldCanvas: React.FC<StarfieldCanvasProps> = ({ running = true }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const runningRef = useRef(running);
  runningRef.current = running;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Resolve OKLCH CSS tokens via 1x1 offscreen canvas so Chrome converts OKLCH -> exact sRGB
    const resolveTokenRgb = (
      varName: string,
      fallback: [number, number, number]
    ): [number, number, number] => {
      try {
        const val = getComputedStyle(document.documentElement).getPropertyValue(varName).trim();
        if (!val) return fallback;
        const off = document.createElement('canvas');
        off.width = 1;
        off.height = 1;
        const octx = off.getContext('2d');
        if (!octx) return fallback;
        octx.fillStyle = val;
        octx.fillRect(0, 0, 1, 1);
        const data = octx.getImageData(0, 0, 1, 1).data;
        if (data[3] === 0) return fallback;
        return [data[0], data[1], data[2]];
      } catch {
        return fallback;
      }
    };

    const loRgb = resolveTokenRgb('--point-lo', [68, 86, 114]);
    const midRgb = resolveTokenRgb('--point-mid', [145, 168, 190]);
    const hiRgb = resolveTokenRgb('--point-hi', [236, 245, 250]);
    const accentRgb = resolveTokenRgb('--color-accent', [200, 242, 74]);

    const mix = (
      a: [number, number, number],
      b: [number, number, number],
      t: number
    ): [number, number, number] => [
      Math.round(a[0] + (b[0] - a[0]) * t),
      Math.round(a[1] + (b[1] - a[1]) * t),
      Math.round(a[2] + (b[2] - a[2]) * t),
    ];

    // Deterministic seeded PRNG for consistent architectural scan geometry
    let seed = 664431;
    const rand = () => {
      seed = (seed * 1664525 + 1013904223) >>> 0;
      return seed / 4294967296;
    };

    // Build 3-layer spatial systems topology point cloud (object dial)
    const points: Point3D[] = [];

    // Layer 0 (Bottom): Multi-OS Server & VLAN Substrate (structured survey plane + rack structures)
    for (let gx = -24; gx <= 24; gx++) {
      for (let gz = -22; gz <= 22; gz++) {
        if ((gx + gz) % 2 !== 0 && rand() > 0.45) continue;
        const u = gx * 0.056 + (rand() - 0.5) * 0.015;
        const v = gz * 0.056 + (rand() - 0.5) * 0.015;
        const ridge = Math.sin(u * 2.1) * 0.045 + Math.cos(v * 2.4) * 0.04;
        points.push({ x: u, y: -0.68 + ridge, z: v, layer: 0, nodeId: 0 });
      }
    }

    // Bare-metal Linux & Windows AD server rack volumes rising from Layer 0
    const racks = [
      { cx: -0.74, cz: -0.28, w: 0.44, h: 0.62, d: 0.38, node: 1 },
      { cx: 0.66, cz: -0.44, w: 0.48, h: 0.52, d: 0.38, node: 0 },
      { cx: -0.06, cz: 0.58, w: 0.56, h: 0.44, d: 0.4, node: 0 },
    ];
    for (const r of racks) {
      // Dense crisp wireframe-edge points + surface points (still pure points, zero lines)
      for (let i = 0; i < 650; i++) {
        const edgeBias = rand() < 0.35;
        let x = r.cx + (rand() - 0.5) * r.w;
        let y = -0.64 + rand() * r.h;
        let z = r.cz + (rand() - 0.5) * r.d;
        if (edgeBias) {
          const axis = Math.floor(rand() * 3);
          const s1 = rand() < 0.5 ? -0.5 : 0.5;
          const s2 = rand() < 0.5 ? -0.5 : 0.5;
          if (axis === 0) {
            y = -0.64 + (s1 > 0 ? r.h : 0);
            z = r.cz + s2 * r.d;
          } else if (axis === 1) {
            x = r.cx + s1 * r.w;
            z = r.cz + s2 * r.d;
          } else {
            x = r.cx + s1 * r.w;
            y = -0.64 + (s2 > 0 ? r.h : 0);
          }
        } else {
          const face = Math.floor(rand() * 5);
          if (face === 0) x = r.cx - r.w / 2;
          else if (face === 1) x = r.cx + r.w / 2;
          else if (face === 2) z = r.cz - r.d / 2;
          else if (face === 3) z = r.cz + r.d / 2;
          else y = -0.64 + r.h;
        }
        points.push({ x, y, z, layer: 0, nodeId: r.node });
      }
    }

    // Layer 1 (Middle): Container & Telemetry Cluster (Docker/K8s orbital ring + pods)
    for (let i = 0; i < 1600; i++) {
      const angle = rand() * Math.PI * 2;
      const radius = 0.26 + Math.sqrt(rand()) * 0.92;
      const x = Math.cos(angle) * radius;
      const z = Math.sin(angle) * radius;
      const y = 0.08 + (rand() - 0.5) * 0.025;
      const isNode = radius > 0.78 && Math.abs(Math.sin(angle * 3)) > 0.96 ? 2 : 0;
      points.push({ x, y, z, layer: 1, nodeId: isNode });
    }

    const pods = [
      { cx: 0.62, cz: 0.26, s: 0.28, node: 2 },
      { cx: -0.54, cz: 0.3, s: 0.24, node: 0 },
      { cx: 0.04, cz: -0.56, s: 0.3, node: 0 },
    ];
    for (const p of pods) {
      for (let i = 0; i < 320; i++) {
        const x = p.cx + (rand() - 0.5) * p.s;
        const y = 0.1 + rand() * p.s * 1.15;
        const z = p.cz + (rand() - 0.5) * p.s;
        points.push({ x, y, z, layer: 1, nodeId: p.node });
      }
    }

    // Layer 2 (Top): Full-Stack API & Real-Time Interface Plane
    for (let i = 0; i < 1100; i++) {
      const u = (rand() - 0.5) * 1.44;
      const v = (rand() - 0.5) * 1.18;
      const y = 0.72 + (rand() - 0.5) * 0.025;
      const isCore = Math.hypot(u - 0.22, v + 0.08) < 0.26 ? 3 : 0;
      points.push({ x: u, y, z: v, layer: 2, nodeId: isCore });
    }

    let width = 0;
    let height = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let inView = true;
    let pointerX = 0;
    let pointerY = 0;
    let tiltX = 0;
    let tiltY = 0;
    let angle = 0.64;
    let sweepPhase = 0.44; // mid-scene sweep for crisp initial & reduced-motion frame
    let lastTs = performance.now();
    let rafId = 0;

    const renderScene = (advance: boolean, now: number) => {
      if (width < 2 || height < 2) return;
      const dt = Math.min(0.05, Math.max(0, (now - lastTs) / 1000));
      lastTs = now;

      if (advance && runningRef.current && inView && !reducedMotion) {
        angle += (Math.PI * 2 * dt) / 70; // 1 revolution per 70 seconds
        sweepPhase = (sweepPhase + dt / 7) % 1; // 7-second sweep
        tiltX += (pointerX * 0.09 - tiltX) * 0.06;
        tiltY += (pointerY * 0.06 - tiltY) * 0.06;
      }

      ctx.clearRect(0, 0, width, height);

      const s =
        sweepPhase < 0.5
          ? 2 * sweepPhase * sweepPhase
          : 1 - Math.pow(-2 * sweepPhase + 2, 2) / 2;
      const sweepX = -1.45 + s * 2.9;

      const rotY = angle + tiltX;
      const rotX = 0.48 + tiltY;
      const cosY = Math.cos(rotY);
      const sinY = Math.sin(rotY);
      const cosX = Math.cos(rotX);
      const sinX = Math.sin(rotX);

      const scale = Math.min(width, height) * 0.46;
      const cx = width * 0.51;
      const cy = height * 0.53;

      for (let i = 0; i < points.length; i++) {
        const p = points[i];

        const rx = p.x * cosY - p.z * sinY;
        const rz1 = p.x * sinY + p.z * cosY;
        const ry = p.y * cosX - rz1 * sinX;
        const rz = p.y * sinX + rz1 * cosX;

        const persp = 3.2 / (3.2 + rz + 1.15);
        const sx = cx + rx * scale * persp;
        const sy = cy - ry * scale * persp;

        if (sx < -4 || sx > width + 4 || sy < -4 || sy > height + 4) continue;

        const edgeX = Math.min(sx / 44, (width - sx) / 44, 1);
        const edgeY = Math.min(sy / 44, (height - sy) / 44, 1);
        const edgeFade = Math.max(0, Math.min(edgeX, edgeY));
        const depthFade = Math.max(0.32, Math.min(1, (persp - 0.44) * 2.1));

        const hNorm = Math.max(0, Math.min(1, (p.y + 0.72) / 1.48));
        let rgb =
          hNorm < 0.5
            ? mix(loRgb, midRgb, hNorm / 0.5)
            : mix(midRgb, hiRgb, (hNorm - 0.5) / 0.5);

        const distSweep = Math.abs(rx - sweepX);
        const sweepHit = Math.max(0, 1 - distSweep / 0.3);
        let alpha = (0.48 + hNorm * 0.42) * depthFade * edgeFade;
        let size = (1.15 + persp * 0.95) * (1 + sweepHit * 0.45);

        if (p.nodeId > 0) {
          const limeStrength = Math.max(0.78, sweepHit);
          rgb = mix(rgb, accentRgb, limeStrength);
          alpha = Math.min(0.98, (0.8 + sweepHit * 0.2) * depthFade * edgeFade);
          size = 1.6 + persp * 0.95;
        } else if (sweepHit > 0.02) {
          rgb = mix(rgb, hiRgb, sweepHit * 0.94);
          alpha = Math.min(0.98, alpha + sweepHit * 0.48 * edgeFade);
        }

        ctx.fillStyle = `rgba(${rgb[0]},${rgb[1]},${rgb[2]},${alpha.toFixed(3)})`;
        ctx.fillRect(sx, sy, size, size);
      }
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      // Always re-draw immediately after resize (essential under prefers-reduced-motion)
      renderScene(false, performance.now());
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    const io = new IntersectionObserver(
      ([entry]) => {
        inView = entry.isIntersecting;
      },
      { threshold: 0.05 }
    );
    io.observe(canvas);

    const onPointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointerX = ((e.clientX - rect.left) / Math.max(1, rect.width) - 0.5) * 2;
      pointerY = ((e.clientY - rect.top) / Math.max(1, rect.height) - 0.5) * 2;
    };
    const onPointerLeave = () => {
      pointerX = 0;
      pointerY = 0;
    };

    canvas.addEventListener('pointermove', onPointerMove, { passive: true });
    canvas.addEventListener('pointerleave', onPointerLeave, { passive: true });

    const loop = (now: number) => {
      renderScene(true, now);
      rafId = requestAnimationFrame(loop);
    };

    if (!reducedMotion) {
      rafId = requestAnimationFrame(loop);
    }

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      io.disconnect();
      canvas.removeEventListener('pointermove', onPointerMove);
      canvas.removeEventListener('pointerleave', onPointerLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      role="img"
      aria-label="Three-layer systems architecture point cloud showing server infrastructure, container telemetry, and full-stack runtime"
      className="w-full h-full block"
    />
  );
};
