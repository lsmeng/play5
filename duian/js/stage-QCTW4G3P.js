import {
  DOOR,
  DRUM,
  FH,
  GAP2,
  HB,
  HOIST,
  MARK,
  RAIL,
  RICK,
  SACKPILE,
  STEPS,
  WINDOWS,
  helmP
} from "./chunk-M25SEVS7.js";
import {
  meshGeo,
  weld
} from "./chunk-2EVZ6H6L.js";
import "./chunk-XZBPZMTQ.js";
import {
  AdditiveBlending,
  BoxGeometry,
  BufferAttribute,
  BufferGeometry,
  CanvasTexture,
  CatmullRomCurve3,
  CircleGeometry,
  Color,
  DoubleSide,
  DynamicDrawUsage,
  Euler,
  Float32BufferAttribute,
  Fn,
  Group,
  IcosahedronGeometry,
  InstancedMesh,
  InterleavedBuffer,
  InterleavedBufferAttribute,
  Matrix4,
  Mesh,
  MeshBasicNodeMaterial,
  MeshPhysicalNodeMaterial,
  MeshStandardNodeMaterial,
  PlaneGeometry,
  Quaternion,
  SRGBColorSpace,
  Shape,
  ShapeGeometry,
  SphereGeometry,
  TextureLoader,
  TorusGeometry,
  TubeGeometry,
  Vector2,
  Vector3,
  mix,
  smoothstep,
  uniform,
  uv$1,
  vec3,
  vec4
} from "./chunk-AUOKWQ6C.js";
import "./chunk-PZ5AY32C.js";

// src/world/rel/gen/mesh.js
var LAYERS = ["board", "render", "broken", "floor", "greybrick", "redbrick", "plaster", "plank", "char", "burlap", "slab", "dirt", "rubble", "rust", "paint", "tile", "ashlar", "stucco", "timber", "rope", "beans", "printed"];
var LAY = Object.fromEntries(LAYERS.map((l, i) => [l, i]));
var rng = (s) => {
  let a = s >>> 0;
  const r = () => {
    a = a + 1831565813 | 0;
    let t = Math.imul(a ^ a >>> 15, 1 | a);
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  };
  r.r = (x, y) => x + (y - x) * r();
  r.n = () => Math.sqrt(-2 * Math.log(1 - r() + 1e-9)) * Math.cos(6.28318 * r());
  r.pick = (l) => l[Math.floor(r() * l.length)];
  return r;
};
var hash = (x, y = 0, z = 0) => {
  let h = Math.imul(Math.floor(x) ^ 2654435769, 374761393) ^ Math.imul(Math.floor(y) + 77, 668265263) ^ Math.imul(Math.floor(z) - 31, 2147483629);
  h = Math.imul(h ^ h >>> 13, 1274126177);
  return ((h ^ h >>> 16) >>> 0) / 4294967296;
};
var vnoise = (x, y, z = 0) => {
  const X2 = Math.floor(x), Y = Math.floor(y), Z = Math.floor(z), f = x - X2, g = y - Y, h = z - Z, u = f * f * (3 - 2 * f), v = g * g * (3 - 2 * g), w = h * h * (3 - 2 * h), l = (a, b, t) => a + (b - a) * t;
  const p = (k) => l(l(hash(X2, Y, Z + k), hash(X2 + 1, Y, Z + k), u), l(hash(X2, Y + 1, Z + k), hash(X2 + 1, Y + 1, Z + k), u), v);
  return l(p(0), p(1), w);
};
var fbm = (x, y, z = 0, o = 4) => {
  let a = 0, k = 0.5, t = 0;
  for (let i = 0; i < o; i++) {
    a += k * vnoise(x, y, z + i * 17.3);
    t += k;
    k *= 0.5;
    x *= 2.03;
    y *= 2.03;
    z *= 2.03;
  }
  return a / t;
};
var Buf = class {
  constructor(T, n) {
    this.a = new T(4096 * n);
    this.n = 0;
    this.T = T;
  }
  push(...v) {
    if (this.n + v.length > this.a.length) {
      const b = new this.T(this.a.length * 2);
      b.set(this.a);
      this.a = b;
    }
    for (const x of v) this.a[this.n++] = x;
  }
  done() {
    return this.a.slice(0, this.n);
  }
};
var c8 = (v) => Math.max(0, Math.min(255, Math.round(v * 255)));
var s8 = (v) => Math.max(-127, Math.min(127, Math.round(v * 127)));
var Mesh2 = class {
  constructor() {
    this.pos = new Buf(Float32Array, 3);
    this.nor = new Buf(Int8Array, 4);
    this.uv = new Buf(Float32Array, 2);
    this.a0 = new Buf(Uint8Array, 4);
    this.a1 = new Buf(Uint8Array, 4);
    this.tint = new Buf(Uint8Array, 4);
    this.lm = new Buf(Float32Array, 2);
    this.idx = new Buf(Uint32Array, 1);
    this.nv = 0;
    this.m = {};
    this.mat({ a: "board" });
    this.T = null;
    this.charts = [];
    this.useLM = false;
  }
  // 当前材质:a/b 层名,blend 混层,wet 湿,grime 脏,dust 落灰,rnd,em 自发光,tint 颜色(.5=不变)
  mat(o) {
    const p = { blend: 0, wet: 0, grime: 0.35, dust: 0, rnd: 0, em: 0, tint: [0.5, 0.5, 0.5], ao: 1, ...o };
    p.a = typeof p.a === "string" ? LAY[p.a] : p.a;
    p.b = p.b == null ? p.a : typeof p.b === "string" ? LAY[p.b] : p.b;
    this.m = p;
    return this;
  }
  v(x, y, z, nx, ny, nz, u, w, ao = 1, o = null) {
    const T = this.T;
    if (T) {
      const X2 = T[0] * x + T[4] * y + T[8] * z + T[12], Y = T[1] * x + T[5] * y + T[9] * z + T[13], Z = T[2] * x + T[6] * y + T[10] * z + T[14], a = T[0] * nx + T[4] * ny + T[8] * nz, b = T[1] * nx + T[5] * ny + T[9] * nz, c = T[2] * nx + T[6] * ny + T[10] * nz;
      x = X2;
      y = Y;
      z = Z;
      nx = a;
      ny = b;
      nz = c;
    }
    const l = Math.hypot(nx, ny, nz) || 1, m = this.m;
    this.pos.push(x, y, z);
    this.nor.push(s8(nx / l), s8(ny / l), s8(nz / l), 0);
    this.uv.push(u, w);
    this.a0.push(m.a, m.b, c8(o?.blend ?? m.blend), c8(o?.wet ?? m.wet));
    this.a1.push(c8(o?.grime ?? m.grime), c8(o?.dust ?? m.dust), c8(m.rnd), c8(o?.em ?? m.em));
    const t = o?.tint || m.tint;
    this.tint.push(c8(t[0]), c8(t[1]), c8(t[2]), c8(ao * m.ao));
    this.lm.push(0, 0);
    return this.nv++;
  }
  tri(a, b, c) {
    this.idx.push(a, b, c);
  }
  quad(a, b, c, d) {
    this.idx.push(a, b, c, a, c, d);
  }
  // 平面片:O 起点,U、V 两条边(向量),法线 = U×V;nu×nv 格;f(s,t,p)→{d 沿法线位移,ao,blend,wet,grime}
  patch(O, Uv, Vv, nu = 1, nv = 1, f = null, uvo = null) {
    const lu = Math.hypot(...Uv), lv = Math.hypot(...Vv);
    if (lu < 1e-4 || lv < 1e-4) return;
    const n = [Uv[1] * Vv[2] - Uv[2] * Vv[1], Uv[2] * Vv[0] - Uv[0] * Vv[2], Uv[0] * Vv[1] - Uv[1] * Vv[0]], l = Math.hypot(...n);
    n.forEach((_, i) => n[i] /= l);
    const base = this.nv, fu = uvo || worldUV(n);
    for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) {
      const s = i / nu, t = j / nv;
      let p = [O[0] + Uv[0] * s + Vv[0] * t, O[1] + Uv[1] * s + Vv[1] * t, O[2] + Uv[2] * s + Vv[2] * t];
      const e = f ? f(s, t, p) : null, q = fu(p, s, t);
      if (e?.d) p = [p[0] + n[0] * e.d, p[1] + n[1] * e.d, p[2] + n[2] * e.d];
      this.v(p[0], p[1], p[2], ...e?.n || n, q[0], q[1], e?.ao ?? 1, e);
    }
    const w = nu + 1;
    for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) {
      const a = base + j * w + i;
      this.quad(a, a + 1, a + w + 1, a + w);
    }
    return base;
  }
  // 同 patch,但 s、t 的分格自己给(0..1 递增数组);tilt:{l,r,b,t} 边缘法线往外倒,看着像磨圆的角
  grid(O, Uv, Vv, S2, T, f = null, tilt = null, uvo = null) {
    const lu = Math.hypot(...Uv), lv = Math.hypot(...Vv);
    if (lu < 1e-4 || lv < 1e-4) return;
    const n = cross(Uv, Vv), l = Math.hypot(...n);
    n.forEach((_, i) => n[i] /= l);
    const eu = Uv.map((v) => v / lu), ev = Vv.map((v) => v / lv), base = this.nv, fu = uvo || worldUV(n), w = S2.length;
    for (let j = 0; j < T.length; j++) for (let i = 0; i < w; i++) {
      const s = S2[i], t = T[j];
      let p = [0, 1, 2].map((k) => O[k] + Uv[k] * s + Vv[k] * t), N = n;
      if (tilt) {
        const a = (i === 0 && tilt.l ? -1 : 0) + (i === w - 1 && tilt.r ? 1 : 0), b = (j === 0 && tilt.b ? -1 : 0) + (j === T.length - 1 && tilt.t ? 1 : 0);
        if (a || b) N = [0, 1, 2].map((k) => n[k] + eu[k] * a + ev[k] * b);
      }
      const e = f ? f(s, t, p) : null, q = fu(p, s, t);
      if (e?.d) p = p.map((v, k) => v + n[k] * e.d);
      this.v(...p, ...e?.n || N, q[0], q[1], e?.ao ?? 1, e);
    }
    for (let j = 0; j < T.length - 1; j++) for (let i = 0; i < w - 1; i++) {
      const a = base + j * w + i;
      this.quad(a, a + 1, a + w + 1, a + w);
    }
  }
  // 倒角盒子。skip:不画的面 'x-','x+','y-','y+','z-','z+'
  box(a, b, { bev = 0.012, skip = "", ao = null, seg = 0, uvo = null } = {}) {
    const d = [b[0] - a[0], b[1] - a[1], b[2] - a[2]];
    bev = Math.min(bev, d[0] * 0.45, d[1] * 0.45, d[2] * 0.45);
    if (bev < 45e-4) bev = 0;
    const [x0, y0, z0] = a, [x1, y1, z1] = b, e = bev, N = (l) => seg ? Math.max(1, Math.ceil(l / seg)) : 1, S2 = new Set(skip.split(" "));
    const face3 = (k, O, Uv, Vv) => {
      if (!S2.has(k)) this.patch(O, Uv, Vv, N(Math.hypot(...Uv)), N(Math.hypot(...Vv)), ao ? (s, t, p) => ({ ao: ao(p, k) }) : null, uvo);
    };
    face3("x+", [x1, y0 + e, z1 - e], [0, 0, -(d[2] - 2 * e)], [0, d[1] - 2 * e, 0]);
    face3("x-", [x0, y0 + e, z0 + e], [0, 0, d[2] - 2 * e], [0, d[1] - 2 * e, 0]);
    face3("z+", [x0 + e, y0 + e, z1], [d[0] - 2 * e, 0, 0], [0, d[1] - 2 * e, 0]);
    face3("z-", [x1 - e, y0 + e, z0], [-(d[0] - 2 * e), 0, 0], [0, d[1] - 2 * e, 0]);
    face3("y+", [x0 + e, y1, z1 - e], [d[0] - 2 * e, 0, 0], [0, 0, -(d[2] - 2 * e)]);
    face3("y-", [x0 + e, y0, z0 + e], [d[0] - 2 * e, 0, 0], [0, 0, d[2] - 2 * e]);
    if (e <= 0) return;
    const has = (p, q) => !S2.has(p) && !S2.has(q);
    const E = (k1, k2, p, q, r, s, n) => {
      if (!has(k1, k2)) return;
      const u = worldUV(n), o = [p, q, r, s].map((c) => {
        const w = u(c);
        return this.v(...c, ...n, w[0], w[1], 1);
      });
      this.quad(...o);
    };
    for (const sx of [0, 1]) for (const sz of [0, 1]) {
      const X2 = sx ? x1 : x0, Z = sz ? z1 : z0, ix = sx ? -e : e, iz = sz ? -e : e;
      const p = [X2, y0 + e, Z + iz], q = [X2 + ix, y0 + e, Z], r = [X2 + ix, y1 - e, Z], s = [X2, y1 - e, Z + iz], n = [sx ? 1 : -1, 0, sz ? 1 : -1];
      sx === sz ? E(sx ? "x+" : "x-", sz ? "z+" : "z-", q, p, s, r, n) : E(sx ? "x+" : "x-", sz ? "z+" : "z-", p, q, r, s, n);
    }
    for (const sy of [0, 1]) for (const sz of [0, 1]) {
      const Y = sy ? y1 : y0, Z = sz ? z1 : z0, iy = sy ? -e : e, iz = sz ? -e : e;
      const p = [x0 + e, Y + iy, Z], q = [x1 - e, Y + iy, Z], r = [x1 - e, Y, Z + iz], s = [x0 + e, Y, Z + iz], n = [0, sy ? 1 : -1, sz ? 1 : -1];
      sy === sz ? E(sy ? "y+" : "y-", sz ? "z+" : "z-", p, q, r, s, n) : E(sy ? "y+" : "y-", sz ? "z+" : "z-", s, r, q, p, n);
    }
    for (const sx of [0, 1]) for (const sy of [0, 1]) {
      const X2 = sx ? x1 : x0, Y = sy ? y1 : y0, ix = sx ? -e : e, iy = sy ? -e : e;
      const p = [X2, Y + iy, z0 + e], q = [X2, Y + iy, z1 - e], r = [X2 + ix, Y, z1 - e], s = [X2 + ix, Y, z0 + e], n = [sx ? 1 : -1, sy ? 1 : -1, 0];
      sx === sy ? E(sx ? "x+" : "x-", sy ? "y+" : "y-", s, r, q, p, n) : E(sx ? "x+" : "x-", sy ? "y+" : "y-", p, q, r, s, n);
    }
    for (const sx of [0, 1]) for (const sy of [0, 1]) for (const sz of [0, 1]) {
      if (!has(sx ? "x+" : "x-", sy ? "y+" : "y-") || S2.has(sz ? "z+" : "z-")) continue;
      const X2 = sx ? x1 : x0, Y = sy ? y1 : y0, Z = sz ? z1 : z0, ix = sx ? -e : e, iy = sy ? -e : e, iz = sz ? -e : e, n = [sx ? 1 : -1, sy ? 1 : -1, sz ? 1 : -1], c = [[X2, Y + iy, Z + iz], [X2 + ix, Y, Z + iz], [X2 + ix, Y + iy, Z]].map((p) => this.v(...p, ...n, p[0] + p[2], p[1], 1));
      sx ^ sy ^ sz ? this.tri(c[0], c[1], c[2]) : this.tri(c[0], c[2], c[1]);
    }
  }
  // 沿折线的管子;r 可为函数(s 0..1);uv:u 沿长度,v 绕一圈(米)
  tube(P, r, k = 8, { cap: cap2 = true, ao = 1 } = {}) {
    const n = P.length, R = typeof r === "function" ? r : () => r, base = this.nv;
    let L = 0, up = null;
    for (let i = 0; i < n; i++) {
      const a = P[Math.max(0, i - 1)], b = P[Math.min(n - 1, i + 1)];
      let t = [b[0] - a[0], b[1] - a[1], b[2] - a[2]];
      const l = Math.hypot(...t) || 1;
      t = t.map((v) => v / l);
      if (!up) up = Math.abs(t[1]) < 0.9 ? [0, 1, 0] : [1, 0, 0];
      let s = cross(t, up);
      const sl = Math.hypot(...s) || 1;
      s = s.map((v) => v / sl);
      const w = cross(s, t);
      up = w;
      if (i) L += Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1], P[i][2] - P[i - 1][2]);
      const q = R(i / (n - 1));
      for (let j = 0; j <= k; j++) {
        const A = j / k * 6.28318, c = Math.cos(A), d = Math.sin(A), nn = [s[0] * c + w[0] * d, s[1] * c + w[1] * d, s[2] * c + w[2] * d];
        this.v(P[i][0] + nn[0] * q, P[i][1] + nn[1] * q, P[i][2] + nn[2] * q, ...nn, L, j / k * 6.28318 * q, ao);
      }
    }
    for (let i = 0; i < n - 1; i++) for (let j = 0; j < k; j++) {
      const a = base + i * (k + 1) + j;
      this.quad(a, a + k + 1, a + k + 2, a + 1);
    }
    if (cap2) for (const e of [0, 1]) {
      const i = e ? n - 1 : 0, o = P[i], p = P[e ? n - 2 : 1], t = [o[0] - p[0], o[1] - p[1], o[2] - p[2]], c = this.v(...o, ...t, 0, 0, ao), ring3 = [];
      for (let j = 0; j < k; j++) {
        const q = (base + i * (k + 1) + j) * 3;
        ring3.push(this.raw(q, t, j / k));
      }
      for (let j = 0; j < k; j++) e ? this.tri(c, ring3[(j + 1) % k], ring3[j]) : this.tri(c, ring3[j], ring3[(j + 1) % k]);
    }
  }
  raw(q, n, s) {
    const T = this.T;
    this.T = null;
    const a = this.pos.a, r = this.v(a[q], a[q + 1], a[q + 2], ...T ? rot(T, n) : n, Math.cos(s * 6.283) * 0.05, Math.sin(s * 6.283) * 0.05, 1);
    this.T = T;
    return r;
  }
  // 旋转体:轮廓 [[r,y],…] 从下到上,绕 y;k 边;平滑法线
  lathe(C, k = 16, { x = 0, y = 0, z = 0, hard = false, ph = 0 } = {}) {
    for (let i = 0; i < C.length - 1; i++) {
      const [r0, y0] = C[i], [r1, y1] = C[i + 1], dy = y1 - y0, dr = r1 - r0, l = Math.hypot(dy, dr) || 1, b = this.nv;
      for (let e = 0; e < 2; e++) for (let j = 0; j <= k; j++) {
        const A = ph + j / k * 6.28318, c = Math.cos(A), s = Math.sin(A), r = e ? r1 : r0;
        let nr = dy / l, ny = -dr / l;
        this.v(x + c * r, y + (e ? y1 : y0), z + s * r, c * nr, ny, s * nr, j / k * 6.28318 * Math.max(r0, r1), e ? y1 : y0, 1);
      }
      for (let j = 0; j < k; j++) this.quad(b + j, b + k + 1 + j, b + k + 2 + j, b + j + 1);
    }
  }
  xf(T, f) {
    const o = this.T;
    this.T = o ? mul(o, T) : T;
    f();
    this.T = o;
    return this;
  }
  add(g, T = null, o = {}) {
    const b = this.nv, n = g.pos.length / 3;
    for (let i = 0; i < n; i++) {
      let x = g.pos[i * 3], y = g.pos[i * 3 + 1], z = g.pos[i * 3 + 2], a = g.nor[i * 4], c = g.nor[i * 4 + 1], d = g.nor[i * 4 + 2];
      if (T) {
        [x, y, z] = [T[0] * x + T[4] * y + T[8] * z + T[12], T[1] * x + T[5] * y + T[9] * z + T[13], T[2] * x + T[6] * y + T[10] * z + T[14]];
        [a, c, d] = [T[0] * a + T[4] * c + T[8] * d, T[1] * a + T[5] * c + T[9] * d, T[2] * a + T[6] * c + T[10] * d];
        const l = Math.hypot(a, c, d) / 127 || 1;
        a /= l;
        c /= l;
        d /= l;
      }
      this.pos.push(x, y, z);
      this.nor.push(a, c, d, 0);
      this.uv.push(g.uv[i * 2], g.uv[i * 2 + 1]);
      this.a0.push(g.a0[i * 4], g.a0[i * 4 + 1], g.a0[i * 4 + 2], g.a0[i * 4 + 3]);
      this.a1.push(g.a1[i * 4], g.a1[i * 4 + 1], g.a1[i * 4 + 2], g.a1[i * 4 + 3]);
      const t = o.tint || [1, 1, 1];
      this.tint.push(g.tint[i * 4] * t[0], g.tint[i * 4 + 1] * t[1], g.tint[i * 4 + 2] * t[2], g.tint[i * 4 + 3]);
      this.lm.push(0, 0);
    }
    for (let i = 0; i < g.idx.length; i++) this.idx.push(g.idx[i] + b);
    this.nv += n;
  }
  finish() {
    return { pos: this.pos.done(), nor: this.nor.done(), uv: this.uv.done(), a0: this.a0.done(), a1: this.a1.done(), tint: this.tint.done(), idx: this.idx.done() };
  }
  get tris() {
    return this.idx.n / 3;
  }
};
var cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
var rot = (T, n) => [T[0] * n[0] + T[4] * n[1] + T[8] * n[2], T[1] * n[0] + T[5] * n[1] + T[9] * n[2], T[2] * n[0] + T[6] * n[1] + T[10] * n[2]];
var worldUV = (n) => {
  const a = Math.abs(n[0]), b = Math.abs(n[1]), c = Math.abs(n[2]);
  return b > 0.7 ? (p) => [p[0], -p[2]] : a > c ? (p) => [p[2] * (n[0] > 0 ? -1 : 1), p[1]] : (p) => [p[0] * (n[2] > 0 ? 1 : -1), p[1]];
};
var mul = (a, b) => {
  const o = new Array(16);
  for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) {
    let s = 0;
    for (let k = 0; k < 4; k++) s += a[k * 4 + j] * b[i * 4 + k];
    o[i * 4 + j] = s;
  }
  return o;
};
var TRS = (x, y, z, ry = 0, rx = 0, rz = 0, sx = 1, sy = sx, sz = sx) => {
  const a = Math.cos(ry), b = Math.sin(ry), c = Math.cos(rx), d = Math.sin(rx), e = Math.cos(rz), f = Math.sin(rz);
  const R = [a * e + b * d * f, c * f, -b * e + a * d * f, -a * f + b * d * e, c * e, b * f + a * d * e, b * c, -d, a * c];
  return [R[0] * sx, R[1] * sx, R[2] * sx, 0, R[3] * sy, R[4] * sy, R[5] * sy, 0, R[6] * sz, R[7] * sz, R[8] * sz, 0, x, y, z, 1];
};

// src/world/rel/gen/sack.js
var SACK = { L: 0.86, W: 0.5, H: 0.235 };
function sackMesh(seed = 1, nu = 40, nv = 28, o = {}) {
  const r = rng(seed * 7919 + 11), M = new Mesh2(), { W, H } = { ...SACK, ...o }, L = o.L || SACK.L, tied = o.tied ?? seed % 4 === 0, kl = r.r(0.95, 1.05), kw = r.r(0.94, 1.05), kh = r.r(0.93, 1.1), pl = Math.round(r.r(8, 12)), ph = r() * 6.28, twist = r.r(-0.22, 0.22), bow = r.r(-0.05, 0.05), lean = r.r(-0.1, 0.1), hf = Math.min(1, nu / 22), fat = r.r(-0.12, 0.12), ink = o.ink ?? (seed % 4 === 2 ? 0 : r.r(0.75, 1)), kind = (o.print ?? seed) % 4;
  const P = (s, a) => {
    const x = (s - 0.5) * 2, ax = Math.abs(x), sg = x < 0 ? -1 : 1, c = Math.cos(a), d = Math.sin(a), nk = tied && x > 0;
    let w2 = 0.94 + 0.04 * Math.pow(ax, 5), h = Math.max(0.27, Math.pow(Math.max(0, 1 - Math.pow(ax, 7)), 0.46));
    let n = 3 - 0.5 * ax * ax;
    if (nk) {
      w2 = Math.pow(Math.max(0, 1 - Math.pow(ax, 4.6)), 0.5);
      h = Math.pow(Math.max(0, 1 - Math.pow(ax, 3.4)), 0.55);
      n = 2.5;
      const q = Math.max(0, (s - 0.84) / 0.16), k2 = q * q * (3 - 2 * q);
      w2 = w2 * (1 - k2) + 0.13 * k2;
      h = h * (1 - k2) + 0.3 * k2;
      if (s > 0.955) {
        const t = (s - 0.955) / 0.045;
        w2 = 0.11 + 0.24 * t;
        h = 0.24 + 0.38 * t;
      }
    }
    w2 *= 1 + fat * x * 0.6;
    h *= 1 - fat * x * 0.7;
    const k = Math.pow(Math.pow(Math.abs(c), n) + Math.pow(Math.abs(d), n), -1 / n);
    let z = c * k * w2 * W * 0.5 * kw, y = d * k * h * H * 0.5 * kh;
    y *= d < 0 ? 0.86 : 1.08;
    const e1 = Math.exp(-Math.pow((1 - ax) / 0.13, 2)), e2 = Math.exp(-Math.pow((1 - ax) / 0.3, 2)), pleat = nk ? Math.cos(pl * a + ph) * 0.1 * Math.max(0, (s - 0.8) / 0.2) : Math.cos(pl * a + ph + x * 2) * 0.035 * e1 + Math.cos((pl + 5) * a - ph) * 0.03 * e2 * hf, lump = (fbm(s * 3.6 + seed * 3, c * 1.2 + 5, d * 1.2 + seed, 3) - 0.5) * 0.2 + (fbm(s * 10 + seed, c * 3.1, d * 3.1 + seed, 2) - 0.5) * 0.07, m = 1 + pleat + lump;
    z *= m;
    y *= m;
    y -= (d < 0 ? 1 : 0.45) * (1 - x * x) * H * 0.075;
    let X2 = x * L * 0.5 * kl;
    if (!nk) X2 += sg * L * 0.5 * (-0.075 * Math.pow(ax, 6) * (1 - Math.pow(Math.abs(c), 2.4)) + 0.05 * Math.pow(ax, 16) * Math.pow(Math.abs(c), 8));
    X2 += bow * z * (1 - x * x) * 0.6 + lean * y;
    return [X2, y + H * 0.45 + twist * x * z * 0.13 + (ax > 0.86 && !nk ? -(ax - 0.86) * H * 0.35 : 0), z + bow * x * x * W * 0.7];
  };
  const S2 = (t) => 5e-4 + 0.999 * (0.45 * t + 0.55 * (0.5 - 0.5 * Math.cos(Math.PI * t))), ov = kind;
  M.mat({ a: "burlap", b: "printed", blend: ink, grime: 0.5, dust: 0.18, tint: [0.5, 0.5, 0.5] });
  const e = 1e-3, w = nv + 1;
  for (let i = 0; i <= nu; i++) {
    const s = S2(i / nu);
    for (let j = 0; j <= nv; j++) {
      const a = -j / nv * 6.283185, p = P(s, a), q = P(Math.min(0.9999, s + e), a), q0 = P(Math.max(1e-4, s - e), a), t = P(s, a - e * 3), t0 = P(s, a + e * 3), u = [q[0] - q0[0], q[1] - q0[1], q[2] - q0[2]], v = [t[0] - t0[0], t[1] - t0[1], t[2] - t0[2]];
      let n = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]];
      const l = Math.hypot(...n) || 1;
      n = n.map((k) => k / l);
      const cy = p[1] - H * 0.43;
      if (n[1] * cy + n[2] * p[2] < -1e-4 && Math.abs(s - 0.5) < 0.4) n = n.map((k) => -k);
      M.v(...p, ...n, s * SACK.L + ov, j / nv * (2 * W + 2 * H) * 0.92, 0.5 + 0.5 * Math.min(1, Math.max(0, p[1] / (H * 0.6))));
    }
  }
  for (let i = 0; i < nu; i++) for (let j = 0; j < nv; j++) {
    const a = i * w + j;
    M.quad(a, a + 1, a + w + 1, a + w);
  }
  {
    const n = (nu + 1) * w, F = new Float32Array(n * 3), P0 = M.pos.a, I = M.idx.a;
    for (let t = 0; t < nu * nv * 6; t += 3) {
      const a = I[t], b = I[t + 1], c = I[t + 2], u = [0, 1, 2].map((k) => P0[b * 3 + k] - P0[a * 3 + k]), v = [0, 1, 2].map((k) => P0[c * 3 + k] - P0[a * 3 + k]), q = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]];
      for (const i of [a, b, c]) for (let k = 0; k < 3; k++) F[i * 3 + k] += q[k];
    }
    for (let i = 0; i <= nu; i++) for (let k = 0; k < 3; k++) {
      const a = i * w * 3 + k, b = (i * w + nv) * 3 + k;
      F[a] = F[b] = F[a] + F[b];
    }
    for (let i = 0; i < n; i++) {
      const N = M.nor.a, f = [F[i * 3], F[i * 3 + 1], F[i * 3 + 2]], l = Math.hypot(...f) || 1, d = (f[0] * N[i * 4] + f[1] * N[i * 4 + 1] + f[2] * N[i * 4 + 2]) / l / 127;
      if (d < 0.35) for (let k = 0; k < 3; k++) N[i * 4 + k] = Math.round(f[k] / l * 127);
    }
  }
  for (const E of [0, 1]) {
    const b = E ? nu * w : 0;
    let c = [0, 0, 0];
    for (let j = 0; j < nv; j++) for (let k = 0; k < 3; k++) c[k] += M.pos.a[(b + j) * 3 + k] / nv;
    c[0] += (E ? 1 : -1) * (E && tied ? 0.03 : 0.018);
    const q = M.v(...c, E ? 1 : -1, 0.25, 0, 0.01 + ov, 0.02, 0.8);
    for (let j = 0; j < nv; j++) E ? M.tri(q, b + j, b + j + 1) : M.tri(q, b + j + 1, b + j);
  }
  if (tied && nu >= 13 && nu < 20) {
    M.mat({ a: "rope", grime: 0.4, tint: [0.42, 0.4, 0.36] });
    const R = [];
    for (let j = 0; j <= 8; j++) {
      const p = P(0.945, -j / 8 * 6.283185);
      R.push([p[0], H * 0.43 + (p[1] - H * 0.43) * 1.16, p[2] * 1.16]);
    }
    M.tube(R, 0.011, 4, { cap: false });
    M.tube([[L * 0.45, H * 0.6, 0.03], [L * 0.47, H * 0.72, 0.07], [L * 0.45, H * 0.35, 0.13]], 6e-3, 4, { cap: false });
  }
  if (tied && nu >= 20) {
    M.mat({ a: "rope", grime: 0.4, tint: [0.42, 0.4, 0.36] });
    for (let q = 0; q < 2; q++) {
      const s = 0.94 + q * 0.012, R = [];
      for (let j = 0; j <= 18; j++) {
        const p = P(s, -j / 18 * 6.283185), c = P(s, 0);
        R.push([p[0], H * 0.43 + (p[1] - H * 0.43) * 1.14, p[2] * 1.14]);
      }
      M.tube(R, 6e-3, 5, { cap: false });
    }
    M.tube([[L * 0.45, H * 0.6, 0.03], [L * 0.47, H * 0.72, 0.07], [L * 0.46, H * 0.5, 0.12], [L * 0.44, H * 0.2, 0.14]], 5e-3, 5);
  }
  if (nu >= 20) {
    M.mat({ a: "rope", grime: 0.3, tint: [0.6, 0.56, 0.47] });
    const st = (f, n, rad) => {
      const Z = [];
      for (let j = 0; j <= n; j++) Z.push(f(j / n, j));
      M.tube(Z, rad, 3, { cap: false });
    };
    for (const s of tied ? [0.02] : [0.02, 0.98]) st((t, j) => {
      const p = P(s, Math.PI * t), q = P(s, -Math.PI * t);
      return [(p[0] + q[0]) / 2 + (j & 1 ? 6e-3 : -4e-3), (p[1] + q[1]) / 2 + (j & 1 ? 0.01 : -6e-3), (p[2] + q[2]) / 2];
    }, 26, 34e-4);
    st((t, j) => {
      const p = P(0.05 + t * (tied ? 0.75 : 0.9), Math.PI + (j & 1 ? 0.05 : -0.05)), l = Math.hypot(p[1] - H * 0.45, p[2]) || 1;
      return [p[0], p[1], p[2] + p[2] / l * 3e-3];
    }, 40, 32e-4);
  }
  return M;
}

