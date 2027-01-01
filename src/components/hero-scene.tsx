"use client";

import { useEffect, useRef } from "react";

const RADIUS = 1.3;

const vertex = /* glsl */ `
  attribute vec3 normal;
  uniform float uTime;
  uniform vec2 uMouse;
  uniform vec2 uRotation;
  uniform float uAspect;
  varying float vGlow;
  void main() {
    vec3 p = normal * ${RADIUS};
    float wave = sin(p.x * 2.2 + uTime * 0.8) * cos(p.y * 2.0 + uTime * 0.6) * sin(p.z * 1.8 + uTime * 0.5);
    float pull = dot(normalize(p.xy + 1e-6), uMouse) * 0.12;
    p += normal * (wave * 0.22 + pull);
    vGlow = smoothstep(-0.2, 0.25, wave);
    vec2 s = sin(uRotation);
    vec2 c = cos(uRotation);
    p = vec3(c.y * p.x + s.y * p.z, p.y, c.y * p.z - s.y * p.x); // turn around y
    p = vec3(p.x, c.x * p.y - s.x * p.z, s.x * p.y + c.x * p.z); // then tilt around x
    float depth = 4.2 - p.z; // camera distance
    gl_PointSize = (1.4 + vGlow * 2.2) * (6.0 / depth);
    gl_Position = vec4(p.x * 2.7475 / uAspect, p.y * 2.7475, 0.0, depth); // 2.7475 = 1 / tan(40deg / 2)
  }
`;

const fragment = /* glsl */ `
  precision mediump float;
  varying float vGlow;
  void main() {
    float d = length(gl_PointCoord - 0.5);
    if (d > 0.5) discard;
    vec3 base = vec3(0.55, 0.54, 0.5);
    vec3 neon = vec3(0.78, 1.0, 0.24);
    gl_FragColor = vec4(mix(base, neon, vGlow), (1.0 - d * 2.0) * (0.22 + vGlow * 0.5));
  }
`;

// Unit vectors on an icosahedron whose faces are split into (detail + 1)^2 triangles. Shared corners repeat on
// purpose: the overlapping points are what give the sphere its brightness.
function spherePoints(detail: number) {
  const t = (1 + Math.sqrt(5)) / 2;
  const v = [
    [-1, t, 0],
    [1, t, 0],
    [-1, -t, 0],
    [1, -t, 0],
    [0, -1, t],
    [0, 1, t],
    [0, -1, -t],
    [0, 1, -t],
    [t, 0, -1],
    [t, 0, 1],
    [-t, 0, -1],
    [-t, 0, 1],
  ];
  const faces = ["0 11 5", "0 5 1", "0 1 7", "0 7 10", "0 10 11", "1 5 9", "5 11 4", "11 10 2", "10 7 6", "7 1 8"].concat([
    "3 9 4",
    "3 4 2",
    "3 2 6",
    "3 6 8",
    "3 8 9",
    "4 9 5",
    "2 4 11",
    "6 2 10",
    "8 6 7",
    "9 8 1",
  ]);
  const n = detail + 1;
  const out = new Float32Array(faces.length * n * n * 9);
  let at = 0;
  for (const face of faces) {
    const [a, b, c] = face.split(" ").map((i) => v[+i]);
    const push = (i: number, j: number) => {
      const x = a[0] + ((b[0] - a[0]) * i + (c[0] - a[0]) * j) / n;
      const y = a[1] + ((b[1] - a[1]) * i + (c[1] - a[1]) * j) / n;
      const z = a[2] + ((b[2] - a[2]) * i + (c[2] - a[2]) * j) / n;
      const len = Math.sqrt(x * x + y * y + z * z);
      out[at++] = x / len;
      out[at++] = y / len;
      out[at++] = z / len;
    };
    for (let i = 0; i < n; i++)
      for (let j = 0; i + j < n; j++) {
        push(i, j);
        push(i + 1, j);
        push(i, j + 1);
        if (i + j < n - 1) {
          push(i + 1, j);
          push(i + 1, j + 1);
          push(i, j + 1);
        }
      }
  }
  return out;
}

