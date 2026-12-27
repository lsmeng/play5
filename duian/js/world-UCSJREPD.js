import {
  BK,
  CH,
  KS,
  LAY,
  MACRO,
  SUN,
  U,
  WorldLight,
  bakeSun,
  bankAt,
  bigTex,
  chill,
  emberMaterial,
  fillProbe,
  flatCold,
  glowMaterial,
  layerFiles,
  loadTex,
  makeBank,
  moreTex,
  murk,
  signMaterial,
  skyline,
  softShadow,
  tagSigns,
  uberMaterial,
  windowMaterial
} from "./chunk-VBSVY243.js";
import {
  aux,
  loadGeo,
  loadProbes,
  meshGeo,
  weld
} from "./chunk-2EVZ6H6L.js";
import "./chunk-XZBPZMTQ.js";
import {
  BackSide,
  BlendMode,
  BoxGeometry,
  Break,
  BufferAttribute,
  BufferGeometry,
  Color,
  CustomBlending,
  DataTexture,
  DataUtils,
  DepthTexture,
  DoubleSide,
  DynamicDrawUsage,
  Euler,
  Float32BufferAttribute,
  FloatType,
  Fn,
  FrontSide,
  Group,
  HalfFloatType,
  IcosahedronGeometry,
  If,
  InstancedBufferAttribute,
  InstancedBufferGeometry,
  InstancedInterleavedBuffer,
  InstancedMesh,
  InterleavedBuffer,
  InterleavedBufferAttribute,
  LessEqualCompare,
  LinearFilter,
  LinearMipmapLinearFilter,
  Loop,
  Matrix4,
  Mesh,
  MeshBasicNodeMaterial,
  MeshStandardNodeMaterial,
  NoColorSpace,
  Node,
  NodeMaterial,
  NodeUpdateType,
  NormalBlending,
  OnAfterRenderPipeline,
  OnBeforeRenderPipeline,
  OneFactor,
  OneMinusSrcAlphaFactor,
  PI,
  PlaneGeometry,
  QuadMesh,
  Quaternion,
  RGBAFormat,
  RedFormat,
  RenderPipeline,
  RenderTarget,
  RendererUtils,
  RepeatWrapping,
  SRGBColorSpace,
  SphereGeometry,
  SpotLight,
  SrcColorFactor,
  TextureLoader,
  UnsignedByteType,
  Vector2,
  Vector3,
  Vector4,
  ZeroFactor,
  abs,
  acos,
  add,
  agxToneMapping,
  array,
  atan,
  attribute,
  bool,
  cameraPosition,
  cameraViewMatrix,
  clamp,
  context,
  convertToTexture,
  cos,
  cross,
  dot,
  exp,
  float,
  floor,
  fract,
  getNormalFromDepth,
  getScreenPositionFromClip,
  getViewPosition,
  int,
  interleavedGradientNoise,
  isBackgroundDepth,
  ivec2,
  lightShadowMatrix,
  luminance,
  mat3,
  max,
  min,
  mix,
  mod,
  mrt,
  nodeObject,
  normalView,
  normalize,
  output,
  packNormalToRGB,
  pass,
  passTexture,
  positionGeometry,
  positionPrevious,
  positionWorld,
  pow,
  projectionDepth,
  rand,
  reference,
  reflector,
  rtt,
  safeHalfFloat,
  sample,
  screenCoordinate,
  screenSize,
  screenUV,
  select,
  sin,
  smoothstep,
  sqrt,
  step,
  struct,
  texture,
  textureSize,
  time,
  uniform,
  uniformArray,
  unpackRGBToNormal,
  uv$1,
  varying,
  varyingProperty,
  vec2,
  vec3,
  vec4,
  velocity,
  viewZToOrthographicDepth,
  viewZToPerspectiveDepth,
  workingToColorSpace
} from "./chunk-AUOKWQ6C.js";
import "./chunk-PZ5AY32C.js";

// ../../node_modules/three/examples/jsm/utils/BufferGeometryUtils.js
function mergeGeometries(geometries, useGroups = false) {
  const isIndexed = geometries[0].index !== null;
  const attributesUsed = new Set(Object.keys(geometries[0].attributes));
  const morphAttributesUsed = new Set(Object.keys(geometries[0].morphAttributes));
  const attributes = {};
  const morphAttributes = {};
  const morphTargetsRelative = geometries[0].morphTargetsRelative;
  const mergedGeometry = new BufferGeometry();
  mergedGeometry.morphTargetsRelative = morphTargetsRelative;
  let offset = 0;
  for (let i = 0; i < geometries.length; ++i) {
    const geometry = geometries[i];
    let attributesCount = 0;
    let morphAttributesCount = 0;
    if (isIndexed !== (geometry.index !== null)) {
      console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " + i + ". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.");
      return null;
    }
    for (const name in geometry.attributes) {
      if (!attributesUsed.has(name)) {
        console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " + i + '. All geometries must have compatible attributes; make sure "' + name + '" attribute exists among all geometries, or in none of them.');
        return null;
      }
      if (attributes[name] === void 0) attributes[name] = [];
      attributes[name].push(geometry.attributes[name]);
      attributesCount++;
    }
    if (attributesCount !== attributesUsed.size) {
      console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " + i + ". Make sure all geometries have the same number of attributes.");
      return null;
    }
    if (morphTargetsRelative !== geometry.morphTargetsRelative) {
      console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " + i + ". .morphTargetsRelative must be consistent throughout all geometries.");
      return null;
    }
    for (const name in geometry.morphAttributes) {
      if (!morphAttributesUsed.has(name)) {
        console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " + i + ".  .morphAttributes must be consistent throughout all geometries.");
        return null;
      }
      if (geometry.morphAttributes[name].length !== geometries[0].morphAttributes[name].length) {
        console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " + i + '. All geometries must have the same number of morph targets for the "' + name + '" morph attribute.');
        return null;
      }
      if (morphAttributes[name] === void 0) morphAttributes[name] = [];
      morphAttributes[name].push(geometry.morphAttributes[name]);
      morphAttributesCount++;
    }
    if (morphAttributesCount !== morphAttributesUsed.size) {
      console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " + i + ". Make sure all geometries have the same number of morph attributes.");
      return null;
    }
    if (useGroups) {
      let count;
      if (isIndexed) {
        count = geometry.index.count;
      } else if (geometry.attributes.position !== void 0) {
        count = geometry.attributes.position.count;
      } else {
        console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " + i + ". The geometry must have either an index or a position attribute");
        return null;
      }
      mergedGeometry.addGroup(offset, count, i);
      offset += count;
    }
  }
  if (isIndexed) {
    let indexOffset = 0;
    const mergedIndex = [];
    for (let i = 0; i < geometries.length; ++i) {
      const index = geometries[i].index;
      for (let j = 0; j < index.count; ++j) {
        mergedIndex.push(index.getX(j) + indexOffset);
      }
      indexOffset += geometries[i].attributes.position.count;
    }
    mergedGeometry.setIndex(mergedIndex);
  }
  for (const name in attributes) {
    const mergedAttribute = mergeAttributes(attributes[name]);
    if (!mergedAttribute) {
      console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the " + name + " attribute.");
      return null;
    }
    mergedGeometry.setAttribute(name, mergedAttribute);
  }
  for (const name in morphAttributes) {
    const numMorphTargets = morphAttributes[name][0].length;
    if (numMorphTargets === 0) continue;
    mergedGeometry.morphAttributes = mergedGeometry.morphAttributes || {};
    mergedGeometry.morphAttributes[name] = [];
    for (let i = 0; i < numMorphTargets; ++i) {
      const morphAttributesToMerge = [];
      for (let j = 0; j < morphAttributes[name].length; ++j) {
        morphAttributesToMerge.push(morphAttributes[name][j][i]);
      }
      const mergedMorphAttribute = mergeAttributes(morphAttributesToMerge);
      if (!mergedMorphAttribute) {
        console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the " + name + " morphAttribute.");
        return null;
      }
      mergedGeometry.morphAttributes[name].push(mergedMorphAttribute);
    }
  }
  return mergedGeometry;
}
function mergeAttributes(attributes) {
  let TypedArray;
  let itemSize;
  let normalized;
  let gpuType = -1;
  let arrayLength = 0;
  for (let i = 0; i < attributes.length; ++i) {
    const attribute2 = attributes[i];
    if (TypedArray === void 0) TypedArray = attribute2.array.constructor;
    if (TypedArray !== attribute2.array.constructor) {
      console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.");
      return null;
    }
    if (itemSize === void 0) itemSize = attribute2.itemSize;
    if (itemSize !== attribute2.itemSize) {
      console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.");
      return null;
    }
    if (normalized === void 0) normalized = attribute2.normalized;
    if (normalized !== attribute2.normalized) {
      console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.");
      return null;
    }
    const attributeGpuType = attribute2.isInterleavedBufferAttribute ? FloatType : attribute2.gpuType;
    if (gpuType === -1) gpuType = attributeGpuType;
    if (gpuType !== attributeGpuType) {
      console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.");
      return null;
    }
    arrayLength += attribute2.count * itemSize;
  }
  const array2 = new TypedArray(arrayLength);
  const result = new BufferAttribute(array2, itemSize, normalized);
  let offset = 0;
  for (let i = 0; i < attributes.length; ++i) {
    const attribute2 = attributes[i];
    if (attribute2.isInterleavedBufferAttribute) {
      const tupleOffset = offset / itemSize;
      for (let j = 0, l = attribute2.count; j < l; j++) {
        for (let c = 0; c < itemSize; c++) {
          const value = attribute2.getComponent(j, c);
          result.setComponent(j + tupleOffset, c, value);
        }
      }
    } else {
      array2.set(attribute2.array, offset);
    }
    offset += attribute2.count * itemSize;
  }
  if (gpuType !== void 0) {
    result.gpuType = gpuType;
  }
  return result;
}
var _hashFloat64 = new Float64Array(1);
var _hashInt32 = new Int32Array(_hashFloat64.buffer);

// src/world/rel/lodcut.js
function cut(P2, I, off, n, cell2) {
  const by = /* @__PURE__ */ new Map();
  for (let i = off; i < off + n; i += 3) {
    const a = I[i] * 3, b = I[i + 1] * 3, c = I[i + 2] * 3, k = (Math.floor((P2[a] + P2[b] + P2[c]) / 3 / cell2) + 2048) * 4096 + Math.floor((P2[a + 2] + P2[b + 2] + P2[c + 2]) / 3 / cell2) + 2048;
    let l = by.get(k);
    if (!l) by.set(k, l = []);
    l.push(I[i], I[i + 1], I[i + 2]);
  }
  return [...by.values()];
}

// src/world/rel/lod.js
var D = [3.6, 10, 34, 100];
var T0 = Math.tan(22 * Math.PI / 180);
function makeLod(ctx, CHK, G, net) {
  const api = { on: ctx.url.get("lod") !== "0", ps: [], n: 0, tri: 0 };
  if (!api.on) return api;
  const cam = ctx.camera, last = new Vector3(1e9, 0, 0);
  const K = ctx.q === "ultra" ? 1.6 : ctx.q === "high" ? 1.25 : 1;
  const of = /* @__PURE__ */ new Map();
  {
    let i = 0;
    G.chunks.forEach((c, ci) => c.geos.forEach((g, pi) => of.set(ci + "_" + pi, CHK[i++])));
  }
  net.seg("lod", ["assets/pk/w_l.pk"], async () => {
    const q = await net.pk("assets/pk/w_l.pk", { p: 9, tag: "\u8FDC\u666F" });
    let bad = 0;
    await Promise.all(q.m.L.map((e) => net.slice(() => {
      const m = of.get(e.i + "_" + e.p);
      if (!m) return;
      const g = m.geometry, P2 = g.attributes.position.array, I0 = g.index.array, subs = cut(P2, I0, 0, I0.length, q.m.cell);
      if (subs.length !== e.n.length || subs.some((l, i) => l.length !== e.n[i][0])) {
        bad++;
        return;
      }
      const U2 = I0.constructor, L = q.a[e.a], S2 = [];
      const src0 = new U2(I0.length);
      let p = 0;
      const NL2 = D.length, at = Array(NL2).fill(0);
      for (let k = 1; k < NL2; k++) at[k] = at[k - 1] + e.n.reduce((a, r) => a + r[k], 0);
      subs.forEach((l, i) => {
        const r = e.n[i], mn = [1e9, 1e9, 1e9], mx = [-1e9, -1e9, -1e9];
        for (let j = 0; j < l.length; j++) {
          const v = l[j] * 3;
          for (let k = 0; k < 3; k++) {
            const x = P2[v + k];
            if (x < mn[k]) mn[k] = x;
            if (x > mx[k]) mx[k] = x;
          }
        }
        src0.set(l, p);
        S2.push({ mn, mx, n: r, o: [p, ...at], lv: 0 });
        p += l.length;
        for (let k = 0; k < NL2; k++) at[k] += r[k + 1];
      });
      const idx = new BufferAttribute(new U2(I0.length + (I0.length & 1)), 1);
      idx.array.set(src0);
      idx.setUsage(DynamicDrawUsage);
      g.setIndex(idx);
      g.setDrawRange(0, I0.length);
      api.ps.push({ m, g, idx, S: S2, s: [src0, L, L, L, L], n: I0.length });
    }, 1.2)));
    if (bad) console.warn("[\u573A\u666F] \u8FDC\u770B\u7528\u7684\u7D22\u5F15\u5BF9\u4E0D\u4E0A", bad, "\u5757");
    last.x = 1e9;
  });
  const want = (s, x, y, z, k) => {
    const dx = Math.max(s.mn[0] - x, 0, x - s.mx[0]), dy = Math.max(s.mn[1] - y, 0, y - s.mx[1]), dz = Math.max(s.mn[2] - z, 0, z - s.mx[2]), d = Math.sqrt(dx * dx + dy * dy + dz * dz) * k;
    let v = 0;
    while (v < D.length && d >= D[v]) v++;
    if (v > s.lv && d < D[v - 1] * 1.12) v = Math.max(s.lv, v - 1);
    return v;
  };
  const build = (p) => {
    let o = 0;
    const A2 = p.idx.array;
    for (const s of p.S) {
      const n = s.n[s.lv];
      if (n) {
        A2.set(p.s[s.lv].subarray(s.o[s.lv], s.o[s.lv] + n), o);
        o += n;
      }
    }
    p.g.setDrawRange(0, o);
    p.n = o;
    p.idx.clearUpdateRanges();
    p.idx.addUpdateRange(0, o + (o & 1));
    p.idx.needsUpdate = true;
    api.n++;
  };
  api.full = () => {
    const st = api.step;
    api.step = () => {
    };
    for (const p of api.ps) {
      for (const s of p.S) s.lv = 0;
      build(p);
    }
    return () => {
      api.step = st;
      last.x = 1e9;
    };
  };
  api.step = () => {
    if (!api.ps.length) return;
    const { x, y, z } = cam.position, cine = !!ctx.cine?.on, k = (cine ? Math.tan(cam.fov * Math.PI / 360) / T0 : 1) / K, jump = Math.abs(x - last.x) + Math.abs(y - last.y) + Math.abs(z - last.z) > 2.5;
    last.set(x, y, z);
    let left = jump ? 1e9 : 2;
    for (const p of api.ps) {
      if (!p.m.visible || !p.m.layers.mask) continue;
      let up = false, dn = false;
      for (const s of p.S) {
        const v = s.w = want(s, x, y, z, k);
        if (v < s.lv) up = true;
        else if (v > s.lv) dn = true;
      }
      if (!up && !(dn && left > 0)) continue;
      if (!up) left--;
      for (const s of p.S) s.lv = s.w;
      build(p);
    }
  };
  return api;
}

// src/world/rel/sky.js
var S = { dawn: uniform(0), k: uniform(1), fire: uniform(1), cool: uniform(0), dusk: uniform(0), grey: uniform(0), duskD: uniform(new Vector3(-0.9, 0.087, 0.42).normalize()) };
var lobe = (az, a, w) => {
  const q = fract(az.sub(a).div(6.28318).add(0.5)).sub(0.5).mul(6.28318);
  return exp(q.mul(q).div(w * w).negate());
};
var skyFn = Fn(([d, cl3]) => {
  const e = d.y.max(0), az = atan(d.x, d.z.negate()), low = exp(e.div(-0.22)).toVar(), mid = exp(e.div(-0.7));
  const p = d.xz.div(d.y.max(0).add(0.16)).toVar(), t = time.mul(16e-4), w = texture(MACRO, p.mul(0.09).add(t)).rg.sub(0.5).toVar(), n1 = texture(MACRO, p.mul(0.1).add(w.mul(0.16)).add(vec2(t.mul(2), t))).r, n2 = texture(MACRO, p.mul(0.33).add(w.mul(0.3)).add(vec2(t.mul(3), 0))).g, c = smoothstep(0.22, 0.86, n1.mul(0.68).add(n2.mul(0.32))).toVar();
  const glow = lobe(az, -1.2, 0.9).mul(0.3).add(lobe(az, -0.1, 0.9).mul(0.24)).add(lobe(az, 1.35, 0.45).mul(0.34)).mul(low.mul(low).mul(low).mul(0.9).add(mid.mul(0.025))).mul(S.fire);
  const back = smoothstep(2.2, 3.1, abs(az)).mul(0.018).mul(low);
  const cw = S.cool.mul(smoothstep(0.8, 0.25, d.z.div(d.xz.length().max(0.01)))).toVar();
  const night = mix(vec3(42e-4, 52e-4, 78e-4), vec3(5e-3, 0.0115, 0.0215), cw).mul(mid.mul(0.7).add(1)).mul(c.mul(1.1).add(0.5)).mul(mix(float(1), smoothstep(0.03, 1e-3, glow).mul(0.75).add(0.25), cw)).add(mix(vec3(1, 0.4, 0.13), mix(vec3(0.6, 0.5, 0.43), vec3(1, 0.42, 0.15), smoothstep(4e-3, 0.1, glow)), cw).mul(glow).mul(cw.mul(-0.45).add(1)).mul(c.mul(1.25).add(0.35))).add(vec3(1, 0.58, 0.32).mul(back).mul(c.add(0.5)).mul(BK.avg)).toVar();
  If(BK.red.greaterThan(0), () => {
    night.addAssign(vec3(1, 0.115, 0.03).mul(BK.red).mul(low.mul(0.062).add(mid.mul(0.012))).mul(c.mul(1.5).add(0.22)).mul(d.z.div(d.xz.length().max(0.01)).mul(0.25).add(0.9)));
  });
  If(S.dusk.greaterThan(0), () => {
    const sd2 = dot(d, S.duskD).max(0), az2 = sd2.pow(5), cl4 = c.mul(1.25).add(0.25);
    night.addAssign(mix(vec3(0.034, 0.04, 0.07), vec3(0.185, 0.056, 0.042), low).mul(cl4).mul(S.dusk));
    night.addAssign(vec3(1, 0.145, 0.036).mul(low.mul(0.72).add(mid.mul(0.13))).mul(az2.mul(0.9).add(0.1)).mul(cl4).mul(S.dusk));
    night.addAssign(vec3(1, 0.2, 0.048).mul(sd2.pow(40)).mul(0.62).add(vec3(1, 0.155, 0.028).mul(smoothstep(0.99952, 0.99978, sd2)).mul(5).mul(smoothstep(0.75, 0.35, c).mul(0.7).add(0.3))).mul(S.dusk));
  });
  const sd = vec3(0.8, 0.1, 0.35).normalize(), s = dot(d, sd).max(0), h = exp(e.mul(-2.6)), hl = exp(e.mul(-7));
  const cc = smoothstep(0.3, 0.8, n1.mul(0.55).add(n2.mul(0.45)));
  const dw = mix(vec3(0.4, 0.5, 0.68), vec3(0.62, 0.7, 0.82), h).mul(cc.mul(0.62).add(0.62)).add(vec3(1, 0.6, 0.33).mul(s.pow(6)).mul(1.9).mul(h.mul(0.65).add(0.35)).mul(cc.mul(-0.45).add(1.1))).add(vec3(1, 0.56, 0.34).mul(s.mul(0.75).add(0.25)).mul(hl).mul(0.34)).add(vec3(1, 0.55, 0.32).mul(s.mul(s)).mul(smoothstep(0.45, 0.75, cc).mul(smoothstep(1, 0.7, cc))).mul(h).mul(0.42)).toVar();
  If(S.grey.greaterThan(0), () => {
    dw.assign(mix(dw, mix(vec3(0.5, 0.54, 0.6), vec3(0.66, 0.69, 0.73), h).mul(cc.mul(0.26).add(0.8)), S.grey));
  });
  return mix(night, dw, S.dawn).mul(S.k);
});
function makeSky() {
  const g = new SphereGeometry(820, 48, 24), m = new MeshBasicNodeMaterial({ side: BackSide, depthWrite: false, depthTest: true, fog: false });
  m.name = "sky";
  m.colorNode = vec4(skyFn(positionWorld.sub(cameraPosition).normalize(), float(1)), 1);
  const o = new Mesh(g, m);
  o.frustumCulled = false;
  o.renderOrder = -10;
  o.layers.enable(2);
  return o;
}
function makePuff(N = 256) {
  const H2 = new Float32Array(N * N);
  let sd = 7;
  const rn = () => {
    sd = sd * 16807 % 2147483647;
    return sd / 2147483647;
  };
  for (const [n, k] of [[4, 0.58], [9, 0.28], [19, 0.14]]) {
    const C = [];
    for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) C.push([(i + rn()) / n, (j + rn()) / n, 0.75 + rn() * 0.55]);
    const R = 1.05 / n;
    for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
      const u = x / N, v = y / N, ci = Math.floor(u * n), cj = Math.floor(v * n);
      let a = 0;
      for (let dj = -2; dj <= 2; dj++) for (let di = -2; di <= 2; di++) {
        const c = C[(cj + dj + n) % n * n + (ci + di + n) % n];
        let dx = Math.abs(u - c[0]), dy = Math.abs(v - c[1]);
        if (dx > 0.5) dx = 1 - dx;
        if (dy > 0.5) dy = 1 - dy;
        const q = 1 - (dx * dx + dy * dy) / (R * R * c[2] * c[2] * 1.7);
        if (q > 0) a += Math.exp(q * 7);
      }
      H2[y * N + x] += k * Math.min(1, Math.log(1 + a) / 7);
    }
  }
  let lo = 9, hi = -9;
  for (const h of H2) {
    lo = Math.min(lo, h);
    hi = Math.max(hi, h);
  }
  const d = new Uint8Array(N * N * 4), g = (x, y) => (H2[(y + N) % N * N + (x + N) % N] - lo) / (hi - lo), c8 = (v) => Math.max(0, Math.min(255, v * 255));
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
    const i = (y * N + x) * 4;
    d[i] = c8(g(x, y));
    d[i + 1] = c8(0.5 + (g(x + 2, y) - g(x - 2, y)) * 2.6);
    d[i + 2] = c8(0.5 + (g(x, y + 2) - g(x, y - 2)) * 2.6);
    d[i + 3] = 255;
  }
  const t = new DataTexture(d, N, N, RGBAFormat);
  t.wrapS = t.wrapT = RepeatWrapping;
  t.minFilter = LinearMipmapLinearFilter;
  t.magFilter = LinearFilter;
  t.generateMipmaps = true;
  t.anisotropy = 4;
  t.needsUpdate = true;
  return t;
}
function makeSmoke(list) {
  const PUFF = makePuff();
  const g = new InstancedBufferGeometry();
  const q = new PlaneGeometry(1, 1, 1, 8);
  g.index = q.index;
  g.setAttribute("position", q.attributes.position);
  g.setAttribute("uv", q.attributes.uv);
  const a = new Float32Array(list.length * 4), b = new Float32Array(list.length * 4);
  list.forEach((l, i) => {
    a.set(l.slice(0, 4), i * 4);
    b.set([l[4], l[5], i * 0.371 % 1, l[6] ?? 1], i * 4);
  });
  g.setAttribute("ia", new InstancedBufferAttribute(a, 4));
  g.setAttribute("ib", new InstancedBufferAttribute(b, 4));
  g.instanceCount = list.length;
  const m = new MeshBasicNodeMaterial({ transparent: true, depthWrite: false, side: DoubleSide, fog: false });
  m.name = "smoke";
  m.mrtNode = mrt(S.fxv ? { normal: vec4(0), velocity: vec4(0) } : { normal: vec4(0) });
  const ia = attribute("ia", "vec4"), ib = attribute("ib", "vec4"), rt = cross(vec3(0, 1, 0), normalize(cameraPosition.sub(ia.xyz).mul(vec3(1, 0, 1))));
  m.positionNode = Fn(() => {
    const c = ia.xyz, y = uv$1().y, w = ia.w.mul(y.mul(1.7).add(0.55));
    const lean = y.mul(y).mul(ib.x).mul(vec3(0.38, 0, 0.14));
    return c.add(rt.mul(positionGeometry.x).mul(w)).add(vec3(0, y.mul(ib.x), 0)).add(lean);
  })();
  const vb = varying(ib), va = varying(vec2(ia.w, dot(rt, vec3(SUN.dir.x, SUN.dir.y, SUN.dir.z))));
  m.colorNode = Fn(() => {
    const q2 = uv$1().toVar(), s = vb.z, t = time.mul(1.5), wd = va.x.mul(q2.y.mul(1.7).add(0.55)).toVar(), u = q2.x.sub(0.5).mul(2).toVar(), h = q2.y.mul(vb.x).toVar();
    const st = q2.y.mul(0.55).add(0.62), p = vec2(q2.x.sub(0.5).mul(wd), h).div(st.mul(92)).toVar(), o2 = vec2(s.mul(3.7), s.mul(5.3)), wp = texture(MACRO, p.mul(0.42).add(o2).sub(vec2(0, t.mul(16e-4)))).rg.sub(0.5).mul(0.17).toVar();
    const pa = p.add(wp).add(o2).sub(vec2(0, t.mul(0.0125))).toVar(), pb = p.mul(1.45).sub(wp.mul(0.8)).add(o2.yx).sub(vec2(t.mul(2e-3), t.mul(0.0215))).toVar(), A2 = texture(PUFF, pa), B2 = texture(PUFF, pb), hh = A2.r.mul(0.6).add(B2.r.mul(0.4)).toVar(), gr = texture(PUFF, pa).level(3.4).gb.sub(0.5).mul(1.15).add(texture(PUFF, pb).level(2.6).gb.sub(0.5).mul(0.62)).add(A2.gb.sub(0.5).mul(0.12)).toVar();
    const core = smoothstep(1, 0.12, abs(u).add(wp.x.mul(1.3)).add(wp.y.mul(0.8))).mul(smoothstep(1, 0.86, abs(u))).toVar(), v = smoothstep(0, 0.07, q2.y).mul(smoothstep(1, 0.3, q2.y)), al = smoothstep(0.12, 0.8, core.mul(0.95).add(hh.sub(0.5).mul(0.7))).mul(smoothstep(0, 0.18, core)).mul(v).mul(0.93).toVar();
    const dn = gr.y.mul(2.6).add(hh.mul(0.22)).add(0.42).clamp(0, 1.2).toVar(), thin = al.oneMinus().mul(0.35).add(0.82), gl = exp(h.div(-13)).mul(0.15).add(exp(h.div(-46)).mul(0.034)).mul(S.fire).mul(vb.y);
    const night = mix(vec3(1, 0.3, 0.07), vec3(1, 0.43, 0.14), dn.mul(exp(h.div(-20)))).mul(gl).mul(dn.mul(dn).mul(1.05).add(0.2)).mul(thin).add(vec3(5e-3, 53e-4, 66e-4).mul(gr.y.mul(-1.6).add(hh.mul(0.5)).add(0.55).max(0.2)));
    const sd = gr.x.mul(va.y.sign().negate()).mul(2.2).add(gr.y.mul(-0.7)).add(0.3).clamp(0, 1), day = mix(vec3(0.11, 0.125, 0.155), vec3(0.27, 0.315, 0.39), q2.y).mul(gr.y.mul(-1.2).add(hh.mul(0.35)).add(0.75)).add(SUN.col.mul(sd.mul(sd)).mul(0.03).mul(smoothstep(8, 30, h)));
    return vec4(mix(night, day, S.dawn).mul(S.k), al);
  })();
  const o = new Mesh(g, m);
  o.frustumCulled = false;
  o.renderOrder = -5;
  o.layers.enable(2);
  return o;
}

// src/world/rel/water.js
var RAIN = uniform(0);
var BLINKW = uniform(0.42);
function makeWater(scale = 0.5) {
  const refl = reflector({ resolutionScale: scale, bounces: false }), base = refl.reflector, old = base.getVirtualCamera.bind(base);
  base.getVirtualCamera = (c) => {
    const v = old(c);
    v.layers.set(2);
    return v;
  };
  const m = new MeshBasicNodeMaterial();
  m.name = "water";
  const rip = uniform(1);
  m.colorNode = Fn(() => {
    const P2 = positionWorld, V3 = P2.sub(cameraPosition).toVar(), D3 = V3.length().toVar(), I = V3.div(D3).toVar(), q = P2.xz, t = time;
    const far = smoothstep(12, 80, D3).toVar(), h = (kx, kz, s, o2) => texture(MACRO, vec2(q.x.mul(kx).add(t.mul(s)), q.y.mul(kz).add(t.mul(s * 0.7))).add(o2));
    const sl = (kx, kz, s, o2, a) => {
      const c = h(kx, kz, s, vec2(...o2)).toVar();
      return vec2(c.g.sub(h(kx, kz, s, vec2(o2[0] + 0.012, o2[1])).g), c.g.sub(h(kx, kz, s, vec2(o2[0], o2[1] + 0.012)).g)).mul(a);
    };
    const n = sl(0.016, 0.055, 35e-4, [0, 0], 1).add(sl(0.05, 0.19, -9e-3, [0.3, 0.1], 1)).add(sl(0.15, 0.62, 0.02, [0.7, 0.2], 0.7)).mul(rip).mul(1.35).toVar();
    If(RAIN.greaterThan(0), () => {
      for (const [cs, sp, o2] of [[0.62, 1.05, 0], [0.41, 1.35, 37], [1.05, 0.8, 71]]) {
        const g = q.div(cs).add(o2), c = g.floor(), h1 = fract(sin(c.x.mul(12.98).add(c.y.mul(78.23))).mul(43758.5)), h2 = fract(h1.mul(57.31)), tt = t.mul(sp).add(h1.mul(9)), ph = fract(tt), d = g.fract().sub(0.5).sub(vec2(h2.sub(0.5), fract(h1.mul(91.7).add(tt.floor().mul(0.37))).sub(0.5)).mul(0.45)), r = d.length().max(0.01), w = r.sub(ph.mul(0.42)).mul(cs * 26);
        n.addAssign(d.div(r).mul(sin(w.mul(1.7)).mul(exp(w.mul(w).mul(-0.35)))).mul(ph.oneMinus()).mul(smoothstep(70, 12, D3)).mul(0.42).mul(RAIN));
      }
    });
    const N = vec3(n.x.mul(mix(0.7, 0.22, far)), 1, n.y.mul(mix(1.1, 0.6, far))).normalize().toVar();
    const cosv = I.y.negate().max(0.02), F = float(0.02).add(float(0.98).mul(float(1).sub(dot(N, I.negate()).max(0)).pow(5))).toVar();
    const jit = interleavedGradientNoise(screenCoordinate.xy).sub(0.5), st = mix(0.055, 0.085, far).div(cosv.mul(2.2).add(0.6)).toVar();
    const acc = vec3(0).toVar(), W = float(0).toVar();
    const b0 = vec2(screenUV.x.oneMinus().add(N.x.mul(0.05)), screenUV.y.add(N.z.mul(0.34))).toVar();
    Loop(9, ({ i }) => {
      const k = float(i).add(jit).sub(4).div(4.5), w = exp(k.mul(k).mul(-1.7));
      acc.addAssign(refl.sample(b0.add(vec2(N.x.mul(0.02).mul(k), k.mul(st))).clamp(1e-3, 0.999)).rgb.min(14).mul(w));
      W.addAssign(w);
    });
    const brk = mix(float(1), smoothstep(-0.1, 0.09, n.y.add(n.x.mul(0.4))).mul(1.15).add(0.42), mix(0.75, 0.55, far));
    const R = acc.div(W).mul(brk).toVar();
    If(SUN.on.greaterThan(0), () => {
      R.addAssign(SUN.col.mul(smoothstep(0, 0.26, n.x.mul(0.55).add(n.y.mul(0.8)))).mul(skyline(vec3(P2.x, P2.y.add(5), P2.z)).mul(0.85).add(0.15)).mul(0.085));
    });
    If(BK.fire.greaterThan(0), () => {
      const w = smoothstep(-0.075, 0.115, n.y.negate().add(n.x.mul(0.35))), g = exp(q.x.sub(-2).div(46).pow(2).negate()).mul(0.65).add(0.35), fl = sin(t.mul(5.3).add(q.x.mul(0.07))).mul(0.06).add(sin(t.mul(2.1).add(q.x.mul(0.03))).mul(0.09)).add(1);
      R.addAssign(mix(vec3(1, 0.07, 0.018), vec3(1, 0.17, 0.045), w.mul(w)).mul(w.mul(w).mul(0.85).add(0.1)).mul(g).mul(fl).mul(mix(float(1.25), float(0.85), far)).mul(BK.fire).mul(0.03));
    });
    If(BK.fire.greaterThan(0), () => {
      const xr = P2.x.add(I.x.div(I.z.max(0.05)).mul(float(124).sub(P2.z))).add(N.x.mul(3.2)).toVar(), bk = bankAt(xr).toVar();
      If(bk.b.add(bk.a).greaterThan(4e-3), () => {
        const c = floor(xr.div(1.45)), r1 = fract(sin(c.mul(127.1)).mul(43758.5)), r2 = fract(sin(c.mul(311.7)).mul(23421.6)), f = fract(xr.div(1.45)).sub(0.5), ln = exp(f.mul(f).mul(-26));
        const e = mix(bk.b, bk.a, step(0.5, r2)).mul(step(0.38, r1)).mul(r2.mul(0.7).add(0.5)).mul(ln), cut2 = smoothstep(-0.07, 0.1, n.y.add(n.x.mul(0.5))).mul(0.95).add(0.12);
        R.addAssign(vec3(1, 0.6, 0.26).mul(e).mul(cut2).mul(smoothstep(113, 96, P2.z).mul(0.65).add(0.35)).mul(BLINKW));
      });
    });
    const body = mix(vec3(35e-4, 45e-4, 45e-4), vec3(0.075, 0.092, 0.092), S.dawn).mul(S.k);
    return vec4(mix(body, R.mul(mix(vec3(0.92, 0.96, 1), vec3(1), S.dawn)), F.mul(mix(float(1.5), float(1.1), S.dawn)).clamp(0, 1)), 1);
  })();
  const o = new Mesh(new PlaneGeometry(900, 46), m);
  o.rotation.x = -Math.PI / 2;
  o.position.set(0, -2.6, 89);
  o.add(refl.target);
  o.rip = rip;
  o.refl = refl;
  const ub = base.updateBefore.bind(base);
  o.seen = true;
  o.skip = false;
  o.mirror = (k) => {
    base.resolutionScale = k ? Math.min(k, scale) : scale;
  };
  base.updateBefore = (f) => o.seen && !o.skip ? ub(f) : void 0;
  return o;
}

// src/world/rel/rain.js
function makeRain(scene, ctx, on, N = 2600) {
  const g = new InstancedBufferGeometry(), q = new PlaneGeometry(1, 1);
  g.index = q.index;
  g.setAttribute("position", q.attributes.position);
  g.setAttribute("uv", q.attributes.uv);
  const a = new Float32Array(N * 4);
  let s = 9;
  const r = () => {
    s = s * 16807 % 2147483647;
    return s / 2147483647;
  };
  for (let i = 0; i < N * 4; i++) a[i] = r();
  g.setAttribute("ra", new InstancedBufferAttribute(a, 4));
  g.instanceCount = N;
  const m = new MeshBasicNodeMaterial({ transparent: true, depthWrite: false, side: DoubleSide, fog: false });
  m.name = "rain";
  m.mrtNode = mrt({ normal: vec4(0) });
  const ra = attribute("ra", "vec4"), B2 = vec3(34, 15, 34), al = varyingProperty("float", "vRainA");
  m.positionNode = Fn(() => {
    const v = ra.w.mul(1.6).add(6.4), o2 = vec3(ra.x.mul(B2.x).add(time.mul(0.55)), ra.y.mul(B2.y).sub(time.mul(v)), ra.z.mul(B2.z).add(time.mul(-0.35))), c = cameraPosition, p = mod(o2.sub(c).add(B2.mul(0.5)), B2).sub(B2.mul(0.5)).add(c).toVar();
    const V3 = p.sub(c).toVar(), d = V3.length().toVar(), side = cross(vec3(0.08, -1, -0.05), V3.normalize()).normalize();
    const inn = step(-0.6, p.x).mul(step(p.x, 64)).mul(step(-0.2, p.z)).mul(step(p.z, 54.4)).mul(step(p.y, 23));
    al.assign(inn.oneMinus().mul(smoothstep(16.5, 9, d)).mul(smoothstep(0.7, 2.2, d)).mul(ra.w.mul(0.5).add(0.5)));
    const pos = attribute("position", "vec3"), ln = float(0.3).add(ra.w.mul(0.22));
    return p.add(side.mul(pos.x.mul(float(22e-4).add(d.mul(42e-5))))).add(vec3(-0.08, 1, 0.05).mul(pos.y.mul(ln))).add(vec3(0, -90, 0).mul(inn));
  })();
  m.colorNode = Fn(() => vec4(vec3(0.74, 0.8, 0.88), al.mul(0.2).mul(smoothstep(0.5, 0.2, uv$1().y.sub(0.5).abs()))))();
  const o = new Mesh(g, m);
  o.frustumCulled = false;
  o.renderOrder = 6;
  o.visible = false;
  o.name = "rain";
  scene.add(o);
  return { o, update() {
    o.visible = !!on();
  } };
}

// src/world/rel/thresh.js
var H = (x, y, s) => {
  let h = Math.imul(x ^ s * 374761393, 668265263) ^ Math.imul(y + s * 97, 2147483647 - s);
  h = Math.imul(h ^ h >>> 13, 1274126177);
  return ((h ^ h >>> 16) >>> 0) / 4294967296;
};
var vn = (x, y, s) => {
  const i = Math.floor(x), j = Math.floor(y), f = x - i, g = y - j, u = f * f * (3 - 2 * f), v = g * g * (3 - 2 * g);
  return (H(i, j, s) * (1 - u) + H(i + 1, j, s) * u) * (1 - v) + (H(i, j + 1, s) * (1 - u) + H(i + 1, j + 1, s) * u) * v;
};
var sm = (a, b, x) => {
  x = Math.max(0, Math.min(1, (x - a) / (b - a)));
  return x * x * (3 - 2 * x);
};
function makeThreshold(mat) {
  const P2 = [], UV = [], A2 = [], I = [], x0 = -0.95, x1 = 1.05, z0 = 25.6, z1 = 36.5, nx = 34, nz = 150, put = (x, y, z, a, b, bl, gr, du, t, ao2) => {
    P2.push(x, y, z);
    UV.push(x + 0.3 * y, z);
    A2.push(LAY[a], LAY[b], bl * 255, 0, gr * 255, du * 255, 128, 0, t[0] * 255, t[1] * 255, t[2] * 255, ao2 * 255);
  };
  for (let j = 0; j <= nz; j++) for (let i = 0; i <= nx; i++) {
    const x = x0 + (x1 - x0) * i / nx, z = z0 + (z1 - z0) * j / nz, l = -0.42 - 0.42 * vn(z * 1.7, 3, 5) - 0.1 * vn(z * 6, 1, 6), r = 0.4 + 0.5 * vn(z * 1.4, 9, 7) + 0.12 * vn(z * 5.5, 4, 8), k = sm(l - 0.12, l + 0.22, x) * sm(r + 0.16, r - 0.42, x), n = vn(x * 3.1, z * 3.1, 11) * 0.6 + vn(x * 9, z * 9, 12) * 0.3 + vn(x * 23, z * 23, 13) * 0.1;
    put(x, -0.05 + k * (0.075 + 0.115 * n), z, "rubble", "dirt", 0.55 * sm(0.45, 0.75, vn(x * 2.3 + 7, z * 2.3, 21)), 0.3 + 0.35 * vn(x * 2, z * 2, 22), 0.3, [0.275, 0.315, 0.375], 0.65 + 0.35 * n);
  }
  for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) {
    const a = j * (nx + 1) + i, b = a + 1, c = a + nx + 1, d = c + 1;
    I.push(a, c, b, b, c, d);
  }
  const g = new BufferGeometry();
  g.setAttribute("position", new Float32BufferAttribute(P2, 3));
  g.setAttribute("uv", new Float32BufferAttribute(UV, 2));
  g.setIndex(I);
  g.computeVertexNormals();
  const L = [g.toNonIndexed()], U8 = [];
  for (const i of I) for (let k = 0; k < 12; k++) U8.push(A2[i * 12 + k]);
  let sd = 77;
  const rn = () => {
    sd = sd + 1831565813 | 0;
    let t = Math.imul(sd ^ sd >>> 15, 1 | sd);
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  };
  for (let q = 0; q < 90; q++) {
    const T = Array.from({ length: 10 }, rn), R = (k) => T[k], brick = R(2) < 0.22, s = brick ? 0.115 : 0.018 + 0.12 * R(1) ** 3, o = brick ? new BoxGeometry(0.12 + 0.12 * R(9), 0.053, 0.115) : new IcosahedronGeometry(s, 0), p = o.attributes.position;
    if (!brick) for (let i = 0; i < p.count; i++) {
      const f2 = 0.62 + 0.6 * H(Math.round(p.getX(i) * 999), Math.round(p.getY(i) * 999 + p.getZ(i) * 777), q + 40);
      p.setXYZ(i, p.getX(i) * f2, p.getY(i) * f2 * 0.7, p.getZ(i) * f2);
    }
    o.rotateY(R(3) * 6.28);
    o.rotateX((R(4) - 0.5) * 0.9);
    o.rotateZ((R(5) - 0.5) * 0.9);
    o.translate(-0.55 + 1.25 * R(6), 0.055 + (brick ? 0.02 : s * 0.18), z0 + 0.3 + (z1 - z0 - 0.6) * R(7));
    const f = o.index ? o.toNonIndexed() : o;
    f.computeVertexNormals();
    const u = f.attributes.uv, pp = f.attributes.position, nn = f.attributes.normal;
    for (let i = 0; i < u.count; i++) {
      const a = Math.abs(nn.getX(i)), b = Math.abs(nn.getY(i)), c = Math.abs(nn.getZ(i));
      b > a && b > c ? u.setXY(i, pp.getX(i) + q, pp.getZ(i)) : a > c ? u.setXY(i, pp.getZ(i) + q, pp.getY(i)) : u.setXY(i, pp.getX(i) + q, pp.getY(i));
    }
    L.push(f);
    for (let i = 0; i < pp.count; i++) U8.push(LAY.broken, LAY.dirt, 40, 0, 90, 60, R(8) * 255, 0, brick ? 104 : 92, brick ? 72 : 96, brick ? 60 : 102, 225);
  }
  for (const o of L) for (const k of Object.keys(o.attributes)) if (!["position", "normal", "uv"].includes(k)) o.deleteAttribute(k);
  const G = mergeGeometries(L), u8 = new Uint8Array(U8.length);
  for (let i = 0; i < u8.length; i++) u8[i] = Math.max(0, Math.min(255, Math.round(U8[i])));
  aux(G, u8);
  const m = new Mesh(G, mat);
  m.name = "threshold";
  m.receiveShadow = true;
  m.visible = false;
  return m;
}

// ../../node_modules/three/examples/jsm/tsl/display/GTAONode.js
var _quadMesh = /* @__PURE__ */ new QuadMesh();
var _size = /* @__PURE__ */ new Vector2();
var _temporalRotations = [60, 300, 180, 240, 120, 0];
var _spatialOffsets = [0, 0.5, 0.25, 0.75];
var _rendererState;
var GTAONode = class extends Node {
  static get type() {
    return "GTAONode";
  }
  /**
   * Constructs a new GTAO node.
   *
   * @param {Node<float>} depthNode - A node that represents the scene's depth.
   * @param {?Node<vec3>} normalNode - A node that represents the scene's normals.
   * @param {Camera} camera - The camera the scene is rendered with.
   */
  constructor(depthNode, normalNode, camera) {
    super("float");
    this.depthNode = depthNode;
    this.normalNode = normalNode;
    this.resolutionScale = 1;
    this.updateBeforeType = NodeUpdateType.FRAME;
    this._aoRenderTarget = new RenderTarget(1, 1, { depthBuffer: false, format: RedFormat });
    this._aoRenderTarget.texture.name = "GTAO / AO";
    this.radius = uniform(0.25);
    this.thickness = uniform(1);
    this.distanceExponent = uniform(1);
    this.distanceFallOff = uniform(1);
    this.scale = uniform(1);
    this.samples = uniform(16);
    this.useTemporalFiltering = false;
    this._resolution = uniform(new Vector2());
    this._noiseTexture = generateMagicSquareNoise();
    this._noiseNode = texture(this._noiseTexture);
    this._cameraProjectionMatrix = uniform(camera.projectionMatrix);
    this._cameraProjectionMatrixInverse = uniform(camera.projectionMatrixInverse);
    this._cameraNear = reference("near", "float", camera);
    this._cameraFar = reference("far", "float", camera);
    this._camera = camera;
    this._temporalDirection = uniform(0);
    this._temporalOffset = uniform(0);
    this._resolutionScale = uniform(0);
    this._ao = null;
    this._currentSamples = -1;
    this._sharedContext = null;
    this._material = new NodeMaterial();
    this._material.name = "GTAO";
    this._textureNode = passTexture(this, this._aoRenderTarget.texture);
  }
  /**
   * Returns the result of the effect as a texture node.
   *
   * @return {PassTextureNode} A texture node that represents the result of the effect.
   */
  getTextureNode() {
    return this._textureNode;
  }
  /**
   * Sets the size of the effect.
   *
   * @param {number} width - The width of the effect.
   * @param {number} height - The height of the effect.
   */
  setSize(width, height) {
    width = Math.round(this.resolutionScale * width);
    height = Math.round(this.resolutionScale * height);
    this._resolutionScale.value = this.resolutionScale;
    this._resolution.value.set(width, height);
    this._aoRenderTarget.setSize(width, height);
  }
  /**
   * This method is used to render the effect once per frame.
   *
   * @param {NodeFrame} frame - The current node frame.
   */
  updateBefore(frame) {
    const { renderer } = frame;
    _rendererState = RendererUtils.resetRendererState(renderer, _rendererState);
    if (this.useTemporalFiltering === true) {
      const frameId = frame.frameId;
      this._temporalDirection.value = _temporalRotations[frameId % 6] / 360;
      this._temporalOffset.value = _spatialOffsets[frameId % 4];
    } else {
      this._temporalDirection.value = 0;
      this._temporalOffset.value = 1;
    }
    if (this.samples.value !== this._currentSamples) {
      this._currentSamples = this.samples.value;
      this._material.contextNode = context(this._sharedContext);
      this._material.fragmentNode = this._ao();
      this._material.needsUpdate = true;
    }
    const size = renderer.getDrawingBufferSize(_size);
    this.setSize(size.width, size.height);
    _quadMesh.material = this._material;
    _quadMesh.name = "AO";
    renderer.setClearColor(16777215, 1);
    renderer.setRenderTarget(this._aoRenderTarget);
    _quadMesh.render(renderer);
    RendererUtils.restoreRendererState(renderer, _rendererState);
  }
  /**
   * This method is used to setup the effect's TSL code.
   *
   * @param {NodeBuilder} builder - The current node builder.
   * @return {PassTextureNode}
   */
  setup(builder) {
    const uvNode = uv$1();
    const sampleDepth = (uv) => projectionDepth(this.depthNode.sample(uv).r, this._cameraNear, this._cameraFar);
    const sampleNoise = (uv) => this._noiseNode.sample(uv);
    const sampleNormal = (uv) => this.normalNode !== null ? this.normalNode.sample(uv).rgb.normalize() : getNormalFromDepth(uv, this.depthNode.value, this._cameraProjectionMatrixInverse);
    const isValidSample = Fn(([uv, centerTexel, size]) => {
      const texel = uv.mul(size).floor().toConst();
      return uv.x.greaterThan(0).and(uv.x.lessThan(1)).and(uv.y.greaterThan(0)).and(uv.y.lessThan(1)).and(texel.x.notEqual(centerTexel.x).or(texel.y.notEqual(centerTexel.y)));
    }, { uv: "vec2", centerTexel: "vec2", size: "vec2", return: "bool" });
    this._ao = Fn(() => {
      const depth = float(0).toVar();
      const normalUV = uvNode.toVar();
      If(this._resolutionScale.lessThan(1), () => {
        const g = this.depthNode.gather().sample(uvNode).toConst();
        const minD = min(min(g.x, g.y), min(g.z, g.w)).toConst();
        const maxD = max(max(g.x, g.y), max(g.z, g.w)).toConst();
        const d = builder.renderer.reversedDepthBuffer === true ? maxD : minD;
        depth.assign(projectionDepth(d, this._cameraNear, this._cameraFar));
        const size = vec2(textureSize(this.depthNode, 0)).toConst();
        const offset = g.w.equal(d).select(vec2(0.5, 0.5), g.z.equal(d).select(vec2(1.5, 0.5), g.y.equal(d).select(vec2(1.5, 1.5), vec2(0.5, 1.5)))).toConst();
        normalUV.assign(uvNode.mul(size).sub(0.5).floor().add(offset).div(size));
      }).Else(() => {
        depth.assign(sampleDepth(uvNode));
      });
      isBackgroundDepth(depth).discard();
      const depthSize = vec2(textureSize(this.depthNode, 0)).toConst();
      const centerTexel = uvNode.mul(depthSize).floor().toConst();
      const viewPosition = getViewPosition(uvNode, depth, this._cameraProjectionMatrixInverse).toConst();
      const viewNormal = sampleNormal(normalUV).toConst();
      const radius = this.radius;
      const invRadius = radius.reciprocal().toConst();
      const viewDir = this._camera.isPerspectiveCamera === true ? normalize(viewPosition.xyz.negate()).toConst() : vec3(0, 0, 1).toConst();
      const biasedViewPosition = viewPosition.add(viewDir.mul(viewPosition.z.abs().mul(5e-4))).toConst();
      const clipPosition = this._cameraProjectionMatrix.mul(vec4(viewPosition, 1)).toConst();
      const noiseResolution = textureSize(this._noiseNode, 0);
      let noiseUv = vec2(uvNode.x, uvNode.y.oneMinus());
      noiseUv = noiseUv.mul(this._resolution.div(noiseResolution));
      const noiseTexel = sampleNoise(noiseUv);
      const randomVec = noiseTexel.xyz.mul(2).sub(1);
      const tangent = vec3(randomVec.xy, 0).normalize();
      const bitangent = vec3(tangent.y.mul(-1), tangent.x, 0);
      const kernelMatrix = mat3(tangent, bitangent, vec3(0, 0, 1));
      const SAMPLES = this.samples.value;
      const DIRECTIONS = SAMPLES < 30 ? 3 : 5;
      const STEPS = Math.ceil(SAMPLES / DIRECTIONS);
      const invSteps = 1 / STEPS;
      const ao2 = float(0).toVar();
      const noiseJitterIdx = this._temporalDirection.mul(0.02);
      const stepJitter = fract(interleavedGradientNoise(screenCoordinate.add(this._temporalOffset)).add(rand(uvNode.add(noiseJitterIdx))));
      Loop({ start: int(0), end: int(DIRECTIONS), type: "int", condition: "<" }, ({ i }) => {
        const angle = float(i).add(this._temporalDirection).div(DIRECTIONS).mul(PI).toConst();
        const sampleDir = kernelMatrix.mul(vec3(cos(angle), sin(angle), 0)).toConst();
        const clipDirRadius = this._cameraProjectionMatrix.mul(vec4(sampleDir, 0)).mul(radius).toConst();
        const sliceBitangent = normalize(cross(sampleDir, viewDir)).toConst();
        const sliceTangent = cross(sliceBitangent, viewDir).toConst();
        const projNRaw = viewNormal.sub(sliceBitangent.mul(dot(viewNormal, sliceBitangent))).toConst();
        const projNLen = projNRaw.length().toConst();
        const projN = projNRaw.div(max(projNLen, float(1e-4))).toConst();
        const nSin = dot(projN, sliceTangent).toConst();
        const nCos = clamp(dot(projN, viewDir), 0, 1).toConst();
        const signNSin = nSin.greaterThanEqual(0).select(float(1), float(-1));
        const angleN = signNSin.mul(acos(nCos)).toConst();
        const tangentToNormalInSlice = cross(projN, sliceBitangent).toConst();
        const cosHorizon = dot(viewDir, tangentToNormalInSlice).toConst();
        const cosHorizons = vec2(cosHorizon, cosHorizon.negate()).toVar();
        Loop({ end: int(STEPS), type: "int", name: "j", condition: "<" }, ({ j }) => {
          const t = float(j).add(stepJitter).mul(invSteps).toConst();
          const sampleDist = t.mul(t);
          const clipOffset = clipDirRadius.mul(sampleDist).toConst();
          const sampleScreenPositionX = getScreenPositionFromClip(clipPosition.add(clipOffset)).toConst();
          const sampleDepthX = sampleDepth(sampleScreenPositionX).toConst();
          const sampleSceneViewPositionX = getViewPosition(sampleScreenPositionX, sampleDepthX, this._cameraProjectionMatrixInverse).toConst();
          const viewDeltaX = sampleSceneViewPositionX.sub(biasedViewPosition).toConst();
          const lenX = viewDeltaX.length().toConst();
          const sHX = dot(viewDir, viewDeltaX).div(max(lenX, float(1e-4)));
          const distFacX = min(lenX.mul(invRadius), 1);
          const distFacSqX = distFacX.mul(distFacX);
          If(isValidSample(sampleScreenPositionX, centerTexel, depthSize).and(abs(viewDeltaX.z).lessThan(this.thickness)), () => {
            cosHorizons.x.assign(mix(max(cosHorizons.x, sHX), cosHorizons.x, distFacSqX));
          });
          const sampleScreenPositionY = getScreenPositionFromClip(clipPosition.sub(clipOffset)).toConst();
          const sampleDepthY = sampleDepth(sampleScreenPositionY).toConst();
          const sampleSceneViewPositionY = getViewPosition(sampleScreenPositionY, sampleDepthY, this._cameraProjectionMatrixInverse).toConst();
          const viewDeltaY = sampleSceneViewPositionY.sub(biasedViewPosition).toConst();
          const lenY = viewDeltaY.length().toConst();
          const sHY = dot(viewDir, viewDeltaY).div(max(lenY, float(1e-4)));
          const distFacY = min(lenY.mul(invRadius), 1);
          const distFacSqY = distFacY.mul(distFacY);
          If(isValidSample(sampleScreenPositionY, centerTexel, depthSize).and(abs(viewDeltaY.z).lessThan(this.thickness)), () => {
            cosHorizons.y.assign(mix(max(cosHorizons.y, sHY), cosHorizons.y, distFacSqY));
          });
        });
        const hPos = acos(clamp(cosHorizons.y, -1, 1)).toConst();
        const hNeg = acos(clamp(cosHorizons.x, -1, 1)).negate().toConst();
        const termPos = cos(hPos.mul(2).sub(angleN)).negate().add(nCos).add(hPos.mul(2).mul(nSin));
        const termNeg = cos(hNeg.mul(2).sub(angleN)).negate().add(nCos).add(hNeg.mul(2).mul(nSin));
        const a = termPos.add(termNeg).mul(0.25);
        ao2.addAssign(projNLen.mul(a));
      });
      ao2.assign(clamp(ao2.div(DIRECTIONS), 0, 1));
      ao2.assign(pow(ao2, this.scale));
      return ao2;
    });
    this._sharedContext = builder.getSharedContext();
    this._currentSamples = this.samples.value;
    this._material.contextNode = context(builder.getSharedContext());
    this._material.fragmentNode = this._ao();
    this._material.needsUpdate = true;
    return this._textureNode;
  }
  /**
   * Frees internal resources. This method should be called
   * when the effect is no longer required.
   */
  dispose() {
    super.dispose();
    this._aoRenderTarget.dispose();
    this._noiseTexture.dispose();
    this._material.dispose();
  }
};
function generateMagicSquareNoise(size = 5) {
  const noiseSize = Math.floor(size) % 2 === 0 ? Math.floor(size) + 1 : Math.floor(size);
  const magicSquare = generateMagicSquare(noiseSize);
  const noiseSquareSize = magicSquare.length;
  const data = new Uint8Array(noiseSquareSize * 4);
  for (let inx = 0; inx < noiseSquareSize; ++inx) {
    const iAng = magicSquare[inx];
    const angle = 2 * Math.PI * iAng / noiseSquareSize;
    const randomVec = new Vector3(
      Math.cos(angle),
      Math.sin(angle),
      0
    ).normalize();
    data[inx * 4] = (randomVec.x * 0.5 + 0.5) * 255;
    data[inx * 4 + 1] = (randomVec.y * 0.5 + 0.5) * 255;
    data[inx * 4 + 2] = 127;
    data[inx * 4 + 3] = 255;
  }
  const noiseTexture = new DataTexture(data, noiseSize, noiseSize);
  noiseTexture.wrapS = RepeatWrapping;
  noiseTexture.wrapT = RepeatWrapping;
  noiseTexture.needsUpdate = true;
  return noiseTexture;
}
function generateMagicSquare(size) {
  const noiseSize = Math.floor(size) % 2 === 0 ? Math.floor(size) + 1 : Math.floor(size);
  const noiseSquareSize = noiseSize * noiseSize;
  const magicSquare = Array(noiseSquareSize).fill(0);
  let i = Math.floor(noiseSize / 2);
  let j = noiseSize - 1;
  for (let num = 1; num <= noiseSquareSize; ) {
    if (i === -1 && j === noiseSize) {
      j = noiseSize - 2;
      i = 0;
    } else {
      if (j === noiseSize) {
        j = 0;
      }
      if (i < 0) {
        i = noiseSize - 1;
      }
    }
    if (magicSquare[i * noiseSize + j] !== 0) {
      j -= 2;
      i++;
      continue;
    } else {
      magicSquare[i * noiseSize + j] = num++;
    }
    j++;
    i--;
  }
  return magicSquare;
}
var ao = (depthNode, normalNode, camera) => new GTAONode(nodeObject(depthNode), nodeObject(normalNode), camera);

// ../../node_modules/three/examples/jsm/tsl/utils/TAAUtils.js
var clipAABB = Fn(([currentColor, historyColor, minColor, maxColor]) => {
  const pClip = maxColor.rgb.add(minColor.rgb).mul(0.5).toConst();
  const eClip = maxColor.rgb.sub(minColor.rgb).mul(0.5).add(1e-7).toConst();
  const vClip = historyColor.sub(vec4(pClip, currentColor.a)).toConst();
  const vUnit = vClip.xyz.div(eClip).toConst();
  const absUnit = vUnit.abs().toConst();
  const maxUnit = max(absUnit.x, absUnit.y, absUnit.z).toConst();
  return maxUnit.greaterThan(1).select(
    vec4(pClip, currentColor.a).add(vClip.div(maxUnit)),
    historyColor
  );
}, {
  currentColor: "vec4",
  historyColor: "vec4",
  minColor: "vec4",
  maxColor: "vec4",
  return: "vec4"
});
var flickerReduction = Fn(([currentColor, historyColor, currentWeight]) => {
  const compressedCurrent = currentColor.mul(float(1).div(max(currentColor.r, currentColor.g, currentColor.b).add(1))).toConst();
  const compressedHistory = historyColor.mul(float(1).div(max(historyColor.r, historyColor.g, historyColor.b).add(1))).toConst();
  const luminanceCurrent = luminance(compressedCurrent.rgb).toConst();
  const luminanceHistory = luminance(compressedHistory.rgb).toConst();
  const weightCurrent = currentWeight.div(luminanceCurrent.add(1)).toConst();
  const weightHistory = currentWeight.oneMinus().div(luminanceHistory.add(1)).toConst();
  return add(currentColor.mul(weightCurrent), historyColor.mul(weightHistory)).div(max(weightCurrent.add(weightHistory), 1e-5));
});
var sampleCurrentDepth = Fn(([depthNode, positionTexel, cameraNearFar], builder) => {
  const closestDepth = float(2).toVar();
  const closestPositionTexel = vec2(0).toVar();
  const farthestDepth = float(-1).toVar();
  const maxTexel = vec2(depthNode.size()).sub(1).toConst();
  for (let x = -1; x <= 1; ++x) {
    for (let y = -1; y <= 1; ++y) {
      const neighbor = positionTexel.add(vec2(x, y)).clamp(vec2(0), maxTexel).toConst();
      let depth = depthNode.load(neighbor).r;
      if (builder.renderer.reversedDepthBuffer) depth = depth.oneMinus();
      depth = projectionDepth(depth, cameraNearFar.x, cameraNearFar.y).toConst();
      If(depth.lessThan(closestDepth), () => {
        closestDepth.assign(depth);
        closestPositionTexel.assign(neighbor);
      });
      If(depth.greaterThan(farthestDepth), () => {
        farthestDepth.assign(depth);
      });
    }
  }
  return currentDepthStruct(closestDepth, closestPositionTexel, farthestDepth);
});
var currentDepthStruct = struct({
  closestDepth: "float",
  closestPositionTexel: "vec2",
  farthestDepth: "float"
});

// ../../node_modules/three/examples/jsm/math/Halton.js
function halton(index, base) {
  let fraction = 1;
  let result = 0;
  while (index > 0) {
    fraction /= base;
    result += fraction * (index % base);
    index = Math.floor(index / base);
  }
  return result;
}
function haltonSequence(baseX, baseY, length) {
  return Array.from({ length }, (_, index) => [halton(index + 1, baseX), halton(index + 1, baseY)]);
}

// ../../node_modules/three/examples/jsm/utils/Reprojection.js
var Reprojection = class {
  /**
   * Constructs a new reprojection.
   *
   * @param {TextureNode} depthNode - The scene's depth.
   * @param {TextureNode} velocityNode - The scene's velocity.
   * @param {Camera} camera - The camera the scene is rendered with.
   */
  constructor(depthNode, velocityNode, camera) {
    this.depthNode = depthNode;
    this.velocityNode = velocityNode;
    this.camera = camera;
    this._previousDepthRenderTarget = new RenderTarget(1, 1, { depthBuffer: false, depthTexture: new DepthTexture(), count: 0 });
    this._previousDepthRenderTarget.depthTexture.name = "Reprojection / Previous Depth";
    this.previousDepthNode = texture(this._previousDepthRenderTarget.depthTexture);
    this.cameraWorldMatrix = uniform(camera.matrixWorld);
    this.cameraViewMatrix = uniform(camera.matrixWorldInverse);
    this.cameraProjectionMatrixInverse = uniform(camera.projectionMatrixInverse);
    this.previousCameraWorldMatrix = uniform(camera.matrixWorld.clone());
    this.previousCameraViewMatrix = uniform(camera.matrixWorldInverse.clone());
    this.previousCameraProjectionMatrix = uniform(camera.projectionMatrix.clone());
    this.previousCameraProjectionMatrixInverse = uniform(camera.projectionMatrixInverse.clone());
  }
  /**
   * Returns the UV the surface at the given UV had in the previous frame.
   *
   * @param {Node<vec2>} uvNode - The UV in the current frame.
   * @param {Node<ivec2>} texel - The texel to load the velocity from.
   * @return {Node<vec2>} The UV in the previous frame.
   */
  getHistoryUV(uvNode, texel) {
    const velocity2 = this.velocityNode.load(texel);
    return uvNode.sub(velocity2.xy.mul(vec2(0.5, -0.5)));
  }
  /**
   * Samples the previous frame's depth at the given UV and reprojects it into the current view.
   *
   * @param {Node<vec2>} uvNode - The UV in the previous frame.
   * @param {Node<vec2>} cameraNearFar - The camera's near and far.
   * @return {Node<float>} The reprojected depth.
   */
  getPreviousDepth(uvNode, cameraNearFar) {
    const depth = projectionDepth(this.previousDepthNode.sample(uvNode).r, cameraNearFar.x, cameraNearFar.y);
    const positionView = getViewPosition(uvNode, depth, this.previousCameraProjectionMatrixInverse);
    const positionWorld2 = this.previousCameraWorldMatrix.mul(vec4(positionView, 1)).xyz;
    const viewZ = this.cameraViewMatrix.mul(vec4(positionWorld2, 1)).z;
    return this.camera.isOrthographicCamera ? viewZToOrthographicDepth(viewZ, cameraNearFar.x, cameraNearFar.y) : viewZToPerspectiveDepth(viewZ, cameraNearFar.x, cameraNearFar.y);
  }
  /**
   * Returns whether the stored depth has a different size, format or type from
   * the current depth. Check before rendering to restart incompatible history.
   *
   * @return {boolean} Whether the history needs to be reset.
   */
  needsHistoryReset() {
    const depth = this.depthNode.value;
    const previousDepth = this.previousDepthNode.value;
    return previousDepth.image.width !== depth.image.width || previousDepth.image.height !== depth.image.height || previousDepth.format !== depth.format || previousDepth.type !== depth.type;
  }
  /**
   * Stores the scene's depth and the camera matrices for the next frame. Call it
   * once per frame after the effect has rendered.
   *
   * @param {Renderer} renderer - The renderer.
   */
  update(renderer) {
    const depth = this.depthNode.value;
    const previousDepth = this._previousDepthRenderTarget.depthTexture;
    const { width, height } = depth.image;
    if (this.needsHistoryReset()) {
      previousDepth.image.width = width;
      previousDepth.image.height = height;
      previousDepth.format = depth.format;
      previousDepth.type = depth.type;
      previousDepth.needsUpdate = true;
    }
    renderer.copyTextureToTexture(depth, previousDepth);
    this.previousCameraWorldMatrix.value.copy(this.camera.matrixWorld);
    this.previousCameraViewMatrix.value.copy(this.camera.matrixWorldInverse);
    this.previousCameraProjectionMatrix.value.copy(this.camera.projectionMatrix);
    this.previousCameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse);
  }
  /**
   * Frees internal resources. This method should be called
   * when the reprojection is no longer required.
   */
  dispose() {
    this._previousDepthRenderTarget.dispose();
  }
};

// src/core/taau.js
var _quadMesh2 = /* @__PURE__ */ new QuadMesh();
var _size2 = /* @__PURE__ */ new Vector2();
var _jitterMatrix = /* @__PURE__ */ new Matrix4();
var _rendererState2;
var TAAUNode = class extends Node {
  static get type() {
    return "TAAUNode";
  }
  /**
   * Constructs a new TAAU node.
   *
   * @param {TextureNode} beautyNode - The texture node that represents the input of the effect.
   * @param {TextureNode} depthNode - A node that represents the scene's depth.
   * @param {TextureNode} velocityNode - A node that represents the scene's velocity.
   * @param {Camera} camera - The camera the scene is rendered with.
   */
  constructor(beautyNode, depthNode, velocityNode, camera) {
    super("vec4");
    this.isTAAUNode = true;
    this.updateBeforeType = NodeUpdateType.FRAME;
    this.beautyNode = beautyNode;
    this.depthNode = depthNode;
    this.velocityNode = velocityNode;
    this.camera = camera;
    this.depthThreshold = 5e-4;
    this.edgeDepthDiff = 1e-3;
    this.maxVelocityLength = 128;
    this.currentFrameWeight = 0.025;
    this._jitterIndex = 0;
    this._jitterOffset = uniform(new Vector2());
    this._historyRenderTarget = new RenderTarget(1, 1, { depthBuffer: false, type: HalfFloatType });
    this._historyRenderTarget.texture.name = "TAAU / History";
    this._resolveRenderTarget = new RenderTarget(1, 1, { depthBuffer: false, type: HalfFloatType });
    this._resolveRenderTarget.texture.name = "TAAU / Resolve";
    this._resolveMaterial = new NodeMaterial();
    this._resolveMaterial.name = "TAAU.resolve";
    this._seedMaterial = new NodeMaterial();
    this._seedMaterial.name = "TAAU.seed";
    this._textureNode = passTexture(this, this._resolveRenderTarget.texture);
    this._originalProjectionMatrix = new Matrix4();
    this._viewOffsetEnabled = false;
    this._cameraNearFar = uniform(new Vector2());
    this._historyTextureNode = texture(this._historyRenderTarget.texture);
    this._reprojection = new Reprojection(depthNode, velocityNode, camera);
    this._reprojection.previousDepthNode.value.name = "TAAU / Previous Depth";
  }
  /**
   * Returns the result of the effect as a texture node.
   *
   * @return {PassTextureNode} A texture node that represents the result of the effect.
   */
  getTextureNode() {
    return this._textureNode;
  }
  /**
   * Sets the output size of the effect (history and resolve targets). The
   * previous-depth texture is sized independently in `updateBefore()` to
   * track the scene's current depth texture.
   *
   * @param {number} outputWidth - The output width (drawing buffer width).
   * @param {number} outputHeight - The output height (drawing buffer height).
   */
  setSize(outputWidth, outputHeight) {
    this._historyRenderTarget.setSize(outputWidth, outputHeight);
    this._resolveRenderTarget.setSize(outputWidth, outputHeight);
  }
  /**
   * Applies the TAAU's current jitter to the projection matrix of the
   * scene's camera. The jitter is shrunk to one *output* pixel (rather than one
   * input pixel) so that the halton sequence gradually fills the output
   * sub-pixel grid over multiple frames.
   *
   * @param {number} inputWidth - The width of the input buffers the camera renders into.
   * @param {number} inputHeight - The height of the input buffers the camera renders into.
   */
  setViewOffset(inputWidth, inputHeight) {
    this._originalProjectionMatrix.copy(this.camera.projectionMatrix);
    this._viewOffsetEnabled = true;
    velocity.setProjectionMatrix(this._originalProjectionMatrix);
    const haltonOffset = _haltonOffsets[this._jitterIndex];
    const jitterX = haltonOffset[0] - 0.5;
    const jitterY = haltonOffset[1] - 0.5;
    this._jitterOffset.value.set(jitterX, jitterY);
    this.camera.projectionMatrix.premultiply(_jitterMatrix.makeTranslation(
      -2 * jitterX / inputWidth,
      2 * jitterY / inputHeight,
      0
    ));
    this.camera.projectionMatrixInverse.copy(this.camera.projectionMatrix).invert();
  }
  /**
   * Restores the original projection matrix of the scene's camera.
   */
  clearViewOffset() {
    if (this._viewOffsetEnabled === false) return;
    this._viewOffsetEnabled = false;
    this.camera.projectionMatrix.copy(this._originalProjectionMatrix);
    this.camera.projectionMatrixInverse.copy(this._originalProjectionMatrix).invert();
    velocity.setProjectionMatrix(null);
    this._jitterIndex++;
    this._jitterIndex = this._jitterIndex % _haltonOffsets.length;
  }
  /**
   * This method is used to render the effect once per frame.
   *
   * @param {NodeFrame} frame - The current node frame.
   */
  updateBefore(frame) {
    const { renderer } = frame;
    this._cameraNearFar.value.set(this.camera.near, this.camera.far);
    const drawingBufferSize = renderer.getDrawingBufferSize(_size2);
    const outputWidth = drawingBufferSize.width;
    const outputHeight = drawingBufferSize.height;
    _rendererState2 = RendererUtils.resetRendererState(renderer, _rendererState2);
    const needsRestart = this._reprojection.needsHistoryReset() || this._historyRenderTarget.width !== outputWidth || this._historyRenderTarget.height !== outputHeight;
    this.setSize(outputWidth, outputHeight);
    const historyRenderTarget = this._historyRenderTarget;
    this._historyRenderTarget = this._resolveRenderTarget;
    this._resolveRenderTarget = historyRenderTarget;
    this._historyTextureNode.value = this._historyRenderTarget.texture;
    this._textureNode.value = this._resolveRenderTarget.texture;
    if (needsRestart === true) {
      renderer.setRenderTarget(this._historyRenderTarget);
      _quadMesh2.material = this._seedMaterial;
      _quadMesh2.name = "TAAU / Seed";
      _quadMesh2.render(renderer);
      renderer.setRenderTarget(null);
    }
    renderer.setRenderTarget(this._resolveRenderTarget);
    _quadMesh2.material = this._resolveMaterial;
    _quadMesh2.name = "TAAU";
    _quadMesh2.render(renderer);
    renderer.setRenderTarget(null);
    this._reprojection.update(renderer);
    RendererUtils.restoreRendererState(renderer, _rendererState2);
  }
  /**
   * This method is used to setup the effect's render targets and TSL code.
   *
   * @param {NodeBuilder} builder - The current node builder.
   * @return {PassTextureNode}
   */
  setup(builder) {
    this.depthNode.build(builder);
    this.velocityNode.build(builder);
    this.beautyNode.build(builder);
    if (builder.renderPipeline && !builder.context.renderPipelineState.viewOffsetOwner) {
      builder.context.renderPipelineState.viewOffsetOwner = this;
      OnBeforeRenderPipeline(() => {
        const beautyRenderTarget = this.beautyNode.isRTTNode ? this.beautyNode.renderTarget : this.beautyNode.passNode.renderTarget;
        const inputWidth = beautyRenderTarget.texture.width;
        const inputHeight = beautyRenderTarget.texture.height;
        this.setViewOffset(inputWidth, inputHeight);
      });
      OnAfterRenderPipeline(() => {
        this.clearViewOffset();
      });
    }
    const historyNode = this._historyTextureNode;
    const resolve = Fn(() => {
      const uvNode = uv$1();
      const inputSize = this.beautyNode.size();
      const inputSizeF = vec2(inputSize);
      const pIn = uvNode.mul(inputSizeF);
      const closestTapF = pIn.sub(vec2(0.5).add(this._jitterOffset)).round();
      const closestTap = ivec2(closestTapF);
      const currentDepth = sampleCurrentDepth(this.depthNode, closestTapF, this._cameraNearFar);
      const closestDepth = currentDepth.get("closestDepth");
      const closestPositionTexel = currentDepth.get("closestPositionTexel");
      const farthestDepth = currentDepth.get("farthestDepth");
      const historyUV = this._reprojection.getHistoryUV(uvNode, closestPositionTexel).toConst();
      const previousDepth = this._reprojection.getPreviousDepth(historyUV, this._cameraNearFar);
      const isValidUV = historyUV.greaterThanEqual(0).all().and(historyUV.lessThanEqual(1).all());
      const isEdge = farthestDepth.sub(closestDepth).greaterThan(this.edgeDepthDiff);
      const isDisocclusion = closestDepth.sub(previousDepth).greaterThan(this.depthThreshold);
      const hasValidHistory = isValidUV.and(isEdge.or(isDisocclusion.not()));
      let centerColor, sampleMin, sampleMax;
      const sumColor = vec4(0).toVar();
      const sumWeight = float(0).toVar();
      const moment1 = vec4(0).toVar();
      const moment2 = vec4(0).toVar();
      const kernelScale = hasValidHistory.select(vec2(historyNode.size()).div(inputSizeF).min(1.99), vec2(1)).toConst();
      const offsets = [
        [0, 0],
        [-1, -1],
        [0, -1],
        [1, -1],
        [-1, 0],
        [1, 0],
        [-1, 1],
        [0, 1],
        [1, 1]
      ];
      for (const [x, y] of offsets) {
        const tap = closestTap.add(ivec2(x, y));
        const tapCenter = vec2(tap).add(vec2(0.5).add(this._jitterOffset));
        const delta = pIn.sub(tapCenter).mul(kernelScale);
        const d2 = delta.dot(delta);
        const taper = d2.mul(0.25).oneMinus().max(0);
        const w = d2.oneMinus().mul(taper.pow2()).mul(taper);
        const c = safeHalfFloat(this.beautyNode.load(tap.clamp(ivec2(0), ivec2(inputSize).sub(1))));
        if (x === 0 && y === 0) {
          centerColor = c;
          sampleMin = c;
          sampleMax = c;
        } else {
          sampleMin = sampleMin.min(c);
          sampleMax = sampleMax.max(c);
        }
        sumColor.addAssign(c.mul(w));
        sumWeight.addAssign(w);
        moment1.addAssign(c);
        moment2.addAssign(c.pow2());
      }
      const hasCoverage = sumWeight.greaterThan(1e-5);
      const filtered = sumColor.div(sumWeight.max(1e-5)).clamp(sampleMin, sampleMax);
      const currentColor = hasCoverage.select(filtered, centerColor);
      const N = float(offsets.length);
      const mean = moment1.div(N);
      const motionFactor = uvNode.sub(historyUV).mul(inputSizeF).length().div(this.maxVelocityLength).saturate();
      const varianceGamma = mix(0.5, 1, motionFactor.oneMinus().pow2());
      const variance = moment2.div(N).sub(mean.pow2()).max(0).sqrt().mul(varianceGamma);
      const minColor = mean.sub(variance);
      const maxColor = mean.add(variance);
      const historyColor = safeHalfFloat(historyNode.sample(historyUV));
      const clippedHistoryColor = clipAABB(mean.clamp(minColor, maxColor), historyColor, minColor, maxColor);
      const currentLuma = luminance(currentColor.rgb);
      const meanLuma = luminance(mean.rgb).toConst();
      const thinFeature = currentLuma.sub(meanLuma).abs().div(meanLuma).smoothstep(0, 0.2);
      const isDepthChanged = closestDepth.sub(previousDepth).abs().greaterThan(this.depthThreshold);
      const canLock = isValidUV.and(isDepthChanged.not());
      const hisL = luminance(historyColor.rgb), loL = luminance(sampleMin.rgb), hiL = luminance(sampleMax.rgb);
      const inRange = smoothstep(loL.mul(0.3), loL.mul(0.62), hisL).mul(smoothstep(hiL.mul(1.6), hiL.mul(3), hisL).oneMinus());
      const lock = canLock.select(thinFeature.mul(inRange), float(0));
      const lockedHistoryColor = mix(clippedHistoryColor, historyColor, lock);
      const sampleWeight = hasCoverage.select(sumWeight.mul(kernelScale.x.mul(kernelScale.y)), 0);
      const currentWeight = sampleWeight.mul(this.currentFrameWeight).toVar();
      currentWeight.assign(hasValidHistory.select(currentWeight.add(motionFactor).saturate(), 1));
      return flickerReduction(currentColor, lockedHistoryColor, currentWeight);
    });
    const sharedContext = context(builder.getSharedContext());
    this._resolveMaterial.contextNode = sharedContext;
    this._resolveMaterial.fragmentNode = resolve();
    this._seedMaterial.contextNode = sharedContext;
    this._seedMaterial.fragmentNode = this.beautyNode.sample(uv$1());
    return this._textureNode;
  }
  /**
   * Frees internal resources. This method should be called
   * when the effect is no longer required.
   */
  dispose() {
    super.dispose();
    this._historyRenderTarget.dispose();
    this._resolveRenderTarget.dispose();
    this._reprojection.dispose();
    this._resolveMaterial.dispose();
    this._seedMaterial.dispose();
  }
};
var _haltonOffsets = /* @__PURE__ */ haltonSequence(2, 3, 32);
var taau = (beautyNode, depthNode, velocityNode, camera) => new TAAUNode(convertToTexture(beautyNode), depthNode, velocityNode, camera);

// ../../node_modules/three/examples/jsm/tsl/display/BloomNode.js
var _quadMesh3 = /* @__PURE__ */ new QuadMesh();
var _size3 = /* @__PURE__ */ new Vector2();
var _BlurDirectionX = /* @__PURE__ */ new Vector2(1, 0);
var _BlurDirectionY = /* @__PURE__ */ new Vector2(0, 1);
var _rendererState3;
var luminosityHighPass = Fn(({ input, threshold, smoothWidth }) => {
  const color = safeHalfFloat(input).toConst();
  const v = luminance(color.rgb).toConst();
  const alpha = smoothstep(threshold, threshold.add(smoothWidth), v).toConst();
  return mix(vec4(0), color, alpha);
});
var BloomNode = class extends Node {
  static get type() {
    return "BloomNode";
  }
  /**
   * Constructs a new bloom node.
   *
   * @param {Node<vec4>} inputNode - The node that represents the input of the effect.
   * @param {number} [strength=1] - The strength of the bloom.
   * @param {number} [radius=0] - The radius of the bloom.
   * @param {number} [threshold=0] - The luminance threshold limits which bright areas contribute to the bloom effect.
   */
  constructor(inputNode, strength = 1, radius = 0, threshold = 0) {
    super("vec4");
    this.inputNode = inputNode;
    this.strength = strength.isNode ? strength : uniform(strength);
    this.radius = radius.isNode ? radius : uniform(radius);
    this.threshold = threshold.isNode ? threshold : uniform(threshold);
    this.smoothWidth = uniform(0.01);
    this.bloomTintColors = [new Vector3(1, 1, 1), new Vector3(1, 1, 1), new Vector3(1, 1, 1), new Vector3(1, 1, 1), new Vector3(1, 1, 1)];
    this._resolutionScale = 0.5;
    this.highPassFn = luminosityHighPass;
    this._renderTargetsHorizontal = [];
    this._renderTargetsVertical = [];
    this._nMips = 5;
    this._renderTargetBright = new RenderTarget(1, 1, { depthBuffer: false, type: HalfFloatType });
    this._renderTargetBright.texture.name = "Unreal Bloom / Bright";
    this._renderTargetBright.texture.generateMipmaps = false;
    for (let i = 0; i < this._nMips; i++) {
      const renderTargetHorizontal = new RenderTarget(1, 1, { depthBuffer: false, type: HalfFloatType });
      renderTargetHorizontal.texture.name = "Unreal Bloom / Horizontal " + i;
      renderTargetHorizontal.texture.generateMipmaps = false;
      this._renderTargetsHorizontal.push(renderTargetHorizontal);
      const renderTargetVertical = new RenderTarget(1, 1, { depthBuffer: false, type: HalfFloatType });
      renderTargetVertical.texture.name = "Unreal Bloom / Vertical " + i;
      renderTargetVertical.texture.generateMipmaps = false;
      this._renderTargetsVertical.push(renderTargetVertical);
    }
    this._compositeMaterial = null;
    this._highPassFilterMaterial = null;
    this._separableBlurMaterials = [];
    this._textureNodeBright = texture(this._renderTargetBright.texture);
    this._textureNodeBlur0 = texture(this._renderTargetsVertical[0].texture);
    this._textureNodeBlur1 = texture(this._renderTargetsVertical[1].texture);
    this._textureNodeBlur2 = texture(this._renderTargetsVertical[2].texture);
    this._textureNodeBlur3 = texture(this._renderTargetsVertical[3].texture);
    this._textureNodeBlur4 = texture(this._renderTargetsVertical[4].texture);
    this._textureOutput = passTexture(this, this._renderTargetsHorizontal[0].texture);
    this.updateBeforeType = NodeUpdateType.FRAME;
  }
  /**
   * Returns the result of the effect as a texture node.
   *
   * @return {PassTextureNode} A texture node that represents the result of the effect.
   */
  getTextureNode() {
    return this._textureOutput;
  }
  /**
   * Sets the resolution scale for the pass.
   * The resolution scale is a factor that is multiplied with the renderer's width and height.
   *
   * @param {number} resolutionScale - The resolution scale to set. A value of `1` means full resolution.
   * @return {BloomNode} A reference to this node.
   */
  setResolutionScale(resolutionScale) {
    this._resolutionScale = resolutionScale;
    return this;
  }
  /**
   * Gets the current resolution scale of the pass.
   *
   * @return {number} The current resolution scale. A value of `1` means full resolution.
   */
  getResolutionScale() {
    return this._resolutionScale;
  }
  /**
   * Sets the size of the effect.
   *
   * @param {number} width - The width of the effect.
   * @param {number} height - The height of the effect.
   */
  setSize(width, height) {
    let resx = Math.floor(width * this._resolutionScale);
    let resy = Math.floor(height * this._resolutionScale);
    this._renderTargetBright.setSize(resx, resy);
    for (let i = 0; i < this._nMips; i++) {
      this._renderTargetsHorizontal[i].setSize(resx, resy);
      this._renderTargetsVertical[i].setSize(resx, resy);
      this._separableBlurMaterials[i].invSize.value.set(1 / resx, 1 / resy);
      resx = Math.floor(resx / 2);
      resy = Math.floor(resy / 2);
    }
  }
  /**
   * This method is used to render the effect once per frame.
   *
   * @param {NodeFrame} frame - The current node frame.
   */
  updateBefore(frame) {
    const { renderer } = frame;
    _rendererState3 = RendererUtils.resetRendererState(renderer, _rendererState3);
    const size = renderer.getDrawingBufferSize(_size3);
    this.setSize(size.width, size.height);
    renderer.setRenderTarget(this._renderTargetBright);
    _quadMesh3.material = this._highPassFilterMaterial;
    _quadMesh3.name = "Bloom / High Pass";
    _quadMesh3.render(renderer);
    let inputRenderTarget = this._renderTargetBright;
    for (let i = 0; i < this._nMips; i++) {
      _quadMesh3.material = this._separableBlurMaterials[i];
      this._separableBlurMaterials[i].colorTexture.value = inputRenderTarget.texture;
      this._separableBlurMaterials[i].direction.value = _BlurDirectionX;
      renderer.setRenderTarget(this._renderTargetsHorizontal[i]);
      _quadMesh3.name = `Bloom / Blur / Mip ${i} / Horizontal`;
      _quadMesh3.render(renderer);
      this._separableBlurMaterials[i].colorTexture.value = this._renderTargetsHorizontal[i].texture;
      this._separableBlurMaterials[i].direction.value = _BlurDirectionY;
      renderer.setRenderTarget(this._renderTargetsVertical[i]);
      _quadMesh3.name = `Bloom / Blur / Mip ${i} / Vertical`;
      _quadMesh3.render(renderer);
      inputRenderTarget = this._renderTargetsVertical[i];
    }
    renderer.setRenderTarget(this._renderTargetsHorizontal[0]);
    _quadMesh3.material = this._compositeMaterial;
    _quadMesh3.name = "Bloom / Composite";
    _quadMesh3.render(renderer);
    RendererUtils.restoreRendererState(renderer, _rendererState3);
  }
  /**
   * This method is used to setup the effect's TSL code.
   *
   * @param {NodeBuilder} builder - The current node builder.
   * @return {PassTextureNode}
   */
  setup(builder) {
    const sharedContext = context(builder.getSharedContext());
    this._highPassFilterMaterial = this._highPassFilterMaterial || new NodeMaterial();
    this._highPassFilterMaterial.contextNode = sharedContext;
    this._highPassFilterMaterial.fragmentNode = this.highPassFn({ input: this.inputNode, threshold: this.threshold, smoothWidth: this.smoothWidth });
    this._highPassFilterMaterial.name = "Bloom_highPass";
    this._highPassFilterMaterial.needsUpdate = true;
    const kernelSizeArray = [6, 10, 14, 18, 22];
    for (let i = 0; i < this._nMips; i++) {
      this._separableBlurMaterials.push(this._getSeparableBlurMaterial(sharedContext, kernelSizeArray[i]));
    }
    const bloomFactors = array([1, 0.8, 0.6, 0.4, 0.2]);
    const bloomTintColors = uniformArray(this.bloomTintColors);
    const compositePass = Fn(() => {
      const color0 = lerpBloomFactor(bloomFactors.element(0), this.radius).mul(vec4(bloomTintColors.element(0), 1)).mul(this._textureNodeBlur0);
      const color1 = lerpBloomFactor(bloomFactors.element(1), this.radius).mul(vec4(bloomTintColors.element(1), 1)).mul(this._textureNodeBlur1);
      const color2 = lerpBloomFactor(bloomFactors.element(2), this.radius).mul(vec4(bloomTintColors.element(2), 1)).mul(this._textureNodeBlur2);
      const color3 = lerpBloomFactor(bloomFactors.element(3), this.radius).mul(vec4(bloomTintColors.element(3), 1)).mul(this._textureNodeBlur3);
      const color4 = lerpBloomFactor(bloomFactors.element(4), this.radius).mul(vec4(bloomTintColors.element(4), 1)).mul(this._textureNodeBlur4);
      const sum = color0.add(color1).add(color2).add(color3).add(color4);
      return sum.mul(this.strength);
    });
    this._compositeMaterial = this._compositeMaterial || new NodeMaterial();
    this._compositeMaterial.contextNode = sharedContext;
    this._compositeMaterial.fragmentNode = compositePass();
    this._compositeMaterial.name = "Bloom_comp";
    this._compositeMaterial.needsUpdate = true;
    return this._textureOutput;
  }
  /**
   * Frees internal resources. This method should be called
   * when the effect is no longer required.
   */
  dispose() {
    super.dispose();
    for (let i = 0; i < this._renderTargetsHorizontal.length; i++) {
      this._renderTargetsHorizontal[i].dispose();
    }
    for (let i = 0; i < this._renderTargetsVertical.length; i++) {
      this._renderTargetsVertical[i].dispose();
    }
    this._renderTargetBright.dispose();
    if (this._highPassFilterMaterial !== null) this._highPassFilterMaterial.dispose();
    if (this._compositeMaterial !== null) this._compositeMaterial.dispose();
    for (let i = 0; i < this._separableBlurMaterials.length; i++) {
      this._separableBlurMaterials[i].dispose();
    }
  }
  /**
   * Create a separable blur material for the given kernel radius.
   *
   * @private
   * @param {NodeContext} sharedContext
   * @param {number} kernelRadius - The kernel radius.
   * @return {NodeMaterial}
   */
  _getSeparableBlurMaterial(sharedContext, kernelRadius) {
    const coefficients = [];
    const sigma = kernelRadius / 3;
    for (let i = 0; i < kernelRadius; i++) {
      coefficients.push(0.39894 * Math.exp(-0.5 * i * i / (sigma * sigma)) / sigma);
    }
    const centerWeight = coefficients[0];
    const offsets = [];
    const weights = [];
    for (let i = 1; i < kernelRadius; i += 2) {
      const wa = coefficients[i];
      const wb = i + 1 < kernelRadius ? coefficients[i + 1] : 0;
      const w = wa + wb;
      offsets.push((i * wa + (i + 1) * wb) / w);
      weights.push(w);
    }
    const colorTexture = texture(null);
    const gaussianOffsets = array(offsets);
    const gaussianWeights = array(weights);
    const invSize = uniform(new Vector2());
    const direction = uniform(new Vector2(0.5, 0.5));
    const uvNode = uv$1();
    const sampleTexel = (uv) => colorTexture.sample(uv);
    const separableBlurPass = Fn(() => {
      const diffuseSum = sampleTexel(uvNode).rgb.mul(centerWeight).toVar();
      Loop({ start: int(0), end: int(offsets.length), type: "int", condition: "<" }, ({ i }) => {
        const w = gaussianWeights.element(i);
        const uvOffset = direction.mul(invSize).mul(gaussianOffsets.element(i));
        const sample1 = sampleTexel(uvNode.add(uvOffset)).rgb;
        const sample2 = sampleTexel(uvNode.sub(uvOffset)).rgb;
        diffuseSum.addAssign(add(sample1, sample2).mul(w));
      });
      return vec4(diffuseSum, 1);
    });
    const separableBlurMaterial = new NodeMaterial();
    separableBlurMaterial.contextNode = sharedContext;
    separableBlurMaterial.fragmentNode = separableBlurPass();
    separableBlurMaterial.name = "Bloom_separable";
    separableBlurMaterial.needsUpdate = true;
    separableBlurMaterial.colorTexture = colorTexture;
    separableBlurMaterial.direction = direction;
    separableBlurMaterial.invSize = invSize;
    return separableBlurMaterial;
  }
};
var lerpBloomFactor = Fn(({ factor, radius }) => {
  const mirrorFactor = float(1.2).sub(factor);
  return mix(factor, mirrorFactor, radius);
}, { factor: "float", radius: "float", return: "float" });
var bloom = (node, strength, radius, threshold) => new BloomNode(nodeObject(node), strength, radius, threshold);

// ../../node_modules/three/examples/jsm/tsl/display/FXAANode.js
var FXAANode = class extends Node {
  static get type() {
    return "FXAANode";
  }
  /**
   * Constructs a new FXAA node.
   *
   * @param {TextureNode} textureNode - The texture node that represents the input of the effect.
   */
  constructor(textureNode) {
    super("vec4");
    this.textureNode = textureNode;
    this.updateBeforeType = NodeUpdateType.FRAME;
    this._invSize = uniform(new Vector2());
  }
  /**
   * This method is used to update the effect's uniforms once per frame.
   *
   * @param {NodeFrame} frame - The current node frame.
   */
  updateBefore() {
    const map = this.textureNode.value;
    this._invSize.value.set(1 / map.image.width, 1 / map.image.height);
  }
  /**
   * This method is used to setup the effect's TSL code.
   *
   * @param {NodeBuilder} builder - The current node builder.
   * @return {ShaderCallNodeInternal}
   */
  setup() {
    const textureNode = this.textureNode.bias(-100);
    const uvNode = textureNode.uvNode || uv$1();
    const EDGE_STEP_COUNT = float(6);
    const EDGE_GUESS = float(8);
    const EDGE_STEPS = uniformArray([1, 1.5, 2, 2, 2, 4]);
    const _ContrastThreshold = float(0.0312);
    const _RelativeThreshold = float(0.063);
    const _SubpixelBlending = float(1);
    const Sample = Fn(([uv]) => {
      return textureNode.sample(uv);
    });
    const SampleLuminance = Fn(([uv]) => {
      return dot(Sample(uv).rgb, vec3(0.3, 0.59, 0.11));
    });
    const SampleLuminanceOffset = Fn(([texSize, uv, uOffset, vOffset]) => {
      const shiftedUv = uv.add(texSize.mul(vec2(uOffset, vOffset)));
      return SampleLuminance(shiftedUv);
    });
    const ShouldSkipPixel = (l) => {
      const threshold = max(_ContrastThreshold, _RelativeThreshold.mul(l.highest));
      return l.contrast.lessThan(threshold);
    };
    const SampleLuminanceNeighborhood = (texSize, uv) => {
      const m = SampleLuminance(uv);
      const n = SampleLuminanceOffset(texSize, uv, 0, -1);
      const e = SampleLuminanceOffset(texSize, uv, 1, 0);
      const s = SampleLuminanceOffset(texSize, uv, 0, 1);
      const w = SampleLuminanceOffset(texSize, uv, -1, 0);
      const ne = SampleLuminanceOffset(texSize, uv, 1, -1);
      const nw = SampleLuminanceOffset(texSize, uv, -1, -1);
      const se = SampleLuminanceOffset(texSize, uv, 1, 1);
      const sw = SampleLuminanceOffset(texSize, uv, -1, 1);
      const highest = max(s, e, n, w, m);
      const lowest = min(s, e, n, w, m);
      const contrast = highest.sub(lowest);
      return { m, n, e, s, w, ne, nw, se, sw, highest, lowest, contrast };
    };
    const DeterminePixelBlendFactor = (l) => {
      let f = float(2).mul(l.s.add(l.e).add(l.n).add(l.w));
      f = f.add(l.se.add(l.sw).add(l.ne).add(l.nw));
      f = f.mul(1 / 12);
      f = abs(f.sub(l.m));
      f = clamp(f.div(max(l.contrast, 0)), 0, 1);
      const blendFactor = smoothstep(0, 1, f);
      return blendFactor.mul(blendFactor).mul(_SubpixelBlending);
    };
    const DetermineEdge = (texSize, l) => {
      const horizontal = abs(l.s.add(l.n).sub(l.m.mul(2))).mul(2).add(
        abs(l.se.add(l.ne).sub(l.e.mul(2))).add(
          abs(l.sw.add(l.nw).sub(l.w.mul(2)))
        )
      );
      const vertical = abs(l.e.add(l.w).sub(l.m.mul(2))).mul(2).add(
        abs(l.se.add(l.sw).sub(l.s.mul(2))).add(
          abs(l.ne.add(l.nw).sub(l.n.mul(2)))
        )
      );
      const isHorizontal = horizontal.greaterThanEqual(vertical);
      const pLuminance = select(isHorizontal, l.s, l.e);
      const nLuminance = select(isHorizontal, l.n, l.w);
      const pGradient = abs(pLuminance.sub(l.m));
      const nGradient = abs(nLuminance.sub(l.m));
      const pixelStep = select(isHorizontal, texSize.y, texSize.x).toVar();
      const oppositeLuminance = float().toVar();
      const gradient = float().toVar();
      If(pGradient.lessThan(nGradient), () => {
        pixelStep.assign(pixelStep.negate());
        oppositeLuminance.assign(nLuminance);
        gradient.assign(nGradient);
      }).Else(() => {
        oppositeLuminance.assign(pLuminance);
        gradient.assign(pGradient);
      });
      return { isHorizontal, pixelStep, oppositeLuminance, gradient };
    };
    const DetermineEdgeBlendFactor = (texSize, l, e, uv) => {
      const uvEdge = uv.toVar();
      const edgeStep = vec2().toVar();
      If(e.isHorizontal, () => {
        uvEdge.y.addAssign(e.pixelStep.mul(0.5));
        edgeStep.assign(vec2(texSize.x, 0));
      }).Else(() => {
        uvEdge.x.addAssign(e.pixelStep.mul(0.5));
        edgeStep.assign(vec2(0, texSize.y));
      });
      const edgeLuminance = l.m.add(e.oppositeLuminance).mul(0.5);
      const gradientThreshold = e.gradient.mul(0.25);
      const puv = uvEdge.add(edgeStep.mul(EDGE_STEPS.element(0))).toVar();
      const pLuminanceDelta = SampleLuminance(puv).sub(edgeLuminance).toVar();
      const pAtEnd = abs(pLuminanceDelta).greaterThanEqual(gradientThreshold).toVar();
      Loop({ start: 1, end: EDGE_STEP_COUNT }, ({ i }) => {
        If(pAtEnd, () => {
          Break();
        });
        puv.addAssign(edgeStep.mul(EDGE_STEPS.element(i)));
        pLuminanceDelta.assign(SampleLuminance(puv).sub(edgeLuminance));
        pAtEnd.assign(abs(pLuminanceDelta).greaterThanEqual(gradientThreshold));
      });
      If(pAtEnd.not(), () => {
        puv.addAssign(edgeStep.mul(EDGE_GUESS));
      });
      const nuv = uvEdge.sub(edgeStep.mul(EDGE_STEPS.element(0))).toVar();
      const nLuminanceDelta = SampleLuminance(nuv).sub(edgeLuminance).toVar();
      const nAtEnd = abs(nLuminanceDelta).greaterThanEqual(gradientThreshold).toVar();
      Loop({ start: 1, end: EDGE_STEP_COUNT }, ({ i }) => {
        If(nAtEnd, () => {
          Break();
        });
        nuv.subAssign(edgeStep.mul(EDGE_STEPS.element(i)));
        nLuminanceDelta.assign(SampleLuminance(nuv).sub(edgeLuminance));
        nAtEnd.assign(abs(nLuminanceDelta).greaterThanEqual(gradientThreshold));
      });
      If(nAtEnd.not(), () => {
        nuv.subAssign(edgeStep.mul(EDGE_GUESS));
      });
      const pDistance = float().toVar();
      const nDistance = float().toVar();
      If(e.isHorizontal, () => {
        pDistance.assign(puv.x.sub(uv.x));
        nDistance.assign(uv.x.sub(nuv.x));
      }).Else(() => {
        pDistance.assign(puv.y.sub(uv.y));
        nDistance.assign(uv.y.sub(nuv.y));
      });
      const shortestDistance = float().toVar();
      const deltaSign = bool().toVar();
      If(pDistance.lessThanEqual(nDistance), () => {
        shortestDistance.assign(pDistance);
        deltaSign.assign(pLuminanceDelta.greaterThanEqual(0));
      }).Else(() => {
        shortestDistance.assign(nDistance);
        deltaSign.assign(nLuminanceDelta.greaterThanEqual(0));
      });
      const blendFactor = float().toVar();
      If(deltaSign.equal(l.m.sub(edgeLuminance).greaterThanEqual(0)), () => {
        blendFactor.assign(0);
      }).Else(() => {
        blendFactor.assign(float(0.5).sub(shortestDistance.div(pDistance.add(nDistance))));
      });
      return blendFactor;
    };
    const ApplyFXAA = Fn(([uv, texSize]) => {
      const luminance2 = SampleLuminanceNeighborhood(texSize, uv);
      const finalUv = vec2(uv).toVar();
      If(ShouldSkipPixel(luminance2).not(), () => {
        const pixelBlend = DeterminePixelBlendFactor(luminance2);
        const edge = DetermineEdge(texSize, luminance2);
        const edgeBlend = DetermineEdgeBlendFactor(texSize, luminance2, edge, uv);
        const finalBlend = max(pixelBlend, edgeBlend);
        If(edge.isHorizontal, () => {
          finalUv.y.addAssign(edge.pixelStep.mul(finalBlend));
        }).Else(() => {
          finalUv.x.addAssign(edge.pixelStep.mul(finalBlend));
        });
      });
      return Sample(finalUv);
    });
    const fxaa2 = Fn(() => {
      return ApplyFXAA(uvNode, this._invSize);
    });
    const outputNode = fxaa2();
    return outputNode;
  }
};
var fxaa = (node) => new FXAANode(convertToTexture(node));

// src/world/rel/post.js
var A = { fogK: uniform(0.01), fogH: uniform(3.5), fogY: uniform(0), amb: uniform(new Color(0.016, 0.016, 0.02)), mist: uniform(0), mistH: uniform(1.7), mistC: uniform(new Color(0, 0, 0)), mR: uniform(0), dust: uniform(0), dustP: uniform(new Vector3(0.5, 1.6, 31.5)), dustR: uniform(6), inK: uniform(0.02), scat: uniform(1), airC: uniform(new Color(1, 1, 1)), airO: uniform(new Color(1, 1, 1)), keyCol: uniform(new Color(0, 0, 0)), keyK: uniform(1), keyO: uniform(1), clump: uniform(0.35), clr: uniform(new Vector2(1, 7)), gnd: uniform(0), pl: uniformArray(Array.from({ length: 6 }, () => new Vector4()), "vec4"), pn: uniform(0, "int"), plIn: uniform(0), plB: uniform(0), alb: uniform(0.34), hg: uniform(1), plC: uniform(new Color(0.5, 0.8, 1.2)) };
var P = { exposure: uniform(1), ear: uniform(0), blur: uniform(0), desat: uniform(0), vig: uniform(0.32), hurt: uniform(0), dof: uniform(0), focus: uniform(4), grain: uniform(0.028), contrast: uniform(1.2), punch: uniform(1.35), gain: uniform(2.9), cool: uniform(0), warm: uniform(0), bloom: uniform(0.09), mb: uniform(0.22), mbt: uniform(1), streak: uniform(0.05), near: uniform(0), coolC: uniform(new Color(0.78, 0.96, 1.26)), glare: uniform(0), sat: uniform(1.28), tint: uniform(new Color(1, 1, 1)), oliv: uniform(0), bd: uniform(0.58), aoK: uniform(0.6), aoV: uniform(0) };
var _ph = (() => {
  const d = new DepthTexture(4, 4);
  d.compareFunction = LessEqualCompare;
  d.name = "airShadowPlaceholder";
  return d;
})();
function makePost(ctx, light, key) {
  const { renderer, scene, camera } = ctx, gl = !renderer.backend.isWebGPUBackend, q = ctx.q, hi = q === "high" || q === "ultra", low = q === "low";
  const nf = uniform(0);
  const sp = pass(scene, camera, { samples: 0 });
  const useV = !gl && !low;
  const M = { output, normal: vec4(packNormalToRGB(normalView), 1) };
  if (useV) M.velocity = vec4(velocity, 0, 1);
  const mr = mrt(M);
  if (useV) mr.setBlendMode("velocity", new BlendMode(NormalBlending));
  mr.setBlendMode("normal", new BlendMode(NormalBlending));
  sp.setMRT(mr);
  const nt = sp.getTexture("normal");
  nt.type = UnsignedByteType;
  const col = sp.getTextureNode("output"), nrmT = sp.getTextureNode("normal"), dep = sp.getTextureNode("depth"), vel = useV ? sp.getTextureNode("velocity") : null;
  const pinv = uniform(camera.projectionMatrixInverse), cw = uniform(camera.matrixWorld), cp = uniform(camera.position);
  let aoT = null, aoN = null;
  if (!low || !gl) {
    const sn = sample((u) => unpackRGBToNormal(nrmT.sample(u).rgb));
    const g = ao(dep, sn, camera);
    g.resolutionScale = 0.5;
    g.radius.value = 0.55;
    g.thickness.value = 0.6;
    g.samples.value = hi ? 12 : 8;
    g.useTemporalFiltering = useV;
    aoN = g;
    aoT = g.getTextureNode();
  }
  const steps = low ? 12 : hi ? 26 : 15;
  const wpos = (u) => cw.mul(vec4(getViewPosition(u, dep.sample(u).r, pinv), 1)).xyz;
  const shN = texture(_ph);
  const keyM = lightShadowMatrix(key), keyP = uniform(key.position);
  const air = Fn(() => {
    const u = uv$1(), W = wpos(u).toVar(), V3 = W.sub(cp).toVar(), D3 = V3.length().toVar(), I = V3.div(D3).toVar(), T = min(D3, 70).toVar();
    const jit = fract(interleavedGradientNoise(screenCoordinate.xy).add(nf.mul(0.61803399))).toVar();
    const tr = float(1).toVar(), L = vec3(0).toVar();
    const hg = (mu) => {
      const x = float(1.36).sub(mu.mul(1.2));
      return mix(float(1), float(0.64).div(x.mul(x.sqrt())).mul(0.52).add(0.4), A.hg);
    };
    Loop(steps, ({ i }) => {
      const a = float(i).add(jit).div(steps), a2 = a.mul(a), t = a2.mul(T), dt = a.mul(2).div(steps).mul(T), p = cp.add(I.mul(t)).toVar();
      const inn = light.inV.inside(p).greaterThan(0.3).toVar();
      const nz = texture(MACRO, p.xz.mul(0.043).add(vec2(p.y.mul(0.05).add(time.mul(6e-3)), time.mul(4e-3)))).level(0).g, nz2 = texture(MACRO, vec2(p.x.add(p.z).mul(0.031).sub(time.mul(5e-3)), p.y.mul(0.07).add(time.mul(0.01)))).level(0).r;
      const nz3 = texture(MACRO, vec2(p.x.mul(0.115).add(p.y.mul(0.06)).sub(time.mul(0.01)), p.z.mul(0.115).sub(p.y.mul(0.085)).add(time.mul(7e-3)))).level(0).g, nn = mix(nz.mul(nz2).mul(2.6).add(0.18), smoothstep(0.34, 0.78, nz3.mul(0.62).add(nz2.mul(0.38))).mul(2.5).add(0.05), A.clump);
      const den = A.fogK.mul(exp(p.y.sub(A.fogY).max(0).div(A.fogH).negate())).mul(nn).toVar();
      If(inn, () => {
        den.assign(A.inK.mul(nn));
      });
      const dd = p.sub(A.dustP).div(A.dustR), r2 = dot(dd, dd);
      den.addAssign(A.dust.mul(exp(r2.mul(-1.4))).mul(nn.mul(1.2)));
      den.addAssign(inn.select(A.inK, A.fogK).mul(A.gnd).mul(exp(p.y.sub(A.fogY).max(0).div(-0.55))).mul(smoothstep(0.36, 0.72, nz3.mul(0.6).add(nz2.mul(0.4)))));
      const pd = float(0).toVar();
      Loop(A.pn, ({ i: j }) => {
        const q2 = A.pl.element(j), h = p.y.sub(q2.y).toVar(), hh = h.max(0), ax = p.x.sub(q2.x).sub(hh.mul(0.4)).add(sin(hh.mul(0.34).sub(time.mul(0.22)).add(q2.x)).mul(hh.min(9)).mul(A.plB)), az = p.z.sub(q2.z).sub(hh.mul(0.17)), rr = hh.mul(0.3).add(0.6).toVar();
        pd.addAssign(q2.w.mul(exp(ax.mul(ax).add(az.mul(az)).div(rr.mul(rr)).negate())).mul(smoothstep(-0.4, 1.1, h)).div(rr.mul(0.55).add(0.5)));
      });
      If(pd.greaterThan(5e-4), () => {
        const pz = texture(MACRO, vec2(p.x.add(p.z.mul(0.8)).mul(0.105), p.y.mul(0.08).sub(time.mul(0.075)))).level(0).r;
        pd.mulAssign(smoothstep(0.3, 0.68, pz).mul(1.9).add(0.1).mul(inn.select(A.plIn, 1)));
      });
      const riv = smoothstep(64, 72, p.z).mul(smoothstep(118, 108, p.z));
      den.addAssign(A.mist.mul(riv).mul(exp(p.y.add(2.6).max(0).div(A.mistH).negate())).mul(nz2.mul(1.9)));
      const l0 = vec3(0).toVar(), cd = float(0).toVar();
      If(inn, () => {
        l0.assign(light.inV.L0(p).mul(A.airC));
        cd.assign(light.coI.at(p).x);
      }).Else(() => {
        l0.assign(light.outV.L0(p).mul(A.airO).mul(light.outK));
        cd.assign(light.coO.at(p).x);
      });
      const li = chill(l0.mul(light.probeK)).mul(0.3183).add(A.amb).toVar();
      li.addAssign(light.cold.mul(cd).mul(0.3183));
      If(SUN.on.greaterThan(0).and(riv.greaterThan(0.01)), () => {
        li.addAssign(SUN.col.mul(skyline(vec3(p.x, p.y.add(4), p.z))).mul(riv).mul(0.034));
      });
      Loop(light.count, ({ i: j }) => {
        const lp = light.pos.element(j).toVar(), dv = lp.xyz.sub(p).toVar(), d2 = dot(dv, dv).toVar();
        If(d2.lessThan(lp.w.mul(lp.w)), () => {
          const lc = light.col.element(j), ld = light.dir.element(j).toVar();
          const w = smoothstep(lp.w.mul(lp.w), 0, d2);
          const cone = smoothstep(ld.w, ld.w.add(0.12), dot(dv.normalize().negate(), ld.xyz)).max(ld.w.lessThan(-0.99).select(1, 0));
          li.addAssign(lc.rgb.mul(light.xk.element(j).x).mul(w).mul(cone).mul(hg(dot(I, dv.normalize()))).div(d2.add(0.5)).mul(0.0796));
        });
      });
      const s4 = keyM.mul(vec4(p, 1)).toVar(), sc = s4.xyz.div(s4.w).toVar();
      const c2 = vec2(sc.x, sc.y.oneMinus()).toVar(), ok = c2.x.greaterThan(0).and(c2.x.lessThan(1)).and(c2.y.greaterThan(0)).and(c2.y.lessThan(1)).and(s4.w.greaterThan(0));
      const kd = keyP.sub(p), k2 = dot(kd, kd), sp2 = smoothstep(0.5, 0.42, c2.sub(0.5).length());
      const vis = ok.select(shN.sample(c2).compare(sc.z.sub(2e-3)).r, 0);
      li.addAssign(A.keyCol.mul(A.keyK).mul(inn.select(1, A.keyO)).mul(vis).mul(sp2).mul(hg(dot(I, kd.normalize()))).div(k2.max(1)).mul(0.11));
      li.assign(murk(li));
      den.mulAssign(smoothstep(A.clr.x, A.clr.y, t).mul(0.88).add(0.12));
      const dE = den.add(pd), ex = dE.mul(dt), a1 = float(1).sub(exp(ex.negate()));
      L.addAssign(li.mul(a1).mul(tr).mul(A.scat).mul(den.add(pd.mul(A.alb)).div(dE.max(1e-6))));
      tr.mulAssign(exp(ex.negate()));
    });
    If(A.mR.greaterThan(0).and(I.z.greaterThan(0.05)), () => {
      Loop(4, ({ i }) => {
        const k = float(i), zk = k.mul(7.5).add(87), tk = zk.sub(cp.z).div(I.z), p = cp.add(I.mul(tk)).toVar(), sh = k.mul(0.37).add(time.mul(3e-3).mul(k.mul(0.35).add(1)));
        const n1 = texture(MACRO, vec2(p.x.mul(0.0125).add(sh), p.y.mul(0.035).add(k.mul(0.21)))).level(0).r, n2 = texture(MACRO, vec2(p.x.mul(0.041).sub(sh.mul(1.7)), p.y.mul(0.11).sub(time.mul(4e-3)).add(k.mul(0.53)))).level(0).g, n = smoothstep(0.28, 0.72, n1.mul(0.62).add(n2.mul(0.38))).toVar();
        const top = n.mul(1.5).add(2.7), h = smoothstep(top, top.sub(2.6), p.y), d = A.mR.mul(h).mul(n.mul(n).mul(1.75).add(0.16)).mul(smoothstep(0, 5, D3.sub(tk))).mul(step(0, tk)).toVar(), a = float(1).sub(exp(d.negate())).toVar();
        const g = exp(p.x.add(2).div(46).pow(2).negate()).mul(0.6).add(0.4), lo = smoothstep(3.2, -1.6, p.y).mul(0.75).add(0.35);
        L.addAssign(A.mistC.mul(g).mul(lo).mul(n.mul(0.85).add(0.45)).mul(a).mul(tr));
        tr.mulAssign(a.oneMinus());
      });
    });
    const rest = D3.sub(T).max(0), far = float(1).sub(exp(rest.mul(A.fogK).mul(exp(cp.y.sub(A.fogY).max(0).div(A.fogH.mul(3)).negate())).mul(-0.42))).mul(step(D3, 760));
    const hz = vec3(I.x, I.y.max(0.02).mul(0.3), I.z).normalize();
    L.addAssign(skyFn(hz, float(1)).mul(far).mul(tr).mul(1));
    tr.mulAssign(float(1).sub(far));
    return vec4(L, tr);
  });
  const airT = rtt(air(), null, null, { resolutionScale: low ? 0.25 : 0.34, depthBuffer: false }), airK = low ? 0.25 : 0.34;
  airT.value.minFilter = airT.value.magFilter = LinearFilter;
  const comp = Fn(() => {
    const u = uv$1(), c = col.sample(u).rgb.toVar();
    if (aoT) {
      const o = aoT.sample(u).r;
      c.mulAssign(mix(vec3(1), vec3(o), P.aoK));
      If(P.aoV.greaterThan(0.5), () => {
        c.assign(vec3(o).mul(0.4));
      });
    }
    const px = vec2(1).div(screenSize).div(low ? 0.25 : 0.34).mul(1.12), vz = (q2) => getViewPosition(q2, dep.sample(q2).r, pinv).z.negate(), z0 = vz(u).toVar(), f = airT.sample(u).mul(0.3).toVar(), W = float(0.3).toVar();
    for (const [x, y, k] of [[1, 0, 0.16], [-1, 0, 0.16], [0, 1, 0.16], [0, -1, 0.16], [1, 1, 0.1], [-1, 1, 0.1], [1, -1, 0.1], [-1, -1, 0.1]]) {
      const q2 = u.add(px.mul(vec2(x, y))), w = exp(abs(vz(q2).sub(z0)).div(z0.mul(0.06).add(0.05)).negate()).mul(k).toVar();
      f.addAssign(airT.sample(q2).mul(w));
      W.addAssign(w);
    }
    f.divAssign(W);
    return vec4(c.mul(f.a).add(f.rgb), 1);
  })();
  let img, taaN = null;
  let compR = null;
  if (useV) {
    compR = rtt(comp, null, null, { depthBuffer: false });
    compR.value.minFilter = compR.value.magFilter = LinearFilter;
    const t = taaN = taau(compR, dep, vel, camera);
    img = t.getTextureNode ? t.getTextureNode() : t;
  } else img = compR = rtt(comp, null, null, { depthBuffer: false });
  const bl = bloom(img, 1, 0.62, 0.85);
  if (!hi) bl.setResolutionScale(0.25);
  const cocAt = (u) => abs(getViewPosition(u, dep.sample(u).r, pinv).z.negate().sub(P.focus)).div(getViewPosition(u, dep.sample(u).r, pinv).z.negate().max(0.1)).mul(P.dof).mul(0.012).clamp(0, 7e-3).add(P.blur.mul(85e-4));
  const soft2 = rtt(Fn(() => {
    const u = uv$1(), o = vec2(0.6).div(screenSize);
    const q2 = (v) => {
      const k = cocAt(v).mul(60).add(8e-4).toVar();
      return vec4(img.sample(v).rgb.min(14).mul(k), k);
    };
    return q2(u.add(o)).add(q2(u.sub(o))).add(q2(u.add(o.mul(vec2(1, -1))))).add(q2(u.add(o.mul(vec2(-1, 1))))).mul(0.25);
  })(), null, null, { resolutionScale: 0.25, depthBuffer: false });
  soft2.value.minFilter = soft2.value.magFilter = LinearFilter;
  const lens = Fn(() => {
    const u = uv$1().toVar(), sh = vec2(sin(time.mul(1.7)), cos(time.mul(1.3))).mul(P.ear.mul(6e-3)).toVar();
    const z = getViewPosition(u, dep.sample(u).r, pinv).z.negate();
    const coc = abs(z.sub(P.focus)).div(z.max(0.1)).mul(P.dof).mul(0.012).clamp(0, 7e-3).add(P.blur.mul(85e-4)).toVar();
    const c = img.sample(u).rgb.toVar();
    const as = screenSize.x.div(screenSize.y);
    If(coc.greaterThan(22e-4), () => {
      const s = vec4(0).toVar(), a0 = interleavedGradientNoise(screenCoordinate.xy).mul(0.29), k0 = coc.mul(60);
      Loop(22, ({ i }) => {
        const r = sqrt(float(i).add(0.5).div(22)), a = float(i).mul(2.399963).add(a0), t = soft2.sample(u.add(vec2(cos(a), sin(a).mul(as)).mul(r).mul(coc))).toVar();
        const w = smoothstep(k0.mul(0.12), k0.mul(0.6), t.a).add(2e-3);
        s.addAssign(vec4(t.rgb.mul(w), t.a.mul(w)));
      });
      c.assign(s.rgb.div(s.a));
    }).ElseIf(coc.greaterThan(6e-4), () => {
      const s = vec3(0).toVar(), a0 = interleavedGradientNoise(screenCoordinate.xy).mul(1.05);
      Loop(12, ({ i }) => {
        const r = sqrt(float(i).add(0.5).div(12)), a = float(i).mul(2.399963).add(a0);
        s.addAssign(img.sample(u.add(vec2(cos(a), sin(a).mul(as)).mul(r).mul(coc))).rgb.min(12));
      });
      c.assign(s.div(12));
    });
    If(P.ear.greaterThan(0.01), () => {
      const s = vec3(0).toVar(), j = interleavedGradientNoise(screenCoordinate.xy.add(nf.mul(5.588)));
      Loop(7, ({ i }) => {
        s.addAssign(img.sample(u.add(sh.mul(0.7).mul(float(i).add(j).div(7).mul(2).sub(1)))).rgb.min(12));
      });
      c.assign(mix(c, s.div(7), P.ear.mul(0.6)));
    });
    if (useV) {
      const vv = vel.sample(u).xy.mul(vec2(0.5, -0.5)).mul(P.mb).mul(P.mbt).toVar(), ln = vv.mul(screenSize).length().toVar();
      If(ln.greaterThan(2), () => {
        vv.mulAssign(float(0.012).div(vv.length().max(0.012)));
        const s = vec4(0).toVar(), j = interleavedGradientNoise(screenCoordinate.xy.add(nf.mul(5.588))).toVar();
        Loop(8, ({ i }) => {
          const t = u.add(vv.mul(float(i).add(j).div(8).sub(0.5))).clamp(1e-3, 0.999), zt = getViewPosition(t, dep.sample(t).r, pinv).z.negate(), w = smoothstep(0.25, 0.5, zt.div(z)).add(0.01);
          s.addAssign(vec4(img.sample(t).rgb.min(float(2.5).div(P.exposure)).mul(w), w));
        });
        c.assign(mix(c, s.rgb.div(s.a), smoothstep(2, 6, ln).mul(smoothstep(6e-4, 22e-4, coc).oneMinus()).mul(smoothstep(0.55, 1.05, z))));
      });
    }
    c.mulAssign(float(1).sub(P.near.mul(smoothstep(1.5, 2.3, z)).mul(smoothstep(11, 5, z))));
    return c;
  });
  const st = rtt(Fn(() => {
    const u = uv$1(), s = vec3(0).toVar(), W = float(0).toVar();
    Loop(17, ({ i }) => {
      const o = float(i).sub(8), w = exp(o.abs().mul(-0.3)), t = soft2.sample(vec2(u.x.add(o.mul(85e-4)).clamp(0, 1), u.y)).rgb.toVar(), y = luminance(t).mul(P.exposure).max(1e-4);
      s.addAssign(t.mul(smoothstep(2, 7, y)).min(8).mul(w));
      W.addAssign(w);
    });
    return vec4(s.div(W), 1);
  })(), null, null, { resolutionScale: 0.125, depthBuffer: false });
  st.value.minFilter = st.value.magFilter = LinearFilter;
  const fin = Fn(() => {
    const u = uv$1(), c = lens().toVar();
    c.addAssign(bl.rgb.mul(P.bloom));
    c.addAssign(st.sample(u).rgb.mul(vec3(0.8, 0.92, 1.15)).mul(P.streak));
    c.mulAssign(P.exposure);
    If(P.glare.greaterThan(4e-3), () => {
      const as = screenSize.x.div(screenSize.y), gp = u.sub(0.5).mul(vec2(as, 1)), gr = dot(gp, gp);
      c.assign(mix(c, c.mul(0.6).add(vec3(0.8, 0.9, 1).mul(exp(gr.mul(-9)).mul(0.3).add(exp(gr.mul(-70)).mul(0.34)).add(0.055))), P.glare));
    });
    const l = luminance(c);
    c.assign(mix(c, vec3(l), P.desat));
    c.mulAssign(mix(vec3(1), vec3(1.06, 1, 0.93), P.warm).mul(P.tint));
    const r = u.sub(0.5).length();
    c.mulAssign(smoothstep(0.98, 0.28, r.mul(P.vig.mul(0.9).add(0.55))).mul(P.vig).add(P.vig.oneMinus()));
    c.assign(mix(c, c.mul(vec3(1, 0.24, 0.2)), P.hurt.mul(smoothstep(0.22, 0.72, r))));
    {
      const hx = c.r.sub(c.b.mul(1.6)).sub(0.55).max(0);
      c.g.assign(max(c.g, min(c.g.add(hx.mul(0.17)), c.r.mul(0.86))));
    }
    const a = agxToneMapping(c, float(1)).toVar();
    const y = luminance(a);
    a.assign(mix(vec3(y), a, P.sat.mul(0.88)));
    a.g.subAssign(min(a.r, a.g).sub(a.b).max(0).mul(P.oliv));
    a.assign(a.max(0).pow(vec3(P.contrast)));
    {
      const yl = luminance(a).max(1e-5).toVar();
      a.mulAssign(yl.pow(P.punch.sub(1)).mul(P.gain).max(0.72));
      a.divAssign(a.pow(vec3(3)).add(1).pow(vec3(1 / 3)));
      {
        const mx = max(a.r, max(a.g, a.b)).max(1e-4), wm = a.r.sub(a.b).div(mx);
        a.mulAssign(mix(vec3(1), P.coolC, smoothstep(0.2, 4e-3, luminance(a)).mul(P.cool).mul(smoothstep(0.62, 0.1, wm))));
      }
    }
    {
      const mb = max(a.r, max(a.g, a.b)).max(1e-4).toVar(), ly = luminance(a).toVar(), kb = a.b.sub(a.r).div(mb).sub(0.15).div(0.45).clamp(0, 1).mul(P.bd).mul(smoothstep(0.55, 0.2, ly));
      a.assign(mix(a, vec3(0.86, 1, 1.22).mul(ly), kb));
    }
    const g = fract(sin(dot(screenCoordinate.xy.add(nf.mul(17.3)), vec2(12.9898, 78.233))).mul(43758.5453)).sub(0.5);
    a.addAssign(g.mul(P.grain).mul(sqrt(y.max(8e-4))).mul(y.oneMinus().max(0.2)));
    return vec4(a, 1);
  })();
  const pl = new RenderPipeline(renderer);
  pl.outputColorTransform = false;
  {
    const o = workingToColorSpace(fin, SRGBColorSpace);
    if (useV) pl.outputNode = o;
    else {
      const r = rtt(o, null, null, { depthBuffer: false, type: UnsignedByteType });
      r.value.minFilter = r.value.magFilter = LinearFilter;
      pl.outputNode = fxaa(r);
    }
  }
  const mrt0 = new RenderTarget(32, 18, { type: HalfFloatType, depthBuffer: false }), mm = new NodeMaterial();
  mm.fragmentNode = Fn(() => {
    const u = uv$1(), s = float(0).toVar(), t = texture(img.value);
    for (let j = 0; j < 3; j++) for (let i = 0; i < 3; i++) s.addAssign(luminance(t.sample(u.add(vec2((i - 1) / 96, (j - 1) / 54))).rgb).min(8));
    return vec4(s.div(9), 0, 0, 1);
  })();
  const mq = new QuadMesh(mm), meter = { k: 1, l: 0, busy: false, n: 0, on: true, fresh: 0 };
  const hf = DataUtils.fromHalfFloat, V9 = new Float32Array(576), ORD = [];
  const measure = () => {
    if (meter.busy || !meter.on || meter.n++ % 5 && meter.fresh <= 0) return;
    meter.busy = true;
    const old = renderer.getRenderTarget();
    renderer.setRenderTarget(mrt0);
    mq.render(renderer);
    renderer.setRenderTarget(old);
    renderer.readRenderTargetPixelsAsync(mrt0, 0, 0, 32, 18).then((d) => {
      let n = 0, w = 0;
      ORD.length = 0;
      const st2 = d.length / 18 / 4 | 0;
      for (let j = 0; j < 18; j++) for (let i = 0; i < 32; i++) {
        const v = hf(d[(j * st2 + i) * 4]), dx = (i - 15.5) / 16, dy = (j - 8.5) / 9, k = Math.exp(-(dx * dx + dy * dy) * 0.9);
        ORD.push([v, k]);
        w += k;
      }
      ORD.sort((a2, b) => b[0] - a2[0]);
      let a = 0;
      for (const [v, k] of ORD) {
        a += k;
        if (a > w * 0.15) {
          meter.l = v;
          break;
        }
      }
      meter.busy = false;
      meter.got = (meter.got || 0) + 1;
    }).catch(() => {
      meter.on = false;
    });
  };
  let lastC = [];
  let RS = 1;
  const setScale = (s) => {
    if (Math.abs(s - RS) < 4e-3) return;
    RS = s;
    sp.setResolutionScale(s);
    compR.setResolutionScale(s);
    airT.setResolutionScale(airK * s);
    if (aoN) aoN.resolutionScale = 0.5 * s;
  };
  return {
    pl,
    sp,
    meter,
    setScale,
    nodes: { \u573A\u666F: sp, \u906E\u853D: aoN, \u7A7A\u6C14: airT, \u5408\u6210: compR, \u91CD\u5EFA: taaN, \u6CDB\u5149: bl, \u8F6F: soft2, \u62C9\u4E1D: st },
    /* tools/cost.mjs 逐趟关掉量开销 */
    get scale() {
      return RS;
    },
    measure,
    render() {
      {
        const m = camera.matrixWorld.elements, L = lastC;
        P.mbt.value *= L.length && Math.hypot(m[12] - L[0], m[13] - L[1], m[14] - L[2]) < 0.7 && m[8] * L[3] + m[9] * L[4] + m[10] * L[5] > 0.94 ? 1 : 0;
        lastC = [m[12], m[13], m[14], m[8], m[9], m[10]];
      }
      nf.value = (nf.value + 1) % 64;
      KS.nf.value = nf.value;
      const d = key.shadow.map?.depthTexture;
      if (d && shN.value !== d) shN.value = d;
      pl.render();
      measure();
    },
    set(o) {
      for (const k in o) {
        const n = { vignette: "vig" }[k] || k;
        if (P[n]) P[n].value = o[k];
      }
    }
  };
}

// src/world/rel/fx.js
var V = Vector3;
var NP = 2400;
var FXV = { on: false };
var noN = () => mrt(FXV.on ? { normal: vec4(0), velocity: vec4(0) } : { normal: vec4(0) });
var T02 = uniform(0);
var FXE = uniform(2);
var KEYP = uniform(new V(0, 99, 0));
var KEYC = uniform(new Color(0, 0, 0));
var SMK = uniform(new Color(0, 0, 0));
var FIRE = null;
var BOOM = null;
var PUFFT = null;
async function loadFlame(net) {
  const l = new TextureLoader();
  [FIRE, BOOM, PUFFT] = await Promise.all(["fire", "boom", "puff"].map((n) => net.blobURL("assets/world/fx/" + n + ".webp", "image/webp", { p: 4, tag: "\u573A\u666F" }).then((u) => l.loadAsync(u))));
  for (const t of [FIRE, BOOM, PUFFT]) {
    t.colorSpace = NoColorSpace;
    t.flipY = false;
    t.generateMipmaps = true;
    t.minFilter = LinearMipmapLinearFilter;
    t.magFilter = LinearFilter;
  }
  return FIRE;
}
var cell = (T, f, q) => {
  const c = f.mod(8), r = f.div(8).floor();
  return texture(T, vec2(c.add(q.x.clamp(6e-3, 0.994)).div(8), r.add(q.y.oneMinus().clamp(6e-3, 0.994)).div(8)));
};
var flip = (T, f, q) => {
  const a = f.floor(), b = a.add(1);
  return mix(cell(T, a, q), cell(T, b, q), f.fract());
};
var fireC = (h) => vec3(h.mul(1.55), h.pow(1.38).mul(0.58), h.pow(2.4).mul(0.12));
var dec1 = (v) => v.mul(v).mul(0.985).oneMinus().log().negate().div(1.7);
function makeParticles(scene, light) {
  const g = new InstancedBufferGeometry(), q = new PlaneGeometry(1, 1);
  g.index = q.index;
  g.setAttribute("position", q.attributes.position);
  g.setAttribute("uv", q.attributes.uv);
  const A2 = ["pa", "pb", "pc", "pd"].map((n) => {
    const a = new InstancedBufferAttribute(new Float32Array(NP * 4), 4);
    a.setUsage(DynamicDrawUsage);
    g.setAttribute(n, a);
    return a;
  });
  g.instanceCount = NP;
  for (let i = 0; i < NP; i++) A2[1].array[i * 4 + 3] = -1;
  const pa = attribute("pa", "vec4"), pb = attribute("pb", "vec4"), pc = attribute("pc", "vec4"), pd = attribute("pd", "vec4");
  const m = new MeshBasicNodeMaterial({ transparent: true, depthWrite: false, fog: false });
  m.name = "fx";
  m.mrtNode = noN();
  m.blending = CustomBlending;
  m.blendSrc = OneFactor;
  m.blendDst = OneMinusSrcAlphaFactor;
  m.blendSrcAlpha = ZeroFactor;
  m.blendDstAlpha = OneFactor;
  const age = T02.sub(pa.w), k = age.div(pb.w).clamp(0, 1), live = age.greaterThanEqual(0).and(age.lessThan(pb.w)).and(pb.w.greaterThan(0)), streak = pd.x.greaterThan(2.5).and(pd.x.lessThan(3.5)).or(pd.x.greaterThan(5.5));
  const at = (t) => {
    const dr = pc.w.max(0.02), f = float(1).sub(exp(t.mul(dr).negate())).div(dr), up = pd.x.greaterThan(2.5).and(pc.z.greaterThan(0)).select(1, 0).mul(t);
    return pa.xyz.add(pb.xyz.mul(f)).add(vec3(0, 1, 0).mul(pc.z.mul(t.mul(t)).mul(0.5).div(t.mul(dr).mul(0.5).add(1)))).add(vec3(sin(t.mul(3.1).add(pd.y.mul(40))).add(sin(t.mul(7.3).add(pd.y.mul(91))).mul(0.4)), sin(t.mul(4.7).add(pd.y.mul(63))).mul(0.35), cos(t.mul(2.6).add(pd.y.mul(77)))).mul(up.mul(0.22)));
  };
  const SA = Fn(() => {
    const c = at(age).toVar(), f = normalize(cameraPosition.sub(c)), r = normalize(cross(vec3(0, 1, 0), f)).toVar(), u = cross(f, r).toVar(), v = at(age.add(0.06)).sub(c).div(0.06).add(vec3(0, 0.12, 0)).toVar(), x = dot(v, r).toVar(), y = dot(v, u).toVar();
    return vec2(atan(x.negate(), y).add(pd.y.sub(0.5).mul(0.55)), mix(float(1.15), float(2.7), smoothstep(0.15, 1.5, vec2(x, y).length())));
  })();
  const soft2 = pd.x.lessThan(1.5), ang = soft2.select(SA.x, pd.y.sub(0.5).mul(0.7));
  m.positionNode = Fn(() => {
    const c = at(age).toVar();
    const spark = streak.toVar();
    If(spark.not(), () => {
      c.y.assign(max(c.y, pa.y.min(0.08)));
    });
    const f = normalize(cameraPosition.sub(c)).toVar(), sz = mix(pc.x, pc.y, float(1).sub(float(1).sub(k).pow(2.2))).toVar();
    const r = normalize(cross(vec3(0, 1, 0), f)).toVar(), u = cross(f, r).toVar();
    const ca = cos(ang), sa = sin(ang), x = positionGeometry.x.mul(pd.x.greaterThan(1.5).and(pd.y.greaterThan(0.5)).select(-1, 1)).toVar(), y = positionGeometry.y.toVar();
    y.assign(y.mul(soft2.select(SA.y, 1)));
    x.assign(x.mul(soft2.select(float(1).div(SA.y.sqrt()).mul(1.12), 1)));
    const p = c.add(r.mul(x.mul(ca).sub(y.mul(sa)).mul(sz))).add(u.mul(x.mul(sa).add(y.mul(ca)).mul(sz))).toVar();
    If(spark, () => {
      const v = at(age.add(0.016)).sub(at(age.sub(0.012).max(0))), l = v.length().max(1e-4), d = v.div(l), s = normalize(cross(d, f)), w = pc.x.max(cameraPosition.sub(c).length().mul(11e-4));
      p.assign(c.add(d.mul(y.mul(l.add(w)))).add(s.mul(x.mul(w))));
    });
    return live.select(p, vec3(0, -999, 0));
  })();
  const vn2 = varying(Fn(() => {
    const c = at(age), d = cameraPosition.sub(c).length();
    return pd.x.lessThan(1.5).select(smoothstep(0.12, 0.75, d.div(mix(pc.x, pc.y, k).max(0.3))), pd.x.greaterThan(2.5).and(pd.x.lessThan(3.5)).select(smoothstep(0.45, 1.3, d), float(1)));
  })());
  const vd = varying(pd), vk = varying(k), va = varying(ang), LT = Fn(() => {
    const c = at(age).toVar(), L = vec3(0).toVar(), D3 = vec3(0).toVar();
    If(pd.x.lessThan(2.5).or(pd.x.greaterThan(5.5)).and(live), () => {
      const inn = light.inV.inside(c).greaterThan(0.5);
      L.assign(inn.select(light.inV.L0(c), light.outV.L0(c)).mul(light.probeK).mul(0.318));
      L.addAssign(light.cold.mul(light.coO.at(c).x).mul(0.318));
      L.addAssign(SMK.mul(0.318));
      D3.assign(vec3(0, 0.35, 0).mul(dot(L, vec3(0.3, 0.59, 0.11))));
      Loop(light.count, ({ i }) => {
        const p = light.pos.element(i), v = p.xyz.sub(c).toVar(), d2 = dot(v, v).toVar();
        const e = light.col.element(i).rgb.mul(smoothstep(p.w.mul(p.w), 0, d2)).div(d2.add(pc.y.mul(pc.y).mul(0.35)).add(0.35)).mul(0.085).toVar();
        L.addAssign(e);
        D3.addAssign(v.div(d2.sqrt().max(0.05)).mul(dot(e, vec3(0.3, 0.59, 0.11))));
      });
      const kv = KEYP.sub(c).toVar(), kl = kv.length().max(1), kc = KEYC.div(kl.mul(kl)).mul(0.05).toVar();
      L.addAssign(kc);
      D3.addAssign(kv.div(kl).mul(dot(kc, vec3(0.3, 0.59, 0.11))));
    });
    const f = normalize(cameraPosition.sub(c)), r = normalize(cross(vec3(0, 1, 0), f)), u = cross(f, r);
    return mat3(L, vec3(dot(D3, r), dot(D3, u), dot(D3, f)), vec3(0));
  }), LM = LT(), vlit = varying(LM.mul(vec3(1, 0, 0))), vdir = varying(LM.mul(vec3(0, 1, 0)));
  m.colorNode = Fn(() => {
    const q2 = uv$1().toVar(), s = vd.y, r = q2.sub(0.5).length().mul(2).toVar(), c = vec3(0).toVar(), a = float(0).toVar(), lit = vlit.toVar(), ll = dot(lit, vec3(0.3, 0.59, 0.11)).max(1e-6).toVar(), dir = vdir.div(ll).clamp(-1, 1).toVar();
    If(vd.x.lessThan(1.5), () => {
      const smk = smoothstep(0.4, 0.6, vd.x).toVar(), wq = texture(MACRO, q2.mul(vec2(0.42, 0.26)).add(vec2(s.mul(7.3), s.mul(3.1).sub(vk.mul(0.22))))).rg.sub(0.5).toVar(), q22 = q2.add(wq.mul(vec2(0.24, 0.22)).mul(smk.mul(0.6).add(0.4))).toVar(), v = s.mul(3.999).floor().mul(16), t = flip(PUFFT, v.add(vk.pow(0.7).mul(14.9)), q22).toVar(), puff = vd.z.lessThan(-0.5).toVar(), n0 = t.rg.sub(0.5).mul(2).toVar(), n = vec2(n0.x.mul(cos(va)).sub(n0.y.mul(sin(va))), n0.x.mul(sin(va)).add(n0.y.mul(cos(va)))).toVar(), th = t.b.mul(smoothstep(1, mix(float(0.72), float(0.3), smk), r)).toVar();
      const fine = texture(MACRO, q2.mul(vec2(0.52, 0.33)).add(vec2(s.mul(9.1), s.mul(4.7).sub(vk.mul(0.3))))).g.toVar(), fade = smoothstep(0, 0.12, vk).mul(float(1).sub(vk).pow(1.25));
      const er = vk.mul(0.3).mul(smk).add(0);
      th.assign(smoothstep(er, er.add(1), th.add(fine.sub(0.5).mul(mix(float(0.4), float(0.6), smk)).mul(smoothstep(0, 0.3, th)))).toVar());
      a.assign(th.mul(fade).mul(vd.w).mul(vn2).clamp(0, 0.97));
      const side = dot(n, dir.xy).mul(mix(float(1.35), float(0.62), smk)).add(mix(float(0.52), float(0.62), smk)), back = dir.z.negate().max(0).mul(float(1).sub(th.mul(0.92)).pow(1.6)).mul(1.9), front = dir.z.max(0).mul(0.45), sh = max(side.mul(dir.z.min(0).mul(0.75).add(1)).add(front).add(back), 0.1);
      const al = vd.x.lessThan(0.5).select(vec3(0.5, 0.455, 0.4), vec3(0.082, 0.079, 0.078));
      c.assign(lit.mul(al).mul(3.1).mul(sh));
      {
        const l0 = dot(c, vec3(0.3, 0.59, 0.11));
        c.assign(mix(c, vec3(1.08, 0.97, 0.89).mul(l0), smk.mul(0.35).add(0.15)));
        c.mulAssign(puff.select(0.6, 1));
        c.divAssign(l0.mul(FXE).add(1));
      }
      const hot = vd.z.max(0).mul(float(1).sub(vk).pow(3.2)).mul(smoothstep(0.62, 0.3, fine)).mul(n.y.negate().mul(1.2).add(0.55).clamp(0, 1));
      c.addAssign(vec3(1, 0.34, 0.07).mul(hot).mul(0.8));
      c.mulAssign(a);
    }).ElseIf(vd.x.lessThan(2.5), () => {
      const f = float(1).sub(float(1).sub(vk).pow(1.55)).mul(62.9), t = flip(BOOM, f, q2).toVar(), h = dec1(t.r).toVar(), w = smoothstep(0.5, 0.4, abs(q2.x.sub(0.5)).max(abs(q2.y.sub(0.5))));
      a.assign(t.g.mul(w).mul(smoothstep(1, 0.45, vk)).mul(vd.w).clamp(0, 0.985));
      const lu = t.b.pow(1.4), amb = lit.mul(vec3(0.088, 0.081, 0.076)).mul(3.1).toVar();
      amb.divAssign(dot(amb, vec3(0.3, 0.59, 0.11)).mul(FXE).mul(1.2).add(1));
      amb.mulAssign(lu.mul(2.5).add(0.06));
      amb.addAssign(vec3(0.95, 0.3, 0.06).mul(smoothstep(0.24, 0, vk)).mul(t.b.oneMinus().pow(3)).mul(0.3).mul(vd.z));
      c.assign(fireC(h.mul(1.25)).mul(vd.z).mul(mix(float(7), float(3.2), smoothstep(0, 0.18, vk))).mul(w).add(amb.mul(a)));
    }).ElseIf(vd.x.lessThan(3.5), () => {
      const w = smoothstep(0.5, 0, abs(q2.x.sub(0.5))).mul(smoothstep(0.5, 0.2, abs(q2.y.sub(0.5))));
      c.assign(mix(vec3(1, 0.25, 0.03), vec3(1, 0.75, 0.4), float(1).sub(vk).pow(2)).mul(w).mul(vd.z).mul(float(1).sub(vk)).mul(sin(vk.mul(60).add(s.mul(90))).mul(0.35).add(0.75)).mul(16).mul(vn2));
    }).ElseIf(vd.x.lessThan(5.5), () => {
      const w = smoothstep(1, 0, r).pow(2.4);
      c.assign(vec3(1, 0.72, 0.4).mul(w).mul(vd.z).mul(float(1).sub(vk).pow(2)).mul(12));
    }).Else(() => {
      const w = smoothstep(0.5, 0.2, abs(q2.x.sub(0.5))).mul(smoothstep(0.5, 0.25, abs(q2.y.sub(0.5))));
      a.assign(w.mul(vd.w).mul(smoothstep(1, 0.8, vk)));
      c.assign(lit.mul(vec3(0.3, 0.26, 0.22)).mul(2.2).mul(a));
    });
    return vec4(c, a);
  })();
  const mesh = new Mesh(g, m);
  mesh.frustumCulled = false;
  mesh.renderOrder = 20;
  scene.add(mesh);
  let head = 0, lo = 1e9, hi = -1;
  return {
    mesh,
    emit(type, p, v, life, s0, s1, grav, drag, rnd2, k2, op, delay = 0) {
      const i = head;
      head = (head + 1) % NP;
      const j = i * 4;
      A2[0].array.set([p.x, p.y, p.z, T02.value + delay], j);
      A2[1].array.set([v.x, v.y, v.z, life], j);
      A2[2].array.set([s0, s1, grav, drag], j);
      A2[3].array.set([type, rnd2, k2, op], j);
      lo = Math.min(lo, i);
      hi = Math.max(hi, i);
    },
    flush() {
      if (hi < 0) return;
      for (const a of A2) {
        a.clearUpdateRanges?.();
        a.addUpdateRange(lo * 4, (hi - lo + 1) * 4);
        a.needsUpdate = true;
      }
      lo = 1e9;
      hi = -1;
    },
    clear() {
      for (let i = 0; i < NP; i++) A2[1].array[i * 4 + 3] = -1;
      lo = 0;
      hi = NP - 1;
    }
  };
}
var AF = {
  d: uniform(new Vector4(0, 0, 0, 0)),
  /* 火星、灰、纸 各留几成;w 屋里留几成 */
  k: uniform(1),
  wind: uniform(new V(0.9, 0.35, 0.45)),
  cv: uniform(new V())
};
function makeDrift(scene, light, N = 900) {
  const g = new InstancedBufferGeometry(), q = new PlaneGeometry(1, 1);
  g.index = q.index;
  g.setAttribute("position", q.attributes.position);
  g.setAttribute("uv", q.attributes.uv);
  const a = new Float32Array(N * 4), b = new Float32Array(N * 4);
  let sd = 99;
  const rn = () => (sd = sd * 16807 % 2147483647) / 2147483647;
  for (let i = 0; i < N; i++) {
    const ty2 = i < N * 0.52 ? 0 : i < N * 0.965 ? 1 : 2;
    a.set([rn(), rn(), rn(), rn()], i * 4);
    b.set([ty2, rn(), rn(), rn()], i * 4);
  }
  g.setAttribute("ha", new InstancedBufferAttribute(a, 4));
  g.setAttribute("hb", new InstancedBufferAttribute(b, 4));
  g.instanceCount = N;
  const m = new MeshBasicNodeMaterial({ transparent: true, depthWrite: false, fog: false, side: DoubleSide });
  m.name = "drift";
  m.mrtNode = noN();
  m.blending = CustomBlending;
  m.blendSrc = OneFactor;
  m.blendDst = OneMinusSrcAlphaFactor;
  m.blendSrcAlpha = ZeroFactor;
  m.blendDstAlpha = OneFactor;
  const ha = attribute("ha", "vec4"), hb = attribute("hb", "vec4");
  const ty = hb.x, em = ty.lessThan(0.5), pp = ty.greaterThan(1.5), B2 = vec3(17, 8.5, 17), sp = hb.y.mul(0.9).add(0.45);
  const way = (t) => {
    const ph = hb.z.mul(60), up = em.select(hb.w.mul(1.5).add(0.5), pp.select(float(-0.1), float(-0.16).sub(hb.w.mul(0.25))));
    return AF.wind.mul(vec3(1, 0, 1)).mul(t.mul(sp)).add(vec3(0, up.mul(t), 0)).add(vec3(sin(t.mul(0.9).mul(sp).add(ph)).add(sin(t.mul(2.7).mul(sp).add(ph.mul(1.7))).mul(0.35)), sin(t.mul(1.7).mul(sp).add(ph.mul(2.3))).mul(em.select(0.35, 0.14)), cos(t.mul(1.1).mul(sp).add(ph.mul(0.7))).add(cos(t.mul(3.3).mul(sp).add(ph))).mul(0.6)).mul(em.select(0.42, 0.3)));
  };
  const pos = Fn(() => {
    const w = way(time);
    return ha.xyz.mul(B2).add(w).sub(cameraPosition).add(B2.mul(0.5)).mod(B2).sub(B2.mul(0.5)).add(cameraPosition).add(vec3(0, 1.2, 0));
  });
  const vs = varying(vec4(0), "dfS"), vc = varying(vec3(0), "dfC");
  m.positionNode = Fn(() => {
    const c = pos().toVar(), to = cameraPosition.sub(c).toVar(), z = to.length().max(0.05).toVar(), f = to.div(z).toVar(), inn = light.inV.inside(c).toVar();
    const want = em.select(AF.d.x, pp.select(AF.d.z, AF.d.y)).mul(mix(float(1), AF.d.w, smoothstep(0.1, 0.5, inn))), on = ha.w.lessThan(want).and(c.y.greaterThan(-0.1)).and(z.greaterThan(0.5)).toVar();
    const base = em.select(hb.w.mul(hb.w).mul(95e-4).add(32e-4), pp.select(hb.w.mul(0.05).add(0.035), hb.w.mul(65e-4).add(32e-4))).toVar();
    const coc = float(1.1).sub(z).max(0).mul(0.02), s = max(base.add(coc), z.mul(105e-5)).toVar(), dim = base.div(s).pow(1.9).mul(em.select(smoothstep(0.5, 0.9, z), 1)).toVar();
    const r = normalize(cross(vec3(0, 1, 0), f)).toVar(), u = cross(f, r).toVar(), x = positionGeometry.x, y = positionGeometry.y, p = vec3(0).toVar();
    If(em, () => {
      const v = way(time).sub(way(time.sub(0.022))).sub(AF.cv.mul(0.02)).toVar(), vl = v.sub(f.mul(dot(v, f))).toVar(), l = vl.length().max(1e-5), d = vl.div(l), n = normalize(cross(d, f));
      p.assign(c.add(d.mul(y.mul(l.add(s)))).add(n.mul(x.mul(s))));
      dim.mulAssign(s.div(l.mul(0.6).add(s)).max(0.25));
    }).Else(() => {
      const t = time.mul(hb.y.mul(2.4).add(0.8)).add(hb.z.mul(50)), n = normalize(vec3(sin(t), cos(t.mul(0.73)), sin(t.mul(1.31).add(1)))).toVar(), t1 = normalize(cross(n, vec3(0.31, 0.9, 0.2))), t2 = cross(n, t1);
      p.assign(c.add(t1.mul(x.mul(s))).add(t2.mul(y.mul(s).mul(hb.z.mul(0.5).add(0.6)))));
    });
    const L = inn.greaterThan(0.5).select(light.inV.L0(c), light.outV.L0(c)).mul(light.probeK).mul(0.318).add(light.cold.mul(light.coO.at(c).x).mul(0.318)).toVar();
    If(em.not(), () => {
      Loop(light.count, ({ i }) => {
        const lp = light.pos.element(i), v = lp.xyz.sub(c), d2 = dot(v, v);
        L.addAssign(light.col.element(i).rgb.mul(smoothstep(lp.w.mul(lp.w), 0, d2)).div(d2.add(0.5)).mul(0.1));
      });
      const kv = KEYP.sub(c);
      L.addAssign(KEYC.div(dot(kv, kv).max(1)).mul(0.12));
    });
    vc.assign(L);
    const edge = smoothstep(8.4, 6.4, to.x.abs()).mul(smoothstep(8.4, 6.4, to.z.abs()));
    vs.assign(vec4(ty, hb.z, dim.mul(edge), ha.y));
    return on.select(p, vec3(0, -999, 0));
  })();
  m.colorNode = Fn(() => {
    const q2 = uv$1().sub(0.5).mul(2).toVar(), r = q2.length().toVar(), c = vec3(0).toVar(), a2 = float(0).toVar();
    If(vs.x.lessThan(0.5), () => {
      const t = time.add(vs.y.mul(30)), fl = sin(t.mul(vs.y.mul(9).add(5))).mul(0.3).add(sin(t.mul(23)).mul(0.18)).add(0.62), w = smoothstep(1, 0.15, abs(q2.x)).mul(smoothstep(1, 0.35, abs(q2.y)));
      c.assign(mix(vec3(1, 0.2, 0.025), vec3(1, 0.52, 0.16), vs.w).mul(w).mul(vs.z).mul(fl).mul(AF.k).mul(11));
    }).Else(() => {
      const an = atan(q2.y, q2.x), e = sin(an.mul(3).add(vs.y.mul(40))).mul(0.16).add(sin(an.mul(5).add(vs.y.mul(90))).mul(0.1)).add(0.72), pap = vs.x.greaterThan(1.5), md = max(abs(q2.x), abs(q2.y));
      a2.assign(pap.select(smoothstep(1, 0.9, md), smoothstep(e, e.sub(0.35), r)).mul(vs.z).mul(pap.select(0.96, 0.8)));
      const ch = pap.select(smoothstep(0.35, 0.95, md.add(texture(MACRO, q2.mul(0.13).add(vs.y.mul(7))).g.sub(0.5).mul(1.3))), 0);
      c.assign(vc.mul(pap.select(mix(vec3(0.62, 0.57, 0.48), vec3(0.02, 0.017, 0.015), ch), mix(vec3(0.1, 0.098, 0.095), vec3(0.42, 0.4, 0.38), step(0.45, vs.w)))).mul(2.6).mul(a2));
      c.divAssign(dot(c, vec3(0.3, 0.59, 0.11)).mul(FXE).mul(1.6).add(1));
    });
    return vec4(c, a2);
  })();
  const o = new Mesh(g, m);
  o.frustumCulled = false;
  o.renderOrder = 21;
  o.name = "drift";
  scene.add(o);
  return o;
}
function makeFlames(list, { per = 5, wide = 0.42 } = {}) {
  const g = new InstancedBufferGeometry(), q = new PlaneGeometry(1, 1);
  g.index = q.index;
  g.setAttribute("position", q.attributes.position);
  g.setAttribute("uv", q.attributes.uv);
  const PN = per + 1, n = list.length * PN, a = new Float32Array(n * 4), b = new Float32Array(n * 4), H2 = (i, k) => {
    const x = Math.sin(i * 127.1 + k * 311.7) * 43758.5453;
    return x - Math.floor(x);
  };
  list.forEach((f, i) => {
    const w = f.w || f.h * wide, y0 = f.b ?? f.p[1] - 0.1;
    for (let k = 0; k < per; k++) {
      const o2 = i * PN + k, an = k * 2.4 + i * 1.7, r = k ? w * Math.sqrt((k + 0.2) / per) * 0.95 : 0, e = k ? 0.62 + 0.42 * H2(i, k) : 1.12;
      a.set([f.p[0] + Math.cos(an) * r, y0 + (f.sp ? f.sp * Math.pow(H2(i + 7, k), 1.5) : 0), f.p[2] + Math.sin(an) * r, f.h * e], o2 * 4);
      b.set([H2(k + 3, i), k % 2, 0.82 + 0.36 * H2(i + 3, k), H2(i, k + 9) < 0.5 ? -1 : 1], o2 * 4);
    }
    a.set([f.p[0], y0 + 0.05, f.p[2], f.sp ? 0 : w * 2.5], (i * PN + per) * 4);
    b.set([H2(i, 77), 3, 1, 1], (i * PN + per) * 4);
  });
  g.setAttribute("ia", new InstancedBufferAttribute(a, 4));
  g.setAttribute("ib", new InstancedBufferAttribute(b, 4));
  g.instanceCount = n;
  const m = new MeshBasicNodeMaterial({ transparent: true, depthWrite: false, fog: false, side: DoubleSide });
  m.name = "flame";
  m.mrtNode = noN();
  m.blending = CustomBlending;
  m.blendSrc = OneFactor;
  m.blendDst = OneMinusSrcAlphaFactor;
  m.blendSrcAlpha = ZeroFactor;
  m.blendDstAlpha = OneFactor;
  const ia = attribute("ia", "vec4"), ib = attribute("ib", "vec4"), K = uniform(1);
  m.positionNode = Fn(() => {
    const c = ia.xyz, f = normalize(cameraPosition.sub(c).mul(vec3(1, 0, 1))), r = cross(vec3(0, 1, 0), f), y = positionGeometry.y.add(0.5), sw = sin(time.mul(1.3).add(ib.x.mul(40))).mul(0.1).add(sin(time.mul(0.47).add(ia.x)).mul(0.13)).mul(y.mul(y)).mul(ia.w);
    return ib.y.greaterThan(2.5).select(c.add(vec3(positionGeometry.x.mul(ia.w), 0, positionGeometry.y.mul(ia.w))), c.add(r.mul(positionGeometry.x.mul(ia.w).mul(1.16).add(sw))).add(vec3(0, y.mul(1.93).sub(0.035).mul(ia.w), 0)));
  })();
  const vb = varying(ib);
  m.colorNode = Fn(() => {
    const q2 = vec2(uv$1().x.sub(0.5).mul(vb.w).add(0.5), uv$1().y).toVar(), c = vec3(0).toVar(), a2 = float(0).toVar();
    If(vb.y.greaterThan(2.5), () => {
      const r = q2.sub(0.5).length().mul(2), n2 = texture(MACRO, q2.mul(0.55).add(vb.x.mul(9))).toVar(), n22 = texture(MACRO, q2.mul(0.21).add(vec2(time.mul(0.021), time.mul(-0.034)))).g, cr = smoothstep(0.4, 0.78, n2.g.mul(0.55).add(n2.r.mul(0.25)).add(n22.mul(0.38))).mul(smoothstep(1, 0.25, r.add(n2.b.sub(0.5).mul(0.5))));
      c.assign(vec3(1, 0.19, 0.025).mul(cr.mul(cr)).mul(2.6).add(vec3(1, 0.45, 0.12).mul(cr.pow(6)).mul(3)).mul(K));
      a2.assign(smoothstep(1, 0.5, r).mul(0.35));
    }).Else(() => {
      const wb = texture(MACRO, q2.mul(vec2(0.33, 0.22)).add(vec2(vb.x.mul(7), time.mul(-0.31).add(vb.x)))).rg.sub(0.5).mul(vec2(0.06, 0.03)).mul(q2.y.add(0.1));
      q2.addAssign(wb);
      const f = time.mul(29).mul(vb.z).add(vb.x.mul(64)).mod(64).toVar(), f0 = f.floor(), t = mix(cell(FIRE, f0, q2), cell(FIRE, f0.add(1).mod(64), q2), f.fract()).toVar(), win = smoothstep(0, 0.1, q2.x).mul(smoothstep(1, 0.9, q2.x)).mul(smoothstep(1, 0.72, q2.y)).toVar(), h = dec1(vb.y.lessThan(0.5).select(t.r, t.b)).mul(win).toVar(), so = t.g.mul(t.g).mul(win).toVar();
      c.assign(fireC(h.mul(1.12)).mul(1.15).mul(K));
      c.addAssign(vec3(0.04, 0.09, 0.28).mul(smoothstep(0.1, 0.02, q2.y)).mul(h).mul(0.25).mul(K));
      c.addAssign(vec3(0.055, 0.021, 8e-3).mul(so).mul(smoothstep(0.95, 0.1, q2.y)).mul(K));
      a2.assign(max(smoothstep(0, 0.9, h).mul(0.72), so.mul(0.62)));
    });
    return vec4(c, a2);
  })();
  const o = new Mesh(g, m);
  o.frustumCulled = false;
  o.renderOrder = 12;
  o.K = K;
  return o;
}
function makeDecals(scene, ray) {
  const N = 192, g = new InstancedBufferGeometry(), q = new PlaneGeometry(1, 1);
  g.index = q.index;
  for (const k of ["position", "uv", "normal"]) g.setAttribute(k, q.attributes[k]);
  const a = new InstancedBufferAttribute(new Float32Array(N * 4), 4), b = new InstancedBufferAttribute(new Float32Array(N * 4), 4);
  g.setAttribute("da", a);
  g.setAttribute("db", b);
  g.instanceCount = N;
  const m = new MeshBasicNodeMaterial({ transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 });
  m.name = "decal";
  m.mrtNode = noN();
  m.blending = CustomBlending;
  m.blendSrc = ZeroFactor;
  m.blendDst = SrcColorFactor;
  m.blendSrcAlpha = ZeroFactor;
  m.blendDstAlpha = OneFactor;
  const da = attribute("da", "vec4"), db = attribute("db", "vec4");
  m.positionNode = Fn(() => {
    const n = normalize(db.xyz.add(vec3(1e-5, 0, 0))), up = abs(n.y).greaterThan(0.9).select(vec3(1, 0, 0), vec3(0, 1, 0)), r = normalize(cross(up, n)), u = cross(n, r);
    const an = db.w.mul(6.283), c = cos(an), s = sin(an), x = positionGeometry.x.mul(abs(da.w)), y = positionGeometry.y.mul(abs(da.w));
    return da.xyz.add(n.mul(6e-3)).add(r.mul(x.mul(c).sub(y.mul(s)))).add(u.mul(x.mul(s).add(y.mul(c))));
  })();
  const vr = varying(db.w), big = varying(da.w);
  m.colorNode = Fn(() => {
    const q2 = uv$1(), n = texture(MACRO, q2.mul(0.35).add(vr.mul(5))).g.sub(0.5), n2 = texture(MACRO, q2.mul(1.4).add(vr.mul(9))).g.sub(0.5), r = q2.sub(0.5).length().mul(2).add(n.mul(0.5)).add(n2.mul(0.25)).toVar();
    const hole = smoothstep(0.12, 0.24, r), chip = mix(big.lessThan(0).select(0.72, 1.9), 1, smoothstep(0.34, 0.52, r)), scorch = mix(0.12, 1, smoothstep(0.05, 1, r));
    const f = big.greaterThan(0.6).select(vec3(scorch), vec3(mix(0.1, chip, hole)));
    return vec4(mix(f, vec3(1), smoothstep(0.85, 1, q2.sub(0.5).length().mul(2))), 1);
  })();
  const o = new Mesh(g, m);
  o.frustumCulled = false;
  o.renderOrder = 2;
  scene.add(o);
  let i = 0;
  const u1 = new V(), u2 = new V(), nn = new V(), q4 = new V(), o0 = new V(), back = (x, y, z, nx, ny, nz, d = 0.12) => {
    const h = ray?.({ x: x + nx * d, y: y + ny * d, z: z + nz * d }, { x: -nx, y: -ny, z: -nz }, d * 2);
    return h && h.n.x * nx + h.n.y * ny + h.n.z * nz > 0.75 ? h : null;
  };
  let ck = 0;
  return {
    add(p, n, s, r, rim = true) {
      nn.set(n.x, n.y, n.z).normalize();
      const A2 = a.array, B2 = b.array;
      if (ray) {
        const h = back(p.x, p.y, p.z, nn.x, nn.y, nn.z);
        if (!h) return false;
        o0.set(h.p.x, h.p.y, h.p.z);
        nn.set(h.n.x, h.n.y, h.n.z);
        u1.set(0, 1, 0);
        if (Math.abs(nn.y) > 0.9) u1.set(1, 0, 0);
        u1.cross(nn).normalize();
        u2.crossVectors(nn, u1);
        let ok = false;
        for (let t = 0; t < 4 && !ok; t++) {
          if (t) s *= 0.62;
          ok = true;
          for (let c = 0; c < 4 && ok; c++) {
            q4.copy(o0).addScaledVector(u1, (c & 1 ? 1 : -1) * s * 0.4).addScaledVector(u2, (c & 2 ? 1 : -1) * s * 0.4);
            ok = !!back(q4.x, q4.y, q4.z, nn.x, nn.y, nn.z, 0.05);
          }
        }
        if (!ok) return false;
      } else o0.copy(p);
      const j = i++ % N * 4;
      A2[j] = o0.x;
      A2[j + 1] = o0.y;
      A2[j + 2] = o0.z;
      A2[j + 3] = rim ? s : -s;
      B2[j] = nn.x;
      B2[j + 1] = nn.y;
      B2[j + 2] = nn.z;
      B2[j + 3] = r;
      a.needsUpdate = b.needsUpdate = true;
      return true;
    },
    step() {
      if (!ray) return;
      const A2 = a.array, B2 = b.array;
      for (let k = 0; k < 2; k++) {
        const j = ck++ % N * 4;
        if (A2[j + 3] && !back(A2[j], A2[j + 1], A2[j + 2], B2[j], B2[j + 1], B2[j + 2], 0.05)) {
          A2[j + 3] = 0;
          a.needsUpdate = true;
        }
      }
    },
    live() {
      let n = 0;
      for (let k = 0; k < N; k++) if (a.array[k * 4 + 3]) n++;
      return n;
    },
    clear() {
      a.array.fill(0);
      a.needsUpdate = true;
    }
  };
}
function makeFeet(scene, chars) {
  const N = 48, g = new InstancedBufferGeometry(), q = new PlaneGeometry(1, 1);
  g.index = q.index;
  for (const k of ["position", "uv", "normal"]) g.setAttribute(k, q.attributes[k]);
  const a = new InstancedBufferAttribute(new Float32Array(N * 4), 4), b = new InstancedBufferAttribute(new Float32Array(N * 4), 4);
  a.setUsage(DynamicDrawUsage);
  b.setUsage(DynamicDrawUsage);
  g.setAttribute("da", a);
  g.setAttribute("db", b);
  g.instanceCount = 0;
  const m = new MeshBasicNodeMaterial({ transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 });
  m.name = "feet";
  m.mrtNode = noN();
  m.blending = CustomBlending;
  m.blendSrc = ZeroFactor;
  m.blendDst = SrcColorFactor;
  m.blendSrcAlpha = ZeroFactor;
  m.blendDstAlpha = OneFactor;
  const da = attribute("da", "vec4"), db = attribute("db", "vec4");
  m.positionNode = Fn(() => {
    const x = positionGeometry.x.mul(da.w).mul(db.w), y = positionGeometry.y.mul(da.w);
    return da.xyz.add(vec3(db.x.mul(y).sub(db.y.mul(x)), 0, db.y.mul(y).add(db.x.mul(x))));
  })();
  const al = varying(db.z);
  m.side = DoubleSide;
  m.colorNode = Fn(() => {
    const r = uv$1().sub(0.5).length().mul(2);
    return vec4(vec3(float(1).sub(smoothstep(1, 0.12, r).mul(al))), 1);
  })();
  const o = new Mesh(g, m);
  o.frustumCulled = false;
  o.renderOrder = 2;
  scene.add(o);
  const J3 = (p, j) => j * 3, cl3 = (v) => Math.max(0, Math.min(1, v));
  let L = [];
  return { mesh: o, update(cam) {
    let n = 0;
    const A2 = a.array, B2 = b.array, put = (x, y, z, s, dx, dz, k, w) => {
      if (n >= N || k < 0.03) return;
      const i = n++ * 4, l = Math.hypot(dx, dz) || 1;
      A2[i] = x;
      A2[i + 1] = y;
      A2[i + 2] = z;
      A2[i + 3] = s;
      B2[i] = dx / l;
      B2[i + 1] = dz / l;
      B2[i + 2] = k;
      B2[i + 3] = w;
    };
    L.length = 0;
    for (const c of chars() || []) {
      if (!c.root?.visible || c.gone || !c.pup?.gp) continue;
      const d = c.root.position.distanceTo(cam);
      if (d < 24) L.push([d, c]);
    }
    L.sort((p, q2) => p[0] - q2[0]);
    if (L.length > 16) L.length = 16;
    for (const [d, c] of L) {
      const P2 = c.pup.gp, gy = c.root.position.y, far = cl3((24 - d) / 6);
      for (const [f, t] of [[16, 17], [20, 21]]) {
        const ax = P2[f * 3], ay = P2[f * 3 + 1], az = P2[f * 3 + 2], bx = P2[t * 3], by = P2[t * 3 + 1], bz = P2[t * 3 + 2], so = Math.min(by - 0.02, ay - 0.082), h2 = Math.max(0, so - gy), y = h2 < 0.05 ? Math.max(so, gy - 0.06) : gy;
        put(ax + (bx - ax) * 0.62, y + 0.03, az + (bz - az) * 0.62, 0.46 + h2 * 0.6, bx - ax, bz - az, 0.8 * cl3(1 - h2 / 0.3) * far, 0.62);
      }
      const h = P2[1] - gy, lo = cl3((0.95 - h) / 0.55);
      put(P2[0], gy + 0.032, P2[2], 0.95 + lo * 0.25, 1, 0, (0.24 + 0.34 * lo) * far, 1);
    }
    g.instanceCount = n;
    o.visible = n > 0;
    if (n) {
      a.needsUpdate = b.needsUpdate = true;
    }
  } };
}
function makeDebris(scene, mat, ray) {
  const N = 260, g = new IcosahedronGeometry(0.5, 0), im = new InstancedMesh(g, mat, N), M = new Matrix4(), Q = new Quaternion(), E = new Euler(), sc = new V();
  im.frustumCulled = false;
  im.instanceMatrix.setUsage(DynamicDrawUsage);
  const L = Array.from({ length: N }, () => ({ on: false, p: new V(0, -99, 0), v: new V(), r: [0, 0, 0], w: [0, 0, 0], s: 0.05, t: 0 }));
  M.makeScale(0, 0, 0);
  for (let i = 0; i < N; i++) im.setMatrixAt(i, M);
  scene.add(im);
  let h = 0;
  return { add(p, v, s, floor2 = 0) {
    const o = L[h++ % N];
    o.on = true;
    o.p.copy(p);
    o.v.copy(v);
    o.s = s;
    o.f = floor2;
    o.t = 0;
    o.r = [Math.random() * 6, Math.random() * 6, 0];
    o.w = [0, 1, 2].map(() => (Math.random() - 0.5) * 20);
    o.q = [0.6 + Math.random() * 0.8, 0.4 + Math.random() * 0.6, 0.6 + Math.random() * 0.8];
  }, update(dt) {
    let ch = false;
    for (let i = 0; i < N; i++) {
      const o = L[i];
      if (!o.on) continue;
      ch = true;
      o.t += dt;
      o.v.y -= 9.8 * dt;
      o.p.addScaledVector(o.v, dt);
      for (let k = 0; k < 3; k++) o.r[k] += o.w[k] * dt;
      const f = (o.f || 0) + o.s * 0.3;
      if (o.p.y < f && o.v.y < 0) {
        o.p.y = f;
        o.v.y *= -0.28;
        o.v.x *= 0.55;
        o.v.z *= 0.55;
        o.w = o.w.map((w) => w * 0.45);
        if (o.v.lengthSq() < 0.12) o.on = false;
      }
      if (o.t > 6) o.on = false;
      E.set(...o.r);
      Q.setFromEuler(E);
      sc.set(o.s * o.q[0], o.s * o.q[1], o.s * o.q[2]);
      M.compose(o.p, Q, sc);
      im.setMatrixAt(i, M);
    }
    if (ch) im.instanceMatrix.needsUpdate = true;
  }, clear() {
    M.makeScale(0, 0, 0);
    for (let i = 0; i < N; i++) {
      L[i].on = false;
      im.setMatrixAt(i, M);
    }
    im.instanceMatrix.needsUpdate = true;
  } };
}

// src/world/rel/coll.js
var P_ = 1 / 400;
var Q_ = 1 / 32767;
var cl = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
function clip(c, buf, mat) {
  const g = new BufferGeometry(), nv = c.nv, P0 = new Float32Array(buf, c.pos, nv * 3), N0 = new Int8Array(buf, c.nor, nv * 4), id = new Uint16Array(buf, c.pid, nv), an = new Int16Array(buf, c.an, c.n * c.f * 7);
  const pos = new BufferAttribute(new Float32Array(nv * 3), 3), nor = new BufferAttribute(new Int8Array(nv * 4), 4, true);
  pos.setUsage(DynamicDrawUsage);
  nor.setUsage(DynamicDrawUsage);
  g.setAttribute("position", pos);
  g.setAttribute("normal", nor);
  g.setAttribute("uv", new BufferAttribute(new Float32Array(buf, c.uv, nv * 2), 2));
  aux(g, new Uint8Array(buf, c.aux, nv * 12));
  g.setIndex(new BufferAttribute(new Uint16Array(buf, c.idx, c.ni), 1));
  const m = new Mesh(g, mat);
  m.name = "coll_" + c.k;
  m.frustumCulled = false;
  m.castShadow = m.receiveShadow = true;
  m.visible = false;
  const v0 = new Int32Array(c.n).fill(-1), v1 = new Int32Array(c.n), last = new Float32Array(c.n).fill(-9), skip = new Uint8Array(c.n);
  for (let i = 0; i < nv; i++) {
    const k = id[i];
    if (v0[k] < 0) v0[k] = i;
    v1[k] = i + 1;
  }
  const R = new Float32Array(9);
  let ie = 0;
  const o = {
    m,
    c,
    t: -1,
    on: false,
    skip,
    start: (k) => [0, 1, 2].map((j) => an[k * 7 + j] * P_),
    // 摆到第 t 秒。没到时候的块、跳过的块缩成一点
    pose(t) {
      const f = cl(t * c.hz, 0, c.f - 1), a = Math.floor(f), b = Math.min(c.f - 1, a + 1), u = f - a;
      let ch = false;
      for (let k = 0; k < c.n; k++) {
        const hid = skip[k] || c.go[k] > t, A2 = (a * c.n + k) * 7, B2 = (b * c.n + k) * 7;
        let mv = 0;
        for (let j = 0; j < 7; j++) mv += Math.abs(an[A2 + j] - an[B2 + j]);
        const key = hid ? -2 : mv < 2 ? 1e6 : f;
        if (last[k] === key) continue;
        last[k] = key;
        ch = true;
        const X = pos.array, Y = nor.array;
        if (hid) {
          for (let i = v0[k]; i < v1[k]; i++) {
            X[i * 3] = 0;
            X[i * 3 + 1] = -60;
            X[i * 3 + 2] = 0;
          }
          continue;
        }
        const px = (an[A2] * (1 - u) + an[B2] * u) * P_, py = (an[A2 + 1] * (1 - u) + an[B2 + 1] * u) * P_, pz = (an[A2 + 2] * (1 - u) + an[B2 + 2] * u) * P_;
        let d = 0;
        for (let j = 3; j < 7; j++) d += an[A2 + j] * an[B2 + j];
        const s = d < 0 ? -1 : 1;
        let x = an[A2 + 3] * (1 - u) + s * an[B2 + 3] * u, y = an[A2 + 4] * (1 - u) + s * an[B2 + 4] * u, z = an[A2 + 5] * (1 - u) + s * an[B2 + 5] * u, w = an[A2 + 6] * (1 - u) + s * an[B2 + 6] * u;
        const l = 1 / Math.hypot(x, y, z, w);
        x *= l;
        y *= l;
        z *= l;
        w *= l;
        R[0] = 1 - 2 * (y * y + z * z);
        R[1] = 2 * (x * y - z * w);
        R[2] = 2 * (x * z + y * w);
        R[3] = 2 * (x * y + z * w);
        R[4] = 1 - 2 * (x * x + z * z);
        R[5] = 2 * (y * z - x * w);
        R[6] = 2 * (x * z - y * w);
        R[7] = 2 * (y * z + x * w);
        R[8] = 1 - 2 * (x * x + y * y);
        for (let i = v0[k]; i < v1[k]; i++) {
          const i3 = i * 3, i4 = i * 4, a0 = P0[i3], a1 = P0[i3 + 1], a2 = P0[i3 + 2], n0 = N0[i4], n1 = N0[i4 + 1], n2 = N0[i4 + 2];
          X[i3] = px + R[0] * a0 + R[1] * a1 + R[2] * a2;
          X[i3 + 1] = py + R[3] * a0 + R[4] * a1 + R[5] * a2;
          X[i3 + 2] = pz + R[6] * a0 + R[7] * a1 + R[8] * a2;
          Y[i4] = R[0] * n0 + R[1] * n1 + R[2] * n2;
          Y[i4 + 1] = R[3] * n0 + R[4] * n1 + R[5] * n2;
          Y[i4 + 2] = R[6] * n0 + R[7] * n1 + R[8] * n2;
        }
      }
      if (ch) {
        pos.needsUpdate = true;
        nor.needsUpdate = true;
      }
    },
    play() {
      o.t = 0;
      o.on = true;
      ie = 0;
      last.fill(-9);
      m.visible = true;
      o.pose(0);
    },
    end() {
      o.on = false;
      o.t = c.f / c.hz;
      last.fill(-9);
      m.visible = true;
      o.pose(o.t + 99);
    },
    stop() {
      o.on = false;
      m.visible = false;
    },
    step(dt, hit) {
      if (!o.on) return;
      o.t += dt;
      o.pose(o.t);
      while (ie < c.ev.length && c.ev[ie][0] <= o.t) hit(c.ev[ie++]);
      if (o.t > c.f / c.hz) o.on = false;
    }
  };
  return o;
}
async function makeColl(E, base = "assets/world/") {
  const { scene, mats, fx, pt, grp, show, R, floorAt, ctx } = E, V3 = Vector3;
  const [meta, buf] = await Promise.all([fetch(base + "coll.json").then((r) => r.json()), E.ctx.net.pk("assets/pk/coll.pk", { p: 6, tag: "\u573A\u666F" }).then((q) => q.b[0])]);
  const C = {};
  for (const c of meta) {
    C[c.k] = clip(c, buf, mats.prop);
    scene.add(C[c.k].m);
  }
  const F = E.level.RAMP.find((r) => r.id === "fall"), { w, s, g } = C;
  for (let k = 0; k < w.c.n; k++) {
    const p = w.start(k);
    if (p[0] > 0.9 && p[0] < 7.2 && p[1] > 3.9 && p[1] < 4.5 && p[2] > F.z0 - 0.2 && p[2] < F.z1 + 0.2) w.skip[k] = 1;
  }
  const slabM = (grp.after || []).filter((m) => m.name === "fallen"), th0 = Math.atan2(F.yz0 - F.yz1, F.z1 - F.z0), M = new Matrix4(), M2 = new Matrix4(), tilt = (a) => {
    for (const m of slabM) {
      M.makeTranslation(0, F.yz0, F.z0).multiply(M2.makeRotationX(-a)).multiply(M2.makeTranslation(0, -F.yz0, -F.z0));
      m.matrix.copy(M);
      m.matrixWorldNeedsUpdate = true;
    }
  };
  const v = new V3(), dust = (x, y, z, n, sp, s2, op = 0.6, life = 3) => {
    for (let i = 0; i < n; i++) pt.emit(0, { x: x + R(-0.3, 0.3) * s2, y: y + R(0, 0.2), z: z + R(-0.3, 0.3) * s2 }, v.set(R(-1, 1) * sp, R(0.1, 0.7) * sp, R(-1, 1) * sp), R(0.7, 1.2) * life, 0.15 * s2, R(0.6, 1.1) * s2, -0.06, 1.5, Math.random(), 0, op);
  };
  const hit = (e) => {
    const [, x, y, z, f, r] = e, k = cl(f / 7), b = cl(r / 0.5, 0.25, 1.4);
    if (f < 2.4) return;
    dust(x, y, z, 1 + Math.round(2 * k * b), 0.5 + 1.2 * k, 0.7 + 1.7 * b, 0.3 + 0.25 * k, 2.4);
    if (k * b > 0.25) fx.debris({ x, y: y + 0.05, z }, Math.round(3 + 5 * k * b), 0.03 + 0.05 * b, 1.3 + k);
    if (k * b > 0.45 && ctx.audio?.play) ctx.audio.play("hit_concrete", { pos: [x, y, z], vol: 0.5 * k });
  };
  let sl = null, dr = 0;
  const api = {
    t: 0,
    on: false,
    clips: C,
    start() {
      api.on = true;
      api.t = 0;
      w.stop();
      s.play();
      sl = { t: 0, k: 1, sag: 1 };
      dust(4, 0.6, 33.4, 14, 2.2, 2.6, 0.7, 5);
    },
    blast() {
      show("west", false);
      show("slab", false);
      for (const m of slabM) m.visible = true;
      tilt(th0);
      w.play();
      sl = { t: 0, k: 0, fall: 1 };
    },
    state(n) {
      const c2 = n === "dusk" || n === "lamp" || n === "black" || n === "rain";
      if (n !== "breach" && n !== "dawn" && !c2) {
        api.on = false;
        w.stop();
        s.stop();
        g.stop();
        sl = null;
        tilt(0);
      } else {
        w.stop();
        tilt(0);
        sl = null;
        for (const m of slabM) m.visible = true;
        if (n === "dawn" || c2) {
          s.end();
          g.end();
        } else g.stop();
      }
    },
    shell() {
      g.play();
      dust(8.2, 1.6, 53, 12, 3, 2.4, 0.7, 4.5);
    },
    update(dt) {
      if (api.on) api.t += dt;
      w.step(dt, hit);
      s.step(dt, hit);
      g.step(dt, hit);
      if (sl) {
        sl.t += dt;
        if (sl.fall) {
          const u = cl(sl.t / 0.85);
          tilt(th0 * (1 - u * u));
          if (u >= 1 && !sl.d) {
            sl.d = 1;
            dust(3.8, 0.3, 33.4, 16, 2.6, 2.8, 0.8, 5);
            fx.debris({ x: 3.8, y: 0.4, z: 33.2 }, 24, 0.09, 3);
          }
        } else {
          const t = sl.t, q = (a, d) => {
            const u = cl((t - a) / d);
            return u * u;
          }, h = 0.026 * (1 - q(1.7, 0.16)) + 0.018 * (1 - q(3.1, 0.13));
          tilt(h + (t > 1.86 && t < 2.2 ? 4e-3 * Math.sin((t - 1.86) * 46) * Math.exp(-(t - 1.86) * 9) : 0));
          for (const [a, k] of [[1.86, 1], [3.23, 2]]) if (t > a && !(sl.d & k)) {
            sl.d = (sl.d || 0) | k;
            dust(3.8, 0.3, 33.2, 8, 1.6, 2.2, 0.6, 3.6);
            fx.debris({ x: 3.8, y: 0.4, z: 33 }, 12, 0.06, 2);
            for (let i = 0; i < 4; i++) dust(R(1, 6.6), 4.1 - R(0, 2), R(24.4, 28), 1, 0.4, 1.1, 0.4, 2.2);
          }
          if (t > 3.6) {
            tilt(0);
            sl = null;
          }
        }
      }
      if (E.state === "breach") {
        dr -= dt;
        if (dr < 0) {
          const e = cl(1 - api.t / 40, 0.25, 1);
          dr = R(0.05, 0.22) / e;
          const q = Math.random(), p = q < 0.45 ? [R(0.1, 0.45), R(6.6, 7), R(26, 36)] : q < 0.75 ? [R(10.6, 11.1), 4.15, R(24.5, 37.5)] : [R(0.8, 6.6), 4.2, R(23.8, 24.2)];
          pt.emit(0, { x: p[0], y: p[1], z: p[2] }, v.set(R(-0.1, 0.1), -R(0.4, 1), R(-0.1, 0.1)), R(1, 1.9), 0.05, R(0.25, 0.6), -2.6, 1.3, Math.random(), 0, R(0.25, 0.5));
          if (Math.random() < 0.3) fx.debris({ x: p[0], y: p[1], z: p[2] }, R(1, 3) | 0, 0.025, 0.3);
        }
      }
    }
  };
  return api;
}

// assets/char/model/civ.js
var KINDS = ["old", "qipao", "worker", "girl", "gown", "mother", "coolie", "suit", "nurse", "boy"];
var J;
var B;
var memo = /* @__PURE__ */ new Map();
var ready = (async () => {
  const [j, b] = await Promise.all([fetch("assets/char/model/civ.json").then((r) => r.json()), fetch("assets/char/model/civ.bin").then((r) => r.arrayBuffer())]);
  J = j;
  B = b;
})();
function person(kind, lod = 0, pose = 0) {
  if (!J) throw new Error("civ.js:\u5148 await ready");
  const key = kind + lod + pose;
  if (memo.has(key)) return memo.get(key);
  const L = J.kinds[kind][lod ? 1 : 0], q = Math.min(pose, 2), n = L.n, P2 = new Uint16Array(B, L.p[q], n * 3), N = new Int8Array(B, L.nn[q], n * 3), S2 = new Uint8Array(B, L.s, n * 2), p = new Array(n * 3), nn = new Array(n * 3), s = new Array(n * 2);
  for (let i = 0; i < n * 3; i++) {
    p[i] = P2[i] * J.scale + J.off[i % 3];
    nn[i] = N[i] / 127;
  }
  for (let i = 0; i < n; i++) {
    s[i * 2] = S2[i * 2];
    s[i * 2 + 1] = S2[i * 2 + 1] / 255;
  }
  const o = { p, n: nn, s, i: Array.from(new Uint16Array(B, L.i, L.m)) };
  memo.set(key, o);
  return o;
}

// src/world/rel/crowd_lod.js
var D2 = { "old": { "A": "AQACACQAJAACACEAIQACACIAJAAhACIAAgAAACIAAgABAAAAIgAAACUAIgAlACMAJAAiACMACAAjAAAAAQAIAAAAFwAjAAgAAQAXAAgAJAAjABcAHwAXAAEAJAAXAB8AJAAfAAEAQwA/ADgAQwBRAD8AUQBSAD8AWQBRAEMAUQBZAGEAWQBDAEwAYQBZAHYAQwA4AD4AQwA+AEwAWQBMAGYAdgBZAGYAQQA+ADgAdgB1AGEAYQB1AFwAQQA4ADYAMwA2ADgAOAA/ADMAQQA2ADIAMgA2ADMAcwBcAHUAPwAxADMAcwBgAFwAYABYAFwAfQBzAHUASABYAGAAUgBYAEgASAA/AFIAOQAxAD8APwBIADkAdQB8AH0AdgB8AHUAfAB2AHoAfACBAH0AgQB8AHoAfQCBAIIAgwCBAHoAggCBAIMAdgB5AHoAeQB2AGsAdgBmAGsAegB5AGoAegB7AIMAewB6AGoAagB5AHAAawBwAHkAagBoAHsAcABoAGoAcABrAGwAZgBsAGsAeABoAHAAcABsAHgAewBoAIAAgAB9AIIAgwB7AH4AewCAAH4AgwB+AIYAgwCGAIIAhACGAH4AhAB+AH8AfgCAAH8AhgB/AIUAggCGAIUAfwCAAIUAgACCAIUAgABuAH0AbgCAAGgAcwB9AG4AbgBoAHgAeABzAG4AdABzAHgAcwB0AGAAcgB0AHgAbAByAHgAYAB0AGkAdAByAGkAcgBsAG8AdwBpAHIAdwBkAGkAdwByAG0AbQByAG8AbQBnAHcAbwBnAG0AbwBxAGcAZABeAGkAYwBxAG8AaQBeAGIAYgBgAGkAXgBaAGIAYABiAFUAWgBVAGIAWgBUAFUAVQBIAGAAZQBjAG8AbwBsAGUAXwBjAGUAZQBsAGYAZQBmAF0AXQBfAGUAVQBUAE0ASABVAE0ATQBUAE4ATQBOAEcATQBHAEoATQBKAEgARgBKAEcAWwBfAF0AVgBfAFsAZgBMAF0ASgBJAEgAPQBKAEYAPQBJAEoARgA3AD0ASQA7AEgASQA9ADsAOwA8AEgASAA8ADkAOwBCADwAOwA9AEIAPAA6ADkAPABCADoANQA5ADoAQgA9AD4APgA9AEwAPgBBAEIAOgBCAEEAQQA1ADoANAA5ADUANQBBADQAOQA0ADEAMgA0AEEALwAxADQALwA0ADIAMgAwAC8AMgAuADAAMgAzAC4AKgAzADEAKgAxAC8AKgAuADMALwAwACkAMAAuACkALgAqACsAKgAvACwAKwAqACwALQAsAC8ALQAvACkALQApACgALAAtACcAKAApACcAJgArACwAKwAmAC4ALAAnACYAKQAuACYAJgAnACkASwBPAFAAUABPAFMATwBWAFMAUABMAEsAVgBXAFMAVwBQAFMAVwBWAFsAVwBbAF0AUABXAF0AXQBMAFAAQABLAEwARABLAEAAPQBAAEwAQAA3AEQAPQA3AEAAoQCNAIwAjACNAJcArACMAJcAoQCMAKwAsgCXAKwAoQCsALIAlwCyAI0AjQChAJ0AsgCdAI0AoQC0AJ0AtACyAJ0AoQCyALQAwAC7ANcA2QDAANcAuwDZANcAzQDAANkAwADNALsA2QDjAM0A4wDZALsA4wDNAMIAuwDNAMIA4wDCANIA0gDjALsAwgC2ALsAwgDSALYAxQDSALsA0gDFALYAtgDFALsA5QDnAOQA5wDlAOQA+QDnAOQABwH5AOQABwH5AOcA5wAHAeQAAgHnAAcB5wACAQcBAgH2AOcA9gACAecALAEvAQ0BLwEaAQ0BKwEaAQ0BLwErARoBLAENASsBLAErAS8BKwEsAR0BLAErAR0BOwE3AToBOwE5ATcBOAE7AToBOQE1ATcBOAE6ATYBOQEzATUBMgE4ATYBMwExATUBMgE2ATQBMwEwATEBMAEyATQBMAE0ATEBUQFQAVIBUgFQAUkBUQFOAVABTgFDAVABUAFDAUkBTAFOAVEBTQFRAVIBTAFRAU0BTQFSAU8BTwFSAUkBTgFFAUMBTAFFAU4BQwE9AUkBRQE9AUMBQAFFAUwBQAFMAU0BRQE/AT0BRQFAAT8BPQE8AUkBPwE8AT0BPAFCAUkBQgFPAUkBPwE+ATwBPgFCATwBQAE+AT8BRAFPAUIBPgFEAUIBQAFEAT4BRAFNAU8BQAFNAUQBWwFhAV0BWwFdAVgBYQFfAV0BWgFbAVgBWgFYAV8BYQFeAV8BXgFaAV8B", "B": "AQACACQAAgABAAAAJAAXAAEAAQAXACMAJAAjABcAAQAjAAAAJAACACIAJAAiACMAAgAAACIAIgAlACMAIgAAACUAQwA/AD4AQwBSAD8ASAA/AFIAUgBgAEgAQwA+AEwAWQBDAEwAQwBZAGEAYQBZAHYAWQBMAGYAdgBZAGYAdgB1AGEAYQB1AFwAcwBcAHUAcwBgAFwAdgB8AHUAfAB2AHoAdgBmAHoAdQB8AH0AfQBzAHUAfACBAH0AgQB8AHoAfQCBAIIAgQB6AH4AgQCGAIIAgQB+AIYAgACCAIYAgAB9AIIAegCAAH4AgABzAH0AfwCAAIYAfgCAAH8AegBqAIAAcwCAAGoAegBmAGoAcwBqAHgAagBmAHAAeABqAHAAaQBzAHgAcwBpAGAAcABsAHgAcABmAGwAbAByAHgAcgBpAHgAcgBsAG8AbQByAG8AdwByAG0AdwBpAHIAdwBeAGkAaQBeAGIAYgBgAGkAXgBaAGIAYABiAFUAWgBVAGIAWgBUAFUAVQBUAE0AVQBIAGAASABVAE0ATQBKAEgATQBHAEoARgBKAEcAPQBKAEYAPQBIAEoARgA3AD0APQA3AEAASAA9ADsASAA7AD8AOwA9AEIAPQBAAEwAQABLAEwAQgA9AD4APgA9AEwAOwBCAEEAPgBBAEIAOwBBAD8AUABMAEsASwBPAFAAUABPAFcAXQBMAFAAUABXAF0AVwBbAF0AZgBMAF0AWwBfAF0AZQBmAF0AXQBfAGUAZQBsAGYAXwBjAGUAbwBsAGUAZQBjAG8ANAA/AEEAMgA0AEEAQQA+ADIAPgA/ADMAMgA+ADMAPwAxADMAPwA0ADEALwA0ADIALwAxADQAKgAzADEAKgAxAC8AKgAuADMAMgAzAC4AKgAvACYALgAqACYALQAmAC8AKQAuACYALQAvACkAMgAuACkAMgApAC8A5wAHAeQABwHnAOQAKwEvAQ0BLwErAQ0BUQFQAU8BUAE9AU8BQAFRAU8BQAFPAT0BUQFFAVABQAFFAVEBRQE9AVABRQFAAT0BWgFYAV8B", "C": "AQACACQAJAACACIAAgABAAAAAgAAACIAJAAjAAEAAQAjAAAAJAAiACMAIgAAACMAWQA/AD4AWQA+AEwAQABLAEwAUABMAEsAZgBMAFAAWQBMAGYAbABmAFAAPgA9AEwAYQBZAGYAWQBcAD8AYQBzAFwAZgBzAGEASAA/AFwATQA9AEgASABVAE0ASAA9ADsAOwA9AD4ASAA7AD8ASABcAGAAVQBIAGAAcwBgAFwAVQBgAGkAcwBpAGAAOwA+AEEAOwBBAD8AQQA+ADIANAA/AEEAMgA0AEEAPgA/ADMAMgA+ADMAPwA0ADEAPwAxADMALwA0ADIALwAxADQAMgApAC8AMgAzACkAJgAxAC8AJgAzADEAJgApADMAbABpAHAAaQBzAHAAcABmAGwAagBmAHAAcwBqAHAAegBmAGoAZgB8AHMAfABmAHoAcwB8AH0AgQB8AHoAfACBAH0AgQB6AH4AgAB9AIEAegCAAH4AgABzAH0AegBqAIAAcwCAAGoARQE9AVEBRQFAAT0BQAFFAVEBUQE9AU8BQAFPAT0BQAFRAU8B", "R": "AQAiACQAJAAiACMAJAAjAAEAIgAAACMAAQAjAAAAIgABAAAAcgBlAHEAZwByAHEAdwByAGcAZQBfAHEAdwBeAHIAXQBfAGUAVgBfAF0ATABWAF0ATABLAFYAZQBmAF0AZgBMAF0AZQByAHAAcABmAGUAcgBeAGIAXgBaAGIAcgBzAHAAWgBVAGIAVQBaAEcAYgBYAHIAWABiAFUAcwByAFgAVQBHAEgAVQBIAFgAYQBzAFgASABDAFgAPQBIAEcAPQBHAEYARgA3AD0APQA3AEsAPQBLAEwASAA9ADwAQwBIADwAPgA9AEwAPAA9AD4AQwA+AEwAPAA+AEEAWQBDAEwAQwBZAGEAWQBMAGYAYQBZAHYAdgBZAGYAdgBzAGEAQQA0ADwAdgBmAHsAMgA0AEEAQQA+ADIAPAA0ADEAPAAxAEMALwA0ADIALwAxADQAMgApAC8AJgAxAC8AMgA+ADMAPgBDADMAMgAzACkAQwAxADMAJgApADMAJgAzADEAagBmAHAAewBmAGoAcwBqAHAAcwCAAGoAewBqAIAAgABzAH0AewCAAH4AcwB8AH0AdgB8AHMAfAB2AHsAfACBAH0AgQB8AHsAgAB9AIEAgQB7AH4AhgB+AIAAgQB+AIYAgACBAIYAMwEyATcBPgFFAU8BRQE+AU8B" }, "gown": { "A": "IgAjAB8AHwADACIAAwAEACIAIgAEACMAAwABAAQAAwAfAAEABAABACMAHwAYAAEAHwAjABgAAQAkACMAIwAIABgAGAAAAAEAAQAAACQAGAAIAAAAIwAkAAUACAAjAAUABQAkAAAACAAFAAAAQgBPADgARQA4AE8ATwBTAEUAUwBaAEUAVABPAEIASwBUAEIAQgA4ADQAQgBGAEsAQgA0AEYAYgBUAEsAVABiAHAAXQBUAHAAXQBkAFoAXQBwAG4AXQBuAGQATgBaAGQAWgBOAEUAZABgAE4ATABFAE4AYABYAE4ATgBYAEwAVgBMAFgAVgBYAFwAVgBRAEwAUQBIAEwAWABhAFwAYABhAFgAYQBjAFwAYABqAGEAYQBqAGMAYABkAGoASABHAEwAYwBqAHQAZABxAGoAdABqAGkAdABpAGgAcQBkAG4AcQBzAGoAaQBqAHMAdgBxAG4AcwBxAG0AbQBxAHYAbQBvAHMAbwBpAHMAbQBnAG8AbQB2AGcAZgBpAG8AZgBvAHIAbwBnAHIAYgBpAGYAZQBoAGkAaQBiAGUAawBoAGUAawBlAF8AXwBlAF4AXgBlAGIAWwBfAF4AWwBeAFkAWQBVAFsAXgBXAFkAWQBXAFUAXgBiAFcAVwBiAEsAcABiAGYAVwBSAFUAVwBLAFIATQBVAFIASwBDAFIATQBSAEMARABNAEMAQABEAEMASwBGAEMAQwA5AEAAOQBDAEYANQBAADkANQA5AEcAOQBGAEEARwA5AEEAQQBGADoARwBBAD8AOgBGADQAPwBJAEcASQBMAEcARQBMAEkASQA/ADsAOwA/AEEAPABFAEkASQA7ADwAPAA4AEUAPgA7AEEAPgA8ADsAOgA+AEEAOAA8ADMAPAA+ADMAPgA6ADcAPgA3ADMAOgA2ADcANgA6ADQANgAyADcANgA0ADIANwAwADMAMAA3ADIAMQAyADQANAA4ADEALwAyADEAMgAvADAAMQA4AC4AOAAzAC4AKwAvADEAKwAxAC4ALQAuADMALQArAC4ALQAzADAAKwAtACkALQAwACkAJwAvACsAJwAwAC8AKwApACcAKQAwACwAJwAsADAALAAoACkAJwAqACwALAAqACgAJwAlACoAJgApACgAJgAnACkAKAAlACYAJQAnACYAZgByAHAAcgB1AHAAdwBwAHUAcgB3AHUAdwBuAHAAcgB4AHcAZwB4AHIAewBuAHcAeAB5AHcAewB3AHkAbgB7AHYAgAB5AHgAgAB7AHkAegB4AGcAgAB4AHoAdgB8AGcAegBnAHwAewB+AHYAewCAAH4AdgB+AHwAfQCAAHoAgACEAH4AgAB9AIQAfgCEAIUAfgCFAHwAfACFAIMAfACDAH8AhQCEAIEAgQB8AH8AhAB9AIEAegB8AIEAegCBAH0AoACMAIsAiwCMAJYAqwCLAJYAoACLAKsAsQCWAKsAoACrALEAlgCxAIwAjACgAJwAsQCcAIwAoACzAJwAswCxAJwAoACxALMAvwC6ANYA2AC/ANYAugDYANYAzAC/ANgAvwDMALoA2ADiAMwA4gDYALoA4gDMAMEAugDMAMEA4gDBANEA0QDiALoAwQC1ALoAwQDRALUAxADRALoA0QDEALUAtQDEALoAAQHxAOcA8QABAecALwEsASABLwEuASwBLwEgAS4BLAEaASABLgEgARoBLgEaASwBOwE3AToBOwE5ATcBOAE7AToBOQE1ATcBOAE6ATYBOQEzATUBMgE4ATYBMwExATUBMgE2ATQBMwEwATEBMAEyATQBMAE0ATEBVAFXAVkBWQFXAUUBVAFZAVYBVgFZAUUBVAFVAVcBVQFFAVcBSAFUAVYBRAFWAUUBSAFWAUQBPAFEAUUBVQFHAUUBRwE8AUUBPgFEATwBRwE+ATwBPgFIAUQBUQFHAVUBUwFVAVQBUwFRAVUBUAFTAVQBSAFQAVQBUgFRAVMBTgFTAVABTgFSAVMBSgFOAVABSgFQAUgBTAFSAU4BTAFOAUoBUgFPAVEBTAFPAVIBTwFJAVEBUQFJAUcBTAFLAU8BTwFLAUkBTAFKAUIBQgFKAUgBSQFBAUcBSwFBAUkBQQE+AUcBTAFDAUsBSwFDAUEBTAFCAUMBQQFAAT4BQAFIAT4BQwFAAUEBQgFIAUABQwFCAUABXQFjAV8BXQFfAVoBYwFhAV8BXAFdAVoBXAFaAWEBYwFgAWEBYAFcAWEB", "B": "IgAjAB8AHwADACIAAwABACIAIgABACMAAwAfAAEAAQAAACMAHwAAAAEABQAjAAAAIwAFAB8AAAAfAAUAYgBUAEsAVABGAEsASwBGAEMASwBDAFIAUgBiAEsATQBSAEMATQBVAFIAWQBSAFUAYgBSAFkAWwBiAFkAWwBlAGIAOQBDAEYAaQBiAGUAZQBoAGkAOQBGAEEARwA5AEEAOwBHAEEAQQBGADoATABHADsARwBMAEoARQA7AEEAOgBFAEEATAA7AEUASgBMAFEAVgBRAEwAVgBMAFgAVgBYAFwAWABhAFwATgBYAEwATABFAE4AZABhAFgAZABYAE4AWgBOAEUATgBaAGQAVABaAEUAXQBkAFoAZAB0AGEAYQB0AGMAXQBuAGQAXQBUAHAAXQBwAG4AVABiAHAAcABiAGkAdABpAGgAZABxAHQAcQBkAG4AaQB0AHMAcQBzAHQAbwBpAHMAaQBvAHAAZwBvAHMAcwBxAGcAbwBnAHAAdgBxAG4AZwBxAHYAbgB7AHYAdwBuAHAAewBuAHcAcAB4AHcAZwB4AHAAgAB7AHcAgAB3AHgAewB+AHYAewCAAH4AdgB8AGcAdgB+AHwAegB4AGcAgAB4AHoAegBnAHwAfgCFAHwAfgCAAIUAegB8AIEAhQCAAIEAgQCAAHoARQA4AFQAVAA4AEYAOgBGADgARQA6ADMAOABFADMAMgA6ADgAMQAyADgAOgAwADMAMAA6ADIAJwAyADEAJwAwADIAMQA4AC4AJwAxAC4AOAAzAC4AMAAnACkALQAuADMALQAzADAALQAnAC4ALQAwACkAJwAtACkALwEsASABLAEuASABLwEgAS4BLwEuASwBUAFXAVkBWQFXAUUBUAFZAVYBVgFZAUUBUAFRAVcBUQFFAVcBRAFWAUUBUAFWAUQBPAFEAUUBPQE8AUUBUQE9AUUBQQFEATwBQQE8AT0BQQFQAUQBUQFBAT0BQgFQAUEBUgFRAVABQgFSAVABSwFBAVEBSwFCAUEBUgFLAVEBQgFLAVIBXAFaAWEB", "C": "AwAjAB8AAwABACMAAwAfAAEAIwAFAB8AAQAfAAUABQAjAAEAYgBUAEsAXgBlAGIAXgBiAFcAVwBiAEsAaQBiAGUASwBDAFcAOQBDAEsAcABiAGkAVABiAHAAOQBLAEEARwA5AEEAVAA4AEsARQBHAEEAQQBLADoAOgBFAEEAOgBLADgATABHAEUARQA4AFQAMgA6ADgATABFAE4ATgBYAEwAYABYAE4AVABaAEUAWgBOAEUAWgBUAHAAcQBgAE4ATgBaAHEAWgBwAHEAYABxAGoARQA6ADMAOABFADMAOgAwADMAMAA6ADIAOAAzAC4ALgAyADgAMAAuADMAJwAyAC4AJwAwADIAMAAnAC4AMAAnACkAJwAwACkAaQBqAG8AcQBvAGoAaQBvAHAAbwBnAHAAbwBxAGcAZwB4AHAAcQB8AGcAfAB4AGcAcQB+AHwAewBwAHgAcAB7AHEAewB4AHwAewB+AHEAgQB7AHwAfgB7AIEAUQFFAVcBUQFBAUUBUAFXAUUBUAFRAVcBQQFQAUUBUQFQAUIBQQFCAVABUQFCAUEB", "R": "AwAjAB8AAwAAACMAAwAfAAAAIwAFAB8AAAAfAAUABQAjAAAAWwBlAGIAaABlAFsAZQBoAGkAaQBiAGUAdABpAGgAWwBiAFcAVwBVAFsAVwBNAFUAVwBLAE0AVwBiAEsASwBEAE0ANQBEAEsAaQB0AG8AcABiAGkAaQBvAHAAYgBUAEsAVABiAHAANQBLAEEARwA1AEEAQQBLADoARQBHAEEAOgBFAEEAOgBLADgASwBUADgARQA4AFQAOgA4ADIAVABaAEUAMAA6ADIAVABkAFoAVABwAGQAWgBOAEUATgBaAGQARQA6ADMAOgAwADMAOABFADMAOAAzAC4ALgAyADgAMAAuADMAJwAyAC4AJwAwADIAMAAnAC4AMAAnACkAJwAwACkATABFAE4ATABHAEUAUQBHAEwAVgBRAEwATgBYAEwAVgBMAFgAWABjAFYAZABYAE4AZABjAFgAZAB0AGMAZABxAHQAcQBvAHQAcQBkAHAAbwBnAHAAbwBxAGcAZwB4AHAAcAB7AHEAewBwAHgAfAB4AGcAcQB8AGcAewB4AHwAcQB+AHwAewB+AHEAfgCFAHwAewCFAH4AgQB7AHwAewCBAIUASQE9AUUBUAFJAUUBPQFAAUUBQAFQAUUBSQFAAT0BTwFQAUABTwFJAVABTwFAAUkB" }, "suit": { "A": "BAAmACgAKAAmACUABAADACYAJgAFACUAAwAFACYAJQAFACcAJQAnACgAAQAFAAMABAABAAMABQABACcABAAoACIAIgAoABkABAAiAAIAIgAZAAIABAACAAEAGQAoAA0AGQANAAIAJwApACgAKAApAA0AAQAAACcAAgAAAAEAJwAAACkAAAACAA0ADQApAAgACAApAAAADQAIAAAAPQA0ADkAPQBAADQAMQA5ADQALgAxADQAOwA9ADkARgBAAD0APQA7AD8APwBGAD0APwA7AD4ARAA/AD4APwBEAEYAQQA+ADsAQQBEAD4ARgBFAEAAQwBAAEUARgBEAEcARwBEAEEARgBHAEgARQBGAEgARwBFAEgARQBHAEEAQgBDAEUAQQBCAEUAQgA6AEMAQgBBADwAQgA8ADoAOwA8AEEAPAA1ADoAOwA4ADwAOAA1ADwAOwA5ADgAOgA1ADIANwA4ADkAOAA3ADUAMQA3ADkANQAwADIAMAA1ADcAMgAwACoAMgAqAC4AMQAuACoAKgAwAC0ALQAwADcAKwAxACoALQArACoANwAxADYAMQArADYANgAtADcALAA2ACsAKwAtACwALAAvADYALQA2AC8ALQAzACwAMwAtAC8AWQBlAFcAZQBpAFcAZQBZAF8AYQBXAGkAXwBtAGUAbABhAGkAXwBqAG0AXwBiAGoAYgBoAGoAaABtAGoAWwBoAGIAWwBiAF8AawBtAGgAawBoAG4AawBuAG0AbwBtAG4AbgB0AG8AbQBvAHUAdAB1AG8AcgBtAHUAdQB0AHoAdQB8AHIAegB8AHUAegB0AIEAcgB8AIAAgABxAHIAfAB6AHsAdwB6AIEAegB3AHsAgwB8AHsAfACDAIAAewB3AIIAgwB7AIIAgQB+AHcAgACDAIUAgwCGAIUAgACFAIYAhgCDAIIAfgB4AHcAggB3AHgAgQB9AH4AfQCBAHMAeAB+AHkAfQB5AH4AcwB2AH0AeQB9AHYAeQB2AHMAeAB/AIIAeAB5AH8AeQCAAH8AhwCCAH8AggCHAIYAcwBsAHkAcQB5AGwAcQCAAHkAbABzAGYAZwBsAGYAZwBhAGwAXQBnAGYAYQBnAF0AXQBmAFsAXgBhAF0AWwBeAF0AWwBkAF4AZABhAF4AZABbAF8AWgBhAGQAYwBkAF8AWgBkAGMAXwBcAGMAYwBcAFoAVwBhAFoAXABfAFkAWgBVAFcAWgBcAFYAVQBaAFYAWQBYAFwAWABWAFwAWABZAFYAVQBSAFcAUgBZAFcAVABZAFIAVgBZAFQAVQBPAFIAUQBVAFYATwBVAFEAVABQAFYAVgBQAFEAVABSAEwATABQAFQATwBMAFIAUQBQAEsAUQBLAE4AUQBOAE8AUABKAEsATABKAFAATwBKAEwASwBKAEkATwBJAEoASQBNAE4ATgBNAE8ATQBJAE8AjACKAIcAjwCMAIcAjwCQAIwAkACOAIoAjgCQAI8AjgCLAIoAiwCHAIoAjgCPAIkAjgCJAIsAhwCEAI8AjwCEAIkAfwCEAIcAfwCAAIQAgACJAIQAiACHAIsAiwCJAIgAgACIAIkAhwCIAIYAhgCIAIAAlwCRAJMAlwCTAJgAlwCYAJYAkQCSAJMAlACWAJIAkQCUAJIAswCfAJ4AngCfAL4AswCeAL4AnwCzAK8AvgDEAJ8AswC+AMQAxACvAJ8AswDGAK8AxgDEAK8AswDEAMYA0gDNAOkA6wDSAOkAzQDrAOkA3wDSAOsA0gDfAM0A6wD1AN8A9QDrAM0A9QDfANQAzQDfANQA9QDUAOQA5AD1AM0A1ADIAM0AyADkAM0A1ADkAMgA+QD3APYA9wD5APYA+QADAfYAAwH5APYAQQFAAT4BQAFBAT4BPgE9AUEBQQE9AT4BPQFBARwBQQEsARwBPQEsARwBQQE9ASwBWwFTAVkBWQFTAU8BWwFXAVMBVgFbAVkBVwFLAVMBUwFLAU8BWAFXAVsBWAFbAVYBUgFZAU8BVgFZAVIBSwFEAU8BVwFHAUsBRwFEAUsBWAFRAVcBUQFHAVcBTAFYAVYBTAFRAVgBRAFKAU8BSgFSAU8BRgFWAVIBRgFSAUoBTAFWAUYBQgFKAUQBRwFCAUQBQgFGAUoBUQFFAUcBRQFCAUcBTAFFAVEBRQFGAUIBRQFMAUYBXAFfAV0BXAFgAV8BXgFgAVwBYQFmAWMBaQFsAWgBaQFnAWwBcAFvAXIB", "B": "BAAmACgAJgAnACgABAAoAAIABAAAACYAJgAAACcABAACAAAAKAAnAA0AAgAoAA0ADQAnAAAAAAACAA0APQAuADkAPQBAAC4ARgBAAD0APwBGAD0APQA7AD8AOwA9ADkARgBFAEAAQwBAAEUARQBGAEcARQBHAEEAQgBDAEUAQQBCAEUAOwA8AEEAQgBBADwAOwA4ADwAOwA5ADgAPAA1AEIAOAA1ADwAQgA1ADIANwA4ADkAOAA3ADUAMQA3ADkAMQA5AC4ANwAxADYAMQArADYAMAA1ADcANQAwADIALQAwADcAMgAqAC4AMQAuACoAMgAwACoAKwAxACoAKgAwAC0ALQArACoAWQBlAFcAYQBXAGUAZQBZAF8AXwBtAGUAbABhAGUAaABtAF8AbwBtAGgAaAB0AG8AbQBvAHUAdAB1AG8AcgBtAHUAdQB0AIEAYgBoAF8AWwBoAGIAWwBiAF8AdQB8AHIAgQB8AHUAcgB8AIAAgABsAHIAfACBAHcAhgB8AHcAfACGAIAAdwCBAHkAbACAAHkAdwCHAIYAhwB3AHkAhgCIAIAAhwCIAIYAgACIAIkAgACJAHkAiwCJAIgAiACHAIsAiwCPAIkAjwB5AIkAhwB5AI8AjwCLAI0AiwCHAI0AjwCMAIcAjACNAIcAfQB5AIEAfQCBAHMAeQB9AHMAcwBsAHkAbABzAGYAYQBsAGYAXQBhAGYAXQBmAFsAWwBhAF0AZABhAFsAZABbAF8AVwBhAGQAXABkAF8AVwBkAFwAXABfAFkAVwBcAFYAWQBWAFwAVQBXAFYAUgBZAFcAVQBSAFcAWQBLAFYAUQBVAFYAVgBLAFEATABLAFkAWQBSAEwAUQBLAE4ATABJAEsATwBVAFEAVQBPAFIAUQBOAE8ATwBMAFIASQBPAE4ATwBJAEwAVwFLAVkBVwFHAUsBWwFXAVkBVwFFAUcBRQFXAVsBRwFFAUsBVgFbAVkBRQFbAVYBSgFZAUsBRQFKAUsBVgFZAUoBRQFGAUoBRgFWAUoBRQFWAUYBXAFeAV8B", "C": "BAAmACgAJgAnACgABAAoAAIABAAAACYAJgAAACcABAACAAAAKAAnAAgAAgAoAAgACAAnAAAAAAACAAgAWQBlAGEAWQBtAGUAbABhAGUAWQBoAG0AbwBtAGgAWQBiAGgAbQBvAHwAdAB8AG8AWwBiAFkAcgBtAHwAfAB0AIEAcgB8AIAAgABsAHIAfACBAHcAhgB8AHcAfACGAIAAgQB5AHcAfQB5AIEAbACAAHkAeQB9AHMAcwBsAHkAbABzAGYAZgBhAGwAYQBmAF0AWwBhAF0AgACJAHkAZABhAFsAZABbAFkAYQBkAFYAVgBkAFkAWQBLAFYAVQBhAFYASwBVAFYATABLAFkATwBVAEsAWQBSAEwATwBMAFIAUgBZAGEAVQBPAFIAVQBSAGEAgACIAIkAhgCIAIAAiACPAIkAjwB5AIkAhwCIAIYAhwB5AI8AdwCHAIYAhwB3AHkAjwCNAIcAiACHAI0AjwCIAI0AVwFLAVsBSgFbAUsBVwFFAUsBRQFKAUsBRQFXAVsBVgFbAUoBRQFbAVYBRQFWAUoB", "R": "BAAFACgABAACAAUABAAoAAIAAgAIAAUAAgAoAAgABQAnACgAKAAnAAgABQAIACcAPQAuADkAMQA5AC4AMQAuACoAMgAqAC4AKwAxACoAMQArADYALQArACoALQA2ACsANwAxADYANgAtADcAMQA3ADkAKgAwAC0AMgAwACoALQAwADcAPAAwADIAMAA8ADcAQgA8ADIANwA7ADkAOwA3ADwAOwA9ADkAQgBBADwAOwA8AEEAPQA7AD8AQQA/ADsAPwBGAD0APwBBAEYAQgA9AEUAQQBCAEUARgBFAD0ARQBHAEEARgBBAEcARQBGAEcAWQBlAGEAeQBhAGUAWQBtAGUAZgBhAHkAeQBzAGYAYQBmAFsAcwB5AIEAgQBtAG4AbQBoAG4AWQBbAGgAWQBoAG0AYwBhAFsAYwBbAFkAUgBZAGEAWQBLAGMAWQBSAE8ATwBLAFkAVQBPAFIATwBVAEsAVQBSAGEASwBVAGMAVQBhAGMAbQCBAHcAdwCBAHkAdwCAAG0AbQCAAHIAcgCAAHkAhgCAAHcAgACJAHkAdwCHAIYAhwB3AHkAhgCIAIAAhwCIAIYAgACIAIkAiACHAI0AjwB5AIkAiACPAIkAhwB5AI8AjwCIAI0AjwCNAIcARwFEAVsBTAFbAUQBTAFHAVsBRwFMAUQB" }, "worker": { "A": "JwAjAAEAJwAoACMAIwAHAAEAIwAoAAcAAQAlACcAAQACACUAJQAiACcAIgAoACcAAgADACUAJQADACIAAgABAAMAIgADACYAIgAmACgAAwAoACYAAQAAAAMAAAAoAAMAAQAHAAAABwAoAAUAKAAAAAUABQAAAAcAQQA8AD0APQA8AEQAQQBHADwARABIAEcAQgBEADwAQgBIAEQAPABHAEMAQwBHAEgAOgBCADwAQwA7ADwAPAA7ADoAQgBAAEgAQABCADoAQwBIAEYAQABGAEgARQBDAEYAOwBDAEUARgA+AEUARQA+ADsARgBAAD8AQAA6ADkAOQA6ADsAQAA5AD8ANQA7AD4APgAxADUAOQA7ADQANAA7ADUANwA/ADkAOQA0ADcANgA/ADcANwAuADYALAAxAC4ALwAuADcANwA0AC8ALgApACwALwApAC4ALAArADEAKwAsACkANQAxACsALwAqACkAKgAvADQAKwApACoAKgA0ADgAMgA0ADUAMgA1ACsANAAyADgAKgA4ADMAMgAzADgAMwAtACoAKwAqAC0AMAAzADIAMAAyACsAKwAtADAAewBsAGYAewCAAGwAbACAAHQAbAB0AGgAdACAAHUAaABfAGwAbABjAGYAYwBsAF8AZgBjAGUAZQBjAFsAaQBmAGUAVwBbAGMAYwBfAFcAaQBrAGYAbQBrAGkAZgBrAHMAcwB7AGYAbQBwAGsAawBwAHMAcQBwAG0AcQB2AHAAcwBwAHYAdgB7AHMAhgB7AHYAegB7AIYAegCGAH8AgQB/AIYAegB+AHsAfAB/AIEAgQB3AHwAfgB6AIUAhQB6AH8AfgCHAHsAewCHAIAAfgCFAIIAfgCCAIcAfwCDAIUAggCFAIMAfAB5AH8AdwB5AHwAeQCIAH8AfwCIAIMAcgB5AHcAcgB3AG8AagByAG8AggCDAIQAhACHAIIAeQB1AIgAcgB1AHkAagBkAHIAcgBuAHUAZABqAF0AbgByAGcAZwB1AG4AZABnAHIAdQCJAIgAXQBiAGQAYgBdAFcAgACJAHUAYABkAGIAZwBkAFwAZABgAFwAaABnAFwAYgBhAGAAYgBXAGEAVQBcAGAAYABhAFUAUgBoAFwAUgBcAFUAYQBXAF4AVwBfAF4AXgBWAGEAVgBVAGEAXgBaAFYAVQBWAFoAXgBfAFoAVABfAGgAWgBfAFQAaABSAFQAWgBUAFkAVQBaAFgAWgBZAFgAUABZAFQAUABYAFkAVABSAFEAVABRAFAAVQBPAFIAWABPAFUATABRAFIATABSAE8ATwBYAEsASwBMAE8AUABLAFgASQBMAEsATgBLAFAASwBOAEoAUABRAE0ATABNAFEAUABNAE4ATQBMAEkATQBKAE4ASgBNAEkAjwCSAJAAkgCRAJAAkgCOAJEAjQCSAI8AkgCNAI4AjACRAI4AjACOAI0AjACQAJEAhACQAIwAkACEAIMAigCEAIwAigCMAI0AhACKAIcAigCAAIcAigCJAIAAigCNAIkAiQCNAI8AkACDAIsAkACLAI8AiwCJAI8AiACLAIMAiQCLAIgArQCZAJgAmACZAKMAuACYAKMArQCYALgAvgCjALgArQC4AL4AowC+AJkAmQCtAKkAvgCpAJkArQDAAKkAwAC+AKkArQC+AMAAzADHAOMA5QDMAOMAxwDlAOMA2QDMAOUAzADZAMcA5QDvANkA7wDlAMcA7wDZAM4AxwDZAM4A7wDOAN4A3gDvAMcAzgDCAMcAzgDeAMIA0QDeAMcA3gDRAMIAwgDRAMcA9ADwAPEA8AD0APEABQH0APAAEwHwAPQAEwEFAfAAEwEFAfQAOwE6ATcBOgE7ATcBOwE3ASYBNwEmARkBOwEmARkBOwEZATcBRwFDAUYBRwFFAUMBRAFHAUYBRQFBAUMBRAFGAUIBRQE/AUEBPgFEAUIBPwE9AUEBPgFCAUABPwE8AT0BPAE+AUABPAFAAT0BXAFRAV0BXgFcAV0BXAFPAVEBWwFeAV0BWAFcAV4BWAFeAVsBWAFTAVwBUwFPAVwBTAFYAVsBUwFYAUwBWwFdAVABUAFdAVEBTAFbAU4BTgFbAVABUwFMAUkBUwFJAU8BTAFOAUgBSAFOAVABTAFIAUkBTwFLAVEBSwFQAVEBTwFJAUsBSAFQAUsBSQFIAUsBXwFhAWABYwFhAV8BYQFjAWABYwFfAWABYwFiAWABYwFgAWIB", "B": "JwAjAAEAIwAHAAEAAQAlACcAJwAoACMAIwAoAAcAJQAoACcAAQAHAAAAKAAAAAcAJQABAAMAJQADACgAAQAAAAMAAAAoAAMARQA1ADsARgA1AEUARQBDAEYAOwBDAEUAQwA7ADwAPAA7ADoAQwBIAEYAQwBHAEgARABIAEcAQgBIAEQAQABGAEgAQgBAAEgAQABCADoARgBAAD8AQAA6ADkAQAA5AD8AOQA6ADsANwA/ADkAOQA7ADQAOQA0ADcANAA7ADUAMgA0ADUAMgA1ACsANwA0AC8ANQAxACsANwAuAD8ALwAuADcALwApAC4ALAArADEAKwAsACkALAAxAC4ALgApACwAewBsAGMAewCAAGwAcwB7AGMAZQBzAGMAcQBzAGUAcQB7AHMAZQBjAFsAhgB7AHEAVwBbAGMAewCGAH8AgQB/AIYAewCHAIAAhwB7AIMAfwCDAHsAigCAAIcAhwCDAIQAhACKAIcAigCJAIAAkACEAIMAigCEAIwAhACQAIwAigCMAI0AigCNAIkAjACOAI0AjACQAI4AkgCNAI4AkgCOAJAAjQCSAI8AjwCSAJAAiQCNAI8AkACDAIsAkACLAI8AiwCJAI8AfwCLAIMAiQCLAH8AgACJAHUAdQCJAH8AeQB1AH8AeQB/AIEAgQB3AHkAcgB1AHkAcgB5AHcAZwB1AHIAcgB3AGoAagBkAHIAZABnAHIAZABqAF0AZABdAFcAZwBkAFIAbABnAFIAZABXAFUAVQBSAGQAXgBVAFcAVwBfAF4AYwBfAFcAYwBsAF8AbABSAF8AXgBfAFkAVQBeAFkAUABZAF8AVQBZAFgAUABYAFkAVQBPAFIAWABPAFUAXwBSAFEAXwBRAFAATABSAE8ATABRAFIATwBYAEsASwBMAE8AUABLAFgASgBMAEsATgBLAFAASwBOAEoAUABRAE0ATABNAFEAUABNAE4ATQBMAEoATQBKAE4AXgFKAV0BWwFdAUoBWwFeAV0BSAFbAUoBSAFeAVsBXgFPAUoBTwFIAUoBTwFeAUgB", "C": "JwAjAAEAIwAHAAEAAQAlACcAJwAoACMAIwAoAAcAJQAoACcAAQAHAAAAAQAAACUAKAAAAAcAAAAoACUAewBoAGMAaAB7AHUAcAB7AGMAZQBwAGMAdgB7AHAAhgB7AHYAZQBjAFcAYwBoAF8AYwBfAFcAaAB1AFIAaABSAF8AewCGAH8AgQB/AIYAfAB/AIEAVwBfAF4AXgBkAFcAZABdAFcAZABqAF0AXgBfAFgAZABeAFgAUABYAF8AUABfAEwATABfAFIAUABMAEoASgBLAFAASgBMAEsAUABLAFgASwBMAE8ATwBYAEsATABSAE8AWABPAGQAZABPAFIAdQBkAFIAagBkAHIAZAB1AHIAcgB3AGoAdwByAHwAfAByAH8AcgB1AH8AdQCJAH8AewCJAHUAfwCEAHsAiQCLAH8AfwCLAIQAigCJAHsAhACKAHsAiwCJAI8AiQCKAI8AkACEAIsAhACQAIoAkACLAI8AigCSAI8AjwCSAJAAigCQAJIAXgFKAV0BXgFdAUoBSAFeAUoBXgFPAUoBTwFIAUoBTwFeAUgB", "R": "AQAlACcAJQAoACcAJwAFAAEAJwAoAAUAAQAAACUAAAAoACUAAQAFAAAAKAAAAAUARgA1ADsAOwBDAEYANAA7ADUAQwBIAEYAQwBHAEgAQABGAEgAQgBIAEcAQgBAAEgARgBAAD8AQgBHADwAPABHAEMAQABCADwAQwA7ADwAQAA3AD8AQAA8ADcANwA8ADsANwA7ADQANwAuAD8AKgAuADcANwA0ACoALgAqACwAKwAsACoAKgA0ACsANQAsACsAMgArADQAMgA1ACsAMgA0ADUAewBoAGMAcQB7AGMAZQBxAGMAhgB7AHEAZQBjAFcAVwBjAF4AYgBXAF4AYgBqAFcAXgBjAFgAYgBeAFgAUgBjAGgAWABjAFIAUgBoAFwAUgBcAGIAagBiAHIAYgBcAHIAcgB3AGoAXAB1AHIAaAB7AHUAcgB/AHcAcgB1AH8AhgB3AH8AewCGAH8AewCJAHUAdQCJAH8AigCJAHsAfwCKAHsAfwCJAI8AiQCKAI8AkAB/AI8AkACKAH8AigCQAI8AigCQAIwAkACKAIwAYgBPAFIAWABPAGIATABSAE8AUABYAFIAUABSAEwATwBYAEsAUABLAFgASwBMAE8AUABMAEoASgBMAEsASgBLAFAATAFQAVEBUAFeAVEBXgFMAVEBTAFeAVAB" }, "coolie": { "A": "JgAhAAEAJgAkACEAIQAkAAQAIQAEAAEAJAAnAAQAJgAnACQAAQAEAAkABAAnAAkACQAnAAgACQAIAAAAAQAJAAAAAAAnAAMAAwABAAAAJgAjACcAAwAnACMAAwAjACYAJgABAAIAAQADAAIAJQADACYAAgADACUAJgACACUARgBAAEIAQAA6AEIAQgBEAEYARAA6AD0APQBGAEQAPQA6ADkAOQA6AEAAOQA7AD0APQA7AEYAQABFADkARQBAAEYAOQBFAD8AOQA/ADsAPwBFAEEANAA/AEEAQQBFAEMARgBDAEUAQQBDADwAPgBDAEYAPABDAD4APgBGADsANgA/ADQANgA7AD8AOwA4AD4ANgA4ADsAPAA+ADcAPgA4ADcANQA8ADcANAArADYANQA3ADAANwA4ADAAMAArADUALAA2ACsALQA2ACwAKwAtACwAOAA2AC0AKwAwACgAKAAtACsALwAwADgALwAoADAAMwA4AC0ALwA4ADMALwAqACgAKAAqAC0AKgAvADMAKQAzAC0AKgApAC0AMwApADEALgApACoAMwAxADIALgAyADEAMwAyACoAKgAyAC4AZABnAGIAXQBkAGIAaQBiAGcAagBpAGcAbQBpAGoAcABtAGoAcQBpAG0AbQBwAHEAYgBpAHEAcQBwAHwAcQB8AHYAdgB8AIAAhgCAAHwAcQB2AH4AfgB2AIAAhgCCAIAAcQBrAGIAawBxAH4AYgBrAFoAXQBiAFoAawB+AHQAawBgAFoAWQBdAFoAXQBZAFEAWgBbAFkAWwBRAFkAUwBaAGAAWgBUAFsAVABaAFMAVQBRAFsAVQBYAFEAWwBUAFYAVgBSAFsAVABSAFYAVQBbAFcAVwBbAFIAUwBgAFcAYABjAFcAWABVAFwAXABVAFcAWABcAF4AXgBfAFgAXABlAF4AXgBlAF8AZQBcAFcAZQBoAF8AXwBoAG8AZQBvAGgAbwBlAG4AZQBXAG4AVwBjAG4AbgBjAGwAbgBsAHUAbwBuAHkAeQB4AG8AbgB1AIgAbgCIAHkAeQB7AHgAggB4AHsAggB7AIMAewB5AIMAgwCAAIIAgACDAIEAgQB+AIAAgwB+AIEAiQCDAHkAeQCIAIkAgwCEAH4AhACDAIkAhACOAH4AiwCEAIkAiQCIAIsAiwCOAIQAiwCPAI4AjwCLAIgAkACOAI8AkQCQAI8AkQCPAIgAkwCOAJAAiACSAJEAjQB+AI4AkwCNAI4AfgCNAHQAkgCMAJMAiACMAJIAkwCMAI0AcgCMAIgAcgCNAIwAjQByAHQAcgCIAHUAdAByAHUAUgBOAFcATgBQAFcAUABNAFcAUgBLAE4AUABOAEsAUgBMAEsASQBQAEsASQBNAFAASwBMAEoAUgBUAEwASgBMAFQAUwBXAE0AVABTAEoATQBJAFMAUwBIAEoAUwBJAEcASABTAEcArgCaAJkAmQCaALkArgCZALkAmgCuAKoAuQC/AJoArgC5AL8AvwCqAJoArgDBAKoAwQC/AKoArgC/AMEA2gDIAOQA5gDaAOQAyADmAOQAyADaAM8A5gDwANoA8ADmAMgA8ADaAM8AzwDfAMgA3wDwAMgA8ADPAN8ABwHxAPIA8QD0APIABwHyAPQA9QD0APEABwH0APUAGAH1APEA9QAYAQcBBwEYAfEARQFCAUEBQgE9AUEBRQFBAT0BRQE9AUIBTwFLAU0BUQFPAU0BTwFJAUsBSQFGAUsBTgFRAUwBSAFOAUwBbgFtAW8BbwFtAVMBbQFbAVMBawFbAW0BbgFrAW0BawFdAVsBXQFTAVsBaQFrAW4BaAFdAWsBaQFoAWsBaAFfAV0BYgFoAWkBYgFfAWgBZwFpAW4BYgFpAWcBZwFuAWoBagFuAW8BYgFnAV4BXgFnAWoBXwFVAV0BXQFVAVMBYgFXAV8BXwFXAVUBYgFeAVYBYgFWAVcBXgFqAVwBVgFeAVwBagFvAWwBbAFvAVMBXAFqAWwBVwFWAVQBVgFcAVQBVwFUAVUBVQFSAVMBVQFUAVIBWgFsAVMBXAFsAVoBUgFaAVMBVAFcAVoBVAFaAVIBdAF1AXcBdAF3AXYBdwF4AXYBdwF1AXgBdAF2AXEBdQFzAXgBcgF0AXEBdQFwAXMBcgFxAXABcgFwAXUBeQF9AXoBfQF+AXoBeQF6AXsBfwF+AX0BfQF5AXwBfAF5AXsBfwGAAX4BfAF7AYABfwF8AYAB", "B": "JgAkAAEAAQAkAAYAJAAnAAYAJgAnACQAAQAGAAAAAwAnACYAJgABAAMAAAAnAAMAAwABAAAAOwA4AD4APgBGADsAPgBDAEYARgBDAEUAQQBFAEMAPABDAD4AQQBDADwAPAA+ADcAPgA4ADcAPAA3ADAANwA4ADAAMAArADwAPwBFAEEAOQBFAD8AOQA/ADsANAA/AEEANgA7AD8ANgA/ADQANAArADYANgA4ADsAKwAwACgALwAoADAALwAwADgALwA4ADMAMwA4AC0AOAA2AC0AKAAtACsALQA2ACwALAA2ACsAKwAtACwASgBaAFMAUwBIAEoASABTAEkAVwBJAFMASQBXAEsASwBSAEoASgBSAFoAUgBLAFcAUwBaAGAAUwBgAFcAYABjAFcAawBgAFoAVwBjAG4AVwBbAFIAWgBSAFsAWwBRAFoAVQBbAFcAVQBRAFsAXQBaAFEAVQBYAFEAXQBiAFoAXQBnAGIAYgBrAFoAagBiAGcAWABVAGUAZQBVAFcAWABlAF8AZQBXAG4AZQBvAF8AbwBlAG4AYgBqAHEAcABxAGoAcQBrAGIAcQBwAHwAbwBuAHkAeQB4AG8AcQB8AH4AawBxAH4AfgB8AIYAeQCCAHgAbgCIAHkAgwCGAIIAggB5AIMAhgCDAIEAgQB+AIYAgwB+AIEAbgB1AIgAiQCDAHkAgwCJAH4AeQCIAIkAawByAHUAcgCIAHUAfgCNAGsAjQByAGsAiQCOAH4AjQB+AI4AiwCOAIkAiQCIAIsAiwCQAI4AkACLAIgAkwCOAJAAkwCNAI4AkgCQAIgAkwCMAI0AkgCMAJMAcgCNAIwAiACMAJIAcgCMAIgABwHxAPIA8QD1APIABwHyAPUABwH1APEARQFCAUEBQgE9AUEBRQFBAT0BRQE9AUIBaAFbAW8BZwFoAW8BZwFvAWwBbAFvAVsBaAFfAVsBUgFsAVsBWAFoAWcBWAFfAWgBXgFnAWwBWAFnAV4BXgFsAVIBXwFYAVcBWAFeAVcBXwFXAVsBVwFeAVIBVwFSAVsB", "C": "JgAkAAEAAQAkAAYAJAAnAAYAJgAnACQAAQAGAAAAAwAnACYAJgABAAMAAAAnAAMAAwABAAAASgBaAFMASgBTAEkAVwBJAFMASQBXAEsAUgBKAEsASgBSAFoAUgBLAFcAYgBTAFoAWgBSAFsAVwBbAFIAWwBRAFoAVwBRAFsAZABaAFEAZABiAFoAVwBeAFEAXgBXAGUAZQBXAG4AZQBvAF4AbwBlAG4AbwBuAIgAiAB4AG8AdACIAG4AeACIAHcAYgB+AHQAdAB+AIgAcQBiAGQAYgBxAH4AZABqAHEAbQBxAGoAcQBtAHwAcQB8AH4AfgB8AIAAiQB+AIAAiQCAAIIAggB3AIkAdwCIAIkAiQCOAH4AkwCIAH4AkwB+AI4AkgCIAJMAkwCOAJAAkgCQAIgAkACOAIkAiQCIAJAA8QD1AAcBBwH1APEAaAFbAW8BZwFoAW8BZwFfAWgBaAFfAVsBZwFvAWwBbAFvAVsBXwFnAV4BXgFnAWwBXwFeAVQBVAFeAWwBXwFUAVsBVAFsAVIBUgFsAVsBVAFSAVsB", "R": "AwAnACYAJgAnACEAJgAhAAMAIQAnAAAAAAAnAAMAAwAhAAAARQA6AEQARABDAEUAOgBFAD8APwBFAEMARAA6ADsAOgA/ADsAPgBEADsAPgBDAEQANAA/AEMAPABDAD4ANgA/ADQANgA7AD8ANAArADYAOwA4AD4ANgA4ADsAPAA+ADAAMAArADwAPgA4ADAALQA2ACsAOAA2AC0AKAAtACsAKwAwACgALwAwADgALwAoADAALwA4ADMAKAAvADMAMwA4AC0ALgAtACgAMwAtAC4AMwAuACgASgBaAFMASgBTAEsAWgBKAEsAVwBLAFMAWgBLAFcAUwBjAFcAdABTAFoAVwBRAFoAZwBaAFEAVwBfAFEAZwBxAFoAcQB0AFoAcQBnAHwAdABxAH4AcQB8AH4AXwBXAGUAVwBjAGUAZQBvAF8AdACIAGMAZQBjAIgAdAB+AIgAbwBlAHkAZQCIAHkAbwB5AIIAgwB8AIIAgwB+AHwAggB5AIMAfgCDAHkAeQCQAH4AkACIAH4AkAB5AIgAkgCQAIgAkgCIAJAAaAFbAW8BZgFoAW8BaAFSAVsBbwFbAVIBZgFeAWgBaAFeAVIBZgFvAWwBXgFmAWwBbAFvAVIBUgFeAWwBdAFwAXgBdAF4AXABfwF7AX4BfwF+AXsB" }, "boy": { "A": "BAAmACQABAAkAAEAAwAmAAQABAABAAMAAQAkABEAJgADACUAAQARAAAAJAAnABEAJgAnACQAJwAAABEAJgAoACcAJQAoACYAKAApACcAAwACACUAJQACACgAAgApACgAAgAAACkAAQACAAMAAgABAAAAOwBFAD0ARQBDAD0AOwA9ADkAOQA9ADUAOQA6ADsANQA3ADkAOgA5ADcARQBIAEMARABDAEgAQwBEAEAASABFAEcARABIAEcARQBGAEcARgBFAEEAQgBHAEYARABHAEIAPwBBAEUAQgBBAD8APwBFADsAPwA+AEIAPgBEAEIAPgA/ADsAOwBEAD4AOwA8AEQAOwA6ADwAQABEADwANwA8ADoAQAA8ADIAPAA3ADIAMgAxAEAALgAxADIALgAyADcALgAqADEAKgAvADEAKgAuACwALgA3ACwALwAqAC0ALQAqACwANQAvAC0ANQAwADcAMAA1AC0AKwAtACwAMAAtACsALAAwACsAMwAwACwAMAA2ADcAMAAzADYANAAsADcANAAzACwANAA3ADYANAA2ADMAbAB1AGUAbABlAGYAZgBoAGwAbABoAHAAdQBsAHAAZgBjAGgAZQBjAGYAdAB1AHAAeQB1AHQAXABjAGUAdQB5AHgAZQBiAFwAbgBlAHUAbgB1AHgAYABlAG4AYABiAGUAXABiAFsAWwBiAFoAYgBgAF8AYgBfAFoAWgBdAFsAXwBdAFoAZwBbAF0AZABbAGcAawBkAGcAcwBrAGcAdgBrAHMAdgBzAHcAcwBnAHcAdgB3AH0AVwBdAF8AXQBYAGcAWABdAFcAXwBVAFcAVQBYAFcAWQBfAGAAWQBWAF8AVQBfAFYAYABeAFkAXgBWAFkAXgBgAG4AXgBuAGkAWABeAGkAagBYAGkAXgBYAFUAagBtAFgAWABtAGcAcQBtAGoAZwBtAHEAdwBnAHEAcgB3AHEAeAByAG4AgAB3AHIAcgB4AIAAggB3AIAAeAB/AIAAdwCCAH4AfQB3AH4AfgB6AH0AegB5AH0AeAB5AHoAegB/AHgAfwB6AH4AggB7AH4AfwB+AHsAgQB7AIIAfwB7AIEAgQCCAIYAfwCBAHwAfACBAIYAgwB/AHwAgAB/AIMAhQCCAIAAhQCAAIMAhgCCAIUAiQCFAIMAiQCGAIUAfACEAIMAiQCDAIQAhwB8AIYAhwCEAHwAiQCEAIgAhwCIAIQAjQCJAIgAigCIAIcAigCNAIgAjACHAIYAigCHAIwAjgCGAIkAiQCNAI4AhgCOAIwAiwCKAIwAjACOAI8AjACPAIsAjQCQAI4AjgCQAI8AjQCKAJAAkACLAI8AiwCQAIoASgBJAEsASwBJAE4ATgBJAEoASgBLAEwATABLAE4ATgBKAE0ATABNAEoATgBQAEwATQBPAE4AUABOAE8AUgBPAE0AUwBPAFIAUABPAFMAUQBSAE0AUQBNAEwAUgBVAFMAUgBRAFUAUwBVAFAAVQBRAF4AVQBWAFAATABUAFEAUQBUAF4AVABMAFAAXgBUAFYAVgBUAFAArACYAJcAlwCYALcArACXALcAmACsAKgAtwC9AJgArAC3AL0AvQCoAJgArAC/AKgAvwC9AKgArAC9AL8A2ADGAOIA5ADYAOIAxgDkAOIA5ADuANgA7gDkAMYA7gDYAM0AxgDYAM0A7gDNAN0A3QDuAMYAzQDBAMYAwQDdAMYAzQDdAMEA8wDvAPEA8wDxAO8ABAHzAO8A8wARAe8AEQEEAe8AEQEEAfMAOgE2ATkBOgE5ATYBOgEYATYBNgElARgBOgElARgBOgE2ASUBRgFCAUUBRgFEAUIBQwFGAUUBRAFAAUIBQwFFAUEBRAE+AUABPQFDAUEBPgE8AUABPQFBAT8BPgE7ATwBOwE9AT8BOwE/ATwBXQFYAVwBXAFYAVQBXQFaAVgBWgFQAVgBWAFQAVQBVgFaAV0BWgFOAVABVgFOAVoBUAFKAVQBTgFKAVABVgFIAU4BTgFIAUoBVQFWAV0BVgFLAUgBVgFVAUsBSAFHAUoBSwFHAUgBSgFPAVQBRwFPAUoBSwFNAUcBRwFNAU8BSwFVAU0BTwFXAVQBTQFXAU8BVwFcAVQBVQFZAU0BTQFZAVcBWQFcAVcBVQFdAVkBWQFdAVwBYQFfAWABYQFgAV8BZgFsAWgBZgFoAWMBbAFqAWgBZQFmAWMBZQFjAWoBbAFpAWoBaQFlAWoB", "B": "BAAmACQABAAkAAEABAABAAMAAwAmAAQAAQAkAAAAAQAAAAMAJgAnACQAJAAnAAAAJgApACcAAwAAACUAJgADACUAJQAAACkAJQApACYAOwBFAD0ARQBDAD0ARQBIAEMARABDAEgAQwBEAEAAOwA8AEQAQABEADwAOwA9ADkAOwA6ADwAOQA6ADsAOQA9ADUAOgA5ADcANwA8ADoANQA3ADkAQAA8ADIAPAA3ADIANQAwADcAMAA1AC0ALgAyADcAMgAxAEAALgAxADIANQAvAC0ALgAqADEAKgAvADEALwAqAC0AKgAuACwALQAqACwAZgB1AGUAZQBcAGYAZgBcAGgAZgBoAHAAdQBmAHAAdAB1AHAAeQB1AHQAbgBlAHUAdQB5AHgAbgB1AHgAeAByAG4AXgBlAG4AcgB4AIAAeQB/AHgAeAB/AIAAgAB3AHIAcgB3AHEAZQBeAFYAhQB3AIAAhQCAAH8AdwBnAHEAZwBqAHEAagBdAF4AXQBqAGcAXQBRAF4AUQBWAF4AhgB3AIUAUgBRAF0AUQBSAE0AUgBdAFMAUQBNAEwATABWAFEAUgBOAE0AUwBOAFIATABNAEoATgBKAE0ATABKAE4AUABOAFMATgBQAEwAVgBMAFAAUwBdAFAAXQBWAFAAXQBfAFYAVgBfAGUAYgBlAF8AXwBdAGIAZQBiAFwAXABiAFsAYgBdAFsAZwBbAF0AZABbAGcAdgBkAGcAcwB2AGcAcwBnAHcAdgBzAHcAdgB3AH0AfQB3AH4AfgB5AH0AfwB5AH4AfAB+AHcAfwB+AHwAfAB3AIYAfACEAH8AhwB8AIYAhwCEAHwAigCEAIcAjwCHAIYAigCHAI8AigCQAIQAkACKAI8AiQB/AIQAkACJAIQAiQCQAI8AjwCGAIkAiQCFAH8AiQCGAIUAXQFQAVcBSgFXAVABTQFdAVcBTgFKAVABSwFdAU0BRwFXAUoBRwFNAVcBTgFHAUoBSwFNAUcBVgFOAVABXQFWAVABVgFHAU4BSwFWAV0BVgFLAUcBZQFjAWoB", "C": "BAAmACQABAAkACYAJgAnACQAJAAnAAAAJAAAACYAJgApACcAJgAAACkAZgB1AGUAZQBcAGYAdQBmAG8AeQB1AG8AdQB5AHoAZQBbAFwAegB/AHUAbgBlAHUAdQBxAG4AXgBlAG4AcQB1AIAAdQB/AIAAgAB3AHEAZQBdAFsAZQBeAFYAXQBlAFYAagBdAF4AZwBqAHEAdwBnAHEAXQBqAGcAZwBbAF0AZABbAGcAdgBkAGcAdgBnAHcAdgB3AH0AXQBRAF4AUQBWAF4AfQB3AH4AfgB6AH0AfwB6AH4AhAB+AHcAfwB+AIQATABWAFEAUQBNAEwAVgBMAFAAXQBWAFAATABNAE4ATgBQAEwAUQBSAE0AUgBOAE0AUgBRAF0AUABOAFIAUgBdAFAAhgB3AIAAhgCAAH8AhAB3AIYAiQCGAH8AiQB/AIQAjwCGAIkAjwCEAIYAkACJAIQAiQCQAI8AigCQAIQAkACKAI8AigCEAI8AVgFKAVgBVgFHAUoBSgFXAVgBVwFWAVgBRwFXAUoBSwFWAVcBVgFLAUcBSwFXAUcB", "R": "BAAmACQABAAAACYAJAAAAAQAJgAAACcAJAAnAAAAJgAnACQAOwBFAD0ARQBDAD0APwBFADsAPwA7AEUARQBIAEMARABDAEgASABFAEQAOwBEAEUAQwBEAEAAOwA9ADcAOwA8AEQAQABEADwANwA8ADsAQAA8ADIAPAA3ADIAMgAxAEAALgAxADIALgAyADcALgAqADEAKgA1ADEANwA9ADUAKgAuACwALgA3ACwALQAqACwANQAqAC0ANgAsADcANQAwADcAMAA2ADcAMAA1AC0ANgAwACwAMAAtACwAaAB4AGUAeABoAHAAZQBjAGgAeQB4AHAAWwBjAGUAbgBlAHgAeABxAG4AXgBlAG4AeQB/AHgAZQBiAFsAZQBeAGIAfwB5AH4AfgB5AH0AhgB4AH8AfwB+AIQAhgB/AIQAfQB3AH4AhAB+AHcAhgB3AHgAeAB3AHEAhAB3AIYAdgB3AH0AdwBnAHEAdgBnAHcAXgBxAGcAdgBkAGcAZABbAGcAjwCEAIYAkACGAIQAhgCQAI8AkACEAI8AZwBbAFoAWgBeAGcAWwBiAFoAXgBRAGIAWgBRAF4AWgBiAE4AYgBRAE4AUQBaAE4AUQBOAEwAUQBMAE4AVgFQAVcBSAFXAVABVgFIAVABSAFVAVcBVQFWAVcBVgFVAUgB" }, "qipao": { "A": "HgACACUAHgABAAIAJQACACQAAgABACQAHgAlACIAHgAVAAEAHgAiABUAAQAhACQAJQAkACMAJAAhACMAJQAjACIAAQAAACEAIwAhAAAAAQAVAAYAFQAiAAYAAQAGAAAAIgAjACYAIgAmAAYAIwAAACYABgAEAAAABAAmAAAABgAmAAQATwBRAFkATwA5AFEAOQBPAE0ATwBQAE0AUAA2AE0AMQA5AE0ANgAxAE0AUABYADYAVwBYAFAAWQBgAFcAVwBgAHMAVwBzAFgAcQBgAFkAcwBgAHEAUQBxAFkANwAxADYAWABIADYANwA2AEgASABYAFIAcwBdAFgAWABdAFIAXQBzAG4ASwBIAFIASABLAEMASABDADcAUgBVAEsAQwBLAEUASwBVAEUAXABVAFIAUgBdAFwAYwBVAFwAQwBFAEEAQQA3AEMAPgBFAFUAYwA+AFUARQA+ADMARQAzAEEAYwBUAD4AVABGAD4APgBGADMAYwBqAFQAMwBGADIAcgBqAGMANQAzADIAcgBsAGoAUwA1ADIAbABhAFMANQBTAGEAcgBhAGwAMwA1ADoAOgBBADMANQBhAD0ARABBADoAPQBJADUAYQBJAD0ANQBJADoAYQByAGQAOgA/AEQAPwA6AEkARABCAEEARAA/AEIAZABeAGEAYQBeAEkAbwBkAHIAbwBeAGQASgA/AEkAQgA/AEoAXgBaAEkASQBaAEoAZQBaAF4AZQBeAG8AUQBKAFoAYgBlAG8ASgBRADwAPABCAEoAOQA8AFEAcQBRAFoAZQBxAFoAOAA8ADkAQgA8ADgAYgBtAGUAZQBtAHEAYgBvAGcAYgBnAG0AaQBnAG8AaQBvAHIAaQByAGMAYwBcAGkAaQBcAF8AXwBnAGkAXQBfAFwAXQBuAF8AbgB0AF8AdABnAF8AcwB0AG4AdABwAGcAZwBwAG0AcwB3AHQAcwBxAHcAcAB0AHUAcAB1AG0AfwB1AHQAfABtAHUAfwB8AHUAfAB4AG0AcQBtAHgAfAB6AHgAegCBAHgAcQB4AIEAfQB/AHQAfwB9AIEAfQBxAIEAfQB0AHcAcQB9AHcAOwBCADgAQgA7AEEANwBBADsAOAA0ADsANAA3ADsALQA3ADQAMQA3AC0ANAA4AC8ALAAxAC0AMQAsADkAOQAsADgALAAvADgAJwAsAC0ALAAnAC8ALQA0ADAAJwAtADAAMAA0AC8ALwAnACkALwApADAAMAArACcAMAApACsAnACIAIcAhwCIAJIApwCHAJIAnACHAKcArQCSAKcAnACnAK0AkgCtAIgAiACcAJgArQCYAIgAnACvAJgArwCtAJgAnACtAK8AuwC2ANIA1AC7ANIAtgDUANIAyAC7ANQAuwDIALYA1ADeAMgA3gDUALYA3gDIAL0AtgDIAL0A3gC9AM0AzQDeALYAvQCxALYAvQDNALEAwADNALYAzQDAALEAsQDAALYA4gDgAN8A4gDfAOAA3wDjAOIA4wDfAOIA4wAFAd8ABQHjAN8AAgHjAN8A8ADfAOMA8AACAd8AAgHwAOMALgEgAQ8BLgEPASABLwEMAS4BLwEuAQwBTAFEAUoBSgFEAUABTAFIAUQBRwFMAUoBSAE8AUQBRAE8AUABSQFIAUwBSQFMAUcBQwFKAUABRwFKAUMBPAE1AUABSAE4ATwBOAE1ATwBSQFCAUgBQgE4AUgBPQFJAUcBPQFCAUkBNQE7AUABOwFDAUABNwFHAUMBNwFDATsBPQFHATcBMwE7ATUBOAEzATUBMwE3ATsBQgE2ATgBNgEzATgBPQE2AUIBNgE3ATMBNgE9ATcBVQFSAVgBVQFPAVIBXQFVAVgBXQFYAVwBXgFdAVwBXwFdAV4BXwFaAV0BXgFaAV8BWgFVAV0BXgFZAVoBWwFZAV4BWQFWAVoBWgFWAVUBWQFUAVYBVgFTAVUBUwFNAVUBVgFNAVMBVQFNAU8BVAFOAVYBVgFOAU0BTgFPAU0BVAFRAU4BTgFRAU8BYwFlAWYBZQFkAWYBYwFmAWEBYgFlAWMBZQFiAWQBYwFhAWIBZAFgAWYBYAFhAWYBYgFgAWQBYgFhAWABbAFpAWsBaQFoAWsBbAFrAW4BawFoAW4BbAFuAW0BaAFnAW4BaQFnAWgBbAFtAWoBaQFqAWcBaQFsAWoBcQF4AXUBbwFxAXUBeAFzAXUBcAFxAW8BcAFvAXMBeAF0AXMBdAFwAXMB", "B": "HgACACUAJQACACQAHgAAAAIAAgAAACQAJQAkACMAAAAjACQAJQAjACYAIwAAACYAHgAlACYABgAmAAAAHgAmAAYAAAAeAAYATwBRAHEATwA5AFEAOQBPAE0ATwBQAE0AUAA2AE0ANgA5AE0AUABYADYAVwBYAFAAcQBzAFcAVwBzAFgAcQBRAFoASgBRADkAUQBKAFoAOQBCAEoASQBaAEoAQgA/AEoASgA/AEkAQQA/AEIAPwBBAEkAQgA5ADgAOwBCADgAQgA7AEEAOQAqADgANgAqADkAKgApADgAOwA4ACkAKgAnACkAMAA7ACkAJwAqAC0AJwAtADAAKgA2AC0ALQA7ADAALQA3ADsANgA3AC0ANwBBADsANwA2AEgAWABIADYANwBFAEEASABFADcASABYAFIARQBIAFIAWABdAFIARQAzAEEAMwA9AEEAPQBJAEEARQA+ADMAYQBJAD0APgBFAFUAUgBVAEUAYwA+AFUAXABVAFIAYwBVAFwAUgBdAFwAYQBeAEkAXgBaAEkAbwBeAGEAZQBaAF4AZQBeAG8AbwBhAHIAZQBxAFoAaQBvAHIAaQByAGMAYwBcAGkAaQBnAG8AZwBlAG8AaQBcAF8AXwBnAGkAXQBfAFwAZwBtAGUAZQBtAHEAXQBzAF8AcwBdAFgAdABnAF8AcwB0AF8AZwBwAG0AdABwAGcAcQBtAHoAfAB6AG0AcQB6AIEAfABtAHUAcAB1AG0AcAB0AHUAfwB8AHUAfwB1AHQAfQBxAIEAfwB9AIEAcwBxAH0AfQB/AHQAcwB9AHQA4wDgAN8A4wDfAOAA8ADjAN8A8ADfAOMASAE8AUoBSAE4ATwBTAFIAUoBSAE2ATgBNgFIAUwBNgEzATgBOAEzATwBNgE3ATMBMwE7ATwBOwFKATwBMwE3ATsBRwFMAUoBNgFMAUcBRwFKATsBNgFHATcBNwFHATsBVQFSAVgBVQFPAVIBUQFPAVUBVAFRAVUBWgFVAVgBWgFUAVUBWgFYAVwBWQFUAVoBXAFZAVoBeAFzAXUB", "C": "HgACACUAJQACACMAHgAAAAIAAAAjAAIAJQAjACYAIwAAACYAHgAlACYABgAmAAAAHgAmAAYAAAAeAAYAOQBRAE0AUQBQAE0AUAA2AE0ANgA5AE0ASgBRADkAUQBKAFoAcQBRAFoASQBaAEoAXgBaAEkAOABJAEoAOQA4AEoAQQBJADgANgBBADgAbQBaAF4AbQBxAFoAbQBeAGIAQQA2AEMAdABtAGIAdABiAF0AfABtAHQAfAB+AG0AcQBtAH4AfQB8AHQAcQB+AIEAfQBxAIEAcwBxAH0AcwB9AHQAcwB0AF0AcQBzAFAAcwBdAEgAUABzAEgASABdAFYAQwBIAFYAUABIADYASABDADYANgAqADkAKgA2AC0AOQAqADgALQA2ADgAKgAtACkAKgApADgALQA4ADAAMAA4ACkASAE8AUoBOwFKATwBTAFIAUoBRwFKATsBRwFMAUoBNgFHATsBNgFMAUcBNgE7ATwBNgFIAUwBSAE2ATwBWgFYAVwBXAFZAVoBWgFVAVgBWQFUAVoBWgFUAVUBVAFPAVUB", "R": "HgAAACQAJAAAACYAHgAkACYABgAmAAAAHgAmAAYAAAAeAAYAOQBRAHEASgBRADkAcQBRAEoAOQA/AEoASgA/AEkAPwBBAEkAYQBKAEkAOwA/ADkAPwA7AEEAOQApADsANwA7ACkANwBBADsAOQAnACkAJwA3ACkANgAnADkAJwA2ADcAUAA2ADkANwA2AEgAUABIADYANwBFAEEASABFADcAUABzAEgAUABxAHMARQBIAFIASABVAFIAUgBVAEUAcwBVAEgARQA+AEEAPgBFAFUAcwBxAIEAgQBxAH4AgQB8AHMAcQBtAH4AfAB+AG0AbQBzAHwAbQBxAEoAVQBzAGcAcwBtAGcAbQBKAGEAYwBVAGcAYwA+AFUAZwBtAHIAZwByAGMAbQBhAHIAYwBGAD4AYwBqAEYAcgBqAGMAPgBGADIAcgBsAGoAcgBhAGwAbABhAFMAUwA1ADIANQA+ADIANQBTAGEAPgA1AEEAYQBJADUANQBJAEEAOAE1AUoBPQFKATUBOAE9ATUBPQFMAUoBTAE4AUoBPQE4AUwBVAFPAVUBWAFUAVUBYwFlAWYBZQFgAWYBYwFmAWEBYAFhAWYBYgFlAWMBYgFgAWUBYwFhAWIBYgFhAWABbAFpAW4BaQFnAW4BbAFuAW0BaQFtAWcBaQFsAW0B" }, "girl": { "A": "JgAAAAIAJgAgAAAAIAAKAAAAJgAkACAAJAAKACAAJgAjACQAJgACACMAJAAFAAoAAAAKAAUAJAAjACUAJQAFACQAAgADACMAAwAlACMAAgAAAAEAAQADAAIAAAAFAAEAAwABACUAAQAFACUAPQBTAEIAUwBSAEIAUABCAFIAPAA9AEIAQgBQADwAUgBWAFAAWwBWAFIAUABWAF8AVgBbAG8AbwBfAFYAYQBbAGAAbwBbAGEAPABQAEoAUABfAEoASwBKAF8ASwBHAEoAXABLAF8ASgBHAEkASgBJADwARwBDAEkAYwBcAF8AYwBfAG8AXABjAGgAYwBtAGgAbwBtAGMAdABoAG0AbgB0AG0AdABuAGcAbwByAG0AcgBuAG0AbgBlAGcAXgBnAGUAbgBpAGUAcQBuAHIAcQBpAG4AZQBpAGwAbABpAHEAWQBeAGUAZQBsAFkAcgB1AHEAdgByAG8AcgB2AHUAdgBvAHMAcwBvAGEAYQBZAGwAcwBhAGwAYQBTAFkAcwBsAHgAcQB4AGwAdgBzAHoAUwBEAFkAWQBVAF4ARABVAFkAVwBeAFUAVwBVAFEATABRAFUARABMAFUATABEAEMAUwA9AEQARABGAEMAQwBGAEAAQwBAAEkARgBEAEEARgBBAEAAQAA8AEkARAA7AEEAOwBEAD0AQQA+AEAAPgA8AEAAPwBBADsAPgBBAD8APAA+ADkAOQA+AD8APAA5ADgAPQA8ADgAOQA/ADYAPwA7ADcANwA2AD8ANAA3ADsAOwA9ADQANwA0ACsANwArADYAPQAyADQAMgArADQAKwAyACkANQAyAD0AKQAyADUANQA9ADgAKQA1ADAAOAAwADUAOQAwADgANgAwADkAKQAwACoANgAqADAALAA2ACsALgAqADYANgAsADEALAAuADEAMQAuADYAewB5AHUAdQB5AHEAeQB4AHEAewB1AH0AewB9AH8AewCCAHkAewB/AIIAhACCAH8AfQCGAH8AhACHAIIAhwB5AIIAeQCHAHgAdQB+AH0AhgB9AH4AdgB+AHUAfgB2AHoAfgCFAIYAhQB+AHoAhgCFAIgAhwCIAIAAiACFAIAAhwCAAHgAgQCFAHoAgQCAAIUAgACBAHwAgAB8AHgAdwCBAHoAfACBAHcAdwB4AHwAegBzAHcAdwBzAHgAowCPAI4AjgCPAK4AowCOAK4AjwCjAJ8ArgC0AI8AowCuALQAtACfAI8AowC2AJ8AtgC0AJ8AowC0ALYAzwC9ANkA2wDPANkAvQDbANkA2wDlAM8A5QDbAL0A5QDPAMQAvQDPAMQA5QDEANQA1ADlAL0AxAC4AL0AuADUAL0AxADUALgA6gDrAOkA6wDqAOkACgHrAOkACgH9AOsA/QDpAOsA/QAKAekA5wDpAOYA6QDnAOYANwEsARcBNwEXASwBVAFMAVIBUgFMAUgBVAFQAUwBTwFUAVIBUAFEAUwBTAFEAUgBUQFQAVQBUQFUAU8BSwFSAUgBTwFSAUsBRAE9AUgBUAFAAUQBQAE9AUQBUQFKAVABSgFAAVABRQFRAU8BRQFKAVEBPQFDAUgBQwFLAUgBPwFPAUsBPwFLAUMBRQFPAT8BOwFDAT0BQAE7AT0BOwE/AUMBSgE+AUABPgE7AUABRQE+AUoBPgE/ATsBPgFFAT8BWQFbAVoBWwFXAVoBWQFaAVcBWQFXAVsBWQFbAVYBVgFbAVkBYgFeAVwBYgFcAV4BXAFeAWEBXgFcAWEBYQFeAWABXgFhAWABZwFmAWUBZgFjAWUBZwFlAWkBZQFjAWkBZwFpAWgBZgFkAWMBZgFnAWQBZAFoAWMBZwFoAWQBbQFrAW4BawFqAW4BcAFuAWoBbQFuAXABawFsAWoBbQFsAWsBbQFvAWwBbwFwAWwBbQFwAW8BiAGNAYMBiwGNAYgBiwGOAY0BhgGLAYgBgwGGAYgBjgGUAY0BgQGGAYMBlAGRAY0BfQGBAYMBlAGXAZEBfwF9AYMBlwGZAZEBfQF/AXQBmQGSAZEBdAF/AXoBmQGYAZIBcQF0AXoBkgGYAZABcQF6AXkBmAGWAZABcgFxAXkBdwFyAXkBdwF5AX4BfAF3AX4BlgGJAZABfAF+AYABlgGPAYkBjwGKAYkBigGFAYkBhAGAAX4BgAGEAYUBhAF+AYkBhQGEAYkBnAGjAaABmgGcAaABowGeAaABmwGcAZoBmwGaAZ4BowGfAZ4BnwGbAZ4B", "B": "JgAAAAMAJgADACMAAwAAAAEAJgAgAAAAAwAlACMAAwABACUAJgAjACQAJgAkACAAJAAjACUAIAAKAAAAJAAKACAAAAAFAAEAAQAFACUAAAAKAAUAJQAFACQAJAAFAAoAPQBTAEIAUwBSAEIASgBCAFIAPAA9AEIAQgBKADwAbwBKAFIAUwA9AEQAUwBEAFkAYQBTAFkARABVAFkAWQBVAF4ATABeAFUARABMAFUAWQBeAGUATABEAEMAYQBZAGwAZQBsAFkAXgB0AGUAcwBhAGwAcwBvAGEAZQBpAGwAbgBlAHQAbgBpAGUAbgB0AGgAbABpAHUAdQBpAG4AcwBsAHgAdQB4AGwAcgBuAGgAdQBuAHIAbwByAGgAcgBvAHMAbwBoAF8AXABfAGgAXABLAF8AbwBfAEoASwBKAF8ASwBHAEoASgBHAEkARwBDAEkAQwBEAEkASgBJADwARAA/AEkAPwA8AEkARAA7AD8APAA/ADkAOwBEAD0AOQA/ADYAOwA2AD8AOQAwADwAPAAwAD0ANgAwADkAOwA9ADQAOwArADYAOwA0ACsAKwAuADYALgAqADYANgAqADAAKwA0ACkAKQA0AD0AKQA9ADAAKQAwACoAewB4AHUAewCCAHgAhwB4AIIAdQB+AHsAhgB7AH4AcgB+AHUAfgCFAIYAfgByAHoAhQB+AHoAcgBzAHoAhwCFAHwAegB8AIUAhwB8AHgAegBzAHwAfABzAHgAUAFEAVIBUAFAAUQBVAFQAVIBUAE+AUABPgFQAVQBPgE7AUABQAE7AUQBPgE/ATsBOwFDAUQBQwFSAUQBOwE/AUMBTwFUAVIBPgFUAU8BTwFSAUMBPgFPAT8BPwFPAUMBiAGNAYMBiwGNAYgBiwGXAY0BhgGLAYgBgwGGAYgBlwGRAY0BfQGGAYMBlwGWAZEBfQGDAXQBkQGWAZABdAGDAXkBlgGJAZABcQF0AXkBdwFxAXkBdwF5AX4BlgGKAYkBgAF3AX4BigGEAYkBgAGEAYoBhAF+AYkBhAGAAX4BowGeAaAB", "C": "JgAAAAMAJgAkAAAAJgADACQAAAAlAAMAJAADACUAAAAkACUAWQBWAD0APQBVAFkAWQBVAF4ATABeAFUAPQBMAFUAWQBeAGUAXgBuAGUAcwBZAGUATAA9AEUAdQBlAG4AcwBlAHgAdQB4AGUAdQBuAHIAewB4AHUAcgBuAG0AewCCAHgAdQB+AHsAcgB+AHUAhQB7AH4AbwByAG0AcgBvAHMAggB8AHgAggCFAHwAfABzAHgAbwBtAF8AgQB8AIUAgQBzAHwAhQB+AIEAcgBzAIEAfgByAIEAXABfAG0AbwBfAFYAXABLAF8ASwBKAF8AVgBfAEoASgBLAEUAPABWAEoASgBFADwAPQBWADwANgA8AEUARQA9ADYAPAAwAD0ANgAwADwAKQA9ADAANgAqADAAKQAwACoAKwAqADYAKQA0AD0AKwA0ACkAPQA0ADYANAArADYAOwFDAUQBOwFFAUMBRQFPAUMBTwFEAUMBQAFFATsBQAE7AUQBRQFUAU8BRQFAAVQBTwFUAUQBVAFAAVABUAFAAUQBVAFQAUQB", "R": "JgAAAAMAAAAlAAMAAwAlACYAAAAkACUAJAAmACUAJgAkAAAAcwBlAHUAdQBlAHQAXgB0AGUAWQBeAGUAZQBzAFkAWQBVAF4ATABeAFUARABMAFUARABVAFkATABEAEMAWQA9AEQAWQBWAD0ANABEAD0ARAA/AEMARAA0AD8AVgBLAEMAPwA8AEMAVgBDADwAPQBWADwAPAA0AD0ASwBWAGMAXABLAGMAagBjAFYAagBcAGMAdABcAGoAVgBzAGoAdQB0AGoAKQA0ADwAKwA0ACkAKQA8ADAAKQAwACoANgAwADwANgAqADAAKwAqADYANgA0ACsAPAA/ADYAPwA0ADYAagBzAIEAdQBqAIEAhQB1AIEAgQBzAHwAgQB8AIUAhQB7AHUAggCFAHwAewB4AHUAewCCAHgAdQB4AHMAggB8AHgAfABzAHgAQAE9AVIBVAFAAVIBQAFFAT0BRQFAAVQBRQFSAT0BTwFUAVIBRQFUAU8BRQFPAVIBZwFpAWMBZQFjAWkBZwFjAWUBZwFlAWkBbQFqAXABbQFsAWoBbQFwAWwBlgGJAZABkQGWAZABlgGKAYkBlwGWAZEBgAGJAYoBiwGXAZEBiQGAAX4BiwGRAYMBgAFyAX4BfQGLAYMBcgFxAX4BfQGDAXoBcQF6AX4BcQF9AXoB" }, "mother": { "A": "JwAhAAEAKAAhACcAIQAoAA4AIQAOAAEAKAAnACQAKAAmAA4AKAAkACYAJgAIAA4AAQAOAAgACAAmAAAAAQAIAAAAJAAAACYAJwABAAIAJwACACQAAQAAAAQAAQAEAAIABAAAACQAAgAEACQAMwA9AD8APQBEAD8APwBEAEMAPwBDAEEAQQBDADsAQQA7ADUARgBDAEQAQgBGAEQARAA9AEIARQBGAEIAQwBGAD4APgBGAEUAQgA6AEUARQA6AD4APQA6AEIAPgA8AEMAPgA6ADwAPAA6AD0AQwA8ADsAOQA8AD0AOwA8ADkAOQA9ADcANwA9ADMAOAA5ADcANwAzADgAOwA5ADQANAA5ADgAMQA7ADQAOwAxADUAMQA0AC4ANAA4AC4AMQAsADUAMQAuACwALAAwADUAMwAwACwAOAAzACsAMwAsACsALAAuACkALAApACsANgApAC4ANgAuADgAOAArAC8AKwApAC8AOAAvADYANgAqACkAKgAvACkAKgA2ADIANgAvADIALQAvACoALQAyAC8AUABcAE8AVQBcAFAAVQBUAFwAVQBQAFcAVABVAFoAVwBaAFUAUQBXAFAAUABPAFEAVwBlAFoAVwBRAE0AZQBXAE0ATQBRAEsAUQBPAEsATQBLAEgATwBMAEsATABPAE4ASgBMAE4ATgBPAFIATgBSAEoATwBcAFIASQBIAEoASgBSAEkATQBIAFYAVgBIAEkAUgBWAEkAZQBNAFYAXABZAFIAWQBcAFQAUgBiAFYAVgBiAGUAWQBUAFgAWQBYAGcAUgBZAGcAWABkAGcAaQBnAGQAZQBiAGYAUgBtAGIAUgBnAG0AbQB0AGIAZwBpAG4AcQBuAGkAcQB1AG4AdQBnAG4AeAB1AHEAdQB3AGcAeAB3AHUAdwBtAGcAgAB3AHgAeACGAIAAgQBtAHcAdABtAIEAfgB3AIAAfgCBAHcAhgCFAIAAfQB+AIAAhQCGAHwAhwB+AH0AhwCBAH4AgACEAH0AhQCEAIAAfQCIAIcAfQCEAIgAewCFAHwAewB/AIUAeQB7AHwAfwB7AHkAfwCCAIUAhACFAIIAggB/AHkAegB5AHwAegB8AHMAeQB6AHAAcACCAHkAbwB6AHMAbwBwAHoAbABvAHMAawBvAGwAcABvAGsAawBsAF8AXwBhAGsAawBhAHAAXQBhAF8AVABdAF8AVABeAF0AXQBeAGEAXgBUAFoAYQBeAFoAWgBlAGEAcABhAGUAZQBmAHAAcABmAHIAcAByAIIAdgCCAHIAdAB2AHIAgQB2AHQAggB2AIMAdgCBAIMAggCDAIoAggCKAIQAiACEAIoAkQCKAIMAgQCRAIMAjgCIAIoAkQCOAIoAjgCNAIgAiACNAIkAiACJAIcAjwCJAI0AhwCJAIwAjACJAI8AjACBAIcAjwCRAJAAkACMAI8AgQCQAJEAjACQAIsAgQCLAJAAjACLAIEArACYAJcAlwCYALcArACXALcAmACsAKgAtwC9AJgArAC3AL0AvQCoAJgArAC/AKgAvwC9AKgArAC9AL8A2ADGAOIA5ADYAOIAxgDkAOIAxgDYAM0A5ADuANgA7gDkAMYA7gDYAM0AzQDdAMYA3QDuAMYA7gDNAN0A8wDvAPAA8wDwAO8ABAHzAO8A8wASAe8AEgEEAe8AEgEEAfMANgElARgBOgElARgBOgE2ASUBOgEYATYBUAFEAVIBQwFSAUQBVAFQAVIBTwFSAUMBTwFUAVIBUQFQAVQBUQFUAU8BUAFAAUQBUQFKAVABSgFAAVABRQFRAU8BRQFKAVEBPwFPAUMBRQFPAT8BOwFDAUQBQAE7AUQBOwE/AUMBSgE+AUABPgE7AUABRQE+AUoBPgE/ATsBPgFFAT8BWAFZAVoBWAFaAVkBXwFmAWMBZgFhAWMBYQFfAWMBZgFeAWEBXgFfAWEBaQFoAWsBbQFpAWsBbQFnAWkBZwFoAWkBcAFtAWsBcAFnAW0BcAFrAXEBZwFqAWgBcAFqAWcBagFsAWgBcAFvAWoBagFvAWwBbwFwAXEBbAFuAWgBbAFvAW4BaAFuAWsBbwFxAW4BbgFxAWsBeQF1AXoBdQFzAXoBeAF5AXoBcwF4AXoBeQF0AXUBdAFzAXUBeQF4AXQBdAF4AXMBfAF9AXsBfAGBAX0BfwF8AXsBfAGCAYEBfAF/AYIBgQGCAYABggF/AYABfQGBAYABfwF7AYABewF9AYAB", "B": "JwAoAAEAKAAmAAEAJwABAAIAKAAnACQAJwACACQAKAAkACYAAQAAAAIAAgAAACQAAQAmAAAAJAAAACYAMwA9AD8APQBEAD8APwBEAEMARAA9AEIAQgBGAEQARgBDAEQAPQA6AEIAQwBGAD4APAA6AD0APgA8AEMAPwBDADUAOQA8AD0AOQA9ADMAQwA8ADsAOwA8ADkANQBDADsAOwA5ADQAOwAuADUALgA7ADQANAA5ADgAOAA5ADMANAA4AC4ANgAuADgAOAAzACsANgApAC4ALgAsADUALAAuACkALAApACsAMwAsACsALAAwADUAMwAwACwAeAB3AHEAgAB3AHgAeACGAIAAcQB3AGcAcQBnAFgAgQBnAHcAgQB3AIAAUgBYAGcAhgCFAIAAhQCGAHwAfQCBAIAAhQCEAIAAgACEAH0AggCFAHwAhACFAIIAfQCEAIkAiQCBAH0AggCKAIQAiQCEAIoAggB8AHAAcAB8AGwAjQCJAIoAjwCJAI0AkQCNAIoAjACJAI8AjACBAIkAiwCMAI8AjwCRAIsAjACLAIEAgQCLAJEAkQCKAIMAgQCRAIMAggCDAIoAgQCDAGYAgwCCAGYAcABmAIIAZQBmAHAAbABaAHAAcABaAGUAXwBaAGwAXQBaAF8AVABdAF8AXQBUAFoAZQBWAGYAZwCBAFYAVwBlAFoAVABXAFoAUgBnAFYAUgBUAFgAVwBUAFwAUgBcAFQAXABPAFcATwBcAFIAZQBXAE0AZQBNAFYATQBXAE8AUgBWAEgATQBIAFYATQBLAEgATQBPAEsASgBSAEgATwBKAEsATgBSAEoATgBPAFIASgBPAE4AUAFEAVQBQwFUAUQBUAE+AUQBPgFDAUQBPgFQAVQBTwFUAUMBPgFUAU8BPgFPAUMBbAFuAWgBbAFxAW4BaAFuAWsBbgFxAWsBZwFsAWgBZwFoAWsBbAFwAXEBcAFsAWcBcAFrAXEBbQFnAWsBcAFnAW0BcAFtAWsBdAFzAXoBcwF0AXoBfAF/AYEBgQF/AYABfwF8AYABfAGBAYAB", "C": "KAAmAAEAAQAmAAAAKAAkACYAJAAAACYAKAABAAIAKAACACQAAQAAAAIAAgAAACQAZwCBAFYAdQCBAGcAYwB1AGcAeACBAHUAWABjAGcAUgBYAGcAUgBnAFYAUgBUAFgAgACBAHgAUgBWAEgASgBSAEgATQBIAFYATQBLAEgATwBKAEsATwBSAEoATQBPAEsATwBcAFIAUgBcAFQAXABPAE0ATQBUAFwAZQBNAFYAVABNAFoATQBlAFoAXQBUAFoAZQBWAGYAZQBmAFoAWgBrAF0AWgB6AGsAggB6AFoAWgBmAIIAegCCAHwAgwCCAGYAgQCDAGYAggCFAHwAhQCGAHwAhgCFAIAAhQCCAIAAkQCCAIMAgQCRAIMAkQCNAIIAgQCLAJEAjwCRAIsAiQCBAIAAgACCAIkAiQCLAIEAjQCJAIIAiwCJAI8AjwCJAI0AUAFEAVQBUAE+AUQBPgFQAVQBQwFUAUQBPgFUAUMBPgFDAUQBbAFxAWgBbAFwAXEBZwFsAWgBcAFsAWcBZwFoAWsBcAFrAXEBcAFnAWsB", "R": "KAAmAAEAKAAkACYAKAABACQAAQAmAAAAJAAAACYAAQAAACQARQBGAEQARgBDAEQAPgBGAEUAQwBGAD4ARQA6AD4ARAA9AEUAPQA6AEUAPQBEAEMAPgA6ADwAPAA6AD0APgA8AEMAPQBDADUAMwA8AD0AQwA8ADsANQBDADsAOwA8ADMALAAzADUAOwAuADUALgAsADUAOwAzADgALgA7ADgAMwAsACsAOAAzACsALAAuACkALAApACsANgAuADgANgApAC4AOAAvADYAKQA2AC8AOAArAC8AKwApAC8AgQB3AIYAhgB3AHgAeAB3AGcAgQBnAHcAeABnAFQAggCBAIYAggCGAHwAUgBUAGcAUgBnAFYAZwCBAFYAUgBOAFQAggB8AHAAbABwAHwAVABaAGwAbABaAHAAWgBUAE4AcABaAFYAVgBmAHAAcABmAIIAgQCCAGYAVgBaAE0ATQBaAE4AUgBWAEgATQBIAFYATgBSAEgATQBLAEgATgBIAEsATQBOAEsAjACBAIIAjACLAIEAjQCMAIIAgQCLAJEAiwCMAJEAkQCMAI0AkQCCAIEAkQCNAIIAQAE9AVQBRQFUAT0BRQFAAVQBQAFFAT0BbAFwAWgBcAFsAWcBZwFsAWgBaAFwAWsBcAFnAWsBZwFoAWsB" }, "nurse": { "A": "AQADACcAJwADACEAAQACAAMAAwAEACEABAADAAIAAAACAAEAAgAAAAQAJwAiAAEAAQAiAAAAJwAhACYAIQAEACYAJwAmACIABAAAACYAJgAjACIAAAAjACYAIgAjAAgACAAjAAAAAAAiAAgAVwBUAE8AVAA/AE8APgBPAD8AWwBUAFcAVwBcAFsAXABgAFsAWwBOAFQAPwBUAE4AXgBbAGAAXgBOAFsAPwBAAD4APgBAADwAQABJADwAQQBAAD8APwBOAEEAXgBgAGMAdwBjAGAAYwB3AF4AQQBHAEAAQABIAEkAQABHAEgAUgBJAEgAWQBJAFIAUgBmAFkAUgBIAFAASABLAFAASwBIAEcAWgBSAFAATQBQAEsAWgBQAE0ASwBHAEYARgBNAEsAPQBGAEcAZgBSAGIAUgBaAGIAZgBiAGwAZgBsAHQAWgBkAGIAZABsAGIAWgBlAGQAWgBNAGUAbABkAGgAaABkAGUAbwB0AGwAdwB0AG8AbABoAGsAawBvAGwAZwB3AG8AaABuAGsAZQBuAGgAZwBeAHcAbgByAGsAbwBrAHIAagBvAHIAZwBvAGoAcgBzAGoAagBzAGcAeQByAG4AcwByAHkAXgBnAFgAXgBYAE4AbQBnAHMAZwBtAFgAeABuAGUAbgB4AHkATgBYAEUAeABlAGEAZQBNAGEATQBVAGEAVQBfAGEAXwB4AGEATQBEAFUAeABfAG0ARgBEAE0AXwBdAG0AWABtAF0AUwBYAF0ARABTAFUAUwBFAFgAUwBEAEUAOABEAEYAPQA4AEYARAA1AEUAOAA1AEQAPQBDADgAQwA9AEcAQQBDAEcAQQBOAEMARQBDAE4AQwBFADoAOgBFADUAOABDADsAQwA6ADsAOAA7ADYANQA4ADYANAA7ADoAOwA0ADYANQA3ADoANwA0ADoANQAzADcAMwA1ADYAMQA0ADcANwAzADEAMQAzAC8ALwAzADYAMgA2ADQANgAyAC8ANAAuADIANAAxAC4AMgAuADAAMgAwAC8AMQArAC4ALgArADAAMQAvACsALAAvADAAMAAoACwAMAArACgAKQAvACwALwAqACsAKgAvACkAKgAoACsAKQAoACoAfwCGAIQAhACGAIUAfwB+AIYAhACFAIEAfgCBAIUAgQCDAIQAfwB8AH4AfgB8AIEAgAB/AIQAhACDAIAAgQB9AIMAgQB8AH0AgACDAH0AfAB5AH0AewB8AH8AeQB8AHsAfwCAAHsAeAB9AHkAewBzAHkAfQB4AHoAegCAAH0AbQB6AHgAewCAAHYAcwB7AHYAegB2AIAAcwB2AG0AegBtAHYAoQCNAIwAjACNAKwAoQCMAKwAjQChAJ0ArACyAI0AoQCsALIAsgCdAI0AoQC0AJ0AtACyAJ0AoQCyALQAzQC7ANcA2QDNANcAuwDZANcAuwDNAMIA2QDjAM0A4wDZALsA4wDNAMIAwgDSALsA0gDjALsA4wDCANIA5wDkAOUA5ADnAOUA6ADnAOQA5wDoAOQA6AACAecAAgHoAOcA+QDoAOQABgHkAOgABgH5AOQABgH5AOgALAEvAS4BLgEvASwBLwEbASwBKwEsARsBLAErAS8BKwEbAREBGwEvAREBLwErAREBLwENASsBKwEaAQ0BLwEaAQ0BLwErARoBMwEwATUBOQEzATUBTwFOAUwBTQFPAUwBSwFPAU0BSQFPAUsBTwFKAU4BTwFJAUoBSgFHAU4BSQFHAUoBTgFHAUgBSQFDAUcBRwFEAUgBQwFBAUcBRwFBAUQBQwFCAUEBQQE9AUQBQgE8AUEBQQE8AT0BPAFCAT8BPQE8AT8BYwFeAWIBYgFeAVoBXwFjAWIBXQFiAVoBXwFiAV0BUQFdAVoBUwFfAV0BUwFdAVEBVwFjAV8BVwFfAVMBYwFgAV4BVwFgAWMBXgFWAVoBVgFRAVoBYAFWAV4BUAFTAVEBVwFTAVABVwFYAWABWAFXAVABYAFUAVYBWAFUAWABVAFRAVYBWAFQAVQBVAFQAVEBZQFnAWYBZwFpAWYBZAFlAWYBZgFpAWQBZwFlAWgBZwFoAWkBZQFkAWgBaAFqAWkBaAFkAWoBbQFwAXIBbQFyAW8BbQFvAWsBcAFxAXIBcQFuAXIBbAFwAW0BcAFsAXEBbAFtAWsBbAFuAXEBbAFrAW4BdQF8AXkBcwF1AXkBfAF3AXkBdAF1AXMBdAFzAXcBfAF4AXcBeAF0AXcB", "B": "AQADACcAJwADACEAAAADAAEAAwAAACEAJwAiAAEAAQAiAAAAJwAhACYAJwAmACIAIQAAACYAIgAjAAAAAAAjACYAJgAjACIAVwBUAFEAVAA/AFEAWwBUAFcAVwBcAFsAXABjAFsAWwBOAFQAPwBUAE4AXgBbAGMAXgBOAFsAYwB3AF4AZwBeAHcAXgBYAE4AXgBnAFgAPwBOAEEAQQBAAD8APwBAAEkAQQBOAEMATgBYAEUARQBDAE4AQQBHAEAAQQBDAEcAQABIAEkAQABHAEgAUgBJAEgAWQBJAFIAUgBmAFkAZgBSAGIAZgBiAGwAUgBQAGIAUgBIAFAAUABsAGIAZgBsAHQAbwB0AGwAdwB0AG8AUABlAGwAZwB3AG8ATQBQAEgAUABNAGUARgBNAEgASABHAEYAZwBvAGoAawBvAGwAawBsAGUAagBvAHIAbwBrAHIAagBzAGcAcgBzAGoAbQBnAHMAZwBtAFgARQBYAG0AZQBuAGsAbgByAGsAeABuAGUAbgB4AHIAXwB4AGUAeABfAG0AVQBfAGUATQBVAGUATQBEAFUARABFAFUARgBEAE0AeABtAHYAcwB2AG0ANgBEAEYARwA2AEYARwBDADYARAA1AEUANgA1AEQAQwBFADcANwBFADUAQwA3ADQANgBDADQANQAzADcAMwA1ADYANwAzADEAMQA0ADcALwAzADYAMQAzAC8AMgA2ADQANgAyAC8AMQAvACsAMgAuAC8AMQArAC4ANAAuADIANAAxAC4AcwB7AHYAewBzAHIAewCAAHYAeAB2AIAAeAB9AHIAeACAAH0AfAByAH0AcgB8AHsAgACBAH0AgQB8AH0AhACBAIAAewB8AH8AfwB8AIEAfwCBAIQAfwCAAHsAgAB/AIQARwFOAUwBSQFHAUwBRwFEAU4BSQFDAUcBRwFBAUQBQwFBAUcBQQE/AUQBQwFCAUEBQQFCAT8BYAFWAWIBYgFWAVUBYAFYAVYBWAFVAVYBVwFgAWIBVwFYAWABVwFiAVUBWAFXAVUBfAF3AXkB", "C": "AQADACcAJwADACEAAQAAAAMAAwAAACEAJwAiAAEAAQAiAAAAJwAhACIAAAAjACEAIQAjACIAIgAjAAAAcwBpAHIAaQBrAHIAeAByAGsAVgB4AGsAfAByAHgAcgB8AHMAVgBVAHgAVQBfAHgARABVAFYAeABfAG0AVgBBAEQAgQB8AHgAfwB8AIEAcwB8AH8AgACBAHgAeABtAIAAcwCAAG0AfwCAAHMAhACBAIAAfwCBAIQAgAB/AIQAbQBnAHMAZwBpAHMAYABpAGcAZwBbAGAAZwBtAFgAZwBOAFsAZwBYAE4ARQBYAG0AWwBOAFQATgBYAEUAPwBUAE4APwBOAEEAQQBOAEMARQBDAE4AQwBEAEEARABFAFUARAA1AEUAQwBFADUANgA1AEQAQwA2AEQAQwA1ADEALwA1ADYAMQA1AC8ANgBDADQAMQA0AEMAMgA2ADQANgAyAC8ANAAxACsANAArADIAMQAvACsAMgArAC8AQQE/AUcBSQFBAUcBTgFJAUcBWAFVAVYBVwFWAVUBVwFYAVYBWAFXAVUB", "R": "AQADACcAJwADACMAAQAAAAMAAwAAACMAJwAiAAEAAQAiAAAAJwAjACIAIgAjAAAAVwBOAE8ATgA/AE8AWwBOAFcAVwBgAFsAZwBbAGAAZwBOAFsAdwBnAGAAdwBvAGcAdwB0AG8AZwBvAHMAZwBYAE4AZwBtAFgAbQBnAHMATgBYAEUARQBYAG0AbwB0AGwARQBDAE4AcwBvAHIAcgBvAGwAdABiAGwAdABSAGIAUgBsAGIAUgB0AFkAWQBJAFIAUgB4AGwAeAByAGwAUgBJAEgAPwBIAEkAUgBIAFUAUgBVAHgAQQBIAD8APwBOAEEAQQBOAEMASABBAEQARABVAEgARABFAFUAVQBtAHgAOABEAEEAQwA4AEEARAA1AEUAOAA1AEQAMQBDAEUARQA1ADEALwA1ADgALwA4AEMAMQA1AC8AQwArAC8AMQAvACsAQwAxACsAeABtAIAAcwCAAG0AgACBAHgAhACBAIAAgAB/AIQAfwCBAIQAfwCAAHMAgQB8AHgAfwB8AIEAcwB8AH8AfAByAHgAcgB8AHMAMwEyATcBSQFIAUwBSQFEAUgBVwFiAVUBYgFUAVUBVAFXAVUBVwFUAWIBZAFnAWkBZwFqAWkBZwFkAWoBbAFwAXIBcAFuAXIBcAFsAW4BbAFyAWsBbAFrAW4B" } };
var coarse = (kind, t) => {
  const s = atob(D2[kind][t]), u = new Uint8Array(s.length);
  for (let i = 0; i < s.length; i++) u[i] = s.charCodeAt(i);
  return new Uint16Array(u.buffer);
};

// src/world/rel/crowd.js
var time2 = uniform(0);
var dT = uniform(0);
var cl2 = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
var LOOK = { old: [[[0.04, 0.04, 0.044], [0.055, 0.052, 0.05], [0.075, 0.073, 0.075]], [[0.04, 0.04, 0.04]], 0.11], qipao: [[[0.07, 0.12, 0.24], [0.07, 0.15, 0.13], [0.21, 0.055, 0.06], [0.4, 0.35, 0.27], [0.26, 0.19, 0.085], [0.18, 0.115, 0.17], [0.15, 0.16, 0.19]], [[0.05, 0.05, 0.05]], 0.13], worker: [[[0.13, 0.15, 0.18], [0.055, 0.1, 0.2], [0.24, 0.2, 0.14], [0.06, 0.06, 0.065], [0.3, 0.29, 0.26]], [[0.1, 0.11, 0.13], [0.075, 0.075, 0.08]], 0.19], girl: [[[0.46, 0.53, 0.6], [0.52, 0.53, 0.53]], [[0.028, 0.028, 0.032]], 0.07], gown: [[[0.36, 0.35, 0.31], [0.05, 0.105, 0.24], [0.045, 0.047, 0.055], [0.22, 0.16, 0.1], [0.13, 0.16, 0.15]], [[0.05, 0.05, 0.05]], 0.18], mother: [[[0.05, 0.08, 0.17], [0.2, 0.09, 0.07], [0.12, 0.1, 0.12], [0.26, 0.23, 0.17]], [[0.2, 0.2, 0.19], [0.24, 0.17, 0.13]], 0.08], coolie: [[[0.44, 0.38, 0.27], [0.26, 0.25, 0.23], [0.1, 0.12, 0.15]], [[0.13, 0.12, 0.105]], 0.18], suit: [[[0.035, 0.045, 0.085], [0.15, 0.11, 0.075], [0.17, 0.17, 0.175], [0.42, 0.38, 0.29]], [[0.045, 0.055, 0.085]], 0.11], nurse: [[[0.62, 0.63, 0.63]], [[0.5, 0.5, 0.5]], 0.012], boy: [[[0.06, 0.075, 0.11], [0.13, 0.12, 0.11], [0.1, 0.115, 0.14]], [[0.05, 0.055, 0.07]], 0.06] };
var rnd = (s) => () => {
  s = s + 1831565813 | 0;
  let t = Math.imul(s ^ s >>> 15, 1 | s);
  t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
  return ((t ^ t >>> 14) >>> 0) / 4294967296;
};
function figure(kind, lod, bust) {
  const q = [0, 1, 2].map((p) => person(kind, lod, p)), n = q[0].p.length / 3, a = new Float32Array(n * 20), hat = new Uint8Array(n), native = { old: 1, gown: 3, worker: 3, coolie: 2, boy: 3, nurse: 4 }[kind];
  if (native !== void 0) {
    const parent = Array.from({ length: n }, (_, i) => i), root = (i) => parent[i] === i ? i : parent[i] = root(parent[i]), idx2 = q[0].i, low = /* @__PURE__ */ new Map();
    for (let j = 0; j < idx2.length; j += 3) {
      const r = root(idx2[j]);
      parent[root(idx2[j + 1])] = r;
      parent[root(idx2[j + 2])] = r;
    }
    for (let i = 0; i < n; i++) {
      const r = root(i);
      low.set(r, Math.min(low.get(r) ?? 9, q[0].p[i * 3 + 1]));
    }
    for (let i = 0; i < n; i++) if (q[0].s[i * 2] === native && low.get(root(i)) > 1.64) hat[i] = 1;
  }
  for (let i = 0; i < n; i++) {
    a.set(q[0].p.slice(i * 3, i * 3 + 3), i * 20);
    a.set(q[0].n.slice(i * 3, i * 3 + 3), i * 20 + 3);
    a.set(q[1].p.slice(i * 3, i * 3 + 3), i * 20 + 6);
    a.set(q[2].p.slice(i * 3, i * 3 + 3), i * 20 + 9);
    a.set(q[1].n.slice(i * 3, i * 3 + 3), i * 20 + 12);
    a.set([q[0].s[i * 2] + hat[i] * 6, q[0].s[i * 2 + 1]], i * 20 + 15);
  }
  let idx = q[0].i;
  if (bust) {
    const o = [];
    for (let i = 0; i < idx.length; i += 3) {
      const y = Math.max(...[0, 1, 2].map((k) => Math.max(q[0].p[idx[i + k] * 3 + 1], q[1].p[idx[i + k] * 3 + 1])));
      if (y > 1) o.push(idx[i], idx[i + 1], idx[i + 2]);
    }
    idx = o;
  }
  const g = new InstancedBufferGeometry(), b = new InterleavedBuffer(a, 20);
  for (const [nm, sz, of] of [["position", 3, 0], ["normal", 3, 3], ["p1", 3, 6], ["p2", 3, 9], ["n1", 3, 12], ["so", 2, 15]]) g.setAttribute(nm, new InterleavedBufferAttribute(b, sz, of));
  g.setIndex(new BufferAttribute(new Uint16Array(idx), 1));
  g.userData.tri = idx.length / 3;
  return g;
}
var CK = { clap: uniform(0), night: uniform(0), k: uniform(1) };
var hash2 = (s, n) => fract(s.mul(127.1).add(n * 311.7).sin().mul(43758.5453));
var isAct = (iE, k) => iE.w.floor().sub(k).abs().lessThan(0.5).select(1, 0);
var spanX = (x) => x.add(74).sub(x.add(74).div(141).floor().mul(141)).sub(74);
var walkX = (iA, iB, iE) => mix(iA.x, spanX(iA.x.add(time2.mul(iE.x))), isAct(iE, 7));
var stride = (iB, iE) => time2.mul(iE.x.abs()).mul(4.4).add(iB.x.mul(83));
var hn = (s, i, n) => fract(s.mul(127.1).add(i.mul(17.17)).add(n * 311.7).sin().mul(43758.5453));
var mood = (s, per, q, n) => {
  const t = time2.div(per).add(s.mul(37 + n)).toVar(), i = t.floor().toVar();
  return mix(hn(s, i, n), hn(s, i.add(1), n), smoothstep(float(1).sub(q), 1, t.sub(i))).sub(0.5);
};
var gate = (s, per, w, n) => {
  const c = fract(time2.div(per).add(hash2(s, n)));
  return smoothstep(0, 0.07, c).mul(smoothstep(w + 0.07, w, c));
};
function motion(p0, iA, iB, iD, iE, dir = false) {
  const seed = iB.x, py = (dir ? attribute("position", "vec3").y : p0.y).toVar(), upper = smoothstep(0.9, 1.46, py), head = smoothstep(1.46, 1.54, py), belly = exp(py.sub(0.98).div(0.28).pow(2).negate()), pivot = dir ? 0 : 0.95;
  const hk = smoothstep(1.47, 1.525, py), hs = mix(0.905, iD.w.mul(0.25).add(0.665), hash2(seed, 14).mul(0.35));
  const p = dir ? p0 : vec3(p0.x.mul(mix(iD.w.mul(mix(1, iE.y, upper)).mul(mix(1, iE.z, belly.mul(0.28))), hs, hk)), mix(p0.y, p0.y.sub(1.48).mul(hs).add(1.48), hk), p0.z.mul(mix(iD.w.mul(mix(1, iE.z, belly)), hs, hk))).toVar();
  const wk = isAct(iE, 7).toVar(), per = hash2(seed, 30).mul(4.5).add(3.2).toVar(), turn = head.mul(mood(seed, per, 0.12, 31).mul(1.25).mul(wk.mul(-0.45).add(1)).add(sin(time2.mul(0.9).add(seed.mul(33))).mul(0.05))), ct = cos(turn), st = sin(turn), q = vec3(p.x.mul(ct).add(p.z.mul(st)), p.y, p.z.mul(ct).sub(p.x.mul(st))).toVar();
  const chat = isAct(iE, 1).toVar(), pitch = head.mul(hash2(seed, 3).sub(0.5).mul(0.26).add(mood(seed, per.mul(1.37), 0.1, 32).mul(0.3)).add(chat.mul(sin(time2.mul(2.7).add(seed.mul(90)))).mul(gate(seed, 5.5, 0.4, 33)).mul(0.13))), cp = cos(pitch), sp = sin(pitch), hy = q.y.sub(dir ? 0 : 1.48), h = vec3(q.x, hy.mul(cp).sub(q.z.mul(sp)).add(dir ? 0 : 1.48), hy.mul(sp).add(q.z.mul(cp))).toVar();
  const tilt = upper.mul(hash2(seed, 4).sub(0.5).mul(0.075)).add(head.mul(hash2(seed, 5).sub(0.5).mul(0.16))), c = cos(tilt), sn = sin(tilt), ty = h.y.sub(pivot), t = vec3(h.x.mul(c).sub(ty.mul(sn)), h.x.mul(sn).add(ty.mul(c)).add(pivot), h.z).toVar();
  const lean = mix(iE.x, float(0.045), wk).add(hash2(seed, 6).mul(0.055)).add(chat.mul(gate(seed, 8.5, 0.45, 34)).mul(0.13)).mul(smoothstep(0.9, 1.12, py)), lc = cos(lean), ls = sin(lean), ly = t.y.sub(pivot), l = vec3(t.x, ly.mul(lc).add(t.z.mul(ls)).add(pivot), t.z.mul(lc).sub(ly.mul(ls))).toVar();
  const sw = smoothstep(0.15, 1.2, py).toVar(), still = wk.oneMinus(), dx = mood(seed, per.mul(1.9), 0.16, 35).mul(0.17).add(sin(time2.mul(0.55).add(seed.mul(40))).mul(0.035)).mul(sw).mul(still), dz = sin(time2.mul(0.41).add(seed.mul(73))).mul(0.045).add(sin(time2.mul(0.13).add(seed.mul(19))).mul(0.03)).mul(sw).mul(still);
  const kid = isAct(iE, 8), hop = kid.mul(sin(time2.mul(5.2).add(seed.mul(60))).abs()).mul(gate(seed, 6.5, 0.45, 36)).mul(0.13).add(iE.x.lessThan(1e-3).select(1, 0).mul(still).mul(kid.oneMinus()).mul(gate(seed, 9.7, 0.28, 37)).mul(step(0.45, hash2(seed, 38))).mul(0.085)).add(wk.mul(cos(stride(iB, iE).mul(2))).mul(0.018)).toVar();
  const v = (dir ? l : l.add(vec3(dx, hop, dz)).mul(iB.y)).toVar(), yw = iA.w.add(mood(seed, per.mul(2.3), 0.14, 39).mul(0.75).mul(still).mul(isAct(iE, 3).mul(-0.7).add(1))).toVar(), ca = cos(yw), sa = sin(yw), out = vec3(v.x.mul(ca).add(v.z.mul(sa)), v.y, v.z.mul(ca).sub(v.x.mul(sa)));
  return dir ? out : out.add(vec3(walkX(iA, iB, iE), iA.yz));
}
function crowdMat(face, prop = false) {
  const m = new MeshBasicNodeMaterial({ fog: false, side: prop ? DoubleSide : FrontSide });
  m.name = "crowd" + (prop ? "\u7269" : face ? "N" : "F");
  const iA = attribute("iA", "vec4"), iB = attribute("iB", "vec4"), iC = attribute("iC", "vec4"), iD = attribute("iD", "vec4"), iE = attribute("iE", "vec4"), so = attribute("so", "vec2");
  const on = smoothstep(iB.x.mul(0.94), iB.x.mul(0.94).add(0.025), CK.clap), all = smoothstep(0.96, 1, CK.clap), spectator = step(0.5, iE.w), beat = sin(time2.mul(iB.z).add(iB.x.mul(97))).mul(0.5).add(0.5), cycle = fract(time2.div(iB.w).add(hash2(iB.x, 7))), pause = hash2(iB.x, 8).mul(0.25).add(0.1), rest = smoothstep(pause, pause.add(0.045), cycle), wkM = isAct(iE, 7).oneMinus(), few = gate(iB.x, 17, 0.22, 40).mul(step(0.8, hash2(iB.x, 41))).mul(spectator.oneMinus()), up = on.mul(mix(rest, 1, all)).max(few).mul(mix(spectator.oneMinus(), 1, all)).mul(wkM);
  const P2 = Fn(() => {
    if (prop) {
      const p2 = attribute("position", "vec3").toVar(), um = so.y.lessThan(0.92).select(1, 0).toVar(), a2 = time2.mul(hash2(iB.x, 42).sub(0.5).mul(2.4)).add(mood(iB.x, 5, 0.3, 43).mul(3)), c1 = cos(a2), s1 = sin(a2), ux = p2.x.sub(0.29), uz = p2.z.add(0.06), tp = p2.y.sub(1.08).max(0), k = mood(iB.x, 4.2, 0.35, 44).mul(0.32).add(sin(time2.mul(1.1).add(iB.x.mul(44))).mul(0.035)), k2 = mood(iB.x, 5.7, 0.35, 45).mul(0.26);
      p2.assign(mix(p2, vec3(ux.mul(c1).sub(uz.mul(s1)).add(0.29).add(tp.mul(k)), p2.y, ux.mul(s1).add(uz.mul(c1)).sub(0.06).add(tp.mul(k2))), um));
      return motion(p2, iA, iB, iD, iE);
    }
    const base = attribute("position", "vec3"), open = attribute("p2", "vec3"), closed = attribute("p1", "vec3"), c = mix(closed, open, beat.pow(1.4).mul(hash2(iB.x, 9).mul(0.45).add(0.55))).toVar();
    const arm = smoothstep(0.012, 0.085, closed.sub(base).length()), fore = smoothstep(1.05, 1.28, c.y).mul(arm);
    c.y.addAssign(hash2(iB.x, 10).sub(0.5).mul(0.22).mul(fore));
    c.z.addAssign(hash2(iB.x, 11).sub(0.5).mul(0.08).mul(fore));
    const p = mix(base, c, up).toVar(), ac = iE.w.floor().toVar(), rl = ac.sub(3).abs().lessThan(0.5).select(1, 0).mul(mix(1, 0, all)).toVar(), kd = isAct(iE, 8).toVar(), wave = on.max(gate(iB.x, 8.3, 0.5, 46)).mul(all.oneMinus()).mul(isAct(iE, 2)).max(kd.mul(gate(iB.x, 6.1, 0.55, 47))).mul(step(0, base.x)).mul(arm), wy = open.y.sub(1.22), wz = open.z.toVar(), a = float(1.35).add(sin(time2.mul(hash2(iB.x, 48).mul(3).add(4.6)).add(iB.x.mul(70))).mul(0.27));
    const wp = vec3(open.x.add(sin(time2.mul(hash2(iB.x, 48).mul(3).add(4.6)).add(iB.x.mul(50))).mul(0.13).mul(fore)), wy.mul(cos(a)).sub(wz.mul(sin(a))).add(1.49), wy.mul(sin(a)).add(wz.mul(cos(a))));
    p.assign(mix(p, wp, wave));
    const is = (k) => ac.sub(k).abs().lessThan(0.5).select(1, 0), hold = all.oneMinus().mul(arm).toVar(), side = step(0, base.x), rot = (o, a2, kz) => vec3(o.x, o.y.sub(1.22).mul(Math.cos(a2)).sub(o.z.mul(kz * Math.sin(a2))).add(1.44), o.y.sub(1.22).mul(Math.sin(a2)).add(o.z.mul(kz * Math.cos(a2))));
    const pt = rot(open, 0.18, 1.55), sh = rot(open, 0.86, 0.62), ct = rot(open, 0.52, 0.62);
    pt.y.addAssign(sin(time2.mul(0.7).add(iB.x.mul(61))).mul(0.02).mul(fore));
    sh.x.subAssign(fore.mul(0.11));
    ct.x.mulAssign(fore.mul(0.62).oneMinus());
    p.assign(mix(p, pt, is(4).mul(hold).mul(side).mul(gate(iB.x, 9.1, 0.46, 49))));
    p.assign(mix(p, sh, is(5).mul(hold).mul(side).mul(gate(iB.x, 12.7, 0.55, 50))));
    p.assign(mix(p, ct, is(6).mul(hold).mul(gate(iB.x, 11.3, 0.5, 51))));
    p.assign(mix(p, vec3(open.x.mul(1.15), open.y.sub(hash2(iB.x, 12).mul(0.05).add(0.1).mul(fore)), open.z.sub(fore.mul(0.05))), rl.mul(smoothstep(0.95, 1.08, base.y.max(open.y)))));
    {
      const wk = isAct(iE, 7).toVar(), ph = stride(iB, iE).toVar(), sd = base.x.mul(9).clamp(-1, 1), leg = smoothstep(0.92, 0.06, base.y), sn = sin(ph), am = smoothstep(0.13, 0.2, base.x.abs()).mul(smoothstep(1.42, 0.95, base.y)).mul(smoothstep(0.55, 0.75, base.y));
      p.z.addAssign(wk.mul(sd.mul(sn).mul(leg).mul(0.27).sub(sd.mul(sn).mul(am).mul(0.15))));
      p.y.addAssign(wk.mul(leg).mul(sd.mul(cos(ph)).max(0)).mul(0.1));
    }
    return motion(p, iA, iB, iD, iE);
  });
  m.positionNode = Fn(() => {
    const p = P2().toVar();
    positionPrevious.assign(p.sub(vec3(isAct(iE, 7).mul(iE.x).mul(dT), 0, 0)));
    return p;
  })();
  const nw = Fn(() => motion(prop ? attribute("normal", "vec3") : mix(attribute("normal", "vec3"), attribute("n1", "vec3"), up), iA, iB, iD, iE, true));
  const vN = varying(nw()), vL = varying(attribute("position", "vec3")), vS = varying(vec4(so, iB.x, Fn(() => skyline(vec3(walkX(iA, iB, iE), iA.y.add(1.5), iA.z)))())), vC = varying(iC), vD4 = varying(vec4(iD.rgb, bankAt(walkX(iA, iB, iE)).r)), vD = vD4.xyz;
  m.maskNode = vS.x.lessThan(5.5).or(varying(iE.w).fract().greaterThan(0.1));
  m.normalNode = cameraViewMatrix.mul(vec4(normalize(vN), 0)).xyz.normalize();
  m.colorNode = Fn(() => {
    const N = normalize(vN).toVar(), s = vS.x.add(0.5).floor().mod(6), p = vL, sk = mix(vec3(0.4, 0.255, 0.17), vec3(0.56, 0.4, 0.29), vC.w).toVar();
    const c = vec3(0.02).toVar();
    const hair = mix(vec3(0.017, 0.015, 0.014), vec3(0.15, 0.145, 0.14), step(0.9, hash2(vS.z, 26))), crown = smoothstep(-4e-3, 4e-3, p.y.sub(mix(float(1.668), float(1.578), smoothstep(-0.035, 0.045, p.z))));
    If(s.lessThan(0.5), () => {
      c.assign(sk);
      if (face) {
        const fp = vec3(p.x.div(hash2(vS.z, 20).mul(0.14).add(0.93)), p.y.add(hash2(vS.z, 21).sub(0.5).mul(0.014)), p.z), ax = abs(fp.x), fr = step(p.z, -0.045).toVar();
        const eye = exp(ax.sub(0.031).div(0.0135).pow(2).negate()).mul(exp(fp.y.sub(1.611).div(62e-4).pow(2).negate())), brow = exp(ax.sub(0.034).div(0.017).pow(2).negate()).mul(exp(fp.y.sub(hash2(vS.z, 23).mul(4e-3).add(1.631)).sub(ax.sub(0.034).mul(hash2(vS.z, 24).sub(0.6).mul(0.35))).div(56e-4).pow(2).negate())), lip = exp(ax.div(0.021).pow(2).negate()).mul(exp(fp.y.sub(1.5455).div(55e-4).pow(2).negate())), sock = exp(ax.sub(0.032).div(0.022).pow(2).negate()).mul(exp(fp.y.sub(1.612).div(0.014).pow(2).negate()));
        const g = (v, m2, w) => exp(v.sub(m2).div(w).pow(2).negate()), on2 = fr.mul(smoothstep(1.48, 1.5, p.y)).toVar(), nose = g(fp.x, 0.015, 65e-4).mul(smoothstep(1.562, 1.58, fp.y)).mul(smoothstep(1.628, 1.602, fp.y)), under = g(ax, 4e-3, 0.0155).mul(g(fp.y, 1.5595, 55e-4)), fold = g(ax.sub(fp.y.oneMinus().add(0.555).mul(0.55)), 0.026, 5e-3).mul(smoothstep(1.535, 1.548, fp.y)).mul(smoothstep(1.575, 1.56, fp.y)).mul(hash2(vS.z, 22)), chin = g(ax, 0, 0.022).mul(g(fp.y, 1.5305, 5e-3)), jaw = smoothstep(1.525, 1.495, p.y);
        c.mulAssign(sock.mul(0.52).mul(on2).oneMinus());
        c.mulAssign(nose.mul(0.42).max(under.mul(0.62)).max(fold.mul(0.3)).max(chin.mul(0.28)).mul(on2).oneMinus());
        c.mulAssign(jaw.mul(0.45).oneMinus());
        c.mulAssign(smoothstep(0.05, 0.082, ax).mul(smoothstep(-0.02, -0.05, p.z)).mul(0.22).oneMinus());
        c.assign(mix(c, vec3(0.022, 0.017, 0.015), eye.mul(0.96).max(brow.mul(hash2(vS.z, 25).mul(0.35).add(0.62))).mul(on2)));
        c.assign(mix(c, vec3(0.26, 0.1, 0.08), lip.mul(0.75).mul(on2)));
        c.mulAssign(vec3(1.06, 0.95, 0.92).sub(1).mul(exp(ax.sub(0.045).div(0.02).pow(2).negate()).mul(exp(fp.y.sub(1.58).div(0.02).pow(2).negate())).mul(on2)).add(1));
      }
      if (!prop) c.assign(mix(c, hair, crown));
    }).ElseIf(s.lessThan(1.5), () => {
      c.assign(prop ? vec3(0.016, 0.014, 0.013) : hair);
    }).ElseIf(s.lessThan(2.5), () => {
      c.assign(vC.rgb);
      if (face) {
        const but = exp(p.x.sub(0.012).div(6e-3).pow(2).negate()).mul(step(p.z, 0)).mul(step(0.7, p.y));
        c.mulAssign(but.mul(0.45).oneMinus());
        const w = texture(MACRO, vec2(p.x.mul(3).add(vS.z.mul(9)), p.y.mul(1.4))).toVar();
        c.mulAssign(w.g.mul(0.5).add(0.75));
      }
    }).ElseIf(s.lessThan(3.5), () => {
      c.assign(vD);
    }).ElseIf(s.lessThan(4.5), () => {
      c.assign(vec3(0.6, 0.6, 0.58));
    });
    const hy = p.y.max(positionWorld.y.sub(varying(iA.y)).div(varying(iB.y))).toVar(), ao2 = vS.y.mul(smoothstep(-0.1, 1.35, hy).mul(0.55).add(0.45)).toVar(), V3 = cameraPosition.sub(positionWorld).normalize().toVar(), rim = float(1).sub(dot(N, V3).abs()).pow(2.5).toVar();
    const nl = dot(N, vec3(SUN.dir.x, SUN.dir.y, SUN.dir.z)), sh = smoothstep(0, 0.28, hy.sub(vS.z.mul(0.5).add(0.82))), sun = SUN.col.mul(0.3183).mul(nl.mul(0.92).add(0.08).max(0)).mul(sh).mul(vS.w);
    const day = mix(vec3(0.13, 0.155, 0.2), vec3(0.5, 0.64, 0.9), N.y.mul(0.5).add(0.5).pow(1.25)).mul(ao2).add(sun.mul(ao2.mul(0.4).add(0.6))).add(SUN.col.mul(rim).mul(0.05).mul(vS.w).mul(sh));
    const wx = positionWorld.x.toVar(), wz = positionWorld.z, fk = sin(time2.mul(7.3)).mul(0.1).add(sin(time2.mul(12.7).add(wx.mul(0.04))).mul(0.07)).add(sin(time2.mul(2.1)).mul(0.12)).add(0.86);
    const fire = vec3(1, 0.44, 0.15).mul(dot(N, normalize(vec3(-0.35, 0.1, -1))).max(0).pow(1.2)).mul(fk).mul(exp(wx.sub(2).div(46).pow(2).negate()).mul(0.8).add(0.2)).mul(0.15);
    const bl = (x0, w, c2) => vec3(...c2).mul(exp(wx.sub(x0).div(w).pow(2).negate())), neon = bl(-51, 9, [0.1, 0.95, 0.4]).add(bl(-20, 5, [0.15, 0.7, 0.95])).add(bl(-13, 4, [1, 0.35, 0.65])).add(bl(-7.5, 4, [0.12, 0.75, 1])).add(bl(3, 5, [1, 0.13, 0.08])).add(bl(17, 10, [1, 0.62, 0.48])).add(bl(33, 3.5, [0.15, 0.9, 0.4])).add(bl(39, 5, [1, 0.14, 0.08])).add(bl(55, 10, [1, 0.7, 0.38])).toVar(), bk = vD4.w.toVar();
    const nl2 = neon.mul(N.y.mul(0.55).add(0.45).max(0).mul(0.8).add(rim.mul(1.1)).add(0.1)).mul(0.155).mul(sin(time2.mul(1.7).add(wx.mul(0.3))).mul(0.12).add(1)).mul(bk);
    const ld = vec3(wx.add(112).div(12).round().mul(12).sub(112), 4.95, 113.5).sub(positionWorld).toVar(), lq = dot(ld, ld), lamp = vec3(1, 0.78, 0.5).mul(dot(N, ld.div(lq.sqrt())).mul(0.7).add(0.3).max(0)).mul(float(4.2).div(lq.add(2.5))).mul(bk);
    const nt = vec3(0.014, 0.018, 0.028).add(vec3(1, 0.62, 0.3).mul(dot(N, normalize(vec3(0, 0.35, 1))).max(0)).mul(0.55).add(vec3(1, 0.66, 0.36).mul(rim).mul(0.1)).add(vec3(1, 0.72, 0.42).mul(N.y.max(0).pow(1.5)).mul(0.16)).mul(bk)).mul(BK.red.mul(bk.oneMinus()).mul(-0.6).add(1)).add(fire.mul(mix(vec3(1), vec3(0.4, 0.15, 0.1), BK.red))).add(nl2).add(lamp).mul(ao2);
    return vec4(c.mul(mix(day, nt, CK.night)).mul(CK.k), 1);
  })();
  return m;
}
function trinket(type) {
  const V3 = [], I = [], slots = [], ring = (rows, n = 8, ox = 0, oz = 0) => {
    const b = V3.length / 3;
    for (const [y, rx, rz] of rows) for (let j = 0; j < n; j++) {
      const a = j / n * Math.PI * 2;
      V3.push(ox + Math.cos(a) * rx, y, oz + Math.sin(a) * rz);
      slots.push(type === 5 ? 0 : 2, 0.95);
    }
    for (let k = 0; k < rows.length - 1; k++) for (let j = 0; j < n; j++) {
      const a = b + k * n + j, c = b + k * n + (j + 1) % n;
      I.push(a, a + n, c, c, a + n, c + n);
    }
  };
  if (type === 0) {
    ring([[1.69, 0.17, 0.18], [1.7, 0.17, 0.18], [1.715, 0.092, 0.108], [1.83, 0.082, 0.098], [1.85, 1e-3, 1e-3]]);
  }
  if (type === 1) {
    ring([[1.69, 0.09, 0.105], [1.7, 0.112, 0.15], [1.77, 0.1, 0.115], [1.8, 1e-3, 1e-3]], 8, 0, -0.018);
  }
  if (type === 2) {
    ring([[1.69, 0.23, 0.24], [1.71, 0.23, 0.24], [1.75, 0.1, 0.115], [1.84, 0.04, 0.05], [1.85, 1e-3, 1e-3]]);
  }
  if (type === 3) {
    ring([[1.67, 0.09, 0.105], [1.72, 0.1, 0.115], [1.79, 0.08, 0.095], [1.81, 1e-3, 1e-3]]);
    ring([[1.66, 0.03, 0.025], [1.78, 0.03, 0.025]], 6, 0.095, 0.045);
  }
  if (type === 4) {
    ring([[1.08, 0.011, 0.011], [2.18, 0.011, 0.011]], 6, 0.29, -0.06);
    ring([[2.13, 0.475, 0.475], [2.29, 0.34, 0.34], [2.38, 1e-3, 1e-3]], 12, 0.29, -0.06);
    for (let i = 0; i < slots.length; i += 2) slots[i + 1] = 0.9;
    for (let j = 0; j < 12; j += 2) V3[(12 + j) * 3 + 1] -= 0.055;
  }
  if (type === 5) {
    ring([[1.6, 0.095, 0.075], [1.96, 0.085, 0.065], [2, 1e-3, 1e-3]], 8, 0, 0.16);
    const n = slots.length;
    ring([[1.98, 0.025, 0.03], [2.02, 0.085, 0.08], [2.13, 0.085, 0.08], [2.17, 1e-3, 1e-3]], 8, 0, 0.14);
    for (let j = 0; j < n; j += 2) slots[j] = 2;
    ring([[1.46, 0.028, 0.04], [1.77, 0.028, 0.04]], 4, -0.115, -0.08);
    ring([[1.46, 0.028, 0.04], [1.77, 0.028, 0.04]], 4, 0.115, -0.08);
  }
  const g = new InstancedBufferGeometry();
  g.setAttribute("position", new Float32BufferAttribute(V3, 3));
  g.setAttribute("so", new Float32BufferAttribute(slots, 2));
  g.setIndex(I);
  g.computeVertexNormals();
  g.userData.tri = I.length / 3;
  return g;
}
async function makeCrowd(E) {
  await ready;
  const r = rnd(1937), { scene } = E, meta = await E.ctx.net.json("assets/pk/w.json"), P2 = [], Kc = [];
  {
    let s = 0;
    for (const k of KINDS) {
      s += LOOK[k][2];
      Kc.push([s, k]);
    }
    const t = s;
    for (const q of Kc) q[0] /= t;
  }
  const pick = (nt) => {
    for (; ; ) {
      const u = r(), k = Kc.find((q) => u <= q[0])[1];
      if (nt && ["boy", "nurse", "girl"].includes(k)) continue;
      return k;
    }
  };
  const tint = (c) => {
    const v = 0.6 + r() * 0.8, h = (r() - 0.5) * 0.1;
    return c.map((q, i) => cl2((q + (c[(i + 1) % 3] - q) * h) * v, 0, 0.85));
  };
  const add2 = (x, y, z, row, o = {}) => {
    const night = r() < (o.nk ?? 0.3), k = pick(night), near = row < 2 && x > -15 && x < 33 || row < 7 && x > 18.5 && x < 27.5, yaw0 = Math.atan2(-(8 - x), z - 50) * 0.75, l = LOOK[k], female = ["qipao", "girl", "mother", "nurse"].includes(k);
    const lean = row < 2 && r() < 0.12 ? 0.12 + r() * 0.18 : 0, box = row > 3 && r() < 0.055 ? 0.25 + r() * 0.3 : 0;
    P2.push({ k, x, y: y + box, z, row, near, night, far: o.far, yaw: yaw0 * 0.9 + (r() - 0.5) * 0.8, s: r(), h: k === "boy" ? 0.86 + r() * 0.08 : cl2(0.86 + r() * 0.24 - (female ? 0.025 : 0), 0.86, 1.1), w: 2 * Math.PI * (2.2 + r() * 3), period: 4 + r() * 7, cA: tint(l[0][r() * l[0].length | 0]), cB: tint(l[1][r() * l[1].length | 0]), sk: r(), fat: 0.87 + r() * 0.25, lean, shoulder: female ? 0.95 + r() * 0.1 : 1.02 + r() * 0.12, belly: 0.88 + r() * 0.27, act: o.act ?? (r() < 0.18 ? r() < 0.48 ? 1 : 2 : 0), ...o.set || {} });
    return P2[P2.length - 1];
  };
  const dens = (x) => 1 - 0.35 * cl2((Math.abs(x - 8) - 34) / 40), field = (x, j) => 0.5 + 0.3 * Math.sin(x * 0.24 + j * 0.39) + 0.2 * Math.sin(x * 0.59 - j * 0.28);
  for (let j = 0; j < 9; j++) {
    const z0 = 112.72 + j * 0.66 + (j > 0 ? 0.98 : 0);
    for (let x = -74 + r(); x < 67; ) {
      const f = field(x, j);
      if (f < 0.18) {
        x += 0.6 + r() * 1.9;
        continue;
      }
      const n = 2 + (r() * 3 | 0);
      let pv = null;
      for (let k = 0; k < n && x < 67; k++, x += 0.43 + r() * 0.13) {
        if (r() > dens(x) * (1 - j * 0.035)) continue;
        if (Math.abs(x - 23) < 1.5 && z0 < 115.4) continue;
        const u = r(), q = add2(x, 0.7, z0 + (r() - 0.5) * 0.46, j);
        if (j === 0 && (u < 0.27 || q.k === "boy") && !q.far) {
          q.act = 3;
          q.z = 112.6 + r() * 0.1;
          q.lean = 0.24 + r() * 0.26;
          q.yaw = (r() - 0.5) * 0.7;
          if (q.k === "boy") {
            q.y += 0.2;
            q.lean = 0.3;
          }
        } else if (j < 4 && pv && pv.act !== 3 && u < 0.72) {
          pv.yaw = -(0.75 + r() * 0.6);
          q.yaw = 0.75 + r() * 0.6;
          q.act = pv.act = 1;
          q.x = pv.x + 0.52 + r() * 0.08;
          x += 0.1;
          if (q.s * 613 % 1 < 0.38 && !["mother", "boy"].includes(q.k)) {
            q.act = 4;
            q.yaw = (q.s - 0.5) * 0.5;
          }
        } else if (j < 2 && u > 0.88) q.lean = 0.2 + r() * 0.12;
        if (j < 3 && !q.act && !["mother", "boy"].includes(q.k)) {
          const a = q.s * 977 % 1;
          q.act = a < 0.26 ? 4 : a < 0.54 ? 5 : a < 0.64 && q.k !== "qipao" ? 6 : 0;
          if (q.act === 4 || q.act === 5) q.yaw *= 0.5;
        }
        pv = pv ? null : q;
      }
      x += 0.22 + r() * 0.4;
    }
  }
  for (const s of meta.spots || []) {
    const [x0, x1, y, z, d = 1] = s;
    for (let x = x0 + 0.2; x < x1 - 0.1; x += 0.42 + r() * 0.35) if (r() < 0.82) add2(x, y, z + (d > 0 ? -1 : 1) * 0 - 0.05 + r() * 0.12, 3, { nk: 0.22, far: 1 });
  }
  for (const p of P2.slice()) if (!["mother", "boy", "girl", "old", "nurse"].includes(p.k) && p.act !== 3 && !p.far && p.row < 5 && r() < 0.05) {
    const b = 0.1, h = 0.58 + r() * 0.05;
    p.lean = 0;
    P2.push({ ...p, k: r() < 0.5 ? "boy" : "girl", h, y: p.y + p.h * 1.44 - h * 0.92, x: p.x + Math.sin(p.yaw) * b, z: p.z + Math.cos(p.yaw) * b, act: 8, kid: 1, belly: 1, shoulder: 1, cA: tint([[0.4, 0.05, 0.04], [0.1, 0.22, 0.42], [0.46, 0.42, 0.32], [0.42, 0.27, 0.06]][r() * 4 | 0]) });
    p.act = 1;
  }
  for (const [z, v] of [[113.2, 1.12], [113.9, -0.96]]) for (let x = -74 + r() * 3; x < 64; x += 1.6 + r() * r() * 9) {
    const two = r() < 0.35;
    for (let k = 0; k < (two ? 2 : 1); k++) {
      const p = add2(x + k * 0.62, 0.7, z + (r() - 0.5) * 0.1, 2, { nk: 0.55, act: 7 });
      p.near = false;
      p.lean = v;
      p.yaw = v > 0 ? -Math.PI / 2 : Math.PI / 2;
      p.y = 0.7;
      p.h = Math.max(p.h, 0.9);
    }
    x += two ? 0.62 : 0;
  }
  {
    const hang = /* @__PURE__ */ new Set(["qipao", "girl", "coolie", "suit", "nurse"]);
    for (const p of P2) {
      if ([2, 4, 5, 6].includes(p.act) && !hang.has(p.k)) p.act = 1;
      if (!p.kid && hang.has(p.k) && p.act < 2 && p.row < 6 && p.s * 389 % 1 < 0.8) {
        const a = p.s * 271 % 1;
        p.act = a < 0.42 ? 2 : a < 0.74 ? 4 : a < 0.9 ? 5 : 6;
      }
      if (p.kid) p.act = 8;
    }
  }
  const mat = crowdMat(true), sets = [], group = new Group(), CAP = 20;
  group.name = "crowd";
  let tris = [0, 0];
  const rec = (p) => Float32Array.of(p.x, p.y, p.z, p.yaw, p.s, p.h, p.w, p.period, ...p.cA, p.sk, ...p.cB, p.fat, p.lean, p.shoulder, p.belly, p.act + ((Math.sin(p.s * 127.1 + 22 * 311.7) * 43758.5453 % 1 + 1) % 1 < 0.35 ? 0.25 : 0));
  const pool = (g, m0, cap, ly) => {
    const ib = new InstancedInterleavedBuffer(new Float32Array(cap * CAP), CAP, 1);
    ib.setUsage(DynamicDrawUsage);
    ["iA", "iB", "iC", "iD", "iE"].forEach((n, i) => g.setAttribute(n, new InterleavedBufferAttribute(ib, 4, i * 4)));
    g.instanceCount = 1;
    const m = new Mesh(g, m0);
    m.frustumCulled = false;
    m.castShadow = m.receiveShadow = false;
    m.matrixAutoUpdate = false;
    if (ly) m.layers.set(ly);
    group.add(m);
    const q = { m, g, ib, a: ib.array, n: 0, tri: g.index.count / 3, ly };
    sets.push(q);
    return q;
  };
  const T = {};
  for (const k of KINDS) {
    const n = P2.filter((p) => p.k === k).length;
    if (!n) continue;
    const g1 = figure(k, 1, false), sub = (t) => {
      const g = new InstancedBufferGeometry();
      for (const a of ["position", "normal", "p1", "p2", "n1", "so"]) g.setAttribute(a, g1.attributes[a]);
      g.setIndex(new BufferAttribute(coarse(k, t), 1));
      return g;
    };
    T[k] = [pool(figure(k, 0, false), mat, n, 0), pool(g1, mat, n, 0), pool(sub("A"), mat, n, 0), pool(sub("B"), mat, n, 0), pool(sub("C"), mat, n, 0), pool(sub("R"), mat, n, 2)];
  }
  const UMB = [], props = Array.from({ length: 6 }, () => []), bare = /* @__PURE__ */ new Set(["qipao", "girl", "mother", "suit"]);
  for (const p of P2) {
    if (p.kid) continue;
    if (p.act === 7 || p.row < 9) {
      const u = p.s * 7919 % 1, a = p.act;
      UMB.push({ ...p, far: 0, cA: u < 0.7 ? [0.03, 0.026, 0.024] : u < 0.93 ? [0.34, 0.215, 0.06] : [0.05, 0.075, 0.1], um: 1 });
    }
    if (r() < 0.04) props[4].push({ ...p, cA: [[0.028, 0.022, 0.016], [0.3, 0.18, 0.055], [0.24, 0.035, 0.025], [0.1, 0.14, 0.1]][r() * 4 | 0] });
    if (bare.has(p.k) && r() < 0.35) {
      const t = r() * 4 | 0;
      props[t].push({ ...p, cA: tint(t === 2 ? [0.42, 0.33, 0.17] : t === 3 ? [[0.46, 0.44, 0.38], [0.24, 0.05, 0.045], [0.05, 0.11, 0.1]][r() * 3 | 0] : [[0.03, 0.029, 0.03], [0.17, 0.13, 0.09], [0.3, 0.27, 0.21], [0.1, 0.11, 0.13]][r() * 4 | 0]) });
    }
  }
  const pm = crowdMat(false, true), hats = /* @__PURE__ */ new Map();
  props.forEach((list, t) => {
    if (!list.length) return;
    const q = pool(trinket(t), pm, list.length, 0);
    if (t === 4) q.umb = 1;
    for (const p of list) {
      const h = P2.find((o) => o.s === p.s && o.k === p.k);
      (hats.get(h) || hats.set(h, []).get(h)).push([q, rec(p)]);
    }
  });
  const uq = pool(trinket(4), pm, UMB.length, 0), uR = pool(trinket(4), pm, UMB.length, 2), uOf = /* @__PURE__ */ new Map();
  {
    let best = null, bd = 1e9;
    for (const u of UMB) {
      const d = Math.hypot(u.x - 13.2, (u.z - 113) * 2);
      if (!u.kid && u.act !== 7 && u.row < 2 && d < bd) {
        bd = d;
        best = u;
      }
    }
    if (best) {
      best.cA = [0.5, 0.018, 0.014];
      best.red = 1;
    }
    for (const u of UMB) if (u.red || u.s * 3571 % 1 < 0.9) uOf.set(u.s, rec(u));
  }
  const rk = KINDS.includes("suit") ? "suit" : KINDS[0], RG = figure(rk, 0, false), RS = [0, 1].map((i) => {
    const g = new InstancedBufferGeometry();
    for (const a of ["position", "normal", "p1", "p2", "n1", "so"]) g.setAttribute(a, RG.attributes[a]);
    g.setIndex(RG.index);
    const q = pool(g, mat, 1, 0);
    sets.pop();
    q.m.visible = false;
    const pr = P2.find((p) => p.k === rk) || P2[0];
    q.p = { ...pr, y: 0.7, z: i ? 112.95 : 113.55, h: 1, lean: 0, belly: 1, fat: 1, act: 7, cA: i ? [0.62, 0.6, 0.54] : [0.55, 0.57, 0.6], cB: [0.1, 0.1, 0.12], s: 0.37 + i * 0.21 };
    return q;
  });
  let runs = null;
  for (const p of P2) {
    p.rec = rec(p);
    p.hat = hats.get(p) || [];
    p.um = uOf.get(p.s);
  }
  scene.add(group);
  const open = (c, x, y, z) => {
    if (x < 0.24) {
      const t2 = (0.24 - c.x) / (x - c.x), wz = c.z + (z - c.z) * t2;
      if (wz < 53.4) {
        const wy2 = c.y + (y - c.y) * t2;
        return wy2 > 4.7 && wy2 < 7.7 && Math.abs(((wz - 22) % 10 + 15) % 10 - 5) < 1.9 || wy2 > 0.6 && wy2 < 2.4 && Math.abs((wz % 10 + 15) % 10 - 5) < 1;
      }
    }
    const t = (53.7 - c.z) / (z - c.z), wx = c.x + (x - c.x) * t, wy = c.y + (y - c.y) * t;
    if (wy < 4.4) return wx > 5.3 && wx < 11.2 || wx > 13.4 && wx < 18.1;
    const f = wy % 4.4;
    return wx < 26.6 && f > 0.3 && f < 3.3 && Math.abs(((wx - 4) % 6 + 9) % 6 - 3) < 1.9;
  };
  let dawn = false, rain = false, on = false, last = new Float32Array(9).fill(9e9);
  const V3 = new Vector3();
  const pack = () => {
    const c = E.ctx.camera;
    c.updateMatrixWorld();
    const m = c.matrixWorldInverse.elements, e = c.projectionMatrix.elements, p0 = e[0], p5 = e[5], H2 = (E.ctx.renderer.domElement.height || 900) * 0.5 * p5, o = V3.setFromMatrixPosition(c.matrixWorld), inside = o.x > 0.3 && o.x < 64 && o.z > 0 && o.z < 53.4 && o.y < 22, tm = time2.value;
    for (const q of sets) q.n = 0;
    const put = (q, a, x) => {
      q.a.set(a, q.n * CAP);
      q.n++;
    };
    for (const p of P2) {
      if (!dawn && !p.night) continue;
      let x = p.x;
      if (p.act === 7) {
        x += tm * p.lean + 74;
        x -= Math.floor(x / 141) * 141 + 74;
      }
      const y = p.y + 1, z = p.z, w = -(m[2] * x + m[6] * y + m[10] * z + m[14]);
      if (w < 1) continue;
      if (Math.abs(m[0] * x + m[4] * y + m[8] * z + m[12]) * p0 > w + 1.4 * p0) continue;
      if (inside && !open(o, x, y + 0.4, z)) continue;
      const q = T[p.k], r2 = p.row, s = H2 / w;
      if (r2 < 2 || r2 === 2 && p.act === 7) put(q[5], p.rec);
      if (Math.abs(m[1] * x + m[5] * y + m[9] * z + m[13]) * p5 > w + 1.7 * p5) continue;
      const t = dawn && !p.kid ? r2 < 3 ? s > 120 ? 0 : s > 44 ? 1 : s > 14 ? 2 : 5 : p.far ? s > 44 ? 1 : 3 : r2 < 5 ? s > 80 ? 1 : s > 44 ? 2 : 3 : s > 80 ? 2 : s > 44 ? 3 : 4 : s > 120 && r2 < 3 ? 0 : s > 44 ? 1 : s > 14 ? 2 : 5;
      put(q[t === 5 ? 6 : t], p.rec);
      for (const [h, a] of p.hat) if (!rain || h !== UQ4) put(h, a);
      if (rain && p.um && !p.kid) {
        put(uq, p.um);
        if (r2 < 3) put(uR, p.um);
      }
    }
    tris = [0, 0];
    for (const q of sets) {
      q.g.instanceCount = q.n;
      q.m.visible = q.n > 0;
      if (q.n) {
        q.ib.clearUpdateRanges();
        q.ib.addUpdateRange(0, q.n * CAP);
        q.ib.needsUpdate = true;
      }
      tris[q.ly ? 1 : 0] += q.n * q.tri;
    }
  };
  for (const k in T) {
    const g = new InstancedBufferGeometry(), s0 = T[k][5].g;
    for (const a of ["position", "normal", "p1", "p2", "n1", "so"]) g.setAttribute(a, s0.attributes[a]);
    g.setIndex(s0.index);
    T[k].push(pool(g, mat, T[k][5].a.length / CAP, 0));
  }
  let want = 0, cur = 0;
  const UQ4 = [...sets].find((q) => q.umb);
  const st = (n) => {
    rain = n === "rain";
    dawn = n === "dawn" || rain;
    runs = null;
    for (const q of RS) q.m.visible = false;
    const out = n === "river" || n === "night" || n === "inside" || n === "breach" || n === "dusk" || n === "lamp" || n === "black";
    CK.night.value = dawn ? 0 : 1;
    group.visible = on = dawn || out;
    last.fill(9e9);
    if (!dawn) {
      want = cur = 0;
      CK.clap.value = 0;
    }
  };
  console.log("[\u573A\u666F] \u5BF9\u5CB8", P2.length + " \u4EBA");
  return { run(L) {
    runs = L;
    if (!L) for (const q of RS) q.m.visible = false;
  }, group, n: P2.length, get tris() {
    return tris;
  }, clap(k) {
    want = cl2(k * 1.03);
  }, state: st, update(dt) {
    dT.value = Math.min(0.1, Math.max(0, E.ctx.time - time2.value));
    time2.value = E.ctx.time;
    cur += (want - cur) * (1 - Math.exp(-dt * 1.6));
    CK.clap.value = cur;
    if (!on) return;
    if (runs) RS.forEach((q, i) => {
      const o = runs[i];
      q.m.visible = !!o?.on;
      if (!q.m.visible) return;
      const p = q.p, tm = time2.value;
      p.lean = o.s * 0.42;
      p.act = o.s ? 7 : 1;
      p.yaw = o.s ? o.s > 0 ? -Math.PI / 2 : Math.PI / 2 : o.talk ? -2.6 + Math.sin(tm * 5) * 0.25 : 0;
      q.a.set(rec({ ...p, x: 0 }));
      if (o.s) {
        const w = ((tm * p.lean + 74) % 141 + 141) % 141 - 74;
        q.a[0] = o.x - w;
      } else q.a[0] = o.x;
      q.ib.clearUpdateRanges();
      q.ib.needsUpdate = true;
      q.g.instanceCount = 1;
    });
    const c = E.ctx.camera;
    c.updateMatrixWorld();
    const m = c.matrixWorld.elements, L = last, d = Math.abs(m[12] - L[0]) + Math.abs(m[13] - L[1]) + Math.abs(m[14] - L[2]), a = Math.abs(m[8] - L[3]) + Math.abs(m[9] - L[4]) + Math.abs(m[10] - L[5]);
    if (d > 0.3 || a > 8e-3 || Math.abs(c.projectionMatrix.elements[5] / L[6] - 1) > 0.01 || Math.abs(E.ctx.time - L[7]) > 0.6) {
      L.set([m[12], m[13], m[14], m[8], m[9], m[10], c.projectionMatrix.elements[5], E.ctx.time]);
      pack();
    }
  } };
}

// src/world/rel/things.js
var soft = (n, p) => p.catch((e) => {
  console.warn("[\u573A\u666F] " + n + " \u6CA1\u8D77\u6765", String(e?.stack || e).slice(0, 400));
  return null;
});
async function makeThings(E) {
  const [st, col, cr] = await Promise.all([soft("stage.js", /*again*/__again(()=>import("./stage-QCTW4G3P.js")/*again*/).then((m) => m.makeStage(E))), soft("\u584C", makeColl(E)), soft("\u4EBA\u7FA4", makeCrowd(E))]);
  const noop = () => {
  };
  E.ctx.bus.on("blast", () => col?.blast());
  return { stage: st, props: st?.props || {}, crowd: cr || { clap: noop }, collapse: col || { t: 0, on: false, start: noop }, plug: noop, shell() {
    col?.shell();
  }, state(s, c) {
    st?.state?.(s, c);
    col?.state(s);
    cr?.state(s);
  }, update(dt, t) {
    st?.update?.(dt, t);
    col?.update(dt);
    cr?.update(dt, t);
  } };
}

// src/world/rel/pvs.js
var CELL = 2.5;
var FLH = 4.4;
var SEG = { x0: -90, w: 10, n: 20 };
var keyOf = (x, y, z) => {
  const f = Math.round((y - 1.4) / FLH);
  return Math.abs(y - (f * FLH + 1.25)) > 0.72 || f >= 0 && f < 3 && x > 18.5 && x < 26 && z > 2.5 && z < 13 ? null : Math.floor(x / CELL) + "," + f + "," + Math.floor(z / CELL);
};
async function loadPVS(net, n) {
  let b;
  try {
    b = await net.get("assets/world/pvs.bin", { p: 3 });
  } catch {
    return null;
  }
  const u = b instanceof Uint8Array ? b : new Uint8Array(b), dv = new DataView(u.buffer, u.byteOffset, u.byteLength), hl = dv.getUint32(0, true), h = JSON.parse(new TextDecoder().decode(u.subarray(4, 4 + hl)));
  if (h.n !== n) {
    console.warn("[\u573A\u666F] \u53EF\u89C1\u8868\u548C\u51E0\u4F55\u5BF9\u4E0D\u4E0A,\u4E0D\u7528", h.n, n);
    return null;
  }
  const W = h.w, S2 = u.subarray(4 + hl);
  const T = {};
  for (const k in h.t) T[k] = new Map(Object.entries(h.t[k]));
  return { bits: (set, x, y, z) => {
    const k = keyOf(x, y, z), i = k == null ? null : T[set]?.get(k);
    return i == null ? null : S2.subarray(i * W, i * W + W);
  }, n };
}

// src/world/rel/world.js
var FHv = 4.4;
var V2 = Vector3;
var clamp2 = (x, a, b) => Math.max(a, Math.min(b, x));
var lerp = (a, b, k) => a + (b - a) * k;
var sm2 = (a, b, x) => {
  const t = clamp2((x - a) / (b - a), 0, 1);
  return t * t * (3 - 2 * t);
};
var LMP = [1, 0.52, 0.19];
var FIR = [1, 0.47, 0.17];
var ST = {
  street: { b: 0, body: 0.7, flr: [0.27, 0.39, 0.57, 0.19], cool: 1, coolC: [0.7, 0.96, 1.34], ch: [0.95, 0.05, 1.15, 0.5], hg: 0.75, sil: 0.8, sc: 1, gnd: 3.2, plume: 1, af: [0.75, 0.85, 0.45, 0.25], clump: 0.62, smk: [22e-4, 36e-4, 58e-4], e: 1.08, fog: 55e-4, fogH: 7, ink: 0.02, neon: 1, lit: 1, wet: 0.22, warm: 0, vig: 0.36, pc: [0.36, 0.4, 0.52], ac: [0.42, 0.62, 0.98], fire: 0.7, key: 0.5, up: 1.5, fill: [0.058, 0.07, 0.096], fill2: [0.055, 0.038, 0.024], flick: 0.2, cold: [0.36, 0.49, 0.76], nk: 0.9, sz: 0.8 },
  river: { b: 0, af: [0.1, 0.25, 0, 0], plume: 0.4, cool: 0.5, fl: 0.75, e: 2.6, fog: 11e-4, fogH: 5, ink: 0.02, neon: 1, lit: 1, wet: 0, warm: 0, vig: 0.34, pc: [0.26, 0.32, 0.46], ac: [0.5, 0.7, 1], fill: [0.01, 0.013, 0.019], flick: 0.05, cold: [0.1, 0.14, 0.22], sz: 4 },
  night: { b: 0, flr: [0.04, 0.06, 0.095, 0.045], rim: [0.12, 0.2, 0.34], cool: 0.45, coolC: [0.7, 0.96, 1.34], ch: [0.95, 0.014, 0.17, 0], sc: 0.9, hg: 0.8, inD: 0.95, plume: 1, af: [0.55, 0.45, 0.2, 0.02], smk: [1e-3, 16e-4, 26e-4], e: 4.2, key: 0.23, fire: 0.13, sk: 0.36, up: 1.35, body: 2.3, fl: 0.26, fa: 0.25, sat: 1.08, oliv: 0.12, fog: 13e-4, fogH: 7, ink: 0.016, clump: 0.7, neon: 1, lit: 1, wet: 0.16, warm: 0, vig: 0.36, pc: [1, 0.98, 1], ac: [0.62, 0.8, 1.1], fill: [0.042, 0.062, 0.098], fill2: [0.012, 8e-3, 4e-3], ok: 0.1, nk: 1, flick: 0.06, cold: [0.15, 0.27, 0.5], sz: 2 },
  breach: { b: 1, flr: [0.13, 0.19, 0.29, 0.11], rim: [0.12, 0.19, 0.33], cool: 1, coolC: [0.64, 0.95, 1.44], ch: [0.95, 0.05, 0.95, 0.3], inD: 0.6, hg: 0.7, sil: 1, alb: 0.24, sc: 1, gnd: 1.6, plume: 1, plIn: 0.5, af: [0.8, 0.8, 0.22, 0.8], smk: [18e-4, 3e-3, 48e-4], e: 2, fire: 1.25, sk: 0.9, ok: 0.4, body: 1.2, up: 1, fl: 0.55, sat: 1.26, oliv: 0.1, fog: 45e-4, fogH: 8, ink: 0.012, neon: 1, lit: 1, wet: 0.3, warm: 0, vig: 0.36, dust: 0.1, air: 0.034, pc: [0.46, 0.43, 0.5], ac: [0.55, 0.8, 1.25], ao: [0.33, 0.58, 1.05], nk: 1, key: 0.4, fill: [0.026, 0.038, 0.06], flick: 0.06, clump: 1, cold: [0.15, 0.26, 0.48], tint: [1, 1, 1], sz: 1.6 },
  dawn: { b: 2, cool: 0.45, coolC: [0.8, 0.97, 1.22], rim: [2.6, 1.55, 0.85], fd: [0.72, 0.22, 0.62], kair: 3.5, clump: 0.7, af: [0.02, 0.3, 0.15, 0.5], plume: 0.8, plIn: 0.3, smk: [0.02, 0.024, 0.03], pc: [3.5, 4.1, 5.1], ok: 0.25, e: 1.05, fog: 34e-4, fogH: 13, ink: 0.019, key: 0.34, up: 1.15, body: 0.4, sat: 1.22, fill: [0.17, 0.21, 0.28], ac: [0.9, 1, 1.12], tint: [0.97, 1, 1.05], neon: 0.02, lit: 0.05, wet: 0, warm: 0, vig: 0.28, dust: 0.17, air: 8e-3, mist: 0.03, dawn: 1, sz: 5 },
  // —— 第二夜的四个光景(ch2):都按塌后处理。wk 烘光的份量;outC 屋外的颜色;near/nr 近处的冷边光;rf 河里的火;redK 天和街的暗红
  dusk: { ch2: 1, b: 1, wk: 0.3, dusk: 1, el: 8.8, az: 14, ct: 1.14, pn: 1.22, gn: 1.97, kc: [0.155, 0.06], ki: 5600, ka: 1.15, lowF: [0.05, 0.076, 0.13], flr: [0.12, 0.15, 0.215, 0.1], rim: [1.7, 0.27, 0.08], fd: [-0.95, 0.14, 0.24], cool: 0.7, coolC: [0.74, 0.94, 1.3], ch: [0.8, 0.03, 0.5, 0.3], inD: 0.75, hg: 0.75, sil: 0.8, alb: 0.24, sc: 0, gnd: 0.5, plume: 0.35, plIn: 0.3, af: [0.3, 0.3, 0.1, 0.2], smk: [0.01, 6e-3, 6e-3], e: 1.55, fire: 0.3, sk: 0.85, ok: 0.75, body: 0.9, up: 1.15, fl: 0.22, sat: 1.2, oliv: 0.06, fog: 24e-4, fogH: 9, ink: 0.015, neon: 0, lit: 0.3, wet: 0.1, warm: 0, vig: 0.34, pc: [0.62, 0.56, 0.6], ac: [0.62, 0.8, 1.15], ao: [1.2, 0.62, 0.45], nk: 1, key: 0.36, fill: [0.05, 0.062, 0.094], fill2: [0.06, 0.016, 6e-3], flick: 0.03, clump: 0.85, cold: [0.13, 0.16, 0.24], sz: 1.1, outC: [1, 0.72, 0.62] },
  lamp: { ch2: 1, b: 1, wk: 0.16, flr: [0.17, 0.24, 0.37, 0.16], rim: [0.1, 0.16, 0.28], fd: [0.05, 0.12, 1], cool: 1, coolC: [0.64, 0.95, 1.44], ch: [0.95, 0.05, 0.95, 0.3], inD: 0.55, hg: 0.7, sil: 1, alb: 0.24, sc: 1, gnd: 0.6, plume: 0, plIn: 0.2, af: [0.25, 0.25, 0.06, 0.06], smk: [14e-4, 22e-4, 36e-4], e: 2.9, fire: 0.42, sk: 0.55, ok: 0.4, body: 1.3, up: 1.1, fl: 0.35, sat: 1.2, oliv: 0.1, fog: 22e-4, fogH: 8, ink: 0.013, neon: 0.58, lit: 0.9, wet: 0.24, warm: 0, vig: 0.36, pc: [0.62, 0.6, 0.7], ac: [0.55, 0.8, 1.25], ao: [0.4, 0.6, 1], nk: 1, key: 0.34, fill: [0.024, 0.036, 0.058], fill2: [6e-3, 6e-3, 8e-3], flick: 0.05, clump: 0.8, cold: [0.12, 0.22, 0.42], sz: 1.6, rf: 0.55, redK: 0.18, redOff: 1, mr: 1 },
  black: { ch2: 1, b: 1, acap: 0.08, wk: 0.1, flr: [0.05, 0.068, 0.104, 0.06], rim: [0.115, 0.145, 0.205], fd: [0.1, 0.15, 1], near: [0.4, 0.57, 0.83], nr: [1.6, 3.7], cool: 1, coolC: [0.7, 0.95, 1.34], ch: [0.95, 0.02, 0.4, 0.3], inD: 0.55, hg: 0.7, sil: 1, alb: 0.24, sc: 1, gnd: 0.6, plume: 0, plIn: 0.1, af: [0.12, 0.12, 0.04, 0.03], smk: [12e-4, 16e-4, 24e-4], ct: 1.08, pn: 1.12, gn: 1.4, skr: [5e-3, 3e-3, 3e-3], kI: 240, dK: 2.4, gK: 0.8, wK: 0.9, mr: 1, e: 2.6, e0: 1, eT: 6, fire: 0.5, sk: 0.6, ok: 0.85, body: 1, up: 1, fl: 0.38, sat: 1.18, oliv: 0.06, fog: 22e-4, fogH: 8, ink: 0.011, neon: 1, lit: 1, wet: 0.24, warm: 0, vig: 0.26, pc: [0.55, 0.55, 0.62], ac: [0.6, 0.8, 1.2], ao: [1, 0.3, 0.18], nk: 1, key: 0.4, fill: [0.02, 0.029, 0.045], fill2: [0.012, 32e-4, 16e-4], flick: 0.05, clump: 0.7, cold: [0.055, 0.09, 0.155], sz: 1.6, rf: 1, redK: 1, outC: [1.15, 0.4, 0.27] },
  rain: { ch2: 1, b: 2, acap: 0.12, grey: 1, cool: 0.45, coolC: [0.84, 0.98, 1.16], rim: [0.5, 0.56, 0.66], fd: [0.15, 0.55, 0.8], clump: 0.6, af: [0.02, 0.1, 0.05, 0.3], plume: 0.5, plIn: 0.2, smk: [0.022, 0.024, 0.028], pc: [1.55, 1.72, 1.92], inD: 1.5, ok: 0.36, e: 1.12, fog: 62e-4, fogH: 16, ink: 0.012, key: 0.34, up: 1.15, body: 0.45, sat: 1, fill: [0.56, 0.61, 0.69], ac: [0.92, 1, 1.08], tint: [0.97, 1, 1.04], neon: 0, lit: 0, wet: 0.42, warm: 0, vig: 0.28, dust: 0.1, air: 4e-3, mist: 0.05, dawn: 1, sz: 5 }
};
ST.inside = ST.night;
var AFTER = /* @__PURE__ */ new Set(["breach", "dawn", "dusk", "lamp", "black", "rain"]);
function pierGap(CHK) {
  const S2 = [];
  for (const m of CHK) {
    if (m.name !== "trim") continue;
    const P2 = m.geometry.attributes.position;
    for (let i = 0; i < P2.count; i++) {
      const x = P2.getX(i), y = P2.getY(i), z = P2.getZ(i);
      if (Math.abs(x - 8) < 0.38 && z > 53.85 && z < 54.2 && y < 3.7) S2.push([P2, i, x, y, z]);
      else if (Math.abs(x - 16) < 0.38 && z > 53.85 && z < 54.2 && y < 3.42) {
        P2.setY(i, 3.42);
        P2.needsUpdate = true;
      }
    }
  }
  let now = false;
  return (v) => {
    if (v === now) return;
    now = v;
    for (const [P2, i, x, y, z] of S2) {
      P2.setXYZ(i, x, v ? 3.72 : y, z);
      P2.needsUpdate = true;
    }
  };
}
function frameProud(CHK) {
  const d = 6e-3, nr = (a, b) => Math.abs(a - b) < 8e-4;
  for (const m of CHK) {
    if (m.name === "road") {
      const P3 = m.geometry.attributes.position;
      for (let i = 0; i < P3.count; i++) {
        if (nr(P3.getZ(i), 54.02)) P3.setZ(i, 53.97);
        if (nr(P3.getX(i), -0.02) && P3.getZ(i) > -0.1 && P3.getZ(i) < 54.1) P3.setX(i, 0.03);
      }
      P3.needsUpdate = true;
    }
    if (m.name !== "frames") continue;
    const P2 = m.geometry.attributes.position;
    for (let i = 0; i < P2.count; i++) {
      const x = P2.getX(i), y = P2.getY(i), z = P2.getZ(i);
      if (z > 53.4 && z < 54.1 && x > 13.8 && x < 17.7 && y < 3.6) {
        if (nr(x, 14)) P2.setX(i, 14 + d);
        else if (nr(x, 17.5)) P2.setX(i, 17.5 - d);
        if (nr(y, 3.4)) P2.setY(i, 3.4 - d);
      } else if (x > -0.1 && x < 0.55 && z > 9.4 && z < 10.6 && y < 1.1) {
        if (nr(z, 9.55)) P2.setZ(i, 9.55 + d);
        else if (nr(z, 10.45)) P2.setZ(i, 10.45 - d);
        if (nr(y, 0.95)) P2.setY(i, 0.95 - d);
      }
    }
    P2.needsUpdate = true;
  }
}
function quayGap(CHK) {
  const L = [];
  for (const m of CHK) {
    if (m.name !== "quay") continue;
    const P2 = m.geometry.attributes.position, I = m.geometry.index.array, n = P2.count, f = new Int32Array(n).map((_, i) => i), key = /* @__PURE__ */ new Map(), root = (i) => {
      while (f[i] !== i) i = f[i] = f[f[i]];
      return i;
    };
    for (let i = 0; i < n; i++) {
      const k = Math.round(P2.getX(i) * 500) + "," + Math.round(P2.getY(i) * 500) + "," + Math.round(P2.getZ(i) * 500), q = key.get(k);
      if (q === void 0) key.set(k, i);
      else f[root(i)] = root(q);
    }
    for (let i = 0; i < I.length; i += 3) {
      const a = root(I[i]);
      f[root(I[i + 1])] = a;
      f[root(I[i + 2])] = a;
    }
    const B2 = /* @__PURE__ */ new Map();
    for (let i = 0; i < n; i++) {
      const r = root(i), x = P2.getX(i), y = P2.getY(i), z = P2.getZ(i);
      let b = B2.get(r);
      if (!b) B2.set(r, b = [1e9, 1e9, -1e9, -1e9, 1e9, -1e9, []]);
      b[0] = Math.min(b[0], x);
      b[1] = Math.min(b[1], y);
      b[2] = Math.max(b[2], x);
      b[3] = Math.max(b[3], y);
      b[4] = Math.min(b[4], z);
      b[5] = Math.max(b[5], z);
      b[6].push(i);
    }
    const hit = [...B2.values()].filter((b) => {
      const c = (b[0] + b[2]) / 2;
      return b[1] > 0.05 && b[4] > 64.8 && b[5] < 66.5 && c > 4.3 && c < 7.7 && b[2] - b[0] < 4;
    });
    globalThis.__qb = [...B2.values()].filter((b) => b[2] > 2 && b[0] < 11 && b[3] > 0.1).map((b) => b.slice(0, 6).map((v) => +v.toFixed(2)).join(" ") + " n" + b[6].length);
    const ids = hit.flatMap((b) => b[6]);
    if (ids.length) L.push({ P: P2, ids, src: ids.map((i) => [P2.getX(i), P2.getY(i), P2.getZ(i)]) });
  }
  let now = false;
  return (v) => {
    if (v === now) return;
    now = v;
    for (const q of L) {
      q.ids.forEach((i, k) => v ? q.P.setXYZ(i, 6, -0.3, 65.7) : q.P.setXYZ(i, ...q.src[k]));
      q.P.needsUpdate = true;
    }
  };
}
async function create(ctx) {
  const { scene, camera, renderer, level: L, bus } = ctx, base = "assets/world/", q = ctx.q, hi = q === "high" || q === "ultra", t0 = performance.now(), log2 = (s) => console.log("[\u573A\u666F]", ((performance.now() - t0) / 1e3).toFixed(1), s);
  S.fxv = FXV.on = !!renderer.backend.isWebGPUBackend && q !== "low";
  scene.background = null;
  scene.fog = null;
  const net = ctx.net, PB = {}, [, G] = await Promise.all([Promise.all([loadTex(renderer, net), loadFlame(net)]), loadGeo(net), loadProbes(net, "N").then((o) => {
    PB.N = o;
  })]), CO = [], PR = [];
  const setPB = (s) => {
    const i = "NBD".indexOf(s), o = PB[s];
    if (i < 2) {
      CO[i] = o.co;
      CO[2 + i] = o.ci;
    }
    PR[i] = o.po;
    PR[3 + i] = o.pi;
  };
  setPB("N");
  net.seg("in", layerFiles("later"), () => moreTex(net));
  for (const [k, p] of [["B", 30], ["D", 44]]) net.seg(k, [...G.files(k), `assets/pk/w_p${k}.pk`], () => Promise.all([G.more(k, p), loadProbes(net, k, p).then((o) => {
    PB[k] = o;
    setPB(k);
    if ("NBD"[cur.b] === k) setProbe(cur.b);
  })]));
  if (ctx.url.get("tex") === "2k" || hi && ctx.url.get("tex") !== "1k") net.seg("big", layerFiles("all", 2), () => bigTex(renderer, net));
  log2("\u8D34\u56FE\u548C\u51E0\u4F55 \u70D8\u5149 " + G.baked.join());
  const light = new WorldLight();
  light.layers.enable(2);
  scene.add(light);
  const key = new SpotLight(16777215, 0, 0, 0.6, 0.35, 2);
  key.castShadow = true;
  key.shadow.mapSize.setScalar(hi ? 2048 : 1024);
  key.shadow.camera.near = 0.5;
  key.shadow.camera.far = 200;
  key.shadow.camera.layers.set(0);
  key.shadow.camera.layers.enable(3);
  key.shadow.bias = -8e-4;
  key.shadow.normalBias = 0.01;
  key.layers.enable(2);
  if (renderer.backend.isWebGPUBackend && q !== "low") key.shadow.filterNode = softShadow;
  else key.shadow.radius = 2.5;
  scene.add(key, key.target);
  const water = makeWater(hi ? 0.6 : 0.45);
  scene.add(water);
  const mats = { uber: uberMaterial({ stat: true }), scar: uberMaterial({ stat: true, scar: true }), road: uberMaterial({ stat: true, refl: water.refl }), win: windowMaterial(), sign: signMaterial(), glow: glowMaterial(), ember: emberMaterial(), dyn: uberMaterial({}), prop: uberMaterial({ prop: true }) }, grp = {};
  const put = (g, o) => {
    (grp[g] || (grp[g] = [])).push(o);
  };
  const SHC = /^(w_|stubs$|bits1$|gates|h1_in$)/, RW = new Set(G.chunks.filter((c) => /^w_/.test(c.n)).map((c) => c.n.slice(2)));
  const shadowOf = (m, g) => {
    const h = new Mesh(weld(m.geometry, 0.07), SHM);
    h.name = "\u5F71_" + m.name;
    h.layers.set(3);
    h.castShadow = true;
    h.matrixAutoUpdate = false;
    scene.add(h);
    put(g, h);
    if (/^w_/.test(m.name)) ruinS.push(h);
  };
  const ruinS = [], SHM = new MeshBasicNodeMaterial();
  const FLR = { h0: 0, h0e: 0, h1b: 1, h1e: 1, h2b: 2, h2e: 2 }, rooms = [[], [], []], CHK = [], SIGNL = [];
  for (const c0 of G.chunks) for (const geo of c0.geos) {
    const c = { ...c0, geo };
    const m = new Mesh(c.geo, c.n === "road" ? mats.road : /^(west_[ab]|south_[ag]|north|cols|cols2|cols3|gap_rim)$/.test(c.n) ? mats.scar : mats[c.k] || mats.uber);
    m.name = c.n;
    m.userData.g = c.g;
    m.userData.lm = 0;
    CHK.push(m);
    if (SHC.test(c.n)) shadowOf(m, c.g);
    m.receiveShadow = true;
    m.matrixAutoUpdate = false;
    if (c.r && c.n !== "gaslamp_g") m.layers.enable(2);
    if (c.k === "sign") {
      m.renderOrder = 3;
      tagSigns(c.geo, SIGNL);
    }
    scene.add(m);
    put(c.g, m);
    if (c.g === "static" && FLR[c.z] !== void 0 && !/^(floor|cols)/.test(c.n)) {
      rooms[FLR[c.z]].push(m);
      m.userData.room = 1;
    }
  }
  frameProud(CHK);
  const qgap = quayGap(CHK), pgap = pierGap(CHK);
  const LOD = makeLod(ctx, CHK, G, net);
  const near2 = (x, z, x0, x1, z0, z1, d) => x > x0 - d && x < x1 + d && z > z0 - d && z < z1 + d;
  const PV = ctx.url.get("pvs") === "0" ? null : await loadPVS(net, CHK.length);
  for (const m of CHK) m.userData.lm = m.layers.mask;
  let pvK = null, crowdM = null, rvSee = true;
  const RV = CHK.map((m, i) => /^(bank_|bridge|boats)/.test(m.name) ? i : -1).filter((i) => i >= 0);
  const pvs = () => {
    if (!PV) return;
    const c = camera.position, st = AFTER.has(name) ? "b" : "a", B2 = api.pvsOn && !ctx.cine?.on ? PV.bits(st, c.x, c.y, c.z) : null;
    if (B2 === pvK) return;
    pvK = B2;
    rvSee = !B2 || RV.some((i) => B2[i >> 3] >> (i & 7) & 1);
    for (let i = 0; i < CHK.length; i++) {
      const m = CHK[i];
      m.layers.mask = !B2 || B2[i >> 3] >> (i & 7) & 1 ? m.userData.lm : 0;
    }
    const n = CHK.length, seg = (k) => B2[n + k >> 3] >> (n + k & 7) & 1;
    crowdM ||= (() => {
      const L3 = [];
      scene.traverse((o) => {
        if (/^crowd/.test(o.name) && o.isMesh) {
          if (o.isInstancedMesh && !o.boundingBox) o.computeBoundingBox();
          const b = o.boundingBox || o.geometry.boundingBox;
          if (b) L3.push([o, o.layers.mask, Math.floor((b.min.x + o.position.x - SEG.x0) / SEG.w), Math.floor((b.max.x + o.position.x - SEG.x0) / SEG.w)]);
        }
      });
      return L3;
    })();
    for (const [o, lm, a, b] of crowdM) {
      let v = !B2;
      for (let k = a; k <= b && !v; k++) v = k < 0 || k >= SEG.n || !!seg(k);
      o.layers.mask = v ? lm : 0;
    }
  };
  const roomVis = () => {
    const { x, y, z } = camera.position, op = AFTER.has(name), inn = x > -0.6 && x < 28 && z > -0.6 && z < 54.6 && y < 14;
    const f = Math.floor((y - 0.2) / L.FH), hole = near2(x, z, 7, 11, 30, 34, 9) || near2(x, z, 20, 25, 4, 12, 8) || op;
    for (let i = 0; i < 3; i++) {
      const v = inn ? i === f || Math.abs(i - f) === 1 && hole : i < 2 && (z > 52 && x > -25 && x < 60 && z < 100 || op && x > -32 && z > 5);
      for (const m of rooms[i]) m.visible = v;
    }
    water.seen = rvSee && !((name === "night" || name === "breach" || name === "dusk") && U.hole.value < 0.5 && x > 0.3 && x < 26 && z > 0 && z < 53.3 && y < 3.9 || name === "street" && x < -56 && z < -2);
  };
  {
    const pm = new MeshBasicNodeMaterial({ shadowSide: BackSide }), unit = new BoxGeometry(1, 1, 1), by = {};
    for (const b of L.BOX) if (!/ground|riverbed|rail|pile/.test(b.part || "") && !RW.has(b.part)) (by[b.g] || (by[b.g] = [])).push(b);
    for (const g in by) {
      const im = new InstancedMesh(unit, pm, by[g].length), M = new Matrix4();
      by[g].forEach((b, i) => {
        const c = b.min.map((v, j) => (v + b.max[j]) / 2), d = b.min.map((v, j) => b.max[j] - v), th = Math.min(...d), col = /^col/.test(b.id);
        for (let j = 0; j < 3; j++) if (d[j] < th + 0.02 || col && j !== 1) d[j] = Math.max(0.04, d[j] - 0.08);
        else d[j] += 0.014;
        if (b.part === "west" && b.max[0] < 0.5) {
          c[0] = 0.1;
          d[0] = 0.12;
          d[1] = b.max[1] - b.min[1] + 0.014;
          d[2] = b.max[2] - b.min[2] + 0.014;
        }
        if (b.part === "south" && b.max[2] < 54.1) {
          c[2] = 53.9;
          d[2] = 0.12;
          d[0] = b.max[0] - b.min[0] + 0.014;
          d[1] = b.max[1] - b.min[1] + 0.014;
        }
        im.setMatrixAt(i, M.makeScale(...d).setPosition(...c));
      });
      im.layers.set(3);
      im.castShadow = true;
      im.frustumCulled = false;
      scene.add(im);
      put(g, im);
    }
    for (const r of L.RAMP) {
      const f = (x, z) => r.axis === "x" ? r.yx0 + (r.yx1 - r.yx0) * (x - r.x0) / (r.x1 - r.x0) : r.yz0 + (r.yz1 - r.yz0) * (z - r.z0) / (r.z1 - r.z0), qd = [[r.x0, r.z0], [r.x0, r.z1], [r.x1, r.z1], [r.x1, r.z0]].flatMap(([x, z]) => [x, f(x, z) - 0.06, z]);
      const g = new BufferGeometry();
      g.setAttribute("position", new Float32BufferAttribute(qd, 3));
      g.setIndex([0, 1, 2, 0, 2, 3, 2, 1, 0, 3, 2, 0]);
      g.computeVertexNormals();
      const m = new Mesh(g, pm);
      m.layers.set(3);
      m.castShadow = true;
      scene.add(m);
      put(r.g || "static", m);
    }
  }
  const show = (g, v) => (grp[g] || []).forEach((m) => m.visible = v), hasSg = !!grp.sgap?.some((m) => m.name);
  const sky = makeSky();
  scene.add(sky);
  const smokeL = [...G.meta.far.map((f, i) => [f[0], f[1] - 5, f[2], 26 + f[3] * 0.14, 95 + f[3] * 0.5, 1.1]), [-64, 0, -30, 18, 60, 0.9], [-20, 0, 24, 14, 46, 0.8]];
  const smoke = makeSmoke(smokeL);
  scene.add(smoke);
  const smK = smoke.geometry.attributes.ia, smK0 = smK.array.slice(), smokeDusk = (v) => {
    for (const [i, k] of [[4, 0.5], [5, 0], [11, 0], [13, 0]]) smK.array[i * 4 + 3] = smK0[i * 4 + 3] * (v ? k : 1);
    smK.needsUpdate = true;
  };
  const fires = G.meta.fires || [], RF = (i) => i === 4 || i === 16 || i === 18, flames = makeFlames(fires.flatMap((f, i) => RF(i) ? [{ ...f, b: 0.22, h: f.h * 1.12, w: 1.25, sp: 1.2, cut: 0.8 }, { ...f, p: [f.p[0] + 0.35, f.p[1], f.p[2] - 0.3], b: 0.15, h: f.h * 0.78, w: 1.35, sp: 0.9, cut: 0.9 }] : [{ ...f, b: i === 10 ? 1.3 : f.p[1] < 0.6 ? 0.1 : f.p[1] - 0.05, h: i === 10 ? f.h * 1.7 : f.h * 1.12 }]));
  scene.add(flames);
  const farF = makeFlames((G.meta.far || []).map((f) => ({ p: [f[0], f[1] - 4, f[2]], h: 7 + f[3] * 0.05, w: 6 + f[3] * 0.05, b: f[1] - 5 })), { per: 12 });
  farF.K.value = 0.8;
  farF.layers.enable(2);
  scene.add(farF);
  const fireL = fires.map((f, i) => light.add({ p: [f.p[0], f.p[1] + f.h * 0.45, f.p[2]], c: FIR.map((v) => v * f.k), r: Math.sqrt(f.k) * 1.5, fl: i + 1 })), lampL = (G.meta.lamps || []).map((l, i) => light.add({ p: l.slice(0, 3), c: LMP.map((v) => v * l[3] * 6.5), r: 9.5, fl: i + 40, fk: 0.06, lamp: true }));
  const thr = makeThreshold(mats.prop);
  scene.add(thr);
  const brF = [{ p: [-6, 0.3, 35.5], h: 2.4, k: 220, w: 1.6 }, { p: [-3.6, 0.3, 25.6], h: 2, k: 150, w: 1.5 }, { p: [2.6, 0.02, 39.4], h: 0.95, k: 46, w: 0.9 }, { p: [5.4, 0.02, 23], h: 0.75, k: 30, w: 0.8 }], brFl = makeFlames(brF.map((f) => ({ ...f, b: 0.05 })), { per: 12 });
  scene.add(brFl);
  const brL = brF.map((f, i) => light.add({ p: [f.p[0], f.p[1] + f.h * 0.5, f.p[2]], c: FIR.map((v) => v * f.k), r: i < 2 ? 15 : 8, fl: i + 70, on: false, pri: 2, air: i < 2 ? 0.09 : 0.25, dk: 0.4, baked: G.baked[1] }));
  brL.push(light.add({ p: [9.55, 0.32, 38.05], c: LMP.map((v) => v * 4.2), r: 7.5, fl: 75, fk: 0.1, on: false, pri: 2 }), light.add({ p: [10.4, 2.5, 29.6], c: LMP.map((v) => v * 5.5), r: 8, fl: 76, fk: 0.08, on: false, pri: 1.5 }));
  const holeF = makeFlames([{ p: [-64.75, 0.02, -7.95], h: 1, w: 0.55, b: 0.03 }, { p: [-64.4, 0.02, -7.5], h: 0.7, w: 0.5, b: 0.03 }], { per: 7 }), holeL = [light.add({ p: [-64.6, 0.62, -8.1], c: FIR.map((v) => v * 46), r: 6.5, fl: 81, fk: 0.16, on: false, pri: 4, air: 0.5 }), light.add({ p: [-64.9, 0.95, -8.35], c: FIR.map((v) => v * 60), r: 6.2, dir: [-1.45, -0.5, -1.55], cos: 0.8, fl: 82, fk: 0.16, on: false, pri: 4, air: 0.8 })];
  const laneF = makeFlames([{ p: [-43.15, 1.08, 30.3], h: 1.75, w: 0.62, b: 1 }, { p: [-43.35, 0.02, 29.1], h: 0.8, w: 0.5, b: 0.04 }, { p: [-45.45, 0.02, 35.6], h: 1.3, w: 0.5, b: 0.04 }], { per: 10 }), laneFL = [light.add({ p: [-43.7, 1.9, 29.5], c: FIR.map((v) => v * 170), r: 16, fl: 83, on: false, pri: 6, air: 0.3 }), light.add({ p: [-45.2, 0.9, 35.2], c: FIR.map((v) => v * 70), r: 10, fl: 84, on: false, pri: 3, air: 0.3 })];
  scene.add(holeF, laneF);
  let lfK = 0.3, lfT = 0.3;
  bus.on("lane", (e) => {
    lfT = e.k;
    if (e.now) lfK = e.k;
  });
  const neoL = [[4, [0.5, 2.6, 2.7], 3], [10, [2.9, 0.75, 1.2], 5], [16, [4.6, 0.7, 0.42], 2], [22, [0.45, 2.9, 1.35], 7]].map(([x, c, f]) => light.add({ p: [x, L.FH + 2.5, 55], c, r: 10.5, dir: [0, -0.4, -1], cos: 0.74, fl: f, fk: 0.05, on: false, pri: 2, air: 2.2 })), stL = light.add({ p: [21.4, 4.2, 4.5], c: [2.4, 3.6, 5.5], r: 11, dir: [0.02, -0.72, 1], cos: 0.76, on: false, pri: 7, air: 0.9 }), w3L = [22, 32, 42].map((z) => light.add({ p: [-1.4, 2 * L.FH + 3.1, z], c: [6, 9.2, 14], r: 13, dir: [1, -0.44, -0.12], cos: 0.9, on: false, pri: 4, air: 1.5 })), tgL = [light.add({ p: [1.02, 6.5, 42.05], c: [0.28, 0.64, 1.25], r: 5.5, on: false, pri: 9 }), light.add({ p: [1.32, 5.95, 44.35], c: [1.05, 0.52, 0.18], r: 5, fl: 77, fk: 0.1, on: false, pri: 9 })], laneL = light.add({ p: [-44.1, 4.2, 60], c: [30, 47, 74], r: 62, dir: [0, -0.055, -1], cos: 0.93, on: false, pri: 9, air: 5 });
  const lampM = (P2) => {
    const g = new SphereGeometry(1, 8, 8);
    g.scale(0.011, 0.026, 0.011);
    const m = new MeshBasicNodeMaterial();
    m.name = "wick";
    m.color.setRGB(9, 4.6, 1.5);
    const im = new InstancedMesh(g, m, P2.length);
    P2.forEach((p, i) => im.setMatrixAt(i, new Matrix4().makeTranslation(...p)));
    im.frustumCulled = false;
    im.name = "wick";
    scene.add(im);
    return im;
  };
  if (G.meta.lamps?.length) lampM(G.meta.lamps.map((l) => [l[0], l[1] - 0.02, l[2]]));
  const brW = lampM([[9.67, 0.12, 38.1], [10.4, 2.43, 29.6]]);
  const gasL = (G.meta.lights || []).filter((l) => l.near).map((l) => light.add({ p: l.p, c: l.c, r: 20, gas: true }));
  const flashes = Array.from({ length: 4 }, () => light.add({ p: [0, -50, 0], c: [1, 0.68, 0.36], r: 16, k: 0, pri: 3 }));
  let fi = 0;
  const flash = (p, cd, r, dec2 = 20, c, air = 1) => {
    const l = flashes[fi++ % 4];
    l.p.set(p.x, p.y, p.z);
    l.k = cd * Math.min(1.2, 2 / cur.e);
    l.r = r;
    l.dec = dec2;
    l.air = air;
    l.c = c || [1, 0.66, 0.34];
  };
  makeDrift(scene, light);
  const pt = makeParticles(scene, light), dec = makeDecals(scene, (o, d, m) => ctx.physics?.ray?.(o, d, m)), feet = makeFeet(scene, () => ctx.chars?.all), dbm = new MeshStandardNodeMaterial({ color: 6972507, roughness: 0.95 }), deb = makeDebris(scene, dbm), R = (a, b) => a + (b - a) * Math.random(), _v = new V2(), _p = new V2();
  const post = makePost(ctx, light, key);
  let BA = null, stT = 0, duskK = 0, duskT = 0;
  const SC0 = SUN.col.value.toArray(), SA0 = SUN.amb.value.toArray(), gasOff = gasL, gasM = CHK.filter((m) => m.name === "gaslamp_g");
  let cur = ST.night, name = "", w = [1, 0, 0], fl = null, sl = null, dustT = 0, plug = false, ex = cur.e;
  const sgOff = () => show("sgap", false);
  const FC = [flatCold(0.1, 0.08), flatCold(4e-3, 2e-3)];
  const setProbe = (i) => {
    const s = i;
    for (const [v, k] of [[light.coO, 0], [light.coI, 2]]) {
      const c = CO[k + Math.min(i, 1)];
      c ? v.set(c.t, c.mn, c.mx) : v.set(FC[k / 2], [-1, -1, -1], [1, 1, 1]);
    }
    const o = PR[s] || PR[0], n = PR[3 + s] || PR[3];
    if (o) light.outV.set(o.t, o.mn, o.mx, o.res);
    else {
      fillProbe(light.outT, i === 2 ? { sky: [2.1, 2.5, 3.1], ground: [0.35, 0.35, 0.36], dir: [0.7, 0.2, 0.3], dirCol: [0.9, 0.7, 0.55] } : { sky: [0.05, 0.05, 0.06], ground: [0.02, 0.016, 0.012], dir: [0, 0.2, 1], dirCol: [0.1, 0.06, 0.04] });
      light.outV.set(light.outT, [-110, -3, -70], [90, 24, 70], [2, 2, 2]);
    }
    if (n) light.inV.set(n.t, n.mn, n.mx, n.res);
    else {
      fillProbe(light.inT, i === 2 ? { sky: [0.1, 0.11, 0.13], ground: [0.07, 0.07, 0.075], dir: [0, 0.1, 1], dirCol: [0.35, 0.38, 0.42] } : { sky: [0.016, 0.014, 0.013], ground: [0.014, 0.012, 0.01] });
      light.inV.set(light.inT, [-0.2, -0.3, -0.2], [26.4, 13.5, 54], [2, 2, 2]);
    }
  };
  function setKey(o) {
    if (!o) {
      key.intensity = 0;
      A.keyK.value = 0;
      KEYC.value.setRGB(0, 0, 0);
      return;
    }
    key.position.set(...o.p);
    key.target.position.set(...o.t);
    key.angle = o.a;
    key.penumbra = o.pen ?? 0.35;
    key.color.setRGB(...o.c);
    key.intensity = o.i;
    key.distance = o.cut || 0;
    key.shadow.camera.near = o.near || 1;
    key.shadow.camera.far = o.far || 160;
    {
      const nr = o.near || 1, fr = o.far || 160, z = key.position.distanceTo(key.target.position);
      key.shadow.bias = -(key.shadow.filterNode ? 0.012 : 0.05) * fr * nr / (z * z * (fr - nr));
    }
    KS.near.value = o.near || 1;
    KS.pos.value.copy(key.position);
    U.keyP.value.copy(key.position);
    KEYP.value.copy(key.position);
    KEYC.value.setRGB(o.c[0] * o.i, o.c[1] * o.i, o.c[2] * o.i);
    KS.far.value = o.far || 160;
    KS.tan.value = Math.tan(o.a);
    KS.size.value = o.sz ?? cur.sz ?? 1;
    A.keyCol.value.setRGB(o.c[0] * o.i, o.c[1] * o.i, o.c[2] * o.i);
    A.keyK.value = o.air ?? 1;
    A.keyO.value = o.airO ?? 1;
    key.updateMatrixWorld();
    key.target.updateMatrixWorld();
  }
  function setState(s) {
    if (s === "plug") {
      plug = true;
      show("plug", true);
      TH.plug(true);
      return;
    }
    const c = ST[s] || ST.night;
    cur = c;
    name = api.state = s;
    water.mirror(s === "black" ? 0.25 : 0);
    const i = c.b;
    w = [+(i === 0), +(i === 1), +(i === 2)];
    const c2 = !!c.ch2, end = s === "dawn" || c2;
    light.w.value.set(...w).multiplyScalar(c.wk ?? 1);
    stT = 0;
    duskK = 0;
    light.outC.value.setRGB(...c.outC || [1, 1, 1]);
    light.nearC.value.setRGB(...c.near || [0, 0, 0]);
    light.nearR.value.set(...c.nr || [1.6, 3.8]);
    S.dusk.value = c.dusk || 0;
    smokeDusk(!!c.dusk);
    S.grey.value = c.grey || 0;
    RAIN.value = c.grey ? 1 : 0;
    SUN.col.value.setRGB(...c.grey ? [0, 0, 0] : SC0);
    SUN.amb.value.setRGB(...c.grey ? [1.02, 1.12, 1.24] : SA0);
    gasOff.forEach((l) => {
      l.on = !c2 || s === "lamp";
    });
    gasM.forEach((m) => {
      m.visible = !c2 || s === "lamp";
    });
    setProbe(i);
    const ok = G.baked[i];
    for (const l of fireL) {
      l.baked = ok;
      l.k0 = i === 2 ? 0.12 : 1;
    }
    for (const l of gasL) {
      l.baked = ok;
      l.k0 = l.k = i === 2 ? 0 : 1;
    }
    for (const l of lampL) {
      l.baked = ok;
      l.k0 = i === 2 ? 0.25 : 1;
      l.on = !c.ch2 && !(i === 1 && l.p.x < 9 && l.p.z > 20 && l.p.y < 8);
    }
    const open = i > 0;
    brFl.visible = brW.visible = i === 1 && !c2;
    brFl.K.value = 0.9;
    for (const l of brL) l.on = i === 1 && !c2;
    show("west", !open);
    show("slab", !open);
    show("sgap", !end);
    show("gapr", end);
    qgap(c2);
    pgap(c2);
    show("ch2", c2);
    if (ctx.physics?.setGroup) {
      ctx.physics.setGroup("ch2", c2);
      ctx.physics.setGroup("qgap", !c2);
    }
    show("after", open);
    plug = end;
    show("plug", plug);
    TH.state(s, c);
    S.dawn.value = SUN.on.value = c.dawn || 0;
    S.fire.value = c.fire ?? (c.dawn ? 0.15 : 1);
    U.day.value = c.dawn || 0;
    U.hole.value = end ? 1 : 0;
    thr.visible = AFTER.has(s);
    U.neon.value = c.neon;
    U.lit.value = c.lit;
    U.skyR.value.setRGB(...c.skr || (c.dawn ? [0.62, 0.68, 0.78] : [0.02, 0.021, 0.027]));
    P.contrast.value = c.ct ?? 1.2;
    P.punch.value = c.pn ?? 1.35;
    P.gain.value = c.gn ?? 2.9;
    U.dust.value = c.dust || 0;
    U.wet.value = c.wet;
    A.fogK.value = c.fog;
    A.fogH.value = c.fogH;
    A.inK.value = c.ink;
    A.mist.value = c.mist || 0;
    A.dust.value = c.air || 0;
    A.clump.value = c.clump ?? 0.35;
    A.airC.value.setRGB(...c.ac || [1, 1, 1]);
    A.airO.value.setRGB(...c.ao || c.ac || [1, 1, 1]);
    P.cool.value = c.cool || 0;
    P.coolC.value.setRGB(...c.coolC || [0.78, 0.96, 1.26]);
    {
      const h = c.ch || [0, 0.01, 0.1];
      CH.k.value = h[0];
      CH.lo.value = h[1];
      CH.hi.value = h[2];
      CH.cap.value = h[3] || 0;
      CH.sil.value = c.sil || 0;
    }
    S.cool.value = c.sc || 0;
    A.gnd.value = c.gnd || 0;
    A.hg.value = c.hg ?? 1;
    A.alb.value = c.alb ?? 0.34;
    A.plIn.value = c.plIn || 0;
    A.plB.value = c.ch2 ? 0.3 : 0;
    AF.d.value.set(...c.af || [0, 0, 0, 0]);
    AF.k.value = 1 / Math.max(1, c.e * 0.75);
    SMK.value.setRGB(...c.smk || [0, 0, 0]);
    P.tint.value.setRGB(...c.tint || [1, 1, 1]);
    light.probeK.value.setRGB(...c.pc || [1, 1, 1]);
    light.outK.value = c.ok ?? 1;
    light.inD.value = c.inD ?? 1;
    light.flr.value.set(...c.flr || [0, 0, 0, 0.1]);
    light.rimC.value.setRGB(...c.rim || [0, 0, 0]);
    light.fdir.value.set(...c.fd || [-1, 0.1, 0]).normalize();
    light.fill.value.setRGB(...c.fill || [0, 0, 0]);
    light.fill2.value.setRGB(...c.fill2 || [0, 0, 0]);
    light.flick.value = c.flick || 0;
    P.sat.value = c.sat ?? 1.28;
    P.oliv.value = c.oliv || 0;
    light.body.value = c.body || 0;
    S.k.value = c.sk ?? 1;
    light.cold.value.setRGB(...c.cold || [0, 0, 0]);
    U.nk.value = c.nk ?? 1;
    U.acap.value = c.acap || 9;
    KS.size.value = c.sz || 1;
    A.amb.value.setRGB(...c.dawn ? [0.05, 0.055, 0.065] : [16e-4, 16e-4, 2e-3]);
    dustT = 0;
    flames.K.value = c.dawn ? 0.55 : c.fl ?? 1;
    farF.K.value = c.dawn ? 0.25 : 0.8 * (c.fl ?? 1);
    for (const l of fireL) l.air = c.fa ?? 1;
    P.warm.value = c.warm;
    P.vig.value = c.vig;
    ex = c.e0 ?? c.e;
    fl = null;
    BA?.state(s, c);
    sl = null;
    pt.clear();
    if (s !== "breach") {
      dec.clear();
      deb.clear();
    }
  }
  const farF_ = { k: 1, next: 6, now() {
    this.next = 0;
  } };
  let ffT = 9;
  const L2 = { red1: light.add({ p: [4.8, FHv + 2.6, 37.5], c: [1, 0.22, 0.07], r: 11, k: 0, on: false, pri: 4, air: 0.5 }), red2: light.add({ p: [6.5, FHv + 2.4, 26.5], c: [1, 0.24, 0.08], r: 11, k: 0, on: false, pri: 4, air: 0.5 }), low1: light.add({ p: [5.5, 3.4, 29.5], c: [1, 0.2, 0.06], r: 12, k: 0, on: false, pri: 4, air: 0.5 }), blu2: light.add({ sk: 0, p: [13.5, FHv + 1.9, 33], c: [0.34, 0.5, 1], r: 17, k: 0, on: false, pri: 3, air: 0.25 }), blu1: light.add({ sk: 0, p: [1.6, 3.6, 34], c: [0.3, 0.48, 1], r: 13, k: 0, on: false, pri: 3, air: 0.6 }), neoR: light.add({ p: [9.7, 2.05, 54.7], c: [1, 0.13, 0.1], r: 4.6, dir: [-0.18, 0.02, -1], cos: 0.62, k: 0, on: false, pri: 6, air: 1, fl: 91, fk: 0.05 }), neoB: light.add({ p: [6.9, 2.05, 54.7], c: [0.1, 0.52, 1], r: 4.6, dir: [0.2, 0.06, -1], cos: 0.62, k: 0, on: false, pri: 6, air: 1, fl: 94, fk: 0.05 }), door: light.add({ sk: 0, p: [15.7, 1.4, 55.2], c: [1, 0.1, 0.045], r: 11, dir: [0, 0.02, -1], cos: 0.3, k: 0, on: false, pri: 4, air: 0.7 }), gap: light.add({ p: [8.25, 1.5, 55], c: [1, 0.1, 0.045], r: 10, dir: [0, 0.12, -1], cos: 0.35, k: 0, on: false, pri: 4, air: 0.7 }), west: light.add({ sk: 0, p: [-1.2, 5, 31], c: [1, 0.2, 0.075], r: 15, dir: [1, -0.28, 0.05], cos: 0.45, k: 0, on: false, pri: 4, air: 0.6 }), doorB: light.add({ sk: 0, p: [15.7, 1.5, 52.9], c: [0.26, 0.42, 0.86], r: 12, dir: [0, -0.05, -1], cos: 0.3, k: 0, on: false, pri: 4, air: 0.6 }), day: light.add({ sk: 0, p: [8.2, 2.15, 49.2], c: [0.8, 0.92, 1.06], r: 9, k: 0, on: false, pri: 4, air: 0.2 }), day2: light.add({ sk: 0, p: [8.4, 3.6, 55.6], c: [0.86, 0.95, 1.06], r: 7, dir: [0, -0.35, -1], cos: 0.2, k: 0, on: false, pri: 4, air: 0.3 }), far: light.add({ sk: 0, p: [-3.5, 6.6, 31], c: [0.62, 0.8, 1.1], r: 34, dir: [1, -0.22, 0.02], cos: 0.55, k: 0, on: false, pri: 5, air: 0.7 }) };
  let doorO = 0;
  bus.on("door", (e) => {
    doorO = e.open === true ? 1 : +e.open || 0;
  });
  const WEC = [1, 0.11, 0.05], DUC = [0.26, 0.42, 0.86], DAC = [0.82, 0.93, 1.06];
  const ch2Lights = (dt, t) => {
    if (!cur.ch2) {
      if (L2.red1.on) for (const k in L2) L2[k].on = false;
      return;
    }
    for (const k in L2) L2[k].on = true;
    const Z = (k) => {
      for (const q2 of k) L2[q2].k = 0;
    }, v = BA.v();
    if (name === "dusk") {
      const u = 1 - sm2(0.75, 1, duskK), up = sm2(0, 0.8, duskK);
      L2.red1.k = 5 * u * (1 - up * 0.6);
      L2.red2.k = 4.2 * u * (1 - up * 0.5);
      L2.low1.k = 1.6 * u;
      L2.blu1.k = 1.1 + 1.6 * sm2(0.3, 1, duskK);
      L2.blu2.k = 2.6;
      Z(["neoR", "neoB", "door", "west", "far"]);
      L2.gap.k = 0;
      const dn = sm2(4.6, 3.6, camera.position.y), Q = cur.lowF, F = cur.fill;
      {
        const r = cur.rim, u2 = (1 - dn) * (1 - duskK * 0.9);
        light.rimC.value.setRGB(r[0] * u2 + 0.1 * dn, r[1] * u2 + 0.13 * dn, r[2] * u2 + 0.2 * dn);
      }
      light.fill.value.setRGB(F[0] + Q[0] * dn, F[1] + Q[1] * dn, F[2] + Q[2] * dn);
      L2.day.c = DUC;
      L2.day2.c = DUC;
      L2.day.k = 2.2 * dn;
      L2.day2.k = 1.6 * dn;
      L2.doorB.k = 2.4 * dn;
      return;
    }
    Z(["red1", "red2", "low1", "blu2"]);
    if (name === "rain") {
      for (const k in L2) L2[k].k = 0;
      L2.day.c = L2.day2.c = DAC;
      L2.day.k = 4.8;
      L2.day2.k = 1.8;
      L2.doorB.c = DAC;
      L2.doorB.k = 1.2;
      L2.west.c = DAC;
      L2.west.k = 0;
      return;
    }
    L2.west.c = WEC;
    L2.doorB.k = 0;
    L2.day.k = L2.day2.k = 0;
    L2.blu1.k = name === "lamp" ? 0.7 : 0.1;
    L2.neoR.k0 = L2.neoR.k = name === "lamp" ? 3.4 * v : 0;
    L2.neoB.k0 = L2.neoB.k = name === "lamp" ? 3.8 * v : 0;
    const f = name === "black" ? BA.bank.fire / 3 : 0.25 * (BA.bank.fire - 1) / 2, fl_ = 0.88 + 0.12 * Math.sin(t * 3.1) * Math.sin(t * 1.7 + 2);
    L2.door.k = (cur.dK || 1.5) * f * fl_ * (0.1 + 0.9 * Math.min(1, doorO * 2.2));
    L2.gap.k = (cur.gK || 1.1) * f * fl_;
    L2.west.k = (cur.wK || 2) * (0.35 + 0.65 * f) * fl_;
    ffT += dt;
    farF_.next -= dt;
    if (farF_.next < 0) {
      farF_.next = R(5, 12);
      ffT = 0;
    }
    const e = ffT < 1.2 ? Math.exp(-ffT * 7) + 0.7 * Math.exp(-Math.max(0, ffT - 0.22) * 9) * (ffT > 0.22 ? 1 : 0) + 0.35 * Math.exp(-Math.max(0, ffT - 0.55) * 8) * (ffT > 0.55 ? 1 : 0) : 0;
    L2.far.k = farF_.k * e * (name === "black" ? 15 : 7);
  };
  const KP = { 2: [-86.05, 5.5, -40.3] }, WB = L.BOX.filter((b) => b.g === "ruin" && b.max[1] > 1.9), segHit = (a, b) => {
    const d = [b[0] - a[0], b[1] - a[1], b[2] - a[2]];
    for (const B2 of WB) {
      let t02 = 0.02, t1 = 0.98, ok = true;
      for (let k = 0; k < 3 && ok; k++) {
        if (Math.abs(d[k]) < 1e-6) {
          if (a[k] < B2.min[k] || a[k] > B2.max[k]) ok = false;
          continue;
        }
        let u = (B2.min[k] - a[k]) / d[k], v = (B2.max[k] - a[k]) / d[k];
        if (u > v) [u, v] = [v, u];
        t02 = Math.max(t02, u);
        t1 = Math.min(t1, v);
        if (t02 > t1) ok = false;
      }
      if (ok) return true;
    }
    return false;
  };
  let nfT = 0, nfB = null;
  const nearFire = () => {
    const c = camera.position;
    if ((nfT -= 1) > 0 && nfB) return nfB;
    nfT = 12;
    let b = null, bs = 0;
    const ey = [c.x, Math.max(1.2, c.y), c.z];
    for (let i = 0; i < fires.length; i++) {
      const f = fires[i], q2 = KP[i] || [f.p[0], f.p[1] + f.h * 0.6 + 0.4, f.p[2]], d2 = (q2[0] - c.x) ** 2 + (q2[1] - c.y) ** 2 + (q2[2] - c.z) ** 2;
      if (d2 > 1600) continue;
      const s = f.k / (d2 + 14) * (segHit(q2, ey) ? 0.1 : 1) * (f === kf ? 1.35 : 1);
      if (s > bs) {
        bs = s;
        b = f;
      }
    }
    return nfB = b || fires[0];
  };
  let kf = null, kfT = 0, kI = 0;
  let vf = 0;
  const lightVis = (dt) => {
    const c = camera.position, ey = [c.x, Math.max(1.2, c.y), c.z], a = 1 - Math.exp(-dt * 5);
    vf++;
    for (let i = 0; i < fireL.length; i++) {
      const l = fireL[i], f = fires[i];
      if (l.vis === void 0 || (i + vf) % 14 === 0) {
        const q2 = KP[i] || [f.p[0], f.p[1] + f.h * 0.6 + 0.4, f.p[2]];
        l.vt = (q2[0] - c.x) ** 2 + (q2[2] - c.z) ** 2 < 1600 && segHit(q2, ey) ? 0.2 : 1;
        if (l.vis === void 0) l.vis = l.vt;
      }
      l.vis += (l.vt - l.vis) * a;
      l.sk = l.vis;
      l.dk = (l.baked ? 0.45 : 1) * l.vis * (f === kf && name === "street" && !sl && !fl ? 1 - kI * 0.85 : 1);
    }
    for (const l of lampL) {
      l.dk = (l.baked ? 0.55 : 1) * (Math.floor(l.p.y / L.FH) === Math.floor((c.y - 0.3) / L.FH) ? 1 : 0.1);
    }
  };
  function keyStep(dt, t) {
    const c = camera.position, fk = 0.82 + 0.18 * Math.sin(t * 7.3) * Math.sin(t * 3.1 + 1) + 0.06 * Math.sin(t * 19);
    if (sl) {
      sl.t += dt;
      const e = sl.T - sl.t;
      if (e < 0 && sl.T < 900) sl = null;
      else {
        const z = sl.hold ? 32 : 32 + Math.sin(sl.t * 0.62 - 1.45) * 13.5, k = Math.min(1, sl.t * 3, e * 3), aim = sl.aim || [4, sl.y, z];
        return setKey({ p: L.MARK.lamp, t: aim, a: sl.aim ? 0.11 : 0.085, pen: 0.25, c: [0.86, 0.93, 1], i: 17e3 * k, near: 20, far: 90, air: 0.55 });
      }
    }
    if (fl) {
      fl.t += dt;
      const u = fl.t / fl.T;
      if (u > 1) fl = null;
      else {
        const k = Math.min(1, fl.t * 2.2) * (u > 0.86 ? (1 - u) / 0.14 : 1) * (0.93 + 0.07 * Math.sin(t * 31) * Math.sin(t * 17));
        const x = fl.x + Math.sin(fl.t * 0.9) * 1.6, z = fl.z + Math.cos(fl.t * 0.7) * 1.3, y = lerp(fl.y, 9, u);
        return setKey({ p: [x, y, z], t: [lerp(x, c.x, 0.35), 0, lerp(z, c.z, 0.35)], a: 1.18, pen: 0.5, c: [0.8, 0.92, 1.04], i: 2700 * k * fl.k, near: 2, far: 110, air: 0.35 });
      }
    }
    if (name === "dusk") {
      const el = lerp(cur.el, -1.4, sm2(0, 1, duskK)) * Math.PI / 180, az = cur.az * Math.PI / 180, ce = Math.cos(el), D3 = 110, o = [0, 5.05, 31.5], fd = 1 - sm2(0.8, 1, duskK), d2 = [-Math.cos(az) * ce, Math.sin(el), Math.sin(az) * ce];
      S.duskD.value.set(...d2);
      return setKey({ p: [o[0] + d2[0] * D3, o[1] + d2[1] * D3, o[2] + d2[2] * D3], t: o, a: 0.155, pen: 0.25, c: [1, lerp(cur.kc[0], 0.1, duskK), lerp(cur.kc[1], 0.03, duskK)], i: cur.ki * 9.3 * fd, near: 97, far: 158, air: cur.ka, airO: 0.05, sz: 1.6 });
    }
    if (name === "lamp") {
      const v = BA.v();
      return setKey({ p: [15.5, 16.5, 104], t: [8.25, 1.55, 53.6], a: 0.16, pen: 0.5, c: [1, 0.17, 0.13], i: 5200 * v * (c.z > 54.4 ? 0.16 : 1), near: 30, far: 130, air: 0.7, airO: 0.02, sz: 2.2 });
    }
    if (name === "black") {
      const v = sm2(53.4, 55.4, c.z);
      return setKey({ p: [lerp(12.5, 14, v), lerp(-1.8, 3.4, v), lerp(84, 103, v)], t: [lerp(8.2, 11, v), lerp(2.1, 3.2, v), 53], a: lerp(0.105, 0.34, v), pen: lerp(0.7, 1, v), c: [1, 0.085, 0.038], i: lerp(cur.kI, 950, v) * (BA.bank.fire / 3) * (0.9 + 0.1 * Math.sin(t * 2.3) * Math.sin(t * 1.1 + 1)), near: 12, far: 110, air: 0.8, airO: 0.05, sz: lerp(8, 11, v) });
    }
    if (name === "rain") return setKey(null);
    if (name === "dawn") return setKey({ p: [118, 31, 104], t: [6, 2, 58], a: 0.33, pen: 0.6, c: [1, 0.6, 0.31], i: 62e3, near: 40, far: 190, air: cur.kair, airO: 0.34 });
    if (name === "breach") return setKey({ p: [-38, 15 + Math.sin(t * 0.3) * 0.8, 38 + Math.sin(t * 0.21) * 3], t: [7, 0.4, 30.5], a: 0.3, pen: 0.45, c: [0.8, 0.9, 1], i: 1150 * (0.9 + 0.1 * Math.sin(t * 2.1)), near: 8, far: 90, air: 0.4, airO: 2.6 });
    if (name === "night" || name === "inside") return setKey({ p: [-60, 24, 41], t: [8, L.FH * 0.6, 34], a: 0.36, pen: 0.4, c: [0.52, 0.74, 1.08], i: 5200 * (0.94 + 0.06 * Math.sin(t * 0.9)), near: 20, far: 110, air: 0.9, airO: 0.06 });
    if (name === "river") return setKey({ p: [118, 26, 34], t: [c.x * 0.6 - 8, 1, 58], a: 0.42, pen: 0.7, c: [1, 0.42, 0.14], i: 9e3 * fk, near: 20, far: 200, air: 0.1 });
    {
      const o = env.keyFn?.(c, dt, t);
      if (o) return setKey(o);
    }
    const f = nearFire();
    if (f !== kf) {
      kfT += dt;
      kI = Math.max(0, kI - dt * 2.5);
      if (kI <= 0) {
        kf = f;
        kfT = 0;
      }
    } else kI = Math.min(1, kI + dt * 2.5);
    if (!kf) return setKey(null);
    const d = [c.x - kf.p[0], c.z - kf.p[2]], l = Math.hypot(...d) || 1;
    const n2 = fires.indexOf(kf), kp = KP[n2] || [kf.p[0] + d[0] / l * 0.5, kf.p[1] + kf.h * 0.6 + 0.4, kf.p[2] + d[1] / l * 0.5];
    setKey({ p: kp, t: [kp[0] + d[0] / l * 6, Math.max(0.4, kp[1] - 2.6), kp[2] + d[1] / l * 6], a: 1.05, pen: 0.6, c: [1, 0.6, 0.29], i: kf.k * 0.36 * fk * kI * clamp2(l / 7, 0.3, 1), near: 0.4, far: 45, air: 0.16, cut: 19, sz: Math.max(0.5, kf.h * 0.34) });
  }
  const PLS = [...fires.map((f, i) => ({ p: f.p, h: f.h, k: Math.min(1.25, f.k / 200), br: 0 })), ...brF.map((f) => ({ p: f.p, h: f.h, k: f.k / 200, br: 1 }))], _cv = new V2();
  let cv0 = null;
  const plumes = (dt) => {
    const c = camera.position, K = cur.plume || 0, Q = [];
    if (cv0) {
      _cv.copy(c).sub(cv0).divideScalar(Math.max(dt, 1 / 240));
      if (_cv.length() > 12) _cv.set(0, 0, 0);
      AF.cv.value.lerp(_cv, 0.4);
    }
    (cv0 || (cv0 = new V2())).copy(c);
    if (K) for (const f of PLS) {
      if (f.br && name !== "breach") continue;
      const d = Math.hypot(f.p[0] - c.x, f.p[2] - c.z);
      if (d < 60) Q.push([d, f]);
    }
    Q.sort((a, b) => a[0] - b[0]);
    const n = Math.min(6, Q.length), dl = Q[6]?.[0] ?? 60;
    for (let i = 0; i < n; i++) {
      const [d, f] = Q[i];
      A.pl.array[i].set(f.p[0], f.p[1] + f.h * 0.95, f.p[2], K * f.k * 0.3 * clamp2((dl - d) / 6, 0, 1) * sm2(60, 45, d));
    }
    A.pn.value = n;
  };
  const VENT = [[-84.3, 2.2, -46.6, -1, 0], [-74, 3.6, -36.1, 0, 1], [-45.8, 2.2, 19.3, 1, 0], [-45.8, 2.2, 33.7, 1, 0], [-42.6, 2.2, 26.7, -1, 0], [-65.3, 2.2, -20.3, 0, -1]];
  let fT = 0;
  function fireFx(dt) {
    if (cur.dawn) return;
    fT -= dt;
    if (fT > 0) return;
    fT = 0.07;
    const c = camera.position;
    for (const f of name === "breach" ? brF.concat(fires) : fires) {
      const d = Math.hypot(f.p[0] - c.x, f.p[2] - c.z);
      if (d > 46) continue;
      const near = d < 18, k = near ? 1 : 0.5, b = f.p[1], w2 = f.h * 0.42;
      if (Math.random() < 0.62 * k) {
        _p.set(f.p[0] + R(-w2, w2) * 0.75, b + f.h * R(0.75, 1.35), f.p[2] + R(-w2, w2) * 0.75);
        pt.emit(1, _p, _v.set(R(0.55, 1.05), R(1.5, 2.5), R(0.1, 0.42)), R(3.4, 5.8), f.h * 0.34, f.h * R(1, 1.75), 0.1, 0.16, Math.random(), R(0, 0.18), R(0.26, 0.46));
      }
      if (near && Math.random() < 0.34) {
        _p.set(f.p[0] + R(-w2, w2) * 1.1, b + f.h * R(0.7, 1), f.p[2] + R(-w2, w2) * 1.1);
        pt.emit(1, _p, _v.set(R(0, 0.7), R(1.5, 2.4), R(-0.3, 0.4)), R(1.2, 2.2), f.h * 0.22, f.h * R(0.5, 0.85), 0.1, 0.3, Math.random(), R(0.3, 0.8), R(0.22, 0.38));
      }
      let n = near ? Math.random() < 0.05 ? 14 : 2 : Math.random() < 0.5 ? 1 : 0;
      while (n--) {
        _p.set(f.p[0] + R(-w2, w2) * 1.1, b + R(0.1, 0.95) * f.h, f.p[2] + R(-w2, w2) * 1.1);
        pt.emit(3, _p, _v.set(R(-0.7, 1.3), R(0.9, 3.8), R(-0.9, 0.9)), R(0.9, 3.2), R(7e-3, 0.017), 4e-3, R(0.1, 0.5), 0.55, Math.random(), R(0.7, 1.5), 1);
      }
    }
    if (name === "street") for (const v of VENT) {
      const d = Math.hypot(v[0] - c.x, v[2] - c.z);
      if (d > 26 || Math.random() > 0.55) continue;
      _p.set(v[0] + R(-0.5, 0.5) * Math.abs(v[4]), v[1] + R(-0.35, 0.1), v[2] + R(-0.5, 0.5) * Math.abs(v[3]));
      pt.emit(1, _p, _v.set(v[3] * R(0.4, 0.9) + R(0.05, 0.45), R(0.9, 1.7), v[4] * R(0.4, 0.9) + R(0, 0.25)), R(3.2, 5.4), 0.26, R(0.95, 1.7), 0.12, 0.2, Math.random(), 0, R(0.2, 0.36));
    }
  }
  const MC = { concrete: [0.62, 1, 0], brick: [0.55, 1, 0], wood: [0.4, 0.8, 0], sack: [0.6, 0.9, 0], metal: [0.2, 0.3, 1], dirt: [0.6, 1.2, 0], glass: [0.3, 0.4, 0.6], water: [0.5, 0.8, 0], flesh: [0, 0, 0], cloth: [0.25, 0.5, 0] };
  const fx = {
    muzzle(p, o = {}) {
      flash(p, o.own ? 11 : 22, o.own ? 13 : 15, o.own ? 38 : 26, null, o.own ? 1 : 2.6);
      if (!o.own) {
        for (let i = 0; i < 2; i++) pt.emit(4, p, _v.set(0, 0, 0), 0.05, 0.28, 0.5, 0, 1, Math.random(), 0.9, 1);
      }
      const d = o.d;
      for (let i = 0; i < 2; i++) pt.emit(0, p, _v.set((d?.x || 0) * 1.6 + R(-0.3, 0.3), (d?.y || 0) * 1.6 + R(0.1, 0.4), (d?.z || 0) * 1.6 + R(-0.3, 0.3)), R(0.5, 0.9), 0.06, R(0.4, 0.7), 0.15, 3, Math.random(), 0, 0.13);
    },
    tracer(a, b) {
      const d = _v.set(b.x - a.x, b.y - a.y, b.z - a.z), l = d.length();
      d.multiplyScalar(260 / Math.max(1, l));
      pt.emit(3, a, d, Math.min(0.4, l / 260), 0.035, 0.03, 0, 0.02, Math.random(), 1.6, 1);
    },
    impact(p, n, surf = "concrete", kind) {
      n = n || { x: 0, y: 1, z: 0 };
      const c = MC[surf] || MC.concrete, k = c[1];
      if (surf === "water") {
        for (let i = 0; i < 7; i++) pt.emit(0, p, _v.set(R(-0.4, 0.4), R(1.6, 4), R(-0.4, 0.4)), R(0.4, 0.7), 0.08, 0.35, -9, 0.6, Math.random(), 0, 0.5);
        return;
      }
      if (surf === "flesh") {
        for (let i = 0; i < 3; i++) pt.emit(1, p, _v.set(n.x + R(-0.5, 0.5), n.y + R(-0.2, 0.6), n.z + R(-0.5, 0.5)), 0.35, 0.05, 0.28, -3, 3, Math.random(), 0, 0.45);
        return;
      }
      const dirt = surf === "dirt";
      for (let i = 0; i < (dirt ? 6 : 5); i++) pt.emit(0, p, _v.set(n.x * R(0.8, 3) * k + R(-0.7, 0.7), n.y * R(0.8, dirt ? 4.2 : 3) * k + R(-0.3, 0.7), n.z * R(0.8, 3) * k + R(-0.7, 0.7)), R(0.38, 1.05), 0.05, R(0.22, 0.85) * k, -0.25, 2.4, Math.random(), -1, c[0] * 0.72);
      if (c[2] || surf === "concrete" && Math.random() < 0.4 || surf === "brick" && Math.random() < 0.3) for (let i = 0; i < (c[2] ? 7 : 3); i++) pt.emit(3, p, _v.set(n.x * R(2, 6) + R(-3, 3), n.y * R(2, 6) + R(-1, 4), n.z * R(2, 6) + R(-3, 3)), R(0.12, 0.38), 8e-3, 8e-3, -9, 0.6, Math.random(), 1.1, 1);
      if (surf !== "metal" && surf !== "cloth") for (let i = 0; i < 3; i++) deb.add(p, _v.set(n.x * R(1, 3) + R(-1, 1), n.y * R(1, 3) + R(0.4, 2), n.z * R(1, 3) + R(-1, 1)), R(0.012, 0.045), floorAt(p));
      if (!dirt && surf !== "glass") dec.add(p, n, kind === "butt" ? 0.05 : R(0.07, 0.13), Math.random(), surf === "concrete" || surf === "brick");
    },
    explode(p, r = 4, kind) {
      flash({ x: p.x, y: p.y + 0.8, z: p.z }, r * r * 9, r * 6, 6, [1, 0.62, 0.32], 0.3);
      const k = r / 5;
      for (let i = 0; i < 3; i++) pt.emit(4, p, _v.set(0, 0, 0), 0.12, r * 0.7, r * 1.3, 0, 1, Math.random(), 1.2, 1);
      const S1 = Math.min(9.5, r * 1.55), sk = Math.sqrt(k), ek = 1.25 * Math.min(1.1, 1.8 / cur.e);
      for (let i = 0; i < (r > 8 ? 3 : 2); i++) pt.emit(2, i ? { x: p.x + R(-0.28, 0.28) * S1, y: p.y + S1 * R(0.05, 0.3), z: p.z + R(-0.28, 0.28) * S1 } : { x: p.x, y: p.y + S1 * 0.17, z: p.z }, _v.set(R(-0.3, 0.3), i ? 0.9 : 0.7, R(-0.3, 0.3)), R(1.9, 2.4) * Math.min(1.25, sk), S1 * (i ? 0.42 : 0.78), S1 * (i ? 0.72 : 1.12), 0.1, 0.8, Math.random(), ek, i ? 0.9 : 0.96, i * 0.05);
      for (let i = 0; i < Math.min(16, 8 + r); i++) pt.emit(0, { x: p.x + R(-0.12, 0.12) * r, y: p.y, z: p.z + R(-0.12, 0.12) * r }, _v.set(R(-1.6, 1.6), R(3.5, 9.5), R(-1.6, 1.6)).multiplyScalar(sk), R(1.3, 2.6), r * 0.13, r * R(0.34, 0.6), -3.4, 1.5, Math.random(), 0, R(0.85, 1.15));
      for (let i = 0; i < Math.min(16, 6 + r); i++) {
        const an = R(0, 6.28), v = R(2.5, 6.5) * sk;
        pt.emit(0, { x: p.x, y: p.y + R(0.05, 0.4), z: p.z }, _v.set(Math.cos(an) * v, R(0.1, 0.9), Math.sin(an) * v), R(2.4, 5.5), r * 0.14, r * R(0.45, 0.8), 0.03, 1.9, Math.random(), 0, R(0.4, 0.7));
      }
      for (let i = 0; i < Math.min(18, 10 + r); i++) pt.emit(1, { x: p.x + R(-0.25, 0.25) * r, y: p.y + R(0.2, 0.7) * Math.min(r, 6), z: p.z + R(-0.25, 0.25) * r }, _v.set(R(-0.4, 1), R(0.5, 1.6), R(-0.4, 0.6)), R(4.5, 9), r * 0.3, Math.min(8, r * R(0.8, 1.3)), 0.1, 0.5, Math.random(), i < 3 ? 0.4 : 0, R(0.75, 1.05), R(0.12, 0.9));
      for (let i = 0; i < Math.min(70, 24 + r * 6); i++) pt.emit(6, p, _v.set(R(-1, 1) * R(2, 7), R(3, 13), R(-1, 1) * R(2, 7)).multiplyScalar(sk), R(1.4, 2.8), R(0.01, 0.03), 0, -9.8, 0.35, Math.random(), 0, 0.95);
      for (let i = 0; i < Math.min(80, 30 + r * 6); i++) pt.emit(6, { x: p.x + R(-1.5, 1.5) * r, y: p.y + R(4, 8), z: p.z + R(-1.5, 1.5) * r }, _v.set(R(-0.6, 0.9), R(-2, 0), R(-0.5, 0.6)), R(0.9, 1.5), R(6e-3, 0.018), 0, -7, 0.5, Math.random(), 0, 0.9, R(0.7, 2.6));
      if (inB(camera.position)) ceilDust(14);
      for (let i = 0; i < 44; i++) pt.emit(3, p, _v.set(R(-1, 1), R(0.1, 1.2), R(-1, 1)).multiplyScalar(R(4, 17) * Math.sqrt(k)), R(0.5, 1.9), R(0.01, 0.024), 0.01, -7, 0.9, Math.random(), 1.5, 1);
      for (let i = 0; i < 30; i++) deb.add(p, _v.set(R(-1, 1), R(0.3, 1.4), R(-1, 1)).multiplyScalar(R(2, 8) * Math.sqrt(k)), R(0.03, 0.14), floorAt(p));
      if (p.y - floorAt(p) < 1.6) dec.add({ x: p.x, y: floorAt(p) + 0.01, z: p.z }, { x: 0, y: 1, z: 0 }, r * 0.8, Math.random());
    },
    smoke(p, o = {}) {
      pt.emit(1, p, _v.set(R(-0.2, 0.2) + (o.v?.x || 0), R(0.4, 0.9) + (o.v?.y || 0), R(-0.2, 0.2) + (o.v?.z || 0)), o.life || R(2, 4), o.s0 || 0.2, o.s1 || 1.6, 0.15, 0.7, Math.random(), o.hot || 0, o.op || 0.4);
    },
    dust(p, o = {}) {
      pt.emit(0, p, _v.set(R(-0.4, 0.4) + (o.v?.x || 0), R(-0.1, 0.3) + (o.v?.y || 0), R(-0.4, 0.4) + (o.v?.z || 0)), o.life || R(1.5, 3.5), o.s0 || 0.15, o.s1 || 1.2, o.g ?? -0.12, 1, Math.random(), 0, o.op || 0.4);
    },
    debris(p, n = 8, s = 0.05, v = 2) {
      for (let i = 0; i < n; i++) deb.add(p, _v.set(R(-1, 1) * v, R(0, 1) * v, R(-1, 1) * v), s * R(0.4, 1.3), floorAt(p));
    },
    fire(p, h = 1) {
      flash(p, h * 16, h * 8, 3);
      for (let i = 0; i < 2; i++) pt.emit(2, p, _v.set(R(-0.4, 0.4), R(1, 2), R(-0.4, 0.4)), R(0.7, 1.1), h * 0.8, h * 1.5, 1, 1, Math.random(), 0.9, 0.8);
    },
    flare(p, t = 7, k = 1) {
      fl = { x: p.x, y: Math.min(p.y, 40), z: p.z, T: t, t: 0, k };
    },
    searchlight(o = {}) {
      if (o.on === false) {
        if (sl) sl.T = Math.min(sl.T, sl.t + 0.3);
        return;
      }
      sl = { t: 0, T: o.hold ? 900 : o.t || 6, y: camera.position.y > 7.5 ? 2 * L.FH + 1.7 : L.FH + 1.7, aim: o.aim ? Array.isArray(o.aim) ? o.aim : [o.aim.x, o.aim.y, o.aim.z] : null, hold: !!o.hold };
    }
  };
  const inB = (p) => p.x > 0 && p.x < 26 && p.z > 0 && p.z < 54 && p.y < 13, ceilDust = (n) => {
    const c = camera.position, y = (Math.floor((c.y - 0.2) / L.FH) + 1) * L.FH - 0.45;
    for (let i = 0; i < n; i++) {
      _p.set(c.x + R(-6, 6), y, c.z + R(-6, 6));
      if (!inB(_p)) continue;
      const d = R(0, 0.7);
      for (let j = 0; j < 3; j++) pt.emit(0, _p, _v.set(R(-0.15, 0.15), R(-1.2, -0.2), R(-0.15, 0.15)), R(1.6, 3.2), 0.08, R(0.5, 1.1), -0.7, 0.9, Math.random(), 0, R(0.25, 0.45), d + j * 0.12);
      for (let j = 0; j < 5; j++) pt.emit(6, _p, _v.set(R(-0.3, 0.3), R(-0.6, 0), R(-0.3, 0.3)), R(0.7, 1.1), R(4e-3, 0.01), 0, -8, 0.3, Math.random(), 0, 0.9, d + R(0, 0.5));
    }
  };
  const floorAt = (p) => p.x > 0 && p.x < 26 && p.z > 0 && p.z < 54 ? p.y > 2 * L.FH ? 2 * L.FH : p.y > L.FH - 0.1 ? L.FH : 0 : 0;
  const env = { ctx, level: L, scene, light, mats, grp, show, fx, pt, deb, dec, flash, R, floorAt, meshGeo, key, water, S, U, A, get state() {
    return name;
  }, get cur() {
    return cur;
  } };
  bakeSun(renderer, G.chunks.filter((c) => /^(bank_wall|bank_quay|bridge|boats)$/.test(c.n)).map((c) => c.geo));
  const TH = await makeThings(env);
  BA = makeBank({ ctx, scene, CHK, crowd: TH.crowd, signs: SIGNL, cur: () => cur });
  BA.v = () => BK.avg.value;
  const RN = makeRain(scene, ctx, () => cur.grey ? 1 : 0);
  const HR = { h: 0, t: 0, sk: false, w: false, p: new V2(), q: new Quaternion() };
  function halfRate(dt) {
    let up = key.intensity > 0;
    water.skip = false;
    if (name !== "black" && name !== "lamp" && name !== "rain") return up;
    const a = key.position, b = key.target.position, h = a.x + a.y * 7.13 + a.z * 13.7 + b.x * 3.31 + b.y * 5.77 + b.z * 11.9 + key.angle * 97;
    HR.t += dt;
    if (up && !HR.sk && Math.abs(h - HR.h) < 1e-4 && HR.t < 0.05) {
      HR.sk = true;
      up = false;
    } else {
      HR.sk = false;
      HR.t = 0;
    }
    HR.h = h;
    const c = camera;
    if (!up && name !== "rain" || HR.w || c.position.distanceToSquared(HR.p) > 1e-4 || c.quaternion.angleTo(HR.q) > 15e-4) {
      HR.w = false;
      HR.p.copy(c.position);
      HR.q.copy(c.quaternion);
    } else {
      HR.w = true;
      water.skip = true;
    }
    return up;
  }
  const api = {
    CH,
    chunks: CHK,
    pvsOn: ctx.url.get("pvs") !== "0",
    AF,
    KEYC,
    ST,
    grp,
    state: "",
    setState,
    fx,
    light,
    key,
    water,
    farbank: grp.static,
    props: TH.props,
    crowd: TH.crowd,
    collapse: TH.collapse,
    U,
    A,
    P,
    S,
    env,
    mats,
    post: { P, A, sp: post.sp, nodes: post.nodes, setScale: post.setScale, set(o) {
      for (const k in o) {
        const v = o[k];
        if (k === "exposure") api.ek = v;
        else if (k === "supp") api.sp = v;
        else post.set({ [k]: v });
      }
    } },
    ek: 1,
    sp: 0,
    bank: BA.bank,
    kid: BA.kid,
    dusk(k) {
      duskK = clamp2(k, 0, 1);
    },
    far: farF_,
    L2,
    update(dt) {
      T02.value += dt;
      sky.position.copy(camera.position);
      sky.updateMatrixWorld();
      const t = ctx.time;
      for (const l of light.pool) if (l.fl) {
        const a = l.fk ?? 0.2;
        l.k = (l.k0 ?? 1) * (1 - a + a * (Math.sin(t * (6.1 + l.fl % 3) + l.fl * 7) * Math.sin(t * (2.7 + l.fl % 2) + l.fl) + 0.5 * Math.sin(t * 17 + l.fl * 3)));
      }
      for (const l of flashes) if (l.k > 0) {
        l.k *= Math.exp(-dt * (l.dec || 20));
        if (l.k < 0.05) l.k = 0;
      }
      stT += dt;
      if (cur.eT) ex = lerp(cur.e0, cur.e, sm2(0, cur.eT, stT));
      BA.update(dt);
      {
        const u = cur.mr ? clamp2((BA.bank.fire - 1) / 2, 0, 1) * (1 - 0.93 * sm2(54.2, 58.5, camera.position.z) * (camera.position.y < 4 ? 1 : 0)) : 0;
        A.mR.value = 0.3 * u;
        A.mistC.value.setRGB(0.135, 85e-4, 62e-4);
      }
      if (name === "lamp") {
        const u = clamp2((BA.bank.fire - 1) / 2, 0, 1);
        U.skyR.value.setRGB(lerp(0.02, 5e-3, u), lerp(0.021, 3e-3, u), lerp(0.027, 3e-3, u));
      }
      keyStep(dt, t);
      ch2Lights(dt, t);
      lightVis(dt);
      pvs();
      roomVis();
      if (name === "breach") {
        dustT += dt;
        A.dust.value = lerp(cur.air, 0.015, sm2(0, 26, dustT));
        A.inK.value = lerp(cur.ink, 0.016, sm2(4, 40, dustT));
      }
      TH.update(dt, t);
      RN.update(dt, t);
      if (name === "street" || name === "breach" || name === "night" || name === "inside") fireFx(dt);
      plumes(dt);
      P.mbt.value = Math.min(1, 0.0167 / Math.max(dt, 4e-3));
      deb.update(dt);
      dec.step();
      feet.update(camera.position);
      pt.flush();
      {
        const m = post.meter, hot = m.l * ex, tk = m.on && hot > 0 ? clamp2((cur.key || 0.42) / hot, 0.3, cur.up || 1) : 1;
        if (api.snap !== name) {
          m.k = 1;
          m.got = 0;
          api.snap = name;
          api.fast = 1;
        }
        if (m.got) m.k += (tk - m.k) * (api.fast > 0 ? 1 : 1 - Math.exp(-dt * (tk < m.k ? 3.2 : 1.1)));
        if (m.got && api.fast > 0) api.fast = 0;
        const e = ex * (api.ek || 1) * m.k;
        P.exposure.value += (e - P.exposure.value) * (1 - Math.exp(-dt * 9));
      }
      {
        const ad = ctx.play?.weapons?.ads || 0, k = ad * ad * (3 - 2 * ad);
        P.vig.value = cur.vig + api.sp * 0.22 + k * 0.14;
        P.near.value = k * (cur.dawn ? 0.15 : 0.5);
        FXE.value = P.exposure.value * 2.6;
        const up = camera.position.y > L.FH - 0.3 && camera.position.y < 2 * L.FH;
        {
          const c = camera.position, ni = name === "night" || name === "inside", f3 = ni && c.y > 2 * L.FH - 0.4 && c.x < 26 && c.z < 54;
          for (const l of w3L) l.on = f3;
          const q2 = ni && c.y < 3 * L.FH ? (1 - sm2(2, 8, Math.max(20 - c.x, c.x - 25, 0))) * (1 - sm2(2, 8, Math.max(c.z - 11.6, 0))) : 0, sy = Math.floor((c.y - 0.5) / L.FH) * L.FH + 4.2;
          if (sy !== stL.p.y) {
            stL.k -= dt * 4;
            if (!(stL.k > 0.02)) {
              stL.k = 0;
              stL.p.y = sy;
            }
          } else stL.k += clamp2(q2 - stL.k, -dt * 3, dt * 2);
          stL.on = stL.k > 0.01 || q2 > 0.01;
        }
        for (const l of neoL) l.on = up && (name === "night" || name === "inside");
        {
          const c = camera.position, q2 = up && (name === "night" || name === "inside") ? 1 - sm2(2.6, 5, Math.hypot(c.x - 2.9, c.z - 42.7)) : 0;
          for (const l of tgL) {
            l.on = q2 > 0.01;
            if (!l.fl) l.k = q2;
            else l.k0 = q2;
          }
        }
        laneL.on = name === "street" && camera.position.z > -14 && camera.position.x > -50;
        {
          const st = name === "street", c = camera.position, h = st && c.z < -2 && c.z > -34, l = st && c.z > -14 && c.x > -60;
          holeF.visible = h;
          for (const q2 of holeL) q2.on = h;
          laneF.visible = l;
          lfK += (lfT - lfK) * (1 - Math.exp(-dt * (lfT > lfK ? 2.6 : 0.5)));
          laneF.K.value = 0.35 + 0.65 * lfK;
          for (const q2 of laneFL) {
            q2.on = l;
            q2.k0 = lfK;
          }
        }
      }
      light.update(camera, !!cur.ch2);
      key.shadow.autoUpdate = false;
      key.shadow.needsUpdate = halfRate(dt);
    },
    render() {
      LOD.step();
      post.render();
    },
    lod: LOD,
    dispose() {
    }
  };
  bus.on("shell", (e) => {
    sgOff();
    show("gapr", true);
    U.hole.value = 1;
    TH.shell(e);
  });
  bus.on("search", (e) => {
    if (e.on) fx.searchlight(e);
  });
  setState("night");
  globalThis.__w = api;
  log2("\u597D " + G.chunks.length + " \u5757");
  return api;
}
export {
  create
};
//# sourceMappingURL=world-UCSJREPD.js.map
