/**
 * Grainient — WebGL animated silky multi-stop gradient with film grain
 * Inspired by ReactBits <Grainient colors angle flow silk grainAmount />
 * Zero-dependency vanilla WebGL implementation for Educa+ Digital slides.
 */
(function (global) {
  "use strict";

  function hexToRgb01(hex) {
    const clean = String(hex || "#ffffff").replace("#", "").trim();
    const full =
      clean.length === 3
        ? clean
            .split("")
            .map((c) => c + c)
            .join("")
        : clean.padEnd(6, "f").slice(0, 6);
    const n = parseInt(full, 16);
    return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255];
  }

  const VERT_SRC = `
    attribute vec2 a_pos;
    varying vec2 v_uv;
    void main() {
      v_uv = a_pos * 0.5 + 0.5;
      gl_Position = vec4(a_pos, 0.0, 1.0);
    }
  `;

  const FRAG_SRC = `
    precision highp float;
    varying vec2 v_uv;

    uniform vec2 u_res;
    uniform float u_time;
    uniform float u_angle;
    uniform float u_flow;
    uniform float u_silk;
    uniform float u_grain;
    uniform float u_shift;
    uniform vec3 u_c0;
    uniform vec3 u_c1;
    uniform vec3 u_c2;
    uniform vec3 u_c3;
    uniform vec3 u_c4;

    // Simplex-like smooth 2D noise for silky domain warping
    vec2 hash2(vec2 p) {
      p = vec2(dot(p, vec2(127.1, 311.7)), dot(p, vec2(269.5, 183.3)));
      return -1.0 + 2.0 * fract(sin(p) * 43758.5453123);
    }

    float noise2d(vec2 p) {
      vec2 i = floor(p);
      vec2 f = fract(p);
      vec2 u = f * f * (3.0 - 2.0 * f);
      float a = dot(hash2(i + vec2(0.0, 0.0)), f - vec2(0.0, 0.0));
      float b = dot(hash2(i + vec2(1.0, 0.0)), f - vec2(1.0, 0.0));
      float c = dot(hash2(i + vec2(0.0, 1.0)), f - vec2(0.0, 1.0));
      float d = dot(hash2(i + vec2(1.0, 1.0)), f - vec2(1.0, 1.0));
      return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
    }

    float fbm(vec2 p) {
      float v = 0.0;
      float amp = 0.52;
      mat2 rot = mat2(0.80, -0.60, 0.60, 0.80);
      for (int i = 0; i < 3; i++) {
        v += amp * noise2d(p);
        p = rot * p * 1.92;
        amp *= 0.5;
      }
      return v;
    }

    vec3 palette5(float t) {
      t = clamp(t, 0.0, 1.0);
      float s = t * 4.0;
      if (s < 1.0) return mix(u_c0, u_c1, smoothstep(0.0, 1.0, s));
      if (s < 2.0) return mix(u_c1, u_c2, smoothstep(0.0, 1.0, s - 1.0));
      if (s < 3.0) return mix(u_c2, u_c3, smoothstep(0.0, 1.0, s - 2.0));
      return mix(u_c3, u_c4, smoothstep(0.0, 1.0, s - 3.0));
    }

    float grainHash(vec2 co) {
      return fract(sin(dot(co.xy, vec2(12.9898, 78.233))) * 43758.5453);
    }

    void main() {
      vec2 uv = v_uv;
      float aspect = u_res.x / max(u_res.y, 1.0);
      vec2 p = (uv - 0.5) * vec2(aspect, 1.0);

      // Rotate coordinates by angle (degrees)
      float rad = radians(u_angle);
      float ca = cos(rad);
      float sa = sin(rad);
      vec2 rp = mat2(ca, -sa, sa, ca) * p;

      float t = u_time * u_flow * 0.22;

      // Two-stage silky fluid domain warp
      vec2 q = vec2(
        fbm(rp * 1.35 + vec2(t * 0.7, -t * 0.45) + u_shift),
        fbm(rp * 1.35 + vec2(-t * 0.55, t * 0.65) + vec2(3.1, 1.7) - u_shift * 0.6)
      );

      vec2 r = vec2(
        fbm(rp * 1.85 + q * (1.6 + u_silk * 2.2) + vec2(t * 0.35, t * 0.25)),
        fbm(rp * 1.85 + q * (1.6 + u_silk * 2.2) + vec2(-t * 0.25, -t * 0.4))
      );

      // Silk ribbon fold
      float silkWave = sin(rp.x * 2.4 + rp.y * 1.6 + r.x * 3.2 + t) * 0.5 + 0.5;
      float baseGrad = clamp(rp.x * 0.55 + rp.y * 0.35 + 0.52, 0.0, 1.0);
      float mixField = clamp(
        baseGrad + (q.x * 0.28 + r.y * 0.24) * (0.65 + u_silk) + (silkWave - 0.5) * u_silk * 0.42,
        0.0,
        1.0
      );

      vec3 col = palette5(mixField);

      // Subtle silky specular highlight
      float sheen = smoothstep(0.55, 0.98, silkWave) * u_silk * 0.14;
      col = mix(col, vec3(1.0), sheen);

      // Fine organic film grain (gentle on light backgrounds)
      float g = (grainHash(gl_FragCoord.xy + fract(u_time * 0.13) * 100.0) - 0.5) * u_grain * 0.75;
      col = clamp(col + vec3(g), 0.0, 1.0);

      gl_FragColor = vec4(col, 1.0);
    }
  `;

  function compileShader(gl, type, src) {
    const sh = gl.createShader(type);
    gl.shaderSource(sh, src);
    gl.compileShader(sh);
    if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
      console.warn("Grainient shader error:", gl.getShaderInfoLog(sh));
      gl.deleteShader(sh);
      return null;
    }
    return sh;
  }

  function createGrainient(container, options) {
    const opts = Object.assign(
      {
        colors: ["#ffffff", "#eef6ff", "#bfdbfe", "#60a5fa", "#6ee7b7"],
        angle: 55,
        flow: 0.8,
        silk: 0.35,
        grainAmount: 0.08
      },
      options || {}
    );

    const canvas = document.createElement("canvas");
    canvas.className = "grainient-canvas";
    canvas.setAttribute("aria-hidden", "true");
    container.innerHTML = "";
    container.appendChild(canvas);

    const gl =
      canvas.getContext("webgl", { alpha: false, antialias: false, powerPreference: "low-power" }) ||
      canvas.getContext("experimental-webgl", { alpha: false });

    if (!gl) {
      // Graceful CSS fallback if WebGL is unavailable
      container.style.background = `linear-gradient(${opts.angle}deg, ${opts.colors.join(", ")})`;
      return { setSlide: function () {} };
    }

    const vs = compileShader(gl, gl.VERTEX_SHADER, VERT_SRC);
    const fs = compileShader(gl, gl.FRAGMENT_SHADER, FRAG_SRC);
    if (!vs || !fs) return { setSlide: function () {} };

    const prog = gl.createProgram();
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
      console.warn("Grainient program link error:", gl.getProgramInfoLog(prog));
      return { setSlide: function () {} };
    }
    gl.useProgram(prog);

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW
    );

    const aPos = gl.getAttribLocation(prog, "a_pos");
    gl.enableVertexAttribArray(aPos);
    gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

    const loc = {
      res: gl.getUniformLocation(prog, "u_res"),
      time: gl.getUniformLocation(prog, "u_time"),
      angle: gl.getUniformLocation(prog, "u_angle"),
      flow: gl.getUniformLocation(prog, "u_flow"),
      silk: gl.getUniformLocation(prog, "u_silk"),
      grain: gl.getUniformLocation(prog, "u_grain"),
      shift: gl.getUniformLocation(prog, "u_shift"),
      c0: gl.getUniformLocation(prog, "u_c0"),
      c1: gl.getUniformLocation(prog, "u_c1"),
      c2: gl.getUniformLocation(prog, "u_c2"),
      c3: gl.getUniformLocation(prog, "u_c3"),
      c4: gl.getUniformLocation(prog, "u_c4")
    };

    const rgb = opts.colors.slice(0, 5).map(hexToRgb01);
    while (rgb.length < 5) rgb.push(rgb[rgb.length - 1] || [1, 1, 1]);

    gl.uniform3fv(loc.c0, rgb[0]);
    gl.uniform3fv(loc.c1, rgb[1]);
    gl.uniform3fv(loc.c2, rgb[2]);
    gl.uniform3fv(loc.c3, rgb[3]);
    gl.uniform3fv(loc.c4, rgb[4]);
    gl.uniform1f(loc.flow, opts.flow);
    gl.uniform1f(loc.silk, opts.silk);
    gl.uniform1f(loc.grain, opts.grainAmount);

    let currentAngle = opts.angle;
    let targetAngle = opts.angle;
    let currentShift = 0.0;
    let targetShift = 0.0;
    let rafId = 0;
    let startTime = performance.now();
    let lastTime = startTime;
    const reducedMotion =
      global.matchMedia && global.matchMedia("(prefers-reduced-motion: reduce)").matches;

    function resize() {
      // Render silky gradient at full native resolution (up to 1.5x HiDPI) with zero pixelation
      const scale = Math.min(global.devicePixelRatio || 1, 1.5);
      const w = Math.max(1, Math.floor(container.clientWidth * scale));
      const h = Math.max(1, Math.floor(container.clientHeight * scale));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
        gl.viewport(0, 0, w, h);
        gl.uniform2f(loc.res, w, h);
      }
    }

    function render(now) {
      resize();
      const dt = Math.min((now - lastTime) * 0.001, 0.05);
      lastTime = now;
      const elapsed = reducedMotion ? 0.0 : (now - startTime) * 0.001;
      const smooth = 1.0 - Math.exp(-dt * 5.5);
      currentAngle += (targetAngle - currentAngle) * smooth;
      currentShift += (targetShift - currentShift) * smooth;

      gl.uniform1f(loc.time, elapsed);
      gl.uniform1f(loc.angle, currentAngle);
      gl.uniform1f(loc.shift, currentShift);
      gl.drawArrays(gl.TRIANGLES, 0, 6);

      if (!reducedMotion && !document.hidden) {
        rafId = requestAnimationFrame(render);
      }
    }

    function start() {
      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(render);
    }

    global.addEventListener("resize", resize, { passive: true });
    document.addEventListener("visibilitychange", function () {
      if (!document.hidden && !reducedMotion) start();
    });

    start();

    return {
      setSlide: function (indexh) {
        const idx = Number.isFinite(indexh) ? indexh : 0;
        targetAngle = opts.angle + ((idx % 6) - 2.5) * 14;
        targetShift = idx * 0.42;
        if (reducedMotion) {
          currentAngle = targetAngle;
          currentShift = targetShift;
          render(performance.now());
        }
      }
    };
  }

  global.createGrainient = createGrainient;
})(window);