// A breathing point-cloud sphere that leans toward the pointer.
// Pauses when off screen or in a background tab; renders one still frame for reduced motion.
export function HeroScene({ className = "" }: { className?: string }) {
  const mount = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let cleanup = () => {};
    let cancelled = false;
    let idle: number | undefined;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const load = () => {
      if (cancelled || !mount.current) return;
      cleanup();
      cleanup = start(mount.current, load);
    };
    const schedule = () => {
      timer = setTimeout(() => {
        if ("requestIdleCallback" in window) idle = window.requestIdleCallback(load);
        else load();
      }, 1500);
    };
    // Wait for page resources and an idle period before starting decorative WebGL.
    if (document.readyState === "complete") schedule();
    else window.addEventListener("load", schedule, { once: true });
    return () => {
      cancelled = true;
      window.removeEventListener("load", schedule);
      clearTimeout(timer);
      if (idle !== undefined) window.cancelIdleCallback(idle);
      cleanup();
    };
  }, []);

  return <div ref={mount} aria-hidden className={className} />;
}

function start(el: HTMLDivElement, restart: () => void) {
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const canvas = document.createElement("canvas");
  const gl = canvas.getContext("webgl", { antialias: false, powerPreference: "low-power" });
  const program = gl?.createProgram();
  if (!gl || !program) return () => {}; // no WebGL: the page still works, just without the scene
  for (const [type, source] of [
    [gl.VERTEX_SHADER, vertex],
    [gl.FRAGMENT_SHADER, fragment],
  ] as const) {
    const shader = gl.createShader(type)!;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return () => {};
  gl.useProgram(program);
  canvas.style.cssText = "display:block;width:100%;height:100%";
  el.appendChild(canvas);
  // The browser can drop the GPU context at any time, and only gives it back if the event is cancelled.
  canvas.addEventListener("webglcontextlost", (e) => e.preventDefault());
  canvas.addEventListener("webglcontextrestored", restart);

  const points = spherePoints(matchMedia("(max-width: 640px)").matches ? 24 : 48);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, points, gl.STATIC_DRAW);
  const normal = gl.getAttribLocation(program, "normal");
  gl.enableVertexAttribArray(normal);
  gl.vertexAttribPointer(normal, 3, gl.FLOAT, false, 0, 0);
  gl.enable(gl.BLEND);
  gl.blendFuncSeparate(gl.SRC_ALPHA, gl.ONE, gl.ONE, gl.ONE); // additive

  const uniform = (name: string) => gl.getUniformLocation(program, name);
  const [uTime, uMouse, uRotation, uAspect] = ["uTime", "uMouse", "uRotation", "uAspect"].map(uniform);
  const mouse = { x: 0, y: 0 };
  const target = { x: 0, y: 0 };
  const draw = (t: number, turn: number) => {
    gl.uniform1f(uTime, t);
    gl.uniform2f(uMouse, mouse.x, mouse.y);
    gl.uniform2f(uRotation, mouse.y * 0.2, turn);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.drawArrays(gl.POINTS, 0, points.length / 3);
  };

  const resize = () => {
    const ratio = Math.min(devicePixelRatio, 1.5);
    canvas.width = Math.floor(el.clientWidth * ratio);
    canvas.height = Math.floor(el.clientHeight * ratio);
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.uniform1f(uAspect, el.clientWidth / el.clientHeight);
    if (reduced) draw(2, 0); // one still frame, redrawn because resizing clears the canvas
  };
  resize();
  const ro = new ResizeObserver(resize);
  ro.observe(el);

  const onMove = (e: PointerEvent) => {
    target.x = (e.clientX / innerWidth) * 2 - 1;
    target.y = -(e.clientY / innerHeight) * 2 + 1;
  };
  window.addEventListener("pointermove", onMove);

  let visible = true;
  const io = new IntersectionObserver(([entry]) => (visible = entry.isIntersecting));
  io.observe(el);

  const t0 = performance.now();
  let raf = 0;
  const tick = () => {
    raf = requestAnimationFrame(tick);
    if (!visible || document.hidden) return;
    const t = (performance.now() - t0) / 1000;
    mouse.x += (target.x - mouse.x) * 0.05;
    mouse.y += (target.y - mouse.y) * 0.05;
    draw(t, t * 0.08 + mouse.x * 0.3);
  };
  if (!reduced) tick();

  return () => {
    cancelAnimationFrame(raf);
    ro.disconnect();
    io.disconnect();
    window.removeEventListener("pointermove", onMove);
    gl.getExtension("WEBGL_lose_context")?.loseContext();
    canvas.remove();
  };
}
