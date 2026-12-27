import {
  AddEquation,
  AdditiveBlending,
  AlwaysCompare,
  AmbientLight,
  AnalyticLightNode,
  BackSide,
  BufferAttribute,
  ClampToEdgeWrapping,
  CodeNode,
  Color,
  ColorManagement,
  CompressedArrayTexture,
  CompressedCubeTexture,
  CompressedTexture,
  CustomBlending,
  Data3DTexture,
  DataTexture,
  DataUtils,
  DepthTexture,
  DirectionalLight,
  DoubleSide,
  EqualCompare,
  FileLoader,
  FloatType,
  Fn,
  FrontSide,
  Frustum,
  GreaterCompare,
  GreaterEqualCompare,
  HalfFloatType,
  HemisphereLight,
  If,
  LessCompare,
  LessEqualCompare,
  Light,
  LinearFilter,
  LinearMipmapLinearFilter,
  LinearSRGBColorSpace,
  Loader,
  Loop,
  Matrix4,
  Mesh,
  MeshBasicNodeMaterial,
  MeshStandardNodeMaterial,
  MirroredRepeatWrapping,
  NearestFilter,
  NearestMipmapNearestFilter,
  NeverCompare,
  NoColorSpace,
  NodeAccess,
  NodeUpdateType,
  NotEqualCompare,
  OneFactor,
  OneMinusSrcAlphaFactor,
  OrthographicCamera,
  PlaneGeometry,
  PointLight,
  PointLightNode,
  R11_EAC_Format,
  RED_GREEN_RGTC2_Format,
  RED_RGTC1_Format,
  RG11_EAC_Format,
  RGBAFormat,
  RGBA_ASTC_4x4_Format,
  RGBA_ASTC_6x6_Format,
  RGBA_BPTC_Format,
  RGBA_ETC2_EAC_Format,
  RGBA_PVRTC_2BPPV1_Format,
  RGBA_PVRTC_4BPPV1_Format,
  RGBA_S3TC_DXT1_Format,
  RGBA_S3TC_DXT5_Format,
  RGBFormat,
  RGB_BPTC_UNSIGNED_Format,
  RGB_ETC1_Format,
  RGB_ETC2_Format,
  RGB_PVRTC_4BPPV1_Format,
  RGB_S3TC_DXT1_Format,
  RGFormat,
  RectAreaLight,
  RedFormat,
  RenderTarget,
  RepeatWrapping,
  SIGNED_R11_EAC_Format,
  SIGNED_RED_GREEN_RGTC2_Format,
  SIGNED_RED_RGTC1_Format,
  SIGNED_RG11_EAC_Format,
  SRGBColorSpace,
  Scene,
  Sphere,
  SpotLight,
  TextureLoader,
  UnsignedByteType,
  UnsignedInt101111Type,
  UnsignedInt5999Type,
  UnsignedShortType,
  Vector2,
  Vector3,
  Vector4,
  WebGPUCoordinateSystem,
  abs,
  acos,
  atan,
  attribute,
  cameraPosition,
  cameraProjectionMatrix,
  cameraViewMatrix,
  clamp,
  cos,
  dFdx,
  dFdy,
  dashSize,
  diffuseColor,
  directPointLight,
  div,
  dot,
  exp,
  float,
  floor,
  fract,
  fwidth,
  gapSize,
  getDistanceAttenuation,
  hash,
  int,
  interleavedGradientNoise,
  ivec2,
  length,
  lightPosition,
  lightProjectionUV,
  lightShadowMatrix,
  lightTargetDirection,
  lightViewPosition,
  materialLineDashOffset,
  materialLineDashSize,
  materialLineGapSize,
  materialLineScale,
  materialLineWidth,
  max,
  min,
  mix,
  modelViewMatrix,
  mrt,
  normalMap,
  normalView,
  normalWorld,
  normalWorldGeometry,
  normalize,
  positionGeometry,
  positionView,
  positionViewDirection,
  positionWorld,
  property,
  reflect,
  remap,
  renderGroup,
  roughness,
  saturate,
  screenCoordinate,
  screenDPR,
  sin,
  smoothstep,
  specularColor,
  step,
  sub,
  texture,
  texture3D,
  textureSize,
  time,
  uniform,
  uniformArray,
  uniformTexture,
  uv$1,
  varying,
  varyingProperty,
  vec2,
  vec3,
  vec4,
  viewport,
  warn
} from "./chunk-AUOKWQ6C.js";

// src/world/rel/sun.js
var ph = (() => {
  const d = new DepthTexture(4, 4);
  d.compareFunction = LessEqualCompare;
  d.name = "sunPlaceholder";
  return d;
})();
var D = new Vector3(0.86, 0.205, -0.44).normalize();
var kx = D.x / D.z;
var ky = D.y / D.z;
var BZ = 124;
var SUN = { dir: D, on: uniform(0), col: uniform(new Color(9.2, 4.95, 1.95)), amb: uniform(new Color(0.66, 0.86, 1.22)), M: uniform(new Matrix4()), map: texture(ph) };
var dv = () => vec3(D.x, D.y, D.z);
var SHD = [[-300, -61, 17], [-62, -44, 9.5], [-45, -28.5, 14], [-17.2, -15.4, 7], [6.5, 20, 10.5], [19, 39, 16.5], [38, 62, 9], [61, 400, 14]];
var skyline = (P) => {
  const s = float(BZ).sub(P.z).toVar(), X2 = P.x.add(s.mul(kx)).toVar(), Y = P.y.add(s.mul(ky)).toVar(), h = float(0).toVar();
  for (const [a, b, t2] of SHD) h.assign(max(h, smoothstep(a - 0.45, a + 0.45, X2).mul(smoothstep(b + 0.45, b - 0.45, X2)).mul(smoothstep(t2 + 0.9, t2 - 0.9, Y))));
  return h.oneMinus();
};
var sunVis = Fn(() => {
  const P = positionWorld.add(normalWorldGeometry.mul(0.07)).add(dv().mul(0.05)).toVar(), v = skyline(P).toVar();
  If(v.greaterThan(4e-3), () => {
    const c = SUN.M.mul(vec4(P, 1)).xyz.toVar(), e = 1.1 / 2048, f = 1.1 / 1024, s = float(0).toVar();
    for (const [x, y2] of [[-0.9, -0.35], [0.35, -0.9], [0.9, 0.35], [-0.35, 0.9]]) s.addAssign(SUN.map.sample(c.xy.add(vec2(x * e, y2 * f))).compare(c.z));
    v.mulAssign(s.mul(0.25));
  });
  return v;
});
function bakeSun(renderer, geos) {
  const W = 2048, H = 1024, dt2 = new DepthTexture(W, H);
  dt2.type = FloatType;
  dt2.compareFunction = LessEqualCompare;
  dt2.minFilter = dt2.magFilter = LinearFilter;
  dt2.name = "sunShadow";
  const rt = new RenderTarget(W, H, { depthTexture: dt2, depthBuffer: true, type: UnsignedByteType, minFilter: NearestFilter, magFilter: NearestFilter, generateMipmaps: false });
  const sc = new Scene(), m = new MeshBasicNodeMaterial({ side: DoubleSide });
  for (const g of geos) {
    const o = new Mesh(g, m);
    o.frustumCulled = false;
    o.matrixAutoUpdate = false;
    sc.add(o);
  }
  const cam = new OrthographicCamera(-1, 1, 1, -1, 1, 600), T = new Vector3(2, 14, 122);
  cam.position.copy(T).addScaledVector(D, 300);
  cam.lookAt(T);
  cam.updateMatrixWorld(true);
  const inv = cam.matrixWorldInverse.copy(cam.matrixWorld).invert(), v = new Vector3();
  let l = 1e9, r = -1e9, b = 1e9, t2 = -1e9;
  for (const x of [-70, 72]) for (const y2 of [-3, 42]) for (const z of [100, 140]) {
    v.set(x, y2, z).applyMatrix4(inv);
    l = Math.min(l, v.x);
    r = Math.max(r, v.x);
    b = Math.min(b, v.y);
    t2 = Math.max(t2, v.y);
  }
  Object.assign(cam, { left: l, right: r, bottom: b, top: t2 });
  cam.updateProjectionMatrix();
  const old = renderer.getRenderTarget(), ac = renderer.autoClear;
  renderer.autoClear = true;
  renderer.setRenderTarget(rt);
  renderer.render(sc, cam);
  renderer.setRenderTarget(old);
  renderer.autoClear = ac;
  const gpu = renderer.coordinateSystem === WebGPUCoordinateSystem, B = new Matrix4().set(0.5, 0, 0, 0.5, 0, -0.5, 0, 0.5, 0, 0, gpu ? 1 : 0.5, gpu ? 0 : 0.5, 0, 0, 0, 1);
  SUN.M.value.copy(B).multiply(cam.projectionMatrix).multiply(cam.matrixWorldInverse);
  SUN.map.value = dt2;
  m.dispose();
  return rt;
}

// src/world/rel/bank.js
var N = 80;
var X0 = -119.6;
var CW = 3.6;
var D8 = new Uint8Array(N * 4);
for (let i = 0; i < N; i++) {
  D8[i * 4] = D8[i * 4 + 1] = 255;
}
var tex = new DataTexture(D8, N, 1, RGBAFormat);
tex.minFilter = tex.magFilter = LinearFilter;
tex.wrapS = tex.wrapT = ClampToEdgeWrapping;
tex.generateMipmaps = false;
tex.name = "bankK";
tex.needsUpdate = true;
var BK = { tex, hall: uniform(new Vector4(1, 1, 1, 1)), jin: uniform(1), fire: uniform(0), red: uniform(0), mask: uniform(0), avg: uniform(1), kid: new Vector4(-2.1, 10.4, 3.9, 5.2) };
var bankAt = (x) => texture(tex, vec2(x.sub(X0).div(N * CW), 0.5)).level(0);
var kidMask = (P) => step(abs(P.x.sub(BK.kid.x)), BK.kid.z).mul(step(abs(P.y.sub(BK.kid.y)), BK.kid.w)).mul(BK.mask).oneMinus();
var cl = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
var sm = (a, b, x) => {
  const t2 = cl((x - a) / (b - a));
  return t2 * t2 * (3 - 2 * t2);
};
var hs = (i, s = 0) => {
  const v = Math.sin(i * 127.1 + s * 311.7) * 43758.5453;
  return v - Math.floor(v);
};
function tagSigns(g, list) {
  const p = g.attributes.position, n2 = p.count, a = new Float32Array(n2 * 2);
  for (let i = 0; i + 3 < n2; i += 4) {
    let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9, z0 = 1e9, z1 = -1e9;
    for (let k = 0; k < 4; k++) {
      const x = p.getX(i + k), y2 = p.getY(i + k), z = p.getZ(i + k);
      x0 = Math.min(x0, x);
      x1 = Math.max(x1, x);
      y0 = Math.min(y0, y2);
      y1 = Math.max(y1, y2);
      z0 = Math.min(z0, z);
      z1 = Math.max(z1, z);
    }
    const w = Math.max(x1 - x0, z1 - z0), h = y1 - y0, cx = (x0 + x1) / 2;
    let id = 0;
    if (z0 > 100) {
      if (w > 13 && w < 16 && h > 3.2 && h < 4 && cx > 5 && cx < 30) id = 1;
      else if (Math.abs(h - 6.4) < 0.25 && cx > 2 && cx < 5) id = 6;
      else if (Math.abs(h - 2.6) < 0.15 && w > 9 && cx > 30 && cx < 46) id = 2;
      list.push({ x: cx, y: (y0 + y1) / 2, z: (z0 + z1) / 2, w, h, id, x0, x1 });
    }
    for (let k = 0; k < 4; k++) {
      a[(i + k) * 2] = cx;
      a[(i + k) * 2 + 1] = id;
    }
  }
  g.setAttribute("bk", new BufferAttribute(a, 2));
}
var hallK = (x) => {
  const u2 = x.sub(HX_.x).div(HX_.y).mul(4);
  return u2.lessThan(1).select(BK.hall.x, u2.lessThan(2).select(BK.hall.y, u2.lessThan(3).select(BK.hall.w, BK.hall.z)));
};
var HX_ = uniform(new Vector2(10, 14.4));
var flick = (u2) => u2 < 0 ? 1 : u2 < 0.05 ? 0.12 : u2 < 0.13 ? 0.85 : u2 < 0.19 ? 0.06 : u2 < 0.27 ? 0.45 * (1 - (u2 - 0.19) / 0.08) : 0;
function makeBank(E2) {
  const { ctx, scene, CHK, crowd } = E2, bus = ctx.bus, signs = E2.signs, r = new Float32Array(N).fill(1), g = new Float32Array(N).fill(1), b = new Float32Array(N), q = new Float32Array(N), tr = new Float32Array(N), tg = new Float32Array(N), X2 = (i) => X0 + (i + 0.5) * CW;
  let dirty = true;
  {
    const h = signs.find((s) => s.id === 1);
    if (h) HX_.value.set(h.x0, h.x1 - h.x0);
  }
  let kz = 123.9;
  {
    let best = 9;
    for (const m of CHK) if (/^bank_win/.test(m.name)) {
      const p = m.geometry.attributes.position;
      for (let i = 0; i + 3 < p.count; i += 4) {
        const x = (p.getX(i) + p.getX(i + 1) + p.getX(i + 2) + p.getX(i + 3)) / 4, y2 = (p.getY(i) + p.getY(i + 1) + p.getY(i + 2) + p.getY(i + 3)) / 4, d = Math.hypot(x - BK.kid.x, y2 - BK.kid.y);
        if (d < best && d < 0.8) {
          best = d;
          kz = p.getZ(i);
        }
      }
    }
  }
  const K2 = { v: 0, a: 0, n: 0 }, uK = uniform(0), uA = uniform(0), uN = uniform(0), uT = uniform(0);
  const winM = (em, who) => {
    const m = new MeshBasicNodeMaterial();
    m.name = who ? "kidwin" : "nextwin";
    m.colorNode = Fn(() => {
      const p = uv$1().sub(vec2(0.5, 0)).mul(vec2(1.46, 2)).toVar();
      const fr = max(smoothstep(0.69, 0.7, abs(p.x)), smoothstep(1.965, 1.975, p.y)).toVar(), bar = max(smoothstep(0.028, 0.018, abs(p.x)), smoothstep(0.024, 0.014, abs(p.y.sub(1.42)))).toVar();
      const lampP = vec2(who ? -0.24 : 0.2, 1.55), glow = exp(p.sub(lampP).div(vec2(1, 1.1)).length().pow(2).negate()), c = vec3(1, 0.6, 0.24).mul(glow.mul(1.5).add(0.42)).toVar();
      const cw = smoothstep(0, 0.02, abs(p.x).sub(float(0.5).add(sin(p.y.mul(2.1)).mul(0.07))));
      c.mulAssign(mix(float(1), sin(p.x.mul(70)).mul(0.1).add(0.42), cw));
      if (who) {
        const ax = p.x.sub(0.17), hd = smoothstep(1.12, 0.92, vec2(ax, p.y.sub(1.56)).div(vec2(0.125, 0.165)).length()), nk = smoothstep(0.075, 0.05, abs(ax)).mul(step(p.y, 1.5)).mul(step(1.2, p.y)), sh = smoothstep(0, 0.05, float(0.33).sub(smoothstep(1.12, 1.38, p.y).mul(0.24)).sub(abs(ax))).mul(step(p.y, 1.38));
        const ad = max(hd, max(nk, sh)).mul(uA).toVar();
        c.mulAssign(ad.mul(0.93).oneMinus());
        const kx2 = p.x.add(0.08), kh = smoothstep(1.1, 0.94, vec2(kx2, p.y.sub(0.8)).div(vec2(0.125, 0.15)).length()), hair = smoothstep(1.1, 0.95, vec2(kx2, p.y.sub(0.86)).div(vec2(0.142, 0.12)).length()), ks = smoothstep(0, 0.035, float(0.225).sub(smoothstep(0.46, 0.66, p.y).mul(0.15)).sub(abs(kx2))).mul(step(p.y, 0.66));
        const kd = max(max(kh, hair), ks).toVar();
        c.mulAssign(kd.mul(0.95).oneMinus());
        const t2 = vec2(p.x.add(0.1), p.y.sub(0.44)), tl = exp(t2.dot(t2).mul(-260)), tg2 = exp(t2.dot(t2).mul(-9));
        c.addAssign(vec3(1, 0.86, 0.58).mul(tl.mul(9).add(tg2.mul(0.9))).mul(uT));
      }
      c.mulAssign(max(fr, bar.mul(0.8)).oneMinus());
      return vec4(c.mul(em).add(vec3(4e-3, 5e-3, 7e-3)), 1);
    })();
    return m;
  };
  const mk = (x, m) => {
    const o = new Mesh(new PlaneGeometry(1.46, 2), m);
    o.position.set(x, BK.kid.y, kz - 0.03);
    o.rotation.y = Math.PI;
    o.layers.enable(2);
    o.visible = false;
    o.name = m.name;
    scene.add(o);
    return o;
  };
  const kw = mk(BK.kid.x, winM(uK, true)), nw = mk(3.1, winM(uN, false));
  const hm = new MeshBasicNodeMaterial({ transparent: true, depthWrite: false, blending: AdditiveBlending });
  hm.name = "kidhalo";
  hm.colorNode = Fn(() => {
    const d = uv$1().sub(0.5).mul(2).length();
    return vec4(vec3(1, 0.56, 0.22).mul(exp(d.mul(d).mul(-6)).mul(0.16)).mul(smoothstep(1, 0.7, d)).mul(uK), 1);
  })();
  const halo = new Mesh(new PlaneGeometry(7, 7), hm);
  halo.position.set(BK.kid.x, BK.kid.y, kz - 0.4);
  halo.rotation.y = Math.PI;
  halo.visible = false;
  halo.name = "kidhalo";
  scene.add(halo);
  const kid = { pos: [BK.kid.x, BK.kid.y, +(kz - 0.03).toFixed(3)], set(v) {
    K2.v = v;
  }, adult(k) {
    K2.a = cl(k);
  }, neighbor(v) {
    K2.n = v;
  }, torch(v) {
    uT.value = v;
  }, get v() {
    return K2.v;
  }, get now() {
    return uK.value / KE;
  } }, KE = 2.6;
  let run = null, bl = null, fire = 1, on2 = false;
  const HOT = [5.2, 29.2], HOTEL = [-8.6, 4.4];
  const east = (x) => x < 17 ? 1 + (x - 1) / 6.5 : x < 18 ? 3.5 : 6.5 + (x - 17) / 7.5, west = (x) => 1 + (-3 - x) / 6.9;
  const plan = () => {
    for (let i = 0; i < N; i++) {
      const x = X2(i);
      let t2;
      if (x > HOT[0] && x < HOT[1]) t2 = 20.1 + hs(i) * 0.5;
      else if (x >= HOTEL[0] && x <= HOTEL[1]) t2 = 1 + hs(i) * 0.5;
      else t2 = (x < 0 ? west(x) : east(x)) + hs(i, 3) * 0.4;
      tr[i] = t2;
      tg[i] = t2 - 0.15 + hs(i, 5) * 0.35;
    }
  };
  plan();
  const flush = () => {
    for (let i = 0; i < N; i++) {
      D8[i * 4] = r[i] * 255;
      D8[i * 4 + 1] = g[i] * 255;
      D8[i * 4 + 2] = b[i] * 255;
      D8[i * 4 + 3] = q[i] * 255;
    }
    tex.needsUpdate = true;
    dirty = false;
    let a = 0, w = 0;
    for (let i = 0; i < N; i++) {
      const k = Math.exp(-(((X2(i) - 8) / 40) ** 2));
      a += k * (r[i] * 0.75 + g[i] * 0.25);
      w += k;
    }
    BK.avg.value = a / w;
  };
  const setAll = (v) => {
    r.fill(v);
    g.fill(v);
    BK.hall.value.set(v, v, v, v);
    BK.jin.value = v;
    dirty = true;
  };
  const RN = [{ o: 1, d: -1, x0: -3, v: 6.9 }, { o: 1, d: 1, x0: 1 }];
  const runners = (t2) => {
    const w = { x: -3 - (t2 - 1) * 6.9, s: t2 > 0.6 && t2 < 16 ? -6.9 : 0, on: t2 > 0.6 && t2 < 10.9 };
    if (t2 < 1) w.x = -3;
    const e = t2 < 1 ? 1 : t2 < 3.46 ? 1 + (t2 - 1) * 6.5 : t2 < 6.5 ? 17 : 17 + (t2 - 6.5) * 7.5;
    crowd.run?.([w, { x: e, s: t2 < 1 ? 0 : t2 < 3.46 ? 6.5 : t2 < 6.5 ? 0 : 7.5, on: t2 > 0.6 && e < 66, talk: t2 > 3.46 && t2 < 6.5 }]);
  };
  let cutI = 0, cuts = [];
  const mkCuts = () => {
    const seen = /* @__PURE__ */ new Set();
    cuts = [];
    for (const s of signs) {
      if (s.id) continue;
      const k = Math.round(s.x / 2.5) + "|" + Math.round(s.y / 3);
      if (seen.has(k)) continue;
      seen.add(k);
      const i = cl(Math.floor((s.x - X0) / CW), 0, N - 1);
      if (s.x > HOT[0] && s.x < HOT[1]) continue;
      cuts.push([s.h > 6 && s.x > 2 && s.x < 5 ? 0.2 : tr[i], s.x]);
    }
    cuts.push([9.6, 37], [11.6, 37], [20.1, 17], [21.9, 12], [22.7, 15.4], [23.5, 22.6], [26.5, 19]);
    cuts.sort((a, b2) => a[0] - b2[0]);
  };
  const step_ = (t2) => {
    for (let i = 0; i < N; i++) {
      r[i] = flick(t2 - tr[i]);
      g[i] = 1 - sm(0, 0.6, t2 - tg[i]);
    }
    HOTELK.value = flick(t2 - 0.2);
    BK.jin.value = t2 < 9.6 ? 1 : t2 < 10.7 ? flick(t2 - 9.6) : t2 < 11.6 ? t2 < 10.78 ? 0.4 : t2 < 10.86 ? 0 : 1 : flick(t2 - 11.6);
    const H = BK.hall.value;
    H.x = flick(t2 - 21.9);
    H.y = flick(t2 - 22.7);
    H.z = flick(t2 - 23.5);
    H.w = t2 < 23.5 ? 1 : flick(t2 - 26.5) * (0.93 + 0.07 * Math.sin(t2 * 41));
    fire = 1 + 2 * sm(17.5, 25.5, t2);
    runners(t2);
    while (cutI < cuts.length && cuts[cutI][0] <= t2) {
      bus.emit("bankcut", { i: cutI, x: cuts[cutI][1] });
      cutI++;
    }
    dirty = true;
  };
  const bank = {
    isDark: false,
    k: (x) => r[cl(Math.floor((x - X0) / CW), 0, N - 1)],
    get t() {
      return run ? run.t : -1;
    },
    get fire() {
      return fire;
    },
    off(o = {}) {
      if (run) return run.p;
      if (bank.isDark) return Promise.resolve();
      let res;
      const p = new Promise((k) => res = k);
      mkCuts();
      cutI = 0;
      run = { t: 0, s: 28 / (o.t || 28), p, res };
      bus.emit("bankoff", {});
      return p;
    },
    dark() {
      const f = run;
      run = null;
      setAll(0);
      HOTELK.value = 0;
      fire = 3;
      bank.isDark = true;
      crowd.run?.(null);
      f?.res();
    },
    on() {
      const f = run;
      run = null;
      setAll(1);
      HOTELK.value = 1;
      fire = 1;
      bank.isDark = false;
      crowd.run?.(null);
      f?.res();
    },
    // 眨眼:一半的人家亮,每扇错开不超过 0.06 秒(贴图里存此刻的和 0.06 秒前的,各取一样)
    blink({ side = "all", n: n2 = 1, on: on3 = 0.35, off = 0.3 } = {}) {
      if (bl) bl.res();
      return new Promise((res) => {
        bl = { side, n: n2, on: on3, off, t: 0, i: -1, res, h: [] };
      });
    },
    get blinking() {
      return !!bl;
    }
  };
  const inSide = (s, x) => s === "all" || (s === "right" ? x < -12 : x > 30);
  const blStep = (dt2) => {
    bl.t += dt2;
    const P = bl.on + bl.off, i = Math.floor(bl.t / P), v = (t2) => {
      if (t2 < 0) return 0;
      const k = Math.floor(t2 / P), u2 = t2 - k * P;
      return k < bl.n && u2 < bl.on ? sm(0, 0.03, u2) : k < bl.n && u2 < bl.on + 0.05 ? 1 - (u2 - bl.on) / 0.05 : 0;
    };
    if (i > bl.i && i < bl.n) {
      bl.i = i;
      bus.emit("blink", { side: bl.side, i });
    }
    const a = v(bl.t), c = v(bl.t - 0.055);
    for (let j = 0; j < N; j++) {
      const s = inSide(bl.side, X2(j)) ? 1 : 0;
      b[j] = a * s;
      q[j] = c * s;
    }
    dirty = true;
    if (bl.t > P * bl.n - bl.off + 0.12) {
      const f = bl;
      bl = null;
      b.fill(0);
      q.fill(0);
      f.res();
    }
  };
  return {
    bank,
    kid,
    state(s, c) {
      on2 = !!c.ch2;
      BK.mask.value = on2 ? 1 : 0;
      if (bl) {
        const f = bl;
        bl = null;
        b.fill(0);
        q.fill(0);
        f.res();
      }
      if (!on2 || s === "dusk") bank.on();
      else if (s === "lamp") bank.on();
      else bank.dark();
      if (s === "rain") setAll(0);
      K2.v = 0;
      K2.a = 0;
      K2.n = s === "lamp" ? 1 : 0;
      uT.value = 1;
      for (const o of [kw, nw]) o.visible = on2 && s !== "dusk";
      halo.visible = false;
      dirty = true;
    },
    update(dt2) {
      if (run) {
        run.t += dt2;
        step_(run.t * run.s);
        if (run.t * run.s >= 28) {
          const f = run;
          run = null;
          f.fin = 1;
          setAll(0);
          HOTELK.value = 0;
          fire = 3;
          bank.isDark = true;
          crowd.run?.(null);
          f.res();
        }
      }
      if (bl) blStep(dt2);
      const c = E2.cur();
      BK.fire.value = (c.rf || 0) * fire;
      BK.red.value = (c.redK || 0) * (c.redOff ? (fire - 1) / 2 * 0.8 + 0.2 : 1);
      if (on2) {
        const a = 1 - Math.exp(-dt2 * 70), day = c.dawn ? 0.45 : 1;
        uK.value += (K2.v * KE * day - uK.value) * a;
        uN.value += (K2.n * 1 - uN.value) * a;
        uA.value += (K2.a - uA.value) * (1 - Math.exp(-dt2 * 14));
        halo.visible = uK.value > 0.02 && !c.dawn;
      }
      if (dirty) flush();
    }
  };
}
var HOTELK = uniform(1);

