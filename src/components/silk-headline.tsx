"use client";

import { useEffect, useRef } from "react";

/*
 * SilkHeadline — the real <h1> text stays in the page (for SEO, screen readers and
 * selection). Once fonts are ready, a WebGL layer redraws the same words as a
 * texture and ripples them like silk in a breeze; the pointer sends gusts.
 * If WebGL is missing or the visitor prefers reduced motion, the plain text stays.
 */

type Line = { text: string; className?: string; delay?: string };

const VERT = `
attribute vec2 p;
varying vec2 vUv;
void main() { vUv = p * 0.5 + 0.5; vUv.y = 1.0 - vUv.y; gl_Position = vec4(p, 0.0, 1.0); }`;

const FRAG = `
precision highp float;
uniform sampler2D tex;
uniform vec2 res;      // CSS px
uniform float t;
uniform float amp;     // breeze strength (ramps in after hand-off)
uniform vec4 gust;     // x, y (px), strength, radius (px)
varying vec2 vUv;

float field(vec2 q) {
  float w = sin(q.x * 0.011 + t * 1.25 + sin(q.y * 0.018 + t * 0.6) * 1.4) * 0.55
          + sin(q.x * 0.023 - q.y * 0.012 + t * 1.8) * 0.28
          + sin(q.y * 0.031 + q.x * 0.004 - t * 1.05) * 0.17;
  vec2 d = q - gust.xy;
  float r2 = dot(d, d);
  float g = gust.z * exp(-r2 / (gust.w * gust.w)) * sin(sqrt(r2) * 0.045 - t * 7.0);
  return w * amp + g;
}

void main() {
  vec2 q = vUv * res;
  float e = 1.5;
  float h = field(q);
  vec2 grad = vec2(field(q + vec2(e, 0.0)) - field(q - vec2(e, 0.0)),
                   field(q + vec2(0.0, e)) - field(q - vec2(0.0, e))) / (2.0 * e);
  // Folds pull the cloth: shift the sample along the slope and lift with height.
  vec2 s = q + grad * 190.0 + vec2(0.0, h * 4.0);
  vec4 c = texture2D(tex, s / res);
  // Silk shading: soft diffuse from the fold normal plus a narrow satin sheen.
  vec3 n = normalize(vec3(-grad * 60.0, 1.0));
  vec3 L = normalize(vec3(-0.45, -0.6, 0.9));
  float diff = dot(n, L);
  float spec = pow(max(dot(reflect(-L, n), vec3(0.0, 0.0, 1.0)), 0.0), 22.0);
  vec3 sheen = vec3(1.0, 0.86, 0.45);
  vec3 col = c.rgb * (0.72 + 0.34 * diff) + sheen * spec * 0.55 * c.a;
  gl_FragColor = vec4(col, c.a);
}`;

const PAD = 28; // room around the text so ripples never clip

