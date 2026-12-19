import { useEffect, useRef } from 'react';
import type { ParticleShapeKey } from '../data/apps';

export type StudioMood = 'daylight' | 'sunset' | 'aurora';

interface MorphingParticleCanvasProps {
  shape: ParticleShapeKey;
  colors: [string, string, string];
  mood: StudioMood;
  dimmed?: boolean;
}

interface Pt {
  x: number;
  y: number;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  tx: number;
  ty: number;
  size: number;
  colorIdx: number;
  phase: number;
  isAmbient: boolean;
  ax: number;
  ay: number;
  avx: number;
  avy: number;
}

interface Ripple {
  x: number;
  y: number;
  radius: number;
  alpha: number;
}

/** Sample normalized [-1..1] target points for each recognizable app icon hologram */
function generateShapeTargets(shape: ParticleShapeKey, count: number): Pt[] {
  const pts: Pt[] = [];
  const pushLine = (x1: number, y1: number, x2: number, y2: number, steps: number) => {
    for (let i = 0; i < steps; i += 1) {
      const t = steps <= 1 ? 0 : i / (steps - 1);
      pts.push({ x: x1 + (x2 - x1) * t, y: y1 + (y2 - y1) * t });
    }
  };
  const pushArc = (
    cx: number,
    cy: number,
    rx: number,
    ry: number,
    startA: number,
    endA: number,
    steps: number
  ) => {
    for (let i = 0; i < steps; i += 1) {
      const t = steps <= 1 ? 0 : i / (steps - 1);
      const a = startA + (endA - startA) * t;
      pts.push({ x: cx + Math.cos(a) * rx, y: cy + Math.sin(a) * ry });
    }
  };

  if (shape === 'arrow') {
    // Arrow Maze: bold directional arrow + maze frame dots
    pushLine(-0.76, 0, 0.72, 0, 46);
    pushLine(-0.76, -0.06, 0.62, -0.06, 26);
    pushLine(-0.76, 0.06, 0.62, 0.06, 26);
    pushLine(0.14, -0.58, 0.76, 0, 38);
    pushLine(0.14, 0.58, 0.76, 0, 38);
    pushLine(0.06, -0.5, 0.64, 0, 22);
    pushLine(0.06, 0.5, 0.64, 0, 22);
    // Subtle maze corner nodes
    pushLine(-0.82, -0.68, -0.32, -0.68, 16);
    pushLine(-0.82, 0.68, -0.32, 0.68, 16);
    pushLine(-0.82, -0.68, -0.82, -0.32, 10);
    pushLine(-0.82, 0.68, -0.82, 0.32, 10);
  } else if (shape === 'water') {
    // Water Sort: sculpted glossy teardrop + inner liquid wave bands
    for (let i = 0; i < 140; i += 1) {
      const t = (i / 140) * Math.PI * 2;
      // Smooth parametric water droplet
      const x = Math.sin(t) * (0.64 - 0.28 * Math.cos(t));
      const y = -0.85 * Math.cos(t) + 0.14 * Math.cos(2 * t);
      pts.push({ x: x * 0.95, y: y * 0.95 + 0.06 });
    }
    // Inner liquid ripple curves
    for (let i = 0; i < 42; i += 1) {
      const x = -0.48 + (i / 41) * 0.96;
      const y = 0.24 + Math.sin(x * 6) * 0.07;
      pts.push({ x, y });
    }
    for (let i = 0; i < 36; i += 1) {
      const x = -0.38 + (i / 35) * 0.76;
      const y = 0.46 + Math.cos(x * 6.5) * 0.06;
      pts.push({ x, y });
    }
    pushArc(-0.1, 0.28, 0.28, 0.34, Math.PI * 0.6, Math.PI * 1.15, 22);
  } else if (shape === 'chart') {
    // Trade Coach: rising stock trendline + candlesticks
    pushLine(-0.82, 0.56, -0.34, 0.06, 32);
    pushLine(-0.34, 0.06, 0.02, 0.32, 26);
    pushLine(0.02, 0.32, 0.76, -0.58, 46);
    // Arrowhead
    pushLine(0.38, -0.58, 0.76, -0.58, 18);
    pushLine(0.76, -0.58, 0.76, -0.2, 18);
    // Baseline & 4 candlestick bars
    pushLine(-0.84, 0.78, 0.84, 0.78, 36);
    const bars: Array<[number, number]> = [
      [-0.6, 0.38],
      [-0.22, 0.22],
      [0.16, 0.46],
      [0.54, 0.02],
    ];
    for (const [bx, topY] of bars) {
      pushLine(bx, 0.74, bx, topY, 14);
      pushLine(bx - 0.05, 0.74, bx - 0.05, topY + 0.06, 8);
      pushLine(bx + 0.05, 0.74, bx + 0.05, topY + 0.06, 8);
    }
  } else if (shape === 'sun') {
    // Surya Panchang: radiant central Surya disc + 12 glowing rays + outer mandala dots
    pushArc(0, 0, 0.36, 0.36, 0, Math.PI * 2, 72);
    pushArc(0, 0, 0.18, 0.18, 0, Math.PI * 2, 34);
    const rays = 12;
    for (let r = 0; r < rays; r += 1) {
      const a = (r / rays) * Math.PI * 2;
      const inner = 0.48;
      const outer = r % 2 === 0 ? 0.92 : 0.74;
      pushLine(Math.cos(a) * inner, Math.sin(a) * inner, Math.cos(a) * outer, Math.sin(a) * outer, 12);
    }
  } else if (shape === 'loop') {
    // LoopOff: broken habit ring + crisp victorious checkmark inside
    pushArc(0, 0, 0.74, 0.74, 0.25, Math.PI * 1.85, 118);
    pushArc(0, 0, 0.65, 0.65, 0.3, Math.PI * 1.8, 56);
    // Checkmark inside
    pushLine(-0.34, 0.02, -0.06, 0.32, 30);
    pushLine(-0.06, 0.32, 0.44, -0.26, 46);
  } else {
    // Default Studio Spark / Isometric Diamond
    pushLine(0, -0.88, 0.24, -0.24, 24);
    pushLine(0.24, -0.24, 0.88, 0, 24);
    pushLine(0.88, 0, 0.24, 0.24, 24);
    pushLine(0.24, 0.24, 0, 0.88, 24);
    pushLine(0, 0.88, -0.24, 0.24, 24);
    pushLine(-0.24, 0.24, -0.88, 0, 24);
    pushLine(-0.88, 0, -0.24, -0.24, 24);
    pushLine(-0.24, -0.24, 0, -0.88, 24);
    pushArc(0, 0, 0.56, 0.56, 0, Math.PI * 2, 56);
  }

  // Resample cleanly to exact target count
  const result: Pt[] = [];
  for (let i = 0; i < count; i += 1) {
    const src = pts[Math.floor((i / count) * pts.length) % pts.length];
    const jitterAngle = (i * 2.39996) % (Math.PI * 2);
    const jitterAmp = ((i * 17) % 10) * 0.0045;
    result.push({
      x: src.x + Math.cos(jitterAngle) * jitterAmp,
      y: src.y + Math.sin(jitterAngle) * jitterAmp,
    });
  }
  return result;
}