// node_modules/three/build/three.webgpu.js
var worldStart = varyingProperty("vec3", "worldStart");
var worldEnd = varyingProperty("vec3", "worldEnd");
var lineDistance = varyingProperty("float", "lineDistance");
var worldPos = varyingProperty("vec4", "worldPos");
var trimSegmentAlpha = Fn(({ start, end }) => {
  const a = cameraProjectionMatrix.element(2).element(2);
  const b = cameraProjectionMatrix.element(3).element(2);
  const nearEstimate = a.greaterThan(0).select(b.negate().div(a.add(1)), b.mul(-0.5).div(a));
  return nearEstimate.sub(start.z).div(end.z.sub(start.z));
}, { start: "vec4", end: "vec4", return: "float" });
var closestLineToLine = Fn(({ p1, p2, p3, p4 }) => {
  const p13 = p1.sub(p3);
  const p43 = p4.sub(p3);
  const p21 = p2.sub(p1);
  const d1343 = p13.dot(p43);
  const d4321 = p43.dot(p21);
  const d1321 = p13.dot(p21);
  const d4343 = p43.dot(p43);
  const d2121 = p21.dot(p21);
  const denom = d2121.mul(d4343).sub(d4321.mul(d4321));
  const numer = d1343.mul(d4321).sub(d1321.mul(d4343));
  const mua = numer.div(denom).clamp();
  const mub = d1343.add(d4321.mul(mua)).div(d4343).clamp();
  return vec2(mua, mub);
}, { p1: "vec3", p2: "vec3", p3: "vec3", p4: "vec3", return: "vec2" });
var mvpLine = Fn(({ material }) => {
  const useDash = material._useDash;
  const useWorldUnits = material._useWorldUnits;
  const instanceStart = attribute("instanceStart");
  const instanceEnd = attribute("instanceEnd");
  const start = vec4(modelViewMatrix.mul(vec4(instanceStart, 1))).toVar("start");
  const end = vec4(modelViewMatrix.mul(vec4(instanceEnd, 1))).toVar("end");
  let distanceStart, distanceEnd;
  if (useDash) {
    distanceStart = float(attribute("instanceDistanceStart")).toVar("distanceStart");
    distanceEnd = float(attribute("instanceDistanceEnd")).toVar("distanceEnd");
  }
  if (useWorldUnits) {
    worldStart.assign(start.xyz);
    worldEnd.assign(end.xyz);
  }
  const aspect = viewport.z.div(viewport.w);
  const perspective = cameraProjectionMatrix.element(2).element(3).equal(-1);
  If(perspective, () => {
    If(start.z.lessThan(0).and(end.z.greaterThan(0)), () => {
      const alpha = trimSegmentAlpha({ start, end });
      end.assign(vec4(mix(start.xyz, end.xyz, alpha), end.w));
      if (useDash) {
        distanceEnd.assign(mix(distanceStart, distanceEnd, alpha));
      }
    }).ElseIf(end.z.lessThan(0).and(start.z.greaterThanEqual(0)), () => {
      const alpha = trimSegmentAlpha({ start: end, end: start });
      start.assign(vec4(mix(end.xyz, start.xyz, alpha), start.w));
      if (useDash) {
        distanceStart.assign(mix(distanceEnd, distanceStart, alpha));
      }
    });
  });
  if (useDash) {
    const dashScaleNode = material.dashScaleNode ? float(material.dashScaleNode) : materialLineScale;
    const offsetNode = material.offsetNode ? float(material.offsetNode) : materialLineDashOffset;
    let lineDist = positionGeometry.y.lessThan(0.5).select(dashScaleNode.mul(distanceStart), dashScaleNode.mul(distanceEnd));
    lineDist = lineDist.add(offsetNode);
    lineDistance.assign(lineDist);
  }
  const clipStart = cameraProjectionMatrix.mul(start);
  const clipEnd = cameraProjectionMatrix.mul(end);
  const ndcStart = clipStart.xyz.div(clipStart.w);
  const ndcEnd = clipEnd.xyz.div(clipEnd.w);
  const dir = ndcEnd.xy.sub(ndcStart.xy).toVar();
  dir.x.assign(dir.x.mul(aspect));
  dir.assign(dir.normalize());
  const clip = vec4().toVar();
  if (useWorldUnits) {
    const worldDir = end.xyz.sub(start.xyz).normalize();
    const tmpFwd = perspective.select(mix(start.xyz, end.xyz, 0.5).normalize(), vec3(0, 0, -1));
    const worldUp = worldDir.cross(tmpFwd).normalize();
    const worldFwd = worldDir.cross(worldUp);
    worldPos.assign(positionGeometry.y.lessThan(0.5).select(start, end));
    const hw = materialLineWidth.mul(0.5);
    worldPos.addAssign(vec4(positionGeometry.x.lessThan(0).select(worldUp.mul(hw), worldUp.mul(hw).negate()), 0));
    if (!useDash) {
      worldPos.addAssign(vec4(positionGeometry.y.lessThan(0.5).select(worldDir.mul(hw).negate(), worldDir.mul(hw)), 0));
      worldPos.addAssign(vec4(worldFwd.mul(hw), 0));
      If(positionGeometry.y.greaterThan(1).or(positionGeometry.y.lessThan(0)), () => {
        worldPos.subAssign(vec4(worldFwd.mul(2).mul(hw), 0));
      });
    }
    clip.assign(cameraProjectionMatrix.mul(worldPos));
    const clipPose = vec3().toVar();
    clipPose.assign(positionGeometry.y.lessThan(0.5).select(ndcStart, ndcEnd));
    If(clip.w.greaterThan(0), () => {
      clip.z.assign(clipPose.z.mul(clip.w));
    });
  } else {
    const offset = vec2(dir.y, dir.x.negate()).toVar("offset");
    dir.x.assign(dir.x.div(aspect));
    offset.x.assign(offset.x.div(aspect));
    offset.assign(positionGeometry.x.lessThan(0).select(offset.negate(), offset));
    If(positionGeometry.y.lessThan(0), () => {
      offset.assign(offset.sub(dir));
    }).ElseIf(positionGeometry.y.greaterThan(1), () => {
      offset.assign(offset.add(dir));
    });
    offset.assign(offset.mul(materialLineWidth));
    offset.assign(offset.div(viewport.w.div(screenDPR)));
    clip.assign(positionGeometry.y.lessThan(0.5).select(clipStart, clipEnd));
    offset.assign(offset.mul(clip.w));
    clip.assign(clip.add(vec4(offset, 0, 0)));
  }
  return clip;
})();
var alphaLine = Fn(({ material, renderer }) => {
  const useAlphaToCoverage = material._useAlphaToCoverage;
  const useDash = material._useDash;
  const useWorldUnits = material._useWorldUnits;
  const vUv = uv$1();
  if (useDash) {
    const dashSizeNode = material.dashSizeNode ? float(material.dashSizeNode) : materialLineDashSize;
    const gapSizeNode = material.gapSizeNode ? float(material.gapSizeNode) : materialLineGapSize;
    dashSize.assign(dashSizeNode);
    gapSize.assign(gapSizeNode);
    vUv.y.lessThan(-1).or(vUv.y.greaterThan(1)).discard();
    lineDistance.mod(dashSize.add(gapSize)).greaterThan(dashSize).discard();
  }
  const alpha = float(1).toVar("alpha");
  if (useWorldUnits) {
    const len = float().toVar();
    const orthographic = cameraProjectionMatrix.element(2).element(3).notEqual(-1).toConst();
    If(orthographic, () => {
      const lineDir = worldEnd.xy.sub(worldStart.xy);
      const t2 = worldPos.xy.sub(worldStart.xy).dot(lineDir).div(lineDir.dot(lineDir)).clamp();
      len.assign(worldStart.xy.add(lineDir.mul(t2)).sub(worldPos.xy).length());
    }).Else(() => {
      const rayEnd = worldPos.xyz.normalize().mul(1e5);
      const lineDir = worldEnd.sub(worldStart);
      const params = closestLineToLine({ p1: worldStart, p2: worldEnd, p3: vec3(0, 0, 0), p4: rayEnd });
      const p1 = worldStart.add(lineDir.mul(params.x));
      const p2 = rayEnd.mul(params.y);
      const delta = p1.sub(p2);
      len.assign(delta.length());
    });
    const norm = len.div(materialLineWidth);
    if (!useDash) {
      if (useAlphaToCoverage && renderer.currentSamples > 0) {
        const dnorm = norm.fwidth();
        alpha.assign(smoothstep(dnorm.negate().add(0.5), dnorm.add(0.5), norm).oneMinus());
      } else {
        norm.greaterThan(0.5).discard();
      }
    }
  } else {
    if (useAlphaToCoverage && renderer.currentSamples > 0) {
      const a = vUv.x;
      const b = vUv.y.greaterThan(0).select(vUv.y.sub(1), vUv.y.add(1));
      const len2 = a.mul(a).add(b.mul(b));
      const dlen = float(len2.fwidth()).toVar("dlen");
      If(vUv.y.abs().greaterThan(1), () => {
        alpha.assign(smoothstep(dlen.oneMinus(), dlen.add(1), len2).oneMinus());
      });
    } else {
      If(vUv.y.abs().greaterThan(1), () => {
        const a = vUv.x;
        const b = vUv.y.greaterThan(0).select(vUv.y.sub(1), vUv.y.add(1));
        const len2 = a.mul(a).add(b.mul(b));
        len2.greaterThan(1).discard();
      });
    }
  }
  return alpha;
})();
var clearcoatF0 = vec3(0.04);
var clearcoatF90 = float(1);
var incomingLight = property("vec3");
var outgoingRayLight = property("vec3");
var NodeFunctionInput = class {
  /**
   * Constructs a new node function input.
   *
   * @param {string} type - The input type.
   * @param {string} name - The input name.
   * @param {?number} [count=null] - If the input is an Array, count will be the length.
   * @param {('in'|'out'|'inout')} [qualifier=''] - The parameter qualifier (only relevant for GLSL).
   * @param {boolean} [isConst=false] - Whether the input uses a const qualifier or not (only relevant for GLSL).
   */
  constructor(type, name, count = null, qualifier = "", isConst = false) {
    this.type = type;
    this.name = name;
    this.count = count;
    this.qualifier = qualifier;
    this.isConst = isConst;
  }
};
NodeFunctionInput.isNodeFunctionInput = true;
var AmbientLightNode = class extends AnalyticLightNode {
  static get type() {
    return "AmbientLightNode";
  }
  /**
   * Constructs a new ambient light node.
   *
   * @param {?AmbientLight} [light=null] - The ambient light source.
   */
  constructor(light = null) {
    super(light);
  }
  setup(builder) {
    const { colorNode } = this;
    builder.context.irradiance.addAssign(colorNode);
    const radiance = colorNode.div(Math.PI);
    builder.context.lightingModel.indirectRadiance(() => radiance, builder);
  }
};
var DirectionalLightNode = class extends AnalyticLightNode {
  static get type() {
    return "DirectionalLightNode";
  }
  /**
   * Constructs a new directional light node.
   *
   * @param {?DirectionalLight} [light=null] - The directional light source.
   */
  constructor(light = null) {
    super(light);
  }
  setupDirect() {
    const lightColor = this.colorNode;
    const lightDirection = lightTargetDirection(this.light);
    return { lightDirection, lightColor };
  }
};
var HemisphereLightNode = class extends AnalyticLightNode {
  static get type() {
    return "HemisphereLightNode";
  }
  /**
   * Constructs a new hemisphere light node.
   *
   * @param {?HemisphereLight} [light=null] - The hemisphere light source.
   */
  constructor(light = null) {
    super(light);
    this.lightPositionNode = lightPosition(light);
    this.lightDirectionNode = this.lightPositionNode.normalize();
    this.groundColorNode = uniform(new Color()).setGroup(renderGroup);
  }
  /**
   * Overwritten to updated hemisphere light specific uniforms.
   *
   * @param {NodeFrame} frame - A reference to the current node frame.
   */
  update(frame) {
    const { light } = this;
    super.update(frame);
    this.lightPositionNode.object3d = light;
    this.groundColorNode.value.copy(light.groundColor).multiplyScalar(light.intensity);
  }
  setup(builder) {
    const { colorNode, groundColorNode, lightDirectionNode } = this;
    const dotNL = normalWorld.dot(lightDirectionNode);
    const hemiDiffuseWeight = dotNL.mul(0.5).add(0.5);
    const irradiance = mix(groundColorNode, colorNode, hemiDiffuseWeight);
    builder.context.irradiance.addAssign(irradiance);
    const radianceAt = (direction, roughness2) => {
      const alpha = roughness2.pow2();
      const t2 = alpha.mul(2).div(alpha.add(1));
      const dotRL = direction.dot(lightDirectionNode);
      const pixelHalfWidth = vec2(dotRL.dFdx(), dotRL.dFdy()).length().mul(0.5);
      const lobeWidth2 = t2.pow2().mul(dotRL.pow2().oneMinus());
      const upper = dotRL.add(pixelHalfWidth).pow2().add(lobeWidth2).sqrt();
      const lower = dotRL.sub(pixelHalfWidth).pow2().add(lobeWidth2).sqrt();
      const hemiSpecularWeight = dotRL.div(upper.add(lower).max(2e-4)).add(0.5).saturate();
      return mix(groundColorNode, colorNode, hemiSpecularWeight).div(Math.PI);
    };
    builder.context.lightingModel.indirectRadiance(radianceAt, builder);
  }
};
var SpotLightNode = class extends AnalyticLightNode {
  static get type() {
    return "SpotLightNode";
  }
  /**
   * Constructs a new spot light node.
   *
   * @param {?SpotLight} [light=null] - The spot light source.
   */
  constructor(light = null) {
    super(light);
    this.coneCosNode = uniform(0).setGroup(renderGroup);
    this.penumbraCosNode = uniform(0).setGroup(renderGroup);
    this.cutoffDistanceNode = uniform(0).setGroup(renderGroup);
    this.decayExponentNode = uniform(0).setGroup(renderGroup);
    this.colorNode = uniform(this.color).setGroup(renderGroup);
  }
  /**
   * Overwritten to updated spot light specific uniforms.
   *
   * @param {NodeFrame} frame - A reference to the current node frame.
   */
  update(frame) {
    super.update(frame);
    const { light } = this;
    this.coneCosNode.value = Math.cos(light.angle);
    this.penumbraCosNode.value = Math.cos(light.angle * (1 - light.penumbra));
    this.cutoffDistanceNode.value = light.distance;
    this.decayExponentNode.value = light.decay;
  }
  /**
   * Computes the spot attenuation for the given angle.
   *
   * @param {NodeBuilder} builder - The node builder.
   * @param {Node<float>} angleCosine - The angle to compute the spot attenuation for.
   * @return {Node<float>} The spot attenuation.
   */
  getSpotAttenuation(builder, angleCosine) {
    const { coneCosNode, penumbraCosNode } = this;
    return smoothstep(coneCosNode, penumbraCosNode, angleCosine);
  }
  getLightCoord(builder) {
    const properties = builder.getNodeProperties(this);
    let projectionUV = properties.projectionUV;
    if (projectionUV === void 0) {
      projectionUV = lightProjectionUV(this.light, builder.context.positionWorld);
      properties.projectionUV = projectionUV;
    }
    return projectionUV;
  }
  setupDirect(builder) {
    const { colorNode, cutoffDistanceNode, decayExponentNode, light } = this;
    const lightVector = this.getLightVector(builder);
    const lightDirection = lightVector.normalize();
    const angleCos = lightDirection.dot(lightTargetDirection(light));
    const spotAttenuation = this.getSpotAttenuation(builder, angleCos);
    const lightDistance = lightVector.length();
    const lightAttenuation = getDistanceAttenuation({
      lightDistance,
      cutoffDistance: cutoffDistanceNode,
      decayExponent: decayExponentNode
    });
    let lightColor = colorNode.mul(spotAttenuation).mul(lightAttenuation);
    let projected, lightCoord;
    if (light.colorNode) {
      lightCoord = this.getLightCoord(builder);
      projected = light.colorNode(lightCoord);
    } else if (light.map) {
      lightCoord = this.getLightCoord(builder);
      projected = texture(light.map, lightCoord.xy).onRenderUpdate(() => light.map);
    }
    if (projected) {
      const inSpotLightMap = lightCoord.mul(2).sub(1).abs().lessThan(1).all();
      lightColor = inSpotLightMap.select(lightColor.mul(projected), lightColor);
    }
    return { lightColor, lightDirection };
  }
};
var IESSpotLightNode = class extends SpotLightNode {
  static get type() {
    return "IESSpotLightNode";
  }
  /**
   * Constructs a new IES spot light node.
   *
   * @param {?SpotLight} [light=null] - The spot light source.
   */
  constructor(light = null) {
    super(light);
    this._iesTextureNode = null;
  }
  /**
   * Overwrites the default implementation to compute an IES conform spot attenuation.
   *
   * @param {NodeBuilder} builder - The node builder.
   * @param {Node<float>} angleCosine - The angle to compute the spot attenuation for.
   * @return {Node<float>} The spot attenuation.
   */
  getSpotAttenuation(builder, angleCosine) {
    const iesMap = this.light.iesMap;
    let spotAttenuation = null;
    if (iesMap && iesMap.isTexture === true) {
      const lightCoord = this.getLightCoord(builder).sub(0.5);
      this._iesTextureNode = texture(iesMap);
      const texelInset = float(0.5).div(vec2(textureSize(this._iesTextureNode)));
      const twistAngle = remap(atan(lightCoord.y, lightCoord.x), -Math.PI, Math.PI).add(texelInset.y);
      const tiltAngle = remap(angleCosine.acos(), 0, Math.PI, texelInset.x, float(1).sub(texelInset.x));
      spotAttenuation = this._iesTextureNode.sample(vec2(tiltAngle, twistAngle)).level(0).r;
    } else {
      spotAttenuation = super.getSpotAttenuation(builder, angleCosine);
    }
    return spotAttenuation;
  }
  /**
   * Overwritten to update the IES spot light texture.
   *
   * @param {NodeFrame} frame - A reference to the current node frame.
   */
  update(frame) {
    super.update(frame);
    if (this._iesTextureNode !== null && this.light.iesMap) {
      this._iesTextureNode.value = this.light.iesMap;
    }
  }
};
var sdBox = /* @__PURE__ */ Fn(([p, b]) => {
  const d = p.abs().sub(b);
  return length(max(d, 0)).add(min(max(d.x, d.y), 0));
}, { p: "vec2", b: "vec2", return: "float" });
var ProjectorLightNode = class extends SpotLightNode {
  static get type() {
    return "ProjectorLightNode";
  }
  update(frame) {
    super.update(frame);
    const light = this.light;
    this.penumbraCosNode.value = Math.min(Math.cos(light.angle * (1 - light.penumbra)), 0.99999);
    if (light.aspect === null) {
      let aspect = 1;
      if (light.map !== null) {
        aspect = light.map.width / light.map.height;
      }
      light.shadow.aspect = aspect;
    } else {
      light.shadow.aspect = light.aspect;
    }
  }
  /**
   * Overwrites the default implementation to compute projection attenuation.
   *
   * @param {NodeBuilder} builder - The node builder.
   * @return {Node<float>} The spot attenuation.
   */
  getSpotAttenuation(builder) {
    const attenuation = float(0);
    const penumbraCos = this.penumbraCosNode;
    const spotLightCoord = lightShadowMatrix(this.light).mul(builder.context.positionWorld || positionWorld);
    If(spotLightCoord.w.greaterThan(0), () => {
      const projectionUV = spotLightCoord.xyz.div(spotLightCoord.w);
      const boxDist = sdBox(projectionUV.xy.sub(vec2(0.5)), vec2(0.5));
      const angleFactor = div(-1, sub(1, acos(penumbraCos)).sub(1));
      attenuation.assign(saturate(boxDist.mul(-2).mul(angleFactor)));
    });
    return attenuation;
  }
};
var _matrix4 = /* @__PURE__ */ new Matrix4();
var _ltcLib = null;
var RectAreaLightNode = class extends AnalyticLightNode {
  static get type() {
    return "RectAreaLightNode";
  }
  /**
   * Constructs a new rect area light node.
   *
   * @param {?RectAreaLight} [light=null] - The rect area light source.
   */
  constructor(light = null) {
    super(light);
    this.halfHeight = uniform(new Vector3()).setGroup(renderGroup);
    this.halfWidth = uniform(new Vector3()).setGroup(renderGroup);
    this.updateType = NodeUpdateType.RENDER;
  }
  /**
   * Overwritten to updated rect area light specific uniforms.
   *
   * @param {NodeFrame} frame - A reference to the current node frame.
   */
  update(frame) {
    super.update(frame);
    const { light } = this;
    _matrix4.extractRotation(light.matrixWorld);
    this.halfWidth.value.set(light.width * 0.5, 0, 0);
    this.halfHeight.value.set(0, light.height * 0.5, 0);
    this.halfWidth.value.applyMatrix4(_matrix4);
    this.halfHeight.value.applyMatrix4(_matrix4);
  }
  setupDirectRectArea(builder) {
    let ltc_1, ltc_2;
    if (builder.isAvailable("float32Filterable")) {
      ltc_1 = texture(_ltcLib.LTC_FLOAT_1);
      ltc_2 = texture(_ltcLib.LTC_FLOAT_2);
    } else {
      ltc_1 = texture(_ltcLib.LTC_HALF_1);
      ltc_2 = texture(_ltcLib.LTC_HALF_2);
    }
    const { colorNode, light } = this;
    const lightPosition2 = lightViewPosition(light);
    const halfWidth = cameraViewMatrix.mul(vec4(this.halfWidth, 0)).xyz;
    const halfHeight = cameraViewMatrix.mul(vec4(this.halfHeight, 0)).xyz;
    return {
      lightColor: colorNode,
      lightPosition: lightPosition2,
      halfWidth,
      halfHeight,
      ltc_1,
      ltc_2
    };
  }
  /**
   * Used to configure the internal BRDF approximation texture data.
   *
   * @param {RectAreaLightTexturesLib} ltc - The BRDF approximation texture data.
   */
  static setLTC(ltc) {
    _ltcLib = ltc;
  }
};
var NodeFunction = class {
  /**
   * Constructs a new node function.
   *
   * @param {string} type - The node type. This type is the return type of the node function.
   * @param {Array<NodeFunctionInput>} inputs - The function's inputs.
   * @param {string} [name=''] - The function's name.
   * @param {string} [precision=''] - The precision qualifier.
   */
  constructor(type, inputs, name = "", precision = "") {
    this.type = type;
    this.inputs = inputs;
    this.name = name;
    this.precision = precision;
  }
  /**
   * This method returns the native code of the node function.
   *
   * @abstract
   * @param {string} name - The function's name.
   * @return {string} A shader code.
   */
  getCode() {
    warn("Abstract function.");
  }
};
NodeFunction.isNodeFunction = true;
var _shadowSide = { [FrontSide]: BackSide, [BackSide]: FrontSide, [DoubleSide]: DoubleSide };
var glslPolyfills = {
  textureGather: new CodeNode(
    /* glsl */
    `
vec4 tsl_textureGather( const int comp, sampler2D map, vec2 coord, ivec2 offset, bool flipY ) {
	if ( flipY ) offset.y = - offset.y;
	vec2 size = vec2( textureSize( map, 0 ) );
	vec2 st = floor( coord * size + vec2( offset ) - 0.5 );
	vec4 ij = vec4( st + 0.5, st + 1.5 ) / size.xyxy;
	vec4 ret = vec4(
		textureLod( map, ij.xw, 0.0 )[ comp ],
		textureLod( map, ij.zw, 0.0 )[ comp ],
		textureLod( map, ij.zy, 0.0 )[ comp ],
		textureLod( map, ij.xy, 0.0 )[ comp ]
	);
	return flipY ? ret.wzyx : ret;
}
`
  ),
  textureGatherArray: new CodeNode(
    /* glsl */
    `
vec4 tsl_textureGather_array( const int comp, sampler2DArray map, vec3 coord, ivec2 offset, bool flipY ) {
	if ( flipY ) offset.y = - offset.y;
	vec2 size = vec2( textureSize( map, 0 ).xy );
	vec2 st = floor( coord.xy * size + vec2( offset ) - 0.5 );
	vec4 ij = vec4( st + 0.5, st + 1.5 ) / size.xyxy;
	vec4 ret = vec4(
		textureLod( map, vec3( ij.xw, coord.z ), 0.0 )[ comp ],
		textureLod( map, vec3( ij.zw, coord.z ), 0.0 )[ comp ],
		textureLod( map, vec3( ij.zy, coord.z ), 0.0 )[ comp ],
		textureLod( map, vec3( ij.xy, coord.z ), 0.0 )[ comp ]
	);
	return flipY ? ret.wzyx : ret;
}
`
  ),
  textureGatherCompare: new CodeNode(
    /* glsl */
    `
vec4 tsl_textureGatherCompare( sampler2DShadow map, vec2 coord, ivec2 offset, float ref, bool flipY ) {
	if ( flipY ) offset.y = - offset.y;
	vec2 size = vec2( textureSize( map, 0 ) );
	vec2 st = floor( coord * size + vec2( offset ) - 0.5 );
	vec4 ij = vec4( st + 0.5, st + 1.5 ) / size.xyxy;
	vec4 ret = vec4(
		textureLod( map, vec3( ij.xw, ref ), 0.0 ),
		textureLod( map, vec3( ij.zw, ref ), 0.0 ),
		textureLod( map, vec3( ij.zy, ref ), 0.0 ),
		textureLod( map, vec3( ij.xy, ref ), 0.0 )
	);
	return flipY ? ret.wzyx : ret;
}
`
  ),
  textureGatherCompareArray: new CodeNode(
    /* glsl */
    `
vec4 tsl_textureGatherCompare_array( sampler2DArrayShadow map, vec3 coord, ivec2 offset, float ref, bool flipY ) {
	if ( flipY ) offset.y = - offset.y;
	vec2 size = vec2( textureSize( map, 0 ).xy );
	vec2 st = floor( coord.xy * size + vec2( offset ) - 0.5 );
	vec4 ij = vec4( st + 0.5, st + 1.5 ) / size.xyxy;
	vec4 ret = vec4(
		texture( map, vec4( ij.xw, coord.z, ref ) ),
		texture( map, vec4( ij.zw, coord.z, ref ) ),
		texture( map, vec4( ij.zy, coord.z, ref ) ),
		texture( map, vec4( ij.xy, coord.z, ref ) )
	);
	return flipY ? ret.wzyx : ret;
}
`
  ),
  floatpack_snorm_4x8: new CodeNode(
    /* glsl */
    "uint tsl_packSnorm4x8( vec4 v ) { uvec4 u = uvec4( ivec4( round( clamp( v, -1.0, 1.0 ) * 127.0 ) ) & 0xff ); return u.x | u.y << 8 | u.z << 16 | u.w << 24; }"
  ),
  floatpack_unorm_4x8: new CodeNode(
    /* glsl */
    "uint tsl_packUnorm4x8( vec4 v ) { uvec4 u = uvec4( round( clamp( v, 0.0, 1.0 ) * 255.0 ) ); return u.x | u.y << 8 | u.z << 16 | u.w << 24; }"
  ),
  floatunpack_snorm_4x8: new CodeNode(
    /* glsl */
    "vec4 tsl_unpackSnorm4x8( uint x ) { return max( vec4( ivec4( x << 24, x << 16, x << 8, x ) >> 24 ) / 127.0, -1.0 ); }"
  ),
  floatunpack_unorm_4x8: new CodeNode(
    /* glsl */
    "vec4 tsl_unpackUnorm4x8( uint x ) { return vec4( uvec4( x, x >> 8, x >> 16, x >> 24 ) & 0xffu ) / 255.0; }"
  )
};
var GPUShaderStage = typeof self !== "undefined" && self.GPUShaderStage ? self.GPUShaderStage : { VERTEX: 1, FRAGMENT: 2, COMPUTE: 4 };
var GPUBindGroupDescriptor = class {
  constructor() {
    this.label = "";
    this.layout = null;
    this.entries = [];
  }
  /**
   * Resets the descriptor to its default state. The internal `entries` array
   * is emptied without releasing its backing storage.
   */
  reset() {
    this.label = "";
    this.layout = null;
    this.entries.length = 0;
  }
};
var GPUBufferDescriptor = class {
  constructor() {
    this.label = "";
    this.size = 0;
    this.usage = 0;
    this.mappedAtCreation = false;
  }
  /**
   * Resets the descriptor to its default state.
   */
  reset() {
    this.label = "";
    this.size = 0;
    this.usage = 0;
    this.mappedAtCreation = false;
  }
};
var GPUCommandEncoderDescriptor = class {
  constructor() {
    this.label = "";
  }
  /**
   * Resets the descriptor to its default state.
   */
  reset() {
    this.label = "";
  }
};
var GPURenderBundleEncoderDescriptor = class {
  constructor() {
    this.label = "";
    this.colorFormats = null;
    this.depthStencilFormat = void 0;
    this.sampleCount = 1;
    this.depthReadOnly = false;
    this.stencilReadOnly = false;
  }
  /**
   * Resets the descriptor to its default state.
   */
  reset() {
    this.label = "";
    this.colorFormats = null;
    this.depthStencilFormat = void 0;
    this.sampleCount = 1;
    this.depthReadOnly = false;
    this.stencilReadOnly = false;
  }
};
var GPURenderPassColorAttachment = class {
  constructor() {
    this.view = null;
    this.depthSlice = void 0;
    this.resolveTarget = void 0;
    this.clearValue = void 0;
    this.loadOp = void 0;
    this.storeOp = void 0;
  }
  /**
   * Resets the descriptor to its default state.
   */
  reset() {
    this.view = null;
    this.depthSlice = void 0;
    this.resolveTarget = void 0;
    this.clearValue = void 0;
    this.loadOp = void 0;
    this.storeOp = void 0;
  }
};
var GPURenderPassDescriptor = class {
  constructor() {
    this.label = "";
    this.colorAttachments = [];
    this.depthStencilAttachment = void 0;
    this.occlusionQuerySet = void 0;
    this.timestampWrites = void 0;
    this.maxDrawCount = 5e7;
  }
  /**
   * Resets the descriptor to its default state. The internal `colorAttachments`
   * array is emptied without releasing its backing storage.
   */
  reset() {
    this.label = "";
    this.colorAttachments.length = 0;
    this.depthStencilAttachment = void 0;
    this.occlusionQuerySet = void 0;
    this.timestampWrites = void 0;
    this.maxDrawCount = 5e7;
  }
};
var GPURenderPipelineDescriptor = class {
  constructor() {
    this.label = "";
    this.layout = null;
    this.vertex = null;
    this.primitive = {};
    this.depthStencil = void 0;
    this.multisample = new GPUMultisampleState();
    this.fragment = null;
  }
  /**
   * Resets the descriptor to its default state.
   */
  reset() {
    this.label = "";
    this.layout = null;
    this.vertex = null;
    this.primitive = {};
    this.depthStencil = void 0;
    this.multisample.reset();
    this.fragment = null;
  }
};
var GPUMultisampleState = class {
  constructor() {
    this.count = 1;
    this.mask = 4294967295;
    this.alphaToCoverageEnabled = false;
  }
  /**
   * Resets the state to its default values.
   */
  reset() {
    this.count = 1;
    this.mask = 4294967295;
    this.alphaToCoverageEnabled = false;
  }
};
var GPUShaderModuleDescriptor = class {
  constructor() {
    this.label = "";
    this.code = "";
    this.compilationHints = [];
  }
  /**
   * Resets the descriptor to its default state.
   */
  reset() {
    this.label = "";
    this.code = "";
    this.compilationHints.length = 0;
  }
};
var GPUTextureDescriptor = class {
  constructor() {
    this.label = "";
    this.size = { width: 0, height: 1, depthOrArrayLayers: 1 };
    this.mipLevelCount = 1;
    this.sampleCount = 1;
    this.dimension = "2d";
    this.format = void 0;
    this.usage = void 0;
    this.viewFormats = [];
    this.textureBindingViewDimension = void 0;
  }
  /**
   * Resets the descriptor to its default state.
   */
  reset() {
    this.label = "";
    this.size.width = 0;
    this.size.height = 1;
    this.size.depthOrArrayLayers = 1;
    this.mipLevelCount = 1;
    this.sampleCount = 1;
    this.dimension = "2d";
    this.format = void 0;
    this.usage = void 0;
    this.viewFormats.length = 0;
    this.textureBindingViewDimension = void 0;
  }
};
var GPUTextureViewDescriptor = class {
  constructor() {
    this.label = "";
    this.format = void 0;
    this.dimension = void 0;
    this.usage = 0;
    this.aspect = "all";
    this.baseMipLevel = 0;
    this.mipLevelCount = void 0;
    this.baseArrayLayer = 0;
    this.arrayLayerCount = void 0;
    this.swizzle = "rgba";
  }
  /**
   * Resets the descriptor to its default state.
   */
  reset() {
    this.label = "";
    this.format = void 0;
    this.dimension = void 0;
    this.usage = 0;
    this.aspect = "all";
    this.baseMipLevel = 0;
    this.mipLevelCount = void 0;
    this.baseArrayLayer = 0;
    this.arrayLayerCount = void 0;
    this.swizzle = "rgba";
  }
};
var _bindGroupDescriptor$1 = new GPUBindGroupDescriptor();
var _bufferDescriptor$5 = new GPUBufferDescriptor();
var _commandEncoderDescriptor$4 = new GPUCommandEncoderDescriptor();
var _renderBundleEncoderDescriptor$1 = new GPURenderBundleEncoderDescriptor();
var _renderPassDescriptor = new GPURenderPassDescriptor();
var _renderPipelineDescriptor$1 = new GPURenderPipelineDescriptor();
var _colorAttachment = new GPURenderPassColorAttachment();
var _shaderModuleDescriptor$1 = new GPUShaderModuleDescriptor();
var _textureDescriptor$2 = new GPUTextureDescriptor();
var _viewDescriptor$2 = new GPUTextureViewDescriptor();
var GPUSamplerDescriptor = class {
  constructor() {
    this.label = "";
    this.addressModeU = "clamp-to-edge";
    this.addressModeV = "clamp-to-edge";
    this.addressModeW = "clamp-to-edge";
    this.magFilter = "nearest";
    this.minFilter = "nearest";
    this.mipmapFilter = "nearest";
    this.lodMinClamp = 0;
    this.lodMaxClamp = 32;
    this.compare = void 0;
    this.maxAnisotropy = 1;
  }
  /**
   * Resets the descriptor to its default state.
   */
  reset() {
    this.label = "";
    this.addressModeU = "clamp-to-edge";
    this.addressModeV = "clamp-to-edge";
    this.addressModeW = "clamp-to-edge";
    this.magFilter = "nearest";
    this.minFilter = "nearest";
    this.mipmapFilter = "nearest";
    this.lodMinClamp = 0;
    this.lodMaxClamp = 32;
    this.compare = void 0;
    this.maxAnisotropy = 1;
  }
};
var GPUTexelCopyTextureInfo = class {
  constructor() {
    this.texture = null;
    this.mipLevel = 0;
    this.origin = { x: 0, y: 0, z: 0 };
    this.aspect = "all";
  }
  /**
   * Resets the descriptor to its default state.
   */
  reset() {
    this.texture = null;
    this.mipLevel = 0;
    this.origin.x = 0;
    this.origin.y = 0;
    this.origin.z = 0;
    this.aspect = "all";
  }
};
var GPUTexelCopyBufferInfo = class {
  constructor() {
    this.buffer = null;
    this.offset = 0;
    this.bytesPerRow = void 0;
    this.rowsPerImage = void 0;
  }
  /**
   * Resets the descriptor to its default state.
   */
  reset() {
    this.buffer = null;
    this.offset = 0;
    this.bytesPerRow = void 0;
    this.rowsPerImage = void 0;
  }
};
var GPUTexelCopyBufferLayout = class {
  constructor() {
    this.offset = 0;
    this.bytesPerRow = void 0;
    this.rowsPerImage = void 0;
  }
  /**
   * Resets the descriptor to its default state.
   */
  reset() {
    this.offset = 0;
    this.bytesPerRow = void 0;
    this.rowsPerImage = void 0;
  }
};
var GPUCopyExternalImageSourceInfo = class {
  constructor() {
    this.source = null;
    this.origin = { x: 0, y: 0 };
    this.flipY = false;
  }
  /**
   * Resets the descriptor to its default state.
   */
  reset() {
    this.source = null;
    this.origin.x = 0;
    this.origin.y = 0;
    this.flipY = false;
  }
};
var GPUCopyExternalImageDestInfo = class extends GPUTexelCopyTextureInfo {
  constructor() {
    super();
    this.colorSpace = "srgb";
    this.premultipliedAlpha = false;
  }
  /**
   * Resets the descriptor to its default state.
   */
  reset() {
    super.reset();
    this.colorSpace = "srgb";
    this.premultipliedAlpha = false;
  }
};
var GPUExtent3D = class {
  constructor() {
    this.width = 0;
    this.height = 1;
    this.depthOrArrayLayers = 1;
  }
  /**
   * Resets the descriptor to its default state.
   */
  reset() {
    this.width = 0;
    this.height = 1;
    this.depthOrArrayLayers = 1;
  }
};
var _bufferDescriptor$4 = new GPUBufferDescriptor();
var _commandEncoderDescriptor$3 = new GPUCommandEncoderDescriptor();
var _samplerDescriptor = new GPUSamplerDescriptor();
var _texelCopyTextureInfo = new GPUTexelCopyTextureInfo();
var _texelCopyBufferInfo = new GPUTexelCopyBufferInfo();
var _texelCopyBufferLayout = new GPUTexelCopyBufferLayout();
var _copyExternalImageSourceInfo = new GPUCopyExternalImageSourceInfo();
var _copyExternalImageDestInfo = new GPUCopyExternalImageDestInfo();
var _textureDescriptor$1 = new GPUTextureDescriptor();
var _extent3D$1 = new GPUExtent3D();
var _compareToWebGPU = {
  [NeverCompare]: "never",
  [LessCompare]: "less",
  [EqualCompare]: "equal",
  [LessEqualCompare]: "less-equal",
  [GreaterCompare]: "greater",
  [GreaterEqualCompare]: "greater-equal",
  [AlwaysCompare]: "always",
  [NotEqualCompare]: "not-equal"
};
var accessNames = {
  [NodeAccess.READ_ONLY]: "read",
  [NodeAccess.WRITE_ONLY]: "write",
  [NodeAccess.READ_WRITE]: "read_write"
};
var wrapNames = {
  [RepeatWrapping]: "repeat",
  [ClampToEdgeWrapping]: "clamp",
  [MirroredRepeatWrapping]: "mirror"
};
var gpuShaderStageLib = {
  "vertex": GPUShaderStage.VERTEX,
  "fragment": GPUShaderStage.FRAGMENT,
  "compute": GPUShaderStage.COMPUTE
};
var wgslPolyfill = {
  tsl_xor: new CodeNode("fn tsl_xor( a : bool, b : bool ) -> bool { return ( a || b ) && !( a && b ); }"),
  mod_float: new CodeNode("fn tsl_mod_float( x : f32, y : f32 ) -> f32 { return x - y * floor( x / y ); }"),
  mod_vec2: new CodeNode("fn tsl_mod_vec2( x : vec2f, y : vec2f ) -> vec2f { return x - y * floor( x / y ); }"),
  mod_vec3: new CodeNode("fn tsl_mod_vec3( x : vec3f, y : vec3f ) -> vec3f { return x - y * floor( x / y ); }"),
  mod_vec4: new CodeNode("fn tsl_mod_vec4( x : vec4f, y : vec4f ) -> vec4f { return x - y * floor( x / y ); }"),
  equals_bool: new CodeNode("fn tsl_equals_bool( a : bool, b : bool ) -> bool { return a == b; }"),
  equals_bvec2: new CodeNode("fn tsl_equals_bvec2( a : vec2f, b : vec2f ) -> vec2<bool> { return vec2<bool>( a.x == b.x, a.y == b.y ); }"),
  equals_bvec3: new CodeNode("fn tsl_equals_bvec3( a : vec3f, b : vec3f ) -> vec3<bool> { return vec3<bool>( a.x == b.x, a.y == b.y, a.z == b.z ); }"),
  equals_bvec4: new CodeNode("fn tsl_equals_bvec4( a : vec4f, b : vec4f ) -> vec4<bool> { return vec4<bool>( a.x == b.x, a.y == b.y, a.z == b.z, a.w == b.w ); }"),
  repeatWrapping_float: new CodeNode("fn tsl_repeatWrapping_float( coord: f32 ) -> f32 { return fract( coord ); }"),
  mirrorWrapping_float: new CodeNode("fn tsl_mirrorWrapping_float( coord: f32 ) -> f32 { let mirrored = fract( coord * 0.5 ) * 2.0; return 1.0 - abs( 1.0 - mirrored ); }"),
  clampWrapping_float: new CodeNode("fn tsl_clampWrapping_float( coord: f32 ) -> f32 { return clamp( coord, 0.0, 1.0 ); }"),
  inverse_mat2: new CodeNode(
    /* wgsl */
    `
fn tsl_inverse_mat2( m : mat2x2<f32> ) -> mat2x2<f32> {

	let det = m[ 0 ][ 0 ] * m[ 1 ][ 1 ] - m[ 0 ][ 1 ] * m[ 1 ][ 0 ];

	return mat2x2<f32>(
		m[ 1 ][ 1 ], - m[ 0 ][ 1 ],
		- m[ 1 ][ 0 ], m[ 0 ][ 0 ]
	) * ( 1.0 / det );

}
`
  ),
  inverse_mat3: new CodeNode(
    /* wgsl */
    `
fn tsl_inverse_mat3( m : mat3x3<f32> ) -> mat3x3<f32> {

	let a00 = m[ 0 ][ 0 ]; let a01 = m[ 0 ][ 1 ]; let a02 = m[ 0 ][ 2 ];
	let a10 = m[ 1 ][ 0 ]; let a11 = m[ 1 ][ 1 ]; let a12 = m[ 1 ][ 2 ];
	let a20 = m[ 2 ][ 0 ]; let a21 = m[ 2 ][ 1 ]; let a22 = m[ 2 ][ 2 ];

	let b01 = a22 * a11 - a12 * a21;
	let b11 = - a22 * a10 + a12 * a20;
	let b21 = a21 * a10 - a11 * a20;

	let det = a00 * b01 + a01 * b11 + a02 * b21;

	return mat3x3<f32>(
		b01, ( - a22 * a01 + a02 * a21 ), ( a12 * a01 - a02 * a11 ),
		b11, ( a22 * a00 - a02 * a20 ), ( - a12 * a00 + a02 * a10 ),
		b21, ( - a21 * a00 + a01 * a20 ), ( a11 * a00 - a01 * a10 )
	) * ( 1.0 / det );

}
`
  ),
  inverse_mat4: new CodeNode(
    /* wgsl */
    `
fn tsl_inverse_mat4( m : mat4x4<f32> ) -> mat4x4<f32> {

	let a00 = m[ 0 ][ 0 ]; let a01 = m[ 0 ][ 1 ]; let a02 = m[ 0 ][ 2 ]; let a03 = m[ 0 ][ 3 ];
	let a10 = m[ 1 ][ 0 ]; let a11 = m[ 1 ][ 1 ]; let a12 = m[ 1 ][ 2 ]; let a13 = m[ 1 ][ 3 ];
	let a20 = m[ 2 ][ 0 ]; let a21 = m[ 2 ][ 1 ]; let a22 = m[ 2 ][ 2 ]; let a23 = m[ 2 ][ 3 ];
	let a30 = m[ 3 ][ 0 ]; let a31 = m[ 3 ][ 1 ]; let a32 = m[ 3 ][ 2 ]; let a33 = m[ 3 ][ 3 ];

	let b00 = a00 * a11 - a01 * a10;
	let b01 = a00 * a12 - a02 * a10;
	let b02 = a00 * a13 - a03 * a10;
	let b03 = a01 * a12 - a02 * a11;
	let b04 = a01 * a13 - a03 * a11;
	let b05 = a02 * a13 - a03 * a12;
	let b06 = a20 * a31 - a21 * a30;
	let b07 = a20 * a32 - a22 * a30;
	let b08 = a20 * a33 - a23 * a30;
	let b09 = a21 * a32 - a22 * a31;
	let b10 = a21 * a33 - a23 * a31;
	let b11 = a22 * a33 - a23 * a32;

	let det = b00 * b11 - b01 * b10 + b02 * b09 + b03 * b08 - b04 * b07 + b05 * b06;

	return mat4x4<f32>(
		a11 * b11 - a12 * b10 + a13 * b09,
		a02 * b10 - a01 * b11 - a03 * b09,
		a31 * b05 - a32 * b04 + a33 * b03,
		a22 * b04 - a21 * b05 - a23 * b03,
		a12 * b08 - a10 * b11 - a13 * b07,
		a00 * b11 - a02 * b08 + a03 * b07,
		a32 * b02 - a30 * b05 - a33 * b01,
		a20 * b05 - a22 * b02 + a23 * b01,
		a10 * b10 - a11 * b08 + a13 * b06,
		a01 * b08 - a00 * b10 - a03 * b06,
		a30 * b04 - a31 * b02 + a33 * b00,
		a21 * b02 - a20 * b04 - a23 * b00,
		a11 * b07 - a10 * b09 - a12 * b06,
		a00 * b09 - a01 * b07 + a02 * b06,
		a31 * b01 - a30 * b03 - a32 * b00,
		a20 * b03 - a21 * b01 + a22 * b00
	) * ( 1.0 / det );

}
`
  ),
  biquadraticTexture: new CodeNode(
    /* wgsl */
    `
fn tsl_biquadraticTexture( map : texture_2d<f32>, coord : vec2f, iRes : vec2u, level : u32 ) -> vec4f {

	let res = vec2f( iRes );

	let uvScaled = coord * res;
	let uvWrapping = ( ( uvScaled % res ) + res ) % res;

	// https://www.shadertoy.com/view/WtyXRy

	let uv = uvWrapping - 0.5;
	let iuv = floor( uv );
	let f = fract( uv );

	let rg1 = textureLoad( map, vec2u( iuv + vec2( 0.5, 0.5 ) ) % iRes, level );
	let rg2 = textureLoad( map, vec2u( iuv + vec2( 1.5, 0.5 ) ) % iRes, level );
	let rg3 = textureLoad( map, vec2u( iuv + vec2( 0.5, 1.5 ) ) % iRes, level );
	let rg4 = textureLoad( map, vec2u( iuv + vec2( 1.5, 1.5 ) ) % iRes, level );

	return mix( mix( rg1, rg2, f.x ), mix( rg3, rg4, f.x ), f.y );

}
`
  ),
  biquadraticTextureArray: new CodeNode(
    /* wgsl */
    `
fn tsl_biquadraticTexture_array( map : texture_2d_array<f32>, coord : vec2f, iRes : vec2u, layer : u32, level : u32 ) -> vec4f {

	let res = vec2f( iRes );

	let uvScaled = coord * res;
	let uvWrapping = ( ( uvScaled % res ) + res ) % res;

	// https://www.shadertoy.com/view/WtyXRy

	let uv = uvWrapping - 0.5;
	let iuv = floor( uv );
	let f = fract( uv );

	let rg1 = textureLoad( map, vec2u( iuv + vec2( 0.5, 0.5 ) ) % iRes, layer, level );
	let rg2 = textureLoad( map, vec2u( iuv + vec2( 1.5, 0.5 ) ) % iRes, layer, level );
	let rg3 = textureLoad( map, vec2u( iuv + vec2( 0.5, 1.5 ) ) % iRes, layer, level );
	let rg4 = textureLoad( map, vec2u( iuv + vec2( 1.5, 1.5 ) ) % iRes, layer, level );

	return mix( mix( rg1, rg2, f.x ), mix( rg3, rg4, f.x ), f.y );

}
`
  )
};
var diagnostics = "";
if ((typeof navigator !== "undefined" && /Firefox|Deno/g.test(navigator.userAgent)) !== true) {
  diagnostics += "diagnostic( off, derivative_uniformity );\n";
}
var _bufferDescriptor$3 = new GPUBufferDescriptor();
var _commandEncoderDescriptor$2 = new GPUCommandEncoderDescriptor();
var typedArraysToVertexFormatPrefix = /* @__PURE__ */ new Map([
  [Int8Array, ["sint8", "snorm8"]],
  [Uint8Array, ["uint8", "unorm8"]],
  [Int16Array, ["sint16", "snorm16"]],
  [Uint16Array, ["uint16", "unorm16"]],
  [Int32Array, ["sint32"]],
  [Uint32Array, ["uint32"]],
  [Float32Array, ["float32"]]
]);
if (typeof Float16Array !== "undefined") {
  typedArraysToVertexFormatPrefix.set(Float16Array, ["float16"]);
}
var _tail = new Uint8Array(4);
var _bindGroupDescriptor = new GPUBindGroupDescriptor();
var _bufferDescriptor$2 = new GPUBufferDescriptor();
var _viewDescriptor$1 = new GPUTextureViewDescriptor();
var GPUComputePipelineDescriptor = class {
  constructor() {
    this.label = "";
    this.layout = null;
    this.compute = null;
  }
  /**
   * Resets the descriptor to its default state.
   */
  reset() {
    this.label = "";
    this.layout = null;
    this.compute = null;
  }
};
var GPUPipelineLayoutDescriptor = class {
  constructor() {
    this.label = "";
    this.bindGroupLayouts = null;
  }
  /**
   * Resets the descriptor to its default state.
   */
  reset() {
    this.label = "";
    this.bindGroupLayouts = null;
  }
};
var _computePipelineDescriptor = new GPUComputePipelineDescriptor();
var _pipelineLayoutDescriptor = new GPUPipelineLayoutDescriptor();
var _renderBundleEncoderDescriptor = new GPURenderBundleEncoderDescriptor();
var _renderPipelineDescriptor = new GPURenderPipelineDescriptor();
var GPUQuerySetDescriptor = class {
  constructor() {
    this.label = "";
    this.type = void 0;
    this.count = 0;
  }
  /**
   * Resets the descriptor to its default state.
   */
  reset() {
    this.label = "";
    this.type = void 0;
    this.count = 0;
  }
};
var _bufferDescriptor$1 = new GPUBufferDescriptor();
var _commandEncoderDescriptor$1 = new GPUCommandEncoderDescriptor();
var _querySetDescriptor$1 = new GPUQuerySetDescriptor();
var GPUComputePassDescriptor = class {
  constructor() {
    this.label = "";
    this.timestampWrites = void 0;
  }
  /**
   * Resets the descriptor to its default state.
   */
  reset() {
    this.label = "";
    this.timestampWrites = void 0;
  }
};
var _bufferDescriptor = new GPUBufferDescriptor();
var _commandEncoderDescriptor = new GPUCommandEncoderDescriptor();
var _computePassDescriptor = new GPUComputePassDescriptor();
var _querySetDescriptor = new GPUQuerySetDescriptor();
var _shaderModuleDescriptor = new GPUShaderModuleDescriptor();
var _texelCopyTextureInfoSrc = new GPUTexelCopyTextureInfo();
var _texelCopyTextureInfoDst = new GPUTexelCopyTextureInfo();
var _textureDescriptor = new GPUTextureDescriptor();
var _viewDescriptor = new GPUTextureViewDescriptor();
var _extent3D = new GPUExtent3D();
var IESSpotLight = class extends SpotLight {
  /**
   * Constructs a new IES spot light.
   *
   * @param {(number|Color|string)} [color=0xffffff] - The light's color.
   * @param {number} [intensity=1] - The light's strength/intensity measured in candela (cd).
   * @param {number} [distance=0] - Maximum range of the light. `0` means no limit.
   * @param {number} [angle=Math.PI/3] - Maximum angle of light dispersion from its direction whose upper bound is `Math.PI/2`.
   * @param {number} [penumbra=0] - Percent of the spotlight cone that is attenuated due to penumbra. Value range is `[0,1]`.
   * @param {number} [decay=2] - The exponent of the light's distance falloff.
   */
  constructor(color, intensity, distance, angle, penumbra, decay) {
    super(color, intensity, distance, angle, penumbra, decay);
    this.iesMap = null;
  }
  copy(source, recursive) {
    super.copy(source, recursive);
    this.iesMap = source.iesMap;
    return this;
  }
};
var ProjectorLight = class extends SpotLight {
  /**
   * Constructs a new projector light.
   *
   * @param {(number|Color|string)} [color=0xffffff] - The light's color.
   * @param {number} [intensity=1] - The light's strength/intensity measured in candela (cd).
   * @param {number} [distance=0] - Maximum range of the light. `0` means no limit.
   * @param {number} [angle=Math.PI/3] - Maximum angle of light dispersion from its direction whose upper bound is `Math.PI/2`.
   * @param {number} [penumbra=0] - Percent of the spotlight cone that is attenuated due to penumbra. Value range is `[0,1]`.
   * @param {number} [decay=2] - The exponent of the light's distance falloff.
   */
  constructor(color, intensity, distance, angle, penumbra, decay) {
    super(color, intensity, distance, angle, penumbra, decay);
    this.aspect = null;
  }
  copy(source, recursive) {
    super.copy(source, recursive);
    this.aspect = source.aspect;
    return this;
  }
};
PointLight.registerNode(PointLightNode);
DirectionalLight.registerNode(DirectionalLightNode);
RectAreaLight.registerNode(RectAreaLightNode);
SpotLight.registerNode(SpotLightNode);
AmbientLight.registerNode(AmbientLightNode);
HemisphereLight.registerNode(HemisphereLightNode);
IESSpotLight.registerNode(IESSpotLightNode);
ProjectorLight.registerNode(ProjectorLightNode);
PointLight.registerNode(PointLightNode);
DirectionalLight.registerNode(DirectionalLightNode);
RectAreaLight.registerNode(RectAreaLightNode);
SpotLight.registerNode(SpotLightNode);
AmbientLight.registerNode(AmbientLightNode);
HemisphereLight.registerNode(HemisphereLightNode);
IESSpotLight.registerNode(IESSpotLightNode);
ProjectorLight.registerNode(ProjectorLightNode);