// src/world/rel/gen/wood.js
var TAU = Math.PI * 2;
var sub = (a, b) => a.map((v, i) => v - b[i]);
var norm = (a) => {
  const l = Math.hypot(...a) || 1;
  return a.map((v) => v / l);
};
var metal = (M, c = 0.32) => M.mat({ a: "paint", b: "rust", blend: 0.72, grime: 0.6, tint: [c, c * 0.95, c * 0.84] });
function skin(M, F, nu, nv, uv, attr = null, wrap = false) {
  const base = M.nv, e = 1e-4;
  for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) {
    const u = i / nu, v = j / nv, p = F(u, v), u0 = wrap ? u - e : Math.max(0, u - e), u1 = wrap ? u + e : Math.min(1, u + e), v0 = Math.max(0, v - e), v1 = Math.min(1, v + e);
    const n = norm(cross(sub(F(u1, v), F(u0, v)), sub(F(u, v1), F(u, v0)))), q = uv(u, v), a = attr?.(u, v, p) || {};
    M.v(...p, ...n, ...q, a.ao ?? 1, a);
  }
  for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) {
    const k = base + j * (nu + 1) + i;
    M.quad(k, k + 1, k + nu + 2, k + nu + 1);
  }
}
function face(M, P) {
  const n = norm(cross(sub(P[1], P[0]), sub(P[2], P[0]))), ids = P.map((p) => M.v(...p, ...n, p[0] + p[2], p[1]));
  for (let i = 1; i < ids.length - 1; i++) M.tri(ids[0], ids[i], ids[i + 1]);
}
function nail(M, p, n = [0, 0, 1], r = 4e-3) {
  const a = norm(cross(n, Math.abs(n[1]) > 0.9 ? [1, 0, 0] : [0, 1, 0])), b = cross(n, a), center = M.v(...p, ...n, 0, 0), I = [];
  for (let i = 0; i < 6; i++) {
    const t = i / 6 * TAU;
    I.push(M.v(...p.map((v, k) => v + r * (a[k] * Math.cos(t) + b[k] * Math.sin(t))), ...n, r * Math.cos(t), r * Math.sin(t)));
  }
  for (let i = 0; i < 6; i++) M.tri(center, I[i], I[(i + 1) % 6]);
}
function turned(M, P, k = 12) {
  for (let i = 0; i < P.length - 1; i++) {
    const [a, y] = P[i], [b, z] = P[i + 1];
    if (a === 0 && b === 0) continue;
    if (a === 0 || b === 0) {
      const top = b === 0, R = top ? a : b, Y = top ? y : z, C = top ? z : y, n = [0, top ? 1 : -1, 0], c = M.v(0, C, 0, ...n, 0, 0), I = [];
      for (let j = 0; j < k; j++) {
        const t = j / k * TAU;
        I.push(M.v(R * Math.cos(t), Y, R * Math.sin(t), ...n, R * Math.cos(t), R * Math.sin(t)));
      }
      for (let j = 0; j < k; j++) top ? M.tri(c, I[(j + 1) % k], I[j]) : M.tri(c, I[j], I[(j + 1) % k]);
    } else M.lathe([[a, y], [b, z]], k);
  }
}
function ring(M, r, y, w, t, k = 18) {
  M.lathe([[r - t, y - w / 2], [r, y - w / 2], [r, y + w / 2], [r - t, y + w / 2], [r - t, y - w / 2]], k);
}
function charBeam(M, { L = 4.6, w = 0.27, h = 0.25, seed = 5 } = {}) {
  const R = rng(seed), K = 36, N = 109, C = 2 * (w + h), split = Math.min(0.45, L * 0.15), start = -L / 2 + split, span = L - split;
  const clamp = (x) => Math.max(0, Math.min(1, x)), smooth = (x) => {
    x = clamp(x);
    return x * x * (3 - 2 * x);
  }, wrap = (x) => (x % 1 + 1) % 1;
  const rnd3 = (i, j, k = 0) => vnoise(i * 37.13 + seed * 1.7, j * 53.71 + 11, k * 17.9 + 3);
  const grooves = Array.from({ length: 5 }, (_, i) => ({ u: (i + 0.36) / 5, phase: R.r(0, TAU), d: R.r(0.01, 0.025) }));
  const cols = Math.max(8, Math.round(C / 0.055)), az = 0.125, as = C / cols;
  function cells(z, u) {
    const x = z / az, y = wrap(u) * cols, ix = Math.floor(x), iy = Math.floor(y);
    let d1 = 1e9, d2 = 1e9, id = 0;
    for (let a = -2; a <= 2; a++) for (let b = -2; b <= 2; b++) {
      const i = ix + a, j = iy + b, jj = (j % cols + cols) % cols;
      const dx = x - i - 0.18 - 0.64 * rnd3(i, jj), dy = y - j - 0.18 - 0.64 * rnd3(i, jj, 1), d = dx * dx + dy * dy;
      if (d < d1) {
        d2 = d1;
        d1 = d;
        id = rnd3(i, jj, 2);
      } else if (d < d2) d2 = d;
    }
    const edge = (Math.sqrt(d2) - Math.sqrt(d1)) * 0.5 * Math.min(az, as), crack = 1 - smooth(edge / 0.01);
    return { crack, relief: -crack * (5e-3 + 5e-3 * id) + (1 - crack) * (4e-3 * (id * 2 - 1) + 2e-3 * (1 - Math.min(1, d1))) - (id < 0.03 ? 0.012 : 0), id };
  }
  function sample(u, t, hardware = false) {
    u = wrap(u);
    const z = start + t * span, a = u * TAU, co = Math.cos(a), si = Math.sin(a);
    const broad = (vnoise(z * 1.2, seed, 0) - 0.5) * 0.24, expo = 4.8 + 1.5 * (vnoise(z * 0.8, seed, 4) - 0.5);
    const rr = (Math.abs(co) ** expo + Math.abs(si) ** expo) ** (-1 / expo);
    const boundary = 0.285 + 0.038 * Math.sin(a * 3 + 0.7) + 0.025 * (vnoise(u * 11, z * 6, seed) - 0.5);
    const burn = smooth((t - boundary) / 0.065), cell = cells(z, u);
    let depth = 0, inside = 0;
    for (const g of grooves) {
      const c = g.u + 0.01 * Math.sin(z * 1.6 + g.phase) + 6e-3 * Math.sin(z * 3.3 + g.phase), d = Math.abs(wrap(u - c + 0.5) - 0.5), v = clamp(1 - d / 0.023) * smooth(t / 0.035) * smooth((1 - t) / 0.025);
      depth += g.d * v;
      inside = Math.max(inside, v);
    }
    const du = Math.abs(wrap(u - 0.25 + 0.5) - 0.5), pocket = smooth((0.055 - du) / 0.013) * smooth((0.105 - Math.abs(z + 0.55)) / 0.035);
    depth += 0.061 * pocket;
    inside = Math.max(inside, pocket);
    const relief = hardware ? 0 : cell.relief * burn + (1 - burn) * (24e-4 * Math.sin(z * 16 + a * 9) + 18e-4 * (vnoise(z * 35, Math.cos(a) * 3, Math.sin(a) * 3 + seed) - 0.5));
    if (hardware) depth = 0;
    const q = smooth((z - (L / 2 - 0.7)) / 0.7), taper = 1 - q * (0.47 + 0.12 * Math.sin(a * 3 + 1) + 0.07 * Math.sin(a * 7 + 2));
    let x = co * rr * w * 0.5 * (1 + broad) * taper + (relief - depth) * co, y = si * rr * h * 0.5 * (1 + broad * 0.8) * taper + (relief - depth) * si;
    const twist = 0.105 * Math.sin(t * 2.6 - 0.9), ct = Math.cos(twist), st = Math.sin(twist);
    return { p: [x * ct - y * st + 0.04 * Math.sin(t * Math.PI) + q * 0.018, x * st + y * ct + 0.016 * Math.sin(t * 5) - q * 0.012, z - q * (0.014 + 0.024 * (0.5 + 0.5 * Math.sin(a * 5 + 0.7)))], burn, cell, inside };
  }
  const F = (u, t) => sample(u, t).p, base = M.nv, e = 15e-5;
  for (let j = 0; j <= N; j++) {
    const t = j / N;
    M.mat(t >= 0.35 ? { a: "char", grime: 0.52 } : { a: "timber", b: "char", grime: 0.49 });
    for (let i = 0; i <= K; i++) {
      const u = i / K, s = sample(u, t), n = norm(cross(sub(F(u + e, t), F(u - e, t)), sub(F(u, Math.min(1, t + e)), F(u, Math.max(0, t - e)))));
      const dark = Math.max(s.inside, s.cell.crack * s.burn), ash = (1 - dark) * s.burn * (0.5 + 0.5 * s.cell.id), old = 0.37 + 0.07 * (vnoise(t * 28, u * 12, seed) - 0.5);
      const color = [old, old * 0.86, old * 0.69].map((c, k) => (c * (1 - s.burn) + (0.25 + ash * 0.12) * s.burn) * (1 - dark) + 0.1 * dark);
      M.v(...s.p, ...n, t * span, u * C, 0.96 - 0.48 * dark, { blend: s.burn, tint: color, dust: Math.max(0, n[1]) * 0.5 * ash, grime: 0.45 + 0.35 * dark });
    }
  }
  for (let j = 0; j < N; j++) for (let i = 0; i < K; i++) {
    const k = base + j * (K + 1) + i;
    M.quad(k, k + 1, k + K + 2, k + K + 1);
  }
  M.mat({ a: "char", grime: 0.8, tint: [0.18, 0.17, 0.16] });
  const rim = Array.from({ length: K }, (_, i) => F(i / K, 1)), tc = rim.reduce((a, p) => a.map((v, k) => v + p[k] / K), [0, 0, 0]);
  tc[0] += 6e-3;
  tc[1] -= 4e-3;
  tc[2] += 2e-3;
  let ring3 = rim;
  for (const radius of [0.74, 0.45, 0.17]) {
    const inner = rim.map((p, i) => {
      const a = i / K * TAU;
      return [tc[0] + (p[0] - tc[0]) * radius, tc[1] + (p[1] - tc[1]) * radius, tc[2] + (p[2] - tc[2]) * radius + 4e-3 * Math.sin(a * 5 + radius * 7) * Math.sin(radius * Math.PI)];
    });
    for (let i = 0; i < K; i++) {
      const n = (i + 1) % K;
      face(M, [ring3[i], ring3[n], inner[n], inner[i]]);
    }
    ring3 = inner;
  }
  for (let i = 0; i < K; i++) face(M, [tc, ring3[i], ring3[(i + 1) % K]]);
  const centre = [3e-3, -4e-3, start + 0.012], sectors = 11;
  M.mat({ a: "timber", grime: 0.8, tint: [0.14, 0.11, 0.08] });
  for (let i = 0; i < K; i++) face(M, [[0, 0, start + 0.035], F((i + 1) / K, 0), F(i / K, 0)]);
  for (let s = 0; s < sectors; s++) {
    const i0 = Math.round(s * K / sectors), i1 = Math.round((s + 1) * K / sectors), P = [centre, ...Array.from({ length: i1 - i0 + 1 }, (_, k) => F((i0 + k) / K, 0))], len = s === 3 ? split : R.r(0.08, split), cx = P.reduce((a, p) => a + p[0] / P.length, 0), cy = P.reduce((a, p) => a + p[1] / P.length, 0);
    const lean = [R.r(-9e-3, 9e-3), R.r(-9e-3, 9e-3)], Q = P.map((p, k) => [cx + (p[0] - cx) * R.r(0.12, 0.3) + lean[0], cy + (p[1] - cy) * R.r(0.12, 0.3) + lean[1], start - len + R.r(0, 0.022)]);
    const mid = [cx, cy, start - len * 0.4];
    const draw = (poly, fresh) => {
      const n = cross(sub(poly[1], poly[0]), sub(poly[2], poly[0])), c = poly.reduce((a, p) => a.map((v, k) => v + p[k] / poly.length), [0, 0, 0]);
      if (n.reduce((v, x, k) => v + x * (c[k] - mid[k]), 0) < 0) poly = [...poly].reverse();
      M.mat({ a: "timber", grime: fresh ? 0.28 : 0.55, tint: fresh ? [0.54, 0.44, 0.31] : [0.31, 0.24, 0.16] });
      face(M, poly);
    };
    for (let k = 0; k < P.length; k++) {
      const n = (k + 1) % P.length;
      draw([P[k], P[n], Q[n], Q[k]], k === 0 || k === P.length - 1);
    }
    draw(Q, true);
  }
  const bt = 0.53, bw = 0.06;
  const band = (u, v, outer) => {
    const p = sample(u, bt + (v - 0.5) * bw / span, true).p, a = u * TAU, lift = 3e-3 + (outer ? 5e-3 : 0) + 0.018 * smooth((u - 0.91) / 0.09);
    return [p[0] + Math.cos(a) * lift, p[1] + Math.sin(a) * lift, p[2]];
  };
  metal(M, 0.34);
  skin(M, (u, v) => band(u * 0.987, v, true), 72, 2, (u, v) => [u * C, v * bw]);
  skin(M, (u, v) => band((1 - u) * 0.987, v, false), 72, 1, (u, v) => [u * C, v * bw]);
  for (const v of [0, 1]) for (let i = 0; i < 72; i++) {
    const u = i / 72 * 0.987, U = (i + 1) / 72 * 0.987, P = [band(u, v, false), band(U, v, false), band(U, v, true), band(u, v, true)];
    face(M, v ? P : P.reverse());
  }
  for (const u of [0, 0.987]) face(M, [band(u, 0, false), band(u, 0, true), band(u, 1, true), band(u, 1, false)]);
  for (let side = 0; side < 4; side++) for (const dz of [-0.017, 0.017]) {
    const u = side / 4, p = band(u, 0.5 + dz / bw, true), n = [Math.cos(u * TAU), Math.sin(u * TAU), 0];
    nail(M, p.map((v, k) => v + 15e-4 * n[k]), n, 6e-3);
  }
  for (const [t, dir] of [[0.17, -1], [0.44, 1]]) {
    const p = F(0.25, t);
    metal(M, 0.29);
    const q = [p[0] + dir * 8e-3, p[1] + 0.037, p[2] + 8e-3], end = [q[0] + dir * 0.027, q[1] + 6e-3, q[2] - 0.013];
    M.tube([p, q, end], 28e-4, 6);
    nail(M, end, [0, 1, 0], 55e-4);
  }
}
function drum(M, x, y, z, { seed = 1, tip = 0 } = {}) {
  const r = 0.285, h = 0.87;
  M.xf(TRS(x, y + (tip ? r * Math.abs(Math.sin(tip)) : 0), z, 0, 0, tip), () => {
    const F = (u, t) => {
      const a = -u * TAU, da = Math.atan2(Math.sin(a - 0.55), Math.cos(a - 0.55)), dent = 0.074 * Math.exp(-((da / 0.37) ** 2) - ((t - 0.54) / 0.19) ** 2), rr = r - dent + 3e-3 * Math.sin(a * 5 + t * 16 + seed);
      return [rr * Math.cos(a), h * t, rr * Math.sin(a)];
    };
    M.mat({ a: "paint", b: "rust", grime: 0.57, tint: [0.29, 0.33, 0.29] });
    skin(M, F, 24, 8, (u, t) => [u * TAU * r, t * h], (u, t) => ({ blend: Math.min(0.95, 0.16 + 0.68 * vnoise(u * 13, t * 9, seed) + 0.25 * (Math.sin(u * 39 + t * 8) > 0.88)), dust: t > 0.92 ? 0.25 : 0.04 }), true);
    metal(M, 0.3);
    for (const t of [0.035, 0.31, 0.68, 0.975]) ring(M, r + (t === 0.31 || t === 0.68 ? 0.012 : 5e-3), h * t, 0.018, 7e-3, 13);
    M.mat({ a: "paint", b: "rust", blend: 0.66, grime: 0.6, tint: [0.33, 0.35, 0.29] });
    turned(M, [[0, 0.015], [r - 0.01, 0.015], [r - 0.01, 0.025]], 24);
    M.xf(TRS(0, h - 0.014, 0), () => turned(M, [[r - 6e-3, 0], [0, 0]], 24));
    metal(M, 0.36);
    for (const [xx, zz, rr] of [[-0.13, 0.04, 0.022], [0.12, -0.1, 0.012]]) M.xf(TRS(xx, h - 0.01, zz), () => turned(M, [[rr, 0], [rr, 9e-3], [rr * 0.75, 0.013], [0, 0.013]], 8));
  });
}
function lantern(M, x, y, z, o = {}) {
  M.xf(TRS(x, y, z, o.yaw ?? 0), () => {
    const c = o.c ?? 0.34;
    M.mat({ a: "paint", b: "rust", blend: 0.42, grime: 0.48, tint: [c * 0.9, c, c * 0.95] });
    turned(M, [[0, 0], [0.067, 0], [0.079, 9e-3], [0.078, 0.037], [0.065, 0.054], [0.039, 0.062], [0.031, 0.071]], 16);
    turned(M, [[0.031, 0.067], [0.031, 0.082], [0.023, 0.09], [0.015, 0.09], [0.015, 0.101], [0, 0.101]], 12);
    ring(M, 0.044, 0.09, 9e-3, 4e-3, 12);
    ring(M, 0.043, 0.216, 9e-3, 4e-3, 12);
    for (const s of [-1, 1]) M.tube([[s * 0.059, 0.044, 0], [s * 0.077, 0.075, 0], [s * 0.076, 0.174, 0], [s * 0.061, 0.223, 0], [s * 0.034, 0.239, 0]], 8e-3, 6);
    turned(M, [[0.043, 0.221], [0.061, 0.225], [0.059, 0.233], [0.036, 0.239]], 16);
    for (let i = 0; i < 6; i++) {
      const a = i / 6 * TAU;
      M.xf(TRS(Math.cos(a) * 0.031, 0.247, Math.sin(a) * 0.031, -a), () => M.box([-5e-3, -0.01, -3e-3], [5e-3, 0.01, 3e-3], { bev: 0 }));
    }
    turned(M, [[0.032, 0.256], [0.043, 0.259], [0.04, 0.269], [0.023, 0.277], [0.016, 0.285], [0, 0.287]], 14);
    for (const zz of [-1, 1]) for (const s of [-1, 1]) M.tube([[s * 0.039, 0.094, zz * 0.019], [s * 0.05, 0.126, zz * 0.035], [-s * 0.044, 0.18, zz * 0.03], [-s * 0.027, 0.216, zz * 0.021]], 22e-4, 4);
    const loop = [];
    for (let i = 0; i <= 16; i++) {
      const a = Math.PI - i / 16 * Math.PI;
      loop.push([0.078 * Math.cos(a), 0.231 + 0.147 * Math.sin(a), 0.012]);
    }
    M.tube(loop, 27e-4, 4);
    M.xf(TRS(0.046, 0.052, 0.025, 0, 0.1, 0.2), () => turned(M, [[0.013, 0], [0.013, 7e-3], [0.01, 0.011], [0, 0.011]], 8));
    M.tube([[0.022, 0.091, -5e-3], [0.05, 0.091, -5e-3]], 3e-3, 6);
    M.xf(TRS(0.052, 0.091, -5e-3, 0, 0, -Math.PI / 2), () => turned(M, [[9e-3, 0], [9e-3, 6e-3], [0, 6e-3]], 8));
  });
}

// src/world/dev/gen/mesh.js
var LAYERS2 = ["board", "render", "broken", "floor", "greybrick", "redbrick", "plaster", "plank", "char", "burlap", "slab", "dirt", "rubble", "rust", "paint", "tile", "ashlar", "stucco", "timber", "rope", "beans", "printed"];
var LAY2 = Object.fromEntries(LAYERS2.map((l, i) => [l, i]));
var hash2 = (x, y = 0, z = 0) => {
  let h = Math.imul(Math.floor(x) ^ 2654435769, 374761393) ^ Math.imul(Math.floor(y) + 77, 668265263) ^ Math.imul(Math.floor(z) - 31, 2147483629);
  h = Math.imul(h ^ h >>> 13, 1274126177);
  return ((h ^ h >>> 16) >>> 0) / 4294967296;
};
var vnoise2 = (x, y, z = 0) => {
  const X2 = Math.floor(x), Y = Math.floor(y), Z = Math.floor(z), f = x - X2, g = y - Y, h = z - Z, u = f * f * (3 - 2 * f), v = g * g * (3 - 2 * g), w = h * h * (3 - 2 * h), l = (a, b, t) => a + (b - a) * t;
  const p = (k) => l(l(hash2(X2, Y, Z + k), hash2(X2 + 1, Y, Z + k), u), l(hash2(X2, Y + 1, Z + k), hash2(X2 + 1, Y + 1, Z + k), u), v);
  return l(p(0), p(1), w);
};
var fbm2 = (x, y, z = 0, o = 4) => {
  let a = 0, k = 0.5, t = 0;
  for (let i = 0; i < o; i++) {
    a += k * vnoise2(x, y, z + i * 17.3);
    t += k;
    k *= 0.5;
    x *= 2.03;
    y *= 2.03;
    z *= 2.03;
  }
  return a / t;
};
var Buf2 = class {
  constructor(T, n) {
    this.a = new T(4096 * n);
    this.n = 0;
    this.T = T;
  }
  push(...v) {
    if (this.n + v.length > this.a.length) {
      const b = new this.T(this.a.length * 2);
      b.set(this.a);
      this.a = b;
    }
    for (const x of v) this.a[this.n++] = x;
  }
  done() {
    return this.a.slice(0, this.n);
  }
};
var c82 = (v) => Math.max(0, Math.min(255, Math.round(v * 255)));
var s82 = (v) => Math.max(-127, Math.min(127, Math.round(v * 127)));
var Mesh3 = class {
  constructor() {
    this.pos = new Buf2(Float32Array, 3);
    this.nor = new Buf2(Int8Array, 4);
    this.uv = new Buf2(Float32Array, 2);
    this.a0 = new Buf2(Uint8Array, 4);
    this.a1 = new Buf2(Uint8Array, 4);
    this.tint = new Buf2(Uint8Array, 4);
    this.lm = new Buf2(Float32Array, 2);
    this.idx = new Buf2(Uint32Array, 1);
    this.nv = 0;
    this.m = {};
    this.mat({ a: "board" });
    this.T = null;
    this.charts = [];
    this.useLM = false;
  }
  // 当前材质:a/b 层名,blend 混层,wet 湿,grime 脏,dust 落灰,rnd,em 自发光,tint 颜色(.5=不变)
  mat(o) {
    const p = { blend: 0, wet: 0, grime: 0.35, dust: 0, rnd: 0, em: 0, tint: [0.5, 0.5, 0.5], ao: 1, ...o };
    p.a = typeof p.a === "string" ? LAY2[p.a] : p.a;
    p.b = p.b == null ? p.a : typeof p.b === "string" ? LAY2[p.b] : p.b;
    this.m = p;
    return this;
  }
  v(x, y, z, nx, ny, nz, u, w, ao = 1, o = null) {
    const T = this.T;
    if (T) {
      const X2 = T[0] * x + T[4] * y + T[8] * z + T[12], Y = T[1] * x + T[5] * y + T[9] * z + T[13], Z = T[2] * x + T[6] * y + T[10] * z + T[14], a = T[0] * nx + T[4] * ny + T[8] * nz, b = T[1] * nx + T[5] * ny + T[9] * nz, c = T[2] * nx + T[6] * ny + T[10] * nz;
      x = X2;
      y = Y;
      z = Z;
      nx = a;
      ny = b;
      nz = c;
    }
    const l = Math.hypot(nx, ny, nz) || 1, m = this.m;
    this.pos.push(x, y, z);
    this.nor.push(s82(nx / l), s82(ny / l), s82(nz / l), 0);
    this.uv.push(u, w);
    this.a0.push(m.a, m.b, c82(o?.blend ?? m.blend), c82(o?.wet ?? m.wet));
    this.a1.push(c82(o?.grime ?? m.grime), c82(o?.dust ?? m.dust), c82(m.rnd), c82(o?.em ?? m.em));
    const t = o?.tint || m.tint;
    this.tint.push(c82(t[0]), c82(t[1]), c82(t[2]), c82(ao * m.ao));
    this.lm.push(0, 0);
    return this.nv++;
  }
  tri(a, b, c) {
    this.idx.push(a, b, c);
  }
  quad(a, b, c, d) {
    this.idx.push(a, b, c, a, c, d);
  }
  // 平面片:O 起点,U、V 两条边(向量),法线 = U×V;nu×nv 格;f(s,t,p)→{d 沿法线位移,ao,blend,wet,grime}
  patch(O, Uv, Vv, nu = 1, nv = 1, f = null, uvo = null) {
    const lu = Math.hypot(...Uv), lv = Math.hypot(...Vv);
    if (lu < 1e-4 || lv < 1e-4) return;
    const n = [Uv[1] * Vv[2] - Uv[2] * Vv[1], Uv[2] * Vv[0] - Uv[0] * Vv[2], Uv[0] * Vv[1] - Uv[1] * Vv[0]], l = Math.hypot(...n);
    n.forEach((_, i) => n[i] /= l);
    const base = this.nv, fu = uvo || worldUV2(n);
    for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) {
      const s = i / nu, t = j / nv;
      let p = [O[0] + Uv[0] * s + Vv[0] * t, O[1] + Uv[1] * s + Vv[1] * t, O[2] + Uv[2] * s + Vv[2] * t];
      const e = f ? f(s, t, p) : null, q = fu(p, s, t);
      if (e?.d) p = [p[0] + n[0] * e.d, p[1] + n[1] * e.d, p[2] + n[2] * e.d];
      this.v(p[0], p[1], p[2], ...e?.n || n, q[0], q[1], e?.ao ?? 1, e);
    }
    const w = nu + 1;
    for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) {
      const a = base + j * w + i;
      this.quad(a, a + 1, a + w + 1, a + w);
    }
    return base;
  }
  // 同 patch,但 s、t 的分格自己给(0..1 递增数组);tilt:{l,r,b,t} 边缘法线往外倒,看着像磨圆的角
  grid(O, Uv, Vv, S2, T, f = null, tilt = null, uvo = null) {
    const lu = Math.hypot(...Uv), lv = Math.hypot(...Vv);
    if (lu < 1e-4 || lv < 1e-4) return;
    const n = cross2(Uv, Vv), l = Math.hypot(...n);
    n.forEach((_, i) => n[i] /= l);
    const eu = Uv.map((v) => v / lu), ev = Vv.map((v) => v / lv), base = this.nv, fu = uvo || worldUV2(n), w = S2.length;
    for (let j = 0; j < T.length; j++) for (let i = 0; i < w; i++) {
      const s = S2[i], t = T[j];
      let p = [0, 1, 2].map((k) => O[k] + Uv[k] * s + Vv[k] * t), N = n;
      if (tilt) {
        const a = (i === 0 && tilt.l ? -1 : 0) + (i === w - 1 && tilt.r ? 1 : 0), b = (j === 0 && tilt.b ? -1 : 0) + (j === T.length - 1 && tilt.t ? 1 : 0);
        if (a || b) N = [0, 1, 2].map((k) => n[k] + eu[k] * a + ev[k] * b);
      }
      const e = f ? f(s, t, p) : null, q = fu(p, s, t);
      if (e?.d) p = p.map((v, k) => v + n[k] * e.d);
      this.v(...p, ...e?.n || N, q[0], q[1], e?.ao ?? 1, e);
    }
    for (let j = 0; j < T.length - 1; j++) for (let i = 0; i < w - 1; i++) {
      const a = base + j * w + i;
      this.quad(a, a + 1, a + w + 1, a + w);
    }
  }
  // 倒角盒子。skip:不画的面 'x-','x+','y-','y+','z-','z+'
  box(a, b, { bev = 0.012, skip = "", ao = null, seg = 0, uvo = null } = {}) {
    const d = [b[0] - a[0], b[1] - a[1], b[2] - a[2]];
    bev = Math.min(bev, d[0] * 0.45, d[1] * 0.45, d[2] * 0.45);
    if (bev < 45e-4) bev = 0;
    const [x0, y0, z0] = a, [x1, y1, z1] = b, e = bev, N = (l) => seg ? Math.max(1, Math.ceil(l / seg)) : 1, S2 = new Set(skip.split(" "));
    const face3 = (k, O, Uv, Vv) => {
      if (!S2.has(k)) this.patch(O, Uv, Vv, N(Math.hypot(...Uv)), N(Math.hypot(...Vv)), ao ? (s, t, p) => ({ ao: ao(p, k) }) : null, uvo);
    };
    face3("x+", [x1, y0 + e, z1 - e], [0, 0, -(d[2] - 2 * e)], [0, d[1] - 2 * e, 0]);
    face3("x-", [x0, y0 + e, z0 + e], [0, 0, d[2] - 2 * e], [0, d[1] - 2 * e, 0]);
    face3("z+", [x0 + e, y0 + e, z1], [d[0] - 2 * e, 0, 0], [0, d[1] - 2 * e, 0]);
    face3("z-", [x1 - e, y0 + e, z0], [-(d[0] - 2 * e), 0, 0], [0, d[1] - 2 * e, 0]);
    face3("y+", [x0 + e, y1, z1 - e], [d[0] - 2 * e, 0, 0], [0, 0, -(d[2] - 2 * e)]);
    face3("y-", [x0 + e, y0, z0 + e], [d[0] - 2 * e, 0, 0], [0, 0, d[2] - 2 * e]);
    if (e <= 0) return;
    const has = (p, q) => !S2.has(p) && !S2.has(q);
    const E = (k1, k2, p, q, r, s, n) => {
      if (!has(k1, k2)) return;
      const u = worldUV2(n), o = [p, q, r, s].map((c) => {
        const w = u(c);
        return this.v(...c, ...n, w[0], w[1], 1);
      });
      this.quad(...o);
    };
    for (const sx of [0, 1]) for (const sz of [0, 1]) {
      const X2 = sx ? x1 : x0, Z = sz ? z1 : z0, ix = sx ? -e : e, iz = sz ? -e : e;
      const p = [X2, y0 + e, Z + iz], q = [X2 + ix, y0 + e, Z], r = [X2 + ix, y1 - e, Z], s = [X2, y1 - e, Z + iz], n = [sx ? 1 : -1, 0, sz ? 1 : -1];
      sx === sz ? E(sx ? "x+" : "x-", sz ? "z+" : "z-", q, p, s, r, n) : E(sx ? "x+" : "x-", sz ? "z+" : "z-", p, q, r, s, n);
    }
    for (const sy of [0, 1]) for (const sz of [0, 1]) {
      const Y = sy ? y1 : y0, Z = sz ? z1 : z0, iy = sy ? -e : e, iz = sz ? -e : e;
      const p = [x0 + e, Y + iy, Z], q = [x1 - e, Y + iy, Z], r = [x1 - e, Y, Z + iz], s = [x0 + e, Y, Z + iz], n = [0, sy ? 1 : -1, sz ? 1 : -1];
      sy === sz ? E(sy ? "y+" : "y-", sz ? "z+" : "z-", p, q, r, s, n) : E(sy ? "y+" : "y-", sz ? "z+" : "z-", s, r, q, p, n);
    }
    for (const sx of [0, 1]) for (const sy of [0, 1]) {
      const X2 = sx ? x1 : x0, Y = sy ? y1 : y0, ix = sx ? -e : e, iy = sy ? -e : e;
      const p = [X2, Y + iy, z0 + e], q = [X2, Y + iy, z1 - e], r = [X2 + ix, Y, z1 - e], s = [X2 + ix, Y, z0 + e], n = [sx ? 1 : -1, sy ? 1 : -1, 0];
      sx === sy ? E(sx ? "x+" : "x-", sy ? "y+" : "y-", s, r, q, p, n) : E(sx ? "x+" : "x-", sy ? "y+" : "y-", p, q, r, s, n);
    }
    for (const sx of [0, 1]) for (const sy of [0, 1]) for (const sz of [0, 1]) {
      if (!has(sx ? "x+" : "x-", sy ? "y+" : "y-") || S2.has(sz ? "z+" : "z-")) continue;
      const X2 = sx ? x1 : x0, Y = sy ? y1 : y0, Z = sz ? z1 : z0, ix = sx ? -e : e, iy = sy ? -e : e, iz = sz ? -e : e, n = [sx ? 1 : -1, sy ? 1 : -1, sz ? 1 : -1], c = [[X2, Y + iy, Z + iz], [X2 + ix, Y, Z + iz], [X2 + ix, Y + iy, Z]].map((p) => this.v(...p, ...n, p[0] + p[2], p[1], 1));
      sx ^ sy ^ sz ? this.tri(c[0], c[1], c[2]) : this.tri(c[0], c[2], c[1]);
    }
  }
  // 沿折线的管子;r 可为函数(s 0..1);uv:u 沿长度,v 绕一圈(米)
  tube(P, r, k = 8, { cap: cap2 = true, ao = 1 } = {}) {
    const n = P.length, R = typeof r === "function" ? r : () => r, base = this.nv;
    let L = 0, up = null;
    for (let i = 0; i < n; i++) {
      const a = P[Math.max(0, i - 1)], b = P[Math.min(n - 1, i + 1)];
      let t = [b[0] - a[0], b[1] - a[1], b[2] - a[2]];
      const l = Math.hypot(...t) || 1;
      t = t.map((v) => v / l);
      if (!up) up = Math.abs(t[1]) < 0.9 ? [0, 1, 0] : [1, 0, 0];
      let s = cross2(t, up);
      const sl = Math.hypot(...s) || 1;
      s = s.map((v) => v / sl);
      const w = cross2(s, t);
      up = w;
      if (i) L += Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1], P[i][2] - P[i - 1][2]);
      const q = R(i / (n - 1));
      for (let j = 0; j <= k; j++) {
        const A = j / k * 6.28318, c = Math.cos(A), d = Math.sin(A), nn = [s[0] * c + w[0] * d, s[1] * c + w[1] * d, s[2] * c + w[2] * d];
        this.v(P[i][0] + nn[0] * q, P[i][1] + nn[1] * q, P[i][2] + nn[2] * q, ...nn, L, j / k * 6.28318 * q, ao);
      }
    }
    for (let i = 0; i < n - 1; i++) for (let j = 0; j < k; j++) {
      const a = base + i * (k + 1) + j;
      this.quad(a, a + k + 1, a + k + 2, a + 1);
    }
    if (cap2) for (const e of [0, 1]) {
      const i = e ? n - 1 : 0, o = P[i], p = P[e ? n - 2 : 1], t = [o[0] - p[0], o[1] - p[1], o[2] - p[2]], c = this.v(...o, ...t, 0, 0, ao), ring3 = [];
      for (let j = 0; j < k; j++) {
        const q = (base + i * (k + 1) + j) * 3;
        ring3.push(this.raw(q, t, j / k));
      }
      for (let j = 0; j < k; j++) e ? this.tri(c, ring3[(j + 1) % k], ring3[j]) : this.tri(c, ring3[j], ring3[(j + 1) % k]);
    }
  }
  raw(q, n, s) {
    const T = this.T;
    this.T = null;
    const a = this.pos.a, r = this.v(a[q], a[q + 1], a[q + 2], ...T ? rot2(T, n) : n, Math.cos(s * 6.283) * 0.05, Math.sin(s * 6.283) * 0.05, 1);
    this.T = T;
    return r;
  }
  // 旋转体:轮廓 [[r,y],…] 从下到上,绕 y;k 边;平滑法线
  lathe(C, k = 16, { x = 0, y = 0, z = 0, hard = false, ph = 0 } = {}) {
    for (let i = 0; i < C.length - 1; i++) {
      const [r0, y0] = C[i], [r1, y1] = C[i + 1], dy = y1 - y0, dr = r1 - r0, l = Math.hypot(dy, dr) || 1, b = this.nv;
      for (let e = 0; e < 2; e++) for (let j = 0; j <= k; j++) {
        const A = ph + j / k * 6.28318, c = Math.cos(A), s = Math.sin(A), r = e ? r1 : r0;
        let nr = dy / l, ny = -dr / l;
        this.v(x + c * r, y + (e ? y1 : y0), z + s * r, c * nr, ny, s * nr, j / k * 6.28318 * Math.max(r0, r1), e ? y1 : y0, 1);
      }
      for (let j = 0; j < k; j++) this.quad(b + j, b + k + 1 + j, b + k + 2 + j, b + j + 1);
    }
  }
  xf(T, f) {
    const o = this.T;
    this.T = o ? mul2(o, T) : T;
    f();
    this.T = o;
    return this;
  }
  add(g, T = null, o = {}) {
    const b = this.nv, n = g.pos.length / 3;
    for (let i = 0; i < n; i++) {
      let x = g.pos[i * 3], y = g.pos[i * 3 + 1], z = g.pos[i * 3 + 2], a = g.nor[i * 4], c = g.nor[i * 4 + 1], d = g.nor[i * 4 + 2];
      if (T) {
        [x, y, z] = [T[0] * x + T[4] * y + T[8] * z + T[12], T[1] * x + T[5] * y + T[9] * z + T[13], T[2] * x + T[6] * y + T[10] * z + T[14]];
        [a, c, d] = [T[0] * a + T[4] * c + T[8] * d, T[1] * a + T[5] * c + T[9] * d, T[2] * a + T[6] * c + T[10] * d];
        const l = Math.hypot(a, c, d) / 127 || 1;
        a /= l;
        c /= l;
        d /= l;
      }
      this.pos.push(x, y, z);
      this.nor.push(a, c, d, 0);
      this.uv.push(g.uv[i * 2], g.uv[i * 2 + 1]);
      this.a0.push(g.a0[i * 4], g.a0[i * 4 + 1], g.a0[i * 4 + 2], g.a0[i * 4 + 3]);
      this.a1.push(g.a1[i * 4], g.a1[i * 4 + 1], g.a1[i * 4 + 2], g.a1[i * 4 + 3]);
      const t = o.tint || [1, 1, 1];
      this.tint.push(g.tint[i * 4] * t[0], g.tint[i * 4 + 1] * t[1], g.tint[i * 4 + 2] * t[2], g.tint[i * 4 + 3]);
      this.lm.push(0, 0);
    }
    for (let i = 0; i < g.idx.length; i++) this.idx.push(g.idx[i] + b);
    this.nv += n;
  }
  finish() {
    return { pos: this.pos.done(), nor: this.nor.done(), uv: this.uv.done(), a0: this.a0.done(), a1: this.a1.done(), tint: this.tint.done(), idx: this.idx.done() };
  }
  get tris() {
    return this.idx.n / 3;
  }
};
var cross2 = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
var rot2 = (T, n) => [T[0] * n[0] + T[4] * n[1] + T[8] * n[2], T[1] * n[0] + T[5] * n[1] + T[9] * n[2], T[2] * n[0] + T[6] * n[1] + T[10] * n[2]];
var worldUV2 = (n) => {
  const a = Math.abs(n[0]), b = Math.abs(n[1]), c = Math.abs(n[2]);
  return b > 0.7 ? (p) => [p[0], -p[2]] : a > c ? (p) => [p[2] * (n[0] > 0 ? -1 : 1), p[1]] : (p) => [p[0] * (n[2] > 0 ? 1 : -1), p[1]];
};
var mul2 = (a, b) => {
  const o = new Array(16);
  for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) {
    let s = 0;
    for (let k = 0; k < 4; k++) s += a[k * 4 + j] * b[i * 4 + k];
    o[i * 4 + j] = s;
  }
  return o;
};
var TRS2 = (x, y, z, ry = 0, rx = 0, rz = 0, sx = 1, sy = sx, sz = sx) => {
  const a = Math.cos(ry), b = Math.sin(ry), c = Math.cos(rx), d = Math.sin(rx), e = Math.cos(rz), f = Math.sin(rz);
  const R = [a * e + b * d * f, c * f, -b * e + a * d * f, -a * f + b * d * e, c * e, b * f + a * d * e, b * c, -d, a * c];
  return [R[0] * sx, R[1] * sx, R[2] * sx, 0, R[3] * sy, R[4] * sy, R[5] * sy, 0, R[6] * sz, R[7] * sz, R[8] * sz, 0, x, y, z, 1];
};

