"use client";

import React, { useEffect, useRef, useState, useCallback } from "react";
import { ChevronLeft, ChevronRight, MapPin } from "lucide-react";

export interface CurvedLensItem {
  id: string;
  title: string;
  subtitle?: string;
  description?: string;
  venue?: string;
  day?: string;
  prizePool?: string;
  image: string;
  onClick?: () => void;
}

export interface CurvedLensCarouselProps {
  items: CurvedLensItem[];
  background?: string;
  ink?: string;
  className?: string;
  onSelectItem?: (item: CurvedLensItem) => void;
}

const VERTEX_SHADER = `
  attribute vec2 aPosition;
  attribute vec2 aTexCoord;

  uniform float uOffset;
  uniform float uAspect;
  uniform float uCardAspect;
  uniform float uCurve;

  varying vec2 vTexCoord;
  varying float vDepth;

  void main() {
    vTexCoord = aTexCoord;

    // Card dimensions in world space
    float cardW = 0.62;
    float cardH = cardW / uCardAspect;

    float x = aPosition.x * cardW + uOffset;
    float y = aPosition.y * cardH;

    // Cylindrical / lens curvature along X
    float dist = clamp(x, -2.5, 2.5);
    float z = -uCurve * (dist * dist) * 0.45;
    float angle = dist * 0.35;

    // Subtle perspective projection
    float fov = 2.4;
    float scale = fov / (fov - z);

    vec2 projected = vec2(
      (x * cos(angle * 0.25)) * scale / uAspect,
      y * scale
    );

    vDepth = clamp(1.0 - abs(dist) * 0.32, 0.25, 1.0);
    gl_Position = vec4(projected, z * 0.1, 1.0);
  }
`;

const FRAGMENT_SHADER = `
  precision mediump float;

  uniform sampler2D uTexture;
  uniform float uAlpha;
  uniform float uFocused;

  varying vec2 vTexCoord;
  varying float vDepth;

  void main() {
    vec4 tex = texture2D(uTexture, vTexCoord);

    // Subtle vignette & depth dimming for side cards
    vec2 uv = vTexCoord - 0.5;
    float vig = 1.0 - dot(uv, uv) * 0.35;
    float brightness = mix(0.62, 1.05, uFocused) * vDepth * vig;

    gl_FragColor = vec4(tex.rgb * brightness, tex.a * uAlpha);
  }
`;

function compileShader(
  gl: WebGLRenderingContext,
  type: number,
  source: string
): WebGLShader | null {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

function createSubdividedQuad(cols = 16, rows = 8) {
  const positions: number[] = [];
  const texCoords: number[] = [];
  const indices: number[] = [];

  for (let r = 0; r <= rows; r++) {
    const v = r / rows;
    const y = (0.5 - v) * 2.0; // +1 top to -1 bottom
    for (let c = 0; c <= cols; c++) {
      const u = c / cols;
      const x = (u - 0.5) * 2.0; // -1 left to +1 right
      positions.push(x, y);
      texCoords.push(u, v);
    }
  }

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const i0 = r * (cols + 1) + c;
      const i1 = i0 + 1;
      const i2 = i0 + (cols + 1);
      const i3 = i2 + 1;
      indices.push(i0, i2, i1, i1, i2, i3);
    }
  }

  return {
    positions: new Float32Array(positions),
    texCoords: new Float32Array(texCoords),
    indices: new Uint16Array(indices),
  };
}