// ../../node_modules/three/examples/jsm/utils/WorkerPool.js
var WorkerPool = class {
  /**
   * Constructs a new Worker pool.
   *
   * @param {number} [pool=4] - The size of the pool.
   */
  constructor(pool = 4) {
    this.pool = pool;
    this.queue = [];
    this.workers = [];
    this.workersResolve = [];
    this.workerStatus = 0;
    this.workerCreator = null;
  }
  _initWorker(workerId) {
    if (!this.workers[workerId]) {
      const worker = this.workerCreator();
      worker.addEventListener("message", this._onMessage.bind(this, workerId));
      this.workers[workerId] = worker;
    }
  }
  _getIdleWorker() {
    for (let i = 0; i < this.pool; i++)
      if (!(this.workerStatus & 1 << i)) return i;
    return -1;
  }
  _onMessage(workerId, msg) {
    const resolve = this.workersResolve[workerId];
    resolve && resolve(msg);
    if (this.queue.length) {
      const { resolve: resolve2, msg: msg2, transfer } = this.queue.shift();
      this.workersResolve[workerId] = resolve2;
      this.workers[workerId].postMessage(msg2, transfer);
    } else {
      this.workerStatus ^= 1 << workerId;
    }
  }
  /**
   * Sets a function that is responsible for creating Workers.
   *
   * @param {Function} workerCreator - The worker creator function.
   */
  setWorkerCreator(workerCreator) {
    this.workerCreator = workerCreator;
  }
  /**
   * Sets the Worker limit
   *
   * @param {number} pool - The size of the pool.
   */
  setWorkerLimit(pool) {
    this.pool = pool;
  }
  /**
   * Post a message to an idle Worker. If no Worker is available,
   * the message is pushed into a message queue for later processing.
   *
   * @param {Object} msg - The message.
   * @param {Array<ArrayBuffer>} transfer - An array with array buffers for data transfer.
   * @return {Promise} A Promise that resolves when the message has been processed.
   */
  postMessage(msg, transfer) {
    return new Promise((resolve) => {
      const workerId = this._getIdleWorker();
      if (workerId !== -1) {
        this._initWorker(workerId);
        this.workerStatus |= 1 << workerId;
        this.workersResolve[workerId] = resolve;
        this.workers[workerId].postMessage(msg, transfer);
      } else {
        this.queue.push({ resolve, msg, transfer });
      }
    });
  }
  /**
   * Terminates all Workers of this pool. Call this  method whenever this
   * Worker pool is no longer used in your app.
   */
  dispose() {
    this.workers.forEach((worker) => worker.terminate());
    this.workersResolve.length = 0;
    this.workers.length = 0;
    this.queue.length = 0;
    this.workerStatus = 0;
  }
};