// src/props/kit.js
var cl = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
var sm = (a, b, x) => {
  const t = cl((x - a) / (b - a));
  return t * t * (3 - 2 * t);
};
var skin2 = (o = {}) => (p) => {
  const { mud = 0.75, y0 = 0.35, y1 = 1.5, cam = 1, wear = 0 } = o, n = fbm2(p[0] * 1.7 + 3, p[1] * 1.7, p[2] * 1.7, 3), k = fbm2(p[0] * 0.62 + 9, p[1] * 0.8, p[2] * 0.62 + 4, 2), c = sm(0.47, 0.53, k) * cam;
  const b = cl((1 - sm(y0, y1, p[1] + (n - 0.5) * 1.1)) * mud + (n > 0.6 ? (n - 0.6) * 0.9 : 0) * mud);
  const A = [0.29, 0.315, 0.245], B = [0.225, 0.19, 0.145];
  return { blend: b, grime: cl(0.45 + 0.5 * n), dust: cl(0.12 + 0.25 * (1 - sm(0.6, 2.2, p[1]))), wet: 0, tint: [0, 1, 2].map((i) => (A[i] + (B[i] - A[i]) * c) * (1 - wear * 0.2)) };
};
function prism(M, poly, x0, x1, { seg = 0.14, f = skin2(), bev = 0.012, caps = true, taper = null } = {}) {
  const n = poly.length;
  let A = 0;
  for (let i = 0; i < n; i++) {
    const p = poly[i], q = poly[(i + 1) % n];
    A += p[0] * q[1] - q[0] * p[1];
  }
  const P = A > 0 ? poly : [...poly].reverse();
  const cz = P.reduce((s, p) => s + p[0], 0) / n, cy = P.reduce((s, p) => s + p[1], 0) / n, X2 = (x, p) => taper ? x * taper(p[1]) : x, inn = (p) => {
    const dz = cz - p[0], dy = cy - p[1], l = Math.hypot(dz, dy) || 1;
    return [p[0] + dz / l * bev * 1.3, p[1] + dy / l * bev * 1.3];
  };
  for (let i = 0; i < n; i++) {
    const p = P[i], q = P[(i + 1) % n], L = Math.hypot(q[0] - p[0], q[1] - p[1]), nu = Math.max(1, Math.ceil((x1 - x0) / seg)), nv = Math.max(1, Math.ceil(L / seg));
    const N = [0, -(q[0] - p[0]) / L * -1, 0];
    const nz = (q[1] - p[1]) / L, ny = -(q[0] - p[0]) / L, b = M.nv;
    for (let j = 0; j <= nv; j++) for (let k = 0; k <= nu; k++) {
      const t = j / nv, z = p[0] + (q[0] - p[0]) * t, y = p[1] + (q[1] - p[1]) * t, xa = X2(x0, [z, y]) + bev, xb = X2(x1, [z, y]) - bev, x = xa + (xb - xa) * k / nu;
      const e = f([x, y, z]);
      M.v(x, y, z, 0, ny, nz, Math.abs(ny) > 0.7 ? x : x, Math.abs(ny) > 0.7 ? -z : y, e.ao ?? 1, e);
    }
    const w = nu + 1;
    for (let j = 0; j < nv; j++) for (let k = 0; k < nu; k++) {
      const a = b + j * w + k;
      M.quad(a, a + 1, a + w + 1, a + w);
    }
    if (caps && bev) for (const s of [0, 1]) {
      const xo = s ? x1 : x0, d = s ? -bev : bev, pi = inn(p), qi = inn(q), nx = s ? 1 : -1;
      const v = [[X2(xo, p) + d, p[1], p[0]], [X2(xo, q) + d, q[1], q[0]], [X2(xo, qi), qi[1], qi[0]], [X2(xo, pi), pi[1], pi[0]]].map((c) => {
        const e = f(c);
        return M.v(...c, nx, ny, nz, c[0] + c[2], c[1], 1, { ...e, blend: e.blend * 0.7, tint: e.tint.map((t) => t * 1.12) });
      });
      s ? M.quad(v[1], v[0], v[3], v[2]) : M.quad(v[0], v[1], v[2], v[3]);
    }
  }
  if (!caps) return;
  const Q = bev ? P.map(inn) : P;
  for (const s of [0, 1]) cap(M, Q, s ? x1 : x0, s ? 1 : -1, { seg, f, X: X2 });
}
function cap(M, Q, x, s, { seg = 0.14, f = skin2(), X: X2 = (x2) => x2, hole = null } = {}) {
  const n = Q.length, ys = [...new Set(Q.map((p) => +p[1].toFixed(5)))].sort((a, b) => a - b).filter((y, i, A) => i === 0 || i === A.length - 1 || y - A[0] > 2e-3 && A[A.length - 1] - y > 2e-3 && y - A[i - 1] > 1e-3), Y = [];
  for (let i = 0; i < ys.length - 1; i++) {
    const m = Math.max(1, Math.ceil((ys[i + 1] - ys[i]) / seg));
    for (let j = 0; j < m; j++) Y.push([ys[i] + (ys[i + 1] - ys[i]) * j / m, ys[i] + (ys[i + 1] - ys[i]) * (j + 1) / m]);
  }
  const span = (y, e) => {
    let a = 1e9, b = -1e9;
    const yy = y + e * (y === ys[0] || y === ys[ys.length - 1] ? 24e-4 : 3e-5);
    for (let i = 0; i < n; i++) {
      const p = Q[i], q = Q[(i + 1) % n];
      if ((p[1] - yy) * (q[1] - yy) <= 0 && Math.abs(p[1] - q[1]) > 1e-7) {
        const z = p[0] + (q[0] - p[0]) * (yy - p[1]) / (q[1] - p[1]);
        a = Math.min(a, z);
        b = Math.max(b, z);
      }
    }
    return [a, b];
  };
  for (const [y0, y1] of Y) {
    const a = span(y0, 1), b = span(y1, -1), k = Math.max(1, Math.ceil(Math.max(a[1] - a[0], b[1] - b[0]) / seg)), base = M.nv;
    for (const [y, r] of [[y0, a], [y1, b]]) for (let i = 0; i <= k; i++) {
      const z = r[0] + (r[1] - r[0]) * i / k, xx = X2(x, [z, y]), e = f([xx, y, z]);
      M.v(xx, y, z, s, 0, 0, z * -s, y, 1, e);
    }
    for (let i = 0; i < k; i++) {
      const p = base + i, q = base + k + 1 + i;
      s > 0 ? M.quad(p, q, q + 1, p + 1) : M.quad(p, p + 1, q + 1, q);
    }
  }
}
function rivet(M, p, n, r = 0.014, f = null) {
  const u = Math.abs(n[1]) < 0.9 ? [0, 1, 0] : [1, 0, 0];
  let a = [u[1] * n[2] - u[2] * n[1], u[2] * n[0] - u[0] * n[2], u[0] * n[1] - u[1] * n[0]];
  const l = Math.hypot(...a);
  a = a.map((v) => v / l);
  const b = [n[1] * a[2] - n[2] * a[1], n[2] * a[0] - n[0] * a[2], n[0] * a[1] - n[1] * a[0]], e = f ? f(p) : {}, o = { ...e, blend: (e.blend || 0) * 0.55 }, K = 6, base = M.nv;
  for (const [R, h, w] of [[1, 0, 0.25], [0.72, 0.55, 0.8]]) for (let i = 0; i < K; i++) {
    const t = i / K * 6.28318, c2 = Math.cos(t), s = Math.sin(t), d = [0, 1, 2].map((k) => a[k] * c2 + b[k] * s);
    M.v(...[0, 1, 2].map((k) => p[k] + d[k] * r * R + n[k] * r * h), ...[0, 1, 2].map((k) => d[k] * (1 - w * 0.6) + n[k] * w), t * 0.02, h * 0.02, R > 0.9 ? 0.6 : 1, o);
  }
  const c = M.v(...[0, 1, 2].map((k) => p[k] + n[k] * r * 0.78), ...n, 0, 0, 1, o);
  for (let i = 0; i < K; i++) {
    const j = (i + 1) % K;
    M.quad(base + i, base + j, base + K + j, base + K + i);
    M.tri(base + K + i, base + K + j, c);
  }
}
function rivets(M, a, b, n, step = 0.11, r = 0.014, f = null) {
  const L = Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]), k = Math.max(1, Math.round(L / step));
  for (let i = 0; i <= k; i++) {
    const t = i / k;
    rivet(M, [0, 1, 2].map((j) => a[j] + (b[j] - a[j]) * t), n, r, f);
  }
}
function wheelX(M, C, k = 20, { x = 0, y = 0, z = 0, f = null } = {}) {
  const T = M.T, R = [0, -1, 0, 0, 1, 0, 0, 0, 0, 0, 1, 0, x, y, z, 1];
  M.xf(R, () => M.lathe(C, k));
  M.T = T;
}
function wind(g) {
  const P = g.attributes.position.array, N = g.attributes.normal.array, I = g.index.array;
  for (let i = 0; i < I.length; i += 3) {
    const a = I[i] * 3, b = I[i + 1] * 3, c = I[i + 2] * 3, x = P[b] - P[a], y = P[b + 1] - P[a + 1], z = P[b + 2] - P[a + 2], u = P[c] - P[a], v = P[c + 1] - P[a + 1], w = P[c + 2] - P[a + 2], A = I[i] * 4, B = I[i + 1] * 4, C = I[i + 2] * 4;
    if ((y * w - z * v) * (N[A] + N[B] + N[C]) + (z * u - x * w) * (N[A + 1] + N[B + 1] + N[C + 1]) + (x * v - y * u) * (N[A + 2] + N[B + 2] + N[C + 2]) < 0) {
      const t = I[i + 1];
      I[i + 1] = I[i + 2];
      I[i + 2] = t;
    }
  }
  return g;
}

// src/props/wall.js
var X = 0.452;
function coat(M, z, yt, w, h, s, tint) {
  const nu = 30, nv = 16, P = (u, t) => {
    const g = Math.pow(t, 2.6), hw = w * 0.5 * (1 - 0.55 * g), a = (u - 0.5) * 2, f = Math.sin(u * 21 + s * 3 + t * 1.3) * 0.5 + Math.sin(u * 34 + s + t * 2.1) * 0.25, x = X + 0.045 + (0.075 * (1 - a * a) + 0.03 * f * (1 - g * 0.75)) * (1 - 0.35 * g) + 0.02 * (1 - t);
    return [x, yt - h * (1 - t) - 0.05 * Math.abs(a) ** 3 * g - (t < 0.02 ? 0.018 * Math.sin(u * 9 + s) : 0), z - a * hw + 0.02 * Math.sin(t * 3 + s)];
  };
  M.mat({ a: "burlap", grime: 0.5, dust: 0.25, tint });
  const b = M.nv;
  for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) {
    const u = i / nu, t = j / nv, p = P(u, t), q = P(u + 4e-3, t), r = P(u, t + 4e-3), A = [q[0] - p[0], q[1] - p[1], q[2] - p[2]], B = [r[0] - p[0], r[1] - p[1], r[2] - p[2]];
    let n = [A[1] * B[2] - A[2] * B[1], A[2] * B[0] - A[0] * B[2], A[0] * B[1] - A[1] * B[0]];
    if (n[0] < 0) n = n.map((v) => -v);
    const f = Math.sin(u * 21 + s * 3 + t * 1.3);
    M.v(...p, ...n, u * w, t * h, 0.62 + 0.38 * (f * 0.5 + 0.5));
  }
  const W = nu + 1;
  for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) {
    const a = b + j * W + i;
    M.quad(a, a + 1, a + W + 1, a + W);
  }
  for (const e of [-1, 1]) M.tube([[X + 0.07, yt - 0.1, z + e * w * 0.2], [X + 0.085, yt - 0.3, z + e * w * 0.36], [X + 0.08, yt - 0.55, z + e * w * 0.42], [X + 0.09, yt - 0.8, z + e * w * 0.4]], (k) => 0.055 + 0.018 * Math.sin(k * 7 + s) + 0.012 * k, 9);
  M.tube([[X + 0.05, yt - 0.02, z - 0.09], [X + 0.09, yt + 0.01, z], [X + 0.05, yt - 0.02, z + 0.09]], 0.022, 7);
}
var bucket = (M, z, y, r) => M.xf(TRS2(X + 0.165, y, z, r, 0.03, -0.05), () => {
  M.mat({ a: "paint", b: "rust", blend: 0.3, grime: 0.5, dust: 0.2, tint: [0.6, 0.1, 0.07] });
  M.lathe([[0, 0], [0.088, 0], [0.092, 0.012], [0.136, 0.245], [0.144, 0.25], [0.14, 0.262], [0.13, 0.252], [0.085, 0.02], [0, 0.018]], 20);
  M.mat({ a: "rust", grime: 0.5, tint: [0.4, 0.37, 0.34] });
  M.tube([[0, 0.24, -0.135], [0, 0.33, -0.115], [0, 0.4, -0.05], [0, 0.415, 0], [0, 0.4, 0.05], [0, 0.33, 0.115], [0, 0.24, 0.135]], 4e-3, 5);
});
var plank = (M, a, b, t = [0.5, 0.46, 0.4]) => {
  M.mat({ a: "timber", grime: 0.6, dust: 0.3, tint: t });
  M.box(a, b, { bev: 6e-3 });
};
function crate(M, x, y, z, l, h, d, rot3, open) {
  M.xf(TRS2(x, y, z, rot3), () => {
    M.mat({ a: "timber", grime: 0.55, dust: 0.2, tint: [0.44, 0.42, 0.33] });
    const n = 2;
    for (let i = 0; i < n; i++) {
      const y0 = i * h / n + 2e-3, y1 = (i + 1) * h / n - 4e-3;
      for (const s of [0, 1]) M.box([s ? d - 0.016 : 0, y0, 0.016], [s ? d : 0.016, y1, l - 0.016], { bev: 5e-3 });
      for (const s of [0, 1]) M.box([0, y0, s ? l - 0.016 : 0], [d, y1, s ? l : 0.016], { bev: 5e-3 });
    }
    if (!open) M.box([-8e-3, h, -8e-3], [d + 8e-3, h + 0.016, l + 8e-3], { bev: 5e-3 });
    else M.box([0.02, h * 0.45, 0.02], [d - 0.02, h * 0.5, l - 0.02], { bev: 0 });
    for (const q of [0.18, 0.82]) for (const s of [0, 1]) M.box([s ? d : -0.014, -0, q * l - 0.035], [s ? d + 0.014 : 0, h, q * l + 0.035], { bev: 4e-3 });
    M.mat({ a: "rope", grime: 0.4 });
    for (const s of [0, 1]) M.tube([[d * 0.3, h * 0.66, s ? l : 0], [d * 0.35, h * 0.5, s ? l + 0.04 : -0.04], [d * 0.65, h * 0.5, s ? l + 0.04 : -0.04], [d * 0.7, h * 0.66, s ? l : 0]], 9e-3, 5);
  });
}
var shovel = (M, z, lean, k) => M.xf(TRS2(X + 0.2, 0, z, 0, lean, 0.115), () => {
  M.mat({ a: "timber", grime: 0.5, tint: [0.55, 0.47, 0.36] });
  M.tube([[0, 0.24, 0], [0, 1.18, 0]], 0.015, 7);
  M.tube([[0, 1.18, -0.055], [0, 1.185, 0.055]], 0.015, 7);
  M.mat({ a: "rust", grime: 0.6, dust: 0.35, tint: [0.42, 0.41, 0.4] });
  const N = 6;
  const b = M.nv;
  for (let j = 0; j <= N; j++) for (let i = 0; i <= N; i++) {
    const u = i / N * 2 - 1, t = j / N, w = 0.105 * (t < 0.35 ? Math.sqrt(1 - (1 - t / 0.35) ** 2 * 0.86) : 1), d = 0.022 * u * u;
    M.v(d, 0 + t * 0.27, u * w, 1, 0, -u * 0.4, u * 0.1, t * 0.27);
  }
  for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {
    const a = b + j * (N + 1) + i;
    M.quad(a, a + 1, a + N + 2, a + N + 1);
    M.quad(a + N + 1, a + N + 2, a + 1, a);
  }
});
function niche(M, z) {
  plank(M, [X - 0.01, 1.665, z - 0.78], [X + 0.44, 1.715, z + 0.78], [0.46, 0.41, 0.35]);
  for (const s of [-1, 1]) {
    const c = z + s * 0.71;
    plank(M, [X + 0.33, 0, c - 0.045], [X + 0.42, 1.665, c + 0.045], [0.5, 0.45, 0.38]);
    M.xf(TRS2(X + 0.02, 1.3, c, 0, 0, -0.86), () => {
      M.mat({ a: "timber", grime: 0.6, tint: [0.44, 0.39, 0.33] });
      M.box([0, -0.02, -0.03], [0.46, 0.03, 0.03], { bev: 5e-3 });
    });
  }
  M.mat({ a: "rust", grime: 0.5 });
  for (const s of [-1, 1]) M.box([X + 0.425, 1.6, z + s * 0.71 - 0.02], [X + 0.432, 1.7, z + s * 0.71 + 0.02], { bev: 0 });
}
function meshes(w) {
  const M = new Mesh3();
  for (const z of w ? [30] : [20, 40]) niche(M, z);
  if (w) {
    plank(M, [X, 1.8, 32.72], [X + 0.03, 1.91, 35.12]);
    for (let i = 0; i < 4; i++) {
      const z = 33 + i * 0.6;
      M.mat({ a: "rust", grime: 0.5 });
      M.tube([[X + 0.02, 1.87, z], [X + 0.1, 1.87, z], [X + 0.165, 1.845, z], [X + 0.175, 1.875, z]], 7e-3, 6);
      bucket(M, z, 1.44, 0.12 * Math.sin(i * 5));
    }
    plank(M, [X, 1.74, 26.45], [X + 0.028, 1.84, 28.75], [0.42, 0.39, 0.34]);
    for (const z of [26.7, 27.32, 27.95, 28.45]) {
      M.mat({ a: "timber", grime: 0.5 });
      M.tube([[X + 0.02, 1.79, z], [X + 0.1, 1.815, z]], 0.012, 6);
    }
    coat(M, 26.78, 1.8, 0.62, 1.05, 1.3, [0.31, 0.37, 0.42]);
    coat(M, 27.42, 1.79, 0.58, 0.98, 4.1, [0.27, 0.33, 0.38]);
    M.mat({ a: "burlap", grime: 0.55, tint: [0.5, 0.46, 0.34] });
    M.tube([[X + 0.09, 1.8, 27.95], [X + 0.06, 1.55, 27.84], [X + 0.05, 1.32, 27.8]], 0.01, 5);
    M.tube([[X + 0.09, 1.8, 27.95], [X + 0.06, 1.55, 28.08], [X + 0.05, 1.32, 28.12]], 0.01, 5);
    M.box([X + 0.01, 1.06, 27.79], [X + 0.09, 1.33, 28.13], { bev: 0.03 });
    M.box([X + 0.085, 1.17, 27.8], [X + 0.105, 1.335, 28.12], { bev: 9e-3 });
    M.mat({ a: "rope", grime: 0.4, tint: [0.5, 0.46, 0.38] });
    for (let k = 0; k < 6; k++) {
      const C = [], r = 0.2 + 0.012 * k, o = k * 0.7;
      for (let i = 0; i <= 22; i++) {
        const t = i / 22 * 6.2832;
        C.push([X + 0.05 + 0.012 * k + 8e-3 * Math.sin(t * 3 + o), 1.57 + Math.cos(t) * r * 1.15 - (r - 0.2), 28.45 + Math.sin(t) * r * 0.62]);
      }
      M.tube(C, 0.0105, 5, { cap: false });
    }
    crate(M, X + 0.02, 0, 30.98, 0.86, 0.26, 0.32, 0, true);
    crate(M, X + 0.02, 0, 28.62, 0.8, 0.3, 0.3, 0.03, false);
    crate(M, X + 0.03, 0.316, 28.7, 0.72, 0.24, 0.28, -0.05, true);
  } else {
    shovel(M, 25.35, 0.05);
    shovel(M, 25.05, -0.07);
    plank(M, [X + 0.02, 0, 24.55], [X + 0.05, 2.9, 24.72], [0.46, 0.42, 0.36]);
    plank(M, [X + 0.06, 0, 24.7], [X + 0.09, 2.6, 24.86], [0.52, 0.46, 0.38]);
    crate(M, X + 0.02, 0, 38.35, 0.8, 0.3, 0.32, 0.02, false);
    crate(M, X + 0.03, 0.316, 38.42, 0.72, 0.26, 0.3, -0.06, true);
    crate(M, X + 0.02, 0, 18.2, 0.86, 0.28, 0.32, 0, false);
  }
  return M;
}
var D = [[[0, 0, 1024, 256], [35.35, 2.98, 2.95], 1], [[0, 256, 128, 256], [25.9, 3.05, 0.52], 0], [[128, 256, 256, 256], [30.95, 2.62, 0.62], 1], [[384, 256, 512, 128], [29.35, 1.62, 0.52], 1]];
async function makeWall({ add, geo: geo3, mat: mat2, scene, tex }) {
  const t = await tex("wall.webp");
  t.anisotropy = 8;
  const dm = new MeshStandardNodeMaterial({ map: t, alphaTest: 0.45, roughness: 0.94 }), G3 = [];
  for (const w of [0, 1]) {
    const P = [], U = [], N = [], I = [];
    for (const [[x, y, a, b], [z, h, W], k] of D) if (k === w) {
      const H = W * b / a, n = P.length / 3;
      for (const [i, j] of [[0, 0], [1, 0], [1, 1], [0, 1]]) {
        P.push(X + 3e-3, h - j * H, z - i * W);
        U.push((x + i * a) / 1024, 1 - (y + j * b) / 512);
        N.push(1, 0, 0);
      }
      I.push(n, n + 3, n + 2, n, n + 2, n + 1);
    }
    const g = new BufferGeometry();
    g.setAttribute("position", new Float32BufferAttribute(P, 3));
    g.setAttribute("normal", new Float32BufferAttribute(N, 3));
    g.setAttribute("uv", new Float32BufferAttribute(U, 2));
    g.setIndex(I);
    const d = new Mesh(g, dm);
    d.receiveShadow = true;
    const q = new Group();
    q.add(d);
    q.add(add(geo3(meshes(w)), mat2, q));
    scene.add(q);
    G3.push(q);
  }
  return { state(s) {
    const on = s !== "street";
    G3[0].visible = on;
    G3[1].visible = s === "night" || s === "inside";
  } };
}

// src/world/rel/gen/flora.js
var PI = Math.PI;
var TAU2 = 2 * PI;
var sub2 = (a, b) => a.map((v, i) => v - b[i]);
var mix2 = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);
var unit = (a) => {
  const l = Math.hypot(...a);
  return a.map((v) => v / (l || 1));
};
function face2(M, P, back = false, uv = null) {
  const n = unit(cross(sub2(P[1], P[0]), sub2(P[2], P[0])));
  const emit = (rev) => {
    const ids = P.map((p, i) => M.v(...p, ...n.map((v) => rev ? -v : v), ...uv?.[i] || [p[0], p[1] + p[2]]));
    if (P.length === 3) M.tri(ids[0], ids[rev ? 2 : 1], ids[rev ? 1 : 2]);
    else if (rev) M.quad(ids[3], ids[2], ids[1], ids[0]);
    else M.quad(...ids);
  };
  emit(false);
  if (back) emit(true);
}
function surface(M, P, nu, nv, back = false) {
  for (let i = 0; i < nu; i++) for (let j = 0; j < nv; j++) {
    const a = i / nu, b = (i + 1) / nu, c = j / nv, d = (j + 1) / nv;
    face2(M, [P(a, c), P(b, c), P(b, d), P(a, d)], back);
  }
}
var wood = (M, c = 0.36, wet = 0) => M.mat({ a: "timber", b: "plank", blend: 0.24, grime: 0.48, wet, tint: [c, c * 0.88, c * 0.71] });
function board(M, a, b, width, thick, r) {
  const d = sub2(b, a), len = Math.hypot(...d), yaw = Math.atan2(-d[2], d[0]), roll = Math.atan2(d[1], Math.hypot(d[0], d[2]));
  M.xf(TRS(...a, yaw, 0, roll), () => {
    const w = width / 2, t = thick / 2, nick = r.r(0.012, 0.045), warp = r.r(-0.012, 0.012);
    const outline = [[0, -w + nick], [len - r.r(0, 0.025), -w], [len, w * 0.45], [len - nick, w], [nick, w], [0, w * 0.3]];
    const top = outline.map(([x, z]) => [x, t + warp * Math.sin(x / len * PI), z]);
    const bot = outline.map(([x, z]) => [x, -t, z]);
    for (let i = 1; i < 5; i++) {
      face2(M, [top[0], top[i + 1], top[i]], false, [[0, 0], [top[i + 1][0], top[i + 1][2]], [top[i][0], top[i][2]]]);
      face2(M, [bot[0], bot[i], bot[i + 1]]);
    }
    for (let i = 0; i < 6; i++) {
      const j = (i + 1) % 6;
      face2(M, [bot[j], bot[i], top[i], top[j]], false, [[bot[j][0], 0], [bot[i][0], 0], [top[i][0], thick], [top[j][0], thick]]);
    }
  });
}
function cord(M, P, r = 0.018, k = 4) {
  M.tube(P, r, k, { cap: false });
}
function coil(M, x, y, z, R = 0.23) {
  M.mat({ a: "rope", grime: 0.56, tint: [0.4, 0.34, 0.23] });
  const P = [];
  for (let i = 0; i <= 32; i++) {
    const a = i / 32 * TAU2 * 3, rr = R * (0.43 + 0.57 * i / 32);
    P.push([x + Math.cos(a) * rr, y + 0.012 * Math.sin(a * 2), z + Math.sin(a) * rr * 0.76]);
  }
  cord(M, P, 0.017, 4);
}
var LEAF = [[0, 1], [-0.29, 0.42], [-0.97, 0.54], [-0.62, 0.02], [-0.73, -0.57], [0, -0.46], [0.64, -0.54], [0.62, -0.04], [0.96, 0.62], [0.3, 0.43]];
var LEAF_TRI = (() => {
  const ids = LEAF.map((_, i) => i), out = [], turn = (a, b, c) => (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]);
  while (ids.length > 3) {
    let found = false;
    for (let j = 0; j < ids.length; j++) {
      const a = ids[(j + ids.length - 1) % ids.length], b = ids[j], c = ids[(j + 1) % ids.length];
      if (turn(LEAF[a], LEAF[b], LEAF[c]) <= 0) continue;
      if (ids.some((i) => i !== a && i !== b && i !== c && turn(LEAF[a], LEAF[b], LEAF[i]) >= 0 && turn(LEAF[b], LEAF[c], LEAF[i]) >= 0 && turn(LEAF[c], LEAF[a], LEAF[i]) >= 0)) continue;
      out.push([a, b, c]);
      ids.splice(j, 1);
      found = true;
      break;
    }
    if (!found) throw Error("leaf triangulation");
  }
  out.push(ids);
  return out;
})();
function hull(M, L, W, deep, r, big = false) {
  const sheer = (s) => 0.46 + (big ? 0.23 : 0.18) * Math.pow(Math.abs(s * 2 - 1), 3);
  const breadth = (s) => W * (1 - 0.48 * Math.pow(Math.abs(2 * s - 1), 3));
  const point = (s, t, side) => [(s - 0.5) * L, -deep + (sheer(s) + deep) * t, side * breadth(s) * (0.63 + 0.37 * Math.pow(t, 0.68))];
  const n = big ? 16 : 10;
  for (const side of [-1, 1]) {
    for (let j = 0; j < 5; j++) {
      const t0 = j / 5 + 7e-3, t1 = (j + 1) / 5 - 8e-3;
      M.mat({ a: "timber", b: "plank", blend: 0.32, wet: j < 2 ? 0.85 : 0.13, grime: j < 2 ? 0.75 : 0.48, tint: j < 2 ? [0.19, 0.18, 0.145] : [0.34 + j * 0.014, 0.29 + j * 0.012, 0.22 + j * 9e-3] });
      const P = (s, t) => {
        const q = point(s, t0 + (t1 - t0) * t, side);
        q[2] += side * (8e-3 * Math.sin(s * 19 + j * 1.8) + j * 4e-3);
        q[1] += 8e-3 * Math.sin(s * 26 + j);
        return q;
      };
      surface(M, (s, t) => side > 0 ? P(1 - s, t) : P(s, t), n, 1, true);
      M.mat({ a: "timber", grime: 0.57, wet: j < 2 ? 0.8 : 0.18, tint: [0.29, 0.25, 0.19] });
      surface(M, (s, t) => {
        const p = P(s, 1);
        p[2] -= side * t * 0.027;
        p[1] -= t * 0.016;
        return p;
      }, n, 1, true);
    }
    wood(M, 0.39, 0.25);
    const rail = [];
    for (let i = 0; i <= n; i++) {
      const p = point(i / n, 1, side);
      p[1] += 0.015;
      rail.push(p);
    }
    cord(M, rail, big ? 0.065 : 0.043, 6);
  }
  wood(M, 0.22, 0.8);
  surface(M, (s, t) => {
    const a = point(s, 0, -1), b = point(s, 0, 1);
    return mix2(a, b, t);
  }, n, 1, true);
  for (const s of [0, 1]) {
    const w = breadth(s), X2 = (s - 0.5) * L, h = sheer(s);
    for (let j = 0; j < 4; j++) {
      const a = -deep + (h + deep) * j / 4 + 7e-3, b = -deep + (h + deep) * (j + 1) / 4 - 5e-3;
      wood(M, j < 2 ? 0.24 : 0.36, j < 2 ? 0.8 : 0.2);
      face2(M, [[X2, a, -w * (0.63 + 0.37 * j / 4)], [X2, a, w * (0.63 + 0.37 * j / 4)], [X2, b, w * (0.63 + 0.37 * (j + 1) / 4)], [X2, b, -w * (0.63 + 0.37 * (j + 1) / 4)]], true, [[0, a], [w * 2, a], [w * 2, b], [0, b]]);
    }
    wood(M, 0.39, 0.2);
    board(M, [X2, h + 0.04, -w - 0.05], [X2 + 0.012, h + 0.04, w + 0.05], big ? 0.17 : 0.11, 0.07, r);
  }
  return { point, breadth, sheer };
}
function basket(M, x, y, z, r, scale = 1) {
  M.xf(TRS(x, y, z, r.r(-0.15, 0.15), r.r(-0.035, 0.035), 0, scale), () => {
    M.mat({ a: "burlap", b: "rope", blend: 0.3, grime: 0.55, tint: [0.46, 0.36, 0.2] });
    M.lathe([[0.17, 0], [0.23, 0.07], [0.29, 0.34], [0.27, 0.4], [0.246, 0.39], [0.259, 0.34], [0.19, 0.07]], 10);
    M.mat({ a: "rope", grime: 0.4, tint: [0.42, 0.31, 0.17] });
    for (const yy of [0.12, 0.4]) {
      const P = [];
      for (let i = 0; i <= 8; i++) {
        const a = i / 8 * TAU2;
        P.push([Math.cos(a) * (yy === 0.12 ? 0.245 : 0.278), yy, Math.sin(a) * (yy === 0.12 ? 0.245 : 0.278)]);
      }
      cord(M, P, 9e-3, 3);
    }
    for (let i = 0; i < 6; i++) {
      const a = i / 6 * TAU2;
      cord(M, [[0.2 * Math.cos(a), 0.04, 0.2 * Math.sin(a)], [0.29 * Math.cos(a), 0.34, 0.29 * Math.sin(a)]], 7e-3, 3);
    }
    M.mat({ a: "burlap", grime: 0.62, tint: [0.34, 0.3, 0.21] });
    surface(M, (s, t) => [(s - 0.5) * 0.43, 0.35 + 0.055 * Math.sin(s * 7 + t * 5), (t - 0.5) * 0.43], 3, 3, true);
  });
}
function sampan(M, x, y, z, yaw, L = 7, o = { roof: true, seed: 1 }) {
  const r = rng(o.seed ?? 1);
  M.xf(TRS(x, y, z, yaw), () => {
    const W = 1.02, deep = 0.34, { breadth } = hull(M, L, W, deep, r);
    wood(M, 0.34, 0.23);
    for (let j = 0; j < 8; j++) {
      const zz = (j - 3.5) * 0.18, xx = L * (0.35 - 0.06 * Math.abs(zz));
      board(M, [-xx + r.r(0, 0.06), -0.02 + r.r(-8e-3, 0.01), zz], [xx - r.r(0, 0.08), -0.01 + r.r(-8e-3, 0.01), zz + r.r(-0.014, 0.014)], 0.167, 0.037, r);
    }
    for (const s of [-0.29, 0, 0.29]) {
      wood(M, 0.4);
      const xx = s * L, w = breadth(s + 0.5) * 0.92;
      board(M, [xx, 0.32, -w], [xx + r.r(-0.02, 0.02), 0.335, w], 0.21, 0.055, r);
    }
    for (let j = 0; j < 3; j++) {
      wood(M, 0.36);
      board(M, [-L * 0.47, 0.49, (j - 1) * 0.22], [-L * 0.32 + r.r(-0.06, 0.04), 0.48, (j - 1) * 0.22], 0.205, 0.045, r);
    }
    wood(M, 0.3, 0.3);
    for (const s of [0.19, 0.42, 0.64, 0.82]) for (const side of [-1, 1]) cord(M, [[(s - 0.5) * L, 0, side * breadth(s) * 0.66], [(s - 0.5) * L, 0.21, side * breadth(s) * 0.84], [(s - 0.5) * L, 0.46, side * breadth(s) * 0.96]], 0.025, 4);
    for (const side of [-1, 1]) {
      wood(M, 0.36);
      const xx = -L * 0.49;
      board(M, [xx, 0.52, side * 0.52], [xx - 0.18, 0.91, side * 0.66], 0.135, 0.065, r);
    }
    if (o.roof !== false) {
      const length = L * 0.43, start = -L * 0.21;
      const arch = (xx, t, panel) => {
        const a = t * PI, z2 = -0.88 * Math.cos(a), sag = 0.055 * Math.sin((xx - start) / length * PI);
        return [xx, 0.57 + 1.15 * Math.sin(a) - sag + 0.018 * Math.sin(t * 33 + panel), z2];
      };
      for (let panel = 0; panel < 3; panel++) {
        const a = start + panel * length / 3 - 0.045, b = start + (panel + 1) * length / 3 + 0.045;
        M.mat({ a: "burlap", b: "rope", blend: 0.12, grime: 0.43, tint: [0.56 - panel * 0.025, 0.45 - panel * 0.02, 0.28 - panel * 0.015] });
        surface(M, (s, t) => {
          const xx = a + (b - a) * s, q = arch(xx, t, panel);
          q[1] += 0.025 * (panel % 2) - 0.022 * Math.sin(s * PI);
          if (t === 0 || t === 1) q[1] += 0.018 * Math.sin(s * 29 + panel);
          return q;
        }, 3, 8, true);
      }
      wood(M, 0.5);
      for (let j = 0; j < 3; j++) {
        const xx = start + j * length / 2, P = [];
        for (let i = 0; i <= 10; i++) {
          const p = arch(xx, i / 10, 0);
          p[1] -= 0.035;
          P.push(p);
        }
        cord(M, P, 0.019, 4);
      }
      for (const t of [0.14, 0.35, 0.65, 0.86]) {
        const P = [];
        for (let i = 0; i < 4; i++) {
          const p = arch(start + length * i / 3, t, 0);
          p[1] -= 0.045;
          P.push(p);
        }
        cord(M, P, 0.012, 4);
      }
      M.mat({ a: "rope", grime: 0.46, tint: [0.43, 0.34, 0.2] });
      for (let i = 0; i < 12; i++) {
        const side = i % 2 === 0 ? 0 : 1, xx = start + length * r();
        const p = arch(xx, side, 0);
        cord(M, [p, [xx + r.r(-0.025, 0.025), p[1] - r.r(0.05, 0.14), p[2] + r.r(-0.025, 0.025)]], 35e-4, 3);
      }
    }
    wood(M, 0.4);
    cord(M, [[-L * 0.41, 0.45, 0.47], [-L * 0.41, 0.84, 0.47]], 0.028, 6);
    cord(M, [[-L * 0.29, 0.84, 0.22], [-L * 0.43, 0.84, 0.47], [-L * 0.67, 0.72, 0.83], [-L * 0.88, 0.39, 1.1]], (s) => 0.027 - 8e-3 * s, 6);
    board(M, [-L * 0.75, 0.59, 0.94], [-L * 0.96, 0.25, 1.22], 0.21, 0.026, r);
    wood(M, 0.51);
    cord(M, [[-L * 0.15, 0.52, -0.88], [L * 0.53, 0.63, -0.77]], 0.022, 5);
    for (let i = 0; i < 6; i++) {
      const xx = -L * 0.15 + L * 0.68 * i / 6;
      cord(M, [[xx, 0.52 + i * 0.018, -0.88 + i * 0.018], [xx + 0.022, 0.52 + i * 0.018, -0.88 + i * 0.018]], 0.027, 5);
    }
    coil(M, L * 0.28, 0.37, 0.12, 0.21);
    basket(M, -L * 0.29, 0.02, -0.37, r, 0.85);
    basket(M, L * 0.18, 0.02, -0.4, r, 0.68);
    M.mat({ a: "rope", grime: 0.68, wet: 0.65, tint: [0.3, 0.26, 0.18] });
    for (let j = 0; j < 5; j++) cord(M, [[L * 0.27 + j * 0.025, 0.43, 1.03], [L * 0.25 + j * 0.025, 0.18, 1.09], [L * 0.3 + j * 0.025, 0.08, 1.1], [L * 0.35 + j * 0.025, 0.18, 1.1], [L * 0.33 + j * 0.025, 0.43, 1.03]], 0.022, 4);
    cord(M, [[L * 0.46, 0.57, 0.31], [L * 0.56, 0.3, 0.55], [L * 0.7, 0.05, 0.68], [L * 0.83, 0.015, 0.7]], 0.02, 4);
  });
}

