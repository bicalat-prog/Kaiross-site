"use client";

import { useEffect, useRef } from "react";

/**
 * Cadran « Kairos » — signature visuelle du hero.
 *
 * Kairos désigne en grec ancien le moment opportun. Le cadran matérialise
 * cette idée : une aiguille balaie lentement 120 graduations ; le repère
 * électrique marque « le bon moment ». Les graduations proches du pointeur
 * s'allongent, ce qui rend la composition interactive sans gêner la lecture.
 *
 * Performance : un seul <canvas>, rendu suspendu hors écran, onglet masqué
 * ou si l'utilisateur préfère réduire les animations (rendu statique).
 */

const TICKS = 120;
const MARK_ANGLE = -Math.PI / 4; // repère « kairos » à 1 h 30
const SWEEP_PERIOD = 26_000; // ms pour un tour complet

export function KairosDial({ className }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const styles = getComputedStyle(document.documentElement);
    const monoFont = styles.getPropertyValue("--font-geist-mono").trim() || "monospace";

    let size = 0;
    let dpr = 1;
    let raf = 0;
    let visible = true;
    let start = performance.now();
    // Angle et intensité de l'influence du pointeur (lissés)
    let pointerAngle = MARK_ANGLE;
    let targetAngle = MARK_ANGLE;
    let influence = 0;
    let targetInfluence = 0;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      size = Math.min(rect.width, rect.height);
      canvas.width = Math.round(rect.width * dpr);
      canvas.height = Math.round(rect.height * dpr);
    };

    const angleDistance = (a: number, b: number) => {
      const d = Math.abs(a - b) % (Math.PI * 2);
      return d > Math.PI ? Math.PI * 2 - d : d;
    };

    const draw = (now: number) => {
      const w = canvas.width / dpr;
      const h = canvas.height / dpr;
      const cx = w / 2;
      const cy = h / 2;
      const R = size * 0.4;
      const t = reduceMotion.matches ? 0.18 : ((now - start) % SWEEP_PERIOD) / SWEEP_PERIOD;
      const sweep = -Math.PI / 2 + t * Math.PI * 2;

      pointerAngle += angleDistance(targetAngle, pointerAngle) > 0.0001 ? shortest(pointerAngle, targetAngle) * 0.12 : 0;
      influence += (targetInfluence - influence) * 0.08;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);

      // Cercles concentriques
      ctx.lineWidth = 1;
      for (const [ratio, alpha] of [
        [1.08, 0.06],
        [0.78, 0.09],
        [0.5, 0.06],
      ] as const) {
        ctx.strokeStyle = `rgba(245,245,247,${alpha})`;
        ctx.beginPath();
        ctx.arc(cx, cy, R * ratio, 0, Math.PI * 2);
        ctx.stroke();
      }

      // Arc parcouru depuis le repère jusqu'à l'aiguille
      const markHit = angleDistance(sweep, MARK_ANGLE);
      ctx.strokeStyle = "rgba(82,103,255,0.55)";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(cx, cy, R * 0.78, sweep - 0.9, sweep);
      ctx.stroke();

      // Graduations
      for (let i = 0; i < TICKS; i++) {
        const a = (i / TICKS) * Math.PI * 2 - Math.PI / 2;
        const major = i % 10 === 0;
        const dSweep = angleDistance(a, sweep);
        const dPointer = angleDistance(a, pointerAngle);
        const sweepGlow = Math.max(0, 1 - dSweep / 0.35);
        const pointerPull = influence * Math.exp(-(dPointer * dPointer) / 0.06);
        const len = (major ? 16 : 7) + sweepGlow * 10 + pointerPull * 26;
        const alpha = (major ? 0.55 : 0.22) + sweepGlow * 0.4 + pointerPull * 0.5;
        const r0 = R - len;
        ctx.strokeStyle = `rgba(245,245,247,${Math.min(alpha, 1)})`;
        ctx.lineWidth = major ? 1.5 : 1;
        ctx.beginPath();
        ctx.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0);
        ctx.lineTo(cx + Math.cos(a) * R, cy + Math.sin(a) * R);
        ctx.stroke();
      }

      // Repères chiffrés
      ctx.fillStyle = "rgba(150,153,163,0.9)";
      ctx.font = `${Math.max(9, size * 0.022)}px ${monoFont}`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      for (let i = 0; i < 12; i++) {
        const a = (i / 12) * Math.PI * 2 - Math.PI / 2;
        const r = R * 1.16;
        ctx.fillText(String(i * 5).padStart(2, "0"), cx + Math.cos(a) * r, cy + Math.sin(a) * r);
      }

      // Repère « kairos » : pulse quand l'aiguille le croise
      const pulse = reduceMotion.matches ? 0 : Math.max(0, 1 - markHit / 0.25);
      const mx = cx + Math.cos(MARK_ANGLE) * R;
      const my = cy + Math.sin(MARK_ANGLE) * R;
      ctx.strokeStyle = "#5267ff";
      ctx.lineWidth = 3;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(cx + Math.cos(MARK_ANGLE) * (R - 30 - pulse * 10), cy + Math.sin(MARK_ANGLE) * (R - 30 - pulse * 10));
      ctx.lineTo(mx, my);
      ctx.stroke();
      ctx.lineCap = "butt";
      ctx.fillStyle = "#5267ff";
      ctx.beginPath();
      ctx.arc(mx + Math.cos(MARK_ANGLE) * 14, my + Math.sin(MARK_ANGLE) * 14, 3 + pulse * 3, 0, Math.PI * 2);
      ctx.fill();
      if (pulse > 0) {
        ctx.strokeStyle = `rgba(82,103,255,${pulse * 0.6})`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.arc(mx + Math.cos(MARK_ANGLE) * 14, my + Math.sin(MARK_ANGLE) * 14, 6 + (1 - pulse) * 14, 0, Math.PI * 2);
        ctx.stroke();
      }

      // Aiguille
      ctx.strokeStyle = "rgba(245,245,247,0.9)";
      ctx.lineWidth = 1.25;
      ctx.beginPath();
      ctx.moveTo(cx - Math.cos(sweep) * R * 0.12, cy - Math.sin(sweep) * R * 0.12);
      ctx.lineTo(cx + Math.cos(sweep) * R * 0.9, cy + Math.sin(sweep) * R * 0.9);
      ctx.stroke();
      ctx.fillStyle = "#f5f5f7";
      ctx.beginPath();
      ctx.arc(cx, cy, 3.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#08090c";
      ctx.beginPath();
      ctx.arc(cx, cy, 1.4, 0, Math.PI * 2);
      ctx.fill();
    };

    const shortest = (from: number, to: number) => {
      let d = (to - from) % (Math.PI * 2);
      if (d > Math.PI) d -= Math.PI * 2;
      if (d < -Math.PI) d += Math.PI * 2;
      return d;
    };

    const loop = (now: number) => {
      draw(now);
      if (visible && !document.hidden && !reduceMotion.matches) raf = requestAnimationFrame(loop);
      else raf = 0;
    };

    const kick = () => {
      if (!raf) raf = requestAnimationFrame(loop);
    };

    const onPointerMove = (event: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      const x = event.clientX - (rect.left + rect.width / 2);
      const y = event.clientY - (rect.top + rect.height / 2);
      const dist = Math.hypot(x, y);
      targetAngle = Math.atan2(y, x);
      targetInfluence = Math.max(0, 1 - Math.max(0, dist - size * 0.2) / (size * 0.9));
      if (reduceMotion.matches) draw(performance.now());
      else kick();
    };

    const onPointerLeave = () => {
      targetInfluence = 0;
    };

    resize();
    draw(performance.now());
    // La police mono est chargée sans préchargement : redessiner une fois disponible
    // (sinon le rendu statique garderait la police de secours).
    let disposed = false;
    document.fonts?.ready.then(() => {
      if (!disposed) draw(performance.now());
    });

    const ro = new ResizeObserver(() => {
      resize();
      draw(performance.now());
    });
    ro.observe(canvas);

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) kick();
    });
    io.observe(canvas);

    const onVisibility = () => {
      if (!document.hidden) kick();
    };
    const onMotionChange = () => {
      start = performance.now();
      draw(start);
      kick();
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onPointerLeave);
    document.addEventListener("visibilitychange", onVisibility);
    reduceMotion.addEventListener("change", onMotionChange);
    kick();

    return () => {
      disposed = true;
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
      document.documentElement.removeEventListener("pointerleave", onPointerLeave);
      document.removeEventListener("visibilitychange", onVisibility);
      reduceMotion.removeEventListener("change", onMotionChange);
    };
  }, []);

  return <canvas ref={canvasRef} aria-hidden="true" className={className} />;
}
