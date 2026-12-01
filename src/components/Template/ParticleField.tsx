'use client';

import { useEffect, useRef, useState } from 'react';
import usePrefersReducedMotion, {
  REDUCED_MOTION_QUERY,
} from '@/hooks/usePrefersReducedMotion';

// Original GPU point field: two gently folding ribbons, no external assets.
const VERTEX = `
attribute vec3 seed;
uniform float time;
uniform float aspect;
uniform float pixelRatio;
uniform vec2 pointer;
varying float intensity;
void main() {
  float x = seed.x;
  float phase = x * 4.4 + time * 0.13 + seed.z * 2.5;
  float fold = sin(phase) * cos(x * 2.0 - time * 0.09);
  float y = seed.y * 0.52 + fold * 0.28;
  y += sin(x * 7.0 + seed.y * 3.0 + time * 0.18) * 0.055;
  float depth = 1.0 + seed.z * 0.28;
  vec2 p = vec2(x * 1.3, y) / depth;
  p.x += pointer.x * 0.025 * seed.z;
  p.y += pointer.y * 0.035 * seed.z;
  p.y *= min(aspect, 3.0);
  gl_Position = vec4(p, 0.0, 1.0);
  gl_PointSize = (1.35 + seed.z * 0.9) * pixelRatio;
  intensity = 0.28 + 0.48 * (seed.z * 0.5 + 0.5);
}`;
const FRAGMENT = `
precision mediump float;
uniform vec3 tint;
uniform float opacity;
varying float intensity;
void main() {
  float r = length(gl_PointCoord - vec2(0.5));
  float glow = 1.0 - smoothstep(0.06, 0.5, r);
  gl_FragColor = vec4(tint, glow * intensity * opacity);
}`;