// src/world/rel/gen/lane.js
var TAU3 = Math.PI * 2;
var mat = (M, a, tint = [0.5, 0.5, 0.5], o = {}) => M.mat({ a, grime: 0.55, dust: 0.16, tint, ...o });
var rod = (M, a, b, r = 0.015, k = 5) => M.tube([a, b], r, k, { cap: false });
function plank2(M, w, h, d, seed = 0) {
  const r = rng(seed), P = [[-w / 2, -h / 2], [w / 2, -h / 2], [w / 2, h / 2 - h * r.r(0.035, 0.12)], [w / 2 - w * r.r(0.08, 0.22), h / 2], [-w / 2, h / 2]];
  extrude(M, P, -d / 2, d / 2);
}
function extrude(M, P, z0, z1) {
  const vertical = Math.max(...P.map((p) => p[1])) - Math.min(...P.map((p) => p[1])) > Math.max(...P.map((p) => p[0])) - Math.min(...P.map((p) => p[0]));
  const uv = (p) => vertical ? [p[1], p[0] + (p[2] || 0)] : [p[0], p[1] + (p[2] || 0)];
  for (const [z, sg] of [[z0, -1], [z1, 1]]) {
    const ids = P.map((p) => M.v(p[0], p[1], z, 0, 0, sg, ...uv(p)));
    for (let i = 1; i < P.length - 1; i++) sg > 0 ? M.tri(ids[0], ids[i], ids[i + 1]) : M.tri(ids[0], ids[i + 1], ids[i]);
  }
  for (let i = 0; i < P.length; i++) {
    const a = P[i], b = P[(i + 1) % P.length], n = [b[1] - a[1], a[0] - b[0], 0], ids = [[...a, z0], [...b, z0], [...b, z1], [...a, z1]].map((p) => M.v(...p, ...n, ...uv(p)));
    M.quad(...ids);
  }
}
function cloth(M, nu, nv, F, uv = (s, t) => [s, t], keep = null) {
  const P = (s, t) => F(Math.max(0, Math.min(1, s)), Math.max(0, Math.min(1, t)));
  for (const side of [1, -1]) {
    const base = M.nv;
    for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) {
      const s = i / nu, t = j / nv, p = P(s, t), a = P(s - 1e-3, t), b = P(s + 1e-3, t), c = P(s, t - 1e-3), d = P(s, t + 1e-3), n = cross(b.map((v, k) => v - a[k]), d.map((v, k) => v - c[k]));
      M.v(...p, ...n.map((v) => v * side), ...uv(s, t), 1);
    }
    for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) {
      if (keep && !keep((i + 0.5) / nu, (j + 0.5) / nv)) continue;
      const a = base + j * (nu + 1) + i, b = a + 1, c = a + nu + 2, d = a + nu + 1;
      side > 0 ? M.quad(a, b, c, d) : M.quad(d, c, b, a);
    }
  }
}
function ring2(M, c, r, t, n = 16, bend = 0) {
  const P = [];
  for (let i = 0; i <= n; i++) {
    const a = i / n * TAU3, R = r * (1 + bend * Math.sin(3 * a));
    P.push([c[0] + Math.cos(a) * R, c[1] + Math.sin(a) * R, c[2] + bend * 0.12 * Math.sin(2 * a)]);
  }
  M.tube(P, t, 4, { cap: false });
}
function rickshaw(M, seed) {
  const r = rng(seed);
  mat(M, "char", [0.3, 0.26, 0.23]);
  for (const sx of [-1, 1]) {
    rod(M, [sx * 0.38, 0.45, -0.6], [sx * 0.39, 0.43, 0.55], 0.037, 5);
    const P = [[sx * 0.38, 0.44, 0.18], [sx * 0.43, 0.42, 0.72], [sx * 0.46, 0.33, 1.25], [sx * 0.49, 0.38, sx < 0 ? 1.65 : 1.05]];
    M.tube(P, 0.029, 5, { cap: false });
  }
  mat(M, "rust", [0.24, 0.22, 0.19]);
  rod(M, [-0.65, 0.47, -0.25], [0.65, 0.47, -0.25], 0.035, 6);
  const wheel2 = (cx, cy, cz, bent) => {
    M.xf(TRS(cx, cy, cz, 0, bent ? 1.47 : 0, bent ? 0.18 : 0), () => {
      mat(M, "paint", [0.085, 0.075, 0.061]);
      ring2(M, [0, 0, 0], 0.475, 0.025, 24, bent ? 0.17 : 0);
      mat(M, "rust", [0.3, 0.26, 0.21]);
      ring2(M, [0, 0, 0], 0.44, 0.012, 24, bent ? 0.17 : 0);
      rod(M, [0, 0, -0.07], [0, 0, 0.07], 0.055, 8);
      for (let i = 0; i < 16; i++) {
        const a = i / 16 * TAU3, R = 0.44 * (1 + (bent ? 0.17 : 0) * Math.sin(3 * a));
        rod(M, [0, 0, i % 2 ? 0.03 : -0.03], [Math.cos(a) * R, Math.sin(a) * R, (bent ? 0.02 : 0) * Math.sin(2 * a)], 7e-3, 3);
      }
    });
  };
  M.xf(TRS(-0.61, 0.49, -0.26, Math.PI / 2), () => wheel2(0, 0, 0, false));
  wheel2(0.92, 0.1, -0.12, true);
  mat(M, "plank", [0.26, 0.22, 0.18], { b: "char", blend: 0.58 });
  for (let i = 0; i < 6; i++) M.xf(TRS(0, 0.5 + r.r(-8e-3, 8e-3), -0.5 + i * 0.15, r.r(-0.03, 0.03)), () => plank2(M, 0.8 - r.r(0, 0.06), 0.045, 0.135, seed + i));
  for (const sx of [-1, 1]) M.xf(TRS(sx * 0.42, 0.7, -0.08, 0, 0, sx * 0.07), () => plank2(M, 0.055, 0.4, 0.67, seed + sx));
  for (let i = 0; i < 4; i++) M.xf(TRS((i - 1.5) * 0.18, 0.85, -0.56, 0, 0.12, r.r(-0.04, 0.04)), () => plank2(M, 0.16, 0.63 - r.r(0, 0.12), 0.045, seed + 20 + i));
  mat(M, "rust", [0.25, 0.22, 0.18]);
  for (let j = 0; j < 3; j++) {
    const P = [];
    for (let i = 0; i <= 10; i++) {
      const a = i / 10 * Math.PI;
      P.push([-0.46 * Math.cos(a), 0.79 + 0.54 * Math.sin(a) * (0.42 + j * 0.12), -0.57 + j * 0.13 + 0.3 * Math.sin(a)]);
    }
    M.tube(P, 0.012, 5, { cap: false });
  }
  mat(M, "burlap", [0.24, 0.19, 0.14], { b: "char", blend: 0.6 });
  cloth(M, 10, 6, (s, t) => [-0.44 + 0.88 * s, 0.94 + 0.15 * Math.sin(s * Math.PI) - 0.21 * t + 0.045 * Math.sin(s * 23 + t * 7), -0.5 + 0.48 * t], (s, t) => [s * 0.88, t * 0.48], (s, t) => !(s > 0.35 && s < 0.58 && t > 0.35) && !(s > 0.8 && t > 0.65));
}

