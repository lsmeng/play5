import {
  BK,
  MACRO,
  SUN,
  bankAt,
  noN,
  skyline,
  sunVis,
  texK
} from "./chunk-TMJ7KEJX.js";
import {
  AnalyticLightNode,
  ClampToEdgeWrapping,
  Color,
  Data3DTexture,
  DataUtils,
  DoubleSide,
  DynamicDrawUsage,
  Fn,
  Frustum,
  HalfFloatType,
  If,
  InstancedBufferAttribute,
  InstancedBufferGeometry,
  InstancedInterleavedBuffer,
  InterleavedBufferAttribute,
  Light,
  LinearFilter,
  Loop,
  Matrix4,
  Mesh,
  MeshBasicNodeMaterial,
  PlaneGeometry,
  RGBAFormat,
  Sphere,
  Vector2,
  Vector3,
  Vector4,
  abs,
  attribute,
  cameraPosition,
  cameraViewMatrix,
  clamp,
  directPointLight,
  dot,
  exp,
  float,
  int,
  interleavedGradientNoise,
  ivec2,
  max,
  mix,
  normalView,
  normalWorld,
  normalWorldGeometry,
  positionView,
  positionViewDirection,
  positionWorld,
  property,
  roughness,
  screenCoordinate,
  sin,
  smoothstep,
  specularColor,
  state_default,
  step,
  texture,
  texture3D,
  time,
  uniform,
  uniformArray,
  varying,
  vec2,
  vec3,
  vec4
} from "./chunk-CMFDBABH.js";