// ../../node_modules/three/examples/jsm/libs/ktx-parse.module.js
var t = 0;
var n = 2;
var u = 1;
var y = 2;
var S = 0;
var E = 1;
var X = 10;
var it = 0;
var ht = 9;
var gt = 15;
var xt = 16;
var dt = 22;
var Ft = 37;
var Et = 43;
var te = 76;
var ae = 83;
var Ue = 91;
var ue = 97;
var ye = 100;
var de = 103;
var Ae = 109;
var We = 122;
var He = 123;
var qe = 131;
var Je = 132;
var Qe = 133;
var Ze = 134;
var en = 137;
var nn = 138;
var sn = 139;
var an = 140;
var rn = 141;
var on = 142;
var cn = 145;
var Un = 146;
var pn = 148;
var xn = 152;
var yn = 153;
var bn = 154;
var mn = 155;
var dn = 156;
var Dn = 157;
var wn = 158;
var Vn = 165;
var Cn = 166;
var ri = 1000054e3;
var oi = 1000054001;
var ci = 1000054004;
var Ui = 1000054005;
var _i = 1000066e3;
var yi = 1000066004;
var Ci = class {
  constructor(t2, e, n2, i) {
    this._dataView = void 0, this._littleEndian = void 0, this._offset = void 0, this._dataView = new DataView(t2.buffer, t2.byteOffset + e, n2), this._littleEndian = i, this._offset = 0;
  }
  _nextUint8() {
    const t2 = this._dataView.getUint8(this._offset);
    return this._offset += 1, t2;
  }
  _nextUint16() {
    const t2 = this._dataView.getUint16(this._offset, this._littleEndian);
    return this._offset += 2, t2;
  }
  _nextUint32() {
    const t2 = this._dataView.getUint32(this._offset, this._littleEndian);
    return this._offset += 4, t2;
  }
  _nextUint64() {
    const t2 = this._dataView.getUint32(this._offset, this._littleEndian) + 2 ** 32 * this._dataView.getUint32(this._offset + 4, this._littleEndian);
    return this._offset += 8, t2;
  }
  _nextInt32() {
    const t2 = this._dataView.getInt32(this._offset, this._littleEndian);
    return this._offset += 4, t2;
  }
  _nextUint8Array(t2) {
    const e = new Uint8Array(this._dataView.buffer, this._dataView.byteOffset + this._offset, t2);
    return this._offset += t2, e;
  }
  _skip(t2) {
    return this._offset += t2, this;
  }
  _scan(t2, e = 0) {
    const n2 = this._offset;
    let i = 0;
    for (; this._dataView.getUint8(this._offset) !== e && i < t2; ) i++, this._offset++;
    return i < t2 && this._offset++, new Uint8Array(this._dataView.buffer, this._dataView.byteOffset + n2, i);
  }
};
var Fi = new Uint8Array([0]);
var Oi = [171, 75, 84, 88, 32, 50, 48, 187, 13, 10, 26, 10];
function Si(t2) {
  return new TextDecoder().decode(t2);
}
function Mi(t2) {
  const e = new Uint8Array(t2.buffer, t2.byteOffset, Oi.length);
  if (e[0] !== Oi[0] || e[1] !== Oi[1] || e[2] !== Oi[2] || e[3] !== Oi[3] || e[4] !== Oi[4] || e[5] !== Oi[5] || e[6] !== Oi[6] || e[7] !== Oi[7] || e[8] !== Oi[8] || e[9] !== Oi[9] || e[10] !== Oi[10] || e[11] !== Oi[11]) throw new Error("Missing KTX 2.0 identifier.");
  const n2 = { vkFormat: 0, typeSize: 1, pixelWidth: 0, pixelHeight: 0, pixelDepth: 0, layerCount: 0, faceCount: 1, levelCount: 0, supercompressionScheme: 0, levels: [], dataFormatDescriptor: [{ vendorId: 0, descriptorType: 0, versionNumber: 2, colorModel: 0, colorPrimaries: 1, transferFunction: 2, flags: 0, texelBlockDimension: [0, 0, 0, 0], bytesPlane: [0, 0, 0, 0, 0, 0, 0, 0], samples: [] }], keyValue: {}, globalData: null }, i = 17 * Uint32Array.BYTES_PER_ELEMENT, s = new Ci(t2, Oi.length, i, true);
  n2.vkFormat = s._nextUint32(), n2.typeSize = s._nextUint32(), n2.pixelWidth = s._nextUint32(), n2.pixelHeight = s._nextUint32(), n2.pixelDepth = s._nextUint32(), n2.layerCount = s._nextUint32(), n2.faceCount = s._nextUint32(), n2.levelCount = s._nextUint32(), n2.supercompressionScheme = s._nextUint32();
  const a = s._nextUint32(), r = s._nextUint32(), o = s._nextUint32(), l = s._nextUint32(), f = s._nextUint64(), c = s._nextUint64(), U2 = 3 * Math.max(n2.levelCount, 1) * 8, h = new Ci(t2, Oi.length + i, U2, true);
  for (let e2 = 0, i2 = Math.max(n2.levelCount, 1); e2 < i2; e2++) n2.levels.push({ levelData: new Uint8Array(t2.buffer, t2.byteOffset + h._nextUint64(), h._nextUint64()), uncompressedByteLength: h._nextUint64() });
  const p = new Ci(t2, a, r, true);
  p._skip(4);
  const _ = p._nextUint16(), u2 = p._nextUint16(), g = p._nextUint16(), x = p._nextUint16(), y2 = { vendorId: _, descriptorType: u2, versionNumber: g, colorModel: p._nextUint8(), colorPrimaries: p._nextUint8(), transferFunction: p._nextUint8(), flags: p._nextUint8(), texelBlockDimension: [p._nextUint8(), p._nextUint8(), p._nextUint8(), p._nextUint8()], bytesPlane: [p._nextUint8(), p._nextUint8(), p._nextUint8(), p._nextUint8(), p._nextUint8(), p._nextUint8(), p._nextUint8(), p._nextUint8()], samples: [] }, b = (x / 4 - 6) / 4;
  for (let t3 = 0; t3 < b; t3++) {
    const e2 = { bitOffset: p._nextUint16(), bitLength: p._nextUint8(), channelType: p._nextUint8(), samplePosition: [p._nextUint8(), p._nextUint8(), p._nextUint8(), p._nextUint8()], sampleLower: Number.NEGATIVE_INFINITY, sampleUpper: Number.POSITIVE_INFINITY };
    64 & e2.channelType ? (e2.sampleLower = p._nextInt32(), e2.sampleUpper = p._nextInt32()) : (e2.sampleLower = p._nextUint32(), e2.sampleUpper = p._nextUint32()), y2.samples[t3] = e2;
  }
  n2.dataFormatDescriptor.length = 0, n2.dataFormatDescriptor.push(y2);
  const m = new Ci(t2, o, l, true);
  for (; m._offset < l; ) {
    const t3 = m._nextUint32(), e2 = m._scan(t3), i2 = Si(e2);
    if (n2.keyValue[i2] = m._nextUint8Array(t3 - e2.byteLength - 1), i2.match(/^ktx/i)) {
      const t4 = Si(n2.keyValue[i2]);
      n2.keyValue[i2] = t4.substring(0, t4.lastIndexOf("\0"));
    }
    m._skip(t3 % 4 ? 4 - t3 % 4 : 0);
  }
  if (c <= 0) return n2;
  const d = new Ci(t2, f, c, true), D2 = d._nextUint16(), w = d._nextUint16(), v = d._nextUint32(), B = d._nextUint32(), L = d._nextUint32(), A = d._nextUint32(), k = [];
  for (let t3 = 0, e2 = Math.max(n2.levelCount, 1); t3 < e2; t3++) k.push({ imageFlags: d._nextUint32(), rgbSliceByteOffset: d._nextUint32(), rgbSliceByteLength: d._nextUint32(), alphaSliceByteOffset: d._nextUint32(), alphaSliceByteLength: d._nextUint32() });
  const I = f + d._offset, V = I + v, C = V + B, F = C + L, O = new Uint8Array(t2.buffer, t2.byteOffset + I, v), T = new Uint8Array(t2.buffer, t2.byteOffset + V, B), S2 = new Uint8Array(t2.buffer, t2.byteOffset + C, L), E2 = new Uint8Array(t2.buffer, t2.byteOffset + F, A);
  return n2.globalData = { endpointCount: D2, selectorCount: w, imageDescs: k, endpointsData: O, selectorsData: T, tablesData: S2, extendedData: E2 }, n2;
}

// ../../node_modules/three/examples/jsm/libs/zstddec.module.js
var init;
var instance;
var heap;
var heapView;
var IMPORT_OBJECT = { env: { emscripten_notify_memory_growth: (_) => {
  heap = new Uint8Array(instance.exports.memory.buffer);
  heapView = new DataView(heap.buffer);
} } };
var ZSTDDecoder = class {
  init() {
    if (init) return init;
    if (typeof fetch !== "undefined") init = fetch(`data:application/wasm;base64,${wasm}`).then((response) => response.arrayBuffer()).then((arrayBuffer) => WebAssembly.instantiate(arrayBuffer, IMPORT_OBJECT)).then(this._init);
    else init = WebAssembly.instantiate(Buffer.from(wasm, "base64"), IMPORT_OBJECT).then(this._init);
    return init;
  }
  _init(result) {
    instance = result.instance;
    IMPORT_OBJECT.env.emscripten_notify_memory_growth(0);
  }
  decode(array, uncompressedSize = 0) {
    if (!instance) throw new Error("ZSTDDecoder: Await .init() before decoding.");
    const compressedSize = array.byteLength;
    const compressedPtr = instance.exports.malloc(compressedSize);
    heap.set(array, compressedPtr);
    if (uncompressedSize === 0) uncompressedSize = Number(instance.exports.ZSTD_findDecompressedSize(compressedPtr, compressedSize));
    if (uncompressedSize === -1) {
      instance.exports.free(compressedPtr);
      const parts = [];
      for (const out of this.decodeStreaming([array])) parts.push(out);
      if (parts.length === 1) return parts[0];
      const fullByteLength = parts.reduce((acc, arr) => acc + arr.byteLength, 0);
      const result = new Uint8Array(fullByteLength);
      let offset = 0;
      for (const part of parts) {
        result.set(part, offset);
        offset += part.byteLength;
      }
      return result;
    }
    const uncompressedPtr = instance.exports.malloc(uncompressedSize);
    const actualSize = instance.exports.ZSTD_decompress(uncompressedPtr, uncompressedSize, compressedPtr, compressedSize);
    const dec = heap.slice(uncompressedPtr, uncompressedPtr + actualSize);
    instance.exports.free(compressedPtr);
    instance.exports.free(uncompressedPtr);
    return dec;
  }
  *decodeStreaming(arrays) {
    if (!instance) throw new Error("ZSTDDecoder: Await .init() before decoding.");
    const buffInSize = instance.exports.ZSTD_DStreamInSize();
    const buffIn = instance.exports.malloc(buffInSize);
    const buffOutSize = instance.exports.ZSTD_DStreamOutSize();
    const buffOut = instance.exports.malloc(buffOutSize);
    const dctxPtr = instance.exports.ZSTD_createDCtx();
    const sizeOfPointer = 4;
    const sizeOfSizeT = 4;
    const inputPtr = instance.exports.malloc(12);
    const outputPtr = instance.exports.malloc(12);
    let lastRet = 0;
    for (const array of arrays) {
      const compressedPtr = instance.exports.malloc(array.byteLength);
      heap.set(array, compressedPtr);
      heapView.setInt32(inputPtr, compressedPtr, true);
      heapView.setInt32(inputPtr + sizeOfPointer, array.byteLength, true);
      heapView.setInt32(inputPtr + sizeOfPointer + sizeOfSizeT, 0, true);
      while (heapView.getUint32(inputPtr + sizeOfPointer + sizeOfSizeT, true) < heapView.getUint32(inputPtr + sizeOfPointer, true)) {
        heapView.setInt32(outputPtr, buffOut, true);
        heapView.setInt32(outputPtr + sizeOfPointer, buffOutSize, true);
        heapView.setInt32(outputPtr + sizeOfPointer + sizeOfSizeT, 0, true);
        lastRet = instance.exports.ZSTD_decompressStream(dctxPtr, outputPtr, inputPtr);
        const outputPos = heapView.getUint32(outputPtr + sizeOfPointer + sizeOfSizeT, true);
        yield heap.slice(buffOut, buffOut + outputPos);
      }
      instance.exports.free(compressedPtr);
    }
    instance.exports.ZSTD_freeDCtx(dctxPtr);
    instance.exports.free(buffIn);
    instance.exports.free(buffOut);
    instance.exports.free(inputPtr);
    instance.exports.free(outputPtr);
    if (lastRet !== 0) throw new Error("Incomplete stream, more data expected.");
  }
};
var wasm = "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QQhyIQBBACEDA0AgACADTQ0DIANBQGshAwwACwALQWwhCiAOIA5B/ABqIA5B+ABqIAUgBhAGIgJBiH9LDQEgDigCeCIDIARLDQEgACAOIA4oAnwgByAIIAMgDRAlIAEgADYCACACIQoMAQtBbCEKCyAOQYABaiQAIAoLcAEEfyAAQgA3AgAgAgRAIAFBCmohBiABKAIEIQRBACECQQAhAQNAIAEgBHZFBEAgAiAGIAFBA3RqLQAAIgUgAiAFSxshAiABQQFqIQEgAyAFQRZLaiEDDAELCyAAIAI2AgQgACADQQggBGt0NgIACwuuAQEEfyABIAIoAgQiAyABKAIEaiIENgIEIAAgA0ECdEGwGWooAgAgASgCAEEAIARrdnE2AgACQCAEQSFPBEAgAUGwGjYCCAwBCyABKAIIIgMgASgCEE8EQCABEAwMAQsgAyABKAIMIgVGDQAgASADIAMgBWsgBEEDdiIGIAMgBmsgBUkbIgNrIgU2AgggASAEIANBA3RrNgIEIAEgBSgAADYCAAsgACACQQhqNgIEC40CAgN/AX4gACACaiEEAkACQCACQQhOBEAgACABayICQXlIDQELA0AgACAETw0CIAAgAS0AADoAACAAQQFqIQAgAUEBaiEBDAALAAsCQAJAIAJBb0sNACAAIARBIGsiAksNACABKQAAIQYgACABKQAINwAIIAAgBjcAACACIABrIgVBEU4EQCAAQRBqIQAgASEDA0AgAykAECEGIAAgAykAGDcACCAAIAY3AAAgAykAICEGIAAgAykAKDcAGCAAIAY3ABAgA0EgaiEDIABBIGoiACACSQ0ACwsgASAFaiEBDAELIAAhAgsDQCACIARPDQEgAiABLQAAOgAAIAJBAWohAiABQQFqIQEMAAsACwvfAQEGf0G6fyEKAkAgAigCBCIIIAIoAgAiCWoiDSABIABrSw0AQWwhCiAJIAQgAygCACILa0sNACAAIAlqIgQgAigCCCIMayECIAAgAUEgayIBIAsgCUEAEDMgAyAJIAtqNgIAAkACQCAEIAVrIAxPBEAgAiEFDAELIAwgBCAGa0sNAiAHIAcgAiAFayIDaiICIAhqTwRAIAhFDQIgBCACIAj8CgAADAILQQAgA2siAARAIAQgAiAA/AoAAAsgAyAIaiEIIAQgA2shBAsgBCABIAUgCEEBEDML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";

// ../../node_modules/three/examples/jsm/math/ColorSpaces.js
var DisplayP3ColorSpace = "display-p3";
var LinearDisplayP3ColorSpace = "display-p3-linear";
var ExtendedSRGBColorSpaceImpl = {
  ...ColorManagement.spaces[SRGBColorSpace],
  outputColorSpaceConfig: { drawingBufferColorSpace: SRGBColorSpace, toneMappingMode: "extended" }
};