// src/props/ch2.js
var V = Vector3;
var PI2 = Math.PI;
var cl2 = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
var sm2 = (a, b, x) => {
  const t = cl2((x - a) / (b - a));
  return t * t * (3 - 2 * t);
};
var lerp = (a, b, k) => a + (b - a) * k;
var geo = (M) => wind(meshGeo(M));
var rnd = (s) => {
  let a = s >>> 0;
  return () => {
    a = a + 1831565813 | 0;
    let t = Math.imul(a ^ a >>> 15, 1 | a);
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  };
};
var G2 = GAP2;
var ST = STEPS;
var FHc = FH;
var LAMP = [8.2, G2.y0, 53.7];
var BRICK = 0.055;
function surf(M, nu, nv, f, { out = [0, 0.05, 0], inn = false, o = null, ku = 0.5, kv = 0.5 } = {}) {
  const b = M.nv, e = 1e-3;
  for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) {
    const u = i / nu, v = j / nv, p = f(u, v), a = f(u - e, v), c = f(u + e, v), d = f(u, cl2(v - e)), g = f(u, cl2(v + e));
    const x = [0, 1, 2].map((k) => c[k] - a[k]), y = [0, 1, 2].map((k) => g[k] - d[k]);
    let n = [x[1] * y[2] - x[2] * y[1], x[2] * y[0] - x[0] * y[2], x[0] * y[1] - x[1] * y[0]];
    const l = Math.hypot(...n) || 1;
    n = n.map((q) => q / l);
    if (n[0] * (p[0] - out[0]) + n[1] * (p[1] - out[1]) + n[2] * (p[2] - out[2]) < 0 !== inn) n = n.map((q) => -q);
    if (l < 1e-9) n = [0, inn ? -1 : 1, 0];
    M.v(...p, ...n, u * ku, v * kv, 1, o ? o(u, v) : null);
  }
  for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) {
    const a = b + j * (nu + 1) + i;
    M.quad(a, a + 1, a + nu + 2, a + nu + 1);
  }
}
function helmMesh(hole) {
  const M = new Mesh3(), T = [0.21, 0.225, 0.205];
  const wear = (u, v) => ({ blend: cl2(0.1 + 0.55 * sm2(0.955, 1, v) + 0.38 * Math.max(0, fbm2(u * 21, v * 13, 3, 3) - 0.52) * 2.4 + 0.25 * sm2(0.12, 0, v)), tint: T.map((t) => t * (0.92 + 0.16 * fbm2(u * 9, v * 7, 1, 2))), grime: 0.45 });
  M.mat({ a: "paint", b: "rust", grime: 0.45, tint: T });
  surf(M, 56, 30, (u, v) => helmP(u * PI2 * 2, v), { o: wear, ku: 0.8, kv: 0.28 });
  M.mat({ a: "paint", b: "rust", blend: 0.25, grime: 0.7, tint: [0.17, 0.175, 0.16] });
  surf(M, 48, 20, (u, v) => helmP(u * PI2 * 2, v, -18e-4), { inn: true, ku: 0.8, kv: 0.28 });
  M.mat({ a: "rust", b: "paint", blend: 0.35, grime: 0.3, tint: [0.3, 0.3, 0.28] });
  {
    const P = [];
    for (let i = 0; i <= 56; i++) P.push(helmP(i / 56 * PI2 * 2, 1));
    M.tube(P, 19e-4, 5, { cap: false });
  }
  for (const a of [-1.02, 1.02, PI2]) {
    const p = helmP(a, 0.735), n = [Math.sin(a), 0.18, -Math.cos(a)];
    M.xf(TRS2(p[0], p[1], p[2]), () => M.lathe([[52e-4, -1e-3], [46e-4, 12e-4], [26e-4, 24e-4], [0, 28e-4]].map(([r, y]) => [r, y]), 10));
    void n;
  }
  M.mat({ a: "burlap", b: "char", blend: 0.35, grime: 0.6, tint: [0.33, 0.24, 0.16] });
  for (const q of [false, true]) surf(M, 40, 2, (u, v) => {
    const a = u * PI2 * 2;
    return [Math.sin(a) * (0.1055 + (q ? -15e-4 : 0)), 0.03 + 0.034 * v, -Math.cos(a) * (0.1305 + (q ? -15e-4 : 0))];
  }, { inn: q });
  for (let i = 0; i < 8; i++) {
    const a0 = (i + 0.5) / 8 * PI2 * 2;
    surf(M, 4, 6, (u, v) => {
      const w = (0.04 - 0.024 * v * v) * (u - 0.5) * 2, a = a0 + w / 0.12, k = Math.sin((1 - v * 0.78) * PI2 / 2);
      return [Math.sin(a) * 0.1035 * k, 0.062 + 0.075 * Math.sin(v * PI2 / 2 * 0.95), -Math.cos(a) * 0.1285 * k];
    }, { inn: true });
  }
  M.mat({ a: "burlap", b: "char", blend: 0.3, grime: 0.6, tint: [0.3, 0.22, 0.15] });
  for (const s of [-1, 1]) {
    const w = 85e-4;
    surf(M, 2, 12, (u, v) => {
      const x = s * (0.108 + 0.03 * Math.sin(v * 2.4)), y = 0.045 - 0.052 * Math.min(1, v * 1.7), z = -0.012 + 0.1 * Math.max(0, v - 0.45) + (u - 0.5) * 2 * w;
      return [x + (u - 0.5) * 4e-3 * s, y + 4e-3, z];
    });
  }
  if (hole) for (const [a, v, r] of [[0.26, 0.6, 62e-4], [PI2 - 0.33, 0.63, 0.0105]]) {
    const p = helmP(a, v), q = helmP(a, v, 2e-3), n = new V(Math.sin(a) / 0.1165, (p[1] - 0.052) / 0.0135 * 0.9, -Math.cos(a) / 0.1425).normalize(), t1 = new V(0, 1, 0).cross(n).normalize(), t2 = n.clone().cross(t1), rr = rnd(r * 1e5 | 0), ring3 = (R, h, o) => {
      const b = M.nv;
      for (let i = 0; i <= 14; i++) {
        const g = i / 14 * PI2 * 2, k = R * (1 + 0.18 * Math.sin(g * 3 + r * 900) + 0.1 * Math.sin(g * 7));
        M.v(...[0, 1, 2].map((c2) => p[c2] + t1.getComponent(c2) * Math.cos(g) * k + t2.getComponent(c2) * Math.sin(g) * k + n.getComponent(c2) * h), n.x, n.y, n.z, Math.cos(g) * 0.02, Math.sin(g) * 0.02, 1, o);
      }
      return b;
    };
    void q;
    void rr;
    M.mat({ a: "rust", tint: [0.62, 0.6, 0.56], grime: 0.05 });
    const A = ring3(r * 1.7, 4e-4, null), B = ring3(r * 1.05, r > 8e-3 ? 32e-4 : 12e-4, null);
    for (let i = 0; i < 14; i++) M.quad(A + i, A + i + 1, B + i + 1, B + i);
    M.mat({ a: "char", tint: [0.02, 0.02, 0.02], grime: 1 });
    const C = ring3(r, r > 8e-3 ? 3e-3 : 1e-3, null), c = M.v(p[0] + n.x * 1e-3, p[1] + n.y * 1e-3, p[2] + n.z * 1e-3, n.x, n.y, n.z, 0, 0, 1);
    for (let i = 0; i < 14; i++) M.tri(C + i, C + i + 1, c);
  }
  return M;
}
function jpMesh() {
  const M = new Mesh3(), T = [0.34, 0.315, 0.215], PF = [[0, 0.172], [0.03, 0.169], [0.058, 0.158], [0.082, 0.139], [0.1, 0.112], [0.11, 0.082], [0.115, 0.052], [0.117, 0.03], [0.121, 0.016], [0.13, 6e-3], [0.139, 0]], at = (v) => {
    const f = v * (PF.length - 1), i = Math.min(PF.length - 2, f | 0), u = f - i, h = (k) => {
      const p0 = PF[Math.max(0, i - 1)][k], p1 = PF[i][k], p2 = PF[i + 1][k], p3 = PF[Math.min(PF.length - 1, i + 2)][k];
      return 0.5 * (2 * p1 + (p2 - p0) * u + (2 * p0 - 5 * p1 + 4 * p2 - p3) * u * u + (3 * p1 - p0 - 3 * p2 + p3) * u * u * u);
    };
    return [Math.max(0, h(0)), h(1)];
  };
  const P = (u, v, off = 0) => {
    const [r, y] = at(v), a = u * PI2 * 2, R = Math.max(0, r + off * (v > 0.1 ? 1 : 0));
    return [Math.sin(a) * R, y + (v < 0.5 ? off : 0), -Math.cos(a) * R * 1.16];
  };
  M.mat({ a: "paint", b: "rust", grime: 0.5, tint: T });
  surf(M, 48, 28, (u, v) => P(u, v), { o: (u, v) => ({ blend: cl2(0.14 + 0.6 * sm2(0.95, 1, v) + 0.5 * Math.max(0, fbm2(u * 17, v * 11, 9, 3) - 0.5) * 2.2), tint: T.map((t) => t * (0.9 + 0.2 * fbm2(u * 8, v * 6, 4, 2))), grime: 0.5 }), ku: 0.8, kv: 0.3 });
  M.mat({ a: "burlap", b: "char", blend: 0.4, grime: 0.7, tint: [0.26, 0.2, 0.14] });
  surf(M, 40, 16, (u, v) => P(u, v * 0.94, -4e-3), { inn: true, ku: 0.8, kv: 0.3 });
  M.mat({ a: "rust", b: "paint", blend: 0.4, grime: 0.4, tint: [0.33, 0.31, 0.26] });
  {
    const Q = [];
    for (let i = 0; i <= 48; i++) Q.push(P(i / 48, 1));
    M.tube(Q, 18e-4, 5, { cap: false });
  }
  M.mat({ a: "rust", tint: [0.62, 0.5, 0.24], grime: 0.25 });
  {
    const p = P(0, 0.6), c = M.v(p[0], p[1], p[2] - 65e-4, 0, 0.3, -1, 0, 0);
    const S2 = [];
    for (let i = 0; i < 10; i++) {
      const a = i / 10 * PI2 * 2, r = i % 2 ? 56e-4 : 0.0135;
      S2.push(M.v(p[0] + Math.sin(a) * r, p[1] + Math.cos(a) * r * 0.96, p[2] - 22e-4 + (Math.cos(a) * r > 0 ? 35e-4 : -5e-4) * Math.abs(Math.cos(a)), Math.sin(a) * 0.6, 0.3 + Math.cos(a) * 0.6, -1, 0, 0));
    }
    for (let i = 0; i < 10; i++) M.tri(c, S2[i], S2[(i + 1) % 10]);
  }
  M.mat({ a: "burlap", grime: 0.6, tint: [0.4, 0.35, 0.25] });
  for (const s of [-1, 1]) surf(M, 2, 14, (u, v) => {
    const w = (u - 0.5) * 0.02;
    return [s * (0.112 + 0.045 * Math.sin(v * 2.2)), 0.03 - 0.034 * Math.min(1, v * 2) + 4e-3, -0.02 + w + 0.12 * v * v];
  });
  return M;
}
function poleMesh() {
  const M = new Mesh3();
  M.mat({ a: "timber", grime: 0.45, tint: [0.52, 0.4, 0.24] });
  const hz = (z) => {
    const k = 1 - 0.26 * Math.pow(Math.abs(z / 1.55 * 2 - 1), 2.2);
    return [0.0205 * k, 0.0118 * k];
  }, pw = (x) => Math.sign(x) * Math.pow(Math.abs(x), 0.72);
  surf(M, 14, 30, (u, v) => {
    const z = v * 1.55, [a, b] = hz(z), t = u * PI2 * 2;
    return [pw(Math.cos(t)) * a, pw(Math.sin(t)) * b - 0.01 * Math.sin(v * PI2), z];
  }, { out: [0, 0, 0.775], ku: 0.1, kv: 1.55 });
  return M;
}
var SK = {};
var sk = (k, hi) => SK[k + (hi ? "h" : "")] || (SK[k + (hi ? "h" : "")] = hi ? sackMesh(k + 1, 34, 22).finish() : sackMesh(k + 1, 17, 12).finish());
function pack(M, l, hi) {
  const c = [1, 0.92, 1.06, 0.88][l.k & 3], w = 0.92 + 0.14 * (l.k * 7 % 5 / 5);
  M.add(sk(l.k & 3, hi), TRS2(l.x, l.y, l.z, l.ry || 0, l.rx || 0, l.rz || 0, l.sx || 1, l.sy || 1, l.sz || 1), { tint: [c * w, c * w * 0.985, c * w * 0.96] });
}
function gapSacks(half) {
  const M = new Mesh3(), r = rnd(half ? 61 : 60), j = (s) => (r() - 0.5) * s, zc = 53.86, pt = 0.216;
  let k = 0;
  const add = (x, y, z, ry, o = {}, hi) => pack(M, { x, y, z, ry: ry + j(0.1), rx: j(0.05), rz: j(0.05), k: k++, sx: 0.99 + r() * 0.07, sy: 1.02 + r() * 0.1, sz: 1 + r() * 0.08, ...o }, hi);
  for (let l = 0; l < 3; l++) {
    const y = G2.y0 - 0.038 - (3 - l) * pt + 6e-3;
    if (l === 1) for (const s of [-1, 1]) for (let i = 0; i < 5; i++) add(6.62 + i * 0.8, y, zc + s * 0.235, 0);
    else for (let i = 0; i < 8; i++) add(6.48 + i * 0.505 + j(0.03), y + (l === 2 ? j(0.012) : 0), zc, PI2 / 2 + (r() < 0.5 ? PI2 : 0), { sx: 1.03 }, l === 2 && i > 0 && i < 7);
  }
  for (const [x, n] of [[6.42, 3], [10.08, 3]]) for (let l = 0; l < n; l++) add(x + j(0.05), l * 0.212 - 0.01, 53.28 + j(0.04), l % 2 ? PI2 / 2 : 0 + j(0.1), {}, false);
  const side = (xs, n, y0 = G2.y0 - 0.012) => {
    for (let l = 0; l < n; l++) for (const x of xs) add(x + j(0.03), y0 + l * 0.243, zc + j(0.03), PI2 / 2, { sy: 1.36 });
  };
  M.mat({ a: "timber", b: "char", blend: 0.12, grime: 0.6, tint: [0.34, 0.3, 0.25] });
  if (!half) {
    side([6.5, 6.78], 2);
    side([9.62, 9.98], 2);
    M.box([6.16, G2.y1, 53.5], [10.34, G2.y1 + 0.1, 53.7], { bev: 8e-3, seg: 0.5 });
    M.box([6.22, G2.y1, 53.98], [10.28, G2.y1 + 0.09, 54.16], { bev: 8e-3, seg: 0.5 });
    for (let l = 0; l < 5; l++) {
      const y = G2.y1 + 0.085 + l * pt, x0 = 6.44 + (l === 4 ? 0.5 : l === 3 ? 0.12 : 0), x1 = 10.12 - (l === 4 ? 0.9 : l === 3 ? 0.22 : 0);
      if (l % 2) for (const s of [-1, 1]) for (let x = x0 + 0.2; x < x1; x += 0.83) add(x + j(0.05), y + j(0.015), zc + s * 0.23, 0);
      else for (let x = x0; x <= x1; x += 0.505) add(x + j(0.04), y + j(0.02), zc + j(0.04), PI2 / 2);
    }
  } else {
    side([6.5], 2);
    side([9.98], 1);
    add(9.6, G2.y0 - 0.01, zc + 0.1, PI2 / 2 + 0.3, { rz: -0.12 });
    M.xf(TRS2(8.3, 1.735, 53.66, -0.1, 0, -0.15), () => M.box([-2.05, -0.05, -0.1], [1.95, 0.05, 0.1], { bev: 8e-3, seg: 0.5 }));
    for (const [x, y, z, ry, rx, rz] of [[6.5, 1.9, 53.86, 1.5, 0, 0], [6.95, 1.89, 53.9, 1.7, 0.05, 0.12], [6.6, 2.11, 53.85, 1.4, 0, 0.05], [6.9, 2.08, 53.8, 0.2, 0.1, 0.2]]) add(x, y, z, ry, { rx, rz, sy: 1.3 });
    for (const [x, y, z, ry, rx, rz] of [[9.35, -0.01, 52.75, 0.5, 0, 0], [10.05, -0.01, 52.55, 1.9, 0, 0.04], [9.75, 0.19, 52.8, 1.2, 0.12, 0.1], [10.35, 0, 53.05, 0.1, 0, 0], [9.05, 0, 52.15, 2.6, 0, -0.05], [10.5, 0.2, 52.9, 0.8, -0.1, 0.12], [7, -0.01, 52.95, 2.2, 0, 0], [8.9, 0, 54.9, 0.6, 0, 0], [9.7, 0, 55.2, 2, 0, 0], [9.3, 0.2, 54.95, 1.2, 0.1, 0], [7.7, 0, 55, 0.1, 0, 0]]) add(x, y, z, ry, { rx, rz });
  }
  const by = G2.y0;
  for (const [z0, z1, a] of [[53.5, 53.695, 0.43], [53.7, 53.9, 0.38]]) {
    M.mat({ a: "plank", grime: 0.6, tint: [a, a * 0.9, a * 0.76] });
    M.xf(TRS2(8.42, by - 0.013, (z0 + z1) / 2, (z0 - 53.6) * 0.12), () => M.box([-0.62, -0.013, -(z1 - z0) / 2 + 4e-3], [0.6, 0.013, (z1 - z0) / 2 - 4e-3], { bev: 3e-3, seg: 0.3 }));
  }
  return M;
}
function brick(M, x, y, z, ry, t = [0.42, 0.22, 0.16]) {
  M.mat({ a: "redbrick", b: "plaster", blend: 0.18, grime: 0.55, tint: t });
  M.xf(TRS2(x, y, z, ry), () => M.box([-0.057, 0, -0.119], [0.057, BRICK, 0.119], { bev: 45e-4, seg: 0.06 }));
}
function lampMesh() {
  const M = new Mesh3();
  M.mat({ a: "paint", b: "rust", blend: 0.55, grime: 0.6, tint: [0.36, 0.31, 0.22] });
  M.lathe([[0, 0], [0.036, 0], [0.0375, 3e-3], [0.0375, 0.034], [0.034, 0.04], [0.016, 0.046], [0.0125, 0.048], [0.0125, 0.058], [0.0145, 0.059], [0.0145, 0.064], [6e-3, 0.066], [6e-3, 0.072], [0, 0.072]], 28);
  M.lathe([[0.0385, 8e-3], [0.0392, 0.01], [0.0385, 0.012]], 28);
  M.lathe([[0.0385, 0.029], [0.0392, 0.031], [0.0385, 0.033]], 28);
  {
    const P = [];
    for (let i = 0; i <= 12; i++) {
      const a = -1.35 + i / 12 * 2.7;
      P.push([0.036 + 0.02 * Math.cos(a), 0.02 + 0.015 * Math.sin(a), 0]);
    }
    M.tube(P, 22e-4, 6);
  }
  M.mat({ a: "char", tint: [0.1, 0.09, 0.08], grime: 0.9 });
  M.tube([[0, 0.068, 0], [6e-4, 0.082, 4e-4]], 34e-4, 7);
  return M;
}
function crateMesh(k = 1) {
  const M = new Mesh3(), W = 0.42 * k, H = 0.26 * k, D2 = 0.29 * k, r = rnd(8);
  for (const s of [-1, 1]) for (let i = 0; i < 4; i++) {
    const y0 = -H + i * H / 2 + 4e-3, y1 = -H + (i + 1) * H / 2 - 4e-3, t = 0.46 + 0.08 * r();
    M.mat({ a: "plank", grime: 0.5, wet: 0.4, tint: [t, t * 0.92, t * 0.78] });
    M.box([-W, y0, s * D2 - 0.01], [W, y1, s * D2 + 0.01], { bev: 3e-3 });
    M.box([s * W - 0.01, y0, -D2], [s * W + 0.01, y1, D2], { bev: 3e-3 });
  }
  for (let i = 0; i < 4; i++) {
    const z0 = -D2 + i * D2 / 2 + 4e-3, z1 = -D2 + (i + 1) * D2 / 2 - 4e-3, t = 0.48 + 0.06 * r();
    M.mat({ a: "plank", grime: 0.5, wet: 0.3, tint: [t, t * 0.92, t * 0.78] });
    M.box([-W, -H - 0.01, z0], [W, -H + 0.01, z1], { bev: 3e-3 });
    M.box([-W, H - 0.01, z0], [W, H + 0.01, z1], { bev: 3e-3 });
  }
  M.mat({ a: "timber", grime: 0.55, wet: 0.3, tint: [0.44, 0.39, 0.31] });
  for (const x of [-1, 1]) for (const z of [-1, 1]) M.box([x * (W - 0.05) - 0.035, -H, z * (D2 + 0.02) - 0.012], [x * (W - 0.05) + 0.035, H, z * (D2 + 0.02) + 0.012], { bev: 4e-3 });
  return M;
}
function stepsMesh() {
  const M = new Mesh3(), n = 7, h = (ST.y0 - ST.y1) / n, d = (ST.z1 - ST.z0) / n, r = rnd(17);
  for (let i = 0; i < n; i++) {
    const y = ST.y0 - h * (i + 0.5), z = ST.z0 + d * i;
    for (let q = 0; q < 2; q++) {
      const c = 0.4 + 0.05 * r(), x0 = ST.x0 + q * (1.02 + 0.1 * (i % 2)), x1 = q ? ST.x1 : ST.x0 + 1.02 + 0.1 * (i % 2) - 6e-3;
      M.mat({ a: "ashlar", grime: 0.62, wet: cl2(0.15 + i * 0.13), tint: [c, c * 0.98, c * 0.94] });
      M.box([x0 + 4e-3, y - h - 0.12, z], [x1, y + (r() - 0.5) * 0.012, z + d + 0.05], { bev: 0.018, seg: 0.22 });
    }
  }
  M.mat({ a: "ashlar", grime: 0.7, wet: 0.9, tint: [0.34, 0.34, 0.32] });
  for (let q = 0; q < 3; q++) M.box([ST.x0 - 0.02 + q * 0.69, ST.y1 - 0.4, ST.z1], [ST.x0 - 0.02 + q * 0.69 + 0.68, ST.y1 + (r() - 0.5) * 0.012, ST.z2], { bev: 0.02, seg: 0.25 });
  M.mat({ a: "ashlar", b: "dirt", blend: 0.4, grime: 0.8, wet: 1, tint: [0.24, 0.25, 0.22] });
  M.box([ST.x0 - 0.3, -4.6, ST.z1], [ST.x1 + 0.3, ST.y1 - 0.38, ST.z2 - 0.05], { bev: 0.02, seg: 0.5 });
  for (const s of [0, 1]) {
    const x0 = s ? ST.x1 : ST.x0 - 0.36, x1 = x0 + 0.36;
    for (let i = 0; i < 6; i++) {
      const z0 = 66 + i * 0.65, z1 = z0 + 0.645, top = i === 0 ? 0.92 : Math.max(ST.y1 + 0.42, 0.78 - (z0 - 66) * 0.93);
      let y = -4.6;
      const cs = [-2.9, -1.9, -1, -0.2, 0.42];
      for (const e of [...cs.filter((c) => c < top - 0.12), top]) {
        const c = 0.36 + 0.07 * r();
        M.mat({ a: "ashlar", grime: 0.62, wet: cl2((-1.1 - y) * 1.3) * 0.95, tint: [c, c * 0.98, c * 0.94] });
        M.box([x0 + (r() - 0.5) * 0.01, y, z0], [x1, e - 4e-3, z1], { bev: 0.014, seg: 0.32 });
        y = e;
      }
    }
  }
  M.mat({ a: "rust", grime: 0.7, tint: [0.26, 0.22, 0.18] });
  M.lathe([[0.055, 0], [0.06, 0.3], [0.085, 0.33], [0.085, 0.38], [0.03, 0.41], [0, 0.41]], 12, { x: ST.x1 - 0.18, y: ST.y1, z: ST.z2 - 0.2 });
  return M;
}
function wireMesh() {
  const M = new Mesh3(), r = rnd(44);
  M.mat({ a: "timber", grime: 0.7, tint: [0.34, 0.29, 0.23] });
  for (const z of [62.8, 63.95, 65.1]) for (const s of [-1, 1]) M.tube([[12.55 - s * 0.24, 0, z + s * 0.03], [12.55 + s * 0.2, 0.4, z - s * 0.02]], 0.02, 6);
  M.mat({ a: "rust", grime: 0.5, tint: [0.4, 0.36, 0.32] });
  const barb = (p, a) => {
    for (const q of [0, 1.57]) M.tube([[p[0] - 0.016 * Math.cos(a + q), p[1] - 0.016 * Math.sin(a + q), p[2] - 6e-3], [p[0] + 0.016 * Math.cos(a + q), p[1] + 0.016 * Math.sin(a + q), p[2] + 6e-3]], 16e-4, 3, { cap: false });
  };
  for (const [cx, ph] of [[12.4, 0], [12.68, 1.9]]) {
    const P = [], n = 13 * 18;
    for (let i = 0; i <= n; i++) {
      const t = i / n, a = t * 13 * PI2 * 2 + ph, R = 0.155 * (1 + 0.1 * Math.sin(t * 31 + ph));
      P.push([cx + Math.cos(a) * R + 0.02 * Math.sin(t * 9), 0.175 + Math.sin(a) * R, 62.62 + t * 2.65]);
      if (i % 4 === 0) barb(P.at(-1), r() * 3);
    }
    M.tube(P, 26e-4, 4, { cap: false });
  }
  for (const y of [0.05, 0.3]) {
    const P = [];
    for (let i = 0; i <= 20; i++) P.push([12.55 + 0.03 * Math.sin(i), y - 0.03 * Math.sin(i / 20 * PI2 * 2) ** 2, 62.6 + i / 20 * 2.7]);
    M.tube(P, 28e-4, 4, { cap: false });
    for (let i = 1; i < 20; i++) barb(P[i], i);
  }
  return M;
}
function womanParts() {
  const up = new Mesh3(), lo = new Mesh3(), C = [0.17, 0.17, 0.2], cl0 = (M, t = C) => M.mat({ a: "burlap", grime: 0.75, tint: t });
  cl0(lo, [0.13, 0.13, 0.16]);
  for (const s of [-1, 1]) {
    lo.tube([[s * 0.1 - 0.02, 0.03, s * 0.12], [s * 0.06 + 0.05, 0.42, s * 0.11], [-0.02, 0.8, s * 0.08]], (k) => 0.058 + 0.03 * k, 8);
    lo.mat({ a: "char", tint: [0.1, 0.09, 0.08] });
    lo.tube([[s * 0.1 - 0.07, 0.03, s * 0.12], [s * 0.1 + 0.13, 0.03, s * 0.13]], 0.042, 7);
    cl0(lo, [0.13, 0.13, 0.16]);
  }
  cl0(up);
  up.tube([[-0.02, -0.06, 0], [0.02, 0.1, 0], [0.1, 0.3, 0], [0.21, 0.46, 0]], (k) => 0.15 - 0.012 * k + 0.018 * Math.sin(k * PI2), 12);
  up.tube([[0.17, 0.42, -0.17], [0.21, 0.47, 0], [0.17, 0.42, 0.17]], 0.075, 9);
  for (const s of [-1, 1]) {
    up.tube([[0.17, 0.42, s * 0.17], [0.26, 0.2, s * 0.21], [0.44, 0.12, s * 0.12]], (k) => 0.052 - 0.016 * k, 8);
    up.mat({ a: "plaster", tint: [0.3, 0.22, 0.17] });
    up.tube([[0.44, 0.12, s * 0.12], [0.5, 0.11, s * 0.07]], 0.026, 7);
    cl0(up);
  }
  up.mat({ a: "burlap", grime: 0.6, tint: [0.24, 0.25, 0.3] });
  up.xf(TRS2(0.29, 0.6, 0), () => {
    surf(up, 14, 12, (u, v) => {
      const a = u * PI2 * 2, p = v * PI2, b = 1 + 0.18 * Math.max(0, -Math.cos(a)) * Math.sin(p);
      return [Math.cos(a) * Math.sin(p) * 0.098 * b, Math.cos(p) * 0.125 - 0.01, Math.sin(a) * Math.sin(p) * 0.094];
    }, { out: [0, 0, 0] });
    up.tube([[-0.05, -0.06, 0], [-0.12, -0.14, 0.01], [-0.13, -0.26, 0.02]], (k) => 0.05 * (1 - 0.6 * k), 7);
  });
  up.mat({ a: "plaster", tint: [0.3, 0.22, 0.17] });
  up.xf(TRS2(0.335, 0.585, 0), () => surf(up, 8, 8, (u, v) => {
    const a = u * PI2 * 2, p = v * PI2;
    return [Math.cos(a) * Math.sin(p) * 0.062, Math.cos(p) * 0.08, Math.sin(a) * Math.sin(p) * 0.066];
  }, { out: [0, 0, 0] }));
  return [lo, up];
}
function pierMesh() {
  const M = new Mesh3(), r = rnd(88);
  for (let i = 0; i < 7; i++) {
    const x0 = 7.65 + i * 0.1, h = 0.05 + r() * 0.3 * (i % 3 === 1 ? 1.3 : 0.8);
    M.mat({ a: "broken", b: "render", blend: 0.25 + 0.3 * r(), grime: 0.55, tint: [0.21, 0.205, 0.195] });
    M.box([x0 - 4e-3, 3.74 - h, 53.955 - r() * 0.02], [x0 + 0.104, 3.76, 54.118 + r() * 0.012], { bev: 0.012 });
    if (r() < 0.6) M.box([x0 + 0.02, 3.72 - h - r() * 0.12, 53.97], [x0 + 0.08, 3.74 - h, 54.08 - r() * 0.04], { bev: 0.01 });
  }
  M.mat({ a: "rust", grime: 0.4, tint: [0.34, 0.24, 0.18] });
  for (const [x, l, b] of [[7.74, 0.62, 0.1], [7.93, 0.38, -0.06], [8.1, 0.74, 0.16], [8.27, 0.45, -0.12]]) M.tube([[x, 3.74, 54.04], [x + b * 0.2, 3.74 - l * 0.5, 54.05], [x + b, 3.74 - l, 54.08 + Math.abs(b) * 0.6]], 75e-4, 5);
  for (let i = 0; i < 7; i++) {
    const x0 = 7.65 + i * 0.1, h = 0.4 + r() * 0.26;
    M.mat({ a: "render", b: "broken", blend: 0.15 + 0.3 * r(), grime: 0.75, wet: 0.2, tint: [0.27, 0.265, 0.25] });
    M.box([x0, 0, 53.93], [x0 + 0.1, h, 54.12], { bev: 6e-3 });
    M.mat({ a: "broken", b: "render", blend: 0.2, grime: 0.6, tint: [0.22, 0.215, 0.205] });
    M.box([x0 + 8e-3, h - 0.03, 53.95], [x0 + 0.092, h + 0.03 + r() * 0.07, 54.1 - r() * 0.05], { bev: 0.014 });
  }
  M.mat({ a: "rust", grime: 0.4, tint: [0.34, 0.24, 0.18] });
  for (const [x, l, b] of [[7.78, 0.3, 0.05], [8.2, 0.22, -0.07]]) M.tube([[x, 0.4, 54.03], [x + b, 0.55 + l, 54.06]], 75e-4, 5);
  return M;
}
function makeCh2(E, { tLetter }) {
  const { ctx, scene, mats, fx, pt, R, light: Lt, grp } = E, mat2 = mats.prop, dyn = mats.dyn, root = new Group();
  root.name = "ch2";
  root.visible = false;
  scene.add(root);
  let on = false, name = "";
  const add = (g, m = mat2, p = root, n = "") => {
    const o = new Mesh(g, m);
    o.castShadow = o.receiveShadow = true;
    o.name = n;
    p.add(o);
    return o;
  };
  const gA = add(geo(gapSacks(false)), mat2, root, "gap2"), gB = add(geo(gapSacks(true)), mat2, root, "gap2half");
  gB.visible = false;
  const gap = { half(v2 = true) {
    gA.visible = !v2;
    gB.visible = !!v2;
    gap.isHalf = !!v2;
  }, isHalf: false };
  {
    const M = new Mesh3();
    drum(M, DRUM[0], 0, DRUM[2], { seed: 3 });
    add(geo(M), mat2, root, "drum2");
  }
  const drumO = root.children.at(-1);
  const rick = (() => {
    const M = new Mesh3();
    M.xf(TRS2(RICK[0] - 0.35, 0.66, RICK[2] + 0.1, PI2 / 2 + 0.1), () => M.xf(TRS2(0, 0, 0, 0, 0, -PI2 / 2 - 0.07), () => rickshaw(M, 5)));
    return add(geo(M), mat2, root, "rick2");
  })();
  const steps = add(geo(stepsMesh()), mat2, root, "steps2"), wire = add(geo(wireMesh()), mat2, root, "wire2");
  wire.castShadow = false;
  steps.layers.enable(2);
  add(geo(pierMesh()), mat2, root, "pier2");
  const lg = new Group();
  lg.position.set(...LAMP);
  root.add(lg);
  {
    const M = new Mesh3();
    brick(M, -0.132, 0, 2e-3, 0.03);
    brick(M, 0.131, 0, -4e-3, -0.05, [0.39, 0.21, 0.15]);
    add(geo(M), mat2, lg, "bricks");
    const l = add(geo(lampMesh()), mat2, lg, "lamp2");
    l.rotation.y = 2.3;
  }
  const uF = uniform(1), fm = new MeshBasicNodeMaterial({ transparent: true, depthWrite: false, side: DoubleSide, blending: AdditiveBlending });
  fm.name = "bean_flame";
  fm.colorNode = Fn(() => {
    const p = uv$1().sub(vec3(0.5, 0.28, 0).xy).mul(vec3(2, 1, 0).xy).toVar(), w = smoothstep(-0.28, 0.05, p.y).mul(smoothstep(0.72, 0.05, p.y)).mul(0.62).max(0.02), d = p.x.abs().div(w).toVar(), b = smoothstep(1.05, 0.25, d).mul(smoothstep(-0.26, -0.08, p.y)).mul(smoothstep(0.7, 0.36, p.y)).toVar();
    const c = mix(vec3(1, 0.3, 0.05), vec3(1, 0.66, 0.26), smoothstep(0.2, 0.9, b));
    return vec4(c.mul(b.mul(b)).mul(11).add(vec3(0.05, 0.1, 0.5).mul(smoothstep(0.18, -0.2, p.y)).mul(b).mul(2)).mul(uF), 1);
  })();
  const flame = new Mesh(new PlaneGeometry(0.013, 0.03), fm);
  flame.position.set(0, 0.094, 0);
  flame.renderOrder = 5;
  lg.add(flame);
  const hm = new MeshBasicNodeMaterial({ transparent: true, depthWrite: false, blending: AdditiveBlending });
  hm.name = "bean_halo";
  hm.colorNode = Fn(() => {
    const d = uv$1().sub(0.5).length().mul(2);
    return vec4(vec3(1, 0.5, 0.17).mul(smoothstep(1, 0, d).pow(3.2)).mul(0.34).mul(uF), 1);
  })();
  const halo = new Mesh(new PlaneGeometry(0.34, 0.34), hm);
  halo.position.y = 0.094;
  halo.renderOrder = 5;
  lg.add(halo);
  const cap2 = add(geo(helmMesh(false)), dyn, root, "cap2"), CY = LAMP[1] + BRICK + 35e-4, cv = new V();
  const lampO = { v: 1, k: 1, on(v2 = true) {
    lampO.v = v2 === true ? 1 : +v2 || 0;
    cap2.visible = true;
    lampcap(lampO.k);
  }, get lit() {
    return lampO.v * lampO.k;
  } };
  const lampcap = (k) => {
    lampO.k = k = cl2(+k || 0);
    const a = -28 * PI2 / 180 * k;
    cap2.rotation.set(a, 0, 0);
    cv.set(0, 0, HB).applyEuler(cap2.rotation);
    cap2.position.set(LAMP[0] + cv.x, CY + cv.y, LAMP[2] - HB + cv.z);
  };
  const l1 = Lt.add({ p: [LAMP[0], 1.522, 53.8], c: [1, 0.5, 0.17], r: 3.6, k: 0, on: false, pri: 8 }), l2 = Lt.add({ p: [LAMP[0] + 0.1, 1.8, 53.3], c: [1, 0.52, 0.2], r: 3, k: 0, on: false, pri: 7 });
  let fk = 1;
  const keep = new Group();
  keep.position.set(8.66, G2.y0 + 1e-3, 53.68);
  keep.rotation.y = 2.55;
  const kt = keepTop(tLetter, mat2);
  keep.add(kt);
  {
    const g = new BoxGeometry(0.118, 32e-4, 0.078), m = new MeshStandardNodeMaterial({ color: 11050114, roughness: 0.95 }), o = new Mesh(g, m);
    o.position.set(-0.02, 18e-4, -0.135);
    o.rotation.y = 0.35;
    o.castShadow = o.receiveShadow = true;
    keep.add(o);
  }
  root.add(keep);
  keep.visible = false;
  const keepsake = (v2 = true) => {
    keep.visible = !!v2;
  };
  const BN = 4e3, bm = new MeshStandardNodeMaterial({ color: 11569742, roughness: 0.62 });
  bm.name = "bean";
  const bg = new IcosahedronGeometry(42e-4, 1);
  bg.scale(1.14, 0.92, 0.96);
  {
    const g = bg;
    g.computeVertexNormals();
    const p = g.attributes.position, n = g.attributes.normal;
    for (let i = 0; i < p.count; i++) {
      const l = Math.hypot(p.getX(i), p.getY(i), p.getZ(i));
      n.setXYZ(i, p.getX(i) / l, p.getY(i) / l, p.getZ(i) / l);
    }
  }
  const bi = new InstancedMesh(bg, bm, BN);
  bi.count = 0;
  bi.frustumCulled = false;
  bi.receiveShadow = true;
  bi.castShadow = false;
  bi.instanceMatrix.setUsage(DynamicDrawUsage);
  bi.name = "beans";
  root.add(bi);
  const BP = new Float32Array(BN * 3), BV = [], MX = new Matrix4(), Q = new Quaternion(), EU = new Euler(), S1 = new V(1, 1, 1), v = new V(), rb = rnd(5), cells = /* @__PURE__ */ new Map(), ck = (x, z) => Math.floor(x * 4) + "," + Math.floor(z * 4);
  let bn = 0, bw = 0;
  const bput = (i, x, y, z, sp) => {
    BP[i * 3] = x;
    BP[i * 3 + 1] = y;
    BP[i * 3 + 2] = z;
    if (sp) EU.set(rb() * 6, rb() * 6, rb() * 6);
    bi.setMatrixAt(i, MX.compose(v.set(x, y, z), Q.setFromEuler(EU), S1));
    bi.instanceMatrix.needsUpdate = true;
  };
  const beans = {
    get n() {
      return bn;
    },
    add(x, y, z, n = 3) {
      for (let q = 0; q < n; q++) {
        const i = bw++ % BN;
        bn = Math.min(BN, bn + 1);
        const a = rb() * 6.283, r = Math.sqrt(rb()) * 0.13, bx = x + Math.cos(a) * r, bz = z + Math.sin(a) * r, h = y > 0.08 ? y : 0;
        if (h) {
          BV.push({ i, x: x + (bx - x) * 0.2, y: h, z: z + (bz - z) * 0.2, vx: (bx - x) * 2, vy: -0.2 - rb() * 0.4, vz: (bz - z) * 2, b: 0 });
          bput(i, x, h, z, 1);
        } else bput(i, bx, 42e-4, bz, 1);
        const k = ck(bx, bz);
        (cells.get(k) || cells.set(k, []).get(k)).push(i);
      }
      bi.count = bn;
    },
    clear() {
      bn = bw = 0;
      bi.count = 0;
      BV.length = 0;
      cells.clear();
    },
    // 踩一脚:近处几粒跳起来,蹦两下
    scatter(x, z) {
      let n = 0;
      const l = [];
      for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) for (const i of cells.get(ck(x + a * 0.25, z + b * 0.25)) || []) l.push(i);
      for (const i of l) {
        const dx = BP[i * 3] - x, dz = BP[i * 3 + 2] - z, d = Math.hypot(dx, dz) || 0.01;
        if (d > 0.24 || n > 26) continue;
        if (BV.some((b) => b.i === i)) continue;
        n++;
        const s = (0.5 + rb() * 1.3) * (1 - d * 2.2);
        BV.push({ i, x: BP[i * 3], y: BP[i * 3 + 1], z: BP[i * 3 + 2], vx: dx / d * s + (rb() - 0.5) * 0.5, vy: 0.5 + rb() * 1.1, vz: dz / d * s + (rb() - 0.5) * 0.5, b: 0 });
      }
    }
  };
  const beanStep = (dt) => {
    for (let q = BV.length; q--; ) {
      const b = BV[q];
      b.vy -= 9.8 * dt;
      b.x += b.vx * dt;
      b.y += b.vy * dt;
      b.z += b.vz * dt;
      let end = false;
      if (b.y < 42e-4) {
        b.y = 42e-4;
        b.b++;
        b.vy = Math.abs(b.vy) * 0.38;
        b.vx *= 0.55;
        b.vz *= 0.55;
        if (b.b > 3 || b.vy < 0.12) end = true;
      }
      bput(b.i, b.x, b.y, b.z, 1);
      if (end) BV.splice(q, 1);
    }
  };
  {
    const M = new Mesh3(), r = rnd(23), cone = (x, y, z, R2, H, rz = 1) => {
      M.mat({ a: "beans", grime: 0.2, tint: [0.5, 0.48, 0.45] });
      surf(M, 20, 7, (u, v2) => {
        const a = u * PI2 * 2, k = R2 * v2 * (1 + 0.16 * Math.sin(a * 2 + z) + 0.09 * Math.sin(a * 5 + x * 9));
        return [x + Math.cos(a) * k, y + H * Math.pow(1 - v2, 1.3) - 6e-3 * v2, z + Math.sin(a) * k * rz];
      }, { out: [x, y - 1, z], ku: R2 * 3, kv: R2 });
    };
    const one = (x, y, z) => {
      const s = 46e-4;
      M.xf(TRS2(x, y, z, r() * 6, r() * 3, 0), () => M.box([-s, -s * 0.8, -s], [s, s * 0.8, s], { bev: 0 }));
    };
    for (const wz of [22, 42]) {
      cone(0.33, FHc + 0.985, wz + 0.06, 0.2, 0.04, 1.5);
      cone(1.1, FHc, wz + 0.16, 0.3, 0.115);
      cone(0.62, FHc + 0.205, wz + 0.3, 0.13, 0.03);
      for (let i = 0; i < 120; i++) {
        const a = r() * 6.283, d = 0.26 + Math.pow(r(), 1.8) * 0.75;
        const x = 1.1 + Math.cos(a) * d, z = wz + 0.16 + Math.sin(a) * d;
        if (x < 1.02 && d > 0.34) continue;
        one(x, FHc + 4e-3, z);
      }
      for (let i = 0; i < 26; i++) one(0.36 + r() * 0.14, FHc + 0.905 + r() * 0.02, wz - 0.3 + r() * 0.7);
    }
    const o = add(geo(M), mats.prop, root, "winbeans");
    o.castShadow = false;
  }
  const crate2 = (() => {
    const o = add(geo(crateMesh()), dyn, root, "crate2");
    o.visible = false;
    o.layers.enable(2);
    const W = -2.6, A = [[7.4, 70.6], [8.2, 76], [9.4, 84], [10.2, 90]], at = (k) => {
      const f = cl2(k) * (A.length - 1), i = Math.min(A.length - 2, f | 0), u = f - i;
      return [lerp(A[i][0], A[i + 1][0], u), lerp(A[i][1], A[i + 1][1], u)];
    };
    let t = -1, h = -1, done = null;
    const pos = new V(), splash = (x, z, s = 1) => {
      for (let i = 0; i < 9 * s; i++) pt.emit(0, { x: x + R(-0.12, 0.12) * s, y: W + 0.02, z: z + R(-0.12, 0.12) * s }, cv.set(R(-0.5, 0.5) * s, R(2.2, 5.2) * Math.sqrt(s), R(-0.5, 0.5) * s), R(0.5, 1), 0.09 * s, 0.42 * s, -9, 0.5, Math.random(), 0, 0.62);
    };
    return {
      o,
      pos,
      splash,
      float() {
        o.visible = true;
        t = 0;
        h = -1;
        splash(A[0][0], A[0][1], 2);
        return new Promise((r) => {
          done = r;
        });
      },
      hit() {
        if (t < 0) {
          t = 8;
          o.visible = true;
        }
        h = 0;
        return new Promise((r) => {
          done = r;
        });
      },
      stop() {
        t = h = -1;
        o.visible = false;
        done?.();
        done = null;
      },
      step(dt, T) {
        if (t >= 0 && o.visible) {
          t += dt;
          const k = 1 - Math.exp(-t * 0.32), [x, z] = at(k / (1 - Math.exp(-9 * 0.32)) * 1), dip = Math.exp(-t * 1.6) * Math.cos(t * 5) * 0.35;
          pos.set(x, W - 0.02 - dip + 0.03 * Math.sin(T * 1.7), z);
          o.position.copy(pos);
          o.rotation.set(0.12 * Math.sin(T * 1.3) + 0.1, 0.6 + t * 0.14, 0.1 * Math.sin(T * 1.1 + 1) - 0.16);
          if (t > 7 && h < 0) {
            done?.();
            done = null;
          }
        }
        if (h >= 0) {
          const n0 = Math.floor(h / 0.055), n1 = Math.floor((h + dt) / 0.055);
          h += dt;
          for (let i = n0; i < n1; i++) if (i < 20) {
            const k = i / 19;
            splash(pos.x - 9 * (1 - k) + R(-0.25, 0.25), pos.z - 2.2 * (1 - k) + R(-0.35, 0.35), 1.1 + 0.4 * Math.random());
          }
          if (h > 0.9 && o.visible) {
            o.visible = false;
            splash(pos.x, pos.z, 3);
            fx.debris(cv.set(pos.x, W + 0.1, pos.z).clone(), 18, 0.14, 3.4);
          }
          if (h > 1.6) {
            h = -1;
            t = -1;
            done?.();
            done = null;
          }
        }
      }
    };
  })();
  const boat = (() => {
    const g = new Group();
    g.name = "boat2";
    root.add(g);
    g.visible = false;
    const M = new Mesh3();
    sampan(M, 0, 0, 0, 0, 6.4, { roof: false, seed: 77 });
    const hull3 = add(geo(M), mat2, g, "boat2_hull");
    hull3.layers.enable(2);
    const wo = new Group();
    wo.position.set(-2.3, 0.52, 0.06);
    g.add(wo);
    const [lo, up] = womanParts();
    add(geo(lo), mat2, wo).layers.enable(2);
    const ub = new Group();
    ub.position.y = 0.8;
    wo.add(ub);
    add(geo(up), mat2, ub).layers.enable(2);
    const C = new CatmullRomCurve3([[15.5, 109.2], [15.2, 106], [12.5, 99], [7, 91], [1, 82], [-0.6, 75.2], [2.2, 71.8], [6, 71.15]].map((p) => new V(p[0], -2.6, p[1])), false, "centripetal", 0.5);
    let T = 0, yaw = 0, snap = true, last = 0, w0 = 0;
    const api2 = { g, pos: g.position, t: 0, show(v2 = true) {
      g.visible = !!v2;
      snap = true;
    }, get woman() {
      return wo;
    }, step(dt, t) {
      if (!g.visible) return;
      T = cl2(api2.t);
      const e = T;
      C.getPointAt(e, v);
      const tg = C.getTangentAt(cl2(e, 2e-3, 0.998)), back = T < last - 1e-6, moving = Math.abs(T - last) > 1e-6;
      if (moving) w0 = back ? 1 : 0;
      last = T;
      let y = Math.atan2(-tg.z, tg.x) + (w0 ? PI2 : 0);
      if (!w0) y = lerpA(y, 0, sm2(0.9, 1, T));
      if (snap) {
        yaw = y;
        snap = false;
      } else yaw = lerpA(yaw, y, 1 - Math.exp(-dt * (w0 ? 0.55 : 2.4)));
      g.position.set(v.x, -2.6 + 0.03 * Math.sin(t * 1.25), v.z);
      const s = moving ? 1 : 0.25;
      g.rotation.set(0.03 * Math.sin(t * 1.6) * (0.4 + s), yaw, 0.012 * Math.sin(t * 1.1 + 1), "YXZ");
      const r = Math.sin(t * 2.3);
      ub.rotation.set(0.16 * r * s, 0, -0.22 - 0.1 * s * Math.sin(t * 2.3 + 1));
      wo.rotation.y = 0.35 + 0.12 * r * s;
    } };
    return api2;
  })();
  const lerpA = (a, b, k) => a + Math.atan2(Math.sin(b - a), Math.cos(b - a)) * k;
  const HG = {}, hgeo = (k) => HG[k] || (HG[k] = geo(k === "jp" ? jpMesh() : helmMesh(k === "cn_hole")));
  let sevenM = null;
  const linP = (a, s, o = 0) => {
    let k = 1, y = 0.031 + s;
    if (s > 0.031) {
      const v2 = (s - 0.031) / 0.112;
      k = Math.sin((1 - v2 * 0.78) * PI2 / 2);
      y = 0.062 + 0.075 * Math.sin(v2 * PI2 / 2 * 0.95) - 15e-4;
    }
    return [Math.sin(a) * (0.1012 - o) * k, y, -Math.cos(a) * (0.1262 - o) * k];
  };
  const backG = () => {
    const M = new Mesh3();
    M.mat({ a: "burlap", b: "char", blend: 0.3, grime: 0.5, tint: [0.36, 0.26, 0.17] });
    surf(M, 26, 12, (u, v2) => {
      const e = 1 + 0.03 * Math.sin(u * 23) + 0.02 * Math.sin(u * 41 + 1), a = PI2 + (u - 0.5) * 1.36 * (1 - 0.12 * v2);
      return linP(a, -2e-3 + v2 * 0.104 * e, 6e-4 * Math.sin(u * 31) * v2);
    }, { inn: true, ku: 0.17, kv: 0.11 });
    M.mat({ a: "char", tint: [0.1, 0.075, 0.05] });
    for (let i = 0; i < 13; i++) {
      const a = PI2 + (i / 12 - 0.5) * 1.26, p = linP(a, 35e-4, 6e-4), q = linP(a + 0.045, 35e-4, 6e-4);
      M.tube([p, q], 7e-4, 4);
    }
    return geo(M);
  };
  const sevenG = () => {
    const g = new PlaneGeometry(1, 1, 14, 10), P = g.attributes.position, N = g.attributes.normal;
    for (let i = 0; i < P.count; i++) {
      const u = P.getX(i) + 0.5, w = P.getY(i) + 0.5, a = PI2 + (u - 0.5) * 0.7, q = linP(a, 0.015 + w * 0.074, 9e-4);
      P.setXYZ(i, ...q);
      N.setXYZ(i, -Math.sin(a) * 0.9, -0.4, Math.cos(a) * 0.9);
    }
    return g;
  };
  const seven = () => {
    if (!sevenM) {
      const c = document.createElement("canvas");
      c.width = c.height = 256;
      const x = c.getContext("2d"), rr = rnd(77), S2 = [[[14, 126], [70, 118], [150, 102], [242, 76]], [[112, 14], [109, 70], [108, 130], [114, 180], [136, 220], [176, 232], [214, 224], [232, 204], [238, 168]]];
      for (const Z of S2) for (let k = 0; k < 1500; k++) {
        const t2 = rr() * (Z.length - 1), i = Math.min(Z.length - 2, t2 | 0), f = t2 - i, px = lerp(Z[i][0], Z[i + 1][0], f), py = lerp(Z[i][1], Z[i + 1][1], f);
        x.fillStyle = "rgba(255,255,255," + (0.22 + rr() * 0.5).toFixed(2) + ")";
        const r = 2 + rr() * 5;
        x.fillRect(px + (rr() - 0.5) * 21 - r / 2, py + (rr() - 0.5) * 21 - r / 2, r, r);
      }
      const t = new CanvasTexture(c);
      t.colorSpace = SRGBColorSpace;
      t.anisotropy = 8;
      sevenM = new MeshStandardNodeMaterial({ map: t, transparent: true, alphaTest: 0.04, roughness: 1, side: DoubleSide, depthWrite: false });
      sevenM.name = "chalk7";
      sevenM.polygonOffset = true;
      sevenM.polygonOffsetFactor = -2;
    }
    const g = new Group(), b = new Mesh(HG.b7 || (HG.b7 = backG()), dyn), o = new Mesh(HG.s7 || (HG.s7 = sevenG()), sevenM);
    b.receiveShadow = true;
    o.renderOrder = 2;
    o.name = "seven";
    g.add(b, o);
    return g;
  };
  const magMesh = () => {
    const M = new Mesh3(), r = rnd(41), W = 0.205, D2 = 0.125, H = 0.15, T = 0.011, wood2 = (k = 1) => {
      const t = (0.4 + 0.07 * r()) * k;
      M.mat({ a: "plank", b: "paint", blend: 0.16, grime: 0.55, tint: [t * 0.98, t * 0.9, t * 0.7] });
    };
    for (const s of [-1, 1]) for (let i = 0; i < 2; i++) {
      const y0 = 0.012 + i * (H - 0.012) / 2 + 1e-3, y1 = 0.012 + (i + 1) * (H - 0.012) / 2 - 1e-3;
      wood2();
      M.box([-W, y0, s > 0 ? D2 - T : -D2], [W, y1, s > 0 ? D2 : -D2 + T], { bev: 46e-4 });
      wood2();
      M.box([s > 0 ? W - T : -W, y0, -D2 + T], [s > 0 ? W : -W + T, y1, D2 - T], { bev: 46e-4 });
    }
    wood2(0.9);
    M.box([-W, 0, -D2], [W, 0.012, D2], { bev: 46e-4 });
    M.mat({ a: "timber", grime: 0.6, tint: [0.36, 0.31, 0.23] });
    for (const s of [-1, 1]) M.box([s * (W + 7e-3) - 7e-3, 0.085, -0.045], [s * (W + 7e-3) + 7e-3, 0.11, 0.045], { bev: 46e-4 });
    wood2(0.72);
    M.box([-W + T, 0.012, -4e-3], [W - T, 0.112, 4e-3], { bev: 0 });
    for (let i = 1; i < 5; i++) {
      const x = -W + T + i * (2 * W - 2 * T) / 5;
      M.box([x - 3e-3, 0.012, -D2 + T], [x + 3e-3, 0.112, D2 - T], { bev: 0 });
    }
    M.xf(TRS2(0, H + 4e-3, D2 - 4e-3, 0, 0, 0), () => M.xf([1, 0, 0, 0, 0, Math.cos(1.25), Math.sin(1.25), 0, 0, -Math.sin(1.25), Math.cos(1.25), 0, 0, 0, 0, 1], () => {
      for (let i = 0; i < 3; i++) {
        wood2(1.04);
        M.box([-W - 3e-3, 0, -2 * D2 - 4e-3 + i * (2 * D2 + 4e-3) / 3 + 1e-3], [W + 3e-3, 0.012, -2 * D2 - 4e-3 + (i + 1) * (2 * D2 + 4e-3) / 3 - 1e-3], { bev: 46e-4 });
      }
      M.mat({ a: "timber", grime: 0.6, tint: [0.34, 0.29, 0.22] });
      for (const x of [-0.13, 0.13]) M.box([x - 0.016, -0.011, -2 * D2 + 0.02], [x + 0.016, 0, -0.02], { bev: 0 });
    }));
    M.mat({ a: "rust", b: "paint", blend: 0.45, grime: 0.4, tint: [0.2, 0.2, 0.19] });
    for (const x of [-0.13, 0.13]) M.box([x - 0.013, H - 0.028, D2 - 1e-3], [x + 0.013, H + 6e-3, D2 + 3e-3], { bev: 0 });
    M.box([-0.014, H - 0.045, -D2 - 3e-3], [0.014, H - 0.012, -D2 + 1e-3], { bev: 0 });
    const mag = (x, z, l, a) => M.xf(TRS2(x, 0.013, z, a, 0, l), () => {
      M.mat({ a: "paint", b: "rust", blend: 0.22, grime: 0.35, tint: [0.135, 0.14, 0.15] });
      const P = [];
      for (let i = 0; i <= 6; i++) {
        const t = i / 6;
        P.push([t * 0.15, 0.01 * Math.sin(t * 1.5)]);
      }
      for (let i = 0; i < 6; i++) {
        const [y0, c0] = P[i], [y1, c1] = P[i + 1];
        M.box([-0.0125, y0, -0.036 + c0], [0.0125, y1 + 5e-4, 0.036 + (c0 + c1) / 2], { bev: 0 });
      }
      M.box([-0.0145, 0.128, -0.03], [0.0145, 0.134, 0.05], { bev: 0 });
      M.mat({ a: "rust", b: "paint", blend: 0.2, grime: 0.1, tint: [0.62, 0.44, 0.2] });
      M.tube([[0, 0.157, -0.022], [0, 0.158, 0.018]], 56e-4, 7);
      M.mat({ a: "rust", tint: [0.5, 0.3, 0.19] });
      M.tube([[0, 0.158, 0.018], [0, 0.159, 0.034], [0, 0.16, 0.04]], (k) => 4e-3 * (1 - 0.8 * k), 6);
    });
    const cx = (i) => -W + T + (i + 0.5) * (2 * W - 2 * T) / 5;
    mag(cx(0) + 4e-3, -0.06, -0.05, 0);
    mag(cx(1) - 6e-3, -0.058, 0.07, 0.03);
    mag(cx(3) + 0.01, 0.058, -0.13, 0.06);
    return M;
  };
  const magbox = add(geo(magMesh()), dyn, root, "magbox2");
  magbox.visible = false;
  const helmet = (k = "cn") => {
    const g = new Group();
    g.name = "helmet_" + k;
    const o = new Mesh(hgeo(k === "jp" ? "jp" : k === "cn_hole" ? "cn_hole" : "cn"), dyn);
    o.castShadow = o.receiveShadow = true;
    g.add(o);
    if (k === "cn7") g.add(seven());
    return g;
  };
  const spins = [];
  const spin = (p, { T = 5.2, dir = 1 } = {}) => {
    const [x, y, z] = Array.isArray(p) ? p : [p.x, p.y || 0, p.z];
    const g = new Group(), h = helmet("jp"), i = new Group();
    h.position.y = -0.047;
    i.add(h);
    g.add(i);
    g.position.set(x, y + 0.125, z);
    root.add(g);
    const s = { g, i, t: 0, T, dir, a: 0, b: 0 };
    spins.push(s);
    s.done = new Promise((r) => {
      s.r = r;
    });
    g.done = s.done;
    return g;
  };
  const spinStep = (dt) => {
    for (const s of spins) {
      if (s.t > s.T) continue;
      s.t += dt;
      const u = cl2(s.t / s.T), w = (1 - u) ** 1.35;
      s.a += s.dir * (17 * w) * dt;
      s.b += s.dir * (7.5 * w + 0.25 * (1 - u)) * dt;
      const tl = 0.3 * w + 0.1 + 0.05 * Math.sin(s.t * 9) * w;
      s.i.rotation.set(0, s.a, 0);
      s.i.quaternion.premultiply(Q.setFromAxisAngle(cv.set(Math.cos(s.b), 0, Math.sin(s.b)), PI2 - tl));
      s.g.position.x += Math.cos(s.b) * 0.05 * w * dt;
      if (s.t > s.T) s.r();
    }
  }, spinClear = () => {
    for (const s of spins.splice(0)) {
      s.g.removeFromParent();
      s.r();
    }
  };
  const pole = () => {
    const g = new Group(), o = new Mesh(HG.pole || (HG.pole = geo(poleMesh())), dyn);
    o.castShadow = o.receiveShadow = true;
    g.add(o);
    g.name = "pole";
    return g;
  };
  const api = { root, gap, lamp: lampO, cap: cap2, lampcap, keepsake, beans, crate: crate2, magbox, boat, helmet, spin, spinClear, pole, drum: drumO, rickshaw: rick, steps, wire, lights: { l1, l2 } };
  lampcap(1);
  function state(s, c) {
    on = !!c.ch2;
    name = s;
    root.visible = on;
    l1.on = l2.on = on;
    gap.half(s === "rain");
    boat.show(false);
    boat.t = 0;
    crate2.stop();
    magbox.visible = false;
    beans.clear();
    spinClear();
    keepsake(false);
    lampO.on(on && s !== "dusk" && s !== "rain");
    lampcap(s === "rain" ? 0 : 1);
  }
  function update(dt, t) {
    if (!on) return;
    beanStep(dt);
    crate2.step(dt, t);
    boat.step(dt, t);
    spinStep(dt);
    fk += (0.93 + 0.07 * Math.sin(t * 9.1) * Math.sin(t * 3.7) + 0.05 * Math.sin(t * 23) * Math.sin(t * 1.3) - fk) * Math.min(1, dt * 14);
    const q = lampO.lit, k = q * fk;
    uF.value = q > 0.01 ? fk * Math.min(1, q * 3) : 0;
    flame.visible = halo.visible = q > 0.01;
    flame.scale.set(1, 0.9 + 0.2 * fk, 1);
    const c = ctx.camera.position;
    flame.rotation.y = halo.rotation.y = Math.atan2(c.x - LAMP[0], c.z - LAMP[2]);
    l1.k = 0.85 * k;
    l2.k = 0.55 * k;
    l1.on = l2.on = q > 4e-3;
  }
  return { api, state, update };
}

// src/world/dev/geo.js
function aux(g, u8) {
  const ib = new InterleavedBuffer(u8, 12);
  g.setAttribute("aux0", new InterleavedBufferAttribute(ib, 4, 0, true));
  g.setAttribute("aux1", new InterleavedBufferAttribute(ib, 4, 4, true));
  g.setAttribute("tint", new InterleavedBufferAttribute(ib, 4, 8, true));
}
function meshGeo2(M) {
  const f = M.finish ? M.finish() : M, n = f.pos.length / 3, g = new BufferGeometry();
  g.setAttribute("position", new BufferAttribute(f.pos, 3));
  g.setAttribute("normal", new BufferAttribute(f.nor, 4, true));
  g.setAttribute("uv", new BufferAttribute(f.uv, 2));
  const u = new Uint8Array(n * 12);
  for (let i = 0; i < n; i++) {
    u.set(f.a0.subarray(i * 4, i * 4 + 4), i * 12);
    u.set(f.a1.subarray(i * 4, i * 4 + 4), i * 12 + 4);
    u.set(f.tint.subarray(i * 4, i * 4 + 4), i * 12 + 8);
  }
  aux(g, u);
  g.setIndex(new BufferAttribute(f.idx, 1));
  g.computeBoundingSphere();
  g.computeBoundingBox();
  return g;
}

