import {
  AddEquation,
  AdditiveBlending,
  BackSide,
  Box3,
  BufferAttribute,
  BufferGeometry,
  ClampToEdgeWrapping,
  Color,
  ColorManagement,
  CompressedArrayTexture,
  CompressedCubeTexture,
  CompressedTexture,
  CustomBlending,
  Data3DTexture,
  DataTexture,
  DepthTexture,
  DoubleSide,
  DynamicDrawUsage,
  Euler,
  FileLoader,
  FloatType,
  Fn,
  FrontSide,
  HalfFloatType,
  IcosahedronGeometry,
  If,
  InstancedBufferAttribute,
  InstancedBufferGeometry,
  InstancedMesh,
  InterleavedBuffer,
  InterleavedBufferAttribute,
  LessEqualCompare,
  LinearFilter,
  LinearMipmapLinearFilter,
  LinearSRGBColorSpace,
  Loader,
  Loop,
  Matrix4,
  Mesh,
  MeshBasicNodeMaterial,
  MeshStandardNodeMaterial,
  NearestFilter,
  NearestMipmapNearestFilter,
  NoColorSpace,
  OneFactor,
  OneMinusSrcAlphaFactor,
  OrthographicCamera,
  PlaneGeometry,
  Quaternion,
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
  SphereGeometry,
  SrcColorFactor,
  UnsignedByteType,
  UnsignedInt101111Type,
  UnsignedInt5999Type,
  UnsignedShortType,
  Vector2,
  Vector3,
  Vector4,
  WebGPUCoordinateSystem,
  ZeroFactor,
  abs,
  atan,
  attribute,
  cameraPosition,
  cameraProjectionMatrix,
  cameraViewMatrix,
  clamp,
  cos,
  cross,
  dFdx,
  dFdy,
  diffuseColor,
  dot,
  exp,
  float,
  floor,
  fract,
  fwidth,
  hash,
  int,
  interleavedGradientNoise,
  mat3,
  max,
  min,
  mix,
  mrt,
  normalMap,
  normalWorld,
  normalWorldGeometry,
  normalize,
  positionGeometry,
  positionViewDirection,
  positionWorld,
  property,
  reflect,
  screenCoordinate,
  sin,
  smoothstep,
  state_default,
  step,
  texture,
  time,
  uniform,
  uniformArray,
  uniformTexture,
  uv$1,
  varying,
  vec2,
  vec3,
  vec4
} from "./chunk-DOFNRHOP.js";

// src/core/stream.js
function select(ctx, b) {
  const n2 = ctx.net;
  transitions(ctx);
  n2.entry = b || "a1";
  n2.room = /^[def]/.test(b);
  n2.light = n2.room ? "B" : "N";
  n2.zone = (k) => "assets/pk/" + (n2.room ? "hall" : "lane") + "_" + k + ".pk";
  n2.preview = (u2) => u2.replace("/pk/", "/pk/s_");
  const all2 = Object.keys(n2.sizes);
  n2.plan = all2.filter((u2) => /\/pk\/(?:c_(?!jp)|s_|coll|motion|g1\.|w\.json)/.test(u2));
  if (n2.alley) n2.plan = n2.plan.filter((u2) => !u2.endsWith("/coll.pk"));
  n2.plan.push(...all2.filter((u2) => /assets\/weapon\/t_.*ktx2$/.test(u2) && (/^[ef]/.test(n2.entry) || !/t_h3/.test(u2))));
  n2.plan.push(...["g0", "g1", "g2", n2.light, "p" + n2.light].map(n2.zone));
  const stage = [
    "world/pvs.bin",
    "world/coll.json",
    "world/signs.ktx2",
    "world/scar.ktx2",
    "world/fx/fire.ktx2",
    "world/fx/boom.ktx2",
    "world/fx/puff.ktx2",
    "props/letter.ktx2",
    "props/board.ktx2",
    "props/wall.webp"
  ];
  for (const u2 of [...n2.plan].sort((a, b2) => Number(a.includes("/c_")) - Number(b2.includes("/c_")))) {
    const first = /_(g[012])\.pk$/.test(u2) || u2 === n2.zone(n2.light) || u2 === n2.zone("p" + n2.light);
    n2.get(u2, { p: n2.compileMaps && u2.includes("weapon/t_") ? 10 : first ? 0 : /\/(s_t1_|w\.json)/.test(u2) ? 1 : 3 });
  }
  for (const v of stage) if (n2.sizes["assets/" + v] && !(n2.alley && /coll.json|letter|board|wall.webp/.test(v))) {
    n2.plan.push("assets/" + v);
    n2.get("assets/" + v, { p: 1 });
  }
  n2.get("assets/weapon/index.json", { p: 1 });
  n2.get("assets/weapon/grips.json", { p: 1 });
  n2.opening = (id, cp) => id === n2.entry && !cp && /^(a1|d1|e1)$/.test(id);
  const run = (k) => n2.segs[k]?.run().catch(() => {
  });
  n2.begin = () => {
    if (n2.live) return;
    n2.live = true;
    n2.hold = Infinity;
    n2.bg = 3;
    const essential = ["terrain", n2.light];
    if (n2.alley) essential.push("warehouse");
    if (n2.room && n2.entry === "d1") essential.push("jp");
    for (const k of essential) run(k);
    for (const who of n2.room ? ["luo", "feng", "he"] : ["he", "feng", "luo"])
      n2.get("assets/pk/m1_" + who + ".pk", { p: 21 });
    run("uniform");
    const full = () => {
      for (const k of ["in", "uniform", "jp", "lod", "au", "portraits", "our2", "jp2", "big", "N", "B", "D"]) run(k);
      Promise.all(["in", "uniform", "jp"].map((k) => n2.segs[k]?.run().catch(() => {
      }))).then(() => n2.warmRest("\u4EBA\u548C\u5C4B", true));
      n2.segs.portraits?.run().then(() => n2.warmRest("\u8138", true), () => {
      });
    };
    if (n2.opening(n2.entry) && !n2.free) Promise.all(essential.map((k) => n2.segs[k]?.run())).then(full, full);
    else if (/^[ef]/.test(n2.entry) && !n2.opening(n2.entry) && n2.need3) {
      const go = () => setTimeout(full, 600);
      for (const k of n2.need3) n2.up(n2.segs[k]?.files || [], 11);
      Promise.all(n2.need3.map((k) => n2.segs[k]?.run())).then(go, go);
    } else full();
    n2.pump();
  };
  const seen = /* @__PURE__ */ new WeakMap();
  let warming = Promise.resolve();
  n2.warmRest = (tag, people = false) => warming = warming.then(() => rest(tag, people)).catch((e) => console.warn("[\u540E\u53F0\u7F16]", tag, e));
  async function rest(tag, people) {
    const { scene, camera, renderer, world, chars, url } = ctx, sp = world.post?.sp;
    if (!sp || !ctx.webgpu || url.has("norender") || url.has("nowarm")) return;
    const t0 = performance.now(), S3 = [], tmp = [];
    if (people) for (const who of chars.models?.keys?.() || []) {
      try {
        const a = chars.spawn({ who, pos: [0, -60, 40 + tmp.length], yaw: 0 });
        tmp.push(a);
        chars.all.delete(a);
      } catch {
      }
    }
    let fresh = 0;
    scene.traverse((o) => {
      if (o.isLight) return;
      const M2 = o.material, key = M2 && (Array.isArray(M2) ? M2[0] : M2);
      const show = !key || seen.get(o) !== key;
      if (key && show) {
        seen.set(o, key);
        fresh++;
      }
      S3.push([o, o.visible, o.frustumCulled, o.layers.mask, o.isInstancedMesh ? o.count : -1]);
      o.visible = show;
      o.frustumCulled = false;
      if (o.isInstancedMesh && o.count === 0) o.count = o.instanceMatrix.count;
    });
    const obr = scene.onBeforeRender, rt = renderer.getRenderTarget(), mr = renderer.getMRT();
    let job;
    try {
      scene.onBeforeRender = () => {
      };
      renderer.setRenderTarget(sp.renderTarget);
      renderer.setMRT(sp.getMRT());
      job = renderer.compileAsync(scene, camera);
    } catch (e) {
      for (const a of tmp) a.dispose();
      throw e;
    } finally {
      renderer.setRenderTarget(rt);
      renderer.setMRT(mr);
      scene.onBeforeRender = obr;
      for (const [o, v, f, m, c] of S3) {
        o.visible = v;
        o.frustumCulled = f;
        o.layers.mask = m;
        if (c >= 0) o.count = c;
      }
    }
    try {
      await job;
    } finally {
      for (const a of tmp) a.dispose();
    }
    ctx.log("\u540E\u53F0\u7F16 " + tag + " " + fresh + " \u4EF6 " + ((performance.now() - t0) / 1e3).toFixed(1) + " \u79D2");
  }
  let early = false;
  ctx.bus.on("beat", ({ id }) => {
    if (!early && id === n2.entry) {
      early = true;
      Promise.resolve(n2.intro).then(() => setTimeout(() => n2.warmRest("\u85CF\u7740\u7684"), 300));
    }
    const next = /^(b3|b4|c2)$/.test(id) ? "d1" : /^d[345]$/.test(id) ? "e1" : /^e[567]$/.test(id) ? "f1" : null;
    if (!next) return;
    if (next === "f1") ctx.world.props?.ch4?.build?.()?.then?.(() => n2.warmRest("\u684C\u8FB9")).catch((e) => ctx.log("ch4", e.message));
    if (next === "e1") ctx.world.props?.ch3?.build().then(() => n2.warmRest("\u8D26\u623F")).catch((e) => ctx.log("ch3", e.message));
    for (const k of ["terrain", "B", "in", "uniform", "jp", "D"]) {
      run(k);
      n2.up(n2.segs[k]?.files || [], 12);
    }
    n2.up(all2.filter((u2) => u2.startsWith("assets/audio/vo/" + next + "_")), 12);
  });
}
async function fill(net, attr, src) {
  const step2 = 524288 / src.BYTES_PER_ELEMENT, tasks = [];
  for (let i = 0; i < src.length; i += step2) tasks.push(net.slice(() => {
    const hi = Math.min(src.length, i + step2);
    const bytes = (hi - i) * src.BYTES_PER_ELEMENT, off = i * src.BYTES_PER_ELEMENT;
    if (!(bytes % 4 || (src.byteOffset + off) % 4 || (attr.array.byteOffset + off) % 4)) {
      const a = new Uint32Array(attr.array.buffer, attr.array.byteOffset + off, bytes / 4);
      const b = new Uint32Array(src.buffer, src.byteOffset + off, bytes / 4);
      let j = 0;
      while (j < a.length && a[j] === b[j]) j++;
      if (j === a.length) return;
    }
    attr.array.set(src.subarray(i, hi), i);
    if (src.length > step2) attr.addUpdateRange(i, hi - i);
    attr.needsUpdate = true;
  }, src.length > step2 ? 2 : 0.25));
  await Promise.all(tasks);
}
function restore(net, C, files) {
  net.shadows = /* @__PURE__ */ new Map();
  net.seg("terrain", files, async () => {
    await Promise.all(files.map(async (u2) => {
      const q = await net.pk(u2, { p: 20, tag: "\u8857\u6BB5" });
      await Promise.all(q.m.map(async (m) => {
        const c = C[m.i], a = c.at, src = q.a.slice(m.a, m.a + 5);
        c.rim = seatPlaster(c.n, src);
        const fixed = /^(trim|road|frames|quay|cols\d?|props[12]|bank_win|bank_wall|bank_quay|bridge|boats)$/.test(c.n) || c.k === "sign";
        const attrs = [a.position, a.normal, a.uv, a.aux0.data];
        await Promise.all(attrs.map((attr, j) => fixed && !j ? null : fill(net, attr, src[j])));
        let at = 0;
        if (!fixed) for (const g of c.geos) {
          const I = g.index;
          await fill(net, I, src[4].subarray(at, at += I.count));
        }
        for (const g of c.geos) if (net.shadows.has(g)) await net.slice(net.shadows.get(g), 4);
      }));
    }));
    net.welder?.stop();
    net.shadows.clear();
  });
}
function transitions(ctx) {
  const n2 = ctx.net, active = /* @__PURE__ */ new Map(), backend = ctx.renderer.backend;
  function set(t2, lod) {
    if (ctx.webgpu) {
      t2.streamLOD = lod;
      return;
    }
    const gl = backend.gl, d = backend.get(t2);
    if (!gl || !d.textureGPU) return;
    const target = t2.isCompressedArrayTexture ? gl.TEXTURE_2D_ARRAY : gl.TEXTURE_2D;
    backend.state.bindTexture(target, d.textureGPU);
    gl.texParameterf(target, gl.TEXTURE_MIN_LOD, lod || -1e3);
  }
  n2.reveal = (t2, w) => {
    if (n2.free || w <= 4) return;
    const start = Math.log2(t2.image.width / w) + (active.get(t2) || 0);
    if (start > 0) {
      active.set(t2, start);
      set(t2, start);
    }
  };
  n2.blend = (dt2) => {
    for (const [t2, v] of active) {
      const k = Math.max(0, v - Math.min(0.025, dt2 * 0.65));
      if (k) active.set(t2, k);
      else active.delete(t2);
      if (Math.ceil(k * 16) !== Math.ceil(v * 16)) set(t2, Math.ceil(k * 16) / 16);
    }
  };
}
function seatPlaster(name, [p, n2, uv, aux2]) {
  if (!/^(w_|jt$|shells$)/.test(name)) return;
  const pairs = [];
  for (let v = 0; v + 3 < p.length / 3; v++) {
    const a = v * 12;
    if (aux2[a] !== 2 || aux2[a + 1] !== 2) continue;
    const i = v * 3, u2 = v * 2;
    if (uv[u2] !== uv[u2 + 2] || uv[u2 + 1] !== uv[u2 + 3]) continue;
    const axis = Math.abs(p[i] - p[i + 3]) > 0.02 ? 0 : 2;
    const h = i + axis, d = p[h] - p[h + 3];
    if (Math.abs(Math.abs(d) - 0.024) > 1e-3 || p[h] !== p[h + 9] || p[h + 3] !== p[h + 6]) continue;
    const s = Math.sign(d), du = uv[u2 + 6] - uv[u2], dv2 = uv[u2 + 7] - uv[u2 + 1];
    let left = -1, right = -1;
    for (let f = v - 1; f >= 0 && f >= v - 14; f--) {
      if (aux2[12 * f] !== 6 || aux2[12 * f + 1] !== 2) continue;
      const j = 3 * f;
      if (p[j] === p[i] && p[j + 1] === p[i + 1] && p[j + 2] === p[i + 2]) left = f;
      if (p[j] === p[i + 9] && p[j + 1] === p[i + 10] && p[j + 2] === p[i + 11]) right = f;
    }
    if (left >= 0 && right >= 0) pairs.push(v, left, right);
    const k = (Math.abs(d) - 0.016 + 2e-3) / (Math.hypot(du, dv2) || 1);
    for (let j = 0; j < 4; j++) {
      if (j === 1 || j === 2) {
        p[h + j * 3] -= s * 2e-3;
        uv[u2 + j * 2] += dv2 * k;
        uv[u2 + j * 2 + 1] -= du * k;
      }
      n2[(v + j) * 4 + axis] = s * 105;
      aux2[a + j * 12] = 6;
      aux2[a + j * 12 + 1] = 6;
      aux2[a + j * 12 + 2] = 85;
    }
    p[h + 9] = p[h] = p[h] - s * 0.016;
    v += 3;
  }
  for (let v = 0; v < p.length / 3; v++) {
    if (aux2[12 * v] !== 6) continue;
    if (aux2[12 * v + 1] === 2) {
      const axis = Math.abs(n2[4 * v]) > 65 ? 0 : 2;
      p[3 * v + axis] -= Math.sign(n2[4 * v + axis]) * 0.016;
    }
  }
  return Uint32Array.from(pairs);
}