// ../../node_modules/three/examples/jsm/loaders/KTX2Loader.js
var WASM_BIN_URL = new URL("../libs/basis/basis_transcoder.wasm", import.meta.url).toString();
var WASM_JS_URL = new URL("../libs/basis/basis_transcoder.js", import.meta.url).toString();
var _taskCache = /* @__PURE__ */ new WeakMap();
var _activeLoaders = 0;
var _zstd;
var KTX2Loader = class _KTX2Loader extends Loader {
  /**
   * Constructs a new KTX2 loader.
   *
   * @param {LoadingManager} [manager] - The loading manager.
   */
  constructor(manager) {
    super(manager);
    this.isKTX2Loader = true;
    this.transcoderPath = "";
    this.transcoderBinary = null;
    this.transcoderPending = null;
    this.workerPool = new WorkerPool();
    this.workerSourceURL = "";
    this.workerConfig = null;
    if (typeof MSC_TRANSCODER !== "undefined") {
      console.warn(
        'THREE.KTX2Loader: Please update to latest "basis_transcoder". "msc_basis_transcoder" is no longer supported in three.js r125+.'
      );
    }
  }
  /**
   * Sets the transcoder path to optionally set the decoder load path from a CDN.
   *
   * By default The WASM transcoder and JS wrapper are loaded from the `examples/jsm/libs/basis` directory.
   *
   * @param {string} path - The transcoder path to set.
   * @return {KTX2Loader} A reference to this loader.
   */
  setTranscoderPath(path) {
    this.transcoderPath = path;
    return this;
  }
  /**
   * Sets the maximum number of Web Workers to be allocated by this instance.
   *
   * @param {number} workerLimit - The worker limit.
   * @return {KTX2Loader} A reference to this loader.
   */
  setWorkerLimit(workerLimit) {
    this.workerPool.setWorkerLimit(workerLimit);
    return this;
  }
  /**
   * Async version of {@link KTX2Loader#detectSupport}.
   *
   * @async
   * @deprecated
   * @param {WebGPURenderer} renderer - The renderer.
   * @return {Promise} A Promise that resolves when the support has been detected.
   */
  async detectSupportAsync(renderer) {
    console.warn('KTX2Loader: "detectSupportAsync()" has been deprecated. Use "detectSupport()" and "await renderer.init();" when creating the renderer.');
    await renderer.init();
    return this.detectSupport(renderer);
  }
  /**
   * Detects hardware support for available compressed texture formats, to determine
   * the output format for the transcoder. Must be called before loading a texture.
   *
   * @param {WebGPURenderer|WebGLRenderer} renderer - The renderer.
   * @return {KTX2Loader} A reference to this loader.
   */
  detectSupport(renderer) {
    if (renderer.isWebGPURenderer === true) {
      this.workerConfig = {
        astcSupported: renderer.hasFeature("texture-compression-astc"),
        astcHDRSupported: false,
        // https://github.com/gpuweb/gpuweb/issues/3856
        etc1Supported: renderer.hasFeature("texture-compression-etc1"),
        etc2Supported: renderer.hasFeature("texture-compression-etc2"),
        dxtSupported: renderer.hasFeature("texture-compression-s3tc"),
        bptcSupported: renderer.hasFeature("texture-compression-bc"),
        pvrtcSupported: renderer.hasFeature("texture-compression-pvrtc")
      };
    } else {
      this.workerConfig = {
        astcSupported: renderer.extensions.has("WEBGL_compressed_texture_astc"),
        astcHDRSupported: renderer.extensions.has("WEBGL_compressed_texture_astc") && renderer.extensions.get("WEBGL_compressed_texture_astc").getSupportedProfiles().includes("hdr"),
        etc1Supported: renderer.extensions.has("WEBGL_compressed_texture_etc1"),
        etc2Supported: renderer.extensions.has("WEBGL_compressed_texture_etc"),
        dxtSupported: renderer.extensions.has("WEBGL_compressed_texture_s3tc"),
        bptcSupported: renderer.extensions.has("EXT_texture_compression_bptc"),
        pvrtcSupported: renderer.extensions.has("WEBGL_compressed_texture_pvrtc") || renderer.extensions.has("WEBKIT_WEBGL_compressed_texture_pvrtc")
      };
      if (typeof navigator !== "undefined" && typeof navigator.platform !== "undefined" && typeof navigator.userAgent !== "undefined" && navigator.platform.indexOf("Linux") >= 0 && navigator.userAgent.indexOf("Android") < 0 && this.workerConfig.astcSupported && this.workerConfig.etc2Supported && this.workerConfig.bptcSupported && this.workerConfig.dxtSupported) {
        this.workerConfig.astcSupported = false;
        this.workerConfig.etc1Supported = false;
        this.workerConfig.etc2Supported = false;
      }
    }
    return this;
  }
  // TODO: Make this method private
  init() {
    if (!this.transcoderPending) {
      const jsLoader = new FileLoader(this.manager);
      jsLoader.setPriority(this.priority);
      jsLoader.setCache(this.cache);
      jsLoader.setWithCredentials(this.withCredentials);
      const binaryLoader = new FileLoader(this.manager);
      binaryLoader.setPriority(this.priority);
      binaryLoader.setCache(this.cache);
      binaryLoader.setWithCredentials(this.withCredentials);
      binaryLoader.setResponseType("arraybuffer");
      let jsContent, binaryContent;
      if (this.transcoderPath === "") {
        jsContent = jsLoader.loadAsync(WASM_JS_URL);
        binaryContent = binaryLoader.loadAsync(WASM_BIN_URL);
      } else {
        jsLoader.setPath(this.transcoderPath);
        jsContent = jsLoader.loadAsync("basis_transcoder.js");
        binaryLoader.setPath(this.transcoderPath);
        binaryContent = binaryLoader.loadAsync("basis_transcoder.wasm");
      }
      this.transcoderPending = Promise.all([jsContent, binaryContent]).then(([jsContent2, binaryContent2]) => {
        const fn = _KTX2Loader.BasisWorker.toString();
        const body = [
          "/* constants */",
          "let _EngineFormat = " + JSON.stringify(_KTX2Loader.EngineFormat),
          "let _EngineType = " + JSON.stringify(_KTX2Loader.EngineType),
          "let _TranscoderFormat = " + JSON.stringify(_KTX2Loader.TranscoderFormat),
          "let _BasisFormat = " + JSON.stringify(_KTX2Loader.BasisFormat),
          "/* basis_transcoder.js */",
          jsContent2,
          "/* worker */",
          fn.substring(fn.indexOf("{") + 1, fn.lastIndexOf("}"))
        ].join("\n");
        this.workerSourceURL = URL.createObjectURL(new Blob([body]));
        this.transcoderBinary = binaryContent2;
        this.workerPool.setWorkerCreator(() => {
          const worker = new Worker(this.workerSourceURL);
          const transcoderBinary = this.transcoderBinary.slice(0);
          worker.postMessage({ type: "init", config: this.workerConfig, transcoderBinary }, [transcoderBinary]);
          return worker;
        });
      });
      if (_activeLoaders > 0) {
        console.warn(
          "THREE.KTX2Loader: Multiple active KTX2 loaders may cause performance issues. Use a single KTX2Loader instance, or call .dispose() on old instances."
        );
      }
      _activeLoaders++;
    }
    return this.transcoderPending;
  }
  /**
   * Starts loading from the given URL and passes the loaded KTX2 texture
   * to the `onLoad()` callback.
   *
   * @param {string} url - The path/URL of the file to be loaded. This can also be a data URI.
   * @param {function(CompressedTexture)} onLoad - Executed when the loading process has been finished.
   * @param {onProgressCallback} onProgress - Executed while the loading is in progress.
   * @param {onErrorCallback} onError - Executed when errors occur.
   */
  load(url, onLoad, onProgress, onError) {
    if (this.workerConfig === null) {
      throw new Error("THREE.KTX2Loader: Missing initialization with `.detectSupport( renderer )`.");
    }
    const loader = new FileLoader(this.manager);
    loader.setPriority(this.priority);
    loader.setCache(this.cache);
    loader.setPath(this.path);
    loader.setCrossOrigin(this.crossOrigin);
    loader.setWithCredentials(this.withCredentials);
    loader.setRequestHeader(this.requestHeader);
    loader.setResponseType("arraybuffer");
    loader.load(url, (buffer) => {
      this.parse(buffer, onLoad, onError);
    }, onProgress, onError);
  }
  /**
   * Parses the given KTX2 data.
   *
   * @param {ArrayBuffer} buffer - The raw KTX2 data as an array buffer.
   * @param {function(CompressedTexture)} onLoad - Executed when the loading/parsing process has been finished.
   * @param {onErrorCallback} onError - Executed when errors occur.
   * @returns {Promise} A Promise that resolves when the parsing has been finished.
   */
  parse(buffer, onLoad, onError) {
    if (this.workerConfig === null) {
      throw new Error("THREE.KTX2Loader: Missing initialization with `.detectSupport( renderer )`.");
    }
    if (_taskCache.has(buffer)) {
      const cachedTask = _taskCache.get(buffer);
      return cachedTask.promise.then(onLoad).catch(onError);
    }
    this._createTexture(buffer).then((texture2) => onLoad ? onLoad(texture2) : null).catch(onError);
  }
  _createTextureFrom(transcodeResult, container) {
    const { type: messageType, error: error2, data: { faces, width, height, format, type, dfdFlags } } = transcodeResult;
    if (messageType === "error") return Promise.reject(error2);
    let texture2;
    if (container.faceCount === 6) {
      texture2 = new CompressedCubeTexture(faces, format, type);
    } else {
      const mipmaps = faces[0].mipmaps;
      texture2 = container.layerCount > 1 ? new CompressedArrayTexture(mipmaps, width, height, container.layerCount, format, type) : new CompressedTexture(mipmaps, width, height, format, type);
    }
    texture2.minFilter = faces[0].mipmaps.length === 1 ? LinearFilter : LinearMipmapLinearFilter;
    texture2.magFilter = LinearFilter;
    texture2.generateMipmaps = false;
    texture2.needsUpdate = true;
    texture2.colorSpace = parseColorSpace(container);
    texture2.premultiplyAlpha = !!(dfdFlags & u);
    return texture2;
  }
  /**
   * @private
   * @param {ArrayBuffer} buffer
   * @param {?Object} config
   * @return {Promise<CompressedTexture|CompressedArrayTexture|DataTexture|Data3DTexture>}
   */
  async _createTexture(buffer, config = {}) {
    const container = Mi(new Uint8Array(buffer));
    const isBasisHDR = container.vkFormat === _i && container.dataFormatDescriptor[0].colorModel === 167;
    const needsTranscoder = container.vkFormat === it || isBasisHDR && !this.workerConfig.astcHDRSupported;
    if (!needsTranscoder) {
      return createRawTexture(container);
    }
    const taskConfig = config;
    const texturePending = this.init().then(() => {
      return this.workerPool.postMessage({ type: "transcode", buffer, taskConfig }, [buffer]);
    }).then((e) => this._createTextureFrom(e.data, container));
    _taskCache.set(buffer, { promise: texturePending });
    return texturePending;
  }
  /**
   * Frees internal resources. This method should be called
   * when the loader is no longer required.
   */
  dispose() {
    this.workerPool.dispose();
    if (this.workerSourceURL) URL.revokeObjectURL(this.workerSourceURL);
    _activeLoaders--;
  }
};
KTX2Loader.BasisFormat = {
  ETC1S: 0,
  UASTC: 1,
  UASTC_HDR: 2
};
KTX2Loader.TranscoderFormat = {
  ETC1: 0,
  ETC2: 1,
  BC1: 2,
  BC3: 3,
  BC4: 4,
  BC5: 5,
  BC7_M6_OPAQUE_ONLY: 6,
  BC7_M5: 7,
  PVRTC1_4_RGB: 8,
  PVRTC1_4_RGBA: 9,
  ASTC_4x4: 10,
  ATC_RGB: 11,
  ATC_RGBA_INTERPOLATED_ALPHA: 12,
  RGBA32: 13,
  RGB565: 14,
  BGR565: 15,
  RGBA4444: 16,
  BC6H: 22,
  RGB_HALF: 24,
  RGBA_HALF: 25
};
KTX2Loader.EngineFormat = {
  RGBAFormat,
  RGBA_ASTC_4x4_Format,
  RGB_BPTC_UNSIGNED_Format,
  RGBA_BPTC_Format,
  RGBA_ETC2_EAC_Format,
  RGBA_PVRTC_4BPPV1_Format,
  RGBA_S3TC_DXT5_Format,
  RGB_ETC1_Format,
  RGB_ETC2_Format,
  RGB_PVRTC_4BPPV1_Format,
  RGBA_S3TC_DXT1_Format
};
KTX2Loader.EngineType = {
  UnsignedByteType,
  HalfFloatType,
  FloatType
};
KTX2Loader.BasisWorker = function() {
  let config;
  let transcoderPending;
  let BasisModule;
  const EngineFormat = _EngineFormat;
  const EngineType = _EngineType;
  const TranscoderFormat = _TranscoderFormat;
  const BasisFormat = _BasisFormat;
  self.addEventListener("message", function(e) {
    const message = e.data;
    switch (message.type) {
      case "init":
        config = message.config;
        init2(message.transcoderBinary);
        break;
      case "transcode":
        transcoderPending.then(() => {
          try {
            const { faces, buffers, width, height, hasAlpha, format, type, dfdFlags } = transcode(message.buffer);
            self.postMessage({ type: "transcode", id: message.id, data: { faces, width, height, hasAlpha, format, type, dfdFlags } }, buffers);
          } catch (error2) {
            console.error(error2);
            self.postMessage({ type: "error", id: message.id, error: error2.message });
          }
        });
        break;
    }
  });
  function init2(wasmBinary) {
    transcoderPending = new Promise((resolve) => {
      BasisModule = { wasmBinary, onRuntimeInitialized: resolve };
      BASIS(BasisModule);
    }).then(() => {
      BasisModule.initializeBasis();
      if (BasisModule.KTX2File === void 0) {
        console.warn("THREE.KTX2Loader: Please update Basis Universal transcoder.");
      }
    });
  }
  function transcode(buffer) {
    const ktx2File = new BasisModule.KTX2File(new Uint8Array(buffer));
    function cleanup() {
      ktx2File.close();
      ktx2File.delete();
    }
    if (!ktx2File.isValid()) {
      cleanup();
      throw new Error("THREE.KTX2Loader:	Invalid or unsupported .ktx2 file");
    }
    let basisFormat;
    if (ktx2File.isUASTC()) {
      basisFormat = BasisFormat.UASTC;
    } else if (ktx2File.isETC1S()) {
      basisFormat = BasisFormat.ETC1S;
    } else if (ktx2File.isHDR()) {
      basisFormat = BasisFormat.UASTC_HDR;
    } else {
      throw new Error("THREE.KTX2Loader: Unknown Basis encoding");
    }
    const width = ktx2File.getWidth();
    const height = ktx2File.getHeight();
    const layerCount = ktx2File.getLayers() || 1;
    const levelCount = ktx2File.getLevels();
    const faceCount = ktx2File.getFaces();
    const hasAlpha = ktx2File.getHasAlpha();
    const dfdFlags = ktx2File.getDFDFlags();
    const { transcoderFormat, engineFormat, engineType } = getTranscoderFormat(basisFormat, width, height, hasAlpha);
    if (!width || !height || !levelCount) {
      cleanup();
      throw new Error("THREE.KTX2Loader:	Invalid texture");
    }
    if (!ktx2File.startTranscoding()) {
      cleanup();
      throw new Error("THREE.KTX2Loader: .startTranscoding failed");
    }
    const faces = [];
    const buffers = [];
    for (let face = 0; face < faceCount; face++) {
      const mipmaps = [];
      for (let mip = 0; mip < levelCount; mip++) {
        const layerMips = [];
        let mipWidth, mipHeight;
        for (let layer2 = 0; layer2 < layerCount; layer2++) {
          const levelInfo = ktx2File.getImageLevelInfo(mip, layer2, face);
          if (face === 0 && mip === 0 && layer2 === 0 && (levelInfo.origWidth % 4 !== 0 || levelInfo.origHeight % 4 !== 0)) {
            console.warn("THREE.KTX2Loader: ETC1S and UASTC textures should use multiple-of-four dimensions.");
          }
          if (levelCount > 1) {
            mipWidth = levelInfo.origWidth;
            mipHeight = levelInfo.origHeight;
          } else {
            mipWidth = levelInfo.width;
            mipHeight = levelInfo.height;
          }
          let dst = new Uint8Array(ktx2File.getImageTranscodedSizeInBytes(mip, layer2, 0, transcoderFormat));
          const status = ktx2File.transcodeImage(dst, mip, layer2, face, transcoderFormat, 0, -1, -1);
          if (engineType === EngineType.HalfFloatType) {
            dst = new Uint16Array(dst.buffer, dst.byteOffset, dst.byteLength / Uint16Array.BYTES_PER_ELEMENT);
          }
          if (!status) {
            cleanup();
            throw new Error("THREE.KTX2Loader: .transcodeImage failed.");
          }
          layerMips.push(dst);
        }
        const mipData = concat(layerMips);
        mipmaps.push({ data: mipData, width: mipWidth, height: mipHeight });
        buffers.push(mipData.buffer);
      }
      faces.push({ mipmaps, width, height, format: engineFormat, type: engineType });
    }
    cleanup();
    return { faces, buffers, width, height, hasAlpha, dfdFlags, format: engineFormat, type: engineType };
  }
  const FORMAT_OPTIONS = [
    {
      if: "astcSupported",
      basisFormat: [BasisFormat.UASTC],
      transcoderFormat: [TranscoderFormat.ASTC_4x4, TranscoderFormat.ASTC_4x4],
      engineFormat: [EngineFormat.RGBA_ASTC_4x4_Format, EngineFormat.RGBA_ASTC_4x4_Format],
      engineType: [EngineType.UnsignedByteType],
      priorityETC1S: Infinity,
      priorityUASTC: 1,
      needsPowerOfTwo: false
    },
    {
      if: "bptcSupported",
      basisFormat: [BasisFormat.ETC1S, BasisFormat.UASTC],
      transcoderFormat: [TranscoderFormat.BC7_M5, TranscoderFormat.BC7_M5],
      engineFormat: [EngineFormat.RGBA_BPTC_Format, EngineFormat.RGBA_BPTC_Format],
      engineType: [EngineType.UnsignedByteType],
      priorityETC1S: 3,
      priorityUASTC: 2,
      needsPowerOfTwo: false
    },
    {
      if: "dxtSupported",
      basisFormat: [BasisFormat.ETC1S, BasisFormat.UASTC],
      transcoderFormat: [TranscoderFormat.BC1, TranscoderFormat.BC3],
      engineFormat: [EngineFormat.RGBA_S3TC_DXT1_Format, EngineFormat.RGBA_S3TC_DXT5_Format],
      engineType: [EngineType.UnsignedByteType],
      priorityETC1S: 4,
      priorityUASTC: 5,
      needsPowerOfTwo: false
    },
    {
      if: "etc2Supported",
      basisFormat: [BasisFormat.ETC1S, BasisFormat.UASTC],
      transcoderFormat: [TranscoderFormat.ETC1, TranscoderFormat.ETC2],
      engineFormat: [EngineFormat.RGB_ETC2_Format, EngineFormat.RGBA_ETC2_EAC_Format],
      engineType: [EngineType.UnsignedByteType],
      priorityETC1S: 1,
      priorityUASTC: 3,
      needsPowerOfTwo: false
    },
    {
      if: "etc1Supported",
      basisFormat: [BasisFormat.ETC1S, BasisFormat.UASTC],
      transcoderFormat: [TranscoderFormat.ETC1],
      engineFormat: [EngineFormat.RGB_ETC1_Format],
      engineType: [EngineType.UnsignedByteType],
      priorityETC1S: 2,
      priorityUASTC: 4,
      needsPowerOfTwo: false
    },
    {
      if: "pvrtcSupported",
      basisFormat: [BasisFormat.ETC1S, BasisFormat.UASTC],
      transcoderFormat: [TranscoderFormat.PVRTC1_4_RGB, TranscoderFormat.PVRTC1_4_RGBA],
      engineFormat: [EngineFormat.RGB_PVRTC_4BPPV1_Format, EngineFormat.RGBA_PVRTC_4BPPV1_Format],
      engineType: [EngineType.UnsignedByteType],
      priorityETC1S: 5,
      priorityUASTC: 6,
      needsPowerOfTwo: true
    },
    {
      if: "bptcSupported",
      basisFormat: [BasisFormat.UASTC_HDR],
      transcoderFormat: [TranscoderFormat.BC6H],
      engineFormat: [EngineFormat.RGB_BPTC_UNSIGNED_Format],
      engineType: [EngineType.HalfFloatType],
      priorityHDR: 1,
      needsPowerOfTwo: false
    },
    // Uncompressed fallbacks.
    {
      basisFormat: [BasisFormat.ETC1S, BasisFormat.UASTC],
      transcoderFormat: [TranscoderFormat.RGBA32, TranscoderFormat.RGBA32],
      engineFormat: [EngineFormat.RGBAFormat, EngineFormat.RGBAFormat],
      engineType: [EngineType.UnsignedByteType, EngineType.UnsignedByteType],
      priorityETC1S: 100,
      priorityUASTC: 100,
      needsPowerOfTwo: false
    },
    {
      basisFormat: [BasisFormat.UASTC_HDR],
      transcoderFormat: [TranscoderFormat.RGBA_HALF],
      engineFormat: [EngineFormat.RGBAFormat],
      engineType: [EngineType.HalfFloatType],
      priorityHDR: 100,
      needsPowerOfTwo: false
    }
  ];
  const OPTIONS = {
    [BasisFormat.ETC1S]: FORMAT_OPTIONS.filter((opt) => opt.basisFormat.includes(BasisFormat.ETC1S)).sort((a, b) => a.priorityETC1S - b.priorityETC1S),
    [BasisFormat.UASTC]: FORMAT_OPTIONS.filter((opt) => opt.basisFormat.includes(BasisFormat.UASTC)).sort((a, b) => a.priorityUASTC - b.priorityUASTC),
    [BasisFormat.UASTC_HDR]: FORMAT_OPTIONS.filter((opt) => opt.basisFormat.includes(BasisFormat.UASTC_HDR)).sort((a, b) => a.priorityHDR - b.priorityHDR)
  };
  function getTranscoderFormat(basisFormat, width, height, hasAlpha) {
    const options = OPTIONS[basisFormat];
    for (let i = 0; i < options.length; i++) {
      const opt = options[i];
      if (opt.if && !config[opt.if]) continue;
      if (!opt.basisFormat.includes(basisFormat)) continue;
      if (hasAlpha && opt.transcoderFormat.length < 2) continue;
      if (opt.needsPowerOfTwo && !(isPowerOfTwo(width) && isPowerOfTwo(height))) continue;
      const transcoderFormat = opt.transcoderFormat[hasAlpha ? 1 : 0];
      const engineFormat = opt.engineFormat[hasAlpha ? 1 : 0];
      const engineType = opt.engineType[0];
      return { transcoderFormat, engineFormat, engineType };
    }
    throw new Error("THREE.KTX2Loader: Failed to identify transcoding target.");
  }
  function isPowerOfTwo(value) {
    if (value <= 2) return true;
    return (value & value - 1) === 0 && value !== 0;
  }
  function concat(arrays) {
    if (arrays.length === 1) return arrays[0];
    let totalByteLength = 0;
    for (let i = 0; i < arrays.length; i++) {
      const array = arrays[i];
      totalByteLength += array.byteLength;
    }
    const result = new Uint8Array(totalByteLength);
    let byteOffset = 0;
    for (let i = 0; i < arrays.length; i++) {
      const array = arrays[i];
      result.set(array, byteOffset);
      byteOffset += array.byteLength;
    }
    return result;
  }
};
var UNCOMPRESSED_FORMATS = /* @__PURE__ */ new Set([RGBAFormat, RGBFormat, RGFormat, RedFormat]);
var NORMALIZED_VK_FORMATS = /* @__PURE__ */ new Set([Ue]);
var FORMAT_MAP = {
  [Ae]: RGBAFormat,
  [de]: RGFormat,
  [ye]: RedFormat,
  [ue]: RGBAFormat,
  [ae]: RGFormat,
  [te]: RedFormat,
  [Ue]: RGBAFormat,
  [Et]: RGBAFormat,
  [Ft]: RGBAFormat,
  [dt]: RGFormat,
  [xt]: RGFormat,
  [gt]: RedFormat,
  [ht]: RedFormat,
  [He]: RGBFormat,
  [We]: RGBFormat,
  [xn]: RGBA_ETC2_EAC_Format,
  [pn]: RGB_ETC2_Format,
  [yn]: R11_EAC_Format,
  [bn]: SIGNED_R11_EAC_Format,
  [mn]: RG11_EAC_Format,
  [dn]: SIGNED_RG11_EAC_Format,
  [_i]: RGBA_ASTC_4x4_Format,
  [wn]: RGBA_ASTC_4x4_Format,
  [Dn]: RGBA_ASTC_4x4_Format,
  [yi]: RGBA_ASTC_6x6_Format,
  [Cn]: RGBA_ASTC_6x6_Format,
  [Vn]: RGBA_ASTC_6x6_Format,
  [Ze]: RGBA_S3TC_DXT1_Format,
  [Qe]: RGBA_S3TC_DXT1_Format,
  [Je]: RGB_S3TC_DXT1_Format,
  [qe]: RGB_S3TC_DXT1_Format,
  [nn]: RGBA_S3TC_DXT5_Format,
  [en]: RGBA_S3TC_DXT5_Format,
  [an]: SIGNED_RED_RGTC1_Format,
  [sn]: RED_RGTC1_Format,
  [on]: SIGNED_RED_GREEN_RGTC2_Format,
  [rn]: RED_GREEN_RGTC2_Format,
  [Un]: RGBA_BPTC_Format,
  [cn]: RGBA_BPTC_Format,
  [Ui]: RGBA_PVRTC_4BPPV1_Format,
  [oi]: RGBA_PVRTC_4BPPV1_Format,
  [ci]: RGBA_PVRTC_2BPPV1_Format,
  [ri]: RGBA_PVRTC_2BPPV1_Format
};
var TYPE_MAP = {
  [Ae]: FloatType,
  [de]: FloatType,
  [ye]: FloatType,
  [ue]: HalfFloatType,
  [ae]: HalfFloatType,
  [te]: HalfFloatType,
  [Ue]: UnsignedShortType,
  [Et]: UnsignedByteType,
  [Ft]: UnsignedByteType,
  [dt]: UnsignedByteType,
  [xt]: UnsignedByteType,
  [gt]: UnsignedByteType,
  [ht]: UnsignedByteType,
  [He]: UnsignedInt5999Type,
  [We]: UnsignedInt101111Type,
  [xn]: UnsignedByteType,
  [pn]: UnsignedByteType,
  [yn]: UnsignedByteType,
  [bn]: UnsignedByteType,
  [mn]: UnsignedByteType,
  [dn]: UnsignedByteType,
  [_i]: HalfFloatType,
  [wn]: UnsignedByteType,
  [Dn]: UnsignedByteType,
  [yi]: HalfFloatType,
  [Cn]: UnsignedByteType,
  [Vn]: UnsignedByteType,
  [Ze]: UnsignedByteType,
  [Qe]: UnsignedByteType,
  [Je]: UnsignedByteType,
  [qe]: UnsignedByteType,
  [nn]: UnsignedByteType,
  [en]: UnsignedByteType,
  [an]: UnsignedByteType,
  [sn]: UnsignedByteType,
  [on]: UnsignedByteType,
  [rn]: UnsignedByteType,
  [Un]: UnsignedByteType,
  [cn]: UnsignedByteType,
  [Ui]: UnsignedByteType,
  [oi]: UnsignedByteType,
  [ci]: UnsignedByteType,
  [ri]: UnsignedByteType
};
async function createRawTexture(container) {
  const { vkFormat } = container;
  if (FORMAT_MAP[vkFormat] === void 0) {
    throw new Error("THREE.KTX2Loader: Unsupported vkFormat: " + vkFormat);
  }
  if (TYPE_MAP[vkFormat] === void 0) {
    console.warn('THREE.KTX2Loader: Missing ".type" for vkFormat: ' + vkFormat);
  }
  let zstd;
  if (container.supercompressionScheme === n) {
    if (!_zstd) {
      _zstd = new Promise((resolve, reject) => {
        const zstd2 = new ZSTDDecoder();
        zstd2.init().then(() => resolve(zstd2), reject);
      });
    }
    zstd = await _zstd;
  }
  const mipmaps = [];
  for (let levelIndex = 0; levelIndex < container.levels.length; levelIndex++) {
    const levelWidth = Math.max(1, container.pixelWidth >> levelIndex);
    const levelHeight = Math.max(1, container.pixelHeight >> levelIndex);
    const levelDepth = container.pixelDepth ? Math.max(1, container.pixelDepth >> levelIndex) : 0;
    const level = container.levels[levelIndex];
    let levelData;
    if (container.supercompressionScheme === t) {
      levelData = level.levelData;
    } else if (container.supercompressionScheme === n) {
      levelData = zstd.decode(level.levelData, level.uncompressedByteLength);
    } else {
      throw new Error("THREE.KTX2Loader: Unsupported supercompressionScheme.");
    }
    let data;
    if (TYPE_MAP[vkFormat] === FloatType) {
      data = new Float32Array(
        levelData.buffer,
        levelData.byteOffset,
        levelData.byteLength / Float32Array.BYTES_PER_ELEMENT
      );
    } else if (TYPE_MAP[vkFormat] === HalfFloatType || TYPE_MAP[vkFormat] === UnsignedShortType) {
      data = new Uint16Array(
        levelData.buffer,
        levelData.byteOffset,
        levelData.byteLength / Uint16Array.BYTES_PER_ELEMENT
      );
    } else if (TYPE_MAP[vkFormat] === UnsignedInt5999Type || TYPE_MAP[vkFormat] === UnsignedInt101111Type) {
      data = new Uint32Array(
        levelData.buffer,
        levelData.byteOffset,
        levelData.byteLength / Uint32Array.BYTES_PER_ELEMENT
      );
    } else {
      data = levelData;
    }
    mipmaps.push({
      data,
      width: levelWidth,
      height: levelHeight,
      depth: levelDepth
    });
  }
  const useMipmaps = container.levelCount === 0 || mipmaps.length > 1;
  let texture2;
  if (UNCOMPRESSED_FORMATS.has(FORMAT_MAP[vkFormat])) {
    texture2 = container.pixelDepth === 0 ? new DataTexture(mipmaps[0].data, container.pixelWidth, container.pixelHeight) : new Data3DTexture(mipmaps[0].data, container.pixelWidth, container.pixelHeight, container.pixelDepth);
    texture2.mipmaps = mipmaps;
    texture2.minFilter = useMipmaps ? NearestMipmapNearestFilter : NearestFilter;
    texture2.magFilter = NearestFilter;
    texture2.generateMipmaps = container.levelCount === 0;
    texture2.normalized = NORMALIZED_VK_FORMATS.has(vkFormat);
  } else {
    if (container.pixelDepth > 0) throw new Error("THREE.KTX2Loader: Unsupported pixelDepth.");
    if (container.faceCount === 6) {
      const faces = [];
      for (let face = 0; face < 6; face++) {
        const faceMipmaps = [];
        for (const mipmap of mipmaps) {
          const faceLength = mipmap.data.length / 6;
          faceMipmaps.push({
            data: mipmap.data.subarray(face * faceLength, (face + 1) * faceLength),
            width: mipmap.width,
            height: mipmap.height
          });
        }
        faces.push({ mipmaps: faceMipmaps, width: container.pixelWidth, height: container.pixelHeight });
      }
      texture2 = new CompressedCubeTexture(faces);
    } else {
      texture2 = new CompressedTexture(mipmaps, container.pixelWidth, container.pixelHeight);
    }
    texture2.minFilter = useMipmaps ? LinearMipmapLinearFilter : LinearFilter;
    texture2.magFilter = LinearFilter;
  }
  texture2.type = TYPE_MAP[vkFormat];
  texture2.format = FORMAT_MAP[vkFormat];
  texture2.colorSpace = parseColorSpace(container);
  texture2.needsUpdate = true;
  return texture2;
}
function parseColorSpace(container) {
  const dfd = container.dataFormatDescriptor[0];
  if (dfd.colorPrimaries === E) {
    return dfd.transferFunction === y ? SRGBColorSpace : LinearSRGBColorSpace;
  } else if (dfd.colorPrimaries === X) {
    return dfd.transferFunction === y ? DisplayP3ColorSpace : LinearDisplayP3ColorSpace;
  } else if (dfd.colorPrimaries === S) {
    return NoColorSpace;
  } else {
    console.warn(`THREE.KTX2Loader: Unsupported color primaries, "${dfd.colorPrimaries}"`);
    return NoColorSpace;
  }
}

// assets/char/model/ktx.js
var K;
function ktx2(renderer, path = "assets/char/model/basis/") {
  return K ||= new KTX2Loader().setTranscoderPath(path).setWorkerLimit(3).detectSupport(renderer);
}