export function CurvedLensCarousel({
  items,
  background = "#08060d",
  ink = "#f3ede4",
  className = "",
  onSelectItem,
}: CurvedLensCarouselProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);

  const [activeIndex, setActiveIndex] = useState(0);
  const [webglFailed, setWebglFailed] = useState(false);

  // Mutable animation state
  const stateRef = useRef({
    scroll: 0,
    targetScroll: 0,
    velocity: 0,
    isDragging: false,
    startX: 0,
    lastX: 0,
    dragDistance: 0,
  });

  const itemCount = items.length;
  const spacing = 1.38;

  const goToIndex = useCallback(
    (idx: number) => {
      if (itemCount === 0) return;
      const clamped = Math.max(0, Math.min(itemCount - 1, idx));
      stateRef.current.targetScroll = clamped * spacing;
      setActiveIndex(clamped);
    },
    [itemCount]
  );

  // Reset scroll when items list changes
  useEffect(() => {
    stateRef.current.scroll = 0;
    stateRef.current.targetScroll = 0;
    stateRef.current.velocity = 0;
    setActiveIndex(0);
  }, [items]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || itemCount === 0) return;

    const gl = canvas.getContext("webgl", {
      alpha: true,
      antialias: true,
      powerPreference: "high-performance",
    });

    if (!gl) {
      setWebglFailed(true);
      return;
    }

    const vs = compileShader(gl, gl.VERTEX_SHADER, VERTEX_SHADER);
    const fs = compileShader(gl, gl.FRAGMENT_SHADER, FRAGMENT_SHADER);
    if (!vs || !fs) {
      setWebglFailed(true);
      return;
    }

    const program = gl.createProgram();
    if (!program) {
      setWebglFailed(true);
      return;
    }

    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);

    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      setWebglFailed(true);
      return;
    }

    gl.useProgram(program);

    const quad = createSubdividedQuad(16, 8);

    const posBuffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, posBuffer);
    gl.bufferData(gl.ARRAY_BUFFER, quad.positions, gl.STATIC_DRAW);
    const aPosition = gl.getAttribLocation(program, "aPosition");
    gl.enableVertexAttribArray(aPosition);
    gl.vertexAttribPointer(aPosition, 2, gl.FLOAT, false, 0, 0);

    const texBuffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, texBuffer);
    gl.bufferData(gl.ARRAY_BUFFER, quad.texCoords, gl.STATIC_DRAW);
    const aTexCoord = gl.getAttribLocation(program, "aTexCoord");
    gl.enableVertexAttribArray(aTexCoord);
    gl.vertexAttribPointer(aTexCoord, 2, gl.FLOAT, false, 0, 0);

    const idxBuffer = gl.createBuffer();
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, idxBuffer);
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, quad.indices, gl.STATIC_DRAW);

    const uOffset = gl.getUniformLocation(program, "uOffset");
    const uAspect = gl.getUniformLocation(program, "uAspect");
    const uCardAspect = gl.getUniformLocation(program, "uCardAspect");
    const uCurve = gl.getUniformLocation(program, "uCurve");
    const uAlpha = gl.getUniformLocation(program, "uAlpha");
    const uFocused = gl.getUniformLocation(program, "uFocused");
    const uTexture = gl.getUniformLocation(program, "uTexture");

    gl.enable(gl.BLEND);
    gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);

    // Load textures
    const textures: (WebGLTexture | null)[] = items.map((item) => {
      const tex = gl.createTexture();
      if (!tex) return null;

      gl.bindTexture(gl.TEXTURE_2D, tex);
      // 1x1 dark placeholder pixel while image loads
      gl.texImage2D(
        gl.TEXTURE_2D,
        0,
        gl.RGBA,
        1,
        1,
        0,
        gl.RGBA,
        gl.UNSIGNED_BYTE,
        new Uint8Array([20, 14, 28, 255])
      );

      const img = new Image();
      img.crossOrigin = "anonymous";
      img.onload = () => {
        gl.bindTexture(gl.TEXTURE_2D, tex);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
      };
      img.src = item.image;
      return tex;
    });

    const resize = () => {
      if (!canvas) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      canvas.width = Math.max(1, Math.floor(rect.width * dpr));
      canvas.height = Math.max(1, Math.floor(rect.height * dpr));
      gl.viewport(0, 0, canvas.width, canvas.height);
    };

    resize();
    window.addEventListener("resize", resize);

    let rafId = 0;
    const render = () => {
      const s = stateRef.current;

      if (!s.isDragging) {
        s.targetScroll += 0.0045;
        s.scroll += (s.targetScroll - s.scroll) * 0.12;
      }

      const nearest =
        ((Math.round(s.scroll / spacing) % itemCount) + itemCount) % itemCount;
      setActiveIndex((prev) => (prev !== nearest ? nearest : prev));

      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);

      const aspect = canvas.width / Math.max(1, canvas.height);
      gl.uniform1f(uAspect, aspect);
      gl.uniform1f(uCardAspect, 0.8);
      gl.uniform1f(uCurve, 0.85);
      gl.uniform1i(uTexture, 0);

      const totalSpan = itemCount * spacing;
      const wrapOffset = (idx: number) => {
        let o = ((idx * spacing - s.scroll) % totalSpan + totalSpan) % totalSpan;
        if (o > totalSpan / 2) o -= totalSpan;
        return o;
      };

      // Draw back-to-front so center card overlaps side cards cleanly
      const order = items
        .map((_, idx) => ({
          idx,
          dist: Math.abs(wrapOffset(idx)),
        }))
        .sort((a, b) => b.dist - a.dist);

      for (const { idx, dist } of order) {
        const tex = textures[idx];
        if (!tex) continue;

        const offset = wrapOffset(idx);
        if (Math.abs(offset) > 3.2) continue;

        const focused = Math.max(0, 1 - dist / spacing);
        const alpha = Math.max(0, 1 - Math.max(0, Math.abs(offset) - 1.6) * 0.7);

        gl.activeTexture(gl.TEXTURE0);
        gl.bindTexture(gl.TEXTURE_2D, tex);

        gl.uniform1f(uOffset, offset);
        gl.uniform1f(uAlpha, alpha);
        gl.uniform1f(uFocused, focused);

        gl.drawElements(
          gl.TRIANGLES,
          quad.indices.length,
          gl.UNSIGNED_SHORT,
          0
        );
      }

      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      textures.forEach((t) => t && gl.deleteTexture(t));
      gl.deleteBuffer(posBuffer);
      gl.deleteBuffer(texBuffer);
      gl.deleteBuffer(idxBuffer);
      gl.deleteProgram(program);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
    };
  }, [items, itemCount]);

  // Pointer drag handlers
  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const s = stateRef.current;
    s.isDragging = true;
    s.startX = e.clientX;
    s.lastX = e.clientX;
    s.dragDistance = 0;
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const s = stateRef.current;
    if (!s.isDragging) return;
    const dx = e.clientX - s.lastX;
    s.lastX = e.clientX;
    s.dragDistance += Math.abs(dx);

    const maxScroll = Math.max(0, (itemCount - 1) * spacing);
    s.scroll = Math.max(
      -0.35,
      Math.min(maxScroll + 0.35, s.scroll - dx * 0.0045)
    );
    s.targetScroll = s.scroll;
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const s = stateRef.current;
    if (!s.isDragging) return;
    s.isDragging = false;
    e.currentTarget.releasePointerCapture(e.pointerId);

    if (s.dragDistance < 8) {
      // Treat as a click on the active centered card
      const current = items[activeIndex];
      if (current) {
        onSelectItem?.(current);
        current.onClick?.();
      }
      return;
    }

    const snapped = Math.max(
      0,
      Math.min(itemCount - 1, Math.round(s.scroll / spacing))
    );
    s.targetScroll = snapped * spacing;
    setActiveIndex(snapped);
  };

  const activeItem = items[activeIndex];

  return (
    <div
      ref={containerRef}
      style={{ backgroundColor: background, color: ink }}
      className={`relative w-full rounded-3xl border border-white/10 overflow-hidden select-none ${className}`}
    >
      {/* Subtle radial glow behind center */}
      <div
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          background:
            "radial-gradient(circle at 50% 42%, rgba(251,34,158,0.22), transparent 62%)",
        }}
      />

      {!webglFailed ? (
        <div className="relative w-full h-[360px] sm:h-[430px] md:h-[470px]">
          <canvas
            ref={canvasRef}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            className="w-full h-full block cursor-grab active:cursor-grabbing touch-pan-y"
          />

          {/* Prev / Next Controls */}
          <button
            type="button"
            aria-label="Previous event"
            disabled={activeIndex <= 0}
            onClick={() => goToIndex(activeIndex - 1)}
            className="absolute left-3 sm:left-5 top-1/2 -translate-y-1/2 z-10 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-black/60 backdrop-blur-md border border-white/20 flex items-center justify-center text-white hover:bg-[#fb229e]/30 hover:border-[#fb229e]/60 disabled:opacity-30 disabled:pointer-events-none transition-all cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            type="button"
            aria-label="Next event"
            disabled={activeIndex >= itemCount - 1}
            onClick={() => goToIndex(activeIndex + 1)}
            className="absolute right-3 sm:right-5 top-1/2 -translate-y-1/2 z-10 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-black/60 backdrop-blur-md border border-white/20 flex items-center justify-center text-white hover:bg-[#fb229e]/30 hover:border-[#fb229e]/60 disabled:opacity-30 disabled:pointer-events-none transition-all cursor-pointer"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      ) : (
        /* Graceful fallback if WebGL is unavailable */
        <div className="flex gap-4 overflow-x-auto px-6 py-8 snap-x snap-mandatory">
          {items.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                onSelectItem?.(item);
                item.onClick?.();
              }}
              className="snap-center shrink-0 w-64 rounded-2xl overflow-hidden border border-white/15 bg-black/40 text-left"
            >
              <img
                src={item.image}
                alt={item.title}
                className="w-full aspect-[4/5] object-cover"
              />
            </button>
          ))}
        </div>
      )}

      {/* Active Event Info Bar */}
      {activeItem && (
        <div className="relative z-10 px-6 pb-7 pt-2 flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-t border-white/10 bg-black/35 backdrop-blur-md">
          <div className="space-y-1 max-w-2xl">
            <div className="flex flex-wrap items-center gap-2 text-xs font-inria uppercase tracking-widest">
              {activeItem.subtitle && (
                <span className="text-[#fb229e] font-bold">
                  {activeItem.subtitle}
                </span>
              )}
              {activeItem.day && (
                <span className="px-2.5 py-0.5 rounded-full bg-white/10 text-[#fffabe]">
                  {activeItem.day}
                </span>
              )}
              {activeItem.prizePool && (
                <span className="px-2.5 py-0.5 rounded-full bg-[#fb229e]/25 text-white border border-[#fb229e]/40">
                  {activeItem.prizePool}
                </span>
              )}
            </div>

            <h3 className="text-xl sm:text-2xl font-calistoga tracking-wide">
              {activeItem.title}
            </h3>

            {activeItem.description && (
              <p className="text-sm font-inria opacity-75 line-clamp-2">
                {activeItem.description}
              </p>
            )}
          </div>

          <div className="flex items-center justify-between sm:justify-end gap-4 shrink-0">
            {activeItem.venue && (
              <span className="flex items-center gap-1.5 text-xs sm:text-sm font-inria opacity-80">
                <MapPin className="w-4 h-4 text-[#e7581f]" />
                {activeItem.venue}
              </span>
            )}
            <button
              type="button"
              onClick={() => {
                onSelectItem?.(activeItem);
                activeItem.onClick?.();
              }}
              className="px-5 py-2 rounded-full text-xs sm:text-sm font-calistoga uppercase tracking-wider bg-gradient-to-r from-[#e7581f] via-[#fb229e] to-[#9906be] text-white shadow-[0_0_20px_rgba(251,34,158,0.35)] hover:opacity-95 transition-opacity cursor-pointer"
            >
              Explore Event →
            </button>
          </div>
        </div>
      )}

      {/* Dot indicators */}
      {itemCount > 1 && (
        <div className="flex justify-center gap-1.5 pb-4 bg-black/35">
          {items.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              aria-label={`Go to ${item.title}`}
              onClick={() => goToIndex(idx)}
              className={`h-1.5 rounded-full transition-all cursor-pointer ${
                idx === activeIndex
                  ? "w-6 bg-[#fb229e]"
                  : "w-1.5 bg-white/25 hover:bg-white/50"
              }`}
            />
          ))}
        </div>
      )}
    </div>
  );
}
