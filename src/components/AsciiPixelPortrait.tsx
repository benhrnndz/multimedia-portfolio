"use client";

import { useEffect, useRef, useState, useCallback } from "react";

const ASCII_RAMP = " .,:;-=+*#%@";
const GRID_COLS = 52;

interface SampledGrid {
  cols: number;
  rows: number;
  width: number;
  height: number;
  luminance: Float32Array;
}

export function AsciiPixelPortrait() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const imgRef = useRef<HTMLImageElement | null>(null);
  const gridRef = useRef<SampledGrid | null>(null);
  const rafRef = useRef<number | null>(null);
  const mouseRef = useRef<{ x: number; y: number; active: boolean }>({
    x: -999,
    y: -999,
    active: false,
  });

  const [isLight, setIsLight] = useState(false);
  const [loaded, setLoaded] = useState(false);

  // Sync with dark/light theme class on <html>
  useEffect(() => {
    const checkTheme = () => {
      setIsLight(document.documentElement.classList.contains("light"));
    };
    checkTheme();

    const observer = new MutationObserver(checkTheme);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });
    return () => observer.disconnect();
  }, []);

  // Load isolated portrait image once
  useEffect(() => {
    const img = new Image();
    img.src = "/ben-portrait.jpg";
    img.onload = () => {
      imgRef.current = img;
      setLoaded(true);
    };
  }, []);

  // Sample image luminance only on load or resize (zero allocation during hover)
  const sampleGrid = useCallback(() => {
    const canvas = canvasRef.current;
    const img = imgRef.current;
    if (!canvas || !img) return;

    const width = canvas.clientWidth;
    const height = canvas.clientHeight;
    if (!width || !height) return;

    const cols = GRID_COLS;
    const rows = Math.round((cols * height) / width);

    const offscreen = document.createElement("canvas");
    offscreen.width = cols;
    offscreen.height = rows;
    const offCtx = offscreen.getContext("2d");
    if (!offCtx) return;

    const imgAspect = img.width / img.height;
    const gridAspect = cols / rows;
    let sx = 0;
    let sy = 0;
    let sw = img.width;
    let sh = img.height;

    if (imgAspect > gridAspect) {
      sw = img.height * gridAspect;
      sx = (img.width - sw) / 2;
    } else {
      sh = img.width / gridAspect;
      sy = (img.height - sh) * 0.2;
    }

    offCtx.drawImage(img, sx, sy, sw, sh, 0, 0, cols, rows);
    const { data } = offCtx.getImageData(0, 0, cols, rows);
    const luminance = new Float32Array(cols * rows);

    for (let i = 0; i < cols * rows; i++) {
      const idx = i * 4;
      const rawLum =
        (0.299 * data[idx] + 0.587 * data[idx + 1] + 0.114 * data[idx + 2]) / 255;
      luminance[i] = Math.min(1, Math.max(0, (rawLum - 0.06) * 1.18));
    }

    gridRef.current = { cols, rows, width, height, luminance };
  }, []);

  const renderFrame = useCallback(() => {
    const canvas = canvasRef.current;
    const grid = gridRef.current;
    if (!canvas || !grid) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const { cols, rows, width, height, luminance } = grid;

    const targetW = Math.round(width * dpr);
    const targetH = Math.round(height * dpr);
    if (canvas.width !== targetW || canvas.height !== targetH) {
      canvas.width = targetW;
      canvas.height = targetH;
    }

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const cellW = width / cols;
    const cellH = height / rows;

    ctx.fillStyle = isLight ? "#eeebe4" : "#0b0b0e";
    ctx.fillRect(0, 0, width, height);

    const fontSize = Math.max(7, Math.floor(cellH * 0.96));
    ctx.font = `500 ${fontSize}px ui-monospace, SFMono-Regular, Menlo, monospace`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";

    const mouse = mouseRef.current;
    const hoverRadius = width * 0.24;

    for (let y = 0; y < rows; y++) {
      for (let x = 0; x < cols; x++) {
        const lum = luminance[y * cols + x];
        if (lum < 0.05) continue;

        const px = x * cellW;
        const py = y * cellH;
        const cx = px + cellW / 2;
        const cy = py + cellH / 2;

        let boost = 0;
        if (mouse.active) {
          const dx = cx - mouse.x;
          const dy = cy - mouse.y;
          const dist = Math.hypot(dx, dy);
          if (dist < hoverRadius) {
            boost = (1 - dist / hoverRadius) * 0.35;
          }
        }

        const effectiveLum = Math.min(1, lum + boost);
        const isHighlight = effectiveLum > 0.72 || boost > 0.18;

        // Pixel block layer
        const pxAlpha = Math.min(0.45, 0.08 + effectiveLum * 0.36);
        if (isLight) {
          ctx.fillStyle = isHighlight
            ? `rgba(156, 107, 33, ${pxAlpha})`
            : `rgba(20, 20, 19, ${pxAlpha})`;
        } else {
          ctx.fillStyle = isHighlight
            ? `rgba(217, 168, 91, ${pxAlpha})`
            : `rgba(242, 240, 235, ${pxAlpha})`;
        }
        ctx.fillRect(
          px + 0.55,
          py + 0.55,
          Math.max(1, cellW - 1.1),
          Math.max(1, cellH - 1.1)
        );

        // ASCII character layer
        const charIndex = Math.min(
          ASCII_RAMP.length - 1,
          Math.floor(effectiveLum * (ASCII_RAMP.length - 1))
        );
        const ch = ASCII_RAMP[charIndex];
        if (ch !== " ") {
          const textAlpha = Math.min(0.96, 0.25 + effectiveLum * 0.75);
          if (isLight) {
            ctx.fillStyle = isHighlight
              ? `rgba(138, 90, 20, ${textAlpha})`
              : `rgba(20, 20, 19, ${textAlpha})`;
          } else {
            ctx.fillStyle = isHighlight
              ? `rgba(226, 180, 109, ${textAlpha})`
              : `rgba(242, 240, 235, ${textAlpha})`;
          }
          ctx.fillText(ch, cx, cy);
        }
      }
    }
  }, [isLight]);

  const scheduleRender = useCallback(() => {
    if (rafRef.current !== null) return;
    rafRef.current = window.requestAnimationFrame(() => {
      rafRef.current = null;
      renderFrame();
    });
  }, [renderFrame]);

  useEffect(() => {
    if (!loaded) return;
    sampleGrid();
    renderFrame();

    const onResize = () => {
      sampleGrid();
      scheduleRender();
    };
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("resize", onResize);
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
      }
    };
  }, [loaded, sampleGrid, renderFrame, scheduleRender]);

  const handleMouseMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseRef.current = {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      active: true,
    };
    scheduleRender();
  };

  const handleMouseLeave = () => {
    mouseRef.current.active = false;
    scheduleRender();
  };

  return (
    <div className="w-full max-w-[340px] lg:max-w-[360px] mx-auto lg:ml-auto lg:mr-0">
      <div className="relative aspect-[4/5] rounded-lg overflow-hidden border border-line bg-surface shadow-sm">
        {!loaded && (
          <div
            className="absolute inset-0 animate-pulse bg-surface"
            aria-hidden="true"
          />
        )}
        <canvas
          ref={canvasRef}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          className="w-full h-full block cursor-crosshair"
          aria-label="ASCII and pixel art portrait of Ben Hernandez"
        />

        {/* Subtle corner ticks */}
        <span
          className="pointer-events-none absolute top-2.5 left-2.5 w-3 h-3 border-t border-l border-line-strong"
          aria-hidden="true"
        />
        <span
          className="pointer-events-none absolute top-2.5 right-2.5 w-3 h-3 border-t border-r border-line-strong"
          aria-hidden="true"
        />
        <span
          className="pointer-events-none absolute bottom-2.5 left-2.5 w-3 h-3 border-b border-l border-line-strong"
          aria-hidden="true"
        />
        <span
          className="pointer-events-none absolute bottom-2.5 right-2.5 w-3 h-3 border-b border-r border-line-strong"
          aria-hidden="true"
        />
      </div>
    </div>
  );
}