// src/world/rel/mat.js
var FAR = () => positionWorld.z.greaterThan(66).select(1, 0);
var bankR = () => varying(mix(float(1), bankAt(positionWorld.x).r, FAR()));
var LAYERS = ["board", "render", "broken", "floor", "greybrick", "redbrick", "plaster", "plank", "char", "burlap", "slab", "dirt", "rubble", "rust", "paint", "tile", "ashlar", "stucco", "timber", "rope", "beans", "printed"];
var TILE = [3.2, 3, 1, 2.5, 2.4, 2.4, 2.6, 2, 1, 0.5, 3, 2.5, 2.4, 1, 1.2, 1.6, 4, 3, 1, 0.12, 0.5, 4];
var METAL = LAYERS.map((l) => l === "rust" ? 0.55 : l === "paint" ? 0.25 : 0);
var LAY = Object.fromEntries(LAYERS.map((l, i) => [l, i]));
var U = { nk: uniform(1), acap: uniform(9), hole: uniform(0), day: uniform(0), keyP: uniform(new Vector3(0, 99, 0)), dust: uniform(0), wet: uniform(0), dustCol: uniform(new Color(0.4, 0.375, 0.34)), neon: uniform(1), lit: uniform(1), skyR: uniform(new Color(0.02, 0.022, 0.03)), em: uniform(1), sat: uniform(0.62), flood: uniform(1.05), refl: uniform(1.25) };
var tileU = uniformArray(TILE, "float");
var metU = uniformArray(METAL, "float");
var TA = null;
var TB = null;
var MACRO = null;
var SIGN = null;
var SCAR = null;
var SLOG = null;
var FIRST = ["render", "broken", "greybrick", "redbrick", "plaster", "plank", "char", "burlap", "dirt", "rubble", "rust", "paint", "ashlar", "timber", "rope", "printed"];
var LATER = LAYERS.filter((l) => !FIRST.includes(l));
var RT = {};
var TX = (k, uvn) => texture(RT[k] || (RT[k] = uniformTexture(k === "A" ? TA : TB)), uvn);
var layerFiles = (w, z = 1) => (w === "first" ? FIRST : w === "later" ? LATER : LAYERS).map((l) => `assets/pk/t${z}_${l}.pk`);
var parse = (b) => new Promise((r, j) => ktx2(R0).parse(b, r, j));
var R0 = null;
var setup = (t2, srgb) => {
  t2.colorSpace = srgb ? SRGBColorSpace : NoColorSpace;
  t2.wrapS = t2.wrapT = RepeatWrapping;
  t2.minFilter = LinearMipmapLinearFilter;
  t2.magFilter = LinearFilter;
  t2.anisotropy = 8;
  t2.generateMipmaps = false;
  return t2;
};
var mkArr = (m, srgb) => {
  const N2 = LAYERS.length, mm = m.mipmaps.map((q) => ({ width: q.width, height: q.height, data: new Uint8Array(q.data.byteLength * N2) })), t2 = new CompressedArrayTexture(mm, m.image?.width || mm[0].width, m.image?.height || mm[0].height, N2, m.format, m.type);
  return setup(t2, srgb);
};
var putL = (t2, i, mm) => {
  t2.mipmaps.forEach((q, k) => {
    const d = mm[k].data;
    q.data.set(new Uint8Array(d.buffer, d.byteOffset, d.byteLength), i * d.byteLength);
  });
  t2.addLayerUpdate(i);
  t2.needsUpdate = true;
};
async function layer(net, l, p, z = 1) {
  const q = await net.pk(`assets/pk/t${z}_${l}.pk`, { p, tag: "\u8D34\u56FE" });
  return Promise.all(q.r.map(parse));
}
async function loadTex(renderer, net, p = 2) {
  R0 = renderer;
  MACRO = makeMacro();
  const sg = net.blobURL("assets/world/signs.png", "image/png", { p, tag: "\u573A\u666F" }).then((u2) => new TextureLoader().loadAsync(u2));
  const dc = (n2) => net.blobURL("assets/world/" + n2 + ".webp", "image/webp", { p, tag: "\u573A\u666F" }).then((u2) => new TextureLoader().loadAsync(u2)).then((t2) => {
    t2.colorSpace = NoColorSpace;
    t2.flipY = false;
    t2.wrapS = t2.wrapT = n2 === "scar" ? RepeatWrapping : ClampToEdgeWrapping;
    t2.minFilter = LinearMipmapLinearFilter;
    t2.anisotropy = 8;
    t2.needsUpdate = true;
    return t2;
  }), dg = Promise.all([dc("scar"), dc("slogan")]);
  await Promise.all(FIRST.map(async (l) => {
    const [a, b] = await layer(net, l, p);
    if (!TA) {
      TA = mkArr(a, true);
      TB = mkArr(b, false);
    }
    const i = LAY[l];
    putL(TA, i, a.mipmaps);
    putL(TB, i, b.mipmaps);
  }));
  SIGN = await sg;
  [SCAR, SLOG] = await dg;
  SIGN.colorSpace = NoColorSpace;
  SIGN.flipY = false;
  SIGN.minFilter = LinearMipmapLinearFilter;
  SIGN.anisotropy = 8;
  SIGN.needsUpdate = true;
  return { TA, TB, MACRO, SIGN };
}
var moreTex = (net, p = 22) => Promise.all(LATER.map(async (l) => {
  const [a, b] = await layer(net, l, p), i = LAY[l];
  await net.slice(() => {
    putL(TA, i, a.mipmaps);
  }, 2.5);
  await net.slice(() => {
    putL(TB, i, b.mipmaps);
  }, 2.5);
}));
async function bigTex(renderer, net, p = 60) {
  let A = null, B = null;
  for (const l of LAYERS) {
    const i = LAY[l], [a, b] = await layer(net, l, p, 2);
    for (const [k, m, o] of [["A", a, TA], ["B", b, TB]]) {
      const lo = o.mipmaps.map((q) => {
        const n2 = q.data.byteLength / LAYERS.length;
        return { width: q.width, height: q.height, data: q.data.subarray(i * n2, (i + 1) * n2) };
      }), full = { mipmaps: [m.mipmaps[0], ...lo], format: m.format, type: m.type, image: { width: m.mipmaps[0].width, height: m.mipmaps[0].height } };
      let T = k === "A" ? A : B;
      if (!T) {
        T = mkArr(full, k === "A");
        k === "A" ? A = T : B = T;
      }
      await net.slice(() => {
        putL(T, i, full.mipmaps);
        renderer.initTexture(T);
      }, 4);
    }
  }
  await net.slice(() => {
    const oa = TA, ob = TB;
    RT.A.value = TA = A;
    RT.B.value = TB = B;
    setTimeout(() => {
      oa.dispose();
      ob.dispose();
    }, 800);
  }, 4);
}
function makeMacro(N2 = 256) {
  const d = new Uint8Array(N2 * N2 * 4);
  const H = (x, y2, s) => {
    let h = Math.imul(x ^ s * 374761393, 668265263) ^ Math.imul(y2 + s * 97, 2147483647 - s);
    h = Math.imul(h ^ h >>> 13, 1274126177);
    return ((h ^ h >>> 16) >>> 0) / 4294967296;
  };
  const vn = (x, y2, px, py, s) => {
    const xi = Math.floor(x), yi2 = Math.floor(y2), f = x - xi, g = y2 - yi2, u2 = f * f * (3 - 2 * f), v = g * g * (3 - 2 * g), w = (a, b) => H((a % px + px) % px, (b % py + py) % py, s);
    return (w(xi, yi2) * (1 - u2) + w(xi + 1, yi2) * u2) * (1 - v) + (w(xi, yi2 + 1) * (1 - u2) + w(xi + 1, yi2 + 1) * u2) * v;
  };
  const fb = (x, y2, fx, fy, o, s) => {
    let a = 0, k = 0.5, t3 = 0;
    for (let i = 0; i < o; i++) {
      a += k * vn(x * fx, y2 * fy, fx, fy, s + i);
      t3 += k;
      k *= 0.55;
      fx *= 2;
      fy *= 2;
    }
    return a / t3;
  };
  for (let j = 0; j < N2; j++) for (let i = 0; i < N2; i++) {
    const x = i / N2, y2 = j / N2, k = (j * N2 + i) * 4, c = (v) => Math.max(0, Math.min(255, ((v - 0.5) * 1.9 + 0.5) * 255));
    d[k] = c(fb(x, y2, 3, 3, 5, 1));
    d[k + 1] = c(fb(x, y2, 9, 9, 4, 21));
    d[k + 2] = c(fb(x, y2, 22, 2, 4, 41));
    d[k + 3] = c(fb(x, y2, 40, 40, 2, 61));
  }
  const t2 = new DataTexture(d, N2, N2, RGBAFormat);
  t2.wrapS = t2.wrapT = RepeatWrapping;
  t2.minFilter = LinearMipmapLinearFilter;
  t2.magFilter = LinearFilter;
  t2.generateMipmaps = true;
  t2.anisotropy = 4;
  t2.needsUpdate = true;
  return t2;
}
function uberMaterial(o = {}) {
  const m = new MeshStandardNodeMaterial({ side: o.side ?? FrontSide });
  m.dwStatic = !!o.stat;
  m.dwProp = !!o.prop;
  m.name = "uber" + (o.stat ? "S" : "D") + (o.blend ? "B" : "") + (o.scar ? "W" : "") + (o.prop ? "P" : "");
  const a0 = attribute("aux0", "vec4"), a1 = attribute("aux1", "vec4"), col = attribute("tint", "vec4"), pn2 = property("vec4", "dwN");
  const pk = varying(vec3(a0.x.mul(255), a0.y.mul(255), metU.element(a0.x.mul(255).add(0.5).toInt())));
  pk.setInterpolation?.("flat", "either");
  const la = pk.x.add(0.5).toInt(), lb = pk.y.add(0.5).toInt(), metal = pk.z;
  const uvP = varying(vec4(uv$1().div(tileU.element(a0.x.mul(255).add(0.5).toInt())), uv$1().div(tileU.element(a0.y.mul(255).add(0.5).toInt())))), uvA = uvP.xy, uvB = uvP.zw;
  const v0 = varying(a0.zw), v1 = varying(a1), vc = varying(col);
  m.colorNode = Fn(() => {
    const um = uv$1(), m1 = texture(MACRO, um.mul(1 / 11.3)).toVar(), m2 = texture(MACRO, um.yx.mul(1 / 2.7).add(0.37)).toVar();
    const A = TX("A", uvA).depth(la).toVar(), B = TX("B", uvA).depth(la).toVar(), c = A.rgb.toVar(), n2 = B.xy.toVar(), r = B.z.toVar(), ao = B.w.toVar(), h = A.a.toVar(), k0 = float(0).toVar();
    const gBx = dFdx(uvB).toVar(), gBy = dFdy(uvB).toVar();
    If(v0.x.greaterThan(5e-4), () => {
      const A2 = TX("A", uvB).depth(lb).grad(gBx, gBy).toVar(), B2 = TX("B", uvB).depth(lb).grad(gBx, gBy).toVar(), k = smoothstep(0.36, 0.64, v0.x.mul(1.6).sub(0.3).add(A2.a.sub(h).mul(0.35)).add(m2.g.sub(0.5).mul(0.55)).add(m1.g.sub(0.5).mul(0.35))).mul(smoothstep(0, 0.04, v0.x)).toVar();
      const pr = lb.equal(LAY.printed).toVar();
      k.assign(pr.select(v0.x.mul(A2.a).mul(h.mul(0.55).add(0.55)).mul(m2.g.mul(0.7).add(0.55)).clamp(0, 1), k));
      k0.assign(k);
      c.assign(mix(c, A2.rgb, k));
      const kn = pr.select(float(0), k);
      n2.assign(mix(n2, B2.xy, kn));
      r.assign(mix(r, B2.z, kn));
      ao.assign(mix(ao, B2.w, kn));
      h.assign(mix(h, A2.a, kn));
    });
    {
      const rb = la.equal(LAY.rubble).select(k0.oneMinus(), 0).add(lb.equal(LAY.rubble).select(k0, 0)).clamp(0, 1).toVar();
      const g2 = mix(vec3(0.165, 0.15, 0.128), c, 0.72).toVar(), cov = smoothstep(0.44, 0.7, m2.g.mul(0.55).add(m1.g.mul(0.45)).add(h.oneMinus().sub(0.5).mul(0.35)));
      g2.assign(mix(g2, vec3(0.15, 0.135, 0.112).mul(m2.a.mul(0.35).add(0.82)), cov.mul(0.65)));
      c.assign(mix(c, g2, rb));
      n2.assign(mix(n2, vec2(0.5), rb.mul(cov).mul(0.35)));
    }
    {
      const fu = fwidth(um).toVar(), gb = la.equal(LAY.greybrick), rk = la.equal(LAY.redbrick), W = smoothstep(0.05, 0.016, max(fu.x, fu.y)).mul(k0.oneMinus()).toVar();
      If(gb.or(rk).and(W.greaterThan(0.01)), () => {
        const nc = gb.select(float(38), float(36)), ch = float(2.4).div(nc).toVar(), qy = um.y.div(ch).toVar(), j = floor(qy).toVar(), jm = j.sub(floor(j.div(nc)).mul(nc)).toVar(), od = jm.sub(floor(jm.div(2)).mul(2)).toVar(), bw = mix(float(0.24), float(0.12), od).toVar(), hf = floor(jm.div(2)).toVar(), xx = um.x.add(od.mul(0.06)).add(hf.sub(floor(hf.div(2)).mul(2)).mul(0.12).mul(od.oneMinus())).toVar(), qx = xx.div(bw).toVar(), i = floor(qx).toVar();
        const h1 = hash(i.add(j.mul(193)).add(9e4)).toVar(), h22 = fract(h1.mul(57.31)).toVar(), h3 = fract(h1.mul(91.73)).toVar();
        const tn = mix(float(0.66), float(1.3), h1).mul(step(0.935, h22).mul(-0.52).add(1));
        c.mulAssign(mix(vec3(1), vec3(h3.sub(0.5).mul(0.16).add(1), 1, h3.sub(0.5).mul(-0.18).add(1)).mul(tn), W));
        const cl2 = smoothstep(0.5, 0.74, m1.g.mul(0.55).add(m2.r.mul(0.45))), ms = step(fract(h1.mul(211.7)), cl2.mul(0.34).add(0.01)).mul(W).toVar(), fx = fract(qx).mul(bw), fy = fract(qy).mul(ch), ex = fx.min(bw.sub(fx)).toVar(), in2 = smoothstep(2e-3, 9e-3, ex.min(fy).min(ch.sub(fy))).mul(ms).toVar(), sill = smoothstep(0.017, 0.01, fy);
        c.assign(mix(c, mix(vec3(0.052, 0.047, 0.042), vec3(0.235, 0.215, 0.185), sill.mul(0.8)).mul(smoothstep(0, 0.026, ch.sub(fy)).mul(0.6).add(0.4)), in2));
        ao.mulAssign(in2.mul(sill.oneMinus()).mul(-0.55).add(1));
        n2.assign(mix(n2, vec2(0.5, 0.8), in2.mul(sill)));
        r.assign(mix(r, float(0.95), in2));
      });
    }
    if (o.prop) {
      const bk = la.equal(LAY.broken).select(k0.oneMinus(), 0).add(lb.equal(LAY.broken).select(k0, 0)).clamp(0, 1).toVar();
      c.assign(mix(c, c.sub(vec3(0.255, 0.23, 0.195)).mul(1.45).add(vec3(0.255, 0.23, 0.195)).max(0.05), bk));
      n2.assign(mix(n2, n2.sub(0.5).mul(1.2).add(0.5).clamp(0.03, 0.97), bk));
    }
    c.assign(mix(vec3(dot(c, vec3(0.3, 0.59, 0.11))), c, U.sat));
    c.mulAssign(vc.rgb.mul(2));
    c.mulAssign(m1.r.sub(0.5).mul(0.36).add(1).mul(m2.r.sub(0.5).mul(0.22).add(1)));
    if (o.stat && !o.prop && !o.refl) {
      const isP = (l) => l.equal(LAY.plaster).or(l.equal(LAY.render)).or(l.equal(LAY.stucco)), isB = (l) => l.equal(LAY.greybrick).or(l.equal(LAY.redbrick)), pb = isP(lb).and(isB(la)), pa = isP(la).and(isB(lb)), pm = pb.select(k0, pa.select(k0.oneMinus(), 1)).toVar(), dx = dFdx(um).toVar(), dy = dFdy(um).toVar(), qx = dFdx(pm).toVar(), qy = dFdy(pm).toVar(), fd = smoothstep(0.03, 8e-3, max(dx.length(), dy.length())), sg = dx.x.mul(dy.y).sub(dx.y.mul(dy.x)).sign(), g = vec2(qx.mul(dy.y).sub(qy.mul(dx.y)), qy.mul(dx.x).sub(qx.mul(dy.x))).mul(sg).toVar(), gd = g.div(g.length().max(1e-7)), lo = smoothstep(0.015, 0.2, pm).mul(smoothstep(0.66, 0.34, pm)).mul(fd).toVar(), hi = smoothstep(0.45, 0.74, pm).mul(smoothstep(0.995, 0.84, pm)).mul(fd).toVar();
      c.mulAssign(lo.mul(-0.62).add(1));
      ao.mulAssign(lo.mul(-0.55).add(1));
      c.assign(mix(c, c.mul(1.18).add(vec3(0.045, 0.041, 0.035)), hi));
      r.assign(mix(r, float(0.95), max(lo, hi)));
      n2.assign(n2.sub(gd.mul(max(hi, lo.mul(0.6))).mul(0.3)).clamp(0.05, 0.95));
    }
    if (o.scar) scars({ c, n: n2, r, ao, h, um, m1, m2, g: v1.x });
    if (o.stat && !o.prop && !o.refl) wallMarks({ c, n: n2, r, ao, h, m1, m2, la, lb, k0, uvA, scar: !!o.scar });
    const gr = v1.x.mul(smoothstep(0.28, 0.85, m1.g.mul(0.55).add(m1.b.mul(0.6)).add(h.oneMinus().mul(0.18)))).clamp().toVar();
    c.assign(mix(c, c.mul(vec3(0.34, 0.29, 0.235)), gr.mul(0.85)));
    const wt = (o.refl ? v0.y.mul(0.62).add(0.44) : v0.y.add(U.wet.mul(v0.y.greaterThan(1e-3).select(1, 0)))).toVar(), w = smoothstep(0.42, 0.62, wt.mul(1.25).sub(0.12).add(m1.r.sub(0.5).mul(0.7)).add(h.oneMinus().sub(0.5).mul(0.3))).mul(smoothstep(0, 0.02, v0.y)).toVar();
    c.assign(mix(c, c.mul(c.add(0.42).min(1)).mul(0.72), w));
    {
      const pd = smoothstep(0.5, 0.8, normalWorldGeometry.y);
      r.assign(mix(r, mix(float(0.42), float(0.09), pd), w.mul(0.9)));
      n2.assign(mix(n2, vec2(0.5), w.mul(0.8).mul(pd.mul(0.7).add(0.3))));
    }
    const up = normalWorldGeometry.y.clamp(), du = clamp(v1.y.add(o.prop ? U.dust.mul(0.35) : U.dust).mul(up.mul(up).mul(0.85).add(0.15)).mul(m2.g.mul(0.7).add(m2.a.mul(0.6)).add(0.1)), 0, 1).mul(w.oneMinus()).toVar();
    c.assign(mix(c, U.dustCol, du.mul(0.8)));
    r.assign(mix(r, float(0.96), du));
    n2.assign(mix(n2, vec2(0.5), du.mul(0.45)));
    const isS = (l) => l.equal(LAY.slab).or(l.equal(LAY.ashlar));
    const sw = isS(la).select(k0.oneMinus(), 0).add(isS(lb).select(k0, 0)).clamp(0, 1).toVar();
    {
      const sl = sw.mul(smoothstep(0.15, 0.5, up)).toVar(), dst = smoothstep(0.2, 0.48, m1.r.mul(0.55).add(m2.g.mul(0.45)).add(h.sub(0.5).mul(0.2))).toVar();
      r.assign(mix(r, r.max(mix(float(0.34), float(0.84), dst)), sl));
      c.assign(mix(c, mix(c, vec3(0.158, 0.15, 0.137).mul(m2.r.mul(0.8).add(0.6)), dst.mul(0.75)), sl));
      n2.assign(mix(n2, vec2(0.5), sl.mul(0.3)));
      const sm2 = max(smoothstep(0.4, 0.18, h), smoothstep(0.985, 0.86, up)).mul(sw).mul(smoothstep(0.86, 0.7, m1.r)).toVar();
      r.assign(mix(r, r.max(0.88), sm2));
      const su = sm2.mul(smoothstep(0.1, 0.4, up)).mul(0.6);
      n2.assign(mix(n2, vec2(0.5), su));
      c.assign(mix(c, c.mul(0.72), su));
    }
    c.mulAssign(U.day.mul(up).mul(step(positionWorld.z, 54)).mul(step(0, positionWorld.x)).mul(-0.3).add(1));
    {
      const gl = dot(normalWorldGeometry, normalize(U.keyP.sub(positionWorld))).toVar();
      n2.assign(mix(vec2(0.5), n2, gl.greaterThan(0).select(smoothstep(0, 0.6, gl).mul(0.6).add(0.4), 0.85)));
    }
    n2.assign(mix(vec2(0.5), n2, U.nk.mul(la.equal(LAY.broken).or(lb.equal(LAY.broken).and(k0.greaterThan(0.5))).select(o.prop ? 1 : 0.62, 1))));
    if (o.refl) {
      r.mulAssign(mix(float(0.62), float(0.88), sw));
      c.mulAssign(0.72);
    } else if (o.stat && !o.prop) r.assign(r.max(smoothstep(0.45, 0.2, h).mul(smoothstep(0.5, 0.2, up)).mul(0.78)));
    else if (o.prop) {
      const js = smoothstep(0.5, 0.2, up).mul(sw).toVar();
      c.mulAssign(mix(float(1), U.acap.div(dot(c, vec3(0.3, 0.59, 0.11)).max(0.01)).min(1), js));
    }
    pn2.assign(vec4(n2, r.max(0.06), ao));
    return vec4(c, 1);
  })();
  m.roughnessNode = pn2.z;
  m.metalnessNode = metal;
  m.normalNode = normalMap(vec3(pn2.xy, 1));
  m.aoNode = pn2.w.mul(vc.w);
  const flood = () => {
    const e = vec3(0).toVar();
    If(v1.w.greaterThan(4e-3), () => {
      const h = v1.z.mul(16).toVar(), L = normalize(vec3(0, h.negate().sub(0.25), -2.1)), nl = dot(normalWorld, L).max(0), x = positionWorld.x.mul(3.14159 / 2.9), pool = mix(cos(x).mul(cos(x)).mul(1.25).add(0.15), float(0.8), smoothstep(1, 6.5, h));
      e.assign(diffuseColor.rgb.mul(vec3(1, 0.7, 0.4)).mul(v1.w).mul(nl).mul(pool).mul(U.flood).mul(U.neon).mul(bankR()).mul(float(6).div(h.mul(h).mul(0.035).add(1))));
    });
    return e;
  };
  if (o.stat) m.emissiveNode = Fn(() => {
    const e = flood();
    if (o.refl) e.addAssign(roadRefl(o.refl, pn2.z));
    return e;
  })();
  return m;
}
function wallMarks({ c, n: n2, r, ao, h, m1, m2, la, lb, k0, uvA, scar }) {
  const isP = (l) => l.equal(LAY.plaster).or(l.equal(LAY.render)).or(l.equal(LAY.stucco)), W = positionWorld, G = normalWorldGeometry;
  const fx = abs(G.x).greaterThan(abs(G.z)), P = vec2(fx.select(W.z.mul(G.x.sign()), W.x.mul(G.z.sign().negate())), W.y).toVar(), gx = dFdx(P).toVar(), gy = dFdy(P).toVar(), ax = dFdx(uvA).toVar(), ay = dFdy(uvA).toVar();
  const pw = (scar ? float(1) : isP(la).select(k0.oneMinus(), 0).add(isP(lb).select(k0, 0))).mul(smoothstep(0.45, 0.2, abs(G.y))).mul(step(W.z, 54.6)).mul(smoothstep(32, 20, W.distance(cameraPosition))).toVar();
  If(pw.greaterThan(0.02), () => {
    const rg = texture(MACRO, P.mul(vec2(1 / 17, 1 / 9)).add(vec2(G.x.mul(0.31), G.z.mul(0.17)))).grad(gx.mul(1 / 17), gy.mul(1 / 9)).toVar();
    if (!scar) {
      const k = smoothstep(0.44, 0.56, m2.g.mul(0.5).add(rg.g.mul(0.5))).mul(pw).mul(isP(la).select(1, 0)).toVar();
      If(k.greaterThan(0.02), () => {
        const u2 = vec2(uvA.x.negate(), uvA.y).mul(0.83).add(vec2(0.37, 0.61)), A2 = TX("A", u2).depth(la).grad(ax.mul(-0.83), ay.mul(0.83)), B2 = TX("B", u2).depth(la).grad(ax.mul(-0.83), ay.mul(0.83));
        const w = k.mul(k0.oneMinus());
        const b = vec3(dot(A2.rgb, vec3(0.3, 0.59, 0.11)).div(dot(c, vec3(0.3, 0.59, 0.11)).max(0.02))).clamp(0.55, 1.7);
        void b;
        h.assign(mix(h, A2.a, w));
        n2.assign(mix(n2, vec2(B2.x.oneMinus(), B2.y), w));
        r.assign(mix(r, B2.z, w));
        ao.assign(mix(ao, B2.w, w));
      });
    }
    const q1 = vec2(P.x, P.y.negate()), S2 = texture(SCAR, q1.mul(1 / 4.7).add(vec2(G.x.mul(0.23), G.z.mul(0.41)))).grad(vec2(gx.x, gx.y.negate()).mul(1 / 4.7), vec2(gy.x, gy.y.negate()).mul(1 / 4.7)).toVar(), t2 = (P2) => vec2(P2.y, P2.x).mul(1 / 3.3).add(vec2(0.17, 0.63)), S22 = texture(SCAR, t2(P)).grad(vec2(gx.y, gx.x).mul(1 / 3.3), vec2(gy.y, gy.x).mul(1 / 3.3)).toVar();
    const zoneA = smoothstep(0.4, 0.62, rg.g).toVar(), zoneB = smoothstep(0.6, 0.38, rg.g).toVar(), near = smoothstep(0.55, 0.3, rg.r).toVar();
    const dr = S2.g.mul(smoothstep(0.3, 0.6, rg.b.mul(0.5).add(rg.r.mul(0.5)))).mul(scar ? 0.45 : 0.85).mul(pw).toVar();
    c.mulAssign(mix(vec3(1), vec3(0.4, 0.345, 0.275), dr));
    r.assign(mix(r, float(0.55), dr.mul(0.6)));
    const sk = smoothstep(0.62, 0.86, rg.r.mul(0.7).add(m1.g.mul(0.3)).add(W.y.mul(0.012))).mul(scar ? 0.35 : 0.75).mul(pw);
    c.mulAssign(mix(vec3(1), vec3(0.3, 0.28, 0.265), sk));
    const ck = max(S2.r.mul(zoneA), S22.r.mul(zoneB)).mul(pw).toVar();
    c.mulAssign(ck.mul(-0.8).add(1));
    ao.mulAssign(ck.mul(-0.5).add(1));
    const pt = max(S2.b.mul(zoneB.max(near.mul(0.8))), S22.b.mul(near)).mul(pw).mul(scar ? 0 : 1).toVar();
    If(pt.greaterThan(0.05), () => {
      const e = 0.01, d1 = texture(SCAR, q1.add(vec2(e, 0)).mul(1 / 4.7).add(vec2(G.x.mul(0.23), G.z.mul(0.41)))).grad(vec2(gx.x, gx.y.negate()).mul(1 / 4.7), vec2(gy.x, gy.y.negate()).mul(1 / 4.7)).b.sub(S2.b), d2 = texture(SCAR, q1.sub(vec2(0, e)).mul(1 / 4.7).add(vec2(G.x.mul(0.23), G.z.mul(0.41)))).grad(vec2(gx.x, gx.y.negate()).mul(1 / 4.7), vec2(gy.x, gy.y.negate()).mul(1 / 4.7)).b.sub(S2.b);
      const cr = smoothstep(0.14, 0.34, pt), co = smoothstep(0.55, 0.88, pt);
      c.assign(mix(c, mix(c, vec3(0.255, 0.235, 0.205), 0.62).mul(m2.a.mul(0.5).add(0.72)), cr));
      c.mulAssign(co.mul(-0.82).add(1));
      r.assign(mix(r, float(0.95), cr));
      n2.addAssign(vec2(d1, d2).mul(cr).mul(0.55).clamp(-0.3, 0.3));
      ao.mulAssign(co.mul(-0.5).add(1));
      n2.assign(n2.clamp(0.05, 0.95));
    });
    const slog = (x0, y0, w, hh, row, on2, col, k) => {
      const u2 = P.x.sub(x0).div(w), v = P.y.sub(y0).div(hh);
      If(on2.and(u2.greaterThan(0)).and(u2.lessThan(1)).and(v.greaterThan(0)).and(v.lessThan(1)), () => {
        const m = texture(SLOG, vec2(u2.oneMinus(), v.oneMinus().mul(0.496).add(2e-3 + row * 0.5))).grad(vec2(gx.x.div(-w), gx.y.div(-hh * 2)), vec2(gy.x.div(-w), gy.y.div(-hh * 2))).r.mul(smoothstep(0.3, 0.52, h.mul(0.35).add(m2.g.mul(0.4)).add(rg.a.mul(0.25)))).mul(pw).mul(k);
        c.assign(mix(c, col.mul(m2.g.mul(0.5).add(0.75)), m));
      });
    };
    for (const [x0, y0, w, hh, row, on2, col, k] of SLOGANS(W, G)) if (!!scar === !!row) slog(x0, y0, w, hh, row, on2, col, k);
  });
}
var SLOGANS = (W, G) => [[-44.3, 1.42, 3.8, 0.95, 0, G.x.lessThan(-0.7).and(W.x.lessThan(-20)), vec3(0.035, 0.045, 0.075), 0.85]];
var h2 = (i, k) => hash(i.x.mul(157.31).add(i.y.mul(41.17)).add(k * 13.7 + 3e3));
function scars({ c, n: n2, r, ao, h, um, m1, m2, g }) {
  If(abs(normalWorldGeometry.y).lessThan(0.3), () => {
    const W = positionWorld, G = normalWorldGeometry, west = W.x.lessThan(0.47), wst = west.select(1, 0).toVar(), inn = west.select(G.x.greaterThan(0.2), W.z.greaterThan(53).select(G.z.lessThan(-0.8).and(W.z.lessThan(53.63)), W.z.lessThan(0.47).select(G.z.greaterThan(0.2), true))).toVar(), post = W.x.greaterThan(1).and(W.z.greaterThan(1)).and(W.z.lessThan(53)).toVar(), P = vec2(west.select(W.z.negate(), post.select(atan(W.z.sub(W.z.div(9).round().mul(9)), W.x.sub(W.x.div(8).round().mul(8))).mul(-0.4).add(W.x.div(8).round().mul(3.7)).add(W.z.div(9).round().mul(5.3)), W.z.greaterThan(53).select(W.x.negate(), um.x))), W.y).toVar(), gPx = dFdx(P).toVar(), gPy = dFdy(P).toVar(), y2 = P.y, fl = y2.mod(4.4).toVar(), m3 = texture(MACRO, P.mul(vec2(1 / 3.1, 1 / 3.9)).add(0.13)).toVar(), m4a = texture(MACRO, P.mul(1 / 0.62).add(0.71)), m4b = texture(MACRO, vec2(P.x.mul(0.79).sub(P.y.mul(0.61)), P.x.mul(0.61).add(P.y.mul(0.79))).mul(1 / 0.97).add(0.23)), m4 = mix(m4a, m4b, smoothstep(0.4, 0.6, m1.g)).toVar();
    const box = (z, y0, y1, hw) => {
      const d = vec2(abs(P.x.sub(z)).sub(hw), abs(y2.sub((y0 + y1) / 2)).sub((y1 - y0) / 2));
      return max(d, 0).length().add(min(max(d.x, d.y), 0));
    };
    const far = wst.oneMinus().mul(9), lo = min(min(box(-20, 1.2, 1.75, 0.35), box(-30, 1.2, 1.75, 0.35)), box(-40, 1.2, 1.75, 0.35)).add(far).toVar(), wi = min(min(box(-22, 5.3, 7.1, 1.2), box(-32, 5.3, 7.1, 1.2)), box(-42, 5.3, 7.1, 1.2)).add(far).toVar();
    const ho = float(9).toVar();
    {
      const so = west.not().and(W.z.greaterThan(53)).and(W.x.lessThan(26)).toVar(), bx = (dx, hw, yy, y0, y1) => {
        const d = vec2(abs(dx).sub(hw), abs(yy.sub((y0 + y1) / 2)).sub((y1 - y0) / 2));
        return max(d, 0).length().add(min(max(d.x, d.y), 0));
      };
      const w2 = bx(W.x.sub(4).add(3).mod(6).sub(3), 1.2, fl, 0.9, 2.7).add(y2.greaterThan(4.4).and(y2.lessThan(13.2)).select(0, 9)), dr = bx(W.x.sub(15.75), 1.75, y2, 0, 3.4);
      wi.assign(so.select(min(w2, dr), wi));
      ho.assign(so.select(bx(W.x.sub(8.25), 2, y2, 0.75, 3.5).add(U.hole.oneMinus().mul(9)), 9));
    }
    const fresh = vec3(0).toVar();
    If(inn, () => {
      const grey = dot(c, vec3(0.3, 0.59, 0.11)).toVar();
      const zc = min(min(min(abs(P.x.add(9)), abs(P.x.add(18))), min(abs(P.x.add(27)), abs(P.x.add(36)))), abs(P.x.add(45))).toVar();
      zc.assign(west.select(zc, post.select(float(9), abs(P.x.abs().add(4).mod(8).sub(4)))));
      const fr = max(smoothstep(0.36, 0.35, zc), post.select(smoothstep(2.93, 2.94, fl), smoothstep(3.42, 3.43, fl))).toVar();
      const bd = fl.mul(1 / 0.19).add(m1.g.sub(0.5).mul(0.12)), bi = floor(bd), bf = abs(fract(bd).sub(0.5)).toVar(), tone = hash(bi.add(floor(P.x.mul(0.55).add(hash(bi.add(77)).mul(3))).mul(19)).add(500)).sub(0.5).mul(0.34).add(1);
      const seam = smoothstep(0.4, 0.49, bf).toVar();
      const cc = c.mul(tone).mul(1.12).mul(mix(float(1), float(0.42), seam.mul(smoothstep(0.3, 0.6, m2.g)))).add(vec3(0.05, 0.048, 0.043).mul(smoothstep(0.43, 0.36, bf).mul(smoothstep(0.33, 0.4, bf)).mul(0.5))).toVar();
      const dz = y2.greaterThan(4.4).select(1.18, 1.46), da = smoothstep(0.012, -0.012, fl.sub(dz).sub(m4.g.sub(0.5).mul(0.012))).toVar(), old = m3.r.mul(0.5).add(m1.g.mul(0.5));
      const lime = vec3(0.4, 0.385, 0.345).mul(old.mul(0.42).add(0.72)).mul(grey.mul(0.9).add(0.8)).mul(U.day.mul(-0.17).add(1)), dado = vec3(0.06, 0.092, 0.076).mul(old.mul(0.5).add(0.75)).mul(grey.mul(1.2).add(0.75));
      const pc = mix(lime, dado, da).toVar();
      pc.assign(mix(pc, vec3(0.028, 0.03, 0.028), smoothstep(0.022, 0.012, abs(fl.sub(dz).sub(4e-3).add(m4.r.sub(0.5).mul(0.01)))).mul(0.7)));
      const pf = m4.g.mul(0.42).add(m2.a.mul(0.26)).add(m3.g.mul(0.42)).add(da.mul(0.05)).add(smoothstep(0.5, 0, fl).mul(0.1)).toVar(), pk = smoothstep(0.668, 0.688, pf);
      pc.assign(mix(pc, mix(vec3(0.262, 0.244, 0.208), vec3(0.2, 0.195, 0.168), da).mul(m2.g.mul(0.4).add(0.8)), pk.mul(0.88)));
      pc.mulAssign(smoothstep(0.63, 0.668, pf).mul(pk.oneMinus()).mul(-0.22).add(1));
      const tm = (q, k) => texture(MACRO, q).grad(gPx.mul(k), gPy.mul(k)), ff = (P2) => tm(P2.mul(vec2(1 / 5.3, 1 / 4.6)).add(vec2(0.31, 0.52)), vec2(1 / 5.3, 1 / 4.6)).r.mul(0.5).add(tm(P2.mul(1 / 1.45).add(0.2), 1 / 1.45).g.mul(0.34)).add(tm(P2.mul(1 / 0.41), 1 / 0.41).g.mul(0.1)), bias = smoothstep(0.75, 0.05, lo).mul(0.24).add(smoothstep(0.55, 0, wi).mul(wst.oneMinus().mul(0.07).add(0.17))).add(smoothstep(0.55, 0.05, fl).mul(0.1)).add(smoothstep(0.95, 0.05, ho).mul(0.2)).sub(wst.oneMinus().mul(0.022)).toVar(), F = ff(P).add(bias).toVar(), dF = vec2(0).toVar();
      const bk = smoothstep(0.59, 0.602, F).toVar(), rim = smoothstep(0.57, 0.594, F).mul(smoothstep(0.622, 0.6, F)).toVar();
      If(rim.greaterThan(2e-3), () => {
        dF.assign(vec2(F.sub(ff(P.add(vec2(0.016, 0))).add(bias)), F.sub(ff(P.add(vec2(0, 0.016))).add(bias))));
      });
      const bA = vec4(0.2, 0.2, 0.2, 0.5).toVar(), bB = vec4(0.5, 0.5, 0.9, 1).toVar();
      If(bk.greaterThan(2e-3).and(post.not()), () => {
        const buv = P.div(TILE[LAY.redbrick]), bx = gPx.div(TILE[LAY.redbrick]), by2 = gPy.div(TILE[LAY.redbrick]);
        bA.assign(TX("A", buv).depth(int(LAY.redbrick)).grad(bx, by2));
        bB.assign(TX("B", buv).depth(int(LAY.redbrick)).grad(bx, by2));
      });
      const by = dot(bA.rgb, vec3(0.3, 0.59, 0.11)), bc = mix(vec3(by), bA.rgb, 0.46).mul(vec3(0.8, 0.75, 0.7)).mul(m2.g.mul(0.5).add(0.62)).mul(mix(vec3(1), vec3(1.75, 1.66, 1.52), U.day)).toVar();
      bc.mulAssign(smoothstep(0.602, 0.66, F).mul(0.35).add(0.65));
      If(post, () => {
        bc.assign(c.mul(m2.g.mul(0.35).add(0.78)));
        bB.assign(vec4(n2, r, ao));
      });
      const ic = mix(pc, bc, bk).toVar();
      ic.assign(mix(ic, mix(vec3(0.33, 0.305, 0.262), vec3(0.2, 0.195, 0.168), da), rim.mul(mix(float(0.75), float(0.5), da))));
      cc.assign(mix(cc, mix(cc.mul(0.55), pc.mul(tone).mul(seam.mul(-0.35).add(1)), smoothstep(0.66, 0.56, pf)), wst.oneMinus()));
      c.assign(mix(ic, cc, fr));
      const nn2 = mix(mix(vec2(0.5), n2, 0.3), bB.xy, bk).add(dF.mul(rim).mul(9).clamp(-0.32, 0.32)).toVar();
      n2.assign(mix(nn2, n2.add(vec2(0, seam.mul(fract(bd).sub(0.5).sign()).mul(0.16))), fr));
      r.assign(mix(mix(mix(float(0.86), float(0.52), da.mul(pk.oneMinus())), bB.z, bk), r, fr));
      ao.assign(mix(mix(ao.mul(0.4).add(0.6), bB.w, bk), ao, fr));
      h.assign(mix(mix(float(0.6), bA.a, bk), h, fr));
      c.mulAssign(smoothstep(3e-3, 0.012, abs(zc.sub(0.355).add(m4.g.sub(0.5).mul(0.02))).add(smoothstep(3.42, 3.4, fl).oneMinus())).mul(0.75).add(0.25));
      const sx = texture(MACRO, vec2(P.x.mul(0.115).add(m3.g.mul(6e-3)), fl.mul(0.016).add(0.4))).b, sp = texture(MACRO, vec2(P.x.mul(0.021), 0.63)).g, top = float(3.6).sub(m2.g.mul(0.5)), len = sp.sub(0.33).mul(8).clamp(0, 3.8), run = smoothstep(len.negate().sub(0.1), len.negate().mul(0.35), fl.sub(top)).mul(smoothstep(0.05, 0.3, len)).toVar();
      const st = smoothstep(0.46, 0.66, sx).mul(run).toVar(), ed = smoothstep(0.38, 0.45, sx).mul(smoothstep(0.54, 0.45, sx)).mul(run);
      c.mulAssign(mix(vec3(1), vec3(0.4, 0.345, 0.27), st.mul(0.82)));
      c.assign(mix(c, mix(vec3(0.24, 0.15, 0.075), vec3(0.44, 0.41, 0.35), m2.r), ed.mul(0.34).mul(m4.g.add(0.3))));
      r.assign(mix(r, float(0.42), st.mul(0.5)));
      const tl = fl.sub(m3.g.mul(0.42).add(m2.g.mul(0.22)).add(0.05)), ft = smoothstep(0.26, -0.12, tl).toVar();
      c.mulAssign(mix(vec3(1), vec3(0.3, 0.265, 0.215), ft.mul(0.88)));
      c.assign(mix(c, vec3(0.36, 0.335, 0.29), smoothstep(0.05, 0, abs(tl.sub(0.2))).mul(m4.g).mul(0.28)));
      c.mulAssign(smoothstep(0.07, 0, fl).mul(-0.6).add(1));
    });
    const cl2 = smoothstep(0.56, 0.74, m1.g.mul(0.6).add(m3.r.mul(0.4))), dn2 = max(smoothstep(1.5, 0.1, lo).mul(0.62), smoothstep(1.2, 0.1, wi).mul(0.5)).add(cl2.mul(0.42)).add(inn.select(0.025, 0.1)).toVar(), wob = m4.g.sub(0.5).mul(0.7).add(m2.a.sub(0.5).mul(0.5)).toVar(), hz = smoothstep(0.03, 0.05, lo).mul(smoothstep(0.03, 0.05, wi)).toVar();
    const dent = (d0, R, k, h3 = float(0.5)) => {
      const an2 = h3.mul(43.7), ca = cos(an2), sa = sin(an2), d = vec2(d0.x.mul(ca).add(d0.y.mul(sa)), d0.y.mul(ca).sub(d0.x.mul(sa)).mul(fract(h3.mul(17.3)).mul(0.75).add(1))).toVar(), l = d.length().toVar(), q = l.div(R).add(wob.mul(0.55)).toVar(), cr = smoothstep(1, 0.8, q).mul(k).mul(hz).toVar(), core = smoothstep(0.36, 0.22, q).mul(k).mul(hz);
      fresh.x.assign(max(fresh.x, cr));
      fresh.y.assign(max(fresh.y, core));
      fresh.z.assign(max(fresh.z, smoothstep(2.6, 0.9, q).mul(k).mul(hz)));
      n2.subAssign(d0.div(d0.length().max(1e-4)).mul(cr).mul(smoothstep(0.15, 0.55, q)).mul(0.3));
    };
    for (const [cell, r0, r1, kd] of [[0.52, 0.04, 0.115, 0.75], [0.27, 0.016, 0.042, 1]]) {
      const q = P.div(cell).add(cell * 7), id = floor(q).toVar(), f = fract(q), ct = vec2(h2(id, 1).mul(0.6).add(0.2), h2(id, 2).mul(0.6).add(0.2)), sz = h2(id, 3);
      dent(f.sub(ct).mul(cell), mix(float(r0), float(r1), sz.mul(sz)), step(h2(id, 4), dn2.mul(kd)), h2(id, 5));
    }
    for (const [z0, y0, dx, dy, num] of [[-24.6, 1.05, 0.965, 0.262, 13], [-37.9, 2.25, 0.985, -0.17, 11], [-33.6, 0.55, 0.94, 0.34, 9], [-44.2, 6, 0.98, 0.2, 10], [-27.4, 6.55, 0.99, -0.12, 8]]) {
      const v = P.sub(vec2(z0, y0)), t2 = v.x.mul(dx).add(v.y.mul(dy)), i = t2.div(0.21).round().clamp(0, num - 1).toVar();
      If(abs(v.x.mul(-dy).add(v.y.mul(dx))).lessThan(0.32).and(t2.greaterThan(-0.4)).and(t2.lessThan(num * 0.21 + 0.4)), () => {
        const a = hash(i.add(num * 31 + 900)), b = hash(i.add(num * 57 + 1900));
        dent(v.sub(vec2(dx, dy).mul(i.mul(0.21).add(a.sub(0.5).mul(0.09)))).sub(vec2(-dy, dx).mul(b.sub(0.5).mul(0.12))), a.mul(b).mul(0.045).add(0.022), 1, b);
      });
    }
    const lip = smoothstep(0.115, 0.075, lo.add(wob.mul(0.11))).mul(step(-0.02, lo)).toVar();
    fresh.x.assign(max(fresh.x, lip));
    fresh.z.assign(max(fresh.z, smoothstep(0.62, 0.06, lo.add(wob.mul(0.16))).mul(0.85)));
    fresh.z.assign(max(fresh.z, smoothstep(0.36, 0.04, wi.add(wob.mul(0.12))).mul(0.5)));
    {
      const lw = smoothstep(0.1, 0.055, wi.add(wob.mul(0.16)).add(m3.g.sub(0.5).mul(0.16))).mul(step(-0.02, wi)).mul(wst.oneMinus()).toVar();
      fresh.x.assign(max(fresh.x, lw.mul(0.75)));
    }
    c.assign(mix(c, vec3(0.44, 0.42, 0.375).mul(m4.r.mul(0.4).add(0.8)), fresh.z.mul(fresh.z).mul(inn.select(0.42, 0.3)).mul(m2.g.mul(0.9).add(0.45)).clamp(0, 1)));
    c.assign(mix(c, vec3(0.3, 0.278, 0.24).mul(m4.g.mul(0.75).add(0.55)), fresh.x.mul(0.92)));
    c.mulAssign(fresh.y.mul(-0.86).add(1));
    r.assign(mix(r, float(0.95), fresh.x));
    ao.mulAssign(fresh.y.mul(-0.6).add(1));
    n2.assign(n2.clamp(0.05, 0.95));
  });
}
function roadRefl(refl, rough) {
  const P = positionWorld, I = normalize(P.sub(cameraPosition)).toVar(), wet = smoothstep(0.42, 0.1, rough).toVar(), out = vec3(0).toVar();
  If(wet.greaterThan(0.01), () => {
    const N2 = normalize(mix(vec3(0, 1, 0), normalWorld, 0.22)).toVar(), R02 = reflect(I, N2).toVar(), R = normalize(vec3(R02.x, R02.y.max(0.012), R02.z)).toVar(), F = float(0.022).add(float(0.978).mul(float(1).sub(dot(N2, I.negate()).max(0)).pow(5)));
    const dz = R.z.greaterThan(0.02).select(float(123.5).sub(P.z).div(R.z.max(0.02)), float(170)), d = dz.min(170).max(8).toVar(), jit = interleavedGradientNoise(screenCoordinate.xy).sub(0.5), st = mix(0.105, 0.03, wet), acc = vec3(0).toVar(), W = float(0).toVar();
    const H = P.add(R.mul(d)), q = cameraProjectionMatrix.mul(cameraViewMatrix.mul(vec4(H.x, float(-5.2).sub(H.y), H.z, 1))).toVar(), s = q.xy.div(q.w.max(0.01)).toVar(), u2 = vec2(s.x.mul(-0.5).add(0.5), s.y.mul(-0.5).add(0.5)).toVar();
    Loop(7, ({ i }) => {
      const k = float(i).add(jit).sub(3).div(3.5), w = exp(k.mul(k).mul(-1.5));
      acc.addAssign(refl.sample(u2.add(vec2(k.mul(35e-4), k.mul(st))).clamp(2e-3, 0.998)).rgb.min(18).mul(w));
      W.addAssign(w);
    });
    const edge = smoothstep(1.25, 0.9, abs(s.y)).mul(smoothstep(1.3, 1, abs(s.x)));
    const tn = float(54).sub(P.z).div(R.z.min(-4e-3)), yn2 = tn.mul(R.y), xn2 = P.x.add(tn.mul(R.x)), hN = mix(float(6), float(23.5), step(0, xn2).mul(step(xn2, 64))), on2 = R.z.lessThan(-4e-3).select(smoothstep(hN.mul(0.92), hN, yn2), 1), ts = float(65.7).sub(P.z).div(R.z.max(4e-3)), os = R.z.greaterThan(4e-3).select(mix(0.45, 1, smoothstep(0.75, 1.1, ts.mul(R.y))), 1);
    out.assign(mix(U.skyR.mul(0.12), acc.div(W), edge).mul(on2).mul(os).mul(F).mul(wet).mul(U.refl));
  });
  return out;
}
function windowMaterial() {
  const m = new MeshBasicNodeMaterial();
  m.name = "win";
  const a1 = varying(attribute("aux1", "vec4")), tc = varying(attribute("tint", "vec4"));
  m.colorNode = Fn(() => {
    const q = uv$1().toVar(), kind = a1.x, sx = a1.y, rn2 = a1.z, isK = kind.greaterThan(2e-3).select(1, 0), far = positionWorld.z.greaterThan(100).select(1, 0), bk4 = bankAt(positionWorld.x).toVar(), bR = mix(float(1), bk4.r, far).toVar(), kM = mix(float(1), kidMask(positionWorld), far.mul(isK.oneMinus())).toVar(), em = a1.w.mul(U.lit).mul(mix(mix(float(1), step(rn2.mul(0.996), bk4.g), far), bR, isK)).mul(kM).toVar();
    em.assign(max(em, mix(bk4.b, bk4.a, step(0.5, fract(rn2.mul(37.7)))).mul(step(0.42, fract(rn2.mul(13.9)))).mul(fract(rn2.mul(71.3)).mul(0.35).add(0.75)).mul(far).mul(isK.oneMinus()).mul(kM)));
    const fw = fwidth(q).max(1e-4).toVar();
    const Vw = positionWorld.sub(cameraPosition), Nw = normalWorld, Tw = vec3(Nw.z, 0, Nw.x.negate()), din = dot(Vw, Nw).negate().max(0.05).toVar(), sT = dot(positionWorld, Tw), sY = positionWorld.y, sx1 = dFdx(sT), sx2 = dFdy(sT), sy1 = dFdx(sY), sy2 = dFdy(sY);
    const perM = vec2(dFdx(q.x).mul(sx1).add(dFdy(q.x).mul(sx2)).div(sx1.mul(sx1).add(sx2.mul(sx2)).max(1e-9)), dFdx(q.y).mul(sy1).add(dFdy(q.y).mul(sy2)).div(sy1.mul(sy1).add(sy2.mul(sy2)).max(1e-9))).clamp(-4, 4), par = vec2(dot(Vw, Tw).div(din), Vw.y.div(din)).clamp(-2.5, 2.5).mul(perM).toVar(), room = q.add(par.mul(2.6)).toVar();
    q.addAssign(par.mul(0.2));
    const sof = smoothstep(float(1), fw.y.add(1), q.y).toVar(), jam = smoothstep(float(0.5), fw.x.add(0.5), abs(q.x.sub(0.5))).toVar(), rev = max(sof, jam).toVar();
    q.assign(q.clamp(0, 1));
    const aoW = smoothstep(-0.02, 0.2, q.y.oneMinus()).mul(0.62).add(0.38).mul(smoothstep(-0.02, 0.1, min(q.x, q.x.oneMinus())).mul(0.35).add(0.65)).toVar(), ceil = smoothstep(1.02, fw.y.mul(2).add(1.03), room.y).toVar(), side = smoothstep(0.95, fw.x.mul(2).add(0.96), abs(room.x.sub(0.5))).toVar();
    const ln = (x, w, f) => smoothstep(w.add(f), w, x), gx = abs(fract(q.x.div(sx).add(0.5)).sub(0.5)).mul(sx), gy = abs(fract(q.y.mul(3).add(0.5)).sub(0.5)).div(3), bar = max(ln(gx, float(0.018), fw.x), ln(gy, float(0.012), fw.y).mul(kind.lessThan(2e-3).select(1, 0))).toVar();
    const r2 = fract(rn2.mul(57.31)), cur = float(0), fold = sin(q.x.mul(90).add(rn2.mul(40))).mul(0.12).add(0.62);
    const glow = smoothstep(0, 0.9, q.y).mul(0.75).add(0.35).mul(smoothstep(0.75, 0.1, q.distance(vec2(fract(rn2.mul(91.3)).mul(0.5).add(0.25), 0.86))).mul(1.1).add(0.5));
    const goods = mix(float(1), fract(sin(floor(q.x.mul(22)).mul(12.98).add(floor(q.y.mul(5)).mul(78.2)).add(rn2.mul(99))).mul(43758.5)).mul(0.75).add(0.35), kind.greaterThan(2e-3).select(1, 0).mul(step(q.y, 0.62)));
    const c = tc.rgb.mul(tc.rgb).mul(4).mul(0.55).mul(glow).mul(mix(float(1), fold, cur)).mul(goods).mul(em).mul(mix(float(0.55), float(2), fract(rn2.mul(23.7)).pow(1.6).max(isK))).mul(mix(mix(float(0.82), float(0.52), side), float(1.3), ceil).mul(cur.oneMinus()).add(cur)).mul(aoW.mul(0.5).add(0.5)).toVar();
    const fr = float(1).sub(dot(normalWorld, positionViewDirection.transformDirection ? vec3(0, 0, 1) : vec3(0, 0, 1)).abs()).pow(3).mul(0);
    const pane = floor(q.x.div(sx).add(0.5)).mul(7.3).add(floor(q.y.mul(3).add(0.5)).mul(3.1)).add(rn2.mul(61)), tl = kind.greaterThan(2e-3).select(rn2.mul(0.5), fract(sin(pane).mul(43758.5))), wob = texture(MACRO, positionWorld.xy.mul(0.11).add(rn2)).g, sk = mix(vec3(0.01, 0.013, 0.019), vec3(0.062, 0.082, 0.115), smoothstep(0.35, 1.05, q.y.mul(0.4).add(tl.mul(0.13)).add(wob.mul(0.8)))), _ = 0;
    const isS = kind.greaterThan(2e-3).select(1, 0), W3 = positionWorld;
    const lx = abs(fract(W3.x.mul(1 / 1.35)).sub(0.5)).mul(1.35), ly = q.y.sub(0.8).mul(2.6), lamp = exp(lx.mul(lx).add(ly.mul(ly)).mul(-60)).mul(1.5).add(exp(lx.mul(lx).mul(1.3).add(ly.mul(ly)).mul(-3.2)).mul(0.16)), gx2 = W3.x.mul(3.1), gh = fract(sin(floor(gx2).mul(12.98).add(rn2.mul(77))).mul(43758.5)).mul(0.26).add(0.26), good = smoothstep(0.015, -0.015, q.y.sub(gh)).mul(0.75), rail = smoothstep(0.012, 0, abs(q.y.sub(0.56))).mul(0.6);
    const shopC = vec3(1, 0.52, 0.2).mul(lamp.add(smoothstep(0.2, 1, q.y).mul(0.05)).add(0.012)).mul(good.max(rail).oneMinus()).mul(isS).mul(a1.w).mul(bR).mul(0.85);
    const hw = (k) => fract(rn2.mul(k)), isW = isS.oneMinus(), pm = perM.abs().clamp(0.2, 3), day = mix(sk.add(shopC), vec3(0.085, 0.083, 0.08), bar).toVar(), nc = c.toVar();
    If(isW.greaterThan(0.5), () => {
      const w0 = hw(131.7).toVar(), wA = hw(313.3).toVar(), wB = hw(77.9).toVar(), wC = hw(211.1).toVar(), soft = max(fw.x, fw.y).add(4e-3).toVar(), lit = smoothstep(0.02, 0.2, em).toVar();
      const put = (k, dC, nC) => {
        day.assign(mix(day, dC, k));
        nc.assign(mix(nc, nC, k));
      };
      const ds = smoothstep(0.02, -0.02, abs(room.x.sub(wA)).sub(0.13)).mul(step(room.y, 0.86)), cs = smoothstep(0.02, -0.02, abs(room.x.sub(wC.mul(0.8).add(0.1))).sub(0.17)).mul(step(room.y, wB.mul(0.35).add(0.35)));
      nc.mulAssign(max(ds.mul(0.75), cs.mul(0.62)).mul(bar.oneMinus()).oneMinus());
      const lampD = step(0.8, hw(719.3)).mul(exp(room.sub(vec2(wB.mul(0.6).add(0.2), 0.78)).div(vec2(0.42, 0.36)).length().pow(2).negate()));
      day.addAssign(vec3(1, 0.56, 0.24).mul(lampD).mul(0.16).mul(bar.oneMinus()));
      const oOn = step(0.7, hw(401.3)).toVar(), sd = step(0.5, wC), hx = mix(q.x.oneMinus(), q.x, sd).toVar(), hole = oOn.mul(smoothstep(0.5, float(0.5).sub(fw.x), hx)).toVar(), leaf = oOn.mul(smoothstep(0.115, float(0.115).sub(fw.x), hx)).toVar();
      put(hole.mul(0.93), vec3(0.01, 0.0105, 0.012).add(vec3(1, 0.56, 0.24).mul(lampD).mul(0.22)), nc.add(c.mul(bar).mul(0.9)).mul(1.12));
      put(leaf, mix(vec3(0.16, 0.175, 0.19), vec3(0.1, 0.095, 0.085), smoothstep(0.45, 0.5, abs(fract(q.y.mul(3)).sub(0.5))).max(smoothstep(0.03, 0, hx.sub(0.085).abs()))), vec3(0.035, 0.03, 0.025).add(U.skyR.mul(0.3)));
      const cOn = step(0.32, w0).mul(step(w0, 0.74)).mul(hole.mul(0.6).oneMinus()), wv = sin(q.y.mul(11).add(rn2.mul(60))).mul(0.012), cx = max(smoothstep(wA.mul(0.52).add(0.03).add(soft), wA.mul(0.52).add(0.03), q.x.add(wv)), smoothstep(wB.mul(0.52).add(0.03).add(soft), wB.mul(0.52).add(0.03), q.x.oneMinus().add(wv))).mul(cOn).toVar();
      const fd = sin(q.x.mul(70).add(rn2.mul(40)).add(sin(q.y.mul(3)).mul(0.8))).mul(0.16).add(0.78), cc = mix(mix(vec3(0.3, 0.285, 0.245), vec3(0.1, 0.145, 0.2), step(0.35, wC)), mix(vec3(0.235, 0.105, 0.075), vec3(0.145, 0.165, 0.105), step(0.82, wC)), step(0.62, wC));
      put(cx.mul(0.94), cc.mul(fd).mul(q.y.mul(0.35).add(0.5)), mix(cc.mul(0.02), cc.mul(vec3(1.9, 1.35, 0.85)).mul(em), lit).mul(fd));
      const bOn = step(w0, 0.32), bh = wA.mul(0.78).add(0.08), be = q.y.sub(bh.oneMinus()).add(q.x.sub(0.5).mul(wB.sub(0.5)).mul(0.07)), bl = smoothstep(0, soft, be).mul(bOn).toVar(), bc = mix(vec3(0.31, 0.275, 0.195), vec3(0.115, 0.165, 0.135), step(0.6, wB)).mul(smoothstep(0.034, 0.022, be).mul(-0.45).add(1)).mul(sin(q.y.mul(46)).mul(0.05).add(0.95));
      put(bl.mul(0.96), bc.mul(q.y.mul(0.25).add(0.55)), mix(bc.mul(0.02), bc.mul(vec3(1.7, 1.2, 0.72)).mul(em), lit));
      const tp = step(0.86, hw(643.1)).mul(hole.oneMinus()), tw = float(0.02), tl2 = min(min(abs(q.x.sub(q.y)), abs(q.x.add(q.y).sub(1))), min(abs(q.x.sub(0.5)), abs(q.y.sub(0.5)))), tk = smoothstep(tw.add(soft), tw, tl2).mul(tp);
      put(tk.mul(0.85), vec3(0.33, 0.3, 0.235), vec3(0.03, 0.027, 0.021).add(c.mul(0.35)));
      const pOn = step(0.77, hw(509.7)).toVar(), tt = time.mul(wA.mul(0.25).add(0.18)).add(rn2.mul(90)), ph2 = sin(tt).add(sin(tt.mul(2.3)).mul(0.4)).mul(0.09), pX = mix(float(0.5), mix(float(0.72), float(0.28), sd), oOn).add(ph2), d = vec2(q.x.sub(pX).div(pm.x), q.y.div(pm.y).sub(wB.mul(0.22).add(0.5)).sub(sin(tt.mul(3.1)).mul(0.012))).toVar(), aa = soft.div(pm.y).mul(1.2).add(4e-3);
      const hd = smoothstep(float(1).add(aa.mul(9)), 1, d.div(vec2(0.082, 0.115)).length()), bw = smoothstep(-0.52, -0.12, d.y).mul(-0.055).add(0.225), bd = smoothstep(aa, 0, max(abs(d.x).sub(bw.sub(smoothstep(-0.2, -0.125, d.y).mul(0.13))), d.y.add(0.125))), wvg = step(0.45, wC).mul(smoothstep(-0.1, 0.5, sin(tt.mul(0.9)))), hnd = vec2(sd.mul(2).sub(1).mul(0.27).add(sin(time.mul(5.5).add(rn2.mul(50))).mul(0.06)), 0.06), e0 = vec2(sd.mul(2).sub(1).mul(0.21), -0.26), pa = d.sub(e0), ba = hnd.sub(e0), tl3 = dot(pa, ba).div(dot(ba, ba)).clamp(0, 1), arm = smoothstep(float(0.036).add(aa), 0.036, pa.sub(ba.mul(tl3)).length()).mul(wvg);
      const see = pOn.mul(step(abs(positionWorld.x.sub(BK.kid.x)), 8).mul(step(abs(positionWorld.y.sub(BK.kid.y)), 7)).mul(BK.mask).mul(far).oneMinus()).mul(bl.oneMinus()).mul(cx.mul(0.85).oneMinus()).mul(mix(bar.oneMinus(), 1, hole)).mul(mix(float(0.62), 1, hole)).toVar(), clo = mix(mix(vec3(0.1, 0.14, 0.22), vec3(0.29, 0.27, 0.23), step(0.4, wA)), vec3(0.24, 0.07, 0.06), step(0.8, wA)), hr = smoothstep(0.012, 0.03, d.y.add(abs(d.x).mul(0.25)));
      put(bd.max(arm.mul(step(tl3, 0.72))).mul(see), clo.mul(0.62), clo.mul(0.05).add(vec3(0.012, 9e-3, 6e-3).mul(em)));
      put(hd.max(arm.mul(step(0.72, tl3))).mul(see), mix(vec3(0.3, 0.2, 0.14), vec3(0.016, 0.014, 0.013), hr.mul(hd)), vec3(0.03, 0.02, 0.013));
      const gx3 = q.x.div(pm.x).mul(3.4).add(rn2.mul(9)), gi = floor(gx3), gf = fract(gx3).sub(0.5).div(3.4), gy2 = q.y.div(pm.y), gh1 = hash(gi.add(rn2.mul(255).floor().mul(17))), pot = step(0.76, hw(823.9)).mul(step(0.45, gh1)), pt = smoothstep(aa, 0, max(abs(gf).sub(gy2.mul(0.16).add(0.045)), gy2.sub(0.13))), lf = smoothstep(0.02, -0.02, vec2(gf, gy2.sub(0.23)).length().sub(texture(MACRO, vec2(gx3.mul(0.31), gy2.mul(1.6))).a.mul(0.16).add(0.035)));
      put(lf.mul(pot).mul(0.95), vec3(0.06, 0.085, 0.035), vec3(0.01, 0.012, 6e-3));
      put(pt.mul(pot), vec3(0.2, 0.095, 0.055), vec3(0.02, 0.011, 7e-3));
      const cl2 = step(0.9, hw(941.3)), ly2 = q.y.sub(0.8).add(sin(q.x.mul(3.14)).mul(0.03)), ci2 = floor(q.x.mul(4)), ch = hash(ci2.add(rn2.mul(255).floor().mul(31)).add(700)), cw = smoothstep(0.4, 0.36, abs(fract(q.x.mul(4)).sub(0.5))).mul(smoothstep(soft, 0, ly2)).mul(smoothstep(ch.mul(-0.35).sub(0.18).sub(soft), ch.mul(-0.35).sub(0.18), ly2));
      put(cw.mul(cl2), mix(mix(vec3(0.3, 0.31, 0.32), vec3(0.09, 0.13, 0.22), step(0.4, ch)), vec3(0.25, 0.09, 0.08), step(0.75, ch)).mul(0.75), vec3(0.02));
    });
    c.assign(nc);
    const nS = tc.rgb.mul(tc.rgb).mul(4).mul(1.1).mul(em).mul(lamp.mul(1.15).add(smoothstep(0, 1, q.y).mul(0.26)).add(0.1)).mul(good.mul(1.2).max(rail).oneMinus()), cn2 = mix(c, nS, isS);
    const nr = vec3(0.05, 0.034, 0.02).mul(U.lit).mul(bR).mul(smoothstep(0.75, 0, q.y).mul(0.75).add(0.16)).mul(wob.mul(1.3).add(0.25)).mul(tl.mul(0.4).add(0.8));
    const gl = mix(mix(cn2.add(nr).add(U.skyR.mul(0.35).mul(q.y.mul(0.6).add(0.5)).mul(aoW)).add(fr), U.skyR.mul(0.18).mul(aoW), bar), day.mul(aoW), U.day), rv = mix(U.skyR.mul(0.1).add(cn2.mul(0.1)), mix(vec3(0.105, 0.088, 0.07), vec3(0.034, 0.031, 0.03), sof), U.day);
    return vec4(mix(gl, rv, rev), 1);
  })();
  return m;
}
function signMaterial() {
  const m = new MeshBasicNodeMaterial({ transparent: true, depthWrite: false, blending: CustomBlending, blendSrc: OneFactor, blendDst: OneMinusSrcAlphaFactor, blendEquation: AddEquation, side: DoubleSide });
  m.name = "sign";
  m.mrtNode = mrt({ normal: vec4(0) });
  const a0 = varying(attribute("aux0", "vec4")), a1 = varying(attribute("aux1", "vec4")), tc = varying(attribute("tint", "vec4"));
  m.colorNode = Fn(() => {
    const d = texture(SIGN, uv$1()).r.sub(0.5).mul(48).toVar(), fw = fwidth(d).max(0.35).toVar();
    const st = a0.x.mul(255).round(), bk = varying(attribute("bk", "vec2")), isHot = step(5.9, bk.y).toVar(), sk = positionWorld.z.greaterThan(100).select(bk.y.sub(1).abs().lessThan(0.5).select(hallK(positionWorld.x), bk.y.sub(2).abs().lessThan(0.5).select(BK.jin, isHot.greaterThan(0.5).select(HOTELK, bankAt(bk.x).r))), 1).toVar();
    const tube = smoothstep(fw.add(1.5), float(0.6), abs(d.sub(0.6))), core = smoothstep(fw.negate(), fw, d.sub(2.4)).mul(0.2), halo = smoothstep(-20, 2, d).pow(3).mul(0.05), solid = smoothstep(fw.negate(), fw, d);
    const fl = sin(time.mul(a1.z.mul(30).add(7))).mul(sin(time.mul(a1.z.mul(11).add(3)))).mul(0.05).add(0.97).mul(a1.x.greaterThan(0.01).select(step(0.12, fract(time.mul(0.7).add(a1.z))), 1));
    const L = mix(tube.add(core), solid, st.greaterThan(0.5).select(1, 0)).add(halo);
    const tc2 = tc.rgb.mul(2);
    const lit = mix(tc2.mul(tc2).mul(0.35).add(tc2.mul(0.65)), vec3(1), tube.mul(0.05)).mul(L).mul(fl).mul(a1.w).mul(U.neon).mul(sk).mul(2.1), da = solid.mul(0.9).mul(U.day).toVar(), dc = mix(vec3(dot(tc2, vec3(0.3, 0.59, 0.11))), tc2, 0.55).mul(0.1).add(0.035).mul(tube.mul(0.7).add(0.6)).mul(skyline(positionWorld).mul(1.7).add(0.55));
    return vec4(lit.add(dc.mul(da)), da);
  })();
  return m;
}
function glowMaterial() {
  const m = new MeshBasicNodeMaterial({ side: DoubleSide });
  m.name = "glow";
  const a0 = varying(attribute("aux0", "vec4")), a1 = varying(attribute("aux1", "vec4")), tc = varying(attribute("tint", "vec4"));
  m.colorNode = Fn(() => {
    const ty = a0.x.mul(255).round();
    uv$1().sub(0.5).length().greaterThan(0.5).and(ty.greaterThan(0.5)).and(ty.lessThan(1.5)).discard();
    const rim = normalWorld.z.abs().mul(0.4).add(0.6).mul(mix(float(1), ty.greaterThan(1.5).select(normalWorld.y.mul(0.42).add(0.58), 0.55), U.day));
    return vec4(tc.rgb.mul(2).mul(a1.w).mul(U.neon).mul(bankR()).mul(ty.greaterThan(0.5).select(6.5, 2.6)).mul(rim).add(U.skyR.mul(0.3)), 1);
  })();
  return m;
}
function emberMaterial() {
  const m = new MeshBasicNodeMaterial();
  m.name = "ember";
  const a1 = varying(attribute("aux1", "vec4"));
  m.colorNode = Fn(() => {
    const p = positionWorld, n2 = texture(MACRO, p.xz.mul(0.55).add(p.y.mul(0.7))).toVar(), n22 = texture(MACRO, p.xz.mul(0.13).add(vec2(time.mul(0.035), time.mul(-0.05)))).g;
    const cr = smoothstep(0.36, 0.8, n2.g.mul(0.6).add(n2.a.mul(0.25)).add(n22.mul(0.35))).mul(a1.w).toVar();
    return vec4(vec3(0.012, 0.01, 9e-3).add(vec3(1, 0.2, 0.022).mul(cr.mul(cr)).mul(3.4)).add(vec3(1, 0.55, 0.16).mul(cr.pow(5)).mul(1.6)).mul(U.em), 1);
  })();
  return m;
}