// src/props/tank.js
var meshGeo3 = (M) => wind(meshGeo2(M));
var PL = "floor";
var S = skin2();
var Sd = skin2({ mud: 1.1, y0: 0.3, y1: 1.7 });
var St = skin2({ mud: 0.25, y0: 0.6, y1: 2.2 });
var Smud = skin2({ mud: 1.5, y0: 0.5, y1: 2.4, cam: 0 });
var IDL = [-2.26, 0.8, 0.29];
var SPR = [2.02, 0.74, 0.31];
var WR = 0.165;
var WZ = Array.from({ length: 9 }, (_, i) => -1.5 + i * 0.365);
var RZ = [-1.55, -0.78, 0, 0.76, 1.45];
var TX = 0.935;
var TW = 0.3;
var TINT = [0.27, 0.29, 0.225];
function hull2() {
  const M = new Mesh3();
  M.mat({ a: PL, b: "dirt", grime: 0.6, tint: TINT });
  prism(M, [[-2.02, 0.52], [1.95, 0.52], [2.24, 0.8], [2.24, 1.26], [-2.3, 1.26], [-2.44, 1.02]], -0.74, 0.74, { f: Sd });
  prism(M, [[-2.42, 1.03], [-0.86, 1.05], [-0.86, 1.6], [-1.06, 1.6], [-2.3, 1.28]], -0.72, 0.72, { f: S });
  const tp = (y) => 1 - 0.1 * Math.max(0, Math.min(1, (y - 1.27) / 0.57));
  prism(M, [[-1.06, 1.27], [1.02, 1.27], [1.02, 1.8], [0.92, 1.84], [-0.92, 1.84], [-1.06, 1.78]], -0.98, 0.98, { f: S, taper: tp });
  prism(M, [[1, 1.26], [2.22, 1.26], [2.22, 1.42], [1, 1.7]], -0.76, 0.76, { f: S });
  for (const s of [-1, 1]) {
    for (let i = 0; i < 9; i++) {
      const z = 1.16 + i * 0.095, y = 1.655 - (z - 1) * 0.2295;
      M.xf(TRS2(s * 0.4, y + 0.02, z, 0, -0.55, 0), () => {
        M.mat({ a: PL, b: "rust", grime: 0.8, blend: 0.25, tint: [0.33, 0.33, 0.25] });
        M.box([-0.24, -6e-3, -0.035], [0.24, 6e-3, 0.035], { bev: 4e-3 });
      });
    }
    M.mat({ a: PL, b: "dirt", grime: 0.6, tint: TINT });
    const fy = 1.285, P = [[-2.62, 1.02], [-2.56, 1.15], [-2.42, 1.25], [-2.2, fy], [2.12, fy], [2.36, 1.22], [2.5, 1.1]];
    for (let i = 0; i < P.length - 1; i++) {
      const [z0, y0] = P[i], [z1, y1] = P[i + 1], x0 = s > 0 ? 0.73 : -1.12, x1 = s > 0 ? 1.12 : -0.73;
      const nz = Math.max(1, Math.ceil((z1 - z0) / 0.14));
      const w = (z) => {
        const d = fbm2(z * 3 + s * 7, s * 3, 1, 3) - 0.5;
        return d * 0.03;
      };
      const up = (sx, t, p) => ({ ...S(p), blend: Math.min(1, S(p).blend + 0.25), d: 0, ao: 1 });
      M.patch([x0, y1 + w(z1), z1], [x1 - x0, 0, 0], [0, y0 + w(z0) - y1 - w(z1), z0 - z1], 4, nz, up);
      M.patch([x0, y0 - 0.012, z0], [x1 - x0, 0, 0], [0, y1 - y0, z1 - z0], 3, nz, (a2, b2, p) => ({ ...Smud(p), ao: 0.45 }));
      const xo2 = s > 0 ? 1.12 : -1.12;
      if (s > 0) M.patch([xo2, y0 - 0.045, z1], [0, 0, z0 - z1], [0, 0.045, 0], nz, 1, (a2, b2, p) => S(p));
      else M.patch([xo2, y0 - 0.045, z0], [0, 0, z1 - z0], [0, 0.045, 0], nz, 1, (a2, b2, p) => S(p));
    }
    const xo = 1.035, xi = 0.985;
    const a = s > 0 ? xi : -xo, b = s > 0 ? xo : -xi;
    prism(M, [[-1.78, 0.62], [-1.62, 0.36], [1.42, 0.36], [1.62, 0.62], [1.62, 0.9], [-1.78, 0.9]], a, b, { f: Sd, bev: 8e-3 });
    for (let i = 0; i < 10; i++) {
      const z = -1.56 + i * 0.335;
      M.box([s > 0 ? xo - 4e-3 : -xo - 0.022, 0.38, z - 0.018], [s > 0 ? xo + 0.022 : -xo + 4e-3, 0.88, z + 0.018], { bev: 5e-3 });
    }
    rivets(M, [s * xo, 0.86, -1.72], [s * xo, 0.86, 1.56], [s, 0, 0], 0.0838, 0.013, Sd);
    rivets(M, [s * xo, 0.41, -1.56], [s * xo, 0.41, 1.36], [s, 0, 0], 0.0838, 0.012, Sd);
    M.box([s > 0 ? 0.74 : -1.03, 0.895, -1.8], [s > 0 ? 1.03 : -0.74, 0.925, 1.64], { bev: 6e-3 });
    for (const z of RZ) M.box([s > 0 ? 0.8 : -0.84, 0.92, z - 0.035], [s > 0 ? 0.84 : -0.8, 1.12, z + 0.035], { bev: 6e-3 });
    for (const [z, y, r] of [IDL, SPR]) wheelX(M, [[0.13, -0.13], [0.13, 0.02], [0.09, 0.06], [0, 0.065]], 14, { x: s * 0.8, y, z });
    const X2 = (y) => 0.98 * tp(y) + 1e-3;
    for (const y of [1.33, 1.78]) rivets(M, [s * X2(y), y, -1], [s * X2(y), y, 0.96], [s, 0.1, 0], 0.1, 0.0135, S);
    for (const z of [-1, -0.36, 0.3, 0.96]) rivets(M, [s * X2(1.33), 1.33, z], [s * X2(1.78), 1.78, z], [s, 0.1, 0], 0.1, 0.0135, S);
    M.mat({ a: "char", grime: 1, tint: [0.12, 0.12, 0.12] });
    M.box([s > 0 ? X2(1.63) - 4e-3 : -X2(1.63) - 4e-3, 1.622, -0.78], [s > 0 ? X2(1.63) + 6e-3 : -X2(1.63) + 6e-3, 1.634, -0.58], { bev: 0 });
    M.mat({ a: PL, b: "dirt", grime: 0.7, tint: TINT });
    M.box([s > 0 ? X2(1.66) : -X2(1.66) - 0.02, 1.6, -0.82], [s > 0 ? X2(1.66) + 0.02 : -X2(1.66), 1.655, -0.54], { bev: 6e-3 });
  }
  for (const x of [-0.7, -0.24, 0.24, 0.7]) rivets(M, [x, 1.075, -2.405], [x, 1.265, -2.305], [0, 0.3, -1], 0.1, 0.0135, Sd);
  rivets(M, [-0.66, 1.02, -2.44], [0.66, 1.02, -2.44], [0, 0, -1], 0.095, 0.0135, Sd);
  {
    const n = [0, 0.968, -0.25], A = (x, t) => [x, 1.28 + (1.6 - 1.28) * t + 2e-3, -2.3 + 1.24 * t];
    for (const x of [-0.69, 0.69]) rivets(M, A(x, 0.03), A(x, 0.97), n, 0.1, 0.0135, S);
    rivets(M, A(-0.62, 0.05), A(0.62, 0.05), n, 0.1, 0.0135, S);
    rivets(M, A(-0.62, 0.95), A(0.62, 0.95), n, 0.1, 0.0135, S);
    M.mat({ a: PL, b: "rust", grime: 0.7, blend: 0.12, tint: TINT });
    const L = TRS2(0, 1.445, -1.67, 0, -0.255, 0);
    M.xf(L, () => {
      M.box([0.06, 0, -0.3], [0.6, 0.022, 0.34], { bev: 8e-3 });
      for (const x of [0.14, 0.5]) M.box([x - 0.05, 0.015, 0.3], [x + 0.05, 0.045, 0.4], { bev: 6e-3 });
    });
    M.xf(TRS2(-0.12, 1.42, -1.8, 0, -Math.PI / 2 - 0.02, 0), () => {
      M.lathe([[0, -0.02], [0.098, -0.02], [0.098, 0.05], [0.128, 0.055], [0.135, 0.03], [0.135, -0.1]], 20);
    });
    M.box([-0.24, 1.575, -1.86], [0, 1.592, -1.66], { bev: 6e-3 });
  }
  M.mat({ a: PL, b: "dirt", grime: 0.6, tint: TINT });
  prism(M, [[-1.12, 1.6], [-1.05, 1.6], [-1.05, 1.75], [-1.12, 1.72]], 0.1, 0.62, { f: S, bev: 6e-3 });
  M.mat({ a: "char", grime: 1, tint: [0.12, 0.12, 0.12] });
  M.box([0.2, 1.655, -1.128], [0.5, 1.668, -1.115], { bev: 0 });
  M.mat({ a: PL, b: "rust", grime: 0.7, tint: TINT });
  M.xf(TRS2(-0.46, 1.6, -1.05, 0, -Math.PI / 2, 0), () => {
    M.lathe([[0.17, -0.02], [0.17, 0.03], [0.14, 0.05], [0.12, 0.08], [0.07, 0.125], [0, 0.14]], 18);
  });
  M.mat({ a: "rust", grime: 0.8, tint: [0.16, 0.21, 0.25] });
  M.tube([[-0.46, 1.6, -1.15], [-0.46, 1.595, -1.55]], (s) => s < 0.75 ? 0.021 : 0.013, 10);
  M.mat({ a: "rust", b: "dirt", blend: 0.4 });
  for (const x of [-0.48, 0.48]) M.tube([[x - 0.07, 0.92, -2.44], [x - 0.07, 0.9, -2.54], [x, 0.88, -2.585], [x + 0.07, 0.9, -2.54], [x + 0.07, 0.92, -2.44]], 0.018, 8);
  M.mat({ a: "rope", tint: [0.25, 0.23, 0.2], grime: 0.8 });
  {
    const P = [];
    for (let i = 0; i <= 26; i++) {
      const t = i / 26;
      P.push([-0.66 + 0.02 * Math.sin(t * 9), 1.315 + 0.012 * Math.sin(t * 23), -2 + t * 0 + 0]);
    }
    const C = [];
    for (let i = 0; i <= 30; i++) {
      const t = i / 30;
      C.push([-1 + 0.02 * Math.sin(t * 11), 1.312, -1.9 + 1.7 * t]);
    }
    M.tube(C, 0.013, 7);
    const C2 = C.map(([x, y, z]) => [x + 0.055 + 0.012 * Math.sin(z * 7), y + 2e-3, z + 0.04]);
    M.tube(C2, 0.013, 7);
  }
  M.mat({ a: "timber", grime: 0.8, tint: [0.42, 0.36, 0.28] });
  M.tube([[-1.04, 1.335, 0], [-1.04, 1.335, 0.95]], 0.016, 8);
  M.tube([[-0.965, 1.33, 1.12], [-0.965, 1.33, 1.85]], 0.017, 8);
  M.mat({ a: "rust", b: "dirt", blend: 0.3, tint: [0.22, 0.27, 0.29] });
  M.box([-1.13, 1.32, 0.93], [-0.95, 1.335, 1.2], { bev: 5e-3 });
  M.tube([[-1.09, 1.34, 1.8], [-0.965, 1.35, 1.845], [-0.84, 1.33, 1.8]], (s) => 8e-3 + 0.012 * Math.sin(s * 3.14), 8);
  M.mat({ a: "rust", b: "char", blend: 0.35, tint: [0.31, 0.34, 0.35] });
  M.xf(TRS2(0.94, 1.43, 1.55, 0, Math.PI / 2, 0), () => M.lathe([[0, -0.42], [0.09, -0.42], [0.105, -0.4], [0.105, 0.4], [0.09, 0.42], [0, 0.42]], 18));
  M.tube([[0.7, 1.4, 1.1], [0.86, 1.44, 1.08], [0.94, 1.43, 1.13]], 0.028, 10);
  M.tube([[0.94, 1.43, 1.96], [0.96, 1.45, 2.1], [1.02, 1.47, 2.22]], 0.026, 10, { cap: false });
  for (const z of [1.26, 1.55, 1.84]) M.xf(TRS2(0.94, 1.43, z, 0, Math.PI / 2, 0), () => M.lathe([[0.112, -0.018], [0.112, 0.018]], 18));
  M.mat({ a: PL, b: "dirt", grime: 0.7, tint: TINT });
  rivets(M, [-0.68, 1.21, 2.24], [0.68, 1.21, 2.24], [0, 0, 1], 0.1, 0.0135, Sd);
  rivets(M, [-0.68, 0.85, 2.24], [0.68, 0.85, 2.24], [0, 0, 1], 0.1, 0.0135, Sd);
  M.box([-0.3, 0.9, 2.235], [0.3, 1.16, 2.262], { bev: 8e-3 });
  for (const x of [-0.22, 0.22]) M.tube([[x, 1.165, 2.255], [x + 0.09, 1.165, 2.255]], 0.014, 8);
  M.mat({ a: "rust", b: "dirt", blend: 0.55, tint: [0.26, 0.32, 0.31] });
  for (const s of [-1, 1]) {
    const C = [[2.2, 0.98], [2.46, 0.98], [2.74, 0.9], [2.95, 0.72], [3.05, 0.52]];
    for (let i = 0; i < C.length - 1; i++) {
      const [z0, y0] = C[i], [z1, y1] = C[i + 1], a = Math.atan2(y1 - y0, z1 - z0), L = Math.hypot(z1 - z0, y1 - y0);
      M.xf(TRS2(s * 0.4, (y0 + y1) / 2, (z0 + z1) / 2, 0, -a, 0), () => M.box([-0.03, -0.055, -L / 2 - 0.012], [0.03, 0.055, L / 2 + 0.012], { bev: 8e-3 }));
    }
    M.tube([[s * 0.4, 0.62, 2.2], [s * 0.4, 0.8, 2.78]], 0.02, 8);
  }
  for (const [z, y] of [[2.62, 0.93], [2.98, 0.66]]) M.tube([[-0.4, y, z], [0.4, y, z]], 0.024, 10);
  M.box([-0.44, 0.47, 3], [0.44, 0.56, 3.075], { bev: 0.01 });
  M.mat({ a: PL, b: "dirt", grime: 0.8, tint: TINT });
  M.lathe([[0.8, 1.832], [0.8, 1.858], [0.74, 1.866], [0.6, 1.866]], 36, { z: -0.18 });
  return M;
}
function turret() {
  const M = new Mesh3(), f = St;
  M.mat({ a: PL, b: "rust", grime: 0.55, blend: 0.04, tint: TINT });
  const T = [0.29, 0.315, 0.245], B = [0.225, 0.19, 0.145];
  const K = 40, C = [[0.7, 0], [0.692, 0.1], [0.676, 0.3], [0.66, 0.48], [0.645, 0.5]], base = M.nv;
  for (let j = 0; j < C.length; j++) for (let i = 0; i <= K; i++) {
    const a = i / K * 6.28318, r = C[j][0], x = Math.cos(a) * r, z = Math.sin(a) * r, y = C[j][1], n = fbm2(x * 1.7 + 3, y * 1.7 + 2, z * 1.7, 3), c = sm(0.47, 0.53, fbm2(x * 0.9 + 5, y, z * 0.9 + 1, 2));
    M.v(x, y, z, Math.cos(a), j === 4 ? 0.9 : 0.035, Math.sin(a), a * 0.68, y, j ? 1 : 0.6, { blend: 0.1 * n, grime: 0.4 + 0.5 * n, dust: 0.1, tint: [0, 1, 2].map((k) => T[k] + (B[k] - T[k]) * c) });
  }
  for (let j = 0; j < C.length - 1; j++) for (let i = 0; i < K; i++) {
    const a = base + j * (K + 1) + i;
    M.quad(a, a + K + 1, a + K + 2, a + 1);
  }
  {
    const c = M.v(0, 0.505, 0, 0, 1, 0, 0, 0), r = [];
    for (let i = 0; i <= K; i++) {
      const a = i / K * 6.28318;
      r.push(M.v(Math.cos(a) * 0.645, 0.5, Math.sin(a) * 0.645, 0, 1, 0, Math.cos(a) * 0.645, Math.sin(a) * 0.645, 1, f([Math.cos(a), 2.3, Math.sin(a)])));
    }
    for (let i = 0; i < K; i++) M.tri(c, r[i + 1], r[i]);
  }
  for (const [y, r] of [[0.04, 0.7], [0.445, 0.665]]) for (let i = 0; i < 42; i++) {
    const a = i / 42 * 6.28318;
    rivet(M, [Math.cos(a) * r, y, Math.sin(a) * r], [Math.cos(a), 0, Math.sin(a)], 0.0125);
  }
  for (const a of [0.35, 1.35, 2.75, 3.9]) {
    const c = Math.cos(a), s = Math.sin(a);
    M.xf(TRS2(c * 0.685, 0.24, s * 0.685, -a + Math.PI / 2, -0.035, 0), () => M.box([-0.045, -0.235, -0.012], [0.045, 0.235, 0.012], { bev: 4e-3 }));
    for (let k = 0; k < 5; k++) for (const d of [-0.03, 0.03]) rivet(M, [c * 0.7 - s * d, 0.05 + k * 0.095, s * 0.7 + c * d], [c, 0, s], 0.011);
  }
  for (let i = 0; i < 26; i++) {
    const a = i / 26 * 6.28318;
    rivet(M, [Math.cos(a) * 0.6, 0.504, Math.sin(a) * 0.6], [0, 1, 0], 0.011);
  }
  for (const s of [-1, 1]) {
    M.mat({ a: "char", tint: [0.1, 0.1, 0.1], grime: 1 });
    M.xf(TRS2(s * 0.684, 0.33, -0.12, 0, 0, 0), () => M.box([-8e-3, -6e-3, -0.1], [8e-3, 6e-3, 0.1], { bev: 0 }));
    M.mat({ a: PL, b: "rust", blend: 0.1, tint: TINT });
    M.xf(TRS2(s * 0.686, 0.355, -0.12, 0, 0, 0), () => M.box([-0.012, 0, -0.13], [0.012, 0.022, 0.13], { bev: 4e-3 }));
    M.tube([[s * 0.5, 0.5, 0.32], [s * 0.5, 0.56, 0.32], [s * 0.5, 0.56, 0.4], [s * 0.5, 0.5, 0.4]], 0.012, 7);
  }
  M.mat({ a: PL, b: "dirt", grime: 0.6, tint: TINT });
  M.xf(TRS2(0.12, 0.5, 0.14), () => {
    M.lathe([[0.29, 0], [0.285, 0.12], [0.275, 0.125], [0.27, 0.155], [0.335, 0.16], [0.33, 0.185], [0.2, 0.205], [0, 0.212]], 28);
    for (let i = 0; i < 20; i++) {
      const a = i / 20 * 6.283;
      rivet(M, [Math.cos(a) * 0.287, 0.03, Math.sin(a) * 0.287], [Math.cos(a), 0, Math.sin(a)], 0.01);
    }
    M.mat({ a: "char", tint: [0.1, 0.1, 0.1], grime: 1 });
    for (let i = 0; i < 6; i++) {
      const a = i / 6 * 6.283 + 0.3;
      M.xf(TRS2(Math.cos(a) * 0.287, 0.085, Math.sin(a) * 0.287, -a + Math.PI / 2), () => M.box([-0.055, -6e-3, -6e-3], [0.055, 6e-3, 6e-3], { bev: 0 }));
    }
  });
  M.mat({ a: PL, b: "rust", grime: 0.7, blend: 0.1, tint: TINT });
  {
    const a = 1.95, c = Math.cos(a), s = Math.sin(a);
    M.xf(TRS2(c * 0.68, 0.26, s * 0.68, -a + Math.PI / 2), () => M.xf(TRS2(0, 0, 0, 0, Math.PI / 2), () => M.lathe([[0.15, -0.02], [0.15, 0.025], [0.12, 0.04], [0.09, 0.08], [0, 0.1]], 16)));
    M.mat({ a: "rust", tint: [0.15, 0.2, 0.24], grime: 0.8 });
    M.tube([[c * 0.74, 0.26, s * 0.74], [c * 1.1, 0.255, s * 1.1]], (t) => t < 0.7 ? 0.02 : 0.012, 10);
  }
  return M;
}
function gun() {
  const M = new Mesh3();
  M.mat({ a: PL, b: "rust", grime: 0.55, blend: 0.08, tint: TINT });
  prism(M, [[-0.13, -0.16], [0.1, -0.16], [0.1, 0.16], [-0.1, 0.16], [-0.17, 0.06]], -0.2, 0.2, { f: (p) => ({ blend: 0.08, grime: 0.6, tint: TINT }), bev: 0.02 });
  for (const x of [-0.17, 0.17]) for (const y of [-0.12, -0.04, 0.04]) rivet(M, [x, y, -0.15], [0, 0, -1], 0.011);
  M.xf(TRS2(0, 0, -0.12, 0, -Math.PI / 2), () => M.lathe([[0.115, 0], [0.115, 0.1], [0.098, 0.13], [0.082, 0.14], [0.08, 0.3], [0.058, 0.33], [0.055, 0.7], [0.066, 0.705], [0.066, 0.745], [0.055, 0.75], [0.0305, 0.75]], 22));
  M.mat({ a: "char", tint: [0.08, 0.08, 0.08], grime: 1 });
  M.xf(TRS2(0, 0, -0.12, 0, -Math.PI / 2), () => M.lathe([[0.0305, 0.75], [0.029, 0.55], [0, 0.55]], 16));
  return M;
}
function wheel() {
  const M = new Mesh3();
  M.mat({ a: "rust", b: "dirt", blend: 0.6, grime: 0.7, tint: [0.25, 0.31, 0.31] });
  wheelX(M, [[0.05, -0.1], [WR, -0.1], [WR, -0.03], [0.12, -0.025], [0.12, 0.025], [WR, 0.03], [WR, 0.1], [0.135, 0.1], [0.13, 0.07], [0.06, 0.055], [0.055, 0.115], [0.035, 0.13], [0, 0.13]], 22);
  wheelX(M, [[0, -0.1], [0.05, -0.1]].reverse(), 12);
  return M;
}
function roller() {
  const M = new Mesh3();
  M.mat({ a: "rust", b: "dirt", blend: 0.45, tint: [0.25, 0.31, 0.31] });
  wheelX(M, [[0, -0.11], [0.085, -0.11], [0.085, 0.11], [0.05, 0.115], [0.03, 0.14], [0, 0.14]], 14);
  return M;
}
function idler(spr) {
  const M = new Mesh3(), R = (spr ? SPR : IDL)[2];
  M.mat({ a: "rust", b: "dirt", blend: 0.5, grime: 0.8, tint: [0.26, 0.33, 0.31] });
  wheelX(M, [[R - 0.05, -0.12], [R - 0.012, -0.12], [R - 0.012, 0.12], [R - 0.05, 0.12], [R - 0.055, 0.03], [R - 0.055, -0.03], [R - 0.05, -0.12]], 30);
  wheelX(M, [[0.1, -0.12], [0.1, 0.1], [0.085, 0.13], [0.05, 0.15], [0, 0.15]], 18);
  const n = spr ? 0 : 8;
  for (let i = 0; i < n; i++) {
    const a = i / n * 6.28318;
    M.xf(TRS2(0, Math.sin(a) * (R * 0.5), Math.cos(a) * (R * 0.5), 0, -a), () => M.box([-0.03, -0.035, -R * 0.5 + 0.06], [0.03, 0.035, R * 0.5 - 0.03], { bev: 0.01 }));
  }
  if (spr) {
    wheelX(M, [[R - 0.05, 0], [0.09, 0.02], [0.09, 0.05], [R - 0.05, 0.05]], 30);
    wheelX(M, [[0.09, -0.04], [R - 0.05, -0.04]], 30);
    for (let i = 0; i < 8; i++) {
      const a = i / 8 * 6.283;
      rivet(M, [0.055, Math.sin(a) * 0.17, Math.cos(a) * 0.17], [1, 0, 0], 0.02);
      rivet(M, [-0.045, Math.sin(a) * 0.17, Math.cos(a) * 0.17], [-1, 0, 0], 0.02);
    }
    for (let i = 0; i < 17; i++) {
      const a = i / 17 * 6.28318;
      M.xf(TRS2(0, Math.sin(a) * (R + 0.012), Math.cos(a) * (R + 0.012), 0, -a), () => M.box([-0.028, -0.022, -0.045], [0.028, 0.022, 0.035], { bev: 0.01 }));
    }
  }
  return M;
}
function shoe(p) {
  const M = new Mesh3(), h = p / 2 - 6e-3;
  M.mat({ a: "rust", b: "dirt", blend: 0.55, grime: 0.7, tint: [0.29, 0.35, 0.35] });
  M.box([-TW / 2, -0.012, -h], [TW / 2, 0.012, h], { bev: 6e-3 });
  M.mat({ a: "rust", b: "dirt", blend: 0.3, grime: 0.5, tint: [0.34, 0.42, 0.43] });
  M.box([-TW / 2 + 4e-3, -0.042, -0.014], [TW / 2 - 4e-3, -0.01, 0.014], { bev: 8e-3 });
  M.mat({ a: "rust", b: "dirt", blend: 0.6, tint: [0.26, 0.32, 0.32] });
  for (const x of [-0.055, 0.055]) M.box([x - 0.012, 0.01, -0.03], [x + 0.012, 0.055, 0.03], { bev: 8e-3 });
  for (const x of [-0.1, 0, 0.1]) M.tube([[x - 0.035, 0, -p / 2], [x + 0.035, 0, -p / 2]], 0.013, 7);
  return M;
}
function path() {
  const P = [], arc = (c, a0, a1, n) => {
    for (let i = 0; i <= n; i++) {
      const a = a0 + (a1 - a0) * i / n;
      P.push([c[0] + Math.cos(a) * (c[2] + 0.012), c[1] + Math.sin(a) * (c[2] + 0.012)]);
    }
  };
  const y0 = 0.045;
  P.push([WZ[0] - 0.02, y0], [0, y0], [WZ[8] + 0.02, y0]);
  arc(SPR, -1.05, 1.45, 12);
  const top = [SPR[0] + 0.04, SPR[1] + SPR[2] + 0.012];
  const R = [...RZ].reverse(), ry = 1.115;
  let prev = [P[P.length - 1][0], P[P.length - 1][1]];
  for (const z of [...R, null]) {
    const q = z == null ? [IDL[0] + Math.cos(1.68) * (IDL[2] + 0.012), IDL[1] + Math.sin(1.68) * (IDL[2] + 0.012)] : [z, ry];
    for (let i = 1; i <= 5; i++) {
      const t = i / 5;
      P.push([prev[0] + (q[0] - prev[0]) * t, prev[1] + (q[1] - prev[1]) * t - 0.028 * 4 * t * (1 - t)]);
    }
    prev = q;
  }
  P.pop();
  arc(IDL, 1.68, 4.15, 12);
  P.push(P[0]);
  const D2 = [0];
  for (let i = 1; i < P.length; i++) D2.push(D2[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]));
  const L = D2[D2.length - 1];
  return { L, at(s) {
    s = (s % L + L) % L;
    let a = 0, b = D2.length - 1;
    while (b - a > 1) {
      const m = a + b >> 1;
      D2[m] <= s ? a = m : b = m;
    }
    const t = (s - D2[a]) / (D2[b] - D2[a] || 1);
    return [P[a][0] + (P[b][0] - P[a][0]) * t, P[a][1] + (P[b][1] - P[a][1]) * t];
  } };
}
function makeTank({ mat: mat2 }) {
  const root = new Group();
  root.name = "tank";
  const mk2 = (M, m2 = mat2) => {
    const o = new Mesh(meshGeo3(M), m2);
    o.castShadow = o.receiveShadow = true;
    return o;
  };
  root.add(mk2(hull2()));
  const tur = new Group();
  tur.position.set(0, 1.862, -0.18);
  tur.add(mk2(turret()));
  root.add(tur);
  const g = new Group();
  g.position.set(0, 0.255, -0.66);
  g.add(mk2(gun()));
  tur.add(g);
  const pa = path(), N = Math.round(pa.L / 0.118), pitch = pa.L / N, inst = (M, n) => {
    const o = new InstancedMesh(meshGeo3(M), mat2, n);
    o.castShadow = o.receiveShadow = true;
    o.frustumCulled = false;
    root.add(o);
    return o;
  };
  const sh = inst(shoe(pitch), N * 2), wh = inst(wheel(), 18), ro = inst(roller(), 10), id = inst(idler(false), 2), sp = inst(idler(true), 2);
  const m = new Matrix4(), q = new Quaternion(), q2 = new Quaternion(), v = new Vector3(), one = new Vector3(1, 1, 1), X2 = new Vector3(1, 0, 0), Y = new Vector3(0, 1, 0);
  let off = 0;
  const put = (o, i, s, x, y, z, a) => {
    q.setFromAxisAngle(X2, a);
    if (s < 0) q.premultiply(q2.setFromAxisAngle(Y, Math.PI));
    o.setMatrixAt(i, m.compose(v.set(x, y, z), q, one));
  };
  const roll = (d) => {
    off += d;
    for (let k = 0; k < 2; k++) {
      const s = k ? 1 : -1;
      for (let i = 0; i < N; i++) {
        const a = i * pitch + off, c = pa.at(a), e = pa.at(a + 0.02), b = pa.at(a - 0.02);
        q.setFromAxisAngle(X2, -Math.atan2(e[1] - b[1], e[0] - b[0]));
        sh.setMatrixAt(k * N + i, m.compose(v.set(s * TX, c[1], c[0]), q, one));
      }
      const f = s > 0 ? -1 : 1;
      WZ.forEach((z, i) => put(wh, k * 9 + i, s, s * TX, WR + 0.058, z, f * off / WR));
      RZ.forEach((z, i) => put(ro, k * 5 + i, s, s * TX, 1.115 - 0.012 - 0.085 - 0, z, f * off / 0.085));
      put(id, k, s, s * TX, IDL[1], IDL[0], f * off / IDL[2]);
      put(sp, k, s, s * TX, SPR[1], SPR[0], f * off / SPR[2]);
    }
    for (const o of [sh, wh, ro, id, sp]) o.instanceMatrix.needsUpdate = true;
  };
  roll(0);
  const lamp = new Mesh(new CircleGeometry(0.094, 20), new MeshBasicNodeMaterial({ color: new Color(9, 7.2, 4.6) }));
  lamp.position.set(-0.12, 1.425, -1.845);
  lamp.rotation.y = Math.PI;
  root.add(lamp);
  return { root, turret: tur, gun: g, lamp, roll, muzzle: new Vector3(0, 0, -0.9) };
}

