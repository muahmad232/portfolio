import React, { useEffect, useRef } from 'react';
import { networkOutputs } from '../data';

// Decorative feed-forward network: layered signals, cursor focus, no DOM hit targets.
const HeroBackdrop = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const hero = canvas?.parentElement;
    const ctx = canvas?.getContext('2d');
    if (!ctx || !hero) return;

    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let width = 0;
    let height = 0;
    let layers = [];
    let nodes = [];
    let frame = null;
    let inView = true;
    let elapsed = 0;
    let lastTime = null;
    let lastPaint = 0;
    let nearest = null;
    let touchUntil = 0;
    let touchTimer = null;
    let palette = {};
    let outputLabel = null;
    let obstacles = [];

    const readStyle = () => {
      const css = getComputedStyle(canvas);
      const value = name => css.getPropertyValue(`--network-${name}`).trim();
      palette = {
        line: value('line-color'), active: value('active-color'),
        lineOpacity: Number(value('line-opacity')) || 0.1,
        nodeOpacity: Number(value('node-opacity')) || 0.3,
        signalOpacity: Number(value('signal-opacity')) || 0.65,
        cycle: Math.max(3000, parseFloat(value('cycle-ms')) || 6200),
        glow: parseFloat(value('output-glow')) || 52,
        labelDuration: parseFloat(value('label-duration-ms')) || 3600,
        labelRise: parseFloat(value('label-rise')) || 48,
        labelText: css.getPropertyValue('--text-primary').trim(),
        labelBackground: css.getPropertyValue('--bg-card').trim(),
        labelBorder: css.getPropertyValue('--border-accent').trim(),
      };
    };
    const rgba = (color, alpha) => `rgba(${color},${alpha})`;
    const circle = (x, y, radius, color) => {
      ctx.beginPath();
      ctx.arc(x, y, radius, 0, Math.PI * 2);
      ctx.fillStyle = color;
      ctx.fill();
    };
    const glow = (node, radius, intensity) => {
      if (intensity < 0.005) return;
      const gradient = ctx.createRadialGradient(node.x, node.y, 0, node.x, node.y, radius);
      gradient.addColorStop(0, rgba(palette.active, intensity * 0.32));
      gradient.addColorStop(0.35, rgba(palette.active, intensity * 0.12));
      gradient.addColorStop(1, rgba(palette.active, 0));
      circle(node.x, node.y, radius, gradient);
    };
    const edgePoint = (a, b, t) => {
      const middle = (a.x + b.x) / 2;
      const s = 1 - t;
      return {
        x: s ** 3 * a.x + 3 * s * s * t * middle + 3 * s * t * t * middle + t ** 3 * b.x,
        y: a.y + (b.y - a.y) * (3 * t * t - 2 * t ** 3),
      };
    };

    const paintOutputLabel = () => {
      if (motion.matches || !networkOutputs.length || !nodes.length) return;
      // The label is born only once the last signal reaches the output (72%).
      const cycleIndex = Math.floor(elapsed / palette.cycle - 0.72);
      if (cycleIndex < 0) return;
      const age = elapsed - (cycleIndex + 0.72) * palette.cycle;
      const duration = Math.min(palette.labelDuration, palette.cycle * 0.8);
      if (age >= duration) { outputLabel = null; return; }
      ctx.font = `500 ${width < 600 ? 11 : 12}px "DM Mono", monospace`;

      if (!outputLabel || outputLabel.cycle !== cycleIndex) {
        const text = networkOutputs[cycleIndex % networkOutputs.length];
        const boxWidth = ctx.measureText(text).width + 28;
        const boxHeight = 32;
        const output = nodes[nodes.length - 1];
        // Prefer free space around the output, not on top of the name or buttons.
        const candidates = [];
        [output.x, output.x - boxWidth / 2 - 24, output.x + boxWidth / 2 + 24].forEach(x => {
          [output.y - 26, output.y + 94, output.y - 100].forEach(y => {
            const cx = Math.max(boxWidth / 2 + 16, Math.min(width - boxWidth / 2 - 16, x));
            const cy = Math.max(palette.labelRise + boxHeight + 20, Math.min(height - 40, y));
            const bounds = { left: cx - boxWidth / 2 - 8, right: cx + boxWidth / 2 + 8,
              top: cy - palette.labelRise - boxHeight / 2 - 8, bottom: cy + boxHeight / 2 + 8 };
            const overlap = obstacles.reduce((sum, rect) => sum
              + Math.max(0, Math.min(bounds.right, rect.right) - Math.max(bounds.left, rect.left))
              * Math.max(0, Math.min(bounds.bottom, rect.bottom) - Math.max(bounds.top, rect.top)), 0);
            candidates.push({ x: cx, y: cy, score: overlap + Math.hypot(cx - output.x, cy - output.y) * 0.1 });
          });
        });
        candidates.sort((a, b) => a.score - b.score);
        outputLabel = { ...candidates[0], text, boxWidth, boxHeight, cycle: cycleIndex };
      }

      const label = outputLabel;
      const appear = Math.min(1, age / 320);
      const fade = Math.min(1, (duration - age) / 750);
      const progress = age / duration;
      // Rise into place, linger with a light drift, then dissolve upward.
      const lift = palette.labelRise * (0.65 * (1 - (1 - Math.min(1, age / 900)) ** 3) + 0.35 * progress);
      const x = label.x + Math.sin(progress * Math.PI * 2) * 5;
      const y = label.y - lift;
      ctx.save();
      ctx.globalAlpha = appear * fade * 0.88;
      ctx.beginPath();
      if (ctx.roundRect) ctx.roundRect(x - label.boxWidth / 2, y - 16, label.boxWidth, 32, 8);
      else ctx.rect(x - label.boxWidth / 2, y - 16, label.boxWidth, 32);
      ctx.fillStyle = palette.labelBackground;
      ctx.fill();
      ctx.strokeStyle = palette.labelBorder;
      ctx.lineWidth = 1;
      ctx.stroke();
      ctx.fillStyle = palette.labelText;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(label.text, x, y);
      ctx.restore();
    };

    const paint = () => {
      ctx.clearRect(0, 0, width, height);
      if (touchUntil && performance.now() > touchUntil) { nearest = null; touchUntil = 0; }
      const phase = (elapsed % palette.cycle) / palette.cycle;
      const hop = 0.72 / Math.max(layers.length - 1, 1);

      // Signals advance one layer at a time; the final 28% is a breathing pause.
      layers.slice(0, -1).forEach((layer, layerIndex) => {
        const progress = (phase - layerIndex * hop) / hop;
        layer.forEach(a => layers[layerIndex + 1].forEach(b => {
          const focused = a === nearest || b === nearest;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.bezierCurveTo((a.x + b.x) / 2, a.y, (a.x + b.x) / 2, b.y, b.x, b.y);
          ctx.lineWidth = 0.8;
          ctx.strokeStyle = rgba(focused ? palette.active : palette.line,
            palette.lineOpacity * (focused ? 1.8 : 1));
          ctx.stroke();
          if (!motion.matches && progress >= 0 && progress <= 1) {
            const head = edgePoint(a, b, progress);
            const tail = edgePoint(a, b, Math.max(0, progress - 0.12));
            ctx.beginPath();
            ctx.moveTo(tail.x, tail.y);
            ctx.lineTo(head.x, head.y);
            ctx.lineWidth = 1.4;
            ctx.strokeStyle = rgba(palette.active, palette.signalOpacity * 0.55);
            ctx.stroke();
            circle(head.x, head.y, width < 600 ? 1.4 : 1.8,
              rgba(palette.active, palette.signalOpacity));
          }
        }));
      });

      nodes.forEach(node => {
        const target = node === nearest ? 1 : 0;
        node.focus += (target - node.focus) * (motion.matches ? 1 : 0.2);
        const output = node.layer === layers.length - 1;
        const pulse = motion.matches ? 0 : Math.exp(-(((phase - node.layer * hop) / (output ? 0.085 : 0.04)) ** 2));
        const activation = Math.max(pulse, node.focus);
        glow(node, output ? palette.glow : 19, activation);
        circle(node.x, node.y, (output ? 4 : 2.8) + activation * (output ? 3 : 1.7),
          rgba(palette.line, palette.nodeOpacity));
        if (activation > 0.01) {
          circle(node.x, node.y, (output ? 4 : 2.8) + activation * 1.5,
            rgba(palette.active, activation * palette.signalOpacity));
        }
        if (output && activation > 0.01) {
          ctx.beginPath();
          ctx.arc(node.x, node.y, 9 + activation * 9, 0, Math.PI * 2);
          ctx.lineWidth = 1;
          ctx.strokeStyle = rgba(palette.active, activation * 0.25);
          ctx.stroke();
        }
      });
      paintOutputLabel();
    };

    const tick = time => {
      frame = null;
      if (!inView || document.hidden) { lastTime = null; return; }
      if (lastTime !== null) elapsed += Math.min(time - lastTime, 80);
      lastTime = time;
      if (motion.matches || time - lastPaint >= 1000 / 30) { paint(); lastPaint = time; }
      if (!motion.matches) frame = requestAnimationFrame(tick);
    };
    const schedule = () => {
      if (frame === null && inView && !document.hidden) frame = requestAnimationFrame(tick);
    };
    const visibilityChanged = () => {
      if (!inView || document.hidden) {
        if (frame !== null) cancelAnimationFrame(frame);
        frame = null;
        lastTime = null;
      } else schedule();
    };
    const resize = () => {
      const rect = hero.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      readStyle();
      const mobile = width <= 600;
      const stacked = width <= 1024;
      const counts = mobile ? [3, 4, 3, 1] : [3, 5, 5, 3, 1];
      const left = stacked ? width * 0.07 : Math.max(36, (width - 1200) / 2);
      const right = stacked ? width * 0.93 : left + Math.min(width * 0.53, 740);
      const centerY = height * (stacked ? 0.64 : 0.48);
      const spacing = Math.min(mobile ? 54 : 70, height * 0.1);
      layers = counts.map((count, layer) => Array.from({ length: count }, (_, row) => ({
        layer, focus: 0, x: left + (right - left) * layer / (counts.length - 1),
        y: centerY + (row - (count - 1) / 2) * spacing,
      })));
      nodes = layers.flat();
      nearest = null;
      outputLabel = null;
      obstacles = [...hero.querySelectorAll('.hero__content > *, .hero__image-wrap')].map(element => {
        const box = element.getBoundingClientRect();
        return { left: box.left - rect.left - 8, right: box.right - rect.left + 8,
          top: box.top - rect.top - 8, bottom: box.bottom - rect.top + 8 };
      });
      paint();
      schedule();
    };
    const selectNearest = event => {
      const rect = hero.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;
      nearest = nodes.reduce((best, node) => !best || Math.hypot(node.x - x, node.y - y)
        < Math.hypot(best.x - x, best.y - y) ? node : best, null);
      if (touchTimer !== null) clearTimeout(touchTimer);
      if (event.pointerType === 'touch') {
        touchUntil = performance.now() + 1200;
        touchTimer = setTimeout(() => {
          nearest = null;
          touchUntil = 0;
          touchTimer = null;
          if (motion.matches) paint();
        }, 1200);
      } else touchUntil = 0;
      if (motion.matches) paint();
      else schedule();
    };
    const move = event => { if (event.pointerType !== 'touch') selectNearest(event); };
    const down = event => { if (event.pointerType === 'touch') selectNearest(event); };
    const leave = () => { if (!touchUntil) nearest = null; if (motion.matches) paint(); };
    const cancel = () => { nearest = null; touchUntil = 0; if (motion.matches) paint(); };
    const motionChanged = () => { lastTime = null; paint(); schedule(); };
    const themeObserver = new MutationObserver(() => { readStyle(); paint(); });
    themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(hero);
    const visibilityObserver = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      if (!inView) { nearest = null; touchUntil = 0; }
      visibilityChanged();
    });
    visibilityObserver.observe(hero);
    hero.addEventListener('pointermove', move, { passive: true });
    hero.addEventListener('pointerdown', down, { passive: true });
    hero.addEventListener('pointerleave', leave);
    hero.addEventListener('pointercancel', cancel);
    document.addEventListener('visibilitychange', visibilityChanged);
    motion.addEventListener('change', motionChanged);
    resize();

    return () => {
      if (frame !== null) cancelAnimationFrame(frame);
      if (touchTimer !== null) clearTimeout(touchTimer);
      themeObserver.disconnect(); resizeObserver.disconnect(); visibilityObserver.disconnect();
      hero.removeEventListener('pointermove', move); hero.removeEventListener('pointerdown', down);
      hero.removeEventListener('pointerleave', leave); hero.removeEventListener('pointercancel', cancel);
      document.removeEventListener('visibilitychange', visibilityChanged);
      motion.removeEventListener('change', motionChanged);
    };
  }, []);

  return <canvas ref={canvasRef} className="hero__canvas" aria-hidden="true" />;
};
export default HeroBackdrop;
