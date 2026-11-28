import React, { useEffect, useRef } from 'react';

interface Star {
  nx: number; // normalized 0..1 position so resize stays stable
  ny: number;
  radius: number;
  baseAlpha: number;
  twinkleSpeed: number;
  twinklePhase: number;
  depth: number; // 0.15..1.0 parallax weight
  tier: 0 | 1 | 2 | 3; // 0: dust, 1: mid steel, 2: bright pinpoint, 3: faint lime beacon
  crossGlint: boolean;
}

interface ShootingStar {
  x: number;
  y: number;
  length: number;
  speed: number;
  angle: number;
  opacity: number;
  active: boolean;
}

interface StarfieldCanvasProps {
  running?: boolean;
}

/**
 * Deep-space starfield backdrop mapped strictly to Vantage OKLCH tokens.
 * Three parallax planes of crisp stars, subtle 1px cross glints on the brightest stars,
 * gentle scroll/pointer parallax, and occasional calm orbital meteors — zero glow blobs or purple gradients.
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

    let seed = 22658978;
    const rand = () => {
      seed = (seed * 1664525 + 1013904223) >>> 0;
      return seed / 4294967296;
    };

    let width = 0;
    let height = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let inView = true;

    const buildStars = (w: number, h: number): Star[] => {
      const count = Math.max(90, Math.min(260, Math.floor((w * h) / 4800)));
      const list: Star[] = [];
      for (let i = 0; i < count; i++) {
        const r = rand();
        let tier: 0 | 1 | 2 | 3 = 0;
        let radius = 0.7 + rand() * 0.55;
        let baseAlpha = 0.28 + rand() * 0.28;
        let depth = 0.16 + rand() * 0.28;
        let crossGlint = false;

        if (r > 0.972) {
          tier = 3; // rare subtle lime orbital beacon
          radius = 1.2 + rand() * 0.45;
          baseAlpha = 0.62 + rand() * 0.26;
          depth = 0.6 + rand() * 0.35;
        } else if (r > 0.82) {
          tier = 2; // bright foreground star
          radius = 1.2 + rand() * 0.65;
          baseAlpha = 0.64 + rand() * 0.32;
          depth = 0.65 + rand() * 0.35;
          crossGlint = r > 0.925;
        } else if (r > 0.42) {
          tier = 1; // mid steel star
          radius = 0.85 + rand() * 0.6;
          baseAlpha = 0.4 + rand() * 0.32;
          depth = 0.35 + rand() * 0.35;
        }

        list.push({
          nx: rand(),
          ny: rand(),
          radius,
          baseAlpha,
          twinkleSpeed: 0.45 + rand() * 1.15,
          twinklePhase: rand() * Math.PI * 2,
          depth,
          tier,
          crossGlint,
        });
      }
      return list;
    };

    let stars: Star[] = [];

    const shootingStar: ShootingStar = {
      x: 0,
      y: 0,
      length: 110,
      speed: 14,
      angle: Math.PI / 5.4,
      opacity: 0,
      active: false,
    };

    let targetMouseX = 0;
    let targetMouseY = 0;
    let mouseX = 0;
    let mouseY = 0;
    let driftTime = 0;
    let meteorCooldown = 3.2;
    let lastTs = performance.now();
    let rafId = 0;

    const paletteFor = (tier: Star['tier']): [number, number, number] => {
      if (tier === 0) return loRgb;
      if (tier === 1) return midRgb;
      if (tier === 2) return hiRgb;
      return accentRgb;
    };

    const drawFrame = (advance: boolean, now: number) => {
      if (width < 2 || height < 2) return;
      const dt = Math.min(0.05, Math.max(0, (now - lastTs) / 1000));
      lastTs = now;

      const animate = advance && runningRef.current && inView && !document.hidden && !reducedMotion;

      if (animate) {
        driftTime += dt;
        mouseX += (targetMouseX - mouseX) * 0.045;
        mouseY += (targetMouseY - mouseY) * 0.045;
      }

      ctx.clearRect(0, 0, width, height);

      const offsetX = mouseX * 22;
      const offsetY = mouseY * 18;

      for (let i = 0; i < stars.length; i++) {
        const star = stars[i];
        const twinkle = animate
          ? Math.sin(star.twinklePhase + driftTime * star.twinkleSpeed) * 0.26 * star.baseAlpha
          : 0;
        const alpha = Math.max(0.08, Math.min(0.95, star.baseAlpha + twinkle));

        let x = (star.nx * width + offsetX * star.depth - driftTime * 1.4 * star.depth) % width;
        let y = (star.ny * height + offsetY * star.depth) % height;
        if (x < 0) x += width;
        if (y < 0) y += height;

        const [r, g, b] = paletteFor(star.tier);
        ctx.fillStyle = `rgba(${r},${g},${b},${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(x, y, star.radius, 0, Math.PI * 2);
        ctx.fill();

        if (star.crossGlint) {
          const arm = star.radius * 3.4;
          ctx.strokeStyle = `rgba(${r},${g},${b},${(alpha * 0.42).toFixed(3)})`;
          ctx.lineWidth = 0.85;
          ctx.beginPath();
          ctx.moveTo(x - arm, y);
          ctx.lineTo(x + arm, y);
          ctx.moveTo(x, y - arm);
          ctx.lineTo(x, y + arm);
          ctx.stroke();
        }
      }

      if (animate) {
        if (!shootingStar.active) {
          meteorCooldown -= dt;
          if (meteorCooldown <= 0) {
            shootingStar.x = (0.12 + rand() * 0.68) * width;
            shootingStar.y = (0.04 + rand() * 0.28) * height;
            shootingStar.length = 75 + rand() * 80;
            shootingStar.speed = 620 + rand() * 280;
            shootingStar.angle = Math.PI / 5.5 + (rand() - 0.5) * 0.14;
            shootingStar.opacity = 0.78;
            shootingStar.active = true;
            meteorCooldown = 5.5 + rand() * 4.5;
          }
        } else {
          const tailX = shootingStar.x - Math.cos(shootingStar.angle) * shootingStar.length;
          const tailY = shootingStar.y - Math.sin(shootingStar.angle) * shootingStar.length;
          const grad = ctx.createLinearGradient(shootingStar.x, shootingStar.y, tailX, tailY);
          grad.addColorStop(
            0,
            `rgba(${hiRgb[0]},${hiRgb[1]},${hiRgb[2]},${shootingStar.opacity.toFixed(3)})`
          );
          grad.addColorStop(
            0.45,
            `rgba(${midRgb[0]},${midRgb[1]},${midRgb[2]},${(shootingStar.opacity * 0.4).toFixed(3)})`
          );
          grad.addColorStop(1, `rgba(${midRgb[0]},${midRgb[1]},${midRgb[2]},0)`);

          ctx.strokeStyle = grad;
          ctx.lineWidth = 1.15;
          ctx.beginPath();
          ctx.moveTo(shootingStar.x, shootingStar.y);
          ctx.lineTo(tailX, tailY);
          ctx.stroke();

          shootingStar.x += Math.cos(shootingStar.angle) * shootingStar.speed * dt;
          shootingStar.y += Math.sin(shootingStar.angle) * shootingStar.speed * dt;
          shootingStar.opacity -= dt * 1.05;

          if (
            shootingStar.opacity <= 0 ||
            shootingStar.x > width + 140 ||
            shootingStar.y > height + 140
          ) {
            shootingStar.active = false;
          }
        }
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
      stars = buildStars(width, height);
      drawFrame(false, performance.now());
    };

    const onPointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      targetMouseX = (e.clientX - rect.left) / Math.max(1, rect.width) - 0.5;
      targetMouseY = (e.clientY - rect.top) / Math.max(1, rect.height) - 0.5;
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    const io = new IntersectionObserver(
      ([entry]) => {
        inView = entry.isIntersecting;
      },
      { threshold: 0.02 }
    );
    io.observe(canvas);

    window.addEventListener('pointermove', onPointerMove, { passive: true });

    const loop = (now: number) => {
      drawFrame(true, now);
      rafId = requestAnimationFrame(loop);
    };

    if (!reducedMotion) {
      rafId = requestAnimationFrame(loop);
    }

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      io.disconnect();
      window.removeEventListener('pointermove', onPointerMove);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="absolute inset-0 w-full h-full pointer-events-none z-0"
    />
  );
};