// src/props/plane.js
var meshGeo4 = (M) => wind(meshGeo2(M));
var G = [0.27, 0.3, 0.24];
var RED = [0.5, 0.12, 0.1];
var WH = [0.62, 0.6, 0.54];
var loft = (M, R, f) => {
  const b = M.nv, k = R[0].length - 1;
  R.forEach((r, j) => r.forEach((p, i) => {
    const a = r[Math.max(0, i - 1)] || p, c = r[Math.min(k, i + 1)] || p, u = (R[j - 1] || r)[i], d = (R[j + 1] || r)[i], s = [c[0] - a[0], c[1] - a[1], c[2] - a[2]], t = [d[0] - u[0], d[1] - u[1], d[2] - u[2]];
    const n = [s[1] * t[2] - s[2] * t[1], s[2] * t[0] - s[0] * t[2], s[0] * t[1] - s[1] * t[0]];
    M.v(...p, ...n.map((v) => v * f), p[0] + i * 0.1, p[2], 1, mk(p));
  }));
  for (let j = 0; j < R.length - 1; j++) for (let i = 0; i < k; i++) {
    const a = b + j * (k + 1) + i;
    f > 0 ? M.quad(a, a + 1, a + k + 2, a + k + 1) : M.quad(a, a + k + 1, a + k + 2, a + 1);
  }
};
var disc = [];
var mk = (p) => {
  let t = G;
  for (const [x, z, r, ax] of disc) {
    const d = ax ? Math.hypot(p[2] - z, p[1] - x) : Math.hypot(p[0] - x, p[2] - z);
    if (d < r) t = RED;
    else if (d < r * 1.13) t = WH;
  }
  const n = fbm2(p[0] * 1.3 + 4, p[1] * 2, p[2] * 1.3, 3);
  return { tint: t.map((v) => v * (0.85 + 0.3 * n)), grime: 0.4 + 0.5 * n, blend: 0 };
};
var AF = [[1, 0], [0.75, 0.035], [0.45, 0.075], [0.2, 0.085], [0.06, 0.055], [0, 0], [0.06, -0.022], [0.3, -0.02], [0.7, -0.012], [1, 0]];
var AF3 = AF.flatMap((p, i) => i === AF.length - 1 ? [p] : Math.abs(AF[i + 1][0] - p[0]) < 0.1 ? [p] : [0, 1 / 3, 2 / 3].map((t) => p.map((v, k) => v + (AF[i + 1][k] - v) * t)));
function wing(M, { y, z, c, half, dih, x0 = 0 }) {
  const af = AF3;
  for (const s of [-1, 1]) {
    const R = [], n = Math.round(half * 13);
    for (let i = 0; i <= n; i++) {
      const t = i / n, x = x0 + (half - x0) * t, e = Math.max(0, (x - (half - c * 0.52)) / (c * 0.52)), k = Math.sqrt(Math.max(4e-4, 1 - e * e));
      R.push(af.map(([a, h]) => [s * x, y + dih * x + h * c * k, z + (0.5 + (a - 0.5) * k - 0.5) * c + 0 + c * 0 + (a >= 0 ? 0 : 0)]));
    }
    loft(M, R, s);
  }
}
function makePlane({ mat: mat2 }) {
  const M = new Mesh3();
  M.mat({ a: "floor", b: "rust", grime: 0.5 });
  const F = [[-3.05, 0, 0.4, 0.4], [-2.7, 0, 0.52, 0.53], [-2.2, 0, 0.53, 0.55], [-1.7, 0.02, 0.46, 0.55], [-1, 0.04, 0.42, 0.58], [0, 0.05, 0.4, 0.58], [1, 0.06, 0.35, 0.5], [2.4, 0.12, 0.24, 0.36], [3.8, 0.2, 0.12, 0.24], [4.5, 0.24, 0.03, 0.12]];
  disc = [[0.1, 2, 0.3, 1]];
  loft(M, F.flatMap((s, i) => {
    if (i === F.length - 1) return [s];
    const n = F[i + 1];
    return [0, 1 / 3, 2 / 3].map((t) => s.map((v, k) => v + (n[k] - v) * t));
  }).map(([z, y, a, b]) => Array.from({ length: 21 }, (_, i) => {
    const t = i / 20 * 6.28318;
    return [Math.cos(t) * a, y + Math.sin(t) * b, z];
  })), 1);
  M.mat({ a: "floor", b: "char", blend: 0.2, tint: [0.1, 0.1, 0.12], grime: 0.6 });
  M.xf(TRS2(0, 0, -2.2, 0, -Math.PI / 2), () => M.lathe([[0.55, 0], [0.6, 0.1], [0.6, 0.78], [0.55, 0.86], [0.46, 0.88], [0.44, 0.8], [0.4, 0.5]], 26));
  M.mat({ a: "rust", tint: [0.2, 0.2, 0.2] });
  for (let i = 0; i < 9; i++) {
    const a = i / 9 * 6.283;
    M.tube([[0, 0, -2.85], [Math.cos(a) * 0.42, Math.sin(a) * 0.42, -2.85]], 0.075, 8);
  }
  M.mat({ a: "floor", grime: 0.5 });
  disc = [[3.9, -0.62, 0.42], [-3.9, -0.62, 0.42]];
  wing(M, { y: 1.35, z: -0.62, c: 1.62, half: 5.2, dih: 0.012 });
  disc = [[3.6, -0.1, 0.4], [-3.6, -0.1, 0.4]];
  wing(M, { y: -0.38, z: -0.1, c: 1.45, half: 5, dih: 0.045, x0: 0.2 });
  disc = [];
  wing(M, { y: 0.26, z: 3.9, c: 0.95, half: 1.7, dih: 0 });
  {
    const R = [];
    for (let i = 0; i <= 10; i++) {
      const t = i / 10, y = 0.2 + 1.15 * t, k = Math.sqrt(1 - Math.max(0, (t - 0.45) / 0.55) ** 2 + 5e-4), z0 = 3.55 + t * 0.55, z1 = 4.62 - 0.02 * t, m2 = (z0 + z1) / 2, h = (z1 - z0) / 2 * k;
      R.push([[0, y, m2 + h], [0.035 * k, y, m2], [0, y, m2 - h], [-0.035 * k, y, m2], [0, y, m2 + h]]);
    }
    loft(M, R, -1);
  }
  M.mat({ a: "floor", tint: [0.22, 0.25, 0.2], grime: 0.6 });
  for (const s of [-1, 1]) {
    for (const [zu, zl] of [[-1.05, -0.52], [-0.18, 0.3]]) M.tube([[s * 4, -0.2, zl], [s * 4.15, 1.41, zu]], 0.036, 8);
    for (const [zu, zl] of [[-1.05, -0.9], [-0.2, -0.1]]) M.tube([[s * 0.34, 0.45, zl], [s * 0.62, 1.36, zu]], 0.03, 8);
    M.tube([[s * 0.3, -0.42, -1.6], [s * 0.95, -1.12, -1.75]], 0.05, 8);
    M.tube([[s * 0.28, -0.45, -0.7], [s * 0.95, -1.12, -1.7]], 0.035, 8);
    M.tube([[s * 0.95, -1.12, -1.75], [0, -0.55, -1.7]], 0.02, 6);
    for (const [a, b] of [[[s * 0.4, -0.36, -0.5], [s * 4.1, 1.38, -1]], [[s * 0.62, 1.34, -1], [s * 3.95, -0.2, -0.5]], [[s * 0.4, -0.36, 0.25], [s * 4.1, 1.38, -0.2]], [[s * 0.62, 1.34, -0.2], [s * 3.95, -0.2, 0.28]]]) M.tube([a, b], 8e-3, 4);
    M.mat({ a: "char", tint: [0.16, 0.15, 0.14], grime: 0.8 });
    M.xf(TRS2(s * 1.02, -1.12, -1.75, 0, 0, Math.PI / 2), () => M.lathe([[0, -0.09], [0.22, -0.085], [0.33, -0.07], [0.37, 0], [0.33, 0.07], [0.22, 0.085], [0, 0.09]], 22));
    M.mat({ a: "floor", tint: [0.22, 0.25, 0.2], grime: 0.6 });
  }
  M.tube([[0, -0.02, 4.1], [0, -0.28, 4.35]], 0.025, 6);
  M.mat({ a: "char", tint: [0.08, 0.08, 0.08] });
  M.xf(TRS2(0, 0.6, 0.25), () => M.lathe([[0.27, -0.05], [0.27, 0.03], [0.22, 0.05]], 16));
  const root = new Group();
  root.name = "plane";
  const m = new Mesh(meshGeo4(M), mat2);
  m.castShadow = true;
  root.add(m);
  const P = new Mesh3();
  P.mat({ a: "timber", tint: [0.42, 0.26, 0.2], grime: 0.4 });
  for (const s of [0, 1]) P.xf(TRS2(0, 0, 0, 0, 0, s * Math.PI + 0.3), () => {
    for (let i = 0; i < 8; i++) {
      const a = 0.12 + i * 0.145, w = 0.09 * Math.sin(0.5 + i * 0.32) + 0.03;
      P.xf(TRS2(a, 0, 0, 0, 0.75 - i * 0.075), () => P.box([-0.075, -w, -0.014], [0.075, w, 0.014], { bev: 4e-3 }));
    }
  });
  P.mat({ a: "rust", tint: [0.4, 0.38, 0.35] });
  P.xf(TRS2(0, 0, 0.02, 0, -Math.PI / 2), () => P.lathe([[0.11, 0], [0.11, 0.1], [0.08, 0.17], [0, 0.21]], 14));
  const prop = new Mesh(meshGeo4(P), mat2);
  prop.position.set(0, 0, -3.13);
  root.add(prop);
  return { root, prop };
}