// src/world/rel/light.js
var NL = 12;
var FR = new Frustum();
var FM = new Matrix4();
var FS = new Sphere();
var CH = { k: uniform(0), lo: uniform(0.01), hi: uniform(0.1), cap: uniform(0), sil: uniform(0), tint: uniform(new Color(0.5, 0.92, 1.75)) };
var chill = (E, ref) => {
  const y = dot(E, vec3(0.3, 0.59, 0.11)).toVar();
  const t = smoothstep(CH.hi, CH.lo, ref ?? y).toVar();
  return mix(E, mix(vec3(1.1, 0.97, 0.88), CH.tint, smoothstep(0.42, 1, t)).mul(y).mul(mix(float(0.8), float(1), smoothstep(0.45, 1, t))), CH.k.mul(smoothstep(0, 0.62, t))).div(y.mul(CH.cap).add(1));
};
var murk = (E) => {
  const y = dot(E, vec3(0.3, 0.59, 0.11)).toVar();
  return mix(E, vec3(1.12, 0.97, 0.86).mul(y), CH.k.mul(smoothstep(0.55, 0.03, y)).mul(0.82));
};
var half = DataUtils.toHalfFloat;
function makeProbeTex(nx, ny, nz) {
  const t = new Data3DTexture(new Uint16Array(nx * ny * nz * 3 * 4), nx, ny, nz * 3);
  t.type = HalfFloatType;
  t.format = RGBAFormat;
  t.minFilter = t.magFilter = LinearFilter;
  t.wrapS = t.wrapT = t.wrapR = ClampToEdgeWrapping;
  t.unpackAlignment = 1;
  t.generateMipmaps = false;
  t.needsUpdate = true;
  return t;
}
function fillProbe(t, { sky = [0.02, 0.025, 0.035], ground = [0.012, 0.01, 8e-3], dir = [0, 0, 0], dirCol = [0, 0, 0] }) {
  const d = t.image.data, n = t.image.width * t.image.height * (t.image.depth / 3);
  for (let i = 0; i < n; i++) {
    const A = [0, 1, 2].map((k) => (sky[k] + ground[k]) / 2 + dirCol[k] * 0.5), By = [0, 1, 2].map((k) => (sky[k] - ground[k]) / 2 + dirCol[k] * dir[1] * 0.5), Bx = dirCol.map((c) => c * dir[0] * 0.5), Bz = dirCol.map((c) => c * dir[2] * 0.5);
    const s = [[A[0], A[1], A[2], Bx[0]], [Bx[1], Bx[2], By[0], By[1]], [By[2], Bz[0], Bz[1], Bz[2]]];
    for (let k = 0; k < 3; k++) for (let c = 0; c < 4; c++) d[(i + k * n) * 4 + c] = half(s[k][c]);
  }
  t.needsUpdate = true;
}
function coldVolume(tex) {
  const v = { tex: texture3D(tex), min: uniform(new Vector3(-1, -1, -1)), max: uniform(new Vector3(1, 1, 1)) };
  v.set = (t, mn, mx) => {
    v.tex.value = t;
    v.min.value.set(...mn);
    v.max.value.set(...mx);
  };
  v.at = (P) => v.tex.sample(P.sub(v.min).div(v.max.sub(v.min)).clamp(1e-3, 0.999)).level(0);
  return v;
}
var flatCold = (a = 0.03, y = 0.03) => {
  const t = new Data3DTexture(new Uint16Array(32), 2, 2, 2);
  for (let i = 0; i < 8; i++) {
    t.image.data[i * 4] = half(a);
    t.image.data[i * 4 + 2] = half(y);
  }
  t.type = HalfFloatType;
  t.format = RGBAFormat;
  t.minFilter = t.magFilter = LinearFilter;
  t.wrapS = t.wrapT = t.wrapR = ClampToEdgeWrapping;
  t.unpackAlignment = 1;
  t.needsUpdate = true;
  return t;
};
var MOON = new Vector3(0.3, 0.78, -0.56).normalize();
function probeVolume(tex, min2, max_, res) {
  const v = { tex: texture3D(tex), min: uniform(new Vector3(...min2)), max: uniform(new Vector3(...max_)), res: uniform(new Vector3(...res)) };
  v.set = (t, mn, mx, r) => {
    v.tex.value = t;
    v.min.value.set(...mn);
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
var HAND4 = /^wpn_(skin3|nail3|cloth3|wireE|copperE|plierE|plierH|tapeE|cardE|coatrag|torso3|capE|faceE|bakeH|nickH|stone3|back4)/;
var WorldLightNode = class extends AnalyticLightNode {
  static get type() {
    return "DuianWorldLightNode";
  }
  update() {
  }
  setup(builder) {
    const L = this.light, R = builder.context.reflectedLight, node = this, stat = !!builder.material.dwStatic, G4 = HAND4.test(builder.material.name) ? L.vmK.greaterThan(0.1) : null;
    R.directDiffuse.addAssign(vec3(0));
    R.directSpecular.addAssign(vec3(0));
    if (!builder.material.dwNoProbe) {
      const bake = stat ? varying(Fn(() => {
        const a4 = attribute("lN", "vec4"), b4 = attribute("lB", "vec4"), a = a4.rgb, b = b4.rgb, c = attribute("lD", "vec4").rgb;
        const cd = a4.w.mul(a4.w).mul(L.w.x).add(b4.w.mul(b4.w).mul(L.w.y)).mul(2);
        return vec4(a.mul(a).mul(L.w.x).add(b.mul(b).mul(L.w.y)).add(c.mul(c).mul(L.w.z)).mul(64).mul(sin(time.mul(6.7).add(positionWorld.x.mul(0.31))).mul(sin(time.mul(3.9).sub(positionWorld.z.mul(0.27)))).add(sin(time.mul(15.1).add(positionWorld.x.add(positionWorld.z).mul(0.5))).mul(0.35)).mul(L.flick).add(1)).mul(positionWorld.z.greaterThan(66).select(mix(vec3(0.035, 0.036, 0.045), vec3(1), max(bankAt(positionWorld.x).r, L.w.z)), vec3(1))), cd);
      })()) : null;
      const cSpec = property("vec3", "dwColdS");
      const e0 = () => {
        const N = normalWorld.toVar(), G = normalWorldGeometry.toVar(), P = positionWorld.add(G.mul(0.3)).toVar(), L0 = vec3().toVar(), X = vec3().toVar(), Y = vec3().toVar(), Z = vec3().toVar();
        If(L.inV.inside(P).greaterThan(0.5), () => {
          const i = L.inV.all(P);
          L0.assign(i.L0);
          X.assign(i.X);
          Y.assign(i.Y);
          Z.assign(i.Z);
        }).Else(() => {
          const o = L.outV.all(P);
          L0.assign(o.L0);
          X.assign(o.X);
          Y.assign(o.Y);
          Z.assign(o.Z);
        });
        const ev = (n) => max(L0.add(X.mul(n.x)).add(Y.mul(n.y)).add(Z.mul(n.z)), L0.mul(0.12)).max(1e-5);
        const E = vec3().toVar();
        const mv = vec3(MOON.x, MOON.y, MOON.z), nq = float(1).toVar(), yP = float(0).toVar(), cold = float(0).toVar();
        if (stat) cold.assign(bake.w.mul(clamp(dot(N, mv).max(0).add(0.45).div(dot(G, mv).max(0).add(0.45)), 0.65, 1.4)));
        else {
          const q2 = vec4().toVar();
          If(L.inV.inside(P).greaterThan(0.5), () => {
            q2.assign(L.coI.at(P));
          }).Else(() => {
            q2.assign(L.coO.at(P));
          });
          cold.assign(max(q2.x.add(dot(q2.yzw, N)), q2.x.mul(0.15)));
        }
        if (stat) E.assign(bake.rgb.mul(clamp(dot(ev(N), vec3(0.3, 0.59, 0.11)).div(dot(ev(G), vec3(0.3, 0.59, 0.11)).max(1e-5)), 0.55, 1.5).mul(0.75).add(0.25)));
        else E.assign(ev(N));
        E.mulAssign(L.probeK);
        const yr = dot(E, vec3(0.3, 0.59, 0.11)).toVar();
        if (stat) If(L.inV.inside(P).greaterThan(0.5), () => {
          yr.assign(mix(yr, dot(ev(G).mul(L.probeK), vec3(0.3, 0.59, 0.11)), 0.92));
        });
        E.assign(chill(E, yr));
        If(L.inV.inside(P).greaterThan(0.5), () => {
          E.mulAssign(L.inD);
        }).Else(() => {
          E.mulAssign(L.outK);
          E.mulAssign(L.outC);
          if (stat) If(positionWorld.z.greaterThan(66), () => {
            E.mulAssign(mix(vec3(1), SUN.amb, SUN.on));
            E.addAssign(vec3(0.03, 52e-4, 2e-3).mul(BK.red).mul(N.z.negate().max(0).mul(0.8).add(N.y.max(0).mul(0.35)).add(0.05)));
          });
        });
        if (stat) yP.assign(dot(E, vec3(0.3, 0.59, 0.11)));
        E.addAssign(L.cold.mul(cold));
        {
          const up = N.y.mul(0.5).add(0.5), rim = float(1).sub(dot(normalView, positionViewDirection).clamp()).pow(3);
          E.addAssign(L.fill.mul(up.mul(0.75).add(0.25)).mul(stat || builder.material.dwProp ? float(1) : mix(L.body.add(1), float(0.68), CH.sil.mul(smoothstep(4, 11, positionView.z.negate())))));
          if (!stat && !builder.material.dwProp) {
            const bk = positionWorld.sub(cameraPosition).normalize(), lk = L.inV.inside(P).greaterThan(0.5).select(L.inD, L.outK);
            E.addAssign(ev(bk).mul(L.probeK).mul(lk).mul(rim).mul(smoothstep(2.5, 7, positionView.z.negate())).mul(1.15));
          }
          E.addAssign(L.fill2.mul(dot(N, L.fdir).mul(0.5).add(0.5).clamp(0, 1).pow(2.2)));
          E.addAssign(L.fill.add(L.fill2).mul(rim).mul(1.6));
          E.addAssign(L.rimC.mul(rim).mul(dot(N, L.fdir).mul(0.7).add(0.3).clamp(0, 1)).mul(stat ? float(0.35) : float(1)));
          If(L.nearC.r.add(L.nearC.b).greaterThan(0), () => {
            const vz = positionView.length(), nk = smoothstep(L.nearR.y, L.nearR.x, vz).toVar();
            E.addAssign(L.nearC.mul(nk).mul(rim.mul(1.5).add(up.mul(up).mul(0.55)).add(stat ? 0.1 : 0.16)));
          });
          const yf = dot(E, vec3(0.3, 0.59, 0.11)).toVar();
          if (stat) If(L.inV.inside(P).greaterThan(0.5), () => {
            yf.assign(yr);
          });
          E.addAssign(L.flr.xyz.mul(exp(yf.div(L.flr.w).negate())).mul(dot(N, vec3(0.42, 0.52, 0.74)).mul(0.5).add(0.5).pow(2).mul(1.1).add(0.14)));
        }
        const lum = vec3(0.3, 0.59, 0.11), d = vec3(dot(X, lum), dot(Y, lum), dot(Z, lum)).toVar(), dl = d.length().max(1e-5).toVar(), foc = dl.div(dot(L0, lum).max(1e-5)).clamp(0, 1);
        const l = cameraViewMatrix.mul(vec4(d.div(dl), 0)).xyz, h = l.add(positionViewDirection).normalize(), nh = dot(normalView, h).clamp(), nl = dot(normalView, l).clamp(), a = roughness.mul(roughness).max(0.02), a2 = a.mul(a), q = nh.mul(nh).mul(a2.sub(1)).add(1), D = a2.div(q.mul(q).mul(3.1416));
        const ml = cameraViewMatrix.mul(vec4(mv, 0)).xyz, mh = ml.add(positionViewDirection).normalize(), mn = dot(normalView, mh).clamp(), mq = mn.mul(mn).mul(a2.sub(1)).add(1), mD = a2.div(mq.mul(mq).mul(3.1416)).min(16).mul(dot(normalView, ml).clamp()).mul(0.25);
        cSpec.assign(L.cold.mul(cold).mul(mD));
        if (stat) If(L.nearC.r.add(L.nearC.b).greaterThan(0), () => {
          nq.assign(yP.div(dot(E, lum).max(1e-5)).clamp(0, 1));
        });
        return vec4(E, D.min(24).mul(nl).mul(foc).mul(0.25).mul(nq));
      }, e = (G4 ? Fn(() => {
        const o = vec4(0).toVar();
        cSpec.assign(vec3(0));
        If(G4, () => {
          o.assign(e0());
        });
        return o;
      }) : Fn(e0))().toVar();
      builder.context.irradiance.addAssign(e.rgb);
      R.indirectSpecular.addAssign(e.rgb.mul(e.a).add(cSpec).mul(specularColor));
    }
    Loop(stat ? L.nDyn : G4 ? G4.select(L.count, int(0)) : L.count, ({ i }) => {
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
          const l = cameraViewMatrix.mul(vec4(v, 0)).xyz.normalize().toVar(), h = l.add(positionViewDirection).normalize().toVar(), nl = dot(normalView, l).clamp().toVar(), nh = dot(normalView, h).clamp(), q = nh.mul(nh).mul(a2.sub(1)).add(1), D = a2.div(q.mul(q).mul(3.1416)).min(60), vh = dot(positionViewDirection, h).clamp(), F = specularColor.add(specularColor.oneMinus().mul(float(1).sub(vh).pow(5))), G = float(0.5).div(nl.mul(nv.mul(al.oneMinus()).add(al)).add(nv.mul(nl.mul(al.oneMinus()).add(al))).max(0.01));
          R.directSpecular.addAssign(c.rgb.mul(L.xk.element(i).z).mul(F).mul(D.mul(G).mul(nl)).div(d2.max(0.3)).mul(smoothstep(rr.mul(rr), 0, d2)));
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
    this.vmK = uniform(1);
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
    let n = Math.min(NL, S2.length);
    S2.length = n;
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
      n = S2.length = j;
    }
    S2.sort((a, b) => (a[1].baked ? 1 : 0) - (b[1].baked ? 1 : 0));
    let nd = 0;
    while (nd < n && !S2[nd][1].baked) nd++;
    this.nDyn.value = nd;
    for (let i = 0; i < n; i++) {
      const l = S2[i][1];
      this.pos.array[i].set(l.p.x, l.p.y, l.p.z, l.r);
      this.col.array[i].set(l.c[0] * l.k, l.c[1] * l.k, l.c[2] * l.k, 0);
      this.xk.array[i].set(l.air ?? 1, l.dk ?? 1, l.sk ?? 1, 1);
      l.dir ? this.dir.array[i].set(l.dir.x, l.dir.y, l.dir.z, l.cos ?? 0.5) : this.dir.array[i].set(0, -1, 0, -1);
    }
    this.count.value = n;
  }
};
var KS = { pos: uniform(new Vector3(0, 99, 0)), size: uniform(0.6), near: uniform(1), far: uniform(100), tan: uniform(1), nf: uniform(0) };
var softShadow = Fn(({ depthTexture, shadowCoord }) => {
  const T = texture(depthTexture), c = shadowCoord.toVar(), lin = (z) => KS.near.mul(KS.far).div(KS.far.sub(z.mul(KS.far.sub(KS.near))).max(1e-4)), dz = (d) => KS.far.div(KS.far.sub(KS.near)).mul(float(1).sub(KS.near.div(d.max(KS.near))));
  const dr = lin(c.z).toVar(), a0 = interleavedGradientNoise(screenCoordinate.xy).add(KS.nf.mul(0.61803399)).fract().mul(6.2831853).toVar(), wide = float(1).div(dr.mul(KS.tan).mul(2)).toVar(), R = KS.size.mul(0.55).mul(wide).clamp(15e-4, 0.07).toVar(), s = float(0).toVar(), n = float(0).toVar(), dim = vec2(T.size(int(0))).toVar(), vis = float(1).toVar();
  const face = dot(normalWorldGeometry, KS.pos.sub(positionWorld).normalize()).toVar();
  If(face.greaterThan(0).and(c.xy.sub(0.5).length().lessThan(0.505)).and(c.z.lessThan(1)), () => {
    Loop(9, ({ i }) => {
      const r = float(i).add(0.5).div(9).sqrt().mul(R), a = float(i).mul(2.3999632).add(a0), q = c.xy.add(vec2(a.cos(), a.sin()).mul(r)).clamp(0, 0.9999), d = lin(T.load(ivec2(q.mul(dim)))).toVar();
      If(d.lessThan(dr.sub(r.div(wide).mul(0.34).add(0.02))), () => {
        s.addAssign(d);
        n.addAssign(1);
      });
    });
    If(n.greaterThan(8.5), () => {
      vis.assign(0);
    }).ElseIf(n.greaterThan(0.5), () => {
      const db = s.div(n), pw = KS.size.mul(dr.sub(db)).div(db.max(0.2)).mul(0.5), rr = pw.mul(wide).clamp(float(0.9).div(dim.x), 0.05).toVar(), v = float(0).toVar();
      Loop(12, ({ i }) => {
        const r = float(i).add(0.5).div(12).sqrt().mul(rr), a = float(i).mul(2.3999632).add(a0.add(1.7)), z = dz(dr.sub(r.div(wide).mul(0.34).add(0.015)));
        v.addAssign(texture(depthTexture, c.xy.add(vec2(a.cos(), a.sin()).mul(r))).compare(z));
      });
      vis.assign(v.div(12));
    });
  });
  return vis.mul(smoothstep(0, 0.14, face));
});

// src/world/rel/crowd_sheet.js
var SHEET = [
  { "id": "m1_3", "x": 6, "y": 6, "w": 197, "h": 610, "ppm": 320, "ma": 3, "lx": 0.1751, "ly": 0.137, "ax": 0.5178, "hb": 1.636, "hx": 0.5273 },
  { "id": "b1_3", "x": 215, "y": 6, "w": 187, "h": 574, "ppm": 285, "nohat": 1, "wide": 1, "ax": 0.5, "hb": 1.664, "hx": 0.487 },
  { "id": "b1_5", "x": 414, "y": 6, "w": 191, "h": 568, "ppm": 285, "wave": 1, "nohat": 1, "ax": 0.5393, "hb": 1.794, "hx": 0.4737 },
  { "id": "d1_3", "x": 617, "y": 6, "w": 141, "h": 561, "ppm": 285, "wave": 1, "nohat": 1, "solo": 1, "ax": 0.4929, "hb": 1.673, "hx": 0.4693 },
  { "id": "a1_4", "x": 770, "y": 6, "w": 176, "h": 544, "ppm": 285, "wave": 1, "ax": 0.5994, "hb": 1.752, "hx": 0.5689 },
  { "id": "c1_2", "x": 958, "y": 6, "w": 163, "h": 530, "ppm": 285, "wave": 1, "ax": 0.5153, "hb": 1.696, "hx": 0.578 },
  { "id": "a1_5", "x": 1133, "y": 6, "w": 210, "h": 526, "ppm": 285, "wave": 1, "nohat": 1, "ax": 0.5167, "hb": 1.707, "hx": 0.5173 },
  { "id": "m1_1", "x": 1355, "y": 6, "w": 170, "h": 524, "ppm": 320, "ma": 1, "lx": 0.5019, "ly": 0.3704, "ax": 0.5206, "hb": 1.637, "hx": 0.4904 },
  { "id": "m1_0", "x": 1537, "y": 6, "w": 169, "h": 523, "ppm": 320, "ma": 0, "lx": 0.5176, "ly": 0.3688, "ax": 0.5444, "hb": 1.634, "hx": 0.5003 },
  { "id": "m1_2", "x": 1718, "y": 6, "w": 228, "h": 523, "ppm": 320, "ma": 2, "lx": 0.2297, "ly": 0.2535, "ax": 0.5965, "hb": 1.634, "hx": 0.6122 },
  { "id": "d1_6", "x": 6, "y": 628, "w": 141, "h": 520, "ppm": 285, "wave": 1, "nohat": 1, "solo": 1, "ax": 0.5106, "hb": 1.573, "hx": 0.5047 },
  { "id": "c1_5", "x": 159, "y": 628, "w": 141, "h": 517, "ppm": 285, "nohat": 1, "ax": 0.4752, "hb": 1.814, "hx": 0.4139 },
  { "id": "d1_2", "x": 312, "y": 628, "w": 216, "h": 499, "ppm": 285, "wide": 1, "nohat": 1, "ax": 0.4722, "hb": 1.751, "hx": 0.3496 },
  { "id": "b1_2", "x": 540, "y": 628, "w": 170, "h": 496, "ppm": 285, "nohat": 1, "ax": 0.5059, "hb": 1.74, "hx": 0.4783 },
  { "id": "a1_1", "x": 722, "y": 628, "w": 158, "h": 495, "ppm": 285, "ax": 0.4905, "hb": 1.737, "hx": 0.5092 },
  { "id": "a1_2", "x": 892, "y": 628, "w": 180, "h": 495, "ppm": 285, "nohat": 1, "ax": 0.475, "hb": 1.737, "hx": 0.4851 },
  { "id": "c1_1", "x": 1084, "y": 628, "w": 204, "h": 494, "ppm": 285, "solo": 1, "ax": 0.4755, "hb": 1.733, "hx": 0.4694 },
  { "id": "b1_1", "x": 1300, "y": 628, "w": 179, "h": 491, "ppm": 285, "ax": 0.5196, "hb": 1.723, "hx": 0.4357 },
  { "id": "c1_6", "x": 1491, "y": 628, "w": 172, "h": 490, "ppm": 285, "nohat": 1, "ax": 0.4273, "hb": 1.719, "hx": 0.4337 },
  { "id": "d1_1", "x": 1675, "y": 628, "w": 171, "h": 489, "ppm": 285, "nohat": 1, "ax": 0.4737, "hb": 1.716, "hx": 0.4578 },
  { "id": "c1_3", "x": 1858, "y": 628, "w": 163, "h": 486, "ppm": 285, "nohat": 1, "ax": 0.4847, "hb": 1.705, "hx": 0.562 },
  { "id": "a1_3", "x": 6, "y": 1160, "w": 169, "h": 483, "ppm": 285, "wide": 1, "nohat": 1, "ax": 0.432, "hb": 1.695, "hx": 0.2878 },
  { "id": "a1_0", "x": 187, "y": 1160, "w": 136, "h": 482, "ppm": 285, "ax": 0.4118, "hb": 1.691, "hx": 0.4031 },
  { "id": "d1_5", "x": 335, "y": 1160, "w": 171, "h": 482, "ppm": 285, "ax": 0.5409, "hb": 1.691, "hx": 0.5052 },
  { "id": "b1_0", "x": 518, "y": 1160, "w": 140, "h": 479, "ppm": 285, "nohat": 1, "ax": 0.4714, "hb": 1.681, "hx": 0.4925 },
  { "id": "c1_4", "x": 670, "y": 1160, "w": 143, "h": 476, "ppm": 285, "nohat": 1, "ax": 0.479, "hb": 1.67, "hx": 0.4175 },
  { "id": "d1_0", "x": 825, "y": 1160, "w": 119, "h": 468, "ppm": 285, "nohat": 1, "ax": 0.4664, "hb": 1.642, "hx": 0.5032 },
  { "id": "b1_4", "x": 956, "y": 1160, "w": 201, "h": 463, "ppm": 285, "ax": 0.4478, "hb": 1.625, "hx": 0.5232 },
  { "id": "a1_6", "x": 1169, "y": 1160, "w": 179, "h": 461, "ppm": 285, "nohat": 1, "ax": 0.4721, "hb": 1.618, "hx": 0.3636 },
  { "id": "b1_6", "x": 1360, "y": 1160, "w": 150, "h": 458, "ppm": 285, "nohat": 1, "ax": 0.4233, "hb": 1.607, "hx": 0.4196 },
  { "id": "c1_0", "x": 1522, "y": 1160, "w": 150, "h": 452, "ppm": 285, "wave": 1, "nohat": 1, "ax": 0.49, "hb": 1.397, "hx": 0.4992 },
  { "id": "d1_4", "x": 1684, "y": 1160, "w": 275, "h": 440, "ppm": 285, "wide": 1, "nohat": 1, "solo": 1, "ax": 0.52, "hb": 1.544, "hx": 0.3292 },
  { "id": "h1_5", "x": 6, "y": 1655, "w": 98, "h": 57, "ppm": 230, "hat": 1, "dn": 0.1, "ax": 0.4898, "hb": 0.248 },
  { "id": "h1_1", "x": 116, "y": 1655, "w": 64, "h": 54, "ppm": 230, "hat": 1, "dn": 0.125, "ax": 0.5, "hb": 0.235 },
  { "id": "h1_0", "x": 192, "y": 1655, "w": 71, "h": 53, "ppm": 230, "hat": 1, "dn": 0.125, "ax": 0.507, "hb": 0.23 },
  { "id": "h1_2", "x": 275, "y": 1655, "w": 67, "h": 53, "ppm": 230, "hat": 1, "dn": 0.125, "ax": 0.5, "hb": 0.23 },
  { "id": "h1_3", "x": 354, "y": 1655, "w": 45, "h": 41, "ppm": 230, "hat": 1, "dn": 0.1, "ax": 0.5, "hb": 0.178 },
  { "id": "h1_4", "x": 411, "y": 1655, "w": 58, "h": 39, "ppm": 230, "hat": 1, "dn": 0.09, "ax": 0.5172, "hb": 0.17 }
];
var FRONT = [["b1_0", 0.64, 112.66, 0.98, 0], ["d1_3", 1.32, 112.89, 0.993, 0], ["a1_6", 1.98, 112.72, 1.007, 0], ["d1_2", 2.72, 112.69, 1.02, 0], ["a1_3", 3.55, 112.8, 0.98, 0], ["b1_2", 4.2, 112.75, 0.993, 0], ["c1_1", 4.85, 112.72, 1.007, 0], ["d1_0", 5.5, 112.83, 1.02, 0], ["b1_5", 6.1, 112.66, 0.98, 0], ["a1_0", -0.68, 112.75, 0.993, 0], ["b1_3", -1.38, 112.86, 1.007, 0], ["c1_2", -2.05, 112.69, 1.02, 0], ["a1_2", -2.68, 112.66, 0.98, 0], ["d1_4", -3.45, 112.89, 0.993, 0], ["c1_3", -4.3, 112.72, 1.007, 0], ["d1_6", -4.95, 112.69, 1.02, 0], ["b1_1", -5.55, 112.8, 0.98, 0], ["a1_1", -6.15, 112.75, 0.993, 0]];
var HATS = ["h1_5", "h1_1", "h1_0", "h1_2", "h1_3", "h1_4"];

// src/world/rel/crowd_sleep_sheet.js
var SLEEP = [
  { "id": "s4_0", "x": 6, "y": 6, "w": 376, "h": 680, "ppm": 340, "tall": 1, "ax": 0.512, "hb": 2, "hx": 0.306 },
  { "id": "s3_0", "x": 394, "y": 6, "w": 266, "h": 435, "ppm": 340, "ax": 0.468, "hb": 1.279, "hx": 0.5349 },
  { "id": "s5_5", "x": 672, "y": 6, "w": 251, "h": 425, "ppm": 340, "ax": 0.502, "hb": 1.25, "hx": 0.5613 },
  { "id": "s3_5", "x": 935, "y": 6, "w": 229, "h": 415, "ppm": 340, "ax": 0.5524, "hb": 1.221, "hx": 0.4293 },
  { "id": "s4_2", "x": 1176, "y": 6, "w": 266, "h": 354, "ppm": 340, "ax": 0.5113, "hb": 1.041, "hx": 0.4256 },
  { "id": "s1_5", "x": 1454, "y": 6, "w": 240, "h": 347, "ppm": 340, "ax": 0.5208, "hb": 1.021, "hx": 0.547 },
  { "id": "s3_4", "x": 6, "y": 698, "w": 338, "h": 340, "ppm": 340, "ax": 0.5192, "hb": 1, "hx": 0.3801 },
  { "id": "s5_3", "x": 356, "y": 698, "w": 213, "h": 340, "ppm": 340, "ax": 0.4531, "hb": 1, "hx": 0.3642 },
  { "id": "s3_1", "x": 581, "y": 698, "w": 267, "h": 330, "ppm": 340, "ax": 0.5056, "hb": 0.971, "hx": 0.3394 },
  { "id": "s5_0", "x": 860, "y": 698, "w": 288, "h": 330, "ppm": 340, "ax": 0.5017, "hb": 0.971, "hx": 0.3896 },
  { "id": "s4_1", "x": 1160, "y": 698, "w": 265, "h": 320, "ppm": 340, "ax": 0.5509, "hb": 0.941, "hx": 0.4849 },
  { "id": "s5_1", "x": 1437, "y": 698, "w": 239, "h": 320, "ppm": 340, "ax": 0.5084, "hb": 0.941, "hx": 0.4761 },
  { "id": "s1_2", "x": 1688, "y": 698, "w": 246, "h": 313, "ppm": 340, "ax": 0.5, "hb": 0.921, "hx": 0.3835 },
  { "id": "s1_3", "x": 6, "y": 1050, "w": 233, "h": 313, "ppm": 340, "ax": 0.5172, "hb": 0.921, "hx": 0.4829 },
  { "id": "s3_3", "x": 251, "y": 1050, "w": 373, "h": 313, "ppm": 340, "ax": 0.4906, "hb": 0.921, "hx": 0.4043 },
  { "id": "s1_0", "x": 636, "y": 1050, "w": 219, "h": 299, "ppm": 340, "ax": 0.484, "hb": 0.879, "hx": 0.5793 },
  { "id": "s1_4", "x": 867, "y": 1050, "w": 269, "h": 299, "ppm": 340, "ax": 0.5149, "hb": 0.879, "hx": 0.5339 },
  { "id": "s5_4", "x": 1148, "y": 1050, "w": 255, "h": 299, "ppm": 340, "ax": 0.5, "hb": 0.879, "hx": 0.5482 },
  { "id": "s1_1", "x": 1415, "y": 1050, "w": 179, "h": 292, "ppm": 340, "ax": 0.5196, "hb": 0.859, "hx": 0.5851 },
  { "id": "s4_3", "x": 1606, "y": 1050, "w": 316, "h": 286, "ppm": 340, "ax": 0.4668, "hb": 0.841, "hx": 0.7044 },
  { "id": "s4_4", "x": 6, "y": 1375, "w": 343, "h": 279, "ppm": 340, "ax": 0.4883, "hb": 0.821, "hx": 0.5604 },
  { "id": "s3_2", "x": 361, "y": 1375, "w": 148, "h": 258, "ppm": 340, "ax": 0.5101, "hb": 0.759, "hx": 0.3376 },
  { "id": "s5_2", "x": 521, "y": 1375, "w": 249, "h": 224, "ppm": 340, "lie": 1, "ax": 0.6566, "hb": 0.659, "hx": 0.3735 },
  { "id": "s2_4", "x": 782, "y": 1375, "w": 446, "h": 211, "ppm": 340, "lie": 1, "ax": 0.5067, "hb": 0.621, "hx": 0.2201 },
  { "id": "s2_0", "x": 1240, "y": 1375, "w": 457, "h": 204, "ppm": 340, "lie": 1, "ax": 0.5066, "hb": 0.6, "hx": 0.3909 },
  { "id": "s2_2", "x": 6, "y": 1666, "w": 351, "h": 177, "ppm": 340, "lie": 1, "ax": 0.5228, "hb": 0.521, "hx": 0.4139 },
  { "id": "s2_1", "x": 369, "y": 1666, "w": 484, "h": 163, "ppm": 340, "lie": 1, "ax": 0.5455, "hb": 0.479, "hx": 0.3543 },
  { "id": "s2_3", "x": 865, "y": 1666, "w": 508, "h": 163, "ppm": 340, "lie": 1, "ax": 0.4134, "hb": 0.479, "hx": 0.3772 }
];

// src/world/rel/crowd_card.js
var cl = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
var S = 2048;
var X0 = -37;
var X1 = 47;
var CU = { amb: uniform(0.36), sun: uniform(1.4), fog: uniform(0.3), fc: uniform(new Color(0.075, 0.08, 0.092)), dap: uniform(1), k: uniform(1), back: uniform(0.55) };
async function makeCards(group, CK, time2, MA3, p = 5) {
  const [tc, tm] = await Promise.all([texK("props/qun_c", { srgb: true, clamp: true, p, tag: "\u4EBA\u7FA4", aniso: 4 }), texK("props/qun_m", { clamp: true, p, tag: "\u4EBA\u7FA4", aniso: 2 })]);
  const q = /* @__PURE__ */ ((s) => () => {
    s = s + 1831565813 | 0;
    let t = Math.imul(s ^ s >>> 15, 1 | s);
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  })(19371029), by = Object.fromEntries(SHEET.map((o) => [o.id, o])), MO = SHEET.filter((o) => o.ma != null).sort((a, b) => a.ma - b.ma), PP = SHEET.filter((o) => o.ma == null && !o.hat), HT = HATS.map((id) => by[id]).filter(Boolean), L = [], used = [];
  const put = (o, x, y, z, { s = 1, mir = false, tint = [1, 1, 1], blur = 0, crop = 0, wave = 0, shade = 0, fog = 0, seed = q(), kind = 0 } = {}) => {
    const h = o.h / o.ppm, w = o.w / o.ppm, c = cl(crop / s / h, 0, 0.9), ax = (mir ? 1 - o.ax : o.ax) * w * s;
    const it = { z, a: [x + ax, y, z, o.hb * s], b: [(mir ? o.x + o.w : o.x) / S, (o.y + o.h * (1 - c)) / S, (mir ? -1 : 1) * o.w / S, -o.h * (1 - c) / S], c: [w * s, h * (1 - c) * s, c * h * s, seed], d: [...tint, blur], e: [kind || (wave && o.wave ? 1 : 0), shade, fog, 0], o };
    L.push(it);
    return it;
  };
  const pick = (x, j, ok) => {
    let b = null, bs = -1;
    for (let i = 0; i < 40 && (i < 14 || bs < 3.2 && j < 5); i++) {
      const o = PP[q() * PP.length | 0];
      if (ok && !ok(o)) continue;
      let d = 9;
      for (const u of used) if (u.o === o) {
        const e = Math.hypot(u.x - x, (u.j - j) * (j < 4 ? 1.3 : 0.55));
        if (e < d) d = e;
      }
      d += q() * 0.8;
      if (d > bs) {
        bs = d;
        b = o;
      }
    }
    used.push({ o: b, x, j });
    return b;
  };
  const tn = (j, o) => {
    const v = (o.lum || 1) * (0.8 + q() * 0.42) * (j < 2 ? 1 : 0.92), h = j < 1 ? 0.05 : 0.16;
    return [0, 1, 2].map(() => v * (1 + (q() - 0.5) * h));
  };
  for (const [id, x, z, s, m] of FRONT) {
    const o = by[id];
    if (!o) continue;
    used.push({ o, x: MA3 + x, j: 0 });
    put(o, MA3 + x, 0.7, z, { s, mir: !!m, wave: 1, tint: tn(0, o).map((v) => v * 1.02) });
  }
  const fx = FRONT.map((f) => f[1] + MA3), fa = Math.min(...fx) - 0.55, fb = Math.max(...fx) + 0.55;
  for (let j = 0; j < 12; j++) {
    const z0 = 112.86 + j * 0.62, y0 = 0.7 + 0.066 * Math.max(0, j - 1);
    for (let x = X0 + q() * 0.6; x < X1; x += (j < 3 ? 0.47 : 0.41) + q() * 0.22 + (q() < 0.07 ? 0.45 : 0)) {
      if (j === 0 && x > fa && x < fb) continue;
      if (Math.abs(x - 23) < 1.5 && z0 < 115.4) continue;
      const e = Math.min(1, Math.min(x - X0, X1 - x) / 9);
      if (q() > 0.4 + 0.6 * e) continue;
      const dx = Math.abs(x - MA3);
      if (j === 1 && dx < 0.62) continue;
      const o = pick(x, j, (o2) => (j < 2 || !o2.wide || q() < 0.4) && (j < 1 || !o2.solo) && (j < 2 || !o2.wave || q() < (j < 5 ? 0.3 : 0.08))), far = cl((j - 2) / 8), up = j > 2 ? q() * q() * (dx < 1.6 ? 0.14 : 0.42) : 0, d = dx < 1.5 && j < 8 ? 0.62 : 1;
      const t = tn(j, o).map((v) => v * d), zz = z0 + (q() - 0.5) * 0.4, s = (0.93 + q() * 0.13) * (o.sc || 1), it = put(o, x, y0 + up, zz, { s, mir: j > 0 ? q() < 0.5 : q() < 0.25, tint: t, blur: j < 1 ? 0 : j < 3 ? 0.25 + j * 0.3 : 0.8 + far * 0.9, crop: j < 4 ? 0 : j < 6 ? 0.62 : 0.95, wave: 1, shade: cl(j / 3) * 0.8 + far * 0.2, fog: cl((j - 0.5) / 11) });
      if (HT.length && !o.nohat && o.hx != null && q() < 0.5) {
        const h = HT[q() * HT.length | 0], hs = 0.98 + q() * 0.08, l = it.a;
        L.push({ z: zz - 1e-3, a: [x + (it.b[2] < 0 ? -1 : 1) * (o.ax - o.hx) * o.w / o.ppm * s + h.w / h.ppm * hs * 0.5, y0 + up + o.hb * s - h.dn, zz - 1e-3, 1], b: [h.x / S, (h.y + h.h) / S, h.w / S, -h.h / S], c: [h.w / h.ppm * hs, h.h / h.ppm * hs, 0, it.c[3]], d: [...tn(j, h), it.d[3]], e: [3, it.e[1], it.e[2], 0], o: h });
      }
    }
  }
  L.sort((a, b) => b.z - a.z);
  const mk = (I, name, ro) => {
    const n = I.length, B = new Float32Array(n * 20);
    I.forEach((t, i) => B.set([...t.a, ...t.b, ...t.c, ...t.d, ...t.e], i * 20));
    const g = new InstancedBufferGeometry(), pg = new PlaneGeometry(1, 1, 1, 10);
    g.setAttribute("position", pg.attributes.position);
    g.setAttribute("uv", pg.attributes.uv);
    g.setIndex(pg.index);
    const ib = new InstancedInterleavedBuffer(B, 20, 1);
    ib.setUsage(DynamicDrawUsage);
    ["kA", "kB", "kC", "kD", "kE"].forEach((k, i) => g.setAttribute(k, new InterleavedBufferAttribute(ib, 4, i * 4)));
    g.instanceCount = n;
    const m = new Mesh(g, mat);
    m.name = name;
    m.frustumCulled = false;
    m.matrixAutoUpdate = false;
    m.castShadow = m.receiveShadow = false;
    m.renderOrder = ro;
    m.visible = false;
    group.add(m);
    return { m, B, ib, g };
  };
  const mat = cardMat(tc, tm, CK, time2), A = mk(L, "qun_card", 1);
  const mL = [], keep = L.length;
  for (const o of MO) put(o, MA3, 0.7, 112.56, { s: 1, seed: 0.37, tint: [0.9, 0.98, 1.17] });
  mL.push(...L.splice(keep));
  const M = mL.length ? mk([mL[0]], "qun_ma", 2) : null;
  let cur = 0;
  const setM = () => {
    if (!M) return;
    const t = mL[cur];
    M.B.set([...t.a, ...t.b, ...t.c, ...t.d, ...t.e]);
    M.B[19] = 0;
    M.ib.needsUpdate = true;
  };
  setM();
  console.log("[\u573A\u666F] \u5BF9\u5CB8\u9762\u7247", L.length, "\u6BCD\u4EB2", mL.length);
  return {
    n: L.length,
    CU,
    mats: [mat],
    show(v, ma) {
      A.m.visible = v;
      if (M) M.m.visible = v && ma;
    },
    get ma() {
      return mL.length;
    },
    // 母亲此刻该是哪个姿势;返回灯的位置(米,世界)
    pose(i) {
      i = Math.min(i, mL.length - 1);
      if (i !== cur) {
        cur = i;
        setM();
      }
      const o = mL[cur].o;
      return [MA3 + (o.ax - o.lx) * o.w / o.ppm, 0.7 + (1 - o.ly) * o.h / o.ppm];
    }
  };
}
var CU0 = CU;
function cardMat(tc, tm, CK, time2, CU2 = CU0) {
  const m = new MeshBasicNodeMaterial({ transparent: true, depthWrite: false, fog: false, side: DoubleSide });
  m.name = "qun_card";
  m.forceSinglePass = true;
  m.mrtNode = noN();
  const A = attribute("kA", "vec4"), B = attribute("kB", "vec4"), C = attribute("kC", "vec4"), D = attribute("kD", "vec4"), E = attribute("kE", "vec4"), uv0 = attribute("uv", "vec2"), is = (e, k) => abs(e.sub(k)).lessThan(0.5).select(1, 0);
  const drop = smoothstep(C.w.mul(0.75), C.w.mul(0.75).add(0.25), CK.hat).mul(is(E.x, 3));
  m.positionNode = Fn(() => {
    const s = C.w.mul(61.7), y = C.z.add(uv0.y.mul(C.y)).toVar(), hb = A.w, up = smoothstep(0.05, 1, y.div(hb)).toVar(), fig = step(E.x, 1.5), hat = is(E.x, 3).toVar(), upk = max(up.mul(fig), hat);
    const sway = sin(time2.mul(0.53).add(s)).mul(0.011).add(sin(time2.mul(0.91).add(s.mul(2.3))).mul(6e-3)).mul(upk).mul(CU2.sw ?? 1), br = sin(time2.mul(1.55).add(s.mul(1.7))), ch = smoothstep(0.45, 0.74, y.div(hb)).mul(fig);
    const wv = is(E.x, 1).mul(smoothstep(hb.sub(0.1), hb.add(0.3), y)).mul(sin(time2.mul(3.3).add(s)).mul(0.042).add(sin(time2.mul(1.1).add(s)).mul(0.02)));
    const px = A.x.sub(uv0.x.mul(C.x)).add(sway).add(uv0.x.sub(0.5).mul(br).mul(ch).mul(-7e-3)).add(wv), py = A.y.add(y).add(br.mul(ch).mul(35e-4)).sub(drop.mul(0.52));
    return vec3(px, py, A.z.sub(drop.mul(0.01)));
  })();
  const vU = varying(B.xy.add(uv0.mul(B.zw))), vD = varying(D), vE = varying(vec4(E.x, E.y, E.z, E.w)), vH = varying(vec3(C.z.add(uv0.y.mul(C.y)), A.w, C.w)), vK = varying(drop), vS = varying(Fn(() => skyline(vec3(A.x, 2.2, A.z)))());
  m.colorNode = Fn(() => {
    const P = positionWorld, c = texture(tc, vU).bias(vD.w).toVar(), g = texture(tm, vU).bias(vD.w).toVar(), fill = is(vE.x, 2).toVar(), y = vH.x, hb = vH.y, r = vE.y;
    const n1 = texture(MACRO, vec2(P.x.mul(0.115).add(P.z.mul(0.05)), P.y.mul(0.13).add(0.31))).r, n2 = texture(MACRO, vec2(P.x.mul(0.31), P.y.mul(0.27).add(P.z.mul(0.21)))).g, dp = smoothstep(0.36, 0.6, n1.mul(0.72).add(n2.mul(0.34)).add(CU2.dap.mul(0.06))).mul(0.86).add(0.14);
    const occ = mix(smoothstep(0.05, 0.85, y).mul(0.72).add(0.28), smoothstep(hb.sub(0.52), hb.sub(0.06), y), r), low = smoothstep(-0.1, 1.25, y).mul(0.62).add(0.38).mul(mix(float(1), smoothstep(hb.sub(1), hb.sub(0.1), y).mul(0.8).add(0.2), r));
    const sun = vec3(2.58, 1.76, 1.02).mul(g.r.add(g.g.mul(0.75))).mul(dp).mul(occ).mul(vS.mul(0.9).add(0.1)).mul(CU2.sun).mul(r.mul(-0.22).add(1)), sky = vec3(0.5, 0.64, 0.9).mul(CU2.amb).mul(g.b.mul(0.75).add(0.25)).mul(low);
    const lp = CK.lp.sub(P).toVar(), l2 = dot(lp, lp), own = vec3(1, 0.56, 0.25).mul(CK.lk).div(l2.add(0.16)).mul(r.mul(-0.7).add(1)).mul(g.b).mul(0.42);
    const out = CK.lk.div(0.23).clamp().oneMinus().mul(smoothstep(0.2, 0.1, P.xy.sub(CK.lp.xy).length())).mul(max(smoothstep(0.06, 0.24, c.r.sub(c.b)), smoothstep(0.09, 0.05, P.xy.sub(CK.lp.xy).length()).mul(smoothstep(0.12, 0.4, c.g))));
    c.rgb.assign(mix(c.rgb, dot(c.rgb, vec3(0.3, 0.55, 0.15)).mul(vec3(0.17, 0.18, 0.2)), out));
    const lit = c.rgb.mul(vD.rgb).mul(sun.add(sky).add(own)).toVar();
    const lu = dot(lit, vec3(0.3, 0.55, 0.15));
    lit.assign(mix(lit, vec3(lu), vE.z.mul(0.25)));
    const fz = vE.z.mul(texture(MACRO, vec2(P.x.mul(0.045).add(time2.mul(4e-3)), P.y.mul(0.16))).r.mul(0.9).add(0.45)).mul(CU2.fog);
    lit.assign(mix(lit.mul(mix(float(1), CU2.back, smoothstep(0, 0.55, vE.z))), CU2.fc, fz.clamp(0, 0.8)));
    const dark = vD.rgb.mul(texture(MACRO, vec2(P.x.mul(0.4), P.y.mul(0.3))).g.add(0.5)), top = smoothstep(1.22, 0.75, y);
    return vec4(mix(lit, dark, fill).mul(CU2.k), mix(c.a.mul(vE.w.oneMinus()).mul(smoothstep(1, 0.86, vK)), top, fill));
  })();
  return m;
}
var SU = { amb: uniform(1.12), sun: uniform(0.07), fog: uniform(0.62), fc: uniform(new Color(0.118, 0.128, 0.142)), dap: uniform(1), k: uniform(1), back: uniform(0.72), sw: 0.16 };
async function makeSleep(group, o = {}) {
  const { time: time2, x0 = -37, x1 = 47, z = 112.92, y = 0.7, rows = 13, rise = 0.082, gap = [], p = 4 } = o;
  const [tc, tm] = await Promise.all([texK("props/qun_s", { srgb: true, clamp: true, p, tag: "\u4EBA\u7FA4", aniso: 4 }), texK("props/qun_t", { clamp: true, p, tag: "\u4EBA\u7FA4", aniso: 2 })]);
  const q = /* @__PURE__ */ ((s) => () => {
    s = s + 1831565813 | 0;
    let t = Math.imul(s ^ s >>> 15, 1 | s);
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  })(19371031), L = [], used = [];
  const pick = (x, j, ok) => {
    let b = null, bs = -1;
    for (let i = 0; i < 30; i++) {
      const c = SLEEP[q() * SLEEP.length | 0];
      if (!ok(c)) continue;
      let d = 14;
      for (const u of used) if (u.o === c) {
        const e = Math.hypot(u.x - x, (u.j - j) * 1.6);
        if (e < d) d = e;
      }
      d += q() * 1.2;
      if (d > bs) {
        bs = d;
        b = c;
      }
    }
    if (b) used.push({ o: b, x, j });
    return b;
  };
  for (let j = 0; j < rows; j++) {
    const zr = z + j * 0.8, yr = y + rise * Math.max(0, j - 0.5);
    let x = x0 + q() * 0.9;
    while (x < x1) {
      const e = Math.min(1, Math.min(x - x0, x1 - x) / 8);
      const c = pick(x, j, (c2) => (!c2.lie || j < 4) && (!c2.tall || j > 1 && j < 10 && q() < 0.35));
      if (!c) break;
      const s = 0.95 + q() * 0.1, w = c.w / c.ppm * s, cx = x + w * 0.5;
      x += w * (j < 2 ? 0.93 : 0.74) + q() * (j < 2 ? 0.3 : 0.16);
      if (q() > 0.35 + 0.65 * e || gap.some((g2) => Math.abs(cx - g2[0]) < g2[2] + w * 0.4 && Math.abs(zr - g2[1]) < 1.1)) continue;
      const far = cl((j - 1) / 9), mir = q() < 0.5, t = (c.lum || 1) * (0.86 + q() * 0.24), tint = [0, 1, 2].map(() => t * (1 + (q() - 0.5) * 0.09)), zz = zr + (q() - 0.5) * 0.34, h = c.h / c.ppm;
      L.push({ z: zz, a: [cx, yr, zz, c.hb * s], b: [(mir ? c.x + c.w : c.x) / S, (c.y + c.h) / S, (mir ? -1 : 1) * c.w / S, -c.h / S], c: [w, h * s, 0, q()], d: [...tint, j < 2 ? 0 : 0.2 + far * 0.8], e: [0, cl(j / 4) * 0.55, far * 0.95, 0] });
    }
  }
  L.sort((a, b) => b.z - a.z);
  L.forEach((t) => {
    t.a[0] += t.c[0] / 2;
  });
  const n = L.length, B = new Float32Array(n * 20);
  L.forEach((t, i) => B.set([...t.a, ...t.b, ...t.c, ...t.d, ...t.e], i * 20));
  const g = new InstancedBufferGeometry(), pg = new PlaneGeometry(1, 1, 1, 6);
  g.setAttribute("position", pg.attributes.position);
  g.setAttribute("uv", pg.attributes.uv);
  g.setIndex(pg.index);
  const ib = new InstancedInterleavedBuffer(B, 20, 1);
  ["kA", "kB", "kC", "kD", "kE"].forEach((k, i) => g.setAttribute(k, new InterleavedBufferAttribute(ib, 4, i * 4)));
  g.instanceCount = n;
  const mat = cardMat(tc, tm, { hat: uniform(0), lk: uniform(0), lp: uniform(new Vector3(0, -99, 0)) }, time2 || uniform(0), SU), m = new Mesh(g, mat);
  m.name = "qun_sleep";
  m.frustumCulled = false;
  m.matrixAutoUpdate = false;
  m.renderOrder = 1;
  m.visible = false;
  group.add(m);
  console.log("[\u573A\u666F] \u5BF9\u5CB8\u7761\u7740\u7684", n);
  let km = null;
  if (o.kid) {
    const [cc, cm] = await Promise.all([texK("props/qun_c", { srgb: true, clamp: true, p, tag: "\u4EBA\u7FA4", aniso: 4 }), texK("props/qun_m", { clamp: true, p, tag: "\u4EBA\u7FA4", aniso: 2 })]), c = SHEET.find((t) => t.id === "c1_0"), s = o.kidS || 0.92, w = c.w / c.ppm * s, h = c.h / c.ppm * s, kg = new InstancedBufferGeometry(), A = (k, v) => kg.setAttribute(k, new InstancedBufferAttribute(new Float32Array(v), 4));
    kg.setAttribute("position", pg.attributes.position);
    kg.setAttribute("uv", pg.attributes.uv);
    kg.setIndex(pg.index);
    A("kA", [o.kid[0] + w / 2, y, o.kid[1], c.hb * s]);
    A("kB", [c.x / S, (c.y + c.h) / S, c.w / S, -c.h / S]);
    A("kC", [w, h, 0, 0.41]);
    A("kD", [2.35, 2.05, 1.72, 0]);
    A("kE", [1, 0, 0, 0]);
    kg.instanceCount = 1;
    km = new Mesh(kg, cardMat(cc, cm, { hat: uniform(0), lk: uniform(0), lp: uniform(new Vector3(0, -99, 0)) }, time2 || uniform(0), SU));
    km.name = "qun_kid";
    km.frustumCulled = false;
    km.matrixAutoUpdate = false;
    km.renderOrder = 2;
    m.add(km);
  }
  return {
    n,
    m,
    mat,
    U: SU,
    show(v) {
      m.visible = !!v;
    },
    /* 整片换:站着的一层连背后的黑底板一起藏 */
    swap(crowd, v = true) {
      m.visible = !!v;
      if (crowd?.group && crowd.group !== m.parent) crowd.group.visible = !v;
      let r = m;
      while (r.parent) r = r.parent;
      const f = r.getObjectByName("bank3_foot");
      if (f) f.visible = !v;
    },
    dispose() {
      group.remove(m);
      g.dispose();
      mat.dispose();
    }
  };
}
if (typeof location !== "undefined" && /[?&]log=/.test(location.search)) state_default.__mkSleep = makeSleep;

export {
  makeCards,
  makeSleep,
  CH,
  chill,
  murk,
  fillProbe,
  flatCold,
  WorldLight,
  KS,
  softShadow
};
//# sourceMappingURL=chunk-EYN67LTH.js.map