export function SilkHeadline({ lines, className = "" }: { lines: Line[]; className?: string }) {
  const h1 = useRef<HTMLHeadingElement>(null);
  const cvs = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const head = h1.current;
    const canvas = cvs.current;
    if (!head || !canvas) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const gl = canvas.getContext("webgl", { premultipliedAlpha: false, alpha: true, antialias: true });
    if (!gl) return;

    const compile = (type: number, src: string) => {
      const s = gl.createShader(type)!;
      gl.shaderSource(s, src);
      gl.compileShader(s);
      return s;
    };
    const prog = gl.createProgram()!;
    gl.attachShader(prog, compile(gl.VERTEX_SHADER, VERT));
    gl.attachShader(prog, compile(gl.FRAGMENT_SHADER, FRAG));
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;
    gl.useProgram(prog);
    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, "p");
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    const u = (n: string) => gl.getUniformLocation(prog, n);
    const uRes = u("res"), uT = u("t"), uAmp = u("amp"), uGust = u("gust");
    const texture = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, texture);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);

    const coarse = window.matchMedia("(pointer: coarse)").matches;
    const dpr = Math.min(window.devicePixelRatio || 1, coarse ? 1.5 : 2);
    let W = 0, H = 0, fsz = 80;

    // Paint the DOM words into an offscreen canvas at their exact on-screen positions.
    const paint = () => {
      // Read real colours: briefly un-hide the DOM text (same frame, no flicker).
      const wasOn = head.dataset.silk === "on";
      delete head.dataset.silk;
      const box = head.getBoundingClientRect();
      fsz = parseFloat(getComputedStyle(head).fontSize);
      W = box.width + PAD * 2;
      H = box.height + PAD * 2;
      canvas.width = Math.round(W * dpr);
      canvas.height = Math.round(H * dpr);
      canvas.style.width = `${W}px`;
      canvas.style.height = `${H}px`;
      const off = document.createElement("canvas");
      off.width = canvas.width;
      off.height = canvas.height;
      const ctx = off.getContext("2d")!;
      ctx.scale(dpr, dpr);
      head.querySelectorAll<HTMLElement>("[data-w]").forEach((el) => {
        const cs = getComputedStyle(el);
        const r = el.getBoundingClientRect();
        ctx.font = `${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`;
        if ("letterSpacing" in ctx) (ctx as CanvasRenderingContext2D & { letterSpacing: string }).letterSpacing = cs.letterSpacing;
        ctx.fillStyle = el.dataset.c || cs.color;
        const m = ctx.measureText("Hg");
        const asc = m.fontBoundingBoxAscent, desc = m.fontBoundingBoxDescent;
        const x = r.left - box.left + PAD;
        const y = r.top - box.top + PAD + (r.height - (asc + desc)) / 2 + asc;
        const word = cs.textTransform === "uppercase" ? el.textContent!.toUpperCase() : el.textContent!;
        ctx.fillText(word, x, y);
      });
      if (wasOn) head.dataset.silk = "on";
      gl.bindTexture(gl.TEXTURE_2D, texture);
      gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, off);
      gl.viewport(0, 0, canvas.width, canvas.height);
    };

    // Pointer gusts, measured against the canvas.
    const gust = { x: -9999, y: -9999, s: 0, tx: -9999, ty: -9999 };
    let lastX = 0, lastY = 0;
    const area = head.closest("section") ?? head;
    const onMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      const x = e.clientX - r.left, y = e.clientY - r.top;
      const speed = Math.hypot(x - lastX, y - lastY);
      lastX = x; lastY = y;
      gust.tx = x; gust.ty = y;
      if (gust.x < -999) { gust.x = x; gust.y = y; }
      gust.s = Math.min(1.1, gust.s + speed * 0.01);
    };
    const onDown = () => { gust.s = 1.8; };
    area.addEventListener("pointermove", onMove as EventListener, { passive: true });
    area.addEventListener("pointerdown", onDown);

    let raf = 0, visible = true, ready = false, start = 0;
    const io = new IntersectionObserver(([en]) => {
      visible = en.isIntersecting;
      if (visible && ready && !raf) raf = requestAnimationFrame(frame);
    });
    io.observe(head);

    function frame(now: number) {
      raf = 0;
      if (!visible) return;
      const t = (now - start) / 1000;
      // Hand-off: start perfectly still (matches the DOM text), then let the breeze in.
      const amp = Math.min(1, t / 1.6) ** 2;
      gust.x += (gust.tx - gust.x) * 0.12;
      gust.y += (gust.ty - gust.y) * 0.12;
      gust.s *= 0.96;
      gl!.clearColor(0, 0, 0, 0);
      gl!.clear(gl!.COLOR_BUFFER_BIT);
      gl!.uniform2f(uRes, W, H);
      gl!.uniform1f(uT, t);
      gl!.uniform1f(uAmp, amp);
      gl!.uniform4f(uGust, gust.x, gust.y, gust.s, fsz * 1.3);
      gl!.drawArrays(gl!.TRIANGLE_STRIP, 0, 4);
      raf = requestAnimationFrame(frame);
    }

    let resizeT = 0;
    const ro = new ResizeObserver(() => {
      if (!ready) return;
      clearTimeout(resizeT);
      resizeT = window.setTimeout(paint, 120);
    });
    ro.observe(head);

    // Wait for the web font and the entrance animation, then swap in the silk layer.
    let cancelled = false;
    const boot = window.setTimeout(async () => {
      await document.fonts.ready;
      if (cancelled) return;
      paint();
      ready = true;
      head.dataset.silk = "on";
      start = performance.now();
      raf = requestAnimationFrame(frame);
    }, 1100);

    return () => {
      cancelled = true;
      clearTimeout(boot);
      clearTimeout(resizeT);
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      area.removeEventListener("pointermove", onMove as EventListener);
      area.removeEventListener("pointerdown", onDown);
      delete head.dataset.silk;
    };
  }, []);

  return (
    <div className="relative">
      <h1 ref={h1} className={`silk-text ${className}`}>
        {lines.map((l) => (
          <span key={l.text} className={`rise block ${l.className ?? ""}`} style={l.delay ? { animationDelay: l.delay } : undefined}>
            {l.text.split(" ").map((w, i, a) => (
              <span key={i}>
                <span data-w>{w}</span>
                {i < a.length - 1 ? " " : ""}
              </span>
            ))}
          </span>
        ))}
      </h1>
      <canvas
        ref={cvs}
        aria-hidden
        className="silk-canvas pointer-events-none absolute"
        style={{ left: -PAD, top: -PAD }}
      />
    </div>
  );
}