const MOOD_BACKGROUNDS: Record<StudioMood, [string, string, string, string]> = {
  daylight: ['#13215c', '#233ca1', '#3b5bdb', '#5c4bc9'],
  sunset: ['#2c154a', '#69225e', '#b83b5e', '#e56b55'],
  aurora: ['#0d2444', '#134e6f', '#1c7c8c', '#3c4ec6'],
};

export function MorphingParticleCanvas({
  shape,
  colors,
  mood,
  dimmed = false,
}: MorphingParticleCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const shapeRef = useRef<ParticleShapeKey>(shape);
  const colorsRef = useRef<[string, string, string]>(colors);
  const moodRef = useRef<StudioMood>(mood);

  const morphTargetsRef = useRef<Pt[]>(generateShapeTargets(shape, 250));

  useEffect(() => {
    shapeRef.current = shape;
    morphTargetsRef.current = generateShapeTargets(shape, 250);
  }, [shape]);

  useEffect(() => {
    colorsRef.current = colors;
  }, [colors]);

  useEffect(() => {
    moodRef.current = mood;
  }, [mood]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const MORPH_COUNT = 250;
    const AMBIENT_COUNT = 95;
    const particles: Particle[] = [];
    const ripples: Ripple[] = [];

    const mouse = { x: -9999, y: -9999, active: false };

    const getHologramAnchor = () => {
      const isDesktop = width >= 768;
      return {
        cx: isDesktop ? width * 0.72 : width * 0.52,
        cy: isDesktop ? height * 0.31 : height * 0.22,
        radius: Math.min(width, height) * (isDesktop ? 0.145 : 0.12),
      };
    };

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    // Initialize particles
    const anchor = getHologramAnchor();
    const initTargets = morphTargetsRef.current;
    for (let i = 0; i < MORPH_COUNT; i += 1) {
      const target = initTargets[i % initTargets.length];
      particles.push({
        x: anchor.cx + target.x * anchor.radius + (Math.random() - 0.5) * 140,
        y: anchor.cy + target.y * anchor.radius + (Math.random() - 0.5) * 140,
        vx: 0,
        vy: 0,
        tx: target.x,
        ty: target.y,
        size: 1.8 + (i % 4) * 0.55,
        colorIdx: i % 3,
        phase: (i * 0.37) % (Math.PI * 2),
        isAmbient: false,
        ax: 0,
        ay: 0,
        avx: 0,
        avy: 0,
      });
    }

    for (let i = 0; i < AMBIENT_COUNT; i += 1) {
      const rx = Math.random() * width;
      const ry = Math.random() * height;
      particles.push({
        x: rx,
        y: ry,
        vx: 0,
        vy: 0,
        tx: 0,
        ty: 0,
        size: 1.2 + (i % 3) * 0.65,
        colorIdx: i % 3,
        phase: Math.random() * Math.PI * 2,
        isAmbient: true,
        ax: rx,
        ay: ry,
        avx: (Math.random() - 0.5) * 0.35,
        avy: (Math.random() - 0.5) * 0.35,
      });
    }

    const onMouseMove = (e: MouseEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      mouse.active = true;
    };

    const onMouseLeave = () => {
      mouse.active = false;
    };

    const onClick = (e: MouseEvent) => {
      // Only spawn hero ripple when clicking near the hero viewport
      if (window.scrollY > window.innerHeight * 0.75) return;
      ripples.push({ x: e.clientX, y: e.clientY, radius: 12, alpha: 0.7 });

      // Tactile radial particle impulse on click
      for (const p of particles) {
        const dx = p.x - e.clientX;
        const dy = p.y - e.clientY;
        const dist = Math.hypot(dx, dy);
        if (dist < 220 && dist > 1) {
          const force = ((220 - dist) / 220) * 14;
          p.vx += (dx / dist) * force;
          p.vy += (dy / dist) * force;
        }
      }
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    document.addEventListener('mouseleave', onMouseLeave);
    window.addEventListener('click', onClick, { passive: true });

    const render = (now: number) => {
      const t = now / 1000;
      const palette = colorsRef.current;
      const bgStops = MOOD_BACKGROUNDS[moodRef.current];
      const { cx, cy, radius } = getHologramAnchor();
      const targets = morphTargetsRef.current;

      // 1. Vibrant studio backdrop gradient
      const bgGrad = ctx.createLinearGradient(0, 0, width, height);
      bgGrad.addColorStop(0, bgStops[0]);
      bgGrad.addColorStop(0.4, bgStops[1]);
      bgGrad.addColorStop(0.75, bgStops[2]);
      bgGrad.addColorStop(1, bgStops[3]);
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, width, height);

      // Soft luminous projection halo behind the morphing particle hologram
      const holoGlow = ctx.createRadialGradient(cx, cy, radius * 0.1, cx, cy, radius * 2.4);
      holoGlow.addColorStop(0, `${palette[0]}55`);
      holoGlow.addColorStop(0.45, `${palette[1]}24`);
      holoGlow.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = holoGlow;
      ctx.beginPath();
      ctx.arc(cx, cy, radius * 2.4, 0, Math.PI * 2);
      ctx.fill();

      // Subtle holographic projector light cone beaming up from the isometric studio desk
      const coneTopY = cy + radius * 0.25;
      const coneBotY = cy + radius * 1.85;
      const coneGrad = ctx.createLinearGradient(cx, coneBotY, cx, coneTopY);
      coneGrad.addColorStop(0, `${palette[1]}38`);
      coneGrad.addColorStop(0.6, `${palette[0]}14`);
      coneGrad.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = coneGrad;
      ctx.beginPath();
      ctx.moveTo(cx - radius * 0.42, coneBotY);
      ctx.lineTo(cx + radius * 0.42, coneBotY);
      ctx.lineTo(cx + radius * 1.15, coneTopY);
      ctx.lineTo(cx - radius * 1.15, coneTopY);
      ctx.closePath();
      ctx.fill();

      // 2. Click shockwave ripples
      for (let i = ripples.length - 1; i >= 0; i -= 1) {
        const rp = ripples[i];
        rp.radius += 7.5;
        rp.alpha *= 0.92;
        ctx.strokeStyle = `rgba(255, 255, 255, ${rp.alpha.toFixed(3)})`;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.arc(rp.x, rp.y, rp.radius, 0, Math.PI * 2);
        ctx.stroke();
        if (rp.alpha < 0.02) ripples.splice(i, 1);
      }

      // 3. Update & render all particles (spring morph + magnetic cursor interaction)
      const gentleSpin = Math.sin(t * 0.85) * 0.14;
      const cosS = Math.cos(gentleSpin);
      const sinS = Math.sin(gentleSpin);
      const floatY = Math.sin(t * 1.7) * 7;

      const nearMouseParticles: Particle[] = [];

      for (let i = 0; i < particles.length; i += 1) {
        const p = particles[i];

        if (!p.isAmbient) {
          const trg = targets[i % targets.length];
          // Subtle 3D breathing & gentle perspective tilt
          const rx = trg.x * cosS - trg.y * sinS * 0.35;
          const ry = trg.y + Math.sin(t * 2.2 + p.phase) * 0.018;
          const goalX = cx + rx * radius;
          const goalY = cy + floatY + ry * radius;

          // Snappy spring toward morphed icon position
          p.vx += (goalX - p.x) * 0.085;
          p.vy += (goalY - p.y) * 0.085;
        } else {
          p.ax += p.avx;
          p.ay += p.avy;
          if (p.ax < 0) p.ax = width;
          if (p.ax > width) p.ax = 0;
          if (p.ay < 0) p.ay = height;
          if (p.ay > height) p.ay = 0;

          p.vx += (p.ax - p.x) * 0.03;
          p.vy += (p.ay - p.y) * 0.03;
        }

        // Magnetic swirl & push around cursor
        if (mouse.active) {
          const dx = p.x - mouse.x;
          const dy = p.y - mouse.y;
          const distSq = dx * dx + dy * dy;
          const interactR = p.isAmbient ? 140 : 105;
          if (distSq < interactR * interactR && distSq > 1) {
            const dist = Math.sqrt(distSq);
            const strength = (interactR - dist) / interactR;
            const nx = dx / dist;
            const ny = dy / dist;
            // Push + gentle playful swirl
            p.vx += (nx * 2.4 - ny * 0.8) * strength * (p.isAmbient ? 1.4 : 2.1);
            p.vy += (ny * 2.4 + nx * 0.8) * strength * (p.isAmbient ? 1.4 : 2.1);
          }
          if (p.isAmbient && distSq < 190 * 190) {
            nearMouseParticles.push(p);
          }
        }

        // Smooth velocity damping
        p.vx *= 0.81;
        p.vy *= 0.81;
        p.x += p.vx;
        p.y += p.vy;

        const pulse = 0.78 + Math.sin(t * 3.1 + p.phase) * 0.22;
        ctx.fillStyle = palette[p.colorIdx];
        ctx.globalAlpha = p.isAmbient ? 0.45 * pulse : 0.92 * pulse;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * (p.isAmbient ? 1 : 0.9 + pulse * 0.2), 0, Math.PI * 2);
        ctx.fill();
      }

      // 4. Delicate glowing constellation links near the cursor
      ctx.globalAlpha = 1;
      if (mouse.active && nearMouseParticles.length > 0) {
        ctx.lineWidth = 0.9;
        for (let i = 0; i < nearMouseParticles.length; i += 1) {
          const a = nearMouseParticles[i];
          const md = Math.hypot(a.x - mouse.x, a.y - mouse.y);
          const ma = Math.max(0, 1 - md / 190) * 0.38;
          ctx.strokeStyle = `rgba(255, 255, 255, ${ma.toFixed(3)})`;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.stroke();

          for (let j = i + 1; j < nearMouseParticles.length; j += 1) {
            const b = nearMouseParticles[j];
            const d = Math.hypot(a.x - b.x, a.y - b.y);
            if (d < 110) {
              const la = (1 - d / 110) * 0.22;
              ctx.strokeStyle = `rgba(255, 255, 255, ${la.toFixed(3)})`;
              ctx.beginPath();
              ctx.moveTo(a.x, a.y);
              ctx.lineTo(b.x, b.y);
              ctx.stroke();
            }
          }
        }
      }

      // Soft left readability scrim so left-side hero text always pops cleanly
      const scrim = ctx.createLinearGradient(0, 0, width * 0.56, 0);
      scrim.addColorStop(0, 'rgba(10, 16, 48, 0.52)');
      scrim.addColorStop(0.58, 'rgba(14, 22, 62, 0.16)');
      scrim.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = scrim;
      ctx.fillRect(0, 0, width, height);

      rafId = window.requestAnimationFrame(render);
    };

    rafId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseleave', onMouseLeave);
      window.removeEventListener('click', onClick);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-0 pointer-events-none transition-opacity duration-500 ${
        dimmed ? 'opacity-20' : 'opacity-100'
      }`}
    >
      <canvas ref={canvasRef} className="block h-full w-full" />
    </div>
  );
}
