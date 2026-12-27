import {
  Box3,
  BufferAttribute,
  BufferGeometry,
  ClampToEdgeWrapping,
  Data3DTexture,
  HalfFloatType,
  InterleavedBuffer,
  InterleavedBufferAttribute,
  LinearFilter,
  RGBAFormat,
  Sphere,
  Vector3
} from "./chunk-AUOKWQ6C.js";

// src/world/rel/geo.js
var SET = ["N", "B", "D"];
var AT = ["lN", "lB", "lD"];
async function loadGeo(net, p = 3) {
  const o = { p, tag: "\u573A\u666F" }, meta = await net.json("assets/pk/w.json", o), n = meta.np, C = [];
  const get = (k) => Promise.all(Array.from({ length: n }, (_, i) => net.pk("assets/pk/w_" + k + i + ".pk", o)));
  const [G, N] = await Promise.all([get("g"), get("N")]);
  for (const q of G) for (const m of q.m) {
    const c = meta.chunks[m.i], A = q.a.slice(m.a, m.a + 5), at = {};
    at.position = new BufferAttribute(A[0], 3);
    at.normal = new BufferAttribute(A[1], 4, true);
    at.uv = new BufferAttribute(A[2], 2);
    const t = { setAttribute: (k, v) => {
      at[k] = v;
    } };
    aux(t, A[3]);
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
    C[m.i] = { ...c, at, geos, geo: geos[0] };
  }
  for (const q of N) for (const m of q.m) {
    const c = C[m.i];
    c.at.lN.array = q.a[m.a];
  }
  for (const c of C) {
    if (c.k === "uber") for (const [k, v] of [["lB", 1500], ["lD", 8200]]) c.at[k].array = new Uint16Array(c.nv * 4).fill(v);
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
    const L = await Promise.all(Array.from({ length: n }, (_, i) => net.pk("assets/pk/w_" + s + i + ".pk", { p: p2, tag: "\u5149" + s })));
    await Promise.all(L.flatMap((q) => q.m.map((m) => net.slice(() => {
      const b = C[m.i].at[AT[SET.indexOf(s)]];
      b.array.set(q.a[m.a]);
      b.needsUpdate = true;
    }, 1.2))));
  };
  return { chunks: C, meta, more, files: (s) => Array.from({ length: n }, (_, i) => "assets/pk/w_" + s + i + ".pk"), baked: [true, true, true] };
}
function aux(g, u8) {
  const ib = new InterleavedBuffer(u8, 12);
  g.setAttribute("aux0", new InterleavedBufferAttribute(ib, 4, 0, true));
  g.setAttribute("aux1", new InterleavedBufferAttribute(ib, 4, 4, true));
  g.setAttribute("tint", new InterleavedBufferAttribute(ib, 4, 8, true));
}
function meshGeo(M) {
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
async function loadProbes(net, s, p = 4) {
  const q = await net.pk("assets/pk/w_p" + s + ".pk", { p, tag: "\u5149" + s }), out = {};
  for (const m of q.m) {
    const h = m.h, f = m.f, d = q.a[m.a], S = m.k[0] === "c" ? 1 : 3;
    const t = new Data3DTexture(d, h[0], h[1], h[2] * S);
    t.type = HalfFloatType;
    t.format = RGBAFormat;
    t.minFilter = t.magFilter = LinearFilter;
    t.wrapS = t.wrapT = t.wrapR = ClampToEdgeWrapping;
    t.unpackAlignment = 1;
    t.generateMipmaps = false;
    t.needsUpdate = true;
    out[m.k] = { t, mn: f.slice(0, 3), mx: f.slice(3), res: [...h] };
  }
  return out;
}
function weld(g, cell) {
  const P = g.attributes.position.array, I = g.index.array, M = /* @__PURE__ */ new Map(), V = [], O = [], id = (i) => {
    const x = P[i * 3], y = P[i * 3 + 1], z = P[i * 3 + 2], k = ((Math.round(x / cell) + 16384) * 32768 + Math.round(y / cell) + 16384) * 32768 + Math.round(z / cell) + 16384;
    let j = M.get(k);
    if (j === void 0) {
      j = V.length / 3;
      M.set(k, j);
      V.push(x, y, z);
    }
    return j;
  };
  for (let i = 0; i < I.length; i += 3) {
    const a = id(I[i]), b = id(I[i + 1]), c = id(I[i + 2]);
    if (a !== b && b !== c && a !== c) O.push(a, b, c);
  }
  const h = new BufferGeometry();
  h.setAttribute("position", new BufferAttribute(new Float32Array(V), 3));
  h.setIndex(new BufferAttribute(V.length / 3 > 65535 ? new Uint32Array(O) : new Uint16Array(O), 1));
  h.boundingBox = g.boundingBox;
  h.boundingSphere = g.boundingSphere;
  return h;
}

export {
  loadGeo,
  aux,
  meshGeo,
  loadProbes,
  weld
};
//# sourceMappingURL=chunk-2EVZ6H6L.js.map