// src/props/stage.js
var CH2 = /* @__PURE__ */ new Set(["dusk", "lamp", "black", "rain"]);
var V2 = Vector3;
var FH2 = FH;
var M_ = MARK;
var cl3 = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
var sm3 = (a, b, x) => {
  const t = cl3((x - a) / (b - a));
  return t * t * (3 - 2 * t);
};
var lerp2 = (a, b, k) => a + (b - a) * k;
var geo2 = (M) => wind(meshGeo(M));
var rnd2 = (s) => {
  let a = s >>> 0;
  return () => {
    a = a + 1831565813 | 0;
    let t = Math.imul(a ^ a >>> 15, 1 | a);
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  };
};
function sackGeos(nu, nv, n = 4) {
  return Array.from({ length: n }, (_, k) => {
    const M = sackMesh(k + 1, nu, nv), c = [1, 0.92, 1.06, 0.86][k];
    const f = M.finish();
    for (let i = 0; i < f.tint.length; i += 4) for (let j = 0; j < 3; j++) f.tint[i + j] = Math.min(255, f.tint[i + j] * c);
    return wind(meshGeo(f));
  });
}
function leafMesh(s, W, H) {
  const M = new Mesh3(), X2 = (a, b) => s > 0 ? [a, b] : [-b, -a], bx = (x0, y0, z0, x1, y1, z1, o) => {
    const [a, b] = X2(x0, x1);
    M.box([a, y0, z0], [b, y1, z1], o);
  };
  const n = 7;
  for (let i = 0; i < n; i++) {
    const t = 0.36 + 0.05 * fbm2(i * 3.1, s * 7, 1, 2);
    M.mat({ a: "plank", grime: 0.6, tint: [t, t * 0.96, t * 0.9] });
    bx(0.012 + i * (W - 0.02) / n, 0.03, -0.045, 6e-3 + (i + 1) * (W - 0.02) / n, H, 5e-3, { bev: 5e-3, seg: 0.6 });
  }
  for (let i = 0; i < 2; i++) for (let j = 0; j < 3; j++) {
    M.mat({ a: "rust", b: "paint", blend: 0.62, grime: 0.75, wet: j === 0 ? 0.25 : 0, tint: [0.33 + 0.03 * i, 0.35, 0.34 - 0.02 * j] });
    const x0 = 0.01 + i * (W - 0.02) / 2, x1 = 0.02 + (i + 1) * (W - 0.03) / 2, y0 = 0.03 + j * (H - 0.03) / 3, y1 = 0.04 + (j + 1) * (H - 0.04) / 3, z = 0.01 + 3e-3 * ((i + j) % 2);
    bx(x0, y0, 6e-3, x1, y1, z, { bev: 15e-4, seg: 0.35 });
    const xs = X2(x0, x1);
    M.mat({ a: "rust", grime: 0.7, tint: [0.3, 0.32, 0.33] });
    for (const y of [y0 + 0.05, y1 - 0.05]) rivets(M, [xs[0] + 0.05, y, z], [xs[1] - 0.05, y, z], [0, 0, 1], 0.17, 0.01);
  }
  M.mat({ a: "timber", grime: 0.6, tint: [0.36, 0.33, 0.29] });
  for (const y of [0.32, 1.62, 2.92]) bx(0.03, y, -0.1, W - 0.03, y + 0.17, -0.045, { bev: 8e-3 });
  for (const y of [0.49, 1.79]) {
    const a = Math.atan2(1.13, W - 0.2) * s;
    const c = X2(W / 2, W / 2)[0];
    M.xf(TRS2(c, y + 0.565, -0.072, 0, 0, -a), () => M.box([-Math.hypot(W - 0.2, 1.13) / 2 + 0.08, -0.07, -0.026], [Math.hypot(W - 0.2, 1.13) / 2 - 0.08, 0.07, 0.026], { bev: 6e-3 }));
  }
  M.mat({ a: "rust", b: "paint", blend: 0.3, grime: 0.7, tint: [0.24, 0.25, 0.26] });
  for (const y of [0.4, 1.7, 3]) {
    bx(-0.05, y - 0.035, 0.012, W * 0.72, y + 0.035, 0.024, { bev: 4e-3 });
    const e = X2(W * 0.72, W * 0.72)[0];
    M.lathe([[0, -0.045], [0.028, -0.045], [0.028, 0.045], [0, 0.045]], 12, { x: 0, y, z: 0.012 });
    for (let k = 0; k < 5; k++) rivet(M, [s * (0.12 + k * 0.25), y, 0.024], [0, 0, 1], 0.014);
    void e;
  }
  bx(W - 0.3, 1.3, -0.135, W - 0.18, 1.4, -0.1, { bev: 6e-3 });
  bx(W - 0.3, 1.22, -0.16, W - 0.18, 1.3, -0.1, { bev: 6e-3 });
  const rx = s * (W - 0.17);
  {
    const P = [];
    for (let i = 0; i <= 18; i++) {
      const a = i / 18 * 6.283;
      P.push([rx + Math.cos(a) * 0.075, 1.13 + Math.sin(a) * 0.075, 0.055]);
    }
    M.tube(P, 0.01, 7, { cap: false });
    M.tube([[rx, 1.2, 0.01], [rx, 1.215, 0.05], [rx, 1.19, 0.07]], 0.012, 7);
  }
  return M;
}
function beamMesh() {
  const M = new Mesh3();
  charBeam(M, { L: 4.6 });
  return M;
}
function lampMesh2() {
  const M = new Mesh3();
  M.mat({ a: "paint", b: "rust", blend: 0.4, grime: 0.7, tint: [0.3, 0.32, 0.27] });
  M.xf(TRS2(0, 0, 0, 0, 0, -Math.PI / 2), () => {
    M.lathe([[0, -0.52], [0.18, -0.5], [0.34, -0.42], [0.45, -0.26], [0.47, -0.18], [0.47, 0.26], [0.5, 0.27], [0.5, 0.33], [0.455, 0.335], [0.445, 0.25], [0.4, 0.05], [0.2, -0.12], [0, -0.16]], 40);
    for (const y of [-0.16, 0.1]) M.lathe([[0.47, y - 0.02], [0.485, y - 0.015], [0.485, y + 0.015], [0.47, y + 0.02]], 40);
  });
  for (let i = 0; i < 14; i++) {
    const a = i / 14 * 6.283;
    rivet(M, [0.3, Math.sin(a) * 0.503, Math.cos(a) * 0.503], [0, Math.sin(a), Math.cos(a)], 0.014);
  }
  M.box([-0.3, 0.46, -0.11], [0.02, 0.6, 0.11], { bev: 0.012 });
  for (let i = 0; i < 5; i++) M.box([-0.28 + i * 0.06, 0.6, -0.09], [-0.255 + i * 0.06, 0.625, 0.09], { bev: 2e-3 });
  M.mat({ a: "rust", b: "paint", blend: 0.5, grime: 0.8, tint: [0.26, 0.28, 0.25] });
  for (const s of [-1, 1]) {
    M.box([-0.05, -0.95, s * 0.56 - 0.03], [0.05, 0.06, s * 0.56 + 0.03], { bev: 0.01 });
    M.xf(TRS2(0, 0, s * 0.53, 0, Math.PI / 2, 0), () => M.lathe([[0, -0.06], [0.075, -0.06], [0.075, 0.06], [0, 0.06]], 16));
  }
  M.box([-0.09, -1.02, -0.6], [0.09, -0.92, 0.6], { bev: 0.01 });
  M.lathe([[0, -1.02], [0.3, -1.02], [0.34, -1.1], [0.34, -1.18], [0, -1.18]], 24);
  for (let i = 0; i < 3; i++) {
    const a = i / 3 * 6.283 + 0.4;
    M.tube([[Math.cos(a) * 0.2, -1.12, Math.sin(a) * 0.2], [Math.cos(a) * 1, -1.62, Math.sin(a) * 1]], 0.035, 8);
  }
  M.mat({ a: "rope", tint: [0.12, 0.12, 0.12], grime: 0.9 });
  {
    const P = [];
    for (let i = 0; i <= 24; i++) {
      const t = i / 24;
      P.push([-0.42 - 0.9 * t, -0.1 - 1.5 * Math.pow(t, 0.6) + 0.06 * Math.sin(t * 12), 0.1 + 0.25 * Math.sin(t * 5)]);
    }
    M.tube(P, 0.022, 7);
  }
  const sk2 = [0, 1].map((k) => sackMesh(k + 2, 12, 9).finish());
  for (let r = 0; r < 3; r++) for (let i = 0; i < 13; i++) {
    const a = 0.55 + i / 13 * 5.15 + r * 0.2;
    M.add(sk2[i % 2], TRS2(Math.cos(a) * 1.95, -1.72 + r * 0.2, Math.sin(a) * 1.95, -a + Math.PI / 2), { tint: [0.9, 0.88, 0.84] });
  }
  M.mat({ a: "plank", grime: 0.7, tint: [0.34, 0.32, 0.29] });
  for (let i = 0; i < 9; i++) M.box([-1.9 + i * 0.42, -1.76, -1.9], [-1.5 + i * 0.42, -1.7, 1.9], { bev: 4e-3 });
  M.mat({ a: "timber", grime: 0.7, tint: [0.32, 0.29, 0.25] });
  for (const x of [-1.7, 1.7]) for (const z of [-1.7, 1.7]) M.box([x - 0.09, -6, z - 0.09], [x + 0.09, -1.75, z + 0.09], { bev: 0.01 });
  for (const z of [-1.7, 1.7]) for (const f of [1, -1]) M.tube([[-1.7 * f, -5.6, z], [1.7 * f, -2, z]], 0.045, 6);
  for (const x of [-1.7, 1.7]) for (const f of [1, -1]) M.tube([[x, -5.6, -1.7 * f], [x, -2, 1.7 * f]], 0.045, 6);
  return M;
}
function boardMesh() {
  const M = new Mesh3(), w = 0.675, h = 0.5;
  M.mat({ a: "timber", grime: 0.6, tint: [0.42, 0.36, 0.28] });
  const f = 0.045;
  M.box([-w - f, -h - f, -0.018], [w + f, -h, 0.018], { bev: 4e-3 });
  M.box([-w - f, h, -0.018], [w + f, h + f, 0.018], { bev: 4e-3 });
  for (const s of [-1, 1]) M.box([s > 0 ? w : -w - f, -h, -0.018], [s > 0 ? w + f : -w, h, 0.018], { bev: 4e-3 });
  M.mat({ a: "plank", grime: 0.6, tint: [0.35, 0.31, 0.26] });
  M.box([-w, -h, 4e-3], [w, h, 0.014], { bev: 0 });
  for (const s of [-1, 1]) {
    M.mat({ a: "timber", grime: 0.6, tint: [0.46, 0.4, 0.31] });
    M.tube([[s * 0.42, 0.42, 0.035], [s * 0.4, -1.5, 0.05]], 0.019, 8);
  }
  return M;
}
function lanternMesh(L) {
  const M = new Mesh3();
  for (const [x, y, z] of L) {
    lantern(M, x, y, z, { yaw: z * 1.7 });
    M.mat({ a: "rust", grime: 0.7, tint: [0.2, 0.19, 0.18] });
    M.tube([[x, y + 0.375, z], [x - (x < 1 ? 0.06 : 0), y + 0.41, z + (x < 1 ? 0 : z < 5 ? -0.1 : 0.08)]], 6e-3, 5);
  }
  return M;
}
function keepTop(tLetter, mat2) {
  const pg = new PlaneGeometry(0.17, 0.226, 16, 30), P = pg.attributes.position;
  for (let i = 0; i < P.count; i++) {
    const x = P.getX(i) / 0.085, q = P.getY(i) / 0.113, f = Math.abs((q + 1) * 1.5 % 1 - 0.5) * 2;
    P.setZ(i, 3e-3 + 2e-3 * (1 - f) * (1 - 0.4 * x * x) + 0.01 * Math.pow(cl3(x + q - 1.15), 2) * 3 + 16e-4 * Math.sin(x * 4 + q * 6));
  }
  pg.computeVertexNormals();
  const pap = new Mesh(pg, new MeshStandardNodeMaterial({ map: tLetter, roughness: 0.93, side: DoubleSide }));
  pap.castShadow = pap.receiveShadow = true;
  const top = new Group();
  pap.rotation.x = -Math.PI / 2;
  pap.position.set(-0.055, 2e-3, 0.01);
  pap.rotation.z = -1.5;
  top.add(pap);
  const pencil = new Mesh3();
  pencil.mat({ a: "paint", tint: [0.42, 0.2, 0.15], grime: 0.4 });
  pencil.tube([[0, 0, 0], [0.052, 0, 0]], 36e-4, 6);
  pencil.mat({ a: "timber", tint: [0.8, 0.66, 0.48], grime: 0.1 });
  pencil.tube([[0.052, 0, 0], [0.063, 0, 0]], (s) => 36e-4 * (1 - s * 0.75), 6);
  pencil.mat({ a: "char", tint: [0.2, 0.2, 0.2] });
  pencil.tube([[0.062, 0, 0], [0.0665, 0, 0]], (s) => 11e-4 * (1 - s * 0.8), 5);
  const pc = new Mesh(geo2(pencil), mat2);
  pc.castShadow = true;
  pc.position.set(-0.02, 0.0125, 0.118);
  pc.rotation.y = 0.5;
  top.add(pc);
  const gl = new Group(), fr = new MeshStandardNodeMaterial({ color: 7169628, metalness: 0.9, roughness: 0.36 }), tube = (pts, r) => {
    const m = new Mesh(new TubeGeometry(new CatmullRomCurve3(pts.map((p) => new V2(...p))), 24, r, 7), fr);
    m.castShadow = true;
    gl.add(m);
  };
  const Rr = 0.0215;
  for (const s of [-1, 1]) {
    const t = new Mesh(new TorusGeometry(Rr, 115e-5, 8, 44), fr);
    t.position.x = s * 0.0315;
    t.castShadow = true;
    gl.add(t);
  }
  tube([[-0.0102, 4e-3, 0], [-4e-3, 85e-4, -2e-3], [4e-3, 85e-4, -2e-3], [0.0102, 4e-3, 0]], 11e-4);
  tube([[-0.053, 4e-3, 0], [-0.056, 4e-3, -4e-3], [-0.054, 3e-3, -0.05], [-0.05, -1e-3, -0.105], [-0.049, -0.016, -0.128], [-0.05, -0.024, -0.13]], 9e-4);
  tube([[0.053, 4e-3, 0], [0.056, 4e-3, -4e-3], [0.04, 3e-3, -0.03], [-0.02, 2e-3, -0.04], [-0.046, 0, -0.036]], 9e-4);
  const lens = new MeshPhysicalNodeMaterial({ color: 16777215, roughness: 0.06, metalness: 0, transparent: true, opacity: 0.16, specularIntensity: 1, side: DoubleSide, depthWrite: false });
  const L1 = new Mesh(new CircleGeometry(Rr, 36), lens);
  L1.position.x = -0.0315;
  gl.add(L1);
  const cr = new MeshStandardNodeMaterial({ color: 15265e3, roughness: 0.35, transparent: true, opacity: 0.75, side: DoubleSide, depthWrite: false }), c0 = [6e-3, 5e-3], N = 9, rr = rnd2(21);
  const an = Array.from({ length: N }, (_, i) => i / N * 6.283 + (rr() - 0.5) * 0.4);
  for (let i = 0; i < N; i++) {
    const a0 = an[i], a1 = an[(i + 1) % N] + (i === N - 1 ? 6.283 : 0);
    if (i !== 2 && i !== 3) {
      const s = new Shape();
      s.moveTo(...c0);
      for (let k = 0; k <= 6; k++) {
        const a = a0 + (a1 - a0) * k / 6;
        s.lineTo(Math.cos(a) * Rr, Math.sin(a) * Rr);
      }
      const m = new Mesh(new ShapeGeometry(s), lens);
      m.position.set(0.0315, 0, (rr() - 0.5) * 9e-4);
      m.rotation.set((rr() - 0.5) * 0.05, (rr() - 0.5) * 0.05, 0);
      gl.add(m);
    }
    const e = [Math.cos(a0) * Rr, Math.sin(a0) * Rr], dx = e[0] - c0[0], dy = e[1] - c0[1], l = Math.hypot(dx, dy), q = new Mesh(new PlaneGeometry(l, 42e-5), cr);
    q.position.set(0.0315 + (c0[0] + e[0]) / 2, (c0[1] + e[1]) / 2, 6e-4);
    q.rotation.z = Math.atan2(dy, dx);
    gl.add(q);
  }
  for (const [x, z, a, s] of [[0.072, 0.03, 0.6, 1], [0.081, 0.018, 2.2, 0.7], [0.064, 0.04, 4, 0.45]]) {
    const h = new Shape([new Vector2(0, 0), new Vector2(0.013 * s, 2e-3), new Vector2(7e-3 * s, 0.012 * s)]);
    const m = new Mesh(new ShapeGeometry(h), lens);
    m.rotation.set(-Math.PI / 2, 0, a);
    m.position.set(x, 4e-3, z);
    top.add(m);
  }
  gl.position.set(0.046, 0.0225, -0.052);
  gl.rotation.set(-1.18, -0.35, 0, "YXZ");
  top.add(gl);
  return top;
}
var PARTS = { leafMesh, beamMesh, lampMesh: lampMesh2, boardMesh };
async function makeStage(E) {
  const { ctx, scene, mats, fx, R } = E, bus = ctx.bus, mat2 = mats.dyn, props = {}, Lt = E.light, A = "assets/props/";
  const tl = new TextureLoader(), tex = async (f) => {
    const t = await tl.loadAsync(A + f);
    t.colorSpace = SRGBColorSpace;
    t.anisotropy = 8;
    return t;
  };
  const [tBoard, tLetter] = await Promise.all([tex("board.webp"), tex("letter.webp")]);
  const add = (g, m = mat2, p = scene) => {
    const o = new Mesh(g, m);
    o.castShadow = o.receiveShadow = true;
    p.add(o);
    return o;
  };
  const at = ctx.audio?.play ? (n, o) => ctx.audio.play(n, o) : () => {
  };
  const SG = sackGeos(20, 14), SGS = SG.map((g) => weld(g, 0.05)), SHM = new MeshBasicNodeMaterial(), Q = new Quaternion(), EU = new Euler(), MX = new Matrix4(), S1 = new V2(1, 1, 1), v = new V2(), w = new V2();
  function sackSet(cap2, name) {
    const im = SG.map((g) => {
      const o = new InstancedMesh(g, mat2, cap2);
      o.count = 0;
      o.receiveShadow = true;
      o.frustumCulled = false;
      o.instanceMatrix.setUsage(DynamicDrawUsage);
      o.name = name;
      scene.add(o);
      return o;
    }), n = [0, 0, 0, 0];
    const sh = im.map((o, i) => {
      const h = new InstancedMesh(SGS[i], SHM, cap2);
      h.instanceMatrix = o.instanceMatrix;
      h.count = 0;
      h.castShadow = true;
      h.frustumCulled = false;
      h.layers.set(3);
      h.name = "\u5F71_" + name;
      scene.add(h);
      return h;
    });
    return { im, clear() {
      n.fill(0);
      im.concat(sh).forEach((o) => {
        o.count = 0;
        o.visible = false;
      });
    }, add(k) {
      k &= 3;
      const i = n[k]++;
      im[k].count = sh[k].count = n[k];
      im[k].visible = sh[k].visible = true;
      return { k, i };
    }, put(h, p, q, s = S1) {
      im[h.k].setMatrixAt(h.i, MX.compose(p, q, s));
      im[h.k].instanceMatrix.needsUpdate = true;
    }, hide(h) {
      im[h.k].setMatrixAt(h.i, MX.makeScale(0, 0, 0));
      im[h.k].instanceMatrix.needsUpdate = true;
    } };
  }
  {
    const g = new Group(), m = new Mesh(wind(meshGeo(sackMesh(2, 40, 26))), mat2);
    m.castShadow = m.receiveShadow = true;
    m.rotation.y = Math.PI / 2;
    m.position.y = -SACK.H * 0.45;
    g.add(m);
    g.name = "sack";
    props.sack = g;
  }
  const WS = sackSet(48, "winsacks"), WIN = Object.fromEntries(WINDOWS.w2.map((q, i) => ["w2" + "abc"[i], q])), fly = [];
  function layRow(q, l, slit) {
    const r = rnd2(q.z * 31 + l * 7), y = q.y0 - 0.012 + l * 0.212, o = [], odd = l % 2, z0 = q.a0, W = q.a1 - q.a0;
    const c = odd ? [0.5, 1.5, 2.5].map((v2) => v2 / 3) : [0.17, 0.5, 0.83];
    c.forEach((t, i) => {
      if (slit && i === 1) return;
      o.push({ p: new V2(0.27 + (r() - 0.5) * 0.05, y + (r() - 0.5) * 0.012, z0 + t * W + (r() - 0.5) * 0.03), e: [(r() - 0.5) * 0.1, Math.PI / 2 + (r() < 0.5 ? Math.PI : 0) + (r() - 0.5) * 0.2, (r() - 0.5) * 0.13], s: new V2(1.1 + r() * 0.08, 1.08 + r() * 0.12, 1.02 + r() * 0.1), k: Math.floor(r() * 4) });
    });
    return o;
  }
  function blockWin(id, now, kind = "full") {
    const q = WIN[id];
    if (!q) return;
    const rows = kind === "low" ? 1 : kind === "slit" ? 6 : 8;
    for (let l = 0; l < rows; l++) {
      let c = 0;
      for (const s of layRow(q, l, kind === "slit" && (l === 3 || l === 4))) {
        const h = WS.add(s.k);
        EU.set(...s.e, "YXZ");
        const b = { h, p: s.p, q: new Quaternion().setFromEuler(EU), s: s.s, t: now ? 9 : -((l * 3 + c++) * 0.17 + 0.05), l };
        if (now) WS.put(h, b.p, b.q, b.s);
        else {
          WS.hide(h);
          fly.push(b);
        }
      }
    }
  }
  const CUT = [[0.27, 0.888, -0.8, 0.02, 1.62, 0.03, 1.08, 0.655, 1.04, 0], [0.25, 0.888, 0.02, -0.03, 1.53, -0.02, 1.02, 0.5, 1.12, 1], [0.28, 0.888, 0.81, 0.03, 1.6, -0.02, 1.08, 0.66, 1.02, 2], [0.24, 1.005, -0.93, 0.1, 2.02, 0.16, 0.96, 0.8, 0.96, 3], [0.75, 0, -0.7, 0.02, 1.7, 0.03, 1.04, 1, 1.02, 2], [0.78, 0, 0.22, 0, 1.46, 0.02, 1.06, 0.92, 1.06, 0], [0.86, 0, 1.12, 0.02, 0.86, -0.03, 1, 0.98, 1, 1], [0.72, 0.2, -0.3, 0.16, 1.78, 0.09, 1.02, 0.94, 1, 3]];
  function cutWin(id) {
    const q = WIN[id];
    for (const [x, y, dz2, rx, ry, rz, sx, sy, sz, k] of CUT) {
      EU.set(rx, ry + (id === "w2a" && y < 0.1 ? 0.12 : 0), rz, "YXZ");
      WS.put(WS.add(k + (id === "w2a" ? 1 : 0)), v.set(x, FH2 + y, q.z + dz2), Q.setFromEuler(EU), w.set(sx, sy, sz));
    }
  }
  const railG = (f) => {
    const M = new Mesh3(), y = f * FH2, [x0, z0, x1, z1] = HOIST, t = RAIL.t, r = rnd2(40 + f);
    const post = (x, z) => {
      const h = 0.99 + 0.05 * r(), c = 0.36 + 0.05 * r();
      M.mat({ a: "timber", grime: 0.6, tint: [c, c * 0.93, c * 0.82] });
      M.box([x - 0.045, y, z - 0.045], [x + 0.045, y + h, z + 0.045], { bev: 5e-3, seg: 0.4 });
    };
    for (const x of [x0 - t / 2, (x0 + x1) / 2, x1 + t / 2]) for (const z of [z0 - t / 2, z1 + t / 2]) post(x, z);
    for (const x of [x0 - t / 2, x1 + t / 2]) post(x, (z0 + z1) / 2);
    const plank3 = (ax, a, b, o, yy, s) => {
      const c = 0.4 + 0.1 * r(), h = 0.13 + 0.03 * r(), dy = (r() - 0.5) * 0.05;
      M.mat({ a: "plank", grime: 0.55, tint: [c, c * 0.94, c * 0.84] });
      const q = o + s * 0.058;
      ax === "x" ? M.box([a, y + yy + dy, q - 0.014], [b, y + yy + dy + h, q + 0.014], { bev: 3e-3, seg: 0.5 }) : M.box([q - 0.014, y + yy + dy, a], [q + 0.014, y + yy + dy + h, b], { bev: 3e-3, seg: 0.5 });
    };
    for (const yy of [0.36, 0.8]) {
      plank3("x", x0 - 0.22, x1 + 0.17, z0 - t / 2, yy, -1);
      plank3("x", x0 - 0.15, x1 + 0.24, z1 + t / 2, yy, 1);
      plank3("z", z0 - 0.19, z1 + 0.15, x0 - t / 2, yy, -1);
      plank3("z", z0 - 0.13, z1 + 0.21, x1 + t / 2, yy, 1);
    }
    M.mat({ a: "rope", grime: 0.4, tint: [0.46, 0.42, 0.36] });
    for (const [x, z] of [[x0 - t / 2, z0 - t / 2], [x1 + t / 2, z1 + t / 2]]) for (let k = 0; k < 3; k++) {
      const C = [];
      for (let j = 0; j <= 10; j++) {
        const a = j / 10 * 6.283;
        C.push([x + Math.cos(a) * 0.082, y + 0.82 + k * 0.026 + 8e-3 * Math.sin(a * 2), z + Math.sin(a) * 0.082]);
      }
      M.tube(C, 0.011, 5, { cap: false });
    }
    return geo2(M);
  };
  const rail = [1, 2].map((f) => add(railG(f)));
  const PS = sackSet(8, "pilesacks"), band = [0, 1, 2, 3].map((k) => {
    const S2 = sackMesh(k + 1, 20, 14), w2 = 15, B = new Mesh3(), P = S2.pos.a, N = S2.nor.a;
    B.mat({ a: "plaster", grime: 0.18, tint: [0.98, 0.96, 0.9] });
    for (const [i, o2] of [[8.6, 2e-3], [8.8, 0.01], [10, 0.012], [11.2, 0.01], [11.4, 2e-3]]) for (let j = 0; j < w2; j++) {
      const a = Math.floor(i), u = i - a, A2 = a * w2 + j, C = A2 + w2, g = (q, d) => P[A2 * 3 + d] * (1 - u) + P[C * 3 + d] * u, n = [0, 1, 2].map((d) => (N[A2 * 4 + d] * (1 - u) + N[C * 4 + d] * u) / 127);
      B.v(g(0, 0) + n[0] * o2, g(0, 1) + n[1] * o2, g(0, 2) + n[2] * o2, ...n, i * 0.043, j * 0.1, 0.9);
    }
    for (let i = 0; i < 4; i++) for (let j = 0; j < w2 - 1; j++) {
      const a = i * w2 + j;
      B.quad(a, a + 1, a + w2 + 1, a + w2);
    }
    {
      const top = P[(10 * w2 + 11) * 3 + 1];
      let ty2 = -9;
      for (let j = 0; j < w2; j++) ty2 = Math.max(ty2, P[(10 * w2 + j) * 3 + 1]);
      B.box([-0.035, ty2 + 4e-3, 0.03], [0.035, ty2 + 0.04, 0.09], { bev: 0.012 });
      for (const s of [-1, 1]) B.xf(TRS2(s * 0.055, ty2 + 0.016, 0.1, 0.18, s * 0.55, s * 0.12), () => B.box([-0.022, -3e-3, 0], [0.022, 3e-3, 0.17], { bev: 1e-3 }));
    }
    const o = new InstancedMesh(geo2(B), mat2, 8);
    o.count = 0;
    o.castShadow = o.receiveShadow = true;
    o.frustumCulled = false;
    scene.add(o);
    return o;
  });
  const PL0 = (() => {
    const q = SACKPILE, r = rnd2(5), o = [], x = q.x0 + 0.24, z = (q.z0 + q.z1) / 2;
    [[0, 0, -0.43], [0, 0, 0.43], [0.44, 0, -0.42], [0.44, 0, 0.44], [0.1, 1, -0.36], [0.14, 1, 0.46], [0.1, 2, 0.06]].forEach(([dx, l, dz2], i) => o.push({ p: new V2(x + dx + (r() - 0.5) * 0.03, FH2 - 0.012 + l * 0.205, z + dz2), e: [(r() - 0.5) * 0.05, Math.PI / 2 + (r() - 0.5) * 0.16, (r() - 0.5) * 0.05], k: i % 4 }));
    return o;
  })();
  const pile = (n) => {
    PS.clear();
    band.forEach((b) => {
      b.count = 0;
    });
    PL0.slice(0, PL0.length - n).forEach((s) => {
      const h = PS.add(s.k);
      EU.set(...s.e, "YXZ");
      Q.setFromEuler(EU);
      PS.put(h, s.p, Q);
      const b = band[s.k];
      b.setMatrixAt(b.count++, MX.compose(s.p, Q, S1));
      b.instanceMatrix.needsUpdate = true;
    });
    band.forEach((b) => {
      b.visible = b.count > 0;
    });
  };
  pile(3);
  bus.on("pile", (e) => pile(Math.min(e.n, 3)));
  bus.on("titleSet", () => {
    WS.clear();
    fly.length = 0;
    const q = WINDOWS.s2[1];
    for (let l = 0; l < 2; l++) for (const s of layRow({ ...q, z: q.x }, l, false)) {
      if (l && s.p.z > q.x - 0.45) continue;
      const h = WS.add(s.k);
      EU.set(s.e[0], s.e[1] + Math.PI / 2, s.e[2], "YXZ");
      WS.put(h, v.set(s.p.z, s.p.y, 54 - s.p.x), Q.setFromEuler(EU), s.s);
    }
  });
  bus.on("blocked", (e) => {
    blocked[e.w] = 1;
    blockWin(e.w, false, "full");
  });
  const blocked = {};
  function flyStep(dt) {
    for (let i = fly.length - 1; i >= 0; i--) {
      const b = fly[i];
      b.t += dt;
      if (b.t < 0) continue;
      const u = Math.min(1, b.t / 0.3), k = 1 - u;
      v.copy(b.p);
      v.x += k * k * 0.42;
      v.y += 0.035 * k;
      EU.set(0, k * 0.22, k * 0.1);
      Q.setFromEuler(EU).multiply(b.q);
      WS.put(b.h, v, Q, b.s);
      if (u >= 1) {
        WS.put(b.h, b.p, b.q, b.s);
        fly.splice(i, 1);
        for (let j = 0; j < 3; j++) fx.dust(b.p, { life: R(0.8, 1.6), s0: 0.08, s1: 0.55, op: 0.26 });
        if (b.l) at("sack_down", { pos: b.p, vol: 0.5 });
      }
    }
  }
  const DS = sackSet(24, "dropsacks"), bundle = [], free = [];
  const D0 = new V2(9, 7.6, 32), D1 = new V2(1.2, 1.1, 33.6);
  let drT = -1, net = null;
  const netG = new Group();
  netG.visible = false;
  scene.add(netG);
  {
    const M = new Mesh3();
    M.mat({ a: "rope", grime: 0.4, tint: [0.46, 0.42, 0.36] });
    const P = (a, b) => [Math.cos(a) * Math.sin(b) * 1.36, -Math.cos(b) * 1.18 + 0.1, Math.sin(a) * Math.sin(b) * 1.36];
    for (let i = 0; i < 14; i++) for (const s of [-1, 1]) {
      const C = [];
      for (let j = 0; j <= 16; j++) {
        const t = j / 16;
        C.push(P(i / 14 * 6.283 + s * t * 1.7, 0.05 + t * 2.95));
      }
      M.tube(C, 0.014, 4, { cap: false });
    }
    M.tube([[0, 1.2, 0], [0.05, 2.2, 0.02], [-0.04, 3.4, 0.05], [0.1, 4.6, 0]], 0.022, 6);
    net = add(geo2(M), mat2, netG);
    props.net = net;
  }
  {
    const r = rnd2(77);
    for (let i = 0; i < 44; i++) {
      let p;
      do
        p = [r() * 2 - 1, r() * 2 - 1, r() * 2 - 1];
      while (Math.hypot(...p) > 1);
      const l = Math.cbrt(Math.hypot(...p));
      bundle.push({ o: new V2(p[0] * l * 1.05, p[1] * l * 0.95, p[2] * l * 1.05), q: new Quaternion().setFromEuler(new Euler(r() * 3, r() * 6, r() * 3)), k: i, h: null });
    }
  }
  function dropStart() {
    DS.clear();
    free.length = 0;
    drT = 0;
    netG.visible = true;
    for (const b of bundle) b.h = DS.add(b.k);
  }
  function land() {
    netG.visible = false;
    const r = rnd2(9);
    bundle.forEach((b, i) => {
      if (i >= 18) {
        DS.hide(b.h);
        return;
      }
      const a = (i / 18 - 0.5) * 4.6;
      free.push({ h: b.h, p: new V2(1.4 + Math.cos(a) * (0.8 + r() * 0.9), 1.3 + r() * 1.7, 33.6 + Math.sin(a) * (1.8 + r() * 1.2)), q: b.q.clone(), v: new V2(Math.cos(a) * (1.6 + r() * 3.4), r() * 2.8, Math.sin(a) * (1.4 + r() * 2.6)), w: new V2((r() - 0.5) * 7, (r() - 0.5) * 5, (r() - 0.5) * 7), on: true });
    });
    for (let i = 0; i < 46; i++) {
      const a = R(0, 6.28), s = R(0.5, 1);
      v.set(1.4 + Math.cos(a) * 2.2, R(0.1, 1.6), 33.6 + Math.sin(a) * 3.2);
      fx.dust(v, { v: { x: Math.cos(a) * R(1.5, 6), y: R(0.4, 2.2), z: Math.sin(a) * R(1.5, 5) }, life: R(3, 7), s0: 0.5, s1: R(2.2, 4.4), op: 0.5 * s, g: -0.05 });
    }
    for (let i = 0; i < 30; i++) fx.dust(v.set(R(2.2, 3.6), R(0.2, 3), 33.6 + R(-3.2, 3.2)), { v: { x: R(0.4, 1.8), y: R(-0.2, 0.7), z: R(-0.8, 0.8) }, life: R(1.1, 2.2), s0: R(1.3, 2), s1: R(3, 4.4), op: 0.95 });
    fx.debris(new V2(1.6, 1, 33.6), 26, 0.07, 5);
  }
  function dropStep(dt) {
    if (drT >= 0) {
      drT += dt;
      const u = Math.min(1, drT / 1.1), fall = u * u;
      v.set(lerp2(D0.x, D1.x, Math.pow(u, 0.9)), lerp2(D0.y, D1.y, fall), lerp2(D0.z, D1.z, u));
      netG.position.copy(v);
      netG.rotation.set(u * 0.5, u * 0.8, u * 0.9);
      const st = 1 + 0.16 * Math.sin(u * 3.1);
      netG.scale.set(1 / Math.sqrt(st), st, 1 / Math.sqrt(st));
      netG.updateMatrixWorld(true);
      for (const b of bundle) {
        w.copy(b.o).applyMatrix4(netG.matrixWorld);
        Q.copy(netG.quaternion).multiply(b.q);
        DS.put(b.h, w, Q);
      }
      if (Math.random() < dt * 50) fx.dust(v, { life: 1.4, s0: 0.3, s1: 1.4, op: 0.35 });
      if (u >= 1) {
        drT = -1;
        land();
      }
    }
    for (const f of free) {
      if (!f.on) continue;
      f.v.y -= 9.8 * dt;
      f.p.addScaledVector(f.v, dt);
      const s = f.w.length();
      if (s > 1e-3) f.q.premultiply(Q.setFromAxisAngle(w.copy(f.w).divideScalar(s), s * dt));
      const gy = 0.1;
      if (f.p.y < gy) {
        f.p.y = gy;
        if (f.v.y < -1.2) for (let j = 0; j < 3; j++) fx.dust(f.p, { life: 1.3, s0: 0.15, s1: 0.9, op: 0.34 });
        f.v.y *= -0.12;
        const k = Math.exp(-dt * 7);
        f.v.x *= 0.72 * k;
        f.v.z *= 0.72 * k;
        f.w.multiplyScalar(0.55);
        EU.setFromQuaternion(f.q, "YXZ");
        EU.x *= 1 - Math.min(1, dt * 14);
        EU.z *= 1 - Math.min(1, dt * 14);
        f.q.setFromEuler(EU);
        if (f.v.lengthSq() < 0.02) {
          f.on = false;
          EU.x = EU.z = 0;
          f.q.setFromEuler(EU);
          f.p.y = 0;
        }
      }
      DS.put(f.h, f.p, f.q);
    }
  }
  bus.on("drop", dropStart);
  const DW = (DOOR.x1 - DOOR.x0) / 2, dz = 53.86, leaf = [1, -1].map((s) => {
    const o = add(geo2(leafMesh(s, DW - 8e-3, DOOR.h - 0.02)));
    o.position.set(s > 0 ? DOOR.x0 : DOOR.x1, 0.01, dz);
    return o;
  });
  props.door = leaf[0];
  let dK = 0, dA = 0, dB = 0, dT = 0, dU = 1;
  const OPEN = 1.72;
  const setDoor = (open, t = 0.01) => {
    dA = dK;
    dB = open === true ? 1 : +open || 0;
    dT = Math.max(0.01, t);
    dU = 0;
  };
  const doorPose = () => {
    leaf[0].rotation.y = dK * OPEN;
    leaf[1].rotation.y = -dK * OPEN * 0.985;
  };
  bus.on("door", (e) => setDoor(e.open, e.t));
  const doorStep = (dt) => {
    if (dU >= 1) return;
    dU = Math.min(1, dU + dt / dT);
    const k = dB > dA ? sm3(0, 1, dU) : Math.pow(dU, 1.7) * (1.7 - 0.7 * dU);
    dK = lerp2(dA, dB, k);
    if (dU >= 1 && dB < dA && dT > 0.5) for (let i = 0; i < 14; i++) fx.dust(new V2(R(14, 17.5), R(0.05, 3.2), 53.6), { v: { x: 0, y: 0, z: -R(0.3, 1.2) }, life: R(1.5, 3), s0: 0.12, s1: 0.9, op: 0.35 });
    doorPose();
  };
  const beam = props.beam = add(geo2(beamMesh())), BP = new V2(M_.beam[0] - 0.1, 0.47, M_.beam[2] + 0.35);
  beam.visible = false;
  let bT = -1, bOn = false, bK = null, bL = 0;
  bus.on("beam", (e) => {
    bOn = e.on;
    if (e.k !== void 0) bK = e.k;
    if (e.on && !e.lift) {
      bT = 0;
      bL = 0;
      beam.visible = true;
    }
    if (!e.on) bT = 0;
  });
  const beamStep = (dt, t) => {
    if (bT < 0) return;
    bT += dt;
    if (bOn) {
      const u = Math.min(1, bT / 0.42);
      beam.position.set(BP.x + (1 - u) * 0.5, lerp2(4.6, BP.y, u * u) + (u >= 1 ? bL : 0), BP.z);
      if (u >= 1) {
        const k = bK ? bK() : 0;
        bL += (k * 0.4 - bL) * Math.min(1, dt * 9);
        const q = 1 - bL / 0.4;
        beam.rotation.set(0.075 * q, 0.1, 0.18 * q + (k > 0.02 && k < 1 ? Math.sin(t * 37) * 4e-3 : 0));
      } else beam.rotation.set(lerp2(0.55, 0.075, u), lerp2(0.5, 0.1, u), lerp2(1.1, 0.18, u));
      if (u >= 1 && !beam.userData.hit) {
        beam.userData.hit = true;
        for (let i = 0; i < 20; i++) fx.dust(new V2(BP.x + R(-0.3, 0.3), 0.15, BP.z + R(-2.2, 2.2)), { v: { x: R(-1.6, 1.6), y: R(0.1, 0.9), z: R(-0.6, 0.6) }, life: R(2, 4.5), s0: 0.2, s1: 1.7, op: 0.45 });
        fx.debris(new V2(BP.x, 1.2, BP.z), 16, 0.09, 2.4);
        for (let i = 0; i < 10; i++) E.pt.emit(3, new V2(BP.x, 0.5, BP.z + R(-2, -0.6)), new V2(R(-1.5, 1.5), R(1, 3.4), R(-1, 1)), R(0.5, 1.1), 0.012, 8e-3, -5, 0.6, Math.random(), 1.3, 1);
      }
    } else {
      beam.userData.hit = false;
      const u = Math.min(1, bT / 0.3), y0 = BP.y + bL;
      beam.position.set(BP.x + 0.1 * u, lerp2(y0, 0.16, u * u), BP.z);
      beam.rotation.set(-0.02 * u, 0.1, 0.34 * u);
      if (u >= 1) {
        if (!beam.userData.off) {
          beam.userData.off = true;
          for (let i = 0; i < 18; i++) fx.dust(new V2(BP.x + R(-0.3, 0.3), 0.1, BP.z + R(-2.2, 2.2)), { v: { x: R(-1.2, 1.2), y: R(0.1, 0.6), z: R(-0.4, 0.4) }, life: R(1.8, 3.2), s0: 0.15, s1: 1.3, op: 0.4 });
          for (let i = 0; i < 8; i++) E.pt.emit(3, new V2(BP.x, 0.4, BP.z + R(-2, -0.6)), new V2(R(-1.2, 1.2), R(0.8, 2.6), R(-0.8, 0.8)), R(0.5, 1), 0.012, 8e-3, -5, 0.6, Math.random(), 1.3, 1);
        }
        if (bT > 0.5) {
          bT = -1;
          beam.userData.off = false;
        }
      }
    }
    if (beam.visible && bOn && Math.random() < dt * 7) fx.smoke(new V2(BP.x, 0.62, BP.z - 1.6 + R(-0.5, 0.5)), { life: 2.2, s0: 0.06, s1: 0.7, op: 0.3 });
  };
  const board2 = new Group();
  add(geo2(boardMesh()), mat2, board2);
  {
    const m = new MeshStandardNodeMaterial({ map: tBoard, roughness: 0.86 }), p = new Mesh(new PlaneGeometry(1.35, 1), m);
    p.rotation.y = Math.PI;
    p.position.z = -6e-3;
    p.receiveShadow = true;
    board2.add(p);
  }
  board2.position.set(...M_.board);
  board2.visible = false;
  scene.add(board2);
  props.board = board2;
  let boT = -1;
  bus.on("board", (e) => {
    boT = e.on ? 0 : -1;
    board2.visible = e.on;
  });
  const boardStep = (dt, t) => {
    if (boT < 0) return;
    boT += dt;
    const u = sm3(0, 1.5, boT), k = 1 - u;
    board2.position.set(M_.board[0] + Math.sin(t * 0.9) * 0.03, M_.board[1] - k * 1.4 + Math.sin(t * 2.3) * 0.022 + Math.sin(t * 5.1) * 8e-3, M_.board[2]);
    board2.rotation.set(-0.05 + Math.sin(t * 1.7) * 0.018 - k * 0.5, Math.sin(t * 0.8 + 1) * 0.05 + 0.05, Math.sin(t * 1.25) * 0.03 + k * 0.25);
  };
  const keep = new Group();
  keep.position.set(6.4, 0, 47.4);
  scene.add(keep);
  {
    const r = rnd2(3);
    let y = 0;
    for (let l = 0; l < 4; l++) {
      const a = l % 2;
      for (const s of l === 3 ? [0] : [-1, 1]) {
        const m = new Mesh(SG[(l * 2 + (s > 0 ? 1 : 0)) % 4], mat2);
        m.castShadow = m.receiveShadow = true;
        const h = l === 3 ? 1.05 : 0.98;
        m.scale.set(1, h, 1);
        if (l === 3) m.position.set(0, y, 0);
        else a ? m.position.set(s * 0.24, y, (r() - 0.5) * 0.04) : m.position.set((r() - 0.5) * 0.04, y, s * 0.24);
        m.rotation.y = (l === 3 ? 0.55 : a ? Math.PI / 2 : 0) + (r() - 0.5) * 0.09;
        keep.add(m);
      }
      y += 0.222;
    }
    const top = keepTop(tLetter, mat2);
    top.position.set(0, 0.905, 0);
    top.rotation.set(0.03, 2.45, -0.035);
    keep.add(top);
    props.keepsake = keep;
  }
  const kl = Lt.add({ p: [7.35, 1.75, 48.9], c: [0.86, 0.93, 1.06], r: 5, k: 0, pri: 9 }), kl2 = Lt.add({ p: [5.6, 1.5, 46.6], c: [1, 0.72, 0.45], r: 3, k: 0, pri: 8 });
  bus.on("keepsake", () => {
    kl.k = 2.2;
    kl2.k = 0.35;
  });
  const LP = new V2(...M_.lamp), lamp = new Group();
  lamp.position.copy(LP);
  add(geo2(lampMesh2()), mat2, lamp);
  scene.add(lamp);
  const face3 = new Color(0, 0, 0), core = new Color(0, 0, 0), mf = new MeshBasicNodeMaterial({ color: face3 }), mc = new MeshBasicNodeMaterial({ color: core });
  mf.color = face3;
  mc.color = core;
  {
    const a = new Mesh(new CircleGeometry(0.445, 40), mf);
    a.rotation.y = Math.PI / 2;
    a.position.x = 0.3;
    lamp.add(a);
    const b = new Mesh(new SphereGeometry(0.075, 14, 10), mc);
    b.position.x = 0.31;
    lamp.add(b);
  }
  let lOn = 0, lT = -1, lDead = false, sT = 0;
  const glow = Lt.add({ p: [LP.x + 1.2, LP.y, LP.z], c: [0.86, 0.93, 1], r: 14, k: 0, pri: 1 });
  bus.on("lamp", (e) => {
    if (e.on) {
      lOn = 1;
      lDead = false;
      lT = -1;
    } else if (lOn || !lDead) {
      lOn = 0;
      lDead = true;
      lT = 0;
      for (let i = 0; i < 60; i++) E.pt.emit(3, new V2(LP.x + 0.4, LP.y + R(-0.3, 0.3), LP.z + R(-0.3, 0.3)), new V2(R(0, 9), R(-1, 6), R(-4, 4)), R(0.6, 1.9), 0.03, 0.012, -9, 0.5, Math.random(), 1.6, 1);
      for (let i = 0; i < 5; i++) fx.smoke(new V2(LP.x + 0.4, LP.y, LP.z), { life: R(2, 4), s0: 0.3, s1: 2.4, op: 0.4 });
      E.flash(LP, 900, 30, 9, [0.9, 0.95, 1]);
    }
  });
  bus.on("search", (e) => {
    sT = e.on ? e.t || 6 : 0.3;
  });
  const lampStep = (dt, t) => {
    sT -= dt;
    if (lT >= 0) lT += dt;
    const k = lOn || !lDead && sT > 0 ? 1 : 0, fl = 0.94 + 0.06 * Math.sin(t * 37) * Math.sin(t * 23);
    lamp.userData.k = lerp2(lamp.userData.k || 0, k, 1 - Math.exp(-dt * (k ? 9 : 30)));
    const q = lamp.userData.k * fl;
    face3.setRGB(26 * q, 28 * q, 31 * q);
    const em = lT >= 0 ? Math.exp(-lT * 1.5) * (lT < 2.6 ? 1 : 0) : 0;
    core.setRGB(60 * q + 5 * em, 60 * q + 1.1 * em, 60 * q + 0.12 * em);
    glow.k = q * 90 * (1 - 0.8 * (ctx.play?.weapons?.ads || 0));
  };
  const T = makeTank({ mat: mat2 });
  T.root.visible = false;
  scene.add(T.root);
  const hl = Lt.add({ p: [0, -50, 0], c: [1, 0.8, 0.5], r: 34, dir: [0, -0.12, 1], cos: 0.9, k: 0, pri: 3 }), hot = Lt.add({ p: [0, -50, 0], c: [1, 0.62, 0.3], r: 9, k: 0 });
  let tk = null, rec = 0, ty = 0, tyT = 0, tmr = 0, exh = 0;
  const mz = new V2(), fwd = new V2();
  const hp = new V2();
  let kq = 0;
  E.keyFn = (c, dt) => {
    const on = tk && T.root.visible && c.x < -57.6 && c.x > -75 && c.z < -4 && c.z > -21.5;
    kq = cl3(kq + (on ? dt : -dt) * 1.4);
    if (!on) return null;
    T.lamp.getWorldPosition(hp);
    return { p: [hp.x - 0.25, hp.y + 0.05, hp.z + 0.35], t: [-66.2, 0.75, -9.8], a: 0.52, pen: 0.55, c: [1, 0.86, 0.6], i: 2600 * kq * (0.95 + 0.05 * Math.sin(ctx.time * 47)), near: 0.6, far: 60, air: 0.6 };
  };
  bus.on("tank", (e) => {
    tk = { a: new V2(...e.a.slice(0, 3)), b: new V2(...e.b.slice(0, 3)), T: e.t, t: 0, gone: 0 };
    T.root.visible = true;
    T.root.position.copy(tk.a);
    const d = v.copy(tk.b).sub(tk.a);
    T.root.rotation.set(0, Math.atan2(-d.x, -d.z), 0);
    ty = tyT = 0;
  });
  bus.on("tankfire", (e) => {
    if (!tk) return;
    const P = T.root.position;
    if (e?.p) {
      const p = e.p;
      tyT = ty = Math.atan2(-(p[0] - P.x), -(p[2] - P.z)) - T.root.rotation.y;
      T.turret.rotation.y = ty;
      T.gun.rotation.x = cl3(Math.atan2(p[1] - 2.1, Math.hypot(p[0] - P.x, p[2] - P.z)), -0.1, 0.3);
    }
    rec = 1;
    T.root.updateMatrixWorld(true);
    mz.set(0, 0, -0.95);
    T.gun.localToWorld(mz);
    fwd.set(0, 0, -1).transformDirection(T.gun.matrixWorld);
    E.flash(mz, 900, 60, 12, [1, 0.68, 0.34]);
    for (let i = 0; i < 3; i++) E.pt.emit(4, mz, new V2(), 0.09, 0.8, 1.9, 0, 1, Math.random(), 1.3, 1);
    for (let i = 0; i < 9; i++) E.pt.emit(2, mz, new V2().copy(fwd).multiplyScalar(R(4, 16)).add(new V2(R(-1.6, 1.6), R(-1, 1.6), R(-1.6, 1.6))), R(0.12, 0.3), 0.25, R(0.7, 1.4), 1, 4, Math.random(), 1.2, 1);
    for (let i = 0; i < 16; i++) fx.smoke(v.copy(mz).addScaledVector(fwd, R(0, 2.6)), { v: { x: fwd.x * R(1, 5) + R(-1, 1), y: R(-0.1, 0.8), z: fwd.z * R(1, 5) + R(-1, 1) }, life: R(2.5, 5), s0: 0.4, s1: R(1.8, 3.6), op: 0.42 });
    for (let i = 0; i < 14; i++) {
      const a = R(0, 6.28);
      fx.dust(new V2(P.x + Math.cos(a) * 1.7, 0.1, P.z - 1.4 + Math.sin(a) * 1.5), { v: { x: Math.cos(a) * 3, y: 0.5, z: Math.sin(a) * 3 }, life: R(1.6, 3.2), s0: 0.3, s1: 2, op: 0.4 });
    }
  });
  const tankStep = (dt, t) => {
    if (!tk) return;
    tk.t += dt;
    const u = cl3(tk.t / tk.T), L0 = tk.a.distanceTo(tk.b), pos = (q) => {
      const a = 0.07;
      return q < a ? q * q / (2 * a) / (1 - a / 2 - 0.05) : Math.min(1, (q - a / 2) / (1 - a / 2 - 0.05) * 1);
    };
    const s = Math.min(1, pos(u)), ds = Math.max(0, s - (tk.s || 0)) * L0;
    tk.s = s;
    const sp = dt > 0 ? ds / dt : 0, go = cl3(sp / 2);
    T.root.position.lerpVectors(tk.a, tk.b, s);
    T.root.position.y = (fbm2(s * L0 * 1.1, 3, 1, 2) - 0.5) * 0.1 * go;
    tk.br = lerp2(tk.br || 0, s >= 1 && u < 1 ? 1 : 0, dt * 5);
    T.root.rotation.x = (fbm2(s * L0 * 0.9, 8, 2, 2) - 0.5) * 0.055 * go + Math.sin(t * 41) * 12e-4;
    T.root.rotation.z = (fbm2(s * L0 * 0.7, 1, 9, 2) - 0.5) * 0.045 * go;
    if (ds > 0) T.roll(ds);
    tmr -= dt;
    if (tmr < 0) {
      tmr = R(2, 4.5);
      tyT = rec > 0 ? tyT : tk.t < tk.T * 0.95 ? R(0.1, 1.15) : tyT;
    }
    ty += cl3(tyT - ty, -0.32 * dt, 0.32 * dt);
    T.turret.rotation.y = ty;
    rec = Math.max(0, rec - dt * 1.6);
    T.gun.position.z = -0.66 + 0.2 * Math.pow(rec, 1.5);
    T.root.updateMatrixWorld(true);
    hl.p.set(-0.12, 1.425, -2.05).applyMatrix4(T.root.matrixWorld);
    hl.dir.set(0, -0.09, -1).transformDirection(T.root.matrixWorld);
    hl.k = 1150 * (0.93 + 0.07 * Math.sin(t * 19));
    hot.p.set(0.95, 1.5, 2.4).applyMatrix4(T.root.matrixWorld);
    hot.k = 2.5 + 1.5 * Math.sin(t * 27);
    exh -= dt;
    if (exh < 0) {
      exh = go > 0.2 ? 0.07 : 0.22;
      v.set(1.02, 1.5, 2.35).applyMatrix4(T.root.matrixWorld);
      fx.smoke(v, { v: { x: R(-0.2, 0.2), y: 0.7, z: -1.1 * go }, life: R(1.4, 2.8), s0: 0.14, s1: 1.5, op: 0.36 });
      if (go > 0.2) for (const x of [-0.95, 0.95]) {
        v.set(x + R(-0.2, 0.2), 0.08, 2.5).applyMatrix4(T.root.matrixWorld);
        fx.dust(v, { v: { x: R(-0.5, 0.5), y: R(0.2, 0.9), z: -R(0, 0.8) }, life: R(1.6, 3.6), s0: 0.25, s1: R(1.2, 2.6), op: 0.4 });
      }
    }
  };
  const PL2 = makePlane({ mat: mat2 });
  PL2.root.visible = false;
  scene.add(PL2.root);
  const pdM = new MeshBasicNodeMaterial({ color: 1709587, transparent: true, opacity: 0.28, side: DoubleSide, depthWrite: false }), pd = new Mesh(new CircleGeometry(1.28, 36), pdM);
  pd.position.z = -3.16;
  PL2.root.add(pd);
  const pl = Lt.add({ p: [0, -50, 0], c: [1, 0.47, 0.17], r: 46, k: 0, pri: 4 });
  let pT = -1, pw = 0;
  const P0 = new V2(), VEL = 58;
  bus.on("plane", (e) => {
    pw = e.t || 0;
    pT = 0;
    const c = ctx.camera.position;
    P0.set(c.x - 6, c.y + 17, c.z - VEL * 1.6);
  });
  const planeStep = (dt, t) => {
    if (pT < 0) return;
    if (pw > 0) {
      pw -= dt;
      return;
    }
    pT += dt;
    if (pT > 6.5) {
      pT = -1;
      PL2.root.visible = false;
      pl.k = 0;
      return;
    }
    PL2.root.visible = true;
    const q = pT - 1.6;
    PL2.root.position.set(P0.x + q * 4.2, P0.y + q * q * 1.15, P0.z + pT * VEL);
    PL2.root.rotation.set(0.045 + q * 0.012, Math.PI - 0.07, -0.2 + 0.05 * Math.sin(t * 2), "YXZ");
    PL2.prop.rotation.z += dt * 97;
    pl.p.copy(PL2.root.position).add(v.set(3, -13, -4));
    pl.k = 1500 * sm3(3.6, 1.4, Math.abs(q));
  };
  const pin = new Group();
  pin.visible = false;
  scene.add(pin);
  {
    const M = new Mesh3(), W = 0.46, H = 0.27, D2 = 0.31, r = rnd2(12);
    for (const s of [-1, 1]) {
      for (let i = 0; i < 4; i++) {
        const y0 = -H + i * (2 * H) / 4 + 4e-3, y1 = -H + (i + 1) * (2 * H) / 4 - 4e-3, t = 0.4 + 0.07 * r();
        if (s > 0 && i === 2) continue;
        M.mat({ a: "plank", grime: 0.6, tint: [t, t * 0.94, t * 0.86] });
        M.box([-W, y0, s * D2 - 0.011], [W, y1, s * D2 + 0.011], { bev: 3e-3 });
        M.box([s * W - 0.011, y0, -D2], [s * W + 0.011, y1, D2], { bev: 3e-3 });
      }
    }
    for (let i = 0; i < 4; i++) {
      const z0 = -D2 + i * (2 * D2) / 4 + 4e-3, z1 = -D2 + (i + 1) * (2 * D2) / 4 - 4e-3, t = 0.43 + 0.06 * r();
      M.mat({ a: "plank", grime: 0.55, tint: [t, t * 0.95, t * 0.87] });
      M.box([-W, -H - 0.011, z0], [W, -H + 0.011, z1], { bev: 3e-3 });
      if (i === 1) M.xf(TRS2(0.1, H + 0.03, (z0 + z1) / 2, 0.06, 0.1, 0.05), () => M.box([-W, -0.011, -0.074], [W * 0.7, 0.011, 0.074], { bev: 3e-3 }));
      else M.box([-W, H - 0.011, z0], [W, H + 0.011, z1], { bev: 3e-3 });
    }
    M.mat({ a: "timber", grime: 0.6, tint: [0.38, 0.34, 0.28] });
    for (const x of [-1, 1]) for (const z of [-1, 1]) M.box([x * (W - 0.05) - 0.035, -H, z * (D2 + 0.022) - 0.012], [x * (W - 0.05) + 0.035, H, z * (D2 + 0.022) + 0.012], { bev: 4e-3 });
    M.mat({ a: "rust", grime: 0.7, tint: [0.24, 0.23, 0.22] });
    for (const x of [-0.18, 0.18]) for (const z of [-1, 1]) M.box([x - 0.018, -H, z * (D2 + 0.012) - 2e-3], [x + 0.018, H, z * (D2 + 0.012) + 2e-3]);
    add(geo2(M), mat2, pin);
  }
  let pnT = -1;
  const PN = new V2(3.42, 0.3, 33.98);
  bus.on("pin", (e) => {
    if (e.on) {
      pin.visible = true;
      pin.position.copy(PN);
      pin.rotation.set(0.1, 1.32, -0.16);
      pnT = -1;
    } else {
      pnT = 0;
      for (let i = 0; i < 10; i++) fx.dust(new V2(PN.x + R(-0.5, 0.5), R(0.05, 0.4), PN.z + R(-0.4, 0.4)), { life: R(1.5, 3), s0: 0.2, s1: 1.1, op: 0.2 });
    }
  });
  const pinStep = (dt) => {
    if (!pin.visible || pnT < 0 || pnT >= 1) return;
    pnT = Math.min(1, pnT + dt * 1.5);
    const u = 1 - (1 - pnT) ** 2;
    pin.position.set(PN.x - 0.95 * u, 0.3 + Math.sin(u * Math.PI) * 0.12 - 0.02 * u, PN.z + 0.35 * u);
    pin.rotation.set(0.1 * (1 - u), 1.32 + 0.3 * u, -0.16 + 1.73 * u);
  };
  {
    const M = new Mesh3();
    M.mat({ a: "plank", grime: 0.5, tint: [0.42, 0.41, 0.39] });
    M.box([-0.3, 0, -0.2], [0.3, 0.24, 0.2], { bev: 4e-3 });
    M.mat({ a: "timber", grime: 0.55, tint: [0.44, 0.42, 0.38] });
    for (const x of [-1, 1]) for (const z of [-1, 1]) M.box([x * 0.3 - 0.03, 0, z * 0.2 - 0.012], [x * 0.3 + 0.03, 0.25, z * 0.2 + 0.012], { bev: 3e-3 });
    props.crate = new Mesh(geo2(M), mat2);
    props.crate.castShadow = true;
  }
  const HF = FH || 4.4, LN = [[0.53, 2.02, 28.98, 0.26, 1], [0.53, 2.02, 38.98, 0.24, 1], [0.53, HF + 1.72, 27.2, 0.85, 1], [0.53, HF + 1.72, 37.3, 0.9, 1], [0.53, 2 * HF + 1.72, 29.3, 0.9, 0], [16, 1.8, 17.6, 1, 0], [16, HF + 1.8, 17.6, 0.8, 0], [16, 2 * HF + 1.8, 17.6, 0.8, 0], [22.5, HF / 2 + 1.72, 3.96, 0.62, 0], [22.5, HF * 1.5 + 1.72, 3.96, 0.62, 0]];
  const lnA = add(geo2(lanternMesh(LN.filter((l) => l[4])))), lnB = add(geo2(lanternMesh(LN.filter((l) => !l[4])))), lnF = new MeshBasicNodeMaterial({ color: new Color(9, 4.4, 1.5) }), lnS = new SphereGeometry(0.017, 10, 8).scale(1, 2, 1);
  const LNL = LN.map((l, i) => {
    const f = new Mesh(lnS, lnF);
    f.position.set(l[0], l[1] + 0.145, l[2]);
    scene.add(f);
    return { f, y: l[1], st: l[2] < 5, w: !!l[4], k: l[3], u: 0, s: i * 2.7, L: Lt.add({ p: [l[0] + (l[0] < 1 ? i < 2 ? 0.85 : 0.6 : 0), l[1] + 0.1, l[2] - (l[0] < 1 ? 0 : l[2] < 5 ? -0.45 : 0.4)], c: [4.7, 2.5, 0.93], r: i < 2 || l[2] < 5 ? 7 : 10, k: 0, pri: 1.4 }) };
  });
  let lnOn = 0, lnW = 0;
  const wall = await makeWall({ add, geo: geo2, mat: mat2, scene, tex });
  const spill = [20, 30, 40].map((z, i) => ({ z, L: Lt.add({ p: [0.78, 1.62, z], c: [2, 0.86, 0.3], r: 3.6, k: 0, pri: 1.1 }) }));
  const lnState = (s) => {
    wall.state(s);
    lnOn = s === "night" || s === "inside" || s === "breach" ? 1 : 0;
    lnW = s === "night" || s === "inside" ? 1 : 0;
    lnA.visible = !!lnW;
    lnB.visible = true;
    for (const q of LNL) q.f.visible = !!(q.w ? lnW : lnOn);
  };
  const lnStep = (dt, t) => {
    const cp = ctx.camera.position, cy = cp.y, inS = cp.x > 18.5 && cp.z < 15 && cp.z > 3;
    for (const q of spill) q.L.k = lnW && cy < 3.6 ? 0.24 * (1 + 0.28 * Math.sin(t * 8.3 + q.z) * Math.sin(t * 3.3 + q.z * 2) + 0.1 * Math.sin(t * 19)) : lnOn && q.z !== 30 && cy < 3.6 ? 0.5 : 0;
    for (const q of LNL) {
      const on = (q.w ? lnW : lnOn) && Math.abs(cy - q.y) < 3.4 && (!q.st || inS) ? 1 : 0;
      q.u += (on - q.u) * Math.min(1, dt * 5);
      q.L.k = q.u * q.k * (1 + 0.05 * Math.sin(t * 7.3 + q.s) * Math.sin(t * 3.1 + q.s * 2));
    }
  };
  const c2 = makeCh2(E, { tLetter });
  props.ch2 = c2.api;
  let beat = "";
  bus.on("beat", (e) => {
    beat = e.id;
    if (beat === "b3") winB3();
    if (beat === "b2") {
      pile(0);
      WS.clear();
      fly.length = 0;
      for (const k in blocked) delete blocked[k];
    }
  });
  const winB3 = () => {
    WS.clear();
    fly.length = 0;
    blockWin("w2a", true, "slit");
    blockWin("w2c", true, "slit");
    blockWin("w2b", true, "low");
  };
  function state(s, c) {
    const c2n = CH2.has(s);
    c2.state(s, c || {});
    rail[0].visible = s !== "breach" && s !== "plug" && s !== "dawn" && !c2n;
    lnState(s);
    const inn = s === "night" || s === "inside";
    dK = s === "street" || s === "river" ? 1 : 0;
    dU = 1;
    doorPose();
    if (s !== "night" || beat !== "b3") {
      if (!inn) {
        WS.clear();
        fly.length = 0;
      }
    }
    if (c2n) {
      cutWin("w2a");
      cutWin("w2c");
    }
    if (s === "breach" || s === "dawn") {
      blockWin("w2a", true, "slit");
      blockWin("w2c", true, "slit");
    }
    if (beat === "b3" && inn) winB3();
    pin.visible = s === "plug" && pin.visible;
    DS.clear();
    free.length = 0;
    drT = -1;
    netG.visible = false;
    if (s === "dawn" || c2n) {
      dropStart();
      drT = -1;
      land0();
    }
    keep.visible = s === "dawn";
    board2.visible = false;
    boT = -1;
    beam.visible = false;
    bT = -1;
    bOn = false;
    beam.userData.hit = false;
    tk = null;
    T.root.visible = false;
    hl.k = hot.k = 0;
    pT = -1;
    PL2.root.visible = false;
    pl.k = 0;
    lOn = 0;
    lT = -1;
    sT = 0;
    if (s === "night" && beat !== "b4") lDead = false;
    lamp.visible = s !== "street" && !c2n;
    glow.k = 0;
    kl.k = kl2.k = 0;
  }
  function land0() {
    netG.visible = false;
    const r = rnd2(19);
    bundle.forEach((b, i) => {
      if (i >= 18) return DS.hide(b.h);
      const a = (i / 18 - 0.5) * 4.2;
      EU.set((r() - 0.5) * 0.12, r() * 6.28, (r() - 0.5) * 0.12);
      Q.setFromEuler(EU);
      DS.put(b.h, v.set(3.4 + Math.cos(a) * (0.7 + r() * 2.4), 0, 33.8 + Math.sin(a) * (2.4 + r() * 2.2)), Q);
    });
  }
  state("night");
  return { props, T, state, blockWin, update(dt, t) {
    flyStep(dt);
    dropStep(dt);
    doorStep(dt);
    beamStep(dt, t);
    boardStep(dt, t);
    lampStep(dt, t);
    tankStep(dt, t);
    planeStep(dt, t);
    pinStep(dt);
    lnStep(dt, t);
    c2.update(dt, t);
  } };
}
export {
  CH2,
  PARTS,
  keepTop,
  makeStage
};
//# sourceMappingURL=stage-QCTW4G3P.js.map