export default function ParticleField() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pausedRef = useRef(false);
  const [paused, setPaused] = useState(false);
  const [ready, setReady] = useState(false);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    let gl: WebGLRenderingContext | null = null;
    try {
      gl = canvas.getContext('webgl', {
        alpha: true,
        antialias: false,
        depth: false,
        powerPreference: 'low-power',
      });
    } catch {
      return;
    }
    if (!gl) return; // The CSS grid is the no-WebGL/no-JS fallback.
    const gpu = gl;
    const shaders: WebGLShader[] = [];
    const program = gpu.createProgram();
    const buffer = gpu.createBuffer();
    const dispose = () => {
      gpu.deleteBuffer(buffer);
      gpu.deleteProgram(program);
      for (const shader of shaders) gpu.deleteShader(shader);
    };
    if (!program || !buffer) {
      dispose();
      return;
    }
    for (const [type, source] of [
      [gpu.VERTEX_SHADER, VERTEX],
      [gpu.FRAGMENT_SHADER, FRAGMENT],
    ] as const) {
      const shader = gpu.createShader(type);
      if (!shader) {
        dispose();
        return;
      }
      shaders.push(shader);
      gpu.shaderSource(shader, source);
      gpu.compileShader(shader);
      if (!gpu.getShaderParameter(shader, gpu.COMPILE_STATUS)) {
        dispose();
        return;
      }
      gpu.attachShader(program, shader);
    }
    gpu.linkProgram(program);
    if (!gpu.getProgramParameter(program, gpu.LINK_STATUS)) {
      dispose();
      return;
    }
    gpu.useProgram(program);
    // Stable seeds keep hydration and repeated visits visually consistent.
    const count = window.innerWidth < 700 ? 1400 : 3600;
    const points = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      points[i * 3] = (i % 120) / 59.5 - 1;
      points[i * 3 + 1] = (Math.floor(i / 120) / (count / 120)) * 2 - 1;
      points[i * 3 + 2] = Math.sin(i * 127.1) * 0.85;
    }
    gpu.bindBuffer(gpu.ARRAY_BUFFER, buffer);
    gpu.bufferData(gpu.ARRAY_BUFFER, points, gpu.STATIC_DRAW);
    const seed = gpu.getAttribLocation(program, 'seed');
    gpu.enableVertexAttribArray(seed);
    gpu.vertexAttribPointer(seed, 3, gpu.FLOAT, false, 0, 0);
    gpu.enable(gpu.BLEND);
    gpu.blendFunc(gpu.SRC_ALPHA, gpu.ONE_MINUS_SRC_ALPHA);
    const uniforms = Object.fromEntries(
      ['time', 'aspect', 'pixelRatio', 'pointer', 'tint', 'opacity'].map(
        (name) => [name, gpu.getUniformLocation(program, name)],
      ),
    );
    let frame = 0;
    let elapsed = 0;
    let last = 0;
    let visible = true;
    let lost = false;
    let targetX = 0;
    let targetY = 0;
    let pointerX = 0;
    let pointerY = 0;
    const still = reduced || window.matchMedia?.(REDUCED_MOTION_QUERY).matches;
    const draw = () => {
      gpu.clear(gpu.COLOR_BUFFER_BIT);
      gpu.uniform1f(uniforms.time, elapsed);
      gpu.uniform2f(uniforms.pointer, pointerX, pointerY);
      gpu.drawArrays(gpu.POINTS, 0, count);
    };
    const theme = () => {
      const dark = document.documentElement.dataset.theme === 'dark';
      // Read the current shared accent token, so either theme stays coherent.
      const color = getComputedStyle(canvas).color.match(/[\d.]+/g);
      gpu.uniform3f(
        uniforms.tint,
        Number(color?.[0] ?? 23) / 255,
        Number(color?.[1] ?? 91) / 255,
        Number(color?.[2] ?? 193) / 255,
      );
      gpu.uniform1f(uniforms.opacity, dark ? 0.72 : 0.48);
      draw();
    };
    const resize = () => {
      const bounds = canvas.getBoundingClientRect();
      const ratio = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.max(1, Math.round(bounds.width * ratio));
      canvas.height = Math.max(1, Math.round(bounds.height * ratio));
      gpu.viewport(0, 0, canvas.width, canvas.height);
      gpu.uniform1f(uniforms.aspect, canvas.width / canvas.height);
      gpu.uniform1f(uniforms.pixelRatio, ratio);
      draw();
    };
    const tick = (now: number) => {
      frame = 0;
      if (lost || still || pausedRef.current || !visible || document.hidden)
        return;
      if (now - last >= 1000 / 30) {
        elapsed += last ? Math.min(now - last, 64) / 1000 : 0;
        last = now;
        pointerX += (targetX - pointerX) * 0.045;
        pointerY += (targetY - pointerY) * 0.045;
        draw();
      }
      frame = requestAnimationFrame(tick);
    };
    const sync = () => {
      cancelAnimationFrame(frame);
      frame = 0;
      last = 0;
      if (!still && !lost && !pausedRef.current && visible && !document.hidden)
        frame = requestAnimationFrame(tick);
    };
    const move = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse' || still) return;
      const bounds = canvas.getBoundingClientRect();
      targetX = Math.max(
        -1,
        Math.min(1, ((event.clientX - bounds.left) / bounds.width) * 2 - 1),
      );
      targetY = Math.max(
        -1,
        Math.min(1, ((event.clientY - bounds.top) / bounds.height) * 2 - 1),
      );
    };
    const contextLost = (event: Event) => {
      event.preventDefault();
      lost = true;
      cancelAnimationFrame(frame);
      setReady(false);
    };
    const observer =
      typeof IntersectionObserver === 'undefined'
        ? null
        : new IntersectionObserver(([entry]) => {
            visible = entry.isIntersecting;
            sync();
          });
    const resizer =
      typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(resize);
    const themes = new MutationObserver(theme);
    observer?.observe(canvas);
    resizer?.observe(canvas);
    themes.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-theme'],
    });
    window.addEventListener('resize', resize);
    canvas.parentElement?.addEventListener('pointermove', move);
    document.addEventListener('visibilitychange', sync);
    canvas.addEventListener('webglcontextlost', contextLost);
    canvas.addEventListener('motionchange', sync);
    resize();
    theme();
    sync();
    setReady(true);
    return () => {
      cancelAnimationFrame(frame);
      observer?.disconnect();
      resizer?.disconnect();
      themes.disconnect();
      window.removeEventListener('resize', resize);
      canvas.parentElement?.removeEventListener('pointermove', move);
      document.removeEventListener('visibilitychange', sync);
      canvas.removeEventListener('webglcontextlost', contextLost);
      canvas.removeEventListener('motionchange', sync);
      dispose();
    };
  }, [reduced]);

  return (
    <>
      <canvas ref={canvasRef} className="p-particle-field" aria-hidden="true" />
      {ready && !reduced && (
        <button
          type="button"
          className="p-motion-toggle"
          aria-pressed={paused}
          onClick={() => {
            pausedRef.current = !pausedRef.current;
            setPaused(pausedRef.current);
            canvasRef.current?.dispatchEvent(new Event('motionchange'));
          }}
        >
          {paused ? 'Resume background motion' : 'Pause background motion'}
        </button>
      )}
    </>
  );
}