// ../../../node_modules/three/examples/jsm/utils/BufferGeometryUtils.js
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

// ../../../node_modules/three/examples/jsm/utils/WorkerPool.js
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

// ../../../node_modules/three/examples/jsm/libs/ktx-parse.module.js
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
  const I = f + d._offset, V2 = I + v, C = V2 + B, F = C + L, O = new Uint8Array(t2.buffer, t2.byteOffset + I, v), T = new Uint8Array(t2.buffer, t2.byteOffset + V2, B), S3 = new Uint8Array(t2.buffer, t2.byteOffset + C, L), E2 = new Uint8Array(t2.buffer, t2.byteOffset + F, A);
  return n2.globalData = { endpointCount: D2, selectorCount: w, imageDescs: k, endpointsData: O, selectorsData: T, tablesData: S3, extendedData: E2 }, n2;
}

// ../../../node_modules/three/examples/jsm/libs/zstddec.module.js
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
  decode(array2, uncompressedSize = 0) {
    if (!instance) throw new Error("ZSTDDecoder: Await .init() before decoding.");
    const compressedSize = array2.byteLength;
    const compressedPtr = instance.exports.malloc(compressedSize);
    heap.set(array2, compressedPtr);
    if (uncompressedSize === 0) uncompressedSize = Number(instance.exports.ZSTD_findDecompressedSize(compressedPtr, compressedSize));
    if (uncompressedSize === -1) {
      instance.exports.free(compressedPtr);
      const parts = [];
      for (const out of this.decodeStreaming([array2])) parts.push(out);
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
    for (const array2 of arrays) {
      const compressedPtr = instance.exports.malloc(array2.byteLength);
      heap.set(array2, compressedPtr);
      heapView.setInt32(inputPtr, compressedPtr, true);
      heapView.setInt32(inputPtr + sizeOfPointer, array2.byteLength, true);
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

// ../../../node_modules/three/examples/jsm/math/ColorSpaces.js
var DisplayP3ColorSpace = "display-p3";
var LinearDisplayP3ColorSpace = "display-p3-linear";
var ExtendedSRGBColorSpaceImpl = {
  ...ColorManagement.spaces[SRGBColorSpace],
  outputColorSpaceConfig: { drawingBufferColorSpace: SRGBColorSpace, toneMappingMode: "extended" }
};

// ../../../node_modules/three/examples/jsm/loaders/KTX2Loader.js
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
    loader.load(url, (buffer2) => {
      this.parse(buffer2, onLoad, onError);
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
  parse(buffer2, onLoad, onError) {
    if (this.workerConfig === null) {
      throw new Error("THREE.KTX2Loader: Missing initialization with `.detectSupport( renderer )`.");
    }
    if (_taskCache.has(buffer2)) {
      const cachedTask = _taskCache.get(buffer2);
      return cachedTask.promise.then(onLoad).catch(onError);
    }
    this._createTexture(buffer2).then((texture2) => onLoad ? onLoad(texture2) : null).catch(onError);
  }
  _createTextureFrom(transcodeResult, container) {
    const { type: messageType, error, data: { faces, width, height, format, type, dfdFlags } } = transcodeResult;
    if (messageType === "error") return Promise.reject(error);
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
  async _createTexture(buffer2, config = {}) {
    const container = Mi(new Uint8Array(buffer2));
    const isBasisHDR = container.vkFormat === _i && container.dataFormatDescriptor[0].colorModel === 167;
    const needsTranscoder = container.vkFormat === it || isBasisHDR && !this.workerConfig.astcHDRSupported;
    if (!needsTranscoder) {
      return createRawTexture(container);
    }
    const taskConfig = config;
    const texturePending = this.init().then(() => {
      return this.workerPool.postMessage({ type: "transcode", buffer: buffer2, taskConfig }, [buffer2]);
    }).then((e) => this._createTextureFrom(e.data, container));
    _taskCache.set(buffer2, { promise: texturePending });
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
          } catch (error) {
            console.error(error);
            self.postMessage({ type: "error", id: message.id, error: error.message });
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
  function transcode(buffer2) {
    const ktx2File = new BasisModule.KTX2File(new Uint8Array(buffer2));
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
      const array2 = arrays[i];
      totalByteLength += array2.byteLength;
    }
    const result = new Uint8Array(totalByteLength);
    let byteOffset = 0;
    for (let i = 0; i < arrays.length; i++) {
      const array2 = arrays[i];
      result.set(array2, byteOffset);
      byteOffset += array2.byteLength;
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

// site/game/assets/char/model/ktx.js
var K;
function ktx2(renderer, path = "assets/char/model/basis/") {
  return K ||= new KTX2Loader().setTranscoderPath(path).setWorkerLimit(3).detectSupport(renderer);
}

// src/core/tex.js
var M = /* @__PURE__ */ new Map();
function texK(u2, o) {
  let q = M.get(u2);
  if (!q) {
    q = load(u2, o || {});
    M.set(u2, q);
    q.catch(() => M.delete(u2));
  }
  return q;
}
async function load(u2, { p = 5, tag = "", srgb = false, clamp: clamp2 = false, aniso = 8 }) {
  const g = state_default.__g, b = await g.net.take("assets/" + u2 + ".ktx2", { p, tag }), t2 = await new Promise((r, j) => ktx2(g.renderer).parse(b, r, j));
  t2.colorSpace = srgb ? SRGBColorSpace : NoColorSpace;
  t2.wrapS = t2.wrapT = clamp2 ? ClampToEdgeWrapping : RepeatWrapping;
  t2.minFilter = LinearMipmapLinearFilter;
  t2.magFilter = LinearFilter;
  t2.anisotropy = aniso;
  t2.flipY = false;
  t2.generateMipmaps = false;
  t2.needsUpdate = true;
  return t2;
}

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
      if (s === "rain" || s === "sun" || s === "dawn4") setAll(0);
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

// src/world/rel/mat.js
var FAR = () => positionWorld.z.greaterThan(66).select(1, 0);
var bankR = () => varying(mix(float(1), bankAt(positionWorld.x).r, FAR()));
var LAYERS = ["board", "render", "broken", "floor", "greybrick", "redbrick", "plaster", "plank", "char", "burlap", "slab", "dirt", "rubble", "rust", "paint", "tile", "ashlar", "stucco", "timber", "rope", "beans", "printed"];
var TILE = [3.2, 3, 1, 2.5, 2.4, 2.4, 2.6, 2, 1, 0.5, 3, 2.5, 2.4, 1, 1.2, 1.6, 4, 3, 1, 0.12, 0.5, 4];
var METAL = LAYERS.map((l) => l === "rust" ? 0.55 : l === "paint" ? 0.25 : 0);
var LAY = Object.fromEntries(LAYERS.map((l, i) => [l, i]));
var U = { streetGuide: uniform(0), nk: uniform(1), n3: uniform(0), acap: uniform(9), hole: uniform(0), day: uniform(0), keyP: uniform(new Vector3(0, 99, 0)), dust: uniform(0), wet: uniform(0), dustCol: uniform(new Color(0.4, 0.375, 0.34)), neon: uniform(1), lit: uniform(1), skyR: uniform(new Color(0.02, 0.022, 0.03)), em: uniform(1), sat: uniform(0.62), flood: uniform(1.05), refl: uniform(1.25) };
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
async function upload(net, arr, i, mm) {
  const work = [], backend = R0.backend;
  await net.slice(() => {
    putL(arr, i, mm);
    for (const m of arr.mipmaps) if (m.height >= 128) m.pushRows = (o) => {
      const rows = o.rowsPerImage || m.height / 4, stride = o.bytesPerRow || o.layerData.byteLength / rows;
      const step2 = Math.max(1, Math.floor(131072 / stride));
      for (let y2 = 0; y2 < rows; y2 += step2) {
        const count = Math.min(step2, rows - y2);
        work.push(() => {
          if (o.gl) {
            const gl = o.gl;
            backend.state.bindTexture(gl.TEXTURE_2D_ARRAY, backend.get(arr).textureGPU);
            gl.compressedTexSubImage3D(gl.TEXTURE_2D_ARRAY, o.mipLevel, 0, y2 * 4, i, m.width, count * 4, 1, o.glFormat, o.layerData.subarray(y2 * stride, (y2 + count) * stride));
          } else {
            const offset = o.dataOffset + y2 * stride;
            o.device.queue.writeTexture(
              { texture: o.textureGPU, mipLevel: o.mipLevel, origin: [0, y2 * 4, i] },
              m.data.subarray(offset, offset + count * stride),
              { bytesPerRow: stride },
              [o.textureWidth, count * 4, 1]
            );
          }
        });
      }
    };
    try {
      R0.initTexture(arr);
    } finally {
      for (const m of arr.mipmaps) delete m.pushRows;
    }
  }, 4);
  await Promise.all(work.map((f) => net.slice(f, 1)));
}
async function layer(net, l, p, z = 1) {
  const q = await net.pk(`assets/pk/${p < 20 ? "s_" : ""}t${z}_${l}.pk`, { p, tag: "\u8D34\u56FE" });
  return Promise.all(q.r.map(parse));
}
async function loadTex(renderer, net, p = 2) {
  R0 = renderer;
  MACRO = makeMacro();
  const sg = texK("world/signs", { p, tag: "\u573A\u666F", clamp: true }), dc = (n2) => texK("world/" + n2, { p, tag: "\u573A\u666F", clamp: n2 !== "scar" }), dg = Promise.all([dc("scar"), dc("slogan")]);
  await Promise.all(LAYERS.map(async (l) => {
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
  return { TA, TB, MACRO, SIGN };
}
async function moreTex(net, p = 23) {
  let A, B;
  const order = ["plaster", "greybrick", "burlap", "plank", "render", "dirt", ...LAYERS];
  const queue = [...new Set(order)];
  for (const [j, l] of queue.entries()) {
    const next = queue[j + 1];
    if (next) net.get("assets/pk/t1_" + next + ".pk", { p });
    const [a, b] = await layer(net, l, p);
    if (!A) {
      A = mkArr(a, true);
      B = mkArr(b, false);
    }
    for (const [arr, m] of [[A, a], [B, b]]) await upload(net, arr, LAY[l], m.mipmaps);
  }
  await net.slice(() => {
    const oa = TA, ob = TB;
    TA = A;
    TB = B;
    if (RT.A) RT.A.value = A;
    if (RT.B) RT.B.value = B;
    net.reveal(A, oa.image.width);
    net.reveal(B, ob.image.width);
    oa.dispose();
    ob.dispose();
  }, 4);
}
async function bigTex(renderer, net, p = 60) {
  await net.segs.in.run();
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
      await upload(net, T, i, full.mipmaps);
    }
  }
  await net.slice(() => {
    const oa = TA, ob = TB;
    TA = A;
    TB = B;
    if (RT.A) RT.A.value = A;
    if (RT.B) RT.B.value = B;
    net.reveal(A, oa.image.width);
    net.reveal(B, ob.image.width);
    oa.dispose();
    ob.dispose();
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
    const w3 = float(1).toVar();
    if (o.prop) If(U.n3.greaterThan(0.5).and(la.equal(LAY.render)), () => {
      const lo = TX("A", uvA).depth(la).level(float(4.5)).rgb.toVar();
      c.assign(c.clamp(lo.mul(0.62), lo.mul(1.22)));
      const q1 = texture(MACRO, um.mul(vec2(0.231, 0.187)).add(vec2(0.13, 0.71))).level(0).toVar(), q2 = texture(MACRO, um.mul(vec2(0.71, 0.083)).add(vec2(0.4, 0.2))).level(0).toVar(), q3 = texture(MACRO, um.yx.mul(0.093).add(vec2(0.55, 0.31))).level(0).toVar();
      w3.assign(smoothstep(0.5, 0.66, q1.g.mul(0.62).add(q3.r.mul(0.38))));
      c.assign(mix(mix(lo, c, 0.22), c, w3));
      n2.assign(mix(mix(vec2(0.5), n2, 0.35), n2, w3));
      const dr = smoothstep(0.52, 0.74, q2.g).mul(smoothstep(0.36, 0.62, q3.g)).toVar(), dp = smoothstep(0.48, 0.7, q3.g.mul(0.6).add(q1.r.mul(0.4))).toVar();
      c.mulAssign(mix(vec3(1), vec3(0.66, 0.6, 0.5), dr.mul(0.75)));
      c.mulAssign(mix(vec3(1.06, 1.05, 1.02), vec3(0.7, 0.71, 0.68), dp));
      r.assign(mix(r, r.mul(0.72), dp.mul(0.6)));
    });
    const gBx = dFdx(uvB).toVar(), gBy = dFdy(uvB).toVar();
    If(v0.x.greaterThan(5e-4), () => {
      const A2 = TX("A", uvB).depth(lb).grad(gBx, gBy).toVar(), B2 = TX("B", uvB).depth(lb).grad(gBx, gBy).toVar(), k = smoothstep(0.36, 0.64, v0.x.mul(1.6).sub(0.3).add(A2.a.sub(h).mul(0.35)).add(m2.g.sub(0.5).mul(0.55)).add(m1.g.sub(0.5).mul(0.35))).mul(smoothstep(0, 0.04, v0.x)).toVar();
      const pr = lb.equal(LAY.printed).toVar();
      if (o.prop) k.mulAssign(pr.select(1, w3.mul(0.92).add(0.08)));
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
      c.assign(mix(c, vec3(dot(c, vec3(0.3, 0.59, 0.11))).mul(vec3(1.06, 1, 0.92)), la.equal(LAY.rubble).or(lb.equal(LAY.rubble)).select(0.62, 0)));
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
      const isP = (l) => l.equal(LAY.plaster).or(l.equal(LAY.render)).or(l.equal(LAY.stucco)), isB = (l) => l.equal(LAY.greybrick).or(l.equal(LAY.redbrick)), pb = isP(lb).and(isB(la)), pa = isP(la).and(isB(lb)), pm = pb.select(k0, pa.select(k0.oneMinus(), 1)).toVar(), dx = dFdx(um).toVar(), dy = dFdy(um).toVar(), qx = dFdx(pm).toVar(), qy = dFdy(pm).toVar(), fd = smoothstep(0.03, 8e-3, max(dx.length(), dy.length())), sg = dx.x.mul(dy.y).sub(dx.y.mul(dy.x)).sign(), g = vec2(qx.mul(dy.y).sub(qy.mul(dx.y)), qy.mul(dx.x).sub(qx.mul(dy.x))).mul(sg).toVar(), gd = g.div(g.length().max(1e-7)), lo = smoothstep(0.015, 0.2, pm).mul(smoothstep(0.66, 0.34, pm)).mul(fd).mul(mix(1, smoothstep(0.46, 0.21, pm).mul(0.42), U.streetGuide)).toVar(), hi = smoothstep(0.45, 0.74, pm).mul(smoothstep(0.995, 0.84, pm)).mul(fd).toVar();
      c.mulAssign(lo.mul(-0.62).add(1));
      ao.mulAssign(lo.mul(-0.55).add(1));
      c.assign(mix(c, c.mul(1.18).add(vec3(0.045, 0.041, 0.035)), hi));
      r.assign(mix(r, float(0.95), max(lo, hi)));
      n2.assign(n2.sub(gd.mul(max(hi, lo.mul(0.6))).mul(mix(0.3, 0.16, U.streetGuide))).clamp(0.05, 0.95));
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
    if (o.prop) If(U.n3.greaterThan(0.5).and(positionWorld.x.lessThan(-200)).and(positionWorld.z.greaterThan(-300.6)), () => {
      const hv = vec3(-300, 5.75, -300.2).sub(positionWorld).toVar(), hd = hv.length().max(0.4).toVar(), ln = dot(normalWorldGeometry, hv.div(hd)).mul(0.8).add(0.2).clamp(0, 1), fa = float(1.55).div(hd.mul(hd).mul(0.11).add(1));
      c.mulAssign(ln.mul(fa).mul(1).add(0.24));
      const fl3 = smoothstep(0.6, 0.9, normalWorldGeometry.y).toVar(), gm = texture(MACRO, positionWorld.xz.mul(0.37)).toVar(), g2m = texture(MACRO, positionWorld.xz.mul(1.9)).toVar(), mud = smoothstep(0.38, 0.64, gm.g.mul(0.65).add(g2m.r.mul(0.35))).toVar();
      c.mulAssign(mix(vec3(1), mix(vec3(0.78, 0.72, 0.63), vec3(0.4, 0.355, 0.3), mud).mul(g2m.a.mul(0.5).add(0.72)), fl3));
      r.assign(mix(r, r.mul(mud.mul(-0.25).add(1)), fl3));
    });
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
      const js2 = smoothstep(0.5, 0.2, up).mul(sw).toVar();
      c.mulAssign(mix(float(1), U.acap.div(dot(c, vec3(0.3, 0.59, 0.11)).max(0.01)).min(1), js2));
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
    const q1 = vec2(P.x, P.y.negate()), S3 = texture(SCAR, q1.mul(1 / 4.7).add(vec2(G.x.mul(0.23), G.z.mul(0.41)))).grad(vec2(gx.x, gx.y.negate()).mul(1 / 4.7), vec2(gy.x, gy.y.negate()).mul(1 / 4.7)).toVar(), t2 = (P2) => vec2(P2.y, P2.x).mul(1 / 3.3).add(vec2(0.17, 0.63)), S22 = texture(SCAR, t2(P)).grad(vec2(gx.y, gx.x).mul(1 / 3.3), vec2(gy.y, gy.x).mul(1 / 3.3)).toVar();
    const zoneA = smoothstep(0.4, 0.62, rg.g).toVar(), zoneB = smoothstep(0.6, 0.38, rg.g).toVar(), near = smoothstep(0.55, 0.3, rg.r).toVar();
    const dr = S3.g.mul(smoothstep(0.3, 0.6, rg.b.mul(0.5).add(rg.r.mul(0.5)))).mul(scar ? 0.45 : 0.85).mul(pw).toVar();
    c.mulAssign(mix(vec3(1), vec3(0.4, 0.345, 0.275), dr));
    r.assign(mix(r, float(0.55), dr.mul(0.6)));
    const sk = smoothstep(0.62, 0.86, rg.r.mul(0.7).add(m1.g.mul(0.3)).add(W.y.mul(0.012))).mul(scar ? 0.35 : 0.75).mul(pw);
    c.mulAssign(mix(vec3(1), vec3(0.3, 0.28, 0.265), sk));
    const ck = max(S3.r.mul(zoneA), S22.r.mul(zoneB)).mul(pw).toVar();
    c.mulAssign(ck.mul(-0.8).add(1));
    ao.mulAssign(ck.mul(-0.5).add(1));
    const pt = max(S3.b.mul(zoneB.max(near.mul(0.8))), S22.b.mul(near)).mul(pw).mul(scar ? 0 : 1).toVar();
    If(pt.greaterThan(0.05), () => {
      const e = 0.01, d1 = texture(SCAR, q1.add(vec2(e, 0)).mul(1 / 4.7).add(vec2(G.x.mul(0.23), G.z.mul(0.41)))).grad(vec2(gx.x, gx.y.negate()).mul(1 / 4.7), vec2(gy.x, gy.y.negate()).mul(1 / 4.7)).b.sub(S3.b), d2 = texture(SCAR, q1.sub(vec2(0, e)).mul(1 / 4.7).add(vec2(G.x.mul(0.23), G.z.mul(0.41)))).grad(vec2(gx.x, gx.y.negate()).mul(1 / 4.7), vec2(gy.x, gy.y.negate()).mul(1 / 4.7)).b.sub(S3.b);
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
    const W = positionWorld, G = normalWorldGeometry, west = W.x.lessThan(0.47), wst = west.select(1, 0).toVar(), inn = west.select(G.x.greaterThan(0.2), W.z.greaterThan(53).select(G.z.lessThan(-0.8).and(W.z.lessThan(53.63)), W.z.lessThan(0.47).select(G.z.greaterThan(0.2), true))).toVar(), post = W.x.greaterThan(1).and(W.z.greaterThan(1)).and(W.z.lessThan(53)).toVar(), P = vec2(west.select(W.z.negate(), post.select(atan(W.z.sub(W.z.div(9).round().mul(9)), W.x.sub(W.x.div(8).round().mul(8))).mul(-0.4).add(W.x.div(8).round().mul(3.7)).add(W.z.div(9).round().mul(5.3)), W.z.greaterThan(53).select(W.x.negate(), um.x))), W.y).toVar(), gPx = dFdx(P).toVar(), gPy = dFdy(P).toVar(), y2 = P.y, fl = y2.mod(4.4).toVar(), m3 = texture(MACRO, P.mul(vec2(1 / 3.1, 1 / 3.9)).add(0.13)).toVar(), m4a = texture(MACRO, P.mul(1 / 0.62).add(0.71)), m4b = texture(MACRO, vec2(P.x.mul(0.79).sub(P.y.mul(0.61)), P.x.mul(0.61).add(P.y.mul(0.79))).mul(1 / 0.97).add(0.23)), m4 = mix(m4a, m4b, smoothstep(0.4, 0.6, m1.g)).toVar(), m5 = texture(MACRO, vec2(P.x.mul(0.87).add(P.y.mul(0.49)), P.y.mul(0.87).sub(P.x.mul(0.49))).mul(1 / 0.185).add(0.39)).toVar();
    const pf = m4.g.mul(0.4).add(m2.a.mul(0.22)).add(m3.g.mul(0.42)).add(m3.r.sub(0.5).mul(0.15)).add(m5.g.sub(0.5).mul(0.11)).add(0.012).add(smoothstep(1.47, 1.45, fl).mul(0.05)).add(smoothstep(0.5, 0, fl).mul(0.1)).toVar(), pgx = dFdx(pf).toVar(), pgy = dFdy(pf).toVar(), pG = vec2(pgx.mul(gPy.y).sub(pgy.mul(gPx.y)), pgy.mul(gPx.x).sub(pgx.mul(gPy.x))).mul(gPx.x.mul(gPy.y).sub(gPx.y.mul(gPy.x)).sign()).toVar(), pD = pG.div(pG.length().max(1e-9)).toVar(), pw = max(float(45e-4), pgx.abs().add(pgy.abs())).toVar(), pnear = smoothstep(0.02, 6e-3, max(gPx.length(), gPy.length())).toVar();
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
      const pk = smoothstep(pw.negate(), pw, pf.sub(0.678)).toVar(), und = pf.sub(0.678).toVar(), dep = smoothstep(0.03, 0.062, und.add(m5.r.sub(0.5).mul(0.075)).add(m4.a.sub(0.5).mul(0.03))).toVar(), sh = smoothstep(0.026, 2e-3, und).mul(pk).mul(smoothstep(0.55, -0.65, pD.y).mul(0.62).add(0.3)).toVar(), lip2 = smoothstep(-0.013, -2e-3, und).mul(pk.oneMinus()).mul(pnear).toVar();
      const uc = mix(mix(vec3(0.315, 0.298, 0.258), vec3(0.245, 0.24, 0.208), da), mix(vec3(0.205, 0.186, 0.154), vec3(0.158, 0.148, 0.124), da), dep).mul(m5.g.mul(0.42).add(m2.g.mul(0.36)).add(0.6));
      pc.mulAssign(smoothstep(-0.1, -0.012, und).mul(pk.oneMinus()).mul(m5.r.mul(0.34)).oneMinus());
      pc.assign(mix(pc, uc, pk));
      pc.mulAssign(sh.mul(-0.66).add(1));
      pc.assign(mix(pc, mix(vec3(0.46, 0.44, 0.39), vec3(0.3, 0.315, 0.27), da), lip2.mul(smoothstep(-0.75, 0.45, pD.y).mul(0.55).add(0.12))));
      const tm = (q, k) => texture(MACRO, q).grad(gPx.mul(k), gPy.mul(k)), ff = (P2) => tm(P2.mul(vec2(1 / 5.3, 1 / 4.6)).add(vec2(0.31, 0.52)), vec2(1 / 5.3, 1 / 4.6)).r.mul(0.5).add(tm(P2.mul(1 / 1.45).add(0.2), 1 / 1.45).g.mul(0.34)).add(tm(P2.mul(1 / 0.41), 1 / 0.41).g.mul(0.1)), bias = smoothstep(0.75, 0.05, lo).mul(0.24).add(smoothstep(0.55, 0, wi).mul(wst.oneMinus().mul(0.07).add(0.17))).add(smoothstep(0.55, 0.05, fl).mul(0.1)).add(smoothstep(0.95, 0.05, ho).mul(0.2)).sub(wst.oneMinus().mul(0.022)).toVar(), F = ff(P).add(m5.g.sub(0.5).mul(0.045)).add(m4.a.sub(0.5).mul(0.022)).add(bias).toVar(), dF = vec2(0).toVar();
      const bk = smoothstep(0.59, 0.602, F).toVar(), rim = smoothstep(0.57, 0.594, F).mul(smoothstep(0.622, 0.6, F)).toVar();
      If(rim.greaterThan(2e-3), () => {
        const f0 = ff(P).toVar();
        dF.assign(vec2(ff(P.add(vec2(0.016, 0))).sub(f0), ff(P.add(vec2(0, 0.016))).sub(f0)));
      });
      const bA = vec4(0.2, 0.2, 0.2, 0.5).toVar(), bB = vec4(0.5, 0.5, 0.9, 1).toVar();
      If(bk.greaterThan(2e-3).and(post.not()), () => {
        const buv = P.div(TILE[LAY.redbrick]), bx = gPx.div(TILE[LAY.redbrick]), by2 = gPy.div(TILE[LAY.redbrick]);
        bA.assign(TX("A", buv).depth(int(LAY.redbrick)).grad(bx, by2));
        bB.assign(TX("B", buv).depth(int(LAY.redbrick)).grad(bx, by2));
      });
      const by = dot(bA.rgb, vec3(0.3, 0.59, 0.11)), bc = mix(vec3(by), bA.rgb, 0.46).mul(vec3(0.8, 0.75, 0.7)).mul(m2.g.mul(0.5).add(0.62)).mul(mix(vec3(1), vec3(1.75, 1.66, 1.52), U.day)).toVar();
      {
        const up2 = smoothstep(4e-3, -6e-3, dF.y).mul(0.5).add(0.5);
        bc.mulAssign(smoothstep(0.6, 0.632, F).oneMinus().mul(up2).mul(-0.72).add(1));
        bc.mulAssign(smoothstep(0.602, 0.69, F).mul(0.25).add(0.75));
      }
      If(post, () => {
        bc.assign(c.mul(m2.g.mul(0.35).add(0.78)));
        bB.assign(vec4(n2, r, ao));
      });
      const ic = mix(pc, bc, bk).toVar();
      ic.assign(mix(ic, mix(vec3(0.33, 0.305, 0.262), vec3(0.2, 0.195, 0.168), da), rim.mul(mix(float(0.75), float(0.5), da)).mul(m5.r.mul(0.7).add(0.45)).clamp(0, 1)));
      cc.assign(mix(cc, mix(cc.mul(0.55), pc.mul(tone).mul(seam.mul(-0.35).add(1)), smoothstep(0.66, 0.56, pf)), wst.oneMinus()));
      c.assign(mix(ic, cc, fr));
      const nn2 = mix(mix(vec2(0.5), n2, 0.3), bB.xy, bk).add(dF.mul(rim).mul(9).clamp(-0.32, 0.32)).add(pD.mul(lip2.add(sh.mul(0.5))).mul(bk.oneMinus()).mul(0.26)).toVar();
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
    for (const [cell2, r0, r1, kd] of [[0.52, 0.04, 0.115, 0.75], [0.27, 0.016, 0.042, 1]]) {
      const q = P.div(cell2).add(cell2 * 7), id = floor(q).toVar(), f = fract(q), ct = vec2(h2(id, 1).mul(0.6).add(0.2), h2(id, 2).mul(0.6).add(0.2)), sz = h2(id, 3);
      dent(f.sub(ct).mul(cell2), mix(float(r0), float(r1), sz.mul(sz)), step(h2(id, 4), dn2.mul(kd)), h2(id, 5));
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
    const aoW = smoothstep(-0.02, 0.2, q.y.oneMinus()).mul(0.62).add(0.38).mul(smoothstep(-0.02, 0.1, min(q.x, q.x.oneMinus())).mul(0.35).add(0.65)).toVar(), ceil2 = smoothstep(1.02, fw.y.mul(2).add(1.03), room.y).toVar(), side = smoothstep(0.95, fw.x.mul(2).add(0.96), abs(room.x.sub(0.5))).toVar();
    const ln = (x, w, f) => smoothstep(w.add(f), w, x), gx = abs(fract(q.x.div(sx).add(0.5)).sub(0.5)).mul(sx), gy = abs(fract(q.y.mul(3).add(0.5)).sub(0.5)).div(3), bar = max(ln(gx, float(0.018), fw.x), ln(gy, float(0.012), fw.y).mul(kind.lessThan(2e-3).select(1, 0))).toVar();
    const r2 = fract(rn2.mul(57.31)), cur = float(0), fold = sin(q.x.mul(90).add(rn2.mul(40))).mul(0.12).add(0.62);
    const glow = smoothstep(0, 0.9, q.y).mul(0.75).add(0.35).mul(smoothstep(0.75, 0.1, q.distance(vec2(fract(rn2.mul(91.3)).mul(0.5).add(0.25), 0.86))).mul(1.1).add(0.5));
    const goods = mix(float(1), fract(sin(floor(q.x.mul(22)).mul(12.98).add(floor(q.y.mul(5)).mul(78.2)).add(rn2.mul(99))).mul(43758.5)).mul(0.75).add(0.35), kind.greaterThan(2e-3).select(1, 0).mul(step(q.y, 0.62)));
    const c = tc.rgb.mul(tc.rgb).mul(4).mul(0.55).mul(glow).mul(mix(float(1), fold, cur)).mul(goods).mul(em).mul(mix(float(0.55), float(2), fract(rn2.mul(23.7)).pow(1.6).max(isK))).mul(mix(mix(float(0.82), float(0.52), side), float(1.3), ceil2).mul(cur.oneMinus()).add(cur)).mul(aoW.mul(0.5).add(0.5)).toVar();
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

// src/world/rel/geo.js
var SET = ["N", "B", "D"];
var AT = ["lN", "lB", "lD"];
async function loadGeo(net, p = 3) {
  const o = { p, tag: "\u573A\u666F" }, meta = await net.json("assets/pk/w.json", o), n2 = meta.np, C = [];
  const [G, N2] = await Promise.all([["g0", "g1", "g2"], [net.light]].map((group) => Promise.all(group.map((k) => net.pk(net.zone(k), o)))));
  restore(net, C, Array.from({ length: n2 }, (_, i) => "assets/pk/w_g" + i + ".pk"));
  for (const q of G) for (const m of q.m) {
    const c = meta.chunks[m.i], A = q.a.slice(m.a, m.a + 5), at = {};
    const rim = seatPlaster(c.n, A);
    at.position = new BufferAttribute(A[0], 3);
    at.normal = new BufferAttribute(A[1], 4, true);
    at.uv = new BufferAttribute(A[2], 2);
    const t2 = { setAttribute: (k, v) => {
      at[k] = v;
    } };
    aux(t2, A[3]);
    if (c.k === "uber") AT.forEach((k, s) => {
      at[k] = new BufferAttribute(new Uint16Array(0), 4, true);
    });
    const ids = m.ce || [{ n: A[4].length, mn: c.mn, mx: c.mx }];
    let i0 = 0;
    const geos = ids.map((e) => {
      const g = new BufferGeometry();
      g.at = at;
      g.setIndex(new BufferAttribute(A[4].subarray(i0, i0 += e.n).slice(), 1));
      g.boundingBox = new Box3(new Vector3(...e.mn), new Vector3(...e.mx));
      g.boundingSphere = g.boundingBox.getBoundingSphere(new Sphere());
      return g;
    });
    C[m.i] = { ...c, rim, at, geos, geo: geos[0] };
  }
  for (const q of N2) for (const m of q.m) {
    const c = C[m.i];
    c.at["l" + net.light].array = lipLight(c.rim, q.a[m.a]);
  }
  for (const c of C) {
    if (c.k === "uber") {
      for (const [k, v] of [["lN", 1500], ["lB", 1500], ["lD", 8200]]) if (k !== "l" + net.light) c.at[k].array = new Uint16Array(c.nv * 4).fill(v);
    }
    if (c.k === "uber") for (const k of AT) c.at[k].count = c.nv;
    for (const g of c.geos) {
      for (const k in c.at) g.setAttribute(k, c.at[k]);
      delete g.at;
    }
  }
  for (const c of C) if (/^(cols\d?|props[12])$/.test(c.n)) {
    const P = c.at.position.array, r = c.n[0] === "c" ? 1.42 : 0.62;
    for (const g of c.geos) {
      const I = g.index.array;
      for (let i = 0; i < I.length; i += 3) {
        const a = I[i] * 3;
        if (Math.abs(P[a] - 24) < r && Math.abs(P[a + 2] - 9) < r) I[i + 1] = I[i + 2] = I[i];
      }
    }
  }
  const more = async (s, p2 = 30) => {
    const L = await Promise.all(Array.from({ length: n2 }, (_, i) => net.pk("assets/pk/w_" + s + i + ".pk", { p: p2, tag: "\u5149" + s })));
    await Promise.all(L.flatMap((q) => q.m.map(async (m) => {
      const c = C[m.i];
      if (c.rim) await net.segs.terrain.run();
      return fill(net, c.at[AT[SET.indexOf(s)]], lipLight(c.rim, q.a[m.a]));
    })));
  };
  return { chunks: C, meta, more, files: (s) => Array.from({ length: n2 }, (_, i) => "assets/pk/w_" + s + i + ".pk"), baked: [true, true, true] };
}
function aux(g, u8) {
  const ib = new InterleavedBuffer(u8, 12);
  g.setAttribute("aux0", new InterleavedBufferAttribute(ib, 4, 0, true));
  g.setAttribute("aux1", new InterleavedBufferAttribute(ib, 4, 4, true));
  g.setAttribute("tint", new InterleavedBufferAttribute(ib, 4, 8, true));
}
function meshGeo(M2) {
  const f = M2.finish ? M2.finish() : M2, n2 = f.pos.length / 3, g = new BufferGeometry();
  g.setAttribute("position", new BufferAttribute(f.pos, 3));
  g.setAttribute("normal", new BufferAttribute(f.nor, 4, true));
  g.setAttribute("uv", new BufferAttribute(f.uv, 2));
  const u2 = new Uint8Array(n2 * 12);
  for (let i = 0; i < n2; i++) {
    u2.set(f.a0.subarray(i * 4, i * 4 + 4), i * 12);
    u2.set(f.a1.subarray(i * 4, i * 4 + 4), i * 12 + 4);
    u2.set(f.tint.subarray(i * 4, i * 4 + 4), i * 12 + 8);
  }
  aux(g, u2);
  g.setIndex(new BufferAttribute(f.idx, 1));
  g.computeBoundingSphere();
  g.computeBoundingBox();
  return g;
}
async function loadProbes(net, s, p = 4) {
  const q = await net.pk(p < 20 ? net.zone("p" + s) : "assets/pk/w_p" + s + ".pk", { p, tag: "\u5149" + s }), out = {};
  for (const m of q.m) {
    const h = m.h, f = m.f, d = q.a[m.a], S3 = m.k[0] === "c" ? 1 : 3;
    const t2 = new Data3DTexture(d, h[0], h[1], h[2] * S3);
    t2.type = HalfFloatType;
    t2.format = RGBAFormat;
    t2.minFilter = t2.magFilter = LinearFilter;
    t2.wrapS = t2.wrapT = t2.wrapR = ClampToEdgeWrapping;
    t2.unpackAlignment = 1;
    t2.generateMipmaps = false;
    t2.needsUpdate = true;
    out[m.k] = { t: t2, mn: f.slice(0, 3), mx: f.slice(3), res: [...h] };
  }
  return out;
}
function simplify(P, I, cell2) {
  const M2 = /* @__PURE__ */ new Map(), V2 = [], O = [], id = (i) => {
    const x = P[i * 3], y2 = P[i * 3 + 1], z = P[i * 3 + 2], k = ((Math.round(x / cell2) + 16384) * 32768 + Math.round(y2 / cell2) + 16384) * 32768 + Math.round(z / cell2) + 16384;
    let j = M2.get(k);
    if (j === void 0) {
      j = V2.length / 3;
      M2.set(k, j);
      V2.push(x, y2, z);
    }
    return j;
  };
  for (let i = 0; i < I.length; i += 3) {
    const a = id(I[i]), b = id(I[i + 1]), c = id(I[i + 2]);
    if (a !== b && b !== c && a !== c) O.push(a, b, c);
  }
  return [new Float32Array(V2), V2.length / 3 > 65535 ? new Uint32Array(O) : new Uint16Array(O)];
}
function mesh(g, [pos, idx]) {
  const h = new BufferGeometry();
  h.setAttribute("position", new BufferAttribute(pos, 3));
  h.setIndex(new BufferAttribute(idx, 1));
  h.boundingBox = g.boundingBox;
  h.boundingSphere = g.boundingSphere;
  return h;
}
function weld(g, cell2) {
  return mesh(g, simplify(g.attributes.position.array, g.index.array, cell2));
}
function shadowWorker() {
  const url = URL.createObjectURL(new Blob([`const positions=new Map();onmessage=({data:[id,P,I]})=>{if(P)positions.set(id,P);const a=(${simplify})(positions.get(id),I,.07);postMessage(a,a.map(v=>v.buffer))}`], { type: "text/javascript" }));
  const worker = new Worker(url), jobs = [], sent = /* @__PURE__ */ new WeakSet();
  URL.revokeObjectURL(url);
  worker.onmessage = (e) => jobs.shift().resolve(e.data);
  worker.onerror = (e) => {
    for (const j of jobs.splice(0)) j.reject(Error(e.message));
  };
  return { stop: () => worker.terminate(), async make(g) {
    const data = await new Promise((resolve, reject) => {
      jobs.push({ resolve, reject });
      const a = g.attributes.position;
      worker.postMessage([a.id, sent.has(a) ? null : a.array, g.index.array]);
      sent.add(a);
    });
    return mesh(g, data);
  } };
}
function lipLight(pairs, data) {
  if (pairs) for (let i = 0; i < pairs.length; i += 3) {
    const start = pairs[i] * 4, a = pairs[i + 1] * 4, b = pairs[i + 2] * 4;
    data.copyWithin(start, a, a + 4);
    data.copyWithin(start + 4, a, a + 4);
    data.copyWithin(start + 8, b, b + 4);
    data.copyWithin(start + 12, b, b + 4);
  }
  return data;
}

// src/world/rel/sky.js
var S2 = { dawn: uniform(0), k: uniform(1), fire: uniform(1), cool: uniform(0), dusk: uniform(0), grey: uniform(0), duskD: uniform(new Vector3(-0.9, 0.087, 0.42).normalize()) };
var lobe = (az, a, w) => {
  const q = fract(az.sub(a).div(6.28318).add(0.5)).sub(0.5).mul(6.28318);
  return exp(q.mul(q).div(w * w).negate());
};
var skyFn = Fn(([d, cl2]) => {
  const e = d.y.max(0), az = atan(d.x, d.z.negate()), low = exp(e.div(-0.22)).toVar(), mid = exp(e.div(-0.7));
  const p = d.xz.div(d.y.max(0).add(0.16)).toVar(), t2 = time.mul(16e-4), w = texture(MACRO, p.mul(0.09).add(t2)).rg.sub(0.5).toVar(), n1 = texture(MACRO, p.mul(0.1).add(w.mul(0.16)).add(vec2(t2.mul(2), t2))).r, n2 = texture(MACRO, p.mul(0.33).add(w.mul(0.3)).add(vec2(t2.mul(3), 0))).g, c = smoothstep(0.22, 0.86, n1.mul(0.68).add(n2.mul(0.32))).toVar();
  const glow = lobe(az, -1.2, 0.9).mul(0.3).add(lobe(az, -0.1, 0.9).mul(0.24)).add(lobe(az, 1.35, 0.45).mul(0.34)).mul(low.mul(low).mul(low).mul(0.9).add(mid.mul(0.025))).mul(S2.fire);
  const back = smoothstep(2.2, 3.1, abs(az)).mul(0.018).mul(low);
  const cw = S2.cool.mul(smoothstep(0.8, 0.25, d.z.div(d.xz.length().max(0.01)))).toVar();
  const night = mix(vec3(42e-4, 52e-4, 78e-4), vec3(5e-3, 0.0115, 0.0215), cw).mul(mid.mul(0.7).add(1)).mul(c.mul(1.1).add(0.5)).mul(mix(float(1), smoothstep(0.03, 1e-3, glow).mul(0.75).add(0.25), cw)).add(mix(vec3(1, 0.4, 0.13), mix(vec3(0.6, 0.5, 0.43), vec3(1, 0.42, 0.15), smoothstep(4e-3, 0.1, glow)), cw).mul(glow).mul(cw.mul(-0.45).add(1)).mul(c.mul(1.25).add(0.35))).add(vec3(1, 0.58, 0.32).mul(back).mul(c.add(0.5)).mul(BK.avg)).toVar();
  If(BK.red.greaterThan(0), () => {
    night.addAssign(vec3(1, 0.115, 0.03).mul(BK.red).mul(low.mul(0.062).add(mid.mul(0.012))).mul(c.mul(1.5).add(0.22)).mul(d.z.div(d.xz.length().max(0.01)).mul(0.25).add(0.9)));
  });
  If(S2.dusk.greaterThan(0), () => {
    const sd2 = dot(d, S2.duskD).max(0), az2 = sd2.pow(5), cl3 = c.mul(1.25).add(0.25);
    night.addAssign(mix(vec3(0.034, 0.04, 0.07), vec3(0.185, 0.056, 0.042), low).mul(cl3).mul(S2.dusk));
    night.addAssign(vec3(1, 0.145, 0.036).mul(low.mul(0.72).add(mid.mul(0.13))).mul(az2.mul(0.9).add(0.1)).mul(cl3).mul(S2.dusk));
    night.addAssign(vec3(1, 0.2, 0.048).mul(sd2.pow(40)).mul(0.62).add(vec3(1, 0.155, 0.028).mul(smoothstep(0.99952, 0.99978, sd2)).mul(5).mul(smoothstep(0.75, 0.35, c).mul(0.7).add(0.3))).mul(S2.dusk));
  });
  const sd = vec3(0.8, 0.1, 0.35).normalize(), s = dot(d, sd).max(0), h = exp(e.mul(-2.6)), hl = exp(e.mul(-7));
  const cc = smoothstep(0.3, 0.8, n1.mul(0.55).add(n2.mul(0.45)));
  const dw = mix(vec3(0.4, 0.5, 0.68), vec3(0.62, 0.7, 0.82), h).mul(cc.mul(0.62).add(0.62)).add(vec3(1, 0.6, 0.33).mul(s.pow(6)).mul(1.9).mul(h.mul(0.65).add(0.35)).mul(cc.mul(-0.45).add(1.1))).add(vec3(1, 0.56, 0.34).mul(s.mul(0.75).add(0.25)).mul(hl).mul(0.34)).add(vec3(1, 0.55, 0.32).mul(s.mul(s)).mul(smoothstep(0.45, 0.75, cc).mul(smoothstep(1, 0.7, cc))).mul(h).mul(0.42)).toVar();
  If(S2.grey.greaterThan(0), () => {
    dw.assign(mix(dw, mix(vec3(0.5, 0.54, 0.6), vec3(0.66, 0.69, 0.73), h).mul(cc.mul(0.26).add(0.8)), S2.grey));
  });
  return mix(night, dw, S2.dawn).mul(S2.k);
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
function makePuff(N2 = 256) {
  const H = new Float32Array(N2 * N2);
  let sd = 7;
  const rn2 = () => {
    sd = sd * 16807 % 2147483647;
    return sd / 2147483647;
  };
  for (const [n2, k] of [[4, 0.58], [9, 0.28], [19, 0.14]]) {
    const C = [];
    for (let j = 0; j < n2; j++) for (let i = 0; i < n2; i++) C.push([(i + rn2()) / n2, (j + rn2()) / n2, 0.75 + rn2() * 0.55]);
    const R = 1.05 / n2;
    for (let y2 = 0; y2 < N2; y2++) for (let x = 0; x < N2; x++) {
      const u2 = x / N2, v = y2 / N2, ci2 = Math.floor(u2 * n2), cj = Math.floor(v * n2);
      let a = 0;
      for (let dj = -2; dj <= 2; dj++) for (let di = -2; di <= 2; di++) {
        const c = C[(cj + dj + n2) % n2 * n2 + (ci2 + di + n2) % n2];
        let dx = Math.abs(u2 - c[0]), dy = Math.abs(v - c[1]);
        if (dx > 0.5) dx = 1 - dx;
        if (dy > 0.5) dy = 1 - dy;
        const q = 1 - (dx * dx + dy * dy) / (R * R * c[2] * c[2] * 1.7);
        if (q > 0) a += Math.exp(q * 7);
      }
      H[y2 * N2 + x] += k * Math.min(1, Math.log(1 + a) / 7);
    }
  }
  let lo = 9, hi = -9;
  for (const h of H) {
    lo = Math.min(lo, h);
    hi = Math.max(hi, h);
  }
  const d = new Uint8Array(N2 * N2 * 4), g = (x, y2) => (H[(y2 + N2) % N2 * N2 + (x + N2) % N2] - lo) / (hi - lo), c8 = (v) => Math.max(0, Math.min(255, v * 255));
  for (let y2 = 0; y2 < N2; y2++) for (let x = 0; x < N2; x++) {
    const i = (y2 * N2 + x) * 4;
    d[i] = c8(g(x, y2));
    d[i + 1] = c8(0.5 + (g(x + 2, y2) - g(x - 2, y2)) * 2.6);
    d[i + 2] = c8(0.5 + (g(x, y2 + 2) - g(x, y2 - 2)) * 2.6);
    d[i + 3] = 255;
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
  m.mrtNode = mrt(S2.fxv ? { normal: vec4(0), velocity: vec4(0) } : { normal: vec4(0) });
  const ia = attribute("ia", "vec4"), ib = attribute("ib", "vec4"), rt = cross(vec3(0, 1, 0), normalize(cameraPosition.sub(ia.xyz).mul(vec3(1, 0, 1))));
  m.positionNode = Fn(() => {
    const c = ia.xyz, y2 = uv$1().y, w = ia.w.mul(y2.mul(1.7).add(0.55));
    const lean = y2.mul(y2).mul(ib.x).mul(vec3(0.38, 0, 0.14));
    return c.add(rt.mul(positionGeometry.x).mul(w)).add(vec3(0, y2.mul(ib.x), 0)).add(lean);
  })();
  const vb = varying(ib), va = varying(vec2(ia.w, dot(rt, vec3(SUN.dir.x, SUN.dir.y, SUN.dir.z))));
  m.colorNode = Fn(() => {
    const q2 = uv$1().toVar(), s = vb.z, t2 = time.mul(1.5), wd = va.x.mul(q2.y.mul(1.7).add(0.55)).toVar(), u2 = q2.x.sub(0.5).mul(2).toVar(), h = q2.y.mul(vb.x).toVar();
    const st = q2.y.mul(0.55).add(0.62), p = vec2(q2.x.sub(0.5).mul(wd), h).div(st.mul(92)).toVar(), o2 = vec2(s.mul(3.7), s.mul(5.3)), wp = texture(MACRO, p.mul(0.42).add(o2).sub(vec2(0, t2.mul(16e-4)))).rg.sub(0.5).mul(0.17).toVar();
    const pa = p.add(wp).add(o2).sub(vec2(0, t2.mul(0.0125))).toVar(), pb = p.mul(1.45).sub(wp.mul(0.8)).add(o2.yx).sub(vec2(t2.mul(2e-3), t2.mul(0.0215))).toVar(), A = texture(PUFF, pa), B = texture(PUFF, pb), hh = A.r.mul(0.6).add(B.r.mul(0.4)).toVar(), gr = texture(PUFF, pa).level(3.4).gb.sub(0.5).mul(1.15).add(texture(PUFF, pb).level(2.6).gb.sub(0.5).mul(0.62)).add(A.gb.sub(0.5).mul(0.12)).toVar();
    const core = smoothstep(1, 0.12, abs(u2).add(wp.x.mul(1.3)).add(wp.y.mul(0.8))).mul(smoothstep(1, 0.86, abs(u2))).toVar(), v = smoothstep(0, 0.07, q2.y).mul(smoothstep(1, 0.3, q2.y)), al = smoothstep(0.12, 0.8, core.mul(0.95).add(hh.sub(0.5).mul(0.7))).mul(smoothstep(0, 0.18, core)).mul(v).mul(0.93).toVar();
    const dn2 = gr.y.mul(2.6).add(hh.mul(0.22)).add(0.42).clamp(0, 1.2).toVar(), thin = al.oneMinus().mul(0.35).add(0.82), gl = exp(h.div(-13)).mul(0.15).add(exp(h.div(-46)).mul(0.034)).mul(S2.fire).mul(vb.y);
    const night = mix(vec3(1, 0.3, 0.07), vec3(1, 0.43, 0.14), dn2.mul(exp(h.div(-20)))).mul(gl).mul(dn2.mul(dn2).mul(1.05).add(0.2)).mul(thin).add(vec3(5e-3, 53e-4, 66e-4).mul(gr.y.mul(-1.6).add(hh.mul(0.5)).add(0.55).max(0.2)));
    const sd = gr.x.mul(va.y.sign().negate()).mul(2.2).add(gr.y.mul(-0.7)).add(0.3).clamp(0, 1), day = mix(vec3(0.11, 0.125, 0.155), vec3(0.27, 0.315, 0.39), q2.y).mul(gr.y.mul(-1.2).add(hh.mul(0.35)).add(0.75)).add(SUN.col.mul(sd.mul(sd)).mul(0.03).mul(smoothstep(8, 30, h)));
    return vec4(mix(night, day, S2.dawn).mul(S2.k), al);
  })();
  const o = new Mesh(g, m);
  o.frustumCulled = false;
  o.renderOrder = -5;
  o.layers.enable(2);
  return o;
}

// src/world/rel/fx.js
var V = Vector3;
var NP = 2400;
var FXV = { on: false };
var noN = () => mrt(FXV.on ? { normal: vec4(0), velocity: vec4(0) } : { normal: vec4(0) });
var T0 = uniform(0);
var FXE = uniform(2);
var KEYP = uniform(new V(0, 99, 0));
var KEYC = uniform(new Color(0, 0, 0));
var SMK = uniform(new Color(0, 0, 0));
var FIRE = null;
var BOOM = null;
var PUFFT = null;
async function loadFlame(net) {
  [FIRE, BOOM, PUFFT] = await Promise.all(["fire", "boom", "puff"].map((n2) => texK("world/fx/" + n2, { p: 4, tag: "\u573A\u666F", clamp: true, aniso: 1 })));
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
  const A = ["pa", "pb", "pc", "pd"].map((n2) => {
    const a = new InstancedBufferAttribute(new Float32Array(NP * 4), 4);
    a.setUsage(DynamicDrawUsage);
    g.setAttribute(n2, a);
    return a;
  });
  g.instanceCount = NP;
  for (let i = 0; i < NP; i++) A[1].array[i * 4 + 3] = -1;
  const pa = attribute("pa", "vec4"), pb = attribute("pb", "vec4"), pc = attribute("pc", "vec4"), pd = attribute("pd", "vec4");
  const m = new MeshBasicNodeMaterial({ transparent: true, depthWrite: false, fog: false });
  m.name = "fx";
  m.mrtNode = noN();
  m.blending = CustomBlending;
  m.blendSrc = OneFactor;
  m.blendDst = OneMinusSrcAlphaFactor;
  m.blendSrcAlpha = ZeroFactor;
  m.blendDstAlpha = OneFactor;
  const age = T0.sub(pa.w), k = age.div(pb.w).clamp(0, 1), live = age.greaterThanEqual(0).and(age.lessThan(pb.w)).and(pb.w.greaterThan(0)), streak = pd.x.greaterThan(2.5).and(pd.x.lessThan(3.5)).or(pd.x.greaterThan(5.5));
  const at = (t2) => {
    const dr = pc.w.max(0.02), f = float(1).sub(exp(t2.mul(dr).negate())).div(dr), up = pd.x.greaterThan(2.5).and(pc.z.greaterThan(0)).select(1, 0).mul(t2);
    return pa.xyz.add(pb.xyz.mul(f)).add(vec3(0, 1, 0).mul(pc.z.mul(t2.mul(t2)).mul(0.5).div(t2.mul(dr).mul(0.5).add(1)))).add(vec3(sin(t2.mul(3.1).add(pd.y.mul(40))).add(sin(t2.mul(7.3).add(pd.y.mul(91))).mul(0.4)), sin(t2.mul(4.7).add(pd.y.mul(63))).mul(0.35), cos(t2.mul(2.6).add(pd.y.mul(77)))).mul(up.mul(0.22)));
  };
  const SA = Fn(() => {
    const c = at(age).toVar(), f = normalize(cameraPosition.sub(c)), r = normalize(cross(vec3(0, 1, 0), f)).toVar(), u2 = cross(f, r).toVar(), v = at(age.add(0.06)).sub(c).div(0.06).add(vec3(0, 0.12, 0)).toVar(), x = dot(v, r).toVar(), y2 = dot(v, u2).toVar();
    return vec2(atan(x.negate(), y2).add(pd.y.sub(0.5).mul(0.55)), mix(float(1.15), float(2.7), smoothstep(0.15, 1.5, vec2(x, y2).length())));
  })();
  const soft = pd.x.lessThan(1.5), ang = soft.select(SA.x, pd.y.sub(0.5).mul(0.7));
  m.positionNode = Fn(() => {
    const c = at(age).toVar();
    const spark = streak.toVar();
    If(spark.not(), () => {
      c.y.assign(max(c.y, pa.y.min(0.08)));
    });
    const f = normalize(cameraPosition.sub(c)).toVar(), sz = mix(pc.x, pc.y, float(1).sub(float(1).sub(k).pow(2.2))).toVar();
    const r = normalize(cross(vec3(0, 1, 0), f)).toVar(), u2 = cross(f, r).toVar();
    const ca = cos(ang), sa = sin(ang), x = positionGeometry.x.mul(pd.x.greaterThan(1.5).and(pd.y.greaterThan(0.5)).select(-1, 1)).toVar(), y2 = positionGeometry.y.toVar();
    y2.assign(y2.mul(soft.select(SA.y, 1)));
    x.assign(x.mul(soft.select(float(1).div(SA.y.sqrt()).mul(1.12), 1)));
    const p = c.add(r.mul(x.mul(ca).sub(y2.mul(sa)).mul(sz))).add(u2.mul(x.mul(sa).add(y2.mul(ca)).mul(sz))).toVar();
    If(spark, () => {
      const v = at(age.add(0.016)).sub(at(age.sub(0.012).max(0))), l = v.length().max(1e-4), d = v.div(l), s = normalize(cross(d, f)), w = pc.x.max(cameraPosition.sub(c).length().mul(11e-4));
      p.assign(c.add(d.mul(y2.mul(l.add(w)))).add(s.mul(x.mul(w))));
    });
    return live.select(p, vec3(0, -999, 0));
  })();
  const vn = varying(Fn(() => {
    const c = at(age), d = cameraPosition.sub(c).length();
    return pd.x.lessThan(1.5).select(smoothstep(0.12, 0.75, d.div(mix(pc.x, pc.y, k).max(0.3))), pd.x.greaterThan(2.5).and(pd.x.lessThan(3.5)).select(smoothstep(0.45, 1.3, d), float(1)));
  })());
  const vd = varying(pd), vk = varying(k), va = varying(ang), LT = Fn(() => {
    const c = at(age).toVar(), L = vec3(0).toVar(), D2 = vec3(0).toVar();
    If(pd.x.lessThan(2.5).or(pd.x.greaterThan(5.5)).and(live), () => {
      const inn = light.inV.inside(c).greaterThan(0.5);
      L.assign(inn.select(light.inV.L0(c), light.outV.L0(c)).mul(light.probeK).mul(0.318));
      L.addAssign(light.cold.mul(light.coO.at(c).x).mul(0.318));
      L.addAssign(SMK.mul(0.318));
      D2.assign(vec3(0, 0.35, 0).mul(dot(L, vec3(0.3, 0.59, 0.11))));
      Loop(light.count, ({ i }) => {
        const p = light.pos.element(i), v = p.xyz.sub(c).toVar(), d2 = dot(v, v).toVar();
        const e = light.col.element(i).rgb.mul(smoothstep(p.w.mul(p.w), 0, d2)).div(d2.add(pc.y.mul(pc.y).mul(0.35)).add(0.35)).mul(0.085).toVar();
        L.addAssign(e);
        D2.addAssign(v.div(d2.sqrt().max(0.05)).mul(dot(e, vec3(0.3, 0.59, 0.11))));
      });
      const kv = KEYP.sub(c).toVar(), kl = kv.length().max(1), kc = KEYC.div(kl.mul(kl)).mul(0.05).toVar();
      L.addAssign(kc);
      D2.addAssign(kv.div(kl).mul(dot(kc, vec3(0.3, 0.59, 0.11))));
    });
    const f = normalize(cameraPosition.sub(c)), r = normalize(cross(vec3(0, 1, 0), f)), u2 = cross(f, r);
    return mat3(L, vec3(dot(D2, r), dot(D2, u2), dot(D2, f)), vec3(0));
  }), LM = LT(), vlit = varying(LM.mul(vec3(1, 0, 0))), vdir = varying(LM.mul(vec3(0, 1, 0)));
  m.colorNode = Fn(() => {
    const q2 = uv$1().toVar(), s = vd.y, r = q2.sub(0.5).length().mul(2).toVar(), c = vec3(0).toVar(), a = float(0).toVar(), lit = vlit.toVar(), ll = dot(lit, vec3(0.3, 0.59, 0.11)).max(1e-6).toVar(), dir = vdir.div(ll).clamp(-1, 1).toVar();
    If(vd.x.lessThan(1.5), () => {
      const smk = smoothstep(0.4, 0.6, vd.x).toVar(), wq = texture(MACRO, q2.mul(vec2(0.42, 0.26)).add(vec2(s.mul(7.3), s.mul(3.1).sub(vk.mul(0.22))))).rg.sub(0.5).toVar(), q22 = q2.add(wq.mul(vec2(0.24, 0.22)).mul(smk.mul(0.6).add(0.4))).toVar(), v = s.mul(3.999).floor().mul(16), t2 = flip(PUFFT, v.add(vk.pow(0.7).mul(14.9)), q22).toVar(), puff = vd.z.lessThan(-0.5).toVar(), n0 = t2.rg.sub(0.5).mul(2).toVar(), n2 = vec2(n0.x.mul(cos(va)).sub(n0.y.mul(sin(va))), n0.x.mul(sin(va)).add(n0.y.mul(cos(va)))).toVar(), th = t2.b.mul(smoothstep(1, mix(float(0.72), float(0.3), smk), r)).toVar();
      const fine = texture(MACRO, q2.mul(vec2(0.52, 0.33)).add(vec2(s.mul(9.1), s.mul(4.7).sub(vk.mul(0.3))))).g.toVar(), fade = smoothstep(0, 0.12, vk).mul(float(1).sub(vk).pow(1.25));
      const er = vk.mul(0.3).mul(smk).add(0);
      th.assign(smoothstep(er, er.add(1), th.add(fine.sub(0.5).mul(mix(float(0.4), float(0.6), smk)).mul(smoothstep(0, 0.3, th)))).toVar());
      a.assign(th.mul(fade).mul(vd.w).mul(vn).clamp(0, 0.97));
      const side = dot(n2, dir.xy).mul(mix(float(1.35), float(0.62), smk)).add(mix(float(0.52), float(0.62), smk)), back = dir.z.negate().max(0).mul(float(1).sub(th.mul(0.92)).pow(1.6)).mul(1.9), front = dir.z.max(0).mul(0.45), sh = max(side.mul(dir.z.min(0).mul(0.75).add(1)).add(front).add(back), 0.1);
      const al = vd.x.lessThan(0.5).select(vec3(0.5, 0.455, 0.4), vec3(0.082, 0.079, 0.078));
      c.assign(lit.mul(al).mul(3.1).mul(sh));
      {
        const l0 = dot(c, vec3(0.3, 0.59, 0.11));
        c.assign(mix(c, vec3(1.08, 0.97, 0.89).mul(l0), smk.mul(0.35).add(0.15)));
        c.mulAssign(puff.select(0.6, 1));
        c.divAssign(l0.mul(FXE).add(1));
      }
      const hot = vd.z.max(0).mul(float(1).sub(vk).pow(3.2)).mul(smoothstep(0.62, 0.3, fine)).mul(n2.y.negate().mul(1.2).add(0.55).clamp(0, 1));
      c.addAssign(vec3(1, 0.34, 0.07).mul(hot).mul(0.8));
      c.mulAssign(a);
    }).ElseIf(vd.x.lessThan(2.5), () => {
      const f = float(1).sub(float(1).sub(vk).pow(1.55)).mul(62.9), t2 = flip(BOOM, f, q2).toVar(), h = dec1(t2.r).toVar(), w = smoothstep(0.5, 0.4, abs(q2.x.sub(0.5)).max(abs(q2.y.sub(0.5))));
      a.assign(t2.g.mul(w).mul(smoothstep(1, 0.45, vk)).mul(vd.w).clamp(0, 0.985));
      const lu = t2.b.pow(1.4), amb = lit.mul(vec3(0.088, 0.081, 0.076)).mul(3.1).toVar();
      amb.divAssign(dot(amb, vec3(0.3, 0.59, 0.11)).mul(FXE).mul(1.2).add(1));
      amb.mulAssign(lu.mul(2.5).add(0.06));
      amb.addAssign(vec3(0.95, 0.3, 0.06).mul(smoothstep(0.24, 0, vk)).mul(t2.b.oneMinus().pow(3)).mul(0.3).mul(vd.z));
      c.assign(fireC(h.mul(1.25)).mul(vd.z).mul(mix(float(7), float(3.2), smoothstep(0, 0.18, vk))).mul(w).add(amb.mul(a)));
    }).ElseIf(vd.x.lessThan(3.5), () => {
      const w = smoothstep(0.5, 0, abs(q2.x.sub(0.5))).mul(smoothstep(0.5, 0.2, abs(q2.y.sub(0.5))));
      c.assign(mix(vec3(1, 0.25, 0.03), vec3(1, 0.75, 0.4), float(1).sub(vk).pow(2)).mul(w).mul(vd.z).mul(float(1).sub(vk)).mul(sin(vk.mul(60).add(s.mul(90))).mul(0.35).add(0.75)).mul(16).mul(vn));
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
  const mesh2 = new Mesh(g, m);
  mesh2.frustumCulled = false;
  mesh2.renderOrder = 20;
  scene.add(mesh2);
  let head = 0, lo = 1e9, hi = -1;
  return {
    mesh: mesh2,
    emit(type, p, v, life, s0, s1, grav, drag, rnd, k2, op, delay = 0) {
      const i = head;
      head = (head + 1) % NP;
      const j = i * 4;
      A[0].array.set([p.x, p.y, p.z, T0.value + delay], j);
      A[1].array.set([v.x, v.y, v.z, life], j);
      A[2].array.set([s0, s1, grav, drag], j);
      A[3].array.set([type, rnd, k2, op], j);
      lo = Math.min(lo, i);
      hi = Math.max(hi, i);
    },
    flush() {
      if (hi < 0) return;
      for (const a of A) {
        a.clearUpdateRanges?.();
        a.addUpdateRange(lo * 4, (hi - lo + 1) * 4);
        a.needsUpdate = true;
      }
      lo = 1e9;
      hi = -1;
    },
    clear() {
      for (let i = 0; i < NP; i++) A[1].array[i * 4 + 3] = -1;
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
function makeDrift(scene, light, N2 = 900) {
  const g = new InstancedBufferGeometry(), q = new PlaneGeometry(1, 1);
  g.index = q.index;
  g.setAttribute("position", q.attributes.position);
  g.setAttribute("uv", q.attributes.uv);
  const a = new Float32Array(N2 * 4), b = new Float32Array(N2 * 4);
  let sd = 99;
  const rn2 = () => (sd = sd * 16807 % 2147483647) / 2147483647;
  for (let i = 0; i < N2; i++) {
    const ty2 = i < N2 * 0.52 ? 0 : i < N2 * 0.965 ? 1 : 2;
    a.set([rn2(), rn2(), rn2(), rn2()], i * 4);
    b.set([ty2, rn2(), rn2(), rn2()], i * 4);
  }
  g.setAttribute("ha", new InstancedBufferAttribute(a, 4));
  g.setAttribute("hb", new InstancedBufferAttribute(b, 4));
  g.instanceCount = N2;
  const m = new MeshBasicNodeMaterial({ transparent: true, depthWrite: false, fog: false, side: DoubleSide });
  m.name = "drift";
  m.mrtNode = noN();
  m.blending = CustomBlending;
  m.blendSrc = OneFactor;
  m.blendDst = OneMinusSrcAlphaFactor;
  m.blendSrcAlpha = ZeroFactor;
  m.blendDstAlpha = OneFactor;
  const ha = attribute("ha", "vec4"), hb = attribute("hb", "vec4");
  const ty = hb.x, em = ty.lessThan(0.5), pp = ty.greaterThan(1.5), B = vec3(17, 8.5, 17), sp = hb.y.mul(0.9).add(0.45);
  const way = (t2) => {
    const ph2 = hb.z.mul(60), up = em.select(hb.w.mul(1.5).add(0.5), pp.select(float(-0.1), float(-0.16).sub(hb.w.mul(0.25))));
    return AF.wind.mul(vec3(1, 0, 1)).mul(t2.mul(sp)).add(vec3(0, up.mul(t2), 0)).add(vec3(sin(t2.mul(0.9).mul(sp).add(ph2)).add(sin(t2.mul(2.7).mul(sp).add(ph2.mul(1.7))).mul(0.35)), sin(t2.mul(1.7).mul(sp).add(ph2.mul(2.3))).mul(em.select(0.35, 0.14)), cos(t2.mul(1.1).mul(sp).add(ph2.mul(0.7))).add(cos(t2.mul(3.3).mul(sp).add(ph2))).mul(0.6)).mul(em.select(0.42, 0.3)));
  };
  const pos = Fn(() => {
    const w = way(time);
    return ha.xyz.mul(B).add(w).sub(cameraPosition).add(B.mul(0.5)).mod(B).sub(B.mul(0.5)).add(cameraPosition).add(vec3(0, 1.2, 0));
  });
  const vs = varying(vec4(0), "dfS"), vc = varying(vec3(0), "dfC");
  m.positionNode = Fn(() => {
    const c = pos().toVar(), to = cameraPosition.sub(c).toVar(), z = to.length().max(0.05).toVar(), f = to.div(z).toVar(), inn = light.inV.inside(c).toVar();
    const want = em.select(AF.d.x, pp.select(AF.d.z, AF.d.y)).mul(mix(float(1), AF.d.w, smoothstep(0.1, 0.5, inn))), on2 = ha.w.lessThan(want).and(c.y.greaterThan(-0.1)).and(z.greaterThan(0.5)).toVar();
    const base = em.select(hb.w.mul(hb.w).mul(95e-4).add(32e-4), pp.select(hb.w.mul(0.05).add(0.035), hb.w.mul(65e-4).add(32e-4))).toVar();
    const coc = float(1.1).sub(z).max(0).mul(0.02), s = max(base.add(coc), z.mul(105e-5)).toVar(), dim = base.div(s).pow(1.9).mul(em.select(smoothstep(0.5, 0.9, z), 1)).toVar();
    const r = normalize(cross(vec3(0, 1, 0), f)).toVar(), u2 = cross(f, r).toVar(), x = positionGeometry.x, y2 = positionGeometry.y, p = vec3(0).toVar();
    If(em, () => {
      const v = way(time).sub(way(time.sub(0.022))).sub(AF.cv.mul(0.02)).toVar(), vl = v.sub(f.mul(dot(v, f))).toVar(), l = vl.length().max(1e-5), d = vl.div(l), n2 = normalize(cross(d, f));
      p.assign(c.add(d.mul(y2.mul(l.add(s)))).add(n2.mul(x.mul(s))));
      dim.mulAssign(s.div(l.mul(0.6).add(s)).max(0.25));
    }).Else(() => {
      const t2 = time.mul(hb.y.mul(2.4).add(0.8)).add(hb.z.mul(50)), n2 = normalize(vec3(sin(t2), cos(t2.mul(0.73)), sin(t2.mul(1.31).add(1)))).toVar(), t1 = normalize(cross(n2, vec3(0.31, 0.9, 0.2))), t22 = cross(n2, t1);
      p.assign(c.add(t1.mul(x.mul(s))).add(t22.mul(y2.mul(s).mul(hb.z.mul(0.5).add(0.6)))));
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
    return on2.select(p, vec3(0, -999, 0));
  })();
  m.colorNode = Fn(() => {
    const q2 = uv$1().sub(0.5).mul(2).toVar(), r = q2.length().toVar(), c = vec3(0).toVar(), a2 = float(0).toVar();
    If(vs.x.lessThan(0.5), () => {
      const t2 = time.add(vs.y.mul(30)), fl = sin(t2.mul(vs.y.mul(9).add(5))).mul(0.3).add(sin(t2.mul(23)).mul(0.18)).add(0.62), w = smoothstep(1, 0.15, abs(q2.x)).mul(smoothstep(1, 0.35, abs(q2.y)));
      c.assign(mix(vec3(1, 0.2, 0.025), vec3(1, 0.52, 0.16), vs.w).mul(w).mul(vs.z).mul(fl).mul(AF.k).mul(11));
    }).Else(() => {
      const an2 = atan(q2.y, q2.x), e = sin(an2.mul(3).add(vs.y.mul(40))).mul(0.16).add(sin(an2.mul(5).add(vs.y.mul(90))).mul(0.1)).add(0.72), pap = vs.x.greaterThan(1.5), md = max(abs(q2.x), abs(q2.y));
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
function makeFlames(list, { per = 5, wide = 0.42, soft = false } = {}) {
  const g = new InstancedBufferGeometry(), q = new PlaneGeometry(1, 1);
  g.index = q.index;
  g.setAttribute("position", q.attributes.position);
  g.setAttribute("uv", q.attributes.uv);
  const PN = per + 1, n2 = list.length * PN, a = new Float32Array(n2 * 4), b = new Float32Array(n2 * 4), H = (i, k) => {
    const x = Math.sin(i * 127.1 + k * 311.7) * 43758.5453;
    return x - Math.floor(x);
  };
  list.forEach((f, i) => {
    const w = f.w || f.h * wide, y0 = f.b ?? f.p[1] - 0.1;
    for (let k = 0; k < per; k++) {
      const o2 = i * PN + k, an2 = k * 2.4 + i * 1.7, r = k ? w * Math.sqrt((k + 0.2) / per) * 0.95 : 0, e = k ? 0.62 + 0.42 * H(i, k) : 1.12;
      a.set([f.p[0] + Math.cos(an2) * r, y0 + (f.sp ? f.sp * Math.pow(H(i + 7, k), 1.5) : 0), f.p[2] + Math.sin(an2) * r, f.h * e], o2 * 4);
      b.set([H(k + 3, i), k % 2, 0.82 + 0.36 * H(i + 3, k), H(i, k + 9) < 0.5 ? -1 : 1], o2 * 4);
    }
    a.set([f.p[0], y0 + 0.05, f.p[2], f.sp ? 0 : w * 2.5], (i * PN + per) * 4);
    b.set([H(i, 77), 3, 1, 1], (i * PN + per) * 4);
  });
  g.setAttribute("ia", new InstancedBufferAttribute(a, 4));
  g.setAttribute("ib", new InstancedBufferAttribute(b, 4));
  g.instanceCount = n2;
  const m = new MeshBasicNodeMaterial({ transparent: true, depthWrite: false, fog: false, side: DoubleSide });
  m.name = "flame";
  m.mrtNode = noN();
  m.blending = CustomBlending;
  m.blendSrc = OneFactor;
  m.blendDst = OneMinusSrcAlphaFactor;
  m.blendSrcAlpha = ZeroFactor;
  m.blendDstAlpha = OneFactor;
  const ia = attribute("ia", "vec4"), ib = attribute("ib", "vec4"), K2 = uniform(1);
  m.positionNode = Fn(() => {
    const c = ia.xyz, f = normalize(cameraPosition.sub(c).mul(vec3(1, 0, 1))), r = cross(vec3(0, 1, 0), f), y2 = positionGeometry.y.add(0.5), sw = sin(time.mul(1.3).add(ib.x.mul(40))).mul(0.1).add(sin(time.mul(0.47).add(ia.x)).mul(0.13)).mul(y2.mul(y2)).mul(ia.w);
    return ib.y.greaterThan(2.5).select(c.add(vec3(positionGeometry.x.mul(ia.w), 0, positionGeometry.y.mul(ia.w))), c.add(r.mul(positionGeometry.x.mul(ia.w).mul(1.16).add(sw))).add(vec3(0, y2.mul(1.93).sub(0.035).mul(ia.w), 0)));
  })();
  const vb = varying(ib), vl = soft ? varying(smoothstep(0.02, 0.12, abs(cameraPosition.y.sub(ia.y)).div(cameraPosition.sub(ia.xyz).length().max(0.1)))) : null;
  m.colorNode = Fn(() => {
    const q2 = vec2(uv$1().x.sub(0.5).mul(vb.w).add(0.5), uv$1().y).toVar(), c = vec3(0).toVar(), a2 = float(0).toVar();
    If(vb.y.greaterThan(2.5), () => {
      const r = q2.sub(0.5).length().mul(2), n3 = texture(MACRO, q2.mul(0.55).add(vb.x.mul(9))).toVar(), n22 = texture(MACRO, q2.mul(0.21).add(vec2(time.mul(0.021), time.mul(-0.034)))).g, cr = smoothstep(0.4, 0.78, n3.g.mul(0.55).add(n3.r.mul(0.25)).add(n22.mul(0.38))).mul(smoothstep(1, 0.25, r.add(n3.b.sub(0.5).mul(0.5))));
      c.assign(vec3(1, 0.19, 0.025).mul(cr.mul(cr)).mul(2.6).add(vec3(1, 0.45, 0.12).mul(cr.pow(6)).mul(3)).mul(K2));
      a2.assign(smoothstep(1, 0.5, r).mul(0.35));
      if (soft) {
        c.mulAssign(vl);
        a2.mulAssign(vl);
      }
    }).Else(() => {
      const wr = texture(MACRO, q2.mul(vec2(0.33, 0.22)).add(vec2(vb.x.mul(7), time.mul(-0.31).add(vb.x)))).rg.toVar(), wb = wr.sub(0.5).mul(vec2(0.06, 0.03)).mul(q2.y.add(0.1)), en2 = wr.r.sub(0.3).mul(1.7).clamp(0, 1).mul(0.2).toVar();
      q2.addAssign(wb);
      const f = time.mul(29).mul(vb.z).add(vb.x.mul(64)).mod(64).toVar(), f0 = f.floor(), t2 = mix(cell(FIRE, f0, q2), cell(FIRE, f0.add(1).mod(64), q2), f.fract()).toVar(), win = smoothstep(en2, en2.add(0.2), q2.x).mul(smoothstep(en2, en2.add(0.2), q2.x.oneMinus())).mul(smoothstep(1, 0.66, q2.y)).toVar();
      if (soft) win.mulAssign(smoothstep(0, texture(MACRO, vec2(q2.x.mul(0.9).add(vb.x.mul(5)), time.mul(0.11).add(vb.x))).g.sub(0.38).mul(0.55).max(0.03), q2.y));
      const h = dec1(vb.y.lessThan(0.5).select(t2.r, t2.b)).mul(win).toVar(), so = t2.g.mul(t2.g).mul(win).toVar();
      c.assign(fireC(h.mul(1.12)).mul(1.15).mul(K2));
      c.addAssign(vec3(0.04, 0.09, 0.28).mul(smoothstep(0.1, 0.02, q2.y)).mul(h).mul(0.25).mul(K2));
      c.addAssign(vec3(0.055, 0.021, 8e-3).mul(so).mul(smoothstep(0.95, 0.1, q2.y)).mul(K2));
      a2.assign(max(smoothstep(0, 0.9, h).mul(0.72), so.mul(0.62)));
    });
    return vec4(c, a2);
  })();
  const o = new Mesh(g, m);
  o.frustumCulled = false;
  o.renderOrder = 12;
  o.K = K2;
  return o;
}
function makeDecals(scene, ray) {
  const N2 = 192, g = new InstancedBufferGeometry(), q = new PlaneGeometry(1, 1);
  g.index = q.index;
  for (const k of ["position", "uv", "normal"]) g.setAttribute(k, q.attributes[k]);
  const a = new InstancedBufferAttribute(new Float32Array(N2 * 4), 4), b = new InstancedBufferAttribute(new Float32Array(N2 * 4), 4);
  g.setAttribute("da", a);
  g.setAttribute("db", b);
  g.instanceCount = N2;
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
    const n2 = normalize(db.xyz.add(vec3(1e-5, 0, 0))), up = abs(n2.y).greaterThan(0.9).select(vec3(1, 0, 0), vec3(0, 1, 0)), r = normalize(cross(up, n2)), u3 = cross(n2, r);
    const an2 = db.w.mul(6.283), c = cos(an2), s = sin(an2), x = positionGeometry.x.mul(abs(da.w)), y2 = positionGeometry.y.mul(abs(da.w));
    return da.xyz.add(n2.mul(6e-3)).add(r.mul(x.mul(c).sub(y2.mul(s)))).add(u3.mul(x.mul(s).add(y2.mul(c))));
  })();
  const vr = varying(db.w), big = varying(da.w);
  m.colorNode = Fn(() => {
    const q2 = uv$1(), n2 = texture(MACRO, q2.mul(0.35).add(vr.mul(5))).g.sub(0.5), n22 = texture(MACRO, q2.mul(1.4).add(vr.mul(9))).g.sub(0.5), r = q2.sub(0.5).length().mul(2).add(n2.mul(0.5)).add(n22.mul(0.25)).toVar();
    const hole = smoothstep(0.12, 0.24, r), chip = mix(big.lessThan(0).select(0.72, 1.9), 1, smoothstep(0.34, 0.52, r)), scorch = mix(0.12, 1, smoothstep(0.05, 1, r));
    const f = big.greaterThan(0.6).select(vec3(scorch), vec3(mix(0.1, chip, hole)));
    return vec4(mix(f, vec3(1), smoothstep(0.85, 1, q2.sub(0.5).length().mul(2))), 1);
  })();
  const o = new Mesh(g, m);
  o.frustumCulled = false;
  o.renderOrder = 2;
  scene.add(o);
  let i = 0;
  const u1 = new V(), u2 = new V(), nn2 = new V(), q4 = new V(), o0 = new V(), back = (x, y2, z, nx, ny, nz, d = 0.12) => {
    const h = ray?.({ x: x + nx * d, y: y2 + ny * d, z: z + nz * d }, { x: -nx, y: -ny, z: -nz }, d * 2);
    return h && h.n.x * nx + h.n.y * ny + h.n.z * nz > 0.75 ? h : null;
  };
  let ck = 0;
  return {
    add(p, n2, s, r, rim = true) {
      nn2.set(n2.x, n2.y, n2.z).normalize();
      const A = a.array, B = b.array;
      if (ray) {
        const h = back(p.x, p.y, p.z, nn2.x, nn2.y, nn2.z);
        if (!h) return false;
        o0.set(h.p.x, h.p.y, h.p.z);
        nn2.set(h.n.x, h.n.y, h.n.z);
        u1.set(0, 1, 0);
        if (Math.abs(nn2.y) > 0.9) u1.set(1, 0, 0);
        u1.cross(nn2).normalize();
        u2.crossVectors(nn2, u1);
        let ok = false;
        for (let t2 = 0; t2 < 4 && !ok; t2++) {
          if (t2) s *= 0.62;
          ok = true;
          for (let c = 0; c < 4 && ok; c++) {
            q4.copy(o0).addScaledVector(u1, (c & 1 ? 1 : -1) * s * 0.4).addScaledVector(u2, (c & 2 ? 1 : -1) * s * 0.4);
            ok = !!back(q4.x, q4.y, q4.z, nn2.x, nn2.y, nn2.z, 0.05);
          }
        }
        if (!ok) return false;
      } else o0.copy(p);
      const j = i++ % N2 * 4;
      A[j] = o0.x;
      A[j + 1] = o0.y;
      A[j + 2] = o0.z;
      A[j + 3] = rim ? s : -s;
      B[j] = nn2.x;
      B[j + 1] = nn2.y;
      B[j + 2] = nn2.z;
      B[j + 3] = r;
      a.needsUpdate = b.needsUpdate = true;
      return true;
    },
    step() {
      if (!ray) return;
      const A = a.array, B = b.array;
      for (let k = 0; k < 2; k++) {
        const j = ck++ % N2 * 4;
        if (A[j + 3] && !back(A[j], A[j + 1], A[j + 2], B[j], B[j + 1], B[j + 2], 0.05)) {
          A[j + 3] = 0;
          a.needsUpdate = true;
        }
      }
    },
    live() {
      let n2 = 0;
      for (let k = 0; k < N2; k++) if (a.array[k * 4 + 3]) n2++;
      return n2;
    },
    clear() {
      a.array.fill(0);
      a.needsUpdate = true;
    }
  };
}
function makeFeet(scene, chars) {
  const N2 = 48, g = new InstancedBufferGeometry(), q = new PlaneGeometry(1, 1);
  g.index = q.index;
  for (const k of ["position", "uv", "normal"]) g.setAttribute(k, q.attributes[k]);
  const a = new InstancedBufferAttribute(new Float32Array(N2 * 4), 4), b = new InstancedBufferAttribute(new Float32Array(N2 * 4), 4);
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
    const x = positionGeometry.x.mul(da.w).mul(db.w), y2 = positionGeometry.y.mul(da.w);
    return da.xyz.add(vec3(db.x.mul(y2).sub(db.y.mul(x)), 0, db.y.mul(y2).add(db.x.mul(x))));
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
  const J3 = (p, j) => j * 3, cl2 = (v) => Math.max(0, Math.min(1, v));
  let L = [];
  return { mesh: o, update(cam) {
    let n2 = 0;
    const A = a.array, B = b.array, put = (x, y2, z, s, dx, dz, k, w) => {
      if (n2 >= N2 || k < 0.03) return;
      const i = n2++ * 4, l = Math.hypot(dx, dz) || 1;
      A[i] = x;
      A[i + 1] = y2;
      A[i + 2] = z;
      A[i + 3] = s;
      B[i] = dx / l;
      B[i + 1] = dz / l;
      B[i + 2] = k;
      B[i + 3] = w;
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
      const P = c.pup.gp, gy = c.root.position.y, far = cl2((24 - d) / 6);
      for (const [f, t2] of [[16, 17], [20, 21]]) {
        const ax = P[f * 3], ay = P[f * 3 + 1], az = P[f * 3 + 2], bx = P[t2 * 3], by = P[t2 * 3 + 1], bz = P[t2 * 3 + 2], so = Math.min(by - 0.02, ay - 0.082), h3 = Math.max(0, so - gy), y2 = h3 < 0.05 ? Math.max(so, gy - 0.06) : gy;
        put(ax + (bx - ax) * 0.62, y2 + 0.03, az + (bz - az) * 0.62, 0.46 + h3 * 0.6, bx - ax, bz - az, 0.8 * cl2(1 - h3 / 0.3) * far, 0.62);
      }
      const h = P[1] - gy, lo = cl2((0.95 - h) / 0.55);
      put(P[0], gy + 0.032, P[2], 0.95 + lo * 0.25, 1, 0, (0.24 + 0.34 * lo) * far, 1);
    }
    g.instanceCount = n2;
    o.visible = n2 > 0;
    if (n2) {
      a.needsUpdate = b.needsUpdate = true;
    }
  } };
}
function makeDebris(scene, mat, ray) {
  const N2 = 260, g = new IcosahedronGeometry(0.5, 0), im = new InstancedMesh(g, mat, N2), M2 = new Matrix4(), Q = new Quaternion(), E2 = new Euler(), sc = new V();
  im.frustumCulled = false;
  im.instanceMatrix.setUsage(DynamicDrawUsage);
  const L = Array.from({ length: N2 }, () => ({ on: false, p: new V(0, -99, 0), v: new V(), r: [0, 0, 0], w: [0, 0, 0], s: 0.05, t: 0 }));
  M2.makeScale(0, 0, 0);
  for (let i = 0; i < N2; i++) im.setMatrixAt(i, M2);
  scene.add(im);
  let h = 0;
  return { add(p, v, s, floor2 = 0) {
    const o = L[h++ % N2];
    o.on = true;
    o.p.copy(p);
    o.v.copy(v);
    o.s = s;
    o.f = floor2;
    o.t = 0;
    o.r = [Math.random() * 6, Math.random() * 6, 0];
    o.w = [0, 1, 2].map(() => (Math.random() - 0.5) * 20);
    o.q = [0.6 + Math.random() * 0.8, 0.4 + Math.random() * 0.6, 0.6 + Math.random() * 0.8];
  }, update(dt2) {
    let ch = false;
    for (let i = 0; i < N2; i++) {
      const o = L[i];
      if (!o.on) continue;
      ch = true;
      o.t += dt2;
      o.v.y -= 9.8 * dt2;
      o.p.addScaledVector(o.v, dt2);
      for (let k = 0; k < 3; k++) o.r[k] += o.w[k] * dt2;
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
      E2.set(...o.r);
      Q.setFromEuler(E2);
      sc.set(o.s * o.q[0], o.s * o.q[1], o.s * o.q[2]);
      M2.compose(o.p, Q, sc);
      im.setMatrixAt(i, M2);
    }
    if (ch) im.instanceMatrix.needsUpdate = true;
  }, clear() {
    M2.makeScale(0, 0, 0);
    for (let i = 0; i < N2; i++) {
      L[i].on = false;
      im.setMatrixAt(i, M2);
    }
    im.instanceMatrix.needsUpdate = true;
  } };
}

export {
  select,
  mergeGeometries,
  ktx2,
  texK,
  SUN,
  skyline,
  sunVis,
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
  loadGeo,
  aux,
  meshGeo,
  loadProbes,
  weld,
  shadowWorker,
  S2 as S,
  skyFn,
  makeSky,
  makeSmoke,
  FXV,
  noN,
  T0,
  FXE,
  KEYP,
  KEYC,
  SMK,
  loadFlame,
  makeParticles,
  AF,
  makeDrift,
  makeFlames,
  makeDecals,
  makeFeet,
  makeDebris
};
/*! Bundled license information:

three/build/three.tsl.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
//# sourceMappingURL=chunk-GKU2GDVE.js.map
