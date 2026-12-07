"use client";
import { useEffect, useRef } from "react";

// Same geometry as --bg-hero-*: a 10px plus, 2px thick, every 30px, offset 5px.
const GAP = 30;
const OFFSET = 5;
const RADIUS = 140; // px of cursor influence
const MAX_SCALE = 2.4;
const EASE = 0.12; // per-frame lerp toward target, gives the smooth follow

export default function PlusField() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const host = canvas.parentElement!;
    const ctx = canvas.getContext("2d")!;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let w = 0, h = 0, cols = 0, rows = 0;
    let scales = new Float32Array(0);
    let mx = -1e4, my = -1e4;
    let raf = 0;

    const draw = () => {
      const dark = document.documentElement.classList.contains("dark");
      const base = dark ? [68, 68, 68] : [221, 221, 221];
      const hot = dark ? [120, 113, 108] : [168, 162, 158]; // stone-500 / stone-400
      ctx.clearRect(0, 0, w, h);
      let moving = false;

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const i = r * cols + c;
          const x = OFFSET + c * GAP, y = OFFSET + r * GAP;
          const d = Math.hypot(x - mx, y - my);
          const k = reduce ? 0 : Math.exp(-(d * d) / (2 * (RADIUS / 2) ** 2)); // gaussian: strongest at cursor
          const s = scales[i] + (1 + (MAX_SCALE - 1) * k - scales[i]) * EASE;
          if (Math.abs(s - scales[i]) > 0.001) moving = true;
          scales[i] = s;

          const t = (s - 1) / (MAX_SCALE - 1); // 0..1, tints the grown pluses
          const col = base.map((b, j) => Math.round(b + (hot[j] - b) * t));
          ctx.fillStyle = `rgba(${col},${0.4 + 0.5 * t})`;
          const len = 10 * s, th = 2 * s;
          ctx.fillRect(x - len / 2, y - th / 2, len, th);
          ctx.fillRect(x - th / 2, y - len / 2, th, len);
        }
      }
      // idle when settled, so no frames burn while the cursor is away
      raf = moving ? requestAnimationFrame(draw) : 0;
    };
    const kick = () => { if (!raf) raf = requestAnimationFrame(draw); };

    const resize = () => {
      const dpr = window.devicePixelRatio || 1;
      w = host.clientWidth; h = host.clientHeight;
      canvas.width = w * dpr; canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      cols = Math.ceil((w - OFFSET) / GAP) + 1;
      rows = Math.ceil((h - OFFSET) / GAP) + 1;
      scales = new Float32Array(cols * rows).fill(1);
      cancelAnimationFrame(raf); raf = 0;
      draw();
      canvas.style.opacity = "1";
    };

    const move = (e: PointerEvent) => {
      const b = host.getBoundingClientRect();
      mx = e.clientX - b.left - host.clientLeft;
      my = e.clientY - b.top - host.clientTop;
      kick();
    };
    const leave = () => { mx = my = -1e4; kick(); };

    const ro = new ResizeObserver(resize);
    ro.observe(host);
    // redraw when the theme class flips
    const mo = new MutationObserver(kick);
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
    host.addEventListener("pointermove", move);
    host.addEventListener("pointerleave", leave);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      mo.disconnect();
      host.removeEventListener("pointermove", move);
      host.removeEventListener("pointerleave", leave);
    };
  }, []);

  // opaque + hidden until first draw, then it covers the CSS pattern (which stays as the no-JS fallback)
  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      style={{ opacity: 0 }}
      className="absolute inset-0 h-full w-full pointer-events-none bg-white dark:bg-black"
    />
  );
}
