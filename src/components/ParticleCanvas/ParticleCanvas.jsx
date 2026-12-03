import { forwardRef, useEffect, useImperativeHandle, useRef } from 'react';
import './ParticleCanvas.css';

const COLORS = ['#e6c36a', '#f3d98b', '#e9b8a6', '#ffffff', '#d94a63'];
const rand = (min, max) => min + Math.random() * (max - min);

export const ParticleCanvas = forwardRef(function ParticleCanvas(_, ref) {
  const canvasRef = useRef(null);
  const burstRef = useRef(() => {});

  useImperativeHandle(
    ref,
    () => ({
      burst: (bx, by, count = 90) => burstRef.current(bx, by, count),
    }),
    []
  );

  useEffect(() => {
    const cv = canvasRef.current;
    if (!cv) return undefined;
    const ctx = cv.getContext('2d');
    if (!ctx) return undefined;

    const reduce = window.matchMedia('(prefers-reduced-motion:reduce)').matches;
    let width = 0;
    let height = 0;
    let rafId = 0;
    const particles = [];

    const resize = () => {
      width = cv.width = window.innerWidth;
      height = cv.height = window.innerHeight;
    };

    const loop = () => {
      ctx.clearRect(0, 0, width, height);
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.a += p.va;
        p.vy += 0.28;
        p.vx *= 0.985;
        p.life -= 0.012;
        if (p.life <= 0) {
          particles.splice(i, 1);
          continue;
        }
        p.x += p.vx;
        p.y += p.vy;
        ctx.save();
        ctx.globalAlpha = p.life;
        ctx.translate(p.x, p.y);
        ctx.rotate(p.a);
        ctx.fillStyle = p.c;
        ctx.beginPath();
        ctx.ellipse(0, 0, p.r, p.r * 0.55, 0, 0, 6.28);
        ctx.fill();
        ctx.restore();
      }
      if (particles.length > 0) {
        rafId = window.requestAnimationFrame(loop);
      } else {
        rafId = 0;
      }
    };

    resize();

    burstRef.current = (bx, by, n = 90) => {
      if (reduce) return;
      for (let i = 0; i < n; i++) {
        const s = rand(3, 12);
        const d = rand(0, 6.28);
        particles.push({
          x: bx,
          y: by,
          r: rand(3, 7),
          vx: Math.cos(d) * s,
          vy: Math.sin(d) * s - 5,
          a: rand(0, 6),
          va: rand(-0.3, 0.3),
          c: COLORS[Math.floor(rand(0, COLORS.length))],
          life: 1,
        });
      }
      if (!rafId) {
        rafId = window.requestAnimationFrame(loop);
      }
    };

    window.addEventListener('resize', resize);
    document.addEventListener('fullscreenchange', resize);
    document.addEventListener('webkitfullscreenchange', resize);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      document.removeEventListener('fullscreenchange', resize);
      document.removeEventListener('webkitfullscreenchange', resize);
      burstRef.current = () => {};
    };
  }, []);

  return <canvas id="fx" ref={canvasRef} aria-hidden="true" />;
});