// src/world/rel/light.js
var NL = 12;
var FR = new Frustum();
var FM = new Matrix4();
var FS = new Sphere();
var CH = { k: uniform(0), lo: uniform(0.01), hi: uniform(0.1), cap: uniform(0), sil: uniform(0), tint: uniform(new Color(0.5, 0.92, 1.75)) };
var chill = (E2, ref) => {
  const y2 = dot(E2, vec3(0.3, 0.59, 0.11)).toVar();
  const t2 = smoothstep(CH.hi, CH.lo, ref ?? y2).toVar();
  return mix(E2, mix(vec3(1.1, 0.97, 0.88), CH.tint, smoothstep(0.42, 1, t2)).mul(y2).mul(mix(float(0.8), float(1), smoothstep(0.45, 1, t2))), CH.k.mul(smoothstep(0, 0.62, t2))).div(y2.mul(CH.cap).add(1));
};
var murk = (E2) => {
  const y2 = dot(E2, vec3(0.3, 0.59, 0.11)).toVar();
  return mix(E2, vec3(1.12, 0.97, 0.86).mul(y2), CH.k.mul(smoothstep(0.55, 0.03, y2)).mul(0.82));
};
var half = DataUtils.toHalfFloat;
function makeProbeTex(nx, ny, nz) {
  const t2 = new Data3DTexture(new Uint16Array(nx * ny * nz * 3 * 4), nx, ny, nz * 3);
  t2.type = HalfFloatType;
  t2.format = RGBAFormat;
  t2.minFilter = t2.magFilter = LinearFilter;
  t2.wrapS = t2.wrapT = t2.wrapR = ClampToEdgeWrapping;
  t2.unpackAlignment = 1;
  t2.generateMipmaps = false;
  t2.needsUpdate = true;
  return t2;
}
function fillProbe(t2, { sky = [0.02, 0.025, 0.035], ground = [0.012, 0.01, 8e-3], dir = [0, 0, 0], dirCol = [0, 0, 0] }) {
  const d = t2.image.data, n2 = t2.image.width * t2.image.height * (t2.image.depth / 3);
  for (let i = 0; i < n2; i++) {
    const A = [0, 1, 2].map((k) => (sky[k] + ground[k]) / 2 + dirCol[k] * 0.5), By = [0, 1, 2].map((k) => (sky[k] - ground[k]) / 2 + dirCol[k] * dir[1] * 0.5), Bx = dirCol.map((c) => c * dir[0] * 0.5), Bz = dirCol.map((c) => c * dir[2] * 0.5);
    const s = [[A[0], A[1], A[2], Bx[0]], [Bx[1], Bx[2], By[0], By[1]], [By[2], Bz[0], Bz[1], Bz[2]]];
    for (let k = 0; k < 3; k++) for (let c = 0; c < 4; c++) d[(i + k * n2) * 4 + c] = half(s[k][c]);
  }
  t2.needsUpdate = true;
}
function coldVolume(tex2) {
  const v = { tex: texture3D(tex2), min: uniform(new Vector3(-1, -1, -1)), max: uniform(new Vector3(1, 1, 1)) };
  v.set = (t2, mn2, mx) => {
    v.tex.value = t2;
    v.min.value.set(...mn2);
    v.max.value.set(...mx);
  };
  v.at = (P) => v.tex.sample(P.sub(v.min).div(v.max.sub(v.min)).clamp(1e-3, 0.999)).level(0);
  return v;
}
var flatCold = (a = 0.03, y2 = 0.03) => {
  const t2 = new Data3DTexture(new Uint16Array(32), 2, 2, 2);
  for (let i = 0; i < 8; i++) {
    t2.image.data[i * 4] = half(a);
    t2.image.data[i * 4 + 2] = half(y2);
  }
  t2.type = HalfFloatType;
  t2.format = RGBAFormat;
  t2.minFilter = t2.magFilter = LinearFilter;
  t2.wrapS = t2.wrapT = t2.wrapR = ClampToEdgeWrapping;
  t2.unpackAlignment = 1;
  t2.needsUpdate = true;
  return t2;
};
var MOON = new Vector3(0.3, 0.78, -0.56).normalize();
function probeVolume(tex2, min2, max_, res) {
  const v = { tex: texture3D(tex2), min: uniform(new Vector3(...min2)), max: uniform(new Vector3(...max_)), res: uniform(new Vector3(...res)) };
  v.set = (t2, mn2, mx, r) => {
    v.tex.value = t2;
    v.min.value.set(...mn2);
    v.max.value.set(...mx);
    v.res.value.set(...r);
  };
  const uvw = (P) => {
    const h = vec3(0.5).div(v.res);
    return P.sub(v.min).div(v.max.sub(v.min)).clamp(h, h.oneMinus());
  }, slab = (q, k) => v.tex.sample(vec3(q.xy, q.z.add(k).div(3))).level(0);
  v.uvw = uvw;
  v.L0 = (P) => slab(uvw(P), 0).rgb;
  v.all = (P) => {
    const q = uvw(P).toVar();
    const a = slab(q, 0).toVar(), b = slab(q, 1).toVar(), c = slab(q, 2).toVar();
    return { L0: a.rgb, X: vec3(a.w, b.x, b.y), Y: vec3(b.z, b.w, c.x), Z: c.yzw };
  };
  v.inside = (P, f = 0.6) => {
    const a = P.sub(v.min), b = v.max.sub(P), m = a.x.min(a.y).min(a.z).min(b.x).min(b.y).min(b.z);
    return smoothstep(0, f, m);
  };
  return v;
}
var WorldLightNode = class extends AnalyticLightNode {
  static get type() {
    return "DuianWorldLightNode";
  }
  update() {
  }
  setup(builder) {
    const L = this.light, R = builder.context.reflectedLight, node = this, stat = !!builder.material.dwStatic;
    R.directDiffuse.addAssign(vec3(0));
    R.directSpecular.addAssign(vec3(0));
    if (!builder.material.dwNoProbe) {
      const bake = stat ? varying(Fn(() => {
        const a4 = attribute("lN", "vec4"), b4 = attribute("lB", "vec4"), a = a4.rgb, b = b4.rgb, c = attribute("lD", "vec4").rgb;
        const cd = a4.w.mul(a4.w).mul(L.w.x).add(b4.w.mul(b4.w).mul(L.w.y)).mul(2);
        return vec4(a.mul(a).mul(L.w.x).add(b.mul(b).mul(L.w.y)).add(c.mul(c).mul(L.w.z)).mul(64).mul(sin(time.mul(6.7).add(positionWorld.x.mul(0.31))).mul(sin(time.mul(3.9).sub(positionWorld.z.mul(0.27)))).add(sin(time.mul(15.1).add(positionWorld.x.add(positionWorld.z).mul(0.5))).mul(0.35)).mul(L.flick).add(1)).mul(positionWorld.z.greaterThan(66).select(mix(vec3(0.035, 0.036, 0.045), vec3(1), max(bankAt(positionWorld.x).r, L.w.z)), vec3(1))), cd);
      })()) : null;
      const cSpec = property("vec3", "dwColdS");
      const e = Fn(() => {
        const N2 = normalWorld.toVar(), G = normalWorldGeometry.toVar(), P = positionWorld.add(G.mul(0.3)).toVar(), L0 = vec3().toVar(), X2 = vec3().toVar(), Y = vec3().toVar(), Z = vec3().toVar();
        If(L.inV.inside(P).greaterThan(0.5), () => {
          const i = L.inV.all(P);
          L0.assign(i.L0);
          X2.assign(i.X);
          Y.assign(i.Y);
          Z.assign(i.Z);
        }).Else(() => {
          const o = L.outV.all(P);
          L0.assign(o.L0);
          X2.assign(o.X);
          Y.assign(o.Y);
          Z.assign(o.Z);
        });
        const ev = (n2) => max(L0.add(X2.mul(n2.x)).add(Y.mul(n2.y)).add(Z.mul(n2.z)), L0.mul(0.12)).max(1e-5);
        const E2 = vec3().toVar();
        const mv = vec3(MOON.x, MOON.y, MOON.z), nq = float(1).toVar(), yP = float(0).toVar(), cold = float(0).toVar();
        if (stat) cold.assign(bake.w.mul(clamp(dot(N2, mv).max(0).add(0.45).div(dot(G, mv).max(0).add(0.45)), 0.65, 1.4)));
        else {
          const q2 = vec4().toVar();
          If(L.inV.inside(P).greaterThan(0.5), () => {
            q2.assign(L.coI.at(P));
          }).Else(() => {
            q2.assign(L.coO.at(P));
          });
          cold.assign(max(q2.x.add(dot(q2.yzw, N2)), q2.x.mul(0.15)));
        }
        if (stat) E2.assign(bake.rgb.mul(clamp(dot(ev(N2), vec3(0.3, 0.59, 0.11)).div(dot(ev(G), vec3(0.3, 0.59, 0.11)).max(1e-5)), 0.55, 1.5).mul(0.75).add(0.25)));
        else E2.assign(ev(N2));
        E2.mulAssign(L.probeK);
        const yr = dot(E2, vec3(0.3, 0.59, 0.11)).toVar();
        if (stat) If(L.inV.inside(P).greaterThan(0.5), () => {
          yr.assign(mix(yr, dot(ev(G).mul(L.probeK), vec3(0.3, 0.59, 0.11)), 0.92));
        });
        E2.assign(chill(E2, yr));
        If(L.inV.inside(P).greaterThan(0.5), () => {
          E2.mulAssign(L.inD);
        }).Else(() => {
          E2.mulAssign(L.outK);
          E2.mulAssign(L.outC);
          if (stat) If(positionWorld.z.greaterThan(66), () => {
            E2.mulAssign(mix(vec3(1), SUN.amb, SUN.on));
            E2.addAssign(vec3(0.03, 52e-4, 2e-3).mul(BK.red).mul(N2.z.negate().max(0).mul(0.8).add(N2.y.max(0).mul(0.35)).add(0.05)));
          });
        });
        if (stat) yP.assign(dot(E2, vec3(0.3, 0.59, 0.11)));
        E2.addAssign(L.cold.mul(cold));
        {
          const up = N2.y.mul(0.5).add(0.5), rim = float(1).sub(dot(normalView, positionViewDirection).clamp()).pow(3);
          E2.addAssign(L.fill.mul(up.mul(0.75).add(0.25)).mul(stat || builder.material.dwProp ? float(1) : mix(L.body.add(1), float(0.68), CH.sil.mul(smoothstep(4, 11, positionView.z.negate())))));
          if (!stat && !builder.material.dwProp) {
            const bk = positionWorld.sub(cameraPosition).normalize(), lk = L.inV.inside(P).greaterThan(0.5).select(L.inD, L.outK);
            E2.addAssign(ev(bk).mul(L.probeK).mul(lk).mul(rim).mul(smoothstep(2.5, 7, positionView.z.negate())).mul(1.15));
          }
          E2.addAssign(L.fill2.mul(dot(N2, L.fdir).mul(0.5).add(0.5).clamp(0, 1).pow(2.2)));
          E2.addAssign(L.fill.add(L.fill2).mul(rim).mul(1.6));
          E2.addAssign(L.rimC.mul(rim).mul(dot(N2, L.fdir).mul(0.7).add(0.3).clamp(0, 1)).mul(stat ? float(0.35) : float(1)));
          If(L.nearC.r.add(L.nearC.b).greaterThan(0), () => {
            const vz = positionView.length(), nk = smoothstep(L.nearR.y, L.nearR.x, vz).toVar();
            E2.addAssign(L.nearC.mul(nk).mul(rim.mul(1.5).add(up.mul(up).mul(0.55)).add(stat ? 0.1 : 0.16)));
          });
          const yf = dot(E2, vec3(0.3, 0.59, 0.11)).toVar();
          if (stat) If(L.inV.inside(P).greaterThan(0.5), () => {
            yf.assign(yr);
          });
          E2.addAssign(L.flr.xyz.mul(exp(yf.div(L.flr.w).negate())).mul(dot(N2, vec3(0.42, 0.52, 0.74)).mul(0.5).add(0.5).pow(2).mul(1.1).add(0.14)));
        }
        const lum = vec3(0.3, 0.59, 0.11), d = vec3(dot(X2, lum), dot(Y, lum), dot(Z, lum)).toVar(), dl = d.length().max(1e-5).toVar(), foc = dl.div(dot(L0, lum).max(1e-5)).clamp(0, 1);
        const l = cameraViewMatrix.mul(vec4(d.div(dl), 0)).xyz, h = l.add(positionViewDirection).normalize(), nh = dot(normalView, h).clamp(), nl = dot(normalView, l).clamp(), a = roughness.mul(roughness).max(0.02), a2 = a.mul(a), q = nh.mul(nh).mul(a2.sub(1)).add(1), D2 = a2.div(q.mul(q).mul(3.1416));
        const ml = cameraViewMatrix.mul(vec4(mv, 0)).xyz, mh = ml.add(positionViewDirection).normalize(), mn2 = dot(normalView, mh).clamp(), mq = mn2.mul(mn2).mul(a2.sub(1)).add(1), mD = a2.div(mq.mul(mq).mul(3.1416)).min(16).mul(dot(normalView, ml).clamp()).mul(0.25);
        cSpec.assign(L.cold.mul(cold).mul(mD));
        if (stat) If(L.nearC.r.add(L.nearC.b).greaterThan(0), () => {
          nq.assign(yP.div(dot(E2, lum).max(1e-5)).clamp(0, 1));
        });
        return vec4(E2, D2.min(24).mul(nl).mul(foc).mul(0.25).mul(nq));
      })().toVar();
      builder.context.irradiance.addAssign(e.rgb);
      R.indirectSpecular.addAssign(e.rgb.mul(e.a).add(cSpec).mul(specularColor));
    }
    Loop(stat ? L.nDyn : L.count, ({ i }) => {
      const p = L.pos.element(i).toVar(), c = L.col.element(i).toVar(), s = L.dir.element(i).toVar(), v = p.xyz.sub(positionWorld).toVar(), d2 = dot(v, v);
      If(d2.lessThan(p.w.mul(p.w)), () => {
        const gn = stat ? dot(normalWorldGeometry, v).toVar() : null, lv = cameraViewMatrix.mul(vec4(stat ? v.add(normalWorldGeometry.mul(float(0.75).sub(gn).max(0))) : v, 0)).xyz, cone = smoothstep(s.w, s.w.add(0.12), dot(v.normalize().negate(), s.xyz)).max(s.w.lessThan(-0.99).select(1, 0)).mul(stat ? smoothstep(0, 0.25, dot(normalWorldGeometry, v.normalize())) : float(1));
        const sp0 = R.directSpecular.toVar();
        builder.lightsNode.setupDirectLight(builder, node, directPointLight({
          color: c.rgb.mul(cone).mul(d2.div(d2.add(0.35))).mul(stat ? vec3(1) : int(i).lessThan(L.nDyn).select(vec3(1), L.probeK).mul(L.xk.element(i).y)),
          /* 光源有大小,贴着也不死白;烘过的灯照人时和墙乘同一个系数 */
          lightVector: lv,
          cutoffDistance: p.w,
          decayExponent: float(2)
        }));
        R.directSpecular.assign(mix(sp0, R.directSpecular, L.xk.element(i).z));
      });
    });
    if (stat) If(SUN.on.greaterThan(0).and(positionWorld.z.greaterThan(66)), () => {
      const ds = vec3(SUN.dir.x, SUN.dir.y, SUN.dir.z);
      If(dot(normalWorldGeometry, ds).greaterThan(0), () => {
        builder.lightsNode.setupDirectLight(builder, node, { lightDirection: cameraViewMatrix.mul(vec4(ds, 0)).xyz.normalize(), lightColor: SUN.col.mul(sunVis()).toVar() });
      });
    });
    if (stat) If(roughness.lessThan(0.55), () => {
      const al = roughness.mul(roughness).max(0.012).toVar(), a2 = al.mul(al).toVar(), nv = dot(normalView, positionViewDirection).clamp(0.02, 1).toVar();
      Loop({ start: L.nDyn, end: L.count, type: "int", condition: "<" }, ({ i }) => {
        const p = L.pos.element(i).toVar(), c = L.col.element(i), v = p.xyz.sub(positionWorld).toVar(), d2 = dot(v, v).toVar(), rr = p.w.mul(1.8);
        If(d2.lessThan(rr.mul(rr)), () => {
          const l = cameraViewMatrix.mul(vec4(v, 0)).xyz.normalize().toVar(), h = l.add(positionViewDirection).normalize().toVar(), nl = dot(normalView, l).clamp().toVar(), nh = dot(normalView, h).clamp(), q = nh.mul(nh).mul(a2.sub(1)).add(1), D2 = a2.div(q.mul(q).mul(3.1416)).min(60), vh = dot(positionViewDirection, h).clamp(), F = specularColor.add(specularColor.oneMinus().mul(float(1).sub(vh).pow(5))), G = float(0.5).div(nl.mul(nv.mul(al.oneMinus()).add(al)).add(nv.mul(nl.mul(al.oneMinus()).add(al))).max(0.01));
          R.directSpecular.addAssign(c.rgb.mul(L.xk.element(i).z).mul(F).mul(D2.mul(G).mul(nl)).div(d2.max(0.3)).mul(smoothstep(rr.mul(rr), 0, d2)));
        });
      });
    });
  }
};
var WorldLight = class extends Light {
  constructor() {
    super(16777215, 1);
    this.type = "WorldLight";
    this.isWorldLight = true;
    this._lightNode = WorldLightNode;
    this.probeK = uniform(new Color(1, 1, 1));
    this.outK = uniform(1);
    this.outC = uniform(new Color(1, 1, 1));
    this.nearC = uniform(new Color(0, 0, 0));
    this.nearR = uniform(new Vector2(1.6, 3.8));
    this.fill = uniform(new Color(0, 0, 0));
    this.fill2 = uniform(new Color(0, 0, 0));
    this.inD = uniform(1);
    this.flr = uniform(new Vector4(0, 0, 0, 0.1));
    this.rimC = uniform(new Color(0, 0, 0));
    this.fdir = uniform(new Vector3(-1, 0.1, 0));
    this.flick = uniform(0);
    this.cold = uniform(new Color(0, 0, 0));
    this.coO = coldVolume(flatCold(0.1, 0.08));
    this.coI = coldVolume(flatCold(4e-3, 2e-3));
    this.w = uniform(new Vector3(1, 0, 0));
    this.nDyn = uniform(0, "int");
    this.count = uniform(0, "int");
    this.pos = uniformArray(Array.from({ length: NL }, () => new Vector4(0, 0, 0, 1)), "vec4");
    this.col = uniformArray(Array.from({ length: NL }, () => new Vector4()), "vec4");
    this.xk = uniformArray(Array.from({ length: NL }, () => new Vector4(1, 1, 1, 1)), "vec4");
    this.body = uniform(0);
    this.dir = uniformArray(Array.from({ length: NL }, () => new Vector4(0, -1, 0, -1)), "vec4");
    this.outT = makeProbeTex(2, 2, 2);
    this.inT = makeProbeTex(2, 2, 2);
    fillProbe(this.outT, {});
    fillProbe(this.inT, {});
    this.outV = probeVolume(this.outT, [-110, -3, -70], [90, 24, 70], [2, 2, 2]);
    this.inV = probeVolume(this.inT, [-0.2, -0.3, -0.2], [26.4, 13.5, 54], [2, 2, 2]);
    this.pool = /* @__PURE__ */ new Set();
  }
  // 灯:{p:Vector3, r 半径, c:[r,g,b](坎德拉), dir?, cos?, pri?, static?}。每帧按「离镜头多近、多亮」挑前 NL 盏
  add(o) {
    const l = { p: new Vector3(), r: 12, c: [1, 1, 1], k: 1, on: true, pri: 1, ...o };
    if (Array.isArray(o.p)) l.p = new Vector3(...o.p);
    if (Array.isArray(o.dir)) l.dir = new Vector3(...o.dir).normalize();
    this.pool.add(l);
    return l;
  }
  remove(l) {
    this.pool.delete(l);
  }
  update(cam, cull) {
    const c = cam.position, S2 = [];
    for (const l of this.pool) {
      if (!l.on || l.k <= 0) continue;
      const d = l.p.distanceTo(c), e = (l.c[0] * 0.3 + l.c[1] * 0.59 + l.c[2] * 0.11) * l.k;
      if (d > l.r + 90) continue;
      S2.push([e * l.pri / (4 + Math.max(0, d - l.r * 0.5) ** 2), l]);
    }
    S2.sort((a, b) => b[0] - a[0]);
    let n2 = Math.min(NL, S2.length);
    S2.length = n2;
    if (cull) {
      cam.updateMatrixWorld();
      FR.setFromProjectionMatrix(FM.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse));
      let j = 0;
      for (const x of S2) {
        const l = x[1], r = l.r * 1.8 + 0.3;
        FS.center.copy(l.p);
        FS.radius = r;
        if (l.p.z + r > 66 || FR.intersectsSphere(FS)) S2[j++] = x;
      }
      n2 = S2.length = j;
    }
    S2.sort((a, b) => (a[1].baked ? 1 : 0) - (b[1].baked ? 1 : 0));
    let nd = 0;
    while (nd < n2 && !S2[nd][1].baked) nd++;
    this.nDyn.value = nd;
    for (let i = 0; i < n2; i++) {
      const l = S2[i][1];
      this.pos.array[i].set(l.p.x, l.p.y, l.p.z, l.r);
      this.col.array[i].set(l.c[0] * l.k, l.c[1] * l.k, l.c[2] * l.k, 0);
      this.xk.array[i].set(l.air ?? 1, l.dk ?? 1, l.sk ?? 1, 1);
      l.dir ? this.dir.array[i].set(l.dir.x, l.dir.y, l.dir.z, l.cos ?? 0.5) : this.dir.array[i].set(0, -1, 0, -1);
    }
    this.count.value = n2;
  }
};
var KS = { pos: uniform(new Vector3(0, 99, 0)), size: uniform(0.6), near: uniform(1), far: uniform(100), tan: uniform(1), nf: uniform(0) };
var softShadow = Fn(({ depthTexture, shadowCoord }) => {
  const T = texture(depthTexture), c = shadowCoord.toVar(), lin = (z) => KS.near.mul(KS.far).div(KS.far.sub(z.mul(KS.far.sub(KS.near))).max(1e-4)), dz = (d) => KS.far.div(KS.far.sub(KS.near)).mul(float(1).sub(KS.near.div(d.max(KS.near))));
  const dr = lin(c.z).toVar(), a0 = interleavedGradientNoise(screenCoordinate.xy).add(KS.nf.mul(0.61803399)).fract().mul(6.2831853).toVar(), wide = float(1).div(dr.mul(KS.tan).mul(2)).toVar(), R = KS.size.mul(0.55).mul(wide).clamp(15e-4, 0.07).toVar(), s = float(0).toVar(), n2 = float(0).toVar(), dim = vec2(T.size(int(0))).toVar(), vis = float(1).toVar();
  const face = dot(normalWorldGeometry, KS.pos.sub(positionWorld).normalize()).toVar();
  If(face.greaterThan(0).and(c.xy.sub(0.5).length().lessThan(0.505)).and(c.z.lessThan(1)), () => {
    Loop(9, ({ i }) => {
      const r = float(i).add(0.5).div(9).sqrt().mul(R), a = float(i).mul(2.3999632).add(a0), q = c.xy.add(vec2(a.cos(), a.sin()).mul(r)).clamp(0, 0.9999), d = lin(T.load(ivec2(q.mul(dim)))).toVar();
      If(d.lessThan(dr.sub(r.div(wide).mul(0.34).add(0.02))), () => {
        s.addAssign(d);
        n2.addAssign(1);
      });
    });
    If(n2.greaterThan(8.5), () => {
      vis.assign(0);
    }).ElseIf(n2.greaterThan(0.5), () => {
      const db = s.div(n2), pw = KS.size.mul(dr.sub(db)).div(db.max(0.2)).mul(0.5), rr = pw.mul(wide).clamp(float(0.9).div(dim.x), 0.05).toVar(), v = float(0).toVar();
      Loop(12, ({ i }) => {
        const r = float(i).add(0.5).div(12).sqrt().mul(rr), a = float(i).mul(2.3999632).add(a0.add(1.7)), z = dz(dr.sub(r.div(wide).mul(0.34).add(0.015)));
        v.addAssign(texture(depthTexture, c.xy.add(vec2(a.cos(), a.sin()).mul(r))).compare(z));
      });
      vis.assign(v.div(12));
    });
  });
  return vis.mul(smoothstep(0, 0.14, face));
});

export {
  ktx2,
  SUN,
  skyline,
  bakeSun,
  BK,
  bankAt,
  tagSigns,
  makeBank,
  LAY,
  U,
  MACRO,
  layerFiles,
  loadTex,
  moreTex,
  bigTex,
  uberMaterial,
  windowMaterial,
  signMaterial,
  glowMaterial,
  emberMaterial,
  CH,
  chill,
  murk,
  fillProbe,
  flatCold,
  WorldLight,
  KS,
  softShadow
};
/*! Bundled license information:

three/build/three.webgpu.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
//# sourceMappingURL=chunk-VBSVY243.js.map
