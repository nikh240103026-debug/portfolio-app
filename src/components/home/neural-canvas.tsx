"use client";

import { useEffect, useRef } from "react";

type Node = { x: number; y: number; vx: number; vy: number; r: number; pulse: number };

/**
 * A living network of nodes that drifts, links up when nodes are close,
 * and leans toward the pointer. Pauses when off-screen or for reduced motion.
 */
export function NeuralCanvas({ className }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const pointer = { x: -9999, y: -9999, active: false };
    let nodes: Node[] = [];
    let width = 0;
    let height = 0;
    let frame = 0;
    let running = true;
    let visible = true;

    const readColor = (name: string) => getComputedStyle(document.documentElement).getPropertyValue(name).trim() || "200,200,200";
    let nodeColor = readColor("--canvas-node");
    let accentColor = readColor("--canvas-accent");

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.round(Math.min(110, Math.max(36, (width * height) / 15000)));
      nodes = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.28,
        vy: (Math.random() - 0.5) * 0.28,
        r: Math.random() * 1.6 + 0.6,
        pulse: Math.random() * Math.PI * 2,
      }));
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      const linkDistance = Math.min(150, width / 7);

      for (const node of nodes) {
        if (!reduceMotion) {
          if (pointer.active) {
            const dx = pointer.x - node.x;
            const dy = pointer.y - node.y;
            const dist = Math.hypot(dx, dy);
            if (dist < 220 && dist > 1) {
              node.vx += (dx / dist) * 0.012;
              node.vy += (dy / dist) * 0.012;
            }
          }
          node.vx *= 0.985;
          node.vy *= 0.985;
          node.vx += (Math.random() - 0.5) * 0.012;
          node.vy += (Math.random() - 0.5) * 0.012;
          node.x += node.vx;
          node.y += node.vy;
          node.pulse += 0.02;
          if (node.x < -20) node.x = width + 20;
          if (node.x > width + 20) node.x = -20;
          if (node.y < -20) node.y = height + 20;
          if (node.y > height + 20) node.y = -20;
        }
      }

      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const dist = Math.hypot(a.x - b.x, a.y - b.y);
          if (dist < linkDistance) {
            const nearPointer = pointer.active && Math.hypot(pointer.x - (a.x + b.x) / 2, pointer.y - (a.y + b.y) / 2) < 160;
            const alpha = (1 - dist / linkDistance) * (nearPointer ? 0.55 : 0.16);
            ctx.strokeStyle = `rgba(${nearPointer ? accentColor : nodeColor},${alpha})`;
            ctx.lineWidth = nearPointer ? 1 : 0.7;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }

      for (const node of nodes) {
        const near = pointer.active && Math.hypot(pointer.x - node.x, pointer.y - node.y) < 160;
        const glow = 0.45 + Math.sin(node.pulse) * 0.25;
        ctx.fillStyle = `rgba(${near ? accentColor : nodeColor},${near ? 0.95 : glow})`;
        ctx.beginPath();
        ctx.arc(node.x, node.y, near ? node.r + 1.2 : node.r, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const loop = () => {
      if (!running) return;
      if (visible) draw();
      frame = requestAnimationFrame(loop);
    };

    const onPointerMove = (event: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = event.clientX - rect.left;
      pointer.y = event.clientY - rect.top;
      pointer.active = pointer.y >= 0 && pointer.y <= rect.height;
    };
    const onPointerLeave = () => {
      pointer.active = false;
    };

    resize();
    if (reduceMotion) {
      draw();
    } else {
      frame = requestAnimationFrame(loop);
    }

    const resizeObserver = new ResizeObserver(() => {
      resize();
      if (reduceMotion) draw();
    });
    resizeObserver.observe(canvas);

    const intersection = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
    });
    intersection.observe(canvas);

    // Repaint with the right palette when the theme changes.
    const themeObserver = new MutationObserver(() => {
      nodeColor = readColor("--canvas-node");
      accentColor = readColor("--canvas-accent");
      if (reduceMotion) draw();
    });
    themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.addEventListener("pointerleave", onPointerLeave);

    return () => {
      running = false;
      cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      intersection.disconnect();
      themeObserver.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("pointerleave", onPointerLeave);
    };
  }, []);

  return <canvas ref={canvasRef} aria-hidden className={className} />;
}
