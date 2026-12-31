import {
  MACRO,
  SUN,
  bakeSun,
  makeFlames,
  mergeGeometries,
  meshGeo,
  noN,
  sunVis,
  texK,
  weld
} from "./chunk-W3E4I2BA.js";
import {
  AddEquation,
  AdditiveBlending,
  AlwaysDepth,
  BackSide,
  Box3,
  BoxGeometry,
  BufferAttribute,
  BufferGeometry,
  CanvasTexture,
  CatmullRomCurve3,
  CircleGeometry,
  Color,
  CompressedTexture,
  CustomBlending,
  CylinderGeometry,
  DataTexture,
  DataUtils,
  DoubleSide,
  DstColorFactor,
  DynamicDrawUsage,
  Euler,
  ExtrudeGeometry,
  Float32BufferAttribute,
  Fn,
  FrontSide,
  Group,
  HalfFloatType,
  IcosahedronGeometry,
  If,
  InstancedBufferAttribute,
  InstancedBufferGeometry,
  InstancedMesh,
  InterleavedBuffer,
  InterleavedBufferAttribute,
  LatheGeometry,
  LinearFilter,
  LinearMipmapLinearFilter,
  Matrix4,
  Mesh,
  MeshBasicNodeMaterial,
  MeshPhysicalNodeMaterial,
  MeshStandardNodeMaterial,
  NoColorSpace,
  OneFactor,
  OneMinusSrcAlphaFactor,
  Path,
  PlaneGeometry,
  Quaternion,
  RGBAFormat,
  Raycaster,
  RedFormat,
  RepeatWrapping,
  RingGeometry,
  SRGBColorSpace,
  Shape,
  ShapeGeometry,
  SphereGeometry,
  Texture,
  TextureLoader,
  TorusGeometry,
  TubeGeometry,
  Vector2,
  Vector3,
  Vector4,
  ZeroFactor,
  abs,
  atan,
  attribute,
  cameraPosition,
  cameraViewMatrix,
  clamp,
  cos,
  cross,
  dot,
  exp,
  float,
  floor,
  fract,
  fwidth,
  hash,
  length,
  max,
  min,
  mix,
  normalGeometry,
  normalView,
  normalWorld,
  normalWorldGeometry,
  normalize,
  positionGeometry,
  positionLocal,
  positionView,
  positionViewDirection,
  positionWorld,
  pow,
  property,
  reflect,
  sign,
  sin,
  smoothstep,
  state_default,
  step,
  texture,
  time,
  uniform,
  uv$1,
  varying,
  vec2,
  vec3,
  vec4
} from "./chunk-CMFDBABH.js";
import {
  __export
} from "./chunk-PZ5AY32C.js";

// src/level/layout.js
var layout_exports = {};
__export(layout_exports, {
  BAGS: () => BAGS,
  BOX: () => BOX,
  BREACH: () => BREACH,
  BRIT: () => BRIT,
  COLS: () => COLS,
  DESK: () => DESK,
  DOOR: () => DOOR,
  DRUM: () => DRUM,
  FALL: () => FALL,
  FH: () => FH,
  GAP2: () => GAP2,
  GATES: () => GATES,
  GUN3: () => GUN3,
  HATCH: () => HATCH,
  HOIST: () => HOIST,
  HOUSE: () => HOUSE,
  JGAP: () => JGAP,
  LAMP3: () => LAMP3,
  MARK: () => MARK,
  NAVX: () => NAVX,
  NW3: () => NW3,
  OFF: () => OFF,
  PHONE3: () => PHONE3,
  PLAY: () => PLAY,
  RAIL: () => RAIL,
  RAMP: () => RAMP,
  RICK: () => RICK,
  SACKPILE: () => SACKPILE,
  SGAP: () => SGAP,
  SHOP: () => SHOP,
  SKW: () => SKW,
  SLAB: () => SLAB,
  STACKS: () => STACKS,
  STAIR: () => STAIR,
  STEP3: () => STEP3,
  STEPS: () => STEPS,
  WALL: () => WALL,
  WINDOWS: () => WINDOWS,
  deg: () => deg,
  wall: () => wall
});
var FH = 4.4;
var SLAB = 0.28;
var WALL = 0.45;
var BOX = [];
var RAMP = [];
var box = (id, x0, y0, z0, x1, y1, z1, surf2 = "concrete", g = "static", o = {}) => {
  if (x1 - x0 > 1e-3 && y1 - y0 > 1e-3 && z1 - z0 > 1e-3) BOX.push({ id, min: [x0, y0, z0], max: [x1, y1, z1], surf: surf2, g, ...o });
};
function wall(id, ax, at2, t, a0, a1, y0, y1, holes = [], surf2 = "concrete", g = "static", cut = null) {
  const A = [.../* @__PURE__ */ new Set([a0, a1, ...holes.flatMap((h) => [h.a0, h.a1]), ...cut ? [cut.a0, cut.a1] : []])].filter((v) => v >= a0 && v <= a1).sort((p, q) => p - q);
  const Y = [.../* @__PURE__ */ new Set([y0, y1, ...holes.flatMap((h) => [h.y0, h.y1]), ...cut ? [cut.y0, cut.y1] : []])].filter((v) => v >= y0 && v <= y1).sort((p, q) => p - q);
  const inR = (r, a, y) => a > r.a0 && a < r.a1 && y > r.y0 && y < r.y1;
  for (let i = 0; i < A.length - 1; i++) {
    let run = null;
    const am = (A[i] + A[i + 1]) / 2;
    const flush = () => {
      if (!run) return;
      const n = id + "_" + BOX.length;
      ax === "x" ? box(n, at2, run.y0, A[i], at2 + t, run.y1, A[i + 1], surf2, run.g, { part: id }) : box(n, A[i], run.y0, at2, A[i + 1], run.y1, at2 + t, surf2, run.g, { part: id });
      run = null;
    };
    for (let j = 0; j < Y.length - 1; j++) {
      const ym = (Y[j] + Y[j + 1]) / 2, hole = holes.some((h) => inR(h, am, ym)), gg = cut && inR(cut, am, ym) ? cut.g : g;
      if (hole || run && run.g !== gg) flush();
      if (hole) continue;
      if (!run) run = { y0: Y[j], y1: Y[j + 1], g: gg };
      else run.y1 = Y[j + 1];
    }
    flush();
  }
}
function slab(id, y, r, holes, cut) {
  const X2 = [.../* @__PURE__ */ new Set([r[0], r[2], ...holes.flatMap((h) => [h[0], h[2]]), ...cut ? [cut[0], cut[2]] : []])].sort((a, b) => a - b), Z = [.../* @__PURE__ */ new Set([r[1], r[3], ...holes.flatMap((h) => [h[1], h[3]]), ...cut ? [cut[1], cut[3]] : []])].sort((a, b) => a - b);
  const inn = (q, x, z) => x > q[0] && x < q[2] && z > q[1] && z < q[3];
  for (let i = 0; i < X2.length - 1; i++) for (let j = 0; j < Z.length - 1; j++) {
    const x = (X2[i] + X2[i + 1]) / 2, z = (Z[j] + Z[j + 1]) / 2;
    if (holes.some((h) => inn(h, x, z))) continue;
    box(`${id}_${i}_${j}`, X2[i], y - SLAB, Z[j], X2[i + 1], y, Z[j + 1], "concrete", cut && inn(cut, x, z) ? "slab" : "static", { part: id });
  }
}
var HOUSE = { x0: 0, x1: 64, z0: 0, z1: 54, top: 23.5 };
var PLAY = { x0: 0, x1: 26, z0: 0, z1: 54 };
var GATES = [{ c: 0.2, lo: 25, hi: 37, a: 33.5, b: 34.1 }, { c: -57.95, lo: -14, hi: -11.2, a: -12.95, b: -12.55 }, { c: -60.65, lo: -13.2, hi: -7.2, a: -9.75, b: -9.6 }];
var NAVX = [[5.65, 37.2, 6.8, 38.15], [8.45, 36.85, 9.75, 37.75]].map(([x0, z0, x1, z1]) => ({ min: [x0, -0.1, z0], max: [x1, 2.6, z1], g: "after" }));
var STAIR = [20, 4, 25, 11.6];
var HOIST = [7, 30, 11, 34];
var BREACH = { a0: 26, a1: 36, y0: 0, y1: 7, g: "west" };
var FALL = [0, 24, 11, 38];
var DOOR = { x0: 14, x1: 17.5, z: 54, h: 3.4 };
var HATCH = { z0: 9.55, z1: 10.45, h: 0.95 };
var SGAP = { a0: 6.3, a1: 10.2, y0: 0.75, y1: 3.5, g: "sgap" };
var WINDOWS = {
  w1: [20, 30, 40].map((z) => ({ f: 1, z, a0: z - 0.35, a1: z + 0.35, y0: 1.2, y1: 1.75 })),
  w2: [22, 32, 42].map((z) => ({ f: 2, z, a0: z - 1.2, a1: z + 1.2, y0: FH + 0.9, y1: FH + 2.7 })),
  w3: [22, 32, 42].map((z) => ({ f: 3, z, a0: z - 1.2, a1: z + 1.2, y0: 2 * FH + 0.9, y1: 2 * FH + 2.7 })),
  s2: [4, 10, 16, 22].map((x) => ({ f: 2, x, a0: x - 1.2, a1: x + 1.2, y0: FH + 0.9, y1: FH + 2.7 })),
  s3: [4, 10, 16, 22].map((x) => ({ f: 3, x, a0: x - 1.2, a1: x + 1.2, y0: 2 * FH + 0.9, y1: 2 * FH + 2.7 }))
};
wall("west", "x", 0, WALL, 0, 54, 0, HOUSE.top, [...WINDOWS.w1, ...WINDOWS.w2, ...WINDOWS.w3, { a0: HATCH.z0, a1: HATCH.z1, y0: 0, y1: HATCH.h }], "concrete", "static", BREACH);
wall("south", "z", 54 - WALL, WALL, 0, 64, 0, HOUSE.top, [{ a0: DOOR.x0, a1: DOOR.x1, y0: 0, y1: DOOR.h }, ...WINDOWS.s2, ...WINDOWS.s3], "concrete", "static", SGAP);
wall("north", "z", 0, WALL, 0, 64, 0, HOUSE.top, []);
wall("east", "x", 64 - WALL, WALL, 0, 54, 0, HOUSE.top, []);
box("ground", -120, -0.5, -75, 90, 0, 66, "dirt", "static", { part: "ground" });
slab("f2", FH, [0, 0, 26, 54], [STAIR, HOIST], FALL);
slab("f3", 2 * FH, [0, 0, 26, 54], [STAIR, HOIST], null);
slab("f4", 3 * FH, [0, 0, 26, 54], [], null);
var COLS = [];
for (const x of [8, 16, 24]) for (const z of [9, 18, 27, 36, 45]) for (let f = 0; f < 3; f++) {
  if (x === 24 && z === 9) continue;
  COLS.push({ x, z, f, s: 0.6 });
  box(`col_${x}_${z}_${f}`, x - 0.3, f * FH, z - 0.3, x + 0.3, (f + 1) * FH - SLAB, z + 0.3, "concrete", "static", { part: "col" });
}
wall("eastgoods", "x", 26, 0.6, 0, 54, 0, 3 * FH, [], "sack");
wall("stairA", "x", 19.7, 0.3, 4, 12, 0, 3 * FH, [], "brick");
wall("stairB", "x", 25, 0.3, 4, 12, 0, 3 * FH, [], "brick");
wall("stairN", "z", 3.7, 0.3, 19.7, 25.3, 0, 3 * FH, [], "brick");
for (let f = 0; f < 2; f++) {
  const y = f * FH;
  RAMP.push({ id: "st" + f + "a", x0: 20, x1: 22.35, z0: 5.4, z1: 11.6, yz0: y + FH / 2, yz1: y, surf: "concrete", part: "stair" });
  box("land" + f, 20, y + FH / 2 - 0.2, 4, 25, y + FH / 2, 5.4, "concrete", "static", { part: "stair" });
  RAMP.push({ id: "st" + f + "b", x0: 22.65, x1: 25, z0: 5.4, z1: 11.6, yz0: y + FH / 2, yz1: y + FH, surf: "concrete", part: "stair" });
  box("stw" + f, 22.35, y, 5.4, 22.65, y + FH + 0.9, 11.6, "brick", "static", { part: "stair" });
}
RAMP.push({ id: "fall", x0: 0.7, x1: 6.9, z0: 24, z1: 33.2, yz0: FH - 0.12, yz1: 0.28, surf: "concrete", part: "fallslab", g: "after" });
var STACKS = [[3, 2.6, 5.5, 5.2, 1.6], [10.5, 14, 13.5, 16.2, 1.3], [4, 17.2, 6.6, 19, 1.15], [17.6, 21, 20.6, 23.4, 2.4], [10.2, 22, 12.6, 24, 1.2], [13, 38.6, 16.4, 40.6, 1.2], [3.4, 41.6, 6, 44.6, 1.5], [19, 30, 22.4, 33.6, 2.6], [19.4, 41, 23, 45, 2.6], [9.6, 46.4, 12.4, 48.2, 1.1], [18.6, 47.8, 21.4, 49.4, 1.1]];
STACKS.forEach((s, i) => box("stk" + i, s[0], 0, s[1], s[2], s[4], s[3], "sack", "static", { part: "stack" }));
[[4, 46, 7, 48.6, 1.4], [14, 28, 17, 31, 2.2], [14, 8, 17, 11, 2], [20, 20, 23, 24, 2]].forEach((s, i) => box("stk2_" + i, s[0], FH, s[1], s[2], FH + s[4], s[3], "sack", "static", { part: "stack" }));
[[14, 20, 18, 24, 2.2], [4, 8, 8, 11, 1.8], [19, 38, 23, 42, 2.2]].forEach((s, i) => box("stk3_" + i, s[0], 2 * FH, s[1], s[2], 2 * FH + s[4], s[3], "wood", "static", { part: "crate" }));
var RAIL = { h: 0.98, t: 0.09 };
for (const [f, g] of [[1, "slab"], [2, "static"]]) {
  const y = f * FH, [a, b, c, d] = HOIST, t = RAIL.t;
  [[a - t, b - t, c + t, b], [a - t, d, c + t, d + t], [a - t, b, a, d], [c, b, c + t, d]].forEach((s, i) => box("rail" + f + i, s[0], y, s[1], s[2], y + RAIL.h, s[3], "wood", g, { part: "rail" }));
}
var SACKPILE = { x0: 13, z0: 28.75, x1: 13.86, z1: 30.45, h: 0.62, at: [13.3, FH + 0.72, 29.6] };
box("pile", SACKPILE.x0, FH, SACKPILE.z0, SACKPILE.x1, FH + SACKPILE.h, SACKPILE.z1, "sack", "static", { part: "pile" });
box("winch", 12.1, 0, 35.7, 13, 1.15, 36.4, "metal", "static", { part: "winch" });
box("plug", -1.4, 0, 30.2, 3.2, 3.2, 36.8, "sack", "plug", { part: "plug" });
box("quay", -120, -0.5, 65.4, 4.6, 1.05, 66, "concrete", "static", { part: "quay" });
for (const [a, b, g] of [[7.4, 37, "static"], [37, 39, "egap"], [39, 59.4, "static"], [59.4, 61.4, "egap"], [61.4, 90, "static"]]) box("quay", a, -0.5, 65.4, b, 1.05, 66, "concrete", g, { part: "quay" });
box("quayL", 4.6, -0.5, 65.4, 7.4, 0.14, 66, "concrete", "static", { part: "quay" });
box("quayG", 4.6, 0.14, 65.4, 7.4, 1.05, 66, "concrete", "qgap", { part: "quay" });
box("riverbed", -140, -6, 66, 140, -5.5, 112, "dirt", "static", { part: "riverbed" });
var GAP2 = { x0: 7, x1: 9.4, y0: 1.42, y1: 1.92, z0: 53.3, z1: 54.2 };
var STEPS = { x0: 5, x1: 7, z0: 66, z1: 68.7, y0: 0.12, y1: -2.4, z2: 69.9 };
var DRUM = [6.6, 0, 39.6];
var RICK = [9, 0, 60.5];
box("g2low", 6.2, 0.72, GAP2.z0, 10.3, GAP2.y0, GAP2.z1, "sack", "ch2", { part: "gap2" });
box("g2l", 6.2, GAP2.y0, GAP2.z0, GAP2.x0, GAP2.y1, GAP2.z1, "sack", "ch2", { part: "gap2" });
box("g2r", GAP2.x1, GAP2.y0, GAP2.z0, 10.3, GAP2.y1, GAP2.z1, "sack", "ch2", { part: "gap2" });
box("g2top", 6.2, GAP2.y1, GAP2.z0 + 0.1, 10.3, 3.42, GAP2.z1, "sack", "ch2", { part: "gap2" });
for (const [n, z] of [["a", 22], ["c", 42]]) box("w2" + n + "S", 0.02, FH + 0.88, z - 1.2, 0.52, FH + 1.05, z + 1.2, "sack", "ch2", { part: "win2" });
box("drum2", DRUM[0] - 0.27, 0, DRUM[2] - 0.27, DRUM[0] + 0.27, 0.87, DRUM[2] + 0.27, "metal", "ch2", { part: "drum2" });
box("rick", RICK[0] - 1.05, 0, RICK[2] - 0.42, RICK[0] + 0.95, 1.12, RICK[2] + 0.42, "wood", "ch2", { part: "rick" });
box("wire2", 12.2, 0, 62.6, 12.9, 0.34, 65.3, "metal", "ch2", { part: "wire2" });
RAMP.push({ id: "steps2", x0: STEPS.x0, x1: STEPS.x1, z0: STEPS.z0, z1: STEPS.z1, yz0: STEPS.y0, yz1: STEPS.y1, surf: "concrete", part: "steps2", g: "ch2" });
box("stepsB", STEPS.x0 - 0.3, -5.4, STEPS.z1, STEPS.x1 + 0.3, STEPS.y1, STEPS.z2, "concrete", "ch2", { part: "steps2" });
box("stepsL", STEPS.x0 - 0.4, -5.4, 66, STEPS.x0, 1.05, STEPS.z2, "concrete", "ch2", { part: "steps2" });
box("stepsR", STEPS.x1, -5.4, 66, STEPS.x1 + 0.4, 1.05, STEPS.z2, "concrete", "ch2", { part: "steps2" });
box("stepsE", STEPS.x0 - 0.3, -5.4, STEPS.z2, STEPS.x1 + 0.3, -1.5, STEPS.z2 + 0.12, "concrete", "ch2", { part: "steps2" });
var OFF = { x0: 20.3, x1: 25.9, z0: 48.2, z1: 53.55, h: 3.2, dz0: 51.75, dz1: 53, dh: 2.1 };
var SKW = { x0: 17.5, x1: 18.1, z0: 47, z1: 53.55, hz0: 52.2, hz1: 53.45, hh: 1.71 };
var DESK = { x0: 21.75, x1: 24.55, z0: 51.85, z1: 53.3, h: 0.76 };
var SHOP = { x0: 28, x1: 32, z0: 54, z1: 57.6, h: 2.35, ox0: 29, ox1: 30.45, oh: 1.71, bx0: 28.55, bx1: 29.45, bh: 0.85 };
var STEP3 = [{ x0: 37, x1: 39 }, { x0: 59.4, x1: 61.4 }].map((s) => ({ z0: 66, z1: 68.7, y0: 0.12, y1: -2.4, z2: 69.9, ...s }));
var GUN3 = [-12.6, 0, 45.75];
var BRIT = [71.3, 1.62, 68.2];
var LAMP3 = { hatch: [1.15, 0.42, 11.15], breach: [7.4, 0.42, 34] };
var PHONE3 = [22, FH + 0.95, 52.2];
var NW3 = [-300, FH, -300];
var BAGS = (() => {
  const o = [];
  for (let k = 0; k < 17; k++) {
    const x = -118 + 3.1 * (44 + k) + 1.55;
    if (Math.abs(x - 38) < 1.6 || Math.abs(x - 60.4) < 1.7) continue;
    o.push({ x0: x - 0.62, x1: x + 0.62, z0: 65.42, z1: 65.98, h: 1.86 });
  }
  return o.filter((b) => b.x1 < 61.4 || b.x0 > 65.3).concat([{ x0: 61.5, x1: 65.3, z0: 65.42, z1: 65.98, h: 1.92, slit: 62.2 }]);
})();
{
  const y = FH, o = OFF, k = SKW;
  wall("off3W", "x", o.x0 - 0.15, 0.15, o.z0 - 0.15, o.z1, y, y + o.h, [{ a0: o.dz0, a1: o.dz1, y0: y, y1: y + o.dh }], "wood", "ch3");
  box("off3N", o.x0 - 0.15, y, o.z0 - 0.15, 26, y + o.h, o.z0, "wood", "ch3", { part: "off3" });
  box("off3C", o.x0 - 0.15, y + o.h, o.z0 - 0.15, 26, y + o.h + 0.06, o.z1, "wood", "ch3", { part: "off3" });
  box("sk3N", k.x0, y, k.z0, 26, 2 * FH - SLAB, 48.02, "sack", "ch3", { part: "sk3" });
  box("sk3B", k.x1, y, 48.02, o.x0 - 0.15, 2 * FH - SLAB, 50.2, "sack", "ch3", { part: "sk3" });
  wall("sk3W", "x", k.x0, k.x1 - k.x0, 48.02, k.z1, y, 2 * FH - SLAB, [{ a0: k.hz0, a1: k.hz1, y0: y, y1: y + k.hh }], "sack", "ch3");
  for (let i = 0; i < 3; i++) box("plug3_" + i, k.x0, y + i * 0.57, k.hz0, k.x1, y + (i + 1) * 0.57, k.hz1, "sack", "e3plug", { part: "plug3", i });
  box("desk3", DESK.x0, y, DESK.z0, DESK.x1, y + DESK.h, DESK.z1, "wood", "ch3", { part: "desk3" });
  box("shelf3", 25.52, y, 48.5, 25.9, y + 2.1, 51.2, "wood", "ch3", { part: "shelf3" });
  box("phbox3", 11.7, y, 42.75, 12.3, y + 0.5, 43.25, "wood", "ch3", { part: "phbox3" });
}
{
  const s = SHOP;
  box("shop3W", s.x0, 0, s.z0, s.x0 + 0.12, s.h, s.z1, "wood", "ch3", { part: "shop3" });
  box("shop3E", s.x1 - 0.12, 0, s.z0, s.x1, s.h, s.z1, "wood", "ch3", { part: "shop3" });
  wall("shop3F", "z", s.z1 - 0.1, 0.1, s.x0, s.x1, 0, s.h, [{ a0: s.ox0, a1: s.ox1, y0: 0, y1: s.oh }], "wood", "ch3");
  box("shop3R", s.x0 - 0.2, s.h, s.z0, s.x1 + 0.2, s.h + 0.1, s.z1 + 0.35, "wood", "ch3", { part: "shop3" });
  box("shop3C", 30.35, 0, 56.05, 31.88, 0.98, 56.5, "wood", "ch3", { part: "shop3" });
  box("shop3K", 30.7, 0, 54.05, 31.85, 0.75, 54.7, "sack", "ch3", { part: "shop3" });
}
STEP3.forEach((s, i) => {
  RAMP.push({ id: "steps3" + i, x0: s.x0, x1: s.x1, z0: s.z0, z1: s.z1, yz0: s.y0, yz1: s.y1, surf: "concrete", part: "steps3", g: "ch3" });
  box("q3L" + i, s.x0, -0.5, 65.4, s.x1, 0.14, 66, "concrete", "ch3", { part: "steps3" });
  box("st3B" + i, s.x0 - 0.3, -5.4, s.z1, s.x1 + 0.3, s.y1, s.z2, "concrete", "ch3", { part: "steps3" });
  box("st3L" + i, s.x0 - 0.4, -5.4, 66, s.x0, 1.05, s.z2, "concrete", "ch3", { part: "steps3" });
  box("st3R" + i, s.x1, -5.4, 66, s.x1 + 0.4, 1.05, s.z2, "concrete", "ch3", { part: "steps3" });
  box("st3E" + i, s.x0 - 0.3, -5.4, s.z2, s.x1 + 0.3, -1.5, s.z2 + 0.12, "concrete", "ch3", { part: "steps3" });
});
BAGS.forEach((b, i) => box("bag3_" + i, b.x0, 0, b.z0, b.x1, b.h, b.z1, "sack", "ch3", { part: "bag3" }));
for (const k in LAMP3) {
  const [x, h, z] = LAMP3[k];
  box("lbox3_" + k, x - 0.24, 0, z - 0.24, x + 0.24, h, z + 0.24, "wood", "ch3", { part: "lbox3" });
}
box("nw3F", NW3[0] - 6, NW3[1] - 0.3, NW3[2] - 1, NW3[0] + 6, NW3[1], NW3[2] + 9, "concrete", "nw3", { part: "nw3" });
var JGAP = { a0: 27, a1: 30, y0: 0.7, y1: 4.2, g: "jgap" };
wall("jt_e", "x", -9, 0.5, 6, 50, 0, 4.2, [{ a0: 12, a1: 18, y0: 0, y1: 4.2 }, { a0: 24, a1: 27, y0: 1, y1: 4.2 }, { a0: 30, a1: 37, y0: 0.7, y1: 4.2 }, { a0: 43, a1: 47, y0: 0, y1: 4.2 }], "brick", "static", JGAP);
wall("jt_w", "x", -34, 0.5, 4, 50, 0, 7, [{ a0: 20, a1: 26, y0: 0, y1: 7 }], "brick");
wall("jt_n", "z", 4, 0.5, -34, -8.5, 0, 6, [{ a0: -20, a1: -15, y0: 0, y1: 6 }], "brick");
wall("jt_s", "z", 49.5, 0.5, -34, -8.5, 0, 5, [{ a0: -26, a1: -22, y0: 0, y1: 5 }], "brick");
[[-6.5, 15.4, -4.6, 17.2, 0.9], [-5.8, 29, -4.2, 31.2, 0.8], [-6.8, 38, -4.8, 40.4, 1], [-16, 22, -13, 24, 1.1], [-20, 33, -17, 35.4, 1.2], [-15, 41, -12.6, 43, 1]].forEach((s, i) => box("rub" + i, s[0], 0, s[1], s[2], s[4], s[3], "brick", "static", { part: "rubble" }));
var R = (id, ax, at2, a0, a1, h, holes = [], t = 0.4) => wall(id, ax, at2, t, a0, a1, 0, h, holes, "brick", "ruin");
R("yardW", "x", -102.4, -64, -52, 5);
R("yardN", "z", -64.4, -102.4, -84, 4.5);
R("yardS", "z", -52, -102.4, -88.4, 3.6);
R("yardE", "x", -88.4, -64, -58.4, 3.8);
R("yardE2", "x", -88.4, -55.6, -52, 3.8);
R("l1W", "x", -88.4, -52, -36, 7);
R("l1E", "x", -84, -64, -36, 7.5, [{ a0: -47.4, a1: -45.8, y0: 0, y1: 2.4 }]);
R("fieldN", "z", -36.4, -84, -62, 5, [{ a0: -76, a1: -72, y0: 1.1, y1: 5 }]);
R("fieldW", "x", -88.4, -36, -20, 6);
R("fieldS", "z", -20, -88.4, -58, 6.5, [{ a0: -71.6, a1: -70.2, y0: 0, y1: 2.2 }, { a0: -66, a1: -64.6, y0: 1, y1: 2.4 }]);
[[-84, -32, -81.6, -30, 1.1], [-79, -27.6, -76.6, -25.6, 1], [-75, -33, -72.4, -31.2, 1.2], [-70, -28, -67.4, -26, 1]].forEach((s, i) => box("frub" + i, s[0], 0, s[1], s[2], s[4], s[3], "brick", "ruin", { part: "rubble" }));
R("roadE", "x", -54, -62, -12, 8);
R("h1W", "x", -74, -20, -6, 6.5);
R("h1E", "x", -58, -20, -13.6, 6.5, [{ a0: -18, a1: -16.4, y0: 1, y1: 2.5 }]);
R("h1E2", "x", -58, -11.8, -6, 6.5);
R("h1S", "z", -6, -74, -57.6, 6.5);
R("h1M", "x", -66, -20, -6, 3.4, [{ a0: -10.6, a1: -9, y0: 0, y1: 1.25 }], 0.3);
R("y1N", "z", -12.4, -54, -42, 5.5);
R("y1E", "x", -42.4, -12, 2, 6);
R("y1W", "x", -58, -6, 2, 5.5);
R("y1S", "z", 2, -58, -45.6, 6);
R("l2W", "x", -46, 2, 54, 7.5, [{ a0: 18.6, a1: 20, y0: 0, y1: 2.3 }, { a0: 33, a1: 34.4, y0: 0, y1: 2.3 }]);
R("l2E", "x", -42.4, 2, 54, 7, [{ a0: 26, a1: 27.4, y0: 0, y1: 2.3 }]);
box("cart", -45.4, 0, 15, -44, 1.05, 17, "wood", "ruin", { part: "cart" });
box("bales", -43.7, 0, 29.4, -42.5, 1.1, 31, "wood", "ruin", { part: "bales" });
var MARK = {
  lamp: [-52, 10.5, 33],
  start: [-97, 0, -58, -90],
  fire: [-86, 0, -50, 180],
  flare0: [-86, 0, -34, 180],
  flare1: [-71, 0, -22, 180],
  h1: [-70.9, 0, -18, 180],
  crawl: [-66, 0, -9.8, -90],
  tankLook: [-60, 0, -17, -90],
  beam: [-51, 0, -6, -90],
  lane: [-44, 0, 4, 180],
  patrol: [-44, 0, 12, 180],
  river: [-44, 0, 55.5, -90],
  tank0: [-55.8, 0, -60, 180],
  tank1: [-55.8, 0, -24.5, 180],
  gate: [15.7, 0, 56, 0],
  in: [15.7, 0, 50, 0],
  post1: [1.2, 0, 20, 90],
  post2: [1.2, 0, 30, 90],
  post3: [1.2, 0, 40, 90],
  w2a: [1.3, FH, 22, 90],
  w2b: [1.3, FH, 32, 90],
  w2c: [1.3, FH, 42, 90],
  w3b: [1.3, 2 * FH, 32, 90],
  sacks: [12, 0, 21, 0],
  stair1: [21.2, 0, 12.8, 0],
  stair2: [23.8, FH, 12.8, 180],
  hatch: [1.4, 0, 10, 90],
  blast: [0, 1, 31, 0],
  winch: [12.5, 0, 37.2, 0],
  fall: [3.9, FH, 24.8, 135],
  dawn: [2.6, 0, 31, 90],
  sView: [10, FH, 51.6, 180],
  fuse: [-1.1, 0, 31, 0],
  sgap: [8.2, 0, 51, 180],
  board: [23, 2.7, 113.4],
  // 第二夜(d_ 开头)。朝南 180,朝北 0,朝西 90,朝东 -90
  d_hat1: [1.3, FH, 42, 90],
  d_hat1luo: [1.3, FH, 43.6, 90],
  d_hat1feng: [1.6, FH, 40.4, 90],
  d_hat1he: [6, FH, 44, 90],
  d_hat2: [1.3, FH, 22, 90],
  d_hat2feng: [1.6, FH, 20.4, 90],
  d_sun: [11.8, FH, 29, 0],
  d_shot1: [-20, 1.7, 44.5],
  d_shot2: [-16, 1.4, 24],
  d_down: [21.2, 0, 12.8, 0],
  d_cai: [10.9, 0, 48.9, 180],
  d_bean1: [21.2, 0, 12.8],
  d_bean2: [15.7, 0, 51.5],
  d_bean3: [1.6, 0, 20],
  d_beanMid: [10.6, 0, 32],
  d_lamp: [8.2, GAP2.y0, 53.7],
  d_seat: [8.2, 0, 52.2, 180],
  d_qin: [9.5, 0, 52.4, 170],
  d_luo: [6.9, 0, 51.8, 190],
  d_wallHe: [1.1, 0, 38.2, 90],
  d_chisel: [0, 0.9, 40],
  d_drum: [6.6, 0, 38.9, 180],
  d_slit: [1.5, 0, 40.2, 90],
  d_hoist: [9, 0, 32.6, 0],
  d_gap: [8.2, 0, 51.6, 180],
  d_hatch: [1.5, 0, 10, 90],
  d_stair: [21.2, 0, 12.8, 0],
  d_he: [13.4, 0, 47.6, 180],
  d_door: [15.7, 0, 51.6, 180],
  d_street: [14.6, 0, 57, 200],
  d_rick: [9, 0, 61.7, 180],
  d_wire: [12.5, 0, 64],
  d_mg: [-20, 2, 58],
  d_quay: [6, 0.14, 65.3, 180],
  d_step: [6, -2.4, 69.2, 180],
  d_boat: [6, -2.6, 71.2],
  d_mid: [10.6, 0, 44.6, 180],
  d_dead: [15.4, 0, 50.6],
  d_run0: [34, 0, 62],
  d_run1: [-22, 0, 62],
  d_last0: [10, 0, 64.8, 90],
  d_last1: [-16, 0, 64.8, 90],
  d_sit: [7.4, 0, 52, 180],
  // 第三夜(e_ 开头)
  e_ring: [15.2, FH, 49.2, -100],
  e_sack: [17.05, FH, 52.9, -90],
  e_door: [20.9, FH, 52.4, -120],
  e_seat: [22.6, FH, 51.15, 180],
  e_win: [21.35, FH, 52.65, 180],
  e_berth1: [19.35, FH, 51.7, 0],
  e_berth2: [18.65, FH, 51.55, 0],
  e_hall: [12, FH, 43.8, 0],
  e_hallpull: [12.4, FH, 49.4, 180],
  e_gate: [15.7, 0, 55.2, 180],
  e_feng3: [16.6, 0, 56.2, -90],
  e_wire0: [18, 0, 64.6, -90],
  e_step: [38, 0, 64.6, -90],
  e_cans: [48, 0, 64.6, -90],
  e_break: [59.9, 0, 64.75, -110],
  e_slit: [62.2, 0.9, 65.35],
  e_ear0: [60.4, -2.4, 69.2, 0],
  e_ear1: [60.9, 0, 64.8, 90],
  e_brit: [...BRIT, 70],
  e_shop: [29.95, 0, 56.9, 0],
  e_shopin: [29.3, 0, 55.7, 0],
  e_shophole: [29, 0, 54.55, 0],
  e_shopluo: [30.9, 0, 55.4, 150],
  e_amb_hatch0: [2.05, 0, 11.45, 75],
  e_amb_hatch1: [2.9, 0, 9.1, 85],
  e_amb_hatch2: [3.3, 0, 12.6, 70],
  e_amb_hatch3: [4.3, 0, 10.4, 85],
  e_amb_hatch4: [2.2, 0, 7.7, 115],
  e_amb_west0: [8.25, 0, 34.2, 85],
  e_amb_west1: [8.5, 0, 32.4, 90],
  e_amb_west2: [8.6, 0, 36.2, 80],
  e_amb_west3: [9.9, 0, 30.6, 100],
  e_amb_west4: [10.2, 0, 37.6, 70],
  e_w2c: [1.3, FH, 42, 90],
  e_gun: GUN3,
  e_water: [9, 0, 34.4, 0],
  e_waterin: [9, 0, 32.5, 0],
  e_col0: [8, 0, 37.1, 0],
  e_col1: [16, 0, 27.9, 0],
  e_hoistup: [11.55, FH, 32, 90],
  e_nw: [NW3[0] + 0.55, FH, NW3[2] + 1.25, 12],
  e_nwqin: [NW3[0] - 0.45, FH, NW3[2] + 1.05, 8],
  e_nwluo: [NW3[0] + 1.5, FH, NW3[2] + 2.2, 15],
  e_nwfeng: [NW3[0] - 0.6, FH, NW3[2] + 3.1, 0],
  e_gapS: [8.2, 0, 50.6, 180]
};
var deg = (d) => d * Math.PI / 180;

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
var hash2 = (x, y = 0, z = 0) => {
  let h = Math.imul(Math.floor(x) ^ 2654435769, 374761393) ^ Math.imul(Math.floor(y) + 77, 668265263) ^ Math.imul(Math.floor(z) - 31, 2147483629);
  h = Math.imul(h ^ h >>> 13, 1274126177);
  return ((h ^ h >>> 16) >>> 0) / 4294967296;
};
var vnoise = (x, y, z = 0) => {
  const X2 = Math.floor(x), Y = Math.floor(y), Z = Math.floor(z), f = x - X2, g = y - Y, h = z - Z, u = f * f * (3 - 2 * f), v = g * g * (3 - 2 * g), w = h * h * (3 - 2 * h), l = (a, b, t) => a + (b - a) * t;
  const p = (k) => l(l(hash2(X2, Y, Z + k), hash2(X2 + 1, Y, Z + k), u), l(hash2(X2, Y + 1, Z + k), hash2(X2 + 1, Y + 1, Z + k), u), v);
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
  v(x, y, z, nx, ny, nz2, u, w, ao = 1, o = null) {
    const T = this.T;
    if (T) {
      const X2 = T[0] * x + T[4] * y + T[8] * z + T[12], Y = T[1] * x + T[5] * y + T[9] * z + T[13], Z = T[2] * x + T[6] * y + T[10] * z + T[14], a = T[0] * nx + T[4] * ny + T[8] * nz2, b = T[1] * nx + T[5] * ny + T[9] * nz2, c = T[2] * nx + T[6] * ny + T[10] * nz2;
      x = X2;
      y = Y;
      z = Z;
      nx = a;
      ny = b;
      nz2 = c;
    }
    const l = Math.hypot(nx, ny, nz2) || 1, m = this.m;
    this.pos.push(x, y, z);
    this.nor.push(s8(nx / l), s8(ny / l), s8(nz2 / l), 0);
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
  patch(O3, Uv, Vv, nu = 1, nv = 1, f = null, uvo = null) {
    const lu = Math.hypot(...Uv), lv = Math.hypot(...Vv);
    if (lu < 1e-4 || lv < 1e-4) return;
    const n = [Uv[1] * Vv[2] - Uv[2] * Vv[1], Uv[2] * Vv[0] - Uv[0] * Vv[2], Uv[0] * Vv[1] - Uv[1] * Vv[0]], l = Math.hypot(...n);
    n.forEach((_, i) => n[i] /= l);
    const base = this.nv, fu = uvo || worldUV(n);
    for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) {
      const s = i / nu, t = j / nv;
      let p = [O3[0] + Uv[0] * s + Vv[0] * t, O3[1] + Uv[1] * s + Vv[1] * t, O3[2] + Uv[2] * s + Vv[2] * t];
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
  grid(O3, Uv, Vv, S3, T, f = null, tilt = null, uvo = null) {
    const lu = Math.hypot(...Uv), lv = Math.hypot(...Vv);
    if (lu < 1e-4 || lv < 1e-4) return;
    const n = cross2(Uv, Vv), l = Math.hypot(...n);
    n.forEach((_, i) => n[i] /= l);
    const eu = Uv.map((v) => v / lu), ev = Vv.map((v) => v / lv), base = this.nv, fu = uvo || worldUV(n), w = S3.length;
    for (let j = 0; j < T.length; j++) for (let i = 0; i < w; i++) {
      const s = S3[i], t = T[j];
      let p = [0, 1, 2].map((k) => O3[k] + Uv[k] * s + Vv[k] * t), N = n;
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
  box(a, b, { bev = 0.012, skip = "", ao = null, seg: seg2 = 0, uvo = null } = {}) {
    const d = [b[0] - a[0], b[1] - a[1], b[2] - a[2]];
    bev = Math.min(bev, d[0] * 0.45, d[1] * 0.45, d[2] * 0.45);
    if (bev < 45e-4) bev = 0;
    const [x0, y0, z0] = a, [x1, y1, z1] = b, e = bev, N = (l) => seg2 ? Math.max(1, Math.ceil(l / seg2)) : 1, S3 = new Set(skip.split(" "));
    const face4 = (k, O3, Uv, Vv) => {
      if (!S3.has(k)) this.patch(O3, Uv, Vv, N(Math.hypot(...Uv)), N(Math.hypot(...Vv)), ao ? (s, t, p) => ({ ao: ao(p, k) }) : null, uvo);
    };
    face4("x+", [x1, y0 + e, z1 - e], [0, 0, -(d[2] - 2 * e)], [0, d[1] - 2 * e, 0]);
    face4("x-", [x0, y0 + e, z0 + e], [0, 0, d[2] - 2 * e], [0, d[1] - 2 * e, 0]);
    face4("z+", [x0 + e, y0 + e, z1], [d[0] - 2 * e, 0, 0], [0, d[1] - 2 * e, 0]);
    face4("z-", [x1 - e, y0 + e, z0], [-(d[0] - 2 * e), 0, 0], [0, d[1] - 2 * e, 0]);
    face4("y+", [x0 + e, y1, z1 - e], [d[0] - 2 * e, 0, 0], [0, 0, -(d[2] - 2 * e)]);
    face4("y-", [x0 + e, y0, z0 + e], [d[0] - 2 * e, 0, 0], [0, 0, d[2] - 2 * e]);
    if (e <= 0) return;
    const has = (p, q) => !S3.has(p) && !S3.has(q);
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
      if (!has(sx ? "x+" : "x-", sy ? "y+" : "y-") || S3.has(sz ? "z+" : "z-")) continue;
      const X2 = sx ? x1 : x0, Y = sy ? y1 : y0, Z = sz ? z1 : z0, ix = sx ? -e : e, iy = sy ? -e : e, iz = sz ? -e : e, n = [sx ? 1 : -1, sy ? 1 : -1, sz ? 1 : -1], c = [[X2, Y + iy, Z + iz], [X2 + ix, Y, Z + iz], [X2 + ix, Y + iy, Z]].map((p) => this.v(...p, ...n, p[0] + p[2], p[1], 1));
      sx ^ sy ^ sz ? this.tri(c[0], c[1], c[2]) : this.tri(c[0], c[2], c[1]);
    }
  }
  // 沿折线的管子;r 可为函数(s 0..1);uv:u 沿长度,v 绕一圈(米)
  tube(P2, r, k = 8, { cap: cap2 = true, ao = 1 } = {}) {
    const n = P2.length, R2 = typeof r === "function" ? r : () => r, base = this.nv;
    let L = 0, up = null;
    for (let i = 0; i < n; i++) {
      const a = P2[Math.max(0, i - 1)], b = P2[Math.min(n - 1, i + 1)];
      let t = [b[0] - a[0], b[1] - a[1], b[2] - a[2]];
      const l = Math.hypot(...t) || 1;
      t = t.map((v) => v / l);
      if (!up) up = Math.abs(t[1]) < 0.9 ? [0, 1, 0] : [1, 0, 0];
      let s = cross2(t, up);
      const sl = Math.hypot(...s) || 1;
      s = s.map((v) => v / sl);
      const w = cross2(s, t);
      up = w;
      if (i) L += Math.hypot(P2[i][0] - P2[i - 1][0], P2[i][1] - P2[i - 1][1], P2[i][2] - P2[i - 1][2]);
      const q = R2(i / (n - 1));
      for (let j = 0; j <= k; j++) {
        const A = j / k * 6.28318, c = Math.cos(A), d = Math.sin(A), nn = [s[0] * c + w[0] * d, s[1] * c + w[1] * d, s[2] * c + w[2] * d];
        this.v(P2[i][0] + nn[0] * q, P2[i][1] + nn[1] * q, P2[i][2] + nn[2] * q, ...nn, L, j / k * 6.28318 * q, ao);
      }
    }
    for (let i = 0; i < n - 1; i++) for (let j = 0; j < k; j++) {
      const a = base + i * (k + 1) + j;
      this.quad(a, a + k + 1, a + k + 2, a + 1);
    }
    if (cap2) for (const e of [0, 1]) {
      const i = e ? n - 1 : 0, o = P2[i], p = P2[e ? n - 2 : 1], t = [o[0] - p[0], o[1] - p[1], o[2] - p[2]], c = this.v(...o, ...t, 0, 0, ao), ring4 = [];
      for (let j = 0; j < k; j++) {
        const q = (base + i * (k + 1) + j) * 3;
        ring4.push(this.raw(q, t, j / k));
      }
      for (let j = 0; j < k; j++) e ? this.tri(c, ring4[(j + 1) % k], ring4[j]) : this.tri(c, ring4[j], ring4[(j + 1) % k]);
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
  lathe(C2, k = 16, { x = 0, y = 0, z = 0, hard = false, ph = 0 } = {}) {
    for (let i = 0; i < C2.length - 1; i++) {
      const [r0, y0] = C2[i], [r1, y1] = C2[i + 1], dy = y1 - y0, dr = r1 - r0, l = Math.hypot(dy, dr) || 1, b = this.nv;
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
var cuts = (len, seg2, e0 = 0, e1 = 0) => {
  const o = [0];
  if (e0) o.push(e0 / len);
  const a = e0, b = len - e1, n = Math.max(1, Math.round((b - a) / seg2));
  for (let i = 1; i < n; i++) o.push((a + (b - a) * i / n) / len);
  if (e1) o.push(b / len);
  o.push(1);
  return o;
};
var cross2 = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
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
  const R2 = [a * e + b * d * f, c * f, -b * e + a * d * f, -a * f + b * d * e, c * e, b * f + a * d * e, b * c, -d, a * c];
  return [R2[0] * sx, R2[1] * sx, R2[2] * sx, 0, R2[3] * sy, R2[4] * sy, R2[5] * sy, 0, R2[6] * sz, R2[7] * sz, R2[8] * sz, 0, x, y, z, 1];
};

// src/world/rel/gen/sack.js
var SACK = { L: 0.86, W: 0.5, H: 0.235 };
function sackMesh(seed = 1, nu = 40, nv = 28, o = {}) {
  const r = rng(seed * 7919 + 11), M = new Mesh2(), { W, H: H2 } = { ...SACK, ...o }, L = o.L || SACK.L, tied = o.tied ?? seed % 4 === 0, kl = r.r(0.95, 1.05), kw = r.r(0.94, 1.05), kh = r.r(0.93, 1.1), pl = Math.round(r.r(8, 12)), ph = r() * 6.28, twist = r.r(-0.22, 0.22), bow = r.r(-0.05, 0.05), lean = r.r(-0.1, 0.1), hf = Math.min(1, nu / 22), fat = r.r(-0.12, 0.12), ink = o.ink ?? (seed % 4 === 2 ? 0 : r.r(0.75, 1)), kind = (o.print ?? seed) % 4;
  const P2 = (s, a) => {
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
    let z = c * k * w2 * W * 0.5 * kw, y = d * k * h * H2 * 0.5 * kh;
    y *= d < 0 ? 0.86 : 1.08;
    const e1 = Math.exp(-Math.pow((1 - ax) / 0.13, 2)), e2 = Math.exp(-Math.pow((1 - ax) / 0.3, 2)), pleat = nk ? Math.cos(pl * a + ph) * 0.1 * Math.max(0, (s - 0.8) / 0.2) : Math.cos(pl * a + ph + x * 2) * 0.035 * e1 + Math.cos((pl + 5) * a - ph) * 0.03 * e2 * hf, lump2 = (fbm(s * 3.6 + seed * 3, c * 1.2 + 5, d * 1.2 + seed, 3) - 0.5) * 0.2 + (fbm(s * 10 + seed, c * 3.1, d * 3.1 + seed, 2) - 0.5) * 0.07, m = 1 + pleat + lump2;
    z *= m;
    y *= m;
    y -= (d < 0 ? 1 : 0.45) * (1 - x * x) * H2 * 0.075;
    let X2 = x * L * 0.5 * kl;
    if (!nk) X2 += sg * L * 0.5 * (-0.075 * Math.pow(ax, 6) * (1 - Math.pow(Math.abs(c), 2.4)) + 0.05 * Math.pow(ax, 16) * Math.pow(Math.abs(c), 8));
    X2 += bow * z * (1 - x * x) * 0.6 + lean * y;
    return [X2, y + H2 * 0.45 + twist * x * z * 0.13 + (ax > 0.86 && !nk ? -(ax - 0.86) * H2 * 0.35 : 0), z + bow * x * x * W * 0.7];
  };
  const S3 = (t) => 5e-4 + 0.999 * (0.45 * t + 0.55 * (0.5 - 0.5 * Math.cos(Math.PI * t))), ov = kind;
  M.mat({ a: "burlap", b: "printed", blend: ink, grime: 0.5, dust: 0.18, tint: [0.5, 0.5, 0.5] });
  const e = 1e-3, w = nv + 1;
  for (let i = 0; i <= nu; i++) {
    const s = S3(i / nu);
    for (let j = 0; j <= nv; j++) {
      const a = -j / nv * 6.283185, p = P2(s, a), q = P2(Math.min(0.9999, s + e), a), q0 = P2(Math.max(1e-4, s - e), a), t = P2(s, a - e * 3), t0 = P2(s, a + e * 3), u = [q[0] - q0[0], q[1] - q0[1], q[2] - q0[2]], v = [t[0] - t0[0], t[1] - t0[1], t[2] - t0[2]];
      let n = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]];
      const l = Math.hypot(...n) || 1;
      n = n.map((k) => k / l);
      const cy = p[1] - H2 * 0.43;
      if (n[1] * cy + n[2] * p[2] < -1e-4 && Math.abs(s - 0.5) < 0.4) n = n.map((k) => -k);
      M.v(...p, ...n, s * SACK.L + ov, j / nv * (2 * W + 2 * H2) * 0.92, 0.5 + 0.5 * Math.min(1, Math.max(0, p[1] / (H2 * 0.6))));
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
    const R2 = [];
    for (let j = 0; j <= 8; j++) {
      const p = P2(0.945, -j / 8 * 6.283185);
      R2.push([p[0], H2 * 0.43 + (p[1] - H2 * 0.43) * 1.16, p[2] * 1.16]);
    }
    M.tube(R2, 0.011, 4, { cap: false });
    M.tube([[L * 0.45, H2 * 0.6, 0.03], [L * 0.47, H2 * 0.72, 0.07], [L * 0.45, H2 * 0.35, 0.13]], 6e-3, 4, { cap: false });
  }
  if (tied && nu >= 20) {
    M.mat({ a: "rope", grime: 0.4, tint: [0.42, 0.4, 0.36] });
    for (let q = 0; q < 2; q++) {
      const s = 0.94 + q * 0.012, R2 = [];
      for (let j = 0; j <= 18; j++) {
        const p = P2(s, -j / 18 * 6.283185), c = P2(s, 0);
        R2.push([p[0], H2 * 0.43 + (p[1] - H2 * 0.43) * 1.14, p[2] * 1.14]);
      }
      M.tube(R2, 6e-3, 5, { cap: false });
    }
    M.tube([[L * 0.45, H2 * 0.6, 0.03], [L * 0.47, H2 * 0.72, 0.07], [L * 0.46, H2 * 0.5, 0.12], [L * 0.44, H2 * 0.2, 0.14]], 5e-3, 5);
  }
  if (nu >= 20) {
    M.mat({ a: "rope", grime: 0.3, tint: [0.6, 0.56, 0.47] });
    const st = (f, n, rad) => {
      const Z = [];
      for (let j = 0; j <= n; j++) Z.push(f(j / n, j));
      M.tube(Z, rad, 3, { cap: false });
    };
    for (const s of tied ? [0.02] : [0.02, 0.98]) st((t, j) => {
      const p = P2(s, Math.PI * t), q = P2(s, -Math.PI * t);
      return [(p[0] + q[0]) / 2 + (j & 1 ? 6e-3 : -4e-3), (p[1] + q[1]) / 2 + (j & 1 ? 0.01 : -6e-3), (p[2] + q[2]) / 2];
    }, 26, 34e-4);
    st((t, j) => {
      const p = P2(0.05 + t * (tied ? 0.75 : 0.9), Math.PI + (j & 1 ? 0.05 : -0.05)), l = Math.hypot(p[1] - H2 * 0.45, p[2]) || 1;
      return [p[0], p[1], p[2] + p[2] / l * 3e-3];
    }, 40, 32e-4);
  }
  return M;
}
function stackSacks(x0, z0, x1, z1, y0, h, seed = 1, { open: open2 = 0, all = false, front = false } = {}) {
  const r = rng(seed * 131 + 7), out = [], ph = 0.205, n = Math.max(1, Math.round(h / ph)), lh = h / n, SQ = [], wob = seed * 7.3, sag = (x, z, k) => {
    let v = (vnoise(x * 1.15 + wob, z * 1.15, seed) - 0.5) * 0.085 * Math.min(1, k / 2.5) + (vnoise(x * 2.7 + wob, z * 2.7, seed + k * 0.35) - 0.5) * 0.045 * Math.min(1, k);
    for (const q of SQ) if (q[3] < k) v -= q[2] * Math.exp(-((x - q[0]) ** 2 + (z - q[1]) ** 2) / 0.16);
    return Math.max(-0.15, Math.min(0.04, v));
  };
  for (let k = 0; k < n; k++) {
    const alt = k % 2, w = x1 - x0, d = z1 - z0, lx = alt ? 0.47 : 0.82, lz = alt ? 0.82 : 0.47, nx = Math.max(1, Math.round(w / lx)), nz2 = Math.max(1, Math.round(d / lz)), px = w / nx, pz = d / nz2, up = k / n;
    for (let i = 0; i < nx; i++) for (let j = 0; j < nz2; j++) {
      const rim = i === 0 || j === 0 || i === nx - 1 || j === nz2 - 1, topm = k >= n - 1, cr = (i === 0 || i === nx - 1) && (j === 0 || j === nz2 - 1);
      if (!rim && !topm && !all) continue;
      if (front && i > 0) continue;
      const hh = hash2(i, j, seed * 17 + k);
      if (k === n - 1 && n > 2 && hh < open2 * 1.6 || k === n - 2 && n > 3 && cr && hh < open2 * 1.2) continue;
      const loose = topm ? 1.9 : 1 + up * 0.5, yaw = (alt ? Math.PI / 2 : 0) + (r() < 0.5 ? Math.PI : 0) + r.n() * 0.055 * loose, big = r.r(0.96, 1.1), cx = x0 + (i + 0.5) * px, cz = z0 + (j + 0.5) * pz, u = hash2(i * 3 + k, j * 5 + seed, k + 40), sq = n > 2 && k < n - 1 && u < 0.11, sk2 = k > 0 && u > 0.9, dy = r.n() * 6e-3 - (k ? 8e-3 : 0) + sag(cx, cz, k), ex = alt ? 0 : 0.3, ez = alt ? 0.3 : 0, slope = k ? (sag(cx + ex, cz + ez, k) - sag(cx - ex, cz - ez, k)) / 0.6 : 0, sd = Math.cos(yaw) * (alt ? 0 : 1) - Math.sin(yaw) * (alt ? 1 : 0);
      if (sq) SQ.push([cx, cz, lh * 0.42, k]);
      out.push(TRS(x0 + (i + 0.5) * px + r.n() * 0.022 * loose, y0 + k * lh + dy, z0 + (j + 0.5) * pz + r.n() * 0.022 * loose, yaw + (sk2 ? u > 0.95 ? 0.24 : -0.24 : 0), r.n() * 0.03 * loose + (sk2 ? 0.1 : 0), r.n() * 0.03 * loose + slope * (sd < 0 ? -1 : 1) + (sk2 ? u > 0.95 ? 0.13 : -0.13 : 0), (alt ? pz : px) / SACK.L * 1.05 * big, lh / SACK.H * r.r(1.08, 1.22) * (sq ? 0.66 : 1), (alt ? px : pz) / SACK.W * 1.07 * r.r(0.96, 1.06) * (sq ? 1.1 : 1)));
    }
  }
  return out;
}

// src/world/rel/gen/wood.js
var TAU = Math.PI * 2;
var sub = (a, b) => a.map((v, i) => v - b[i]);
var norm = (a) => {
  const l = Math.hypot(...a) || 1;
  return a.map((v) => v / l);
};
var metal = (M, c = 0.32) => M.mat({ a: "paint", b: "rust", blend: 0.72, grime: 0.6, tint: [c, c * 0.95, c * 0.84] });
var timber = (M, c = 0.4, layer = "timber") => M.mat({ a: layer, grime: 0.53, dust: 0.15, tint: [c, c * 0.88, c * 0.73] });
function skin(M, F, nu, nv, uv, attr = null, wrap = false) {
  const base = M.nv, e = 1e-4;
  for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) {
    const u = i / nu, v = j / nv, p = F(u, v), u0 = wrap ? u - e : Math.max(0, u - e), u1 = wrap ? u + e : Math.min(1, u + e), v0 = Math.max(0, v - e), v1 = Math.min(1, v + e);
    const n = norm(cross2(sub(F(u1, v), F(u0, v)), sub(F(u, v1), F(u, v0)))), q = uv(u, v), a = attr?.(u, v, p) || {};
    M.v(...p, ...n, ...q, a.ao ?? 1, a);
  }
  for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) {
    const k = base + j * (nu + 1) + i;
    M.quad(k, k + 1, k + nu + 2, k + nu + 1);
  }
}
function face(M, P2) {
  const n = norm(cross2(sub(P2[1], P2[0]), sub(P2[2], P2[0]))), ids = P2.map((p) => M.v(...p, ...n, p[0] + p[2], p[1]));
  for (let i = 1; i < ids.length - 1; i++) M.tri(ids[0], ids[i], ids[i + 1]);
}
function board(M, w, h, d, r, chip = false) {
  const c = chip ? Math.min(w, h) * 0.24 : 0, poly = chip ? [[-w / 2, -h / 2], [w / 2, -h / 2], [w / 2, h / 2 - c], [w / 2 - c, h / 2], [-w / 2, h / 2]] : [[-w / 2, -h / 2], [w / 2, -h / 2], [w / 2, h / 2], [-w / 2, h / 2]];
  const P2 = poly.map(([x, y]) => [x + r.r(-14e-4, 14e-4), y + r.r(-14e-4, 14e-4)]), front = P2.map(([x, y]) => [x, y, d / 2 + r.r(-1e-3, 1e-3)]), back = P2.map(([x, y]) => [x, y, -d / 2 + r.r(-1e-3, 1e-3)]);
  const draw2 = (Q) => {
    const n = norm(cross2(sub(Q[1], Q[0]), sub(Q[2], Q[0]))), I = Q.map((p) => M.v(...p, ...n, w >= h ? p[0] : p[1], w >= h ? p[1] + p[2] : p[0] + p[2]));
    for (let i = 1; i < I.length - 1; i++) M.tri(I[0], I[i], I[i + 1]);
  };
  draw2(front);
  draw2([...back].reverse());
  for (let i = 0; i < P2.length; i++) {
    const j = (i + 1) % P2.length;
    draw2([back[i], back[j], front[j], front[i]]);
  }
}
function nail(M, p, n = [0, 0, 1], r = 4e-3) {
  const a = norm(cross2(n, Math.abs(n[1]) > 0.9 ? [1, 0, 0] : [0, 1, 0])), b = cross2(n, a), center = M.v(...p, ...n, 0, 0), I = [];
  for (let i = 0; i < 6; i++) {
    const t = i / 6 * TAU;
    I.push(M.v(...p.map((v, k) => v + r * (a[k] * Math.cos(t) + b[k] * Math.sin(t))), ...n, r * Math.cos(t), r * Math.sin(t)));
  }
  for (let i = 0; i < 6; i++) M.tri(center, I[i], I[(i + 1) % 6]);
}
function turned(M, P2, k = 12) {
  for (let i = 0; i < P2.length - 1; i++) {
    const [a, y] = P2[i], [b, z] = P2[i + 1];
    if (a === 0 && b === 0) continue;
    if (a === 0 || b === 0) {
      const top = b === 0, R2 = top ? a : b, Y = top ? y : z, C2 = top ? z : y, n = [0, top ? 1 : -1, 0], c = M.v(0, C2, 0, ...n, 0, 0), I = [];
      for (let j = 0; j < k; j++) {
        const t = j / k * TAU;
        I.push(M.v(R2 * Math.cos(t), Y, R2 * Math.sin(t), ...n, R2 * Math.cos(t), R2 * Math.sin(t)));
      }
      for (let j = 0; j < k; j++) top ? M.tri(c, I[(j + 1) % k], I[j]) : M.tri(c, I[j], I[(j + 1) % k]);
    } else M.lathe([[a, y], [b, z]], k);
  }
}
function ring(M, r, y, w, t, k = 18) {
  M.lathe([[r - t, y - w / 2], [r, y - w / 2], [r, y + w / 2], [r - t, y + w / 2], [r - t, y - w / 2]], k);
}
function charBeam(M, { L = 4.6, w = 0.27, h = 0.25, seed = 5 } = {}) {
  const R2 = rng(seed), K2 = 36, N = 109, C2 = 2 * (w + h), split = Math.min(0.45, L * 0.15), start = -L / 2 + split, span = L - split;
  const clamp2 = (x) => Math.max(0, Math.min(1, x)), smooth = (x) => {
    x = clamp2(x);
    return x * x * (3 - 2 * x);
  }, wrap = (x) => (x % 1 + 1) % 1;
  const rnd9 = (i, j, k = 0) => vnoise(i * 37.13 + seed * 1.7, j * 53.71 + 11, k * 17.9 + 3);
  const grooves = Array.from({ length: 5 }, (_, i) => ({ u: (i + 0.36) / 5, phase: R2.r(0, TAU), d: R2.r(0.01, 0.025) }));
  const cols = Math.max(8, Math.round(C2 / 0.055)), az = 0.125, as = C2 / cols;
  function cells(z, u) {
    const x = z / az, y = wrap(u) * cols, ix = Math.floor(x), iy = Math.floor(y);
    let d1 = 1e9, d2 = 1e9, id = 0;
    for (let a = -2; a <= 2; a++) for (let b = -2; b <= 2; b++) {
      const i = ix + a, j = iy + b, jj = (j % cols + cols) % cols;
      const dx = x - i - 0.18 - 0.64 * rnd9(i, jj), dy = y - j - 0.18 - 0.64 * rnd9(i, jj, 1), d = dx * dx + dy * dy;
      if (d < d1) {
        d2 = d1;
        d1 = d;
        id = rnd9(i, jj, 2);
      } else if (d < d2) d2 = d;
    }
    const edge2 = (Math.sqrt(d2) - Math.sqrt(d1)) * 0.5 * Math.min(az, as), crack = 1 - smooth(edge2 / 0.01);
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
      const c = g.u + 0.01 * Math.sin(z * 1.6 + g.phase) + 6e-3 * Math.sin(z * 3.3 + g.phase), d = Math.abs(wrap(u - c + 0.5) - 0.5), v = clamp2(1 - d / 0.023) * smooth(t / 0.035) * smooth((1 - t) / 0.025);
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
    for (let i = 0; i <= K2; i++) {
      const u = i / K2, s = sample(u, t), n = norm(cross2(sub(F(u + e, t), F(u - e, t)), sub(F(u, Math.min(1, t + e)), F(u, Math.max(0, t - e)))));
      const dark = Math.max(s.inside, s.cell.crack * s.burn), ash = (1 - dark) * s.burn * (0.5 + 0.5 * s.cell.id), old = 0.37 + 0.07 * (vnoise(t * 28, u * 12, seed) - 0.5);
      const color = [old, old * 0.86, old * 0.69].map((c, k) => (c * (1 - s.burn) + (0.25 + ash * 0.12) * s.burn) * (1 - dark) + 0.1 * dark);
      M.v(...s.p, ...n, t * span, u * C2, 0.96 - 0.48 * dark, { blend: s.burn, tint: color, dust: Math.max(0, n[1]) * 0.5 * ash, grime: 0.45 + 0.35 * dark });
    }
  }
  for (let j = 0; j < N; j++) for (let i = 0; i < K2; i++) {
    const k = base + j * (K2 + 1) + i;
    M.quad(k, k + 1, k + K2 + 2, k + K2 + 1);
  }
  M.mat({ a: "char", grime: 0.8, tint: [0.18, 0.17, 0.16] });
  const rim = Array.from({ length: K2 }, (_, i) => F(i / K2, 1)), tc = rim.reduce((a, p) => a.map((v, k) => v + p[k] / K2), [0, 0, 0]);
  tc[0] += 6e-3;
  tc[1] -= 4e-3;
  tc[2] += 2e-3;
  let ring4 = rim;
  for (const radius of [0.74, 0.45, 0.17]) {
    const inner = rim.map((p, i) => {
      const a = i / K2 * TAU;
      return [tc[0] + (p[0] - tc[0]) * radius, tc[1] + (p[1] - tc[1]) * radius, tc[2] + (p[2] - tc[2]) * radius + 4e-3 * Math.sin(a * 5 + radius * 7) * Math.sin(radius * Math.PI)];
    });
    for (let i = 0; i < K2; i++) {
      const n = (i + 1) % K2;
      face(M, [ring4[i], ring4[n], inner[n], inner[i]]);
    }
    ring4 = inner;
  }
  for (let i = 0; i < K2; i++) face(M, [tc, ring4[i], ring4[(i + 1) % K2]]);
  const centre = [3e-3, -4e-3, start + 0.012], sectors = 11;
  M.mat({ a: "timber", grime: 0.8, tint: [0.14, 0.11, 0.08] });
  for (let i = 0; i < K2; i++) face(M, [[0, 0, start + 0.035], F((i + 1) / K2, 0), F(i / K2, 0)]);
  for (let s = 0; s < sectors; s++) {
    const i0 = Math.round(s * K2 / sectors), i1 = Math.round((s + 1) * K2 / sectors), P2 = [centre, ...Array.from({ length: i1 - i0 + 1 }, (_, k) => F((i0 + k) / K2, 0))], len = s === 3 ? split : R2.r(0.08, split), cx = P2.reduce((a, p) => a + p[0] / P2.length, 0), cy = P2.reduce((a, p) => a + p[1] / P2.length, 0);
    const lean = [R2.r(-9e-3, 9e-3), R2.r(-9e-3, 9e-3)], Q = P2.map((p, k) => [cx + (p[0] - cx) * R2.r(0.12, 0.3) + lean[0], cy + (p[1] - cy) * R2.r(0.12, 0.3) + lean[1], start - len + R2.r(0, 0.022)]);
    const mid = [cx, cy, start - len * 0.4];
    const draw2 = (poly, fresh) => {
      const n = cross2(sub(poly[1], poly[0]), sub(poly[2], poly[0])), c = poly.reduce((a, p) => a.map((v, k) => v + p[k] / poly.length), [0, 0, 0]);
      if (n.reduce((v, x, k) => v + x * (c[k] - mid[k]), 0) < 0) poly = [...poly].reverse();
      M.mat({ a: "timber", grime: fresh ? 0.28 : 0.55, tint: fresh ? [0.54, 0.44, 0.31] : [0.31, 0.24, 0.16] });
      face(M, poly);
    };
    for (let k = 0; k < P2.length; k++) {
      const n = (k + 1) % P2.length;
      draw2([P2[k], P2[n], Q[n], Q[k]], k === 0 || k === P2.length - 1);
    }
    draw2(Q, true);
  }
  const bt = 0.53, bw = 0.06;
  const band = (u, v, outer) => {
    const p = sample(u, bt + (v - 0.5) * bw / span, true).p, a = u * TAU, lift = 3e-3 + (outer ? 5e-3 : 0) + 0.018 * smooth((u - 0.91) / 0.09);
    return [p[0] + Math.cos(a) * lift, p[1] + Math.sin(a) * lift, p[2]];
  };
  metal(M, 0.34);
  skin(M, (u, v) => band(u * 0.987, v, true), 72, 2, (u, v) => [u * C2, v * bw]);
  skin(M, (u, v) => band((1 - u) * 0.987, v, false), 72, 1, (u, v) => [u * C2, v * bw]);
  for (const v of [0, 1]) for (let i = 0; i < 72; i++) {
    const u = i / 72 * 0.987, U = (i + 1) / 72 * 0.987, P2 = [band(u, v, false), band(U, v, false), band(U, v, true), band(u, v, true)];
    face(M, v ? P2 : P2.reverse());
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
function crate2(M, x, y, z, w, h, d, yaw = 0, o = {}) {
  const r = rng(o.seed ?? Math.floor(x * 31 + z * 17 + y * 7 + 123)), c = o.c ?? 0.45, lod = o.lod === 1;
  M.xf(TRS(x, y, z, yaw), () => {
    M.mat({ a: o.layer || "plank", tint: [0.08, 0.08, 0.075], grime: 0.9 });
    M.box([-w / 2 + 0.024, 8e-3, -d / 2 + 0.024], [w / 2 - 0.024, h - 0.028, d / 2 - 0.024], { bev: 0, skip: o.open ? "y+ y-" : "" });
    if (o.open) M.box([-w / 2 + 0.025, 8e-3, -d / 2 + 0.025], [w / 2 - 0.025, 0.025, d / 2 - 0.025], { bev: 0 });
    const plank3 = (X2, Y, Z, W, H2, D7, rot3 = 0, chip = false) => {
      timber(M, c * r.r(0.89, 1.09), o.layer || "plank");
      M.xf(TRS(X2, Y, Z, rot3, 0, r.r(-2e-3, 2e-3)), () => board(M, W, H2, D7, r, chip));
    };
    const n = lod ? 1 : 3;
    for (const s of [-1, 1]) for (let j = 0; j < n; j++) {
      const H2 = (h - 0.012) / n - 4e-3, Y = 6e-3 + (j + 0.5) * (h - 0.012) / n;
      plank3(0, Y, s * (d / 2 - 0.022), w - 6e-3 - r.r(0, 6e-3), H2, 0.018, 0, !lod && j === 2 && s === 1);
      plank3(s * (w / 2 - 0.022), Y, 0, d - 0.039, H2, 0.018, Math.PI / 2, !lod && j === 1 && s === -1);
    }
    for (const s of [-1, 1]) for (const t of [-1, 1]) plank3(s * (w / 2 - 0.025), h / 2, t * (d / 2 - 0.01), 0.046, h, 0.02);
    if (!lod) {
      const bat = Math.min(0.045, h * 0.15);
      for (const s of [-1, 1]) for (const yy of [bat * 0.6, h - bat * 0.6]) {
        plank3(0, yy, s * (d / 2 - 0.012), w - 0.057, bat, 0.024);
        plank3(s * (w / 2 - 0.012), yy, 0, d - 0.045, bat, 0.024, Math.PI / 2);
      }
      for (const s of [-1, 1]) {
        timber(M, c * 0.9);
        M.xf(TRS(0, h * 0.5, s * (d / 2 - 0.012), 0, 0, s * Math.atan2(h * 0.68, w * 0.8)), () => board(M, Math.hypot(w * 0.8, h * 0.68), Math.min(0.045, h * 0.12), 0.024, r));
      }
    }
    if (!o.open) {
      const nt = lod ? 1 : 3;
      for (let j = 0; j < nt; j++) {
        timber(M, c * r.r(0.94, 1.05), o.layer || "plank");
        M.xf(TRS(0, h - 0.011, (j + 0.5) * d / nt - d / 2, 0, Math.PI / 2), () => board(M, w - 6e-3, d / nt - 5e-3, 0.02, r, !lod && j === 2));
      }
    }
    if (!lod) {
      metal(M, 0.24);
      for (const s of [-1, 1]) for (const t of [-1, 1]) nail(M, [s * (w / 2 - 0.025), h * 0.83, t * (d / 2 + 1e-3)], [0, 0, t]);
    }
  });
}
function barrel(M, x, y, z, { r = 0.29, h = 0.88, seed = 1, tip = 0, broken = false } = {}) {
  const R2 = rng(seed), n = 19, top = Array.from({ length: n }, () => R2.r(-0.012, 7e-3)), radius = (t) => r * (0.85 + 0.15 * Math.sin(Math.PI * t)), lift = tip ? r * Math.abs(Math.sin(tip)) : 0;
  M.xf(TRS(x, y + lift, z, 0, 0, tip), () => {
    for (let i = 0; i < n; i++) {
      if (broken && [2, 3, 4, 5].includes(i)) continue;
      const a0 = (i + 0.035) / n * TAU, a1 = (i + 0.965) / n * TAU, H2 = h + top[i], F = (u, t) => {
        const a = a1 - (a1 - a0) * u, rr = radius(t) + 15e-4 * Math.sin(t * 12 + i);
        return [rr * Math.cos(a), t * H2, rr * Math.sin(a)];
      };
      timber(M, R2.r(0.32, 0.46));
      skin(M, F, 1, 5, (u, t) => [t * h, u * TAU * r / n]);
      for (const k of [0, 1]) {
        const a = F(k, 0), b = F(k, 1), c = b.map((v, j) => j === 1 ? v : v * 0.94), d = a.map((v, j) => j === 1 ? v : v * 0.94);
        face(M, k ? [a, d, c, b] : [a, b, c, d]);
      }
      const A = F(0, 1), B = F(1, 1);
      face(M, [A, B, [B[0] * 0.94, B[1], B[2] * 0.94], [A[0] * 0.94, A[1], A[2] * 0.94]]);
      if (broken) {
        M.mat({ a: "timber", grime: 0.8, tint: [0.15, 0.12, 0.09] });
        skin(M, (u, t) => {
          const p = F(1 - u, t);
          return [p[0] * 0.94, p[1], p[2] * 0.94];
        }, 1, 3, (u, t) => [t * h, u * 0.09]);
      }
    }
    for (const yy of broken ? [0.025] : [0.025, h - 0.018]) {
      timber(M, 0.36, "plank");
      for (let j = -2; j <= 2; j++) {
        const z0 = j * r * 0.31, d = r * 0.3, ww = Math.sqrt(Math.max(1e-3, (r * 0.84) ** 2 - (Math.abs(z0) + d / 2) ** 2)) * 2;
        M.xf(TRS(0, yy, z0, 0, Math.PI / 2), () => board(M, ww, d, 0.016, R2));
      }
    }
    metal(M, 0.27);
    for (const [i, t] of [0.1, 0.3, 0.72, 0.91].entries()) {
      const rr = radius(t) + 5e-3;
      if (i === 2) M.xf(TRS(2e-3, h * t, 0, 0, 0, 0.05), () => ring(M, rr + 3e-3, 0, 0.034, 4e-3, n));
      else ring(M, rr, h * t, 0.034, 4e-3, n);
    }
  });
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
var rng2 = (s) => {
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
var hash3 = (x, y = 0, z = 0) => {
  let h = Math.imul(Math.floor(x) ^ 2654435769, 374761393) ^ Math.imul(Math.floor(y) + 77, 668265263) ^ Math.imul(Math.floor(z) - 31, 2147483629);
  h = Math.imul(h ^ h >>> 13, 1274126177);
  return ((h ^ h >>> 16) >>> 0) / 4294967296;
};
var vnoise2 = (x, y, z = 0) => {
  const X2 = Math.floor(x), Y = Math.floor(y), Z = Math.floor(z), f = x - X2, g = y - Y, h = z - Z, u = f * f * (3 - 2 * f), v = g * g * (3 - 2 * g), w = h * h * (3 - 2 * h), l = (a, b, t) => a + (b - a) * t;
  const p = (k) => l(l(hash3(X2, Y, Z + k), hash3(X2 + 1, Y, Z + k), u), l(hash3(X2, Y + 1, Z + k), hash3(X2 + 1, Y + 1, Z + k), u), v);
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
  v(x, y, z, nx, ny, nz2, u, w, ao = 1, o = null) {
    const T = this.T;
    if (T) {
      const X2 = T[0] * x + T[4] * y + T[8] * z + T[12], Y = T[1] * x + T[5] * y + T[9] * z + T[13], Z = T[2] * x + T[6] * y + T[10] * z + T[14], a = T[0] * nx + T[4] * ny + T[8] * nz2, b = T[1] * nx + T[5] * ny + T[9] * nz2, c = T[2] * nx + T[6] * ny + T[10] * nz2;
      x = X2;
      y = Y;
      z = Z;
      nx = a;
      ny = b;
      nz2 = c;
    }
    const l = Math.hypot(nx, ny, nz2) || 1, m = this.m;
    this.pos.push(x, y, z);
    this.nor.push(s82(nx / l), s82(ny / l), s82(nz2 / l), 0);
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
  patch(O3, Uv, Vv, nu = 1, nv = 1, f = null, uvo = null) {
    const lu = Math.hypot(...Uv), lv = Math.hypot(...Vv);
    if (lu < 1e-4 || lv < 1e-4) return;
    const n = [Uv[1] * Vv[2] - Uv[2] * Vv[1], Uv[2] * Vv[0] - Uv[0] * Vv[2], Uv[0] * Vv[1] - Uv[1] * Vv[0]], l = Math.hypot(...n);
    n.forEach((_, i) => n[i] /= l);
    const base = this.nv, fu = uvo || worldUV2(n);
    for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) {
      const s = i / nu, t = j / nv;
      let p = [O3[0] + Uv[0] * s + Vv[0] * t, O3[1] + Uv[1] * s + Vv[1] * t, O3[2] + Uv[2] * s + Vv[2] * t];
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
  grid(O3, Uv, Vv, S3, T, f = null, tilt = null, uvo = null) {
    const lu = Math.hypot(...Uv), lv = Math.hypot(...Vv);
    if (lu < 1e-4 || lv < 1e-4) return;
    const n = cross3(Uv, Vv), l = Math.hypot(...n);
    n.forEach((_, i) => n[i] /= l);
    const eu = Uv.map((v) => v / lu), ev = Vv.map((v) => v / lv), base = this.nv, fu = uvo || worldUV2(n), w = S3.length;
    for (let j = 0; j < T.length; j++) for (let i = 0; i < w; i++) {
      const s = S3[i], t = T[j];
      let p = [0, 1, 2].map((k) => O3[k] + Uv[k] * s + Vv[k] * t), N = n;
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
  box(a, b, { bev = 0.012, skip = "", ao = null, seg: seg2 = 0, uvo = null } = {}) {
    const d = [b[0] - a[0], b[1] - a[1], b[2] - a[2]];
    bev = Math.min(bev, d[0] * 0.45, d[1] * 0.45, d[2] * 0.45);
    if (bev < 45e-4) bev = 0;
    const [x0, y0, z0] = a, [x1, y1, z1] = b, e = bev, N = (l) => seg2 ? Math.max(1, Math.ceil(l / seg2)) : 1, S3 = new Set(skip.split(" "));
    const face4 = (k, O3, Uv, Vv) => {
      if (!S3.has(k)) this.patch(O3, Uv, Vv, N(Math.hypot(...Uv)), N(Math.hypot(...Vv)), ao ? (s, t, p) => ({ ao: ao(p, k) }) : null, uvo);
    };
    face4("x+", [x1, y0 + e, z1 - e], [0, 0, -(d[2] - 2 * e)], [0, d[1] - 2 * e, 0]);
    face4("x-", [x0, y0 + e, z0 + e], [0, 0, d[2] - 2 * e], [0, d[1] - 2 * e, 0]);
    face4("z+", [x0 + e, y0 + e, z1], [d[0] - 2 * e, 0, 0], [0, d[1] - 2 * e, 0]);
    face4("z-", [x1 - e, y0 + e, z0], [-(d[0] - 2 * e), 0, 0], [0, d[1] - 2 * e, 0]);
    face4("y+", [x0 + e, y1, z1 - e], [d[0] - 2 * e, 0, 0], [0, 0, -(d[2] - 2 * e)]);
    face4("y-", [x0 + e, y0, z0 + e], [d[0] - 2 * e, 0, 0], [0, 0, d[2] - 2 * e]);
    if (e <= 0) return;
    const has = (p, q) => !S3.has(p) && !S3.has(q);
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
      if (!has(sx ? "x+" : "x-", sy ? "y+" : "y-") || S3.has(sz ? "z+" : "z-")) continue;
      const X2 = sx ? x1 : x0, Y = sy ? y1 : y0, Z = sz ? z1 : z0, ix = sx ? -e : e, iy = sy ? -e : e, iz = sz ? -e : e, n = [sx ? 1 : -1, sy ? 1 : -1, sz ? 1 : -1], c = [[X2, Y + iy, Z + iz], [X2 + ix, Y, Z + iz], [X2 + ix, Y + iy, Z]].map((p) => this.v(...p, ...n, p[0] + p[2], p[1], 1));
      sx ^ sy ^ sz ? this.tri(c[0], c[1], c[2]) : this.tri(c[0], c[2], c[1]);
    }
  }
  // 沿折线的管子;r 可为函数(s 0..1);uv:u 沿长度,v 绕一圈(米)
  tube(P2, r, k = 8, { cap: cap2 = true, ao = 1 } = {}) {
    const n = P2.length, R2 = typeof r === "function" ? r : () => r, base = this.nv;
    let L = 0, up = null;
    for (let i = 0; i < n; i++) {
      const a = P2[Math.max(0, i - 1)], b = P2[Math.min(n - 1, i + 1)];
      let t = [b[0] - a[0], b[1] - a[1], b[2] - a[2]];
      const l = Math.hypot(...t) || 1;
      t = t.map((v) => v / l);
      if (!up) up = Math.abs(t[1]) < 0.9 ? [0, 1, 0] : [1, 0, 0];
      let s = cross3(t, up);
      const sl = Math.hypot(...s) || 1;
      s = s.map((v) => v / sl);
      const w = cross3(s, t);
      up = w;
      if (i) L += Math.hypot(P2[i][0] - P2[i - 1][0], P2[i][1] - P2[i - 1][1], P2[i][2] - P2[i - 1][2]);
      const q = R2(i / (n - 1));
      for (let j = 0; j <= k; j++) {
        const A = j / k * 6.28318, c = Math.cos(A), d = Math.sin(A), nn = [s[0] * c + w[0] * d, s[1] * c + w[1] * d, s[2] * c + w[2] * d];
        this.v(P2[i][0] + nn[0] * q, P2[i][1] + nn[1] * q, P2[i][2] + nn[2] * q, ...nn, L, j / k * 6.28318 * q, ao);
      }
    }
    for (let i = 0; i < n - 1; i++) for (let j = 0; j < k; j++) {
      const a = base + i * (k + 1) + j;
      this.quad(a, a + k + 1, a + k + 2, a + 1);
    }
    if (cap2) for (const e of [0, 1]) {
      const i = e ? n - 1 : 0, o = P2[i], p = P2[e ? n - 2 : 1], t = [o[0] - p[0], o[1] - p[1], o[2] - p[2]], c = this.v(...o, ...t, 0, 0, ao), ring4 = [];
      for (let j = 0; j < k; j++) {
        const q = (base + i * (k + 1) + j) * 3;
        ring4.push(this.raw(q, t, j / k));
      }
      for (let j = 0; j < k; j++) e ? this.tri(c, ring4[(j + 1) % k], ring4[j]) : this.tri(c, ring4[j], ring4[(j + 1) % k]);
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
  lathe(C2, k = 16, { x = 0, y = 0, z = 0, hard = false, ph = 0 } = {}) {
    for (let i = 0; i < C2.length - 1; i++) {
      const [r0, y0] = C2[i], [r1, y1] = C2[i + 1], dy = y1 - y0, dr = r1 - r0, l = Math.hypot(dy, dr) || 1, b = this.nv;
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
var cross3 = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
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
  const R2 = [a * e + b * d * f, c * f, -b * e + a * d * f, -a * f + b * d * e, c * e, b * f + a * d * e, b * c, -d, a * c];
  return [R2[0] * sx, R2[1] * sx, R2[2] * sx, 0, R2[3] * sy, R2[4] * sy, R2[5] * sy, 0, R2[6] * sz, R2[7] * sz, R2[8] * sz, 0, x, y, z, 1];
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
function prism(M, poly, x0, x1, { seg: seg2 = 0.14, f = skin2(), bev = 0.012, caps = true, taper = null } = {}) {
  const n = poly.length;
  let A = 0;
  for (let i = 0; i < n; i++) {
    const p = poly[i], q = poly[(i + 1) % n];
    A += p[0] * q[1] - q[0] * p[1];
  }
  const P2 = A > 0 ? poly : [...poly].reverse();
  const cz = P2.reduce((s, p) => s + p[0], 0) / n, cy = P2.reduce((s, p) => s + p[1], 0) / n, X2 = (x, p) => taper ? x * taper(p[1]) : x, inn = (p) => {
    const dz = cz - p[0], dy = cy - p[1], l = Math.hypot(dz, dy) || 1;
    return [p[0] + dz / l * bev * 1.3, p[1] + dy / l * bev * 1.3];
  };
  for (let i = 0; i < n; i++) {
    const p = P2[i], q = P2[(i + 1) % n], L = Math.hypot(q[0] - p[0], q[1] - p[1]), nu = Math.max(1, Math.ceil((x1 - x0) / seg2)), nv = Math.max(1, Math.ceil(L / seg2));
    const N = [0, -(q[0] - p[0]) / L * -1, 0];
    const nz2 = (q[1] - p[1]) / L, ny = -(q[0] - p[0]) / L, b = M.nv;
    for (let j = 0; j <= nv; j++) for (let k = 0; k <= nu; k++) {
      const t = j / nv, z = p[0] + (q[0] - p[0]) * t, y = p[1] + (q[1] - p[1]) * t, xa = X2(x0, [z, y]) + bev, xb = X2(x1, [z, y]) - bev, x = xa + (xb - xa) * k / nu;
      const e = f([x, y, z]);
      M.v(x, y, z, 0, ny, nz2, Math.abs(ny) > 0.7 ? x : x, Math.abs(ny) > 0.7 ? -z : y, e.ao ?? 1, e);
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
        return M.v(...c, nx, ny, nz2, c[0] + c[2], c[1], 1, { ...e, blend: e.blend * 0.7, tint: e.tint.map((t) => t * 1.12) });
      });
      s ? M.quad(v[1], v[0], v[3], v[2]) : M.quad(v[0], v[1], v[2], v[3]);
    }
  }
  if (!caps) return;
  const Q = bev ? P2.map(inn) : P2;
  for (const s of [0, 1]) cap(M, Q, s ? x1 : x0, s ? 1 : -1, { seg: seg2, f, X: X2 });
}
function cap(M, Q, x, s, { seg: seg2 = 0.14, f = skin2(), X: X2 = (x2) => x2, hole = null } = {}) {
  const n = Q.length, ys = [...new Set(Q.map((p) => +p[1].toFixed(5)))].sort((a, b) => a - b).filter((y, i, A) => i === 0 || i === A.length - 1 || y - A[0] > 2e-3 && A[A.length - 1] - y > 2e-3 && y - A[i - 1] > 1e-3), Y = [];
  for (let i = 0; i < ys.length - 1; i++) {
    const m = Math.max(1, Math.ceil((ys[i + 1] - ys[i]) / seg2));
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
    const a = span(y0, 1), b = span(y1, -1), k = Math.max(1, Math.ceil(Math.max(a[1] - a[0], b[1] - b[0]) / seg2)), base = M.nv;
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
  const b = [n[1] * a[2] - n[2] * a[1], n[2] * a[0] - n[0] * a[2], n[0] * a[1] - n[1] * a[0]], e = f ? f(p) : {}, o = { ...e, blend: (e.blend || 0) * 0.55 }, K2 = 6, base = M.nv;
  for (const [R2, h, w] of [[1, 0, 0.25], [0.72, 0.55, 0.8]]) for (let i = 0; i < K2; i++) {
    const t = i / K2 * 6.28318, c2 = Math.cos(t), s = Math.sin(t), d = [0, 1, 2].map((k) => a[k] * c2 + b[k] * s);
    M.v(...[0, 1, 2].map((k) => p[k] + d[k] * r * R2 + n[k] * r * h), ...[0, 1, 2].map((k) => d[k] * (1 - w * 0.6) + n[k] * w), t * 0.02, h * 0.02, R2 > 0.9 ? 0.6 : 1, o);
  }
  const c = M.v(...[0, 1, 2].map((k) => p[k] + n[k] * r * 0.78), ...n, 0, 0, 1, o);
  for (let i = 0; i < K2; i++) {
    const j = (i + 1) % K2;
    M.quad(base + i, base + j, base + K2 + j, base + K2 + i);
    M.tri(base + K2 + i, base + K2 + j, c);
  }
}
function rivets(M, a, b, n, step2 = 0.11, r = 0.014, f = null) {
  const L = Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]), k = Math.max(1, Math.round(L / step2));
  for (let i = 0; i <= k; i++) {
    const t = i / k;
    rivet(M, [0, 1, 2].map((j) => a[j] + (b[j] - a[j]) * t), n, r, f);
  }
}
function wheelX(M, C2, k = 20, { x = 0, y = 0, z = 0, f = null } = {}) {
  const T = M.T, R2 = [0, -1, 0, 0, 1, 0, 0, 0, 0, 0, 1, 0, x, y, z, 1];
  M.xf(R2, () => M.lathe(C2, k));
  M.T = T;
}
function wind(g) {
  const P2 = g.attributes.position.array, N = g.attributes.normal.array, I = g.index.array;
  for (let i = 0; i < I.length; i += 3) {
    const a = I[i] * 3, b = I[i + 1] * 3, c = I[i + 2] * 3, x = P2[b] - P2[a], y = P2[b + 1] - P2[a + 1], z = P2[b + 2] - P2[a + 2], u = P2[c] - P2[a], v = P2[c + 1] - P2[a + 1], w = P2[c + 2] - P2[a + 2], A = I[i] * 4, B = I[i + 1] * 4, C2 = I[i + 2] * 4;
    if ((y * w - z * v) * (N[A] + N[B] + N[C2]) + (z * u - x * w) * (N[A + 1] + N[B + 1] + N[C2 + 1]) + (x * v - y * u) * (N[A + 2] + N[B + 2] + N[C2 + 2]) < 0) {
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
  const nu = 30, nv = 16, P2 = (u, t) => {
    const g = Math.pow(t, 2.6), hw = w * 0.5 * (1 - 0.55 * g), a = (u - 0.5) * 2, f = Math.sin(u * 21 + s * 3 + t * 1.3) * 0.5 + Math.sin(u * 34 + s + t * 2.1) * 0.25, x = X + 0.045 + (0.075 * (1 - a * a) + 0.03 * f * (1 - g * 0.75)) * (1 - 0.35 * g) + 0.02 * (1 - t);
    return [x, yt - h * (1 - t) - 0.05 * Math.abs(a) ** 3 * g - (t < 0.02 ? 0.018 * Math.sin(u * 9 + s) : 0), z - a * hw + 0.02 * Math.sin(t * 3 + s)];
  };
  M.mat({ a: "burlap", grime: 0.5, dust: 0.25, tint });
  const b = M.nv;
  for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) {
    const u = i / nu, t = j / nv, p = P2(u, t), q = P2(u + 4e-3, t), r = P2(u, t + 4e-3), A = [q[0] - p[0], q[1] - p[1], q[2] - p[2]], B = [r[0] - p[0], r[1] - p[1], r[2] - p[2]];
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
function crate(M, x, y, z, l, h, d, rot3, open2) {
  M.xf(TRS2(x, y, z, rot3), () => {
    M.mat({ a: "timber", grime: 0.55, dust: 0.2, tint: [0.44, 0.42, 0.33] });
    const n = 2;
    for (let i = 0; i < n; i++) {
      const y0 = i * h / n + 2e-3, y1 = (i + 1) * h / n - 4e-3;
      for (const s of [0, 1]) M.box([s ? d - 0.016 : 0, y0, 0.016], [s ? d : 0.016, y1, l - 0.016], { bev: 5e-3 });
      for (const s of [0, 1]) M.box([0, y0, s ? l - 0.016 : 0], [d, y1, s ? l : 0.016], { bev: 5e-3 });
    }
    if (!open2) M.box([-8e-3, h, -8e-3], [d + 8e-3, h + 0.016, l + 8e-3], { bev: 5e-3 });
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
      const C2 = [], r = 0.2 + 0.012 * k, o = k * 0.7;
      for (let i = 0; i <= 22; i++) {
        const t = i / 22 * 6.2832;
        C2.push([X + 0.05 + 0.012 * k + 8e-3 * Math.sin(t * 3 + o), 1.57 + Math.cos(t) * r * 1.15 - (r - 0.2), 28.45 + Math.sin(t) * r * 0.62]);
      }
      M.tube(C2, 0.0105, 5, { cap: false });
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
async function makeWall({ add, geo: geo9, mat: mat2, scene, tex }) {
  const t = await tex("wall.webp");
  t.anisotropy = 8;
  const dm = new MeshStandardNodeMaterial({ map: t, alphaTest: 0.45, roughness: 0.94 }), G3 = [];
  for (const w of [0, 1]) {
    const P2 = [], U = [], N = [], I = [];
    for (const [[x, y, a, b], [z, h, W], k] of D) if (k === w) {
      const H2 = W * b / a, n = P2.length / 3;
      for (const [i, j] of [[0, 0], [1, 0], [1, 1], [0, 1]]) {
        P2.push(X + 3e-3, h - j * H2, z - i * W);
        U.push((x + i * a) / 1024, 1 - (y + j * b) / 512);
        N.push(1, 0, 0);
      }
      I.push(n, n + 3, n + 2, n, n + 2, n + 1);
    }
    const g = new BufferGeometry();
    g.setAttribute("position", new Float32BufferAttribute(P2, 3));
    g.setAttribute("normal", new Float32BufferAttribute(N, 3));
    g.setAttribute("uv", new Float32BufferAttribute(U, 2));
    g.setIndex(I);
    const d = new Mesh(g, dm);
    d.receiveShadow = true;
    const q = new Group();
    q.add(d);
    q.add(add(geo9(meshes(w)), mat2, q));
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
function face2(M, P2, back = false, uv = null) {
  const n = unit(cross2(sub2(P2[1], P2[0]), sub2(P2[2], P2[0])));
  const emit = (rev) => {
    const ids = P2.map((p, i) => M.v(...p, ...n.map((v) => rev ? -v : v), ...uv?.[i] || [p[0], p[1] + p[2]]));
    if (P2.length === 3) M.tri(ids[0], ids[rev ? 2 : 1], ids[rev ? 1 : 2]);
    else if (rev) M.quad(ids[3], ids[2], ids[1], ids[0]);
    else M.quad(...ids);
  };
  emit(false);
  if (back) emit(true);
}
function surface(M, P2, nu, nv, back = false) {
  for (let i = 0; i < nu; i++) for (let j = 0; j < nv; j++) {
    const a = i / nu, b = (i + 1) / nu, c = j / nv, d = (j + 1) / nv;
    face2(M, [P2(a, c), P2(b, c), P2(b, d), P2(a, d)], back);
  }
}
var wood = (M, c = 0.36, wet = 0) => M.mat({ a: "timber", b: "plank", blend: 0.24, grime: 0.48, wet, tint: [c, c * 0.88, c * 0.71] });
function board2(M, a, b, width, thick, r) {
  const d = sub2(b, a), len = Math.hypot(...d), yaw = Math.atan2(-d[2], d[0]), roll = Math.atan2(d[1], Math.hypot(d[0], d[2]));
  M.xf(TRS(...a, yaw, 0, roll), () => {
    const w = width / 2, t = thick / 2, nick = r.r(0.012, 0.045), warp2 = r.r(-0.012, 0.012);
    const outline = [[0, -w + nick], [len - r.r(0, 0.025), -w], [len, w * 0.45], [len - nick, w], [nick, w], [0, w * 0.3]];
    const top = outline.map(([x, z]) => [x, t + warp2 * Math.sin(x / len * PI), z]);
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
function cord(M, P2, r = 0.018, k = 4) {
  M.tube(P2, r, k, { cap: false });
}
function ring2(M, x, y, z, R2, t = 0.018, n = 18) {
  const P2 = [];
  for (let i = 0; i <= n; i++) {
    const a = i / n * TAU2;
    P2.push([x + R2 * Math.cos(a), y, z + R2 * Math.sin(a)]);
  }
  cord(M, P2, t, 4);
}
function coil(M, x, y, z, R2 = 0.23) {
  M.mat({ a: "rope", grime: 0.56, tint: [0.4, 0.34, 0.23] });
  const P2 = [];
  for (let i = 0; i <= 32; i++) {
    const a = i / 32 * TAU2 * 3, rr = R2 * (0.43 + 0.57 * i / 32);
    P2.push([x + Math.cos(a) * rr, y + 0.012 * Math.sin(a * 2), z + Math.sin(a) * rr * 0.76]);
  }
  cord(M, P2, 0.017, 4);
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
function planeTree(M, x, z, y, r, k = 1, o = {}) {
  if (typeof k === "object") {
    o = k;
    k = o.k ?? 1;
  }
  const low = o.lod === 1, guard = o.guard ?? r.guard ?? false;
  const clamp2 = (v) => Math.max(0, Math.min(1, v));
  const bez = (a, b, c, d, t) => a.map((v, i) => v * (1 - t) ** 3 + 3 * b[i] * t * (1 - t) ** 2 + 3 * c[i] * t * t * (1 - t) + d[i] * t ** 3);
  const curve = (a, dir, end, bow = 0.4, droop = 0) => {
    const L = Math.hypot(...sub2(end, a)), b = a.map((v, i) => v + dir[i] * L * 0.32), c = mix2(a, end, 0.72);
    c[1] += bow + droop;
    return { at: (t) => bez(a, b, c, end, t), dir: (t) => unit(sub2(bez(a, b, c, end, Math.min(1, t + 5e-3)), bez(a, b, c, end, Math.max(0, t - 5e-3)))) };
  };
  const bark = (C2, R0, R1, steps, sides, bulge = 0) => {
    M.mat({ a: "plaster", b: "timber", grime: 0.23 });
    const base = M.nv;
    let up = null, along = 0, last;
    for (let i = 0; i <= steps; i++) {
      const t = i / steps, p = C2.at(t), d = C2.dir(t);
      if (last) along += Math.hypot(...sub2(p, last));
      last = p;
      if (!up) up = Math.abs(d[1]) > 0.9 ? [1, 0, 0] : [0, 1, 0];
      const u = unit(cross2(d, up)), v = cross2(u, d);
      up = v;
      const R2 = R1 + (R0 - R1) * (1 - t) ** 1.65 + bulge * Math.sin(PI * t) ** 2;
      for (let j = 0; j <= sides; j++) {
        const angle = j % sides / sides * TAU2, n = u.map((q2, h) => q2 * Math.cos(angle) + v[h] * Math.sin(angle));
        const w = 1 + 0.045 * Math.sin(angle * 3 + p[1] * 4) + 0.025 * Math.sin(angle * 5 - p[1] * 9), q = p.map((v2, h) => v2 + n[h] * R2 * w);
        const noise = fbm(q[0] * 8 + 19, q[1] * 8 + 7, q[2] * 8 - 3, 3), blend = clamp2((noise - 0.39) * 4.5);
        const pale = 0.46 + 0.045 * fbm(q[0] * 23, q[1] * 23, q[2] * 23, 2);
        M.v(...q, ...n, along, j / sides * TAU2 * R2, 1, { blend, grime: 0.17 + 0.17 * blend, tint: [pale - 0.17 * blend, pale - 0.19 * blend, pale * 0.82 - 0.17 * blend] });
      }
    }
    for (let i = 0; i < steps; i++) for (let j = 0; j < sides; j++) {
      const a = base + i * (sides + 1) + j;
      M.quad(a, a + sides + 1, a + sides + 2, a + 1);
    }
  };
  M.xf(TRS(x, y, z, 0, 0, 0, k), () => {
    const phase = r() * TAU2, H2 = r.r(8.35, 8.85), B = r.r(2.65, 2.94), rad = r.r(0.205, 0.24), lean = r.r(-0.13, 0.13);
    const trunk = { at: (t) => [lean * t + 0.028 * Math.sin(t * 7), t * B, 0.035 * Math.sin(t * 4)], dir: (t) => unit([lean + 0.196 * Math.cos(t * 7), B, 0.14 * Math.cos(t * 4)]) };
    bark(trunk, rad * 1.45, rad, low ? 8 : 24, low ? 7 : 14, 0.025);
    for (let j = 0; j < 5; j++) {
      const a = phase + j * TAU2 / 5, start = [0.52 * Math.cos(a), 0.015, 0.52 * Math.sin(a)], end = trunk.at(0.15);
      bark(curve(start, unit(sub2(end, start)), end, 0.03), 0.018, 0.105, low ? 2 : 3, low ? 3 : 4);
    }
    const twigs = [];
    for (let arm = 0; arm < 4; arm++) {
      const A = phase + arm * TAU2 / 4 + r.r(-0.12, 0.12), c = Math.cos(A), s = Math.sin(A);
      const head = [lean + c * 0.34, B + r.r(-0.03, 0.16), s * 0.34];
      const headCurve = curve([head[0] - 0.03 * c, head[1] - 0.2, head[2] - 0.03 * s], [c * 0.25, 0.95, s * 0.25], [head[0] + 0.05 * c, head[1] + 0.18, head[2] + 0.05 * s], 0.04);
      bark(headCurve, 0.12, 0.1, low ? 3 : 6, low ? 4 : 7, 0.12);
      const start = trunk.at(0.87), end = [c * 1.55, H2 - 3.15 + r.r(-0.12, 0.12), s * 1.55];
      const main = curve(start, unit([c * 0.85, 0.52, s * 0.85]), end, 0.7);
      bark(main, rad * 0.75, 0.045, low ? 5 : 7, low ? 4 : 6, 0.025);
      for (let j = 0; j < 5; j++) {
        const t = 0.3 + j * 0.135, origin = main.at(t), dir = main.dir(t), a = A + (j - 2) * 0.37 + r.r(-0.13, 0.13);
        const reach = [2.72, 2.55, 0.35, 2.45, 2.78][j] + r.r(-0.18, 0.18);
        const tip = [Math.cos(a) * reach, H2 - [2.4, 1.25, 0.15, 1, 2.2][j] + r.r(-0.16, 0.13), Math.sin(a) * reach];
        const local = 0.045 + (rad * 0.75 - 0.045) * (1 - t) ** 1.65 + 0.025 * Math.sin(PI * t) ** 2;
        const secondary = curve(origin.map((v, h) => v - dir[h] * local * 0.35), dir, tip, 0.85);
        const showSecondary = !low || j % 2 === 0;
        if (showSecondary) bark(secondary, local * 0.75, 6e-3, low ? 5 : 6, low ? 3 : 4, 3e-3);
        const richness = j === 0 ? 0.12 : j === 4 ? 0.65 : r.r(0.8, 1.25);
        for (let n = 0; n < 6; n++) {
          const u = 0.25 + n * 0.13, attach = secondary.at(u), parentDir = secondary.dir(u), angle = a + (n % 2 ? 1 : -1) * r.r(0.5, 1.1);
          const length2 = r.r(0.55, 1.05), dy = j === 2 ? r.r(-0.1, 0.1) : r.r(-0.18, 0.3);
          const end2 = [attach[0] + Math.cos(angle) * length2 * 0.95, attach[1] + dy, attach[2] + Math.sin(angle) * length2 * 0.95];
          const twig = curve(attach, parentDir, end2, 0.12, 0.08), R2 = (6e-3 + (local * 0.75 - 6e-3) * (1 - u) ** 1.65 + 3e-3 * Math.sin(PI * u) ** 2) * 0.75;
          const show = showSecondary && (!low || n === 1 || n === 4);
          if (show) {
            M.mat({ a: "timber", grime: 0.28, tint: [0.32, 0.28, 0.2] });
            const P2 = Array.from({ length: 4 }, (_, i) => twig.at(i / 3));
            M.tube(P2, (t2) => R2 * (1 - t2) + 15e-4 * t2, 3, { cap: false });
          }
          const weight = richness * r.r(0.55, 1.4);
          twigs.push({ C: twig, weight });
        }
      }
    }
    const count = low ? 350 : 760, total = twigs.reduce((s, t) => s + t.weight, 0);
    let acc = 0, index = 0;
    for (const twig of twigs) {
      acc += count * twig.weight / total;
      const end = Math.round(acc);
      for (; index < end; index++) {
        const t = r.r(0.48, 1), p = twig.C.at(t), size = r.r(0.165, 0.2) * (low ? 1.38 : 1), color = r();
        const tint = color < 0.43 ? [0.57, 0.395, 0.14] : color < 0.75 ? [0.385, 0.255, 0.12] : color < 0.94 ? [0.32, 0.35, 0.16] : [0.68, 0.59, 0.29];
        M.mat({ a: "plaster", grime: 0.09, tint });
        M.xf(TRS(p[0] + r.r(-0.035, 0.035), p[1] - 0.018, p[2] + r.r(-0.035, 0.035), r() * TAU2, r.r(-0.85, 0.85), r.r(-0.7, 0.7)), () => {
          const lobes = [
            [[-0.25, -0.24, 0.045], [0, -1, 0], [0.25, -0.24, 0.045]],
            [[0.12, -0.2, 0.025], [-0.53, -0.34, 0.085], [-0.3, -0.82, 0.015]],
            [[-0.12, -0.2, 0.03], [0.53, -0.34, 0.085], [0.3, -0.82, 0.015]],
            [[0, 0, 0], [-0.28, -0.42, 0.055], [0.28, -0.42, 0.055]]
          ];
          for (const P2 of lobes.slice(0, low ? 3 : 4)) face2(M, P2.map((v) => v.map((q) => q * size)), true, P2.map((v) => [v[0] * 5e-3, v[1] * 5e-3]));
        });
      }
    }
    if (guard) {
      M.mat({ a: "rust", b: "paint", blend: 0.55, grime: 0.5, tint: [0.19, 0.2, 0.18] });
      for (const h of [0.18, 0.85]) ring2(M, 0, h, 0, 0.43, 0.014, low ? 8 : 16);
      for (let i = 0; i < 8; i++) {
        const a = i * TAU2 / 8;
        cord(M, [[0.43 * Math.cos(a), 0.06, 0.43 * Math.sin(a)], [0.43 * Math.cos(a), 0.9, 0.43 * Math.sin(a)]], 0.012, low ? 3 : 4);
      }
    }
  });
}
function hull(M, L, W, deep, r, big = false) {
  const sheer = (s) => 0.46 + (big ? 0.23 : 0.18) * Math.pow(Math.abs(s * 2 - 1), 3);
  const breadth = (s) => W * (1 - 0.48 * Math.pow(Math.abs(2 * s - 1), 3));
  const point = (s, t, side) => [(s - 0.5) * L, -deep + (sheer(s) + deep) * t, side * breadth(s) * (0.63 + 0.37 * Math.pow(t, 0.68))];
  const n = big ? 16 : 10;
  for (const side of [-1, 1]) {
    for (let j = 0; j < 5; j++) {
      const t0 = j / 5 + 7e-3, t1 = (j + 1) / 5 - 8e-3;
      M.mat({ a: "timber", b: "plank", blend: 0.32, wet: j < 2 ? 0.85 : 0.13, grime: j < 2 ? 0.75 : 0.48, tint: j < 2 ? [0.19, 0.18, 0.145] : [0.34 + j * 0.014, 0.29 + j * 0.012, 0.22 + j * 9e-3] });
      const P2 = (s, t) => {
        const q = point(s, t0 + (t1 - t0) * t, side);
        q[2] += side * (8e-3 * Math.sin(s * 19 + j * 1.8) + j * 4e-3);
        q[1] += 8e-3 * Math.sin(s * 26 + j);
        return q;
      };
      surface(M, (s, t) => side > 0 ? P2(1 - s, t) : P2(s, t), n, 1, true);
      M.mat({ a: "timber", grime: 0.57, wet: j < 2 ? 0.8 : 0.18, tint: [0.29, 0.25, 0.19] });
      surface(M, (s, t) => {
        const p = P2(s, 1);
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
    board2(M, [X2, h + 0.04, -w - 0.05], [X2 + 0.012, h + 0.04, w + 0.05], big ? 0.17 : 0.11, 0.07, r);
  }
  return { point, breadth, sheer };
}
function basket(M, x, y, z, r, scale = 1) {
  M.xf(TRS(x, y, z, r.r(-0.15, 0.15), r.r(-0.035, 0.035), 0, scale), () => {
    M.mat({ a: "burlap", b: "rope", blend: 0.3, grime: 0.55, tint: [0.46, 0.36, 0.2] });
    M.lathe([[0.17, 0], [0.23, 0.07], [0.29, 0.34], [0.27, 0.4], [0.246, 0.39], [0.259, 0.34], [0.19, 0.07]], 10);
    M.mat({ a: "rope", grime: 0.4, tint: [0.42, 0.31, 0.17] });
    for (const yy of [0.12, 0.4]) {
      const P2 = [];
      for (let i = 0; i <= 8; i++) {
        const a = i / 8 * TAU2;
        P2.push([Math.cos(a) * (yy === 0.12 ? 0.245 : 0.278), yy, Math.sin(a) * (yy === 0.12 ? 0.245 : 0.278)]);
      }
      cord(M, P2, 9e-3, 3);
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
      board2(M, [-xx + r.r(0, 0.06), -0.02 + r.r(-8e-3, 0.01), zz], [xx - r.r(0, 0.08), -0.01 + r.r(-8e-3, 0.01), zz + r.r(-0.014, 0.014)], 0.167, 0.037, r);
    }
    for (const s of [-0.29, 0, 0.29]) {
      wood(M, 0.4);
      const xx = s * L, w = breadth(s + 0.5) * 0.92;
      board2(M, [xx, 0.32, -w], [xx + r.r(-0.02, 0.02), 0.335, w], 0.21, 0.055, r);
    }
    for (let j = 0; j < 3; j++) {
      wood(M, 0.36);
      board2(M, [-L * 0.47, 0.49, (j - 1) * 0.22], [-L * 0.32 + r.r(-0.06, 0.04), 0.48, (j - 1) * 0.22], 0.205, 0.045, r);
    }
    wood(M, 0.3, 0.3);
    for (const s of [0.19, 0.42, 0.64, 0.82]) for (const side of [-1, 1]) cord(M, [[(s - 0.5) * L, 0, side * breadth(s) * 0.66], [(s - 0.5) * L, 0.21, side * breadth(s) * 0.84], [(s - 0.5) * L, 0.46, side * breadth(s) * 0.96]], 0.025, 4);
    for (const side of [-1, 1]) {
      wood(M, 0.36);
      const xx = -L * 0.49;
      board2(M, [xx, 0.52, side * 0.52], [xx - 0.18, 0.91, side * 0.66], 0.135, 0.065, r);
    }
    if (o.roof !== false) {
      const length2 = L * 0.43, start = -L * 0.21;
      const arch = (xx, t, panel) => {
        const a = t * PI, z2 = -0.88 * Math.cos(a), sag = 0.055 * Math.sin((xx - start) / length2 * PI);
        return [xx, 0.57 + 1.15 * Math.sin(a) - sag + 0.018 * Math.sin(t * 33 + panel), z2];
      };
      for (let panel = 0; panel < 3; panel++) {
        const a = start + panel * length2 / 3 - 0.045, b = start + (panel + 1) * length2 / 3 + 0.045;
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
        const xx = start + j * length2 / 2, P2 = [];
        for (let i = 0; i <= 10; i++) {
          const p = arch(xx, i / 10, 0);
          p[1] -= 0.035;
          P2.push(p);
        }
        cord(M, P2, 0.019, 4);
      }
      for (const t of [0.14, 0.35, 0.65, 0.86]) {
        const P2 = [];
        for (let i = 0; i < 4; i++) {
          const p = arch(start + length2 * i / 3, t, 0);
          p[1] -= 0.045;
          P2.push(p);
        }
        cord(M, P2, 0.012, 4);
      }
      M.mat({ a: "rope", grime: 0.46, tint: [0.43, 0.34, 0.2] });
      for (let i = 0; i < 12; i++) {
        const side = i % 2 === 0 ? 0 : 1, xx = start + length2 * r();
        const p = arch(xx, side, 0);
        cord(M, [p, [xx + r.r(-0.025, 0.025), p[1] - r.r(0.05, 0.14), p[2] + r.r(-0.025, 0.025)]], 35e-4, 3);
      }
    }
    wood(M, 0.4);
    cord(M, [[-L * 0.41, 0.45, 0.47], [-L * 0.41, 0.84, 0.47]], 0.028, 6);
    cord(M, [[-L * 0.29, 0.84, 0.22], [-L * 0.43, 0.84, 0.47], [-L * 0.67, 0.72, 0.83], [-L * 0.88, 0.39, 1.1]], (s) => 0.027 - 8e-3 * s, 6);
    board2(M, [-L * 0.75, 0.59, 0.94], [-L * 0.96, 0.25, 1.22], 0.21, 0.026, r);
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
  const r = rng(seed), P2 = [[-w / 2, -h / 2], [w / 2, -h / 2], [w / 2, h / 2 - h * r.r(0.035, 0.12)], [w / 2 - w * r.r(0.08, 0.22), h / 2], [-w / 2, h / 2]];
  extrude(M, P2, -d / 2, d / 2);
}
function extrude(M, P2, z0, z1) {
  const vertical = Math.max(...P2.map((p) => p[1])) - Math.min(...P2.map((p) => p[1])) > Math.max(...P2.map((p) => p[0])) - Math.min(...P2.map((p) => p[0]));
  const uv = (p) => vertical ? [p[1], p[0] + (p[2] || 0)] : [p[0], p[1] + (p[2] || 0)];
  for (const [z, sg] of [[z0, -1], [z1, 1]]) {
    const ids = P2.map((p) => M.v(p[0], p[1], z, 0, 0, sg, ...uv(p)));
    for (let i = 1; i < P2.length - 1; i++) sg > 0 ? M.tri(ids[0], ids[i], ids[i + 1]) : M.tri(ids[0], ids[i + 1], ids[i]);
  }
  for (let i = 0; i < P2.length; i++) {
    const a = P2[i], b = P2[(i + 1) % P2.length], n = [b[1] - a[1], a[0] - b[0], 0], ids = [[...a, z0], [...b, z0], [...b, z1], [...a, z1]].map((p) => M.v(...p, ...n, ...uv(p)));
    M.quad(...ids);
  }
}
function cloth(M, nu, nv, F, uv = (s, t) => [s, t], keep2 = null) {
  const P2 = (s, t) => F(Math.max(0, Math.min(1, s)), Math.max(0, Math.min(1, t)));
  for (const side of [1, -1]) {
    const base = M.nv;
    for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) {
      const s = i / nu, t = j / nv, p = P2(s, t), a = P2(s - 1e-3, t), b = P2(s + 1e-3, t), c = P2(s, t - 1e-3), d = P2(s, t + 1e-3), n = cross2(b.map((v, k) => v - a[k]), d.map((v, k) => v - c[k]));
      M.v(...p, ...n.map((v) => v * side), ...uv(s, t), 1);
    }
    for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) {
      if (keep2 && !keep2((i + 0.5) / nu, (j + 0.5) / nv)) continue;
      const a = base + j * (nu + 1) + i, b = a + 1, c = a + nu + 2, d = a + nu + 1;
      side > 0 ? M.quad(a, b, c, d) : M.quad(d, c, b, a);
    }
  }
}
function ring3(M, c, r, t, n = 16, bend = 0) {
  const P2 = [];
  for (let i = 0; i <= n; i++) {
    const a = i / n * TAU3, R2 = r * (1 + bend * Math.sin(3 * a));
    P2.push([c[0] + Math.cos(a) * R2, c[1] + Math.sin(a) * R2, c[2] + bend * 0.12 * Math.sin(2 * a)]);
  }
  M.tube(P2, t, 4, { cap: false });
}
function rickshaw(M, seed) {
  const r = rng(seed);
  mat(M, "char", [0.3, 0.26, 0.23]);
  for (const sx of [-1, 1]) {
    rod(M, [sx * 0.38, 0.45, -0.6], [sx * 0.39, 0.43, 0.55], 0.037, 5);
    const P2 = [[sx * 0.38, 0.44, 0.18], [sx * 0.43, 0.42, 0.72], [sx * 0.46, 0.33, 1.25], [sx * 0.49, 0.38, sx < 0 ? 1.65 : 1.05]];
    M.tube(P2, 0.029, 5, { cap: false });
  }
  mat(M, "rust", [0.24, 0.22, 0.19]);
  rod(M, [-0.65, 0.47, -0.25], [0.65, 0.47, -0.25], 0.035, 6);
  const wheel2 = (cx, cy, cz, bent) => {
    M.xf(TRS(cx, cy, cz, 0, bent ? 1.47 : 0, bent ? 0.18 : 0), () => {
      mat(M, "paint", [0.085, 0.075, 0.061]);
      ring3(M, [0, 0, 0], 0.475, 0.025, 24, bent ? 0.17 : 0);
      mat(M, "rust", [0.3, 0.26, 0.21]);
      ring3(M, [0, 0, 0], 0.44, 0.012, 24, bent ? 0.17 : 0);
      rod(M, [0, 0, -0.07], [0, 0, 0.07], 0.055, 8);
      for (let i = 0; i < 16; i++) {
        const a = i / 16 * TAU3, R2 = 0.44 * (1 + (bent ? 0.17 : 0) * Math.sin(3 * a));
        rod(M, [0, 0, i % 2 ? 0.03 : -0.03], [Math.cos(a) * R2, Math.sin(a) * R2, (bent ? 0.02 : 0) * Math.sin(2 * a)], 7e-3, 3);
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
    const P2 = [];
    for (let i = 0; i <= 10; i++) {
      const a = i / 10 * Math.PI;
      P2.push([-0.46 * Math.cos(a), 0.79 + 0.54 * Math.sin(a) * (0.42 + j * 0.12), -0.57 + j * 0.13 + 0.3 * Math.sin(a)]);
    }
    M.tube(P2, 0.012, 5, { cap: false });
  }
  mat(M, "burlap", [0.24, 0.19, 0.14], { b: "char", blend: 0.6 });
  cloth(M, 10, 6, (s, t) => [-0.44 + 0.88 * s, 0.94 + 0.15 * Math.sin(s * Math.PI) - 0.21 * t + 0.045 * Math.sin(s * 23 + t * 7), -0.5 + 0.48 * t], (s, t) => [s * 0.88, t * 0.48], (s, t) => !(s > 0.35 && s < 0.58 && t > 0.35) && !(s > 0.8 && t > 0.65));
}

// src/play/held2.js
var V = Vector3;
var PI2 = Math.PI;
var cl2 = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
var ss = (a, b, x) => {
  x = cl2((x - a) / (b - a));
  return x * x * (3 - 2 * x);
};
var hash4 = (n) => {
  const s = Math.sin(n * 127.1) * 43758.5453;
  return s - Math.floor(s);
};
function geo(P2, I, U, M) {
  const g = new BufferGeometry(), n = P2.length / 3;
  g.setAttribute("position", new Float32BufferAttribute(P2, 3));
  g.setAttribute("uv", new Float32BufferAttribute(U || new Float32Array(n * 2), 2));
  const m = new Uint8Array(n * 4);
  if (M) for (let i = 0; i < n * 4; i++) m[i] = cl2(M[i], 0, 255);
  else for (let i = 0; i < n; i++) m[i * 4] = 255;
  g.setAttribute("mask", new BufferAttribute(m, 4, true));
  g.setIndex(I);
  g.computeVertexNormals();
  return g;
}
function grid(nu, nv, f, { closed = false, mask, uvf, flip = false } = {}) {
  const P2 = [], U = [], M = [], I = [], W = nu + 1;
  for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) {
    const u = i / nu, v = j / nv, p = f(closed && i === nu ? 0 : u, v);
    P2.push(p[0], p[1], p[2]);
    const q = uvf ? uvf(u, v) : [u, v];
    U.push(q[0], q[1]);
    const m = mask ? mask(u, v, p) : [255, 0, 0, 0];
    M.push(m[0], m[1], m[2], m[3] || 0);
  }
  for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) {
    const a = j * W + i, b = a + 1, c = a + W, d = c + 1;
    flip ? I.push(a, c, b, b, c, d) : I.push(a, b, c, b, d, c);
  }
  const g = geo(P2, I, U, M);
  if (closed) {
    const N = g.attributes.normal.array;
    for (let j = 0; j <= nv; j++) {
      const a = j * W * 3, b = (j * W + nu) * 3;
      for (let k = 0; k < 3; k++) N[a + k] = N[b + k] = N[a + k] + N[b + k];
      const l = Math.hypot(N[a], N[a + 1], N[a + 2]) || 1;
      for (let k = 0; k < 3; k++) {
        N[a + k] /= l;
        N[b + k] /= l;
      }
    }
  }
  return g;
}
function rbox(w, h, d, r, n = 5, dent = null) {
  const g0 = new BoxGeometry(w, h, d, n, n, n), p = g0.attributes.position, P2 = [], M = [], q = new V(), c = new V(), H2 = [w / 2 - r, h / 2 - r, d / 2 - r];
  for (let i = 0; i < p.count; i++) {
    q.fromBufferAttribute(p, i);
    c.set(cl2(q.x, -H2[0], H2[0]), cl2(q.y, -H2[1], H2[1]), cl2(q.z, -H2[2], H2[2]));
    const e = q.clone().sub(c), k = (e.x ? 1 : 0) + (e.y ? 1 : 0) + (e.z ? 1 : 0);
    if (e.lengthSq() > 1e-14) q.copy(c).add(e.normalize().multiplyScalar(r));
    if (dent) dent(q);
    P2.push(q.x, q.y, q.z);
    M.push(255, k > 1 ? 150 : 25, 0, 40);
  }
  const g = geo(P2, [...g0.index.array], [...g0.attributes.uv.array], M);
  weld2(g);
  return g;
}
function weld2(g) {
  const p = g.attributes.position.array, N = g.attributes.normal.array, m = /* @__PURE__ */ new Map();
  for (let i = 0; i < p.length; i += 3) {
    const k = Math.round(p[i] * 1e5) + "," + Math.round(p[i + 1] * 1e5) + "," + Math.round(p[i + 2] * 1e5), o = m.get(k);
    if (o) o.push(i);
    else m.set(k, [i]);
  }
  for (const L of m.values()) if (L.length > 1) {
    let x = 0, y = 0, z = 0;
    for (const i of L) {
      x += N[i];
      y += N[i + 1];
      z += N[i + 2];
    }
    const l = Math.hypot(x, y, z) || 1;
    for (const i of L) {
      N[i] = x / l;
      N[i + 1] = y / l;
      N[i + 2] = z / l;
    }
  }
}
var lathe = (prof, n = 24, mask) => grid(n, prof.length - 1, (u, v) => {
  const [r, y] = prof[Math.round(v * (prof.length - 1))];
  return [Math.sin(u * PI2 * 2) * r, y, Math.cos(u * PI2 * 2) * r];
}, { closed: true, mask, flip: true });
var mesh = (g, m, name) => {
  const o = new Mesh(g, m);
  o.name = name || "";
  o.frustumCulled = false;
  o.receiveShadow = true;
  o.castShadow = false;
  return o;
};
var HA = 0.1165;
var HB = 0.1425;
var HT = 0.168;
var aw = (a) => Math.atan2(Math.sin(a), Math.cos(a));
var rimY = (a) => {
  const q = Math.abs(aw(a));
  return 0.036 * (1 - ss(0.95, 1.32, q)) - 6e-3 * ss(1.3, 1.8, q) + 0.01 * ss(2.2, 3.1, q);
};
var flare = (a) => {
  const q = Math.abs(aw(a));
  return 0.15 * (1 - ss(0.55, 1.15, q)) + 0.035 + 0.17 * ss(1.9, 2.9, q);
};
function helmP(a, v, off = 0) {
  const yb = 0.052;
  let r, y;
  if (v < 0.7) {
    const t = v / 0.7 * PI2 / 2 * 0.985;
    r = Math.pow(Math.sin(t), 0.92);
    y = yb + (HT - yb) * Math.pow(Math.cos(t), 0.95);
  } else {
    const s = (v - 0.7) / 0.3;
    r = 1 + flare(a) * Math.pow(s, 1.7);
    y = yb + (rimY(a) - yb) * s;
  }
  const A = HA + off, B = HB + off;
  return [Math.sin(a) * A * r, y + off * (v < 0.5 ? 1 : 0), -Math.cos(a) * B * r * (Math.cos(a) < 0 ? 1.02 : 1)];
}
function letterTex(ch, o = {}) {
  const c = document.createElement("canvas");
  c.width = c.height = 256;
  const x = c.getContext("2d");
  x.clearRect(0, 0, 256, 256);
  x.lineCap = "round";
  x.strokeStyle = "#fff";
  const S3 = [[[52, 120], [128, 108], [206, 88]], [[120, 44], [118, 110], [122, 176], [150, 200], [196, 196], [206, 168]]];
  for (const L of S3) for (let k = 0; k < 420; k++) {
    const t2 = Math.random() * (L.length - 1), i = Math.min(L.length - 2, t2 | 0), f = t2 - i, px = L[i][0] + (L[i + 1][0] - L[i][0]) * f, py = L[i][1] + (L[i + 1][1] - L[i][1]) * f;
    x.fillStyle = `rgba(255,255,255,${0.1 + Math.random() * 0.35})`;
    const r = 2 + Math.random() * 5;
    x.fillRect(px + (Math.random() - 0.5) * 17, py + (Math.random() - 0.5) * 17, r, r);
  }
  const t = new CanvasTexture(c);
  t.colorSpace = NoColorSpace;
  return t;
}
function makeHelmet(mats, kind = "vm") {
  const g = new Group(), msk = (u, v) => [255 - 60 * ss(0.9, 1, v), 30 + 200 * ss(0.965, 1, v) + 60 * ss(0.2, 0, v), 90 * ss(0.7, 0.78, v) * ss(0.96, 0.85, v) + 40 * hash4(Math.floor(u * 9)), 30];
  const out = grid(64, 34, (u, v) => helmP(u * PI2 * 2, v), { closed: true, mask: msk }), inn = grid(48, 22, (u, v) => helmP(u * PI2 * 2, v, -16e-4), { closed: true, flip: true, mask: (u, v) => [120 + 100 * v, 20, 60, 0] });
  const rim = grid(64, 8, (u, v) => {
    const a = u * PI2 * 2, p = helmP(a, 1), q = helmP(a, 0.97), t = v * PI2 * 2, ox = p[0] - q[0], oz = p[2] - q[2], l = Math.hypot(ox, oz) || 1, r = 21e-4;
    return [p[0] + ox / l * Math.cos(t) * r, p[1] + Math.sin(t) * r, p[2] + oz / l * Math.cos(t) * r];
  }, { closed: true, mask: () => [255, 175, 20, 60] });
  const S3 = {};
  for (const k of ["helm", "helmH"]) {
    S3[k] = new Group();
    S3[k].add(mesh(out, mats[k][kind], "shell"), mesh(inn, mats[k][kind], "inner"), mesh(rim, mats.helm[kind], "rim"));
    g.add(S3[k]);
  }
  const band = grid(48, 3, (u, v) => {
    const a = u * PI2 * 2;
    return [Math.sin(a) * (HA - 0.011), 0.034 + 0.034 * v, -Math.cos(a) * (HB - 0.012)];
  }, { closed: true, mask: (u, v) => [200, 90 * (v < 0.1), 40, 120] }), tong = [];
  const L = new Group();
  L.add(mesh(band, mats.liner[kind], "band"));
  for (let i = 0; i < 8; i++) {
    const a0 = (i + 0.5) / 8 * PI2 * 2, t = grid(6, 8, (u, v) => {
      const w = (0.04 - 0.024 * v * v) * (u - 0.5) * 2, a = a0 + w / 0.12, k = Math.sin((1 - v * 0.78) * PI2 / 2), y = 0.062 + 0.075 * Math.sin(v * PI2 / 2 * 0.95);
      return [Math.sin(a) * (HA - 0.013) * k, y, -Math.cos(a) * (HB - 0.014) * k];
    }, { mask: (u, v) => [190 - 60 * v, 80 * (Math.abs(u - 0.5) > 0.4), 0, 60] });
    L.add(mesh(t, mats.liner[kind], "tongue"));
    tong.push(t);
  }
  g.add(L);
  const riv = lathe([[2e-4, 26e-4], [3e-3, 22e-4], [46e-4, 8e-4], [5e-3, 0]], 12, () => [255, 160, 40, 60]);
  for (const a of [-1.02, 1.02, PI2]) {
    const p = helmP(a, 0.735), m = mesh(riv, mats.helm[kind], "rivet"), n = new V(Math.sin(a) / HA, 0.15, -Math.cos(a) / HB).normalize();
    m.position.set(...p);
    m.quaternion.setFromUnitVectors(new V(0, 1, 0), n);
    g.add(m);
  }
  const T = letterTex("\u4E03"), ck = mats.mk ? mats.mk("chalk", (m) => {
    const t = texture(T, uv$1()).a;
    m.colorNode = vec3(0.86, 0.85, 0.8);
    m.opacityNode = t;
    m.transparent = true;
    m.alphaTest = 0.05;
    m.roughnessNode = float(1);
    m.metalnessNode = float(0);
    m.side = 2;
  }) : null;
  let seven = null;
  if (ck) {
    seven = mesh(grid(10, 10, (u, v) => {
      const a = PI2 + (u - 0.5) * -0.62, vv = 0.74 - 0.3 * (1 - v);
      const p = helmP(a, vv, -45e-4);
      return p;
    }, { uvf: (u, v) => [u, 1 - v] }), ck[kind], "seven");
    seven.renderOrder = 2;
    seven.visible = false;
    g.add(seven);
  }
  const strap = new Group(), stG = [], NS = 18, rib = (side) => {
    const q = grid(2, NS, () => [0, 0, 0], { mask: (u) => [255, u === 0.5 ? 20 : 150, 0, 40], uvf: (u, v) => [u, v * 0.26] });
    q.attributes.position.setUsage(DynamicDrawUsage);
    stG.push([q, side]);
    const m = mesh(q, mats.liner[kind], "chin");
    strap.add(m);
  };
  rib(-1);
  rib(1);
  g.add(strap);
  const buck = mesh(rbox(0.017, 0.021, 3e-3, 1e-3, 3), mats.steel[kind], "buckle");
  g.add(buck);
  const bend = (sx, sz, t = 0) => {
    for (const [q, s] of stG) {
      const P2 = q.attributes.position, len = s < 0 ? 0.2 : 0.15;
      for (let j = 0; j <= NS; j++) {
        const v = j / NS, x0 = s * (HA - 8e-3), z0 = -0.012, y = 0.045 - len * v * (1 - 0.12 * Math.abs(sx)), k = v * v, x = x0 * (1 - 0.22 * k) + sx * 0.12 * k + s * 0.012 * Math.sin(v * PI2), z = z0 + sz * 0.12 * k + 0.01 * Math.sin(v * 5 + s);
        for (let i = 0; i < 3; i++) {
          const w = (i - 1) * 85e-4, tw = v * 1.1 * s;
          P2.setXYZ(j * 3 + i, x + Math.sin(tw) * w * 0.8, y + (i === 1 ? 6e-4 : 0), z + Math.cos(tw) * w);
        }
      }
      P2.needsUpdate = true;
      q.computeVertexNormals();
      if (s < 0) {
        const e = NS * 3 + 1;
        buck.position.set(P2.getX(e), P2.getY(e) + 0.012, P2.getZ(e));
        buck.rotation.set(sz, 1.1, sx);
      }
    }
  };
  bend(0, 0);
  if (kind === "vm" && mats.vm?.holes) {
    const a = helmP(0.26, 0.6), b = helmP(PI2 - 0.33, 0.63);
    mats.vm.holes[0].value.set(a[0], a[1], a[2], 72e-4);
    mats.vm.holes[1].value.set(b[0], b[1], b[2], 0.0125);
  }
  return { g, bend, kind(n) {
    S3.helm.visible = n !== "cn_hole";
    S3.helmH.visible = n === "cn_hole";
    if (seven) seven.visible = n === "cn7";
  } };
}
var poleHalf = (z) => {
  const u = cl2(z / 1.55), k = 1 - 0.26 * Math.pow(Math.abs(u * 2 - 1), 2.2);
  return [0.0205 * k, 0.0118 * k];
};
function makePole(mats, kind = "vm") {
  const g = grid(20, 60, (u, v) => {
    const z = v * 1.55, [a, b] = poleHalf(z), t = u * PI2 * 2, c = Math.cos(t), s = Math.sin(t), n = v < 4e-3 || v > 0.996 ? 0.82 : 1, pw = (x) => Math.sign(x) * Math.pow(Math.abs(x), 0.72);
    return [pw(c) * a * n, pw(s) * b * n - 0.01 * Math.sin(v * PI2) + 12e-4 * Math.sin(z * 9), z];
  }, { closed: true, mask: (u, v) => [255, 40 + 90 * Math.pow(Math.abs(Math.cos(u * PI2 * 2)), 4), 50 * hash4(Math.floor(v * 40)), 150 * ss(0.25, 0.5, v) * ss(0.8, 0.6, v)] });
  const o = new Group();
  o.add(mesh(g, mats.wood[kind], "pole"));
  const cap2 = grid(20, 1, (u, v) => {
    const [a, b] = poleHalf(0), t = u * PI2 * 2;
    return [Math.cos(t) * a * 0.8 * v, Math.sin(t) * b * 0.8 * v, 0];
  }, { closed: true, flip: true, mask: () => [180, 0, 120, 0] });
  o.add(mesh(cap2, mats.wood[kind], "end"));
  return o;
}
async function makeLetter(mats) {
  let T = null;
  try {
    T = await texK("props/letter", { p: 3, clamp: true, srgb: true });
  } catch {
  }
  const W = 0.185, H2 = 0.247, ph = grid(24, 32, (u, v) => {
    const x = (u - 0.5) * W, y = (0.5 - v) * H2, f = Math.abs(v * 3 % 1 - 0.5) * 2;
    return [x, y, 0.01 * (1 - Math.pow(Math.abs(u - 0.5) * 2, 2)) + 35e-4 * f - 35e-4 + 0.012 * Math.pow(Math.max(0, v - 0.72) / 0.28, 2) * (1 - 2 * Math.abs(u - 0.5)) + 3e-3 * Math.sin(u * 7 + v * 5)];
  }, { flip: true, uvf: (u, v) => [u, 1 - v], mask: (u, v) => {
    const f = Math.abs((v * 3 + 0.5) % 1 - 0.5) * 2;
    return [255, 0, 120 * ss(0.1, 0, f), 0];
  } });
  let tn = null;
  const UC = uniform(new Vector4(1, 1, 0, 0));
  const LC2 = uniform(new Vector2(0.5, 1)), LW = uniform(new V()), K2 = mats.kit, m = mats.mk("paper", (m2) => {
    const a = K2.tri(K2.tex.cloth, 12), b = K2.tri(K2.tex.metal, 3), c = T ? (tn = texture(T, uv$1().mul(UC.xy).add(UC.zw))).rgb : vec3(0.72, 0.66, 0.52);
    m2.colorNode = c.mul(b.t.mul(0.22).add(0.84)).mul(K2.cav.mul(0.22).oneMinus());
    m2.roughnessNode = float(0.92);
    m2.metalnessNode = float(0);
    m2.normalNode = K2.bump(a.g.mul(0.4).add(b.g), 0.28);
    const q = uv$1().sub(LC2).mul(vec2(0.75, 1));
    m2.emissiveNode = c.mul(mats.vm.fill.mul(0.6)).add(c.mul(c).mul(1.4).mul(LW).mul(exp(q.dot(q).mul(-5)).mul(0.85).add(0.22)));
    m2.side = 2;
  });
  const o = mesh(ph, m.vm, "letter");
  o.lampC = LC2;
  o.lampW = LW;
  o.W = W;
  o.H = H2;
  o.tn = tn;
  o.T0 = T;
  o.UC = UC;
  return o;
}
function makeBag(mats) {
  const NU = 60, NV = 48, hl = 0.27, o = new Group();
  let kk = -1;
  const P0 = new Float32Array((NU + 1) * (NV + 1) * 3);
  const f = (u, v, k) => {
    const x = (v - 0.5) * 2, ax = Math.abs(x), t = u * PI2 * 2, c = Math.cos(t), s = Math.sin(t), sl = Math.pow(1 - Math.pow(ax, 4.5), 0.5), full = 0.42 + 0.58 * k, sag = 1 - k, n = Math.sin(t * 3 + x * 4.1) * 0.5 + Math.sin(t * 2 - x * 7.3 + 1.2) * 0.35, wr = sag * (Math.sin(t * 9 + x * 6) * 0.5 + Math.sin(x * 23 + t * 3) * 0.5);
    const a = 0.165 * (1 + 0.1 * sag), b = 0.125 * full * sl * (1 + 0.08 * n) + 7e-3;
    let y = Math.sign(s) * Math.pow(Math.abs(s), 0.85) * b * (s > 0 ? 1 - 0.25 * sag * (1 - ax) : 1) + wr * 6e-3;
    return [x * hl + 0.01 * Math.pow(ax, 9) * Math.sign(x) * c, y - 0.05 * sag * (1 - ax * ax), Math.sign(c) * Math.pow(Math.abs(c), 0.78) * a + wr * 4e-3];
  };
  const g = grid(NU, NV, (u, v) => f(u, v, 1), { closed: true, flip: true, mask: (u, v) => [255 - Math.pow(Math.abs(v * 2 - 1), 9) * 70, 60, 60 * hash4(Math.floor(v * 30)), 70] });
  g.attributes.position.setUsage(DynamicDrawUsage);
  const m = mesh(g, mats.sack.vm, "bag");
  o.add(m);
  const lip = new Group(), L = grid(28, 4, (u, v) => {
    const t = u * PI2 * 2, r = 1 + 0.16 * v + 0.05 * Math.sin(t * 5) * v;
    return [Math.cos(t) * 0.068 * r, 0.01 * Math.sin(v * PI2 * 0.9) + 4e-3 * Math.sin(t * 7) * v, Math.sin(t) * 0.034 * r];
  }, { closed: true, mask: (u, v) => [200, 200 * v, 0, 0] });
  lip.add(mesh(L, mats.sack.vm, "lip"));
  const bg = beanGeo(), N = 70, bi = new InstancedMesh(bg, mats.bean.vm, N), M = new Matrix4(), q = new Quaternion(), e = new Euler();
  bi.frustumCulled = false;
  for (let i = 0; i < N; i++) {
    const a = i * 2.39996, r = Math.sqrt((i + 0.5) / N);
    M.compose(new V(Math.cos(a) * r * 0.062, 1e-3 + 5e-3 * hash4(i) - 4e-3 * r, Math.sin(a) * r * 0.03), q.setFromEuler(e.set(hash4(i + 9) * 6, hash4(i + 5) * 6, 0)), new V(1, 1, 1).multiplyScalar(0.9 + 0.3 * hash4(i + 3)));
    bi.setMatrixAt(i, M);
  }
  lip.add(bi);
  o.add(lip);
  return { o, lip, shape(k) {
    if (Math.abs(k - kk) < 0.01) return;
    kk = k;
    const p = g.attributes.position;
    let i = 0;
    for (let v = 0; v <= NV; v++) for (let u = 0; u <= NU; u++) {
      const q2 = f(u === NU ? 0 : u / NU, v / NV, k);
      p.setXYZ(i++, q2[0], q2[1], q2[2]);
    }
    p.needsUpdate = true;
    g.computeVertexNormals();
    weld2(g);
    g.attributes.normal.needsUpdate = true;
    const t = f(0.27, 0.74, k);
    lip.position.set(t[0], t[1] + 2e-3, t[2]);
    lip.rotation.set(0.16, 0, -0.3 - 0.25 * (1 - k));
  } };
}
function beanGeo() {
  const g0 = new SphereGeometry(4e-3, 10, 7);
  g0.scale(1.12, 0.9, 0.95);
  const p = g0.attributes.position;
  return geo([...p.array], [...g0.index.array], null, null);
}
function makeBand(mat2, thick = 24e-4, NS = 56, fray = 0) {
  const NC = 14, g = grid(NC, NS, () => [0, 0, 0], { closed: false, uvf: (u) => [u < 0.5 ? u * 2 : 2 - u * 2, 0], mask: (u) => [255, 0, 0, 0] }), P2 = g.attributes.position, N = g.attributes.normal, U = g.attributes.uv, K2 = g.attributes.mask;
  P2.setUsage(DynamicDrawUsage);
  N.setUsage(DynamicDrawUsage);
  const m = mesh(g, mat2, "band"), T = new V(), n = new V(), w = new V(), c = new V(), pr = new V(), tm = new V();
  const SEC = [];
  for (let i = 0; i <= NC; i++) {
    const h = NC / 2;
    SEC.push(i <= h - 1 ? [-1 + 2 * i / (h - 1), 1] : i < NC ? [1 - 2 * (i - h) / (h - 1), -1] : [-1, 1]);
  }
  const NH = fray ? 150 : 0;
  let hg = null;
  if (NH) {
    const I = [];
    for (let i = 0; i < NH; i++) I.push(i * 3, i * 3 + 1, i * 3 + 2);
    hg = geo(new Array(NH * 9).fill(0), I, new Array(NH * 6).fill(0).map((_, i) => i % 2 ? hash4(i) * 0.3 : 0.98), null);
    hg.attributes.position.setUsage(DynamicDrawUsage);
    hg.attributes.normal.setUsage(DynamicDrawUsage);
    m.add(mesh(hg, mat2, "fray"));
  }
  m.lay = (at2) => {
    let L = 0;
    const R2 = [];
    for (let j = 0; j <= NS; j++) {
      const o = at2(j / NS);
      R2.push(o);
    }
    for (let j = 0; j <= NS; j++) {
      const o = R2[j], a = R2[Math.max(0, j - 1)].p, b = R2[Math.min(NS, j + 1)].p;
      T.copy(b).sub(a).normalize();
      w.copy(o.w).addScaledVector(T, -o.w.dot(T)).normalize();
      n.crossVectors(w, T).normalize();
      if (NH) {
        o.t = T.clone();
        o.s = w.clone();
        o.n = n.clone();
      }
      if (j) L += o.p.distanceTo(R2[j - 1].p);
      const q0 = fray ? 0.018 * Math.sin(L * 700) + 0.014 * Math.sin(L * 1730 + 1) + 0.05 * Math.sin(L * 31 + 2) : 0, st = fray ? ss(0.1, 0.9, Math.sin(L * 17 + 1.3) * 0.5 + Math.sin(L * 43) * 0.35 + 0.25) : 0;
      for (let i = 0; i <= NC; i++) {
        const [x, f] = SEC[i], k = o.c || 0, h = o.h * (1 + q0 * (x > 0 ? 1 : -0.8));
        c.copy(o.p).addScaledVector(w, x * h * (1 - 0.18 * Math.abs(k))).addScaledVector(n, f * thick * 0.5 * (Math.abs(x) > 0.99 ? 0.55 : 1) - k * o.h * (1 - x * x) * 0.75);
        const q = j * (NC + 1) + i;
        P2.setXYZ(q, c.x, c.y, c.z);
        U.setXY(q, x * 0.5 + 0.5, L);
        K2.setXYZW(q, 1 - 0.55 * (o.dark || 0), Math.abs(x) > 0.99 ? 0.8 : 0.1 + 0.2 * (o.wear || 0), 0.1 + 0.62 * st * (0.55 + 0.45 * Math.sin(L * 60 + x * 2.2)), 0.2);
      }
    }
    P2.needsUpdate = U.needsUpdate = K2.needsUpdate = true;
    g.computeVertexNormals();
    weldBand(N, NC, NS);
    N.needsUpdate = true;
    m.L = L;
    if (NH) {
      const hp = hg.attributes.position, hn = hg.attributes.normal;
      for (let i = 0; i < NH; i++) {
        const f = hash4(i * 1.7) * NS, j = Math.min(NS - 1, f | 0), A = R2[j], B = R2[j + 1], s = i % 2 ? 1 : -1, ln = 16e-4 + 42e-4 * Math.pow(hash4(i + 3), 3), sl = (hash4(i + 7) - 0.5) * 1.6, u = f - j;
        c.copy(A.p).lerp(B.p, u).addScaledVector(A.s, s * A.h * 0.97);
        n.copy(A.t).multiplyScalar(3e-4);
        hp.setXYZ(i * 3, c.x - n.x, c.y - n.y, c.z - n.z);
        hp.setXYZ(i * 3 + 1, c.x + n.x, c.y + n.y, c.z + n.z);
        c.addScaledVector(A.s, s * ln).addScaledVector(A.t, sl * ln).addScaledVector(A.n, (hash4(i + 11) - 0.4) * ln);
        hp.setXYZ(i * 3 + 2, c.x, c.y, c.z);
        for (let q = 0; q < 3; q++) hn.setXYZ(i * 3 + q, A.n.x, A.n.y, A.n.z);
      }
      hp.needsUpdate = hn.needsUpdate = true;
    }
    return R2;
  };
  return m;
}
function weldBand(N, NC, NS) {
  const a = N.array;
  for (let j = 0; j <= NS; j++) {
    const i = j * (NC + 1) * 3, e = i + NC * 3;
    for (let k = 0; k < 3; k++) {
      const s = a[i + k] + a[e + k];
      a[i + k] = a[e + k] = s;
    }
    const l = Math.hypot(a[i], a[i + 1], a[i + 2]) || 1;
    for (let k = 0; k < 3; k++) a[i + k] = a[e + k] = a[i + k] / l;
  }
}
var BUCK = [0.056, 0.05];
function makeBuckle(mats) {
  const o = new Group(), [W, H2] = BUCK, t = 66e-4, d = 48e-4, m = mats.buckle.vm;
  for (const [w, h, x, y] of [[W, t, 0, H2 / 2 - t / 2], [W, t, 0, -H2 / 2 + t / 2], [t, H2, -W / 2 + t / 2, 0], [t, H2, W / 2 - t / 2, 0]]) {
    const b = mesh(rbox(w, h, d, 19e-4, 5), m, "frame");
    b.position.set(x, y, 0);
    o.add(b);
  }
  const bar = mesh(rbox(W - t, 46e-4, 36e-4, 16e-4, 4), m, "bar");
  bar.position.set(0, -2e-3, -4e-4);
  o.add(bar);
  return o;
}
function makeStud(mats) {
  const o = new Group(), R2 = 0.0118, pf = [];
  for (let i = 0; i <= 10; i++) {
    const a = i / 10 * PI2 / 2;
    pf.push([Math.sin(a) * R2 + 1e-4, Math.cos(a) * R2 * 0.6]);
  }
  pf.push([R2 * 1.01, -14e-4]);
  const g = lathe(pf, 36, (u, v) => [255 - 110 * ss(0.85, 1, v), 120, 70 * ss(0.86, 1, v), 200]);
  const d = mesh(g, mats.stud.vm, "stud");
  d.rotation.x = PI2 / 2;
  o.add(d);
  return o;
}
function makeTab(mats, W = 0.0136, H2 = 0.034, crown = 32e-4) {
  const o = new Group(), TH = 3e-3, per = [], out = (a) => {
    const t = a * PI2 * 2, c = Math.cos(t), s = Math.sin(t), y0 = H2 - W;
    return [c * W, s * W + Math.sign(s) * y0 * Math.min(1, Math.abs(s) * 3)];
  };
  let L = 0, q = out(0);
  for (let i = 0; i <= 64; i++) {
    const p = out(i / 64);
    L += Math.hypot(p[0] - q[0], p[1] - q[1]);
    per.push(L);
    q = p;
  }
  const zc = (x) => crown * (1 - Math.min(1, (x / 0.0165) ** 2));
  const top = grid(64, 12, (u, v) => {
    const [x, y] = out(u), r = v < 0.75 ? v / 0.75 * 0.93 : 0.93 + 0.07 * Math.sin((v - 0.75) / 0.25 * PI2 / 2), z = v < 0.75 ? TH : TH * Math.cos((v - 0.75) / 0.25 * PI2 / 2);
    return [x * r, y * r, z + zc(x * r)];
  }, { closed: true, uvf: (u, v) => [0.5 + 0.5 * Math.min(1, v / 0.75 * 0.93 + 0.07 * ss(0.75, 1, v)), per[Math.round(u * 64)]], mask: (u, v) => [255 - 130 * ss(0.93, 1, v), 30 + 190 * ss(0.66, 0.8, v), 60 * ss(0.9, 1, v), 60] });
  o.add(mesh(top, mats.hide.vm, "tab"));
  return o;
}
function makeRag(mats) {
  const o = new Group(), cr = (a, b) => 1 + 0.17 * Math.sin(a * 3 + b * 5) + 0.11 * Math.sin(a * 5 - b * 9) + 0.06 * Math.sin(a * 9 + b * 14), kn = grid(26, 16, (u, v) => {
    const a = u * PI2 * 2, b = v * PI2, n = cr(a, b * 1.3);
    return [3e-3 + Math.sin(b) * Math.cos(a) * 0.0112 * n, Math.cos(b) * 98e-4 * n, 82e-4 + Math.sin(b) * Math.sin(a) * 8e-3 * n];
  }, { closed: true, mask: (u, v) => [235 - 120 * Math.pow(Math.abs(Math.sin(u * 14 + v * 4)), 6), 0, 60 * Math.pow(Math.abs(Math.sin(u * 14 + v * 4)), 8), 0] });
  o.add(mesh(kn, mats.rag.vm, "knot"));
  for (const [y0, tl] of [[48e-4, 0.25], [-5e-3, -0.3]]) o.add(mesh(grid(5, 20, (u, v) => {
    const a = v * PI2 * 2;
    return [Math.cos(a) * 62e-4 - 1e-3, y0 + (u - 0.5) * 0.0115 + tl * Math.cos(a) * 6e-3 + 7e-4 * Math.sin(u * 14 + a), Math.sin(a) * 5e-3 + 4e-4 * Math.sin(u * 9)];
  }, { mask: (u) => [230 - 70 * Math.abs(u - 0.5), 0, 0, 0] }), mats.rag.vm, "wrap"));
  const NW = 8, NS = 26, tails = [];
  for (const [s, len, w0] of [[1, 0.086, 0.01], [-1, 0.058, 85e-4]]) {
    const g = grid(NW, NS, () => [0, 0, 0], { mask: (u, v) => [255 - 90 * (1 - ss(0, 0.18, v)) - 70 * Math.pow(Math.abs(Math.sin(u * 8 + v * 3)), 5), 0, 60 * ss(0.9, 1, v), 0] }), t = mesh(g, mats.rag.vm, "tail");
    g.attributes.position.setUsage(DynamicDrawUsage);
    o.add(t);
    tails.push([g, s, len, w0]);
  }
  o.sway = (x, z, dn) => {
    for (const [g, s, len, w0] of tails) {
      const P2 = g.attributes.position;
      for (let j = 0; j <= NS; j++) {
        const v = j / NS, l = v * len, w = w0 * (0.42 + 0.62 * ss(0, 0.45, v) - 0.1 * ss(0.6, 1, v) + 0.05 * Math.sin(v * 17 + s)), fan = (s > 0 ? 0.013 : -3e-3) * Math.sin(Math.min(1, v * 1.6) * PI2 / 2) + (s > 0 ? 0.01 : -2e-3) * v * v, cx = 4e-3 + fan + x * v * v * 0.05 + dn.x * l, cy = dn.y * l - 2e-3 - 4e-3 * v * s, cz = 0.0125 + 7e-3 * Math.sin(v * 2.6 + 0.4 * s) + (s > 0 ? 15e-4 : -2e-3) + z * v * v * 0.05 + dn.z * l, tw = s * (0.12 + 0.55 * v) + 0.25 * Math.sin(v * 5 + s);
        for (let i = 0; i <= NW; i++) {
          const q = (i / NW - 0.5) * 2, cu = 26e-4 * Math.cos(q * 3.4 + v * 5 + s) * (1 - 0.3 * v), e = v > 0.99 ? (hash4(i * 3 + s) - 0.35) * 0.011 : 0;
          P2.setXYZ(j * (NW + 1) + i, cx + Math.cos(tw) * w * q, cy + dn.y * e, cz + Math.sin(tw) * w * q + cu);
        }
      }
      P2.needsUpdate = true;
      g.computeVertexNormals();
    }
  };
  o.sway(0, 0, new V(0, -1, 0));
  return o;
}
function makeCandy(mats) {
  const o = new Group(), g = rbox(0.0215, 0.0125, 0.0205, 24e-4, 14, (q) => {
    const n = Math.sin(q.x * 620 + q.z * 310) * 0.5 + Math.sin(q.z * 840 - q.x * 260 + 2) * 0.3 + Math.sin(q.x * 1500 + q.y * 900) * 0.2;
    q.y += (q.y > 0 ? 1 : -1) * n * 45e-5 - 16e-4 * (q.y > 0 ? 1 : 0) * Math.exp(-((q.x - 3e-3) ** 2 + (q.z + 2e-3) ** 2) / 3e-5);
    q.x *= 1 + 0.06 * (q.y < 0 ? 1 : 0);
    q.z += n * 3e-4;
  });
  g.computeVertexNormals();
  weld2(g);
  o.add(mesh(g, mats.wax.vm, "candy"));
  for (const s of [-1, 1]) {
    const f = grid(6, 6, (u, v) => {
      const w = 98e-4 * (1 - v * 0.8);
      return [s * (0.011 + 9e-4 * Math.sin(v * 3) + 6e-4), 48e-4 - 0.01 * v, (u - 0.5) * 2 * w + 4e-4 * Math.sin(u * 9)];
    }, { flip: s < 0, mask: (u, v) => [255 - 120 * v, 0, 0, 0] });
    o.add(mesh(f, mats.wax.vm, "fold"));
  }
  const lap = grid(8, 4, (u, v) => [(u - 0.5) * 0.0215, 66e-4 + 5e-4 * Math.sin(u * 8) - 2e-4 * v, 1e-3 + v * 85e-4], { flip: true, mask: (u, v) => [160 + 95 * v, 0, 0, 0] });
  o.add(mesh(lap, mats.wax.vm, "lap"));
  return o;
}
function makeFoot(mats) {
  const o = new Group(), L = 0.262, W0 = (v) => 0.0455 * Math.pow(Math.sin(PI2 * cl2(0.12 + v * 0.86)), 0.42) * (1 + 0.1 * Math.sin(v * 3.2)), up = grid(64, 48, (u, v) => {
    const z = 0.074 - v * L, a = u * PI2 * 2, c = Math.cos(a), s = Math.sin(a), h = v < 0.42 ? 0.084 - 0.026 * ss(0.12, 0.42, v) : 0.058 - 0.026 * ss(0.42, 1, v);
    const e = v > 0.93 ? Math.sqrt(1 - Math.pow((v - 0.93) / 0.07, 2) * 0.96) : v < 0.06 ? Math.sqrt(1 - Math.pow((0.06 - v) / 0.06, 2) * 0.9) : 1, top = s > 0 ? 1 : 0, seam = top * Math.exp(-Math.pow(c / 0.07, 2)) * 22e-4 * ss(0.4, 0.46, v) * ss(0.99, 0.92, v), cr = top * 13e-4 * Math.sin(v * 95 + c * 3) * ss(0.52, 0.62, v) * ss(0.82, 0.7, v);
    return [(s < 0 ? Math.sign(c) * Math.pow(Math.abs(c), 0.38) : c) * W0(v) * e, Math.max(0.01, 0.012 + h / 2 + Math.sign(s) * Math.pow(Math.abs(s), s > 0 ? 1.15 : 0.75) * h / 2 * e) + seam + cr, z];
  }, { closed: true, flip: true, mask: (u, v) => {
    const a = u * PI2 * 2, c = Math.cos(a), s = Math.sin(a), q = Math.abs(Math.abs(c) - 0.1);
    return [255 - 90 * (s > 0 ? Math.exp(-q * q / 12e-4) : 0), 70 * ss(0.82, 1, v) + (s > 0 && Math.abs(c) < 0.07 ? 60 : 0), 60 * hash4(Math.floor(v * 30)) + 110 * (s < 0.15), 0];
  } });
  o.add(mesh(up, mats.shoe.vm, "shoe"));
  const sole = grid(56, 18, (u, v) => {
    const a = u * PI2 * 2, sz = Math.sin(a), sx = Math.cos(a), z = 0.074 - L / 2 - sz * (L / 2 + 4e-3), vv = cl2((0.074 - z) / L), w = W0(vv) + 35e-4, e = Math.pow(Math.max(0, 1 - sz * sz), 0.3), q = Math.round(v * 18), t = cl2((q - 2) / 14), k = q < 3 || q > 15 ? 0 : 1, lay = 9e-4 * Math.sin(t * PI2 * 12), cap2 = q === 0 || q === 18 ? 0.02 : q === 1 || q === 17 ? 0.985 : 1;
    return [cap2 * Math.sign(sx) * (Math.min(w, Math.abs(sx) < 1e-4 ? 0 : w * e) + lay * k), 0.0165 * (1 - t), z + (sz > 0 ? -1 : 1) * lay * k * Math.abs(sz)];
  }, { closed: true, flip: true, mask: (u, v) => {
    const t = cl2((v * 18 - 2) / 14);
    return [170 - 80 * (Math.sin(t * PI2 * 12) < -0.3), 40, 120 + 90 * ss(0.4, 1, t), 0];
  } });
  o.add(mesh(sole, mats.rag.vm, "sole"));
  const vz = (v) => 0.074 - v * L, th = (v) => 0.012 + (v < 0.42 ? 0.084 - 0.026 * ss(0.12, 0.42, v) : 0.058 - 0.026 * ss(0.42, 1, v));
  for (const [v0, sk2] of [[0.5, 0.035], [0.57, -0.03]]) o.add(mesh(grid(28, 4, (u, w) => {
    const a = (u * 1.1 - 0.05) * PI2, c = Math.cos(a), s = Math.sin(a), v = v0 + (w - 0.5) * 0.03 + sk2 * c, h = th(v) - 0.012;
    return [c * (W0(v) + 18e-4), Math.max(0.014, 0.012 + h / 2 + Math.sign(s) * Math.pow(Math.abs(s), 1.15) * h / 2) + 22e-4 * Math.sin(w * PI2), vz(v)];
  }, { flip: true, mask: (u, w) => [235 - 60 * Math.abs(w - 0.5), 0, 0, 0] }), mats.puttee.vm, "tie"));
  {
    const kn = mesh(rbox(0.016, 9e-3, 0.011, 42e-4, 6), mats.puttee.vm, "tieknot");
    kn.position.set(2e-3, th(0.535) + 3e-3, vz(0.535));
    o.add(kn);
    for (const s of [-1, 1]) {
      const t = mesh(grid(3, 10, (u, w) => [s * (4e-3 + w * 0.034), th(0.535) + 3e-3 - 0.02 * w * w + 4e-3 * Math.sin(w * 6), vz(0.535) + (u - 0.5) * 9e-3 + s * 0.012 * w], { mask: () => [230, 0, 0, 0] }), mats.puttee.vm, "tietail");
      t.material = mats.puttee.vm;
      o.add(t);
    }
  }
  const col = grid(40, 8, (u, v) => {
    const a = u * PI2 * 2, b = v * PI2 * 2, r = 36e-4;
    return [Math.cos(a) * (0.04 + Math.cos(b) * r), 0.08 - 0.014 * ss(0.1, -1, Math.sin(a)) + Math.sin(b) * r, 0.028 + Math.sin(a) * (0.046 + Math.cos(b) * r)];
  }, { closed: true, mask: () => [200, 140, 20, 0] });
  o.add(mesh(col, mats.shoe.vm, "collar"));
  const leg = grid(28, 60, (u, v) => {
    const a = u * PI2 * 2, y = 0.055 + v * 0.4, sp = (v * 9 + u) % 1, r = 0.043 + 0.022 * ss(0.1, 0.75, v) + 22e-4 * (1 - sp);
    return [Math.cos(a) * r, y, 0.036 + Math.sin(a) * r * 1.08 + 0.012 * v];
  }, { closed: true, flip: true, mask: (u, v) => {
    const sp = (v * 9 + u) % 1;
    return [255 - 150 * ss(0.86, 1, sp), 0, 60 * ss(0.8, 1, sp), 0];
  } });
  o.add(mesh(leg, mats.puttee.vm, "leg"));
  return o;
}
function heldMats(mats) {
  if (mats.buckle) return;
  const K2 = mats.kit, vm = mats.vm, GL = normalize(vec3(-0.38, 0.6, 0.74)), gl = (pw, a, wide = 0) => {
    const h = dot(normalView, GL).max(0);
    return vm.edge.mul(pow(h, pw).mul(a).add(pow(h, 4).mul(wide)));
  };
  mats.buckle = mats.mk("buckle", (m) => {
    const a = K2.tri(K2.tex.metal, 26), b = K2.tri(K2.tex.metal, 9), r = K2.sat(b.t.sub(0.46).mul(3));
    m.colorNode = mix(vec3(0.3, 0.29, 0.275), vec3(0.115, 0.062, 0.036), r.mul(K2.wear.mul(0.6).oneMinus()));
    m.metalnessNode = r.mul(-0.6).add(0.95);
    m.roughnessNode = r.mul(0.35).add(0.38);
    m.normalNode = K2.bump(a.g, 0.3);
    m.aoNode = K2.ao;
    m.emissiveNode = gl(22, 0.62, 0.1).mul(r.mul(-0.55).add(1)).mul(vec3(1, 0.97, 0.92));
  });
  mats.stud = mats.mk("stud", (m) => {
    const a = K2.tri(K2.tex.metal, 20), b = K2.tri(K2.tex.metal, 6);
    m.colorNode = mix(vec3(0.36, 0.225, 0.085), vec3(0.1, 0.06, 0.028), K2.sat(K2.cav.mul(1.1).add(b.t.sub(0.5).mul(0.8))));
    m.metalnessNode = float(0.95);
    m.roughnessNode = clamp(float(0.2).add(b.t.sub(0.5).mul(0.3)).add(K2.cav.mul(0.4)), 0.12, 0.8);
    m.normalNode = K2.bump(a.g, 0.08);
    m.aoNode = K2.ao;
    m.emissiveNode = gl(95, 9, 0.045).mul(vec3(1.05, 0.88, 0.62)).add(vm.edge.mul(vec3(0.9, 0.62, 0.3)).mul(pow(float(1).sub(normalView.z.max(0)), 3).mul(normalView.y.mul(0.5).add(0.5)).mul(0.55)));
  });
}
function makeScope() {
  const m = new MeshBasicNodeMaterial({ transparent: true, depthTest: false, depthWrite: false });
  const p = uv$1().sub(0.5).mul(vec2(2, 2)), asp = uniform(1.78), q = vec2(p.x.mul(asp), p.y), d = length(q.sub(vec2(0.3, 0))).min(length(q.add(vec2(0.3, 0))));
  m.colorNode = vec3(4e-3, 35e-4, 3e-3);
  m.opacityNode = smoothstep(0.8, 0.875, d).add(smoothstep(0.55, 0.85, d).mul(0.35)).min(1);
  const o = new Mesh(new PlaneGeometry(2, 2), m);
  o.frustumCulled = false;
  o.renderOrder = 90;
  o.asp = asp;
  const m2 = new MeshBasicNodeMaterial({ depthTest: true, depthFunc: AlwaysDepth, depthWrite: true, transparent: true });
  m2.colorNode = Fn(() => {
    d.lessThan(0.872).discard();
    return vec3(4e-3, 35e-4, 3e-3);
  })();
  const o2 = new Mesh(o.geometry, m2);
  o2.frustumCulled = false;
  o2.renderOrder = 91;
  o.add(o2);
  return o;
}

// src/props/ch2.js
var V2 = Vector3;
var PI3 = Math.PI;
var cl3 = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
var sm2 = (a, b, x) => {
  const t = cl3((x - a) / (b - a));
  return t * t * (3 - 2 * t);
};
var lerp = (a, b, k) => a + (b - a) * k;
var geo2 = (M) => wind(meshGeo(M));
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
var FHc = FH;
var LAMP = [8.2, G2.y0, 53.7];
var BRICK = 0.055;
function surf(M, nu, nv, f, { out = [0, 0.05, 0], inn = false, o = null, ku = 0.5, kv = 0.5 } = {}) {
  const b = M.nv, e = 1e-3;
  for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) {
    const u = i / nu, v = j / nv, p = f(u, v), a = f(u - e, v), c = f(u + e, v), d = f(u, cl3(v - e)), g = f(u, cl3(v + e));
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
  const wear = (u, v) => ({ blend: cl3(0.1 + 0.55 * sm2(0.955, 1, v) + 0.38 * Math.max(0, fbm2(u * 21, v * 13, 3, 3) - 0.52) * 2.4 + 0.25 * sm2(0.12, 0, v)), tint: T.map((t) => t * (0.92 + 0.16 * fbm2(u * 9, v * 7, 1, 2))), grime: 0.45 });
  M.mat({ a: "paint", b: "rust", grime: 0.45, tint: T });
  surf(M, 56, 30, (u, v) => helmP(u * PI3 * 2, v), { o: wear, ku: 0.8, kv: 0.28 });
  M.mat({ a: "paint", b: "rust", blend: 0.25, grime: 0.7, tint: [0.17, 0.175, 0.16] });
  surf(M, 48, 20, (u, v) => helmP(u * PI3 * 2, v, -18e-4), { inn: true, ku: 0.8, kv: 0.28 });
  M.mat({ a: "rust", b: "paint", blend: 0.35, grime: 0.3, tint: [0.3, 0.3, 0.28] });
  {
    const P2 = [];
    for (let i = 0; i <= 56; i++) P2.push(helmP(i / 56 * PI3 * 2, 1));
    M.tube(P2, 19e-4, 5, { cap: false });
  }
  for (const a of [-1.02, 1.02, PI3]) {
    const p = helmP(a, 0.735), n = [Math.sin(a), 0.18, -Math.cos(a)];
    M.xf(TRS2(p[0], p[1], p[2]), () => M.lathe([[52e-4, -1e-3], [46e-4, 12e-4], [26e-4, 24e-4], [0, 28e-4]].map(([r, y]) => [r, y]), 10));
    void n;
  }
  M.mat({ a: "burlap", b: "char", blend: 0.35, grime: 0.6, tint: [0.33, 0.24, 0.16] });
  for (const q of [false, true]) surf(M, 40, 2, (u, v) => {
    const a = u * PI3 * 2;
    return [Math.sin(a) * (0.1055 + (q ? -15e-4 : 0)), 0.03 + 0.034 * v, -Math.cos(a) * (0.1305 + (q ? -15e-4 : 0))];
  }, { inn: q });
  for (let i = 0; i < 8; i++) {
    const a0 = (i + 0.5) / 8 * PI3 * 2;
    surf(M, 4, 6, (u, v) => {
      const w = (0.04 - 0.024 * v * v) * (u - 0.5) * 2, a = a0 + w / 0.12, k = Math.sin((1 - v * 0.78) * PI3 / 2);
      return [Math.sin(a) * 0.1035 * k, 0.062 + 0.075 * Math.sin(v * PI3 / 2 * 0.95), -Math.cos(a) * 0.1285 * k];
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
  if (hole) for (const [a, v, r] of [[0.26, 0.6, 62e-4], [PI3 - 0.33, 0.63, 0.0105]]) {
    const p = helmP(a, v), q = helmP(a, v, 2e-3), n = new V2(Math.sin(a) / 0.1165, (p[1] - 0.052) / 0.0135 * 0.9, -Math.cos(a) / 0.1425).normalize(), t1 = new V2(0, 1, 0).cross(n).normalize(), t2 = n.clone().cross(t1), rr = rnd(r * 1e5 | 0), ring4 = (R2, h, o) => {
      const b = M.nv;
      for (let i = 0; i <= 14; i++) {
        const g = i / 14 * PI3 * 2, k = R2 * (1 + 0.18 * Math.sin(g * 3 + r * 900) + 0.1 * Math.sin(g * 7));
        M.v(...[0, 1, 2].map((c2) => p[c2] + t1.getComponent(c2) * Math.cos(g) * k + t2.getComponent(c2) * Math.sin(g) * k + n.getComponent(c2) * h), n.x, n.y, n.z, Math.cos(g) * 0.02, Math.sin(g) * 0.02, 1, o);
      }
      return b;
    };
    void q;
    void rr;
    M.mat({ a: "rust", tint: [0.62, 0.6, 0.56], grime: 0.05 });
    const A = ring4(r * 1.7, 4e-4, null), B = ring4(r * 1.05, r > 8e-3 ? 32e-4 : 12e-4, null);
    for (let i = 0; i < 14; i++) M.quad(A + i, A + i + 1, B + i + 1, B + i);
    M.mat({ a: "char", tint: [0.02, 0.02, 0.02], grime: 1 });
    const C2 = ring4(r, r > 8e-3 ? 3e-3 : 1e-3, null), c = M.v(p[0] + n.x * 1e-3, p[1] + n.y * 1e-3, p[2] + n.z * 1e-3, n.x, n.y, n.z, 0, 0, 1);
    for (let i = 0; i < 14; i++) M.tri(C2 + i, C2 + i + 1, c);
  }
  return M;
}
function jpMesh() {
  const M = new Mesh3(), T = [0.34, 0.315, 0.215], PF = [[0, 0.172], [0.03, 0.169], [0.058, 0.158], [0.082, 0.139], [0.1, 0.112], [0.11, 0.082], [0.115, 0.052], [0.117, 0.03], [0.121, 0.016], [0.13, 6e-3], [0.139, 0]], at2 = (v) => {
    const f = v * (PF.length - 1), i = Math.min(PF.length - 2, f | 0), u = f - i, h = (k) => {
      const p0 = PF[Math.max(0, i - 1)][k], p1 = PF[i][k], p2 = PF[i + 1][k], p3 = PF[Math.min(PF.length - 1, i + 2)][k];
      return 0.5 * (2 * p1 + (p2 - p0) * u + (2 * p0 - 5 * p1 + 4 * p2 - p3) * u * u + (3 * p1 - p0 - 3 * p2 + p3) * u * u * u);
    };
    return [Math.max(0, h(0)), h(1)];
  };
  const P2 = (u, v, off = 0) => {
    const [r, y] = at2(v), a = u * PI3 * 2, R2 = Math.max(0, r + off * (v > 0.1 ? 1 : 0));
    return [Math.sin(a) * R2, y + (v < 0.5 ? off : 0), -Math.cos(a) * R2 * 1.16];
  };
  M.mat({ a: "paint", b: "rust", grime: 0.5, tint: T });
  surf(M, 48, 28, (u, v) => P2(u, v), { o: (u, v) => ({ blend: cl3(0.14 + 0.6 * sm2(0.95, 1, v) + 0.5 * Math.max(0, fbm2(u * 17, v * 11, 9, 3) - 0.5) * 2.2), tint: T.map((t) => t * (0.9 + 0.2 * fbm2(u * 8, v * 6, 4, 2))), grime: 0.5 }), ku: 0.8, kv: 0.3 });
  M.mat({ a: "burlap", b: "char", blend: 0.4, grime: 0.7, tint: [0.26, 0.2, 0.14] });
  surf(M, 40, 16, (u, v) => P2(u, v * 0.94, -4e-3), { inn: true, ku: 0.8, kv: 0.3 });
  M.mat({ a: "rust", b: "paint", blend: 0.4, grime: 0.4, tint: [0.33, 0.31, 0.26] });
  {
    const Q = [];
    for (let i = 0; i <= 48; i++) Q.push(P2(i / 48, 1));
    M.tube(Q, 18e-4, 5, { cap: false });
  }
  M.mat({ a: "rust", tint: [0.62, 0.5, 0.24], grime: 0.25 });
  {
    const p = P2(0, 0.6), c = M.v(p[0], p[1], p[2] - 65e-4, 0, 0.3, -1, 0, 0);
    const S3 = [];
    for (let i = 0; i < 10; i++) {
      const a = i / 10 * PI3 * 2, r = i % 2 ? 56e-4 : 0.0135;
      S3.push(M.v(p[0] + Math.sin(a) * r, p[1] + Math.cos(a) * r * 0.96, p[2] - 22e-4 + (Math.cos(a) * r > 0 ? 35e-4 : -5e-4) * Math.abs(Math.cos(a)), Math.sin(a) * 0.6, 0.3 + Math.cos(a) * 0.6, -1, 0, 0));
    }
    for (let i = 0; i < 10; i++) M.tri(c, S3[i], S3[(i + 1) % 10]);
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
    const z = v * 1.55, [a, b] = hz(z), t = u * PI3 * 2;
    return [pw(Math.cos(t)) * a, pw(Math.sin(t)) * b - 0.01 * Math.sin(v * PI3), z];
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
  for (let l = 0; l < (half === 2 ? 1 : 3); l++) {
    const y = G2.y0 - 0.038 - (3 - l) * pt + 6e-3;
    if (l === 1) for (const s of [-1, 1]) for (let i = 0; i < 5; i++) add(6.62 + i * 0.8, y, zc + s * 0.235, 0);
    else for (let i = 0; i < 8; i++) add(6.48 + i * 0.505 + j(0.03), y + (l === 2 ? j(0.012) : 0), zc, PI3 / 2 + (r() < 0.5 ? PI3 : 0), { sx: 1.03 }, l === 2 && i > 0 && i < 7);
  }
  for (const [x, n] of [[6.42, 3], [10.08, 3]]) for (let l = 0; l < n; l++) add(x + j(0.05), l * 0.212 - 0.01, 53.28 + j(0.04), l % 2 ? PI3 / 2 : 0 + j(0.1), {}, false);
  const side = (xs, n, y0 = G2.y0 - 0.012) => {
    for (let l = 0; l < n; l++) for (const x of xs) add(x + j(0.03), y0 + l * 0.243, zc + j(0.03), PI3 / 2, { sy: 1.36 });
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
      else for (let x = x0; x <= x1; x += 0.505) add(x + j(0.04), y + j(0.02), zc + j(0.04), PI3 / 2);
    }
  } else if (half === 2) {
    for (const [x, y, z, ry, rx, rz] of [[6.45, 0.93, 53.86, 1.5, 0, 0], [6.5, 1.15, 53.86, 1.65, 0.04, 0.05], [10.02, 0.93, 53.86, 1.6, 0, 0], [10.35, 0, 53.05, 0.1, 0, 0], [10.05, -0.01, 52.35, 1.9, 0, 0.04], [6.35, -0.01, 52.55, 2.2, 0, 0], [8.9, 0, 54.9, 0.6, 0, 0], [9.7, 0, 55.2, 2, 0, 0]]) add(x, y, z, ry, { rx, rz });
    return M;
  } else {
    side([6.5], 2);
    side([9.98], 1);
    add(9.6, G2.y0 - 0.01, zc + 0.1, PI3 / 2 + 0.3, { rz: -0.12 });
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
    const P2 = [];
    for (let i = 0; i <= 12; i++) {
      const a = -1.35 + i / 12 * 2.7;
      P2.push([0.036 + 0.02 * Math.cos(a), 0.02 + 0.015 * Math.sin(a), 0]);
    }
    M.tube(P2, 22e-4, 6);
  }
  M.mat({ a: "char", tint: [0.1, 0.09, 0.08], grime: 0.9 });
  M.tube([[0, 0.068, 0], [6e-4, 0.082, 4e-4]], 34e-4, 7);
  return M;
}
function crateMesh(k = 1) {
  const M = new Mesh3(), W = 0.42 * k, H2 = 0.26 * k, D7 = 0.29 * k, r = rnd(8);
  for (const s of [-1, 1]) for (let i = 0; i < 4; i++) {
    const y0 = -H2 + i * H2 / 2 + 4e-3, y1 = -H2 + (i + 1) * H2 / 2 - 4e-3, t = 0.46 + 0.08 * r();
    M.mat({ a: "plank", grime: 0.5, wet: 0.4, tint: [t, t * 0.92, t * 0.78] });
    M.box([-W, y0, s * D7 - 0.01], [W, y1, s * D7 + 0.01], { bev: 3e-3 });
    M.box([s * W - 0.01, y0, -D7], [s * W + 0.01, y1, D7], { bev: 3e-3 });
  }
  for (let i = 0; i < 4; i++) {
    const z0 = -D7 + i * D7 / 2 + 4e-3, z1 = -D7 + (i + 1) * D7 / 2 - 4e-3, t = 0.48 + 0.06 * r();
    M.mat({ a: "plank", grime: 0.5, wet: 0.3, tint: [t, t * 0.92, t * 0.78] });
    M.box([-W, -H2 - 0.01, z0], [W, -H2 + 0.01, z1], { bev: 3e-3 });
    M.box([-W, H2 - 0.01, z0], [W, H2 + 0.01, z1], { bev: 3e-3 });
  }
  M.mat({ a: "timber", grime: 0.55, wet: 0.3, tint: [0.44, 0.39, 0.31] });
  for (const x of [-1, 1]) for (const z of [-1, 1]) M.box([x * (W - 0.05) - 0.035, -H2, z * (D7 + 0.02) - 0.012], [x * (W - 0.05) + 0.035, H2, z * (D7 + 0.02) + 0.012], { bev: 4e-3 });
  return M;
}
function stepsMesh(ST2 = STEPS) {
  const M = new Mesh3(), n = 7, h = (ST2.y0 - ST2.y1) / n, d = (ST2.z1 - ST2.z0) / n, r = rnd(17);
  for (let i = 0; i < n; i++) {
    const y = ST2.y0 - h * (i + 0.5), z = ST2.z0 + d * i;
    for (let q = 0; q < 2; q++) {
      const c = 0.4 + 0.05 * r(), x0 = ST2.x0 + q * (1.02 + 0.1 * (i % 2)), x1 = q ? ST2.x1 : ST2.x0 + 1.02 + 0.1 * (i % 2) - 6e-3;
      M.mat({ a: "ashlar", grime: 0.62, wet: cl3(0.15 + i * 0.13), tint: [c, c * 0.98, c * 0.94] });
      M.box([x0 + 4e-3, y - h - 0.12, z], [x1, y + (r() - 0.5) * 0.012, z + d + 0.05], { bev: 0.018, seg: 0.22 });
    }
  }
  M.mat({ a: "ashlar", grime: 0.7, wet: 0.9, tint: [0.34, 0.34, 0.32] });
  for (let q = 0; q < 3; q++) M.box([ST2.x0 - 0.02 + q * 0.69, ST2.y1 - 0.4, ST2.z1], [ST2.x0 - 0.02 + q * 0.69 + 0.68, ST2.y1 + (r() - 0.5) * 0.012, ST2.z2], { bev: 0.02, seg: 0.25 });
  M.mat({ a: "ashlar", b: "dirt", blend: 0.4, grime: 0.8, wet: 1, tint: [0.24, 0.25, 0.22] });
  M.box([ST2.x0 - 0.3, -4.6, ST2.z1], [ST2.x1 + 0.3, ST2.y1 - 0.38, ST2.z2 - 0.05], { bev: 0.02, seg: 0.5 });
  for (const s of [0, 1]) {
    const x0 = s ? ST2.x1 : ST2.x0 - 0.36, x1 = x0 + 0.36;
    for (let i = 0; i < 6; i++) {
      const z0 = 66 + i * 0.65, z1 = z0 + 0.645, top = i === 0 ? 0.92 : Math.max(ST2.y1 + 0.42, 0.78 - (z0 - 66) * 0.93);
      let y = -4.6;
      const cs = [-2.9, -1.9, -1, -0.2, 0.42];
      for (const e of [...cs.filter((c) => c < top - 0.12), top]) {
        const c = 0.36 + 0.07 * r();
        M.mat({ a: "ashlar", grime: 0.62, wet: cl3((-1.1 - y) * 1.3) * 0.95, tint: [c, c * 0.98, c * 0.94] });
        M.box([x0 + (r() - 0.5) * 0.01, y, z0], [x1, e - 4e-3, z1], { bev: 0.014, seg: 0.32 });
        y = e;
      }
    }
  }
  M.mat({ a: "rust", grime: 0.7, tint: [0.26, 0.22, 0.18] });
  M.lathe([[0.055, 0], [0.06, 0.3], [0.085, 0.33], [0.085, 0.38], [0.03, 0.41], [0, 0.41]], 12, { x: ST2.x1 - 0.18, y: ST2.y1, z: ST2.z2 - 0.2 });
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
    const P2 = [], n = 13 * 18;
    for (let i = 0; i <= n; i++) {
      const t = i / n, a = t * 13 * PI3 * 2 + ph, R2 = 0.155 * (1 + 0.1 * Math.sin(t * 31 + ph));
      P2.push([cx + Math.cos(a) * R2 + 0.02 * Math.sin(t * 9), 0.175 + Math.sin(a) * R2, 62.62 + t * 2.65]);
      if (i % 4 === 0) barb(P2.at(-1), r() * 3);
    }
    M.tube(P2, 26e-4, 4, { cap: false });
  }
  for (const y of [0.05, 0.3]) {
    const P2 = [];
    for (let i = 0; i <= 20; i++) P2.push([12.55 + 0.03 * Math.sin(i), y - 0.03 * Math.sin(i / 20 * PI3 * 2) ** 2, 62.6 + i / 20 * 2.7]);
    M.tube(P2, 28e-4, 4, { cap: false });
    for (let i = 1; i < 20; i++) barb(P2[i], i);
  }
  return M;
}
function womanParts() {
  const up = new Mesh3(), lo = new Mesh3(), C2 = [0.17, 0.17, 0.2], cl0 = (M, t = C2) => M.mat({ a: "burlap", grime: 0.75, tint: t });
  cl0(lo, [0.13, 0.13, 0.16]);
  for (const s of [-1, 1]) {
    lo.tube([[s * 0.1 - 0.02, 0.03, s * 0.12], [s * 0.06 + 0.05, 0.42, s * 0.11], [-0.02, 0.8, s * 0.08]], (k) => 0.058 + 0.03 * k, 8);
    lo.mat({ a: "char", tint: [0.1, 0.09, 0.08] });
    lo.tube([[s * 0.1 - 0.07, 0.03, s * 0.12], [s * 0.1 + 0.13, 0.03, s * 0.13]], 0.042, 7);
    cl0(lo, [0.13, 0.13, 0.16]);
  }
  cl0(up);
  up.tube([[-0.02, -0.06, 0], [0.02, 0.1, 0], [0.1, 0.3, 0], [0.21, 0.46, 0]], (k) => 0.15 - 0.012 * k + 0.018 * Math.sin(k * PI3), 12);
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
      const a = u * PI3 * 2, p = v * PI3, b = 1 + 0.18 * Math.max(0, -Math.cos(a)) * Math.sin(p);
      return [Math.cos(a) * Math.sin(p) * 0.098 * b, Math.cos(p) * 0.125 - 0.01, Math.sin(a) * Math.sin(p) * 0.094];
    }, { out: [0, 0, 0] });
    up.tube([[-0.05, -0.06, 0], [-0.12, -0.14, 0.01], [-0.13, -0.26, 0.02]], (k) => 0.05 * (1 - 0.6 * k), 7);
  });
  up.mat({ a: "plaster", tint: [0.3, 0.22, 0.17] });
  up.xf(TRS2(0.335, 0.585, 0), () => surf(up, 8, 8, (u, v) => {
    const a = u * PI3 * 2, p = v * PI3;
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
  const { ctx, scene, mats, fx, pt, R: R2, light: Lt, grp } = E, mat2 = mats.prop, dyn = mats.dyn, root = new Group();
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
  const gA = add(geo2(gapSacks(false)), mat2, root, "gap2"), gB = add(geo2(gapSacks(true)), mat2, root, "gap2half");
  gB.visible = false;
  let gC = null, in3 = 0;
  const gap = { half(v2 = true) {
    if (in3) v2 = in3 === 2 ? 2 : true;
    if (v2 === 2 && !gC) gC = add(geo2(gapSacks(2)), mat2, root, "gap2open");
    if (gC) gC.visible = v2 === 2;
    gA.visible = !v2;
    gB.visible = !!v2 && v2 !== 2;
    gap.isHalf = !!v2;
  }, isHalf: false };
  {
    const M = new Mesh3();
    drum(M, DRUM[0], 0, DRUM[2], { seed: 3 });
    add(geo2(M), mat2, root, "drum2");
  }
  const drumO = root.children.at(-1);
  const rick = (() => {
    const M = new Mesh3();
    M.xf(TRS2(RICK[0] - 0.35, 0.66, RICK[2] + 0.1, PI3 / 2 + 0.1), () => M.xf(TRS2(0, 0, 0, 0, 0, -PI3 / 2 - 0.07), () => rickshaw(M, 5)));
    return add(geo2(M), mat2, root, "rick2");
  })();
  const steps = add(geo2(stepsMesh()), mat2, root, "steps2"), wire2 = add(geo2(wireMesh()), mat2, root, "wire2");
  wire2.castShadow = false;
  steps.layers.enable(2);
  add(geo2(pierMesh()), mat2, root, "pier2");
  const lg = new Group();
  lg.position.set(...LAMP);
  root.add(lg);
  {
    const M = new Mesh3();
    brick(M, -0.132, 0, 2e-3, 0.03);
    brick(M, 0.131, 0, -4e-3, -0.05, [0.39, 0.21, 0.15]);
    add(geo2(M), mat2, lg, "bricks");
    const l = add(geo2(lampMesh()), mat2, lg, "lamp2");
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
  const cap2 = add(geo2(helmMesh(false)), dyn, root, "cap2"), CY = LAMP[1] + BRICK + 35e-4, cv = new V2();
  const lampO = { v: 1, k: 1, on(v2 = true) {
    lampO.v = in3 ? 0 : v2 === true ? 1 : +v2 || 0;
    cap2.visible = !in3;
    lampcap(lampO.k);
  }, get lit() {
    return lampO.v * lampO.k;
  } };
  const lampcap = (k) => {
    lampO.k = k = cl3(+k || 0);
    const a = -28 * PI3 / 180 * k;
    cap2.rotation.set(a, 0, 0);
    cv.set(0, 0, HB).applyEuler(cap2.rotation);
    cap2.position.set(LAMP[0] + cv.x, CY + cv.y, LAMP[2] - HB + cv.z);
  };
  const l1 = Lt.add({ p: [LAMP[0], 1.522, 53.8], c: [1, 0.5, 0.17], r: 3.6, k: 0, on: false, pri: 8 }), l2 = Lt.add({ p: [LAMP[0] + 0.1, 1.8, 53.3], c: [1, 0.52, 0.2], r: 3, k: 0, on: false, pri: 7 });
  let fk = 1;
  const keep2 = new Group();
  keep2.position.set(8.66, G2.y0 + 1e-3, 53.68);
  keep2.rotation.y = 2.55;
  const kt = keepTop(tLetter, mat2);
  keep2.add(kt);
  {
    const g = new BoxGeometry(0.118, 32e-4, 0.078), m = new MeshStandardNodeMaterial({ color: 11050114, roughness: 0.95 }), o = new Mesh(g, m);
    o.position.set(-0.02, 18e-4, -0.135);
    o.rotation.y = 0.35;
    o.castShadow = o.receiveShadow = true;
    keep2.add(o);
  }
  root.add(keep2);
  keep2.visible = false;
  const keepsake = (v2 = true) => {
    keep2.visible = !!v2;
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
  const BP = new Float32Array(BN * 3), BV = [], MX = new Matrix4(), Q = new Quaternion(), EU = new Euler(), S12 = new V2(1, 1, 1), v = new V2(), rb = rnd(5), cells = /* @__PURE__ */ new Map(), ck = (x, z) => Math.floor(x * 4) + "," + Math.floor(z * 4);
  let bn = 0, bw = 0;
  const bput = (i, x, y, z, sp) => {
    BP[i * 3] = x;
    BP[i * 3 + 1] = y;
    BP[i * 3 + 2] = z;
    if (sp) EU.set(rb() * 6, rb() * 6, rb() * 6);
    bi.setMatrixAt(i, MX.compose(v.set(x, y, z), Q.setFromEuler(EU), S12));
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
    const M = new Mesh3(), r = rnd(23), cone = (x, y, z, R3, H2, rz = 1) => {
      M.mat({ a: "beans", grime: 0.2, tint: [0.5, 0.48, 0.45] });
      surf(M, 20, 7, (u, v2) => {
        const a = u * PI3 * 2, k = R3 * v2 * (1 + 0.16 * Math.sin(a * 2 + z) + 0.09 * Math.sin(a * 5 + x * 9));
        return [x + Math.cos(a) * k, y + H2 * Math.pow(1 - v2, 1.3) - 6e-3 * v2, z + Math.sin(a) * k * rz];
      }, { out: [x, y - 1, z], ku: R3 * 3, kv: R3 });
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
    const o = add(geo2(M), mats.prop, root, "winbeans");
    o.castShadow = false;
  }
  const crate5 = (() => {
    const o = add(geo2(crateMesh()), dyn, root, "crate2");
    o.visible = false;
    o.layers.enable(2);
    const W = -2.6, A = [[7.4, 70.6], [8.2, 76], [9.4, 84], [10.2, 90]], at2 = (k) => {
      const f = cl3(k) * (A.length - 1), i = Math.min(A.length - 2, f | 0), u = f - i;
      return [lerp(A[i][0], A[i + 1][0], u), lerp(A[i][1], A[i + 1][1], u)];
    };
    let t = -1, h = -1, done = null;
    const pos = new V2(), splash = (x, z, s = 1) => {
      for (let i = 0; i < 9 * s; i++) pt.emit(0, { x: x + R2(-0.12, 0.12) * s, y: W + 0.02, z: z + R2(-0.12, 0.12) * s }, cv.set(R2(-0.5, 0.5) * s, R2(2.2, 5.2) * Math.sqrt(s), R2(-0.5, 0.5) * s), R2(0.5, 1), 0.09 * s, 0.42 * s, -9, 0.5, Math.random(), 0, 0.62);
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
          const k = 1 - Math.exp(-t * 0.32), [x, z] = at2(k / (1 - Math.exp(-9 * 0.32)) * 1), dip = Math.exp(-t * 1.6) * Math.cos(t * 5) * 0.35;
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
            splash(pos.x - 9 * (1 - k) + R2(-0.25, 0.25), pos.z - 2.2 * (1 - k) + R2(-0.35, 0.35), 1.1 + 0.4 * Math.random());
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
    const hull3 = add(geo2(M), mat2, g, "boat2_hull");
    hull3.layers.enable(2);
    const wo = new Group();
    wo.position.set(-2.3, 0.52, 0.06);
    g.add(wo);
    const [lo, up] = womanParts();
    add(geo2(lo), mat2, wo).layers.enable(2);
    const ub = new Group();
    ub.position.y = 0.8;
    wo.add(ub);
    add(geo2(up), mat2, ub).layers.enable(2);
    const C2 = new CatmullRomCurve3([[15.5, 109.2], [15.2, 106], [12.5, 99], [7, 91], [1, 82], [-0.6, 75.2], [2.2, 71.8], [6, 71.15]].map((p) => new V2(p[0], -2.6, p[1])), false, "centripetal", 0.5);
    let T = 0, yaw = 0, snap = true, last = 0, w0 = 0;
    const api2 = { g, pos: g.position, t: 0, show(v2 = true) {
      g.visible = !!v2;
      snap = true;
    }, get woman() {
      return wo;
    }, step(dt, t) {
      if (!g.visible) return;
      T = cl3(api2.t);
      const e = T;
      C2.getPointAt(e, v);
      const tg = C2.getTangentAt(cl3(e, 2e-3, 0.998)), back = T < last - 1e-6, moving = Math.abs(T - last) > 1e-6;
      if (moving) w0 = back ? 1 : 0;
      last = T;
      let y = Math.atan2(-tg.z, tg.x) + (w0 ? PI3 : 0);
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
  const HG = {}, hgeo = (k) => HG[k] || (HG[k] = geo2(k === "jp" ? jpMesh() : helmMesh(k === "cn_hole")));
  let sevenM = null;
  const linP = (a, s, o = 0) => {
    let k = 1, y = 0.031 + s;
    if (s > 0.031) {
      const v2 = (s - 0.031) / 0.112;
      k = Math.sin((1 - v2 * 0.78) * PI3 / 2);
      y = 0.062 + 0.075 * Math.sin(v2 * PI3 / 2 * 0.95) - 15e-4;
    }
    return [Math.sin(a) * (0.1012 - o) * k, y, -Math.cos(a) * (0.1262 - o) * k];
  };
  const backG = () => {
    const M = new Mesh3();
    M.mat({ a: "burlap", b: "char", blend: 0.3, grime: 0.5, tint: [0.36, 0.26, 0.17] });
    surf(M, 26, 12, (u, v2) => {
      const e = 1 + 0.03 * Math.sin(u * 23) + 0.02 * Math.sin(u * 41 + 1), a = PI3 + (u - 0.5) * 1.36 * (1 - 0.12 * v2);
      return linP(a, -2e-3 + v2 * 0.104 * e, 6e-4 * Math.sin(u * 31) * v2);
    }, { inn: true, ku: 0.17, kv: 0.11 });
    M.mat({ a: "char", tint: [0.1, 0.075, 0.05] });
    for (let i = 0; i < 13; i++) {
      const a = PI3 + (i / 12 - 0.5) * 1.26, p = linP(a, 35e-4, 6e-4), q = linP(a + 0.045, 35e-4, 6e-4);
      M.tube([p, q], 7e-4, 4);
    }
    return geo2(M);
  };
  const sevenG = () => {
    const g = new PlaneGeometry(1, 1, 14, 10), P2 = g.attributes.position, N = g.attributes.normal;
    for (let i = 0; i < P2.count; i++) {
      const u = P2.getX(i) + 0.5, w = P2.getY(i) + 0.5, a = PI3 + (u - 0.5) * 0.7, q = linP(a, 0.015 + w * 0.074, 9e-4);
      P2.setXYZ(i, ...q);
      N.setXYZ(i, -Math.sin(a) * 0.9, -0.4, Math.cos(a) * 0.9);
    }
    return g;
  };
  const seven = () => {
    if (!sevenM) {
      const c = document.createElement("canvas");
      c.width = c.height = 256;
      const x = c.getContext("2d"), rr = rnd(77), S3 = [[[14, 126], [70, 118], [150, 102], [242, 76]], [[112, 14], [109, 70], [108, 130], [114, 180], [136, 220], [176, 232], [214, 224], [232, 204], [238, 168]]];
      for (const Z of S3) for (let k = 0; k < 1500; k++) {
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
    const M = new Mesh3(), r = rnd(41), W = 0.205, D7 = 0.125, H2 = 0.15, T = 0.011, wood2 = (k = 1) => {
      const t = (0.4 + 0.07 * r()) * k;
      M.mat({ a: "plank", b: "paint", blend: 0.16, grime: 0.55, tint: [t * 0.98, t * 0.9, t * 0.7] });
    };
    for (const s of [-1, 1]) for (let i = 0; i < 2; i++) {
      const y0 = 0.012 + i * (H2 - 0.012) / 2 + 1e-3, y1 = 0.012 + (i + 1) * (H2 - 0.012) / 2 - 1e-3;
      wood2();
      M.box([-W, y0, s > 0 ? D7 - T : -D7], [W, y1, s > 0 ? D7 : -D7 + T], { bev: 46e-4 });
      wood2();
      M.box([s > 0 ? W - T : -W, y0, -D7 + T], [s > 0 ? W : -W + T, y1, D7 - T], { bev: 46e-4 });
    }
    wood2(0.9);
    M.box([-W, 0, -D7], [W, 0.012, D7], { bev: 46e-4 });
    M.mat({ a: "timber", grime: 0.6, tint: [0.36, 0.31, 0.23] });
    for (const s of [-1, 1]) M.box([s * (W + 7e-3) - 7e-3, 0.085, -0.045], [s * (W + 7e-3) + 7e-3, 0.11, 0.045], { bev: 46e-4 });
    wood2(0.72);
    M.box([-W + T, 0.012, -4e-3], [W - T, 0.112, 4e-3], { bev: 0 });
    for (let i = 1; i < 5; i++) {
      const x = -W + T + i * (2 * W - 2 * T) / 5;
      M.box([x - 3e-3, 0.012, -D7 + T], [x + 3e-3, 0.112, D7 - T], { bev: 0 });
    }
    M.xf(TRS2(0, H2 + 4e-3, D7 - 4e-3, 0, 0, 0), () => M.xf([1, 0, 0, 0, 0, Math.cos(1.25), Math.sin(1.25), 0, 0, -Math.sin(1.25), Math.cos(1.25), 0, 0, 0, 0, 1], () => {
      for (let i = 0; i < 3; i++) {
        wood2(1.04);
        M.box([-W - 3e-3, 0, -2 * D7 - 4e-3 + i * (2 * D7 + 4e-3) / 3 + 1e-3], [W + 3e-3, 0.012, -2 * D7 - 4e-3 + (i + 1) * (2 * D7 + 4e-3) / 3 - 1e-3], { bev: 46e-4 });
      }
      M.mat({ a: "timber", grime: 0.6, tint: [0.34, 0.29, 0.22] });
      for (const x of [-0.13, 0.13]) M.box([x - 0.016, -0.011, -2 * D7 + 0.02], [x + 0.016, 0, -0.02], { bev: 0 });
    }));
    M.mat({ a: "rust", b: "paint", blend: 0.45, grime: 0.4, tint: [0.2, 0.2, 0.19] });
    for (const x of [-0.13, 0.13]) M.box([x - 0.013, H2 - 0.028, D7 - 1e-3], [x + 0.013, H2 + 6e-3, D7 + 3e-3], { bev: 0 });
    M.box([-0.014, H2 - 0.045, -D7 - 3e-3], [0.014, H2 - 0.012, -D7 + 1e-3], { bev: 0 });
    const mag = (x, z, l, a) => M.xf(TRS2(x, 0.013, z, a, 0, l), () => {
      M.mat({ a: "paint", b: "rust", blend: 0.22, grime: 0.35, tint: [0.135, 0.14, 0.15] });
      const P2 = [];
      for (let i = 0; i <= 6; i++) {
        const t = i / 6;
        P2.push([t * 0.15, 0.01 * Math.sin(t * 1.5)]);
      }
      for (let i = 0; i < 6; i++) {
        const [y0, c0] = P2[i], [y1, c1] = P2[i + 1];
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
  const magbox = add(geo2(magMesh()), dyn, root, "magbox2");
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
      const u = cl3(s.t / s.T), w = (1 - u) ** 1.35;
      s.a += s.dir * (17 * w) * dt;
      s.b += s.dir * (7.5 * w + 0.25 * (1 - u)) * dt;
      const tl = 0.3 * w + 0.1 + 0.05 * Math.sin(s.t * 9) * w;
      s.i.rotation.set(0, s.a, 0);
      s.i.quaternion.premultiply(Q.setFromAxisAngle(cv.set(Math.cos(s.b), 0, Math.sin(s.b)), PI3 - tl));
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
    const g = new Group(), o = new Mesh(HG.pole || (HG.pole = geo2(poleMesh())), dyn);
    o.castShadow = o.receiveShadow = true;
    g.add(o);
    g.name = "pole";
    return g;
  };
  const api = { root, gap, lamp: lampO, cap: cap2, lampcap, keepsake, beans, crate: crate5, magbox, boat, helmet, spin, spinClear, pole, drum: drumO, rickshaw: rick, steps, wire: wire2, lights: { l1, l2 } };
  lampcap(1);
  function state(s, c) {
    s = c.as3 || s;
    on = !!c.ch2;
    name = s;
    in3 = c.ch3 ? s === "sun" ? 2 : 1 : 0;
    root.visible = on;
    l1.on = l2.on = on;
    gap.half(s === "sun" ? 2 : s === "rain" || !!c.ch3);
    rick.visible = s !== "sun";
    boat.show(false);
    boat.t = 0;
    crate5.stop();
    magbox.visible = false;
    beans.clear();
    spinClear();
    keepsake(false);
    lampO.on(on && s !== "dusk" && s !== "rain");
    lampcap(s === "rain" ? 0 : 1);
    lg.visible = !c.ch3;
    if (c.ch3) {
      lampO.v = 0;
      cap2.visible = false;
    }
  }
  function update(dt, t) {
    if (!on) return;
    beanStep(dt);
    crate5.step(dt, t);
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

// src/props/ch3desk.js
var D2 = DESK;
var FH2 = FH;
var PI4 = Math.PI;
function deskTop() {
  const y1 = FH2 + D2.h, y0 = y1 - 0.042, r = 0.011, prof = [];
  const arc = (cz, cy, a0, a1) => {
    for (let i = 0; i <= 5; i++) {
      const a = a0 + (a1 - a0) * i / 5;
      prof.push([cz + Math.cos(a) * r, cy + Math.sin(a) * r, Math.cos(a), Math.sin(a)]);
    }
  };
  arc(D2.z0 + r, y0 + r, PI4 * 1.5, PI4);
  arc(D2.z0 + r, y1 - r, PI4, PI4 / 2);
  arc(D2.z1 - r, y1 - r, PI4 / 2, 0);
  arc(D2.z1 - r, y0 + r, 0, -PI4 / 2);
  const P2 = [], N = [], I = [], n = prof.length, XS = [D2.x0, D2.x0 + 4e-3, D2.x1 - 4e-3, D2.x1];
  for (let k = 0; k < 4; k++) {
    const e = k === 0 || k === 3 ? 4e-3 : 0;
    for (const [z, y, nz2, ny] of prof) {
      P2.push(XS[k], y - ny * e, z - nz2 * e);
      N.push(k === 0 ? -0.6 : k === 3 ? 0.6 : 0, ny, nz2);
    }
  }
  for (let k = 0; k < 3; k++) for (let i = 0; i < n; i++) {
    const a = k * n + i, b = k * n + (i + 1) % n, c = a + n, d = b + n;
    I.push(a, b, c, b, d, c);
  }
  for (const [k, s] of [[0, -1], [3, 1]]) {
    const o = P2.length / 3;
    for (let i = 0; i < n; i++) {
      P2.push(P2[(k * n + i) * 3], P2[(k * n + i) * 3 + 1], P2[(k * n + i) * 3 + 2]);
      N.push(s, 0, 0);
    }
    for (let i = 1; i < n - 1; i++) s < 0 ? I.push(o, o + i + 1, o + i) : I.push(o, o + i, o + i + 1);
  }
  const g = new BufferGeometry();
  g.setAttribute("position", new Float32BufferAttribute(P2, 3));
  g.setAttribute("normal", new Float32BufferAttribute(N, 3));
  g.setAttribute("uv", new Float32BufferAttribute(new Float32Array(P2.length / 3 * 2), 2));
  g.setIndex(I);
  return g;
}
function deskMat() {
  const m = new MeshStandardNodeMaterial({ roughness: 0.4, metalness: 0 });
  m.name = "desk3";
  const T = (x, y) => texture(MACRO, vec2(x, y)), W = (D2.z1 - D2.z0) / 6;
  const pn = property("vec4", "dkN");
  m.colorNode = Fn(() => {
    const p = positionGeometry, X2 = p.x.toVar(), Z = p.z.sub(D2.z0).add(float(FH2 + D2.h).sub(p.y)).toVar(), i = floor(Z.div(W)).toVar(), h = hash(i.add(3)).toVar(), h2 = hash(i.add(41)).toVar(), q = Z.sub(i.mul(W)).toVar(), big = T(X2.mul(0.31).add(h.mul(3.7)), Z.mul(1.1).add(h2)).toVar();
    const c = q.sub(W / 2).add(h.sub(0.5).mul(0.16)), xc = X2.sub(D2.x0).sub(h2.mul(2.8)), rr = c.mul(c).add(xc.mul(xc).mul(11e-4)).add(2e-5).sqrt(), ph = rr.mul(118).add(big.r.mul(3.4)).add(big.g.mul(1.5)).toVar(), f = fract(ph).toVar(), ring4 = pow(f, 2.4).mul(smoothstep(1, 0.9, f)).toVar();
    const f1 = T(X2.mul(0.62).add(h), Z.mul(15.1)).toVar(), f2 = T(X2.mul(1.9).add(h2), Z.mul(43)).toVar(), fine = f1.a.mul(0.6).add(f2.a.mul(0.4)).toVar(), pore = smoothstep(0.6, 0.86, T(X2.mul(3.7).add(h.mul(5)), Z.mul(71)).a).mul(smoothstep(0.3, 0.62, ring4.add(f1.r.mul(0.5)))).toVar();
    const col = mix(vec3(0.196, 0.106, 0.05), vec3(0.05, 0.024, 0.012), ring4.mul(0.8).add(fine.sub(0.5).mul(1.35)).add(0.14).clamp(0, 1)).toVar();
    col.mulAssign(mix(float(0.8), float(1.16), h));
    col.mulAssign(big.g.sub(0.5).mul(0.42).add(1));
    col.mulAssign(pore.mul(-0.72).add(1));
    const top = smoothstep(0.5, 0.9, normalWorldGeometry.y).toVar(), rough = float(0.27).add(T(X2.mul(0.9), Z.mul(1.3)).g.sub(0.5).mul(0.34)).add(fine.sub(0.5).mul(0.16)).toVar();
    const ex = X2.sub(22.62), n2 = T(X2.mul(1.7), Z.mul(2.3)).g.mul(0.6).add(f1.a.mul(0.4)).toVar(), wr = smoothstep(0.4, 0.62, smoothstep(0.34, 0.02, Z).mul(0.52).add(smoothstep(0.75, 0.15, abs(ex)).mul(smoothstep(0.42, 0, Z)).mul(0.22)).add(n2.sub(0.5).mul(0.75)).add(smoothstep(0.1, 0, X2.sub(D2.x0).min(float(D2.x1).sub(X2))).mul(0.25))).toVar(), lum = dot(col, vec3(0.3, 0.59, 0.11));
    col.assign(mix(col, mix(vec3(lum), col, 0.72).mul(1.42).add(vec3(0.03, 0.024, 0.017)).mul(fine.mul(0.5).add(0.72)), wr.mul(0.8)));
    rough.assign(mix(rough, float(0.66), wr));
    const ringAt = (x, z, R2, k, a) => {
      const d = vec2(X2.sub(x), Z.add(D2.z0).sub(z)).length(), e = smoothstep(42e-4, 6e-4, abs(d.sub(R2))).mul(smoothstep(0.3, 0.62, T(X2.mul(3.1).add(a), Z.mul(3.3)).g));
      col.mulAssign(e.mul(top).mul(k).oneMinus());
      rough.subAssign(e.mul(top).mul(0.1));
    };
    ringAt(23.12, 52.02, 0.036, 0.55, 0.1);
    ringAt(23.155, 52.055, 0.036, 0.42, 0.5);
    ringAt(22.24, 52.66, 0.04, 0.5, 0.7);
    ringAt(23.62, 52.58, 0.037, 0.45, 0.9);
    const ink = (x, z, R2) => {
      const v = vec2(X2.sub(x).mul(0.62), Z.add(D2.z0).sub(z)), d = v.length().add(f1.a.sub(0.5).mul(0.01)).add(big.a.sub(0.5).mul(6e-3));
      const e = smoothstep(R2, R2 * 0.72, d).mul(top);
      col.assign(mix(col, vec3(0.01, 0.011, 0.02), e.mul(0.88)));
      rough.assign(mix(rough, float(0.42), e));
    };
    ink(23.93, 52.68, 0.017);
    ink(23.975, 52.655, 5e-3);
    ink(23.9, 52.73, 4e-3);
    ink(22.76, 51.98, 6e-3);
    ink(22.735, 51.962, 25e-4);
    for (const [x, z] of [[22.17, 51.875], [22.225, 51.872], [23.31, 51.88], [24.12, 51.873]]) {
      const e = smoothstep(85e-4, 45e-4, vec2(X2.sub(x), Z.add(D2.z0).sub(z).mul(0.42)).length().add(f2.a.sub(0.5).mul(3e-3)));
      col.assign(mix(col, vec3(0.012, 9e-3, 7e-3), e.mul(0.92)));
      rough.assign(mix(rough, float(0.8), e));
    }
    const scr = (cell, w, s) => {
      const g = vec2(X2, Z).div(cell).add(s), id = floor(g), l = fract(g).sub(0.5), r1 = hash(id.x.add(id.y.mul(37)).add(s * 7 + 900)).toVar(), a = r1.mul(23.1), y = l.x.mul(sin(a)).add(l.y.mul(cos(a))).sub(r1.sub(0.5).mul(0.3)), x = l.x.mul(cos(a)).sub(l.y.mul(sin(a)));
      return smoothstep(w / cell, w / cell * 0.2, abs(y.add(sin(x.mul(9)).mul(0.012)))).mul(smoothstep(0.36, 0.2, abs(x))).mul(smoothstep(0.45, 0.6, fract(r1.mul(91.7))));
    };
    const sc = max(scr(0.17, 11e-4, 1.3), scr(0.093, 7e-4, 4.1).mul(0.7)).mul(top).toVar();
    col.assign(mix(col, col.mul(1.7).add(vec3(0.03, 0.022, 0.014)), sc.mul(0.55)));
    rough.addAssign(sc.mul(0.2));
    const gp = smoothstep(13e-4, 4e-4, min(q, float(W).sub(q))).mul(smoothstep(0.02, 0.04, Z));
    col.mulAssign(gp.mul(0.8).oneMinus());
    rough.addAssign(gp.mul(0.4));
    const du = smoothstep(0.55, 1.35, Z).mul(top).mul(T(X2.mul(2.2), Z.mul(2)).a.mul(0.5).add(0.5)).mul(0.16);
    col.assign(mix(col, vec3(0.19, 0.165, 0.13), du));
    rough.assign(mix(rough, float(0.8), du.mul(2.4).min(1)));
    pn.assign(vec4(rough.clamp(0.16, 0.95), fine.sub(0.5).add(pore.mul(-0.6)).add(sc.mul(-0.5)), wr, gp));
    return vec4(col, 1);
  })();
  m.roughnessNode = pn.x;
  m.aoNode = pn.w.mul(-0.6).add(1);
  m.normalNode = Fn(() => {
    const n = normalWorldGeometry.toVar();
    n.assign(normalize(n.add(vec3(pn.y.mul(0.035), 0, pn.y.mul(-0.13)).mul(n.y.max(0)))));
    return cameraViewMatrix.mul(vec4(n, 0)).xyz.normalize();
  })();
  return m;
}
function paperTex() {
  const N = 1024, H2 = N / 2, c = document.createElement("canvas");
  c.width = c.height = N;
  const g = c.getContext("2d");
  let sd = 7;
  const r = () => {
    sd = sd * 16807 % 2147483647;
    return sd / 2147483647;
  }, F = (s, b = "") => g.font = `${b} ${s}px DA,"Songti SC",serif`;
  const paper = (x, y, w, h, a, n = 900) => {
    g.fillStyle = a;
    g.fillRect(x, y, w, h);
    for (let i = 0; i < n; i++) {
      g.globalAlpha = 0.02 + 0.05 * r();
      g.fillStyle = r() < 0.6 ? "#5a4326" : "#fff6df";
      const q = 2 + r() * r() * 46;
      g.beginPath();
      g.ellipse(x + r() * w, y + r() * h, q, q * (0.4 + r() * 0.6), r() * 3, 0, 7);
      g.fill();
    }
    g.globalAlpha = 1;
  }, col = (t2, x, y, s, cl16, a = 0.86) => {
    F(s);
    g.fillStyle = cl16;
    g.textAlign = "center";
    for (const ch of t2) {
      g.globalAlpha = a * (0.72 + 0.28 * r());
      g.save();
      g.translate(x + (r() - 0.5) * s * 0.1, y);
      g.rotate((r() - 0.5) * 0.09);
      g.fillText(ch, 0, 0);
      g.restore();
      y += s * (1 + 0.06 * r());
    }
    g.globalAlpha = 1;
    return y;
  };
  paper(0, 0, H2, H2, "#cdbd97");
  g.strokeStyle = "#a8402e";
  g.globalAlpha = 0.62;
  g.lineWidth = 1.6;
  for (let i = 0; i <= 12; i++) {
    g.beginPath();
    g.moveTo(20 + i * 39.4, 36);
    g.lineTo(20 + i * 39.4 + (r() - 0.5), 492);
    g.stroke();
  }
  for (const y of [36, 96, 330, 492]) {
    g.lineWidth = y === 36 || y === 492 ? 3 : 1.6;
    g.beginPath();
    g.moveTo(20, y);
    g.lineTo(493, y);
    g.stroke();
  }
  g.globalAlpha = 1;
  const A = ["\u9EC4\u8C46", "\u9762\u7C89", "\u6850\u6CB9", "\u725B\u76AE", "\u4E1D\u8327", "\u9EC4\u8C46", "\u6742\u7CAE", "\u68C9\u7EB1", "\u751F\u4E1D", "\u9EC4\u8C46", "\u9762\u7C89", "\u6850\u6CB9"], NU = "\u4E00\u4E8C\u4E09\u56DB\u4E94\u516D\u4E03\u516B\u4E5D\u5341\u767E";
  for (let i = 0; i < 12; i++) {
    const x = 20 + (11.5 - i) * 39.4;
    if (i > 8 && r() < 0.6) continue;
    col(A[i], x, 76, 23, "#1c1a20");
    let t2 = "";
    for (let k = 0; k < 3 + (r() * 3 | 0); k++) t2 += NU[r() * 11 | 0];
    col(t2 + "\u5305", x, 126, 25, "#1c1a20");
    let u = "";
    for (let k = 0; k < 2 + (r() * 3 | 0); k++) u += NU[r() * 10 | 0];
    col(u, x, 362, 24, "#23202a");
  }
  g.save();
  g.translate(96, 420);
  g.rotate(-0.1);
  g.strokeStyle = "#b02a1c";
  g.globalAlpha = 0.72;
  g.lineWidth = 5;
  g.strokeRect(-30, -30, 60, 60);
  F(25);
  g.fillStyle = "#b02a1c";
  g.textAlign = "center";
  g.fillText("\u56DB\u884C", 0, -3);
  g.fillText("\u4ED3\u5E93", 0, 23);
  g.restore();
  g.globalAlpha = 1;
  paper(H2, 0, H2, H2, "#d3c6a2");
  g.fillStyle = "#7a2418";
  F(30);
  g.textAlign = "center";
  g.fillText("\u56DB\u884C\u50A8\u84C4\u4F1A\u4ED3\u5E93\u7528\u7B3A", H2 + H2 / 2, 52);
  g.fillRect(H2 + 30, 66, H2 - 60, 2);
  g.globalAlpha = 0.4;
  for (let i = 0; i < 9; i++) g.fillRect(H2 + 46 + i * 52.5, 80, 1.4, 408);
  g.globalAlpha = 1;
  ["\u5EFF\u516D\u65E5\u591C", "\u5B58\u6808\u9EC4\u8C46\u4E09\u767E\u5305", "\u5373\u65E5\u5C01\u4ED3", "\u94A5\u5319\u4EA4\u95E8\u623F", "\u5404\u6237\u6682\u52FF\u63D0\u8D27"].forEach((t2, i) => col(t2, H2 + H2 - 74 - i * 52.5, 122 + (i ? 18 : 0), 35, "#15141a"));
  paper(0, H2, H2, H2, "#b7a67c", 1300);
  g.save();
  g.beginPath();
  g.rect(0, H2, H2, H2);
  g.clip();
  g.globalAlpha = 0.3;
  for (let k = 0; k < 26; k++) {
    g.save();
    g.translate(40 + r() * 430, H2 + 30 + r() * 450);
    g.rotate((r() - 0.5) * 0.8);
    g.scale(-1, 1);
    F(20 + r() * 22);
    g.fillStyle = "#1b2038";
    g.fillText(["\u9EC4\u8C46", "\u4E09\u767E", "\u6536\u8BAB", "\u9648", "\u5EFF\u516D", "\u9762\u7C89", "\u4ED3", "\u4E5D\u5341", "\u6C88"][r() * 9 | 0], 0, 0);
    g.restore();
  }
  for (let k = 0; k < 16; k++) {
    g.globalAlpha = 0.1 + 0.3 * r();
    g.fillStyle = "#171a2c";
    const x = r() * H2, y = H2 + r() * H2, q = 2 + r() * r() * 17;
    g.beginPath();
    for (let a = 0; a <= 12; a++) {
      const u = a / 12 * 6.283, m = q * (0.8 + 0.4 * r());
      g.lineTo(x + Math.cos(u) * m, y + Math.sin(u) * m);
    }
    g.fill();
  }
  g.globalAlpha = 0.24;
  g.strokeStyle = "#4a2c12";
  g.lineWidth = 5;
  g.beginPath();
  g.arc(372, H2 + 350, 62, 0.5, 5.6);
  g.stroke();
  g.restore();
  g.globalAlpha = 1;
  paper(H2, H2, H2, H2, "#b9ab86");
  g.fillStyle = "#17150f";
  F(76);
  g.textAlign = "center";
  g.save();
  g.translate(H2 + 455, H2 + 92);
  g.fillText("\u7533", 0, 0);
  g.fillText("\u5831", 0, 82);
  g.restore();
  F(37);
  [..."\u95F8\u5317\u6FC0\u6218"].forEach((t2, i) => g.fillText(t2, H2 + 372, H2 + 58 + i * 42));
  F(25);
  [..."\u5B64\u519B\u636E\u5B88\u56DB\u884C\u4ED3\u5E93"].forEach((t2, i) => g.fillText(t2, H2 + 328, H2 + 44 + i * 27));
  g.globalAlpha = 0.72;
  for (let x = 0; x < 24; x++) for (let b = 0; b < 3; b++) {
    if (b === 0 && x > 18 || b === 1 && x < 9 && 0) continue;
    const X2 = H2 + 18 + x * (b ? 20.4 : 16), y0 = H2 + [24, 276, 398][b], n = [29, 13, 11][b];
    if (b === 0 && X2 > H2 + 300) continue;
    for (let k = 0; k < n; k++) {
      g.fillRect(X2 + (r() - 0.5) * 1.4, y0 + k * 8.2, 5.5 + r() * 2.5, 1.3);
      g.fillRect(X2 + 1 + r() * 3, y0 + k * 8.2 + 2.4, 1.3 + r() * 4, 1.2);
      g.fillRect(X2 + (r() - 0.5), y0 + k * 8.2 + 4.4, 4 + r() * 4, 1.2);
    }
  }
  g.globalAlpha = 1;
  g.fillStyle = "#6b6049";
  g.fillRect(H2 + 24, H2 + 278, 150, 104);
  for (let k = 0; k < 150; k++) {
    g.fillStyle = ["#2a251b", "#8f8263", "#413a2b"][r() * 3 | 0];
    g.globalAlpha = 0.4;
    g.fillRect(H2 + 24 + r() * 138, H2 + 278 + r() * 88, 4 + r() * 22, 3 + r() * 14);
  }
  g.globalAlpha = 1;
  const t = new CanvasTexture(c);
  t.colorSpace = SRGBColorSpace;
  t.anisotropy = 8;
  t.name = "desk3_paper";
  return t;
}
var SH = [[2, 22.62, 52.09, 0.02, 0.62, 0.4, 9e-4, 0], [3, 24.02, 52.86, 0.24, 0.4, 0.44, 1e-3, 0.01], [0, 23.4, 52.9, -0.18, 0.27, 0.3, 12e-4, 6e-3], [0, 23.44, 52.87, 0.1, 0.27, 0.3, 3e-3, 0.012], [1, 23.05, 52.98, 0.3, 0.19, 0.24, 12e-4, 7e-3], [1, 22.12, 52.8, -0.42, 0.19, 0.24, 12e-4, 0.014], [0, 22.16, 52.74, 0.16, 0.25, 0.28, 34e-4, 0.01]];
function papersGeo() {
  const P2 = [], U = [], I = [];
  SH.forEach(([k, x, z, a, w, h, y, cu], q) => {
    const NX = 10, NZ = 10, o = P2.length / 3, c = Math.cos(a), s = Math.sin(a);
    for (let j = 0; j <= NZ; j++) for (let i = 0; i <= NX; i++) {
      const u = i / NX - 0.5, v = j / NZ - 0.5, lx = u * w, lz = v * h, cr = Math.max(0, u * (q % 2 ? 1 : -1) + v * (q % 3 ? 1 : -1) - 0.52) / 0.48, ly = y + cu * (cr * cr * 3.2 + 0.1 * Math.sin(u * 7 + q) * Math.cos(v * 5 + q * 2) + 0.1);
      P2.push(x + lx * c + lz * s, FH2 + D2.h + ly, z - lx * s + lz * c);
      U.push((k % 2 + 4e-3 + (1 - i / NX) * 0.992) / 2, (1 - (k >> 1) + 4e-3 + j / NZ * 0.992) / 2);
    }
    for (let j = 0; j < NZ; j++) for (let i = 0; i < NX; i++) {
      const A = o + j * (NX + 1) + i, B = A + 1, C2 = A + NX + 1, E = C2 + 1;
      I.push(A, C2, B, B, C2, E);
    }
  });
  const g = new BufferGeometry();
  g.setAttribute("position", new Float32BufferAttribute(P2, 3));
  g.setAttribute("uv", new Float32BufferAttribute(U, 2));
  g.setIndex(I);
  g.computeVertexNormals();
  return g;
}
function paperMat() {
  const m = new MeshStandardNodeMaterial({ roughness: 0.9, side: DoubleSide }), t = paperTex();
  m.name = "paper3";
  m.colorNode = Fn(() => {
    const c = texture(t, uv$1()).rgb.toVar(), n = texture(MACRO, positionGeometry.xz.mul(5.3)).toVar(), e = fract(uv$1().mul(2)), b = min(min(e.x, float(1).sub(e.x)), min(e.y, float(1).sub(e.y)));
    return c.mul(c.mul(0.25).add(0.75)).mul(n.g.sub(0.5).mul(0.2).add(0.9)).mul(smoothstep(0, 0.05, b.add(n.a.sub(0.5).mul(0.03))).mul(0.24).add(0.76));
  })();
  return m;
}

// src/world/rel/gen/debris.js
var sub3 = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
var dot2 = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
var nz = (v) => {
  const l = Math.hypot(...v) || 1;
  return v.map((q) => q / l);
};
var boxF = (x, y, z) => {
  const P2 = (a, b, c) => [a * x, b * y, c * z];
  return [[[1, 0, 0], [[1, -1, 1], [1, -1, -1], [1, 1, -1], [1, 1, 1]]], [[-1, 0, 0], [[-1, -1, -1], [-1, -1, 1], [-1, 1, 1], [-1, 1, -1]]], [[0, 1, 0], [[-1, 1, 1], [1, 1, 1], [1, 1, -1], [-1, 1, -1]]], [[0, -1, 0], [[-1, -1, -1], [1, -1, -1], [1, -1, 1], [-1, -1, 1]]], [[0, 0, 1], [[-1, -1, 1], [1, -1, 1], [1, 1, 1], [-1, 1, 1]]], [[0, 0, -1], [[1, -1, -1], [-1, -1, -1], [-1, 1, -1], [1, 1, -1]]]].map(([n, v]) => ({ n, v: v.map((q) => P2(...q)), k: 0 }));
};
function clip(F, n, d, k = 1) {
  const out = [], cap2 = [];
  for (const f of F) {
    const v = [], m = f.v.length;
    for (let i = 0; i < m; i++) {
      const a = f.v[i], b = f.v[(i + 1) % m], da = dot2(a, n) - d, db = dot2(b, n) - d;
      if (da <= 0) v.push(a);
      if (da < 0 && db > 0 || da > 0 && db < 0) {
        const t = da / (da - db), p = [0, 1, 2].map((q) => a[q] + (b[q] - a[q]) * t);
        v.push(p);
        cap2.push(p);
      }
    }
    if (v.length > 2) out.push({ ...f, v });
  }
  const u = [];
  for (const p of cap2) if (!u.some((q) => Math.hypot(...sub3(p, q)) < 1e-5)) u.push(p);
  if (u.length > 2) {
    const c = [0, 1, 2].map((q) => u.reduce((s, p) => s + p[q], 0) / u.length), e = nz(sub3(u[0], c)), g = cross2(n, e);
    u.sort((p, q) => Math.atan2(dot2(sub3(p, c), g), dot2(sub3(p, c), e)) - Math.atan2(dot2(sub3(q, c), g), dot2(sub3(q, c), e)));
    out.push({ n, v: u, k });
  }
  return out;
}
var draw = (M, F, mats, r, soft = 0.18) => {
  const o = [r() * 3, r() * 3];
  for (const f of F) {
    M.mat(mats[f.k] || mats[0]);
    const W = worldUV(f.n), c = [0, 1, 2].map((q) => f.v.reduce((s, p) => s + p[q], 0) / f.v.length), id = f.v.map((p) => {
      const w = W(p), e = nz(sub3(p, c));
      return M.v(...p, f.n[0] + e[0] * soft, f.n[1] + e[1] * soft, f.n[2] + e[2] * soft, w[0] + o[0], w[1] + o[1], 1);
    });
    for (let i = 1; i < id.length - 1; i++) M.tri(id[0], id[i], id[i + 1]);
  }
};
var rdir = (r) => {
  const b = r.r(-1, 1), a = r() * 6.283, c = Math.sqrt(1 - b * b);
  return [c * Math.cos(a), b, c * Math.sin(a)];
};
var GREY = [0.3, 0.3, 0.295];
var RED = [0.355, 0.222, 0.182];
var MORT = [0.335, 0.32, 0.295];
var bk = (col, o = {}) => ({ a: "stucco", b: "broken", blend: 0.34, grime: 0.66, dust: 0.24, tint: col, ...o });
var brk = (col, o = {}) => ({ a: "broken", grime: 0.35, dust: 0.26, tint: col.map((c) => c * 1.12), ...o });
var mk = (f) => {
  const M = new Mesh2();
  f(M);
  return M.finish();
};
function brickM(M, r, col, half) {
  let F = boxF(0.118, 0.0262, 0.0565);
  if (half) {
    const s = r() < 0.5 ? -1 : 1;
    F = clip(F, nz([s, r.r(-0.35, 0.35), r.r(-0.55, 0.55)]), r.r(-0.012, 0.03));
    if (r() < 0.7) F = clip(F, nz([s, r.r(-1.2, 1.2), r.r(-1, 1)]), r.r(0, 0.03));
  }
  for (let i = 0, n = half ? 2 : 3; i < n; i++) {
    const c = [r() < 0.5 ? -1 : 1, r() < 0.5 ? -1 : 1, r() < 0.5 ? -1 : 1], q = nz([c[0] * r.r(0.5, 1), c[1] * r.r(0.6, 1.6), c[2] * r.r(0.5, 1.1)]);
    F = clip(F, q, dot2(q, [c[0] * 0.118, c[1] * 0.0262, c[2] * 0.0565]) - r.r(8e-3, 0.026));
  }
  draw(M, F, [bk(col), brk(col)], r, 0.12);
  if (r() < 0.45) {
    const G3 = clip(clip(boxF(r.r(0.05, 0.1), 7e-3, 0.048), nz([1, 0.2, r.r(-0.6, 0.6)]), r.r(0.02, 0.06)), nz([-1, 0.2, r.r(-0.6, 0.6)]), r.r(0.02, 0.06)).map((f) => ({ ...f, v: f.v.map((p) => [p[0], p[1] + 0.031, p[2]]) }));
    draw(M, G3, [brk(MORT), brk(MORT)], r);
  }
}
function stoneM(M, r, s, n, mats, flat = 0.72) {
  let F = boxF(s * 0.5, s * 0.5 * flat, s * 0.5 * r.r(0.62, 1));
  for (let i = 0; i < n; i++) {
    const d = rdir(r);
    F = clip(F, d, s * 0.5 * r.r(0.5, 0.8) * (1 - 0.25 * Math.abs(d[1])));
  }
  draw(M, F, mats, r, 0.22);
}
function wallChunk(M, r, { w = 0.8, h = 0.55, th = 0.24, lay = "greybrick", plaster = 0.5, seed = 1 } = {}) {
  const bw = 0.12, bh = 0.063158, na = Math.max(3, Math.round(w / bw)), ny = Math.max(3, Math.round(h / bh)), g = new Uint8Array(na * ny), O3 = (i, j) => i >= 0 && i < na && j >= 0 && j < ny && g[j * na + i];
  for (let j = 0; j < ny; j++) {
    const o = j & 1;
    for (let i = -o; i < na; i += 2) {
      const x = (i + 1) / na * 2 - 1, y = (j + 0.5) / ny * 2 - 1, q = Math.pow(Math.abs(x), 1.7) + Math.pow(Math.abs(y), 1.7) + (hash2(i, Math.floor(j / 2), seed) - 0.5) * 0.75 + (fbm(x * 1.7 + seed, y * 1.7, seed, 2) - 0.5) * 1.1;
      if (q < 0.92) {
        for (const k of [i, i + 1]) if (k >= 0 && k < na) g[j * na + k] = 1;
      }
    }
  }
  for (let j = 1; j < ny - 1; j++) for (let i = 1; i < na - 1; i++) if (!O3(i - 1, j) && !O3(i + 1, j)) g[j * na + i] = 0;
  const X2 = (i) => (i - na / 2) * bw, Y = (j) => (j - ny / 2) * bh, u0 = Math.floor(r() * 10) * 0.24 + na / 2 * bw, v0 = Math.floor(r() * 8) * 4 * bh + ny / 2 * bh, col = lay === "greybrick" ? GREY : RED, F = { a: lay, b: "plaster", blend: 0.12, grime: 0.45, dust: 0.2 };
  const uvf = (m) => (p) => [m * p[0] + u0, p[1] + v0];
  for (let j = 0; j < ny; j++) for (let i = 0; i < na; i++) {
    if (!O3(i, j)) continue;
    let n = 1;
    if (!(i && O3(i - 1, j) && i % 5)) {
      while (O3(i + n, j) && (i + n) % 5) n++;
      M.mat(F);
      M.patch([X2(i), Y(j), th / 2], [n * bw, 0, 0], [0, bh, 0], 1, 1, null, uvf(1));
      M.patch([X2(i + n), Y(j), -th / 2], [-n * bw, 0, 0], [0, bh, 0], 1, 1, null, uvf(-1));
    }
    const e = (hash2(i, j, seed + 3) - 0.5) * 0.03, nw = Math.round(th / 0.12), hd = hash2(i >> 1, j, seed + 21) < 0.4, side = (X0, dir, O0) => {
      for (let q = 0; q < nw; q++) {
        const run = hd && q < nw - 1 ? 2 : 1, h1 = hash2(i * 7 + q, j, seed + 8), tn = h1 < 0.3 ? MORT : col, k = 0.8 + 0.45 * hash2(i * 3 + q, j, seed + 5), a = -th / 2 + q * 0.12, b = a + run * 0.12, tl = (hash2(i + q * 5, j, seed + 6) - 0.5) * 0.6, nn = nz([dir, (hash2(i, j + q * 9, seed + 7) - 0.5) * 0.6, tl]);
        M.mat({ a: h1 < 0.3 ? "broken" : "render", b: "broken", blend: 0.25, grime: 0.35, dust: 0.25, tint: tn.map((c) => c * k) });
        const f = () => ({ n: nn });
        dir > 0 ? M.patch([X0, Y(j), b], [0, 0, a - b], [0, bh, 0], 1, 1, f) : M.patch([X0, Y(j), a], [0, 0, b - a], [0, bh, 0], 1, 1, f);
        q += run - 1;
      }
    };
    if (!O3(i + 1, j)) side(X2(i + 1), 1);
    if (!O3(i - 1, j)) side(X2(i), -1);
    for (const [q, up] of [[j + 1, 1], [j - 1, -1]]) if (!O3(i, q)) for (let w2 = 0; w2 < nw; w2++) {
      const k = 0.8 + 0.45 * hash2(i >> 1, j * 5 + w2, seed + 15), h1 = hash2(i >> 1, j + w2 * 9, seed + 18), z0 = -th / 2 + w2 * 0.12, nn = nz([(hash2(i, j + w2, seed + 17) - 0.5) * 0.5, up, (hash2(i + w2, j, seed + 16) - 0.5) * 0.5]), f = () => ({ n: nn });
      M.mat(h1 < 0.4 ? { a: "broken", grime: 0.3, dust: 0.3, tint: MORT } : { a: "render", b: "broken", blend: 0.3, grime: 0.35, dust: 0.3, tint: col.map((c) => c * k) });
      up > 0 ? M.patch([X2(i), Y(j + 1), z0 + 0.12], [bw, 0, 0], [0, 0, -0.12], 1, 1, f) : M.patch([X2(i), Y(j), z0], [bw, 0, 0], [0, 0, 0.12], 1, 1, f);
    }
  }
  if (r() < plaster) {
    const nx = Math.max(3, Math.round(w / 0.13)), n2 = Math.max(3, Math.round(h / 0.13)), z = th / 2, val = (x, y) => fbm(x * 3 + seed * 2, y * 3, seed, 2) - 0.4 - 0.3 * Math.max(Math.abs(x) / (w / 2), Math.abs(y) / (h / 2)), at2 = (x, y) => O3(Math.floor(x / bw + na / 2), Math.floor(y / bh + ny / 2));
    M.mat({ a: "plaster", b: "broken", grime: 0.55, dust: 0.08, tint: [0.4, 0.385, 0.355] });
    for (let j = 0; j < n2; j++) for (let i = 0; i < nx; i++) {
      const a = -w / 2 + i * w / nx, b = -h / 2 + j * h / n2, c = a + w / nx, d = b + h / n2;
      if (val((a + c) / 2, (b + d) / 2) < 0 || ![[a, b], [c, b], [c, d], [a, d]].every((q2) => at2(...q2))) continue;
      const J = (x, y) => [x + (hash2(x * 50, y * 50, seed) - 0.5) * 0.05, y + (hash2(x * 50, y * 50, seed + 1) - 0.5) * 0.05];
      const q = [J(a, b), J(c, b), J(c, d), J(a, d)];
      M.quad(...q.map((p) => M.v(p[0], p[1], z + 0.017, 0, 0, 1, p[0] + u0, p[1] + v0)));
      for (let k = 0; k < 4; k++) {
        const p = q[k], s = q[(k + 1) % 4], n = [s[1] - p[1], -(s[0] - p[0]), 0.02];
        M.quad(M.v(p[0], p[1], z + 0.017, ...n, p[0], p[1]), M.v(p[0], p[1], z, ...n, p[0], p[1] - 0.02), M.v(s[0], s[1], z, ...n, s[0], s[1] - 0.02), M.v(s[0], s[1], z + 0.017, ...n, s[0], s[1]));
      }
    }
  }
}
function tileM(M, r, brkn) {
  const R2 = 0.085, A = 1.15, L = 0.18, t = 0.01, n = 4, cut = (i) => brkn ? L * (0.35 + 0.5 * Math.abs(vnoise(i * 1.3 + r() * 0, brkn * 3.1, 1))) : L;
  M.mat({ a: "render", b: "dirt", blend: 0.2, grime: 0.5, dust: 0.3, tint: [0.185, 0.19, 0.2] });
  const P2 = (i, z, o) => {
    const a = -A + 2 * A * i / n;
    return [Math.sin(a) * (R2 + o), Math.cos(a) * (R2 + o) - R2 * 0.55, z];
  }, N = (i, s) => {
    const a = -A + 2 * A * i / n;
    return [Math.sin(a) * s, Math.cos(a) * s, 0];
  };
  for (const s of [1, -1]) for (let i = 0; i < n; i++) {
    const o = s > 0 ? t : 0, q = [[i, 0], [i + 1, 0], [i + 1, cut(i + 1)], [i, cut(i)]].map(([k, z]) => M.v(...P2(k, z - L / 2, o), ...N(k, s), k * 0.05, z));
    s > 0 ? M.quad(q[1], q[0], q[3], q[2]) : M.quad(...q);
  }
  M.mat(brk([0.3, 0.3, 0.31]));
  for (let i = 0; i < n; i++) for (const e of [0, 1]) {
    const z = (k) => e ? cut(k) - L / 2 : -L / 2, nn = [0, 0, e ? 1 : -1], q = [P2(i, z(i), 0), P2(i + 1, z(i + 1), 0), P2(i + 1, z(i + 1), t), P2(i, z(i), t)].map((p) => M.v(...p, ...nn, p[0], p[1]));
    e ? M.quad(...q) : M.quad(q[1], q[0], q[3], q[2]);
  }
}
function flakeM(M, r, s) {
  const n = 6 + Math.floor(r() * 3), t = 9e-3, P2 = [];
  for (let i = 0; i < n; i++) {
    const a = (i + r.r(-0.3, 0.3)) / n * 6.283, q = s * r.r(0.55, 1) * 0.5;
    P2.push([Math.cos(a) * q, Math.sin(a) * q * 0.8]);
  }
  const w = P2.map((p) => 0.02 * (vnoise(p[0] * 9, p[1] * 9, s * 9) - 0.5));
  for (const u of [1, -1]) {
    M.mat(u > 0 ? { a: "plaster", b: "broken", blend: 0.2, grime: 0.6, dust: 0.08, tint: [0.35, 0.335, 0.305] } : brk(MORT));
    const c = M.v(0, u * t, 0, 0, u, 0, 0, 0), id = P2.map((p, i) => M.v(p[0], u * t + w[i], p[1], p[0] * 0.6, u, p[1] * 0.6, p[0], p[1]));
    for (let i = 0; i < n; i++) {
      const a = id[i], b = id[(i + 1) % n];
      u > 0 ? M.tri(c, b, a) : M.tri(c, a, b);
    }
  }
  M.mat(brk(MORT));
  for (let i = 0; i < n; i++) {
    const j = (i + 1) % n, a = P2[i], b = P2[j], N = [b[1] - a[1], 0, -(b[0] - a[0])];
    M.quad(M.v(a[0], -t + w[i], a[1], ...N, 0, 0), M.v(a[0], t + w[i], a[1], ...N, 0, 0.02), M.v(b[0], t + w[j], b[1], ...N, 0.1, 0.02), M.v(b[0], -t + w[j], b[1], ...N, 0.1, 0));
  }
}
function stickM(M, r, L, w, h, { burnt = 0.7, seed = 1 } = {}) {
  const n = L > 0.6 || w > 0.04 ? 5 : 3, k = w > 0.04 ? 6 : 4, G3 = [], S3 = n === 5 ? [0, 0.26, 0.56, 1 - Math.min(0.12, 0.26 / L), 1 - Math.min(0.06, 0.11 / L), 1] : [0, 0.5, 1 - Math.min(0.14, 0.14 / L), 1];
  const G0 = r.r(-0.05, 0.05) * Math.min(L, 0.6 + L * 0.28);
  for (let i = 0; i <= n; i++) {
    const s = S3[i], tq = r.r(0.7, 1), tp = i === n ? 0.66 + 0.3 * tq : i === n - 1 ? 0.88 + 0.12 * tq : 1, ring4 = [];
    for (let j = 0; j < k; j++) {
      const a = (j + 0.5) / k * 6.283, c = Math.cos(a), d = Math.sin(a), sq = 1 / Math.max(Math.abs(c), Math.abs(d)) * 0.86;
      const q = 0.84 + 0.3 * vnoise(s * L * 4, j * 2.3, seed);
      ring4.push([(s - 0.5) * L + (i === 0 ? r.r(-0.1, 0.02) : i === n ? r.r(-1, 0.8) * Math.min(0.15, L * 0.09) : 0), d * sq * h * 0.5 * tp * q + G0 * 4 * s * (1 - s), c * sq * w * 0.5 * tp * q]);
    }
    G3.push(ring4);
  }
  const id = [];
  for (let i = 0; i <= n; i++) {
    const s = S3[i], b = i / n > 1 - burnt ? 1 : 0;
    M.mat(b ? { a: "char", b: "timber", blend: 0.06, grime: 0.6, dust: 0.05, tint: [0.34, 0.32, 0.31] } : { a: "timber", b: "char", blend: 0.35, grime: 0.6, tint: [0.36, 0.31, 0.26] });
    id.push(Array.from({ length: k + 1 }, (_, j) => {
      const p = G3[i][j % k], c = [(s - 0.5) * L, G0 * 4 * s * (1 - s), 0];
      return M.v(...p, 0, p[1] - c[1], p[2], p[0], j / k * (w + h) * 2);
    }));
  }
  for (let i = 0; i < n; i++) for (let j = 0; j < k; j++) M.quad(id[i][j], id[i][j + 1], id[i + 1][j + 1], id[i + 1][j]);
  for (const e of [0, 1]) {
    const g = G3[e ? n : 0], c = [0, 1, 2].map((q2) => g.reduce((s, p) => s + p[q2], 0) / k);
    c[0] += e ? 0.02 : -0.05 * r();
    M.mat(e ? { a: "char", grime: 0.5 } : { a: "timber", grime: 0.35, tint: [0.52, 0.44, 0.33] });
    const m = M.v(...c, e ? 1 : -1, 0, 0, 0, 0), q = g.map((p, i) => M.v(...p, e ? 1 : -1, 0, 0, p[1] * 2, p[2] * 2));
    for (let j = 0; j < k; j++) {
      const a = q[j], b = q[(j + 1) % k];
      e ? M.tri(m, a, b) : M.tri(m, b, a);
    }
  }
  if (burnt < 0.95) for (let i = 0; i < 4; i++) {
    const z = r.r(-0.4, 0.4) * w, y = r.r(-0.4, 0.4) * h, l = r.r(0.05, 0.16);
    M.mat({ a: "timber", grime: 0.3, tint: [0.56, 0.48, 0.36] });
    const x = -L / 2 + 0.02;
    const a = M.v(x, y - 0.012, z, 0, 0, 1, 0, 0), b = M.v(x, y + 0.012, z, 0, 0.5, 1, 0, 0.03), c = M.v(x - l, y + r.r(-0.02, 0.02), z + r.r(-0.02, 0.02), 0, 0, 1, l, 0);
    M.tri(a, b, c);
    M.tri(c, b, a);
  }
}
function gritM(M, r, s, n) {
  for (let i = 0; i < n; i++) {
    const a = r() * 6.283, q = s * Math.pow(r(), 0.65), z = 0.012 + 0.034 * Math.pow(r(), 2.2);
    M.xf(TRS(Math.cos(a) * q, z * 0.22, Math.sin(a) * q, r() * 6.28, r.r(-0.4, 0.4), r.r(-0.4, 0.4)), () => {
      const u = r(), c = (u < 0.34 ? GREY : u < 0.5 ? RED : u < 0.92 ? MORT : [0.12, 0.12, 0.12]).map((v) => v * r.r(0.8, 1.15));
      let F = boxF(z * r.r(0.7, 1.1), z * r.r(0.35, 0.6), z * r.r(0.5, 0.9));
      F = clip(F, nz([r.r(-1, 1), r.r(0.2, 1), r.r(-1, 1)]), z * r.r(0.35, 0.6));
      F = F.filter((f) => f.n[1] > -0.7);
      draw(M, F, [brk(c), brk(c)], r, 0.2);
    });
  }
}
var set = (n, s0, f) => Array.from({ length: n }, (_, i) => mk((M) => f(M, rng(s0 + i * 37), i)));
var P = null;
var protos = () => P || (P = {
  brick: set(6, 101, (M, r, i) => brickM(M, r, i % 3 === 2 ? RED : GREY, false)),
  bat: set(8, 301, (M, r, i) => brickM(M, r, i % 4 === 3 ? RED : GREY, true)),
  stone: set(7, 501, (M, r, i) => stoneM(M, r, 0.17, 7, [brk(MORT, { a: i % 3 ? "broken" : "render" }), brk(MORT)], r.r(0.55, 0.85))),
  big: set(5, 601, (M, r, i) => stoneM(M, r, 0.42, 11, [{ a: "render", b: "broken", blend: 0.3, grime: 0.5, dust: 0.3, tint: [0.35, 0.335, 0.31] }, brk(MORT)], r.r(0.5, 0.75))),
  flake: set(6, 701, (M, r) => flakeM(M, r, r.r(0.2, 0.46))),
  tile: set(5, 801, (M, r, i) => tileM(M, r, i < 2 ? 0 : i)),
  stick: set(5, 901, (M, r, i) => stickM(M, r, r.r(0.45, 1), r.r(0.05, 0.09), r.r(0.05, 0.1), { burnt: r.r(0.3, 1), seed: i })),
  lath: set(4, 951, (M, r, i) => stickM(M, r, r.r(0.5, 1.1), r.r(0.022, 0.034), 0.012, { burnt: r.r(0.1, 0.6), seed: i + 9 })),
  grit: set(5, 1001, (M, r) => gritM(M, r, 0.3, 6)),
  wall: set(8, 1101, (M, r, i) => wallChunk(M, r, { w: r.r(0.55, 1.15), h: r.r(0.36, 0.72), th: i % 3 === 2 ? 0.36 : 0.24, lay: i % 4 === 3 ? "redbrick" : "greybrick", plaster: 0.65, seed: i * 7 + 3 }))
});
function put(M, kind, x, y, z, r, { s = 1, yaw = null, rx = null, rz = null, c = 1, tilt = 0.45 } = {}) {
  const L = protos()[kind], g = L[Math.floor(r() * L.length)], k = c * r.r(0.82, 1.14);
  M.add(g, TRS(x, y, z, yaw ?? r() * 6.283, rx ?? r.r(-tilt, tilt), rz ?? r.r(-tilt, tilt), s), { tint: [k, k * 0.99, k * 0.97] });
}
var HY = { brick: 0.024, bat: 0.024, stone: 0.045, big: 0.1, flake: 8e-3, tile: 0.02, stick: 0.03, lath: 8e-3, grit: 0, wall: 0.13 };
function strew(M, x, y, z, r, big = 0.1, o = {}) {
  const u = r(), k = u < big * 0.28 ? "wall" : u < big * 0.62 ? "big" : u < big ? "stick" : (() => {
    const v = r();
    return v < 0.24 ? "bat" : v < 0.36 ? "brick" : v < 0.6 ? "stone" : v < 0.71 ? "flake" : v < 0.8 ? "tile" : v < 0.86 ? "lath" : "grit";
  })();
  const flat = k === "wall", s = k === "wall" ? r.r(0.75, 1.1) : k === "big" ? r.r(0.7, 1.25) : k === "stone" ? r.r(0.5, 1.3) : r.r(0.85, 1.12);
  put(M, k, x, y + HY[k] * s * r.r(0.35, 0.95), z, r, { s, tilt: k === "grit" ? 0.03 : k === "flake" || k === "lath" ? 0.16 : 0.42, ...flat ? { rx: Math.PI / 2 * (r() < 0.5 ? 1 : -1) + r.r(-0.3, 0.3), rz: r.r(-0.2, 0.2) } : {}, ...o });
  return k;
}

// src/world/rel/gen/house.js
var FH3 = FH;
var WIN = [...WINDOWS.w2, ...WINDOWS.w3];
var LAMPS = [
  // 油灯 [x,y,z,强度]
  [11.9, 1.52, 21.2, 1],
  [18.9, 2.62, 31.4, 0.9],
  [5.6, 1.72, 43.2, 0.75],
  [21.2, 1.9, 14.6, 0.55],
  [14.9, FH3 + 1.02, 41.6, 1],
  [8.3, FH3 + 1.02, 20.6, 0.8],
  [12.2, 2 * FH3 + 0.86, 34.8, 0.7]
];
var sackVar = [];
var sv = (k, lod) => {
  const key = k + "_" + lod;
  return sackVar[key] || (sackVar[key] = (lod === 0 ? sackMesh(k + 1, 14, 11) : lod === -1 ? sackMesh(k + 1, 19, 13) : lod === 1 ? sackMesh(k + 1, 11, 8) : sackMesh(k + 1, 9, 7)).finish());
};
var addCull = (M, g, T, tint, inn) => {
  const n = g.pos.length / 3, W = new Float32Array(n * 3), id = new Int32Array(n).fill(-1);
  for (let i = 0; i < n; i++) {
    const x = g.pos[i * 3], y = g.pos[i * 3 + 1], z = g.pos[i * 3 + 2];
    W[i * 3] = T[0] * x + T[4] * y + T[8] * z + T[12];
    W[i * 3 + 1] = T[1] * x + T[5] * y + T[9] * z + T[13];
    W[i * 3 + 2] = T[2] * x + T[6] * y + T[10] * z + T[14];
  }
  const keep2 = [];
  for (let t = 0; t < g.idx.length; t += 3) {
    const [a, b, c] = [g.idx[t], g.idx[t + 1], g.idx[t + 2]];
    if ([a, b, c].every((i) => inn(W[i * 3], W[i * 3 + 1], W[i * 3 + 2]))) continue;
    keep2.push(a, b, c);
  }
  const q = { pos: [], nor: [], uv: [], a0: [], a1: [], tint: [], idx: [] };
  for (const i of keep2) {
    if (id[i] < 0) {
      id[i] = q.pos.length / 3;
      q.pos.push(g.pos[i * 3], g.pos[i * 3 + 1], g.pos[i * 3 + 2]);
      q.uv.push(g.uv[i * 2], g.uv[i * 2 + 1]);
      for (const k of ["nor", "a0", "a1", "tint"]) for (let m = 0; m < 4; m++) q[k].push(g[k][i * 4 + m]);
    }
    q.idx.push(id[i]);
  }
  M.add(q, T, { tint });
};
var putSacks = (M, x0, z0, x1, z1, y0, h, seed, lod = 0, o = {}) => {
  const T = stackSacks(x0, z0, x1, z1, y0, h, seed, o), I = 0.21, core = x1 - x0 > 0.8 && z1 - z0 > 0.8 && h > 0.5, top = y0 + h - h / Math.max(1, Math.round(h / 0.205)) * (o.open ? 2.1 : 1.15), inn = core ? (x, y, z) => x > x0 + I + 0.02 && x < x1 - (o.front ? -9 : I + 0.02) && z > z0 + I + 0.02 && z < z1 - I - 0.02 && y < top : () => false;
  T.forEach((t, i) => {
    const r = hash2(i, seed, 3), c = 0.4 + 0.2 * hash2(i, seed, 5), old = hash2(i, seed, 8) < 0.14 ? 0.78 : 1;
    addCull(M, sv(Math.floor(r * 8), lod), t, [c * 2 * old, c * (1.95 + 0.08 * r) * old, c * (1.8 + 0.26 * r) * old], inn);
  });
  if (core && top > y0 + 0.1) {
    M.mat({ a: "burlap", grime: 0.9, tint: [0.1, 0.095, 0.085] });
    M.box([x0 + I, y0, z0 + I], [o.front ? x1 : x1 - I, top, z1 - I], { bev: 0, skip: "y-" });
  }
  return T.length;
};
var beanLeak = (M, x, y, z, nx, nz2, h, seed = 1) => {
  const r = rng(seed * 91 + 3), R2 = r.r(0.26, 0.4), H2 = R2 * 0.55, n = 18, m = 6, id = [];
  M.mat({ a: "beans", grime: 0.2, tint: [0.5, 0.48, 0.45] });
  const Y = (q, a) => H2 * Math.pow(1 - q, 1.25) * (0.85 + 0.3 * vnoise(q * 4 + seed, a * 1.6, seed)) - 4e-3, P2 = (q, a) => {
    const k = R2 * q * (1 + 0.22 * Math.sin(a * 2 + seed));
    return [x + Math.cos(a) * k, y + Y(q, a), z + Math.sin(a) * k];
  };
  for (let i = 0; i <= m; i++) for (let j = 0; j <= n; j++) {
    const a = j / n * 6.2832, q = i / m, p = P2(q, a), s = H2 / R2 * 1.1;
    M.v(...p, Math.cos(a) * s * (q > 0.05 ? 1 : 0), 1, Math.sin(a) * s * (q > 0.05 ? 1 : 0), p[0], p[2]);
  }
  const b = M.nv - (m + 1) * (n + 1);
  for (let i = 0; i < m; i++) for (let j = 0; j < n; j++) {
    const a = b + i * (n + 1) + j;
    M.quad(a, a + 1, a + n + 2, a + n + 1);
  }
  for (let i = 0; i < 26; i++) {
    const a = r() * 6.283, q = R2 * r.r(0.9, 2.1), s = 45e-4;
    M.xf(TRS(x + Math.cos(a) * q, y + 2e-3, z + Math.sin(a) * q, r() * 6), () => M.box([-s, 0, -s], [s, s * 1.4, s], { bev: 0, skip: "y-" }));
  }
};
function coil2(M, x, y, z, R2 = 0.24) {
  M.mat({ a: "rope", grime: 0.5, tint: [0.46, 0.42, 0.36] });
  const P2 = [];
  for (let i = 0; i <= 110; i++) {
    const a = i / 110 * 6.283 * 5.5, k = i / 110;
    P2.push([x + Math.cos(a) * (R2 + 0.03 * Math.sin(a * 1.3)), y + 0.02 + k * 0.12 + 8e-3 * Math.sin(a * 3), z + Math.sin(a) * (R2 + 0.03 * Math.cos(a * 1.7))]);
  }
  P2.push([x + 0.5, y + 0.02, z + 0.2], [x + 0.8, y + 0.015, z + 0.05]);
  M.tube(P2, 0.014, 6);
}

// src/world/rel/gen/sack3.js
var cl4 = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
var sm3 = (a, b, x) => {
  const t = cl4((x - a) / (b - a));
  return t * t * (3 - 2 * t);
};
var lerp2 = (a, b, k) => a + (b - a) * k;
var C = 0.045;
var KIND = [{ L: 0.84, W: 0.5, H: 0.225, c: [0.5, 0.485, 0.445] }, { L: 0.78, W: 0.47, H: 0.245, c: [0.55, 0.525, 0.47] }, { L: 0.9, W: 0.52, H: 0.205, c: [0.455, 0.435, 0.39] }, { L: 0.8, W: 0.5, H: 0.23, tie: 1, c: [0.51, 0.48, 0.42] }, { L: 0.7, W: 0.46, H: 0.17, slack: 1, c: [0.47, 0.455, 0.42] }, { L: 0.86, W: 0.48, H: 0.235, c: [0.42, 0.405, 0.375] }, { L: 0.76, W: 0.52, H: 0.215, c: [0.58, 0.555, 0.5] }, { L: 0.82, W: 0.46, H: 0.2, slack: 0.6, tie: 1, c: [0.46, 0.42, 0.345] }];
var Pile = class {
  constructor(M, { x0, x1, z0, z1, y0 = 0, seed = 1, lod = 0, pad = 0.6 }) {
    Object.assign(this, { M, x0, x1, z0, z1, y0, seed, lod });
    this.r = rng(seed * 7331 + 17);
    this.gx = x0 - pad;
    this.gz = z0 - pad;
    this.nx = Math.ceil((x1 - x0 + pad * 2) / C) + 1;
    this.nz = Math.ceil((z1 - z0 + pad * 2) / C) + 1;
    this.h = new Float32Array(this.nx * this.nz).fill(y0);
    this.n = 0;
    this.last = null;
  }
  at(x, z) {
    const i = cl4((x - this.gx) / C, 0, this.nx - 1.001), j = cl4((z - this.gz) / C, 0, this.nz - 1.001), a = i | 0, b = j | 0, u = i - a, v = j - b, n = this.nx, h = this.h;
    return lerp2(lerp2(h[b * n + a], h[b * n + a + 1], u), lerp2(h[b * n + n + a], h[b * n + n + a + 1], u), v);
  }
  // 放一只。load 上头还压着几层(0 = 最上头);show=false 只占地方不画
  lay({ x, z, yaw = 0, L, W, H: H2, k = null, load = 0.6, show = true, wet = null, c = 1, roll = 0, y = null, nu, nv, ink = null, hole = false, tie, slack, sink = 1 }) {
    const r = this.r, id = this.n++, sd = this.seed * 13.7 + id * 3.31, K2 = KIND[k ?? r() * KIND.length | 0];
    L ??= K2.L * r.r(0.93, 1.07);
    W ??= K2.W * r.r(0.94, 1.07);
    H2 ??= K2.H * r.r(0.92, 1.1);
    tie ??= !!K2.tie;
    slack ??= K2.slack || 0;
    const lod = this.lod;
    nu ??= [28, 20, 12][lod];
    nv ??= [22, 18, 10][lod];
    const ca = Math.cos(yaw), sa = Math.sin(yaw), Lh = L / 2, Wh = W / 2, G3 = (u, w) => [x + u * ca + w * sa, z - u * sa + w * ca];
    const S3 = [];
    for (let i = -4; i <= 4; i++) for (let j = -2; j <= 2; j++) S3.push(this.at(...G3(i / 4 * Lh * 0.86, j / 2 * Wh * 0.8)));
    S3.sort((a, b) => b - a);
    let m = 0;
    const q = Math.ceil(S3.length * 0.62);
    for (let i = 0; i < q; i++) m += S3[i] / q;
    if (y != null) m = y;
    const lo = m - 0.11, hi = m + 0.045, sup = (X2, Z) => {
      let s = 0;
      for (const [a, b, w] of [[0, 0, 0.16], [0.1, 0, 0.12], [-0.1, 0, 0.12], [0, 0.1, 0.12], [0, -0.1, 0.12], [0.07, 0.07, 0.09], [-0.07, 0.07, 0.09], [0.07, -0.07, 0.09], [-0.07, -0.07, 0.09]]) s += w * cl4(this.at(X2 + a, Z + b), lo, hi);
      return s;
    };
    const flat = cl4(load), p1 = lerp2(4.2, 5.6, r()), q1 = slack ? 2.1 : lerp2(2.7, 3.7, flat), nn = lerp2(2.4, 3.9, flat), fat = r.r(-0.09, 0.09), bow = r.r(-0.045, 0.045), wob = r.r(-0.5, 0.5), hh = H2 * lerp2(1.08, 0.94, flat), prof = (u) => {
      const a = Math.abs(u);
      let w = Math.pow(Math.max(0, 1 - Math.pow(a, p1)), 1 / p1), h = Math.pow(Math.max(0, 1 - Math.pow(a, q1 * 1.25)), 1 / q1);
      if (tie && u > 0) {
        const k2 = sm3(0.52, 0.9, u);
        w = lerp2(w, 0.15, k2);
        h = lerp2(h, 0.34, k2);
        if (u > 0.9) {
          const t = (u - 0.9) / 0.1;
          w = 0.13 + 0.13 * t;
          h = 0.3 + 0.16 * t;
          if (u > 0.99) {
            w = 0.045;
            h = 0.07;
          }
        }
      }
      if (slack) h *= 1 - 0.28 * slack * (0.5 + 0.5 * Math.cos(u * 3.1 + wob * 4));
      return [w * (1 + fat * u), h * (1 - fat * u * 0.8)];
    };
    const P2 = (u, a) => {
      const [w, h] = prof(u), c2 = Math.cos(a), d = Math.sin(a), nk = tie ? sm3(0.55, 0.84, u) : 0, e = lerp2(2 / nn, 1, nk), au = Math.abs(u);
      let lz = Math.sign(c2) * Math.pow(Math.abs(c2), e) * w * Wh, ly = d >= 0 ? Math.pow(d, e) * h * hh / 2 : -Math.pow(-d, lerp2(0.4, 1, nk)) * lerp2(h, 1, 0.8 * (1 - nk)) * hh / 2, lx = u * Lh;
      const end = Math.exp(-Math.pow((1 - au) / 0.16, 2)), lump2 = (fbm(u * 2.1 + sd, c2 * 1.1 + 4, d * 1.1 + sd, 3) - 0.5) * 0.17 + (fbm(u * 6.3 + sd * 2, c2 * 2.6, d * 2.6 + sd, 2) - 0.5) * 0.075, pl = tie && u > 0.35 ? Math.cos(a * 9 + sd) * 0.13 * sm3(0.45, 0.88, u) : Math.cos(lz * 47 + sd) * 0.05 * end, cr = lod < 2 ? (Math.pow(vnoise(u * 3.4 + sd, ly * 26, sd), 3) - 0.12) * 0.13 * flat * Math.pow(Math.abs(c2), 2) : 0, m1 = 1 + (lump2 + pl * 0.6 + cr) * (d < 0 ? 0.35 : 1);
      lz *= 1 + lump2 * 0.8 + cr;
      ly *= m1;
      lx += Math.sign(u) * -0.02 * end * (1 - Math.pow(Math.abs(c2), 2)) * (1 - (tie && u > 0 ? 1 : 0));
      if (!(tie && u > 0)) lx += Math.sign(u) * 0.022 * Math.exp(-Math.pow((1 - au) / 0.1, 2)) * Math.pow(Math.abs(c2), 6);
      const X2 = lx, Z = lz + bow * (1 - u * u) * 1.2;
      const [wx, wz] = G3(X2, Z), v = cl4(ly / hh + 0.5), s = sup(wx, wz);
      let Y = m + (s - m) * lerp2(1, 0.35, v) + (ly + hh * 0.5) * (1 + (m - s) * 1.4 * v) - 0.014 * sink;
      if (!(tie && u > 0)) Y -= 0.03 * sm3(0.72, 1, au) * v;
      if (tie && u > 0.6) Y -= 0.05 * sm3(0.6, 1, u) * (id & 1 ? 1 : 0.2);
      return [wx, Y + roll * Z, wz, v];
    };
    const R2 = Math.hypot(Lh, Wh), i0 = Math.max(0, Math.floor((x - R2 - this.gx) / C)), i1 = Math.min(this.nx - 1, Math.ceil((x + R2 - this.gx) / C)), j0 = Math.max(0, Math.floor((z - R2 - this.gz) / C)), j1 = Math.min(this.nz - 1, Math.ceil((z + R2 - this.gz) / C)), U = [];
    for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) {
      const X2 = this.gx + i * C - x, Z = this.gz + j * C - z, u = (X2 * ca - Z * sa) / Lh, w = (X2 * sa + Z * ca) / Wh;
      if (Math.abs(u) >= 0.97) continue;
      const [pw, ph] = prof(u), q2 = Math.abs(w) / Math.max(0.05, pw);
      if (q2 >= 0.98) continue;
      const s = cl4(this.h[j * this.nx + i], lo, hi), yT = m + (s - m) * 0.35 + hh * 0.5 + ph * hh * 0.5 * Math.pow(1 - Math.pow(q2, nn), 1 / nn) - 0.014 * sink;
      U.push(j * this.nx + i, yT);
    }
    for (let i = 0; i < U.length; i += 2) this.h[U[i]] = Math.max(this.h[U[i]], U[i + 1]);
    this.last = { x, z, yaw, L, W, H: hh, y: m, ca, sa };
    if (!show) return this.last;
    const M = this.M, w0 = M.nv, sw = nv + 1, wt = wet ?? (r() < 0.1 ? 0.75 : 0), dk = wt ? lerp2(1, 0.6, wt) : 1, t0 = K2.c.map((v) => v * c * dk * r.r(0.95, 1.06)), ik = ink ?? (r() < 0.55 && !wt ? r.r(0.5, 0.95) : 0), ov = r() * 4 | 0, us = [];
    for (let i = 0; i <= nu; i++) {
      const t = i / nu;
      us.push((0.4 * t + 0.6 * (0.5 - 0.5 * Math.cos(Math.PI * t))) * 2 - 1);
    }
    if (tie) {
      us[nu] = 1;
    }
    M.mat({ a: "burlap", b: ik > 0 ? "printed" : "burlap", blend: ik, grime: 0.42, dust: wt ? 0 : 0.14, wet: wt * 0.07, tint: t0 });
    const F = [];
    for (let i = 0; i <= nu; i++) for (let j = 0; j <= nv; j++) F.push(P2(us[i], -j / nv * 6.283185));
    const N = new Float32Array(F.length * 3), I = [], cp = lod < 2 ? 2 : 1;
    for (let i = 0; i < nu; i++) for (let j = 0; j < nv; j++) {
      const a = i * sw + j, T = [[a, a + 1, a + sw + 1], [a, a + sw + 1, a + sw]];
      for (const t of T) {
        const A = F[t[0]], B = F[t[1]], D7 = F[t[2]], u = [B[0] - A[0], B[1] - A[1], B[2] - A[2]], v = [D7[0] - A[0], D7[1] - A[1], D7[2] - A[2]], n = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]];
        for (const e of t) for (let k2 = 0; k2 < 3; k2++) N[e * 3 + k2] += n[k2];
        const l = Math.hypot(...n);
        if (l > 1e-9 && !(load > 0 && n[1] / l < -0.8 && Math.abs(us[i]) < 0.8) && !(load > 0.5 && id > 2 && n[1] / l > 0.93 && Math.abs(us[i]) < 0.55 && false)) I.push(i < cp || !tie && i >= nu - cp ? [...t, 1] : t);
      }
    }
    for (let i = 0; i <= nu; i++) for (let k2 = 0; k2 < 3; k2++) {
      const a = i * sw * 3 + k2, b = (i * sw + nv) * 3 + k2;
      N[a] = N[b] = N[a] + N[b];
    }
    for (const i of [0, nu]) {
      const s = [0, 0, 0];
      for (let j = 0; j <= nv; j++) for (let k2 = 0; k2 < 3; k2++) s[k2] += N[(i * sw + j) * 3 + k2];
      if (!(tie && i === nu)) {
        const o = [(i ? 1 : -1) * ca, 0, -(i ? 1 : -1) * sa];
        for (let j = 0; j <= nv; j++) for (let k2 = 0; k2 < 3; k2++) N[(i * sw + j) * 3 + k2] = o[k2];
      }
    }
    const gy = this.y0;
    for (let i = 0; i <= nu; i++) for (let j = 0; j <= nv; j++) {
      const e = i * sw + j, p = F[e], v = p[3], ao = lerp2(0.42, 1, sm3(-0.05, 0.55, v)) * (load > 0 ? lerp2(1, 0.62, sm3(0.72, 1, v)) : 1), damp = cl4(1 - (p[1] - gy) / 0.2) * 0.55 * (0.5 + hash2(id, this.seed));
      M.v(p[0], p[1], p[2], N[e * 3], N[e * 3 + 1], N[e * 3 + 2], (us[i] * 0.5 + 0.5) * 0.86 + ov, j / nv * 1.352, ao, { wet: Math.max(wt * 0.07, damp * 0.45), grime: cl4(0.34 + 0.3 * (1 - v) + damp * 0.5), tint: damp > 0.05 ? t0.map((q2) => q2 * (1 - 0.38 * damp)) : t0 });
    }
    const CI = /* @__PURE__ */ new Map(), cv = (e) => {
      let q2 = CI.get(e);
      if (q2 === void 0) {
        q2 = M.nv;
        CI.set(e, q2);
        const p = F[e], v = p[3], ao = lerp2(0.42, 1, sm3(-0.05, 0.55, v)) * (load > 0 ? lerp2(1, 0.62, sm3(0.72, 1, v)) : 1), damp = cl4(1 - (p[1] - gy) / 0.2) * 0.55 * (0.5 + hash2(id, this.seed));
        M.v(p[0], p[1], p[2], N[e * 3], N[e * 3 + 1], N[e * 3 + 2], ((p[0] - x) * sa + (p[2] - z) * ca) * 1.04 + ov + 0.5, p[1] * 1.12 + id * 0.37, ao, { wet: Math.max(wt * 0.07, damp * 0.45), grime: cl4(0.34 + 0.3 * (1 - v) + damp * 0.5), tint: damp > 0.05 ? t0.map((q3) => q3 * (1 - 0.38 * damp)) : t0 });
      }
      return q2;
    };
    M.mat({ a: "burlap", b: "burlap", blend: 0, grime: 0.42, dust: wt ? 0 : 0.14, wet: wt * 0.07, tint: t0 });
    for (const t of I) t[3] ? M.tri(cv(t[0]), cv(t[1]), cv(t[2])) : M.tri(w0 + t[0], w0 + t[1], w0 + t[2]);
    if (lod < 2) {
      const lt = t0.map((v) => Math.min(0.7, v * 1.05));
      for (const e of [-1, 1]) {
        if (tie && e > 0 || lod && load > 0.3) continue;
        const n = lod ? 8 : 14;
        M.mat({ a: "burlap", grime: 0.45, tint: lt });
        const base = M.nv;
        for (let i = 0; i <= n; i++) {
          const t = i / n * 2 - 1, w = t * 0.8, u = 0.985 - 0.1 * Math.pow(Math.abs(t), 5), a = Math.acos(cl4(t * 0.8, -1, 1)), p = P2(e * u, -a * 0.999), p2 = P2(e * u, a * 0.999), my = (p[1] + p2[1]) / 2 + Math.sin(t * 9 + sd) * 6e-3, bx = (p[0] + p2[0]) / 2, bz = (p[2] + p2[2]) / 2, o = 0.026 + 7e-3 * Math.sin(t * 17 + sd), dr = -0.012 - 0.012 * Math.sin(t * 5 + sd);
          for (const [k2, yy] of [[-0.01, 6e-3], [o, dr + 4e-3]]) M.v(bx + e * ca * k2, my + yy, bz - e * sa * k2, e * ca * 0.4, 0.9, -e * sa * 0.4, t * W * 0.5, k2, 0.9);
          for (const [k2, yy] of [[-0.01, -6e-3], [o, dr - 4e-3]]) M.v(bx + e * ca * k2, my + yy, bz - e * sa * k2, e * ca * 0.4, -0.9, -e * sa * 0.4, t * W * 0.5, k2, 0.6);
        }
        for (let i = 0; i < n; i++) {
          const a = base + i * 4;
          if (e > 0) {
            M.quad(a, a + 1, a + 5, a + 4);
            M.quad(a + 2, a + 6, a + 7, a + 3);
            M.quad(a + 1, a + 3, a + 7, a + 5);
          } else {
            M.quad(a, a + 4, a + 5, a + 1);
            M.quad(a + 2, a + 3, a + 7, a + 6);
            M.quad(a + 1, a + 5, a + 7, a + 3);
          }
        }
        if (!lod) {
          M.mat({ a: "rope", grime: 0.3, tint: [0.6, 0.56, 0.47] });
          const Z = [];
          for (let i = 0; i <= 24; i++) {
            const t = i / 24 * 2 - 1, a = Math.acos(cl4(t * 0.8, -1, 1)), u = 0.985 - 0.1 * Math.pow(Math.abs(t), 5), p = P2(e * u, -a * 0.999), p2 = P2(e * u, a * 0.999);
            Z.push([(p[0] + p2[0]) / 2 + e * ca * (0.01 + (i & 1 ? 6e-3 : 0)), (p[1] + p2[1]) / 2 + (i & 1 ? 9e-3 : -7e-3), (p[2] + p2[2]) / 2 - e * sa * (0.01 + (i & 1 ? 6e-3 : 0))]);
          }
          M.tube(Z, 32e-4, 3, { cap: false });
        }
      }
      if (tie) {
        M.mat({ a: "rope", grime: 0.4, tint: [0.5, 0.45, 0.36] });
        for (let q2 = 0; q2 < (lod ? 1 : 3); q2++) {
          const Z = [];
          for (let j = 0; j <= 12; j++) {
            const p = P2(0.885 + q2 * 0.012, -j / 12 * 6.283185), c0 = P2(0.885 + q2 * 0.012, 0), c1 = P2(0.885 + q2 * 0.012, 3.14159), mx = (c0[0] + c1[0]) / 2, my = (P2(0.885, 1.57)[1] + P2(0.885, -1.57)[1]) / 2, mz = (c0[2] + c1[2]) / 2;
            Z.push([mx + (p[0] - mx) * 1.16, my + (p[1] - my) * 1.16, mz + (p[2] - mz) * 1.16]);
          }
          M.tube(Z, lod ? 0.011 : 65e-4, 4, { cap: false });
        }
        if (!lod) {
          const p = P2(0.89, -0.4), g = [[p[0], p[1], p[2]], [p[0] + ca * 0.03 + sa * 0.04, p[1] - 0.03, p[2] - sa * 0.03 + ca * 0.04], [p[0] + ca * 0.02 + sa * 0.06, p[1] - 0.11, p[2] - sa * 0.02 + ca * 0.06]];
          M.tube(g, 48e-4, 4);
        }
      }
    }
    if (hole) {
      const e = hole > 0 ? 1 : -1, p = P2(0.18, e > 0 ? -0.25 : -2.9), out = [sa * e, ca * e];
      M.mat({ a: "beans", grime: 0.25, tint: [0.52, 0.48, 0.42] });
      const b0 = M.nv, n = 9;
      for (let j = 0; j <= 5; j++) for (let i = 0; i <= n; i++) {
        const t = i / n * 2 - 1, s = j / 5, w = 0.06 * (1 - 0.35 * s) * (1 + 0.25 * Math.sin(j * 2.1 + sd)), y2 = lerp2(p[1] + 0.015, this.y0 + 0.02, s), of = 6e-3 + 0.03 * Math.sin(s * 3.1) + 0.05 * s * s + 0.016 * (1 - t * t);
        M.v(p[0] + ca * t * w + out[0] * of, y2, p[2] - sa * t * w + out[1] * of, out[0] + ca * t * 0.6, 0.35, out[1] - sa * t * 0.6, t * w, s * 0.5, 0.9);
      }
      for (let j = 0; j < 5; j++) for (let i = 0; i < n; i++) {
        const a = b0 + j * (n + 1) + i;
        e > 0 ? M.quad(a, a + n + 1, a + n + 2, a + 1) : M.quad(a, a + 1, a + n + 2, a + n + 1);
      }
      beanLeak(M, p[0] + out[0] * 0.12, this.y0, p[2] + out[1] * 0.12, out[0], out[1], 0.2, this.seed + id);
    }
    return this.last;
  }
  // 一垛:一层顺一层横,错缝,越往上越窄。sides 'x-','x+' 哪头收;hug 贴着的那一面('z+' 等)不往外鼓
  fill({ h = 1.8, taper = 0.22, leak = 0, wet0 = 0.35, see = null, jit = 1, c = 1, topMiss = 0.35, cap: cap2 = null } = {}) {
    const r = this.r, { x0, x1, z0, z1, y0 } = this, D7 = z1 - z0, top = y0 + h;
    let k = 0, off = r();
    const hv = () => {
      let s = 0, n = 0;
      for (let x = x0 + 0.1; x < x1 - 0.05; x += 0.12) for (let z = z0 + 0.08; z < z1 - 0.04; z += 0.12) {
        s += this.at(x, z);
        n++;
      }
      return s / n;
    };
    let cur = y0;
    const est = Math.max(1, Math.round(h / 0.2));
    while (cur < top - 0.18 && k < 40) {
      const f = (cur - y0) / h, ins = taper * Math.pow(f, 1.15), a0 = x0 + ins * (0.6 + 0.8 * hash2(k, this.seed, 1)) - (k ? 0 : 0.05), a1 = x1 - ins * (0.6 + 0.8 * hash2(k, this.seed, 2)) + (k ? 0 : 0.05), Wd = a1 - a0, last = cur > top - 0.34, head = k % 2 === 1, load = last ? 0.15 : cl4(1 - f * 0.6, 0.45, 1);
      const lx = head ? 0.46 : 0.8, lz = head ? 0.8 : 0.47, nx = Math.max(1, Math.round(Wd / lx + (r() - 0.5) * 0.35)), nz2 = Math.max(1, Math.round(D7 / lz));
      off = (off + 0.38 + 0.24 * r()) % 1;
      for (let j = 0; j < nz2; j++) {
        const wd2 = Array.from({ length: nx }, () => r.r(0.8, 1.2)), sum = wd2.reduce((a, b) => a + b, 0);
        let X2 = a0;
        if (!head && nx > 1) {
          wd2[0] *= 0.7 + 0.5 * off;
        }
        const s2 = wd2.reduce((a, b) => a + b, 0);
        for (let i = 0; i < nx; i++) {
          const w = wd2[i] / s2 * Wd, cx = X2 + w / 2 + r.n() * 0.012 * jit, cz = z0 + (j + 0.5) * D7 / nz2 + r.n() * 0.014 * jit;
          X2 += w;
          if (last && nx > 1 && hash2(i, j, this.seed * 7 + k) < topMiss) continue;
          const rim = i === 0 || i === nx - 1 || j === 0 || j === nz2 - 1 || last || cur > top - 0.55, vis = see ? see(cx, cur, cz) : rim;
          if (k) {
            let a = 9, b = -9;
            const hl = (head ? D7 / nz2 : w) * 0.4;
            for (let q = -2; q <= 2; q++) {
              const s = this.at(cx + (head ? 0 : q / 2 * hl), cz + (head ? q / 2 * hl : 0));
              a = Math.min(a, s);
              b = Math.max(b, s);
            }
            if (b - a > (last ? 0.13 : 0.25)) continue;
          }
          const yaw = (head ? Math.PI / 2 : 0) + (r() < 0.5 ? Math.PI : 0) + r.n() * 0.05 * jit * (last ? 2.2 : 1), LL = head ? Math.min(1, D7 / nz2 * 1.1 + 0.06 * r()) : w * 1.1, WW = head ? w * 1.12 : Math.min(0.62, D7 / nz2 * 1.1);
          this.lay({ x: cx, z: cz, yaw, L: cl4(LL, 0.42, 1), W: cl4(WW, 0.34, 0.62), H: Math.min(r.r(0.195, 0.265) * (LL < 0.6 ? 0.94 : 1), Math.max(0.15, top - cur + 0.03)), load, show: vis, wet: k === 0 && r() < wet0 ? 0.8 * r() : null, c: c * (k === 0 ? 0.86 : 1), hole: leak && k === leak && i === nx >> 1 ? 1 : false });
        }
      }
      const n = hv();
      if (n < cur + 0.05) break;
      cur = n;
      k++;
    }
    return cur;
  }
};
var spill3 = (M, x, y, z, seed = 1) => beanLeak(M, x, y, z, 1, 0, 0.2, seed);

// src/props/ch3geo.js
var ch3geo_exports = {};
__export(ch3geo_exports, {
  F3R: () => F3R,
  HOLER: () => HOLER,
  LAMPY: () => LAMPY,
  Mesh3: () => Mesh3,
  PI: () => PI6,
  Pile: () => Pile2,
  bagsMesh: () => bagsMesh,
  bellsMesh: () => bellsMesh,
  berthMesh: () => berthMesh,
  breakMesh: () => breakMesh,
  brick3: () => brick3,
  britMesh: () => britMesh,
  canMesh: () => canMesh,
  candleMesh: () => candleMesh,
  capUV3: () => capUV3,
  chairMesh: () => chairMesh,
  chimG: () => chimG,
  cl: () => cl5,
  clockMesh: () => clockMesh,
  cottonLamp: () => cottonLamp,
  crankMesh: () => crankMesh,
  crate3: () => crate3,
  deskMesh: () => deskMesh,
  floor3Mesh: () => floor3Mesh,
  geo: () => geo3,
  gunBase: () => gunBase,
  gunPost: () => gunPost,
  gunShield: () => gunShield,
  gunTip: () => gunTip,
  hammerMesh: () => hammerMesh,
  handsetMesh: () => handsetMesh,
  heldSack3: () => heldSack3,
  lampBase: () => lampBase,
  lampBox: () => lampBox,
  lerp: () => lerp3,
  loose3: () => loose3,
  markMesh: () => markMesh,
  officeMesh: () => officeMesh,
  pegsMesh: () => pegsMesh,
  phoneMesh: () => phoneMesh,
  plugMesh: () => plugMesh,
  rnd: () => rnd2,
  sandCone: () => sandCone,
  sandalMesh: () => sandalMesh,
  shadeG: () => shadeG,
  shardMesh: () => shardMesh,
  shelfMesh: () => shelfMesh,
  shopMesh: () => shopMesh,
  sm: () => sm4,
  smallCrate: () => smallCrate,
  smallMesh: () => smallMesh,
  stack3: () => stack3,
  steps3: () => steps3,
  tankHole: () => tankHole,
  tinkerMesh: () => tinkerMesh,
  wallSacks: () => wallSacks,
  winMesh: () => winMesh,
  wireTube: () => wireTube
});

// src/props/ch3shop.js
var PI5 = Math.PI;
var WD = (t) => ({ a: "plank", grime: 0.55, tint: [t, t * 0.82, t * 0.6] });
var CANDLE3 = [30.5, 0.985, 56.17];
function shopExtra(M) {
  const r = rng2(9107), R2 = (a, b) => a + (b - a) * r();
  const pack2 = (x, y, z, c, o = {}) => {
    M.mat({ a: "paint", grime: 0.22, tint: c });
    M.xf(TRS2(x, y, z, o.yaw || 0, o.rx || 0, o.rz || 0), () => {
      M.box([-0.012, 0, -0.027], [0.012, 0.082, 0.027], { bev: 15e-4, seg: 1 });
      M.mat({ a: "plaster", grime: 0.15, tint: [0.62, 0.58, 0.46] });
      M.box([-0.0126, 0.03, -0.021], [0.0126, 0.058, 0.021], { bev: 0, seg: 1 });
    });
  };
  const row = (x, y, z0, n, c) => {
    let z = z0;
    for (let i = 0; i < n; i++) {
      if (r() < 0.1) {
        z += 0.058;
        continue;
      }
      const f = i === n - 1 && r() < 0.5;
      pack2(x + R2(-6e-3, 6e-3), y + (f ? 0.012 : 0), z, c, f ? { rx: PI5 / 2 * 0.96 } : { yaw: R2(-0.07, 0.07) });
      if (r() < 0.45) pack2(x + 0.03, y, z + R2(-4e-3, 4e-3), c, { yaw: R2(-0.05, 0.05) });
      z += f ? 0.09 : 0.0585;
    }
    return z;
  };
  const jar = (x, y, z, c, h = 0.17, w = 0.052) => {
    M.mat({ a: "paint", grime: 0.18, tint: c });
    M.lathe([[0, 0], [w, 0], [w * 1.02, 8e-3], [w, h * 0.72], [w * 0.8, h * 0.84], [w * 0.7, h * 0.88]], 14, { x, y, z });
    M.mat({ a: "rust", grime: 0.3, tint: [0.34, 0.3, 0.24] });
    M.lathe([[w * 0.76, h * 0.87], [w * 0.8, h * 0.885], [w * 0.8, h * 0.985], [w * 0.6, h], [0, h * 1.01]], 14, { x, y, z });
  };
  const bottle = (x, y, z, c, o = {}) => {
    M.mat({ a: "paint", grime: 0.15, tint: c });
    M.xf(TRS2(x, y, z, o.yaw || 0, o.rx || 0, o.rz || 0), () => M.lathe([[0, 0], [0.031, 0], [0.033, 6e-3], [0.033, 0.135], [0.028, 0.16], [0.013, 0.185], [0.0125, 0.232], [0.0155, 0.234], [0.0155, 0.246], [0, 0.247]], 12));
  };
  const reams = (x, y, z, yaw, n = 3) => {
    for (let i = 0; i < n; i++) {
      const t = R2(0.25, 0.32);
      M.mat({ a: "burlap", b: "plaster", blend: 0.45, grime: 0.45, tint: [t, t * 0.84, t * 0.55] });
      M.xf(TRS2(x + R2(-0.012, 0.012), y + i * 0.078, z + R2(-0.012, 0.012), yaw + R2(-0.06, 0.06)), () => {
        M.box([-0.1, 0, -0.14], [0.1, 0.074, 0.14], { bev: 6e-3, seg: 1 });
        M.mat({ a: "rope", grime: 0.4, tint: [0.42, 0.36, 0.27] });
        M.box([-0.103, -1e-3, -4e-3], [0.103, 0.0775, 4e-3], { bev: 0, seg: 1 });
        M.box([-4e-3, -1e-3, -0.143], [4e-3, 0.0775, 0.143], { bev: 0, seg: 1 });
      });
    }
  };
  const candles = (x, y, z, yaw) => {
    M.xf(TRS2(x, y, z, yaw), () => {
      for (let i = 0; i < 9; i++) {
        const a = i / 9 * 6.283, q = i < 3 ? 0.01 : 0.024;
        M.mat({ a: "plaster", grime: 0.12, tint: i % 4 ? [0.66, 0.6, 0.47] : [0.5, 0.14, 0.1] });
        M.tube([[-0.1, 0.026 + Math.sin(a) * q, Math.cos(a) * q], [0.1, 0.026 + Math.sin(a) * q, Math.cos(a) * q]], 95e-4, 6);
      }
      M.mat({ a: "rope", grime: 0.3, tint: [0.5, 0.45, 0.35] });
      for (const u of [-0.05, 0.05]) M.tube(Array.from({ length: 9 }, (_, i) => {
        const a = i / 8 * 6.283;
        return [u, 0.026 + Math.sin(a) * 0.036, Math.cos(a) * 0.036];
      }), 28e-4, 4);
    });
  };
  const tin = (x, y, z, c, h = 0.13, w = 0.045) => {
    M.mat({ a: "paint", b: "rust", blend: 0.12, grime: 0.3, tint: c });
    M.lathe([[0, 0], [w, 0], [w, 4e-3], [w * 0.985, 8e-3], [w * 0.985, h - 0.016], [w * 1.02, h - 0.014], [w * 1.02, h], [w * 0.9, h + 2e-3], [0, h + 2e-3]], 14, { x, y, z });
  };
  const RED3 = [0.4, 0.085, 0.06], GRN = [0.1, 0.2, 0.13], YEL = [0.46, 0.33, 0.1], BLU = [0.1, 0.14, 0.24], CRM = [0.5, 0.45, 0.33], X2 = 31.72, wood2 = 0.27;
  for (const [h, z0, z1] of [[0.86, 54.95, 56], [1.25, 54.22, 56], [2, 54.3, 56.02]]) {
    M.mat(WD(wood2 + R2(-0.03, 0.04)));
    M.box([31.56, h, z0], [31.935, h + 0.022, z1], { bev: 3e-3 });
    for (const z of [z0 + 0.18, z1 - 0.16]) {
      M.mat(WD(0.22));
      M.box([31.6, h - 0.022, z - 0.018], [31.93, h, z + 0.018], { bev: 2e-3 });
      M.xf(TRS2(31.9, h - 0.02, z, 0, 0, 0.72), () => M.box([-0.24, -0.018, -0.013], [0, 4e-3, 0.013], { bev: 2e-3 }));
    }
  }
  M.mat(WD(0.29));
  M.xf(TRS2(31.75, 1.665, 54.22, 0, 0.115), () => M.box([-0.185, 0, 0], [0.185, 0.022, 1.7], { bev: 3e-3 }));
  for (const z of [54.18, 56.03]) {
    M.mat(WD(0.24));
    M.box([31.575, 0, z - 0.02], [31.61, 2.16, z + 0.02], { bev: 4e-3 });
  }
  {
    const y = 1.272;
    let z = row(X2 - 0.05, y, 54.34, 8, RED3);
    z = row(X2 - 0.05, y, z + 0.05, 6, GRN);
    jar(X2 + 0.01, y, z + 0.09, [0.3, 0.33, 0.29]);
    jar(X2 + 0.04, y, z + 0.215, [0.36, 0.3, 0.17], 0.2, 0.056);
    jar(X2 - 0.03, y, z + 0.335, [0.2, 0.25, 0.24], 0.15);
    reams(X2 + 0.04, y, z + 0.56, 0.06, 2);
  }
  {
    const y = 2.022;
    reams(X2 + 0.03, y, 54.52, -0.05, 3);
    reams(X2 + 0.05, y, 54.86, 0.1, 2);
    tin(X2 - 0.02, y, 55.08, BLU, 0.15, 0.05);
    tin(X2 + 0.04, y, 55.19, RED3, 0.15, 0.05);
    tin(X2 - 0.04, y, 55.32, YEL, 0.12);
    let z = row(X2 - 0.04, y, 55.44, 7, YEL);
    bottle(X2, y, z + 0.06, [0.07, 0.12, 0.08]);
  }
  {
    const y = 0.882;
    candles(X2 - 0.04, y, 55.12, 0.14);
    candles(X2 + 0.03, y + 0.052, 55.13, -0.1);
    candles(X2 - 0.03, y, 55.36, -0.07);
    let z = row(X2 - 0.03, y, 55.56, 6, CRM);
  }
  {
    const sl = (z) => 1.69 - (z - 54.22) * 0.1155;
    for (let i = 0; i < 5; i++) pack2(X2 + R2(-0.09, 0.06), sl(54.4 + i * 0.062), 54.4 + i * 0.062, BLU, { yaw: R2(-0.3, 0.3) });
    tin(X2 - 0.02, sl(54.86) - 4e-3, 54.86, GRN, 0.11);
    for (let i = 0; i < 13; i++) pack2(X2 + R2(-0.12, 0.09), sl(55.62) + 0.012 + i * 7e-3 * (i > 6 ? 1 : 0), R2(55.42, 55.84), [RED3, YEL, CRM][i % 3], { yaw: R2(0, 6), rx: PI5 / 2, rz: R2(-0.12, 0.12) });
    bottle(X2 - 0.05, sl(55.74) + 0.034, 55.6, [0.18, 0.12, 0.05], { rx: PI5 / 2, yaw: 0.5 });
  }
  for (let i = 0; i < 26; i++) {
    const x = R2(29.6, 31.55), z = R2(55.05, 56.02);
    if (Math.hypot(x - 30.9, z - 55.4) < 0.26) continue;
    pack2(x, 0.013, z, [RED3, GRN, YEL, CRM, BLU][i % 5], { yaw: R2(0, 6), rx: PI5 / 2, rz: R2(-0.05, 0.05) });
  }
  for (let i = 0; i < 60; i++) {
    const x = R2(29.5, 31.5), z = R2(54.9, 57.2), a = R2(0, 6), q = R2(0.018, 0.045);
    M.mat({ a: "plaster", grime: 0.4, tint: [0.4, 0.36, 0.27] });
    M.xf(TRS2(x, 4e-3, z, a), () => M.box([-q, 0, -q * 0.6], [q, 15e-4, q * 0.6], { bev: 0, seg: 1 }));
  }
  M.xf(TRS2(30.18, 0.19, 54.72, 0.55, 0, 1.36), () => {
    const n = 22, H2 = 0.36, rad = (y) => 0.17 + 0.055 * (y / H2);
    for (let i = 0; i < n; i++) {
      if (i > 15 && i < 19) continue;
      const a = i / n * 2 * PI5, ca = Math.cos(a), sa = Math.sin(a);
      M.mat({ a: "plank", grime: 0.4, tint: [0.4 + 0.05 * Math.sin(i * 3.1), 0.32, 0.18] });
      M.tube([[ca * 0.12, 0, sa * 0.12], [ca * rad(0.02), 0.02, sa * rad(0.02)], [ca * rad(0.18), 0.18, sa * rad(0.18)], [ca * rad(H2), H2, sa * rad(H2)]], 62e-4, 4);
    }
    for (let k = 0; k < 13; k++) {
      const y = 0.02 + k * 0.027, pts = [];
      for (let i = 0; i <= 44; i++) {
        const a = i / 44 * 2 * PI5 * 0.985 + k * 0.9, w = i + k & 1 ? 62e-4 : -62e-4;
        pts.push([Math.cos(a) * (rad(y) + w), y + Math.sin(i * 2.1 + k) * 2e-3, Math.sin(a) * (rad(y) + w)]);
      }
      M.mat({ a: "plank", grime: 0.42, tint: [0.43, 0.345, 0.2] });
      M.tube(pts, 6e-3, 4);
    }
    M.mat({ a: "plank", grime: 0.35, tint: [0.36, 0.28, 0.16] });
    M.tube(Array.from({ length: 33 }, (_, i) => {
      const a = i / 32 * 2 * PI5;
      return [Math.cos(a) * (rad(H2) + 4e-3), H2 + 6e-3, Math.sin(a) * (rad(H2) + 4e-3)];
    }), 0.0125, 6);
  });
  for (let i = 0; i < 46; i++) {
    const a = R2(0, 6.28), d = R2(0.05, 0.42), q = R2(0.05, 0.12);
    M.mat({ a: "rope", grime: 0.35, tint: [0.44, 0.37, 0.21] });
    const x = 30.32 + Math.cos(a) * d * 1.3, z = 54.92 + Math.sin(a) * d, b = R2(0, 6.28);
    if (z < 54.05) continue;
    M.tube([[x, 6e-3, z], [x + Math.cos(b) * q * 0.5, 0.012 + R2(0, 0.02), z + Math.sin(b) * q * 0.5], [x + Math.cos(b + 0.3) * q, 6e-3, z + Math.sin(b + 0.3) * q]], 19e-4, 3);
  }
  const hang = (x, y, n, rw, rh, sd) => {
    M.mat({ a: "rust", grime: 0.4, tint: [0.25, 0.21, 0.18] });
    M.tube([[x, y, 54], [x, y + 6e-3, 54.075]], 45e-4, 5);
    const pts = [];
    for (let i = 0; i <= n * 18; i++) {
      const t = i / 18, a = t * 2 * PI5, k = 1 + 0.05 * Math.sin(t * 5.1 + sd);
      pts.push([x + Math.sin(a) * rw * k, y - rh + Math.cos(a) * rh * (1 + 0.03 * Math.sin(t * 3.3 + sd)), 54.03 + 0.028 * (0.5 + 0.5 * Math.sin(t * 2.7 + sd))]);
    }
    M.mat({ a: "rope", grime: 0.42, tint: [0.47, 0.41, 0.3] });
    M.tube(pts, 0.0105, 6);
  };
  hang(31.22, 1.93, 4, 0.13, 0.24, 1.3);
  hang(30.86, 2.02, 3, 0.1, 0.2, 4.1);
  lantern(M, 30.42, 1.93, 55.05, { yaw: 0.7 });
  {
    M.mat({ a: "timber", grime: 0.4, tint: [0.24, 0.17, 0.1] });
    M.xf(TRS2(28.42, 0, 54.17, 0, -0.09, 0.05), () => {
      M.tube([[0, 0.3, 0], [0, 1.42, 0]], 0.0125, 7);
      for (let i = 0; i < 54; i++) {
        const a = R2(0, 6.28), q = R2(0, 0.095);
        M.mat({ a: "rope", grime: 0.4, tint: [0.42, 0.35, 0.2] });
        M.tube([[Math.cos(a) * 0.012, 0.4, Math.sin(a) * 0.01], [Math.cos(a) * q * 0.6, 0.2, Math.sin(a) * q * 0.3], [Math.cos(a) * q, 0.015, Math.sin(a) * q * 0.42]], 24e-4, 3);
      }
    });
  }
  M.mat({ a: "paint", b: "rust", blend: 0.45, grime: 0.5, tint: [0.26, 0.25, 0.2] });
  M.xf(TRS2(28.24, 0, 55.45, 0.12), () => {
    M.box([-0.118, 0, -0.118], [0.118, 0.345, 0.118], { bev: 0.01 });
    M.mat({ a: "rust", grime: 0.4, tint: [0.3, 0.27, 0.22] });
    M.tube([[-0.06, 0.345, 0], [-0.05, 0.385, 0], [0.05, 0.385, 0], [0.06, 0.345, 0]], 5e-3, 5);
    M.lathe([[0, 0.346], [0.022, 0.346], [0.022, 0.36], [0, 0.362]], 10, { x: 0.075, z: 0.075 });
  });
  crate2(M, 28.33, 0, 56.2, 0.46, 0.3, 0.36, 0.14, { c: 0.36 });
  reams(28.33, 0.305, 56.17, 0.2, 3);
  reams(28.3, 0, 55.86, -0.15, 2);
  M.xf(TRS2(28.92, 0.155, 56.93, 1.25, 0, 1.52), () => {
    M.mat(WD(0.34));
    M.box([-0.045, 0.35, -0.33], [0.075, 0.385, 0.33], { bev: 5e-3 });
    for (const z of [-0.25, 0.25]) for (const s of [-1, 1]) {
      M.mat(WD(0.28));
      M.tube([[0.015 + s * 0.022, 0.35, z], [0.015 + s * 0.095, 0, z + Math.sign(z) * 0.05]], 0.0155, 5);
    }
  });
  for (let i = 0; i < 34; i++) strew(M, R2(28.2, 31.5), 0.01, R2(54.3, 57.3), r, 0.03, { s: 0.25 + R2(0, 0.22) });
  M.xf(TRS2(31.02, 0.985, 56.38, 0.18), () => {
    M.mat({ a: "paint", b: "rust", blend: 0.3, grime: 0.35, tint: [0.16, 0.19, 0.17] });
    M.box([-0.11, 0, -0.075], [0.11, 6e-3, 0.075], { bev: 2e-3 });
    for (const s of [-1, 1]) {
      M.box([-0.11, 0, s * 0.075 - 2e-3], [0.11, 0.062, s * 0.075 + 2e-3], { bev: 0 });
      M.box([s * 0.11 - 2e-3, 0, -0.075], [s * 0.11 + 2e-3, 0.062, 0.075], { bev: 0 });
    }
    M.xf(TRS2(0, 0.062, 0.077, 0, 1.9), () => M.box([-0.112, 0, -3e-3], [0.112, 0.14, 3e-3], { bev: 1e-3 }));
    for (let i = 0; i < 7; i++) {
      M.mat({ a: "rust", grime: 0.2, tint: [0.55, 0.4, 0.2] });
      M.lathe([[0, 0], [0.012, 0], [0.012, 18e-4], [0, 18e-4]], 10, { x: R2(-0.09, 0.09), y: 7e-3 + i * 8e-4, z: R2(-0.055, 0.055) });
    }
  });
  for (let i = 0; i < 4; i++) pack2(30.78 + i * 0.06, 0.985, 56.42 + R2(-0.01, 0.01), RED3, { yaw: PI5 / 2 + R2(-0.2, 0.2) });
  return M;
}
function shopPaper() {
  const c = document.createElement("canvas");
  c.width = c.height = 1024;
  const g = c.getContext("2d"), r = rng2(77), R2 = (a, b) => a + (b - a) * r(), F = '"Songti SC","Noto Serif SC","SimSun",serif', ZI = "\u4ECA\u65E5\u672C\u57E0\u65B0\u95FB\u5EFF\u516D\u5341\u6708\u4E0A\u6D77\u5E02\u9762\u7C73\u4EF7\u6BCF\u77F3\u6D0B\u5143\u8239\u671F\u7535\u62A5\u884C\u60C5\u516C\u53F8\u542F\u4E8B\u5546\u4F1A\u5E03\u544A\u5929\u6C14\u6674\u897F\u5317\u98CE\u95E8\u724C\u8DEF\u4E1C\u6C5F\u6D59\u8D27\u5230\u5F00\u76D8\u6536\u5E02\u94F6\u94B1\u4E1A\u5B66\u6821\u540C\u4E61\u4F1A\u6350\u6B3E\u68C9\u8863\u5BD2\u8863\u96BE\u6C11\u6536\u5BB9\u6240\u5730\u5740\u7535\u8BDD";
  g.fillStyle = "#8d7c58";
  g.fillRect(0, 0, 1024, 1024);
  g.fillStyle = "#b7a273";
  g.fillRect(0, 0, 420, 640);
  g.strokeStyle = "#7c1f16";
  g.lineWidth = 13;
  g.strokeRect(22, 22, 376, 596);
  g.lineWidth = 3;
  g.strokeRect(40, 40, 340, 560);
  g.fillStyle = "#7c1f16";
  g.font = "700 92px " + F;
  g.textAlign = "center";
  g.textBaseline = "middle";
  [..."\u4E2D\u56FD\u4EBA\u8BF7"].forEach((t2, i) => g.fillText(t2, 278, 112 + i * 112));
  [..."\u5438\u4E2D\u56FD\u70DF"].forEach((t2, i) => g.fillText(t2, 142, 160 + i * 112));
  g.fillStyle = "#2b2a26";
  g.font = "26px " + F;
  g.fillText("\u9999\u70DF \u6D0B\u706B \u80A5\u7682 \u8349\u7EB8", 210, 572);
  ["\u6D0B\u706B \u4E00\u5323\u4E8C\u5206", "\u6D0B\u70DB \u4E00\u652F\u4E09\u5206", "\u8349\u7EB8 \u4E00\u5200\u4E94\u5206", "\u9EBB\u7EF3 \u8BBA\u4E08", "\u80A5\u7682 \u4E00\u5757\u516B\u5206"].forEach((t2, i) => {
    const x = 440 + i * 112;
    g.fillStyle = i % 2 ? "#a8412f" : "#bda977";
    g.fillRect(x, 0, 100, 420);
    g.fillStyle = i % 2 ? "#1c1310" : "#2b1c14";
    g.font = "700 44px " + F;
    [...t2].forEach((q, k2) => g.fillText(q, x + 50, 34 + k2 * (380 / Math.max(6, t2.length - 1)) * 0.92));
  });
  for (let p = 0; p < 3; p++) {
    const x0 = p * 342, w = 330;
    g.fillStyle = ["#8f8468", "#877b5d", "#94896c"][p];
    g.fillRect(x0, 660, w, 364);
    g.fillStyle = "rgba(28,25,20,.62)";
    for (let k2 = 0; k2 < 5; k2++) {
      const y = 676 + k2 * 70;
      if (k2 === 0) {
        g.font = "700 34px " + F;
        for (let i = 0; i < 7; i++) g.fillText(ZI[r() * ZI.length | 0], x0 + 34 + i * 42, y + 20);
        continue;
      }
      g.font = "8.5px " + F;
      for (let i = 0; i < 34; i++) {
        const n = r() < 0.18 ? 3 + (r() * 3 | 0) : 7;
        for (let j = 0; j < n; j++) g.fillText(ZI[r() * ZI.length | 0], x0 + 15 + i * 9.1, y + 2 + j * 8.7);
      }
      g.globalAlpha = 0.5;
      g.fillRect(x0 + 10, y - 7, w - 20, 1);
      g.globalAlpha = 1;
      if (k2 === 2 || k2 === 3) {
        const bx = x0 + 20 + (r() * 200 | 0);
        g.fillStyle = ["#8f8468", "#877b5d", "#94896c"][p];
        g.fillRect(bx - 4, y - 4, 88, 64);
        g.fillStyle = "rgba(28,25,20,.34)";
        g.fillRect(bx, y, 80, 54);
        g.fillStyle = "rgba(28,25,20,.62)";
        g.font = "700 15px " + F;
        for (let q = 0; q < 4; q++) g.fillText(ZI[r() * ZI.length | 0], bx + 94, y + 6 + q * 16);
      }
    }
  }
  const im = g.getImageData(0, 0, 1024, 1024), D7 = im.data;
  for (let y = 0; y < 1024; y++) for (let x = 0; x < 1024; x++) {
    const e = (y * 1024 + x) * 4, n = Math.sin(x * 0.021 + Math.sin(y * 0.017) * 2) * Math.sin(y * 0.026 + Math.sin(x * 0.013) * 3), q = 0.88 + 0.1 * n + (r() - 0.5) * 0.09;
    for (let k2 = 0; k2 < 3; k2++) D7[e + k2] *= q;
  }
  g.putImageData(im, 0, 0);
  const t = new CanvasTexture(c);
  t.colorSpace = SRGBColorSpace;
  t.anisotropy = 8;
  t.name = "shop_paper3";
  const P2 = [], N = [], U = [], I = [];
  const sheet = (o, ax, ay, w, h, [u0, v0, u1, v1], curl = 0.02, nx = 6, ny = 8) => {
    const b = P2.length / 3, nz2 = new Vector3().crossVectors(ax, ay).normalize();
    for (let j = 0; j <= ny; j++) for (let i = 0; i <= nx; i++) {
      const u = i / nx - 0.5, v = j / ny - 0.5, k2 = curl * (Math.pow(Math.abs(u) * 2, 3) * (0.4 + 0.6 * (0.5 - v)) + Math.pow(Math.max(0, -v * 2), 4) * 0.8) + 35e-4;
      const p = o.clone().addScaledVector(ax, u * w).addScaledVector(ay, v * h).addScaledVector(nz2, k2);
      P2.push(p.x, p.y, p.z);
      const nn = nz2.clone().addScaledVector(ax, -Math.sign(u) * Math.abs(u) * curl * 14).normalize();
      N.push(nn.x, nn.y, nn.z);
      U.push(u0 + (u1 - u0) * (i / nx), 1 - (v1 + (v0 - v1) * (j / ny)));
    }
    const s = nx + 1;
    for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) {
      const a = b + j * s + i;
      I.push(a, a + 1, a + s + 1, a, a + s + 1, a + s);
    }
  };
  const V11 = (x, y, z) => new Vector3(x, y, z), k = 1 / 1024, UP = V11(0, 1, 0), tilt = (a) => V11(Math.sin(a), Math.cos(a), 0), al = (a) => V11(Math.cos(a), -Math.sin(a), 0);
  sheet(V11(30.14, 1.46, 54.012), al(0.025), tilt(0.025), 0.42, 0.64, [2 * k, 2 * k, 418 * k, 638 * k], 0.03);
  [[29.72, 1.62, 0], [29.84, 1.58, 1], [31.44, 1.52, 2], [29.62, 1.18, 3], [31.55, 1.5, 4]].forEach(([x, y, i], n) => {
    const a = (n - 2) * 0.03, x0 = (440 + i * 112) * k;
    sheet(V11(x, y, 54.01), al(a), tilt(a), 0.072, 0.3, [x0, 0, x0 + 100 * k, 420 * k], 0.02, 3, 6);
  });
  for (const [z, y, p, w, a] of [[54.62, 1.42, 0, 0.52, 0.02], [55.16, 1.36, 1, 0.54, -0.03], [54.86, 0.92, 2, 0.5, 0.05], [55.74, 1.5, 2, 0.56, 0.02], [56.4, 1.3, 0, 0.52, -0.05], [56.1, 1.72, 1, 0.42, 0.08]]) {
    const ax = V11(0, Math.sin(a), -Math.cos(a)), ay = V11(0, Math.cos(a), Math.sin(a));
    sheet(V11(28.034, y, z), ax, ay, w, w * 1.08, [p * 342 * k, 660 * k, (p * 342 + 330) * k, 1], 0.012);
  }
  const geo9 = new BufferGeometry();
  geo9.setAttribute("position", new Float32BufferAttribute(P2, 3));
  geo9.setAttribute("normal", new Float32BufferAttribute(N, 3));
  geo9.setAttribute("uv", new Float32BufferAttribute(U, 2));
  geo9.setIndex(I);
  const m = new MeshStandardNodeMaterial({ map: t, roughness: 0.93, metalness: 0, side: DoubleSide });
  m.name = "shop_paper3";
  return [geo9, m];
}

// src/props/ch3geo.js
var PI6 = Math.PI;
var cl5 = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
var sm4 = (a, b, x) => {
  const t = cl5((x - a) / (b - a));
  return t * t * (3 - 2 * t);
};
var lerp3 = (a, b, k) => a + (b - a) * k;
var geo3 = (M) => wind(meshGeo(M));
var rnd2 = rng2;
var FH4 = FH;
var O = OFF;
var D3 = DESK;
var K = SKW;
var S = SHOP;
var face3 = (M, ax, d, at2, a0, a1, y0, y1, seg2 = 0.5, f = null) => {
  if (a1 - a0 < 4e-3 || y1 - y0 < 4e-3) return;
  const w = a1 - a0, h = y1 - y0, nu = Math.ceil(w / seg2), nv = Math.ceil(h / seg2);
  if (ax === "z") d < 0 ? M.patch([a1, y0, at2], [-w, 0, 0], [0, h, 0], nu, nv, f) : M.patch([a0, y0, at2], [w, 0, 0], [0, h, 0], nu, nv, f);
  else d > 0 ? M.patch([at2, y0, a1], [0, 0, -w], [0, h, 0], nu, nv, f) : M.patch([at2, y0, a0], [0, 0, w], [0, h, 0], nu, nv, f);
};
var GREEN = { a: "render", b: "paint", blend: 0.1, grime: 0.12, tint: [0.072, 0.2, 0.116] };
var CREAM = { a: "render", b: "plaster", blend: 0.04, grime: 0.12, tint: [0.56, 0.52, 0.42] };
var WOOD = (t = 0.3, o = {}) => ({ a: "timber", grime: 0.45, tint: [t, t * 0.8, t * 0.6], ...o });
function officeMesh() {
  const M = new Mesh3(), y = FH4, X1 = O.x1 - 0.085, W1 = 1.25, r = rnd2(31), dirt2 = (s, t, p) => ({ blend: cl5(0.012 + 0.26 * Math.max(0, fbm2(p[0] * 1.3 + p[2], p[1] * 1.1, p[2] * 1.3, 4) - 0.62) * 2), grime: cl5(0.08 + 0.2 * sm4(2.4, 3.2, p[1] - y) + 0.12 * sm4(0.3, 0, p[1] - y)) });
  for (let i = 0; i < 31; i++) {
    const z0 = O.z0 + i * (O.z1 - O.z0) / 31, z1 = z0 + (O.z1 - O.z0) / 31 - 4e-3, t = 0.4 + 0.1 * r(), q = O.x0 + 0.6 + r() * 4.4;
    for (const [a, b] of [[O.x0 - 0.15, q], [q + 4e-3, X1]]) {
      M.mat({ a: "plank", grime: 0.42, tint: [t, t * 0.8, t * 0.58] });
      M.box([a, y - 0.01, z0], [b, y + 0.014, z1], { bev: 0, seg: 1.2, skip: "y-" });
    }
  }
  const wall3 = (ax, d, at2, a0, a1, holes = []) => {
    const cols = [.../* @__PURE__ */ new Set([a0, a1, ...holes.flatMap((h) => [h[0], h[1]])])].sort((p, q) => p - q);
    for (let i = 0; i < cols.length - 1; i++) {
      const c0 = cols[i], c1 = cols[i + 1], h = holes.find((h2) => h2[0] <= c0 + 1e-6 && h2[1] >= c1 - 1e-6), run = h ? [[0, h[2]], [h[3], O.h]] : [[0, O.h]];
      for (const [p, q] of run) {
        if (q - p < 0.01) continue;
        if (p < W1) {
          M.mat(GREEN);
          face3(M, ax, d, at2, c0, c1, y + p, y + Math.min(q, W1), 0.45, dirt2);
        }
        if (q > W1) {
          M.mat(CREAM);
          face3(M, ax, d, at2, c0, c1, y + Math.max(p, W1), y + q, 0.45, dirt2);
        }
      }
    }
  };
  const win = [20.8, 23.2, 0.9, 2.7];
  wall3("z", -1, O.z1 - 0.012, O.x0, X1, [win]);
  wall3("z", 1, O.z0, O.x0, X1);
  wall3("x", -1, X1, O.z0, O.z1);
  M.mat(WOOD(0.2));
  const rl = (a, b) => M.box(a, b, { bev: 5e-3 }), Y0 = y + W1 - 0.012, Y1 = y + W1 + 0.022;
  rl([O.x0, Y0, O.z1 - 0.034], [20.72, Y1, O.z1 - 0.012]);
  rl([23.28, Y0, O.z1 - 0.034], [X1, Y1, O.z1 - 0.012]);
  rl([O.x0, Y0, O.z0], [X1, Y1, O.z0 + 0.022]);
  rl([X1 - 0.022, Y0, O.z0], [X1, Y1, O.z1]);
  M.mat(WOOD(0.17));
  rl([O.x0, y, O.z1 - 0.03], [X1, y + 0.13, O.z1 - 0.012]);
  rl([O.x0, y, O.z0], [X1, y + 0.13, O.z0 + 0.018]);
  rl([X1 - 0.018, y, O.z0], [X1, y + 0.13, O.z1]);
  M.mat({ a: "plaster", grime: 0.1, tint: [0.4, 0.375, 0.31] });
  M.patch([O.x0, y + O.h, O.z0], [X1 - O.x0, 0, 0], [0, 0, O.z1 - O.z0], 9, 9);
  M.mat(WOOD(0.16));
  for (const x of [22.05, 24.05]) M.box([x, y + O.h - 0.035, O.z0], [x + 0.09, y + O.h, O.z1 - 0.012], { bev: 6e-3, seg: 1.2 });
  for (const [a, b] of [[[O.x0, y + O.h - 0.05, O.z1 - 0.05], [X1, y + O.h, O.z1 - 0.012]], [[O.x0, y + O.h - 0.05, O.z0], [X1, y + O.h, O.z0 + 0.04]], [[O.x0, y + O.h - 0.05, O.z0], [O.x0 + 0.04, y + O.h, O.z1]], [[X1 - 0.04, y + O.h - 0.05, O.z0], [X1, y + O.h, O.z1]]]) M.box(a, b, { bev: 8e-3, seg: 1.2 });
  return M;
}
function winMesh() {
  const M = new Mesh3(), y = FH4, x0 = 20.8, x1 = 23.2, y0 = y + 0.9, y1 = y + 2.7;
  M.mat(WOOD(0.21));
  const w = 0.085;
  for (const z of [[O.z1 - 0.05, O.z1 - 0.01]]) {
    M.box([x0 - w, y0 - 0.02, z[0]], [x0, y1 + w, z[1]], { bev: 6e-3 });
    M.box([x1, y0 - 0.02, z[0]], [x1 + w, y1 + w, z[1]], { bev: 6e-3 });
    M.box([x0, y1, z[0]], [x1, y1 + w, z[1]], { bev: 6e-3 });
  }
  M.mat(WOOD(0.25));
  M.box([x0 - 0.14, y0 - 0.045, O.z1 - 0.13], [x1 + 0.14, y0 - 4e-3, 53.98], { bev: 8e-3 });
  M.mat(WOOD(0.17));
  const zs = 53.82;
  M.box([x0, y0, zs - 0.03], [x0 + 0.055, y1, zs + 0.03], { bev: 5e-3 });
  M.box([x1 - 0.055, y0, zs - 0.03], [x1, y1, zs + 0.03], { bev: 5e-3 });
  M.box([x0, y1 - 0.055, zs - 0.03], [x1, y1, zs + 0.03], { bev: 5e-3 });
  M.box([x0, y0 - 4e-3, zs - 0.03], [x1, y0 + 0.045, zs + 0.03], { bev: 5e-3 });
  M.mat(CREAM);
  face3(M, "x", 1, x0 + 2e-3, O.z1 - 0.012, 53.99, y0, y1);
  face3(M, "x", -1, x1 - 2e-3, O.z1 - 0.012, 53.99, y0, y1);
  M.patch([x0, y1 - 2e-3, O.z1 - 0.012], [x1 - x0, 0, 0], [0, 0, 0.45], 4, 1);
  return M;
}
function deskMesh() {
  const M = new Mesh3(), y = FH4, r = rnd2(12), w = (t, o = {}) => M.mat({ a: "timber", b: "paint", blend: 0.1, grime: 0.34, tint: [t, t * 0.66, t * 0.42], ...o });
  r();
  w(0.33);
  M.box([D3.x0 + 0.012, y + D3.h - 0.058, D3.z0 + 0.012], [D3.x1 - 0.012, y + D3.h - 0.042, D3.z1 - 0.012], { bev: 4e-3, seg: 0.5 });
  const box2 = (a, b) => M.box(a, b, { bev: 5e-3, seg: 0.5 });
  w(0.31);
  for (const [a, b] of [[D3.x0 + 0.04, D3.x0 + 0.42], [D3.x1 - 0.95, D3.x1 - 0.04]]) {
    box2([a, y + 0.05, D3.z0 + 0.05], [b, y + D3.h - 0.042, D3.z1 - 0.05]);
    w(0.24);
    box2([a - 0.01, y, D3.z0 + 0.04], [b + 0.01, y + 0.06, D3.z1 - 0.04]);
    w(0.31);
  }
  box2([D3.x0 + 0.42, y + 0.3, D3.z1 - 0.09], [D3.x1 - 0.95, y + D3.h - 0.042, D3.z1 - 0.06]);
  box2([D3.x0 + 0.42, y + D3.h - 0.145, D3.z0 + 0.03], [D3.x1 - 0.95, y + D3.h - 0.042, D3.z0 + 0.05]);
  const dr = (x0, x1, y0, y1) => {
    w(0.36);
    M.box([x0, y + y0, D3.z0 + 0.036], [x1, y + y1, D3.z0 + 0.052], { bev: 5e-3 });
    M.mat({ a: "rust", grime: 0.3, tint: [0.62, 0.5, 0.26] });
    const x = (x0 + x1) / 2;
    M.tube([[x - 0.035, y + (y0 + y1) / 2, D3.z0 + 0.034], [x - 0.028, y + (y0 + y1) / 2 - 0.012, D3.z0 + 0.016], [x + 0.028, y + (y0 + y1) / 2 - 0.012, D3.z0 + 0.016], [x + 0.035, y + (y0 + y1) / 2, D3.z0 + 0.034]], 4e-3, 6);
  };
  for (const [a, b] of [[D3.x0 + 0.055, D3.x0 + 0.405], [D3.x1 - 0.935, D3.x1 - 0.505], [D3.x1 - 0.485, D3.x1 - 0.055]]) for (let i = 0; i < 3; i++) dr(a, b, 0.09 + i * 0.205, 0.09 + i * 0.205 + 0.19);
  return M;
}
function chairMesh() {
  const M = new Mesh3(), y = FH4, x = 22.6, z = 51.12;
  const b = (a, c) => M.box(a, c, { bev: 6e-3 });
  M.mat(WOOD(0.3));
  b([x - 0.21, y + 0.43, z - 0.21], [x + 0.21, y + 0.465, z + 0.21]);
  for (const s of [-1, 1]) {
    b([x + s * 0.18 - 0.018, y, z + 0.15], [x + s * 0.18 + 0.018, y + 0.43, z + 0.186]);
    b([x + s * 0.18 - 0.018, y, z - 0.2], [x + s * 0.18 + 0.018, y + 0.9, z - 0.164]);
    b([x + s * 0.18 - 0.012, y + 0.2, z - 0.17], [x + s * 0.18 + 0.012, y + 0.225, z + 0.16]);
  }
  for (const h of [0.62, 0.8]) b([x - 0.17, y + h, z - 0.195], [x + 0.17, y + h + 0.07, z - 0.172]);
  return M;
}
function shelfMesh() {
  const M = new Mesh3(), y = FH4, r = rnd2(9), x0 = 25.52, x1 = 25.885, z0 = 48.5, z1 = 51.2, h = 2.1;
  M.mat(WOOD(0.27));
  const b = (a, c) => M.box(a, c, { bev: 5e-3, seg: 0.7 });
  for (const z of [z0, (z0 + z1) / 2 - 0.012, z1 - 0.025]) b([x0, y, z], [x1, y + h, z + 0.025]);
  for (let i = 0; i <= 5; i++) b([x0, y + 0.06 + i * 0.4, z0], [x1, y + 0.082 + i * 0.4, z1]);
  b([x1 - 0.012, y, z0], [x1, y + h, z1]);
  const C2 = [[0.085, 0.115, 0.18], [0.2, 0.105, 0.07], [0.105, 0.15, 0.115], [0.25, 0.205, 0.135], [0.12, 0.085, 0.075], [0.075, 0.08, 0.085]], bk2 = (z, Y, w, hh, d, q, lb, tl = 0) => M.xf(TRS2(x0 + d, Y, z, 0, tl, 0), () => {
    const D1 = x1 - 0.03 - x0 - d;
    M.mat({ a: "burlap", b: "paint", blend: 0.4, grime: 0.3, tint: q });
    M.box([0, 0, 0], [D1, hh, w - 14e-4], { bev: 12e-4 });
    for (const u of [0.12, 0.88]) M.box([-22e-4, hh * u, 2e-3], [0, hh * u + 5e-3, w - 34e-4], { bev: 0 });
    if (lb && w > 0.02) {
      M.mat({ a: "plaster", grime: 0.35, tint: lb });
      M.box([-14e-4, hh * 0.6, w * 0.16], [0, hh * 0.8, w * 0.84], { bev: 0 });
    }
  });
  for (let i = 0; i < 5; i++) for (const [a, c] of [[z0 + 0.03, (z0 + z1) / 2 - 0.02], [(z0 + z1) / 2 + 0.02, z1 - 0.03]]) {
    let z = a + 4e-3;
    const Y = y + 0.082 + i * 0.4;
    while (z < c - 0.05) {
      const n = 3 + (r() * 9 | 0), w = 0.022 + r() * 0.034, hh = 0.245 + r() * 0.065, d = 0.028 + r() * 0.03, q = C2[r() * C2.length | 0], t = 0.42 + 0.16 * r(), lb = r() < 0.78 ? [t, t * 0.9, t * 0.7] : null;
      for (let k = 0; k < n && z + w < c; k++) {
        const f = 0.92 + 0.16 * r();
        bk2(z, Y, w, hh, d + (r() < 0.12 ? 0.016 : 4e-3 * r()), q.map((v) => v * f), lb);
        z += w;
      }
      const g0 = r();
      if (g0 < 0.3 && z + 0.09 < c) {
        bk2(z + 4e-3, Y, 0.026, 0.27, 0.04, C2[r() * C2.length | 0], lb, 0.2);
        z += 0.09;
      } else if (g0 < 0.5 && z + 0.17 < c) {
        M.mat({ a: "plank", grime: 0.4, tint: [0.3, 0.24, 0.16] });
        M.box([x0 + 0.03, Y, z + 0.012], [x1 - 0.03, Y + 0.19, z + 0.155], { bev: 2e-3 });
        M.mat({ a: "plaster", grime: 0.3, tint: [0.44, 0.4, 0.31] });
        M.box([x0 + 0.0286, Y + 0.07, z + 0.05], [x0 + 0.03, Y + 0.13, z + 0.118], { bev: 0 });
        z += 0.17;
      } else z += 0.01 + 0.1 * r() * r();
    }
  }
  return M;
}
function smallMesh() {
  const M = new Mesh3(), y = FH4 + D3.h, r = rnd2(4);
  M.xf(TRS2(23.74, y, 52.22, -0.3), () => {
    const W = 0.34, H2 = 0.17;
    M.mat({ a: "timber", grime: 0.3, tint: [0.2, 0.1, 0.06] });
    for (const s of [-1, 1]) {
      M.box([-W / 2, 0, s * H2 / 2 - 8e-3], [W / 2, 0.024, s * H2 / 2 + 8e-3], { bev: 4e-3 });
      M.box([s * W / 2 - 8e-3, 0, -H2 / 2], [s * W / 2 + 8e-3, 0.024, H2 / 2], { bev: 4e-3 });
    }
    M.box([-W / 2, 3e-3, H2 / 2 - 0.062], [W / 2, 0.022, H2 / 2 - 0.052], { bev: 0 });
    for (let i = 0; i < 13; i++) {
      const x = -W / 2 + 0.026 + i * (W - 0.052) / 12;
      M.mat({ a: "timber", grime: 0.2, tint: [0.34, 0.27, 0.15] });
      M.tube([[x, 0.012, -H2 / 2], [x, 0.012, H2 / 2]], 16e-4, 4);
      M.mat({ a: "paint", grime: 0.2, tint: [0.1, 0.055, 0.04] });
      const n = r() * 6 | 0, put2 = (z) => M.xf([1, 0, 0, 0, 0, 0, 1, 0, 0, -1, 0, 0, x, 0.012, z - 65e-4, 1], () => M.lathe([[3e-3, 0], [88e-4, 35e-4], [0.0105, 65e-4], [88e-4, 95e-4], [3e-3, 0.013]], 8));
      for (let k = 0; k < 5; k++) put2(-H2 / 2 + 0.016 + k * 0.0133 + (k >= n ? 0.034 : 0));
      for (let k = 0; k < 2; k++) put2(H2 / 2 - 0.045 + k * 0.0133 + (r() < 0.4 ? 0 : 0.012));
    }
  });
  M.xf(TRS2(24.22, y, 52.32, -0.12), () => {
    M.mat({ a: "burlap", b: "paint", blend: 0.4, grime: 0.35, tint: [0.1, 0.13, 0.19] });
    M.box([-0.13, 0, -0.17], [0.13, 4e-3, 0.17], { bev: 0 });
    M.mat({ a: "plaster", grime: 0.18, tint: [0.6, 0.56, 0.45] });
    M.box([-0.122, 4e-3, -0.162], [-1e-3, 0.016, 0.162], { bev: 0 });
    M.box([1e-3, 4e-3, -0.162], [0.122, 0.012, 0.162], { bev: 0 });
  });
  M.xf(TRS2(24.3, y, 53.05, 0.3), () => {
    M.mat({ a: "timber", grime: 0.4, tint: [0.24, 0.15, 0.08] });
    M.lathe([[0, 2e-3], [0.036, 2e-3], [0.038, 8e-3], [0.036, 0.105], [0.032, 0.105], [0.032, 0.01]], 18);
    for (let i = 0; i < 4; i++) {
      const a = i * 1.7, h = 0.17 + 0.02 * (i % 3);
      M.mat({ a: "timber", grime: 0.2, tint: [0.44, 0.33, 0.17] });
      M.tube([[0.01 * Math.cos(a), 0.01, 0.01 * Math.sin(a)], [0.034 * Math.cos(a), h, 0.034 * Math.sin(a)]], 34e-4, 6);
    }
  });
  M.xf(TRS2(22.42, y, 53.02, 0.6), () => {
    for (let i = 0; i < 5; i++) {
      const q = [[0.1, 0.13, 0.2], [0.22, 0.12, 0.08], [0.12, 0.17, 0.13]][i % 3];
      M.xf(TRS2(0.01 * Math.sin(i * 2.3), i * 0.031, 0.01 * Math.cos(i * 1.9), 0.06 * Math.sin(i * 3)), () => {
        M.mat({ a: "burlap", b: "paint", blend: 0.4, grime: 0.35, tint: q });
        M.box([-0.11, 0, -0.15], [0.11, 4e-3, 0.15], { bev: 0 });
        M.box([-0.11, 0.026, -0.15], [0.11, 0.03, 0.15], { bev: 0 });
        M.box([-0.11, 4e-3, 0.146], [0.11, 0.026, 0.15], { bev: 0 });
        M.mat({ a: "plaster", grime: 0.3, tint: [0.54, 0.5, 0.4] });
        M.box([-0.106, 4e-3, -0.145], [0.106, 0.026, 0.146], { bev: 0 });
      });
    }
  });
  return M;
}
var LAMPY = 0.222;
function lampBase() {
  const M = new Mesh3();
  M.mat({ a: "rust", b: "paint", blend: 0.12, grime: 0.18, tint: [0.72, 0.54, 0.24] });
  M.lathe([[0, 0], [0.06, 0], [0.067, 5e-3], [0.066, 0.012], [0.048, 0.02], [0.034, 0.03], [0.03, 0.04], [0.046, 0.052], [0.064, 0.07], [0.068, 0.088], [0.06, 0.106], [0.04, 0.118], [0.022, 0.124], [0.018, 0.14], [0.028, 0.144], [0.03, 0.156], [0.027, 0.164], [0.027, 0.172], [0, 0.174]], 40);
  M.lathe([[0.0275, 0.166], [0.034, 0.169], [0.0275, 0.172]], 40);
  M.tube([[0.028, 0.158, 0], [0.052, 0.158, 0]], 22e-4, 6);
  M.xf(TRS2(0.056, 0.158, 0, 0, 0, PI6 / 2), () => M.lathe([[0, -4e-3], [0.01, -4e-3], [0.01, 4e-3], [0, 4e-3]], 12));
  for (let i = 0; i < 3; i++) {
    const a = i / 3 * PI6 * 2 + 0.5;
    M.tube([[0.03 * Math.cos(a), 0.166, 0.03 * Math.sin(a)], [0.062 * Math.cos(a), 0.24, 0.062 * Math.sin(a)], [0.105 * Math.cos(a), 0.335, 0.105 * Math.sin(a)]], 17e-4, 5);
  }
  M.lathe([[0.034, 0.432], [0.041, 0.434], [0.041, 0.44], [0.034, 0.442]], 32);
  return M;
}
var latheG = (P2, n = 48) => {
  const g = new LatheGeometry(P2.map((p) => new Vector2(...p)), n);
  g.computeVertexNormals();
  return g;
};
var shadeG = () => latheG([[0.144, 0.332], [0.145, 0.337], [0.141, 0.352], [0.13, 0.374], [0.112, 0.396], [0.088, 0.414], [0.062, 0.426], [0.04, 0.432], [0.036, 0.436]]);
var chimG = () => latheG([[0.022, 0.17], [0.0225, 0.186], [0.03, 0.206], [0.0345, 0.228], [0.032, 0.256], [0.0255, 0.292], [0.0215, 0.34], [0.0195, 0.42], [0.019, 0.525]], 32);
function phoneMesh() {
  const M = new Mesh3(), bk2 = () => ({ blend: 0.06, grime: 0.22, dust: 0.06, wet: 0, tint: [0.085, 0.085, 0.092] });
  M.mat({ a: "paint", b: "rust", grime: 0.2, tint: [0.085, 0.085, 0.092] });
  const tp = (q) => 1 - 0.34 * cl5(q / 0.155);
  prism(M, [[-0.098, 0.01], [0.098, 0.01], [0.052, 0.15], [0.04, 0.158], [-0.04, 0.158], [-0.052, 0.15]], -0.105, 0.105, { seg: 0.05, f: bk2, bev: 6e-3, taper: tp });
  prism(M, [[-0.106, 0], [0.106, 0], [0.106, 0.012], [-0.106, 0.012]], -0.114, 0.114, { seg: 0.08, f: bk2, bev: 4e-3 });
  for (const s of [-1, 1]) {
    M.mat({ a: "paint", b: "rust", grime: 0.15, blend: 0.05, tint: [0.09, 0.09, 0.095] });
    M.box([s * 0.058 - 7e-3, 0.15, -0.022], [s * 0.058 + 7e-3, 0.182, 0.022], { bev: 46e-4 });
    for (const q of [-1, 1]) M.box([s * 0.058 - 7e-3, 0.176, q * 0.026 - 6e-3], [s * 0.058 + 7e-3, 0.202, q * 0.026 + 6e-3], { bev: 46e-4 });
  }
  M.mat({ a: "rust", grime: 0.15, tint: [0.66, 0.52, 0.26] });
  M.xf(TRS2(-0.092, 0.07, 0, 0, 0, PI6 / 2), () => M.lathe([[0, 0], [0.015, 0], [0.015, 0.012], [7e-3, 0.013], [7e-3, 0.03], [0, 0.03]], 16));
  return M;
}
function crankMesh() {
  const M = new Mesh3();
  M.mat({ a: "rust", b: "paint", blend: 0.15, grime: 0.15, tint: [0.6, 0.58, 0.54] });
  M.tube([[0, 0, 0], [-0.014, 0, 0]], 56e-4, 8);
  M.box([-0.02, -8e-3, -7e-3], [-0.013, 0.062, 7e-3], { bev: 0 });
  M.tube([[-0.016, 0.056, 0], [-0.026, 0.056, 0]], 45e-4, 8);
  M.mat({ a: "timber", grime: 0.2, tint: [0.16, 0.09, 0.06] });
  M.xf(TRS2(-0.024, 0.056, 0, 0, 0, PI6 / 2), () => M.lathe([[0, 0], [75e-4, 0], [95e-4, 0.01], [95e-4, 0.03], [6e-3, 0.038], [0, 0.039]], 14));
  return M;
}
function handsetMesh() {
  const M = new Mesh3(), T = [0.07, 0.07, 0.076];
  M.mat({ a: "paint", grime: 0.1, tint: T });
  const P2 = [];
  for (let i = 0; i <= 14; i++) {
    const t = i / 14 * 2 - 1;
    P2.push([t * 0.098, 0.03 - 0.012 * t * t, 0]);
  }
  M.tube(P2, (k) => 0.0115 + 2e-3 * Math.abs(k * 2 - 1), 12);
  for (const s of [-1, 1]) M.xf(TRS2(s * 0.1, 0.022, 0, 0, 0, s * 0.24), () => {
    M.lathe([[0, 0.012], [0.014, 0.012], [0.022, 4e-3], [0.03, -0.012], [0.0325, -0.024], [0.0315, -0.032], [0.026, -0.034], [0.024, -0.031], [0, -0.029]], 26);
    M.lathe([[0.0325, -0.018], [0.0338, -0.021], [0.0325, -0.024]], 26);
  });
  return M;
}
function bellsMesh() {
  const M = new Mesh3();
  M.mat({ a: "rust", grime: 0.12, tint: [0.7, 0.55, 0.27] });
  for (const s of [-1, 1]) M.xf(TRS2(s * 0.036, 0.05, -0.088, 0, -PI6 / 2 + 0.32), () => M.lathe([[0.027, 0], [0.0275, 4e-3], [0.024, 0.013], [0.014, 0.019], [4e-3, 0.021], [4e-3, 0.025], [0, 0.026]], 24));
  return M;
}
function hammerMesh() {
  const M = new Mesh3();
  M.mat({ a: "rust", grime: 0.1, tint: [0.5, 0.49, 0.47] });
  M.tube([[0, -0.03, 0], [0, 0.012, 0]], 18e-4, 6);
  M.xf(TRS2(0, 0.012, 0), () => M.lathe([[0, -55e-4], [4e-3, -35e-4], [55e-4, 0], [4e-3, 35e-4], [0, 55e-4]], 10));
  return M;
}
function tinkerMesh() {
  const M = new Mesh3(), Z = [1, 0, 0, 0, 0, 0, 1, 0, 0, -1, 0, 0];
  M.mat({ a: "timber", grime: 0.42, tint: [0.5, 0.33, 0.17] });
  M.xf([...Z, 0, 0.0115, -0.11, 1], () => M.lathe([[0, 0], [85e-4, 1e-3], [0.0104, 8e-3], [0.0106, 0.04], [92e-4, 0.085], [76e-4, 0.13], [74e-4, 0.196], [7e-3, 0.206], [0, 0.2065]], 14));
  M.mat({ a: "rope", grime: 0.55, tint: [0.4, 0.33, 0.24] });
  M.tube(Array.from({ length: 49 }, (_, i) => {
    const t = i / 48 * PI6 * 2 * 6;
    return [Math.cos(t) * 0.012, 0.0125 + Math.sin(t) * 0.0115, -0.092 + i * 75e-5];
  }), 21e-4, 5);
  M.mat({ a: "rust", grime: 0.1, tint: [0.72, 0.74, 0.78] });
  M.xf(TRS2(0, 0.0135, 0.076, 0, 0, -PI6 / 2), () => M.lathe([[0.01, -0.012], [0.0112, -4e-3], [0.011, 8e-3], [92e-4, 0.014], [0.01, 0.019], [0.0128, 0.023], [0.0132, 0.034], [0.0122, 0.0372], [0, 0.038]], 22));
  M.xf([0, 1, 0, 0, 0, 0, 1, 0, 1, 0, 0, 0, 0, 0.0135, 0.076, 1], () => prism(M, [[-0.054, -22e-4], [-0.01, -0.0112], [4e-3, -0.0112], [4e-3, 0.0112], [-0.01, 0.0112], [-0.054, 22e-4]], -0.0108, 0.0108, { seg: 0.03, bev: 12e-4 }));
  return M;
}
function sandalMesh() {
  const M = new Mesh3(), r = rnd2(77), str = (k = 1) => {
    const t = (0.86 + 0.28 * r()) * k;
    M.mat({ a: "rope", grime: 0.2 + 0.2 * r(), tint: [0.7 * t, 0.55 * t, 0.29 * t] });
  }, W = (z) => 0.047 * Math.sqrt(cl5((0.14 - z) / 0.04)) * (1 - 0.1 * sm4(0.06, -0.03, z)), X2 = [-0.031, -0.0105, 0.0105, 0.031], N = 15;
  for (let i = 0; i < N; i++) {
    const z = 0.13 - i * 0.0108, w = W(z) + 16e-4 * (r() - 0.5), P2 = [[-w, 5e-3, z]];
    for (let j = 0; j < 4; j++) P2.push([X2[j] * w / 0.047, 0.0105 + ((i + j) % 2 ? 5e-3 : -3e-3), z + 14e-4 * (r() - 0.5)]);
    P2.push([w, 5e-3, z]);
    str();
    M.tube(P2, 6e-3, 6);
  }
  const fray = (p, a, n, L) => {
    for (let i = 0; i < n; i++) {
      const b = a + (i / (n - 1) - 0.5) * 1.5 + 0.2 * (r() - 0.5), l = L * (0.6 + 0.6 * r());
      str(1.08);
      M.tube([p, [p[0] + Math.sin(b) * l * 0.5, p[1] + 6e-3 * r(), p[2] + Math.cos(b) * l * 0.5], [p[0] + Math.sin(b) * l, 16e-4 + 0.01 * r() * r(), p[2] + Math.cos(b) * l]], 11e-4, 4);
    }
  };
  for (let j = 0; j < 4; j++) {
    const x = X2[j], e = [x * 1.25 + 6e-3 * (r() - 0.5), 45e-4, -0.108 - 0.018 * r()];
    str(0.94);
    M.tube([[x * 0.8, 0.0105, 0.126], [x, 0.0105, 0.05], [x, 0.01, -0.022], [x * 1.04, 78e-4, -0.065], e], 36e-4, 6);
    fray(e, PI6 + x * 6, 6, 0.045);
  }
  str();
  M.tube([[-0.012, 0.012, 0.12], [-7e-3, 0.036, 0.128], [0, 0.044, 0.124], [7e-3, 0.036, 0.128], [0.012, 0.012, 0.12]], 34e-4, 6);
  for (const s of [-1, 1]) for (const z of [0.062, 0.012]) {
    str();
    M.tube([[s * 0.044, 6e-3, z + 0.013], [s * 0.056, 0.024, z + 7e-3], [s * 0.058, 0.03, z], [s * 0.056, 0.024, z - 7e-3], [s * 0.044, 6e-3, z - 0.013]], 3e-3, 6);
  }
  str(1.05);
  const q = [-0.098, 4e-3, -0.07];
  M.tube([[0.04, 6e-3, -0.026], [0, 0.015, -0.031], [-0.04, 7e-3, -0.034], [-0.07, 42e-4, -0.046], q], 44e-4, 6);
  fray(q, -2.3, 8, 0.055);
  for (let i = 0; i < 7; i++) {
    const x = 0.075 + 0.05 * r(), z = -0.02 - 0.1 * r(), a = r() * 3, l = 0.03 + 0.035 * r();
    str(1.05);
    M.tube([[x - Math.sin(a) * l, 14e-4, z - Math.cos(a) * l], [x, 3e-3, z], [x + Math.sin(a) * l, 14e-4, z + Math.cos(a) * l]], 12e-4, 4);
  }
  return M;
}
function clockMesh() {
  const M = new Mesh3();
  M.mat({ a: "timber", grime: 0.25, tint: [0.17, 0.09, 0.055] });
  const R2 = (P2, n = 48) => M.xf([1, 0, 0, 0, 0, 0, 1, 0, 0, -1, 0, 0, 0, 0, 0, 1], () => M.lathe(P2, n));
  R2([[0.168, 0.02], [0.172, 0.034], [0.186, 0.044], [0.202, 0.04], [0.208, 0.024], [0.208, -0.03], [0, -0.03]]);
  M.mat({ a: "rust", grime: 0.2, tint: [0.66, 0.52, 0.26] });
  R2([[0.16, 0.014], [0.166, 0.026], [0.17, 0.03], [0.171, 0.022]]);
  M.mat({ a: "timber", grime: 0.25, tint: [0.15, 0.08, 0.05] });
  M.box([-0.075, -0.4, -0.03], [0.075, -0.17, 0.022], { bev: 0.01 });
  return M;
}
var SK2 = [
  { lo: [-0.4005, -58e-4, -0.2556], hi: [0.4091, 0.1656, 0.2558], d: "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" },
  { lo: [-0.3661, -7e-3, -0.2458], hi: [0.3745, 0.1781, 0.2415], d: "TwbWAj8EggcbBvUH0gUNBdADpQISArIBaQEtAfgAyACdAHcAVQBAAEQAawDsAMoBBANpBHEFAwkSD4QKnAg1BUgF8QVSCNAFDgUHBJ4DdgNQAyoDAwPdArYCjAJiAi4C+QGxAUYBiQE6AgMDaQQtB+AMQhCKDI8NYAuGB+wFqAcjBs0FzQXtBRUGBgYABuoF1AW2BZIFZgUtBQAFWwTaA6YDoAMEAyEGagsnDoAOmAoxDBgPTQ2ZCR8ImQjnCDUJhAmpCcEJwgnBCbMJoQmDCVUJHwnPCGgIBAmEB10G9wWwCvYMmwpBCrEQmhBrEN4PyQ8xDQ8NdA22DfsNFA4xDjYOOw41DigOEA7nDbINYQ0oDfsNDQzoClgMeA1aDpwOnQ5EFX8W2BZOFi0VcRPUEuISCxMsEz8TThNVE1kTVxNOEzkTGBPkEqISZRL3Eo0RchEmEr4TlBSvFJEUvxsuG9wacRoSGu0ZMRnzGOIY3xjeGNwY2hjXGNIYyRi3GJoYbxg8GPoXyReLF9AXwhhmGDYYShhbGBsimyEUIbIgYCAOIJcfTR8gHwYf8R7iHtUeyx7CHrgepx6OHmweQh4XHvUd8B1FHuMewh4jHtQd2R3aJusmVScaJ9kmVyYIJrAldSVLJSwlESX7JOUk1STDJLIknCSCJGgkUSRNJGIklCS2JLAkiCQoJCMkPi1ILRotWC0uLagsZiwgLOwrwiuhK4QraCtPKzgrJCsRK/0q6SrVKsoqySrRKs4qyCq7KqcqmyqYKtQy/DKWM5MzVDMmM9IyijJSMigyBzLoMcsxrTGQMXMxWzFGMTYxLTEsMTUxQTFBMS4xHjEVMQkxBTE3OT45RjlSOXQ5gTkxOfw40TiqOIs4bjhTODc4HDgAOOc30jfCN7c3sTewN643pzeZN4s3fzd3N3k3oz+sP7E/wz/MP7o/oT9qPzk/ET/xPtM+tz6aPn0+Xz5CPiw+HT4VPhU+GT4dPhc+CD75Pe896D3oPRdGG0YhRiVGIUYTRv1F20W2RZNFdkVbRUFFJ0UORfRE2kTERLNEp0SeRJhEkESGRHhEaURdRFREUESJTIxMkEyZTJJMg0xyTElMIUz7S9xLwEulS4pLb0tSSzdLIEsRSwdLAkv/SvxK9ErmSthKzUrHSsRK9FL7Uv9S/1L4UupS1lK6UptSfFJhUkhSMFIYUgJS6VHSUb1Rq1GbUY5RglF2UWlRWVFKUTxRMFErUWdZbFluWXFZallcWUhZJ1kFWeRYx1isWJNYelhhWEdYL1gaWAlY+1fxV+lX4FfVV8dXuVetV6NXmlfTX9pf3V/bX9NfxV+yX5lff19kX0xfNF8fXwlf9V7hXs1euF6kXpFegF5vXl5eTV47XipeGl4MXv9dR2ZLZk1mTGZEZjZmImYHZullzGWyZZllgmVrZVVlP2UqZRVlA2XxZONk1WTHZLhkqWSZZItkfWRzZLJsuWy7bLhssGyibJBsemxjbEtsNmwhbA1s+2vra9tryGu0a55rh2txa1xrRmsxax1rCmv4aulq22olcytzK3MpcyBzEnP/cudyzXK0cpxyhnJxcl1yS3I4ciVyEHL8cehx1XHBca9xnHGKcXhxaXFacU9xj3mYeZt5l3mOeYB5b3lbeUd5M3kgeQ15/HjseN540njCeK14lnh8eGJ4SHgueBV4/nfqd9d3x3e5dwOACYAKgAeA/X/vf91/yH+yf5x/h39zf19/TH87fyx/HH8Jf/R+3X7Gfq5+l36Afmx+WH5Hfjd+LX5rhnaGeoZ3hm6GX4ZPhjyGK4YahgqG+oXphdmFyoW/hbSFooWLhW+FUoU0hRaF+YTfhMqEt4SmhJeE4IzojOmM5ozcjM6MvYypjJaMg4xxjF+MTIw4jCWMFYwJjPuL6IvQi7aLmot/i2SLTYs4iyaLFYsKi0eTVJNak1eTTpM/ky6THZMOkwCT9JLmktiSx5K1kqWSmJKMknqSYJJBkh+S/JHckcCRqZGXkYaRdZG7mcaZyZnFmbyZrZmcmYuZeplqmVuZTJk7mSiZE5n/mO+Y45jWmMGYpZiGmGaYSJgumBiYBpj1l+iXIqAyoDmgN6AtoB2gDaD9n/Gf55/en9Wfyp+6n6iflZ+Dn3OfZJ9Ony+fCZ/inryenp6InneeZ55Vnpamo6anpqWmm6aMpnuma6ZdplCmRaY6piymHKYJpvWl46XRpcOlsKWUpXGlTaUqpQ6l96TmpNWkxqT8rA6tGK0WrQut+KzorNus0azMrMeswqy5rK2snayMrHqsZ6xUrD2sHazzq8armqt6q2OrV6tKqzircbN/s4WzhLN4s2izWLNKsz+zNrMtsySzGbMLs/yy67Lassmyt7KhsoKyW7Iysgqy67HVscaxt7Gnsdi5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" },
  { lo: [-0.4231, -0.014, -0.2726], hi: [0.4182, 0.1334, 0.2761], d: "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LxyqGycboxolGq4ZRRnrGKEYahhEGC8YKBgvGD4YVhhyGJEYsBjtGJUecTMUUqV0XHbFU2E1AiLKHBkcohsoG7EaOxrPGWsZFxnQGJkYcRhXGEoYRxhNGFgYaRh9GJcYHhnJHmgyY1EgdD92pFNGNQ8ihRzmG3obDxuiGjka1Rl8GS0Z7Bi3GI4YchhgGFgYVhhbGGIYbRh/GN8YUx7FMtVRXXT6dWZTBzWcIUUcmxs9G90afxogGsoZeBkzGfYYxRieGIEYbhhhGFwYWhhdGGIYbxjNGF4emzJ/URd0yHUyU980TSHdG0Qb7xqfGksa+xmuGWgZKRn0GMcYpBiIGHQYZhheGFoYWBhaGGIYwxhUHngyLlG6c3B13lJ8NBchahvfGpsaVRoRGssZihlNGRgZ6BjCGKEYiBh1GGcYXRhXGFMYURhZGLgYRB4qMtNQYXMrdZNSNjTUIAcbfRpCGgsa0BmXGWAZLhkAGdgYthiaGIMYchhkGFoYUhhMGEgYTBisGBse9jF5UPtyw3QxUs4zQyCvGiAa7xnAGZEZYRk1GQsZ5hjEGKgYjxh8GGsYXhhTGEkYQhg6GDwYjhjrHZwxFVCScmp0z1FnMwAgNBrIGZ8ZexlVGTAZCxnqGMsYsBiYGIMYchhjGFUYSBg8GC8YJBgfGHMYmR1SMaJPGnLxc1lR3TJIH/IZexlaGT0ZIBkBGeUYyhiyGJsYiBh2GGYYVxhIGDgYJRgTGP4X8RcmGGYdwDAkT51xg3PcUEQyzx58GTcZHRkHGfAY2RjDGK4YmhiJGHgYaRhZGEkYNRgeGAMY4xfDF6QX4xeuHEswqE4mcepyQlAyMbsdRhn+GOsY2hjJGLcYphiWGIcYeBhqGFsYShg2GBsY+RfOF50XZBc1F2IX+RujLwtOnXB2cqVP7i9fHOIY0hjCGLUYqBibGI4Yghh2GGkYXBhNGDkYHRj4F8QXhBc1F98WkRYMFokbfS46TeJvG3JoT18uwRqyGKoYohiYGI8YhRh7GHEYZxhcGE8YPhgkGP8XyRd/Fx8XqxYpFoYV+hT+InYsP0wFb9pxMU+pLfIZlBiOGIgYgRh6GHMYbBhkGFwYURhDGC0YDBjZF48XJhedFvUVMxVrFIsUBRZgK/hNn258ccxOcS22GX4Yehh1GHAYaxhmGGAYWhhSGEcYNxgcGPEXrhdKF74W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" },
  { lo: [-0.4724, -0.0121, -0.2533], hi: [0.4494, 0.1553, 0.2459], d: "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" },
  { lo: [-0.3507, -0.0185, -0.2627], hi: [0.3764, 0.1418, 0.2638], d: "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" },
  { lo: [-0.4399, -22e-4, -0.2565], hi: [0.4625, 0.1474, 0.2437], d: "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" },
  { lo: [-0.4243, -0.0139, -0.2344], hi: [0.4246, 0.1619, 0.2346], d: "1gATADMALwKPBEcILAr0B20Hswe/CAkKKgvgCzAM4wsNDHMKRAnZB/MGcQZtBk8I0gbfAncAAADzAKcFjwQ+BM8ExgW7B60KOQm4Cn0Jegn+CQELtAsSDPwLcAuECmwJ4QjHCMwJUQiLCX0GmgRjBBcG4wXaC4UKlQlBCU0JqQl6CnwLww2SDBwM9AvtCxcMJgwZDPoLtQulC7YLzQvBDMAK9wkoCfwIuAkQC6wL9BBSED8Pxg5+DnsOoQ5HD8MQKBAlEOoPvg+gD5UPkQ+SD6UPvg8lEJ4PNQ+4DmIOXA6PDpoP2xAuEfgU9hU/FYQUIBT2E+oT9BMlFHYUrhSxFKAUkBSFFIQUiRSTFJgUhxRQFBQU9xP4EyAUnRTgFC0VcRbbGuEaBxuLGv0Z0xm+GbwZwRncGfIZAxoHGgUaBBoEGgUaBhoAGu4Z3hnPGdcZ8hkzGnYa3BrMGuUaKiCnIBIhdSADIMAfox+ZH5sfoR+qH7Afsx+1H7UftR+3H7cfth+0H7Iftx/KH/MfMiCQIJ8gySDPIB8mUSZBJhcm9iXMJa4loCWcJZ0lnyWiJaMlpCWkJaUlpiWoJaolrSW0JcAl1yX5JTImdSZYJjMmNiYkLA4sBSwALAkszyutK5wrlSuUK5QrliuWK5YrlSuVK5UrliuaK6ErrCu9K9krASw0LHAsXSw0LCksKzIIMv0x9zHuMdQxwDGyMawxqjGsMa0xrjGuMa0xrDGrMawxrzG2McEx0THmMf4xGTI2MjgyLTItMiE4FjgEOP437zfdN8I3szeqN6o3qjerN6s3qzerN6o3qTeoN6s3sje/N9E36zcKOBg4GzgmOD04MjgHPgk+Aj76Pe494D3SPcg9xD3EPcU9xT3GPcc9xz3IPcc9yD3KPdA92T3nPfc9CD4UPhw+JT4rPjA+DkQXRAxEBET3Q+dD1kPKQ8RDwkPAQ8BDwUPCQ8NDxEPFQ8VDx0PNQ9hD50P7QxBEHUQkRC9EOUQ8RBBKEEoKSgNK+knvSeVJ3knbSdxJ3EndSd9J4UnjSeVJ5UnmSehJ7En0Sf5JCkoWSh9KJUorSi5KO0ocUBxQFFAMUAFQ9U/pT+FP3U/bT9lP2k/cT95P4E/hT+NP5E/lT+pP8k//Tw1QHFAnUC5QNVA9UDZQGFYYVhRWD1YHVgBW+FXzVfJV9VX4VftV/lUBVgNWBFYFVgZWB1YKVhBWF1YfVidWLFYwVjJWMVYrViRcI1wdXBdcDlwFXPxb91v0W/Vb9lv5W/tb/lv/WwFcAlwDXARcCFwPXBdcIlwrXDNcOFw8XD5cNVwhYiFiH2IbYhZiEWIMYgliCWIPYhZiGmIeYiFiI2IlYiViJWImYiliLWIxYjZiOWI7YjtiOmI2YjNiLmgsaChoI2gdaBZoD2gLaApoDWgRaBZoGWgcaB5oIGghaCJoI2gnaCtoMWg4aD1oQWhDaERoQ2g9aCtuKW4qbihuJm4jbh9uHm4ebiVuLm41bjpuPm5BbkNuRG5FbkZuSW5Lbk1uTW5NbktuSG5DbjtuNm42dDV0MnQwdCx0KHQjdCB0HnQgdCZ0LXQydDd0OnQ+dD90QXRDdEZ0SXRMdE90UXRRdE90TXRIdDp0LXoxejR6NXo0ejR6M3ozejR6OXpBekp6UXpXelx6YXpjemV6Z3ppeml6aXpmemF6W3pUekx6Q3o4ejKAPYA8gDyAOoA5gDaANYA0gDWAOoBCgEmAUIBVgFqAXYBggGOAZYBngGiAZ4BlgGGAXIBWgE6ARIAxhjeGPYY/hkKGRIZGhkmGTYZShliGYYZphnGGeIZ+hoOGhoaJhoqGiIaFhn6GdoZshmGGVoZMhkGGPIxEjEaMSIxIjEmMSoxLjEyMT4xUjFyMZIxsjHKMeYx9jIGMhIyGjIaMhIx/jHmMcoxojGCMVoxNjDySPZJFkkqST5JTklmSX5Jlkm2SdZJ+koaSj5KXkp6SpJKpkqySrJKokqKSl5KKknySbpJgklWSSpJAmEuYTphTmFaYWZhcmGGYZZhsmHKYe5iCmIuYkpiZmJ+Yo5immKeYpZigmJiYjZiCmHWYaZhemFeYOZ5Dnk2eU55bnmKeap50nn2eiJ6SnpyepZ6unreewJ7Hns2e0J7Pnsmev56wnp+ejJ56nmmeXZ5UnkSkUKRWpF2kYqRopG6kdqR9pIakjqSXpKCkqqSypLukwaTHpMqkyaTFpL2ksaShpJKkgaRzpGekYaRCqkqqVKpcqmWqb6p6qoeqk6qgqquqt6rCqs2q16riquqq8ar0qvKq6qrdqsmqs6qbqoWqcapjql6qTrBWsF6wZrBtsHawf7CKsJSwoLCpsLSwvrDJsNOw3LDksOuw7bDssOWw2bDJsLWwobCNsHuwbrBrsEy2TbZZtmK2brZ6toi2mLaotre2xrbUtuC27Lb3tgK3DLcUtxa3FLcKt/q24rbGtqm2jrZ2tmi2ZrZOvFy8Y7xtvHe8gryOvJy8qry4vMS80bzcvOi887z9vAa9DL0OvQy9BL32vOK8ybyvvJa8gbx0vHK8R8JTwl3CZsJ0woHCk8KnwrvCzsLfwu7C/MIJwxXDIMMpwzHDM8MxwyfDFcP5wtjCtsKXwnrCZsJzwlHIYMhpyHLIfsiLyJrIrMi9yM7I3cjsyPjIBckPyRjJH8kkySbJJckdyQ/J+MjayLzInciCyHbIachOzljOYs5pznrOhc6azrPOyc7gzvTOBM8RzxzPJc8tzzXPPM8/z0DPOc8qzwzP5c7CzqDOe85ozkPOWdRk1GvUddR41I3Uo9S51M3U3dTq1PXU/tQG1Q3VFNUa1SHVJtUq1SjVHtUH1efUxtSj1H/US9RP1FraXtpo2mvaW9p72qPawNrQ2t/a5Nrr2vDa9tr62gHbCNsT2x/bK9sx2y/bFtvk2sjaqdqB2jnaSNph4GbgSeBd4GzggOCq4L/gwuCv4KHgoOCi4KPgp+Cw4LbgxeDY4PLgA+ES4Q/h2uCc4IvgeeA54K3fWOZh5iLmDeZU5nzmiuZR5krlCOYf5i3mLuYo5iLmM+Y45k/mbuag5sPm9ebz5nLlIuTs45XlK+aP5T/rCutZ6yPsYewW7LbrfevC6djqNOtS603rPOsU6yvrQ+tn64br3esR7E/sbuxN66LpDej854Pqnus28Qrx8PAH8kTwC+yM7GjvUO6f7+fvAvDk79DvkO/M7qvvC/Ae8JLw8/Ba8brxBvE378ztPewL7MLs2PSV9Tj3DfYf8ovtz+538knznPNr8zfzMvNB80fzRfJK87LzB/S58+X0pPUy9lv29vQG8zvyvvBR8Hv6c/s8+zj39/GU7+zxEPXe9ZL1q/T98jH0rPSg9Qb2EPZg9dD2efb898L4oPmL+m36ifgm9sP2gfX//1z/bvwD96XykfJu9TP3/vap9ab08vI59Kn0y/Us96H3DfeY+Dz5f/nO+Ez7a/w//VX9UvtG9znz1gATADMALwKPBEcILAr0B20Hswe/CAkKKgvgCzAM4wsNDHMKRAnZB/MGcQZtBk8I0gbfAncAAADzAKcF4wVOBFQEQAUNB8sJwAdyB/AH2wgdCi0L2wsnDPALagtvCicJMwi1B8MIlQYSBjAFOwT4A2oE4wXaC1oK+AjACKEIogjQCOoIYAmmCc4JRwowC8wLCAzZCz4LWQr6CckJnAmuCVUJ0giqCL0IHwlFCqwL9BAKEHYOKg76DcsNuA28DcANxg3GDcUNyQ3SDdkN3A3bDdwN3w3jDeUN4A3mDfYNFA5TDsgO+A8uEfgUsBSaFNsTwhO3E7ATrxO3E7oTvxPJE9cT5BPuE/AT6hPiE9wT1hPME8QTuhO2E8kT+xObFO0VcRbbGp8aThr/GdcZxRm8GbkZuhm9GcIZyhnTGdwZ4xnnGeYZ4xnfGdoZ1BnMGcQZvRnBGfQZahpbG+UaKiAlIHMg/x/ZH8ofwh+/H8Ifxh/LH9Mf3R/nH+8f8h/vH+of5R/fH9gf0B/HH7wftB/UH4kgxyDPIB8mISYhJgQm6iXXJcwlyCXHJcklzSXUJdsl4iXoJesl7CXqJecl5CXfJdol1CXOJc0l8yVpJjEmNiYkLC4sGiwSLO8r3SvTK88r0CvSK9Yr3SvlK+wr8iv0K/Mr7yvrK+Yr4CvZK9MrzSvLK/4rOyw+LCksKzIRMhMyCzL3MeUx2zHWMdQx1jHZMd0x4zHpMe0x7zHwMe8x7DHpMeYx4jHfMdwx3TH/MR4yLjItMiE4HzgfOBc4/zftN+M33jfdN9434jfnN+038jf2N/c39TfxN+w36DfjN9832zfZN943CzgmODs4MjgHPhM+Fj4OPv898D3nPeI94D3hPeM95z3rPe898j30PfM98T3uPew96T3nPeY95T3uPQk+Hz4tPjA+DkQhRCNEG0QJRPlD8EPqQ+lD6kPsQ/FD9UP5Q/tD+kP4Q/RD70PrQ+dD5UPkQ+RD8kMTRCtEOkQ8RBBKF0oYShJKBkr5SfFJ7EnrSetJ7knxSfRJ90n5SfpJ+kn4SfZJ9EnySfJJ80n2SQBKEkohSilKO0ocUCRQJlAfUBFQBFD7T/ZP9E/1T/dP+k/9TwFQAlACUABQ/U/6T/dP9E/0T/RP908FUBxQLlA7UDZQGFYcVhtWFFYLVgFW+lX2VfVV9VX3VfpV/VUAVgNWBVYFVgVWBFYEVgNWBFYGVgxWEVYaViNWK1YrViRcKVwoXCJcF1wMXARcAFz+W/9bAFwDXAZcClwLXA1cDFwLXApcCFwIXAhcClwOXBdcJVwxXDtcNVwhYiBiHWIWYg5iB2ICYv9h/mH/YQFiA2IGYgliDGIPYhFiEmITYhRiFWIWYhpiIWIiYiNiJmIsYjNiLmgtaCtoJGgbaBJoDWgJaAhoCGgKaAxoD2gSaBRoFWgWaBZoFmgWaBdoGGgcaCNoKWgtaDNoO2g9aCtuJG4ebhduEW4MbgluB24HbghuCm4Mbg9uEm4UbhduGW4bbhxuHm4fbiJuJ24vbjBuLW4sbi9uNm42dDJ0LHQldB90GHQUdBJ0EXQRdBN0FXQXdBl0G3QcdB10HXQddB50IHQjdCh0MnQ4dDd0N3Q9dDp0LXomeiB6GHoUehB6D3oOeg96EXoTehV6GHoaehx6HnogeiF6I3oleid6Knovejd6PXo3ejN6NXo4ejKANYAugCaAIYAdgBuAGYAagBuAHIAegCGAIoAkgCSAJYAlgCaAJ4ApgC2AMoA8gEWAQYA9gECARIAxhimGIIYYhhWGFIYUhhaGF4YahhyGH4YihiSGJoYohiqGK4Ythi+GMYY1hjqGQIZGhkCGPIY9hkGGPIw3jC+MJ4wjjCGMIYwhjCKMJIwmjCiMK4wtjC+MMIwxjDGMMow0jDaMOow/jEeMUIxLjEWMR4xNjDySK5IhkhiSFpIYkhqSHZIgkiOSJpIpki2SMJIykjWSN5I5kjuSPZJAkkOSR5JLkk6SSpJGkkaSSpJAmDqYL5gnmCWYJZgmmCiYKpgtmDCYM5g2mDmYO5g9mD6YQJhCmESYR5hKmE6YVJhZmFSYT5hQmFeYOZ4uniKeGJ4WnhueH54kniieLJ4wnjSeOJ48nj+eQp5FnkieS55OnlGeVJ5XnlieV55UnlGeUJ5UnkSkPaQxpCekJaQopCukL6QypDakOaQ9pEGkRKRHpEqkTaRPpFKkVaRYpFukXqRhpGKkXqRapFqkYaRCqjKqJKoYqhaqHqokqiqqL6o0qjmqPqpCqkeqS6pQqlOqV6pbql6qYqpkqmaqZqpjqmCqXapZql6qTrBAsDKwJ7AksCqwL7A0sDiwPbBBsEWwSbBOsFKwVrBasF6wYbBlsGiwa7BtsG6wbLBpsGawY7BrsEy2NbYmthi2FrYgtii2LrY0tjm2PrZDtkm2T7ZVtlq2YLZktmm2brZxtnW2drZ1tnG2b7ZptmC2ZrZOvEO8M7wmvCO8K7wxvDa8Orw/vEO8SLxNvFO8WbxfvGW8arxvvHO8eLx7vH28fLx5vHa8cbxsvHK8R8I4wijCGcIWwiHCKcIvwjTCOMI+wkPCSsJSwlrCYcJowm/CdcJ7woDChMKGwoXCgsKCwnXCY8JzwlHIRsg1yCfIIcgqyDDINcg4yDvIQMhFyEzIVMhcyGXIbMh0yHrIgMiFyInIjMiLyIjIhsh9yHPIachOzjzOKc4YzhjOIs4pzi7OMs41zjrOQM5IzlHOXM5mzm/OeM6AzofOjc6SzpbOls6WzpnOgc5qzkPOWdRI1DfUJ9Qi1CvUMdQ01DfUOdQ91EPUS9RV1F/UatR01H3UhdSM1JPUmNSb1JvUm9Sa1IvUXtRP1FraL9os2hbaHdoo2i3aMNo02jbaO9pB2kraVdph2m3ad9qB2oraktqa2qDap9qo2qfasNqX2inaSNph4DbgLuAl4CXgMeA34DrgPOA+4ELgSeBR4FzgaOBz4H7giOCR4JngoOCm4KvgrOCw4KjgheBF4K3fWOYn5u7lHuYj5jPmN+Y45j/mPuZD5kvmU+Zh5m7meeaE5o7mmOaf5qjmrua65r3mseaJ5iXmdOWP5T/rCez96yHsL+w47D7sQOxC7EDsR+xN7FbsY+xy7H/siuyV7J7spuyu7LXsu+y77LjsAexw6x7rnus28Zfx6fE88ibyRPI88jDyO/Iz8i/yM/I98kryTPJU8l3ycPJ+8obyjvKK8pvydPLB8sfxufHJ8MLs2PQt9vH39fep92P38fZJ9qP1rvOl9DH0Q/TX9Lz1IvZv9rz23fb49hb3H/es9hT16Pf39yz3/PNR8Hv6F/wG/H34S/Si9vb37/fb9pn1pvT+8jn0ufTW9Tv3AfiP+L74K/lX+bf50/lj+IL7gv3h/En5gfX//1z/bvwD96XykfJu9TP3/vap9ab08vI59Kn0y/Us96H3DfeY+Dz5f/nO+Ez7a/w//VX9UvtG9znzV0dLWs9ezV5iX2dfI2DTYbFj92UEaAJq/GvBbV5vtHCZcZNylXNmdGl1fHYad/l15XhnexZ9T4IHlohY5Wqtc6J49nuhfM18x340fD+CKoVPh/OIq4o/jImNjo6mj+OQZJGLkdCOCpNukteVIZgilG2BhYaSWhJx3oCFi9+SEphnmt2ZgJUKmz2fwKLBpcOnbKm4qp+rSqz2qyKrpqo1qL2t5q8isKirrqG5knx/5FordSOKoZe/oZqpRa+jsDOux7Iktf64i7yDv3zBs8Irw6jCscEQv4PB/8IOxMfDgL9vt+umRpMxfPpcoXXQjgWgtqsotcm8yMKPxhzHPMilynDNFNAE0inTjdM80+PSFtPG00PUT9J9zofHFLo8oU6KEnfpW/d1eo9IpNSy7rwnxfPLetFR1JXWp9jE2t/cet6U3x3gM+Av4Dngb9/N3czZ1dMByrC5g6JkiBpwtFtsdU2O4aI9tcDBnsoC0tbXX9x43x/iQ+Qu5qznvOhK6WbpK+k/6IzmC+Ph3abV+cqZuumg4ofobihcvnBPhxue+7VWxFbOLdZ33GbhNeU16Jzqmuwi7jnvzu/U7yvvte3k6n3mnd/u1crIRLkApJGLh3LQXNF1HowJol+1JsSAz3nYJt975Hnosesu7kbw5/E78+3zAvQ48z3x9O2Q6O7grNWaxya2cKJvjPxzlV0Ldx2O26GEssXDatDG2crgJOYA6hLtYe9u8Ubz7fQ09pL26PXL8wTwPer84YfWIsQxsYWeQoz/c3RdbHcTj+Kja7VMxKHQVNpn4X/mAupq7G7uePCD8rf0kfbc9373YfVd8ebqDeIg1mnH1bXLopaM9HNxXp53/Y71o/a1DcUx0cHafeEb5rLotuqj7N7uQPHP8032Nvh5+IL2WvKv63bia9YMyOG23KLsi95zDl9neJGPWKRTtovFr9Hv2krh8uT65sno7Opn7Q/w6vK99Tr48fhQ9zHzauwg4wTXasjotviii4zpc4lfxHgZkPek5bYRxg3SEtu64KHjQuU354jpN+wY7zHyT/UW+FT56Pfh8xjtvOOP19TIRLc0o7KMCnT7X0R5ipBtpWe3hcZs0hzbauCT4iPkM+aj6Hbrfu7C8Q31F/iY+Wr4dfSt7UnkDdhQyce30KPVjFpzb2C1eQaR76Xmt//Gy9JY2z/gEuKt48zlTeg061LurfES9Tv48Pnc+PT0Le6/5HrYnsnrt3ujg4widM9gHHpmkU6mTbhrxzrTvNuN4E7i6+ML5o3od+uX7vbxYPWR+FP6Sflk9ZXuHOW92MbJ7bemo/+MVHQoYW96wZGwprK42sfB02DcceFI49/k9OZq6UTsVe+l8v/1IfnO+rj5wvXo7l/l9dj4ySq48KMXjTZ0bWGzevuR6KbzuDfIQNQ13Zfi5eRr5mroxOqB7XPwo/Pe9tb5YPsi+hn2KO+U5R7ZFso0uNKjCY2IdK1h73o5kienObmRyNTUDt4R5Obmhuhl6pvsLe/y8fP0+PfC+vv7kvpe9ljvr+Uw2S3KY7g9pF+NHHTeYRd7R5Izp1O5zMg61ezeZeUi6e3qpuyv7hDxoPNp9jf5tPuo/PP6nPZy77vlLdkeyj648qM/jcR0tmFxe7WSdqd4ufvIoNWb38XmK+tq7Rrv9fAi83j1BfiG+sT8R/1V+8T2f++w5RnZC8o4uBqkbY3GdBZiGHtRkkinaLkLydHVKeCt59vsku9Z8RjzEfU494L50Pu2/ej9nPvj9nXvmOX12OfJHbj8o2yN+XQiYkN7T5Itp1W5Ccn81YDgbugC7mTxSPP19NX2zvjx+vv8ov5i/tr75/Zh73DlyNjAyf+3/aN0jf10GGI0ez6SDKcvufHI9dWr4MfowO5z8pn0TfYl+A76Dfzz/Uj/yf71++H2Oe895Y/YisnVt9qja40LdQhi+noKkvKmGrneyO3VsODr6APv7/I79RX3/vjv+uX8pf7H//v+/Pu+9gTv/eRO2FHJpLe+o1aN/nSHYSl7P5LqpvK4sMjA1Yjgxuja7sbyLfUs90v5VftZ/Q//+/8K/937iva97rHkA9gLyWu3jaM1jeV0omGeeqaRhaa5uH/IkNVO4G3oXe4E8nX0wPYX+V37ev0x////4P6b+zL2X+5V5K3XwMgnt1Oj/4y2dFBhaXpxkT6mZbgzyETV8d/254rt3/BW8+j1nPgR+1n9F//D/43+Lfu99evt5+NN12rI37YTo8OMcnT5YP95CJHapQu42cfp1I3fbOfO7KvvJ/ID9f73rvoN/cr+Vv/3/Yj6FvVP7WPj2tYMyIm2vKJvjCV0iGCceZKQaaWct2vHetQZ3/TmNuzT7m7xbvSQ91H6tvxi/qn+K/2r+UH0luzE4mLWpcc2tneiH4y4cwZg5HgAkP2kLrfyxvvTod6c5gLs5u508Wb0dvcb+mL8v/27/QD8dfgj85vrCOLO1T7H17X9oa+LW3MhX814B5CqpJe2RMZP0xLeNOYk7JzvRfLy9KT3Dvrg+9j8Xfx/+vH2u/F56iHhQtXYxpq14aFWi+Jy8F4RePaOsaPntafFr9Jy3bfl7esu8Cnzk/Xl97H5/fo4+236Yvjd9OTv5ugN4IbUjsZdtV2hHYuLclZecXd4jjSjfLUYxQfSstzv5Crrje/C8h719fZS+PD41/jB96/1UvKT7Q7nnN7J0zvGlrXlofiKM3GyXcB2BI5Joya1jsRY0ffb1uPE6bHtrvC48k30M/WN9Sf1/fME8tnukep15LLcatLSxau1nqFPifhxJ119dgGO56HbsVPCSNGA28viUueQ6sfsge6072/wkvAc8AjvQO2T6rvmZ+Er2o3QcMRDtRuio4s+csdcP3ZBjTmiDrWPxM/QXdpJ4EDj++Sb5trn2Ohr6YbpCekZ6MvmmOSm4R/dH9cLzo3CA7RcovuLDnLIW990TImrnhq1I8bq0GnXLNvC22Xcn92+3nnfAOAz4KbfAt8j3uLcsNrd12vUaslHu9St7p4CizVyDloAdGyMJaRytvbElcrgyxvIuM2xz2/RhtL90kDT19MW06rSVdL60Y3QIc+gyz24kaapmHeR+4QucJBV6m7whz6io7Syuby7hb1VtFu8MMBwwkvDc8OuwlrDQcNBw97Cx8P2wibC3b/lsaGaSYZ8eVZ0KGpTVaxulYg7nTahJ5yvnmmmdqHhqXWtxq8jsCCw1a4FrOquPrCyr0axYLFksYKwnKi6lYF8MmecWSlO3loVcyuGrIqkhUKABIROjWeQLpTZlQWXwJczmAeYL5S8lw+ZlJlKmHObE509nfCasI9jesBgxUnIOfVgpHEdcjptxWmNZIlqkXLxdUR4KnnSefZ61nu5fCB9a30CfT9/gH4gggqExIQlhdKB6XdiYgtIpS/oZq9azFTvUrFMEEvMUhJXP1lMWxxcv1z2XcpemF9gYC9hGmFUY3BkzWXSZqposGnIZ7lk21+mUbo/V0dLWs9ezV5iX2dfI2DTYbFj92UEaAJq/GvBbV5vtHCZcZNylXNmdGl1fHYad/l15XhnexZ9T4IHlohYiFlWSVtDNULzQipDq0R3RttI6UrlTPlOv1BmUrVTtVR2VXVWUVdmWFpbllmjWnJcbV8pZ9dxhYaSWl9FJzc2ME8qlibTJf8n7ir3LDMu4y/hMa4zTzWPNp83XDipOVg77Dx6Puk//kDyRApNfFijaXx/5FrUQT0sXyJ9HEcXtRTgFasWdxfkF7cXghc5GK8ZThtSHW4gRyPgJTgoxCkGLbgx4DcIQYVO+mIxfPpcYEMdKX0ZsRRLEn4RnhH7EZ4ShBOoFPwVdhcIGaYaRhzhHW4f7SBWIqgjuCV7KRov6zddRgdeEnfpWxhCUCjvFh4SSxEmETgRhxEfEvgSEBRWFcUWRxjXGWEb6RxmHtwfQSGVIs0jhCWLKBYw70C+WhpwtFuaQZwopxfGER0R8hD5ED0RwxGJEoYTsRT8FVwXwxguGpMb+BxbHrkfDiFRInoj6SRkK2Y+5FXobihcFEL+LYMXcxEhEfEQ8BAkEZYRPBIXExUULBVPFoEXrhjmGR8bZxy3HQ0fXCCcIdUiOSsQP6RZh3LQXOdC/CpQGNsRVxEmERoRPxGSERQSuhJ5E0kUIRX9FegW2RfjGAcaRxufHAEeYB+mICwqrUI6WvxzlV0HRMQqvhhBErIRfxFtEX0RshEEEm0S4RJaE9QTVhTfFIsVUhZPF3kY0xlLG88c2B6oKndAI1r/c3RdlkMsK5UZvBIgEvIR2BHVEeURBBInEkgSYBJzEooSuRIIE5cTZRR/Fd0WbBgYGhcdeipaQBBa9HNxXmZESyxNGiQTmBJtEk0SNRIjEg0S6hG1EW0RGBHGEIwQkBDWEH4RgxLlE5EVbxfSG0gqckALWt5zDl8XRcQszRqaEwwT5RK/EpYSYhIbErgRNBGRENsPJw+bDkgOWw7YDs4PNxH6EjgV5RoXKmhAC1rpc4lfiEVaLWMbAhR0E1ETJxPvEqESMhKZEdQQ5w/jDuENBQ18DFUMtgyaDQQP3hBiEzEa6yl5QB9aCnT7XwBGyC3JG1oUyxOtE4ITQRPgElYSmBGnEIYPTQ4RDQwMTwsLC08LKAyPDXMPORK9Ge4pRUDxWVpzb2BvRj8uOByfFBEU+BPQE40TJBONEr4RuRCBDy4O3Qy9C+4KlArKCpUL9QzTDqURgRnuKbNARVoidM9g1EaWLnoc1BRIFDcUFBTWE3IT3hIREg8R3A+PDkQNJwxaC/4KLgvvCz4NCw+7EXsZ8CmsQF9aVHQoYShH6y7GHPwUdBRsFFMUIBTIE0UTjhKlEY8QYw82DjoNgQw2DGgMIQ1eDgcQeRKxGRkq0EBvWjZ0bWFyRyQv5hwZFZgUmhSNFGoUKRTBEy0TbhKKEZEQnw/LDj4OCQ5HDvoOHRChEa0TGhoJKttAm1qIdK1hqUdaLw8dLhW2FMIUwxS0FI0USBTfE1UTrRL4EUIRsxBSEEYQkhBBEU8SohNXFccaSSrfQKBaHHTeYelHcC8MHUAVzxTmFPYU+xTwFNAUlxRFFOATbhMGE7ASjRKiEgQTsROlFNMVJBdkG3QqHkHiWsR0tmHCR18vNB1VFeQUBBUiFTwVSxVPFUMVKRUAFdgUrhShFK4U8BRlFRIW9Rb8FxkZMxzIKkZBC1vGdBZiHUimLyIdURXzFBwVRxVwFZoVuxXbFe4VBBYSFi4WVBaYFvoWhRc0GAcZ7hnfGiMd+SpeQSlb+XQiYh9Iqi8vHVIV+xQrFV4VlxXSFREWThaPFs4WFhdhF74XKRiuGEsZ/xnFGpMbXxwgHkwreEFGW/10GGIUSJcvEh1HFfcUKxVlFaYV8hVCFp0W+xZkF9AXShjLGF0Z+xmpGmAbHhzaHIwdAR99K35BTVsLdQhiDUh0L98cMhXmFBkVVBWbFe0VTha5FjIXtRdFGN0YgRktGuManhtbHBUdxR1kHqkfsCt7QUpb/nSHYZxHCy+0HBEVvRTrFCIVaBW+FSUWnxYoF8QXahggGdwZohpqGzMc9hyvHVke7R4YIL4rZ0EyW+V0omGlR/ouXhzIFHcUmBTGFAQVVxXBFUIW2RaFF0MYDhnkGb4amRtvHDod9x2eHiwfRyCzKzZB/Vq2dFBhTEeqLgocZhQDFBMULRRfFKgUDxWUFTYW9BbFF6oYlRmIGnYbXBwyHfUdnh4sH0UgkCsBQcNacnT5YPlGSS6VG9sTYRNPE1ETaROlEwMUiRQ1FQMW7RbqF/QYARoHGwEc5hyyHWIe8h4LIEgro0BfWiV0iGCERtwtDBsiE3gSQxIbEhcSORKNEhMTyBOtFLEV0hb8FywZUBpjG1wcNx3wHYUesB/+KlNABVq4cwZgB0ZVLV0aMhJWEeYQkxBhEGkQqhAtEfAR6xIVFFsVsxYMGFYZiRqbG4kcTx3uHSkfkirZP4JZW3MhX0NFlCy3GScR5w9AD6oOTQ4rDlsO3A6tD8kQFxKUEx0VqRYgGHsZrBqyG4kcMx2WHkAqiD8eWeJy8F71RC0s7RjaD1EOVw2IDOsLpQu6CzkMGw1VDtcPhRFLExEVvBZDGJgZuRqjG1sc7B3jKRg/mViLclZeUESwK0sYlg6ZDFQLMgpiCeoI6ghlCVcKuQtnDVcPVxFaEzwV8xZtGKwZqxpwG2cdrymhPh1YM3GyXbJDEyueF0gN6wpUCfMH3gZABiQGmwafBx8JAwsjDWMPoRG4E5wVOxeVGKgZexr3HK4prj4AWPhxJ10TQ54q5xYdDGYJjAfiBaEE0gOjAxUEJQXHBs8IJwuWDQYQSxJXFBUWhxeqGJkZwxy3KQY/FVk+csdcN0OqKZAVJQs4CCYGTwTbAu8BqAEVAi4D4gQLB4IJFwyrDhARNxMKFYwWuRe0GBcdKCvEP0pYDnLIW7NBjCt7FNkJfwdMBU8DxQG8AGkAzQDmAaUD3AVlCAoLrA0fEFASLBSyFeMW7RdhHeItV0OMWTVyDloXQE0nQhRLClEHFwUNA3kBXwAAAFwAbQEoA1kF3Ad9ChkNhQ+tEYETABUqFhoXph7+MrJKt2IucJBVDT8oJcASQAqzB4UFjAP1AecAhADWANsBfQOXBfoHgQoXDWYPcxFWE7kUAxZ0F8shqDpDUodpKGpTVVc8iiTzEaEKpAiuCFEIHgf7BdwGTAdBCB0KNA3lD28SehR9FnwYdRqFHNYdfyDDJck5LFSrXilO3lrdQawp6RouF/MXAxvdHVMfriKXIf4i4SOiJC0lfSbmJ9cohCoiLKMtZC9ZMzw7uzNwOsNPRkbIOfVg9EgTOzg2+DBzNUQ4SzpJPAY+Aj+2P8FAqUGOQlZDL0S9REZGYEe7SMJJYEyIU+dLHEh8QyU1pS/oZq9azFTvUrFMEEvMUhJXP1lMWxxcv1z2XcpemF9gYC9hGmFUY3BkzWXSZqposGnIZ7lk21+mUbo/BwLWCFgSZRswJDorWjQ6PeRGjFATWn1jBm2XdlWAAorEkwadjKber4O5IMPczPXVVt8j5rvuF/jr/QAAVQaPDwwZkiKSK8IzHj1qRppPTlnsYoBs/XW5f0aJAJNqnPqlnq9iuePCFsyU1Y7dkuZD8If2//+dAXcG5Q3eFjIguylbM+g8lUXXTmFY/WG0a1Z1HX+4iIKSH5zrpYyvRLnIwpnLGtXK3mLoSvHF+KH/Lgf8B3IN7xXaHkwowTF3O9FEP07+V5JhO2vwdKB+aYggkuOboqU/r/S4hcI7zPnVh9/46FrwnPYG+ywPUgw6DooVKx5iJ64wSTryQ8BNcFctYdpqonRZfjOI8JHGm36lSq//uNbCisxO1qnfA+ge66jv0/VJEoESRhAHFh0ePSdzMAo6gkNgTQlX52CVanZ0Jn4PiMORrJthpUev+bjawnTMD9YW36/mIevG6xXvCg3XDuAR4BeXHjUnVjDZOVBDH03EVrBgW2pPdP5994eqkaObWKVLr/2408JXzLbVhN4g5sPnMOrW7N4L9hG7FmAbVh9+J30w7jlZQyBNtlahYEZqP3TqfeiHl5GUm0SlNq/ZuKHCAMwq1ZLdfuXx6sLum/HSC/UO6RNVGdof9yesMPc5WUMXTa5WlmA+ajV04n3eh5CRjJtApSyv0Lh/wsnLp9TJ3BjkdurQ7zzzZQyvDi4TlhkIIV4o4jAXOnRDLE3EVqlgUWpDdO995IeTkYqbPKUjr7+4YsKdy2nUUtv04bborO9V84EOJw8oEyIZUSBzKPwwKzqBQztN2la/YG1qV3QFfu+HnpGLm0GlJa+9uFLCc8s51DzcmeMv6n3vgfKrDFYPkhNlGWggbygHMTg6nENaTQVX6GCWant0JX4HiLGRl5tNpS+vxrhUwmrLKtRA3Kzj5OmK7kryrwwMD3sTbhl2IHMoDTFFOrBDeE0oVwdhtmqUdD5+GYjBkZ+bVaU1r824WMJsyyjUN9yE477pyO7t8cAMPA+BE2gZcCBxKBIxUDrPQ51NUVcuYdpqtXRbfjKI1pGvm2OlQ6/duGfCd8sw1DDcd+Ok6aDu3PG6DCkPgRNlGW4gcigYMV8640O2TWpXRGHxash0bn5BiOSRuJtrpUuv5rhuwoDLNtQ63Ibjwulm7kbw0AxAD4sTbBlyIHcoIjFtOvtDz02EV1xhCGvedIN+VIj1kcebeqVZr/W4fcKLyz7UN9xy43XpGu6V8dgMQA+SE3UZeyB/KCoxdjoFRNlNjVdlYRFr5nSLflyI/pHPm4GlX6/8uIPCkcs/1DTcY+N46V7ufPH1DGQPsBOPGZIglCg6MYM6DUThTZVXbmEba/F0ln5oiAqS3JuOpWyvB7mNwpjLRNQ03Gjjg+lC7h/xBQ14D8oTqxmrIKYoRjGFOglE202PV2phF2vudJV+aYgNkuGblKVzrw25kcKby0bUNdxi42rpOe6S8S4Nnw/0E9UZ0yDKKF0xlToKRNlNi1doYRZr8HSZfm+IFZLsm6Clfq8VuZfCnctH1DXcbOOQ6UvunfAeDb0PHRT/Gfcg5ihwMZk6BETKTXxXXGELa+h0kn5siBWS8JumpYSvGbmZwp3LRNQx3GDjculR7rTxTQ7LDycUIBojIRMpkTGxOghEyE11V1dhB2vodJR+cogckvubsKWOrx65nMKcy0LULtxj44rpa+6P8T4NIxB5FFYaTSEzKakxvToKRL9NaFdMYfxq4XSOfnCIHJIAnLellK8iuZ7Cm8tA1C3cZeOL6YHu4PF4DR0QnBSGGnwhXynMMdo6GkTITWlXT2H/auZ0lH56iCeSDpzDpZ+vKLmhwpvLQNQt3GrjnumY7vPxiQ0zELMUpxqcIXsp4zHqOiREy01nV01h/GrmdJR+fIgrkhWcy6Wnry65pcKey0PUMdxz46nptu4o8m8NaBDeFMMauSGXKf8xAzs6RN9NeFddYQxr9XSjfoyIO5InnNulta84ua3Co8tI1DjcfeO96c7uSfKODkcQwRTIGschqCkOMhE7R0TrTYRXZ2EVa/10qn6UiEOSMZzmpb+vQrm2wqzLUtRD3I3j0Onr7m/ykw2BEAAV6RrbIbgpIDIjO15EBU6jV4VhMGsWdcF+qYhYkkec+aXSr1C5xcK6y2HUVdyh4+rpB++O8tANfhAAFfUa6CHDKSkyLjtrRBdOuFeYYUFrInXMfrOIY5JSnAWm3a9dudLCyct01Grcu+MF6iTvqPLDDY8QERUCG/Uh0Ck4Mj47gUQwTthXt2Fdazx1437KiHiSaJwZpvGvb7nmwt/LjdSJ3NzjKOpI78vy3w2XECMVExsBItspQTJHO4lEOk7kV8JhZ2tEdet+0oiBknOcJKb8r3y598L2y6vUrNwE5FTqau/Y8r8N0RA+FRYbCSLmKVEyVzuXREZO7VfNYXJrUnX5fuOIlJKInDemELCQuRDDFszT1ODcOeR/6pvvEvP/DqEQABUMGxIi9ylcMl87mEQ/Tt9XwWFoa091+H7oiJqSkJw9phmwnLklwzXMBNUa3X/k0+rE7yPz3Q2eEDUVLRsfIvspZjJpO59EQ07WV7phYmtRdf5+9oipkqOcT6YusLW5R8NnzEbVeN3e5BLrL/B/8wMOqhAvFSMbDSLyKV4yZTuZRD5OzleyYVprUHX+fvyIrJKonFGmNbC/uV/DjsyQ1drdb+XJ63fwyvEFDrsQBxXEGtIh1ClIMlI7kkQ8TtNXuGFja1t1C38KibySuJxlpkyw3rmKw83M59Vo3iLmTOzL7x70DQ5pEJkU6BqaIiUqHjInO31EOk7dV8FhcGtidRR/DIm9krOcX6ZIsN+5m8PuzCbWut7F5l3tYvKE9NUNFBCgFJkaSSE+KcYx9DprRD9O7lfRYYNrbnUifxKJx5K1nGemTbDxubjDIs101irffueW7qbzGPPADZoQmhYqHCchiihrMfM6j0ReThxY52Gha3Z1L38IicCSmJxQpiKw1bmRw0fNI9ZO3prmjO4W9Tn4cg+lEY0UWBnsH2ko5TG8OydFik4/WPlht2t/dTx/BYnDkoqcSaYNsMy5h8M1zSPT39kU4vXqhPMl+ZYVYRg4GkYZMiC0KXIz/Ty5RcpOZFgZYtVrjXVQf/iIupJnnCem26+SuVfDCc0p1UXY7N1Z5u/uwPcrFw4ZZRYcHDYlISvNNI48BUbpToVYRGIFbMd1f38NiZySR5wHpqqva7kiw9vMKdbw22zdPOIS6/3zeQ5qEZEXDSF6JzksrjUPPLtFQE8EWYpiUmzkdah/F4mdkjqc+KWdrw+5scJRzB/Wp94j49LiXecT73YLVBLyG1ciEiTOLEE1qzwtRvNPkFnRYlVs6HWLfyqJ6pKCnOSlkq/WuFzCB8yk1VPfwufw6i3qTu3ACxYUUBtvHcgijCwxNFI9A0dyUAdaP2O0bGV27X9QiQKTr5wCpqWvU7n9wqDLFdW83p/oi/Hb9KH1BwLWCFgSZRswJDorWjQ6PeRGjFATWn1jBm2XdlWAAorEkwadjKber4O5IMPczPXVVt8j5rvuF/jr/QAAuwmLEL4ZaCNfLNc03T2CRzRRyVosZLJtOnf3gIyKSJS1nS+nsLBhut/D6MxA1vDfC+ly8jr7//+dAR8HoA4QGJIhESvxNGw+HkiTUVtb4GSJbuJ3tIEXi9mUPp4FqJOxVbvSxJXONdjg4Vrr9vM++6H/Lgd1CT0OfxfYIJ8qOjQiPtxHk1FZWwhlym6IeECC9ouslU+fB6mosmK8JMbEz3zZ5OIl7Gz0NfoG+ywPuBB4DyAXuiCDKkA0Ez7OR5pRUlsXZc9ujnhJggaMwJV8nzOp9rKsvHvGMND02Xbjv+y69Er40/VJEpQR3Q8bF7ogiCpGNBQ+0UecUVhbIGXabp54V4IZjNGVlZ9OqRWzzbyYxlHQHdrI4zDtmvR49BXvCg38DNoPZRfQIJgqUzQbPthHoVFdWyVl326meGCCJ4zhlaifYakps+K8q8Zl0C/a4eNn7ffzgu/W7N4LPAxjElwX4yChKmM0Jz7nR65Ra1szZe9ut3hwgjiM8ZW4n3KpObPyvLjGcdA22vHjN+178wn0m/HSC9AMlxB/F+ogryppNDA+7Ee1UXFbOmX1br54e4JDjACWyJ+EqUmzBb3HxoPQQNr14wrtVvCQ9DzzZQwsDmIQexfrILEqcTQ5PvdHwFF+W0hlBW/PeIuCVYwRltqflqldsxi93MaW0FbaDeTK7A7yGPRV84EO/gxZEJgX/CDAKns0Qz7/R8hRhVtQZQxv2HiVgmGMH5brn6epcbMsvfPGq9Bu2hrkguzI8V7zgfKrDOsMjBCiFwIhxiqGNE0+DEjWUZNbX2Ucb+l4pIJyjC6W/J+3qYSzP70Hx7/Qgtoc5EXsXPFD80ryrwwrDZsQtBcRIdUqkDRXPhRI3lGaW2dlI2/xeKyCfIw3lgigxKmVs0+9GsfR0JPaFOQM7Ajx1/Lt8cAMDg2jELsXFSHZKpg0YD4eSOpRplt0ZS9v/ni3goiMQZYUoM+porNcvSrH4NCj2gnk3Ou08G3y3PG6DCoNtBDKFyAh5CqgNGg+JEjwUatbeWUzbwN5u4KNjEaWG6DVqayzZb02x+rQrNr+47Drp/Bj8kbw0AwoDbsQzhchIeUqpDRsPipI9lGyW4BlOm8KecGCk4xKliCg2qmxs2q9PMfx0LTa/eOb607wOfKV8dgMSA3MENcXJyHrKqc0bz4sSPdRs1uBZTtvCnnDgpSMTZYhoNupsrNrvTzH8NCz2v3jmutV8PPxfPH1DEcNzxDWFyQh6CqmNG4+K0j3UbNbgWU7bwp5woKTjEyWH6Daqa6zab05x/DQtNoR5LLrafBH8h/xBQ1nDdsQ2RclIekqpjRtPipI9FGxW31lOW8HecGCkYxLlhyg2Kmps2O9MMfn0KvaGeTe643wFPKS8S4NYw3bENQXHyHjKqE0Zz4lSO9RrFt5ZTRvAnm8gouMRpYVoNGpoLNcvSfH4tCm2i7kEuzh8HvynfAeDZwN4RDQFx0h4SqeNGQ+IUjrUadbc2Uvb/x4uIKFjEKWD6DLqZezU70bx9XQmdo05Dbs+vCM8rTxTQ5cDcQQyxcWIdkqlzRdPhtI5FGhW2xlKG/0eLGCfYw5lgWgwqmNs0m9EcfO0JLaP+Rh7EHxz/KP8T4NoQ3jEMcXEyHWKpM0WT4WSN5Rm1tlZSJv7XiqgnWMMpb9n7qpg7M/vQXHwdCE2jfkhux68fvy4PF4DYwN2RDBFwwhzyqNNFI+EEjXUZRbXmUbb+V4oYJsjCiW8p+vqXezNL36xrjQeto05KjsvvE+8/PxiQ2TDdgQuxcIIcoqiDRMPgpI0VGOW1dlFG/deJqCZIwhluqfpqltsyq978as0G7aJ+TA7PLxcPMo8m8NtQ3TEK8XASHDKoE0RT4DSMpRh1tPZQxv1XiSgluMF5bgn5ypY7MgveXGo9Bl2h/kz+wg8qLzSfKODn0NtBCqF/wgvip7ND8+/UfDUYFbSGUFb854i4JTjA+W15+UqVqzF73cxpnQW9oW5NjsPvLI82/ykw26DccQohf1ILcqdTQ5PvdHvVF6W0Fl/m7GeIKCS4wHls6fiqlRsw690saQ0FLaDeTZ7FPy5vOO8tANow3EEJ0X7yCwKm40Mj7wR7ZRc1s7Zfduv3h7gkOM/5XHn4KpSbMFvcrGiNBL2gfk2exg8v/zqPLDDb0NyBCaF+kgqipoNCs+6UevUWxbNGXwbrh4c4I7jPaVvp95qUCz/LzBxn7QQdr749DsYPIK9Mvy3w25Dc8QlxfhIKEqYDQjPuJHqFFlWy1l6W6xeGyCNIzvlbafcak4s/S8ucZ30Dva9+PK7GDyHvTY8r8N4g3iEJkX2yCbKlg0HD7aR6BRXVslZeFuqXhkgiuM5ZWsn2apLbPovK/Ga9Aw2ujjt+xQ8h/0EvP/DsIN1hCbF9AgkCpONBI+0EeYUVVbHmXabqN4XYIkjN2VpJ9dqSSz37ymxmPQKdrk46nsRfI09CPz3Q0hDg4RqBfKIIoqRTQKPsZHj1FMWxZl0W6aeFKCGozRlZifT6kXs9C8mMZU0Bra0eOI7CbyRPR/8wMOCA4oEbQXvyB9Kjk0/j26R4VRQlsOZcluk3hKghKMx5WOn0OpC7PDvI3GSNAR2sjjcuw78k30yvEFDiQORRHKF7sgeCouNPQ9rkd5UTVbA2W9boh4PYIEjLeVfZ8wqfiyr7x4xjPQ/Nmt40Ds9vF89B70DQ4lDmgR0BewIGkqITTmPaBHbVEpW/hksm5+eDKC+IuplW2fIKnmsp28ZsYh0OzZleMd7LzxQPKE9NUNfA94EcMXqyBjKhY02j2SR15RGlvqZKNubnggguSLk5VVnwWpyrKAvEfGAdDJ2WPjq+uV8dv0GPPADQUOGhOrF5ggVioLNM09h0dRUQ1b2mSUblt4D4LOi3+VPJ/vqK+yZrwrxufPsNk149jqS/Br9Tn4cg/8Dd8QqBeeIFMqBTTFPXxHQlEAW8hkhG5GePmBs4tilRmfyaiEsjq8/cW1z4LZ0+Ig6ebs2vAl+ZYVyhBVEFgXkyBPKgg0wD17RzlR9Vq3ZHNuLXjmgZOLS5XvnquoUrIQvMPFfs9M2TziPOXL6D3uwPcrF5sUUhBCF6AgkypANOY9lUctUe9ajGRRbvt3rYE7i/SUg55EqNOxmrsbxenOTNjz4QXof+iQ8f3zeQ50DSQQVRjgIUUrEjVkPiVI/1CZWgNk1W0nd9yAZIoplMWdg6coseG6ksQYzubW+t4l6BjttfQT73YLng0LFt0ckSI1K340Jj6yR/BQiFqzYzVtyXZagKiJUJPlnK6mNbAAun7DNs0z1sTdrOYY8JL0Tu3ACxYUUBtvHcgijCwxNFI9A0dyUAdaP2O0bGV27X9QiQKTr5wCpqWvU7n9wqDLFdW83p/oi/Hb9KH1" },
  { lo: [-0.3874, -81e-4, -0.2771], hi: [0.3981, 0.1253, 0.2756], d: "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ZtEM0/jUEtdF2X/bq93e3WS+iJb4bjN9KqBNxP/KRM0Hzy/QsdCr0D7Qk8/PzhjOkc1WzXvNCc4Bz1rQB9Lz0wnWNNhk2oncANqAvbOVWm54fQWjeMTgy53N4s6hz9bPn88Xz2LOos35zIbMYcyZzDXNN86Uzz7RINMr1UfXaNl922DWSrw6lW5tf30tpQnDEcx8zXrO/84Sz8bOOM6HzdHMOczVy7/LAsymzKnNAc+g0HPSatRy1n/YEdqc0qi5H5SDbLJ91KSAwDjL6czEzTPOPc7zzXHNz8wwzKrLWstTy6PLTMxOzZ3OLtDu0c7TvdWx1+vYtc9Lt1+To2tQfdiix73Uye7Lxsw4zUvNGM2qzCfMn8s1y/zKCctmyxbMF81ezt/PidFP0yHV+NbE12XNF7UPkrhqvnztoFq7R8iYyoDL/ssvzBPMzctoywfLv8qmys3KP8v7ywHNQs61z0nR9NKm1FrW09agy3OzGpHcael7Vp8zuYDGCcn+yZrK4crxysvKlcpdyj/KTcqWyiPL9MsEzUXOrs8u0bzSS9Ta1f/VR8oWshGQBWnveumdbbedxDjHR8j2yGfJlcmkyZrJlsmpyefJXMoRy//LI81sztDPPdGu0hjUd9Va1TPJBLE5j0losXmTnMe1uMJKxWXGNce/xx/IVciCyLHI/chzyR3KAssazFzNtc4a0HjRytIL1D3V29R1yDGwhI6cZ1R4RptntLXAM8NgxELF9sV3xuTGQsevxzfI7sjWyfjKQcytzR3PidDc0RDTJtQd1X/Uz8d9r9CNA2eudvOZMbPVvhHBR8JFwxHEwMRWxe3FlMZdx1jIh8noynLMCM6czxLRW9J201zUH9VE1HzHEK9mjX1m+XSpmGOyz7zdvh3AK8EawujCscN7xF/Fa8auxybJ1MqYzGzOHtCm0enS5NOk1CbVFNQmx7Cu5owRZu9yNJc5siy7r7z1vRe/G8AQwf/B/MIZxGTF7cavyKLKr8yyzpHQKdJo007U29Qr1e7TKcfBruiMzGWAcESVo7IguX26zLv7vBm+Kb8/wGnBu8JDxAzGEshMypPM0M7P0H3SvNOI1PLUB9Wf0yLH7K6IjIllmWzuj/KzC7dluLi587ohvEq9f77Qv03BB8MGxUbHuMk3zJvOvtB70rvTetS+1KjUGdOdx7ywO40mZdFk04UErPu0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" }
];
var NU3 = 44;
var NV3 = 28;
var W3 = NV3 + 1;
var SKD = null;
var sk3 = () => SKD || (SKD = SK2.map((q) => {
  const s = atob(q.d), b = new Uint8Array(s.length);
  for (let i = 0; i < b.length; i++) b[i] = s.charCodeAt(i);
  const u = new Uint16Array(b.buffer), n = 2 * (NU3 + 1) * W3, P2 = new Float32Array(n * 3), N = new Float32Array(n * 3), cv = new Float32Array(n), S3 = [0, 1, 2].map((k) => q.hi[k] - q.lo[k]);
  for (let k = 0; k < 3; k++) for (let i = 0; i < n; i++) P2[i * 3 + k] = u[k * n + i] / 65535 * S3[k] + q.lo[k];
  const id = (f, i, j) => (f * (NU3 + 1) + i) * W3 + j;
  for (let f = 0; f < 2; f++) for (let i = 0; i < NU3; i++) for (let j = 0; j < NV3; j++) for (const t of [[id(f, i, j), id(f, i + 1, j + 1), id(f, i + 1, j)], [id(f, i, j), id(f, i, j + 1), id(f, i + 1, j + 1)]]) {
    if (f) t.reverse();
    const [a, b2, c2] = t.map((v) => v * 3), e = [0, 1, 2].map((k) => P2[b2 + k] - P2[a + k]), g = [0, 1, 2].map((k) => P2[c2 + k] - P2[a + k]), m = [e[1] * g[2] - e[2] * g[1], e[2] * g[0] - e[0] * g[2], e[0] * g[1] - e[1] * g[0]];
    for (const v of t) for (let k = 0; k < 3; k++) N[v * 3 + k] += m[k];
  }
  for (let i = 0; i <= NU3; i++) for (let j = 0; j <= NV3; j++) if (!i || !j || i === NU3 || j === NV3) {
    const a = id(0, i, j) * 3, b2 = id(1, i, j) * 3;
    for (let k = 0; k < 3; k++) {
      const x = N[a + k], y = N[b2 + k];
      N[a + k] = x + y * 0.5;
      N[b2 + k] = y + x * 0.5;
    }
  }
  for (let i = 0; i < n; i++) {
    const l = Math.hypot(N[i * 3], N[i * 3 + 1], N[i * 3 + 2]) || 1;
    for (let k = 0; k < 3; k++) N[i * 3 + k] /= l;
  }
  for (let f = 0; f < 2; f++) for (let i = 1; i < NU3; i++) for (let j = 1; j < NV3; j++) {
    let s2 = 0;
    const a = id(f, i, j);
    for (const [d, e, w] of [[1, 0, 0.25], [-1, 0, 0.25], [0, 1, 0.25], [0, -1, 0.25]]) {
      const b2 = id(f, i + d, j + e);
      for (let k = 0; k < 3; k++) s2 += w * (P2[b2 * 3 + k] - P2[a * 3 + k]) * N[a * 3 + k];
    }
    cv[a] = cl5(s2 / 42e-4, -1, 1);
  }
  const c = [(q.lo[0] + q.hi[0]) / 2, q.lo[1], (q.lo[2] + q.hi[2]) / 2], h = [S3[0] / 2, S3[1], S3[2] / 2];
  for (let i = 0; i < n; i++) for (let k = 0; k < 3; k++) P2[i * 3 + k] = (P2[i * 3 + k] - c[k]) / h[k];
  const TW2 = 24, TH = 16, T = new Float32Array(TW2 * TH);
  for (let i = 0; i < n; i++) {
    const a = Math.min(TW2 - 1, (P2[i * 3] + 1) / 2 * TW2 | 0), b2 = Math.min(TH - 1, (P2[i * 3 + 2] + 1) / 2 * TH | 0);
    T[b2 * TW2 + a] = Math.max(T[b2 * TW2 + a], P2[i * 3 + 1]);
  }
  return { P: P2, N, cv, T, TW: TW2, TH, h, L: S3[0], W: S3[2], H: S3[1] };
}));
var UI = [[0, 1, 2, 3, 4, 5, 6, 7, 8, 10, 12, 14, 17, 20, 23, 26, 29, 31, 33, 35, 36, 37, 38, 39, 40, 41, 42, 43, 44], [0, 1, 2, 3, 4, 6, 8, 11, 15, 19, 23, 27, 31, 34, 36, 38, 40, 41, 42, 43, 44], [0, 1, 3, 6, 12, 18, 26, 33, 38, 41, 43, 44]];
var VI = [[0, 1, 2, 3, 4, 5, 7, 9, 11, 13, 15, 17, 19, 21, 23, 24, 25, 26, 27, 28], [0, 1, 2, 4, 6, 9, 12, 16, 19, 22, 24, 26, 27, 28], [0, 2, 5, 10, 18, 23, 26, 28]];
var HUE = [[0.45, 0.425, 0.375], [0.52, 0.48, 0.405], [0.4, 0.385, 0.35], [0.47, 0.42, 0.335], [0.36, 0.355, 0.335], [0.55, 0.52, 0.455], [0.43, 0.38, 0.3], [0.4, 0.395, 0.33]];
var Pile2 = class extends Pile {
  lay({ x, z, yaw = 0, L, W, H: H2, k = null, load = 0.6, show = true, wet = null, c = 1, roll = 0, y = null, ink = null, hole = false, tie, sink = 1 }) {
    const r = this.r, id = this.n++, sd = this.seed * 13.7 + id * 3.31, B = sk3();
    let q = (k ?? r() * 8 | 0) % 8;
    if (tie === true && q !== 3 && q !== 5) q = id & 1 ? 3 : 5;
    if (tie === false && (q === 3 || q === 5)) q = (q + 1) % 8;
    const V11 = B[q], tied = q === 3 || q === 5;
    L ??= V11.L * r.r(0.94, 1.05);
    W ??= V11.W * r.r(0.9, 1.02);
    H2 = H2 == null ? V11.H * r.r(0.95, 1.15) : Math.min(H2, 0.27);
    const lod = this.lod, ca = Math.cos(yaw), sa = Math.sin(yaw), Lh = L / 2, Wh = W / 2, G3 = (u, w) => [x + u * ca + w * sa, z - u * sa + w * ca];
    const S3 = [];
    for (let i = -4; i <= 4; i++) for (let j = -2; j <= 2; j++) S3.push(this.at(...G3(i / 4 * Lh * 0.88, j / 2 * Wh * 0.82)));
    S3.sort((a, b) => b - a);
    let m = 0;
    const nq = Math.ceil(S3.length * 0.55);
    for (let i = 0; i < nq; i++) m += S3[i] / nq;
    if (y != null) m = y;
    const lo = m - 0.12, hi = m + 0.05, sup = (X2, Z) => {
      let s = 0;
      for (const [a, b, w] of [[0, 0, 0.24], [0.055, 0, 0.12], [-0.055, 0, 0.12], [0, 0.055, 0.12], [0, -0.055, 0.12], [0.05, 0.05, 0.07], [-0.05, 0.05, 0.07], [0.05, -0.05, 0.07], [-0.05, -0.05, 0.07]]) s += w * cl5(this.at(X2 + a, Z + b), lo, hi);
      return s;
    };
    const fx = !tied && r() < 0.5 ? -1 : 1, fz = r() < 0.5 ? -1 : 1, bow = r.r(-0.035, 0.035), hh = H2, wob = r.r(0.01, 0.022), bx = tied ? 0.25 : 0.5 + 0.25 * cl5(load * 1.5);
    const C3 = 0.045, R2 = Math.hypot(Lh, Wh), i0 = Math.max(0, Math.floor((x - R2 - this.gx) / C3)), i1 = Math.min(this.nx - 1, Math.ceil((x + R2 - this.gx) / C3)), j0 = Math.max(0, Math.floor((z - R2 - this.gz) / C3)), j1 = Math.min(this.nz - 1, Math.ceil((z + R2 - this.gz) / C3)), U = [];
    for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) {
      const X2 = this.gx + i * C3 - x, Z = this.gz + j * C3 - z, u = (X2 * ca - Z * sa) / Lh * fx, w = (X2 * sa + Z * ca) / Wh * fz;
      if (Math.abs(u) >= 0.97 || Math.abs(w) >= 0.95) continue;
      const t = V11.T[Math.min(V11.TH - 1, (w + 1) / 2 * V11.TH | 0) * V11.TW + Math.min(V11.TW - 1, (u + 1) / 2 * V11.TW | 0)];
      if (t <= 0.05) continue;
      const s = cl5(this.h[j * this.nx + i], lo, hi);
      U.push(j * this.nx + i, m + (s - m) * 0.35 + t * hh - 0.014 * sink);
    }
    const hold = show ? /* @__PURE__ */ (() => {
      const vert2 = (f, i, j) => {
        const e = (f * (NU3 + 1) + i) * W3 + j, a = e * 3, pu = V11.P[a] * fx;
        let v = cl5(V11.P[a + 1]), pw = V11.P[a + 2] * fz;
        let nx = V11.N[a] * fx * V11.L / L, ny = V11.N[a + 1] * V11.H / hh, nz2 = V11.N[a + 2] * fz * V11.W / W;
        if (bx > 0) {
          const b2 = v * 2 - 1, A2 = Math.abs(pw), B2 = Math.abs(b2), mx = Math.max(A2, B2);
          if (mx > 0.05) {
            const s2 = Math.min(1 / mx, lerp3(1, Math.hypot(A2, B2) / mx, bx));
            pw *= s2;
            v = cl5((b2 * s2 + 1) / 2);
            const l0 = Math.hypot(ny, nz2) || 1, py = Math.sign(ny) * Math.pow(Math.abs(ny / l0), 1 + bx), pz = Math.sign(nz2) * Math.pow(Math.abs(nz2 / l0), 1 + bx), l1 = Math.hypot(py, pz) || 1;
            ny = py / l1 * l0;
            nz2 = pz / l1 * l0;
          }
        }
        const lump2 = (fbm2(pu * 1.9 + sd, v * 1.3 + sd, pw * 1.9, 2) - 0.5) * 2 * wob;
        const lx = pu * Lh + nx * lump2 * 0.5, lz = pw * Wh + bow * (1 - pu * pu) * 1.2 + nz2 * lump2, [wx, wz] = G3(lx, lz), s = sup(wx, wz), g = 0.06, kv = lerp3(1, 0.35, v);
        const gx = cl5((this.at(wx + g, wz) - this.at(wx - g, wz)) / (2 * g), -0.6, 0.6) * kv, gz = cl5((this.at(wx, wz + g) - this.at(wx, wz - g)) / (2 * g), -0.6, 0.6) * kv;
        const Y = m + (s - m) * kv + v * hh * (1 + (m - s) * 1.4 * v) + lump2 * 0.6 * v - 0.014 * sink + roll * lz;
        let ox = nx * ca + nz2 * sa, oz = -nx * sa + nz2 * ca - roll * ny;
        ox -= gx * Math.max(0, ny);
        oz -= gz * Math.max(0, ny);
        const l = Math.hypot(ox, ny, oz) || 1;
        return [wx, Y, wz, v, ox / l, ny / l, oz / l, V11.cv[e], pu, pw];
      };
      return vert2;
    })() : null;
    const vert = hold;
    const M = this.M, ui = UI[lod], vi = VI[lod];
    let out = null;
    if (show) {
      const wt = wet ?? (r() < 0.13 ? r.r(0.5, 1) : 0), dk = lerp3(1, 0.42, wt), h0 = HUE[(q + id * 3 + (this.seed | 0)) % 8], t0 = h0.map((v) => v * c * dk * r.r(0.96, 1.04) * 1), lum = r.r(0.86, 1.1), T02 = t0.map((v) => v * lum), ik = ink ?? (r() < 0.22 && !wt ? r.r(0.45, 0.85) : 0), ov = r() * 4 | 0, us = ik > 0 ? 1 : 3.4, uo = ik > 0 ? ov : r() * 3, gy = this.y0, st = r() * 9;
      M.mat({ a: "burlap", b: ik > 0 ? "printed" : "burlap", blend: ik, grime: 0.4, dust: wt ? 0 : 0.12, wet: 0, tint: T02 });
      const F = [[], []], A = [[], []];
      for (let f = 0; f < 2; f++) for (const i of ui) for (const j of vi) A[f].push(vert(f, i, j));
      const col = (p) => {
        const v = p[3], damp = cl5(1 - (p[1] - gy) / 0.24) * (0.45 + 0.55 * hash2(id, this.seed)), mud = sm4(0.52, 0.7, fbm2(p[0] * 3.1 + st, p[1] * 4.3, p[2] * 3.1 + st, 3)), cv = p[7], end = sm4(0.84, 1, Math.abs(p[8])), ao = lerp3(0.3, 1, sm4(-0.04, 0.46, v)) * (load > 0 ? lerp3(1, 0.5, sm4(0.7, 1, v) * cl5(load * 1.3)) : 1) * lerp3(1, 0.62, end * cl5(load + 0.2)) * (1 - 0.74 * Math.max(0, cv));
        const k2 = (1 - 0.55 * damp) * (1 - 0.42 * mud) * (1 + 0.2 * Math.max(0, -cv)) * (1 - 0.3 * Math.max(0, cv));
        return [ao, { wet: 0, grime: cl5(0.26 + 0.26 * (1 - v) + 0.4 * damp + 0.36 * mud + 0.25 * Math.max(0, cv)), dust: wt || load > 0.3 ? 0.04 : 0.16 * Math.max(0, p[5]), tint: T02.map((q2) => q2 * k2), blend: ik }];
      };
      for (let f = 0; f < 2; f++) ui.forEach((i, a) => vi.forEach((j, b) => {
        const p = A[f][a * vi.length + b], [ao, o] = col(p);
        F[f].push(M.v(p[0], p[1], p[2], p[4], p[5], p[6], uo + i / NU3 * L * us, (f ? 1.352 - j / NV3 * W : j / NV3 * W) * us, ao, o));
      }));
      const n = vi.length;
      for (let f = 0; f < 2; f++) for (let a = 0; a < ui.length - 1; a++) for (let b = 0; b < n - 1; b++) {
        const t = [a * n + b, (a + 1) * n + b, (a + 1) * n + b + 1, a * n + b + 1], ny = (A[f][t[0]][5] + A[f][t[1]][5] + A[f][t[2]][5] + A[f][t[3]][5]) / 4;
        if (f && ny < -0.86 && (load > 0 || lod)) continue;
        M.quad(F[f][t[0]], F[f][t[1]], F[f][t[2]], F[f][t[3]]);
      }
      if (lod < 2) {
        const lt = T02.map((v) => v * 0.86);
        for (const e of [0, 1]) {
          if (tied && e) continue;
          const i = e ? NU3 : 0, sg = (e ? 1 : -1) * fx, E = [];
          for (let j = 0; j <= NV3; j += lod ? 2 : 1) E.push([vert(0, i, j), j]);
          const w = 7e-3;
          M.mat({ a: "burlap", grime: 0.4, tint: lt });
          const b = M.nv;
          for (const [p, j] of E) {
            const o = w * (1 + 0.3 * Math.sin(j * 0.8 + sd)), dy = -2e-3 + 25e-4 * Math.sin(j * 0.6 + sd * 2);
            M.v(p[0] - sg * ca * 4e-3, p[1] + 3e-3, p[2] + sg * sa * 4e-3, sg * ca * 0.4, 0.9, -sg * sa * 0.4, j * 0.03, 0, 0.85);
            M.v(p[0] + sg * ca * o, p[1] + dy, p[2] - sg * sa * o, sg * ca * 0.6, 0.7, -sg * sa * 0.6, j * 0.03, 0.02, 0.95);
            M.v(p[0] - sg * ca * 4e-3, p[1] - 4e-3, p[2] + sg * sa * 4e-3, sg * ca * 0.4, -0.9, -sg * sa * 0.4, j * 0.03, 0, 0.45);
            M.v(p[0] + sg * ca * o, p[1] + dy - 2e-3, p[2] - sg * sa * o, sg * ca * 0.6, -0.7, -sg * sa * 0.6, j * 0.03, 0.02, 0.6);
          }
          for (let a = 0; a < E.length - 1; a++) {
            const q2 = b + a * 4;
            M.quad(q2, q2 + 1, q2 + 5, q2 + 4);
            M.quad(q2 + 2, q2 + 6, q2 + 7, q2 + 3);
          }
          if (!lod) {
            M.mat({ a: "rope", grime: 0.3, tint: [0.56, 0.52, 0.43] });
            const Z = E.map(([p, j]) => [p[0] + sg * ca * (3e-3 + (j & 1 ? 6e-3 : 0)), p[1] + (j & 1 ? 6e-3 : -3e-3), p[2] - sg * sa * (3e-3 + (j & 1 ? 6e-3 : 0))]);
            M.tube(Z, 26e-4, 3, { cap: false });
          }
        }
        if (tied) {
          const i = 39, P2 = [];
          for (const [f, j] of [...Array.from({ length: 8 }, (_, a) => [0, Math.round(a * 3.5)]), ...Array.from({ length: 8 }, (_, a) => [1, 28 - Math.round(a * 3.5)])]) P2.push(vert(f, i, j));
          const c0 = [0, 1, 2].map((a) => P2.reduce((s, p) => s + p[a], 0) / P2.length), rr = Math.max(0.026, Math.min(0.05, P2.reduce((s, p) => s + Math.hypot(p[0] - c0[0], p[1] - c0[1], p[2] - c0[2]), 0) / P2.length * 1.12));
          M.mat({ a: "rope", grime: 0.4, tint: [0.48, 0.43, 0.33] });
          for (let a = 0; a < (lod ? 2 : 3); a++) {
            const Z = [];
            for (let j = 0; j <= 12; j++) {
              const t = j / 12 * 6.283, d = (a - 1) * 0.011 + 6e-3 * Math.sin(t * 2 + a);
              Z.push([c0[0] + fx * ca * d + Math.cos(t) * rr * sa, c0[1] + Math.sin(t) * rr, c0[2] - fx * sa * d + Math.cos(t) * rr * ca]);
            }
            M.tube(Z, 62e-4, 4, { cap: false });
          }
          M.tube([[c0[0] + sa * rr, c0[1], c0[2] + ca * rr], [c0[0] + sa * (rr + 0.03) + ca * 0.02, c0[1] - 0.04, c0[2] + ca * (rr + 0.03)], [c0[0] + sa * (rr + 0.02) + ca * 0.05, c0[1] - 0.12, c0[2] + ca * (rr + 0.035)]], 45e-4, 4);
        }
      }
      if (hole) {
        const e = hole > 0 ? 1 : -1;
        let bp = null, bd = 9;
        for (let f = 0; f < 2; f++) for (const p2 of A[f]) {
          const o = (p2[4] * sa + p2[6] * ca) * e;
          const d = Math.abs(p2[8] * Lh - 0.06) + Math.abs(p2[3] - 0.55) * 0.15 - o * 0.25;
          if (d < bd) {
            bd = d;
            bp = p2;
          }
        }
        const p = bp, out2 = [sa * e, ca * e], al = [ca, -sa], dg = 0.35;
        M.mat({ a: "char", grime: 1, tint: [0.05, 0.042, 0.034] });
        const c0 = M.v(p[0] + out2[0] * 4e-3, p[1], p[2] + out2[1] * 4e-3, out2[0], 0.1, out2[1], 0, 0), ring4 = [];
        for (let a = 0; a < 12; a++) {
          const t = a / 12 * 6.283, u = Math.cos(t) * 0.085 * (1 + 0.25 * Math.sin(t * 5 + sd)), w = Math.sin(t) * 0.02 * (1 + 0.4 * Math.sin(t * 3 + sd)) + u * dg;
          ring4.push(M.v(p[0] + al[0] * u + out2[0] * (4e-3 - 0.05 * Math.abs(w - u * dg)), p[1] + w, p[2] + al[1] * u + out2[1] * (4e-3 - 0.05 * Math.abs(w - u * dg)), out2[0], 0.1, out2[1], u, w));
        }
        for (let a = 0; a < 12; a++) M.tri(c0, ring4[a], ring4[(a + 1) % 12]);
        M.mat({ a: "burlap", grime: 0.4, tint: T02.map((v) => v * 1.1) });
        for (let a = 0; a < 9; a++) {
          const u = (a / 8 - 0.5) * 0.16, l = 0.012 + 0.022 * r();
          M.tube([[p[0] + al[0] * u + out2[0] * 4e-3, p[1] + u * dg - 0.016, p[2] + al[1] * u + out2[1] * 4e-3], [p[0] + al[0] * (u + 4e-3) + out2[0] * 0.014, p[1] + u * dg - 0.016 - l, p[2] + al[1] * (u + 4e-3) + out2[1] * 0.014]], 16e-4, 3, { cap: false });
        }
        M.mat({ a: "dirt", grime: 0.1, tint: SAND });
        const b0 = M.nv, n2 = 7;
        for (let j = 0; j <= 7; j++) for (let i = 0; i <= n2; i++) {
          const t = i / n2 * 2 - 1, s = j / 7, w = 0.03 * (1 + 1.4 * s) * (1 + 0.22 * Math.sin(j * 2.1 + sd + t)), y2 = lerp3(p[1] - 0.012, gy + 0.02, s), of = 0.01 + 0.012 * Math.sin(s * 3.1) + 0.11 * s * s + 0.012 * (1 - t * t);
          M.v(p[0] + al[0] * t * w + out2[0] * of, y2, p[2] + al[1] * t * w + out2[1] * of, out2[0] + al[0] * t * 0.6, 0.45, out2[1] + al[1] * t * 0.6, t * w * 2, s * 0.5, 0.95);
        }
        for (let j = 0; j < 7; j++) for (let i = 0; i < n2; i++) {
          const a = b0 + j * (n2 + 1) + i;
          M.quad(a, a + n2 + 1, a + n2 + 2, a + 1);
        }
        sandCone(M, p[0] + out2[0] * 0.16, gy, p[2] + out2[1] * 0.16, this.seed + id);
      }
    }
    for (let i = 0; i < U.length; i += 2) this.h[U[i]] = Math.max(this.h[U[i]], U[i + 1]);
    this.last = { x, z, yaw, L, W, H: hh, y: m, ca, sa };
    return this.last;
  }
  // 一垛:一层顺一层横,错缝;包薄了,层数多,歪的、伸出来的、搭下去的都有
  fill({ h = 1.8, taper = 0.22, leak = 0, wet0 = 0.35, see = null, jit = 1, c = 1, topMiss = 0.35 } = {}) {
    const r = this.r, { x0, x1, z0, z1, y0 } = this, D7 = z1 - z0, top = y0 + h;
    let k = 0, off = r();
    const hv = () => {
      let s = 0, n = 0;
      for (let x = x0 + 0.1; x < x1 - 0.05; x += 0.12) for (let z = z0 + 0.08; z < z1 - 0.04; z += 0.12) {
        s += this.at(x, z);
        n++;
      }
      return s / Math.max(1, n);
    };
    let cur = y0;
    while (cur < top - 0.1 && k < 60) {
      const f = (cur - y0) / h, ins = taper * Math.pow(f, 1.15), a0 = x0 + ins * (0.5 + hash2(k, this.seed, 1)) - (k ? 0 : 0.05), a1 = x1 - ins * (0.5 + hash2(k, this.seed, 2)) + (k ? 0 : 0.05), Wd = a1 - a0, last = cur > top - 0.24, head = k % 3 === 1 || k % 3 === 2 && hash2(k, this.seed, 5) < 0.35, load = last ? 0.12 : cl5(1 - f * 0.5, 0.5, 1), lx = head ? 0.44 : 0.72, lz = head ? 0.8 : 0.44, nx = Math.max(1, Math.round(Wd / lx + (r() - 0.5) * 0.35)), nz2 = Math.max(1, Math.round(D7 / lz));
      off = (off + 0.38 + 0.24 * r()) % 1;
      for (let j = 0; j < nz2; j++) {
        const wd2 = Array.from({ length: nx }, () => r.r(0.8, 1.2));
        if (!head && nx > 1) wd2[0] *= 0.62 + 0.62 * off;
        const s2 = wd2.reduce((a, b) => a + b, 0);
        let X2 = a0;
        for (let i = 0; i < nx; i++) {
          const w = wd2[i] / s2 * Wd, stick = r() < 0.16 ? r.r(0.02, 0.07) * (r() < 0.5 ? -1 : 1) : 0, cx = X2 + w / 2 + r.n() * 0.014 * jit, cz = z0 + (j + 0.5) * D7 / nz2 + r.n() * 0.016 * jit + stick * jit;
          X2 += w;
          if (last && nx > 1 && hash2(i, j, this.seed * 7 + k) < topMiss) continue;
          const rim = i === 0 || i === nx - 1 || j === 0 || j === nz2 - 1 || last || cur > top - 0.45, vis = see ? see(cx, cur, cz) : rim;
          if (k) {
            let a = 9, b = -9;
            const hl = (head ? D7 / nz2 : w) * 0.4;
            for (let q = -2; q <= 2; q++) {
              const s = this.at(cx + (head ? 0 : q / 2 * hl), cz + (head ? q / 2 * hl : 0));
              a = Math.min(a, s);
              b = Math.max(b, s);
            }
            if (b - a > (last ? 0.13 : 0.24)) continue;
          }
          const yaw = (head ? PI6 / 2 : 0) + (r() < 0.5 ? PI6 : 0) + r.n() * 0.055 * jit * (last ? 2.4 : 1), LL = head ? Math.min(1, D7 / nz2 * 1.08 + 0.06 * r()) : w * 1.07, WW = head ? w * 1.09 : Math.min(0.6, D7 / nz2 * 1.08);
          this.lay({ x: cx, z: cz, yaw, L: cl5(LL, 0.42, 1), W: cl5(WW, 0.32, 0.6), H: Math.min(r.r(0.14, 0.195) * (LL < 0.6 ? 0.94 : 1), Math.max(0.13, top - cur + 0.03)), load, show: vis, wet: k < 2 && r() < wet0 ? r() : null, c: c * (k === 0 ? 0.84 : 1), hole: leak && k === leak + 1 && i === nx >> 1 && j === 0 ? -1 : false, tie: jit && !last && r() < 0.85 ? false : void 0 });
        }
      }
      const n = hv();
      if (n < cur + 0.035) break;
      cur = n;
      k++;
    }
    return cur;
  }
};
var SAND = [0.62, 0.55, 0.42];
function heldSack3(q = 0, L = 0.62, W = 0.38, H2 = 0.25) {
  const V11 = sk3()[q], n = V11.P.length / 3, P2 = new Float32Array(n * 3), N = new Float32Array(n * 3), U = new Float32Array(n * 2), M = new Uint8Array(n * 4), I = [], Lh = L / 2, Wh = W / 2;
  let top = 0;
  for (let i = 0; i < n; i++) {
    const x = V11.P[i * 3], y = V11.P[i * 3 + 1], z = V11.P[i * 3 + 2];
    if (Math.abs(Math.abs(x) - 0.6) < 0.1 && Math.abs(z) < 0.35) top = Math.max(top, y);
  }
  const fold = (x, z) => {
    let h = 0;
    for (const s of [-1, 1]) {
      const dx = x - s * 0.195, dz = z - 0.03, d = Math.hypot(dx, dz), a = Math.atan2(dz, dx * s);
      h += 85e-4 * Math.pow(0.5 + 0.5 * Math.sin(a * 9 + 2.2 * fbm2(d * 9, a, s + 5, 2)), 3) * sm4(0.015, 0.06, d) * (1 - sm4(0.09, 0.22, d)) - 0.02 * Math.exp(-d * d / 32e-4);
    }
    const w = x * 26 + z * 7 + 4.5 * fbm2(x * 6, z * 6, 12, 2);
    h += 7e-3 * Math.pow(0.5 + 0.5 * Math.sin(z * 52 + 3.2 * fbm2(x * 7, z * 4, 8, 2) + x * 5), 4) * sm4(-0.02, 0.14, z) * (1 - 0.6 * Math.abs(x) / Lh);
    h += 4e-3 * Math.pow(0.5 + 0.5 * Math.sin(w), 4) - 0.02 * Math.exp(-(x * x / 0.012 + z * z / 0.03));
    return h;
  }, F = new Float32Array(n);
  for (let i = 0; i < n; i++) {
    const x = V11.P[i * 3], y0 = V11.P[i * 3 + 1], z = V11.P[i * 3 + 2], up = sm4(0.25, 0.7, y0), X2 = x * Lh, Z = z * Wh, lu = (fbm2(x * 2.3 + 4, y0 * 2 + z * 2.3, 9, 3) - 0.5) * 0.026, h = fold(X2, Z);
    F[i] = h;
    P2[i * 3] = X2;
    P2[i * 3 + 1] = (y0 - top) * H2 + 0.14 - 0.026 * x * x + lu * (0.3 + 0.7 * up) + h * up;
    P2[i * 3 + 2] = Z + (1 - up) * lu;
    U[i * 2] = x;
    U[i * 2 + 1] = z;
  }
  const id = (f, i, j) => (f * (NU3 + 1) + i) * W3 + j;
  for (let f = 0; f < 2; f++) for (let i = 0; i < NU3; i++) for (let j = 0; j < NV3; j++) for (const t of [[id(f, i, j), id(f, i + 1, j + 1), id(f, i + 1, j)], [id(f, i, j), id(f, i, j + 1), id(f, i + 1, j + 1)]]) {
    if (f) t.reverse();
    I.push(...t);
    const [a, b, c] = t.map((v) => v * 3), e = [0, 1, 2].map((k) => P2[b + k] - P2[a + k]), g2 = [0, 1, 2].map((k) => P2[c + k] - P2[a + k]), m = [e[1] * g2[2] - e[2] * g2[1], e[2] * g2[0] - e[0] * g2[2], e[0] * g2[1] - e[1] * g2[0]];
    for (const v of t) for (let k = 0; k < 3; k++) N[v * 3 + k] += m[k];
  }
  for (let i = 0; i <= NU3; i++) for (let j = 0; j <= NV3; j++) if (!i || !j || i === NU3 || j === NV3) {
    const a = id(0, i, j) * 3, b = id(1, i, j) * 3;
    for (let k = 0; k < 3; k++) {
      const x = N[a + k], y = N[b + k];
      N[a + k] = x + y * 0.5;
      N[b + k] = y + x * 0.5;
    }
  }
  for (let i = 0; i < n; i++) {
    const l = Math.hypot(N[i * 3], N[i * 3 + 1], N[i * 3 + 2]) || 1;
    for (let k = 0; k < 3; k++) N[i * 3 + k] /= l;
    const x = V11.P[i * 3], y0 = V11.P[i * 3 + 1], z = V11.P[i * 3 + 2], cv = cl5(V11.cv[i] + (15e-4 - F[i]) * 70 * (F[i] < 15e-4 ? 1 : 0.5), -1, 1), mud = sm4(0.46, 0.66, fbm2(x * 3.1, y0 * 2 + z * 2.7, 17, 4)), ed = sm4(0.8, 1, Math.max(Math.abs(x), Math.abs(z)));
    M[i * 4] = 255 * (1 - 0.6 * Math.max(0, cv)) * (1 - 0.34 * mud) * (1 - 0.35 * ed) * lerp3(0.35, 1, sm4(0, 0.7, y0));
    M[i * 4 + 1] = 255 * cl5(0.06 - 0.8 * Math.min(0, cv));
    M[i * 4 + 2] = 255 * cl5(0.16 + 0.85 * Math.max(0, cv) + 0.7 * mud + 0.3 * ed);
    M[i * 4 + 3] = 40;
  }
  const g = new BufferGeometry();
  g.setAttribute("position", new BufferAttribute(P2, 3));
  g.setAttribute("normal", new BufferAttribute(N, 3));
  g.setAttribute("uv", new BufferAttribute(U, 2));
  g.setAttribute("mask", new BufferAttribute(M, 4, true));
  g.setIndex(I);
  return g;
}
var stack3 = (M, x0, z0, x1, z1, y0, h, seed = 1, lod = 0, o = {}) => {
  const P2 = new Pile2(M, { x0, x1, z0, z1, y0, seed, lod });
  P2.fill({ h, ...o });
  return P2;
};
var loose3 = (M, L, y0 = 0, seed = 1, lod = 0, o = {}) => {
  const xs = L.map((l) => l[0]), zs = L.map((l) => l[1]), P2 = new Pile2(M, { x0: Math.min(...xs) - 0.3, x1: Math.max(...xs) + 0.3, z0: Math.min(...zs) - 0.3, z1: Math.max(...zs) + 0.3, y0, seed, lod });
  for (const [x, z, yaw, q = {}] of L) P2.lay({ x, z, yaw, load: 0.12, ...o, ...q });
  return P2;
};
function sandCone(M, x, y, z, seed = 1, k = 1) {
  const r = rnd2(seed * 91 + 3), R2 = r.r(0.24, 0.36) * k, H2 = R2 * 0.46, n = 26, m = 10, a0 = r() * 6.28;
  M.mat({ a: "dirt", b: "rubble", blend: 0.06, grime: 0.1, tint: SAND });
  const ed = (a) => 1 + 0.2 * Math.sin(a * 2 + seed) + 0.16 * (fbm2(Math.cos(a) * 1.8 + seed, Math.sin(a) * 1.8, seed, 2) - 0.5) * 2, hh = (X2, Z) => {
    const a = Math.atan2(Z, X2), q = Math.hypot(X2, Z) / (R2 * ed(a));
    return q >= 1 ? -4e-3 : H2 * (Math.pow(1 - q, 1.35) * 0.8 + 0.2 * Math.exp(-q * q * 9)) * (0.88 + 0.24 * fbm2(X2 * 9 + seed, Z * 9, 3, 2)) + 6e-3 * (1 - q);
  }, b = M.nv;
  for (let i = 0; i <= m; i++) for (let j = 0; j <= n; j++) {
    const a = a0 + j / n * 6.2832, q = Math.pow(i / m, 1.15), X2 = Math.cos(a) * R2 * ed(a) * q, Z = Math.sin(a) * R2 * ed(a) * q, e = 0.012, gx = (hh(X2 + e, Z) - hh(X2 - e, Z)) / (2 * e), gz = (hh(X2, Z + e) - hh(X2, Z - e)) / (2 * e);
    M.v(x + X2, y + hh(X2, Z), z + Z, -gx, 1, -gz, (x + X2) * 2.2, (z + Z) * 2.2, lerp3(1, 0.8, q));
  }
  for (let i = 0; i < m; i++) for (let j = 0; j < n; j++) {
    const a = b + i * (n + 1) + j;
    M.quad(a, a + 1, a + n + 2, a + n + 1);
  }
  for (let i = 0; i < 46 * k; i++) {
    const a = r() * 6.283, q = R2 * r.r(0.85, 1.9) * Math.sqrt(0.6 + r() * 0.6), s = 2e-3 + 35e-4 * r();
    M.xf(TRS2(x + Math.cos(a) * q, y + 1e-3, z + Math.sin(a) * q, r() * 6), () => M.box([-s, 0, -s], [s, s * 1.2, s], { bev: 0, skip: "y-" }));
  }
}
var capUV = (M, f) => f();
var dry = (P2) => {
  const l = P2.lay;
  P2.lay = (o) => capUV(P2.M, () => l.call(P2, { ...o, wet: 0, tie: false }));
  return P2;
};
var dryStack = (M, x0, z0, x1, z1, y0, h, seed, lod, o) => {
  const P2 = dry(new Pile2(M, { x0, x1, z0, z1, y0, seed, lod }));
  P2.fill({ h, ...o });
  return P2;
};
function wallSacks(part) {
  const M = new Mesh3(), y = FH4, top = 2 * FH4 - SLAB + 0.1;
  if (part === "W") {
    const P2 = dry(new Pile2(M, { x0: K.x0 + 0.02, x1: K.x1 - 0.02, z0: K.z0 + 1.02, z1: K.hz0 - 0.02, y0: y, seed: 71, lod: 1 })), yb = y + K.hh + 0.1;
    P2.pz = K.z1;
    {
      const n = P2.nz;
      P2.nz = Math.ceil((K.z1 - K.z0 - 1.02 + 1.2) / 0.045) + 1;
      const h = new Float32Array(P2.nx * P2.nz).fill(y);
      P2.h = h;
    }
    P2.fill({ h: K.hh + 0.12, taper: 0, topMiss: 0, wet0: 0.15 });
    for (let q = 0; q < P2.nz; q++) {
      const z = P2.gz + q * 0.045;
      if (z > K.hz0 - 0.1) for (let i = 0; i < P2.nx; i++) P2.h[q * P2.nx + i] = yb;
    }
    P2.z1 = K.z1;
    P2.y0 = yb;
    P2.seed = 72;
    P2.fill({ h: top - yb, taper: 0, topMiss: 0, wet0: 0 });
    M.mat(WOOD(0.3));
    M.box([K.x0 - 0.05, y + K.hh, K.hz0 - 0.3], [K.x0 + 0.13, y + K.hh + 0.11, K.z1], { bev: 0.01 });
    M.box([K.x1 - 0.16, y + K.hh, K.hz0 - 0.3], [K.x1 + 0.02, y + K.hh + 0.11, K.z1], { bev: 0.01 });
    M.mat({ a: "char", tint: [0.05, 0.045, 0.04], grime: 1 });
    M.box([K.x0 + 0.27, y, K.z0 + 1.1], [K.x0 + 0.3, yb, K.hz0 - 0.12], { bev: 0 });
    M.box([K.x0 + 0.27, yb - 0.06, K.z0 + 1.1], [K.x0 + 0.3, 2 * FH4 - SLAB, K.z1], { bev: 0 });
  }
  if (part === "N") dryStack(M, K.x0, K.z0 + 0.04, 25.95, K.z0 + 1, y, top - y, 73, 2, { taper: 0, topMiss: 0, wet0: 0.1 });
  if (part === "B") dryStack(M, K.x1 + 0.02, K.z0 + 1.04, O.x0 - 0.2, 50.2, y, top - y, 74, 2, { taper: 0, topMiss: 0, wet0: 0.1, see: (cx, cy, cz) => cz > 49.4 });
  return M;
}
function plugMesh(k) {
  const M = new Mesh3(), P2 = new Pile(M, { x0: -0.4, x1: 0.4, z0: -0.75, z1: 0.75, y0: -0.29, seed: 500 + k * 3, lod: 0 });
  P2.lay({ x: 0, z: 0, yaw: PI6 / 2 + [0.03, -0.04, 0.02][k], L: 1.27, W: 0.68, H: [0.6, 0.62, 0.61][k], load: [0.35, 0.6, 0.75][k], k: [0, 1, 3][k], nu: 42, nv: 28, tie: k === 2, wet: 0, ink: [0.85, 0, 0.7][k], sink: 0.2 });
  return M;
}
function berthMesh() {
  const M = new Mesh3(), y = FH4;
  for (const [x, z] of [[19.35, 51.45], [18.65, 51.5]]) {
    M.mat({ a: "burlap", b: "rope", blend: 0.35, grime: 0.5, tint: [0.4, 0.35, 0.24] });
    M.box([x - 0.3, y, z - 1], [x + 0.3, y + 0.035, z + 0.62], { bev: 0.012, seg: 0.3 });
    M.mat({ a: "burlap", grime: 0.6, tint: [0.24, 0.25, 0.23] });
    M.box([x - 0.25, y + 0.035, z - 1.02], [x + 0.25, y + 0.13, z - 0.66], { bev: 0.04, seg: 0.2 });
  }
  return M;
}
var capUV3 = capUV;
function bagsMesh(a, b) {
  const M = new Mesh3();
  BAGS.forEach((q, i) => {
    if (q.x0 < a || q.x0 >= b) return;
    if (q.slit) {
      putSacks(M, q.x0, q.z0, q.slit - 0.035, q.z1, 0, q.h, 200 + i, 2);
      putSacks(M, q.slit + 0.035, q.z0, q.x1, q.z1, 0, q.h, 230 + i, 2);
    } else putSacks(M, q.x0, q.z0, q.x1, q.z1, 0, q.h, 200 + i, 2);
  });
  return M;
}
function breakMesh() {
  const M = new Mesh3(), r = rnd2(61);
  for (let i = 0; i < 150; i++) {
    const a = r(), x = 58.7 + r() * 3.4, z = 64.95 + r() * r() * 0.55 + (r() < 0.2 ? -0.5 * r() : 0);
    if (x > 59.5 && x < 61.3 && z > 65.2) continue;
    strew(M, x, 0.01, z, r, 0.03, { s: 0.35 + r() * 0.5 });
  }
  for (const [x, z, s] of [[58.9, 65.2, 0.34], [59.3, 65.05, 0.2], [61.75, 65.15, 0.26], [61.5, 64.85, 0.15], [58.6, 64.8, 0.18]]) {
    M.mat({ a: "ashlar", b: "broken", blend: 0.35, grime: 0.7, tint: [0.34, 0.33, 0.31] });
    M.xf(TRS2(x, s * 0.42, z, r() * 3, 0.3 * r(), 0.35 * r()), () => M.box([-s * 0.7, -s * 0.5, -s * 0.5], [s * 0.7, s * 0.5, s * 0.5], { bev: s * 0.12 }));
  }
  return M;
}
function pegsMesh() {
  const M = new Mesh3();
  for (let x = 19.6; x < 58.9; x += 3.1) {
    if (Math.abs(x - 38) < 1.4) continue;
    M.mat({ a: "rust", grime: 0.5, tint: [0.3, 0.27, 0.24] });
    M.tube([[x, 0.93, 65.4], [x, 0.945, 65.325], [x, 0.965, 65.32]], 4e-3, 5);
  }
  return M;
}
var wireTube = (P2, r = 52e-4, n = 5) => {
  const C2 = new CatmullRomCurve3(P2.map((p) => new Vector3(...p)), false, "centripetal");
  return new TubeGeometry(C2, Math.min(900, Math.max(8, P2.length * 5)), r, n);
};
function canMesh() {
  const M = new Mesh3();
  M.mat({ a: "plaster", b: "rust", blend: 0.3, grime: 0.22, tint: [0.62, 0.6, 0.54] });
  M.xf(TRS2(0.036, -6e-3, 0, 0, 0, -0.75), () => M.lathe([[0, -8e-4], [0.0345, -8e-4], [0.0345, 8e-4], [0, 8e-4]], 18));
  M.lathe([[0, -0.105], [0.034, -0.105], [0.036, -0.1], [0.036, -0.012], [0.0375, -9e-3], [0.036, -6e-3], [0.033, -6e-3], [0.033, -0.09], [0, -0.092]], 18);
  M.tube([[-0.03, -0.01, 0], [0, 0.045, 0], [0.03, -0.01, 0]], 14e-4, 4);
  return M;
}
function britMesh() {
  const M = new Mesh3(), [bx, by, bz] = BRIT;
  putSacks(M, 69.95, 66.7, 70.95, 67.55, by, 1.02, 301, 1);
  putSacks(M, 70, 67.5, 70.6, 69.6, by, 0.82, 302, 1);
  lantern(M, 70.02, 2.815, 67.7, { yaw: 0.5 });
  M.mat(WOOD(0.25));
  M.box([69.86, 2.76, 67.55], [70.18, 2.8, 67.85], { bev: 6e-3 });
  M.box([69.98, by, 67.66], [70.06, 2.76, 67.74], { bev: 6e-3 });
  return M;
}
function shopMesh() {
  const M = new Mesh3(), r = rnd2(77), pl = (a, b, t) => {
    M.mat({ a: "plank", grime: 0.65, tint: [t, t * 0.84, t * 0.64] });
    M.box(a, b, { bev: 4e-3, seg: 1 });
  };
  const H2 = S.h;
  for (const [x0, x1] of [[S.x0, S.x0 + 0.03], [S.x1 - 0.03, S.x1]]) for (let i = 0; i < 18; i++) {
    const z = S.z0 + i * 0.2;
    pl([x0, 0, z + 3e-3], [x1, H2 + 0.02, z + 0.197], 0.27 + 0.08 * r());
  }
  M.mat(WOOD(0.27));
  for (const x of [S.x0 + 0.02, S.ox0 - 0.06, S.ox1, S.x1 - 0.1]) M.box([x, 0, S.z1 - 0.1], [x + 0.08, H2, S.z1 - 0.02], { bev: 6e-3 });
  M.box([S.x0, H2 - 0.1, S.z1 - 0.11], [S.x1, H2, S.z1 - 0.01], { bev: 6e-3 });
  M.box([S.ox0 - 0.02, S.oh, S.z1 - 0.1], [S.ox1 + 0.02, S.oh + 0.08, S.z1 - 0.02], { bev: 6e-3 });
  for (let i = 0; i < 7; i++) {
    const x = S.x0 + 0.1 + i * 0.13;
    if (x + 0.12 < S.ox0) pl([x, 0, S.z1 - 0.06], [x + 0.125, H2 - 0.1, S.z1 - 0.035], 0.27 + 0.08 * r());
  }
  for (let i = 0; i < 11; i++) {
    const x = S.ox1 + 0.08 + i * 0.128;
    if (x + 0.12 < S.x1) pl([x, 0, S.z1 - 0.06], [x + 0.124, i > 1 && i < 9 ? 1 : H2 - 0.1, S.z1 - 0.035], 0.27 + 0.08 * r());
  }
  for (let i = 0; i < 10; i++) pl([S.ox0 + i * 0.145, S.oh + 0.08, S.z1 - 0.06], [S.ox0 + i * 0.145 + 0.14, H2 - 0.1, S.z1 - 0.035], 0.25 + 0.08 * r());
  M.xf(TRS2(31.15, H2 - 0.12, S.z1 + 0.02, 0, -0.62), () => {
    for (let i = 0; i < 4; i++) pl([-0.62 + i * 0.31, -1.02, -0.012], [-0.62 + i * 0.31 + 0.3, 0, 0.012], 0.24 + 0.07 * r());
  });
  M.mat(WOOD(0.3));
  M.tube([[30.6, 1.02, S.z1], [30.6, 1.45, S.z1 + 0.56]], 0.014, 6);
  const ry = (z) => H2 + 0.62 - (z - S.z0) * 0.17;
  M.mat(WOOD(0.2));
  for (let i = 0; i < 8; i++) {
    const x = S.x0 - 0.1 + i * 0.6;
    M.tube([[x, ry(S.z0) - 0.04, S.z0], [x, ry(S.z1 + 0.4) - 0.04, S.z1 + 0.4]], 0.032, 6);
  }
  M.mat({ a: "plank", grime: 0.7, tint: [0.24, 0.2, 0.16] });
  M.patch([S.x0 - 0.2, ry(S.z0), S.z0], [4.4, 0, 0], [0, ry(S.z1 + 0.45) - ry(S.z0), S.z1 + 0.45 - S.z0], 8, 8);
  M.mat({ a: "tile", grime: 0.7, wet: 0.2, tint: [0.22, 0.23, 0.25] });
  for (let i = 0; i < 24; i++) {
    const x = S.x0 - 0.16 + i * 0.186;
    M.tube([[x, ry(S.z0) + 0.05, S.z0], [x, ry(S.z1 + 0.45) + 0.05, S.z1 + 0.48]], 0.062, 5);
  }
  M.mat({ a: "plank", grime: 0.7, tint: [0.24, 0.2, 0.16] });
  for (const [x, d] of [[S.x0 + 0.015, 1], [S.x1 - 0.015, -1]]) face3(M, "x", -d, x, S.z0, S.z1, H2, H2 + 0.6, 0.6);
  for (let i = 0; i < 4; i++) pl([30.35, 0.955, 56.05 + i * 0.115], [31.88, 0.985, 56.05 + i * 0.115 + 0.112], 0.4 + 0.05 * r());
  for (let i = 0; i < 11; i++) pl([30.37 + i * 0.137, 0, 56.1], [30.37 + i * 0.137 + 0.134, 0.955, 56.13], 0.33 + 0.07 * r());
  pl([30.35, 0, 56.1], [30.38, 0.955, 56.48], 0.3);
  shopExtra(M);
  const B = S, cx = (B.bx0 + B.bx1) / 2;
  {
    const hb = 0.0665, wd2 = (y) => 0.46 * Math.sqrt(Math.max(0, 1 - Math.pow(y / 0.94, 2.6)));
    M.mat({ a: "plaster", grime: 1, tint: [0.13, 0.11, 0.095] });
    for (let k = 0; k < 17; k++) {
      const y = k * hb, w = Math.max(0.1, wd2(y) + 0.3 + 0.1 * Math.sin(k * 1.7) + 0.05 * r());
      M.box([cx - w, y, 54.004], [cx + w, y + hb, 54.01], { bev: 0, seg: 1 });
    }
    for (let k = 0; k < 17; k++) {
      const y = k * hb, w = wd2(y + hb * 0.5);
      for (const e of [-1, 1]) {
        let x = w + (k & 1 ? 0.03 : -0.02) + (r() - 0.5) * 0.075;
        if (w < 0.02) {
          if (e > 0) continue;
          x = -0.3 + (k & 1 ? 0.11 : 0) + r() * 0.05;
        }
        const end = w < 0.02 ? 0.3 : w + 0.17 + 0.12 * Math.sin(k * 1.7 + e) + 0.14 * r();
        let q = 0;
        while (x < end && q++ < 4) {
          const L0 = q === 1 && r() < 0.45 ? 0.1 + 0.07 * r() : 0.218, t = 0.24 + 0.14 * r();
          M.mat({ a: "redbrick", b: "plaster", blend: 0.12 + 0.35 * r(), grime: 0.6, tint: [t * 1.05, t * 1, t * 0.92] });
          const zz = 54.03 + 0.018 * r() + (q === 1 ? 0.012 : 0);
          M.xf(TRS2(cx + e * (x + L0 / 2) * (w < 0.02 ? -1 : 1), y + hb / 2, zz, (r() - 0.5) * (q === 1 ? 0.1 : 0.02), (r() - 0.5) * 0.03, (r() - 0.5) * (q === 1 ? 0.09 : 0.02)), () => M.box([-L0 / 2, -0.027, -0.05], [L0 / 2, 0.027, 0.05], { bev: 6e-3, seg: 1 }));
          x += L0 + 0.01;
        }
      }
    }
    M.mat({ a: "char", tint: [0.012, 0.012, 0.014], grime: 1 });
    for (let k = 0; k < 15; k++) {
      const w = wd2(k * hb + hb * 0.5);
      if (w > 0.03) M.box([cx - w - 0.02, k * hb, 54.011], [cx + w + 0.02, (k + 1) * hb, 54.016], { bev: 0, seg: 1 });
    }
  }
  for (let i = 0; i < 60; i++) strew(M, cx + (r() - 0.5) * 1.5, 0.01, 54.1 + r() * r() * 0.9, r, 0.02, { s: 0.35 + r() * 0.35 });
  const bag = (x, y, z, L, W, H3, yaw, sd, o = {}) => new Pile2(M, { x0: x - 0.6, x1: x + 0.6, z0: z - 0.6, z1: z + 0.6, y0: y, seed: sd, lod: 0 }).lay({ x, z, yaw, L, W, H: H3, load: 0.12, tie: true, wet: 0, ink: 0, ...o });
  const PB = new Pile2(M, { x0: 30.6, x1: 31.9, z0: 54, z1: 55.4, y0: 0, seed: 811, lod: 0 });
  PB.lay({ x: 31.28, z: 54.38, yaw: PI6 / 2 + 3.1, L: 0.98, W: 0.6, H: 0.36, load: 0.7, tie: true, wet: 0, ink: 0.8 });
  PB.lay({ x: 31.24, z: 54.98, yaw: 2.8, L: 0.96, W: 0.58, H: 0.34, load: 0.3, tie: true, wet: 0, ink: 0 });
  PB.lay({ x: 31.3, z: 54.62, yaw: 1.35, L: 0.94, W: 0.56, H: 0.33, load: 0.08, tie: true, wet: 0, ink: 0.6 });
  bag(29.35, 0, 56.75, 0.92, 0.56, 0.36, 1.2, 815);
  bag(31.52, 0.985, 56.27, 0.56, 0.38, 0.27, 0.12, 817, { ink: 0.7 });
  coil2(M, 30.55, 0, 55.35, 0.2);
  M.mat({ a: "rope", grime: 0.45, tint: [0.5, 0.45, 0.36] });
  M.tube([[30.55, 0.06, 55.2], [30.2, 0.02, 55.9], [29.8, 0.015, 56.6], [29.7, 0.02, 57.4], [29.9, 0.015, 58.6]], 0.012, 6);
  M.tube([[31.5, 1.1, 56.3], [31.7, 0.99, 56.5], [31.9, 0.6, 56.62], [31.95, 0.05, 56.9]], 0.012, 6);
  return M;
}
function candleMesh() {
  const M = new Mesh3();
  M.mat({ a: "plaster", grime: 0.12, tint: [0.7, 0.66, 0.55] });
  M.lathe([[0, 0], [0.03, 0], [0.024, 4e-3], [0.0135, 8e-3], [0.0125, 0.075], [0.01, 0.08], [0, 0.078]], 16);
  M.mat({ a: "char", tint: [0.06, 0.05, 0.05] });
  M.tube([[0, 0.076, 0], [1e-3, 0.09, 0]], 14e-4, 5);
  return M;
}
function lampBox(k) {
  const M = new Mesh3(), [x, h, z] = LAMP3[k];
  crate2(M, x, 0, z, 0.5, h - 0.028, 0.5, k === "hatch" ? 0.12 : -0.08, { c: 0.42 });
  return M;
}
function cottonLamp() {
  const M = new Mesh3();
  M.mat({ a: "plaster", b: "paint", blend: 0.25, grime: 0.4, tint: [0.4, 0.37, 0.31] });
  M.lathe([[0, 0], [0.03, 0], [0.034, 4e-3], [0.052, 0.022], [0.058, 0.034], [0.055, 0.035], [0.046, 0.02], [0, 0.012]], 20);
  M.mat({ a: "rope", grime: 0.2, tint: [0.6, 0.56, 0.46] });
  M.tube([[-0.03, 0.02, 0.01], [0.01, 0.028, 0], [0.045, 0.04, -4e-3], [0.058, 0.048, -6e-3]], 36e-4, 6);
  return M;
}
function gunBase() {
  const M = new Mesh3(), st = { a: "paint", b: "rust", blend: 0.2, grime: 0.55, tint: [0.2, 0.21, 0.16] };
  for (const s of [-1, 1]) M.xf(TRS2(0.02, 0.42, s * 0.56, 0, 0, 0), () => {
    M.mat(st);
    M.xf([1, 0, 0, 0, 0, 0, 1, 0, 0, -1, 0, 0, 0, 0, 0, 1], () => {
      M.lathe([[0.4, -0.03], [0.42, -0.02], [0.42, 0.02], [0.4, 0.03], [0.36, 0.026], [0.36, -0.026], [0.4, -0.03]], 28);
      M.lathe([[0, -0.05], [0.06, -0.05], [0.06, 0.05], [0, 0.05]], 12);
    });
    for (let i = 0; i < 8; i++) {
      const a = i / 8 * PI6 * 2;
      M.tube([[0, 0, 0], [Math.cos(a) * 0.37, Math.sin(a) * 0.37, 0]], 0.014, 5);
    }
  });
  M.mat(st);
  M.tube([[0.02, 0.42, -0.56], [0.02, 0.42, 0.56]], 0.03, 8);
  M.box([-0.12, 0.36, -0.16], [0.16, 0.56, 0.16], { bev: 0.02 });
  for (const s of [-1, 1]) {
    M.tube([[-0.05, 0.42, s * 0.14], [-1, 0.18, s * 0.52], [-1.9, 0.05, s * 0.86]], 0.036, 7);
    M.box([-2.02, -0.05, s * 0.86 - 0.12], [-1.86, 0.16, s * 0.86 + 0.12], { bev: 0.01 });
    M.box([-0.03, 0.5, s * 0.13 - 0.02], [0.05, 0.7, s * 0.13 + 0.02], { bev: 5e-3 });
  }
  return M;
}
function gunTip() {
  const M = new Mesh3(), st = { a: "paint", b: "rust", blend: 0.18, grime: 0.45, tint: [0.21, 0.22, 0.17] };
  M.mat(st);
  M.tube([[-0.3, 0.06, 0], [1.42, 0.06, 0]], (k) => 0.04 - 0.014 * k, 12);
  M.tube([[1.42, 0.06, 0], [1.5, 0.06, 0]], 0.032, 12);
  M.tube([[-0.45, -0.02, 0], [0.62, -0.02, 0]], 0.045, 10);
  M.box([-0.52, -0.02, -0.07], [-0.26, 0.14, 0.07], { bev: 0.012 });
  M.tube([[-0.1, 0.16, -0.22], [0.16, 0.16, -0.22]], 0.018, 8);
  return M;
}
function gunPost() {
  const M = new Mesh3();
  M.mat({ a: "paint", b: "rust", blend: 0.2, grime: 0.5, tint: [0.11, 0.115, 0.09] });
  M.tube([[0, 0, 0], [0, 1, 0]], 0.05, 9);
  return M;
}
function gunShield() {
  const M = new Mesh3(), st = { a: "paint", b: "rust", blend: 0.28, grime: 0.55, tint: [0.23, 0.24, 0.18] };
  M.mat(st);
  const top = (z) => 0.6 - 0.1 * Math.pow(Math.abs(z) / 0.72, 3);
  for (let i = 0; i < 12; i++) {
    const z0 = -0.74 + i * 1.48 / 12, z1 = z0 + 1.48 / 12, c = Math.abs((z0 + z1) / 2) < 0.1, y1 = top((z0 + z1) / 2);
    if (c) {
      M.box([0.24, 0.16, z0], [0.252, y1, z1], { bev: 0 });
      M.box([0.24, -0.52, z0], [0.252, -0.08, z1], { bev: 0 });
    } else M.box([0.24 - 0.05 * Math.abs(z0 + z1), -0.52, z0], [0.252 - 0.05 * Math.abs(z0 + z1), y1, z1], { bev: 0 });
  }
  M.mat({ a: "rust", grime: 0.5, tint: [0.3, 0.28, 0.24] });
  for (const y of [-0.4, 0.36]) M.box([0.2, y, -0.7], [0.24, y + 0.03, 0.7], { bev: 0 });
  return M;
}
function shardMesh() {
  const g = new BufferGeometry(), P2 = [], N = [], r = rnd2(303), put2 = (x, y, z, s, t) => {
    const n = 3 + (r() * 2 | 0), a0 = r() * 6.28, e1 = [Math.cos(t), 0, Math.sin(t)], tilt = (r() - 0.5) * 0.5, C2 = [];
    for (let i = 0; i < n; i++) {
      const a = a0 + i / n * 6.28 + r() * 0.5, k = s * (0.5 + 0.6 * r());
      C2.push([x + Math.cos(a) * k, y + Math.abs(Math.cos(a) * tilt) * k + 2e-3, z + Math.sin(a) * k]);
    }
    for (let i = 1; i < n - 1; i++) {
      P2.push(...C2[0], ...C2[i], ...C2[i + 1]);
      for (let q = 0; q < 3; q++) N.push(tilt * 0.8, 1, e1[2] * 0.2);
    }
  };
  for (let i = 0; i < 230; i++) {
    const w = r();
    w < 0.62 ? put2(lerp3(D3.x0 + 0.05, D3.x1 - 0.1, r()), FH4 + D3.h, lerp3(D3.z0 + 0.1, D3.z1 - 0.02, 1 - r() * r()), 8e-3 + 0.04 * r() * r(), r() * 6) : w < 0.8 ? put2(lerp3(20.8, 23.2, r()), FH4 + 0.9, lerp3(53.45, 53.78, r()), 0.01 + 0.05 * r() * r(), r() * 6) : put2(lerp3(20.6, 24.8, r()), FH4 + 0.014, lerp3(50.9, 51.8, r()), 8e-3 + 0.03 * r() * r(), r() * 6);
  }
  for (let i = 0; i < 26; i++) {
    const x = lerp3(20.86, 23.14, (i + 0.5) / 26), h = 0.03 + 0.22 * r() * r(), w = 0.03 + 0.04 * r(), up = i % 3 === 0;
    const y0 = up ? FH4 + 2.645 : FH4 + 0.945, s = up ? -1 : 1;
    P2.push(x - w, y0, 53.82, x + w, y0, 53.82, x + (r() - 0.5) * w * 2, y0 + s * h, 53.82);
    for (let q = 0; q < 3; q++) N.push(0.1, 0.1, -1);
  }
  g.setAttribute("position", new Float32BufferAttribute(P2, 3));
  g.setAttribute("normal", new Float32BufferAttribute(N, 3));
  g.setAttribute("uv", new Float32BufferAttribute(new Float32Array(P2.length / 3 * 2), 2));
  return g;
}
function markMesh(x, y, z, R2, seed, n = 70) {
  const M = new Mesh3(), r = rnd2(seed);
  for (let i = 0; i < n; i++) {
    const a = r() * 6.283, d = Math.sqrt(r()) * R2;
    strew(M, x + Math.cos(a) * d, y + 5e-3 + 0.16 * Math.exp(-d * d / (R2 * R2 * 0.12)), z + Math.sin(a) * d, r, 0.1, { s: 0.5 + r() * 0.6 });
  }
  M.mat({ a: "dirt", b: "char", blend: 0.5, grime: 0.9, dust: 0.3, tint: [0.2, 0.19, 0.175] });
  const m = 14;
  for (let k = 0; k < 1; k++) surf(M, m, 5, (u, v) => {
    const a = u * PI6 * 2, k2 = R2 * 0.8 * v * (1 + 0.18 * Math.sin(a * 3 + seed) + 0.1 * Math.sin(a * 7));
    return [x + Math.cos(a) * k2, y + 0.13 * Math.pow(1 - v, 1.6) - 4e-3, z + Math.sin(a) * k2];
  }, { out: [x, y - 1, z], ku: R2 * 2, kv: R2 });
  return M;
}
var HOLER = (a) => 1.1 + 0.2 * Math.sin(a * 3 + 1) + 0.11 * Math.sin(a * 7) + 0.06 * Math.sin(a * 13 + 2);
function tankHole() {
  const M = new Mesh3(), y = 3 * FH4 - SLAB, r = rnd2(808), cx = 9, cz = 32;
  for (let q = 0; q < 2; q++) for (let i = 0; i < (q ? 26 : 46); i++) {
    const a = (i + r() * 0.6) / (q ? 26 : 46) * PI6 * 2, k = HOLER(a) + (q ? 0.13 + 0.16 * r() : 0.02), t = 0.24 + 0.16 * r();
    M.mat({ a: "broken", b: "board", blend: 0.25 * r(), grime: 0.35 + 0.3 * r(), tint: [t * 1.05, t, t * 0.93] });
    M.xf(TRS2(cx + Math.cos(a) * k, y - 0.02 - r() * (q ? 0.02 : 0.07), cz + Math.sin(a) * k, -a + (r() - 0.5) * 0.5, (r() - 0.5) * 0.6, (r() - 0.5) * 0.6), () => M.box([-0.07 - r() * 0.08, -0.05 - 0.04 * r(), -0.06 - 0.08 * r()], [0.08 + r() * 0.07, 0.05, 0.07 + 0.06 * r()], { bev: 0.016 }));
  }
  for (let i = 0; i < 13; i++) {
    const a = (i + 0.7 * r()) / 13 * PI6 * 2, k = HOLER(a), d = 0.25 + 0.55 * r() * r(), b = (r() - 0.5) * 0.5, l = 0.18 + 0.3 * r();
    M.mat({ a: "rust", grime: 0.3, tint: [0.36, 0.24, 0.17] });
    M.tube([[cx + Math.cos(a) * (k + 0.06), y - 0.03, cz + Math.sin(a) * (k + 0.06)], [cx + Math.cos(a) * (k - l * 0.6), y - 0.07, cz + Math.sin(a) * (k - l * 0.6)], [cx + Math.cos(a + b * 0.5) * (k - l), y - 0.12 - d * 0.5, cz + Math.sin(a + b * 0.5) * (k - l)], [cx + Math.cos(a + b) * (k - l * 1.05), y - 0.14 - d, cz + Math.sin(a + b) * (k - l * 1.05)]], 9e-3, 5);
  }
  M.mat({ a: "rust", grime: 0.35, tint: [0.3, 0.22, 0.17] });
  M.tube([[cx - 0.98, y + 0.02, cz + 0.3], [cx - 0.8, y - 0.28, cz + 0.26], [cx - 0.74, y - 0.8, cz + 0.3], [cx - 0.62, y - 1.18, cz + 0.42]], 0.034, 8);
  M.tube([[cx - 0.76, y - 0.62, cz + 0.29], [cx - 0.75, y - 0.7, cz + 0.295]], 0.047, 8);
  M.mat({ a: "rust", b: "char", blend: 0.35, grime: 0.5, tint: [0.26, 0.21, 0.18] });
  surf(M, 10, 8, (u, v) => {
    const w = (u - 0.5) * (0.8 - 0.34 * v + 0.1 * Math.sin(v * 9)), c = v * 1.05, x = cx + 1.02 - 0.36 * Math.sin(c * 1.5) - 0.05 * Math.sin(u * 7), yy = y - 0.02 - 0.86 * v - 0.1 * Math.sin(u * PI6) * v + 0.05 * Math.sin(u * 11) * v;
    return [x, yy, cz - 0.12 + w];
  }, { out: [cx + 4, y - 0.4, cz] });
  surf(M, 10, 8, (u, v) => {
    const w = (u - 0.5) * (0.8 - 0.34 * v + 0.1 * Math.sin(v * 9)), c = v * 1.05, x = cx + 1.012 - 0.36 * Math.sin(c * 1.5) - 0.05 * Math.sin(u * 7), yy = y - 0.02 - 0.86 * v - 0.1 * Math.sin(u * PI6) * v + 0.05 * Math.sin(u * 11) * v;
    return [x, yy, cz - 0.12 + w];
  }, { out: [cx - 4, y - 0.4, cz] });
  return M;
}
var F3R = (a) => 1.02 + 0.24 * Math.sin(a * 2 + 0.6) + 0.15 * Math.sin(a * 5 + 1) + 0.07 * Math.sin(a * 11);
function floor3Mesh(cx = 4.5, cz = 38.9) {
  const M = new Mesh3(), y = 2 * FH4 - SLAB, r = rnd2(3131);
  const P2 = (a, k, dy = 0) => [cx + Math.cos(a) * k * 1.25, y + dy, cz + Math.sin(a) * k];
  M.mat({ a: "char", tint: [0.016, 0.015, 0.018], grime: 1 });
  surf(M, 30, 1, (u, v) => P2(u * PI6 * 2, v * F3R(u * PI6 * 2), -0.012), { out: [cx, y + 3, cz] });
  M.mat({ a: "board", b: "broken", blend: 0.4, grime: 0.35, tint: [0.3, 0.285, 0.26] });
  surf(M, 44, 2, (u, v) => {
    const a = u * PI6 * 2;
    return P2(a, F3R(a) * (1 + 0.02) + v * (0.16 + 0.22 * Math.abs(Math.sin(a * 3.3 + 2)) * (0.6 + 0.4 * Math.sin(a * 17))), -0.01 - 0.02 * (1 - v));
  }, { out: [cx, y + 3, cz] });
  for (let i = 0; i < 96; i++) {
    const a = (i + r() * 0.8) / 96 * PI6 * 2, o = i % 3 === 0 ? 0.05 + 0.2 * r() : -0.02 + 0.06 * r(), p = P2(a, F3R(a) + o, 0.012 + 0.035 * r() - (o > 0.05 ? 0 : 0.045 * r()));
    put(M, "stone", p[0], p[1], p[2], r, { s: i % 3 === 0 ? 0.35 + 0.45 * r() : 0.55 + 0.75 * r(), tilt: 1.4, c: 0.8 });
  }
  for (let i = 0; i < 15; i++) {
    const a = (i + 0.7 * r()) / 15 * PI6 * 2, k = F3R(a), d = 0.15 + 0.62 * r() * r(), b = (r() - 0.5) * 0.5, l = 0.25 + 0.42 * r();
    M.mat({ a: "rust", grime: 0.3, tint: [0.36, 0.24, 0.17] });
    M.tube([P2(a, k + 0.06, -0.03), P2(a, k - l * 0.6, -0.06), P2(a + b * 0.5, k - l, -0.11 - d * 0.5), P2(a + b, k - l * 1.05, -0.13 - d)], 9e-3, 5);
  }
  {
    const a = 2.5, p = P2(a, F3R(a) - 0.22, -0.52);
    M.mat({ a: "broken", b: "board", blend: 0.3, grime: 0.4, tint: [0.33, 0.315, 0.29] });
    M.xf(TRS2(p[0], p[1], p[2], 0.4, 0.95, 0.22), () => M.box([-0.42, -0.07, -0.3], [0.4, 0.07, 0.33], { bev: 0.03 }));
    for (const o of [-0.2, 0.05, 0.24]) {
      M.mat({ a: "rust", grime: 0.3, tint: [0.34, 0.23, 0.16] });
      M.tube([P2(a + o, F3R(a) + 0.02, -0.02), P2(a + o * 0.9, F3R(a) - 0.1, -0.22), P2(a + o * 0.8, F3R(a) - 0.2, -0.46)], 0.01, 5);
    }
  }
  for (let i = 0; i < 9; i++) {
    const a = r() * PI6 * 2, k = 0.15 + 0.75 * r();
    put(M, i % 3 ? "big" : "wall", cx + Math.cos(a) * k * 1.2, FH4 + 0.05 + 0.1 * r(), cz + Math.sin(a) * k, r, { s: 0.8 + 0.5 * r(), tilt: 0.7 });
  }
  for (let i = 0; i < 170; i++) {
    const a = r() * PI6 * 2, k = 1.75 * Math.pow(r(), 0.62);
    strew(M, cx + Math.cos(a) * k * 1.25, FH4 + 0.012 + 0.15 * Math.exp(-k * k * 2.4), cz + Math.sin(a) * k, r, 0.07, { s: 0.55 + 0.75 * r() });
  }
  return M;
}
var steps3 = (q) => stepsMesh(q);
var brick3 = (M, x, ry) => brick(M, x, 0, 2e-3, ry);
var crate3 = (M, x, y, z, w, h, d, ry, c) => crate2(M, x, y, z, w, h, d, ry, { c });
function smallCrate(h) {
  const M = new Mesh3();
  crate2(M, 0, 0, 0, 0.4, h - 0.012, 0.34, 0.2, { c: 0.4 });
  return M;
}

// src/props/ch3ruin.js
var FH5 = FH;
var O2 = OFF;
var cl6 = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
var sm5 = (a, b, x) => {
  const t = cl6((x - a) / (b - a));
  return t * t * (3 - 2 * t);
};
var lerp4 = (a, b, k) => a + (b - a) * k;
var GREEN2 = { a: "render", b: "paint", blend: 0.1, grime: 0.12, tint: [0.072, 0.2, 0.116] };
var CREAM2 = { a: "render", b: "plaster", blend: 0.04, grime: 0.12, tint: [0.56, 0.52, 0.42] };
var WOOD2 = (t) => ({ a: "timber", grime: 0.45, tint: [t, t * 0.8, t * 0.6] });
var dirt = (p) => ({ blend: cl6(0.012 + 0.26 * Math.max(0, fbm2(p[0] * 1.3 + p[2], p[1] * 1.1, p[2] * 1.3, 4) - 0.62) * 2), grime: cl6(0.08 + 0.2 * sm5(2.4, 3.2, p[1] - FH5) + 0.12 * sm5(0.3, 0, p[1] - FH5)) });
var grainY = () => (p) => [p[1], (p[0] + p[2]) * 2.2];
var grainZ = () => (p) => [p[2], (p[0] + p[1]) * 2.2];
function beam(M, A, B, w, h, { ka = 0, kb = 0, seed = 1, t = 0.24, char = 0, roll = 0 } = {}) {
  const r = rng2(seed * 97 + 5), D7 = [0, 1, 2].map((i) => B[i] - A[i]), Ln = Math.hypot(...D7), d = D7.map((v) => v / Ln);
  let u = Math.abs(d[1]) < 0.92 ? [0, 1, 0] : [0, 0, 1];
  const cr = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], nm = (a) => {
    const l = Math.hypot(...a) || 1;
    return a.map((v) => v / l);
  };
  let s = nm(cr(d, u));
  u = cr(s, d);
  if (roll) {
    const c = Math.cos(roll), q = Math.sin(roll), s0 = s;
    s = s.map((v, i) => v * c + u[i] * q);
    u = u.map((v, i) => v * c - s0[i] * q);
  }
  const at2 = (l, a, b) => [0, 1, 2].map((i) => A[i] + d[i] * l + s[i] * a + u[i] * b), n = Math.max(3, Math.ceil(Ln / 0.07)), W = w / 2, H2 = h / 2, o0 = r() * 9;
  const rg = (k) => {
    const l = k / n * Ln, q = (j2) => 7e-3 + 0.011 * Math.pow(fbm2(l * 5 + o0, j2 * 3.1, seed * 1.7, 2), 2) * 3 + (fbm2(l * 13 + j2 * 7, o0, seed, 2) > 0.68 ? 0.012 : 0), c = [0, 1, 2, 3].map(q), j = (i) => (fbm2(l * 3.1 + i * 5, o0, 2.2, 2) - 0.5) * 0.01;
    return { l, P: [[-W + c[0], -H2 + j(0)], [W - c[1], -H2 + j(1)], [W + j(2), -H2 + c[1]], [W + j(3), H2 - c[2]], [W - c[2], H2 + j(4)], [-W + c[3], H2 + j(5)], [-W + j(6), H2 - c[3]], [-W + j(7), -H2 + c[0]]] };
  }, R2 = [];
  for (let k = 0; k <= n; k++) R2.push(rg(k));
  const jag = (k, a, b) => (ka && k === 0 ? 1 : kb && k === n ? -1 : 0) * 0.05 * (1 + 1.4 * Math.sin(a * 70 + seed) * Math.sin(b * 50 + seed * 2));
  M.mat({ ...WOOD2(t), b: "char", blend: char });
  let ac = 0;
  for (let f = 0; f < 8; f++) {
    const p0 = R2[0].P[f], q0 = R2[0].P[(f + 1) % 8], wd2 = Math.hypot(q0[0] - p0[0], q0[1] - p0[1]), nx = (q0[1] - p0[1]) / wd2, ny = -(q0[0] - p0[0]) / wd2, N = [0, 1, 2].map((i) => s[i] * nx + u[i] * ny), edge2 = f & 1, base = M.nv;
    for (let k = 0; k <= n; k++) for (const e of [0, 1]) {
      const p = R2[k].P[(f + e) % 8], l = R2[k].l + jag(k, ...p), P2 = at2(l, ...p), near = Math.max(ka ? 1 - l / 0.35 : 0, kb ? 1 - (Ln - l) / 0.35 : 0), v = edge2 ? 1.25 : 1, bare = sm5(0.55, 0.95, cl6(near) + (fbm2(p[0] * 30 + seed, p[1] * 30, l * 2, 2) - 0.5) * 1.1);
      M.v(...P2, ...N, l * 0.9 + o0, ac + e * wd2 * 2.4 + o0, edge2 ? 0.95 : 0.9 + 0.1 * fbm2(l * 4, f, seed, 2), { blend: cl6(char + (edge2 ? -0.1 : 0.1 * fbm2(l * 3, f * 2, seed + 3, 3))), grime: cl6(0.55 - 0.35 * cl6(near)), tint: [lerp4(t * v, 0.5, bare), lerp4(t * 0.8 * v, 0.385, bare), lerp4(t * 0.6 * v, 0.245, bare)] });
    }
    for (let k = 0; k < n; k++) {
      const a = base + k * 2;
      M.quad(a, a + 1, a + 3, a + 2);
    }
    ac += wd2 * 2.4;
  }
  for (const [on, e] of [[ka, 0], [kb, 1]]) {
    const l0 = e ? Ln : 0, sg = e ? 1 : -1;
    if (!on) {
      M.mat({ ...WOOD2(t * 1.1) });
      const P2 = R2[e ? n : 0].P, c = M.v(...at2(l0, 0, 0), ...d.map((v) => v * sg), 0, 0);
      const V11 = P2.map((p) => M.v(...at2(l0, ...p), ...d.map((v) => v * sg), p[0] * 3, p[1] * 3));
      for (let i = 0; i < 8; i++) e ? M.tri(c, V11[i], V11[(i + 1) % 8]) : M.tri(c, V11[(i + 1) % 8], V11[i]);
      continue;
    }
    const nx = Math.max(2, Math.round(w / 0.017)), ny = Math.max(2, Math.round(h / 0.017));
    for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) {
      const a = -W + 4e-3 + (i + 0.5) / nx * (w - 8e-3), b = -H2 + 4e-3 + (j + 0.5) / ny * (h - 8e-3), g = fbm2(a * 22 + seed, b * 22, 3.3, 2), len = on * (0.012 + 0.24 * Math.pow(r(), 4.2) + 0.13 * sm5(0.42, 0.72, g) * (0.4 + 0.6 * r())), hw = w / nx * 0.56, hh = h / ny * 0.56, ta = a + (r() - 0.5) * 0.014, tb = b + (r() - 0.5) * 0.014, k = 0.62 + 0.5 * r() * r() + 0.12 * g, c = [0.7 * k, 0.55 * k, 0.35 * k];
      M.mat({ a: "timber", grime: 0.05, tint: c });
      const back = l0 - sg * (0.03 + 0.13 * r()), tip = at2(l0 + sg * len, ta, tb), Q = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([x, y]) => [a + x * hw, b + y * hh]);
      for (let m = 0; m < 4; m++) {
        const p = Q[m], q = Q[(m + 1) % 4], nn = [p[0] + q[0] - 2 * a, p[1] + q[1] - 2 * b], N = nm([0, 1, 2].map((z) => s[z] * nn[0] / hw + u[z] * nn[1] / hh + d[z] * sg * 0.25)), o = { tint: [c[0] * 0.55, c[1] * 0.5, c[2] * 0.45] }, A0 = M.v(...at2(back, ...p), ...N, 0, m * 0.03, 0.8, o), B0 = M.v(...at2(back, ...q), ...N, 0, m * 0.03 + 0.03, 0.8, o), C0 = M.v(...tip, ...N, len + 0.09, m * 0.03 + 0.015, 1);
        M.tri(A0, B0, C0);
      }
    }
  }
}
var HT2 = 2.86;
var S0 = O2.dz0;
var S1 = O2.dz1;
var edge = (y, side) => {
  const n = (fbm2(y * 3.1 + side * 7, 1.7, side * 3.3, 3) - 0.5) * 0.34 + (fbm2(y * 11 + side * 5, 4.2, 0.7, 2) - 0.5) * 0.2 + (fbm2(Math.floor(y * 17 + side * 3) * 0.73, 2.1, side, 2) - 0.5) * 0.17 + (fbm2(y * 47, side * 3, 1.1, 2) - 0.5) * 0.07, mid = 51.75;
  if (side) {
    const b = y < 1.92 ? S1 + 0.05 : lerp4(S1, mid, Math.pow(sm5(1.92, HT2, y), 0.8)) + n * sm5(1.92, 2.1, y);
    return Math.max(mid, Math.min(S1 + 0.05, b));
  }
  const a = lerp4(S0 - 0.02, 51.02, sm5(0.18, 0.95, y));
  return Math.min(mid, lerp4(a, mid, Math.pow(sm5(2.05, HT2, y), 1.6)) + n * sm5(0.12, 0.5, y));
};
function doorMesh(ruin = false) {
  const M = new Mesh3(), y = FH5, r = rng2(77), W1 = 1.25, X2 = O2.x0, H2 = O2.h;
  const wallp = (z0, z1, p, q, mat2) => {
    if (z1 - z0 < 4e-3 || q - p < 4e-3) return;
    M.mat(mat2);
    M.patch([X2, y + p, z1], [0, 0, z0 - z1], [0, q - p, 0], Math.ceil((z1 - z0) / 0.45), Math.ceil((q - p) / 0.45), (s, t, P2) => dirt(P2));
  };
  if (!ruin) {
    for (const [a, b, p, q] of [[O2.z0, S0, 0, H2], [S1, O2.z1, 0, H2], [S0, S1, O2.dh, H2]]) {
      if (p < W1) wallp(a, b, p, Math.min(q, W1), GREEN2);
      if (q > W1) wallp(a, b, Math.max(p, W1), q, CREAM2);
    }
  } else {
    const rows = (y0, y1, mat2) => {
      const n = Math.ceil((y1 - y0) / 0.028);
      for (const side of [0, 1]) {
        const K2 = side ? 4 : 11;
        M.mat(mat2);
        const base = M.nv;
        for (let j = 0; j <= n; j++) {
          const h = lerp4(y0, y1, j / n), e = edge(h, side), a = side ? e : O2.z0, b = side ? O2.z1 : e;
          for (let i = 0; i <= K2; i++) {
            let t = i / K2;
            t = side ? t * t : 1 - (1 - t) * (1 - t);
            const z = lerp4(a, b, t), dd = Math.abs(z - e) * (h < 1.92 && side ? 9 : 1), D7 = dirt([X2, y + h, z]), nb = fbm2(z * 7, h * 7, 3, 3), pl = sm5(0.32, 0.02, dd + (nb - 0.5) * 0.3);
            M.v(X2 - 0.012 * pl, y + h, z, 1, 0, 0, -z, y + h, 1, { blend: cl6(D7.blend + pl * 1), grime: cl6(D7.grime + 0.45 * sm5(0.55, 0, dd)) });
          }
        }
        for (let j = 0; j < n; j++) for (let i = 0; i < K2; i++) {
          const a = base + j * (K2 + 1) + i;
          M.quad(a, a + K2 + 1, a + K2 + 2, a + 1);
        }
        M.mat({ a: "plaster", grime: 0.22, tint: [0.66, 0.62, 0.54] });
        const b2 = M.nv;
        for (let j = 0; j <= n; j++) {
          const h = lerp4(y0, y1, j / n), e = edge(h, side), o = (side ? 1 : -1) * (0.012 + 0.05 * fbm2(h * 19, side, 5, 2));
          M.v(X2, y + h, e, 0.5, 0, side ? -1 : 1, h * 2, 0);
          M.v(X2 - 0.024, y + h, e + o, 0.5, 0, side ? -1 : 1, h * 2, 0.05);
        }
        for (let j = 0; j < n; j++) {
          const a = b2 + j * 2;
          side ? M.quad(a, a + 1, a + 3, a + 2) : M.quad(a, a + 2, a + 3, a + 1);
        }
      }
    };
    rows(0, W1, GREEN2);
    rows(W1, H2, CREAM2);
    for (let h = 0.1; h < HT2 - 0.02; h += 0.047) for (const side of [0, 1]) {
      if (side && h < 1.95) continue;
      if (r() < 0.18 || fbm2(h * 2.7 + side * 4, 5.5, 1, 2) < 0.42) continue;
      const e = edge(h, side), out = Math.min(0.02 + 0.42 * r() * r() * r() + 0.1 * r(), side ? e - edge(h, 0) : edge(h, 1) - e), sg = side ? -1 : 1, dr = (r() - 0.5) * 0.09 * (out / 0.15), dx = (r() - 0.35) * 0.09 * (out / 0.2), t = 0.26 + 0.16 * r(), sl = (r() - 0.5) * 0.05;
      const A = [X2 - 0.03, y + h, e - sg * 0.1], B = [X2 - 0.03 + dx, y + h + dr - out * 0.1, e + sg * out];
      M.mat({ a: "plank", grime: 0.4, tint: [t, t * 0.8, t * 0.56] });
      const q = (p, k) => [p[0] + k[0], p[1] + k[1], p[2]], C2 = [[-4e-3, -0.016], [4e-3, -0.016], [4e-3, 0.016], [-4e-3, 0.016]], b = M.nv;
      for (const [p, k] of [[A, 0], [B, 1]]) C2.forEach((c) => M.v(...((v) => [v[0], v[1], v[2] + (k ? sg * sl * c[1] / 0.016 : 0)])(q(p, c)), c[0] * 200, c[1] * 20, 0, k * out * 2 + h, c[1] * 5, 1, k ? { tint: [0.7, 0.57, 0.38], grime: 0.05 } : null));
      for (let i = 0; i < 4; i++) {
        const j = (i + 1) % 4;
        M.quad(b + i, b + j, b + 4 + j, b + 4 + i);
        M.quad(b + i, b + 4 + i, b + 4 + j, b + j);
      }
      const tp = M.v(B[0], B[1] + (r() - 0.5) * 0.012, B[2] + sg * (sl * 0.2 + 0.012 * r()), 0, 0, sg, 0, 0, 1, { tint: [0.62, 0.49, 0.32], grime: 0.05 });
      for (let i = 0; i < 4; i++) {
        const j = (i + 1) % 4;
        M.tri(b + 4 + i, b + 4 + j, tp);
        M.tri(b + 4 + j, b + 4 + i, tp);
      }
    }
    beam(M, [X2 - 0.075, y, 51.36], [X2 - 0.08, y + 0.98, 51.37], 0.055, 0.085, { kb: 0.9, seed: 3, t: 0.3 });
    beam(M, [X2 - 0.075, y, 50.86], [X2 - 0.075, y + H2, 50.86], 0.055, 0.085, { seed: 4, t: 0.28 });
    beam(M, [X2 - 0.075, y + H2, 51.42], [X2 - 0.02, y + 2.42, 51.47], 0.055, 0.085, { kb: 0.8, seed: 6, t: 0.3 });
  }
  M.mat(WOOD2(0.2));
  const cut0 = ruin ? edge(W1, 0) - 0.05 : S0 - 0.09, cut1 = S1 + 0.09, Y0 = y + W1 - 0.012, Y1 = y + W1 + 0.022, bx = (a, b, o) => M.box(a, b, o);
  bx([X2, Y0, O2.z0], [X2 + 0.022, Y1, cut0], { bev: 5e-3, uvo: grainZ() });
  bx([X2, Y0, cut1], [X2 + 0.022, Y1, O2.z1], { bev: 5e-3, uvo: grainZ() });
  M.mat(WOOD2(0.17));
  bx([X2, y, O2.z0], [X2 + 0.018, y + 0.13, ruin ? 51.5 : S0 - 0.08], { bev: 5e-3, uvo: grainZ() });
  for (let i = 0; i < 14; i++) {
    const z0 = O2.z0 - 0.15 + i * (O2.z1 - O2.z0 + 0.15) / 14, z1 = z0 + (O2.z1 - O2.z0 + 0.15) / 14 - 6e-3, zm = (z0 + z1) / 2, t = 0.26 + 0.08 * r(), cut = z1 > S0 - 0.02 && z0 < S1 + 0.02, q0 = r(), q1 = r();
    M.mat({ a: "plank", grime: 0.7, tint: [t, t * 0.86, t * 0.68] });
    if (!ruin || zm < 50.95 || zm > S1 + 0.05) M.box([X2 - 0.165, cut ? y + O2.dh + 0.02 : y, z0], [X2 - 0.15, y + H2, z1], { bev: 0, skip: ruin ? "" : "x+" });
    else {
      const top = HT2 - 0.1 + 0.3 * q0 - 0.25 * sm5(0.5, 0, Math.abs(zm - 51.9));
      beam(M, [X2 - 0.158, y + H2, zm], [X2 - 0.158 + 0.05 * q1, y + top, zm + 0.02], 0.016, z1 - z0, { kb: 0.7, seed: 20 + i, t });
      if (!cut || zm < S0) beam(M, [X2 - 0.158, y, zm], [X2 - 0.19 - 0.1 * q1, y + 0.35 + 0.75 * q0, zm - 0.02], 0.016, z1 - z0, { kb: 0.8, seed: 40 + i, t, char: 0.15 });
    }
  }
  const f = 0.1;
  if (!ruin) {
    M.mat(WOOD2(0.24));
    for (const s of [-1, 1]) {
      const xa = s < 0 ? X2 - 0.185 : X2, xb = s < 0 ? X2 - 0.15 : X2 + 0.035;
      M.box([xa, y, S0 - f], [xb, y + O2.dh + f, S0], { bev: 6e-3, uvo: grainY() });
      M.box([xa, y, S1], [xb, y + O2.dh + f, S1 + f], { bev: 6e-3, uvo: grainY() });
      M.box([xa, y + O2.dh, S0], [xb, y + O2.dh + f, S1], { bev: 6e-3, uvo: grainZ() });
    }
    M.mat(WOOD2(0.2));
    M.box([X2 - 0.155, y, S0 - 0.02], [X2 + 5e-3, y + O2.dh, S0], { bev: 0, uvo: grainY() });
    M.box([X2 - 0.155, y, S1], [X2 + 5e-3, y + O2.dh, S1 + 0.02], { bev: 0, uvo: grainY() });
    M.box([X2 - 0.155, y + O2.dh, S0], [X2 + 5e-3, y + O2.dh + 0.02, S1], { bev: 0, uvo: grainZ() });
    M.box([X2 - 0.155, y, S0], [X2 + 5e-3, y + 0.022, S1], { bev: 6e-3, uvo: grainZ() });
  } else {
    beam(M, [X2 - 0.075, y, S1 + 0.052], [X2 - 0.066, y + 2.06, S1 + 0.06], 0.22, 0.105, { kb: 0.6, seed: 11, t: 0.25 });
    beam(M, [X2 - 0.075, y - 0.02, S0 - 0.05], [X2 - 0.045, y + 0.5, S0 - 0.085], 0.22, 0.105, { kb: 1, seed: 12, t: 0.25, char: 0.12 });
    beam(M, [X2 - 0.03, y + 2.2, S1 + 0.1], [X2 - 0.13, y + 1.86, S1 - 1.02], 0.13, 0.12, { kb: 1.1, seed: 13, t: 0.19, char: 0.1, roll: 0.12 });
    beam(M, [X2 - 0.22, y + 2.52, 51.2], [X2 - 0.42, y + 0.62, 51.78], 0.11, 0.13, { ka: 1, kb: 0.8, seed: 14, t: 0.24, char: 0.2, roll: 0.3 });
    M.mat(WOOD2(0.18));
    M.box([X2 - 0.155, y, S0 + 0.1], [X2 + 5e-3, y + 0.022, S1], { bev: 6e-3, uvo: grainZ() });
  }
  return M;
}
function ruinMesh(capUV2, lod = 1) {
  const M = new Mesh3(), y = FH5, r = rng2(505), LS = [];
  capUV2(M, () => {
    const P2 = new Pile2(M, { x0: 17.35, x1: 18, z0: 51.35, z1: 53.5, y0: y, seed: 91, lod });
    const l = P2.lay;
    P2.lay = (o) => l.call(P2, { ...o, wet: 0, c: 0.7 });
    P2.fill({ h: 0.92, taper: 0.1, topMiss: 0.35 });
  });
  for (let i = 0; i < 40; i++) {
    const a = r(), x = 17.6 + a * 2.35 + (r() - 0.5) * 0.3, z = 50.4 + r() * 3;
    if (z > 51.95 && z < 52.95 && x > 19) continue;
    const d = Math.hypot((x - 18.5) / 1.1, (z - 52.2) / 1.4);
    LS.push([x, z, r() * 6.28, { load: cl6(0.5 - d * 0.3, 0.05, 0.5), roll: (r() - 0.5) * 0.42 * cl6(1.2 - d, 0.2, 1), hole: i % 9 === 3 ? 1 : false, k: i % 8, wet: 0, tie: i % 3 === 1, c: 0.56 + 0.22 * r() }]);
  }
  LS.sort((p, q) => Math.hypot(q[0] - 18.5, q[1] - 52.4) - Math.hypot(p[0] - 18.5, p[1] - 52.4));
  capUV2(M, () => loose3(M, LS, y, 512, lod, { sink: 1.4 }));
  spill3(M, 19.35, y, 52.2, 9);
  spill3(M, 18.9, y, 51, 14);
  const HX = (x, z) => 0.46 * Math.exp(-(Math.pow((x - 19.55) / 0.62, 2) + Math.pow((z - 51.1) / 0.72, 2))) + 0.22 * Math.exp(-(Math.pow((x - 19.9) / 0.5, 2) + Math.pow((z - 51.75) / 0.35, 2))) + 0.05 * fbm2(x * 5, z * 5, 1, 3);
  {
    const nx = 22, nz2 = 26, x0 = 18.5, x1 = 20.75, z0 = 49.9, z1 = 52.2;
    M.mat({ a: "rubble", b: "dirt", blend: 0.4, grime: 0.6, dust: 0.35, tint: [0.34, 0.29, 0.25] });
    const b = M.nv, hh = (x, z) => HX(x, z) * sm5(0, 0.25, x - x0) * sm5(0, 0.25, z - z0) * sm5(0, 0.25, x1 - x) * sm5(0, 0.25, z1 - z) - 0.012;
    for (let j = 0; j <= nz2; j++) for (let i = 0; i <= nx; i++) {
      const x = lerp4(x0, x1, i / nx), z = lerp4(z0, z1, j / nz2), e = 0.04, gx = (hh(x + e, z) - hh(x - e, z)) / (2 * e), gz = (hh(x, z + e) - hh(x, z - e)) / (2 * e);
      M.v(x, y + hh(x, z), z, -gx, 1, -gz, x * 1.6, z * 1.6, 1, { blend: cl6(fbm2(x * 3, z * 3, 2, 3) * 1.2 - 0.1) });
    }
    for (let j = 0; j < nz2; j++) for (let i = 0; i < nx; i++) {
      const a = b + j * (nx + 1) + i;
      M.quad(a, a + nx + 1, a + nx + 2, a + 1);
    }
  }
  for (let i = 0; i < 150; i++) {
    const a = r() * 6.283, q = Math.sqrt(r()), x = 19.55 + Math.cos(a) * q * 1 + (i % 5 ? 0 : 0.4 * r()), z = 51.15 + Math.sin(a) * q * 1.05;
    if (x > 20.95) continue;
    const hb = y + Math.max(0, HX(x, z));
    if (i % 3) {
      const br = r() < 0.35 ? 0.5 : 1, k = 0.75 + 0.45 * r();
      M.mat({ a: "brick", b: "plaster", blend: r() < 0.3 ? 0.45 * r() : 0.03, grime: 0.25 + 0.3 * r(), dust: 0.08, tint: [0.56 * k, 0.25 * k, 0.155 * k] });
      M.xf(TRS2(x, hb + 0.015 + 0.035 * r(), z, r() * 3.14, (r() - 0.5) * 0.9, (r() - 0.5) * 0.9), () => M.box([-0.118 * br, -0.027, -0.056], [0.118 * br, 0.027, 0.056], { bev: 6e-3, seg: 0.12 }));
    } else strew(M, x, hb, z, r, 0.06, { s: 0.5 + r() * 0.5 });
  }
  for (let i = 0; i < 70; i++) strew(M, 17.4 + r() * 3.3, y + 0.01, 50.3 + r() * 3.2, r, 0.05, { s: 0.5 + r() * 0.4 });
  beam(M, [17.75, y + 3.95, 50.55], [18.45, y + 1.02, 53.3], 0.17, 0.21, { ka: 1, kb: 0.5, seed: 31, t: 0.22, char: 0.35 });
  beam(M, [18.9, y + 3.98, 51.6], [18.25, y + 2.05, 52.1], 0.11, 0.15, { kb: 1.3, seed: 32, t: 0.24, char: 0.25 });
  beam(M, [17.2, y + 0.7, 53.1], [18.7, y + 1.75, 50.9], 0.045, 0.17, { ka: 0.7, kb: 0.9, seed: 33, t: 0.26, char: 0.3, roll: 0.4 });
  for (let i = 0; i < 9; i++) {
    const x = 18.2 + r() * 2, z = 50.7 + r() * 1.3, a = r() * 3.14, l = 0.4 + 0.5 * r(), hb = y + Math.max(0.06, HX(x, z)) + 0.05 + 0.12 * r(), c = Math.cos(a) * l, q = Math.sin(a) * l, t = (r() - 0.5) * 0.5;
    beam(M, [x - c, hb - t * l, z - q], [x + c, hb + t * l, z + q], 0.022, 0.13, { ka: 0.8, kb: i % 2 ? 0.7 : 0, seed: 60 + i, t: 0.28, char: 0.2 * r(), roll: 1.57 + (r() - 0.5) * 0.5 });
  }
  return M;
}
function smokeCards(uT, uF) {
  const g = new Group();
  [[16.95, 52, 4.2, 3.6, 0, 0.85], [18.75, 51.9, 3.4, 3.3, 0.37, 0.55]].forEach(([x, z, w, h, o, k], i) => {
    const m = new MeshBasicNodeMaterial({ transparent: true, depthWrite: false, fog: false, side: DoubleSide });
    m.forceSinglePass = true;
    m.name = "ruinsmoke" + i;
    m.mrtNode = noN();
    m.colorNode = Fn(() => {
      const u = uv$1().toVar(), n1 = texture(MACRO, vec2(u.x.mul(0.55).add(o).add(u.y.mul(0.16)), u.y.mul(0.42).sub(uT.mul(0.022 + 0.01 * i)))).g, n2 = texture(MACRO, vec2(u.x.mul(1.35).sub(o), u.y.mul(0.8).sub(uT.mul(0.045)))).r, n = n1.mul(0.62).add(n2.mul(0.38)).toVar(), side = smoothstep(0, 0.18, u.x).mul(smoothstep(1, 0.82, u.x)), a = smoothstep(0.4, 0.68, n.add(u.y.sub(0.5).mul(0.3))).mul(side).mul(smoothstep(0.02, 0.35, u.y)).mul(smoothstep(1, 0.93, u.y).mul(0.5).add(0.5)).mul(k).toVar();
      const lit = smoothstep(0.95, 0.12, u.y).pow(1.6).mul(smoothstep(0.75, 0.35, n)).mul(uF);
      return vec4(vec3(0.01, 9e-3, 0.01).add(vec3(0.3, 0.085, 0.022).mul(lit).mul(i ? 0.45 : 1)), a);
    })();
    const q = new Mesh(new PlaneGeometry(w, h), m);
    q.position.set(x, FH5 + h / 2 - 0.05, z);
    q.rotation.y = Math.PI / 2;
    q.renderOrder = 20 + i;
    q.castShadow = q.receiveShadow = false;
    g.add(q);
  });
  return g;
}

// src/props/ch3tin.js
var V22 = (x, y) => new Vector2(x, y);
function tinGeo() {
  const P2 = [V22(0, -0.1045), V22(0.0335, -0.1045), V22(0.0338, -0.1062), V22(0.0372, -0.1062), V22(0.0374, -0.103), V22(0.036, -0.1015)];
  for (let i = 0; i <= 26; i++) {
    const y = -0.099 + i / 26 * 0.086, k = y > -0.082 && y < -0.03 ? Math.abs(Math.sin((y + 0.082) / 0.052 * Math.PI * 5)) : 0;
    P2.push(V22(0.036 - 11e-4 * k, y));
  }
  P2.push(V22(0.036, -0.0105), V22(0.0376, -9e-3), V22(0.0376, -6e-3), V22(0.0362, -52e-4), V22(0.0346, -6e-3), V22(0.0346, -0.03), V22(0.0346, -0.098), V22(0, -0.099));
  return new LatheGeometry(P2, 40);
}
function lidGeo() {
  const s = new Shape(), n = 44;
  for (let i = 0; i <= n; i++) {
    const a = i / n * Math.PI * 2, r = 0.0338 + 7e-4 * Math.sin(i * 7.3) * Math.sin(i * 2.1);
    i ? s.lineTo(Math.cos(a) * r, Math.sin(a) * r) : s.moveTo(Math.cos(a) * r, Math.sin(a) * r);
  }
  const g = new ExtrudeGeometry(s, { depth: 5e-4, bevelEnabled: false, curveSegments: 1 });
  g.rotateX(-Math.PI / 2);
  g.translate(-0.0335, 0, 0);
  const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i) + 0.067;
    p.setY(i, p.getY(i) + x * x * 2.6);
  }
  g.rotateZ(1);
  g.translate(0.035, -5e-3, 0);
  g.computeVertexNormals();
  return g;
}
function tinMat(MACRO2, lid) {
  const m = new MeshStandardNodeMaterial({ side: DoubleSide });
  m.name = "tin3";
  const sd = varying(attribute("seed", "float"));
  const base = Fn(() => {
    const p = uv$1(), y = positionLocal.y, q = lid ? positionLocal.xz.mul(9).add(sd) : vec2(p.x.mul(1.5).add(sd.mul(0.37)), y.mul(6.5).add(sd.mul(0.61)));
    const a = texture(MACRO2, q.mul(0.55)).g, b = texture(MACRO2, q.mul(2.3)).g, c = texture(MACRO2, q.mul(7.7)).r, n = a.mul(0.5).add(b.mul(0.32)).add(c.mul(0.18));
    const edge2 = lid ? float(0.12) : smoothstep(-0.088, -0.106, y).max(smoothstep(-0.018, -6e-3, y)).mul(0.2).add(smoothstep(-0.03, -0.082, y).mul(0.05)), r = smoothstep(0.5, 0.62, n.add(edge2)).toVar();
    const drip = lid ? float(0) : smoothstep(0.6, 0.8, texture(MACRO2, vec2(p.x.mul(5.3).add(sd), 0.31)).g).mul(smoothstep(-0.095, -0.02, y)).mul(0.45);
    r.assign(r.max(drip));
    const up = smoothstep(0.4, 0.6, n.sub(0.03)).mul(0.35), tin = mix(vec3(0.4, 0.4, 0.385), vec3(0.22, 0.215, 0.2), up), rust = mix(vec3(0.105, 0.04, 0.016), vec3(0.185, 0.082, 0.036), smoothstep(0.35, 0.7, c));
    const col = mix(tin, rust, r).toVar(), met = r.oneMinus().mul(0.85).toVar(), rg = mix(float(0.36).add(c.mul(0.16)), float(0.88), r).toVar();
    if (!lid) {
      const u = fract(p.x.add(sd.mul(0.23))), tear = b.sub(0.5).mul(0.16).add(c.sub(0.5).mul(0.07)), on = smoothstep(0, 0.012, u.sub(0.06).add(tear)).mul(smoothstep(0, 0.012, fract(sd.mul(3.7)).mul(0.3).add(0.26).sub(u).add(tear))).mul(smoothstep(-0.09, -0.086, y.add(tear.mul(0.04)))).mul(smoothstep(-0.022, -0.026, y.add(tear.mul(0.05)))), band = smoothstep(0.0145, 0.0135, abs(y.add(0.056))), pap = mix(vec3(0.4, 0.33, 0.21), vec3(0.3, 0.075, 0.045), band).mul(b.mul(0.7).add(0.45));
      col.assign(mix(col, pap, on));
      met.assign(met.mul(on.oneMinus()));
      rg.assign(mix(rg, float(0.93), on));
    }
    return vec4(col, rg);
  });
  const N = base().toVar();
  m.colorNode = vec4(N.rgb, 1);
  m.roughnessNode = N.a;
  m.metalnessNode = smoothstep(0.8, 0.5, N.a).mul(0.8);
  return m;
}
var seeded = (g, v) => {
  const o = g.clone();
  o.setAttribute("seed", new BufferAttribute(new Float32Array(o.attributes.position.count).fill(v), 1));
  return o;
};

// src/props/ch3out.js
var PI7 = Math.PI;
function bags3(a, b) {
  const M = new Mesh3();
  BAGS.forEach((q, i) => {
    if (q.x0 < a || q.x0 >= b) return;
    const sd = 400 + i * 7, r = rng(sd), cx = (q.x0 + q.x1) / 2;
    if (q.slit) {
      stack3(M, q.x0 - 0.3, q.z0 - 0.02, q.slit - 0.02, q.z1 + 0.1, 0, q.h, sd, 1, { taper: 0, wet0: 0.6, topMiss: 0 });
      stack3(M, q.slit + 0.02, q.z0 - 0.04, q.x1 + 0.45, q.z1 + 0.1, 0, q.h, sd + 3, 1, { taper: 0.3, wet0: 0.6 });
      return;
    }
    const k = [1, 0, 3, 2, 4][i % 5], j = () => r.r(-0.1, 0.1), z0 = q.z0 - 0.02, z1 = q.z1 + 0.16;
    if (k === 0) stack3(M, cx - 1.02 + j(), z0, cx + 0.98 + j(), z1, 0, 1.28 + j(), sd, 1, { taper: 0.42, wet0: 0.5, topMiss: 0.45 });
    else if (k === 1) stack3(M, cx - 0.95 + j(), z0, cx + 0.95 + j(), z1, 0, 1.78 + j() * 0.6, sd, 1, { taper: 0.6, wet0: 0.5, leak: 2, topMiss: 0.2 });
    else if (k === 2) {
      stack3(M, cx - 1.05 + j(), z0, cx + 0.75 + j(), z1, 0, 1.02 + j(), sd, 1, { taper: 0.55, wet0: 0.7, topMiss: 0.6 });
      loose3(M, [[cx + 0.95, 65.1, 0.7], [cx + 0.55, 65.02, 2.5, { load: 0.05, k: 4 }], [cx + 1.12, 65.62, 0.2, { k: 3 }]], 0, sd + 50, 1);
    } else if (k === 3) {
      const s = r() < 0.5 ? -1 : 1;
      stack3(M, cx - 0.62 + s * 0.36, z0, cx + 0.62 + s * 0.36, z1, 0, 1.66 + j(), sd, 1, { taper: 0.34, wet0: 0.5 });
      stack3(M, cx - 0.55 - s * 0.66, z0 + 0.02, cx + 0.55 - s * 0.66, z1, 0, 0.84 + j(), sd + 3, 1, { taper: 0.2, wet0: 0.7, topMiss: 0.5 });
    } else {
      stack3(M, cx - 0.85 + j(), z0, cx + 0.85 + j(), z1, 0, 1.5 + j(), sd, 1, { taper: 0.46, wet0: 0.5 });
      stack3(M, cx + 0.86, z0 + 0.03, cx + 1.38, z1, 0, 0.52, sd + 3, 1, { taper: 0.06, wet0: 0.8 });
    }
    if (k !== 2 && r() < 0.55) loose3(M, [[cx + (r() < 0.5 ? -1 : 1) * (1.05 + 0.2 * r()), 65.04, r() * 3.1]], 0, sd + 60, 1, { wet: r() < 0.5 ? 0.7 : null });
    if (r() < 0.4) sandCone(M, cx + 0.3 - 0.6 * r(), 0, 65.12, sd, 1.15);
  });
  return M;
}
function brit3() {
  const M = new Mesh3(), [bx, by, bz] = BRIT;
  stack3(M, 69.9, 66.62, 71, 67.55, by, 1.02, 301, 1, { taper: 0.14 });
  stack3(M, 69.95, 67.5, 70.62, 69.7, by, 0.82, 302, 1, { taper: 0.12 });
  loose3(M, [[71.5, 67, 0.5], [70.95, 68, 1.9]], by, 303, 1);
  lantern(M, 70.02, 2.815, 67.7, { yaw: 0.5 });
  M.mat({ a: "timber", grime: 0.45, tint: [0.25, 0.2, 0.15] });
  M.box([69.86, 2.76, 67.55], [70.18, 2.8, 67.85], { bev: 6e-3 });
  M.box([69.98, by, 67.66], [70.06, 2.76, 67.74], { bev: 6e-3 });
  return M;
}
var GP = { a: "paint", b: "rust", blend: 0.3, grime: 0.5, dust: 0.15, tint: [0.4, 0.41, 0.3] };
var GD = { a: "paint", b: "rust", blend: 0.4, grime: 0.6, tint: [0.22, 0.23, 0.18] };
var GW = { a: "timber", grime: 0.55, tint: [0.44, 0.37, 0.27] };
var GI = { a: "rust", grime: 0.45, tint: [0.4, 0.36, 0.32] };
var GB = { a: "paint", grime: 0.2, tint: [0.62, 0.46, 0.2] };
var plate = (M, P2, x, t = 0.01, ry = 0, pz = 0) => {
  const n = P2.length, c = [P2.reduce((s, p) => s + p[0], 0) / n, P2.reduce((s, p) => s + p[1], 0) / n], q = (s, i) => {
    const [z, y] = P2[i];
    return [x + s * t / 2, y, z];
  };
  M.xf(ry ? TRS2(0, 0, pz, ry) : TRS2(0, 0, 0), () => {
    for (const s of [1, -1]) {
      const b = M.nv;
      for (let i = 0; i < n; i++) {
        const p = q(s, i);
        if (ry) p[2] -= pz;
        const dz = p[2] - c[0] + (ry ? pz : 0), dy = p[1] - c[1];
        M.v(...p, s, dy * 0.25, dz * 0.25, p[2], p[1]);
      }
      for (let i = 1; i < n - 1; i++) {
        M.tri(b, b + i, b + i + 1);
      }
    }
    for (let i = 0; i < n; i++) {
      const j = (i + 1) % n, a = q(1, i), b = q(1, j), d = q(-1, j), e = q(-1, i);
      if (ry) for (const p of [a, b, d, e]) p[2] -= pz;
      const nz2 = b[1] - a[1], ny = a[2] - b[2], sg = ((a[2] + b[2]) / 2 + (ry ? pz : 0) - c[0]) * nz2 + ((a[1] + b[1]) / 2 - c[1]) * ny > 0 ? 1 : -1, o = [a, b, d, e].map((p) => M.v(...p, 0, ny * sg, nz2 * sg, p[2], p[0]));
      M.quad(...o);
    }
  });
};
var stud = (M, x, y, z, r = 0.013) => {
  M.xf([0, -1, 0, 0, 1, 0, 0, 0, 0, 0, 1, 0, x, y, z, 1], () => M.lathe([[r, 0], [r * 0.86, r * 0.42], [r * 0.45, r * 0.72], [0, r * 0.8]], 7));
};
var onX = (M, x, y, z, f) => M.xf([0, -1, 0, 0, 1, 0, 0, 0, 0, 0, 1, 0, x, y, z, 1], f);
var onZ = (M, x, y, z, f) => M.xf([1, 0, 0, 0, 0, 0, 1, 0, 0, -1, 0, 0, x, y, z, 1], f);
function gun3Base() {
  const M = new Mesh3();
  for (const s of [-1, 1]) onZ(M, 0.02, 0.42, s * 0.6, () => {
    M.mat(GW);
    M.lathe([[0.335, -0.03], [0.395, -0.034], [0.395, 0.034], [0.335, 0.03], [0.335, -0.03]], 40);
    for (let i = 0; i < 12; i++) {
      const a = (i + 0.5) / 12 * PI7 * 2, c = Math.cos(a), d = Math.sin(a);
      M.tube([[c * 0.07, 0, d * 0.07], [c * 0.2, 0, d * 0.2], [c * 0.345, 0, d * 0.345]], (k) => 0.0195 - 4e-3 * k, 6, { cap: false });
    }
    M.mat(GI);
    M.lathe([[0.395, -0.032], [0.42, -0.032], [0.424, 0], [0.42, 0.032], [0.395, 0.032]], 40);
    M.mat(GP);
    M.lathe([[0, -0.085], [0.052, -0.085], [0.066, -0.05], [0.088, -0.045], [0.088, 0.045], [0.066, 0.05], [0.052, 0.1], [0.036, 0.115], [0, 0.118]], 16);
    for (let i = 0; i < 6; i++) {
      const a = i / 6 * PI7 * 2;
      M.lathe([[9e-3, 0.045], [9e-3, 0.056], [0, 0.058]], 6, { x: Math.cos(a) * 0.076, z: Math.sin(a) * 0.076 });
    }
  });
  M.mat(GD);
  M.tube([[0.02, 0.42, -0.6], [0.02, 0.42, 0.6]], 0.032, 10);
  M.box([-0.13, 0.35, -0.19], [0.17, 0.5, 0.19], { bev: 0.018 });
  M.box([-0.1, 0.5, -0.15], [0.13, 0.56, 0.15], { bev: 0.014 });
  onZ(M, 0, 0.42, 0, () => M.lathe([[0.052, -0.4], [0.052, -0.24], [0.044, -0.24]], 12));
  onZ(M, 0, 0.42, 0, () => M.lathe([[0.044, 0.24], [0.052, 0.24], [0.052, 0.4]], 12));
  M.lathe([[0.115, 0.54], [0.105, 0.6], [0.075, 0.62], [0.075, 0.64]], 16, { x: -0.04 });
  for (const s of [-1, 1]) {
    const a = [-0.08, 0.4, s * 0.17], b = [-2.05, 0.07, s * 0.92], d = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], l = Math.hypot(...d), yaw = Math.atan2(-d[2], d[0]), el = Math.asin(d[1] / l);
    M.mat(GP);
    M.xf(TRS2(a[0], a[1], a[2], yaw, 0, el), () => {
      M.box([0, -0.05, -0.038], [l * 0.55, 0.05, 0.038], { bev: 0.01 });
      M.box([l * 0.53, -0.038, -0.03], [l, 0.038, 0.03], { bev: 8e-3 });
      for (const u of [0.1, 0.52, 0.56, 0.94]) M.box([l * u, -0.056, -0.044], [l * u + 0.03, 0.056, 0.044], { bev: 5e-3 });
      M.mat(GI);
      M.tube([[l * 0.8, 0.04, 0], [l * 0.8, 0.12, 0], [l * 0.88, 0.12, 0], [l * 0.88, 0.04, 0]], 0.01, 6);
      M.mat(GD);
    });
    M.mat(GI);
    M.xf(TRS2(b[0], 0, b[2], yaw, 0, 0), () => {
      M.box([-0.02, -0.16, -0.17], [0, 0.17, 0.17], { bev: 5e-3 });
      M.box([-0.1, -0.03, -0.1], [0.02, 0.02, 0.1], { bev: 5e-3 });
      for (const k of [-0.12, 0.12]) M.box([-0.09, -0.1, k - 8e-3], [-0.01, 0.14, k + 8e-3]);
    });
  }
  M.mat(GW);
  M.tube([[-0.45, 0.42, 0.33], [-1.35, 0.27, 0.68]], 0.016, 7);
  M.mat(GI);
  M.xf(TRS2(-1.42, 0.26, 0.71, 0.38, 0, 0.16), () => M.box([-0.2, -6e-3, -0.09], [0.05, 6e-3, 0.09], { bev: 3e-3 }));
  return M;
}
function gun3Tip() {
  const M = new Mesh3();
  M.mat(GD);
  const L0 = (C2, k = 18, y = 0.06, z = 0) => onX(M, 0, y, z, () => M.lathe(C2.map(([x, r]) => [r, x]), k));
  L0([[-0.34, 0], [-0.34, 0.052], [-0.1, 0.056], [-0.06, 0.05], [0.42, 0.046], [0.44, 0.04], [1.36, 0.03], [1.37, 0.036], [1.41, 0.036], [1.42, 0.031], [1.47, 0.034], [1.5, 0.034], [1.5, 0.019], [1.44, 0.018]], 20);
  M.mat(GP);
  L0([[-0.4, 0], [-0.4, 0.034], [-0.36, 0.038], [0.6, 0.038], [0.66, 0.03], [0.68, 0]], 14, -0.045);
  M.box([-0.3, -0.035, -0.055], [0.56, 0.028, 0.055], { bev: 0.01 });
  for (const x of [-0.2, 0.1, 0.4]) M.box([x, -0.07, -0.062], [x + 0.035, 0.118, 0.062], { bev: 8e-3 });
  M.mat(GI);
  M.box([-0.5, -0.03, -0.075], [-0.3, 0.15, 0.075], { bev: 0.014 });
  M.box([-0.47, 0.15, -0.03], [-0.35, 0.185, 0.03], { bev: 6e-3 });
  M.tube([[-0.42, 0.1, 0.075], [-0.42, 0.1, 0.13], [-0.46, 0.03, 0.15]], 0.011, 7);
  onX(M, -0.505, 0.06, 0, () => M.lathe([[0.04, -4e-3], [0.04, 0], [0.022, 0], [0, 2e-3]], 14));
  M.mat(GD);
  for (let i = 0; i < 10; i++) {
    const a0 = -2.35 + i * 0.12, a1 = a0 + 0.12;
    const p = (a) => [Math.cos(a) * 0.3 + 0.06, Math.sin(a) * 0.3 + 0.02];
    const A = p(a0), B = p(a1);
    M.tube([[A[0], A[1], -0.085], [B[0], B[1], -0.085]], 0.016, 5);
  }
  M.tube([[-0.13, -0.2, -0.085], [-0.05, -0.04, -0.07]], 0.014, 6);
  for (const [x, y, z, r] of [[-0.2, -0.06, -0.26, 0.085], [-0.26, -0.03, 0.26, 0.075]]) {
    onZ(M, x, y, z, () => {
      M.mat(GI);
      M.lathe([[r - 0.01, -8e-3], [r, -8e-3], [r, 8e-3], [r - 0.01, 8e-3], [r - 0.01, -8e-3]], 20);
      for (let i = 0; i < 3; i++) {
        const a = i / 3 * PI7 * 2 + 0.4;
        M.tube([[0, 0, 0], [Math.cos(a) * r, 0, Math.sin(a) * r]], 6e-3, 5, { cap: false });
      }
      M.lathe([[0, -0.016], [0.016, -0.016], [0.016, 0.016], [0, 0.016]], 10);
    });
    M.mat(GD);
    M.tube([[x, y, z], [x, y, z * 0.35]], 0.01, 6);
  }
  M.mat(GD);
  M.tube([[-0.16, 0.175, -0.225], [0.12, 0.175, -0.225]], 0.021, 10);
  M.tube([[0.12, 0.175, -0.225], [0.17, 0.175, -0.225]], 0.027, 10);
  M.tube([[-0.16, 0.175, -0.225], [-0.215, 0.175, -0.225]], 0.026, 10);
  M.tube([[-0.02, 0.175, -0.225], [-0.02, 0.06, -0.1]], 0.012, 6);
  M.tube([[-0.28, 0.02, 0.11], [-0.55, 0.06, 0.17], [-0.66, 0.02, 0.17]], 0.014, 7);
  M.mat({ a: "burlap", grime: 0.6, tint: [0.26, 0.22, 0.17] });
  M.xf(TRS2(-0.68, 0.02, 0.17), () => M.box([-0.03, -0.09, -0.05], [0.02, 0.09, 0.05], { bev: 0.018 }));
  return M;
}
function gun3Post() {
  const M = new Mesh3();
  M.mat(GI);
  M.lathe([[0.05, 0], [0.05, 1]], 14);
  M.mat(GD);
  for (const s of [-1, 1]) M.box([-0.018, 0, s * 0.085 - 0.012], [0.018, 1, s * 0.085 + 0.012], { bev: 0 });
  return M;
}
function gun3Shield() {
  const M = new Mesh3(), X2 = 0.24;
  M.mat(GP);
  plate(M, [[0.115, -0.3], [0.62, -0.3], [0.62, 0.36], [0.47, 0.575], [0.115, 0.6]], X2);
  plate(M, [[-0.62, -0.3], [-0.115, -0.3], [-0.115, 0.2], [-0.62, 0.2]], X2);
  plate(M, [[-0.62, 0.2], [-0.41, 0.2], [-0.41, 0.315], [-0.62, 0.315]], X2);
  plate(M, [[-0.26, 0.2], [-0.115, 0.2], [-0.115, 0.315], [-0.26, 0.315]], X2);
  plate(M, [[-0.62, 0.315], [-0.115, 0.315], [-0.115, 0.6], [-0.47, 0.575], [-0.62, 0.36]], X2);
  plate(M, [[-0.115, 0.205], [0.115, 0.205], [0.115, 0.6], [-0.115, 0.6]], X2);
  plate(M, [[-0.115, -0.3], [0.115, -0.3], [0.115, -0.125], [-0.115, -0.125]], X2);
  for (const s of [-1, 1]) plate(M, s > 0 ? [[0.6, -0.24], [0.9, -0.2], [0.9, 0.26], [0.6, 0.33]] : [[-0.6, 0.33], [-0.9, 0.26], [-0.9, -0.2], [-0.6, -0.24]], X2 + 6e-3, 9e-3, -s * 0.34, s * 0.6);
  plate(M, [[-0.6, -0.545], [0.6, -0.545], [0.6, -0.315], [-0.6, -0.315]], X2 + 0.012, 9e-3);
  M.mat(GD);
  M.box([X2 - 0.012, -0.14, -0.14], [X2 + 0.016, -0.112, 0.14], { bev: 4e-3 });
  M.box([X2 - 0.012, 0.192, -0.14], [X2 + 0.016, 0.22, 0.14], { bev: 4e-3 });
  for (const s of [-1, 1]) M.box([X2 - 0.012, -0.14, s * 0.126 - 0.014], [X2 + 0.016, 0.22, s * 0.126 + 0.014], { bev: 4e-3 });
  for (const [y0, y1] of [[-0.312, -0.284], [0.565, 0.592]]) M.box([X2 - 0.02, y0, -0.46], [X2 + 0.01, y1, 0.46], { bev: 4e-3 });
  for (const s of [-1, 1]) M.box([X2 - 0.03, -0.3, s * 0.612 - 0.012], [X2 + 0.012, 0.36, s * 0.612 + 0.012], { bev: 4e-3 });
  for (const y of [-0.18, 0.42]) M.box([X2 - 0.035, y - 0.012, -0.6], [X2 - 6e-3, y + 0.012, 0.6], { bev: 4e-3 });
  M.mat(GI);
  for (const z of [-0.45, -0.15, 0.15, 0.45]) M.tube([[X2 + 0.014, -0.31, z - 0.055], [X2 + 0.014, -0.31, z + 0.055]], 0.015, 8);
  M.box([X2 + 6e-3, 0.325, -0.425], [X2 + 0.018, 0.345, -0.245], { bev: 3e-3 });
  M.xf(TRS2(X2 + 0.03, 0.335, -0.335, 0, 0, 0.9), () => M.box([-4e-3, -0, -0.085], [4e-3, 0.125, 0.085], { bev: 2e-3 }));
  M.mat(GP);
  const x = X2 + 6e-3;
  for (let i = 0; i <= 9; i++) {
    const z = -0.56 + i * 1.12 / 9;
    if (Math.abs(z) > 0.16) stud(M, x, -0.255, z);
    stud(M, x + 6e-3, -0.36, z * 0.98);
    stud(M, x + 6e-3, -0.51, z * 0.98);
    if (Math.abs(z) < 0.45) stud(M, x, 0.535, z);
  }
  for (const s of [-1, 1]) for (let i = 0; i < 5; i++) {
    stud(M, x, -0.16 + i * 0.115, s * 0.575);
    stud(M, x, -0.1 + i * 0.13, s * 0.175);
  }
  for (const s of [-1, 1]) for (const y of [-0.12, 0.02, 0.16]) stud(M, X2 - 0.075, y, s * 0.845);
  return M;
}
function gun3Kit(gx, gz) {
  const M = new Mesh3(), r = rng(94);
  const shell = (x, y, z, yaw, tilt, spent = false) => M.xf(TRS2(x, y, z, yaw, 0, tilt), () => {
    M.mat(GB);
    M.lathe([[0, 0], [0.034, 0], [0.034, 8e-3], [0.03, 0.01], [0.029, 0.17], [0.024, 0.2], [0.024, 0.215]], 10);
    if (!spent) {
      M.mat(GI);
      M.lathe([[0.0235, 0.215], [0.0235, 0.25], [0.017, 0.31], [6e-3, 0.35], [0, 0.352]], 10);
    } else {
      M.mat({ a: "char", tint: [0.1, 0.1, 0.1] });
      M.lathe([[0.023, 0.214], [0, 0.2]], 10);
    }
  });
  const bx = (x, y, z, yaw, open2) => M.xf(TRS2(x, y, z, yaw), () => {
    const W = 0.66, H2 = 0.26, D7 = 0.36;
    M.mat({ a: "plank", grime: 0.5, tint: [0.42, 0.4, 0.28] });
    if (!open2) M.box([-W / 2, 0, -D7 / 2], [W / 2, H2, D7 / 2], { bev: 8e-3 });
    else {
      M.box([-W / 2, 0, -D7 / 2], [W / 2, 0.03, D7 / 2]);
      for (const s of [-1, 1]) {
        M.box([-W / 2, 0.03, s * D7 / 2 - 0.012], [W / 2, H2, s * D7 / 2 + 0.012]);
        M.box([s * W / 2 - 0.012, 0.03, -D7 / 2], [s * W / 2 + 0.012, H2, D7 / 2]);
      }
      M.xf(TRS2(0, H2, -D7 / 2, 0, -1.9, 0), () => M.box([-W / 2, 0, 0], [W / 2, 0.022, D7], { bev: 4e-3 }));
      for (let i = 0; i < 7; i++) for (let j = 0; j < 3; j++) if (r() < 0.8) shell(-W / 2 + 0.08 + i * 0.083, 0.04, -D7 / 2 + 0.08 + j * 0.1, 0, 0);
    }
    M.mat(GI);
    for (const s of [-0.8, 0.8]) M.box([s * W / 2 - 0.02, -4e-3, -D7 / 2 - 6e-3], [s * W / 2 + 0.02, H2 + (open2 ? -0.03 : 6e-3), D7 / 2 + 6e-3], { bev: 0 });
    M.mat({ a: "rope", tint: [0.45, 0.4, 0.32] });
    for (const s of [-1, 1]) M.tube([[s * (W / 2 + 0.012), H2 * 0.62, -0.07], [s * (W / 2 + 0.05), H2 * 0.45, 0], [s * (W / 2 + 0.012), H2 * 0.62, 0.07]], 0.01, 5);
  });
  bx(gx + 0.1, 0, gz + 1.55, 0.15, true);
  bx(gx - 0.75, 0, gz + 1.75, -0.2, false);
  bx(gx - 0.7, 0.262, gz + 1.72, 0.05, false);
  bx(gx - 1.75, 0, gz - 1.65, 0.9, false);
  for (let i = 0; i < 11; i++) shell(gx - 0.9 - r() * 1.1, 0.034, gz - 1.3 - r() * 0.8, r() * 6, PI7 / 2, true);
  for (let i = 0; i < 34; i++) strew(M, gx - 2.6 + r() * 4.8, 4e-3, gz - 2.4 + r() * 4.8, r, 0.02, { s: 0.35 + r() * 0.6 });
  M.mat({ a: "char", grime: 0.5, tint: [0.3, 0.26, 0.22] });
  for (const [x, y, z, l, ya, ti] of [[-3.7, 0.55, -1.9, 3.8, 0.5, 0.3], [-3.3, 0.25, 1.5, 3.2, -0.35, 0.14], [-4.4, 0.9, 0.3, 4.2, 1.35, 0.42]]) M.xf(TRS2(gx + x, y, gz + z, ya, 0, ti), () => M.box([-l / 2, -0.1, -0.09], [l / 2, 0.1, 0.09], { bev: 0.02, seg: 0.4 }));
  return M;
}

// src/props/ch3shine.js
var V3 = Vector3;
var PI8 = Math.PI;
var FH6 = FH;
var D4 = DESK;
var DY = FH6 + D4.h;
function shineMat(name, o, { LAMP: LAMP5, uG, uWn }) {
  const m = new MeshStandardNodeMaterial({ color: new Color(...o.c), roughness: o.r, metalness: o.m || 0, side: o.side || FrontSide });
  m.name = name;
  const LP2 = Array.isArray(LAMP5) ? vec3(...LAMP5) : LAMP5, F0 = vec3(...o.f), sh = o.sh || 120;
  if (o.map) m.map = o.map;
  m.emissiveNode = Fn(() => {
    const P2 = positionWorld, E = normalize(cameraPosition.sub(P2)).toVar(), n0 = normalWorld, wb = texture(MACRO, P2.xz.mul(3.1).add(P2.yy.mul(2.3))).rgb.sub(0.5).mul(o.wob ?? 0.05), N = normalize(n0.add(wb)).toVar(), R2 = reflect(E.negate(), N).toVar(), nv = dot(N, E).clamp(0, 1), fr = F0.add(F0.oneMinus().mul(nv.oneMinus().pow(5)).mul(o.fz ?? 0.8)).toVar();
    const tf = LP2.add(vec3(0, 0.235, 0)).sub(P2).toVar(), df = tf.length().max(0.03).toVar(), cf = dot(R2, tf.div(df)), ts = LP2.add(vec3(0, 0.385, 0)).sub(P2).toVar(), cs = dot(R2, ts.normalize());
    const flame = exp(cf.sub(1).mul(sh * 2.2)).mul(vec3(1, 0.7, 0.36)).mul(2.6), shade = exp(cs.sub(1).mul(Math.min(26, sh * 0.25))).mul(vec3(0.1, 0.42, 0.14)).mul(0.42).mul(smoothstep(0.02, 0.2, ts.length())), warm = exp(cf.sub(1).mul(5)).mul(vec3(1, 0.6, 0.28)).mul(0.055);
    const t = P2.y.sub(DY).max(2e-3).div(R2.y.negate().max(0.02)).toVar(), h = P2.xz.add(R2.xz.mul(t)).toVar(), dq = h.sub(LP2.xz).length(), inD = step(D4.x0, h.x).mul(step(h.x, D4.x1)).mul(step(D4.z0, h.y)).mul(step(h.y, D4.z1)), desk = vec3(1, 0.56, 0.27).mul(exp(dq.mul(dq).mul(-7)).mul(0.34).add(0.012)).mul(inD).mul(smoothstep(0, 0.12, R2.y.negate()));
    const tw = float(53.8).sub(P2.z).div(R2.z.max(0.02)).toVar(), wx = P2.x.add(R2.x.mul(tw)), wy = P2.y.add(R2.y.mul(tw)), win = smoothstep(20.86, 20.96, wx).mul(smoothstep(23.14, 23.04, wx)).mul(smoothstep(FH6 + 0.95, FH6 + 1.05, wy)).mul(smoothstep(FH6 + 2.64, FH6 + 2.54, wy)).mul(step(0.02, R2.z)).mul(step(0.02, abs(wx.sub(22)))), sky = vec3(0.42, 0.62, 1).mul(win);
    const lit = uG.mul(float(1).div(df.mul(df).mul(1.4).add(0.55)));
    return flame.add(shade).add(warm).add(desk).mul(lit).add(sky.mul(uWn.mul(0.6).add(uG.mul(0.035)))).add(vec3(0.55, 0.72, 1).mul(R2.y.max(0)).mul(uWn).mul(0.03)).mul(fr).mul(o.k ?? 1);
  })();
  return m;
}
var KINDS = { lbrass: { c: [0.026, 0.0145, 4e-3], f: [0.8, 0.5, 0.17], r: 0.36, m: 0.15, sh: 85, wob: 0.07, k: 0.85 }, brass: { c: [0.33, 0.215, 0.075], f: [0.86, 0.6, 0.26], r: 0.34, m: 0.55, sh: 70, wob: 0.07 }, black: { c: [65e-4, 66e-4, 75e-4], f: [0.055, 0.055, 0.06], r: 0.26, m: 0, sh: 190, wob: 0.03, fz: 0.9 }, nick: { c: [0.24, 0.235, 0.22], f: [0.66, 0.64, 0.58], r: 0.3, m: 0.6, sh: 90, wob: 0.06 }, wood: { c: [0.055, 0.026, 0.014], f: [0.045, 0.04, 0.036], r: 0.4, m: 0, sh: 60, wob: 0.05 } };
var M4 = (x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, s = 1) => new Matrix4().compose(new V3(x, y, z), new Quaternion().setFromEuler(new Euler(rx, ry, rz, "YXZ")), new V3(s, s, s));
var at = (g, ...a) => g.applyMatrix4(M4(...a));
var LG = (P2, n = 48) => {
  const g = new LatheGeometry(P2.map((p) => new Vector2(Math.max(1e-5, p[0]), p[1])), n);
  g.computeVertexNormals();
  {
    const N = g.attributes.normal, c = P2.length;
    for (let k = 0; k < c; k++) {
      const a = k, b = n * c + k, v = [0, 1, 2].map((i) => N.getComponent(a, i) + N.getComponent(b, i)), l = Math.hypot(...v) || 1;
      for (const q of [a, b]) N.setXYZ(q, v[0] / l, v[1] / l, v[2] / l);
    }
  }
  return g;
};
var crisp = (P2, d = 6e-4) => {
  const o = [];
  for (let i = 0; i < P2.length; i++) {
    const p = P2[i], a = P2[i - 1], b = P2[i + 1];
    if (a && b) {
      const u = [p[0] - a[0], p[1] - a[1]], v = [b[0] - p[0], b[1] - p[1]], lu = Math.hypot(...u) || 1, lv = Math.hypot(...v) || 1;
      if ((u[0] * v[0] + u[1] * v[1]) / (lu * lv) < 0.86) {
        const e = Math.min(d, lu * 0.3, lv * 0.3);
        o.push([p[0] - u[0] / lu * e, p[1] - u[1] / lu * e], [p[0] + v[0] / lv * e, p[1] + v[1] / lv * e]);
        continue;
      }
    }
    o.push(p);
  }
  return o;
};
var lathe2 = (P2, n) => LG(crisp(P2), n);
var strip = (g) => {
  const q = g.index ? g : g;
  for (const k of Object.keys(q.attributes)) if (!["position", "normal", "uv"].includes(k)) q.deleteAttribute(k);
  if (!q.index) {
    const n = q.attributes.position.count, I = new Uint32Array(n);
    for (let i = 0; i < n; i++) I[i] = i;
    q.setIndex(new BufferAttribute(I, 1));
  } else if (!(q.index.array instanceof Uint32Array)) q.setIndex(new BufferAttribute(Uint32Array.from(q.index.array), 1));
  return q;
};
var join = (L0) => mergeGeometries(L0.map(strip), false);
var tube = (P2, r, n = 8, seg2) => new TubeGeometry(new CatmullRomCurve3(P2.map((p) => new V3(...p)), false, "centripetal"), seg2 || Math.max(6, P2.length * 7), r, n, false);
var cyl = (r, h, n = 24) => new CylinderGeometry(r, r, h, n);
function rbox2(w, h, d, r = 4e-3, s = 3) {
  const g = new BoxGeometry(w, h, d, s * 2 + 1, s * 2 + 1, s * 2 + 1), P2 = g.attributes.position, N = g.attributes.normal, a = [w / 2 - r, h / 2 - r, d / 2 - r], v = new V3(), c = new V3();
  for (let i = 0; i < P2.count; i++) {
    v.fromBufferAttribute(P2, i);
    for (let k = 0; k < 3; k++) {
      const m = [w, h, d][k] / 2, q = v.getComponent(k) / m;
      const idx = Math.round((q * 0.5 + 0.5) * (s * 2 + 1));
      const val = idx <= s ? -a[k] - r * Math.cos(idx / s * PI8 / 2) : a[k] + r * Math.sin((idx - s - 1) / s * PI8 / 2);
      v.setComponent(k, val);
    }
    c.set(Math.max(-a[0], Math.min(a[0], v.x)), Math.max(-a[1], Math.min(a[1], v.y)), Math.max(-a[2], Math.min(a[2], v.z)));
    v.sub(c);
    const l = v.length();
    if (l > 1e-9) v.multiplyScalar(1 / l);
    N.setXYZ(i, v.x, v.y, v.z);
    P2.setXYZ(i, c.x + v.x * r, c.y + v.y * r, c.z + v.z * r);
  }
  return g;
}
function loft(rows, m = 72) {
  const P2 = [], U = [], I = [];
  rows.forEach(([y, a, b, e = 5], i) => {
    for (let j = 0; j <= m; j++) {
      const t = j / m * PI8 * 2, c = Math.cos(t), s = Math.sin(t), q = 2 / e;
      P2.push(Math.sign(c) * Math.pow(Math.abs(c), q) * a, y, Math.sign(s) * Math.pow(Math.abs(s), q) * b);
      U.push(j / m, i / (rows.length - 1));
    }
  });
  const w = m + 1;
  for (let i = 0; i < rows.length - 1; i++) for (let j = 0; j < m; j++) {
    const a = i * w + j;
    I.push(a, a + w, a + w + 1, a, a + w + 1, a + 1);
  }
  const g = new BufferGeometry();
  g.setAttribute("position", new Float32BufferAttribute(P2, 3));
  g.setAttribute("uv", new Float32BufferAttribute(U, 2));
  g.setIndex(I);
  g.computeVertexNormals();
  const N = g.attributes.normal;
  for (let i = 0; i < rows.length; i++) {
    const a = i * w, b = a + m, v = [0, 1, 2].map((k) => N.getComponent(a, k) + N.getComponent(b, k)), l = Math.hypot(...v) || 1;
    for (const q of [a, b]) N.setXYZ(q, v[0] / l, v[1] / l, v[2] / l);
  }
  return g;
}
var lp = (a, b, k) => a + (b - a) * k;
function phoneParts() {
  const R2 = [];
  for (const [y, a, b] of [[0, 0.104, 0.112], [3e-3, 0.107, 0.115], [0.011, 0.107, 0.115], [0.0135, 0.1045, 0.1125], [0.015, 0.0985, 0.1065]]) R2.push([y, a, b, 8]);
  for (let i = 0; i <= 14; i++) {
    const t = i / 14, k = 1 - Math.pow(1 - t, 1.9);
    R2.push([0.0165 + t * 0.124, lp(0.0965, 0.0535, k), lp(0.1045, 0.06, k), lp(7, 5, t)]);
  }
  for (let i = 1; i <= 6; i++) {
    const a = i / 6 * PI8 / 2;
    R2.push([0.1405 + 0.011 * Math.sin(a), 0.0535 - 0.011 * (1 - Math.cos(a)), 0.06 - 0.011 * (1 - Math.cos(a)), 5]);
  }
  for (const k of [0.7, 0.35, 0.01]) R2.push([0.1515 + 2e-3 * (1 - k), 0.0425 * k, 0.049 * k, 4]);
  const body = [loft(R2)];
  body.push(at(rbox2(0.15, 0.012, 0.03, 5e-3), 0, 0.16, 0), at(rbox2(0.05, 0.014, 0.04, 5e-3), 0, 0.153, 0));
  const nick = [], brass = [];
  for (const s of [-1, 1]) for (const q of [-1, 1]) nick.push(tube([[s * 0.06, 0.163, q * 0.01], [s * 0.06, 0.176, q * 0.015], [s * 0.06, 0.19, q * 0.0185], [s * 0.06, 0.206, q * 0.0225], [s * 0.0605, 0.222, q * 0.028]], 42e-4, 10, 18), at(new SphereGeometry(52e-4, 12, 8), s * 0.0605, 0.2225, q * 0.0282));
  for (const s of [-1, 1]) nick.push(at(cyl(85e-4, 0.016, 20), s * 0.06, 0.17, 0), at(cyl(6e-3, 0.012, 16), s * 0.022, 0.169, 0));
  brass.push(at(lathe2([[0, 0], [0.017, 0], [0.0172, 3e-3], [0.013, 6e-3], [85e-4, 7e-3], [85e-4, 0.044], [0, 0.044]], 30), -0.074, 0.07, 0, 0, 0, PI8 / 2));
  {
    const pl = at(rbox2(0.046, 16e-4, 0.018, 7e-4, 2), 0, 0.1135, -0.0702, -PI8 / 2 + 0.31, 0, 0);
    brass.push(pl);
  }
  for (const x of [-0.091, 0.091]) for (const z of [-0.098, 0.098]) nick.push(at(new SphereGeometry(42e-4, 12, 6, 0, PI8 * 2, 0, PI8 / 2), x, 0.0125, z));
  return { black: join(body), nick: join(nick), brass: join(brass) };
}
function crankParts() {
  const nick = [at(cyl(62e-4, 0.012, 20), -0.01, 0, 0, 0, 0, PI8 / 2), at(rbox2(52e-4, 0.074, 0.0125, 2e-3), -0.0165, 0.027, 0), at(cyl(85e-4, 5e-3, 20), -0.0195, 0, 0, 0, 0, PI8 / 2), at(cyl(34e-4, 0.012, 12), -0.024, 0.056, 0, 0, 0, PI8 / 2)], wood2 = [at(lathe2([[0, 0], [72e-4, 0], [86e-4, 4e-3], [78e-4, 9e-3], [98e-4, 0.018], [0.0102, 0.026], [86e-4, 0.034], [45e-4, 0.038], [0, 0.0386]], 28), -0.0225, 0.056, 0, 0, 0, PI8 / 2)];
  return { nick: join(nick), wood: join(wood2) };
}
function bellsGeo() {
  const L0 = [];
  for (const s of [-1, 1]) L0.push(at(lathe2([[0.0262, 0], [0.0276, 6e-4], [0.0272, 3e-3], [0.0262, 75e-4], [0.0225, 0.0135], [0.015, 0.0178], [7e-3, 0.019], [68e-4, 0.0196], [5e-3, 0.02], [5e-3, 0.023], [36e-4, 0.024], [0, 0.0241]], 44), s * 0.0345, 0.048, -0.0915, -PI8 / 2 + 0.1, 0, 0));
  return join(L0);
}
var hammerGeo = () => join([at(cyl(13e-4, 0.04, 8), 0, -0.012, 0), at(new SphereGeometry(48e-4, 14, 10), 0, 0.01, 0)]);
function handsetParts() {
  const arch = (x) => 0.029 - 0.0125 * Math.pow(x / 0.098, 2), bar = tube(Array.from({ length: 15 }, (_, i) => {
    const x = (i / 14 * 2 - 1) * 0.096;
    return [x, arch(x), 0];
  }), 0.0122, 16, 40), P2 = bar.attributes.position;
  for (let i = 0; i < P2.count; i++) P2.setZ(i, P2.getZ(i) * 1.12);
  const cap2 = [[0, 0.014], [0.013, 0.0138], [0.0205, 9e-3], [0.0262, -1e-3], [0.03, -0.011], [0.0322, -0.019], [0.0322, -0.0225], [0.0308, -0.0238], [0.0315, -0.025], [0.0318, -0.029], [0.03, -0.032], [0.0255, -0.0332], [0.0215, -0.03], [0, -0.0285]];
  return { black: join([bar, at(lathe2(cap2, 44), -0.1, 0.019, 0, 0, 0, -0.22), at(lathe2(cap2, 44), 0.1, 0.019, 0, 0, 0, 0.22)]), nick: join([at(rbox2(0.052, 3e-3, 0.011, 13e-4, 2), -0.03, 0.015, 0, 0, 0, 0.07)]) };
}
function lampParts() {
  const font = lathe2([[0, 0], [0.06, 0], [0.0655, 2e-3], [0.0672, 6e-3], [0.0655, 0.01], [0.056, 0.013], [0.044, 0.0185], [0.033, 0.027], [0.0275, 0.036], [0.029, 0.041], [0.027, 0.045], [0.033, 0.052], [0.048, 0.06], [0.061, 0.07], [0.0672, 0.082], [0.0672, 0.092], [0.061, 0.103], [0.047, 0.112], [0.032, 0.1175], [0.0235, 0.1205], [0.0215, 0.126], [0.0245, 0.129], [0.0245, 0.132], [0.0205, 0.1345], [0.019, 0.139], [0.0275, 0.143], [0.0298, 0.146], [0.0298, 0.156], [0.0275, 0.159], [0.0285, 0.164], [0.0275, 0.17], [0, 0.1715]], 64), L0 = [font];
  for (let i = 0; i < 20; i++) {
    const a = i / 20 * PI8 * 2;
    L0.push(at(rbox2(22e-4, 85e-4, 34e-4, 8e-4, 1), Math.cos(a) * 0.0278, 0.1665, Math.sin(a) * 0.0278, 0, -a, 0));
  }
  L0.push(at(cyl(18e-4, 0.034, 8), 0.045, 0.151, 0, 0, 0, PI8 / 2), at(lathe2([[0, -3e-3], [95e-4, -3e-3], [0.011, -12e-4], [0.011, 12e-4], [95e-4, 3e-3], [0, 3e-3]], 20), 0.062, 0.151, 0, 0, 0, PI8 / 2));
  for (let i = 0; i < 3; i++) {
    const a = i / 3 * PI8 * 2 + 0.5, c = Math.cos(a), s = Math.sin(a);
    L0.push(tube([[0.0285 * c, 0.163, 0.0285 * s], [0.05 * c, 0.176, 0.05 * s], [0.066 * c, 0.222, 0.066 * s], [0.082 * c, 0.285, 0.082 * s], [0.112 * c, 0.33, 0.112 * s], [0.143 * c, 0.3335, 0.143 * s]], 17e-4, 8, 30));
  }
  {
    const r = new TorusGeometry(0.1438, 15e-4, 8, 72);
    L0.push(at(r, 0, 0.3325, 0, PI8 / 2, 0, 0));
  }
  L0.push(lathe2([[0.034, 0.4315], [0.04, 0.4325], [0.0415, 0.4355], [0.04, 0.4395], [0.034, 0.4405]], 40));
  return join(L0);
}
function cupTex() {
  const c = document.createElement("canvas");
  c.width = 1024;
  c.height = 512;
  const x = c.getContext("2d");
  let sd = 7;
  const r = () => (sd = sd * 16807 % 2147483647) / 2147483647;
  x.fillStyle = "#ddd6c6";
  x.fillRect(0, 0, 1024, 512);
  for (let i = 0; i < 260; i++) {
    x.fillStyle = `rgba(${r() < 0.5 ? "150,160,166" : "236,236,228"},${(0.02 + r() * 0.05).toFixed(3)})`;
    x.beginPath();
    x.arc(r() * 1024, r() * 512, 8 + r() * 60, 0, 7);
    x.fill();
  }
  const blue = (a, w) => {
    x.strokeStyle = `rgba(${30 + r() * 14 | 0},${52 + r() * 16 | 0},${112 + r() * 30 | 0},${a})`;
    x.fillStyle = x.strokeStyle;
    x.lineWidth = w;
    x.lineCap = "round";
  };
  for (const [y, w] of [[34, 9], [52, 3], [470, 8], [452, 3]]) {
    blue(0.86, w);
    x.beginPath();
    x.moveTo(0, y);
    x.lineTo(1024, y);
    x.stroke();
  }
  for (const X0 of [250, 770]) {
    for (let i = 0; i < 15; i++) {
      const a = (i - 7) * 0.17 + (r() - 0.5) * 0.1, l = 190 + r() * 150;
      blue(0.55 + 0.35 * r(), 3 + r() * 5);
      x.beginPath();
      x.moveTo(X0 + (r() - 0.5) * 26, 436);
      x.quadraticCurveTo(X0 + Math.sin(a) * l * 0.45, 436 - l * 0.72, X0 + Math.sin(a) * l * (1.05 + 0.3 * Math.abs(a)), 436 - Math.cos(a) * l * (0.86 - 0.22 * Math.abs(a)));
      x.stroke();
    }
    for (let i = 0; i < 7; i++) {
      const a = (r() - 0.5) * 1.5, l = 150 + r() * 110, X2 = X0 + Math.sin(a) * l, Y = 430 - Math.cos(a) * l;
      blue(0.75, 3);
      for (let k = 0; k < 5; k++) {
        const b = k / 5 * 6.28 + r();
        x.beginPath();
        x.ellipse(X2 + Math.cos(b) * 9, Y + Math.sin(b) * 9, 9, 4, b, 0, 7);
        x.fill();
      }
    }
    for (let i = 0; i < 6; i++) {
      blue(0.22 + 0.2 * r(), 14 + r() * 16);
      x.beginPath();
      x.moveTo(X0 - 90 + r() * 180, 440);
      x.quadraticCurveTo(X0 - 60 + r() * 120, 404 + r() * 20, X0 - 40 + r() * 150, 436);
      x.stroke();
    }
  }
  for (const [X2, Y, s] of [[500, 150, 1], [560, 190, 0.7], [20, 170, 0.8]]) {
    blue(0.8, 5 * s);
    x.beginPath();
    x.moveTo(X2 - 26 * s, Y - 10 * s);
    x.quadraticCurveTo(X2 - 8 * s, Y - 12 * s, X2, Y);
    x.quadraticCurveTo(X2 + 10 * s, Y - 14 * s, X2 + 28 * s, Y - 8 * s);
    x.stroke();
  }
  const t = new CanvasTexture(c);
  t.colorSpace = SRGBColorSpace;
  t.wrapS = RepeatWrapping;
  t.anisotropy = 8;
  return t;
}
var flatUV = (g, u, v) => {
  const q = g.attributes.uv;
  for (let i = 0; i < q.count; i++) q.setXY(i, u, v);
  return g;
};
function cupParts() {
  const W = [0.62, 0.72];
  const sau = flatUV(lathe2([[0, 35e-4], [0.026, 35e-4], [0.027, 12e-4], [0.03, 12e-4], [0.032, 4e-3], [0.048, 75e-4], [0.062, 0.014], [0.064, 0.0152], [0.0636, 0.0168], [0.061, 0.0162], [0.047, 0.0102], [0.033, 72e-4], [0.03, 86e-4], [0.028, 72e-4], [0, 68e-4]], 56), ...W), base = 7e-3;
  const oP = [[0.0215, 0], [0.0222, 7e-3], [0.029, 0.013], [0.0368, 0.026], [0.0418, 0.042], [0.0444, 0.058], [0.0462, 0.073], [0.0476, 0.08]], out = LG(oP, 56);
  {
    const u = out.attributes.uv, P2 = out.attributes.position;
    for (let i = 0; i < u.count; i++) u.setY(i, Math.max(0.02, Math.min(0.98, (P2.getY(i) - 0.01) / 0.07)));
  }
  out.translate(0, base, 0);
  const inn = flatUV(LG([[0.0476, 0.08], [0.047, 0.0808], [0.0458, 0.08], [0.0442, 0.072], [0.0402, 0.043], [0.0345, 0.026], [0.024, 0.014], [0, 0.011]], 56), ...W).translate(0, base, 0);
  const tea = new CircleGeometry(0.0385, 40).rotateX(-PI8 / 2).translate(0, base + 0.0375, 0), ring4 = lathe2([[0.042, 0.05], [0.0428, 0.053], [0.0424, 0.0532], [0.0416, 0.0502]], 40).translate(0, base, 0);
  const lid = flatUV(lathe2([[0.0405, 0], [0.0412, 16e-4], [0.0395, 4e-3], [0.033, 0.0105], [0.021, 0.016], [0.011, 0.018], [98e-4, 0.019], [98e-4, 0.023], [0.0118, 0.0262], [0.0104, 0.0276], [0, 0.027]], 48), ...W), lin = flatUV(lathe2([[0, 0.015], [0.02, 0.0135], [0.032, 85e-4], [0.0385, 3e-3], [0.0405, 0]], 48), ...W);
  const lm = M4(0.08, 0.0385, 0.012, 0, 0.25, -1.02);
  lid.applyMatrix4(lm);
  lin.applyMatrix4(lm);
  const band = lathe2([[0.0366, 78e-4], [0.0352, 92e-4], [0.0347, 88e-4], [0.0361, 74e-4]], 48).applyMatrix4(lm);
  return { por: join([sau, out, inn, lid, lin]), tea, blue: join([flatUV(ring4, 0.5, 0.93), flatUV(band, 0.5, 0.93)]) };
}
function paneNode(LAMP5, uG, uF) {
  return Fn(() => {
    const C2 = cameraPosition, d = normalize(positionWorld.sub(C2)).toVar(), sum = vec3(0).toVar();
    for (const [z, k, dx] of [[53.8, 1, 0], [53.806, 0.45, 4e-3]]) {
      const A = Array.isArray(LAMP5) ? vec3(LAMP5[0] + dx, LAMP5[1], 2 * z - LAMP5[2]) : vec3(LAMP5.x.add(dx), LAMP5.y, float(2 * z).sub(LAMP5.z)), v = A.add(vec3(0, 0.25, 0)).sub(C2), q = C2.add(d.mul(dot(v, d))).sub(A).toVar(), r = q.xz.length();
      const fl = exp(q.x.mul(q.x).mul(-1 / (85e-4 * 85e-4)).add(q.y.sub(0.222).pow(2).mul(-1 / (0.022 * 0.022)))).mul(vec3(1, 0.62, 0.26)).mul(2.6), ha = exp(q.x.mul(q.x).add(q.y.sub(0.21).pow(2)).mul(-46)).mul(vec3(1, 0.52, 0.2)).mul(0.16), y = q.y.sub(0.332).div(0.104), w = float(0.145).mul(y.clamp(0, 1).pow(1.7).oneMinus().max(0).pow(0.62)), sh = smoothstep(w.add(4e-3), w.sub(6e-3), r).mul(smoothstep(-0.03, 0.02, y)).mul(smoothstep(1.02, 0.96, y)).mul(mix(vec3(0.1, 0.5, 0.13), vec3(0.02, 0.2, 0.06), y.clamp(0, 1))).mul(0.62), po = exp(q.x.mul(q.x).mul(-9)).mul(smoothstep(0.03, -0.02, q.y)).mul(smoothstep(-0.22, -0.02, q.y)).mul(vec3(1, 0.52, 0.22)).mul(0.07), ba = smoothstep(0.062, 0.04, r).mul(smoothstep(0, 0.02, q.y)).mul(smoothstep(0.13, 0.1, q.y)).mul(vec3(0.8, 0.42, 0.14)).mul(0.12);
      sum.addAssign(fl.mul(uF).add(ha.add(sh).add(po).add(ba).mul(uG)).mul(k));
    }
    const nv = abs(d.z), fr = float(0.045).add(float(0.955).mul(nv.oneMinus().pow(5)));
    return sum.mul(fr).mul(1.9);
  })();
}

// src/world/rel/gen/ground.js
var cl7 = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
var sm6 = (a, b, x) => {
  const t = cl7((x - a) / (b - a));
  return t * t * (3 - 2 * t);
};
var lane1 = (x, z) => x > -88.45 && x < -83.55 && z < -36 && z > -64;
var lane2 = (x, z) => x > -45.6 && x < -42.4 && z > 2 && z < 54;
var WB = BOX.filter((b) => b.g === "ruin" && b.min[1] < 0.3 && b.max[1] > 0.9 && !/rubble|cart/.test(b.part)).map((b) => [b.min[0], b.min[2], b.max[0], b.max[2]]);
var wd = (x, z) => {
  let d = 9;
  for (const w of WB) {
    const a = Math.max(w[0] - x, 0, x - w[2]), b = Math.max(w[1] - z, 0, z - w[3]), q = a * a + b * b;
    if (q < d * d) d = Math.sqrt(q);
  }
  return d;
};
var KP = (
  /*KP*/
  [[-100.9, -62.4], [-93.6, -59.4], [-95.6, -61.6], [-96.6, -59.7], [-98.3, -60.2], [-98.6, -62.9], [-102, -61], [-86.9, -57.2], [-87.5, -48], [-87.4, -50.7], [-87.4, -52], [-85.1, -49.7], [-85, -51.3], [-87, -57.2], [-86.5, -49.3], [-86.3, -52.4], [-86.1, -52.7], [-86.4, -42.6], [-87.5, -44.2], [-84.9, -47.6], [-87.4, -46.6], [-85, -44.4], [-87.4, -48.4], [-86.2, -47.6], [-85.2, -46], [-86, -41], [-85.6, -36], [-86.6, -35], [-85, -38], [-87, -39], [-86.4, -37.4], [-85.2, -40], [-80.4, -30], [-81, -28.4], [-82.6, -33.4], [-83.6, -33.8], [-85.4, -33], [-86.4, -32.6], [-85.6, -33.5], [-73.4, -29.6], [-72, -29.8], [-76.4, -24.4], [-77.6, -24.4], [-79, -24.6], [-80, -24.4], [-77.4, -28.6], [-76, -26], [-73.4, -23.6], [-72, -22.8], [-75.4, -22.4], [-76.6, -22.4], [-77, -24], [-78, -24.4], [-69, -16], [-68, -12], [-72, -10], [-72.6, -13], [-70.6, -9], [-72.8, -16], [-62, -8.4], [-60.6, -10.4], [-62.4, -11.6], [-63.4, -7.6], [-67.3, -9.8], [-63.6, -9.8], [-51, -5], [-53, -4.6], [-49.6, -7.4], [-46, -3], [-56, -10.6], [-56.4, -9], [-57.2, -12.7], [-51, -5.4], [-54.6, -2.4], [-55.4, -1.2], [-47.4, -2.2], [-50.7, -7], [-50.8, -4], [-52.7, -6], [-53, -6.1], [-49, -2], [-46, 1], [-45.6, 2], [-47, 0], [-49.6, -3.4], [-50.6, -2.4], [-51, -3.6], [-42.8, 6.4], [-42.9, 3], [-45.2, 1.8], [-46.6, 0], [-44, 3.4], [-44.6, 41], [-43.6, 43], [-45, 27], [-43.2, 31.6], [-45.2, 34], [-43.4, 36.5], [-44, 9], [-44, 14], [-40, 56], [-38, 57.4], [-43.3, 51.6], [-43, 50], [-44.6, 49], [-44.8, 47], [-44, 38], [-44, 53.4]]
);
var keep = (x, z) => {
  let k = 1;
  for (const p of KP) {
    const a = Math.abs(x - p[0]), b = Math.abs(z - p[1]);
    if (a < 0.75 && b < 0.75) k = Math.min(k, sm6(0.22, 0.7, Math.hypot(a, b)));
  }
  return k;
};
var CR = [[-94.6, -54.6, 1.35, 0.34], [-66.2, -33.2, 1.7, 0.42], [-85.4, -23.6, 1.5, 0.34], [-56, -9.6, 1.35, 0.3], [-48.6, -10.2, 1.1, 0.24], [-70.6, -7.6, 1, 0.22]];
var TR = [[[-87, -33.4], [-80, -31.6], [-73, -29], [-63, -22.6]], [[-56, -10.6], [-52, -7.4], [-47.4, -3.4], [-44, 2]]];
var seg = (x, z, a, b) => {
  const dx = b[0] - a[0], dz = b[1] - a[1], t = cl7(((x - a[0]) * dx + (z - a[1]) * dz) / (dx * dx + dz * dz)), l = Math.hypot(dx, dz);
  return [Math.hypot(x - a[0] - dx * t, z - a[1] - dz * t), ((x - a[0]) * dz - (z - a[1]) * dx) / l];
};
function amp(x, z) {
  return sm6(0.34, 0.66, fbm(x * 0.55 + 11, z * 0.55 + 3, 5, 3));
}
function H(x, z) {
  const d = wd(x, z), ln = lane1(x, z) || lane2(x, z), A = amp(x, z), hb = ln ? 0.045 + 0.13 * A : 0.15 + 0.52 * A, wb = ln ? 0.34 + 0.3 * A : 0.5 + 0.95 * A;
  let h = (fbm(x * 0.8, z * 0.8, 2, 3) - 0.52) * 0.085 + (fbm(x * 3.3, z * 3.3, 7, 2) - 0.5) * 0.034;
  if (ln) h = h * 0.5 - 0.014;
  else for (const T of TR) for (let i = 0; i < 3; i++) {
    const [q, s] = seg(x, z, T[i], T[i + 1]);
    if (q < 1.1) {
      const e = Math.min(Math.abs(s - 0.52), Math.abs(s + 0.52));
      h += -0.055 * Math.exp(-e * e / 0.012) + 0.022 * Math.exp(-Math.pow(e - 0.2, 2) / 6e-3);
    }
  }
  h = cl7(h, -0.075, 0.032);
  const b = hb * Math.pow(Math.max(0, 1 - d / wb), 1.55) * (0.72 + 0.56 * vnoise(x * 3.7, z * 3.7, 4));
  for (const [cx, cz, R2, D7] of CR) {
    const q = Math.hypot(x - cx, z - cz) / R2 * (1 + 0.22 * (vnoise(x * 1.6, z * 1.6, 9) - 0.5));
    if (q < 1.9) h += (q < 1 ? -D7 * Math.pow(1 - q * q, 1.2) : 0) + D7 * 0.36 * Math.exp(-Math.pow((q - 1.08) / 0.24, 2));
  }
  const k = keep(x, z);
  return Math.min(h, 0.012) * (1 - k) + (h + b) * k - 4e-3;
}

// src/world/rel/gen/ruin.js
var cl8 = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
var sm7 = (a, b, x) => {
  const t = cl8((x - a) / (b - a));
  return t * t * (3 - 2 * t);
};
var timber2 = (M, a, b, w, h = w, o = {}) => {
  const d = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], l = Math.hypot(...d), ry = Math.atan2(-d[2], d[0]), rz = Math.asin(d[1] / l), r = rng(Math.floor((a[0] * 31 + a[2] * 17 + b[1] * 53 + l * 97) * 100));
  M.xf(TRS(a[0], a[1], a[2], ry), () => M.xf(TRS(l / 2, 0, 0, 0, 0, 0), () => 0));
  M.xf(TRS(a[0], a[1], a[2], ry), () => M.xf(TRS(0, 0, 0, 0, 0, rz), () => M.xf(TRS(l / 2, 0, 0, r() < 0.5 ? Math.PI : 0), () => stickM(M, r, l * 1.02, w * 1.12, h * 1.12, { burnt: o.burnt ?? r.r(0.8, 1.25), seed: Math.floor(r() * 99) }))));
};
function pile(M, x0, z0, x1, z1, h, seed, o = {}) {
  const r = rng(seed * 77 + 5), ex = 0.62, X0 = x0 - ex, Z0 = z0 - ex, W = x1 - x0 + 2 * ex, D7 = z1 - z0 + 2 * ex, Bs = o.flat ? () => 0 : (x, z) => H(x, z) * 0.8;
  const Hp = (x, z) => {
    const a = Math.max(0, Math.min((x - X0) / ex, (X0 + W - x) / ex, (z - Z0) / ex, (Z0 + D7 - z) / ex) + (fbm(x * 1.3 + seed, z * 1.3, seed + 8, 2) - 0.55) * 0.7), n2 = fbm(x * 1.2 + seed, z * 1.2, seed, 3), f = fbm(x * 3.4, z * 3.4, seed + 2, 2) - 0.5;
    return h * (0.46 + 0.66 * n2 + 0.3 * f) * Math.pow(sm7(0, 1.7, a), 0.8) - 0.05;
  }, Y = (x, z) => Hp(x, z) + Bs(x, z);
  M.mat({ a: "dirt", b: "rubble", grime: 0.4 });
  const S3 = cuts(W, 0.19), T = cuts(D7, 0.19), nf = (x, z) => {
    const e = 0.08, a = Y(x + e, z) - Y(x - e, z), b = Y(x, z + e) - Y(x, z - e);
    return [-a / (2 * e), 1, -b / (2 * e)];
  };
  M.grid([X0, 0, Z0 + D7], [W, 0, 0], [0, 0, -D7], S3, T, (s, t, p) => {
    const q = fbm(p[0] * 1.1, p[2] * 1.1, seed + 3, 3);
    return { d: Y(p[0], p[2]), n: nf(p[0], p[2]), blend: sm7(0.24, 0.52, q), grime: 0.24 + 0.42 * q, dust: 0.4 * sm7(0.1, 0.5, Hp(p[0], p[2]) / h) };
  });
  const A = W * D7, n = Math.round((o.n ?? 26) * A / 2.6);
  for (let i = 0; i < n; i++) {
    const x = X0 + r() * W, z = Z0 + r() * D7, q = Hp(x, z) / h;
    if (q < 0 && r() < 0.6) continue;
    strew(M, x, Y(x, z) - 0.012, z, r, 0.1 + 0.12 * cl8(q));
  }
  for (let i = 0, k = o.w ?? Math.min(5, Math.round(A * h / 2.6)); i < k; i++) {
    const x = X0 + r.r(0.18, 0.82) * W, z = Z0 + r.r(0.18, 0.82) * D7;
    put(M, "wall", x, Y(x, z) + 0.07, z, r, { s: r.r(0.62, 1), rx: (r() < 0.5 ? -1 : 1) * r.r(0.5, 1.35), rz: r.r(-0.5, 0.5) });
  }
  {
    const q = rng(seed * 131 + 9), m = Math.round(A * (o.chip ?? 8));
    for (let i = 0; i < m; i++) {
      const x = X0 + q() * W, z = Z0 + q() * D7, e = Hp(x, z) / h;
      if (e < -0.06 && q() < 0.5) continue;
      const u = q(), k = u < 0.42 ? "bat" : u < 0.72 ? "stone" : u < 0.8 ? "flake" : "grit", s = k === "grit" ? q.r(0.7, 1.1) : k === "flake" ? q.r(0.3, 0.55) : k === "stone" ? q.r(0.16, 0.46) : q.r(0.32, 0.78);
      put(M, k, x, Y(x, z) + (k === "stone" ? 0.05 : k === "bat" ? 0.018 : 4e-3) * s, z, q, { s, tilt: k === "grit" ? 0.05 : 0.5 });
    }
  }
  for (let i = 0; i < (o.t ?? 3); i++) {
    const x = X0 + r.r(0.2, 0.8) * W, z = Z0 + r.r(0.2, 0.8) * D7, a = r() * 6.28, l = r.r(0.7, 1.9), y = Y(x, z);
    timber2(M, [x - Math.cos(a) * l / 2, y + r.r(-0.05, 0.08), z - Math.sin(a) * l / 2], [x + Math.cos(a) * l / 2, y + r.r(0.1, 0.8), z + Math.sin(a) * l / 2], r.r(0.06, 0.13));
  }
}

// src/props/ch3quay.js
var PI9 = Math.PI;
var cl9 = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
var lerp5 = (a, b, k) => a + (b - a) * k;
var sm8 = (a, b, x) => {
  const t = cl9((x - a) / (b - a));
  return t * t * (3 - 2 * t);
};
var FIRE = [[103.2, 2.2, 48, 30], [104.5, 2.6, 56.5, 34], [112, 3, 33, 40], [101, 1.4, 17, 22], [118, 4, 8, 40]];
var ruinMat = () => {
  const m = new MeshBasicNodeMaterial({ fog: false, side: DoubleSide });
  m.name = "east3";
  m.colorNode = Fn(() => {
    const P2 = positionWorld.toVar(), N = normalize(varying(normalWorldGeometry)).toVar(), q = mix(P2.zy, P2.xy, smoothstep(0.6, 0.8, abs(N.z))), a = texture(MACRO, q.mul(0.085)), b = texture(MACRO, q.mul(0.36).add(0.2)), c = texture(MACRO, vec2(q.x.mul(0.9), q.y.mul(2.6)));
    const al = mix(vec3(0.17, 0.105, 0.075), vec3(0.24, 0.22, 0.19), smoothstep(0.5, 0.62, a.g.add(b.r.sub(0.5).mul(0.35)))).mul(b.g.mul(0.8).add(0.45)).mul(c.r.mul(0.5).add(0.68)).toVar();
    al.mulAssign(smoothstep(7.5, 0.5, P2.y).mul(0.35).add(0.65).mul(a.r.mul(0.6).add(0.55)));
    const fk = sin(time.mul(7.1)).mul(sin(time.mul(3.3).add(1))).mul(0.14).add(0.9), E = vec3(75e-4, 95e-4, 0.0155).mul(N.y.mul(0.45).add(0.65)).toVar();
    E.addAssign(vec3(1, 0.36, 0.12).mul(85e-4).mul(N.x.negate().mul(0.5).add(0.5)).mul(exp(P2.y.mul(-0.3))));
    for (const [x, y, z, k] of FIRE) {
      const v = vec3(x, y, z).sub(P2), d2 = dot(v, v);
      E.addAssign(vec3(1, 0.4, 0.125).mul(k).mul(fk).mul(dot(N, normalize(v)).mul(0.82).add(0.18).max(0)).div(d2.add(3)).mul(0.115));
    }
    const far = smoothstep(100, 138, P2.x), hz = vec3(0.026, 95e-4, 55e-4).mul(exp(P2.y.mul(-0.06))).mul(a.g.mul(0.6).add(0.7));
    return vec4(mix(al.mul(E), hz, far.mul(0.72).add(0.05)), 1);
  })();
  return m;
};
function wall2({ w, h, th = 0.42, seed = 1, prof = () => 1, win = [1.05, 1.9, 2.6], rows = [1.1, 4.6], door = -1, rag = 0 }) {
  const r = rng(seed * 911 + 3), S3 = new Shape(), n = Math.max(1, Math.round((w - 1) / win[2])), pad = (w - (n - 1) * win[2]) / 2, top = (u2) => h * prof(u2 / w) + (fbm(u2 * 0.55 + seed, seed * 3.1, seed, 3) - 0.5) * h * 0.34, H2 = [], notch = [];
  for (let i = 0; i < n; i++) for (let j = 0; j < rows.length; j++) {
    const u2 = pad + i * win[2] + (r() - 0.5) * 0.12, a = u2 - win[0] / 2, b = u2 + win[0] / 2, y0 = j === 0 && i === door ? 0.02 : rows[j], y1 = rows[j] + win[1] * (j ? 0.9 : 1);
    if (hash2(i, j, seed) < 0.08) continue;
    const tm = Math.min(top(a), top(u2), top(b));
    if (y1 + 0.35 < tm) H2.push([a, b, y0, y1]);
    else if (y0 + 0.2 < tm) notch.push([a - 0.1 * r(), b + 0.1 * r(), y0]);
  }
  const pts = [];
  let u = 0;
  S3.moveTo(0, -0.6);
  const Y = (u2) => {
    let y = Math.max(0.25, top(u2));
    for (const [a, b, y0] of notch) if (u2 > a && u2 < b) y = Math.min(y, y0 + 0.1 * r());
    return y;
  };
  S3.lineTo(0, Y(0.05));
  if (rag) {
    const br = 0.085, qz = (y2) => Math.max(0.17, Math.round(y2 / br) * br);
    let y = qz(Y(0.05)), lv = 1;
    while (u < w - 0.12) {
      const k = r(), go = (du, yy) => {
        u = Math.min(w, u + du);
        y = yy;
        S3.lineTo(u, y);
      };
      lv = Math.max(0.16, Math.min(1.12, lv + (r() - 0.5) * 0.62));
      const ty = () => qz(Math.min(Y(Math.min(w - 0.05, u + 0.3)), h * prof(Math.min(1, u / w)) * lv));
      if (k < 0.42) {
        const n2 = 2 + (r() * 5 | 0);
        for (let i = 0; i < n2 && u < w - 0.12; i++) {
          go(0.12 + 0.22 * r(), Math.min(y, qz(Y(Math.min(w - 0.05, u + 0.1)))) + (r() - 0.5) * 0.03);
          if (r() < 0.4) go(0.012, qz(y) + (r() < 0.5 ? -br : br));
        }
      } else if (k < 0.7) {
        go(0.03 + 0.1 * r(), ty());
      } else {
        const t = ty(), n2 = Math.max(2, Math.min(16, Math.abs(t - y) / br / (1 + r()) | 0)), a = y;
        for (let i = 1; i <= n2 && u < w - 0.12; i++) {
          go(0.05 + 0.13 * r() * (1 + r()), y);
          go(0.012, qz(lerp5(a, t, i / n2) + (r() - 0.5) * 0.1));
        }
      }
      y = Math.max(0.17, y);
    }
    S3.lineTo(w, Math.max(0.17, y));
  } else while (u < w - 0.2) {
    const s = 0.1 + 0.34 * r() * r() + 0.06, y = Y(Math.min(w - 0.05, u + s / 2));
    S3.lineTo(u + 0.015, y);
    u = Math.min(w, u + s);
    S3.lineTo(u - 0.015, y + (r() - 0.5) * 0.09);
  }
  S3.lineTo(w, -0.6);
  S3.closePath();
  for (const [a, b, y0, y1] of H2) {
    const p = new Path(), m = (a + b) / 2, bad = r() < 0.35, k = () => bad ? (r() - 0.5) * 0.26 : (r() - 0.5) * 0.05;
    p.moveTo(a + k(), y0 + k() * 0.5);
    p.lineTo(a + k(), (y0 + y1) / 2);
    p.lineTo(a + k(), y1 - 0.1);
    p.lineTo(m - 0.22, y1 + 0.09 + k() * 0.5);
    p.lineTo(m + 0.22, y1 + 0.09 + k() * 0.5);
    p.lineTo(b + k(), y1 - 0.1);
    p.lineTo(b + k(), (y0 + y1) / 2);
    p.lineTo(b + k(), y0 + k() * 0.5);
    p.closePath();
    S3.holes.push(p);
  }
  return new ExtrudeGeometry(S3, { depth: th, bevelEnabled: false, steps: 1 });
}
var WX = [30, 35.4, 40.8, 46.2, 51.6, 57];
var WY = [5.3, 9.7, 14.1, 18.5];
var ZF = 54.3;
var HOLES = [[33.05, 8.35, 0.95, 1], [43.55, 5.05, 1.55, 2], [54.15, 9.25, 1.35, 3], [48.95, 12.75, 1.15, 4], [38.15, 17.2, 1, 5], [60.7, 5.6, 1.25, 6], [60.2, 16.6, 0.8, 7], [37.7, 3.3, 0.62, 8]];
var holeR = (h, a) => h[2] * (1 + 0.2 * Math.sin(a * 3 + h[3] * 2) + 0.26 * (fbm(Math.cos(a) * 1.9 + h[3] * 5, Math.sin(a) * 1.9, h[3], 3) - 0.5) * 2);
var inWin = (x, y, e = 0) => WX.some((c) => Math.abs(x - c) < 1.2 + e) && WY.some((c) => y > c - e && y < c + 1.8 + e);
var shopCut = (x, y) => x > 27.75 && x < 32.3 && y < 3.06;
var FT = [0.43, 0.415, 0.385];
function front3() {
  const M = new Mesh2(), r = rng(2611), X0 = 26.6, X1 = 64.02, YT = 23.3;
  const axis2 = (a, b, must, step2) => {
    const s = [a, b, ...must.filter((v) => v > a && v < b)].sort((p, q) => p - q), o = [];
    for (let i = 0; i < s.length - 1; i++) {
      const n = Math.max(1, Math.round((s[i + 1] - s[i]) / step2));
      for (let k = 0; k < n; k++) o.push(lerp5(s[i], s[i + 1], k / n));
    }
    o.push(b);
    return o.filter((v, i) => !i || v - o[i - 1] > 1e-4);
  };
  const xs = axis2(X0, X1, [...WX.flatMap((c) => [c - 1.2, c + 1.2]), 27.75, 32.3], 0.24), ys = axis2(0, YT, [...WY.flatMap((c) => [c, c + 1.8]), 3.06], 0.24), nx = xs.length, ny = ys.length;
  const holeOf = (x, y) => {
    for (const h of HOLES) {
      const dx = x - h[0], dy = y - h[1], d = Math.hypot(dx, dy);
      if (d < h[2] * 1.7) {
        const a = Math.atan2(dy, dx), R2 = holeR(h, a);
        return [h, d - R2, a, R2];
      }
    }
    return null;
  };
  const soot = (x, y) => {
    let s = 0;
    for (const [cx, cy, k] of [[35.4, 9.7, 1], [46.2, 5.3, 0.9], [51.6, 14.1, 1], [57, 9.7, 0.8], [40.8, 14.1, 0.55]]) {
      const u = (x - cx) / (1.15 + 0.16 * Math.max(0, y - cy)), v = y - cy - 1.2;
      if (v > -1.2 && v < 5.5) s = Math.max(s, k * sm8(1.25, 0.45, Math.abs(u) + (fbm(x * 1.3, y * 0.8, 3, 3) - 0.5) * 0.9) * sm8(5.2, 0.4, v));
    }
    return s;
  };
  const peel = (x, y) => {
    let q = fbm(x * 0.42 + 7, y * 0.36, 2, 4) * 0.72 + fbm(x * 1.5, y * 1.3, 9, 3) * 0.28;
    q += 0.1 * sm8(2.6, 0.2, y);
    const h = holeOf(x, y);
    if (h) q += 0.42 * sm8(1.1, 0, h[1]);
    for (const c of WX) for (const cy of WY) {
      const d = Math.max(Math.abs(x - c) - 1.2, cy - y, y - cy - 1.8);
      if (d > 0 && d < 0.5) q += 0.05 * hash2(c * 3, cy) * (1 - d / 0.5) * 2;
    }
    return sm8(0.545, 0.6, q);
  };
  const V11 = new Int32Array(nx * ny).fill(-1), IN = new Uint8Array(nx * ny), PX = new Float32Array(nx * ny), PY = new Float32Array(nx * ny);
  for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) {
    let x = xs[i], y = ys[j];
    const h = holeOf(x, y);
    if (h && h[1] < 0 && !inWin(x, y, 0.01)) {
      IN[j * nx + i] = 1;
      x = h[0][0] + Math.cos(h[2]) * h[3];
      y = h[0][1] + Math.sin(h[2]) * h[3];
    }
    PX[j * nx + i] = x;
    PY[j * nx + i] = y;
  }
  const vtx = (i, j) => {
    const a = j * nx + i;
    if (V11[a] >= 0) return V11[a];
    const x = PX[a], y = PY[a], p = peel(x, y), s = soot(x, y), e = 0.05, dd = (q, w) => -0.026 * peel(q, w) + 0.016 * fbm(q * 0.8, w * 0.8, 5, 3), gx = (dd(x + e, y) - dd(x - e, y)) / (2 * e), gy = (dd(x, y + e) - dd(x, y - e)) / (2 * e), k = (1 - 0.72 * s) * (0.8 + 0.42 * fbm(x * 0.22 + 3, y * 0.15, 8, 3)) * (y < 1.1 ? 0.72 : 1);
    M.mat({ a: "render", b: "redbrick" });
    let ao = 1;
    for (const cy of [4.42, 8.82, 13.22, 17.62]) if (y < cy && y > cy - 0.5) ao *= lerp5(0.62, 1, (cy - y) / 0.5);
    V11[a] = M.v(x, y, ZF + dd(x, y), -gx, -gy, 1, x, y, ao, { blend: p, grime: cl9(0.34 + 0.5 * s + 0.25 * fbm(x * 0.7, y * 0.2, 4, 3)), dust: 0, wet: y < 0.9 ? 0.12 : 0, tint: FT.map((v, q) => v * k * (p > 0.5 ? 1.02 - 0.05 * q : 1)) });
    return V11[a];
  };
  const skip = (i, j) => {
    const x = (xs[i] + xs[i + 1]) / 2, y = (ys[j] + ys[j + 1]) / 2;
    if (inWin(x, y) || shopCut(x, y)) return true;
    return IN[j * nx + i] && IN[j * nx + i + 1] && IN[(j + 1) * nx + i] && IN[(j + 1) * nx + i + 1];
  };
  for (let j = 0; j < ny - 1; j++) for (let i = 0; i < nx - 1; i++) if (!skip(i, j)) M.quad(vtx(i, j), vtx(i + 1, j), vtx(i + 1, j + 1), vtx(i, j + 1));
  M.mat({ a: "render", b: "redbrick", blend: 0.25, grime: 0.4, tint: FT });
  M.patch([X1, 0, ZF], [0, 0, -0.32], [0, YT, 0], 1, 40, (s, t, p) => ({ blend: peel(p[1] * 1.3, p[1]) * 0.8 }));
  M.patch([X0, 0, 53.98], [0, 0, 0.32], [0, YT, 0], 1, 40);
  M.patch([X0, YT, ZF], [X1 - X0, 0, 0], [0, 0, -0.32], 8, 1);
  const board3 = (a, b, o = {}) => M.box(a, b, { bev: 4e-3, ...o });
  WX.forEach((cx, a) => WY.forEach((y0, b) => {
    const id = a * 7 + b, y1 = y0 + 1.8, xl = cx - 1.2, xr = cx + 1.2, ZB = 54.135, burnt = soot(cx, y0 + 2.2) > 0.35, tk = [0.36, 0.35, 0.32];
    M.mat({ a: "char", grime: 1, tint: [0.03, 0.029, 0.033] });
    M.patch([xl, y0, ZB], [2.4, 0, 0], [0, 1.8, 0], 1, 1);
    M.mat({ a: "render", b: "broken", blend: 0.35, grime: 0.55, tint: burnt ? [0.16, 0.15, 0.14] : tk });
    M.patch([xl, y0, ZF], [0, 0, ZB - ZF], [0, 1.8, 0], 1, 4);
    M.patch([xr, y0, ZB], [0, 0, ZF - ZB], [0, 1.8, 0], 1, 4);
    M.patch([xl, y0, ZF], [2.4, 0, 0], [0, 0, ZB - ZF], 4, 1);
    M.patch([xl, y1, ZB], [2.4, 0, 0], [0, 0, ZF - ZB], 4, 1);
    M.mat({ a: "ashlar", b: "broken", blend: 0.22, grime: 0.6, tint: burnt ? [0.2, 0.19, 0.175] : [0.4, 0.385, 0.35] });
    const lk = hash2(id, 3) < 0.35 ? 0.45 + 0.6 * hash2(id, 4) : 2.55;
    M.box([xl - 0.16, y0 - 0.13, ZF - 0.05], [xl - 0.16 + Math.min(2.72, lk + 0.2), y0, ZF + 0.17], { bev: 0.018, seg: 0.5 });
    if (lk < 2) M.box([xl + lk + 0.42, y0 - 0.13, ZF - 0.05], [xr + 0.16, y0 - 0.01, ZF + 0.15], { bev: 0.03, seg: 0.5 });
    for (const x of [xl - 0.13, xr]) if (hash2(id, x * 3 | 0, 5) < 0.86) M.box([x, y0, ZF - 0.04], [x + 0.13, y1, ZF + 0.055], { bev: 0.012, seg: 0.6 });
    M.box([xl - 0.2, y1, ZF - 0.04], [xr + 0.2, y1 + 0.2, ZF + 0.075], { bev: 0.015, seg: 0.5 });
    M.box([cx - 0.13, y1 - 0.02, ZF - 0.04], [cx + 0.13, y1 + 0.27, ZF + 0.11], { bev: 0.02 });
    const lost = burnt ? 0.55 : 0.14;
    M.mat({ a: "rust", b: "paint", blend: burnt ? 0 : 0.5, grime: 0.5, tint: burnt ? [0.22, 0.17, 0.14] : [0.24, 0.27, 0.25] });
    const zf = 54.185, ben = burnt ? 0.1 : 0.02;
    M.box([xl, y0, zf - 0.02], [xl + 0.05, y1, zf + 0.02], { bev: 0 });
    M.box([xr - 0.05, y0, zf - 0.02], [xr, y1, zf + 0.02], { bev: 0 });
    M.box([xl, y1 - 0.05, zf - 0.02], [xr, y1, zf + 0.02], { bev: 0 });
    for (let k = 1; k < 6; k++) if (hash2(id, k, 9) > lost) {
      const x = xl + k * 0.4, q = (hash2(id, k, 2) - 0.5) * ben;
      M.tube([[x, y0, zf], [x + q, y0 + 0.9, zf + Math.abs(q) * 0.8], [x + q * 0.3, hash2(id, k, 7) < lost * 0.6 ? y0 + 1.15 : y1, zf]], k === 3 ? 0.022 : 0.013, 4, { cap: false });
    }
    for (let k = 1; k < 4; k++) if (hash2(id, k, 19) > lost) {
      const y = y0 + k * 0.45;
      M.tube([[xl, y, zf], [cx, y + (hash2(id, k, 22) - 0.5) * ben, zf], [hash2(id, k, 23) < lost ? cx + 0.3 : xr, y, zf]], 0.013, 4, { cap: false });
    }
    M.mat({ a: "paint", grime: 0.1, wet: 0.9, tint: [0.05, 0.055, 0.065] });
    for (let k = 0; k < 6; k++) for (let q = 0; q < 4; q++) {
      const u2 = hash2(id * 31 + k, q, 41);
      if (u2 < (burnt ? 0.93 : 0.4)) continue;
      const x = xl + k * 0.4 + 0.012, y = y0 + q * 0.45 + 0.012, w = 0.376, h = 0.426;
      if (u2 > 0.8 || burnt) {
        const c = [[0, 0], [w, 0], [w, h * (0.2 + 0.7 * hash2(k, q, id))], [w * 0.45, h * (0.1 + 0.5 * hash2(k, q, id + 1))], [0, h * (0.3 + 0.7 * hash2(k, q, id + 2))]], v0 = c.map((p) => M.v(x + p[0], y + p[1], zf - 4e-3, (hash2(id, k * q) - 0.5) * 0.1, 0, 1, p[0], p[1]));
        for (let t = 1; t < 4; t++) M.tri(v0[0], v0[t], v0[t + 1]);
      } else {
        const v0 = [[0, 0], [w, 0], [w, h], [0, h]].map((p) => M.v(x + p[0], y + p[1], zf - 4e-3, (hash2(id * 3 + k, q) - 0.5) * 0.16, (hash2(id + k, q * 3) - 0.5) * 0.08, 1, p[0], p[1]));
        M.quad(...v0);
      }
    }
    const u = hash2(id, 77);
    if (!burnt && u < 0.24) {
      for (let k = 0; k < 5; k++) {
        if (hash2(id, k, 60) < 0.25) continue;
        const t = 0.3 + 0.12 * hash2(id, k, 61), y = y0 + 0.12 + k * 0.34;
        M.mat({ a: "plank", grime: 0.6, tint: [t, t * 0.86, t * 0.68] });
        M.xf(TRS2(cx, y + 0.12, ZF - 0.05, 0, 0, (hash2(id, k, 62) - 0.5) * 0.16), () => board3([-1.18, -0.12, -0.014], [1.18 - (hash2(id, k, 63) < 0.3 ? 0.7 : 0), 0.12, 0.014]));
      }
    } else if (b < 2 && u < 0.62) {
      loose3(M, [[cx - 0.75, ZF - 0.07, 0.05], [cx - 0.05, ZF - 0.05, 3.1], [cx + 0.7, ZF - 0.08, 0.1]], y0, 900 + id, 2, { load: 0.5, W: 0.36, wet: 0 });
      loose3(M, [[cx - 0.42, ZF - 0.08, 0.1], [cx + 0.36, ZF - 0.06, -0.08]], y0 + 0.15, 930 + id, 2, { load: 0.2, W: 0.36, wet: 0 });
    } else if (u > 0.86) {
      M.mat({ a: "burlap", grime: 0.6, tint: [0.26, 0.25, 0.24] });
      const B = M.nv, w = 0.9;
      for (let j = 0; j <= 10; j++) for (let i = 0; i <= 6; i++) {
        const s = i / 6 - 0.5, t = j / 10, z = ZF + (t < 0.12 ? -0.1 + 0.33 * t / 0.12 * 0.9 : 0.19 + 0.03 * Math.sin(s * 9 + t * 3)) + 0.02 * Math.sin(s * 14 + j), y = y0 + 0.02 - (t < 0.12 ? 0 : (t - 0.12) * 1.75 * (1 - 0.25 * Math.abs(s) * hash2(id, i)));
        M.v(cx - 0.4 + s * w * (1 - 0.25 * t), y, z, 0.25 * Math.cos(s * 14 + j), 0.1, 1, s, t * 1.8, 1 - 0.3 * t);
      }
      for (let j = 0; j < 10; j++) for (let i = 0; i < 6; i++) {
        const q = B + j * 7 + i;
        M.quad(q, q + 7, q + 8, q + 1);
      }
    }
  }));
  M.mat({ a: "render", b: "redbrick", blend: 0.12, grime: 0.55, tint: [0.41, 0.395, 0.365] });
  const pf = (s, t, p) => ({ blend: peel(p[0] * 1.7 + 3, p[1]) * 0.9, d: 0, ao: p[1] < 0.6 ? 0.7 : 1 });
  const pil = (x, y0, y1) => {
    const z = ZF + 0.13, w = 0.3;
    M.patch([x - w, y0, z], [2 * w, 0, 0], [0, y1 - y0, 0], 2, Math.ceil((y1 - y0) / 0.4), pf);
    M.patch([x + w, y0, z], [0, 0, -0.14], [0, y1 - y0, 0], 1, Math.ceil((y1 - y0) / 0.5), pf);
    M.patch([x - w, y0, z - 0.14], [0, 0, 0.14], [0, y1 - y0, 0], 1, Math.ceil((y1 - y0) / 0.5), pf);
  };
  for (const x of [27.15, 32.75, 38.1, 43.5, 48.9, 54.3, 59.7, 63.7]) {
    const cut = HOLES.filter((h) => Math.abs(h[0] - x) < h[2] + 0.15).map((h) => [h[1] - h[2] * 1.02, h[1] + h[2] * 1.04]).sort((a, b) => a[0] - b[0]);
    let y = x > 31 && x < 33 || x < 28.2 ? x < 28 ? 0 : 3.06 : 0;
    for (const [a, b] of [...cut, [22.6, 22.6]]) {
      if (a > y + 0.1) pil(x, y, a);
      y = Math.max(y, b);
    }
  }
  for (const y of [4.42, 8.82, 13.22, 17.62]) {
    let x = X0;
    while (x < X1 - 0.05) {
      const h = HOLES.find((h2) => Math.abs(h2[1] - y) < h2[2] * 0.95 && h2[0] + h2[2] * 0.95 > x + 2e-3), L = 1.4 + 2.6 * r(), e0 = h ? h[0] - h[2] * 0.95 : X1, e = Math.min(X1, x + L, e0);
      if (e - x > 0.12) {
        const d = 0.12 + 0.012 * r(), q = r() < 0.1;
        if (!q) {
          M.mat({ a: "render", b: "broken", blend: 0.18 + 0.2 * r(), grime: 0.6, tint: FT.map((v) => v * (0.86 + 0.2 * r())) });
          M.box([x + 6e-3, y, ZF - 0.04], [e - 6e-3, y + 0.19, ZF + d], { bev: 0.022, seg: 0.6 });
          M.box([x + 6e-3, y + 0.19, ZF - 0.04], [e - 6e-3, y + 0.24, ZF + d * 0.55], { bev: 0.01, seg: 1.2 });
        }
      }
      x = h && e >= e0 - 0.01 ? h[0] + h[2] * 0.95 : e;
    }
  }
  M.mat({ a: "render", b: "broken", blend: 0.2, grime: 0.6, tint: FT });
  M.box([X0, 22.35, ZF - 0.04], [X1 + 0.12, 22.62, ZF + 0.2], { bev: 0.03, seg: 1.2 });
  M.box([X0, 22.62, ZF - 0.04], [X1 + 0.22, 22.9, ZF + 0.36], { bev: 0.04, seg: 1.2 });
  for (let i = 0; i < 48; i++) {
    const x = X0 + 0.4 + i * 0.78;
    M.box([x, 22.18, ZF - 0.03], [x + 0.2, 22.36, ZF + 0.17], { bev: 0.01 });
  }
  M.mat({ a: "ashlar", b: "broken", blend: 0.18, grime: 0.75, wet: 0.06, tint: [0.31, 0.3, 0.285] });
  for (let x = 32.4; x < X1 - 0.2; ) {
    const w = Math.min(X1 - x, 0.9 + 0.7 * r());
    if (!(x > 34 && x < 38) && !(x > 45 && x < 48)) M.box([x + 8e-3, 0, ZF - 0.03], [x + w - 8e-3, 0.62 + 0.03 * r(), ZF + 0.1 + 0.02 * r()], { bev: 0.022, seg: 0.5 });
    x += w;
  }
  for (const h of HOLES) {
    const [hx, hy, hr, s] = h, q = rng(s * 77), N = 44, P2 = (a) => {
      const R2 = holeR(h, a);
      return [hx + Math.cos(a) * R2, hy + Math.sin(a) * R2];
    }, in1 = [], in2 = [];
    M.mat({ a: "redbrick", b: "broken", blend: 0.35, grime: 0.6, tint: [0.36, 0.33, 0.3] });
    const b0 = M.nv;
    for (let i = 0; i <= N; i++) {
      const a = i / N * 2 * PI9, [x, y] = P2(a), k = 0.9 - 0.1 * hash2(i, s), x2 = hx + (x - hx) * k, y2 = hy + (y - hy) * k, k3 = k - 0.1 - 0.08 * hash2(i, s, 3), x3 = hx + (x - hx) * k3, y3 = hy + (y - hy) * k3, c = Math.cos(a), d = Math.sin(a);
      M.v(x, y, ZF - 0.012, -c * 0.5, -d * 0.5, 0.8, a * hr, 0, 0.95, { blend: 0.2 });
      M.v(x2, y2, ZF - 0.1 - 0.03 * hash2(i, s, 5), -c * 0.7, -d * 0.7, 0.5, a * hr, 0.12, 0.6, { blend: 0.5 });
      M.v(x3, y3, 54.145, -c * 0.8, -d * 0.8, 0.3, a * hr, 0.26, 0.25, { tint: [0.14, 0.12, 0.11] });
    }
    for (let i = 0; i < N; i++) for (let k = 0; k < 2; k++) {
      const a = b0 + i * 3 + k;
      M.quad(a, a + 1, a + 4, a + 3);
    }
    M.mat({ a: "char", grime: 1, tint: [0.02, 0.019, 0.021] });
    const c0 = M.v(hx, hy, 54.14, 0, 0, 1, 0, 0), rg = [];
    for (let i = 0; i < N; i++) {
      const [x, y] = P2(i / N * 2 * PI9);
      rg.push(M.v(x, y, 54.14, 0, 0, 1, x, y));
    }
    for (let i = 0; i < N; i++) M.tri(c0, rg[i], rg[(i + 1) % N]);
    for (let i = 0; i < 34 * hr; i++) {
      const a = q() * 2 * PI9, [x, y] = P2(a), k = 0.84 + 0.2 * q(), t = 0.3 + 0.16 * q(), bx = hx + (x - hx) * k, by = Math.round((hy + (y - hy) * k) / 0.066) * 0.066;
      M.mat({ a: "redbrick", b: "plaster", blend: 0.1 + 0.3 * q(), grime: 0.55, tint: [t * 1.05, t * 0.96, t * 0.88] });
      M.xf(TRS2(bx, by, ZF - 0.08 + 0.07 * q(), (q() - 0.5) * 0.35, (q() - 0.5) * 0.12, (q() - 0.5) * 0.16), () => M.box([-0.11, -0.029, -0.055], [0.11, 0.029, 0.055], { bev: 7e-3 }));
    }
    M.mat({ a: "rust", grime: 0.4, tint: [0.34, 0.25, 0.2] });
    for (let i = 0; i < 4 * hr; i++) {
      const a = 0.5 + q() * 2.2, [x, y] = P2(a);
      M.tube([[x, y, ZF - 0.1], [x - (x - hx) * 0.25, y - 0.12, ZF + 0.05 + 0.12 * q()], [x - (x - hx) * 0.45 + 0.1 * (q() - 0.5), y - 0.35 - 0.3 * q(), ZF + 0.12 + 0.2 * q()]], 8e-3, 4);
    }
  }
  const pock = (x, y, s, sd) => {
    if (inWin(x, y, 0.1) || shopCut(x, y) || holeOf(x, y)?.[1] < 0.05) return;
    const z = ZF + 0.012 - 0.026 * peel(x, y) + 8e-3, n = 9, b = M.nv + 1;
    M.mat({ a: "broken", grime: 0.2, tint: [0.47, 0.44, 0.39] });
    M.v(x, y, z - 4e-3, 0, 0, 1, x, y, 0.22);
    for (const [k, ao, nn] of [[0.45, 0.45, 0.9], [1, 0.95, 0.55]]) for (let i = 0; i < n; i++) {
      const a = i / n * 2 * PI9, R2 = s * k * (0.75 + 0.5 * hash2(i, sd));
      M.v(x + Math.cos(a) * R2, y + Math.sin(a) * R2, z + (k < 1 ? 0 : -6e-3), -Math.cos(a) * nn, -Math.sin(a) * nn, 0.8, x + Math.cos(a) * R2 * 2, y + Math.sin(a) * R2 * 2, ao);
    }
    for (let i = 0; i < n; i++) {
      const j = (i + 1) % n;
      M.tri(b - 1, b + i, b + j);
      M.quad(b + i, b + n + i, b + n + j, b + j);
    }
  };
  for (let k = 0; k < 26; k++) {
    const c = WX[r() * 6 | 0] + (r() - 0.5) * 3.4, y = WY[r() * 3 | 0] + 0.2 + 1.6 * r(), n = 5 + (r() * 9 | 0), sl = (r() - 0.5) * 0.5;
    for (let i = 0; i < n; i++) pock(c + (i - n / 2) * (0.26 + 0.2 * r()), y + (i - n / 2) * 0.22 * sl + (r() - 0.5) * 0.24, 0.035 + 0.055 * r() * r() + 0.01, k * 50 + i);
  }
  for (let i = 0; i < 120; i++) pock(33 + r() * 31, 0.8 + r() * r() * 13, 0.03 + 0.06 * r() * r(), 5e3 + i);
  const pipe = (x, Y, bad) => {
    M.mat({ a: "rust", b: "paint", blend: 0.45, grime: 0.5, tint: [0.25, 0.25, 0.24] });
    const z = ZF + 0.19;
    M.box([x - 0.17, 21.75, z - 0.1], [x + 0.17, 22.1, z + 0.12], { bev: 0.03 });
    M.tube([[x, 21.8, z], [x, Y, z]], 0.062, 9);
    if (bad) {
      M.tube([[x, Y - 0.12, z + 0.02], [x + 0.18, Y - 1.1, z + 0.1], [x + 0.52, Y - 2.3, z + 0.16]], 0.06, 9);
      M.tube([[x, 2.4, z], [x, 0.45, z], [x + 0.02, 0.25, z + 0.1], [x + 0.02, 0.16, z + 0.26]], 0.062, 9);
    } else M.tube([[x, 0.5, z], [x, 0.28, z + 0.04], [x, 0.16, z + 0.24]], 0.062, 9);
    for (let y = bad ? Y + 0.6 : 1.6; y < 21.5; y += 2.1) {
      M.lathe([[0.062, -0.05], [0.082, -0.05], [0.082, 0.05], [0.062, 0.05]], 9, { x, y, z });
      M.box([x - 0.11, y - 0.018, ZF - 0.02], [x + 0.11, y + 0.018, z + 0.01], { bev: 0 });
    }
  };
  pipe(33.35, 7.2, true);
  pipe(49.55, 0.5, false);
  pipe(63.05, 0.5, false);
  const iron = { a: "rust", b: "paint", blend: 0.25, grime: 0.5, tint: [0.2, 0.185, 0.175] }, bal = (cx, y, w, bad) => {
    M.mat(iron);
    const z0 = ZF - 0.02, z1 = ZF + 1.02;
    for (let i = 0; i <= 8; i++) {
      const z = lerp5(z0 + 0.08, z1, i / 8);
      if (bad && i > 5) continue;
      M.box([cx - w, y - 0.02, z - 0.045], [cx + w, y + 0.012, z + 0.045], { bev: 0 });
    }
    for (const x of [cx - w, cx - w * 0.33, cx + w * 0.33, cx + w]) {
      M.box([x - 0.03, y - 0.1, z0], [x + 0.03, y - 0.02, z1], { bev: 4e-3 });
      M.tube([[x, y - 0.85, ZF], [x, y - 0.5, ZF + 0.42], [x, y - 0.1, z1 - 0.12]], 0.02, 5);
    }
    const top = (x, z, k) => [x + (bad ? 0.16 * Math.sin(k * 2.1) : 0), y + 1 - (bad ? 0.22 * Math.pow(Math.sin(k * 1.3), 2) : 0), z + (bad ? 0.2 * Math.max(0, Math.sin(k * 1.7)) : 0)], R2 = [];
    const pts = [[cx - w, z0 + 0.05], [cx - w, z1]];
    for (let i = 1; i <= 6; i++) pts.push([lerp5(cx - w, cx + w, i / 6), z1]);
    pts.push([cx + w, z0 + 0.05]);
    pts.forEach(([x, z], k) => R2.push(top(x, z, k)));
    M.tube(R2, 0.022, 6);
    M.tube(R2.map((p) => [p[0], p[1] - 0.45, p[2] * 0.98 + z1 * 0.02]), 0.012, 5);
    for (let k = 0; k < R2.length - 1; k++) for (let i = 0; i < 5; i++) {
      const t = (i + 0.5) / 5, a = R2[k], b = R2[k + 1], p = [0, 1, 2].map((q) => lerp5(a[q], b[q], t)), qx = lerp5(pts[k][0], pts[k + 1][0], t), qz = lerp5(pts[k][1], pts[k + 1][1], t);
      if (bad && hash2(k, i, y | 0) < 0.22) continue;
      M.tube([[qx, y, qz], p], 75e-4, 4, { cap: false });
    }
  };
  bal(43.5, 9.02, 1.35, true);
  bal(43.5, 13.42, 1.35, false);
  bal(43.5, 17.82, 1.35, false);
  bal(54.3, 13.42, 1.2, false);
  bal(32.75, 13.42, 1.15, true);
  const lad = (x, z, y0, y1, dx) => {
    M.mat(iron);
    for (const s of [-0.24, 0.24]) M.tube([[x + s, y0, z], [x + s + dx, y1, z - 0.35]], 0.02, 5);
    const n = Math.round((y1 - y0) / 0.3);
    for (let i = 1; i < n; i++) M.tube([[x - 0.24 + dx * i / n, lerp5(y0, y1, i / n), z - 0.35 * i / n], [x + 0.24 + dx * i / n, lerp5(y0, y1, i / n), z - 0.35 * i / n]], 0.011, 4, { cap: false });
  };
  lad(43, ZF + 0.85, 13.5, 17.8, 0.9);
  lad(43.9, ZF + 0.85, 9.6, 13.4, -0.8);
  M.xf(TRS2(44.3, 8.9, ZF + 0.8, 0, 0.1, 0.28), () => {
    M.mat(iron);
    for (const s of [-0.24, 0.24]) M.tube([[s, 0, 0], [s, -2.9, 0]], 0.02, 5);
    for (let i = 1; i < 9; i++) M.tube([[-0.24, -i * 0.31, 0], [0.24, -i * 0.31, 0]], 0.011, 4, { cap: false });
  });
  M.mat(iron);
  M.box([38, 20.9, ZF - 0.05], [38.2, 20.93, ZF + 1.9], { bev: 0 });
  M.box([38, 21.1, ZF - 0.05], [38.2, 21.13, ZF + 1.9], { bev: 0 });
  M.box([38.085, 20.9, ZF - 0.05], [38.115, 21.12, ZF + 1.9], { bev: 0 });
  M.tube([[38.1, 21.9, ZF], [38.1, 21.12, ZF + 1.6]], 0.018, 5);
  M.xf(TRS2(38.1, 20.72, ZF + 1.6, PI9 / 2), () => M.lathe([[0, -0.05], [0.14, -0.05], [0.11, 0], [0.14, 0.05], [0, 0.05]], 14));
  M.tube([[38.1, 20.6, ZF + 1.6], [38.12, 17.6, ZF + 1.6], [38.16, 16, ZF + 1.58]], 0.014, 5);
  M.tube([[38.16, 16, ZF + 1.58], [38.26, 15.85, ZF + 1.58], [38.22, 15.7, ZF + 1.58], [38.1, 15.76, ZF + 1.58]], 0.02, 5);
  const sign2 = (x, y0, y1, w) => {
    M.mat(iron);
    for (const z of [ZF + 0.28, ZF + 0.28 + w]) M.tube([[x, y0, z], [x, y1, z]], 0.03, 5);
    for (let i = 0; i <= 5; i++) {
      const y = lerp5(y0, y1, i / 5);
      M.tube([[x, y, ZF - 0.02], [x, y, ZF + 0.28 + w]], 0.018, 5);
    }
    M.tube([[x, y1 + 0.7, ZF], [x, y1, ZF + 0.28 + w]], 0.012, 4);
    for (let i = 0; i < 9; i++) {
      const a = lerp5(y0, y1, i / 9), b = lerp5(y0, y1, (i + 1) / 9);
      if (hash2(i, x | 0, 3) < 0.34) continue;
      const t = hash2(i, x | 0, 8) < 0.4 ? 0.1 : 0.24 + 0.08 * hash2(i, x | 0, 5);
      M.mat({ a: hash2(i, x | 0, 8) < 0.4 ? "char" : "plank", b: "paint", blend: 0.35, grime: 0.6, tint: [t, t * 0.8, t * 0.66] });
      M.xf(TRS2(x, (a + b) / 2, ZF + 0.28 + w / 2, 0, (hash2(i, x | 0, 9) - 0.5) * 0.1, 0), () => M.box([-0.014, -(b - a) / 2 + 6e-3, -w / 2 - 0.03], [0.014, (b - a) / 2 - 6e-3, w / 2 * (hash2(i, x | 0, 6) < 0.3 ? 0.2 : 1.05)], { bev: 3e-3 }));
    }
  };
  sign2(48.3, 9.2, 13, 0.95);
  sign2(59, 9, 12, 0.8);
  const door = (cx, bad) => {
    const y1 = 3.35, w = 1.45;
    M.mat({ a: "char", grime: 1, tint: [0.022, 0.021, 0.024] });
    M.box([cx - w, 0, ZF - 0.05], [cx + w, y1, ZF + 0.024], { bev: 0 });
    M.mat({ a: "ashlar", b: "broken", blend: 0.2, grime: 0.6, tint: [0.37, 0.355, 0.33] });
    for (const s of [-1, 1]) M.box([cx + s * (w + 0.13) - 0.13, 0, ZF - 0.04], [cx + s * (w + 0.13) + 0.13, y1, ZF + 0.14], { bev: 0.02, seg: 0.7 });
    M.box([cx - w - 0.32, y1, ZF - 0.04], [cx + w + 0.32, y1 + 0.3, ZF + 0.18], { bev: 0.025, seg: 0.7 });
    for (const s of [-1, 1]) {
      const open2 = bad && s > 0;
      M.xf(open2 ? TRS2(cx + s * w, 0.02, ZF + 0.1, -1.05, 0.05, 0.07) : TRS2(cx + s * w, 0, ZF + 0.06), () => {
        for (let i = 0; i < 7; i++) {
          if (open2 && (i === 3 || i === 6)) continue;
          const t = 0.19 + 0.08 * hash2(i, cx | 0, s + 3), a = -s * i * w / 7, b = -s * (i + 1) * w / 7, top = y1 - 0.04 - (open2 ? 0.5 * hash2(i, 4) * (i > 3 ? 1 : 0.2) : 0);
          M.mat({ a: "plank", grime: 0.65, tint: [t * 0.92, t * 0.94, t * 0.86] });
          M.box([Math.min(a, b) + 4e-3, 0.05, -0.022], [Math.max(a, b) - 4e-3, top, 0.022], { bev: 5e-3, seg: 0.8 });
        }
        M.mat({ a: "rust", grime: 0.5, tint: [0.27, 0.24, 0.21] });
        for (const y of [0.45, 1.65, 2.85]) M.box([Math.min(0, -s * w * 0.92), y - 0.045, 0.022], [Math.max(0, -s * w * 0.92), y + 0.045, 0.034], { bev: 3e-3 });
        M.mat({ a: "timber", grime: 0.6, tint: [0.24, 0.22, 0.19] });
        M.xf(TRS2(-s * w / 2, 1.65, 0.03, 0, 0, s * 0.98), () => M.box([-1.35, -0.05, 0], [1.35, 0.05, 0.022], { bev: 4e-3 }));
      });
    }
    M.mat(iron);
    for (const x of [cx - w - 0.1, cx, cx + w + 0.1]) {
      M.tube([[x, y1 + 0.62, ZF], [x, y1 + 0.55, ZF + 1.25]], 0.022, 5);
      M.tube([[x, y1 + 1.25, ZF], [x, y1 + 0.55, ZF + 1.2]], 0.012, 4);
    }
    for (const z of [0.45, 0.85, 1.25]) M.tube([[cx - w - 0.15, y1 + 0.6 - 0.05 * z, ZF + z], [cx + w + 0.15, y1 + 0.6 - 0.05 * z + (bad ? -0.12 : 0), ZF + z]], 0.014, 4);
    for (let i = 0; i < 6; i++) {
      if (hash2(i, cx | 0, 31) < (bad ? 0.55 : 0.3)) continue;
      M.mat({ a: "rust", b: "paint", blend: 0.3, grime: 0.6, tint: [0.26, 0.21, 0.18] });
      const x = cx - w - 0.1 + i * 0.51;
      M.xf(TRS2(x + 0.25, y1 + 0.62, ZF + 0.63, 0, 0.055, (hash2(i, 2) - 0.5) * 0.1), () => M.box([-0.26, 0, -0.62], [0.26, 0.012, 0.64 * (0.6 + 0.4 * hash2(i, 8))], { bev: 0 }));
    }
  };
  door(46.45, true);
  door(57.1, false);
  for (const cx of [40.7, 51.9, 61.7]) {
    M.mat({ a: "char", grime: 1, tint: [0.024, 0.023, 0.026] });
    M.box([cx - 0.55, 1.55, ZF - 0.05], [cx + 0.55, 2.65, ZF + 0.024], { bev: 0 });
    M.mat({ a: "ashlar", b: "broken", blend: 0.2, grime: 0.6, tint: [0.38, 0.365, 0.335] });
    M.box([cx - 0.7, 1.42, ZF - 0.04], [cx + 0.7, 1.55, ZF + 0.17], { bev: 0.02 });
    M.box([cx - 0.7, 2.65, ZF - 0.04], [cx + 0.7, 2.82, ZF + 0.11], { bev: 0.02 });
    for (const s of [-1, 1]) M.box([cx + s * 0.62 - 0.07, 1.55, ZF - 0.04], [cx + s * 0.62 + 0.07, 2.65, ZF + 0.09], { bev: 0.012 });
    M.mat(iron);
    for (let i = 0; i < 7; i++) {
      const x = cx - 0.45 + i * 0.15;
      M.tube([[x, 1.55, ZF + 0.06], [x + (hash2(i, cx | 0) < 0.3 ? 0.05 : 0), 2.1, ZF + 0.06], [x, 2.65, ZF + 0.06]], 0.011, 5, { cap: false });
    }
  }
  return M;
}
function street3() {
  const M = new Mesh2(), r = rng(9917);
  const spread = (cx, cz, rx, rz, n, s0) => {
    for (let i = 0; i < n; i++) {
      const a = r() * 2 * PI9, q = Math.sqrt(r()) * (0.4 + 0.6 * r());
      strew(M, cx + Math.cos(a) * rx * q, 4e-3 + 0.1 * Math.pow(1 - q, 2) * r(), cz + Math.sin(a) * rz * q, r, 0.06, { s: s0 * (0.4 + r() * 0.9) });
    }
  };
  for (const [x, z, rx, rz, n] of [[43.6, 56, 2.8, 1.4, 90], [54.2, 56.2, 2.4, 1.5, 70], [60.6, 55.9, 2.2, 1.3, 60], [33.6, 58.6, 1.7, 1, 30], [38.2, 56.4, 2, 1.1, 40], [48.9, 56, 1.7, 1.1, 40]]) spread(x, z, rx, rz, n, 1.05);
  pile(M, 41.7, 54.5, 45.4, 56, 0.85, 83, { flat: true, n: 30 });
  pile(M, 58.9, 54.5, 62.6, 55.8, 0.62, 84, { flat: true, n: 20 });
  for (const [x, y, z, w, h, ya, ti, ro, sd] of [[43, 0.55, 55.6, 1.25, 0.85, 0.5, -0.9, 0.2, 1], [44.6, 0.45, 56.3, 0.95, 0.7, -0.7, -1.15, -0.25, 2], [42.2, 0.24, 56.9, 0.75, 0.6, 1.9, -1.3, 0.1, 3], [54, 0.55, 55.9, 1.1, 0.8, -0.3, -0.8, 0.3, 4], [55.1, 0.22, 56.9, 0.8, 0.6, 0.9, -1.35, 0, 5], [60.4, 0.46, 55.8, 1, 0.8, 0.3, -0.95, -0.2, 6], [37.4, 0.38, 56.1, 0.9, 0.7, -0.5, -1, 0.25, 7], [50.9, 0.2, 57, 0.7, 0.5, 2.2, -1.4, 0, 8]]) M.xf(TRS2(x, y, z, ya, ti, ro), () => wallChunk(M, rng(sd * 31), { w, h, th: 0.24, lay: sd % 3 ? "redbrick" : "greybrick", plaster: 0.9, seed: sd }));
  for (const [x, z, l, ya, rz] of [[45.9, 57.3, 1.3, 0.4, 0.08], [41.2, 57.6, 0.9, 1.9, -0.1], [56.6, 57.6, 1.1, -0.5, 0.06], [36, 57.9, 0.8, 0.9, 0.1]]) {
    M.mat({ a: "render", b: "broken", blend: 0.35, grime: 0.6, tint: [0.37, 0.355, 0.33] });
    M.xf(TRS2(x, 0.12, z, ya, 0.12, rz), () => M.box([-l / 2, -0.1, -0.11], [l / 2, 0.1, 0.11], { bev: 0.03, seg: 0.25 }));
  }
  M.mat({ a: "rust", b: "paint", blend: 0.3, grime: 0.5, tint: [0.22, 0.21, 0.2] });
  for (const [x, z, ya] of [[44.7, 58, 0.8], [53.2, 57.9, -0.4]]) M.xf(TRS2(x, 0.05, z, ya, -1.45, 0.1), () => {
    for (let k = 0; k < 5; k++) M.tube([[k * 0.4 - 0.8, 0, 0], [k * 0.4 - 0.8 + 0.06 * Math.sin(k * 3), 0.9, 0.05 * Math.cos(k * 2)]], 0.014, 4);
    for (let k = 0; k < 3; k++) M.tube([[-0.8, k * 0.45, 0], [0.1, k * 0.45 + 0.05, 0.04], [0.8, k * 0.45, 0]], 0.014, 4);
  });
  for (const [x, z, ya, l] of [[47.6, 56.5, 0.3, 1.9], [48.4, 57.1, 1, 1.4], [45.6, 58.6, -0.5, 1.2]]) {
    const t = 0.22 + 0.08 * r();
    M.mat({ a: "plank", grime: 0.65, tint: [t, t * 0.9, t * 0.76] });
    M.xf(TRS2(x, 0.05, z, ya, 0.03, 0.05), () => M.box([-l / 2, -0.02, -0.11], [l / 2, 0.02, 0.11], { bev: 5e-3, seg: 0.5 }));
  }
  return M;
}
function makeQuay3(E, root, { ch }) {
  const { ctx, scene, mats, R: R2 } = E, g = new Group();
  g.name = "quay3";
  root.add(g);
  const prop = mats.prop, geo9 = (M) => wind(meshGeo(M));
  let now = false, built = false, east = null, flames = null, FL = [];
  const SW = [], t0 = performance.now();
  const phy = ctx.physics;
  const add = (ge, m, p = g, n = "", sh = true) => {
    const o = new Mesh(ge, m);
    o.name = "q3_" + n;
    o.castShadow = sh;
    o.receiveShadow = true;
    p.add(o);
    return o;
  };
  const solid = (x0, y0, z0, x1, y1, z1, surf2 = "brick") => {
    if (!phy?.reg) return;
    const A = phy.RAPIER, d = A.ColliderDesc.cuboid((x1 - x0) / 2, (y1 - y0) / 2, (z1 - z0) / 2).setTranslation((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2).setCollisionGroups(phy.mask(phy.G.STATIC, 65535)).setFriction(0.9), c = phy.world.createCollider(d);
    phy.reg(c, { id: "q3", part: "q3", g: "ch3", surf: surf2, min: [x0, y0, z0], max: [x1, y1, z1] });
  };
  const mkEast = () => {
    east = new Group();
    east.name = "east3";
    g.add(east);
    const m = ruinMat(), W = (o, x, y, z, ry) => {
      const q = wall2(o);
      q.rotateY(ry);
      q.translate(x, y, z);
      const c = add(q, m, east, "wall", false);
      c.receiveShadow = false;
      c.matrixAutoUpdate = false;
    };
    const w = -PI9 / 2;
    const A = (o, x, z0) => {
      const q = wall2(o);
      q.rotateY(-PI9 / 2);
      q.translate(x, 0, z0);
      const c = add(q, m, east, "w", false);
      c.matrixAutoUpdate = false;
    }, B = (o, x0, z) => {
      const q = wall2(o);
      q.translate(x0, 0, z);
      const c = add(q, m, east, "w", false);
      c.matrixAutoUpdate = false;
    };
    A({ w: 15, h: 8.4, seed: 11, door: 2, prof: (u) => u < 0.16 ? 0.62 + u * 2.2 : u < 0.55 ? 1 - 0.12 * Math.sin(u * 9) : lerp5(0.92, 0.34, sm8(0.55, 0.86, u)) }, 98.4, 45);
    B({ w: 9, h: 7.2, seed: 12, prof: (u) => lerp5(0.42, 1, sm8(0, 0.5, u)) }, 98.4, 60);
    B({ w: 9, h: 8.6, seed: 13, prof: (u) => lerp5(1, 0.6, u) }, 98.4, 44.8);
    A({ w: 15, h: 7, seed: 14, prof: (u) => 0.55 + 0.45 * Math.abs(Math.sin(u * 5 + 0.6)) }, 107.6, 45);
    A({ w: 16.5, h: 10.8, seed: 21, rows: [1.2, 4.7, 8], prof: (u) => u < 0.3 ? lerp5(1, 0.55, sm8(0.14, 0.3, u)) : u < 0.62 ? 0.2 : lerp5(0.3, 0.96, sm8(0.62, 0.8, u)) }, 107, 24.5);
    B({ w: 11, h: 10.4, seed: 22, rows: [1.2, 4.7, 8], prof: (u) => 1 - 0.5 * u }, 107, 41);
    A({ w: 16, h: 8, seed: 23, prof: (u) => 0.5 + 0.4 * Math.sin(u * 4.2) }, 118, 24.5);
    {
      const c = wall2({ w: 1.5, h: 14.2, th: 1.5, seed: 24, rows: [], prof: () => 1 });
      c.rotateY(-PI9 / 2);
      c.translate(113.5, 0, 33);
      add(c, m, east, "chim", false);
    }
    A({ w: 21, h: 5.2, seed: 31, rows: [0.9], win: [1.2, 2, 2.4], door: 3, prof: (u) => 0.55 + 0.4 * Math.sin(u * 7.5 + 1) * Math.sin(u * 3 + 0.4) + 0.2 }, 97, 2);
    B({ w: 12, h: 5.6, seed: 32, rows: [0.9], prof: (u) => 0.9 - 0.4 * u }, 97, 23);
    A({ w: 20, h: 4.2, seed: 33, rows: [0.9], prof: (u) => 0.7 + 0.2 * Math.sin(u * 8) }, 106, 2);
    for (const [x, z, ww, h, s] of [[128, 42, 20, 9.5, 41], [133, 14, 24, 12, 42], [126, -14, 22, 8, 43], [138, 56, 16, 11, 44]]) A({ w: ww, h, seed: s, rows: [1.1, 4.5, 7.9], prof: (u) => 0.52 + 0.42 * Math.abs(Math.sin(u * 4.1 + s)) }, x, z);
    const M = new Mesh2(), r = rng(77);
    const hill = (x0, z0, x1, z1, h, s) => {
      const nx = 16, nz2 = Math.max(8, Math.round((z1 - z0) / 0.8)), b = M.nv;
      M.mat({ a: "rubble" });
      for (let j = 0; j <= nz2; j++) for (let i = 0; i <= nx; i++) {
        const u = i / nx, v = j / nz2, e = Math.min(1, 4 * u * (1 - u) * 1.3) * Math.min(1, 6 * v * (1 - v)), x = lerp5(x0, x1, u), z = lerp5(z0, z1, v);
        M.v(x, h * e * (0.45 + 0.9 * fbm(x * 0.5 + s, z * 0.5, s, 3)) + (r() - 0.5) * 0.22 * e - 0.05, z, 0, 1, 0, u * 8, v * 8);
      }
      for (let j = 0; j < nz2; j++) for (let i = 0; i < nx; i++) {
        const a = b + j * (nx + 1) + i;
        M.quad(a, a + nx + 1, a + nx + 2, a + 1);
      }
    };
    hill(93.5, 43, 100, 61, 1.6, 1);
    hill(102, 28, 110, 38, 3.6, 2);
    hill(93, 1, 99, 24, 1.2, 3);
    hill(99, 45, 107, 60, 1.9, 4);
    const beam2 = (x, y, z, l, ry, rz, t = 0.18) => {
      M.mat({ a: "char" });
      M.xf(TRS2(x, y, z, ry, 0, rz), () => M.box([-l / 2, -t / 2, -t / 2], [l / 2, t / 2, t / 2], { bev: 0 }));
    };
    for (let i = 0; i < 9; i++) beam2(103, 4.1 + 0.25 * r(), 46.5 + i * 1.55, 8 + r(), (r() - 0.5) * 0.12, i % 3 === 0 ? (r() - 0.2) * 0.75 : (r() - 0.5) * 0.08);
    for (let i = 0; i < 6; i++) beam2(112 + r() * 3, 2.6 + r() * 3, 27 + i * 2.2, 5 + 3 * r(), r() * 2, (r() - 0.5) * 1.3);
    for (let i = 0; i < 8; i++) beam2(101.5, 3 + 0.5 * r(), 4 + i * 2.3, 8, (r() - 0.5) * 0.2, (r() - 0.5) * 0.55);
    for (let i = 0; i < 5; i++) beam2(96 + r() * 3, 0.9, 46 + i * 3, 3 + r() * 2, r() * 3, 0.3 + r() * 0.5, 0.14);
    for (let i = 0; i < 4; i++) beam2(98.6, 7.2, 46.8 + i * 1.7, 0.5, 0, 0, 0.1);
    M.mat({ a: "timber" });
    const pole = (x, z, h, lx, lz) => {
      M.tube([[x, -0.3, z], [x + lx * h, h, z + lz * h]], 0.11, 6);
      const c = [x + lx * h * 0.93, h * 0.93, z + lz * h * 0.93];
      M.xf(TRS2(c[0], c[1], c[2], 0.2, 0, 0), () => M.box([-0.05, -0.05, -0.8], [0.05, 0.05, 0.8], { bev: 0 }));
      return c;
    };
    const p0 = pole(92.5, 61.2, 7.6, 0.03, -0.05), p1 = pole(93.8, 42, 7.2, -0.02, 0.16), p2 = pole(95, 25.5, 7.4, 0.05, -0.09);
    const line = (a, b, s) => {
      const Z = [];
      for (let i = 0; i <= 10; i++) {
        const t = i / 10;
        Z.push([lerp5(a[0], b[0], t), lerp5(a[1], b[1], t) - s * 4 * t * (1 - t), lerp5(a[2], b[2], t)]);
      }
      M.tube(Z, 0.018, 3, { cap: false });
    };
    line(p0, p1, 1.6);
    line(p1, p2, 2.6);
    line(p2, [97, 0.4, 14], 0.4);
    const ge = geo9(M);
    ge.computeVertexNormals();
    add(ge, m, east, "bits", false);
    flames = makeFlames([{ p: [103, 0.6, 48.5], h: 6.4, w: 2.6, b: 0.6 }, { p: [104.5, 0.6, 56], h: 5, w: 2.4, b: 0.8 }, { p: [101.2, 3.2, 51.5], h: 2.6, w: 1.3, b: 3.4 }, { p: [112, 0.6, 31], h: 7.4, w: 3, b: 1.4 }, { p: [111, 0.6, 37], h: 4.2, w: 1.8, b: 1.6 }, { p: [101, 0.4, 8], h: 3.6, w: 2, b: 0.4 }, { p: [101.5, 0.4, 17], h: 4.6, w: 2.6, b: 0.4 }, { p: [119, 0.6, 10], h: 7, w: 3.4, b: 0.6 }, { p: [122, 0.6, 46], h: 6.5, w: 3, b: 0.6 }, { p: [95.4, 0.5, 41.5], h: 1.5, w: 0.8, b: 0.4 }, { p: [94.6, 0.4, 58.4], h: 1.2, w: 0.7, b: 0.5 }], { per: 6, soft: true });
    flames.K.value = 0.62;
    east.add(flames);
  };
  const crater = (M, x, z, R0, seed) => {
    const r = rng(seed), b = M.nv, n = 30, m = 9;
    for (let i = 0; i <= n; i++) for (let j = 0; j <= m; j++) {
      const a = i / n * 2 * PI9, v = j / m, rr = R0 * v * (1 + 0.16 * (fbm(Math.cos(a) * 1.4 + seed, Math.sin(a) * 1.4, seed, 2) - 0.5) * 2), rim = Math.exp(-Math.pow((v - 0.66) / 0.17, 2)), y = 0.01 + 0.17 * rim * (0.55 + 0.9 * fbm(Math.cos(a) * 2.2 + seed, Math.sin(a) * 2.2 + v, seed + 3, 2)) * (v < 1 ? 1 : 0) + 4e-3, dk = 1 - sm8(0.25, 0.62, v);
      M.mat({ a: "dirt", b: "rubble", blend: 0.35 + 0.4 * rim, grime: 0.35 + 0.6 * dk, wet: 0.75 * dk, tint: [0.62 - 0.3 * dk, 0.58 - 0.3 * dk, 0.54 - 0.3 * dk] });
      M.v(x + Math.cos(a) * rr, v > 0.99 ? -0.01 : y, z + Math.sin(a) * rr, 0, 1, 0, rr * Math.cos(a), rr * Math.sin(a), lerp5(1, 0.55, dk));
    }
    for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) {
      const a = b + i * (m + 1) + j;
      M.quad(a, a + m + 1, a + m + 2, a + 1);
    }
    for (let i = 0; i < 46 * R0; i++) {
      const a = r() * 6.283, d = R0 * (0.55 + 0.75 * r() * r() + 0.15 * r());
      strew(M, x + Math.cos(a) * d, 0.05 * Math.exp(-Math.pow((d / R0 - 0.66) / 0.2, 2)), z + Math.sin(a) * d, r, 0.07, { s: 0.45 + r() * 0.65 });
    }
  };
  const cart = (M, x, z, yaw) => M.xf(TRS2(x, 0.62, z, yaw, 0, 1.18), () => {
    M.mat({ a: "plank", grime: 0.6, tint: [0.46, 0.41, 0.35] });
    for (let i = 0; i < 6; i++) if (i !== 4) M.box([-1, -0.02, -0.46 + i * 0.158], [0.85 - 0.3 * hash2(i, 3), 0.012, -0.315 + i * 0.158], { bev: 4e-3 });
    M.mat({ a: "timber", grime: 0.6, tint: [0.42, 0.36, 0.29] });
    for (const s of [-1, 1]) M.box([-1.1, -0.1, s * 0.44 - 0.035], [1.75, -0.02, s * 0.44 + 0.035], { bev: 6e-3 });
    M.box([-1, -0.09, -0.46], [-0.92, -0.02, 0.46]);
    M.box([0.5, -0.09, -0.46], [0.58, -0.02, 0.46]);
    for (const s of [-1, 1]) M.xf(TRS2(-0.15, -0.14, s * 0.58, 0, PI9 / 2), () => {
      M.mat({ a: "timber", grime: 0.6, tint: [0.4, 0.33, 0.27] });
      M.lathe([[0.53, -0.028], [0.6, -0.028], [0.6, 0.028], [0.53, 0.028], [0.53, -0.028]], 28);
      M.mat({ a: "rust", grime: 0.4, tint: [0.36, 0.3, 0.26] });
      M.lathe([[0.6, -0.024], [0.612, -0.024], [0.612, 0.024], [0.6, 0.024]], 28);
      M.mat({ a: "timber", grime: 0.6, tint: [0.4, 0.33, 0.27] });
      M.lathe([[0, -0.07], [0.08, -0.07], [0.08, 0.07], [0, 0.07]], 12);
      for (let k = 0; k < 10; k++) {
        if (k === 3 && s > 0) continue;
        const a = k / 10 * 6.283;
        M.tube([[Math.cos(a) * 0.07, 0, Math.sin(a) * 0.07], [Math.cos(a) * 0.54, 0, Math.sin(a) * 0.54]], 0.017, 5, { cap: false });
      }
    });
  });
  const knife = (M, x, z0, z1, seed) => {
    const r = rng(seed);
    M.mat({ a: "timber", grime: 0.55, tint: [0.4, 0.34, 0.27] });
    M.tube([[x, 0.72, z0], [x + 0.02, 0.7, (z0 + z1) / 2], [x - 0.01, 0.73, z1]], 0.045, 7);
    for (const z of [z0 + 0.18, (z0 + z1) / 2, z1 - 0.18]) for (const s of [-1, 1]) M.tube([[x - s * 0.56, -0.02, z + s * 0.03], [x + s * 0.4, 1.22, z + s * 0.05]], 0.042, 6);
    M.mat({ a: "rust", grime: 0.35, tint: [0.52, 0.44, 0.38] });
    const run = (P2, k = 3) => {
      M.tube(P2, 42e-4, k, { cap: false });
      for (let i = 1; i < P2.length - 1; i++) if (i % 2) {
        const p = P2[i];
        for (const s of [0, 1]) {
          const a = r() * 6.28, b = r() * 3;
          M.tube([[p[0] - Math.cos(a) * 0.03, p[1] - 0.03 * Math.sin(b), p[2] - Math.sin(a) * 0.03], [p[0] + Math.cos(a) * 0.03, p[1] + 0.03 * Math.sin(b), p[2] + Math.sin(a) * 0.03]], 32e-4, 3, { cap: false });
        }
      }
    };
    for (const [dx, y] of [[-0.42, 0.18], [-0.3, 0.4], [-0.16, 0.62], [0.38, 0.26], [0.3, 0.48], [0.2, 0.95], [-0.1, 1.02], [0.36, 1.12], [-0.36, 1.1]]) {
      const P2 = [];
      const n = Math.round((z1 - z0) / 0.13);
      for (let i = 0; i <= n; i++) {
        const t = i / n;
        P2.push([x + dx + (r() - 0.5) * 0.05, y + (r() - 0.5) * 0.05 - 0.05 * Math.sin(t * PI9 * 2) * (dx > 0 ? 1 : -1), lerp5(z0 + 0.05, z1 - 0.05, t)]);
      }
      run(P2);
    }
    const Q = [];
    for (let i = 0; i <= 90; i++) {
      const t = i / 90, a = t * PI9 * 2 * 9;
      Q.push([x + Math.cos(a) * (0.34 + 0.05 * Math.sin(i)), 0.74 + Math.sin(a) * 0.34, lerp5(z0, z1, t)]);
    }
    run(Q);
  };
  const mkRoad = () => {
    const M = new Mesh2(), r = rng(515);
    crater(M, 29.2, 59.6, 1.5, 3);
    crater(M, 43.6, 60.4, 1.15, 5);
    crater(M, 55, 58.6, 1.7, 7);
    crater(M, 36.2, 57.2, 0.9, 9);
    pile(M, 33.6, 54.2, 38.8, 55.5, 0.75, 81, { flat: true, n: 22 });
    pile(M, 49.5, 54.2, 55.8, 55.9, 1.05, 82, { flat: true, n: 22 });
    solid(33.6, 0, 54, 38.8, 0.6, 55.3);
    solid(49.5, 0, 54, 55.8, 0.85, 55.6);
    for (let i = 0; i < 230; i++) {
      const x = 18 + r() * 49, z = r() < 0.45 ? 64.4 + r() * 0.9 : 55.5 + r() * 9.4;
      if (z > 62.2 && z < 64.5 && r() < 0.6) continue;
      strew(M, x, 4e-3, z, r, 0.03, { s: 0.35 + r() * 0.6 });
    }
    for (const [x, z, s] of [[24.1, 64.95, 0.5], [40.8, 65, 0.55], [51.9, 64.9, 0.45], [53.2, 64.75, 0.6]]) for (let i = 0; i < 16; i++) strew(M, x + (r() - 0.5) * 1.1, 4e-3 + 0.1 * r() * r(), z + (r() - 0.5) * 0.6, r, 0.05, { s: s * (0.6 + r() * 0.8) });
    cart(M, 47.2, 58.1, 0.55);
    loose3(M, [[48.6, 58.9, 0.4], [48.95, 58.2, 1.7, { k: 4 }], [47.9, 59.5, 2.4], [48.5, 59.35, 0.9, { y: null }]], 0, 71, 1);
    solid(46, 0, 57.3, 48.6, 1.1, 59, "wood");
    solid(48.3, 0, 58, 49.4, 0.4, 59.6, "sack");
    M.mat({ a: "timber", grime: 0.6, tint: [0.34, 0.28, 0.22] });
    M.tube([[58.6, 0.1, 61.6], [56.2, 1.05, 58.2], [53.4, 2.15, 54.6]], 0.115, 9);
    M.xf(TRS2(57.75, 0.5, 60.4, -0.62, 0, 0.1), () => {
      M.box([-0.95, -0.05, -0.05], [0.95, 0.05, 0.05], { bev: 0.01 });
    });
    M.mat({ a: "paint", grime: 0.5, tint: [0.4, 0.37, 0.33] });
    for (const s of [-0.8, -0.45, 0.45, 0.8]) M.lathe([[0, 0], [0.035, 0], [0.045, 0.05], [0.03, 0.08], [0.035, 0.11], [0, 0.12]], 8, { x: 57.75 + s * 0.81, y: 0.55, z: 60.4 + s * 0.58 });
    M.mat({ a: "char", tint: [0.12, 0.12, 0.12] });
    for (const [a, b, k] of [[[58.4, 0.6, 60.9], [63.5, 0.03, 59.2], 1], [[57.1, 0.6, 59.9], [51.6, 0.03, 61], 2], [[58.2, 0.6, 60.75], [62, 0.02, 61.9], 3]]) {
      const Z = [];
      for (let i = 0; i <= 14; i++) {
        const t = i / 14;
        Z.push([lerp5(a[0], b[0], t) + 0.25 * Math.sin(t * 7 + k) * t, Math.max(0.012, lerp5(a[1], b[1], Math.min(1, t * 2.2))), lerp5(a[2], b[2], t) + 0.35 * Math.sin(t * 5 + k * 2) * t]);
      }
      M.tube(Z, 8e-3, 4, { cap: false });
    }
    solid(53.2, 0, 54.4, 55, 2, 56.4, "wood");
    solid(55, 0, 56.4, 57, 1.05, 59, "wood");
    solid(57, 0, 59, 58.7, 0.5, 61.6, "wood");
    knife(M, 66.4, 56.2, 59.4, 4);
    knife(M, 66.9, 59.9, 63, 5);
    solid(65.9, 0, 56.2, 66.9, 1.2, 59.4, "wood");
    solid(66.4, 0, 59.9, 67.4, 1.2, 63, "wood");
    barrel(M, 65.2, 0, 55.6, {});
    crate2(M, 64.9, 0, 56.6, 0.62, 0.48, 0.44, 0.3, { c: 0.4 });
    const o = add(geo9(M), prop, g, "road");
    o.castShadow = true;
    return M.tris;
  };
  const mkBreak = () => {
    const M = new Mesh2(), r = rng(61);
    const block = (x, y, z, a, b, c, ry, rx, rz, s) => {
      M.mat({ a: "board", b: "broken", blend: 0.1, grime: 0.62, dust: 0.1, tint: [0.4, 0.385, 0.355] });
      const st = M.nv;
      M.box([-a / 2, -b / 2, -c / 2], [a / 2, b / 2, c / 2], { bev: 0.022, seg: 0.07 });
      const A = M.pos.a, T = TRS2(x, y, z, ry, rx, rz), cut = [];
      for (let i = 0; i < 6; i++) {
        const n = [r() < 0.5 ? -1 : 1, r() < 0.6 ? 1 : -1, r() < 0.5 ? -1 : 1].map((v) => v * (0.35 + r() * 0.65)), l = Math.hypot(...n);
        for (let k = 0; k < 3; k++) n[k] /= l;
        const R3 = Math.abs(n[0]) * a / 2 + Math.abs(n[1]) * b / 2 + Math.abs(n[2]) * c / 2;
        cut.push([n, R3 - 0.03 - 0.1 * r()]);
      }
      for (let i = st; i < M.nv; i++) {
        const p = [A[i * 3], A[i * 3 + 1], A[i * 3 + 2]];
        for (const [n, D7] of cut) {
          const e = p[0] * n[0] + p[1] * n[1] + p[2] * n[2] - D7 + (fbm(p[0] * 9 + s, p[1] * 9, p[2] * 9, 2) - 0.5) * 0.05;
          if (e > 0) for (let k = 0; k < 3; k++) p[k] -= n[k] * e;
        }
        const w = (fbm(p[0] * 4 + s * 3, p[1] * 4, p[2] * 4, 3) - 0.5) * 0.022;
        for (let k = 0; k < 3; k++) p[k] *= 1 + w * 2;
        A[i * 3] = T[0] * p[0] + T[4] * p[1] + T[8] * p[2] + T[12];
        A[i * 3 + 1] = T[1] * p[0] + T[5] * p[1] + T[9] * p[2] + T[13];
        A[i * 3 + 2] = T[2] * p[0] + T[6] * p[1] + T[10] * p[2] + T[14];
        const N = M.nor.a, n0 = [N[i * 4], N[i * 4 + 1], N[i * 4 + 2]];
        for (let k = 0; k < 3; k++) N[i * 4 + k] = Math.max(-127, Math.min(127, Math.round(T[k] * n0[0] + T[4 + k] * n0[1] + T[8 + k] * n0[2])));
      }
    };
    block(58.72, 0.2, 64.98, 0.86, 0.4, 0.42, 0.38, 0.1, -0.12, 1);
    block(59.05, 0.52, 65.32, 0.62, 0.34, 0.4, -0.5, 0.42, 0.3, 2);
    block(61.98, 0.17, 64.92, 0.58, 0.34, 0.4, -0.7, -0.12, 0.16, 3);
    block(58.15, 0.13, 64.55, 0.4, 0.27, 0.32, 1.2, 0.2, 0.1, 4);
    block(61.62, 0.1, 64.42, 0.3, 0.2, 0.26, 0.3, 0.1, -0.2, 5);
    block(60, -0.02, 66, 0.5, 0.3, 0.4, 0.8, 0.3, 0.1, 6);
    for (let i = 0; i < 210; i++) {
      const x = 58.2 + r() * 4.2, z = 65.25 - r() * r() * 1.15;
      if (x > 59.5 && x < 61.3 && z > 65.05) continue;
      strew(M, x, 6e-3 + 0.08 * r() * r() * (x < 59.4 || x > 61.5 ? 1 : 0.2), z, r, 0.03, { s: 0.35 + r() * 0.65 });
    }
    for (const x of [59.35, 61.48]) for (let i = 0; i < 26; i++) strew(M, x + (r() - 0.5) * 0.35, 0.08 + r() * 0.55, 65.55 + (r() - 0.5) * 0.35, r, 0.02, { s: 0.5 + r() * 0.5 });
    add(geo9(M), prop, g, "break");
  };
  const chip = () => {
    const r = rng(9);
    for (const m of ch) {
      if (m.name !== "quay") continue;
      const P2 = m.geometry.attributes.position, L0 = [];
      for (let k = 0; k < 70; k++) {
        const xc = -118 + 3.1 * k;
        if (xc < 14 || xc > 70) continue;
        const d = [r() < 0.5 ? -1 : 1, r() < 0.5 ? -1 : 1, 0.1 + 0.16 * r(), r()];
        if (d[3] < 0.22) continue;
        for (let i = 0; i < P2.count; i++) {
          const x = P2.getX(i), y = P2.getY(i), z = P2.getZ(i);
          if (Math.abs(x - xc) > 0.36 || y < 0.45 || y > 1.5 || z < 65.2 || z > 66.3) continue;
          const s = (x - xc) * d[0] * 0.62 + (z - 65.7) * d[1] * 0.35 + (y - 1.05) * 0.7 + 0.05 * Math.sin(x * 31 + z * 23), e = s - (0.2 - d[2] * 0.7);
          if (e > 0) L0.push([i, x, y, z, x - d[0] * 0.62 * e, y - 0.7 * e, z - d[1] * 0.35 * e]);
        }
      }
      if (L0.length) SW.push([P2, L0]);
    }
    for (const n of new Set(ch.filter((m) => m.name === "far").map((m) => m.geometry.attributes.position))) {
      const L0 = [];
      for (let i = 0; i < n.count; i++) {
        const x = n.getX(i), y = n.getY(i), z = n.getZ(i);
        if (x > 82 && x < 142 && z > -34 && z < 92) L0.push([i, x, y, z, x, -14, z]);
      }
      if (L0.length) SW.push([n, L0]);
    }
  };
  const mkFloat = () => {
    const m = new MeshBasicNodeMaterial({ fog: false });
    m.name = "float3";
    m.colorNode = Fn(() => {
      const N = normalize(varying(normalWorldGeometry)), P2 = positionWorld, n = texture(MACRO, P2.xz.mul(0.6).add(P2.y)).g;
      return vec4(vec3(6e-3, 52e-4, 62e-4).mul(N.y.mul(0.5).add(0.6)).add(vec3(1, 0.2, 0.07).mul(0.022).mul(N.z.negate().mul(0.6).add(N.x.mul(0.45)).add(0.1).max(0))).mul(n.mul(1.1).add(0.3)), 1);
    })();
    const K2 = { planks: (M) => {
      M.mat({ a: "plank" });
      for (const [x, z, l, a] of [[0, 0, 2.2, 0.1], [0.3, 0.32, 1.7, -0.2], [-0.5, 0.6, 1.3, 0.5]]) M.xf(TRS2(x, 0.02, z, a), () => M.box([-l / 2, -0.05, -0.1], [l / 2, 0.05, 0.1], { bev: 0 }));
    }, hull: (M) => {
      M.mat({ a: "timber" });
      const b = M.nv, n = 18, k = 8;
      for (let i = 0; i <= n; i++) for (let j = 0; j <= k; j++) {
        const u = i / n * 2 - 1, a = j / k * PI9, w = 0.62 * Math.pow(Math.max(0, 1 - Math.pow(Math.abs(u), 2.6)), 0.6);
        M.v(u * 2.5, Math.sin(a) * 0.42 * (1 - 0.25 * u * u) + 0.12 * u * u - 0.12, Math.cos(a) * w, 0, 1, 0, u, a);
      }
      for (let i = 0; i < n; i++) for (let j = 0; j < k; j++) {
        const a = b + i * (k + 1) + j;
        M.quad(a, a + k + 1, a + k + 2, a + 1);
      }
    }, crate: (M) => {
      M.mat({ a: "plank" });
      M.xf(TRS2(0, 0.02, 0, 0.4, 0.3, 0.2), () => M.box([-0.42, -0.3, -0.3], [0.42, 0.3, 0.3], { bev: 0.01 }));
    }, barrel: (M) => {
      M.mat({ a: "plank" });
      M.xf(TRS2(0, 0.05, 0, 0.3, 0, PI9 / 2), () => M.lathe([[0, -0.45], [0.24, -0.45], [0.3, -0.15], [0.3, 0.15], [0.24, 0.45], [0, 0.45]], 12));
    }, straw: (M) => {
      M.mat({ a: "burlap" });
      M.xf(TRS2(0, -0.02, 0, 0.5, 0, PI9 / 2), () => M.lathe([[0, -0.6], [0.16, -0.55], [0.2, 0], [0.17, 0.5], [0, 0.62]], 9));
    } }, r = rng(41), GE = {};
    for (const k in K2) {
      const M = new Mesh2();
      K2[k](M);
      GE[k] = geo9(M);
      GE[k].computeVertexNormals();
    }
    const kinds = ["planks", "hull", "planks", "crate", "straw", "barrel", "planks", "straw", "crate", "planks", "hull", "straw", "planks", "barrel"];
    kinds.forEach((k, i) => {
      const o = add(GE[k], m, g, "float", false);
      o.receiveShadow = false;
      FL.push({ o, x: 12 + i * 5.2 + r() * 3, z: 69.5 + r() * r() * 20, v: 0.1 + r() * 0.1, ph: r() * 6, ry: r() * 6, k });
    });
  };
  const mkFront = () => {
    const F = front3(), a = add(geo9(F), prop, g, "front");
    a.castShadow = false;
    add(geo9(street3()), prop, g, "street");
    return F.tris;
  };
  const build = () => {
    const t02 = performance.now();
    built = true;
    mkEast();
    mkFront();
    const n = mkRoad();
    mkBreak();
    chip();
    mkFloat();
    console.log("[\u573A\u666F] \u7B2C\u4E09\u591C\u6CB3\u5824", n, "\u9762", (performance.now() - t02 | 0) + " \u6BEB\u79D2");
  };
  return { g, get flames() {
    return flames;
  }, build() {
    if (!built) build();
  }, on(v) {
    v = !!v;
    if (v && !built) build();
    g.visible = v;
    if (v === now || !built) return;
    now = v;
    for (const [P2, Q] of SW) {
      for (const [i, x, y, z, a, b, c] of Q) v ? P2.setXYZ(i, a, b, c) : P2.setXYZ(i, x, y, z);
      P2.needsUpdate = true;
    }
  }, update(dt, t) {
    if (!now) return;
    for (const f of FL) {
      f.x += f.v * dt;
      if (f.x > 82) f.x = 6;
      f.o.position.set(f.x, -2.6 + 0.05 * Math.sin(t * 0.9 + f.ph), f.z + 0.4 * Math.sin(t * 0.07 + f.ph));
      f.o.rotation.set(0.06 * Math.sin(t * 0.8 + f.ph), f.ry + 0.12 * Math.sin(t * 0.11 + f.ph), 0.05 * Math.sin(t * 0.7 + f.ph * 2));
    }
  } };
}

// src/props/ch3nw.js
var V4 = Vector3;
function makeNW(E, root, mats) {
  const g = new Group();
  g.name = "nw3";
  g.position.set(...NW3);
  g.visible = false;
  root.add(g);
  const FH12 = FH, r = rnd2(260), uD = uniform(1), uNt = uniform(0), NK = () => mix(vec3(1), vec3(0.04, 0.054, 0.092), uNt), uFlag = uniform(1), uTm = uniform(0), t0 = performance.now();
  const EL = 12.5 * PI6 / 180, AZ = 33 * PI6 / 180, SD = new V4(Math.sin(AZ) * Math.cos(EL), Math.sin(EL), Math.cos(AZ) * Math.cos(EL)), sd = vec3(SD.x, SD.y, SD.z), G0 = -FH12, TOP2 = G0 + 23.5, O3 = uniform(new V4(...NW3));
  const hz = [Math.sin(AZ), Math.cos(AZ)], WALLD = 56, wc = [-2 - hz[0] * WALLD + 2.4, -hz[1] * WALLD - 2.2];
  const fx0 = wc[0] + hz[0] * (WALLD - 4) + 1 + hz[1] * 2.6, fz0 = wc[1] + hz[1] * (WALLD - 4) - 0.6 - hz[0] * 2.6, side = [hz[1], -hz[0]], AC0 = -6.6, AC1 = 21, at2 = (D7, ac) => [-hz[0] * D7 + hz[1] * ac, -hz[1] * D7 - hz[0] * ac];
  const GX = -125, GZ = -172, CS = 0.42, NX = 432, NZ = 432, HM = new Float32Array(NX * NZ), HS = new Float32Array(NX * NZ), PG = { x: -52, z: -68, s: 0.25, nx: 336, nz: 264 }, PF = new Float32Array(PG.nx * PG.nz), pf = (x, z) => {
    const i = Math.round((x - PG.x) / PG.s), j = Math.round((z - PG.z) / PG.s);
    return i < 0 || j < 0 || i >= PG.nx || j >= PG.nz ? 0 : PF[j * PG.nx + i];
  }, gy = (x, z) => {
    const near = sm4(-3, -12, z), st = street(x, z), p = sm4(0.3, 0.62, pf(x, z));
    return p * (G0 - 0.16) + (1 - p) * (G0 + near * ((0.95 * fbm2(x * 0.11, z * 0.11, 3, 4) + 0.55 * fbm2(x * 0.43, z * 0.43, 8, 3) - 0.62) * (1 - 0.85 * st) - 0.1 * st));
  };
  for (const [D7, ac, rd, ra] of [[14.2, 0.6, 1.9, 0.9], [16.2, 1.9, 2.2, 1.5], [18.4, 3.6, 1.5, 1], [15, 3, 0.8, 1.4], [25.5, 8.2, 2.4, 1.2], [27.6, 6.4, 2.9, 1.7], [30.5, 7.6, 2, 0.8], [27, 3.6, 1.2, 1], [39, -1.2, 4.6, 1.4], [43, 1.2, 3.6, 2.3], [40.5, 3.8, 1.8, 1.4], [11.4, -2.6, 0.9, 0.45], [21.5, -2.4, 1.3, 0.5], [35.5, 13.5, 3, 1], [34, 15, 1.6, 1.4], [53, 6, 2.6, 3.2]]) {
    const [cx, cz] = at2(D7, ac), R2 = rd * 1.7;
    for (let j = Math.max(0, (cz - R2 - PG.z) / PG.s | 0); j <= Math.min(PG.nz - 1, (cz + R2 - PG.z) / PG.s); j++) for (let i = Math.max(0, (cx - R2 - PG.x) / PG.s | 0); i <= Math.min(PG.nx - 1, (cx + R2 - PG.x) / PG.s); i++) {
      const x = PG.x + i * PG.s - cx, z = PG.z + j * PG.s - cz, a = (x * hz[0] + z * hz[1]) / rd, b = (x * hz[1] - z * hz[0]) / ra, q = 1 - Math.hypot(a, b) * (0.42 + 1.05 * fbm2((x + cx) * 0.55, (z + cz) * 0.55, 17, 4)), k = j * PG.nx + i;
      if (q > 0) PF[k] = 1 - (1 - PF[k]) * (1 - Math.min(1, q * 1.5));
    }
  }
  const street = (x, z) => {
    const a = Math.abs((x - 1.5) * 0.8 - (z + 4) * 0.5 - 1), b = Math.abs(z + 33 + 0.06 * x);
    return Math.max(sm4(4.2, 2.6, a), sm4(4.6, 3, b));
  };
  const put2 = (x, z, h, R2 = 0.4) => {
    const i0 = Math.floor((x - R2 - GX) / CS), i1 = Math.ceil((x + R2 - GX) / CS), j0 = Math.floor((z - R2 - GZ) / CS), j1 = Math.ceil((z + R2 - GZ) / CS);
    for (let j = Math.max(0, j0); j <= Math.min(NZ - 1, j1); j++) for (let i = Math.max(0, i0); i <= Math.min(NX - 1, i1); i++) if (HM[j * NX + i] < h) HM[j * NX + i] = h;
  };
  for (let j = 0; j < NZ; j++) for (let i = 0; i < NX; i++) HM[j * NX + i] = gy(GX + i * CS, GZ + j * CS);
  const P2 = [], N = [], C2 = [], I = [];
  const add = (q, col, T) => {
    const p = q.attributes.position, n = q.attributes.normal, ix = q.index, b = P2.length / 3;
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i), y = p.getY(i), z = p.getZ(i), a = n.getX(i), c = n.getY(i), d = n.getZ(i);
      P2.push(T[0] * x + T[4] * y + T[8] * z + T[12], T[1] * x + T[5] * y + T[9] * z + T[13], T[2] * x + T[6] * y + T[10] * z + T[14]);
      N.push(T[0] * a + T[4] * c + T[8] * d, T[1] * a + T[5] * c + T[9] * d, T[2] * a + T[6] * c + T[10] * d);
      C2.push(...col);
    }
    if (ix) for (let i = 0; i < ix.count; i++) I.push(b + ix.getX(i));
    else for (let i = 0; i < p.count; i++) I.push(b + i);
  };
  const addM = (M, col) => {
    const f = M.finish(), b = P2.length / 3, n = f.pos.length / 3;
    for (let i = 0; i < n; i++) {
      P2.push(f.pos[i * 3], f.pos[i * 3 + 1], f.pos[i * 3 + 2]);
      N.push(f.nor[i * 4] / 127, f.nor[i * 4 + 1] / 127, f.nor[i * 4 + 2] / 127);
      const q = typeof col === "function" ? col(f.pos[i * 3], f.pos[i * 3 + 1], f.pos[i * 3 + 2]) : col;
      C2.push(...q);
    }
    for (const i of f.idx) I.push(b + i);
  };
  const BR = [0.3, 0.15, 0.105], GB2 = [0.225, 0.205, 0.185], WH2 = [0.56, 0.53, 0.47], CH = [0.045, 0.042, 0.042], tone = (c, k) => c.map((v) => v * k);
  let wn = 0;
  const W1 = (x, z, yaw, w, h, col, o = {}) => {
    const sd0 = 700 + wn++ * 13, prof = o.prof || ((u) => 0.42 + 0.58 * Math.abs(Math.sin(u * 3.7 + sd0)) * (0.55 + 0.45 * fbm2(u * 5, sd0, 1, 2))), q = wall2({ w, h, seed: sd0, th: o.th || 0.36, rows: h > 6 ? [1, 4.6] : [1], win: [0.95, 1.55, 2.3], door: r() < 0.4 ? 1 : -1, prof, rag: o.rag ?? 1 });
    const y = gy(x, z), T = TRS2(x, y - 0.1, z, yaw);
    add(q, col, T);
    const n = Math.ceil(w / 0.3);
    for (let i = 0; i <= n; i++) {
      const u = i / n, hh = h * prof(u) * (r() < 0.86 ? 1 : 0.45);
      put2(x + Math.cos(yaw) * u * w, z - Math.sin(yaw) * u * w, y + hh, 0.16);
    }
  };
  const heap = (M, x, z, R2, h, seed) => {
    const b = M.nv, na = 18, nr = 6;
    M.v(x, gy(x, z) + h, z, 0, 1, 0, 0, 0);
    for (let j = 1; j <= nr; j++) for (let i = 0; i < na; i++) {
      const a = i / na * 2 * PI6, k = j / nr, rr = R2 * k * (0.8 + 0.4 * fbm2(Math.cos(a) * 1.3 + seed, Math.sin(a) * 1.3, seed, 2)), X2 = x + Math.cos(a) * rr, Z = z + Math.sin(a) * rr, y = gy(X2, Z) - 0.05 * k + h * Math.pow(1 - k, 1.2) * (0.6 + 0.8 * fbm2(X2 * 0.9, Z * 0.9, seed, 3));
      M.v(X2, y, Z, Math.cos(a) * 0.5, 1, Math.sin(a) * 0.5, 0, 0);
      put2(X2, Z, y, 0.3);
    }
    for (let i = 0; i < na; i++) {
      M.tri(b, b + 1 + (i + 1) % na, b + 1 + i);
      for (let j = 0; j < nr - 1; j++) {
        const p = b + 1 + j * na + i, q = b + 1 + j * na + (i + 1) % na;
        M.quad(p, q, q + na, p + na);
      }
    }
  };
  const HE = new Mesh3(), BE = new Mesh3();
  const house = (x, z, w, d, h, yaw, col) => {
    const c = Math.cos(yaw), s = Math.sin(yaw), at4 = (u, v) => [x + u * c + v * s, z - u * s + v * c];
    const k = () => col.map((v) => v * (0.8 + 0.4 * r()));
    let p = at4(0, 0);
    if (r() < 0.85) W1(...p, yaw, w, h * (0.6 + 0.5 * r()), k());
    p = at4(0, -d);
    if (r() < 0.85) W1(...p, yaw, w, h * (0.6 + 0.5 * r()), k());
    p = at4(0, 0);
    if (r() < 0.8) W1(...p, yaw + PI6 / 2, d, h * (0.7 + 0.6 * r()), k());
    p = at4(w, 0);
    if (r() < 0.8) W1(...p, yaw + PI6 / 2, d, h * (0.5 + 0.6 * r()), k());
    p = at4(w / 2, -d / 2);
    heap(HE, ...p, Math.min(w, d) * 0.52, 0.5 + r() * 1, wn);
    for (let i = 0; i < 3; i++) {
      const q = at4(w * r(), -d * r());
      BE.xf(TRS2(q[0], gy(...q) + 0.7 + r() * 1.1, q[1], r() * 3, 0, (r() - 0.35) * 1), () => BE.box([-1.6 - r() * 1.4, -0.1, -0.09], [1.6 + r(), 0.1, 0.09], { bev: 0 }));
    }
  };
  const far0 = (x, z) => {
    const al = (x - wc[0]) * hz[0] + (z - wc[1]) * hz[1], ac = (x - wc[0]) * hz[1] - (z - wc[1]) * hz[0];
    return al > -4 && ac < 13 && ac > -19;
  };
  const HO = [[30, -25, 6.5, 5, 4.4, 0.1, BR], [37, -26, 7, 6, 5.4, 0.05, GB2], [43, -22, 5, 5, 3.2, -0.05, WH2], [52, -24, 7, 6, 5.6, 0.12, BR], [21, 14.5, 6, 5, 3, -0.08, BR], [31, 22, 7, 6, 4.4, -0.05, GB2], [38, 16.5, 6, 6, 3.4, -0.02, WH2], [46, 26, 8, 7, 5.4, 0.06, BR], [24, 27, 8, 7, 4, 0, GB2]].map(([D7, ac, ...q]) => [...at2(D7, ac), ...q]);
  for (const q of HO) house(...q);
  for (let i = 0; i < 30; i++) {
    const x = lerp3(-104, 46, r()), z = -40 - r() * 44, w = 6 + r() * 5;
    if (far0(x + w / 2, z - 3) || far0(x, z) || far0(x + w, z - 6) || street(x, z) > 0.1) continue;
    house(x, z, w, 5 + r() * 3, 3.4 + r() * 4.6, (r() - 0.5) * 0.2, [BR, GB2, WH2, GB2][r() * 4 | 0]);
  }
  for (let i = 0; i < 26; i++) {
    const x = lerp3(-118, 50, r()), z = -92 - r() * 60, w = 7 + r() * 9;
    if (far0(x + w / 2, z)) continue;
    W1(x, z, (r() - 0.5) * 0.16, w, 5 + r() * 8, tone([BR, GB2, WH2, GB2][r() * 4 | 0], 0.9));
    if (r() < 0.6) W1(x, z, PI6 / 2, 5 + r() * 5, 4 + r() * 6, tone(GB2, 0.9));
  }
  for (let i = 0; i < 26; i++) {
    const t = 0.12 + 0.8 * r(), ac = (r() - 0.5) * 16, x = wc[0] * t + hz[1] * ac, z = wc[1] * t - hz[0] * ac - 4;
    if (street(x, z) > 0.3 || z > -7 || pf(x, z) > 0.05 || ac < -1 && r() < 0.6) continue;
    W1(x, z, r() < 0.5 ? 0 : PI6 / 2, 1.6 + r() * 3.4, 0.5 + r() * (ac < 2 ? 0.4 : 1.2), [BR, GB2, WH2][r() * 3 | 0].map((v) => v * (0.8 + 0.4 * r())), { prof: (u) => 0.5 + 0.5 * r() });
    if (r() < 0.6) heap(HE, x + r() * 2, z - r() * 2, 1.4 + r() * 1.6, 0.4 + r() * 0.5, i + 40);
  }
  const TR2 = new Mesh3(), CHM = new Mesh3();
  const chim = (x, z, h, R2, lean = 0) => {
    const y = gy(x, z);
    CHM.mat({ a: "redbrick" });
    CHM.xf(TRS2(x, y - 0.3, z, 0, 0, lean), () => {
      CHM.lathe([[R2, 0], [R2 * 0.96, h * 0.3], [R2 * 0.8, h * 0.94], [R2 * 0.95, h * 0.95], [R2 * 0.95, h * 0.98], [R2 * 0.7, h], [R2 * 0.5, h]], 12);
    });
    for (let k = 0; k < h; k += 0.35) put2(x - lean * k, z, y + k, R2 * 0.7);
    for (let k = 0; k <= h; k += 0.3) put2(x, z, y + k, 0.12);
  };
  chim(-52, -66, 15, 0.95);
  chim(...at2(36, -18.5), 7.2, 0.45, 0.03);
  chim(27, -50, 12, 0.8, -0.02);
  chim(8, -96, 19, 1.2);
  chim(-82, -104, 22, 1.4);
  chim(40, -118, 24, 1.5);
  const tree = (x, z, h, seed) => {
    const q = rng(seed), y = gy(x, z);
    const br = (p, d, l, R2, n) => {
      const e = [p[0] + d[0] * l, p[1] + d[1] * l, p[2] + d[2] * l], m = [(p[0] + e[0]) / 2 + (q() - 0.5) * l * 0.14, (p[1] + e[1]) / 2 + (q() - 0.5) * l * 0.08, (p[2] + e[2]) / 2 + (q() - 0.5) * l * 0.14];
      TR2.tube([p, m, e], (k) => R2 * (1 - 0.42 * k), n > 2 ? 7 : n > 1 ? 5 : 4, { cap: n < 2 });
      for (let k = 0; k < 6; k++) put2(lerp3(p[0], e[0], k / 5), lerp3(p[2], e[2], k / 5), lerp3(p[1], e[1], k / 5), 0.05);
      if (!n) return;
      const c = 2 + (q() * 1.9 | 0);
      for (let i = 0; i < c; i++) {
        const a = q() * 6.283, t = 0.45 + 0.5 * q(), v = [d[0] * 0.75 + Math.cos(a) * t, d[1] * 0.9 + 0.25 * (q() - 0.2), d[2] * 0.75 + Math.sin(a) * t], L1 = Math.hypot(...v), st = i ? 0.55 + 0.4 * q() : 1, o = [lerp3(p[0], e[0], st), lerp3(p[1], e[1], st), lerp3(p[2], e[2], st)];
        br(o, v.map((w) => w / L1), l * (0.52 + 0.24 * q()), R2 * 0.55, n - 1);
      }
    };
    br([x, y - 0.2, z], [(q() - 0.5) * 0.24, 1, (q() - 0.5) * 0.24], h * 0.42, h * 0.028, 4);
  };
  tree(...at2(20, -10.6), 6.6, 3);
  tree(...at2(44, -14.5), 8.5, 5);
  tree(7.4, -19, 6, 8);
  tree(20, -32.5, 8, 11);
  tree(-47, -34, 9, 14);
  tree(-6, -39.5, 6.5, 17);
  tree(33, -42, 8, 21);
  tree(-64, -50, 9, 23);
  const pole = (x, z, h, lx, lz) => {
    const y = gy(x, z), T1 = [x + lx * h, y + h, z + lz * h];
    TR2.tube([[x, y - 0.2, z], T1], 0.1, 6);
    const c = [x + lx * h * 0.92, y + h * 0.92, z + lz * h * 0.92];
    TR2.xf(TRS2(...c, 0.62), () => TR2.box([-0.9, -0.05, -0.05], [0.9, 0.05, 0.05], { bev: 0 }));
    for (let k = 0; k <= 20; k++) put2(lerp3(x, T1[0], k / 20), lerp3(z, T1[2], k / 20), lerp3(y, T1[1], k / 20), 0.05);
    return c;
  }, sag = (a, b, s) => {
    const Z = [];
    for (let i = 0; i <= 12; i++) {
      const t = i / 12;
      Z.push([lerp3(a[0], b[0], t), lerp3(a[1], b[1], t) - s * 4 * t * (1 - t), lerp3(a[2], b[2], t)]);
    }
    TR2.tube(Z, 0.016, 3, { cap: false });
  };
  const p1 = pole(4.6, -13.5, 7.4, 0.05, -0.03), p2 = pole(...at2(30, 8.4), 7.2, -0.1, 0.05), p3 = pole(-19.6, -37.5, 7.6, 0.03, 0.02), p4 = pole(-46, -37.6, 7.4, 0.12, 0.03), p5 = pole(18, -37.2, 7.4, -0.04, 0.02);
  sag(p1, p2, 1.3);
  sag(p2, p3, 1.8);
  sag(p3, p4, 1.6);
  sag(p5, [10, gy(10, -37) + 0.1, -36.5], 0.6);
  const bits = [];
  for (let i = 0; i < 5200; i++) {
    const x = lerp3(-70, 44, r()), z = -4.5 - Math.pow(r(), 1.8) * 88, st = street(x, z);
    if (st > 0.5 && r() < 0.72 || pf(x, z) > 0.22) continue;
    const s = (0.05 + 0.26 * r() * r() * r()) * (z < -40 ? 1.5 : 1);
    bits.push([x, z, s]);
  }
  {
    const fl = (M, c) => {
      if (M.nv) addM(M, c);
    };
    const hn = (x, z) => 0.7 + 0.6 * fbm2(x * 0.8, z * 0.8, 5, 3);
    fl(HE, (x, y, z) => {
      const k = fbm2(x * 1.3, z * 1.3, 9, 3);
      return (k > 0.52 ? BR : GB2).map((v) => v * hn(x, z) * 0.9);
    });
    fl(BE, CH);
    fl(TR2, [0.03, 0.027, 0.026]);
    fl(CHM, (x, y) => BR.map((v) => v * (0.75 + 0.2 * Math.sin(y * 2.1)) * (y > 8 ? 0.75 : 1)));
  }
  {
    const B1 = new Mesh3(), B2 = new Mesh3(), B3 = new Mesh3();
    const on = (D7, ac) => {
      const p = at2(D7, ac);
      return [p[0], gy(...p), p[1]];
    };
    {
      const p = on(12.2, 5.6);
      B1.xf(TRS2(p[0], p[1] + 0.06, p[2], 1.05, 0.1, -0.05), () => {
        for (const z of [-0.95, 0.95]) {
          const h = z < 0 ? 1.05 : 0.72;
          for (const x of [-0.6, 0.6]) B1.tube([[x, 0, z], [x, h, z]], 0.024, 6);
          B1.tube([[-0.6, h, z], [-0.3, h + 0.16, z], [0.3, h + 0.16, z], [0.6, h, z]], 0.022, 6);
          for (let k = -2; k <= 2; k++) B1.tube([[k * 0.2, 0.34, z], [k * 0.2, h + 0.1, z]], 0.011, 4);
          B1.tube([[-0.6, 0.34, z], [0.6, 0.34, z]], 0.018, 5);
        }
        for (const x of [-0.6, 0.6]) B1.tube([[x, 0.34, -0.95], [x, 0.31, 0], [x, 0.34, 0.95]], 0.022, 5);
        for (let k = -7; k <= 7; k++) B1.tube([[-0.6, 0.33, k * 0.12], [0, 0.26 + 0.04 * r(), k * 0.12], [0.6, 0.33, k * 0.12]], 7e-3, 3, { cap: false });
      });
      for (let k = 0; k <= 10; k++) put2(p[0] - 0.6 + k * 0.12, p[2], p[1] + 0.6, 0.3);
    }
    {
      const p = on(19.5, -3.9);
      B2.xf(TRS2(p[0], p[1] - 0.1, p[2], 0.35, 0, 0.05), () => {
        B2.box([-0.62, 0, -0.07], [-0.48, 2.35, 0.07], { bev: 0 });
        B2.box([0.48, 0, -0.07], [0.62, 2.22, 0.07], { bev: 0 });
        B2.box([-0.86, 2.2, -0.08], [0.8, 2.36, 0.08], { bev: 0 });
        B2.xf(TRS2(0.46, 0.02, 0.02, -0.9, 0, 0.03), () => {
          for (let k = 0; k < 3; k++) B2.box([-0.86 + k * 0.28, 0.05 + k * 0.12, -0.02], [-0.6 + k * 0.28, 1.9 - k * 0.25, 0.02], { bev: 0 });
        });
      });
      for (let k = 0; k <= 8; k++) {
        put2(p[0] - 0.55, p[2], p[1] + k * 0.28, 0.1);
        put2(p[0] + 0.55, p[2] - 0.2, p[1] + k * 0.28, 0.1);
      }
    }
    for (const [D7, ac, L1, ya, ti] of [[10.5, -1.6, 2.6, 0.4, 0.1], [13.4, 5.2, 3.2, 2.2, 0.16], [17.8, 8.2, 3.8, 1.2, 0.22], [22.6, 1.2, 3.4, 2.7, 0.05], [21.5, -5.4, 3, 0.9, 0.18], [24.5, 11, 3.6, 0.2, 0.12], [31, -3.2, 4.2, 1.9, 0.08], [29, 1.4, 2.8, 0.6, 0.05], [33.5, 9.8, 4.4, 2.5, 0.16], [12.8, -4.4, 2.4, 1.5, 0.3]]) {
      const p = on(D7, ac);
      B2.xf(TRS2(p[0], p[1] + 0.12 + L1 * 0.5 * ti, p[2], ya, 0, ti, 1), () => B2.box([-L1 / 2, -0.09, -0.08], [L1 / 2, 0.08, 0.08], { bev: 0 }));
    }
    for (const [D7, ac, R1, h] of [[12.6, -3, 1.3, 0.42], [14.6, 6.6, 1.8, 0.7], [20.2, 1, 1.2, 0.35], [19.4, 7.2, 2.2, 0.85], [23.4, -3.6, 1.6, 0.5], [29.6, -1.4, 1.9, 0.5], [31.4, 11, 2.6, 1.1], [34.8, 2.2, 1.5, 0.4], [24.8, 4.8, 1.1, 0.3], [17.2, -8.8, 2.2, 0.8], [23.5, -9.8, 1.8, 0.55], [30.5, -9.2, 2.4, 0.7], [38, -10.5, 2.2, 0.6], [46, -9.6, 2.6, 0.7]]) {
      const p = at2(D7, ac);
      heap(B3, ...p, R1, h, D7 * 3 | 0);
      const n = R1 * 26 | 0;
      for (let k = 0; k < n; k++) {
        const a = r() * 6.28, q = Math.sqrt(r()) * R1 * 1.25, x = p[0] + Math.cos(a) * q, z = p[1] + Math.sin(a) * q;
        if (pf(x, z) > 0.2) continue;
        bits.push([x, z, 0.07 + 0.13 * r(), h * Math.pow(Math.max(0, 1 - q / R1), 1.2) * 0.85]);
      }
    }
    addM(B1, [0.075, 0.062, 0.055]);
    addM(B2, [0.07, 0.058, 0.05]);
    addM(B3, (x, y, z) => (fbm2(x * 1.3, z * 1.3, 9, 3) > 0.52 ? BR : GB2).map((v) => v * (0.8 + 0.5 * fbm2(x * 0.9, z * 0.9, 5, 3))));
  }
  {
    const cube = new BoxGeometry(1, 1, 1);
    for (const [x, z, s, up = 0] of bits) {
      const a = r() * 6.28, c = [BR, GB2, WH2, BR, GB2][r() * 5 | 0], k = 0.75 + 0.65 * r();
      const T = TRS2(x, gy(x, z) + s * 0.22 + up, z, a, (r() - 0.5) * 0.7, (r() - 0.5) * 0.7, 1);
      const sx = s * (1 + r()), sy = s * (0.45 + 0.5 * r()), sz = s * (0.7 + 0.6 * r());
      for (let i = 0; i < 3; i++) {
        T[i] *= sx;
        T[4 + i] *= sy;
        T[8 + i] *= sz;
      }
      add(cube, tone(c, k), T);
    }
  }
  {
    const dx = Math.tan(AZ), drop = CS / Math.cos(AZ) * Math.tan(EL);
    for (let j = NZ - 1; j >= 0; j--) for (let i = 0; i < NX; i++) {
      let h = -99;
      if (j < NZ - 1) {
        const u = i + dx, a = Math.floor(u), f = u - a;
        if (a < NX - 1) {
          const A = HS[(j + 1) * NX + a], B = HS[(j + 1) * NX + a + 1];
          h = Math.max(Math.min(A, B) + Math.abs(A - B) * (A > B ? 1 - f : f), -99) - drop;
        }
      }
      HS[j * NX + i] = Math.max(HM[j * NX + i] - 0.02, h);
    }
  }
  const half = new Uint16Array(NX * NZ);
  for (let i = 0; i < half.length; i++) half[i] = DataUtils.toHalfFloat(HS[i] - G0);
  const HT3 = new DataTexture(half, NX, NZ, RedFormat, HalfFloatType);
  HT3.minFilter = HT3.magFilter = LinearFilter;
  HT3.name = "nw_shade";
  HT3.needsUpdate = true;
  const hShade = (P1, o) => {
    const q = P1.add(sd.mul(o)), h = texture(HT3, vec2(q.x.sub(GX).div(CS).add(0.5).div(NX), q.z.sub(GZ).div(CS).add(0.5).div(NZ))).level(0).r.add(G0);
    return smoothstep(-0.16, 0.42, q.y.sub(h));
  };
  const shade = Fn(([P3]) => {
    const al = P3.x.mul(hz[0]).add(P3.z.mul(hz[1])), ac = P3.x.mul(hz[1]).sub(P3.z.mul(hz[0])), tn = al.negate().max(0).div(Math.cos(EL)).toVar(), w = tn.mul(75e-4).add(0.05);
    const box2 = smoothstep(w.negate(), w, ac.sub(AC0)).mul(smoothstep(w, w.negate(), ac.sub(AC1))).mul(smoothstep(w, w.negate(), P3.y.add(tn.mul(SD.y)).sub(TOP2))).toVar();
    const t = vec2(fx0, fz0).sub(P3.xz).dot(vec2(hz[0], hz[1])).div(Math.cos(EL)), Q = P3.add(sd.mul(t)), u = Q.xz.sub(vec2(fx0, fz0)).dot(vec2(-side[0], -side[1])).div(1.45), y = Q.y.sub(TOP2).div(1.45), k = u.div(3.1).clamp(0, 1), wv = sin(u.mul(2.3).sub(uTm.mul(4.3))).mul(0.4).add(sin(u.mul(4.6).sub(uTm.mul(6.1)).add(1)).mul(0.15)).mul(k.pow(0.7)).add(k.mul(k).mul(-0.34).mul(sin(uTm.mul(0.55)).mul(0.45).add(0.65))), len = float(3).add(sin(uTm.mul(1.9)).mul(0.16));
    const s = 0.16, cloth2 = smoothstep(-s, s, u).mul(smoothstep(len.add(s), len.sub(s), u)).mul(smoothstep(float(1.3).add(wv).sub(s), float(1.3).add(wv).add(s), y)).mul(smoothstep(float(3.3).add(wv.mul(0.9)).add(s), float(3.3).add(wv.mul(0.9)).sub(s), y)), pole2 = smoothstep(0.2, 0.06, abs(u)).mul(smoothstep(3.95, 3.75, y));
    return box2.max(cloth2.max(pole2).mul(uFlag).mul(step(0, t))).oneMinus();
  });
  const lit = (alb, n, o = {}) => Fn(() => {
    const P3 = positionWorld.sub(O3).toVar(), N2 = n.normalize().toVar(), s = shade(P3.add(N2.mul(0.05))).toVar();
    if (o.hs !== false) s.mulAssign(hShade(P3, o.off ?? 0.75));
    s.mulAssign(uNt.oneMinus());
    const nl = dot(N2, sd).max(0), sky = vec3(0.16, 0.21, 0.31).mul(N2.y.mul(0.42).add(0.58)).add(vec3(0.045, 0.04, 0.036).mul(N2.z.mul(0.5).add(0.5))), sun = vec3(1, 0.585, 0.275).mul(3.5).mul(nl).mul(s), gl = vec3(1, 0.55, 0.28).mul(0.05).mul(N2.y.mul(0.4).add(0.6));
    const D7 = P3.xz.length(), hz1 = exp(D7.sub(14).max(0).mul(-85e-4)).oneMinus().mul(exp(P3.y.sub(G0).max(0).mul(-0.035))), hc = mix(vec3(0.23, 0.27, 0.35), vec3(0.7, 0.52, 0.38), s.mul(0.62).add(0.1));
    return vec4(mix(alb.mul(sky.add(gl).add(sun)), hc, hz1.mul(0.72)).mul(uD).mul(NK()), 1);
  })();
  {
    const W = 190, DD = 176, gg = new PlaneGeometry(W, DD, 190, 176);
    gg.rotateX(-PI6 / 2);
    const p = gg.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i) - 32, z = p.getZ(i) - DD / 2 + 4;
      p.setXYZ(i, x, gy(x, z), z);
    }
    gg.computeVertexNormals();
    const st = new Float32Array(p.count);
    for (let i = 0; i < p.count; i++) st[i] = street(p.getX(i), p.getZ(i));
    gg.setAttribute("st", new BufferAttribute(st, 1));
    const m = new MeshBasicNodeMaterial({ fog: false });
    m.name = "nw_ground";
    const q = positionWorld.xz, a = texture(MACRO, q.mul(0.045)), b = texture(MACRO, vec2(q.x.mul(0.13).add(q.y.mul(0.1)), q.y.mul(0.13).sub(q.x.mul(0.1))).add(0.3)), c = texture(MACRO, vec2(q.x.mul(0.61).sub(q.y.mul(0.41)), q.y.mul(0.61).add(q.x.mul(0.41))).add(0.7)), d = texture(MACRO, q.mul(1.9)), s1 = varying(attribute("st", "float"));
    const ash = smoothstep(0.52, 0.7, a.g.mul(0.65).add(b.r.mul(0.4))), al = mix(mix(vec3(0.215, 0.165, 0.135), vec3(0.36, 0.33, 0.29), b.g.mul(0.7).add(c.r.mul(0.45)).sub(0.12).clamp(0, 1)), vec3(0.095, 0.092, 0.094), ash.mul(0.74)).mul(d.g.mul(0.75).add(0.62));
    const rd = mix(vec3(0.2, 0.19, 0.18), vec3(0.13, 0.125, 0.12), c.g).mul(d.r.mul(0.4).add(0.8));
    const al2 = mix(al, rd, s1.mul(0.75));
    const nn = normalWorld.add(vec3(b.r.sub(0.5), 0, b.b.sub(0.5)).mul(0.55)).add(vec3(c.r.sub(0.5), 0, c.b.sub(0.5)).mul(1.1)).add(vec3(d.r.sub(0.5), 0, d.b.sub(0.5)).mul(0.9));
    const base = lit(al2, nn, { off: 0.5 });
    const pt = new DataTexture(new Uint8Array(PF.length).map((_, k) => Math.min(255, PF[k] * 255)), PG.nx, PG.nz, RedFormat);
    pt.minFilter = pt.magFilter = LinearFilter;
    pt.name = "nw_pud";
    pt.needsUpdate = true;
    const ry = AZ - 0.1, wn2 = [Math.sin(ry), Math.cos(ry)];
    m.colorNode = Fn(() => {
      const P3 = positionWorld.sub(O3).toVar(), raw = texture(pt, vec2(P3.x.sub(PG.x).div(PG.s).add(0.5).div(PG.nx), P3.z.sub(PG.z).div(PG.s).add(0.5).div(PG.nz))).level(0).r.add(c.g.sub(0.5).mul(0.1)).add(d.g.sub(0.5).mul(0.03)).toVar(), pud = smoothstep(0.44, 0.475, raw), damp = smoothstep(0.12, 0.46, raw), v = normalize(positionWorld.sub(cameraPosition)).toVar(), rp = sin(P3.x.mul(2.1).add(uTm.mul(1.3))).add(sin(P3.z.mul(3.3).sub(uTm.mul(1.7)))).mul(35e-4), rd2 = normalize(vec3(v.x.add(rp), v.y.negate(), v.z.add(rp))).toVar(), fr = rd2.y.oneMinus().max(0).pow(4).mul(0.86).add(0.06);
      const t = vec2(wc[0], wc[1]).sub(P3.xz).dot(vec2(wn2[0], wn2[1])).div(rd2.x.mul(wn2[0]).add(rd2.z.mul(wn2[1])).min(-0.01)), H1 = P3.add(rd2.mul(t)).toVar(), hu = H1.x.sub(wc[0]).mul(wn2[1]).sub(H1.z.sub(wc[1]).mul(wn2[0])), hy = H1.y.sub(G0), onW = smoothstep(11.05, 10.95, abs(hu)).mul(smoothstep(0.1, -0.1, hy.sub(float(19.4).sub(abs(hu.sub(0.3)).mul(0.57))))), wl = mix(vec3(0.19, 0.215, 0.27), vec3(1.05, 0.72, 0.47), shade(H1));
      const el = rd2.y, ru = smoothstep(0.1, 0.075, el.add(texture(MACRO, vec2(rd2.x.div(rd2.z.min(-0.05)).mul(0.9), 0.31)).g.sub(0.5).mul(0.12))), sk2 = mix(mix(vec3(0.66, 0.6, 0.58), vec3(0.4, 0.47, 0.6), smoothstep(0.05, 0.55, el)), vec3(0.1, 0.105, 0.13), ru.mul(0.8));
      return vec4(mix(base.rgb.mul(damp.mul(0.45).oneMinus()), mix(sk2, wl, onW).mul(fr).add(vec3(0.01, 0.011, 0.014)).mul(uD).mul(NK()), pud), 1);
    })();
    const o = new Mesh(gg, m);
    o.name = "nw_ground";
    o.frustumCulled = false;
    g.add(o);
  }
  {
    const gg = new BufferGeometry();
    gg.setAttribute("position", new Float32BufferAttribute(P2, 3));
    gg.setAttribute("normal", new Float32BufferAttribute(N, 3));
    gg.setAttribute("nc", new Float32BufferAttribute(C2, 3));
    gg.setIndex(new BufferAttribute(new Uint32Array(I), 1));
    const m = new MeshBasicNodeMaterial({ side: DoubleSide, fog: false });
    m.name = "nw_ruin";
    const w = positionWorld, ng = varying(normalGeometry), qx = mix(w.x, w.z, step(0.7, abs(ng.x))), a = texture(MACRO, vec2(qx, w.y).mul(0.1)), b = texture(MACRO, vec2(qx, w.y).mul(0.42).add(0.3)), cr = fract(w.y.div(0.085)), co = smoothstep(0, 0.12, cr).mul(0.28).add(0.72), nc = varying(attribute("nc", "vec3"));
    const pl = smoothstep(0.5, 0.58, a.g.mul(0.6).add(b.r.mul(0.4))), ht = w.y.sub(O3.y).sub(G0), al = mix(nc.mul(mix(float(1), co, smoothstep(70, 25, cameraPosition.sub(w).length()))), nc.mul(0.4).add(vec3(0.2, 0.185, 0.165)), pl.mul(step(abs(ng.y), 0.5)).mul(0.65)).mul(b.g.mul(0.65).add(0.62)).mul(smoothstep(1.2, 5.5, ht.add(a.r.mul(3))).mul(0.5).oneMinus()).mul(smoothstep(-0.2, 0.8, ht).mul(0.35).add(0.65));
    m.colorNode = lit(al, ng, { off: 0.85 });
    const o = new Mesh(gg, m);
    o.frustumCulled = false;
    o.name = "nw_ruin";
    g.add(o);
  }
  {
    const w = 11, h0 = 13.2, h1 = 19.6, S3 = new Shape(), q = rng(77);
    S3.moveTo(-w, -1);
    S3.lineTo(w * 0.93, -1);
    S3.lineTo(w * 0.95, 5);
    S3.lineTo(w * 0.985, 8.2);
    S3.lineTo(w * 0.94, 8.9);
    S3.lineTo(w, h0 - 0.7);
    const edge2 = (x0, y0, x1, y1, n) => {
      for (let i = 1; i <= n; i++) {
        const t = i / n;
        S3.lineTo(lerp3(x0, x1, t) + (q() - 0.5) * 0.1, lerp3(y0, y1, t) + (q() - 0.5) * 0.22);
      }
    };
    edge2(w, h0 - 0.7, 0.3, h1, 14);
    edge2(0.3, h1, -w, h0, 14);
    S3.closePath();
    const gg = new ExtrudeGeometry(S3, { depth: 0.42, bevelEnabled: false });
    const m = new MeshBasicNodeMaterial({ fog: false });
    m.name = "nw_white";
    const u = positionLocal.xy, a = texture(MACRO, u.mul(0.06)), b = texture(MACRO, u.mul(vec2(0.5, 0.07)).add(0.2)), c = texture(MACRO, u.mul(0.35).add(0.6)), d = texture(MACRO, u.mul(1.3));
    const peel = smoothstep(0.62, 0.7, a.g.mul(0.62).add(c.g.mul(0.42)).add(smoothstep(5, -1, u.y).mul(0.1))), rows = fract(u.y.div(0.1)).smoothstep(0, 0.16).mul(0.25).add(0.75), brick2 = vec3(0.3, 0.165, 0.12).mul(c.r.mul(0.7).add(0.65)).mul(rows), soot = smoothstep(0.45, 0.85, b.g.add(smoothstep(-1, -9, u.x).mul(0.16))).mul(smoothstep(2, 9, u.y).mul(0.6).add(0.2)).mul(0.52), rain = b.r.mul(0.22).add(0.86);
    const wx = u.x.sub(4.6), wy = u.y.sub(6.2), win = smoothstep(0.04, 0, abs(wx).sub(0.75)).mul(smoothstep(0.04, 0, abs(wy).sub(1))), hole = smoothstep(0.05, -0.05, vec2(u.x.add(6.4), u.y.sub(4.4).mul(0.9)).length().add(c.g.sub(0.5).mul(1.3)).sub(1.05)), al = mix(mix(vec3(0.8, 0.77, 0.7).mul(rain).mul(d.g.mul(0.12).add(0.92)), brick2, peel), vec3(0.05, 0.045, 0.042), soot);
    m.colorNode = lit(mix(mix(al, brick2.mul(0.62), win), vec3(0.028, 0.026, 0.028), hole).mul(smoothstep(-1, 1.8, u.y).mul(0.35).add(0.65)), normalWorld, { off: 1.4 });
    const o = new Mesh(gg, m);
    o.position.set(wc[0], G0, wc[1]);
    o.rotation.y = AZ - 0.1;
    o.name = "nw_white";
    o.frustumCulled = false;
    g.add(o);
    const M = new Mesh3(), ry = AZ - 0.1;
    M.xf(TRS2(wc[0], G0, wc[1], ry), () => {
      const tl = (x0, y0, x1, y1) => {
        const L1 = Math.hypot(x1 - x0, y1 - y0), n = Math.round(L1 / 0.34), an = Math.atan2(y1 - y0, x1 - x0);
        for (let i = 0; i < n; i++) {
          if (q() < 0.16) continue;
          const t = (i + 0.5) / n;
          M.xf(TRS2(lerp3(x0, x1, t), lerp3(y0, y1, t) + 0.06, 0.21, 0, (q() - 0.5) * 0.12, an + (q() - 0.5) * 0.1), () => M.box([-0.17, -0.06, -0.42], [0.17, 0.07, 0.42], { bev: 0.02 }));
        }
      };
      tl(-w, h0, 0.3, h1);
      tl(0.3, h1, w, h0 - 0.7);
    });
    addW(M, [0.075, 0.078, 0.085]);
    const side2 = (x, l, h, sg) => {
      const e = wall2({ w: l, h, seed: sg > 0 ? 901 : 905, th: 0.36, rows: [1], prof: (u2) => sg > 0 ? 1 - 0.75 * u2 : 0.3 + 0.7 * u2 });
      const c2 = Math.cos(ry), s = Math.sin(ry), X2 = wc[0] + x * c2, Z = wc[1] - x * s;
      const b0 = { P: [], N: [], C: [], I: [] };
      const m1 = new Mesh(e, g.getObjectByName("nw_ruin").material);
      e.setAttribute("nc", new Float32BufferAttribute(new Float32Array(e.attributes.position.count * 3).map((_, i) => WH2[i % 3] * 0.9), 3));
      m1.position.set(X2, G0, Z);
      m1.rotation.y = ry;
      m1.frustumCulled = false;
      g.add(m1);
    };
    side2(w - 0.2, 9, 6.2, 1);
    side2(-w - 7.6, 7.8, 5.4, -1);
  }
  function addW(M, col) {
    const f = geo3(M), n = f.attributes.position.count;
    f.setAttribute("nc", new Float32BufferAttribute(new Float32Array(n * 3).map((_, i) => col[i % 3]), 3));
    const o = new Mesh(f, g.getObjectByName("nw_ruin").material);
    o.frustumCulled = false;
    g.add(o);
  }
  {
    const gg = new SphereGeometry(330, 40, 20), m = new MeshBasicNodeMaterial({ side: BackSide, depthWrite: false, fog: false });
    m.name = "nw_sky";
    m.colorNode = Fn(() => {
      const d = normalize(positionWorld.sub(cameraPosition)).toVar(), e = d.y.max(0), p = d.xz.div(e.add(0.22)).toVar(), dr = vec2(uTm.mul(11e-4), uTm.mul(6e-4)), w = texture(MACRO, p.mul(0.045).add(dr)).rg.sub(0.5), n1 = texture(MACRO, p.mul(vec2(0.06, 0.085)).add(w.mul(0.1)).add(dr)).g, n2 = texture(MACRO, p.mul(0.19).add(w.mul(0.12)).add(0.4)).r, n3 = texture(MACRO, p.mul(0.55).add(0.7)).g;
      const cl16 = smoothstep(0.34, 0.8, n1.mul(0.62).add(n2.mul(0.28)).add(n3.mul(0.1))).mul(smoothstep(0.02, 0.2, e)).toVar();
      const bs = mix(mix(vec3(0.43, 0.46, 0.53), vec3(0.7, 0.6, 0.57), smoothstep(0, 0.13, e)), mix(vec3(0.55, 0.585, 0.665), vec3(0.33, 0.415, 0.565), smoothstep(0.18, 0.85, e)), smoothstep(0.08, 0.3, e));
      const cc = mix(vec3(0.6, 0.585, 0.6), vec3(0.86, 0.735, 0.645), smoothstep(0.62, 0.38, n1).mul(smoothstep(0.75, 0.12, e)));
      const dy = mix(bs, cc, cl16.mul(0.55)).toVar(), lm = dot(dy, vec3(0.33)), az = d.x.div(d.z.abs().add(0.05)), nt = vec3(lm.mul(0.5), lm.mul(0.62), lm.mul(0.86)).mul(mix(float(0.42), float(1), smoothstep(0.02, 0.34, e))).mul(cl16.mul(-0.3).add(1)), fr = exp(az.add(0.55).mul(2.6).pow(2).negate()).add(exp(az.sub(1.05).mul(3.4).pow(2).negate()).mul(0.7)).mul(n2.mul(0.8).add(0.5));
      return vec4(mix(dy, nt, uNt).mul(uD).mul(NK()).add(vec3(0.07, 0.024, 7e-3).mul(exp(e.mul(-13)).mul(fr)).mul(uNt)), 1);
    })();
    const o = new Mesh(gg, m);
    o.frustumCulled = false;
    o.renderOrder = -9;
    o.name = "nw_sky";
    o.position.y = 1;
    g.add(o);
  }
  {
    const pts = [], cols = [], ix = [];
    [[-158, 0.3, [0.3, 0.335, 0.41], 5], [-190, 0.55, [0.42, 0.46, 0.53], 9]].forEach(([z, f, c, s0]) => {
      const q = rng(s0);
      let x = -190;
      while (x < 150) {
        const w = 6 + q() * 20, h = (3 + q() * q() * 13) * (1 + f * 0.4), k = q(), b = pts.length / 3, sh = k < 0.16 ? [[0, 0], [w * 0.45, 0], [w * 0.45, h * 1.5], [w * 0.4, h * 2.4], [w * 0.52, h * 2.4], [w * 0.55, h], [w, h], [w, 0]] : k < 0.32 ? [[0, 0], [0, h], [w * 0.25, h * 1.35], [w * 0.25, h], [w * 0.5, h * 1.35], [w * 0.5, h], [w * 0.75, h * 1.35], [w * 0.75, h], [w, h * 1.35], [w, 0]] : k < 0.44 ? [[0, 0], [0, h * 0.7], [w * 0.4, h * 1.1], [w * 0.5, h * 2], [w * 0.6, h * 1.1], [w, h * 0.7], [w, 0]] : [[0, 0], [0, h * (0.6 + 0.4 * q())], [w * 0.3, h], [w * 0.55, h * (0.5 + 0.5 * q())], [w * 0.8, h * 0.9], [w, h * 0.5], [w, 0]];
        const sp = new ShapeGeometry(new Shape(sh.map((p) => new Vector2(...p)))), a = sp.attributes.position;
        for (let i = 0; i < a.count; i++) {
          pts.push(x + a.getX(i), G0 - 1.5 + a.getY(i), z);
          cols.push(...c);
        }
        for (let i = 0; i < sp.index.count; i++) ix.push(b + sp.index.getX(i));
        x += w * (0.7 + q() * 0.9);
      }
    });
    const gg = new BufferGeometry();
    gg.setAttribute("position", new Float32BufferAttribute(pts, 3));
    gg.setAttribute("color", new Float32BufferAttribute(cols, 3));
    gg.setIndex(ix);
    const m = new MeshBasicNodeMaterial({ side: DoubleSide, fog: false });
    m.name = "nw_far";
    m.colorNode = Fn(() => {
      const c = varying(attribute("color", "vec3")), h = positionWorld.y.sub(O3.y).sub(G0);
      return vec4(mix(vec3(0.6, 0.56, 0.53), c, smoothstep(-2, 13, h).mul(0.75).add(0.12)).mul(uD).mul(NK()), 1);
    })();
    const o = new Mesh(gg, m);
    o.frustumCulled = false;
    o.name = "nw_far";
    g.add(o);
  }
  {
    const pts = [[-58, -74, 30, 10], [-30, -112, 38, 13], [8, -86, 26, 8], [27, -58, 20, 6], [-76, -46, 18, 6], [-13, -52, 12, 3.4], [44, -120, 42, 15], [-96, -108, 34, 13], [-17, -14, 7, 1.3], [14, -15, 6.5, 1.2], [-31, -14, 9, 2], [21, -25, 9, 1.8], [-3, -24, 5, 0.9]], gg = new InstancedBufferGeometry(), q = new PlaneGeometry(1, 1);
    gg.index = q.index;
    gg.setAttribute("position", q.attributes.position);
    gg.setAttribute("uv", q.attributes.uv);
    gg.setAttribute("sa", new InstancedBufferAttribute(new Float32Array(pts.flat()), 4));
    gg.instanceCount = pts.length;
    const m = new MeshBasicNodeMaterial({ transparent: true, depthWrite: false, side: DoubleSide, fog: false });
    m.mrtNode = noN();
    m.name = "nw_smoke";
    const sa = attribute("sa", "vec4");
    m.positionNode = Fn(() => {
      const c = vec3(sa.x, G0, sa.y), f = normalize(cameraPosition.sub(O3).sub(c).mul(vec3(1, 0, 1))), rt = cross(vec3(0, 1, 0), f), y = positionGeometry.y.add(0.5);
      return c.add(rt.mul(positionGeometry.x.mul(sa.w).mul(y.mul(2).add(0.3)))).add(vec3(y.mul(y).mul(sa.z).mul(-0.42), y.mul(sa.z), 0));
    })();
    const vs = varying(sa), vp = varying(positionLocal);
    m.colorNode = Fn(() => {
      const u = uv$1(), sd1 = vs.x.mul(0.037), n1 = texture(MACRO, vec2(u.x.mul(0.42).add(sd1), u.y.mul(0.5).sub(uTm.mul(0.022)).add(sd1))).g, n2 = texture(MACRO, vec2(u.x.mul(1.1).add(sd1), u.y.mul(1.2).sub(uTm.mul(0.05)))).r, e = smoothstep(0.5, 0.06, abs(u.x.sub(0.5).add(n1.sub(0.5).mul(0.55)))), a = e.mul(smoothstep(0.16, 0.7, n1.mul(0.58).add(n2.mul(0.44)))).mul(smoothstep(0, 0.1, u.y)).mul(smoothstep(1, 0.25, u.y)).mul(smoothstep(6, 10, vs.z).mul(0.25).add(0.42));
      const lt = smoothstep(0.2, 0.85, u.x.add(n2.sub(0.5).mul(0.55))), up = shade(positionWorld.sub(O3));
      return vec4(mix(vec3(0.15, 0.17, 0.21), vec3(0.8, 0.55, 0.37), lt.mul(0.8).mul(up)).mul(uD).mul(NK()), a);
    })();
    const o = new Mesh(gg, m);
    o.frustumCulled = false;
    o.renderOrder = 4;
    o.name = "nw_smoke";
    g.add(o);
  }
  {
    const M = new Mesh3(), q = rng(31), C0 = { a: "board", b: "broken", blend: 0.12, grime: 0.6, tint: [0.4, 0.39, 0.37] }, B = (a, b2, o2 = {}) => M.box(a, b2, { bev: 0.01, seg: 0.6, ...o2 });
    const HP = [[-1.72, 0.66], [-1.25, 0.5], [-0.55, 0.44], [0.25, 0.47], [0.95, 0.4], [1.52, 0.56], [1.66, 1.25], [1.55, 1.95], [1.62, 2.62], [0.65, 2.8], [-0.35, 2.72], [-1.25, 2.86], [-1.78, 2.58], [-1.7, 1.85], [-1.84, 1.2]], ring4 = [];
    HP.forEach((p, i) => {
      const e = HP[(i + 1) % HP.length], n = Math.max(2, Math.round(Math.hypot(e[0] - p[0], e[1] - p[1]) / 0.075));
      for (let k = 0; k < n; k++) {
        const t = k / n;
        ring4.push(new Vector2(lerp3(p[0], e[0], t) + (q() - 0.5) * 0.075, lerp3(p[1], e[1], t) + (q() - 0.5) * 0.075));
      }
    });
    const S3 = new Shape([[-6, 0], [6, 0], [6, 4.1], [-6, 4.1]].map((p) => new Vector2(...p)));
    S3.holes.push(new Path(ring4));
    const ex = new ExtrudeGeometry(S3, { depth: 0.45, bevelEnabled: false }), ep = ex.attributes.position, en = ex.attributes.normal;
    const NZ2 = Array.from({ length: ep.count }, (_, i) => en.getZ(i));
    {
      const hs = (a, b2) => {
        const v = Math.sin(a * 127.1 + b2 * 311.7) * 43758.5453;
        return v - Math.floor(v);
      }, K2 = /* @__PURE__ */ new Map();
      ring4.forEach((p, i) => K2.set(p.x.toFixed(4) + "," + p.y.toFixed(4), i));
      for (let i = 0; i < ep.count; i++) {
        const j = K2.get(ep.getX(i).toFixed(4) + "," + ep.getY(i).toFixed(4));
        if (j == null) continue;
        const o2 = ep.getZ(i) < 0.2, big = hs(Math.floor(j / 4), o2 ? 3 : 7), sm14 = hs(j, o2 ? 11 : 17), d = (big > 0.55 ? (big - 0.55) * 0.26 : 0) + sm14 * sm14 * 0.075;
        ep.setZ(i, ep.getZ(i) + (o2 ? d : -d));
      }
      ex.computeVertexNormals();
    }
    const b = M.nv;
    for (let i = 0; i < ep.count; i++) {
      const x = ep.getX(i), y = ep.getY(i), z = ep.getZ(i), nx = en.getX(i), ny = en.getY(i), nz2 = en.getZ(i), rim = Math.abs(NZ2[i]) < 0.5 && Math.abs(x) < 2.2 && y > 0.2 && y < 3.2;
      let d = 9;
      for (const p of ring4) d = Math.min(d, Math.hypot(p.x - x, p.y - y));
      M.mat(rim ? { a: "broken", grime: 0.45, tint: [0.44, 0.38, 0.33] } : C0);
      M.v(x, y, z, nx, ny, nz2, Math.abs(nz2) > 0.5 ? x : z + x, Math.abs(ny) > 0.5 ? x : y, 1, rim ? null : { blend: d < 0.02 ? 0.9 : 0.12 });
    }
    for (let i = 0; i < ep.count; i++) M.idx.push(b + i);
    M.mat(C0);
    B([-2.35, 0, 0.45], [-2, 4.1, 9]);
    B([5.6, 0, 0.45], [6, 4.1, 9]);
    B([-2.35, 0, 8.7], [1.1, 4.1, 9]);
    B([2.3, 0, 8.7], [6, 4.1, 9]);
    B([1.1, 2.15, 8.7], [2.3, 4.1, 9]);
    M.mat({ a: "timber", grime: 0.8, tint: [0.13, 0.1, 0.08] });
    for (let i = 0; i < 5; i++) B([1.1 + i * 0.24, 0, 8.8], [1.1 + i * 0.24 + 0.234, 2.15, 8.86], { bev: 4e-3 });
    M.mat({ a: "board", grime: 0.7, tint: [0.3, 0.29, 0.28] });
    B([-6, 4.1, 0], [6, 4.3, 9], { bev: 0 });
    M.mat({ a: "floor", b: "dirt", blend: 0.4, grime: 0.8, dust: 0.4, tint: [0.34, 0.33, 0.31] });
    B([-6, -0.28, 0], [6, 0, 9], { bev: 0 });
    M.mat({ a: "timber", grime: 0.7, tint: [0.24, 0.2, 0.16] });
    B([-1.8, 0.62, 0.18], [-1.71, 2.62, 0.27]);
    M.xf(TRS2(0.9, 2.7, 0.24, 0.1, 0, -0.42), () => B([-0.75, -0.04, -0.045], [0.35, 0.04, 0.045]));
    M.xf(TRS2(0.75, 0.53, 0.22, 0.5, 0.05, 0.1), () => B([-0.42, -0.035, -0.045], [0.5, 0.035, 0.045]));
    M.mat({ a: "rust", grime: 0.4, tint: [0.34, 0.28, 0.24] });
    for (const [x, y, dx, dy] of [[-1, 2.8, -0.05, -0.42], [-0.1, 2.74, 0.12, -0.3], [1.58, 1.5, -0.32, -0.06], [-1.74, 1, 0.26, 0.1], [0.35, 0.45, 0.06, 0.24]]) M.tube([[x, y, 0.24], [x + dx * 0.6, y + dy * 0.5, 0.22], [x + dx, y + dy, 0.16]], 8e-3, 5);
    for (let i = 0; i < 70; i++) strew(M, -1.6 + r() * 3.1, 0.46 + 0.05 * r(), 0.04 + r() * 0.38, r, 0.02, { s: 0.25 + r() * 0.45 });
    for (let i = 0; i < 150; i++) strew(M, -1.9 + r() * 5, 0.01, 0.5 + r() * r() * 3, r, 0.03, { s: 0.35 + r() * 0.55 });
    for (let i = 0; i < 40; i++) strew(M, -1.2 + r() * 2.6, 0.02 + 0.22 * r(), 0.52 + r() * 0.35, r, 0.05, { s: 0.6 + r() * 0.6 });
    stack3(M, 1.75, 0.52, 3.1, 1.35, 0, 1, 901, 0, { taper: 0.35, topMiss: 0.4 });
    loose3(M, [[1.45, 1.05, 0.5], [-1.62, 0.8, 1.5, { k: 4 }]], 0, 902, 0);
    spill3(M, 1.25, 0, 1.35, 7);
    const o = new Mesh(geo3(M), mats.prop);
    o.castShadow = o.receiveShadow = true;
    o.name = "nw_room";
    g.add(o);
  }
  console.log("[\u573A\u666F] \u5317\u7A97", I.length / 3 | 0, "\u9762", (performance.now() - t0 | 0) + " \u6BEB\u79D2");
  const at3 = [NW3[0] + wc[0], FH12 + 4.2, NW3[2] + wc[1]];
  return { g, uD, uNt, uFlag, sun: SD, at: at3, flag(v = true) {
    uFlag.value = v ? 1 : 0;
  }, update(dt, t) {
    uTm.value = t;
  } };
}

// src/props/ch3far.js
var V5 = Vector3;
function glowMat(name) {
  const m = new MeshBasicNodeMaterial({ transparent: true, depthWrite: false, fog: false, blending: AdditiveBlending, side: DoubleSide });
  m.name = name;
  m.mrtNode = noN();
  return m;
}
var QN = 120;
var HEADP = [12.3, 0.7, 120.9];
var DOORP = [12.3, 3.55, 123.35];
var PATH = [[11, 121.3], [10.4, 118.6], [8.8, 115.9], [5.8, 114.5], [0, 114.1], [-12, 114.35], [-24, 114], [-34, 114.3], [-39.6, 114.6], [-42, 116.4], [-42.45, 120], [-42.45, 126], [-42.45, 136]];
function makeQueue(E, root) {
  const g = new Group();
  g.name = "queue3";
  g.visible = false;
  root.add(g);
  const r = rnd2(120), C2 = new CatmullRomCurve3(PATH.map((p) => new V5(p[0], 0.7, p[1])), false, "centripetal");
  C2.arcLengthDivisions = 400;
  const LEN = C2.getLength(), GAP = 0.545;
  const bodies = [
    (M) => {
      M.lathe([[0.17, 0], [0.2, 0.05], [0.19, 0.55], [0.175, 0.95], [0.2, 1.22], [0.205, 1.33], [0.15, 1.41], [0.06, 1.45], [0.055, 1.49], [0.088, 1.55], [0.096, 1.62], [0.09, 1.7], [0.05, 1.755], [0, 1.765]], 9);
      M.lathe([[0.15, 1.665], [0.15, 1.68], [0.098, 1.7], [0.092, 1.76], [0.05, 1.79], [0, 1.78]], 9);
    },
    (M) => {
      M.lathe([[0.125, 0], [0.15, 0.05], [0.155, 0.45], [0.185, 0.88], [0.15, 1.05], [0.175, 1.24], [0.165, 1.33], [0.1, 1.4], [0.045, 1.43], [0.045, 1.47], [0.078, 1.52], [0.092, 1.6], [0.086, 1.67], [0.045, 1.72], [0, 1.73]], 9);
      M.lathe([[0, 1.53], [0.05, 1.55], [0.055, 1.6], [0.03, 1.64], [0, 1.65]], 7, { z: 0.095 });
    },
    (M) => {
      M.lathe([[0.15, 0], [0.16, 0.04], [0.15, 0.45], [0.17, 0.8], [0.21, 1], [0.205, 1.28], [0.17, 1.37], [0.075, 1.43], [0.06, 1.47], [0.088, 1.53], [0.097, 1.61], [0.088, 1.69], [0.045, 1.735], [0, 1.745]], 9);
      M.lathe([[0, 0.95], [0.13, 0.98], [0.17, 1.12], [0.14, 1.27], [0, 1.32]], 8, { x: -0.04, z: 0.19 });
    }
  ].map((f) => {
    const M = new Mesh3();
    M.mat({ a: "burlap", grime: 0.6, tint: [0.1, 0.1, 0.1] });
    f(M);
    for (const s of [-1, 1]) M.tube(s > 0 ? [[0.19, 1.3, 0], [0.24, 1.1, -0.06], [0.17, 1.06, -0.24]] : [[-0.19, 1.3, 0], [-0.235, 1.05, 0.02], [-0.2, 0.82, -0.03]], (k) => 0.058 - 0.018 * k, 6);
    return geo3(M);
  });
  const uK2 = uniform(1), uT = uniform(0), uAmb = uniform(new Color(3e-3, 33e-4, 48e-4));
  const manM = new MeshBasicNodeMaterial({ fog: false });
  manM.name = "queue_man";
  {
    const qa = attribute("qa", "vec4");
    manM.colorNode = Fn(() => {
      const a = varying(qa), p = varying(positionGeometry), n2 = varying(normalGeometry), h = vec3(0.16, a.z, -0.24), d = h.sub(p), q = dot(d, d), l = normalize(d), sd = fract(a.x.mul(17.3)), cl22 = mix(mix(vec3(0.55, 0.6, 0.75), vec3(0.95, 0.8, 0.62), step(0.35, sd)), vec3(0.42, 0.36, 0.34), step(0.72, sd)), skin3 = smoothstep(1.46, 1.5, p.y).mul(smoothstep(0.02, -0.04, p.z)).mul(smoothstep(1.7, 1.66, p.y));
      const w = mix(vec3(1, 0.55, 0.22), vec3(0.95, 0.92, 0.8), a.w).mul(a.y).mul(dot(normalize(n2), l).mul(0.7).add(0.3).max(0)).mul(float(58e-4).div(q.add(0.05))).mul(skin3.mul(1.4).add(1)).mul(uK2);
      const dv = vec3(12.3, 2.6, 123.2).sub(positionWorld), dq2 = dv.length(), door = vec3(1, 0.58, 0.25).mul(smoothstep(11, 0.8, dq2).pow(2)).mul(dot(normalize(varying(normalWorld)), dv.div(dq2)).mul(0.75).add(0.1).max(0)).mul(0.085).mul(uK2);
      return vec4(uAmb.add(w).add(door).mul(cl22), 1);
    })();
  }
  const NM = QN + 4, ias = [], ims = bodies.map((b, i) => {
    const o = new InstancedMesh(b, manM, NM), ia = new InstancedBufferAttribute(new Float32Array(NM * 4), 4);
    b.setAttribute("qa", ia);
    ia.setUsage(DynamicDrawUsage);
    ias.push(ia);
    o.frustumCulled = false;
    o.castShadow = o.receiveShadow = false;
    o.instanceMatrix.setUsage(DynamicDrawUsage);
    o.layers.enable(2);
    o.name = "queue_men" + i;
    g.add(o);
    return o;
  });
  const Z0 = new Matrix4().makeScale(0, 0, 0);
  const LN = QN + 4, lg = new InstancedBufferGeometry(), q0 = new PlaneGeometry(1, 1);
  lg.index = q0.index;
  lg.setAttribute("position", q0.attributes.position);
  lg.setAttribute("uv", q0.attributes.uv);
  const A = new InstancedBufferAttribute(new Float32Array(LN * 4), 4), B = new InstancedBufferAttribute(new Float32Array(LN * 4), 4);
  for (const a of [A, B]) a.setUsage(DynamicDrawUsage);
  lg.setAttribute("la", A);
  lg.setAttribute("lb", B);
  lg.instanceCount = LN;
  const lm = glowMat("queue_lamp");
  {
    const la = attribute("la", "vec4"), lb = attribute("lb", "vec4");
    lm.positionNode = Fn(() => {
      const c = la.xyz, f = normalize(cameraPosition.sub(c)), rt = normalize(cross(vec3(0, 1, 0), f)), up = cross(f, rt), s = la.w;
      return c.add(rt.mul(positionGeometry.x.mul(s))).add(up.mul(positionGeometry.y.mul(s))).add(f.mul(0.3));
    })();
    const vb = varying(lb);
    lm.colorNode = Fn(() => {
      const d = uv$1().sub(0.5).length().mul(2).toVar(), core = smoothstep(0.24, 0.06, d), halo = smoothstep(1, 0, d).pow(3.4);
      return vec4(vb.rgb.mul(core.mul(2.6).add(halo.mul(0.62))).mul(vb.w).mul(uK2), 1);
    })();
  }
  const lam = new Mesh(lg, lm);
  lam.frustumCulled = false;
  lam.layers.enable(2);
  lam.renderOrder = 6;
  lam.name = "queue_lamps";
  g.add(lam);
  const [dx, dy, dz] = DOORP, dm = glowMat("bank_door");
  dm.colorNode = Fn(() => {
    const p = uv$1().sub(0.5).mul(vec2(9, 9)).toVar(), w = vec3(1, 0.6, 0.26), box2 = (cx, cy, hx, hy, s) => smoothstep(s, 0, abs(p.x.sub(cx)).sub(hx).max(abs(p.y.sub(cy)).sub(hy)));
    const door = box2(0, -2.05, 0.62, 1.18, 0.05).mul(mix(float(0.55), float(1.25), smoothstep(-3.2, -0.9, p.y))), d = p.sub(vec2(0, -0.35)).length(), wash = exp(d.mul(d).negate().mul(0.55)).mul(0.3).add(exp(d.mul(-1.1)).mul(0.1)), trim = box2(0, -0.62, 1.05, 0.1, 0.04).mul(0.5);
    return vec4(w.mul(door.mul(1.1).add(wash).add(trim.mul(wash).mul(2))).mul(uK2), 1);
  })();
  dm.blending = AdditiveBlending;
  const dq = new Mesh(new PlaneGeometry(9, 9), dm);
  dq.position.set(dx, dy + 0.35, 123.86);
  dq.rotation.y = PI6;
  dq.layers.enable(2);
  dq.name = "bank_door";
  g.add(dq);
  const pm = glowMat("bank_pool");
  pm.colorNode = Fn(() => {
    const p = uv$1().sub(0.5).mul(2), d = p.length();
    return vec4(vec3(1, 0.56, 0.22).mul(smoothstep(1, 0, d).pow(2)).mul(0.1).mul(uK2), 1);
  })();
  const pq = new Mesh(new PlaneGeometry(9, 8), pm);
  pq.rotation.x = -PI6 / 2;
  pq.position.set(dx, 0.74, 121);
  g.add(pq);
  const P2 = [];
  for (let i = 0; i < QN; i++) {
    const u = r(), k = u < 0.4 ? 0 : u < 0.58 ? 3 : u < 0.72 ? 1 : u < 0.9 ? 2 : 4;
    P2.push({ s: r(), k, h: 0.86 + r() * 0.2, hy: k === 2 ? 1.44 : k === 4 ? 1.75 : 0.7 + r() * 0.46, sz: 0.7 + r() * r() * 0.85, br: 0.45 + r() * 0.75, wm: (r() - 0.5) * 0.2, off: (r() - 0.5) * 0.34, jx: (r() - 0.5) * 0.3, yaw: (r() - 0.5) * 1.4, ph: r() * 6.28 });
  }
  const COL = [[1, 0.5, 0.17, 1, 0.62], [0.88, 0.95, 0.94, 1.15, 0.4], [1, 0.2, 0.05, 0.62, 0.24], [1, 0.62, 0.27, 0.85, 0.48], [1, 0.27, 0.1, 0.95, 0.78]];
  const HK = { lantern: [1, 0.5, 0.17, 2, 1.1, 0], torch: [0.92, 0.95, 0.86, 2, 0.8, 1], cig: [1, 0.2, 0.05, 1.2, 0.46, 0], white: [1, 0.97, 0.92, 4.4, 2.45, 1], horse: [1, 0.62, 0.26, 1.9, 0.92, 0] };
  let n = QN, shift = 0, stT = -1, stR = null, talk = 0, kind = "lantern", hd = { on: true, x: HEADP[0], z: HEADP[2], up: 0, dim: 1, yaw: 0 }, lv = null, rs = null, bl = 0, blv = 0, side = [], dirty = true;
  const M42 = new Matrix4(), Qn = new Quaternion(), EU = new Euler(), v = new V5(), s1 = new V5(), pos = new V5(HEADP[0] - 0.2, 1.75, HEADP[2] - 0.3), tmp = new V5();
  const put2 = (i, x, y, z, yaw, h, seed, k, lh, w, ty) => {
    const j = ty ?? (seed < 0.46 ? 0 : seed < 0.76 ? 1 : 2), f = 0.88 + 0.3 * (seed * 7.7 % 1);
    EU.set((seed * 13.1 % 1 - 0.35) * 0.1, yaw, (seed * 5.3 % 1 - 0.5) * 0.07);
    M42.compose(v.set(x, y, z), Qn.setFromEuler(EU), s1.set(h * f, h, h * f));
    for (let q = 0; q < 3; q++) ims[q].setMatrixAt(i, q === j ? M42 : Z0);
    ias[j].setXYZW(i, seed, k, lh, w);
  }, off = (i) => {
    for (const o of ims) o.setMatrixAt(i, Z0);
    A.setXYZW(i, 0, -99, 0, 0);
    B.setXYZW(i, 0, 0, 0, 0);
  };
  const api = {
    g,
    uK: uK2,
    n: QN,
    pos,
    get kind() {
      return kind;
    },
    get alive() {
      return hd.on;
    },
    show(x = true) {
      g.visible = !!x;
    },
    count(k) {
      n = cl5(k | 0, 0, QN);
    },
    head(k = "lantern") {
      if (k === false || k === null) {
        hd.on = false;
        return;
      }
      kind = HK[k] ? k : "lantern";
      lv?.r?.();
      lv = null;
      Object.assign(hd, { on: true, x: HEADP[0], z: HEADP[2], up: 0, dim: 1, yaw: 0 });
      talk = 0;
    },
    talk(k = 0) {
      talk = cl5(+k || 0, 0, 2);
    },
    leave(how = "away") {
      lv?.r?.();
      if (!hd.on) return Promise.resolve();
      return new Promise((res) => {
        lv = { how, t: 0, x: hd.x, z: hd.z, r: res };
      });
    },
    step() {
      stR?.();
      return new Promise((res) => {
        stT = 0;
        stR = res;
      });
    },
    raise() {
      rs?.r?.();
      return new Promise((res) => {
        rs = { t: 0, r: res };
      });
    },
    blink(k = 0) {
      bl = cl5(+k || 0);
    },
    reset() {
      for (const o of [lv, rs]) o?.r?.();
      stR?.();
      lv = rs = stR = null;
      stT = -1;
      shift = 0;
      n = QN;
      talk = bl = blv = 0;
      side.length = 0;
      kind = "lantern";
      Object.assign(hd, { on: true, x: HEADP[0], z: HEADP[2], up: 0, dim: 1, yaw: 0 });
    },
    update(dt, t) {
      if (!g.visible) return;
      uT.value = t;
      if (stT >= 0) {
        stT += dt;
        const k = sm4(0, 1.5, stT);
        shift = k;
        if (stT > 1.5) {
          stT = -1;
          shift = 0;
          P2.push(P2.shift());
          stR?.();
          stR = null;
        }
      }
      for (let i = 0; i < QN; i++) {
        const p = P2[i];
        if (i >= n) {
          off(i);
          continue;
        }
        const u = (0.35 + (i + 1 - shift) * GAP) / LEN;
        if (u >= 1 || u < 0) {
          off(i);
          continue;
        }
        C2.getPointAt(u, v);
        const tx = C2.getTangentAt(u, tmp);
        const nx = -tx.z, nz2 = tx.x, sw = Math.sin(t * 0.7 + p.ph) * 0.03, x = v.x + nx * p.off + sw + p.jx, z = v.z + nz2 * p.off, yaw = Math.atan2(tx.x, tx.z) + p.yaw, c = COL[p.k], fl = p.k === 2 ? 0.35 + 0.65 * Math.pow(0.5 + 0.5 * Math.sin(t * 0.9 + p.ph * 3), 4) : p.k === 0 ? 0.9 + 0.1 * Math.sin(t * 5 + p.ph * 7) : 1;
        put2(i, x, 0.7, z, yaw, p.h, p.s, p.k === 2 ? 0.12 * fl : 0.8 * p.br, p.hy, p.k === 1 ? 1 : 0);
        const ly = 0.7 + p.hy * p.h + Math.sin(t * 1.1 + p.ph) * 0.02;
        A.setXYZW(i, x + Math.sin(t * 0.9 + p.ph) * 0.05 - 0.05, ly, z - 0.32, c[4]);
        A.setW(i, c[4] * p.sz);
        B.setXYZW(i, c[0], cl5(c[1] + p.wm * 0.6, 0.12, 1), cl5(c[2] + p.wm * 0.5, 0.03, 1), c[3] * fl * p.br * (1 - 0.35 * i / QN));
      }
      blv += (bl - blv) * (1 - Math.exp(-dt * 6));
      let ry = 0;
      if (rs) {
        rs.t += dt;
        const q = rs.t;
        ry = 0.42 * sm4(0, 0.55, q) * (1 - sm4(0.95, 1.6, q));
        if (q > 1.6) {
          rs.r();
          rs = null;
        }
      }
      if (lv) {
        lv.t += dt;
        const q = lv.t;
        if (lv.how === "stay") {
          const k = sm4(0.6, 3.4, q);
          hd.x = lerp3(lv.x, 15.6 + side.length * 0.7, k);
          hd.z = lerp3(lv.z, 120.6, k);
          hd.yaw = k * 0.5;
          if (q > 3.6) {
            side.push({ x: hd.x, z: hd.z, kind });
            hd.on = false;
            lv.r();
            lv = null;
          }
        } else {
          const d = sm4(0, 1.1, q), k = cl5((q - 1) / 6.2);
          hd.up = -0.42 * d;
          const e = k;
          hd.x = lerp3(lv.x, 4.75, sm4(0, 0.8, e));
          hd.z = e < 0.7 ? lerp3(lv.z, 118.6, sm4(0, 0.35, e)) : lerp3(118.6, 126.5, (e - 0.7) / 0.3);
          hd.yaw = -1.2;
          hd.dim = 1 - sm4(0.86, 1, e);
          if (k >= 1) {
            hd.on = false;
            lv.r();
            lv = null;
          }
        }
      }
      const HL = (i, o, k0, tk) => {
        const c = HK[k0], sw = tk * (0.24 * Math.sin(t * 3.1) + 0.12 * Math.sin(t * 5.3 + 1)), sy = tk * 0.09 * Math.sin(t * 4.3 + 0.7), h = k0 === "cig" ? 1.4 : 1.12;
        const x = o.x - 0.22 + sw + (o === hd ? blv * 0.55 * Math.sin(t * 6.5) : 0), y = 0.7 + h + (o.up || 0) + ry * (o === hd ? 1 : 0) + blv * (o === hd ? 1 : 0) + sy, z = o.z - 0.36;
        put2(i, o.x, 0.7, o.z, PI6 + (o.yaw || 0), 1, 0.5, 0.9 * (o.dim ?? 1) * (k0 === "white" ? 1.8 : 1), h + (o.up || 0), c[5], k0 === "white" || k0 === "horse" ? 1 : k0 === "torch" ? 2 : 0);
        A.setXYZW(i, x, y, z, c[4] * (1 + (o === hd ? 0.7 : 0) * blv));
        B.setXYZW(i, c[0], c[1], c[2], c[3] * (o.dim ?? 1) * (1 + (o === hd ? 1.6 : 0) * blv));
        return [x, y, z];
      };
      if (hd.on) pos.set(...HL(QN, hd, kind, talk));
      else off(QN);
      for (let i = 0; i < 3; i++) side[i] ? HL(QN + 1 + i, side[i], side[i].kind, 0.12) : off(QN + 1 + i);
      for (let q = 0; q < 3; q++) ims[q].instanceMatrix.needsUpdate = ias[q].needsUpdate = true;
      A.needsUpdate = B.needsUpdate = true;
    }
  };
  return api;
}

// src/props/ch3water.js
var V6 = Vector3;
var { cl: cl10, rnd: rnd3 } = ch3geo_exports;
var TAU4 = Math.PI * 2;
var FH7 = FH;
var CX = 9;
var CZ = 32;
var TOP = 3 * FH7 - SLAB;
var GR = 9.8;
var V0 = 2.2;
var T0 = (Math.sqrt(V0 * V0 + 2 * GR * TOP) - V0) / GR;
var LP = [[5.9, 0.52, 35.4], [12.6, 0.52, 34.3], [11.6, 0.52, 28.4]];
var LC = [1, 0.55, 0.22];
function splashAtlas() {
  const S3 = 160, w = S3 * 4, h = S3 * 2, D7 = new Uint8Array(w * h * 4), r = rnd3(4177);
  for (let k = 0; k < 8; k++) {
    const bl = [];
    const n = 9 + (r() * 7 | 0);
    for (let i = 0; i < n; i++) {
      const y = (r() * 2 - 1) * 0.62, L = 0.14 + 0.4 * r(), x = (r() + r() - 1) * 0.42 * (1 - 0.5 * Math.abs(y));
      bl.push([x, y, 0.03 + 0.085 * r() * r() + 0.02, L, (r() - 0.5) * 0.55]);
    }
    for (let i = 0; i < 26; i++) {
      const a = r() * TAU4, q = 0.45 + 0.45 * r();
      bl.push([Math.cos(a) * q * 0.8, Math.sin(a) * q, 0.012 + 0.022 * r() * r(), 0.02 + 0.05 * r(), 0]);
    }
    const F = new Float32Array(S3 * S3), p1 = r() * 9, p2 = r() * 9, p3 = r() * 9;
    for (let j = 0; j < S3; j++) for (let i = 0; i < S3; i++) {
      const u = (i + 0.5) / S3 * 2 - 1, v = (j + 0.5) / S3 * 2 - 1, wx = 0.05 * Math.sin(v * 9 + p1) + 0.028 * Math.sin(v * 21 + u * 7 + p2) + 0.016 * Math.sin(v * 43 + p3), wy = 0.05 * Math.sin(u * 13 + p2) + 0.03 * Math.sin(u * 31 + v * 9 + p1);
      let f = 0;
      for (const b of bl) {
        const dx = (u + wx * (b[3] > 0.1 ? 1 : 0.2) - b[0] - b[4] * (v - b[1])) / b[2], dy = (v + wy - b[1]) / b[3], d = dx * dx + dy * dy;
        if (d < 7) f += Math.exp(-d * 1.15);
      }
      const hole = 0.5 + 0.5 * Math.sin(u * 17 + p1 + 3 * Math.sin(v * 6 + p3)) * Math.sin(v * 11 + p2 + 2 * Math.sin(u * 9));
      f *= 0.72 + 0.45 * hole;
      F[j * S3 + i] = f * Math.max(0, 1 - Math.pow(Math.max(Math.abs(u), Math.abs(v)), 6));
    }
    const ox = k % 4 * S3, oy = (k >> 2) * S3, at2 = (i, j) => F[cl10(j, 0, S3 - 1) * S3 + cl10(i, 0, S3 - 1)], sm14 = (a, b, x) => {
      const t2 = cl10((x - a) / (b - a));
      return t2 * t2 * (3 - 2 * t2);
    };
    for (let j = 0; j < S3; j++) for (let i = 0; i < S3; i++) {
      const f = at2(i, j), gx = (at2(i + 2, j) - at2(i - 2, j)) * S3 / 12, gy = (at2(i, j + 2) - at2(i, j - 2)) * S3 / 12, a = sm14(0.3, 0.46, f), nz2 = 1 / Math.sqrt(1 + gx * gx * 0.35 + gy * gy * 0.35), rim = sm14(0.28, 0.42, f) * (1 - sm14(0.46, 0.72, f)), sp = Math.pow(cl10((-0.62 * gx * 0.6 + 0.38 * gy * 0.6 + 0.68) * nz2), 14);
      const e = ((oy + j) * w + ox + i) * 4;
      D7[e] = a * 255;
      D7[e + 1] = cl10(a * (sp * 1.05 + rim * 0.42)) * 255;
      D7[e + 2] = cl10(a * (0.35 + 0.65 * (1 - nz2) + 0.25 * sm14(0.8, 1.6, f))) * 255;
      D7[e + 3] = 255;
    }
  }
  const t = new DataTexture(D7, w, h, RGBAFormat);
  t.name = "splash3";
  t.minFilter = LinearMipmapLinearFilter;
  t.magFilter = LinearFilter;
  t.generateMipmaps = true;
  t.needsUpdate = true;
  return t;
}
function makeWater3(E, { gWater, mesh: mesh2, geo: geo9, prop, H: H2, L3, isOn, face: face4 }) {
  const { pt, R: R2 } = E, cv = new V6();
  let k = 0, want = 0, fk = 0, hand = false, fT = 0;
  const uK2 = uniform(0), uT = uniform(0), uFl = uniform(0), uLit = uniform(1);
  const M = (x, y) => texture(MACRO, vec2(x, y)).level(0);
  const lampsAt = (p, dir) => {
    const s = vec3(0).toVar();
    for (const q of LP) {
      const v = vec3(...q).sub(p).toVar(), d2 = dot(v, v).toVar(), c = dot(v.div(d2.sqrt().max(0.05)), dir).toVar();
      s.addAssign(vec3(...LC).mul(float(1).div(d2.add(1.1))).mul(c.max(0).pow(6).mul(2.6).add(c.mul(0.18).add(0.42))));
    }
    return s;
  };
  const sway = (s, dn) => vec2(M(s.mul(0.21), 0.13).g, M(s.mul(0.19).add(0.4), 0.61).g).sub(0.5).mul(dn.mul(0.42).add(0.03));
  const make = () => {
    {
      const N1 = 900, N2 = 130, N = N1 + N2, r = rnd3(41), g = new InstancedBufferGeometry(), q = new PlaneGeometry(1, 1);
      g.index = q.index;
      g.setAttribute("position", q.attributes.position);
      g.setAttribute("uv", q.attributes.uv);
      const A = new Float32Array(N * 4), B = new Float32Array(N * 4);
      for (let i = 0; i < N; i++) {
        const f = i < N1;
        A.set([r() * TAU4, f ? Math.pow(r(), 0.62) : 0.1 + 0.42 * r(), r(), f ? 0.055 + 0.105 * r() * r() + (i % 9 ? 0 : 0.05) : 0.05 + 0.09 * r()], i * 4);
        B.set([r() * 8 | 0, r() < 0.5 ? -1 : 1, f ? 0.6 + 0.9 * r() : 1.2 + 3.1 * Math.pow(r(), 1.5), f ? 0 : 1], i * 4);
      }
      g.setAttribute("ca", new InstancedBufferAttribute(A, 4));
      g.setAttribute("cb", new InstancedBufferAttribute(B, 4));
      g.instanceCount = N;
      const m = new MeshBasicNodeMaterial({ transparent: true, depthWrite: false, fog: false, side: DoubleSide });
      m.forceSinglePass = true;
      m.name = "water3_col";
      m.mrtNode = noN();
      m.blending = CustomBlending;
      m.blendSrc = OneFactor;
      m.blendDst = OneMinusSrcAlphaFactor;
      m.blendSrcAlpha = ZeroFactor;
      m.blendDstAlpha = OneFactor;
      const ca = attribute("ca", "vec4"), cb = attribute("cb", "vec4"), tex = splashAtlas(), vL = varying(vec3(0), "vCL"), vA = varying(float(0), "vCA"), vN = varying(float(0), "vCN"), vD = varying(float(0), "vCD");
      const near = smoothstep(2.6, 1, cameraPosition.xz.sub(vec2(CX, CZ)).length());
      m.positionNode = Fn(() => {
        const isS = cb.w, isF0 = isS.oneMinus(), T1 = mix(float(T0), cb.z.mul(2 / GR).max(0.16), isS).toVar(), cyc = uT.div(T1).add(ca.z), ph = fract(cyc).toVar(), an = floor(cyc).mul(0.6180339).add(ca.x).mul(TAU4).toVar(), t = ph.mul(T1).toVar(), cs = vec2(cos(an), sin(an)).toVar();
        const h = t.mul(V0).add(t.mul(t).mul(GR / 2)), dn = h.div(TOP), s = uT.sub(t), sid = floor(ca.x.mul(5 / TAU4)).min(4).toVar(), stray = step(fract(ca.z.mul(9.13)), 0.13).toVar(), puls = smoothstep(0.38, 0.62, M(s.mul(0.41), sid.mul(0.19).add(0.23)).g.mul(0.7).add(M(s.mul(1.2), sid.mul(0.31).add(0.11)).r.mul(0.3))).toVar(), wo = sway(s, dn), sa = sid.mul(TAU4 / 5).add(s.mul(0.55)).add(M(s.mul(0.17), sid.mul(0.17).add(0.05)).r.sub(0.5).mul(3.2)).toVar(), sr = M(s.mul(0.29), sid.mul(0.21).add(0.4)).g.mul(1.1).add(0.45).mul(dn.mul(0.235).add(0.045)).mul(near.mul(0.95).add(1)).toVar(), or = ca.y.mul(dn.mul(0.085).add(0.035)).mul(stray.mul(2.6).add(1)).mul(near.mul(1.1).add(1)).toVar(), ox = vec2(cos(sa), sin(sa)).mul(sr).add(cs.mul(or)).toVar();
        const pF = vec3(CX, TOP, CZ).add(vec3(wo.x, h.negate(), wo.y)).add(vec3(ox.x, 0, ox.y)), dF = vec3(cs.x.mul(0.03), -1, cs.y.mul(0.03)), vF = t.mul(GR).add(V0);
        const wB = sway(uT.sub(T0), float(1)), hs = cb.z.mul(t).sub(t.mul(t).mul(GR / 2)), oS = ca.y.mul(t.mul(3.4).add(1)), pS = vec3(CX, 0, CZ).add(vec3(wB.x.add(cs.x.mul(oS)), hs.max(0).add(0.03), wB.y.add(cs.y.mul(oS)))), dS = normalize(vec3(cs.x.mul(ca.y).mul(3.4), cb.z.sub(t.mul(GR)), cs.y.mul(ca.y).mul(3.4)));
        const c = mix(pF, pS, isS).toVar(), dir = mix(dF, dS, isS).normalize().toVar(), sp = mix(vF, float(4), isS), tc = cameraPosition.sub(c).toVar(), dist = tc.length().toVar(), f = tc.div(dist).toVar(), cr = cross(dir, f).add(vec3(1e-4, 0, 0)).toVar(), sn = cr.length().toVar(), rt = cr.div(sn).toVar(), up = cross(f, rt).toVar();
        const nr = smoothstep(2.6, 0.8, dist).toVar();
        vN.assign(smoothstep(8, 3.4, dist));
        const W = ca.w.mul(mix(puls.mul(0.72).add(0.42).mul(dn.mul(0.42).add(0.62)).mul(stray.mul(-0.35).add(1)), ph.mul(1).add(0.5), isS)).mul(nr.mul(-0.52).add(1)).mul(isF0.mul(nr.oneMinus()).mul(near.oneMinus()).mul(-0.3).add(1)).toVar(), Ln = max(W.mul(1.15), W.mul(1.25).add(sp.mul(near.mul(-0.0135).mul(isF0).add(isF0.mul(0.0135)).add(0.0105)).mul(cb.z.min(1.4))).mul(sn)).mul(nr.mul(1.5).add(1));
        const on = step(fract(ca.z.mul(7.31)), uK2.mul(1.02)).mul(step(0.72, dist));
        vA.assign(on.mul(smoothstep(0.45, 1.25, dist)).mul(mix(smoothstep(0, 0.03, ph), smoothstep(1, 0.35, ph).mul(smoothstep(0, 0.08, ph)).mul(0.85).mul(smoothstep(1, 2.4, dist)), isS)).mul(mix(float(1), smoothstep(0, 0.3, c.y).mul(0.6).add(0.4), float(1).sub(isS))));
        const isF = float(1).sub(isS), far = float(1).sub(nr), lat = abs(dot(ox, normalize(vec2(rt.x, rt.z).add(1e-5)))).div(dn.mul(0.3).add(0.1)).clamp(0, 1).toVar(), edge2 = smoothstep(0.45, 1, lat).mul(isF).mul(far).toVar(), bk2 = dot(ox, normalize(vec2(f.x, f.z).add(1e-5))).div(dn.mul(0.3).add(0.1)).clamp(-1, 1), upd = mix(float(1), smoothstep(0.12, 0.85, dn).mul(0.6).add(0.38), isF.mul(far));
        vD.assign(isF.mul(far).mul(float(1).sub(edge2)));
        vL.assign(lampsAt(c, f.negate()).mul(nr.mul(1.1).add(1.9)).mul(mix(float(1), bk2.mul(0.28).add(0.72), isF.mul(far))).add(vec3(0.6, 0.71, 0.88).mul(exp(h.min(TOP).mul(-0.05)).mul(0.16).mul(isF).add(0.13)).mul(nr.mul(-0.35).add(1))).mul(upd).add(vec3(0.5, 0.68, 1).mul(edge2.mul(0.5).mul(dn.mul(-0.45).add(1)))));
        return c.add(rt.mul(positionGeometry.x.mul(W).mul(2).mul(on))).add(up.mul(positionGeometry.y.mul(Ln).mul(2).mul(on)));
      })();
      m.colorNode = Fn(() => {
        const u = uv$1(), id = floor(cb.x.add(0.5)).toVar(), tu = vec2(mix(u.x, float(1).sub(u.x), step(0, cb.y)).add(id.mod(4)).div(4), u.y.add(floor(id.add(0.5).div(4))).div(2)), tx0 = texture(tex, tu), ty = u.y.mul(2).sub(1).abs(), tp = smoothstep(0.98, 0.3, ty.add(u.x.mul(2).sub(1).abs().mul(0.42))), tx = vec3(tx0.r.mul(tp), tx0.g.mul(tp), tx0.b), al = tx.r.mul(vN.mul(-0.1).add(vD.mul(-0.17)).add(0.36)).add(tx.g.mul(vD.mul(-0.1).add(0.6))).mul(vA).mul(vN.mul(-0.25).add(1)).clamp(0, 1);
        const c = vL.mul(tx.b.mul(0.34).add(0.1).add(tx.g.mul(1.75)));
        const A2 = (x, y) => texture(MACRO, vec2(x, y)).a, sx = u.x.mul(0.6).add(ca.z.mul(7.7)).add(M(u.y.mul(0.31).add(ca.x), ca.z.mul(3.1)).r.sub(0.5).mul(0.1)).toVar(), th = smoothstep(0.6, 0.9, A2(sx, u.y.mul(0.055).add(ca.x))).toVar(), bk2 = smoothstep(0.4, 0.66, texture(MACRO, vec2(sx.mul(1.3), u.y.mul(0.6).add(ca.z.mul(5.3)))).g).toVar(), bead = smoothstep(0.78, 0.95, A2(u.x.mul(1.15).add(ca.x.mul(1.7)), u.y.mul(0.62).add(ca.z))).toVar(), gl = smoothstep(0.55, 0.95, A2(sx.mul(1.9), u.y.mul(1.7).add(ca.x))), ev = smoothstep(1, 0.25, u.x.mul(2).sub(1).abs()).mul(smoothstep(1, 0.3, ty)).mul(vA).toVar(), t2 = th.mul(bk2).toVar(), an = t2.mul(0.1).add(bead.mul(0.1)).mul(ev).toVar(), cn = vL.mul(t2.mul(gl.mul(0.85).add(0.07)).add(bead.mul(gl.mul(0.7).add(0.12)))).mul(0.62).mul(ev);
        return vec4(mix(c.mul(al), cn, vN).mul(uLit), mix(al, an, vN));
      })();
      const o = mesh2(g, m, gWater, "col", false);
      o.frustumCulled = false;
      o.receiveShadow = false;
      o.renderOrder = 24;
      H2.wcol = o;
    }
    {
      const N = 5400, NF = 3700, r = rnd3(33), g = new InstancedBufferGeometry(), q = new PlaneGeometry(1, 1);
      g.index = q.index;
      g.setAttribute("position", q.attributes.position);
      g.setAttribute("uv", q.attributes.uv);
      const A = new Float32Array(N * 4), B = new Float32Array(N * 4);
      for (let i = 0; i < N; i++) {
        const fall = i < NF, out = i % 3 === 0, rr = fall ? out ? 0.55 + 1.15 * Math.pow(r(), 1.6) : 0.62 * Math.sqrt(r()) : 0.08 + r() * 0.5;
        A.set([r() * TAU4, rr, fall ? -1 : 0.6 + 3.5 * Math.pow(r(), 1.8), r()], i * 4);
        B.set([fall ? 0.06 + r() * 0.3 : 0.25 + r() * r() * 2.6, 0.45 + r() * r() * r() * 2.1, r(), 0.3 + r() * r() * 1.7], i * 4);
      }
      g.setAttribute("wa", new InstancedBufferAttribute(A, 4));
      g.setAttribute("wb", new InstancedBufferAttribute(B, 4));
      g.instanceCount = N;
      const m = glowMat("water3_drop");
      m.mrtNode = noN();
      const wa = attribute("wa", "vec4"), wb2 = attribute("wb", "vec4"), isF = step(wa.z, 0), T1 = mix(wa.z.mul(2 / GR).max(0.12), float(T0), isF).toVar(), cyc = uT.div(T1).add(wa.w), ph = fract(cyc), sd = floor(cyc).mul(0.6180339).add(wa.x), wB = sway(uT.sub(T0), float(1));
      const pos = (f) => {
        const t = f.mul(T1), an = sd.mul(TAU4), hF = t.mul(V0).add(t.mul(t).mul(GR / 2)), dn = hF.div(TOP), yS = wa.z.mul(t).sub(t.mul(t).mul(GR / 2)), rad = mix(wa.y.add(wb2.x.mul(t)), wa.y.mul(dn.mul(0.62).add(0.38)).add(wb2.x.mul(dn).mul(0.6)), isF), w = mix(wB, sway(uT.sub(ph.mul(T1)), dn), isF);
        return vec3(cos(an).mul(rad).add(CX).add(w.x), mix(yS, float(TOP).sub(hF), isF).max(0.012), sin(an).mul(rad).add(CZ).add(w.y));
      };
      const vL = varying(vec3(0), "vWL");
      m.positionNode = Fn(() => {
        const c = pos(ph).toVar(), c1 = pos(ph.sub(float(46e-4).div(T1)).max(0)).toVar(), dl = c.sub(c1).toVar(), len = dl.length().max(5e-4).toVar(), dir = dl.div(len), tc = cameraPosition.sub(c).toVar(), dist = tc.length().toVar(), f = tc.div(dist), rt = normalize(cross(dir, f).add(vec3(1e-5, 0, 0))), W = mix(float(4e-3), float(26e-4), isF).mul(wb2.y).mul(smoothstep(0.4, 2.2, dist).mul(0.62).add(0.38)).max(dist.mul(58e-5)), Ln = len.add(W.mul(2));
        const vis = step(wb2.z, uK2.mul(1.05)).mul(step(0.55, dist));
        vL.assign(lampsAt(c, f.negate()).mul(mix(float(2.7), float(1.9), isF)).add(vec3(0.6, 0.7, 0.85).mul(mix(float(0.1), float(0.05), isF))).mul(wb2.w).mul(vis).mul(smoothstep(0.55, 1.9, dist).mul(0.85).add(0.15)).mul(mix(smoothstep(1, 0.75, ph), float(1), isF)).mul(wb2.y.mul(36e-4).div(W).clamp(0.18, 0.8)));
        return c.add(rt.mul(positionGeometry.x.mul(W).mul(2)).mul(vis)).add(dir.mul(positionGeometry.y.mul(Ln)).mul(vis));
      })();
      m.colorNode = Fn(() => {
        const u = uv$1().sub(0.5).mul(2), a = smoothstep(1, 0.1, abs(u.x)).mul(smoothstep(1, 0.25, abs(u.y)));
        return vec4(vL.mul(a).mul(uLit), 1);
      })();
      const o = mesh2(g, m, gWater, "drops", false);
      o.frustumCulled = false;
      o.receiveShadow = false;
      o.renderOrder = 25;
    }
    {
      const pg = new CircleGeometry(7.2, 72).rotateX(-Math.PI / 2), pm = new MeshStandardNodeMaterial({ transparent: true, roughness: 0.09, metalness: 0, depthWrite: false });
      pm.name = "pool3";
      pm.color.set(460550);
      const W = positionWorld.xz.sub(vec2(CX, CZ));
      const cover = Fn(() => {
        const n = texture(MACRO, positionWorld.xz.mul(0.13)).g.sub(0.5).mul(0.9).add(texture(MACRO, positionWorld.xz.mul(0.41)).r.sub(0.5).mul(0.35)), d = W.length().div(7.2);
        return smoothstep(0.1, -0.06, d.sub(uFl.mul(0.86)).add(n)).mul(smoothstep(0, 0.05, uFl));
      });
      const nW = Fn(() => {
        const d = W.length().max(0.05), dr = W.div(d), rp = sin(d.mul(17).sub(uT.mul(15))).mul(exp(d.mul(-0.5))).add(sin(d.mul(29).add(W.x.mul(3)).sub(uT.mul(21))).mul(exp(d.mul(-0.8))).mul(0.7)).mul(uK2).mul(0.2), a = texture(MACRO, positionWorld.xz.mul(1.1).add(vec2(uT.mul(0.07), uT.mul(-0.05)))), b = texture(MACRO, positionWorld.xz.mul(2.9).sub(vec2(uT.mul(0.1), uT.mul(0.03)))), w = uK2.mul(0.75).add(0.25);
        return vec3(dr.x.mul(rp).add(a.r.sub(0.5).mul(0.12).add(b.g.sub(0.5).mul(0.08)).mul(w)), 1, dr.y.mul(rp).add(a.g.sub(0.5).mul(0.12).add(b.r.sub(0.5).mul(0.08)).mul(w))).normalize();
      });
      pm.opacityNode = cover().mul(0.84);
      pm.normalNode = cameraViewMatrix.mul(vec4(nW(), 0)).xyz.normalize();
      pm.emissiveNode = Fn(() => {
        const E1 = normalize(cameraPosition.sub(positionWorld)).toVar(), n = nW().toVar(), Rf = reflect(E1.negate(), n).toVar(), fr = float(0.035).add(float(1).sub(dot(n, E1).clamp(0, 1)).pow(5).mul(0.9)).toVar(), s = vec3(0).toVar();
        for (const q of LP) {
          const v = vec3(...q).sub(positionWorld), d = v.length();
          s.addAssign(vec3(1, 0.56, 0.2).mul(exp(dot(Rf, v.div(d)).sub(1).mul(d.mul(d).mul(95).min(5200).max(160)))).mul(5.5));
          s.addAssign(vec3(1, 0.5, 0.18).mul(exp(dot(Rf, v.div(d)).sub(1).mul(42))).mul(0.1));
        }
        const ax = vec2(CX, CZ).sub(positionWorld.xz), rh = Rf.xz.length().max(0.05), off = abs(ax.x.mul(Rf.z).sub(ax.y.mul(Rf.x))).div(rh), fw = step(0, dot(ax, Rf.xz));
        s.addAssign(vec3(0.8, 0.62, 0.44).mul(exp(off.mul(off).mul(-5.5))).mul(fw).mul(uK2).mul(0.55));
        return s.mul(fr).mul(cover());
      })();
      const pool = mesh2(pg, pm, gWater, "pool", false);
      pool.position.set(CX, 0.022, CZ);
      pool.renderOrder = 3;
      H2.wpool = pool;
    }
    {
      const N = 22, r = rnd3(57), g = new InstancedBufferGeometry(), q = new PlaneGeometry(1, 1);
      g.index = q.index;
      g.setAttribute("position", q.attributes.position);
      g.setAttribute("uv", q.attributes.uv);
      const A = new Float32Array(N * 4);
      for (let i = 0; i < N; i++) A.set([r() * TAU4, 0.5 + 0.9 * r(), (i + r() * 0.6) / N, r()], i * 4);
      g.setAttribute("ma", new InstancedBufferAttribute(A, 4));
      g.instanceCount = N;
      const m = glowMat("water3_mist");
      m.mrtNode = noN();
      const ma = attribute("ma", "vec4"), vM = varying(vec3(0), "vML"), LT = 2.3;
      m.positionNode = Fn(() => {
        const cyc = uT.div(LT).add(ma.z), ph = fract(cyc).toVar(), an = floor(cyc).mul(0.6180339).add(ma.x).mul(TAU4), e = float(1).sub(exp(ph.mul(-2.6))), rad = e.mul(ma.y).mul(1.35).add(0.12), c = vec3(cos(an).mul(rad).add(CX), e.mul(ma.w.mul(0.42).add(0.16)).add(0.1), sin(an).mul(rad).add(CZ)).toVar(), tc = cameraPosition.sub(c), dist = tc.length(), f = tc.div(dist), rt = normalize(cross(vec3(0, 1, 0), f)), up = cross(f, rt), S3 = e.mul(0.95).add(0.34).mul(ma.w.mul(0.4).add(0.8));
        vM.assign(lampsAt(c, f.negate()).mul(0.8).add(vec3(0.55, 0.66, 0.82).mul(0.1)).mul(smoothstep(0, 0.1, ph)).mul(float(1).sub(ph).pow(1.6)).mul(smoothstep(0.7, 2.6, dist)).mul(uK2));
        return c.add(rt.mul(positionGeometry.x.mul(S3).mul(2))).add(up.mul(positionGeometry.y.mul(S3).mul(1.25)));
      })();
      m.colorNode = Fn(() => {
        const u = uv$1().sub(0.5).mul(2).toVar(), n = texture(MACRO, uv$1().mul(0.42).add(vec2(ma.w.mul(3.7), ma.x.add(uT.mul(0.03))))).g, d = u.length().add(n.sub(0.5).mul(0.75));
        return vec4(vM.mul(smoothstep(1, 0.05, d).pow(1.8)).mul(smoothstep(1, 0.7, u.length())).mul(smoothstep(0, 0.42, positionWorld.y)).mul(0.125).mul(uLit), 1);
      })();
      const o = mesh2(g, m, gWater, "mist", false);
      o.frustumCulled = false;
      o.receiveShadow = false;
      o.renderOrder = 27;
      H2.mist = o;
    }
    H2.hole = mesh2(geo9(tankHole()), prop, gWater, "tankhole", false);
    H2.hole.visible = false;
    {
      const n = 48, P2 = [CX, TOP - 0.013, CZ], U = [0.5, 0.5], I = [];
      for (let i = 0; i <= n; i++) {
        const a = i / n * TAU4, k2 = HOLER(a);
        P2.push(CX + Math.cos(a) * k2, TOP - 0.013, CZ + Math.sin(a) * k2);
        U.push(1, i / n);
        if (i) I.push(0, i, i + 1);
      }
      const g = new BufferGeometry();
      g.setAttribute("position", new Float32BufferAttribute(P2, 3));
      g.setAttribute("aR", new Float32BufferAttribute(P2.map((_, i) => i).filter((i) => i % 3 === 0).map((i) => i ? 1 : 0), 1));
      g.setAttribute("uv", new Float32BufferAttribute(U, 2));
      g.setIndex(I);
      const m = new MeshBasicNodeMaterial({ fog: false, side: DoubleSide });
      m.name = "water3_sky";
      m.mrtNode = noN();
      const q = positionWorld.xz.sub(vec2(CX, CZ)), rr = varying(attribute("aR", "float"), "vHR"), vw = normalize(positionWorld.sub(cameraPosition)), sk2 = vw.xz.div(vw.y.max(0.2)), n1 = texture(MACRO, sk2.mul(0.16).add(vec2(uT.mul(4e-3), 0.3))).g, n2 = texture(MACRO, sk2.mul(0.47).add(vec2(0.2, uT.mul(7e-3)))).r;
      m.colorNode = Fn(() => {
        const c = mix(vec3(22e-4, 34e-4, 66e-4), vec3(0.0125, 0.016, 0.025), smoothstep(0.36, 0.66, n1.mul(0.65).add(n2.mul(0.35)))).toVar();
        c.addAssign(vec3(0.015, 42e-4, 16e-4).mul(smoothstep(0.3, -1.1, q.x)).mul(n2.mul(0.8).add(0.4)));
        const off = q.add(sk2.mul(0.34)), wall3 = smoothstep(1.16, 0.98, off.length().div(mix(float(1), float(1.06), n2)));
        return vec4(c.mul(wall3.mul(0.93).add(0.07)).mul(smoothstep(1, 0.93, rr)).mul(uLit), 1);
      })();
      const o = mesh2(g, m, gWater, "holesky", false);
      o.castShadow = o.receiveShadow = false;
      H2.hsky = o;
      o.visible = false;
    }
  };
  const hole = (v) => {
    if (H2.hole) H2.hole.visible = H2.hsky.visible = !!v;
  };
  let wm = 0, wb = null;
  const wetMen = (w) => {
    const U = state_default.__tune;
    if (!U?.cloth || w === wm) return;
    if (wm === 0) wb = { cloth: U.cloth.value, gear: U.gear.value, oil: U.oil.value, dry: U.dry.value };
    wm = w;
    U.cloth.value = wb.cloth * (1 - 0.36 * w);
    U.gear.value = wb.gear * (1 - 0.35 * w);
    U.oil.value = wb.oil + 1.3 * w;
    U.dry.value = wb.dry * (1 - w);
  };
  const api = {
    pos: new V6(CX, 0, CZ),
    get k() {
      return k;
    },
    set k(v) {
      hand = true;
      k = want = cl10(+v || 0);
    },
    get on() {
      return k > 0.02;
    },
    start() {
      hand = false;
      want = 1;
      hole(true);
      return E.__wait(0.8);
    },
    stop() {
      hand = false;
      want = 0;
      return E.__wait(4.5);
    },
    floor(v = 1) {
      fk = cl10(+v || 0);
      uFl.value = fk;
    },
    inside(p) {
      if (k < 0.05 || !p) return false;
      const x = (p.x ?? p[0]) - CX, z = (p.z ?? p[2]) - CZ, y = p.y ?? p[1] ?? 0;
      return y < TOP && y > -0.3 && Math.hypot(x, z) < 0.3 + 0.5 * Math.sqrt(k);
    },
    make,
    hole,
    uLit,
    step(dt, t, cam) {
      uT.value = t;
      if (!hand) k += (want - k) * (1 - Math.exp(-dt * (want > k ? 3.2 : 0.75)));
      if (k < 4e-3 && want === 0) k = 0;
      uK2.value = k;
      if (H2.mist) {
        H2.mist.visible = k > 0.02;
        H2.wcol.visible = k > 4e-3;
        H2.wpool.visible = fk > 5e-3;
      }
      gWater.visible = isOn() && (k > 0 || fk > 0 || !!H2.hole?.visible);
      if (k > 0.02) {
        fT -= dt;
        if (fT < 0) {
          fT = 0.07;
          for (let i = 0; i < 2; i++) pt.emit(0, { x: CX + R2(-0.7, 0.7), y: R2(0.05, 0.4), z: CZ + R2(-0.7, 0.7) }, cv.set(R2(-1.5, 1.5), R2(0.3, 1.4), R2(-1.5, 1.5)), R2(0.8, 1.6), 0.22, R2(1, 1.9), -0.8, 1.4, Math.random(), 0, 0.2 * k);
        }
        if (!hand || fk < k * 0.9) uFl.value = fk = Math.max(fk, Math.min(1, fk + dt * 0.085 * k));
      }
      const dc = cam ? Math.hypot(cam.position.x - CX, cam.position.z - CZ) : 9;
      L3.wat.k = 2.6 * k * (0.18 + 0.82 * Math.min(1, Math.max(0, (dc - 0.9) / 1.6)));
      L3.wat.on = isOn() && k > 0.02;
      wetMen(isOn() ? Math.max(k * 0.55, Math.min(1, fk * 1.6)) : 0);
    },
    reset() {
      wetMen(0);
      k = want = fk = 0;
      hand = false;
      uFl.value = uK2.value = 0;
      hole(false);
      gWater.visible = false;
    }
  };
  return api;
}

// src/props/ch3bank.js
var PI10 = Math.PI;
var lerp6 = (a, b, k) => a + (b - a) * k;
var ST = 0.7;
var ROW = [[-118.4, -103.6, 1.4, 1.08], [-103.6, -90.6, 0, 0.92], [-90.6, -72.6, 2, 1.1], [-72.6, -58.6, 0.4, 0.9], [-58.6, -42.6, 3.2, 1.13], [-42.6, -24.8, 0.3, 0.95], [-24.8, -9, 2.4, 1.12], [-9, 4.8, 0.8, 0.97], [4.8, 29.6, 0, 1], [29.6, 44.5, 2.6, 0.9], [44.5, 66.2, 0.6, 1.05], [66.2, 72, 1.8, 0.88], [87.9, 106.6, 1.2, 1.06], [106.6, 123.6, 0.2, 0.96], [123.6, 142, 2.4, 1.08]];
var FRONT = 142;
var WT = [[1, 0.97, 0.92], [0.8, 0.55, 0.46], [1.02, 1, 0.98], [1.12, 1.02, 0.84], [0.78, 0.82, 0.86], [0.86, 0.6, 0.5], [1.06, 1, 0.9], [0.76, 0.7, 0.66], [1.03, 0.99, 0.92], [0.88, 0.58, 0.47], [1.1, 1.02, 0.88], [0.74, 0.8, 0.86], [0.84, 0.58, 0.48], [1.08, 1.02, 0.92], [0.8, 0.8, 0.82]];
var wallTint = (P2) => {
  let t = vec3(1);
  ROW.forEach(([a, b], i) => {
    t = mix(t, vec3(...WT[i]), step(a, P2.x).mul(step(P2.x, b)));
  });
  return mix(t, vec3(1), step(FRONT, P2.z));
};
var rowOf = (x) => {
  for (const r of ROW) if (x >= r[0] && x < r[1]) return r;
  return null;
};
var RUIN = [[29.6, 34.6, 8.2, 1], [-58.6, -52.2, 13.5, 1], [61.5, 66.2, 19, -1]];
var ruinY = (x, y) => {
  for (const [a, b, h, s] of RUIN) if (x > a - 0.5 && x < b + 0.5) {
    const u = (x - a) / (b - a), k = s > 0 ? 1 - u : u;
    return h + (1 - k) * 7 * Math.pow(1 - k, 0.6) + (hash2(Math.floor(x / 0.7), 3) - 0.5) * 1.5;
  }
  return 1e9;
};
var warp = (x, y, z, o) => {
  if (z > FRONT || z < 119.5) {
    o[0] = x;
    o[1] = y;
    o[2] = z;
    return o;
  }
  const r = rowOf(x);
  let Y = y, Z = z;
  if (r) {
    Y = ST + (y - ST) * r[3];
    Z = z + r[2];
    const c = ruinY(x, Y);
    if (Y > c) Y = c;
  }
  o[0] = x;
  o[1] = Y;
  o[2] = Z;
  return o;
};
var uK = uniform(1);
var uFire = uniform(1);
var SOOT = [[31.5, 8, 6], [-54, 13, 7], [-14.5, 9.4, 3.2], [39.4, 7.6, 3], [63.5, 17, 5.5], [-35.5, 11.6, 2.6], [-66, 7, 3.4]];
var farLight = (P2, N) => {
  const fk = sin(time.mul(1.7)).mul(sin(time.mul(0.63).add(1.3))).mul(0.12).add(0.88), f = dot(N, vec3(-0.86, 0.28, -0.43)).max(0);
  const sky = vec3(0.0105, 0.0135, 0.0215).mul(N.y.mul(0.45).add(0.62)), fire = vec3(1, 0.36, 0.135).mul(0.05).mul(f).mul(fk).mul(smoothstep(110, -60, P2.x).mul(0.75).add(0.35)).mul(smoothstep(1, 26, P2.y).mul(0.55).add(0.55)), riv = vec3(1, 0.15, 0.055).mul(0.02).mul(exp(P2.y.sub(ST).mul(-0.16))).mul(N.z.negate().mul(0.6).add(0.4).max(0)).mul(fk), dp = P2.sub(vec3(12.3, 2.6, 121.6)), dq = dot(dp, dp), door = vec3(1, 0.58, 0.25).mul(0.62).div(dq.mul(0.55).add(1.6)).mul(smoothstep(17, 3, dq.sqrt()));
  const lx = fract(P2.x.add(112).div(12).add(0.5)).sub(0.5).mul(12), ly = P2.y.sub(4.6), lamp = vec3(1, 0.6, 0.29).mul(float(0.052).div(lx.mul(lx).add(ly.mul(ly).mul(0.55)).mul(0.22).add(1))).mul(smoothstep(127, 123, P2.z)).mul(N.z.negate().mul(0.6).add(0.4).max(0));
  return sky.add(fire.mul(uFire)).add(riv).add(door).add(lamp);
};
var dayLight = (P2, N) => {
  const nl = dot(N, vec3(SUN.dir.x, SUN.dir.y, SUN.dir.z)).max(0), sun = vec3(11.4, 7, 3.4).mul(0.3183).mul(nl).mul(sunVis()), sky = mix(vec3(0.13, 0.13, 0.135), vec3(0.33, 0.4, 0.53), N.y.mul(0.5).add(0.5)).mul(smoothstep(-1, 9, P2.y).mul(0.35).add(0.65)).mul(0.6);
  return sky.add(sun);
};
var dayHaze = (c, P2) => {
  const d = P2.z.sub(108).max(0), n = texture(MACRO, vec2(P2.x.mul(6e-3).add(time.mul(11e-4)), P2.y.mul(0.013))).g, y = P2.y.sub(ST).max(0), k = float(1).sub(exp(d.mul(-5e-3))).mul(0.9).add(exp(y.mul(-0.3)).mul(n).mul(0.06)).add(0.012);
  return mix(c, mix(vec3(0.62, 0.56, 0.52), vec3(0.5, 0.55, 0.64), smoothstep(4, 40, y)), k.clamp(0, 0.9));
};
var haze = (c, P2) => {
  const d = P2.z.sub(116).max(0), k = float(1).sub(exp(d.mul(-0.0125))).mul(0.93).toVar(), y = P2.y.max(0), fd = smoothstep(22, 70, d), hz = mix(vec3(56e-4, 54e-4, 86e-4), vec3(0.0118, 52e-4, 56e-4), exp(y.mul(-0.055))).mul(mix(float(1), mix(float(0.36), float(0.8), exp(y.mul(-0.045))), fd)), n = texture(MACRO, vec2(P2.x.mul(6e-3).add(time.mul(11e-4)), P2.y.mul(0.013))).g, low = exp(y.sub(ST).mul(-0.22)).mul(n.mul(1.2).add(0.1)).mul(0.34);
  return mix(c, hz.mul(n.mul(0.5).add(0.75)), k.add(low).clamp(0, 0.96));
};
var wallMat = (day = false) => {
  const m = new MeshBasicNodeMaterial({ fog: false });
  m.name = day ? "bank3_wall_d" : "bank3_wall";
  const tn = varying(attribute("tint", "vec4")), a1 = varying(attribute("aux1", "vec4")), ng = varying(normalGeometry);
  m.colorNode = Fn(() => {
    const P2 = positionWorld.toVar(), N = normalize(ng).toVar(), q = mix(P2.xy, P2.zy, step(0.7, abs(N.x))), a = texture(MACRO, q.mul(0.075)), b = texture(MACRO, vec2(q.x.mul(0.31), q.y.mul(0.045))), c = texture(MACRO, q.mul(0.52).add(0.3));
    let al = tn.rgb.mul(tn.rgb).mul(1.5).mul(a.g.mul(0.75).add(0.55)).mul(b.r.mul(0.75).add(0.58)).mul(c.g.mul(0.45).add(0.75)).mul(a1.x.mul(0.55).oneMinus());
    const peel = smoothstep(0.63, 0.7, a.r.mul(0.5).add(c.b.mul(0.32)).add(b.g.mul(0.22)));
    al = mix(al, vec3(0.115, 0.082, 0.062).mul(c.r.mul(0.8).add(0.5)), peel.mul(step(abs(N.y), 0.5)).mul(0.75));
    let so = float(0);
    for (const [x, y, r] of SOOT) {
      const d = P2.xy.sub(vec2(x, y)).div(vec2(r, r)), e = vec2(d.x.mul(d.y.max(0).mul(0.35).add(1).reciprocal().mul(1.25)), d.y.greaterThan(0).select(d.y.mul(0.42), d.y.mul(1.5)));
      so = max(so, smoothstep(1, 0.25, e.length().add(c.g.sub(0.5).mul(0.7))));
    }
    al = al.mul(wallTint(P2)).mul(so.mul(0.86).oneMinus());
    return day ? vec4(dayHaze(al.mul(dayLight(P2, N)), P2), 1) : vec4(haze(al.mul(farLight(P2, N)), P2).mul(uK), 1);
  })();
  return m;
};
var barkMat = (day = false) => {
  const m = new MeshBasicNodeMaterial({ fog: false });
  m.name = day ? "bank3_bark_d" : "bank3_bark";
  const tn = varying(attribute("tint", "vec4")), ng = varying(normalGeometry);
  m.colorNode = Fn(() => {
    const P2 = positionWorld.toVar(), N = normalize(ng).toVar(), q = vec2(P2.x.mul(0.8).add(P2.z.mul(0.6)), P2.y), a = texture(MACRO, q.mul(vec2(0.62, 0.27))), b = texture(MACRO, q.mul(vec2(2.1, 0.85)).add(0.37)), f = a.g.mul(0.62).add(b.g.mul(0.38)).add(tn.x.sub(0.5).mul(0.5)).add(smoothstep(0.5, 4.5, P2.y.sub(ST)).mul(0.09)).sub(0.045).toVar();
    const l1 = smoothstep(0.43, 0.45, f), l2 = smoothstep(0.53, 0.55, f), rim = smoothstep(0.022, 0, abs(f.sub(0.435))).max(smoothstep(0.022, 0, abs(f.sub(0.535))));
    const al = mix(mix(vec3(0.078, 0.06, 0.042), vec3(0.15, 0.142, 0.098), l1), vec3(0.3, 0.275, 0.205), l2).mul(b.r.mul(0.7).add(0.62)).mul(rim.mul(0.35).oneMinus()).mul(sin(P2.y.mul(95).add(b.g.mul(9))).mul(0.05).add(0.97));
    return day ? vec4(dayHaze(al.mul(dayLight(P2, N)), P2), 1) : vec4(haze(al.mul(farLight(P2, N)), P2).mul(uK), 1);
  })();
  return m;
};
var winMat = (day = false) => {
  const m = new MeshBasicNodeMaterial({ fog: false });
  m.name = day ? "bank3_win_d" : "bank3_win";
  const wr = varying(attribute("wr", "vec4")), ws = varying(attribute("ws", "vec4")), wt = varying(attribute("wt", "vec4")), ng = varying(normalGeometry), wo = day ? varying(attribute("wo", "float")) : null;
  m.colorNode = Fn(() => {
    const P2 = positionWorld.toVar(), N = normalize(ng), L = (day ? dayLight(P2, N) : farLight(P2, N)).toVar(), q = uv$1().toVar(), S3 = ws.xy, fq = fwidth(q).max(1e-5), T = day ? mix(wt.x, float(11), wo) : wt.x, r1 = wt.y, r2 = wt.z, lit = day ? float(0) : wt.w;
    const w4 = day ? mix(wr, vec4(0, 0, 1, 1), wo).toVar() : wr;
    const p0 = q.sub(w4.xy).div(w4.zw.sub(w4.xy)).toVar(), sz = S3.mul(w4.zw.sub(w4.xy)).toVar(), m0 = p0.mul(sz).toVar(), fw = fq.mul(S3).toVar(), aw2 = max(fw.x, fw.y).toVar();
    const VW = P2.sub(cameraPosition).toVar(), sgn = sign(ws.z), vn = abs(dot(VW, N)).max(0.5), sl = vec2(abs(N.z).greaterThan(0.5).select(VW.x, VW.z).mul(sgn), VW.y).div(vn).clamp(-2.2, 2.2).toVar(), RD = T.greaterThan(7.5).and(T.lessThan(9.5)).select(float(0.07), float(0.27)).toVar(), mm = m0.add(sl.mul(RD)).toVar(), p = mm.div(sz).toVar();
    const n = texture(MACRO, P2.xy.mul(0.41).add(r1)).toVar(), n2 = texture(MACRO, P2.xy.mul(1.7)).toVar();
    const jx = max(mm.x.negate(), mm.x.sub(sz.x)), jb = mm.y.negate(), jt = mm.y.sub(sz.y), jam = smoothstep(aw2.negate(), aw2, max(jx, max(jb, jt))).toVar();
    const e = min(min(mm.x, sz.x.sub(mm.x)), min(mm.y, sz.y.sub(mm.y))).toVar(), ins = smoothstep(aw2.negate(), aw2, min(min(m0.x, sz.x.sub(m0.x)), min(m0.y, sz.y.sub(m0.y)))).toVar();
    const h = (k) => fract(sin(k).mul(43758.5453)), is = (k) => smoothstep(0.5, 0.4, abs(T.sub(k)));
    const cr = vec2(abs(ws.z), ws.w), g = p.mul(cr), id = floor(g), hp = h(id.x.mul(7.31).add(id.y.mul(13.7)).add(r1.mul(311))).toVar(), hp2 = h(id.x.mul(3.7).add(id.y.mul(5.3)).add(r2.mul(171))).toVar(), gone = step(hp, r2.mul(r2).mul(0.75).mul(is(1).mul(1).add(0.12))), crack = smoothstep(0.58, 0.66, n2.r.add(hp2.mul(0.12))).mul(is(1));
    const sk2 = (day ? vec3(0.135, 0.158, 0.185) : vec3(4e-3, 52e-4, 84e-4)).mul(hp.mul(1.15).add(0.25)).mul(p.y.mul(0.6).add(0.55)).mul(n.g.mul(0.9).add(0.5)), glint = vec3(1, 0.3, 0.09).mul(0.03).mul(step(0.925, hp2)).mul(smoothstep(0.45, 0.75, texture(MACRO, vec2(P2.x.mul(0.07).add(time.mul(0.013)), P2.y.mul(0.09).add(time.mul(0.031)))).g)).mul(uFire).mul(day ? 0 : 1);
    const room = day ? vec3(0.011, 0.012, 0.015) : vec3(9e-4, 1e-3, 14e-4);
    const c = mix(sk2.add(glint), room, max(gone, crack)).toVar();
    if (day) c.assign(mix(c, room, wo));
    const wl = mix(mix(vec3(1, 0.66, 0.33), vec3(1, 0.56, 0.22), step(0.42, r1)), vec3(0.86, 0.9, 0.8), step(0.9, r1)).toVar(), warm = wl.mul(lit).toVar(), rm = vec3(0).toVar();
    if (!day) If(lit.greaterThan(0.01), () => {
      const sg = sl.add(1e-4), tx = sl.x.greaterThan(0).select(sz.x.add(0.55).sub(mm.x), mm.x.negate().sub(0.55)).div(sg.x).max(0), ty = sl.y.greaterThan(0).select(sz.y.add(0.42).sub(mm.y), mm.y.negate().sub(0.9)).div(sg.y).max(0), t = min(float(3.1), min(tx, ty)).toVar(), hp3 = vec3(mm.add(sl.mul(t)), t).toVar(), lp2 = vec3(sz.x.mul(r2.mul(0.5).add(0.25)), sz.y.sub(0.12), 1.5), dl = hp3.sub(lp2), top = step(ty, min(tx, 3.1)).mul(step(0, sl.y)), pap2 = sin(hp3.x.add(hp3.z).mul(14)).mul(0.06).add(0.94), wc = mix(mix(vec3(0.62, 0.52, 0.36), vec3(0.4, 0.47, 0.36), step(0.35, r2)), vec3(0.58, 0.4, 0.28), step(0.7, r2));
      rm.assign(wl.mul(mix(wc.mul(pap2), vec3(0.82, 0.76, 0.62), top)).mul(float(1.5).div(dot(dl, dl).mul(0.62).add(0.42))));
      rm.mulAssign(smoothstep(0.02, 0, max(abs(hp3.x.sub(sz.x.mul(r1))).sub(0.34), hp3.y.sub(sz.y.mul(0.62)))).mul(step(t, 3.099).oneMinus()).mul(0.72).oneMinus());
      const tl2 = float(1.5), pl = mm.add(sl.mul(tl2)).sub(lp2.xy);
      rm.addAssign(wl.mul(exp(dot(pl, pl).mul(-70)).mul(3.4).add(exp(dot(pl, pl).mul(-6)).mul(0.35))).mul(step(tl2, t)));
      const px = mm.x.sub(sz.x.mul(fract(r1.mul(7.3)).mul(0.5).add(0.25))), py = mm.y.sub(sz.y.mul(0.6)), man = smoothstep(0.02, -0.01, min(vec2(px, py).length().sub(0.115), max(abs(px).sub(smoothstep(-0.1, -0.42, py).mul(0.13).add(0.075)), py.add(0.1)))).mul(step(0.7, fract(r2.mul(9.7))));
      rm.mulAssign(man.mul(0.93).oneMinus());
      c.assign(rm.mul(lit).mul(0.085));
    });
    const warmth = dot(rm, vec3(0.33)).mul(0.35).add(0.55).mul(lit).toVar();
    warm.assign(wl.mul(warmth));
    const cloth2 = mix(mix(vec3(0.34, 0.32, 0.27), vec3(0.15, 0.19, 0.24), step(0.4, r2)), vec3(0.27, 0.15, 0.11), step(0.78, r2)), wv = sin(p.y.mul(9).add(r1.mul(40))).mul(0.018), cx = max(smoothstep(r1.mul(0.55).add(0.06).add(aw2), r1.mul(0.55).add(0.06), p.x.add(wv)), smoothstep(r2.mul(0.5).add(0.04).add(aw2), r2.mul(0.5).add(0.04), p.x.oneMinus().add(wv))).mul(is(2)), fold = sin(p.x.mul(44).add(r1.mul(30))).mul(0.22).add(0.74);
    c.assign(mix(c, cloth2.mul(L).mul(fold).mul(0.62).add(warm.mul(cloth2).mul(fold).mul(0.2)), cx.mul(0.95)));
    const by = p.y.oneMinus().add(p.x.sub(0.5).mul(r2.sub(0.5)).mul(0.16)), bl = smoothstep(r1.mul(0.7).add(0.16).add(aw2), r1.mul(0.7).add(0.16), by).mul(is(3));
    c.assign(mix(c, mix(vec3(0.3, 0.27, 0.2), vec3(0.2, 0.22, 0.2), step(0.5, r2)).mul(L).mul(fract(mm.y.mul(11)).mul(0.25).add(0.6)).add(warm.mul(vec3(0.3, 0.24, 0.13)).mul(0.24)), bl.mul(0.95)));
    const pc = fract(g).sub(0.5), x1 = abs(pc.x.sub(pc.y)).min(abs(pc.x.add(pc.y))), pap = smoothstep(0.07, 0.03, x1).mul(is(5)).mul(step(0.25, hp));
    c.assign(mix(c, vec3(0.36, 0.34, 0.28).mul(L).mul(0.8), pap.mul(0.8)));
    const gx = abs(fract(g.x.add(0.5)).sub(0.5)).mul(sz.x).div(cr.x), gy = abs(fract(g.y.add(0.5)).sub(0.5)).mul(sz.y).div(cr.y), wd2 = float(0.021), bar = max(smoothstep(wd2.add(aw2), wd2, gx), smoothstep(wd2.add(aw2), wd2, gy)).mul(wd2.mul(2.4).div(aw2.add(wd2)).min(1)).mul(max(hp.lessThan(0.06).select(float(0), float(1)), float(0))), fr = smoothstep(float(0.062).add(aw2), 0.062, e), paint = mix(mix(vec3(0.21, 0.2, 0.17), vec3(0.1, 0.13, 0.11), step(0.45, r1)), vec3(0.15, 0.1, 0.07), step(0.8, r1));
    const op = is(4), half = step(p.x, 0.5);
    c.assign(mix(c, room.add(rm.mul(lit).mul(0.085)), op.mul(r2.greaterThan(0.5).select(half, half.oneMinus()))));
    c.assign(mix(c, paint.mul(L).mul(n.r.mul(0.5).add(0.55)), max(fr, bar.mul(op.mul(r2.greaterThan(0.5).select(half, half.oneMinus())).oneMinus())).mul(0.92)));
    const tl = r1.sub(0.5).mul(0.16), yy = mm.y.add(mm.x.mul(tl)).add(r2.mul(0.2)), bi = floor(yy.div(0.235)), hb = h(bi.mul(3.17).add(r1.mul(97))), bd = smoothstep(0.018, 0.018 + 0.02, abs(fract(yy.div(0.235)).sub(0.5)).oneMinus().sub(0.5)).mul(step(0.17, hb)).mul(is(6)), wood2 = vec3(0.25, 0.205, 0.155).mul(hb.mul(0.7).add(0.5)).mul(texture(MACRO, vec2(mm.x.mul(0.18).add(hb), yy.mul(2.1))).g.mul(0.8).add(0.5));
    c.assign(mix(c, wood2.mul(L), bd));
    const lv = fract(mm.y.mul(13)), mid = smoothstep(0.02, 0.02 + 0.02, abs(mm.x.sub(sz.x.mul(0.5)))), sh = is(7).mul(mid.mul(0.7).add(0.3));
    c.assign(mix(c, mix(vec3(0.085, 0.125, 0.095), vec3(0.16, 0.105, 0.07), step(0.5, r2)).mul(L).mul(mix(float(0.72), lv.mul(0.7).add(0.4), smoothstep(0.05, 0.02, aw2))), is(7).mul(0.97)));
    c.mulAssign(sh.mul(0).add(1));
    const vb = fract(mm.x.div(0.3).add(r1)), hv = h(floor(mm.x.div(0.3).add(r1)).mul(5.1).add(r2.mul(61))), pd = vec3(0.165, 0.115, 0.075).mul(hv.mul(0.8).add(0.45)).mul(smoothstep(0, 0.07, vb).mul(0.75).add(0.25)).mul(n.g.mul(0.8).add(0.5));
    c.assign(mix(c, pd.mul(L), is(8)));
    const rb = fract(mm.y.div(0.11)), rs = vec3(0.13, 0.135, 0.135).mul(rb.mul(0.55).add(0.55)).mul(n.r.mul(0.9).add(0.4));
    c.assign(mix(c, rs.mul(L), is(9)));
    c.mulAssign(smoothstep(-0.05, 0.34, sz.y.sub(mm.y)).mul(0.55).add(0.45));
    if (day) {
      const fx = sgn.greaterThan(0).select(sz.x.sub(mm.x), mm.x), sd = max(smoothstep(0.4, 0.3, fx), smoothstep(0.24, 0.15, sz.y.sub(mm.y)));
      c.mulAssign(sd.mul(0.5).oneMinus());
    }
    {
      const jw = vec3(0.155, 0.135, 0.118).mul(n.r.mul(0.55).add(0.6)).mul(n2.g.mul(0.4).add(0.75)), left = jx.greaterThan(max(jb, jt)).select(mm.x.lessThan(0).select(float(-1), float(1)).mul(sgn), float(0)), lf = jx.greaterThan(max(jb, jt)).select(left.mul(day ? -0.45 : 0.35).add(day ? 0.62 : 0.66), jb.greaterThan(jt).select(float(1.35), float(0.32)));
      c.assign(mix(c, jw.mul(L).mul(lf).add(warm.mul(jw).mul(jb.greaterThan(jt).select(float(0.34), float(0.12)))), jam.mul(0.98)));
    }
    const bk2 = fract(mm.y.div(0.075)), bx = fract(mm.x.div(0.25).add(floor(mm.y.div(0.075)).mul(0.5))), mort = max(smoothstep(0.12, 0, bk2), smoothstep(0.05, 0, bx)).mul(smoothstep(0.05, 0.015, aw2)), inf = vec3(0.135, 0.098, 0.078).mul(n2.g.mul(0.7).add(0.6)).mul(mort.mul(0.4).oneMinus());
    c.assign(mix(inf.mul(L).mul(0.8), c, ins.mul(is(10).oneMinus())));
    return day ? vec4(dayHaze(c, P2), 1) : vec4(haze(c, P2).mul(uK), 1);
  })();
  return m;
};
var mulMat = (name, f) => {
  const m = new MeshBasicNodeMaterial({ fog: false, transparent: true, depthWrite: false });
  m.name = name;
  m.blending = CustomBlending;
  m.blendEquation = AddEquation;
  m.blendSrc = DstColorFactor;
  m.blendDst = ZeroFactor;
  m.blendSrcAlpha = ZeroFactor;
  m.blendDstAlpha = OneFactor;
  m.mrtNode = noN();
  m.colorNode = Fn(() => vec4(f(), 1))();
  return m;
};
var wallStain = () => {
  const m = mulMat("bank3_stain", () => {
    const P2 = positionWorld, x = P2.x, y = P2.y, t = (a, b, ox = 0, oy = 0) => texture(MACRO, vec2(x.mul(a).add(ox), y.mul(b).add(oy))), big = t(0.041, 0.09).r, mid = t(0.17, 0.21, 0.3, 0.1).g, st = t(0.115, 0.012, 0.7, 0.4).b, st2 = t(0.31, 0.02, 0.2, 0.8).b, fine = t(0.9, 0.9).a;
    const run = smoothstep(0.52, 0.8, st).mul(smoothstep(-1.9, 0.6, y.add(mid.mul(1.3)))).mul(0.62).add(smoothstep(0.6, 0.86, st2).mul(smoothstep(-0.7, 0.62, y.add(mid.mul(0.8)))).mul(0.42)).clamp(0, 0.8), wet = smoothstep(-1.35, -2, y.add(mid.sub(0.5).mul(0.9)).add(big.sub(0.5).mul(0.6))), moss = smoothstep(0.5, 0.74, mid.mul(0.7).add(big.mul(0.45)).add(smoothstep(0.2, -2, y).mul(0.24)).sub(0.08)).mul(smoothstep(0.55, -0.4, y).mul(0.75).add(0.25)).mul(fine.mul(0.6).add(0.55)).clamp(0, 1), pale = smoothstep(0.62, 0.8, big).mul(smoothstep(0.35, 0.6, mid));
    const c = vec3(1).mul(smoothstep(0.25, 0.7, big).mul(0.46).add(0.66)).mul(pale.mul(0.22).add(1)).toVar();
    c.mulAssign(mix(vec3(1), vec3(0.4, 0.37, 0.34), run));
    c.mulAssign(mix(vec3(1), vec3(0.58, 0.7, 0.36), moss.mul(0.85)));
    c.mulAssign(mix(vec3(1), vec3(0.42, 0.44, 0.38), wet));
    return c;
  });
  const o = new Mesh(new PlaneGeometry(150, 5), m);
  o.rotation.y = Math.PI;
  o.position.set(0, -1.83, 111.988);
  o.name = "bank3_stain";
  return o;
};
var crag = (G3) => {
  const A0 = G3.attributes.aux0, RL = ["rust"].map((k) => new Mesh2().mat({ a: k }).m.a);
  const I = G3.index.array, P2 = G3.attributes.position, n = P2.count, par = new Int32Array(n).map((_, i) => i), root = (i) => {
    while (par[i] !== i) i = par[i] = par[par[i]];
    return i;
  }, D7 = (a2, b2) => Math.hypot(P2.getX(a2) - P2.getX(b2), P2.getY(a2) - P2.getY(b2), P2.getZ(a2) - P2.getZ(b2));
  for (let i = 0; i < I.length; i += 3) {
    const r = root(I[i]);
    par[root(I[i + 1])] = r;
    par[root(I[i + 2])] = r;
  }
  const C2 = /* @__PURE__ */ new Map();
  for (let i = 0; i < I.length; i += 3) {
    const r = root(I[i]), m = Math.min(D7(I[i], I[i + 1]), D7(I[i + 1], I[i + 2]), D7(I[i], I[i + 2]));
    let c2 = C2.get(r);
    if (!c2) C2.set(r, c2 = { t: 0, s: 0, y: -9, x: 0 });
    c2.t++;
    if (m < 0.0105) c2.s++;
    const y = P2.getY(I[i]);
    if (y > c2.y) {
      c2.y = y;
      c2.x = P2.getX(I[i]);
    }
  }
  const J = [], rod2 = [];
  let cut = 0;
  for (let i = 0; i < I.length; i += 3) {
    const c2 = C2.get(root(I[i])), R2 = RL.includes(A0.data.array[I[i] * A0.data.stride + A0.offset]);
    if (R2 && (c2.t < 40 || c2.y > 3.2 && hash2(c2.x * 37 | 0, c2.y * 53 | 0, 9) < 0.5)) {
      cut++;
      continue;
    }
    J.push(I[i], I[i + 1], I[i + 2]);
    rod2.push(R2);
  }
  const g0 = new BufferGeometry();
  for (const k in G3.attributes) g0.setAttribute(k, G3.attributes[k]);
  g0.setIndex(J);
  const g = g0.toNonIndexed(), Q = g.attributes.position, N = g.attributes.normal, a = new Vector3(), b = new Vector3(), c = new Vector3(), e = new Vector3(), f = new Vector3(), dsp = (v, i) => {
    v.fromBufferAttribute(Q, i);
    const w = Math.min(1, Math.max(0, Math.min(v.z - 53.57, 53.985 - v.z) / 0.05));
    if (w <= 0) return;
    const h = (vnoise(v.x * 23 + v.z * 9, v.y * 23 - v.z * 7, 4) - 0.5) * 0.05 + (hash2(Math.round(v.x * 400), Math.round(v.y * 400), Math.round(v.z * 400)) - 0.5) * 0.016;
    v.x += N.getX(i) * h * w;
    v.y += N.getY(i) * h * w;
    v.z += N.getZ(i) * h * w;
  };
  for (let t = 0; t < rod2.length; t++) {
    if (rod2[t]) continue;
    const i = t * 3;
    dsp(a, i);
    dsp(b, i + 1);
    dsp(c, i + 2);
    Q.setXYZ(i, a.x, a.y, a.z);
    Q.setXYZ(i + 1, b.x, b.y, b.z);
    Q.setXYZ(i + 2, c.x, c.y, c.z);
    e.subVectors(b, a).cross(f.subVectors(c, a));
    if (e.lengthSq() < 1e-14) continue;
    e.normalize();
    const s = Math.sign(e.x * N.getX(i) + e.y * N.getY(i) + e.z * N.getZ(i)) || 1;
    for (let k = 0; k < 3; k++) {
      f.set(e.x * s * 0.8 + N.getX(i + k) * 0.2, e.y * s * 0.8 + N.getY(i + k) * 0.2, e.z * s * 0.8 + N.getZ(i + k) * 0.2).normalize();
      N.setXYZ(i + k, f.x, f.y, f.z);
    }
  }
  {
    const m = Q.count, U = new Uint8Array(m * 12), K2 = ["aux0", "aux1", "tint"];
    K2.forEach((k, j) => {
      const A = g.attributes[k].array;
      for (let i = 0; i < m; i++) for (let q = 0; q < 4; q++) U[i * 12 + j * 4 + q] = A[i * 4 + q];
    });
    const ib = new InterleavedBuffer(U, 12);
    K2.forEach((k, j) => g.setAttribute(k, new InterleavedBufferAttribute(ib, 4, j * 4, G3.attributes[k].normalized)));
  }
  g.computeBoundingSphere();
  g.computeBoundingBox();
  console.log("[\u573A\u666F] \u5899\u6D1E\u786C\u832C", rod2.length, "\u53BB\u94A2\u7B4B\u9762", cut);
  return g;
};
var postStain = (o, XS, inv) => {
  const G3 = o.geometry, P2 = G3.attributes.position, I = G3.index.array, J = [], v = new Vector3(), ok = new Uint8Array(P2.count);
  for (let i = 0; i < P2.count; i++) {
    v.fromBufferAttribute(P2, i).applyMatrix4(o.matrixWorld);
    if (v.y > 0.02 && v.y < 1.35 && v.z > 65.4 && v.z < 66.75 && XS.some((x) => Math.abs(v.x - x) < 0.26)) ok[i] = 1;
  }
  for (let i = 0; i < I.length; i += 3) if (ok[I[i]] && ok[I[i + 1]] && ok[I[i + 2]]) J.push(I[i], I[i + 1], I[i + 2]);
  if (!J.length) return null;
  const g = new BufferGeometry();
  g.setAttribute("position", P2);
  g.setAttribute("normal", G3.attributes.normal);
  g.setIndex(J);
  const ng = varying(normalGeometry), m = mulMat("bank3_postst", () => {
    const p = positionWorld, a = texture(MACRO, vec2(p.x.mul(0.9).add(p.z.mul(0.25)), p.y.mul(0.7).add(p.z.mul(0.2)))), b = texture(MACRO, vec2(p.x.mul(1.7).add(p.z.mul(0.4)).add(0.3), p.y.mul(0.16))).b, back = smoothstep(-0.3, -0.8, ng.z);
    const k = mix(vec3(1.05), vec3(2.45, 2.12, 1.78), back).mul(a.g.mul(0.65).add(0.66)).mul(smoothstep(0.6, 0.9, b).mul(smoothstep(0.2, 1, p.y)).mul(0.3).oneMinus());
    return mix(vec3(1), vec3(0.8, 0.95, 0.62), smoothstep(0.45, 0.75, a.r).mul(smoothstep(0.75, 0.1, p.y))).mul(k);
  });
  m.polygonOffset = true;
  m.polygonOffsetFactor = -1;
  m.polygonOffsetUnits = -2;
  const q = new Mesh(g, m);
  q.name = "bank3_postst";
  q.matrixAutoUpdate = false;
  q.matrix.copy(o.matrixWorld);
  q.matrixWorld.copy(o.matrixWorld);
  q.frustumCulled = false;
  return q;
};
function makeBank3(E, root, spots = () => []) {
  let seam = null, foot = null, pst = null, globes = null, rimG = null, rimO = null;
  const { grp, scene } = E, all = (grp.static || []).filter((m) => /^bank_(wall|win|sign|glow)/.test(m.name)), W = all.filter((m) => /^bank_win/.test(m.name)), MV = all.filter((m) => !/^bank_win/.test(m.name)), LM = (grp.static || []).filter((m) => /^bank_lamp/.test(m.name));
  if (!all.length) return { on() {
  }, update() {
  } };
  const g = new Group();
  g.name = "bank3";
  g.visible = false;
  root.add(g);
  let built = false, now = false, day = false, wm = null, xm = null, tm = null, mtN = null, mtD = null, mdW = null, mdG = null, mnG = null, sun0 = null, sun1 = null;
  const MI = [];
  const SW = /* @__PURE__ */ new Map(), mw = wallMat(), o3 = [0, 0, 0];
  const build = () => {
    built = true;
    const t0 = performance.now(), R2 = rng(1937);
    for (const m of MV) {
      const P2 = m.geometry.attributes.position;
      if (SW.has(P2)) continue;
      const a = P2.array.slice(), b = P2.array.slice();
      for (let i = 0; i < b.length; i += 3) {
        warp(a[i], a[i + 1], a[i + 2], o3);
        b[i] = o3[0];
        b[i + 1] = o3[1];
        b[i + 2] = o3[2];
      }
      SW.set(P2, [a, b]);
    }
    const BX = new Mesh2(), Q = [], pos = [], nor = [], uvs = [], wr = [], ws = [], wt = [], wo = [], idx = [], SPT = spots() || [], X2 = new Mesh2(), box2 = (a, b, o) => X2.box(a, b, { bev: 0, ...o }), seen = /* @__PURE__ */ new Set();
    const put2 = (c, t) => X2.mat({ a: "timber", grime: 0.3, tint: c.map((v) => Math.sqrt(v / 1.5)), ...t });
    for (const m of W) {
      const P2 = m.geometry.attributes.position, N = m.geometry.attributes.normal, A = m.geometry.attributes.aux1, key = P2;
      if (seen.has(key)) continue;
      seen.add(key);
      for (let i = 0; i + 3 < P2.count; i += 4) {
        const v = [0, 1, 2, 3].map((k) => [P2.getX(i + k), P2.getY(i + k), P2.getZ(i + k)]);
        const e1 = [0, 1, 2].map((k) => v[1][k] - v[0][k]), e2 = [0, 1, 2].map((k) => v[2][k] - v[0][k]), nn = [e1[1] * e2[2] - e1[2] * e2[1], e1[2] * e2[0] - e1[0] * e2[2], e1[0] * e2[1] - e1[1] * e2[0]], nl = Math.hypot(...nn) || 1;
        Q.push({ v, n: nn.map((q) => q / nl), kind: A.getX(i) });
      }
    }
    let ci = 0;
    for (const f of Q) {
      const W0 = f.v.map((p) => warp(p[0], p[1], p[2], []).slice()), c = [0, 1, 2].map((k) => (W0[0][k] + W0[1][k] + W0[2][k] + W0[3][k]) / 4), w = Math.hypot(W0[1][0] - W0[0][0], W0[1][2] - W0[0][2]), h = Math.abs(W0[3][1] - W0[0][1]);
      if (h < 0.35 || w < 0.2) continue;
      if (c[2] < FRONT + 6 && c[1] + h * 0.5 > ruinY(c[0], 0) - 0.2) continue;
      const front = f.n[2] < -0.8 && c[2] < FRONT, far = c[2] > FRONT, r = rowOf(c[0]), bi = r ? ROW.indexOf(r) : 20, H2 = (k) => hash2(ci, k, bi * 7 + 3), a = H2(1), b = H2(2);
      ci++;
      let T;
      const u = H2(3), pref = hash2(bi, 5), pr2 = hash2(bi, 9);
      if (f.kind > 2e-3) T = u < 0.66 ? 8 : u < 0.88 ? 9 : 6;
      else if (far) T = u < 0.7 ? 0 : u < 0.82 ? 1 : u < 0.92 ? 3 : 10;
      else {
        const tab = [[0, 0.3], [1, 0.13 + 0.16 * pref], [2, 0.17], [3, 0.1], [4, 0.08], [5, 0.025], [6, 0.08 + 0.08 * pr2], [7, 0.06 + 0.22 * (pref > 0.6 ? 1 : 0)], [10, 0.035]];
        let s = tab.reduce((q, t) => q + t[1], 0) * u;
        for (const [k, p] of tab) {
          s -= p;
          if (s <= 0) {
            T = k;
            break;
          }
        }
        T ??= 0;
      }
      let lit = 0;
      {
        const qz = c[0] > 1 && c[0] < 27 && c[1] < 12, occ = far ? 0.14 + 0.42 * hash2(Math.floor(c[0] / 11), Math.floor(c[2] / 14), 5) : qz ? 0.05 : 0.17 + 0.24 * hash2(bi, 21);
        if (f.kind < 2e-3 && (T === 2 || T === 3 || T === 0 || T === 4 || far && T === 1) && H2(4) < occ) lit = (0.22 + 0.78 * H2(5) * H2(5)) * (far ? 0.8 : qz ? 0.6 : 1);
      }
      if (Math.abs(c[0] + 2.1) < 2.5 && Math.abs(c[1] - 10.4) < 1.6) lit = 0;
      let x0 = 0, x1 = 1, y0 = 0, y1 = 1;
      if (f.kind < 2e-3) {
        if (H2(6) < 0.42) y1 = 1 - 0.34 * H2(7);
        if (H2(8) < 0.22) y0 = 0.24 * H2(9);
        if (H2(10) < 0.24) {
          if (H2(11) < 0.5) x0 = 0.34 * H2(12);
          else x1 = 1 - 0.34 * H2(12);
        }
      }
      const u0 = [0, 1, 2].map((k) => (f.v[0][k] + f.v[1][k] + f.v[2][k] + f.v[3][k]) / 4), ocp = SPT.some((s) => Math.abs(s[0] - u0[0]) < w / 2 + 0.1 && Math.abs(s[2] - u0[2]) < 1.6 && Math.abs(s[1] + 1.3 - u0[1]) < h / 2 + 0.25) ? 1 : 0;
      const cols = f.kind > 2e-3 ? 3 : w * (x1 - x0) > 1.25 ? H2(13) < 0.5 ? 4 : 2 : H2(13) < 0.35 ? 3 : 2, rows = h * (y1 - y0) > 1.9 ? H2(14) < 0.5 ? 4 : 3 : H2(14) < 0.5 ? 3 : 2, k0 = pos.length / 3;
      W0.forEach((p, k) => {
        pos.push(...p);
        nor.push(...f.n);
        uvs.push(k === 1 || k === 2 ? 1 : 0, k > 1 ? 1 : 0);
        wr.push(x0, y0, x1, y1);
        ws.push(w, h, cols * ((Math.abs(f.n[2]) > 0.5 ? W0[1][0] - W0[0][0] : W0[1][2] - W0[0][2]) < 0 ? -1 : 1), rows);
        wt.push(T, a, b, lit);
        wo.push(ocp);
      });
      idx.push(k0, k0 + 1, k0 + 2, k0, k0 + 2, k0 + 3);
      if (!front) continue;
      const zf = c[2] - 0.22, xl = c[0] - w / 2, yb = c[1] - h / 2;
      if (f.kind < 2e-3 && T !== 10 && T !== 6 && H2(15) < 0.2 && c[1] > 4) {
        const y = yb + 0.1 + 0.2 * H2(16), L = 1.3 + 1.1 * H2(17), n = 1 + (H2(18) * 3.2 | 0);
        put2([0.1, 0.085, 0.06]);
        X2.tube([[c[0] + (a - 0.5) * w * 0.6, y, zf + 0.2], [c[0] + (a - 0.5) * w * 0.6 + (b - 0.5) * 0.5, y + 0.18, zf - L]], 0.022, 4, { cap: false });
        for (let k = 0; k < n; k++) {
          const d = 0.35 + k * 0.55 + 0.1 * H2(20 + k), cw = 0.4 + 0.25 * H2(24 + k), chh = 0.55 + 0.55 * H2(28 + k), col = [[0.34, 0.33, 0.3], [0.13, 0.17, 0.25], [0.24, 0.25, 0.26], [0.28, 0.13, 0.1], [0.1, 0.11, 0.13]][H2(32 + k) * 5 | 0];
          if (d + 0.25 > L) break;
          put2(col, { grime: 0.1 });
          const x = c[0] + (a - 0.5) * w * 0.6 + (b - 0.5) * 0.5 * d / L, yy = y + 0.18 * d / L, base = X2.nv;
          for (let j = 0; j <= 4; j++) for (let i = 0; i <= 4; i++) {
            const s = i / 4 - 0.5, t = j / 4;
            X2.v(x + s * cw * (1 - 0.12 * t) + 0.05 * Math.sin(t * 3 + k), yy - t * chh - 0.05 * Math.cos(s * 5) * t, zf - d + 0.05 * Math.sin(s * 9 + t * 4 + k) * (0.3 + t), -0.25 + s * 0.6, 0.15, -1, s, t);
          }
          for (let j = 0; j < 4; j++) for (let i = 0; i < 4; i++) {
            const q = base + j * 5 + i;
            X2.quad(q, q + 1, q + 6, q + 5);
            X2.quad(q + 5, q + 6, q + 1, q);
          }
        }
      }
      if (f.kind < 2e-3 && (T === 4 || T === 7 && H2(40) < 0.4 || H2(41) < 0.05)) {
        put2([[0.085, 0.125, 0.095], [0.16, 0.105, 0.07], [0.2, 0.19, 0.16]][a * 3 | 0]);
        for (const s of [-1, 1]) {
          if (H2(42 + s) < 0.35) continue;
          const an = 0.5 + 1 * H2(44 + s), hx = c[0] + s * w / 2, dx = Math.cos(an) * w * 0.48 * s, dz = -Math.sin(an) * w * 0.48, y0b = yb + 0.02, y1b = c[1] + h / 2 - 0.02 - (H2(46) < 0.15 ? 0.25 : 0);
          const b0 = X2.nv, nx = -dz * s, nz2 = -Math.abs(dx);
          for (const [px, pz, py] of [[hx, zf, y0b], [hx + dx, zf + dz, y0b - 0.02], [hx + dx, zf + dz, y1b - 0.03], [hx, zf, y1b]]) X2.v(px, py, pz, -0.4 * s, 0, -0.9, 0, py);
          X2.quad(b0, b0 + 1, b0 + 2, b0 + 3);
          X2.quad(b0 + 3, b0 + 2, b0 + 1, b0);
        }
      }
      if (f.kind < 2e-3 && H2(50) < 0.1) {
        put2([0.2, 0.14, 0.1]);
        box2([xl + 0.1, yb - 0.02, zf - 0.16], [xl + w - 0.1, yb + 0.12, zf]);
        put2([0.06, 0.08, 0.04]);
        for (let k = 0; k < 4; k++) {
          const x = xl + 0.2 + k * (w - 0.4) / 3;
          box2([x - 0.09, yb + 0.1, zf - 0.16], [x + 0.08, yb + 0.28 + 0.2 * H2(52 + k), zf - 0.03]);
        }
      }
      if (f.kind > 2e-3 && H2(55) < 0.42) {
        put2([[0.17, 0.07, 0.055], [0.08, 0.12, 0.1], [0.17, 0.15, 0.12]][b * 3 | 0], { grime: 0.5 });
        const y = c[1] + h / 2 + 0.35, dp = 1.5, dr = 0.65 + 0.5 * H2(56), b0 = X2.nv, nn = 6;
        for (let i = 0; i <= nn; i++) {
          const s = i / nn, sg = 0.12 * Math.sin(s * PI10 * 3 + a * 6);
          X2.v(xl + s * w, y, zf + 0.1, 0, 0.8, -0.6, s, 0);
          X2.v(xl + s * w, y - dr * 0.55 - sg * 0.5, zf - dp * 0.55, 0, 0.8, -0.6, s, 0.5);
          X2.v(xl + s * w, y - dr - sg, zf - dp, 0, 0.8, -0.6, s, 1);
        }
        for (let i = 0; i < nn; i++) {
          if (hash2(ci, i, 77) < 0.14) continue;
          const q = b0 + i * 3;
          X2.quad(q, q + 1, q + 4, q + 3);
          X2.quad(q + 3, q + 4, q + 1, q);
          X2.quad(q + 1, q + 2, q + 5, q + 4);
          X2.quad(q + 4, q + 5, q + 2, q + 1);
        }
      }
    }
    const wg = new BufferGeometry();
    wg.setAttribute("position", new Float32BufferAttribute(pos, 3));
    wg.setAttribute("normal", new Float32BufferAttribute(nor, 3));
    wg.setAttribute("uv", new Float32BufferAttribute(uvs, 2));
    wg.setAttribute("wr", new Float32BufferAttribute(wr, 4));
    wg.setAttribute("ws", new Float32BufferAttribute(ws, 4));
    wg.setAttribute("wt", new Float32BufferAttribute(wt, 4));
    wg.setAttribute("wo", new Float32BufferAttribute(wo, 1));
    wg.setIndex(idx);
    const WP = MV.filter((m) => /^bank_wall/.test(m.name)).map((m) => SW.get(m.geometry.attributes.position)[1])[0], roof = (x, z = 126, rx = 1.4, rz = 2.6) => {
      let y = 0;
      for (let i = 0; i < WP.length; i += 3) if (Math.abs(WP[i] - x) < rx && Math.abs(WP[i + 2] - z) < rz && WP[i + 1] > y) y = WP[i + 1];
      return y;
    };
    const tank = (x, z, s = 1) => {
      const y = roof(x, z) - 0.4;
      put2([0.1, 0.085, 0.07]);
      for (const [a, b] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) {
        X2.tube([[x + a * 1 * s, y, z + b * 1 * s], [x + a * 0.8 * s, y + 2.6 * s, z + b * 0.8 * s]], 0.08 * s, 4, { cap: false });
      }
      for (const s2 of [-1, 1]) {
        X2.tube([[x - 1 * s, y + 0.2, z + s2 * s], [x + 0.8 * s, y + 2.4 * s, z + s2 * 0.8 * s]], 0.04 * s, 3, { cap: false });
      }
      put2([0.15, 0.12, 0.095]);
      X2.lathe([[0, y + 2.55 * s], [1.25 * s, y + 2.6 * s], [1.32 * s, y + 3.6 * s], [1.25 * s, y + 4.9 * s], [1.36 * s, y + 4.95 * s], [0.5 * s, y + 5.7 * s], [0, y + 5.95 * s]], 14, { x, z });
      put2([0.08, 0.075, 0.07]);
      for (const k of [3, 3.9, 4.6]) X2.lathe([[1.33 * s, y + k * s], [1.35 * s, y + (k + 0.07) * s]], 14, { x, z });
    };
    const chim = (x, z, h = 2.6, w = 0.42) => {
      const y = roof(x, z) - 0.5;
      put2([0.13, 0.085, 0.065]);
      box2([x - w, y, z - w * 0.7], [x + w, y + h, z + w * 0.7]);
      put2([0.16, 0.11, 0.08]);
      box2([x - w - 0.08, y + h - 0.3, z - w * 0.7 - 0.08], [x + w + 0.08, y + h - 0.12, z + w * 0.7 + 0.08]);
      for (let k = -1; k <= 1; k++) if (hash2(x * 3, k, 4) < 0.8) X2.lathe([[0.13, y + h], [0.15, y + h + 0.1], [0.11, y + h + 0.55 + 0.2 * hash2(x, k)]], 7, { x: x + k * w * 0.55, z });
    };
    const frame = (x0, x1, z, h, seed) => {
      const y = Math.min(roof(x0 + 0.8, z + 1.5), roof(x1 - 0.8, z + 1.5)) - 0.2, rr = rng(seed), n = Math.max(3, Math.round((x1 - x0) / 1.7));
      put2([0.075, 0.07, 0.065]);
      for (let i = 0; i <= n; i++) {
        const x = lerp6(x0, x1, i / n);
        X2.tube([[x, y, z], [x + (rr() - 0.5) * 0.1, y + h * (rr() < 0.18 ? 0.55 : 1), z]], 0.055, 4, { cap: false });
        X2.tube([[x, y, z + 1.5], [x, y + h * 0.8, z]], 0.035, 3, { cap: false });
      }
      for (let j = 0; j <= 3; j++) {
        const yy = y + 0.4 + j * (h - 0.5) / 3;
        let a = x0;
        while (a < x1 - 0.3) {
          const b = Math.min(x1, a + 1.8 + rr() * 4);
          if (rr() < 0.84) X2.tube([[a, yy, z], [(a + b) / 2, yy - (rr() < 0.2 ? 0.35 : 0.03), z], [b, yy, z]], 0.035, 3, { cap: false });
          a = b;
        }
      }
      for (let k = 0; k < n * 0.7; k++) {
        const x = lerp6(x0, x1 - 1.1, rr()), yy = y + 0.5 + rr() * (h - 1.5), w = 0.6 + rr() * 1;
        put2([0.1 + 0.08 * rr(), 0.085, 0.075]);
        X2.xf(TRS2(x, yy, z - 0.06, 0, 0, (rr() - 0.5) * 0.35), () => box2([0, 0, 0], [w, 0.9 + rr() * 0.5, 0.03]));
        put2([0.075, 0.07, 0.065]);
      }
    };
    const mast = (x, z, h) => {
      const y = roof(x, z) - 0.3;
      put2([0.07, 0.065, 0.06]);
      X2.tube([[x, y, z], [x + 0.1, y + h, z]], 0.045, 4, { cap: false });
      X2.tube([[x - 0.8, y + h * 0.86, z], [x + 0.9, y + h * 0.88, z]], 0.025, 3, { cap: false });
      X2.tube([[x - 0.5, y + h * 0.72, z], [x + 0.6, y + h * 0.73, z]], 0.02, 3, { cap: false });
      return [x + 0.1, y + h, z];
    }, line = (a, b, s = 0.8, r = 0.018) => {
      const Z = [];
      for (let i = 0; i <= 8; i++) {
        const t = i / 8;
        Z.push([lerp6(a[0], b[0], t), lerp6(a[1], b[1], t) - s * 4 * t * (1 - t), lerp6(a[2], b[2], t)]);
      }
      put2([0.05, 0.05, 0.05]);
      X2.tube(Z, r, 3, { cap: false });
    };
    const wash = (x0, x1, z, seed) => {
      const y = Math.max(roof(x0, z), 0) - 0.2, rr = rng(seed);
      put2([0.09, 0.08, 0.065]);
      for (const x2 of [x0, x1]) X2.tube([[x2, y, z], [x2, y + 2.1, z]], 0.04, 4, { cap: false });
      line([x0, y + 2, z], [x1, y + 2, z], 0.18, 0.012);
      let x = x0 + 0.3;
      while (x < x1 - 0.6) {
        const w = 0.4 + rr() * 0.7, h = 0.6 + rr() * 0.8;
        put2([[0.34, 0.33, 0.3], [0.13, 0.17, 0.25], [0.24, 0.25, 0.26], [0.28, 0.13, 0.1]][rr() * 4 | 0], { grime: 0.1 });
        const b = X2.nv;
        for (const [s, t] of [[0, 0], [1, 0], [1, 1], [0, 1]]) X2.v(x + s * w, y + 1.86 - t * h + (s && t ? 0.08 * rr() : 0), z - 0.1 * t * rr(), 0, 0.1, -1, s, t);
        X2.quad(b, b + 1, b + 2, b + 3);
        X2.quad(b + 3, b + 2, b + 1, b);
        x += w + 0.12 + rr() * 0.5;
      }
    };
    tank(-17.5, 132, 1.05);
    tank(36.5, 134, 1.15);
    tank(52, 136, 1.3);
    tank(-66, 131, 0.9);
    tank(97, 133, 1.1);
    for (const [x, z, h, w] of [[-21.5, 128, 2.8], [-12.2, 130, 3.4, 0.5], [31.8, 130, 3], [42.6, 129, 2.4], [-48.5, 131, 2.5], [-70, 128, 3.2], [-81, 131, 3.6, 0.5], [-95, 130, 2.8], [-7.2, 133, 2.2], [2.8, 131, 2.6], [60.5, 134, 3.2, 0.6], [70, 129, 2.4], [92, 130, 2.6], [112, 131, 3]]) chim(x, z, h, w);
    frame(-23.6, -15.2, 126.9, 3.6, 5);
    frame(47, 58.5, 125.2, 4.4, 6);
    frame(-56.2, -46, 127.9, 3.4, 7);
    frame(89.5, 99, 126, 3.6, 8);
    wash(-7.4, -3.6, 126.8, 3);
    wash(38, 42.8, 128.6, 4);
    wash(-39, -33.5, 128, 5);
    wash(20.2, 24.6, 128, 6);
    const mA = mast(-26.8, 129, 6.5), mB = mast(3.4, 128, 5.5), mC = mast(45.6, 129, 5), mD = mast(-60, 130, 6), mE = mast(66, 128, 5);
    line(mA, mB, 1.6);
    line(mB, mC, 2.2);
    line(mC, mE, 1.2);
    line(mD, mA, 1.9);
    {
      const q = rng(8), rt = rng(77);
      for (let x = -104; x < 136; x += 16) {
        if (x > 66 && x < 90) continue;
        const TX2 = x + q.r(-1, 1), tr = rng(900 + Math.round(x)), sc = q.r(0.92, 1.12);
        if (TX2 < -60 || TX2 > 64) continue;
        const tw = [], BK = [];
        let nv = 0, ck = null;
        const REC = { get nv() {
          return nv;
        }, mat(o) {
          ck = o && o.a === "plaster" ? { v: [], w: 0, b: nv } : null;
          if (ck) BK.push(ck);
        }, xf(T, f) {
          f();
        }, v(x2, y, z) {
          nv++;
          if (ck) ck.v.push([x2, y, z]);
        }, tri() {
        }, quad(a, b) {
          if (ck && !ck.w) ck.w = b - a;
        }, box() {
        }, lathe() {
        }, grid() {
        }, tube(P2) {
          tw.push(P2);
        } };
        try {
          planeTree(REC, TX2, 119.4, ST, tr, sc, { lod: 0 });
        } catch (e) {
          console.warn("[\u573A\u666F] \u68A7\u6850", e.message);
          continue;
        }
        const W2 = (p) => [TX2 + p[0] * sc, ST + p[1] * sc, 119.4 + p[2] * sc], near = Math.abs(TX2 - 6) < 9;
        if (Math.abs(TX2 - 6) < 27) for (const [ci2, sd, gr, knob] of [[0, 18, 0.024, 0.05], ...[0, 1, 2, 3].flatMap((a) => [[6 + 7 * a, 14, 0.02, 0.2], [7 + 7 * a, 12, 0.016, 0.07]])]) {
          const C2 = BK[ci2];
          if (!C2 || !C2.w || C2.v.length < C2.w * 2) continue;
          const w = C2.w, RG = [];
          for (let i = 0; i + w <= C2.v.length; i += w) {
            const c = [0, 0, 0];
            for (let j = 0; j < w - 1; j++) for (let h = 0; h < 3; h++) c[h] += C2.v[i + j][h] / (w - 1);
            let r = 0;
            for (let j = 0; j < w - 1; j++) r += Math.hypot(...[0, 1, 2].map((h) => C2.v[i + j][h] - c[h])) / (w - 1);
            RG.push([c, r]);
          }
          const st = ci2 ? 3 : 1, N = (RG.length - 1) * st, G3 = [], CT = [];
          let up = null;
          const at2 = (t) => {
            const k = Math.min(RG.length - 2, Math.max(0, Math.floor(t))), u = t - k, P2 = (h) => RG[Math.min(RG.length - 1, Math.max(0, k + h))], cr = (a, b, c, d) => 0.5 * (2 * b + (c - a) * u + (2 * a - 5 * b + 4 * c - d) * u * u + (3 * b - a - 3 * c + d) * u * u * u);
            return [[0, 1, 2].map((h) => cr(P2(-1)[0][h], P2(0)[0][h], P2(1)[0][h], P2(2)[0][h])), cr(P2(-1)[1], P2(0)[1], P2(1)[1], P2(2)[1])];
          };
          for (let i = 0; i <= N; i++) {
            const [c, r] = at2(i / st), a = at2(Math.max(0, i / st - 0.05))[0], b = at2(Math.min(RG.length - 1, i / st + 0.05))[0];
            let d = [0, 1, 2].map((h) => b[h] - a[h]);
            const l = Math.hypot(...d) || 1;
            d = d.map((v2) => v2 / l);
            if (!up) up = Math.abs(d[1]) > 0.9 ? [1, 0, 0] : [0, 1, 0];
            const X3 = (p, q2) => [p[1] * q2[2] - p[2] * q2[1], p[2] * q2[0] - p[0] * q2[2], p[0] * q2[1] - p[1] * q2[0]];
            let u = X3(d, up);
            const ul = Math.hypot(...u) || 1;
            u = u.map((v2) => v2 / ul);
            const v = X3(u, d);
            up = v;
            const row = [], cap2 = ci2 && (i === 0 || i === N) ? 0.55 : 1;
            for (let j = 0; j < sd; j++) {
              const an = j / sd * 6.28319, n = u.map((q0, h) => q0 * Math.cos(an) + v[h] * Math.sin(an)), q1 = c.map((q0, h) => q0 + n[h] * r), lump2 = vnoise(q1[0] * 7 + 31, q1[1] * 7 + 5, q1[2] * 7 + 11) - 0.42, rr = (r * (1 + knob * lump2 * 1.6) + gr) * cap2;
              row.push(c.map((q0, h) => q0 + n[h] * rr));
            }
            G3.push(row);
            CT.push(c);
          }
          const b0 = BX.nv;
          for (let i = 0; i <= N; i++) for (let j = 0; j <= sd; j++) {
            const g2 = (a, b) => G3[Math.min(N, Math.max(0, a))][(b + sd) % sd], p = g2(i, j), e1 = [0, 1, 2].map((h) => g2(i + 1, j)[h] - g2(i - 1, j)[h]), e2 = [0, 1, 2].map((h) => g2(i, j + 1)[h] - g2(i, j - 1)[h]);
            let n = [e2[1] * e1[2] - e2[2] * e1[1], e2[2] * e1[0] - e2[0] * e1[2], e2[0] * e1[1] - e2[1] * e1[0]];
            const cc = CT[i], sg = n[0] * (p[0] - cc[0]) + n[1] * (p[1] - cc[1]) + n[2] * (p[2] - cc[2]) < 0 ? -1 : 1, nl = (Math.hypot(...n) || 1) * sg;
            n = n.map((v) => v / nl);
            const pl = vnoise(p[0] * 5.2 + 9, p[1] * 3.1 + 2, p[2] * 5.2 + 7);
            BX.v(...W2(p), ...n, j / sd, i / N * 3, 1, { tint: [pl, 0.5, 0.5] });
          }
          const f0 = (() => {
            const a = G3[0][0], b = G3[1][0], c = G3[0][1], c0 = at2(0)[0], e1 = [0, 1, 2].map((h) => b[h] - a[h]), e2 = [0, 1, 2].map((h) => c[h] - a[h]), m = [e1[1] * e2[2] - e1[2] * e2[1], e1[2] * e2[0] - e1[0] * e2[2], e1[0] * e2[1] - e1[1] * e2[0]];
            return m[0] * (a[0] - c0[0]) + m[1] * (a[1] - c0[1]) + m[2] * (a[2] - c0[2]) > 0;
          })();
          for (let i = 0; i < N; i++) for (let j = 0; j < sd; j++) {
            const a = b0 + i * (sd + 1) + j, b = a + sd + 1;
            if (f0) BX.quad(a, b, b + 1, a + 1);
            else BX.quad(a, a + 1, b + 1, b);
          }
        }
        for (const P2 of tw) {
          const a = P2[0], b = P2[P2.length - 1], L = Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]);
          put2([0.13, 0.105, 0.08], { grime: 0.2 });
          if (!near) X2.tube(P2.map(W2), (t) => 0.016 * (1 - t) + 4e-3, 3, { cap: false });
          const n = near ? 4 : 2;
          for (let i = 0; i < n; i++) {
            const t = 0.25 + 0.75 * rt(), j = Math.min(P2.length - 2, Math.floor(t * (P2.length - 1))), u = t * (P2.length - 1) - j, c = [0, 1, 2].map((h) => lerp6(P2[j][h], P2[j + 1][h], u)), l = (0.22 + 0.42 * rt()) * (1.25 - t * 0.5), an = rt() * 6.283, up = 0.25 + 0.55 * rt(), e = [c[0] + Math.cos(an) * l * 0.8, c[1] + up * l, c[2] + Math.sin(an) * l * 0.8], m = [lerp6(c[0], e[0], 0.5) + (rt() - 0.5) * 0.06, lerp6(c[1], e[1], 0.5) - 0.03, lerp6(c[2], e[2], 0.5) + (rt() - 0.5) * 0.06];
            put2([0.12, 0.095, 0.075], { grime: 0.2 });
            X2.tube([W2(c), W2(m), W2(e)], (t2) => 85e-4 * (1 - t2) + 28e-4, 3, { cap: false });
            if (near && rt() < 0.16) {
              const d = W2(e), g0 = [d[0], d[1] - 0.1 - 0.06 * rt(), d[2]];
              X2.tube([d, g0], 25e-4, 3, { cap: false });
              put2([0.2, 0.15, 0.085]);
              X2.lathe([[0, -0.024], [0.02, -0.012], [0.024, 0], [0.02, 0.012], [0, 0.024]], 6, { x: g0[0], y: g0[1], z: g0[2] });
            }
            if (near && rt() < 0.07) {
              put2([[0.15, 0.085, 0.036], [0.1, 0.062, 0.034]][rt() * 2 | 0]);
              const d = W2(e), s2 = 0.026 + 0.018 * rt(), b0 = X2.nv;
              for (const [dx, dy] of [[-1, 0], [0, -1.3], [1, 0], [0, 0.8]]) X2.v(d[0] + dx * s2, d[1] + dy * s2 - 0.03, d[2] + (rt() - 0.5) * 0.05, 0, 0.3, -0.95, 0, 0);
              X2.quad(b0, b0 + 1, b0 + 2, b0 + 3);
              X2.quad(b0 + 3, b0 + 2, b0 + 1, b0);
            }
          }
        }
      }
    }
    for (let i = 0; i < 15; i++) {
      const x = -70 + i * 9.6 + hash2(i, 2) * 3, z = 113.2 + hash2(i, 3) * 0.8, y = 6.6 + hash2(i, 4) * 0.5;
      line([x, y, z], [x + 3 + hash2(i, 5) * 5, 7.5 + hash2(i, 6) * 4, 123.9 + (rowOf(x + 4)?.[2] || 0)], 0.5, 0.013);
      line([x, y, z], [x + 9.6, y + 0.1, z], 0.45, 0.014);
      put2([0.1, 0.085, 0.06]);
      if (i % 2 === 0) {
        X2.tube([[x, ST, z], [x, y + 0.8, z]], 0.1, 5, { cap: false });
        box2([x - 0.8, y - 0.05, z - 0.05], [x + 0.8, y + 0.05, z + 0.05]);
      }
    }
    for (let i = 0; i < 30; i++) {
      const x = -112 + i * 8.1 + hash2(i, 9) * 3, r = rowOf(x);
      if (!r || x > 5 && x < 29) continue;
      const z = 124 + r[2] - 0.16, h = roof(x, z + 1.5, 1, 2);
      put2([0.085, 0.08, 0.075]);
      X2.tube([[x, ST, z], [x + 0.02, h * 0.5, z], [x - 0.02 + 0.3 * (hash2(i, 11) < 0.3 ? 1 : 0), h - 1, z]], 0.055, 4, { cap: false });
    }
    wm = new Mesh(wg, mnG = winMat());
    wm.name = "bank3_win";
    xm = new Mesh(meshGeo(X2), mw);
    xm.name = "bank3_add";
    tm = new Mesh(meshGeo(BX), mtN = barkMat());
    tm.name = "bank3_tree";
    for (const o of [wm, xm, tm]) {
      o.layers.enable(2);
      o.castShadow = o.receiveShadow = false;
      o.matrixAutoUpdate = false;
      g.add(o);
    }
    [[111.4, 300, 13, 0.95, 0], [96, 260, 7, 0.6, 0.37]].forEach(([z, w, h, k, s], i) => {
      const m = new MeshBasicNodeMaterial({ transparent: true, depthWrite: false, fog: false, side: DoubleSide });
      m.name = "bank3_mist" + i;
      m.mrtNode = noN();
      m.colorNode = Fn(() => {
        const u = uv$1(), x = u.x.mul(w), n1 = texture(MACRO, vec2(x.mul(75e-4).add(time.mul(24e-4 * (i ? 1.4 : 1))).add(s), u.y.mul(0.1).add(s))).g, n2 = texture(MACRO, vec2(x.mul(0.021).sub(time.mul(32e-4)).add(s), u.y.mul(0.26).sub(time.mul(2e-3)))).r, a = smoothstep(0.36, 0.8, n1.mul(0.62).add(n2.mul(0.46))).mul(smoothstep(0, 0.16, u.y)).mul(smoothstep(1, 0.25, u.y));
        const dx = x.sub(w / 2).sub(-12.3), door = exp(dx.mul(dx).mul(-0.012)).mul(i ? 0.35 : 1);
        return vec4(mix(vec3(0.0125, 62e-4, 7e-3), vec3(85e-4, 85e-4, 0.0125), u.y).add(vec3(0.05, 0.026, 0.01).mul(door)).mul(uK), a.mul(0.52 * k));
      })();
      const o = new Mesh(new PlaneGeometry(w, h), m);
      o.position.set(0, h / 2 - 1.2, z);
      o.rotation.y = PI10;
      o.renderOrder = 3;
      o.name = m.name;
      g.add(o);
      MI.push(o);
    });
    console.log("[\u573A\u666F] \u7B2C\u4E09\u591C\u5BF9\u5CB8", Q.length, "\u6247\u7A97", X2.tris | 0, "\u9762", (performance.now() - t0 | 0) + " \u6BEB\u79D2");
  };
  const RB = [], STB = [], RM = [];
  let rb = false, made = false, gD = null, post = null;
  const brk2 = (v) => {
    if (v && !made) {
      made = true;
      for (const m of (grp.static || []).filter((m2) => /^bank_quay/.test(m2.name))) {
        RM.push(m);
        const G3 = m.geometry, P2 = G3.attributes.position, ix = G3.index.array, by = [[], []];
        for (let i = 0; i < P2.count; i++) {
          const x = P2.getX(i), y = P2.getY(i), z = P2.getZ(i);
          if (x < 1.95 || x > 10.05 || y < 1.4 || y > 1.76 || z < 112.17 || z > 112.26) continue;
          const k = y > 1.6 ? 0 : 1;
          by[k].push(i);
          if (x < 2.1) RB.push([P2, i, [x, y, z], [k ? 5.74 : 5.52, y - (k ? 0.01 : 0.045), z]]);
        }
        const stub = (k, a, b) => {
          const V11 = by[k], id = new Map(V11.map((i, n) => [i, n])), I = [];
          for (let i = 0; i < ix.length; i += 3) if (id.has(ix[i]) && id.has(ix[i + 1]) && id.has(ix[i + 2])) I.push(id.get(ix[i]), id.get(ix[i + 1]), id.get(ix[i + 2]));
          if (!I.length) return;
          const g2 = new BufferGeometry(), IL = /* @__PURE__ */ new Map();
          for (const n in G3.attributes) {
            const A = G3.attributes[n], D7 = A.isInterleavedBufferAttribute ? A.data : null, c = D7 ? D7.stride : A.itemSize, src = D7 ? D7.array : A.array;
            let ib = D7 && IL.get(D7);
            if (!ib) {
              const T = new src.constructor(V11.length * c);
              V11.forEach((i, q) => {
                for (let e = 0; e < c; e++) T[q * c + e] = src[i * c + e];
              });
              if (D7) IL.set(D7, ib = new InterleavedBuffer(T, c));
              else ib = T;
            }
            g2.setAttribute(n, D7 ? new InterleavedBufferAttribute(ib, A.itemSize, A.offset, A.normalized) : new BufferAttribute(ib, c, A.normalized));
          }
          const Q = g2.attributes.position, y0 = k ? 1.45 : 1.72;
          V11.forEach((i, q) => {
            const e = P2.getX(i) < 6 ? a : b, dy = P2.getY(i) - y0, L = Math.hypot(b[0] - a[0], b[1] - a[1]), t = (b[1] - a[1]) / L, u = (b[0] - a[0]) / L;
            Q.setXYZ(q, e[0] - dy * t, e[1] + dy * u, P2.getZ(i) + (e[2] || 0));
          });
          g2.setIndex(I);
          g2.computeBoundingSphere();
          const o = new Mesh(g2, m.material);
          o.name = "bank3_stub";
          o.receiveShadow = m.receiveShadow;
          o.layers.mask = m.layers.mask;
          g.add(o);
          STB.push(o);
        };
        stub(0, [2, 1.72], [2.66, 1.53, 0.03]);
        stub(1, [2, 1.45], [2.38, 1.41, 0.01]);
        stub(1, [5.86, 1.45], [5.3, 0.72, -0.05]);
      }
      console.log("[\u573A\u666F] \u65AD\u680F\u6746", RB.length, STB.length);
    }
    if (v === rb) return;
    rb = v;
    for (const [P2, i, a, b] of RB) {
      P2.setXYZ(i, ...v ? b : a);
      P2.needsUpdate = true;
    }
    for (const m of RM) m.matrixWorld.elements[13] += v ? 1e-6 : -1e-6;
    for (const o of STB) o.visible = v;
  };
  const mat0 = new Map([...MV, ...LM].map((m) => [m, m.material]));
  let hid = null;
  return { g, uK, uFire, get built() {
    return built;
  }, build() {
    if (!built) build();
  }, on(v, d = false) {
    v = !!v;
    d = v && !!d;
    if (v && !built) build();
    g.visible = v;
    if (d !== day) {
      day = d;
      if (d && !mdW) {
        mdW = wallMat(true);
        mdG = winMat(true);
        mtD = barkMat(true);
      }
      wm.material = d ? mdG : mnG;
      xm.material = d ? mdW : mw;
      tm.material = d ? mtD : mtN;
      for (const o of MI) o.visible = !d;
      for (const m of MV) if (now && v && /^bank_wall/.test(m.name)) m.material = d ? mdW : mw;
      if (!d && sun0) SUN.map.value = sun0;
    }
    const after = () => {
      brk2(day);
      if (rimO && rimG?.[1]) rimO.geometry = rimG[day ? 1 : 0];
      if (day && !gD) {
        const mk3 = (al, k) => {
          const m = new MeshBasicNodeMaterial({ fog: false });
          m.name = "bank3_glass_d";
          const ng = varying(normalGeometry);
          m.colorNode = Fn(() => {
            const P2 = positionWorld, N = normalize(ng.add(vec3(0, 1e-4, 0))), V11 = normalize(cameraPosition.sub(P2)), fr = float(1).sub(abs(dot(N, V11))).pow(3), L = dayLight(P2, N);
            return vec4(dayHaze(vec3(...al).mul(L.mul(k).add(vec3(0.1, 0.115, 0.135))).add(vec3(0.32, 0.38, 0.46).mul(fr).mul(0.5)), P2), 1);
          })();
          return m;
        };
        gD = [mk3([0.5, 0.48, 0.43], 0.62), mk3([0.13, 0.13, 0.125], 0.6)];
      }
      for (const m of [...MV, ...LM]) if (/^bank_(lamp|glow)/.test(m.name)) m.material = day ? gD[/lamp/.test(m.name) ? 0 : 1] : mat0.get(m);
      if (seam) seam.visible = foot.visible = globes.visible = day;
      if (!day) return;
      if (!seam) {
        seam = new Mesh(new PlaneGeometry(150, 0.6), new MeshBasicNodeMaterial({ fog: false }));
        seam.material.color.setRGB(0.1, 0.092, 0.082);
        seam.rotation.y = Math.PI;
        seam.position.set(0, 0.36, 112.14);
        seam.name = "bank3_seam";
        g.add(seam);
        g.add(wallStain());
        {
          const L = [];
          for (let x = -112; x < 110; x += 12) if (Math.abs(x - 4) < 70) L.push([x, 113.5]);
          for (let x = -106; x < 110; x += 18) if (Math.abs(x - 4) < 70 && !(x > 71 && x < 87)) L.push([x, 122.6]);
          globes = new Group();
          for (const [x, z] of L) {
            const o = new Mesh(new SphereGeometry(0.199, 28, 18).translate(x, 4.95, z), gD[0]);
            o.name = "bank3_globe";
            globes.add(o);
          }
          g.add(globes);
        }
        const fm = new MeshBasicNodeMaterial({ fog: false });
        fm.mrtNode = noN();
        fm.colorNode = Fn(() => {
          const x = positionWorld.x, w = texture(MACRO, vec2(x.mul(0.55), positionWorld.y.mul(0.1))).g;
          return vec4(mix(vec3(4e-3, 4e-3, 5e-3), vec3(0.016, 0.0155, 0.016), w), 1);
        })();
        {
          const v2 = positionWorld, x = v2.x;
          fm.maskNode = v2.y.lessThan(sin(x.mul(5.1)).mul(0.02).add(sin(x.mul(11.3).add(1)).mul(0.018)).add(1.83));
        }
        const FG = (x0, x1, z, h = 1.5, y = 1.4) => {
          const o = new PlaneGeometry(x1 - x0, h);
          o.rotateY(Math.PI);
          o.translate((x0 + x1) / 2, y, z);
          return o;
        };
        foot = new Group();
        foot.name = "bank3_foot";
        for (const G3 of [FG(-39, 1.7, 114.44), FG(7.5, 49, 114.44), FG(0, 9.2, 117.36), FG(1.6, 7.6, 114.44, 0.3, 0.58)]) foot.add(new Mesh(G3, fm));
        g.add(foot);
      }
      if (!sun1) {
        sun0 = SUN.map.value;
        bakeSun(E.ctx.renderer, [...(grp.static || []).filter((m) => /^(bank_wall|bank_quay|bridge|boats)/.test(m.name)).map((m) => m.geometry), xm.geometry]);
        sun1 = SUN.map.value;
      }
      SUN.map.value = sun1;
    };
    if (v === now) {
      after();
      return;
    }
    now = v;
    for (const [P2, [a, b]] of SW) {
      P2.array.set(v ? b : a);
      P2.needsUpdate = true;
    }
    for (const m of W) m.visible = !v;
    for (const m of MV) if (/^bank_wall/.test(m.name)) m.material = v ? day ? mdW : mw : mat0.get(m);
    after();
  }, update() {
    if (!now) return;
    if (day && !post) {
      const gp = root.getObjectByName("gap3");
      if (gp) {
        const M = new Mesh2(), r = rng(66);
        const st = (t, o = {}) => M.mat({ a: "ashlar", b: "stucco", blend: 0.3, grime: 0.55, tint: [0.44 * t, 0.43 * t, 0.4 * t], ...o });
        const Z = [66.46, 66.46], XC = [4.818, 7.178];
        {
          const x = XC[1], z = Z[0];
          st(1);
          M.box([x - 0.215, 0.895, z - 0.215], [x + 0.215, 0.985, z + 0.215], { bev: 0.014, seg: 0.05 });
          st(0.95);
          M.box([x - 0.172, 0.96, z - 0.172], [x + 0.172, 1.035, z + 0.172], { bev: 0.016, seg: 0.05 });
          M.lathe([[0.15, 1.02], [0.146, 1.045], [0.118, 1.076], [0.066, 1.098], [1e-3, 1.106]], 20, { x, y: 0, z });
          M.box([x - 0.205, 0.36, z - 0.205], [x + 0.205, 0.4, z + 0.205], { bev: 0.012 });
        }
        {
          const x = XC[0], z = Z[1], n = 9, H2 = [];
          st(1.05, { blend: 0.05 });
          for (let i = 0; i <= n; i++) for (let j = 0; j <= n; j++) H2.push(0.9 + 0.23 * Math.max(0, 0.75 * (1 - i / n) + 0.35 * (j / n) - 0.3) + 0.05 * (hash2(i, j, 5) - 0.5) + 0.035 * vnoise(i * 0.9, j * 0.9, 3));
          const b = M.nv, P2 = (i, j) => [x - 0.18 + 0.36 * i / n + (i === 0 || i === n ? 0 : (hash2(i, j, 1) - 0.5) * 0.02), H2[i * (n + 1) + j], z - 0.18 + 0.36 * j / n + (j === 0 || j === n ? 0 : (hash2(i, j, 2) - 0.5) * 0.02)];
          for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
            const q = [P2(i, j), P2(i, j + 1), P2(i + 1, j + 1), P2(i + 1, j)], e = (a, b2) => a.map((v2, k) => v2 - b2[k]), u = e(q[1], q[0]), v = e(q[2], q[0]), N = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]], l = Math.hypot(...N) || 1, b0 = M.nv;
            for (const p of q) M.v(...p, N[0] / l, N[1] / l, N[2] / l, p[0] * 2, p[2] * 2);
            M.quad(b0, b0 + 1, b0 + 2, b0 + 3);
          }
          for (const [i0, j0, i1, j1] of [[0, 0, 1, 0], [n, 0, 0, 1], [n, n, -1, 0], [0, n, 0, -1]].map(([a, b2, c, d]) => [a, b2, c, d])) for (let k = 0; k < n; k++) {
            const A = P2(i0 + i1 * k, j0 + j1 * k), B = P2(i0 + i1 * (k + 1), j0 + j1 * (k + 1)), nx = j1, nz2 = -i1, b0 = M.nv;
            for (const p of [[A[0], 0.86, A[2]], [B[0], 0.86, B[2]], B, A]) M.v(...p, nx, 0, nz2, (p[0] + p[2]) * 2, p[1] * 2);
            M.quad(b0, b0 + 3, b0 + 2, b0 + 1);
          }
          M.mat({ a: "rust", grime: 0.5, tint: [0.2, 0.12, 0.08] });
          M.tube([[x + 0.05, 0.88, z], [x + 0.07, 1.04, z + 0.01], [x + 0.13, 1.13, z + 0.03]], 9e-3, 5);
          M.tube([[x - 0.06, 0.9, z + 0.07], [x - 0.07, 1.16, z + 0.08]], 9e-3, 5);
        }
        const pg = meshGeo(M);
        {
          const Q = pg.attributes.position;
          for (let i = 0; i < Q.count; i++) {
            const x = Q.getX(i), y = Q.getY(i), z = Q.getZ(i), cx = Math.abs(x - XC[1]) < 0.3 ? XC[1] : XC[0];
            if (cx !== XC[1] || y < 0.89) continue;
            const n = vnoise(x * 17 + 3, y * 21 + z * 13, 5), e = Math.min(1, Math.max(0, (Math.abs(x - cx) - 0.1) / 0.09)) * Math.min(1, Math.max(0, (Math.abs(z - Z[0]) - 0.1) / 0.09)), k = 1 - (0.34 * Math.max(0, n - 0.5) * e + 0.1 * Math.max(0, n - 0.6));
            Q.setXYZ(i, cx + (x - cx) * k, y, z < Z[0] ? Z[0] + (z - Z[0]) * k : z);
          }
        }
        post = new Mesh(pg, gp.material);
        post.name = "bank3_post";
        post.castShadow = post.receiveShadow = true;
        post.layers.mask = gp.layers.mask;
        root.add(post);
        scene.updateMatrixWorld();
        pst = new Group();
        pst.name = "bank3_postst";
        for (const n of ["quay", "steps2", "bank3_post"]) {
          const o = n === "bank3_post" ? post : scene.getObjectByName(n), q = o && postStain(o, [...XC, 6, 9.1, 12.2, 2.9]);
          if (q) pst.add(q);
        }
        scene.add(pst);
      }
    }
    if (pst) pst.visible = day;
    if (day && !rimG) {
      rimO = scene.getObjectByName("gap_rim") || null;
      if (rimO) {
        rimG = [rimO.geometry, crag(rimO.geometry)];
        rimO.geometry = rimG[1];
      } else rimG = [];
    }
    if (post) post.visible = day;
    hid ||= ["kidwin", "nextwin"].map((n) => scene.getObjectByName(n)).filter(Boolean);
    for (const o of hid) o.visible = false;
  } };
}

// src/props/ch3.js
var V7 = Vector3;
var { PI: PI11, cl: cl11, sm: sm9, lerp: lerp7, geo: geo4, rnd: rnd4 } = ch3geo_exports;
var FH8 = FH;
var D5 = DESK;
var DY2 = FH8 + D5.h;
var FIR = [1, 0.47, 0.17];
var TAU5 = PI11 * 2;
var PULSE = [[6.5, 19.4, 111], [14.4, 9.5, 88], [19.76, 5.9, 70], [22.1, FH8 + 0.87, 58], [22.64, FH8 + 0.94, 54], [22.67, FH8 + 0.925, 53.52], [22.68, FH8 + 0.8, 53.4], [22.69, DY2 + 0.012, 53.2], [22.7, DY2 + 8e-3, 52.92], [22.56, DY2 + 8e-3, 52.7], [22.28, DY2 + 8e-3, 52.55], [22.05, DY2 + 0.02, 52.33]];
var LAMP2 = [22.92, DY2, 52.42];
var PHD = [PHONE3[0], DY2, PHONE3[2]];
var PHR = -0.4;
var PHH = [12, FH8 + 0.5, 43];
var CLK = [23.75, FH8 + 1.95, 53.505];
var SILL = [21.45, FH8 + 0.9, 53.66];
function flameMats(uF, uO) {
  const f = glowMat("lamp_flame");
  f.colorNode = Fn(() => {
    const p = uv$1().sub(vec2(0.5, 0.28)).mul(vec2(2, 1)).toVar(), w = smoothstep(-0.28, 0.05, p.y).mul(smoothstep(0.72, 0.05, p.y)).mul(0.62).max(0.02), d = p.x.abs().div(w).toVar(), b = smoothstep(1.05, 0.25, d).mul(smoothstep(-0.26, -0.08, p.y)).mul(smoothstep(0.7, 0.36, p.y)).toVar(), c = mix(vec3(1, 0.3, 0.05), mix(vec3(1, 0.46, 0.12), vec3(1, 0.72, 0.34), uO), smoothstep(0.2, 0.9, b));
    return vec4(c.mul(b.mul(b)).mul(10).add(vec3(0.05, 0.1, 0.5).mul(smoothstep(0.18, -0.2, p.y)).mul(b).mul(1.6)).mul(uF), 1);
  })();
  const h = glowMat("lamp_halo");
  h.colorNode = Fn(() => {
    const d = uv$1().sub(0.5).length().mul(2);
    return vec4(mix(vec3(1, 0.36, 0.09), vec3(1, 0.55, 0.22), uO).mul(smoothstep(1, 0, d).pow(3.2)).mul(0.3).mul(uF), 1);
  })();
  return [f, h];
}
function dialTex() {
  const c = document.createElement("canvas");
  c.width = c.height = 512;
  const x = c.getContext("2d"), r = rnd4(12);
  x.fillStyle = "#cdbf9c";
  x.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 900; i++) {
    x.fillStyle = `rgba(${r() < 0.5 ? "90,66,34" : "235,224,196"},${(0.02 + r() * 0.05).toFixed(3)})`;
    const s = 4 + r() * 46;
    x.beginPath();
    x.arc(r() * 512, r() * 512, s, 0, 7);
    x.fill();
  }
  const gd = x.createRadialGradient(256, 256, 150, 256, 256, 256);
  gd.addColorStop(0, "rgba(60,40,18,0)");
  gd.addColorStop(1, "rgba(60,40,18,.42)");
  x.fillStyle = gd;
  x.fillRect(0, 0, 512, 512);
  x.strokeStyle = "#1d1610";
  x.lineWidth = 2.5;
  for (const R0 of [246, 230]) {
    x.beginPath();
    x.arc(256, 256, R0, 0, 7);
    x.stroke();
  }
  for (let i = 0; i < 60; i++) {
    const a = i / 60 * TAU5, m = i % 5 === 0;
    x.lineWidth = m ? 7 : 2.4;
    x.beginPath();
    x.moveTo(256 + Math.sin(a) * 230, 256 - Math.cos(a) * 230);
    x.lineTo(256 + Math.sin(a) * (m ? 214 : 246), 256 - Math.cos(a) * (m ? 214 : 246));
    x.stroke();
  }
  x.fillStyle = "#17110c";
  x.font = '600 54px "Times New Roman",Georgia,serif';
  x.textAlign = "center";
  x.textBaseline = "middle";
  for (let i = 1; i <= 12; i++) {
    const a = i / 12 * TAU5;
    x.fillText(i, 256 + Math.sin(a) * 180, 258 - Math.cos(a) * 180);
  }
  x.beginPath();
  x.arc(256 + 68, 256 + 80, 9, 0, 7);
  x.fill();
  x.beginPath();
  x.arc(256 - 68, 256 + 80, 9, 0, 7);
  x.fill();
  const t = new CanvasTexture(c);
  t.colorSpace = SRGBColorSpace;
  t.anisotropy = 8;
  return t;
}
function makeCh3(E, { tLetter, c2 }) {
  const { ctx, scene, mats, fx, pt, R: R2, light: Lt } = E, bus = ctx.bus, prop = mats.prop, dyn = mats.dyn, root = new Group();
  root.name = "ch3";
  root.visible = false;
  scene.add(root);
  let on = false, name = "", built = false, T = 0;
  const cam = ctx.camera, phy = (g, v) => ctx.physics?.setGroup?.(g, v), tw = [], S12 = new V7(1, 1, 1), cv = new V7(), wait = (s) => new Promise((r) => tw.push({ t: 0, T: s, f: null, r }));
  const anim = (s, f, tag) => {
    if (tag) {
      for (const q of tw) if (q.tag === tag) q.kill = true;
    }
    return new Promise((r) => tw.push({ t: 0, T: s, f, r, tag }));
  }, steps = (dt) => {
    for (let i = tw.length; i--; ) {
      const q = tw[i];
      if (!q.kill) {
        q.t += dt;
        q.f?.(cl11(q.t / q.T), q.t);
      }
      if (q.kill || q.t >= q.T) {
        tw.splice(tw.indexOf(q), 1);
        q.r();
      }
    }
  }, stopAll = () => {
    for (const q of tw.splice(0)) q.r();
  };
  const grpO = (n) => {
    const g = new Group();
    g.name = n;
    root.add(g);
    return g;
  }, gOff = grpO("ch3_office"), gQuay = grpO("ch3_quay"), gLow = grpO("ch3_low"), gGun = grpO("ch3_gun"), gWater = grpO("ch3_water");
  gGun.visible = gWater.visible = false;
  const mesh2 = (g, m, p, n = "", sh = true) => {
    const o = new Mesh(g, m);
    o.castShadow = sh;
    o.receiveShadow = true;
    o.name = "c3_" + n;
    p.add(o);
    return o;
  }, grp = (p, x = 0, y = 0, z = 0, ry = 0) => {
    const g = new Group();
    g.position.set(x, y, z);
    g.rotation.y = ry;
    p.add(g);
    return g;
  };
  const LT = (o) => Lt.add({ k: 0, on: false, pri: 5, ...o }), H2 = {};
  const face4 = (o, px, pz) => {
    o.rotation.y = Math.atan2(cam.position.x - px, cam.position.z - pz);
  };
  const L3 = {
    dawnB: LT({ p: [7.1, 1.15, 48.9], c: [1, 0.72, 0.48], r: 12.5, pri: 9, air: 0, sk: 0 }),
    dawnS: LT({ p: [8.6, 2.5, 54.6], c: [0.62, 0.8, 1.1], r: 13, dir: [0, -0.12, -1], cos: 0.1, pri: 9, air: 0, sk: 0 }),
    cred: LT({ p: [19.8, FH8 + 1.62, 54.9], c: [1, 0.13, 0.045], r: 7.6, dir: [0.64, -0.02, -0.77], cos: 0.62, pri: 8, air: 0.15, sk: 0 }),
    cbnc: LT({ p: [22.5, DY2 + 0.06, 52.1], c: [1, 0.52, 0.22], r: 2.3, dir: [0, 1, 0], cos: 0.05, pri: 8, air: 0, sk: 0 }),
    moon: LT({ p: [22.4, FH8 + 1.75, 51.3], c: [0.42, 0.62, 1], r: 5.2, dir: [0, -1, 0], cos: -0.3, pri: 7, air: 0.35, sk: 0 }),
    nook: LT({ p: [20.95, FH8 + 1.95, 52.3], c: [0.4, 0.62, 1], r: 5.6, dir: [-1, -0.55, -0.22], cos: 0.42, pri: 8, air: 1.6 }),
    wind: LT({ p: [22, FH8 + 2.35, 53.25], c: [0.4, 0.62, 1], r: 4.6, dir: [0, -0.75, -1], cos: 0.18, pri: 7, air: 0.5, sk: 0 }),
    redW: LT({ p: [-1.2, FH8 + 1.7, 30.5], c: [1, 0.17, 0.06], r: 27, dir: [0.62, -0.03, 0.79], cos: 0.62, pri: 7, air: 0.35, sk: 0 }),
    main: LT({ p: [LAMP2[0], DY2 + 0.235, LAMP2[2]], c: [1, 0.6, 0.27], r: 6.5, dir: [0, -1, 0], cos: -0.42, pri: 9, air: 0.5 }),
    up: LT({ p: [LAMP2[0], DY2 + 0.5, LAMP2[2]], c: [0.16, 0.55, 0.24], r: 3.4, pri: 7, air: 0.2 }),
    bnc: LT({ p: [LAMP2[0] - 0.16, DY2 + 0.05, LAMP2[2] - 0.3], c: [1, 0.58, 0.28], r: 2.6, dir: [0, 1, 0], cos: 0.05, pri: 8, air: 0, sk: 0 }),
    ruin: LT({ p: [18.7, FH8 + 1.75, 51.7], c: [1, 0.5, 0.2], r: 5.2, pri: 7, air: 0.7 }),
    door: LT({ p: [20, FH8 + 1.3, 52.35], c: [1, 0.55, 0.24], r: 4.2, dir: [-1, -0.45, 0], cos: 0.35, pri: 6, air: 0.4 }),
    wick: LT({ p: [14.4, FH8 + 0.5, 49], c: [1, 0.52, 0.2], r: 9, pri: 9, air: 0.5 }),
    h0: LT({ p: [11.3, FH8 + 0.95, 43.52], c: [1, 0.52, 0.2], r: 9, pri: 6 }),
    h1: LT({ p: [16.9, FH8 + 1.05, 34.6], c: [1, 0.52, 0.2], r: 9, pri: 5 }),
    h2: LT({ p: [5.4, FH8 + 1.05, 46], c: [1, 0.52, 0.2], r: 9, pri: 5 }),
    sill: LT({ p: [SILL[0], SILL[1] + 0.17, SILL[2] - 0.05], c: [1, 0.52, 0.2], r: 3.2, pri: 7 }),
    horse: LT({ p: [70.02, 2.97, 67.7], c: [1, 0.5, 0.15], r: 6.5, pri: 7, air: 0.8 }),
    slit: LT({ p: [62.2, 0.98, 65.62], c: [1, 0.48, 0.12], r: 2.6, dir: [-0.35, -0.1, -1], cos: 0.3, pri: 9, air: 1.2 }),
    candle: LT({ p: [CANDLE3[0], 1.2, CANDLE3[2] - 0.03], c: [1, 0.55, 0.22], r: 4.6, pri: 8, air: 0.5 }),
    coolQ: LT({ p: [30, 6.2, 58.5], c: [0.42, 0.6, 1], r: 17, pri: 4, air: 0, sk: 0 }),
    redQ: LT({ p: [50, 3.2, 74], c: [1, 0.17, 0.065], r: 18, pri: 3, air: 0.3, sk: 0 }),
    fireE: LT({ p: [88, 9, 56], c: [1, 0.4, 0.13], r: 92, pri: 9, air: 0.1 }),
    /* 东头那片火:贴着地扫过来,路面、墙、包的边都靠它分出来 */
    a0: LT({ p: [LAMP3.hatch[0] + 0.06, 0.62, LAMP3.hatch[2] - 0.3], c: [1, 0.53, 0.2], r: 4.6, pri: 9, air: 0.5 }),
    a1: LT({ p: [LAMP3.breach[0] - 0.05, 0.62, LAMP3.breach[2] - 0.2], c: [1, 0.53, 0.2], r: 4.6, pri: 9, air: 0.5 }),
    w0: LT({ p: [5.9, 0.55, 35.4], c: [1, 0.54, 0.22], r: 7.5, pri: 6, air: 0.5 }),
    w1: LT({ p: [12.6, 0.55, 34.3], c: [1, 0.54, 0.22], r: 7.5, pri: 6, air: 0.5 }),
    w2: LT({ p: [11.6, 0.55, 28.4], c: [1, 0.54, 0.22], r: 7.5, pri: 6, air: 0.5 }),
    /* 楼顶水箱那个洞漏下来的一柱天光:只罩在吊口底下 */
    topR: LT({ p: [9, 13.25, 32], c: [0.5, 0.66, 1], r: 3.4, pri: 7, air: 0, sk: 0 }),
    top: LT({ p: [9, 13.9, 32], c: [0.46, 0.64, 1], r: 18, dir: [0, -1, 0], cos: 0.965, pri: 8, air: 1.1, sk: 0 }),
    wat: LT({ p: [9, 1.2, 32], c: [0.95, 0.86, 0.74], r: 7, pri: 6, air: 0.6, sk: 0 }),
    hatR: LT({ p: [-0.9, 0.55, 10], c: [1, 0.14, 0.05], r: 5, dir: [1, 0.05, 0], cos: 0.35, pri: 6, air: 0.6, sk: 0 }),
    gate: LT({ p: [15.75, 1.9, 57.9], c: [1, 0.27, 0.11], r: 4.2, pri: 8, air: 0, sk: 0, dk: 3 }),
    gate2: LT({ p: [18.5, 1.75, 56.9], c: [1, 0.56, 0.26], r: 3.6, pri: 8, air: 0, sk: 0, dk: 4 }),
    gcrew: LT({ p: [GUN3[0] + 0.45, 1.05, GUN3[2]], c: [1, 0.6, 0.3], r: 4.2, dir: [-1, -0.22, 0], cos: -0.05, pri: 8, air: 0, dk: 2.2 }),
    gfire: LT({ p: [GUN3[0] - 3.7, 1.7, GUN3[2] + 0.1], c: FIR, r: 15, pri: 6, air: 0.35 }),
    gflash: LT({ p: [GUN3[0] + 2.1, 1.2, GUN3[2]], c: [1, 0.62, 0.3], r: 34, pri: 9, air: 1.2 }),
    nw: LT({ p: [NW3[0], FH8 + 1.9, NW3[2] - 0.4], c: [0.72, 0.8, 0.95], r: 7, dir: [0, -0.12, 1], cos: 0.05, pri: 9, air: 0.3, sk: 0 }),
    sunS: LT({ p: [8.4, 2.5, 56], c: [1, 0.74, 0.46], r: 12, dir: [0, -0.3, -1], cos: 0.2, pri: 5, air: 0.3, sk: 0 })
  };
  const uF = uniform(1), uO = uniform(1), uG = uniform(1), uWn = uniform(0), time3 = uniform(0);
  let cfg = null, lift = 0, kMix = 1, holeW = 0, holeT = 0, holeK = 0;
  let oil = 1, lampV = 1, lampOn = true, fk = 1;
  const lampPos = new V7(LAMP2[0], DY2 + 0.235, LAMP2[2]);
  const uLP = uniform(new V7(...LAMP2)), uS = uniform(0), uCy = uniform(0);
  let carryT = 0, carryK = 0;
  const CP = new V7(22, FH8 + 1.32, 51.3), CD = new V7(0, 0, 1), SH2 = { LAMP: uLP, uG: uS, uWn }, MT = Object.fromEntries(Object.entries(KINDS).map(([k, o]) => [k, shineMat(k + "3", o, SH2)]));
  const JOBS = [
    () => {
      mesh2(geo4(officeMesh()), prop, gOff, "office");
      H2.dr = mesh2(geo4(doorMesh(false)), prop, gOff, "door");
      H2.win = mesh2(geo4(winMesh()), prop, gOff, "win", false);
    },
    () => {
      mesh2(geo4(deskMesh()), prop, gOff, "desk");
      mesh2(deskTop(), deskMat(), gOff, "desktop");
      mesh2(papersGeo(), paperMat(), gOff, "papers", false);
      mesh2(geo4(chairMesh()), prop, gOff, "chair");
      mesh2(geo4(smallMesh()), prop, gOff, "small");
      const c = cupParts(), g = H2.cup = grp(gOff, 23.34, DY2, 52.12, 0.4);
      mesh2(c.por, shineMat("por3", { c: [1, 1, 1], map: cupTex(), f: [0.045, 0.045, 0.045], r: 0.22, sh: 240, wob: 0.012, fz: 0.7 }, SH2), g, "cup");
      {
        const m = new MeshStandardNodeMaterial({ color: 2757641, roughness: 0.5 });
        m.name = "tea3";
        mesh2(c.tea, m, g, "tea", false);
        const b = new MeshStandardNodeMaterial({ color: 1848680, roughness: 0.35 });
        b.name = "blue3";
        mesh2(c.blue, b, g, "cupblue", false);
      }
    },
    () => {
      mesh2(geo4(shelfMesh()), prop, gOff, "shelf", false);
      mesh2(geo4(berthMesh()), prop, gOff, "berth");
    },
    () => {
      H2.sW = mesh2(geo4(wallSacks("W")), prop, gOff, "sackW", false);
      H2.sB = mesh2(geo4(wallSacks("B")), prop, gOff, "sackB", false);
    },
    () => {
      H2.sN = mesh2(geo4(wallSacks("N")), prop, gOff, "sackN", false);
      H2.plug = [0, 1, 2].map((i) => {
        const o = mesh2(geo4(plugMesh(i)), dyn, gOff, "plug" + i);
        return o;
      });
      sacks.pose();
    },
    () => {
      const g = H2.lamp = grp(gOff, ...LAMP2);
      mesh2(lampParts(), MT.lbrass, g, "lampbase", false);
      const sg = shadeG(), so = new MeshBasicNodeMaterial({ side: DoubleSide });
      so.name = "shade";
      so.colorNode = Fn(() => {
        const y = positionLocal.y.sub(0.332).div(0.104).clamp(0, 1), nv = abs(dot(normalView, positionViewDirection)).clamp(0, 1), up = normalView.y, n = texture(MACRO, uv$1().mul(vec2(1.4, 0.5))).g.mul(0.24).add(0.86);
        const glow = smoothstep(1.05, 0, y).mul(0.62).add(smoothstep(0.42, 0.05, abs(y.sub(0.3))).mul(0.5)).add(0.1);
        const g1 = mix(vec3(4e-3, 0.15, 0.04), vec3(0.05, 0.5, 0.09), glow.mul(nv.mul(0.6).add(0.4))).mul(glow).mul(n);
        const rim = vec3(0.1, 0.42, 0.2).mul(nv.oneMinus().pow(3)).mul(0.35), edge2 = vec3(0.42, 0.8, 0.26).mul(smoothstep(0.06, 0, y)).mul(0.3);
        return vec4(g1.mul(mix(vec3(1), vec3(1.15, 0.8, 0.45), uO.oneMinus())).add(edge2).mul(uG).mul(0.72).add(rim.mul(uG.mul(0.7).add(0.03))).add(vec3(22e-4, 52e-4, 34e-4)).add(vec3(0.03, 0.06, 0.075).mul(nv.oneMinus().pow(2.2).mul(0.9).add(smoothstep(0.2, 0.9, up).mul(0.3))).mul(n).mul(uWn)), 1);
      })();
      H2.shade = mesh2(sg, so, g, "shade", false);
      H2.shade.receiveShadow = false;
      const si = new MeshBasicNodeMaterial({ side: BackSide });
      si.name = "shade_in";
      si.colorNode = vec4(vec3(1, 0.86, 0.56).mul(smoothstep(0.45, 0.33, positionLocal.y)).mul(uG).mul(0.62).add(2e-3), 1);
      const s2 = mesh2(sg.clone().scale(0.985, 1, 0.985).translate(0, -12e-4, 0), si, g, "shade_in", false);
      s2.receiveShadow = false;
      const cm = glowMat("chimney");
      cm.colorNode = Fn(() => {
        const nv = abs(dot(normalView, positionViewDirection)), y = positionLocal.y;
        return vec4(vec3(1, 0.62, 0.3).mul(nv.oneMinus().pow(2.2)).mul(smoothstep(0.55, 0.2, y).mul(0.34).add(0.02)).mul(uF).add(vec3(0.01, 0.013, 0.016).mul(nv.oneMinus().pow(3))), 1);
      })();
      const c = mesh2(chimG(), cm, g, "chimney", false);
      c.renderOrder = 6;
      c.receiveShadow = false;
      const [fm, hm] = flameMats(uF, uO);
      H2.flame = mesh2(new PlaneGeometry(0.026, 0.062), fm, g, "flame", false);
      H2.flame.position.y = 0.212;
      H2.halo = mesh2(new PlaneGeometry(0.62, 0.62), hm, g, "halo", false);
      H2.halo.position.y = 0.222;
      H2.flame.renderOrder = H2.halo.renderOrder = 5;
    },
    () => {
      const g = H2.ph = grp(gOff, ...PHD, PHR);
      const pp = phoneParts(), cp = crankParts(), hp3 = handsetParts();
      mesh2(pp.black, MT.black, g, "phone");
      mesh2(pp.nick, MT.nick, g, "phonenick");
      mesh2(pp.brass, MT.brass, g, "phonebrass", false);
      H2.crank = grp(g, -0.122, 0.07, 0);
      mesh2(cp.nick, MT.nick, H2.crank, "crank");
      mesh2(cp.wood, MT.wood, H2.crank, "crankwood", false);
      mesh2(bellsGeo(), MT.brass, g, "bells");
      H2.ham = mesh2(hammerGeo(), MT.nick, g, "hammer", false);
      H2.ham.position.set(0, 0.052, -0.106);
      H2.hs = grp(g, 0, 0.19, 0);
      mesh2(hp3.black, MT.black, H2.hs, "handset");
      mesh2(hp3.nick, MT.nick, H2.hs, "handsetbar", false);
      H2.cordM = new MeshStandardNodeMaterial({ color: 789517, roughness: 0.55 });
      H2.cordM.name = "cord3";
      H2.cord = dynTube(26, 5, 36e-4, H2.cordM, root, "cord");
      H2.pl = pulseLine();
      H2.short = mesh2(wireTube([[-0.108, 0.152, 0], [-0.142, 0.13, 0.03], [-0.16, 0.062, 0.078], [-0.142, 9e-3, 0.122], [-0.1, 0.01, 0.136], [-0.055, 0.02, 0.108]], 34e-4, 8), H2.cordM, g, "cordshort", false);
      H2.hall = grp(gOff);
      mesh2(wireTube([[22.3, FH8 + 0.775, 53.16], [21.9, FH8 + 0.775, 52.95], [21.72, FH8 + 0.7, 52.86], [21.66, FH8 + 0.05, 52.78], [20.6, FH8 + 0.02, 52.55], [18.9, FH8 + 0.02, 52.7], [17.2, FH8 + 0.02, 52.6], [15.8, FH8 + 0.02, 50.2], [14.6, FH8 + 0.02, 47.6], [13.3, FH8 + 0.02, 44.9], [12.35, FH8 + 0.05, 43.4], [12.2, FH8 + 0.42, 43.32], [12.12, FH8 + 0.51, 43.12]], 52e-4), H2.cordM, H2.hall, "hallwire", false);
      mesh2(geo4(boxMesh(12, 43)), prop, H2.hall, "hallbox");
      phone.apply();
    },
    () => {
      const g = H2.clk = grp(gOff, ...CLK, PI11);
      mesh2(geo4(clockMesh()), prop, g, "clock");
      const fm = new MeshStandardNodeMaterial({ map: dialTex(), roughness: 0.82 });
      fm.name = "dial3";
      fm.emissiveNode = Fn(() => texture(fm.map, uv$1()).rgb.mul(vec3(1, 0.7, 0.4)).mul(uG.add(uCy.mul(0.55))).mul(0.055))();
      const f = mesh2(new CircleGeometry(0.169, 48), fm, g, "dial", false);
      f.position.z = 0.012;
      const hm = new MeshStandardNodeMaterial({ color: 723465, roughness: 0.6 });
      hm.name = "hand3";
      const hand = (w, l, b, z, tip = 1) => {
        const s = new Shape();
        s.moveTo(-w, -b);
        s.lineTo(w, -b);
        s.lineTo(w * tip, l);
        s.lineTo(-w * tip, l);
        s.closePath();
        const o = mesh2(new ExtrudeGeometry(s, { depth: 16e-4, bevelEnabled: false }), hm, g, "hand");
        o.position.z = z;
        return o;
      };
      H2.hh = hand(62e-4, 0.088, 0.02, 0.0165, 0.45);
      H2.hm = hand(44e-4, 0.132, 0.024, 0.0195, 0.4);
      H2.hs2 = hand(14e-4, 0.138, 0.036, 0.0225, 0.7);
      const cap2 = mesh2(new CylinderGeometry(75e-4, 75e-4, 0.01, 16).rotateX(PI11 / 2), new MeshStandardNodeMaterial({ color: 9071156, metalness: 0.7, roughness: 0.4 }), g, "hub", false);
      cap2.position.z = 0.024;
      H2.lid = grp(g, -0.176, 0, 0.032);
      const gm = glowMat("clkglass");
      gm.colorNode = Fn(() => {
        const p = uv$1().sub(0.5), s = smoothstep(0.05, 0, abs(p.x.mul(0.8).add(p.y).sub(0.16))).mul(0.5).add(smoothstep(0.02, 0, abs(p.x.mul(0.8).add(p.y).sub(0.07))).mul(0.3));
        return vec4(vec3(0.9, 0.8, 0.6).mul(s).mul(smoothstep(0.5, 0.46, p.length())).mul(0.01).mul(uG), 1);
      })();
      const gl = mesh2(new CircleGeometry(0.172, 40), gm, H2.lid, "glass", false);
      gl.position.x = 0.176;
      const rg = mesh2(new TorusGeometry(0.173, 55e-4, 8, 48), new MeshStandardNodeMaterial({ color: 10122294, metalness: 0.8, roughness: 0.36 }), H2.lid, "lidring", false);
      rg.position.x = 0.176;
      H2.key = grp(g, 0.045, -0.052, 0.03);
      {
        const km = new MeshStandardNodeMaterial({ color: 9276032, metalness: 0.85, roughness: 0.38 });
        mesh2(new CylinderGeometry(42e-4, 42e-4, 0.05, 12).rotateX(PI11 / 2).translate(0, 0, 0.018), km, H2.key, "key", false);
        for (const s of [-1, 1]) mesh2(new TorusGeometry(0.0105, 26e-4, 8, 20).translate(s * 0.0115, 0, 0.046), km, H2.key, "keyw", false);
      }
      H2.key.visible = false;
      H2.pend = grp(g, 0, -0.19, -4e-3);
      mesh2(new CylinderGeometry(18e-4, 18e-4, 0.13, 8).translate(0, -0.065, 0.024), new MeshStandardNodeMaterial({ color: 9071156, metalness: 0.7, roughness: 0.4 }), H2.pend, "rod", false);
      mesh2(new CylinderGeometry(0.026, 0.026, 6e-3, 28).rotateX(PI11 / 2).translate(0, -0.135, 0.026), H2.pend.children[0].material, H2.pend, "bob", false);
      clock.pose();
    },
    () => {
      const cal = grp(gOff, 24.62, FH8 + 1.72, 53.532, PI11);
      const cm = new MeshStandardNodeMaterial({ map: calTex(), roughness: 0.92 });
      cm.name = "cal3";
      cm.emissiveNode = Fn(() => texture(cm.map, uv$1()).rgb.mul(vec3(1, 0.66, 0.36)).mul(uCy).mul(0.022))();
      mesh2(new PlaneGeometry(0.21, 0.3), cm, cal, "cal", false).position.z = 0.012;
      const back = new MeshStandardNodeMaterial({ color: 3806994, roughness: 0.8 });
      mesh2(new BoxGeometry(0.24, 0.4, 8e-3), back, cal, "calback", false).position.set(0, 0.02, 4e-3);
      const gm = glowMat("pane3");
      const pn3 = paneNode(uLP, uS, uS);
      gm.colorNode = Fn(() => {
        const p = uv$1(), f = float(1).sub(abs(dot(normalView, positionViewDirection))).pow(3), d = texture(MACRO, p.mul(vec2(1.6, 1.1))).g;
        return vec4(pn3.add(vec3(0.05, 0.1, 0.06).mul(d).mul(0.05).mul(uG)).add(vec3(0.02, 0.03, 0.045).mul(f).mul(0.15)), 1);
      })();
      H2.pane = mesh2(new PlaneGeometry(2.3, 1.7), gm, gOff, "pane", false);
      H2.pane.position.set(22, FH8 + 1.8, 53.8);
      H2.pane.rotation.y = PI11;
      H2.pane.renderOrder = 7;
      const sm32 = new MeshPhysicalNodeMaterial({ color: 13623514, roughness: 0.06, metalness: 0, transparent: true, opacity: 0.34, side: DoubleSide, depthWrite: false });
      sm32.name = "shard3";
      H2.shard = mesh2(shardMesh(), sm32, gOff, "shards", false);
      H2.shard.visible = false;
      const kt = keepTop(tLetter, prop), kids = [...kt.children], dk = (o, x, z, ry) => {
        const g = grp(gOff, x, DY2, z, ry);
        g.add(o);
        return g;
      };
      const gi = kids.findIndex((o) => o.isGroup);
      H2.letter = grp(gOff, 22.72, DY2 + 1e-3, 52.12, 0.35);
      kids[0].position.set(0, 2e-3, 0);
      H2.letter.add(kids[0]);
      if (gi >= 0) {
        const q = kids[gi];
        q.position.x = q.position.z = 0;
        H2.glasses = dk(q, 22.5, 52.22, 2.9);
      } else H2.glasses = grp(gOff);
      for (const [i, o] of kids.entries()) if (i && i !== gi) o.visible = false;
      H2.tape = tapeGroup(gOff, 22.66, DY2, 52.02);
      H2.wireend = grp(gOff, 22.7, DY2 + 4e-3, 52, 0.5);
      {
        const cu = new MeshStandardNodeMaterial({ color: 11561524, metalness: 0.85, roughness: 0.38 });
        cu.name = "cu3";
        mesh2(wireTube([[-0.075, 0, 0.012], [-0.035, 2e-3, -4e-3], [-0.012, 3e-3, 0]], 3e-3), H2.cordM || new MeshStandardNodeMaterial({ color: 789517, roughness: 0.55 }), H2.wireend, "we0");
        const Q2 = (s) => Array.from({ length: 22 }, (_, i) => {
          const t = i / 21, a = t * TAU5 * 4.5 + s;
          return [-0.012 + t * 0.034, 34e-4 + Math.sin(a) * 14e-4 * (1 - t * 0.3), Math.cos(a) * 14e-4];
        });
        mesh2(wireTube(Q2(0), 9e-4), cu, H2.wireend, "we1");
        mesh2(wireTube(Q2(PI11), 9e-4), cu, H2.wireend, "we2");
      }
      H2.oM = orangeMat();
      H2.orange = mesh2(orangeG(), H2.oM, gOff, "orange");
      H2.orange.position.set(22.3, DY2 + 0.034, 51.98);
      H2.bfl = makeFlames([{ p: [15.7, FH8, 52.35], h: 1.25, w: 1, b: 0.05 }, { p: [16.3, FH8, 53.1], h: 0.95, w: 0.7, b: 0.05 }, { p: [15.3, FH8, 51.2], h: 1.05, w: 0.8, b: 0.05 }, { p: [16.6, FH8, 50.6], h: 0.7, w: 0.55, b: 0.05 }], { per: 5 });
      gOff.add(H2.bfl);
      H2.bfl.visible = false;
      {
        const g = H2.half3 = grp(gOff, 19.7, FH8 + 4e-3, 52.42, 0.6), hs = new SphereGeometry(0.036, 20, 9, 0, TAU5, PI11 / 2, PI11 / 2), cm3 = new MeshStandardNodeMaterial({ roughness: 0.42 });
        cm3.name = "half3";
        cm3.colorNode = Fn(() => {
          const p = uv$1().sub(0.5).mul(2).toVar(), d = p.length().toVar(), a2 = atan(p.y, p.x).mul(10 / TAU5), s = abs(fract(a2).sub(0.5)).mul(2), w = smoothstep(0.8, 0.96, s).max(smoothstep(0.86, 0.92, d)).max(smoothstep(0.16, 0.1, d));
          return vec4(mix(vec3(0.5, 0.15, 0.012).mul(d.mul(0.5).add(0.6)), vec3(0.52, 0.4, 0.22), w), 1);
        })();
        const a = mesh2(hs, H2.oM, g, "half3a"), b = mesh2(new CircleGeometry(0.0352, 28).rotateX(-PI11 / 2), cm3, g, "half3b", false);
        a.position.y = b.position.y = 0.034;
        g.children.forEach((o) => o.rotation.set(o === b ? 0.42 : 0.42, 0, 0));
        const pk = new MeshStandardNodeMaterial({ color: 10125132, roughness: 0.8, side: DoubleSide });
        pk.name = "peel3";
        for (const [x, z, ry, rx] of [[0.1, 0.03, 0.4, 0.3], [-0.07, 0.075, 2.1, -0.25], [0.045, -0.085, 4, 0.2]]) {
          const q = mesh2(new SphereGeometry(0.036, 10, 6, 0, 1.7, 0.5, 1.4), pk, g, "peel3"), o = mesh2(new SphereGeometry(0.0368, 10, 6, 0, 1.7, 0.5, 1.4), H2.oM, g, "peel3o");
          for (const e of [q, o]) {
            e.position.set(x, -0.012, z);
            e.rotation.set(rx, ry, 0.2);
          }
        }
        g.visible = false;
      }
      H2.hammer = grp(gOff, 23.04, DY2, 52.06, 0.45);
      mesh2(geo4(tinkerMesh()), prop, H2.hammer, "tinker");
      H2.sandal = grp(gOff, 22.36, DY2, 52.04, -0.3);
      mesh2(geo4(sandalMesh()), prop, H2.sandal, "sandal");
      desk.set({});
    },
    () => {
      H2.sill = capLamp(gOff, SILL, 0, "cn7");
      H2.wickL = cotton(gOff, 14.4, FH8, 49, 0.34);
      H2.hw = [[11.24, 43.52, 0.62], [16.9, 34.6, 0.3], [5.4, 46, 0.3]].map(([x, z, h]) => cotton(gOff, x, FH8, z, h));
    },
    () => {
      for (const [a, b] of [[0, 32], [32, 46], [46, 58], [58, 99]]) mesh2(geo4(bags3(a, b)), prop, gQuay, "bags" + a);
      mesh2(geo4(pegsMesh()), prop, gQuay, "pegs", false);
    },
    () => {
      for (const q of STEP3) {
        const o = mesh2(geo4(steps3(q)), prop, gQuay, "steps");
        o.layers.enable(2);
      }
    },
    () => {
      mesh2(geo4(brit3()), prop, gQuay, "brit");
      H2.horse = lampGlow(gQuay, 70.02, 2.965, 67.7, 0.03, 0.06, 1.3);
      const sm22 = glowMat("slit3");
      sm22.colorNode = Fn(() => {
        const p = uv$1(), y = p.y.mul(8.7), i = floor(y), f = fract(y), h = (k) => fract(sin(i.mul(12.99).add(k)).mul(43758.5)), h1 = h(4.1), h2 = h(1.7), h3 = h(9.2), t = f.sub(0.5).div(h3.mul(0.16).add(0.28)), n = texture(MACRO, vec2(p.x.mul(0.9).add(0.3), p.y.mul(3.1))).g.sub(0.5), hw = t.mul(t).oneMinus().max(0).mul(h2.mul(0.055).add(0.04)), x = abs(p.x.sub(0.5).add(h1.sub(0.5).mul(0.52)).add(t.mul(h2.sub(0.5)).mul(0.17)).add(n.mul(0.1))), w = smoothstep(hw, hw.mul(0.3), x).mul(smoothstep(0, 4e-3, hw)), hl = exp(x.div(0.13).pow(2).negate()).mul(smoothstep(1.5, 0.2, abs(t))).mul(0.07), op = smoothstep(0.355, 0.36, h3);
        return vec4(mix(vec3(1, 0.32, 0.06), vec3(1, 0.55, 0.19), w).mul(w.mul(t.mul(t).mul(-0.5).add(1)).add(hl)).mul(op).mul(smoothstep(0, 0.06, p.y)).mul(smoothstep(1, 0.94, p.y)).mul(h1.mul(0.45).add(0.3)).mul(0.34).mul(uB), 1);
      })();
      H2.slit = mesh2(new PlaneGeometry(0.17, 1.55), sm22, gQuay, "slit", false);
      H2.slit.rotation.y = PI11;
      H2.slit.position.set(62.2, 0.93, 65.385);
      H2.slit.renderOrder = 5;
      wire2.make();
    },
    () => {
      mesh2(geo4(shopMesh()), prop, gQuay, "shop");
      H2.candle = grp(gQuay, ...CANDLE3);
      {
        const [pg, pm] = shopPaper();
        mesh2(pg, pm, gQuay, "shop_paper");
      }
      mesh2(geo4(candleMesh()), prop, H2.candle, "candle");
      H2.candleF = lampGlow(H2.candle, 0, 0.105, 0, 0.014, 0.036, 0.6);
      {
        const im = new InstancedMesh(orangeG(), H2.oM || (H2.oM = orangeMat()), 46), r = rnd4(46), m = new Matrix4(), q = new Quaternion(), e = new Euler(), p = new V7();
        for (let i = 0; i < 46; i++) {
          e.set(r() * 6, r() * 6, r() * 6);
          if (i < 34) {
            const a = r() * TAU5, d = 0.15 + 1.15 * Math.pow(r(), 0.7);
            p.set(30.35 + Math.cos(a) * d * 1, 0.035, 55.45 + Math.sin(a) * d * 0.95);
            if (p.x > 31.6 || p.x < 28.2 || p.z < 54.2) p.set(29.2 + r() * 0.9, 0.035, 56.1 + r() * 1.2);
            if (p.z > 56 && p.x > 30.3) p.set(29 + r() * 1, 0.035, 54.6 + r());
          } else {
            const k = i - 34, up = k > 8;
            p.set(30.8 + (up ? (k - 9) * 0.085 + 0.05 : k % 3 * 0.078) + r() * 0.022, 0.985 + 0.034 + (up ? 0.056 : 0), 56.15 + (up ? 0.055 : (k / 3 | 0) * 0.076) + r() * 0.022);
          }
          const s = 0.9 + r() * 0.25;
          im.setMatrixAt(i, m.compose(p, q.setFromEuler(e), cv.set(s, s * 0.94, s)));
        }
        im.castShadow = im.receiveShadow = true;
        im.name = "c3_oranges";
        im.computeBoundingSphere();
        gQuay.add(im);
        H2.oranges = im;
      }
    },
    () => {
      H2.cap = {};
      for (const k in LAMP3) {
        mesh2(geo4(lampBox(k)), prop, gLow, "box_" + k);
        const [x, h, z] = LAMP3[k];
        H2.cap[k] = capLamp(gLow, [x, h, z], k === "hatch" ? -PI11 / 2 : -PI11 / 2, "cn7");
      }
      H2.lw = [[5.9, 35.4], [12.6, 34.3], [11.6, 28.4]].map(([x, z]) => cotton(gLow, x, 0, z, 0.4));
      caps.apply();
      {
        const rm = glowMat("hatchred");
        rm.colorNode = Fn(() => {
          const p = uv$1(), n = texture(MACRO, p.mul(vec2(0.5, 0.35)).add(vec2(time3.mul(0.01), 0))).g;
          return vec4(vec3(1, 0.115, 0.032).mul(n.mul(0.8).add(0.35)).mul(smoothstep(1.1, 0, p.y)).mul(smoothstep(0, 0.2, p.x)).mul(smoothstep(1, 0.8, p.x)).mul(0.014), 1);
        })();
        H2.hred = mesh2(new PlaneGeometry(4.4, 2.6), rm, gLow, "hatchred", false);
        H2.hred.rotation.y = PI11 / 2;
        H2.hred.position.set(-1.6, 1.1, 10);
      }
    },
    () => {
      gun2.make();
    },
    () => {
      water.make();
    },
    () => {
      marks.make();
    },
    () => {
      queue.attach();
      B3.build();
    },
    () => {
      Q3.build();
    },
    () => {
      dawn.make();
    }
  ];
  let ji = 0;
  const ensure = () => {
    if (built) return;
    const t = performance.now();
    while (ji < JOBS.length) JOBS[ji++]();
    built = true;
    console.log("[\u573A\u666F] \u7B2C\u4E09\u591C\u7684\u4E1C\u897F\u9020\u597D", (performance.now() - t | 0) + " \u6BEB\u79D2");
  };
  const build = async (on2) => {
    const T2 = [];
    while (ji < JOBS.length) {
      const t = performance.now();
      JOBS[ji++]();
      T2.push(performance.now() - t | 0);
      on2?.(ji / JOBS.length);
      await new Promise((r) => setTimeout(r, 0));
    }
    if (!built) {
      built = true;
      console.log("[\u573A\u666F] \u7B2C\u4E09\u591C\u5206\u5E27\u6446\u597D,\u5404\u6837\u6BEB\u79D2", T2.join(" "));
    }
  };
  const cull = (() => {
    let A = null, B = null, C2 = [], st = "";
    const bx = new Box3(), box2 = (o) => {
      if (o.isInstancedMesh) {
        o.computeBoundingBox();
        return bx.copy(o.boundingBox).applyMatrix4(o.matrixWorld);
      }
      if (!o.geometry.boundingBox) o.geometry.computeBoundingBox();
      return bx.copy(o.geometry.boundingBox).applyMatrix4(o.matrixWorld);
    }, hide = (q, v) => {
      if (q.h === v) return;
      q.h = v;
      if (v) {
        q.lm = q.o.layers.mask;
        q.o.layers.mask = 0;
      } else if (q.o.layers.mask === 0) q.o.layers.mask = q.lm;
    };
    const list = () => {
      clear();
      st = name;
      A = [];
      B = [];
      C2 = [];
      const ck = new Set(E.CHK || []);
      scene.updateMatrixWorld();
      scene.traverse((o) => {
        if (/^queue_men/.test(o.name)) C2.push({ o, h: false });
        if (!o.isMesh || o.isSkinnedMesh || ck.has(o) || !o.layers.mask || o.frustumCulled === false && !o.isInstancedMesh || /^(影|crowd|bank|queue|sky)/.test(o.name) || /^crowd/.test(o.parent?.name || "")) return;
        for (let p = o; p; p = p.parent) if (p.isBone || p.userData?.char) return;
        if (o.isInstancedMesh && !o.count) return;
        let b;
        try {
          b = box2(o);
        } catch {
          return;
        }
        if (!(b.max.x >= b.min.x)) return;
        const q = { o, z0: b.min.z, z1: b.max.z, x0: b.min.x, x1: b.max.x, h: false };
        if (b.min.x > 20.16 && b.max.x < 26.3 && b.min.z > 47.9 && b.max.z < 53.79 && b.min.y > FH8 - 0.2) B.push(q);
        else if (b.max.x < 17.45 && b.min.x > -2 && b.min.z > -1 && b.max.z < 54.2 && b.max.y < 2 * FH8 + 0.3) A.push(q);
      });
    }, clear = () => {
      for (const L0 of [A, B, C2]) for (const q of L0 || []) hide(q, false);
      A = B = null;
      C2 = [];
    };
    return { clear, get n() {
      return [A?.length, B?.length, A?.filter((q) => q.h).length, B?.filter((q) => q.h).length];
    }, step(c) {
      if (name !== "acct" || c.y < FH8 || c.y > 2 * FH8) {
        if (A) clear();
        return;
      }
      if (!A || st !== name) list();
      const ruin = marks.set.has("berth");
      if (H2.sN) H2.sN.visible = !(c.x > 18 && c.z > 48.1);
      for (const q of C2) hide(q, c.x < 17.45);
      {
        const v = c.x < 17.45 && !ruin && !sacks.out.some((q) => q > 0);
        for (const q of B) hide(q, v);
      }
      if (c.x > 20.31 && c.z > 48.1 && !ruin) {
        const pr = (z, x) => c.z + (z - c.z) * (c.x - 17.4) / Math.max(0.02, c.x - x), lo = Math.max(52.05, Math.min(pr(51.7, 20.31), pr(51.7, 20.12))), hi = Math.min(53.6, Math.max(pr(53.05, 20.31), pr(53.05, 20.12))), none = lo >= hi || !sacks.out.some((q) => q > 0);
        for (const q of A) {
          if (none) {
            hide(q, true);
            continue;
          }
          const at2 = (x, z) => c.z + (z - c.z) * (c.x - 17.4) / (c.x - x), a = [at2(q.x0, q.z0), at2(q.x0, q.z1), at2(q.x1, q.z0), at2(q.x1, q.z1)];
          hide(q, Math.max(...a) < lo - 0.05 || Math.min(...a) > hi + 0.05);
        }
      } else for (const q of A) hide(q, false);
    } };
  })();
  function boxMesh(x, z) {
    const M = new Mesh3();
    crate3(M, x, FH8, z, 0.6, 0.472, 0.5, 0.1, 0.4);
    return M;
  }
  const uPH = uniform(0), uPA = uniform(0);
  function pulseLine() {
    const K2 = PULSE.map((p) => new V7(...p)), C2 = new CatmullRomCurve3(K2, false, "centripetal", 0.5), n = 220, m = 6, P2 = [], N = [], U = [], I = [], e = new V7(22.6, FH8 + 1.18, 51.15), c = new V7(), t = new V7(), a = new V7(), b = new V7();
    for (let i = 0; i <= n; i++) {
      const s = 1 - (1 - i / n) ** 2.4;
      C2.getPoint(s, c);
      C2.getTangent(s, t);
      a.set(0, 1, 0).cross(t).normalize();
      b.crossVectors(t, a);
      const r = Math.max(36e-4, c.distanceTo(e) * 16e-4);
      for (let j = 0; j < m; j++) {
        const q = j / m * TAU5, x = Math.cos(q), y = Math.sin(q);
        for (let w = 0; w < 3; w++) {
          const nn = a.getComponent(w) * x + b.getComponent(w) * y;
          N.push(nn);
          P2.push(c.getComponent(w) + nn * r);
        }
        U.push(j / m, i / n);
      }
      if (i < n) for (let j = 0; j < m; j++) {
        const A = i * m + j, B = i * m + (j + 1) % m;
        I.push(A, B, A + m, B, B + m, A + m);
      }
    }
    const g = new BufferGeometry();
    g.setAttribute("position", new Float32BufferAttribute(P2, 3));
    g.setAttribute("normal", new Float32BufferAttribute(N, 3));
    g.setAttribute("uv", new Float32BufferAttribute(U, 2));
    g.setIndex(I);
    const M = new MeshBasicNodeMaterial({ transparent: true, depthWrite: false, blending: AdditiveBlending });
    M.name = "pulse3";
    M.colorNode = Fn(() => {
      const s = uv$1().y, d = uPH.sub(s), on2 = smoothstep(-0.012, 4e-3, d), hd = exp(d.max(0).mul(-26)), tl = exp(d.max(0).mul(-1.6)).mul(0.34), top = smoothstep(-0.35, 0.7, normalView.y).mul(0.8).add(0.2);
      return vec4(mix(vec3(1, 0.46, 0.13), vec3(1, 0.78, 0.42), hd).mul(hd.add(tl)).mul(on2).mul(top).mul(uPA).mul(3.2), 1);
    })();
    const o = mesh2(g, M, gOff, "pulse", false);
    o.frustumCulled = false;
    o.visible = false;
    o.renderOrder = 4;
    return o;
  }
  function dynTube(n, m, rad, mat2, p, nm) {
    const g = new BufferGeometry(), P2 = new Float32Array((n + 1) * m * 3), N = new Float32Array((n + 1) * m * 3), I = [];
    for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) {
      const a2 = i * m + j, b2 = i * m + (j + 1) % m;
      I.push(a2, b2, a2 + m, b2, b2 + m, a2 + m);
    }
    g.setAttribute("position", new BufferAttribute(P2, 3).setUsage(DynamicDrawUsage));
    g.setAttribute("normal", new BufferAttribute(N, 3).setUsage(DynamicDrawUsage));
    g.setAttribute("uv", new BufferAttribute(new Float32Array((n + 1) * m * 2), 2));
    g.setIndex(I);
    const o = mesh2(g, mat2, p, nm);
    o.frustumCulled = false;
    o.visible = false;
    const t = new V7(), a = new V7(), b = new V7(), c0 = new V7(), c1 = new V7(), c = new V7();
    return { o, set(f) {
      for (let i = 0; i <= n; i++) {
        f(i / n, c);
        f(Math.max(0, i / n - 0.02), c0);
        f(Math.min(1, i / n + 0.02), c1);
        t.subVectors(c1, c0).normalize();
        a.set(0, 1, 0);
        if (Math.abs(t.y) > 0.95) a.set(1, 0, 0);
        a.cross(t).normalize();
        b.crossVectors(t, a);
        for (let j = 0; j < m; j++) {
          const q = j / m * TAU5, x = Math.cos(q), y = Math.sin(q), k = (i * m + j) * 3;
          for (let w = 0; w < 3; w++) {
            const nn = a.getComponent(w) * x + b.getComponent(w) * y;
            N[k + w] = nn;
            P2[k + w] = c.getComponent(w) + nn * rad;
          }
        }
      }
      g.attributes.position.needsUpdate = g.attributes.normal.needsUpdate = true;
    } };
  }
  function lampGlow(p, x, y, z, w, h, s) {
    const u = uniform(1), [fm, hm] = flameMats(u, float(0.7)), g = grp(p, x, y, z), f = mesh2(new PlaneGeometry(w, h), fm, g, "fl", false), a = mesh2(new PlaneGeometry(s, s), hm, g, "hl", false);
    f.renderOrder = a.renderOrder = 5;
    f.position.y = h * 0.12;
    return { g, u, face() {
      g.updateWorldMatrix(true, false);
      const e = g.matrixWorld.elements;
      f.rotation.y = a.rotation.y = Math.atan2(cam.position.x - e[12], cam.position.z - e[14]);
    }, set v(v) {
      g.visible = v > 0.01;
      u.value = v;
    } };
  }
  function cotton(p, x, y, z, h) {
    const g = grp(p, x, y, z);
    mesh2(geo4(smallCrate(h)), prop, g, "cbox");
    const c = mesh2(geo4(cottonLamp()), prop, g, "cotton");
    c.position.y = h;
    const l = lampGlow(g, 0.058, h + 0.062, -6e-3, 0.013, 0.034, 0.42);
    return Object.assign(l, { box: g });
  }
  function capLamp(p, at2, ry, kind) {
    const g = grp(p, ...at2, ry), l = mesh2(geo4(lampMesh()), dyn, g, "oil", false);
    l.rotation.y = 2.3;
    const lg = lampGlow(g, 0, 0.094, 0, 0.013, 0.03, 0.4), h = c2.helmet(kind);
    g.add(h);
    const M = new Mesh3();
    brick3(M, -0.132, 0.03);
    brick3(M, 0.131, -0.05);
    mesh2(geo4(M), prop, g, "bricks");
    const CY = 0.055 + 35e-4, q = new V7();
    return { g, lg, h, set(k) {
      const a = -28 * PI11 / 180 * k;
      h.rotation.set(a, 0, 0);
      q.set(0, 0, HB).applyEuler(h.rotation);
      h.position.set(q.x, CY + q.y, -HB + q.z);
    } };
  }
  function calTex() {
    const c = document.createElement("canvas");
    c.width = 256;
    c.height = 366;
    const x = c.getContext("2d"), r = rnd4(26);
    x.fillStyle = "#c9bd9f";
    x.fillRect(0, 0, 256, 366);
    for (let i = 0; i < 300; i++) {
      x.fillStyle = `rgba(80,60,30,${(0.02 + r() * 0.04).toFixed(3)})`;
      x.beginPath();
      x.arc(r() * 256, r() * 366, 3 + r() * 30, 0, 7);
      x.fill();
    }
    x.fillStyle = "#7e1c14";
    x.fillRect(0, 0, 256, 34);
    x.fillStyle = "#d8ccb0";
    x.font = '24px "Songti SC","Noto Serif SC",serif';
    x.textAlign = "center";
    x.textBaseline = "middle";
    x.fillText("\u5341 \u6708 \u5927", 128, 18);
    x.fillStyle = "#16110d";
    x.font = '700 210px "Times New Roman",Georgia,serif';
    x.fillText("26", 128, 176);
    x.font = '30px "Songti SC","Noto Serif SC",serif';
    x.fillText("\u661F \u671F \u4E8C", 128, 300);
    x.fillStyle = "rgba(30,20,12,.75)";
    for (let i = 0; i < 8; i++) x.fillRect(26 + i * 26, 330, 14 + r() * 6, 3);
    const t = new CanvasTexture(c);
    t.colorSpace = SRGBColorSpace;
    t.anisotropy = 8;
    return t;
  }
  function orangeG() {
    const g = new SphereGeometry(0.035, 20, 14);
    const p = g.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const y = p.getY(i) / 0.035;
      p.setY(i, p.getY(i) * (y > 0.86 ? 0.9 : 0.95));
    }
    g.computeVertexNormals();
    return g;
  }
  function orangeMat() {
    const m = new MeshStandardNodeMaterial({ roughness: 0.6 });
    m.name = "orange3";
    const n = texture(MACRO, uv$1().mul(vec2(5, 3)));
    m.colorNode = vec4(mix(vec3(0.46, 0.094, 6e-3), vec3(0.58, 0.15, 0.01), n.g).mul(n.r.mul(0.55).add(0.62)), 1);
    return m;
  }
  function tapeGroup(p, x, y, z) {
    const g = grp(p, x, y, z, 0.6), bk2 = new MeshStandardNodeMaterial({ color: 1184272, roughness: 0.62 });
    bk2.name = "tape3";
    const H0 = 0.024, tor = (ri, ro) => {
      const s = new Shape();
      s.absarc(0, 0, ro, 0, TAU5);
      const h = new Path();
      h.absarc(0, 0, ri, 0, TAU5, true);
      s.holes.push(h);
      return new ExtrudeGeometry(s, { depth: H0, bevelEnabled: false, curveSegments: 40 }).rotateX(-PI11 / 2);
    };
    mesh2(tor(0.0205, 0.0315), bk2, g, "tape");
    const c = document.createElement("canvas");
    c.width = 1024;
    c.height = 192;
    const q = c.getContext("2d"), r = rnd4(7);
    q.fillStyle = "#a88a5c";
    q.fillRect(0, 0, 1024, 192);
    for (let i = 0; i < 200; i++) {
      q.fillStyle = `rgba(70,48,22,${(0.03 + r() * 0.05).toFixed(3)})`;
      q.fillRect(r() * 1024, 0, 1 + r() * 3, 192);
    }
    q.strokeStyle = "#241509";
    q.lineCap = "round";
    for (let i = 0; i < 22; i++) {
      const X2 = 24 + i * 46, Y = 60;
      q.lineWidth = 5.5;
      const n = 2 + (r() * 3 | 0);
      for (let k = 0; k < n; k++) {
        q.beginPath();
        const a = X2 + r() * 30, b = Y + r() * 64;
        q.moveTo(a, b);
        q.quadraticCurveTo(X2 + r() * 34, Y + r() * 70, a + (r() - 0.4) * 30, b + (r() - 0.3) * 44);
        q.stroke();
      }
    }
    const t = new CanvasTexture(c);
    t.colorSpace = SRGBColorSpace;
    t.wrapS = RepeatWrapping;
    t.anisotropy = 8;
    const cm = new MeshStandardNodeMaterial({ map: t, roughness: 0.9, side: DoubleSide });
    cm.name = "core3";
    mesh2(new CylinderGeometry(0.0203, 0.0203, H0 + 4e-3, 40, 1, true).translate(0, (H0 + 4e-3) / 2, 0), cm, g, "core", false);
    const rm = new MeshStandardNodeMaterial({ color: 11045468, roughness: 0.9 });
    mesh2(new RingGeometry(0.0186, 0.0207, 40).rotateX(-PI11 / 2).translate(0, H0 + 4e-3, 0), rm, g, "corering", false);
    mesh2(wireTube([[0.0315, 0.012, 0], [0.036, 0.011, 0.01], [0.043, 4e-3, 0.014], [0.05, 15e-4, 0.01]], 1e-3, 4), bk2, g, "tapetail");
    return g;
  }
  const sacks = (() => {
    const P0 = (i) => [17.8, FH8 + 0.57 * (2 - i) + 0.287, 52.825], REST = [[16.3, FH8 + 0.285, 50.95, 0.35, 0], [16.42, FH8 + 0.285, 49.75, -0.25, 0], [15.95, FH8 + 0.285, 52.2, 0.12, 0]], out = [0, 0, 0];
    const at2 = (i, k) => {
      const o = H2.plug?.[i];
      if (!o) return;
      const a = P0(i), b = REST[i], s = sm9(0, 0.55, k), f = cl11((k - 0.45) / 0.55), y = lerp7(a[1], b[1], f * f);
      o.position.set(lerp7(a[0], b[0], lerp7(s * 0.62, 1, sm9(0.45, 1, k))), y, lerp7(a[2], b[2], sm9(0.35, 1, k)));
      o.rotation.set(0, b[3] * sm9(0.3, 1, k), -0.75 * Math.sin(cl11((k - 0.25) / 0.75) * PI11) * (i < 2 ? 1 : 0.35));
    };
    const chk = () => phy("e3plug", on && !out.every((v) => v));
    return { out, pose() {
      out.forEach((v, i) => at2(i, v));
    }, pull(i = 0) {
      i = cl11(i | 0, 0, 2);
      if (out[i]) return Promise.resolve();
      out[i] = 1;
      const T02 = 1.5;
      let th = false;
      return anim(T02, (k) => {
        at2(i, k);
        if (!th && k > 0.97) {
          th = true;
          const b = REST[i];
          for (let q = 0; q < 6; q++) fx.dust({ x: b[0] + R2(-0.4, 0.4), y: FH8 + 0.05, z: b[2] + R2(-0.4, 0.4) }, { s1: 0.8, op: 0.3 });
          bus.emit("c3", { t: "sack", i });
        }
      }).then(() => {
        at2(i, 1);
        chk();
      });
    }, open(v = true) {
      out.fill(v ? 1 : 0);
      this.pose();
      chk();
    }, get isOpen() {
      return out.every((v) => v);
    } };
  })();
  const phone = (() => {
    let mode = "desk", hooked = true, ring4 = 0, cordOn = false, hp = null, ck = 0;
    const pos = new V7(), base = new V7(), end = new V7(), q = new V7();
    const api2 = {
      pos,
      get mode() {
        return mode;
      },
      get isHook() {
        return hooked;
      },
      apply() {
        if (!H2.ph) return;
        const h = mode === "hall";
        H2.ph.visible = mode !== false;
        H2.hall.visible = h;
        H2.ph.position.set(...h ? PHH : PHD);
        H2.ph.rotation.y = h ? PI11 : PHR;
        H2.hs.visible = H2.short.visible = hooked;
        H2.crank.rotation.x = ck * TAU5;
        H2.ph.updateMatrixWorld(true);
        pos.copy(H2.ph.position);
        pos.y += 0.19;
        base.set(-0.055, 0.02, 0.108).applyMatrix4(H2.ph.matrixWorld);
      },
      show(m = "desk") {
        mode = m === true ? "desk" : m || false;
        api2.apply();
        if (!H2.ph) {
          const h = mode === "hall";
          pos.set(...h ? PHH : PHD);
          pos.y += 0.19;
        }
      },
      hook(v = true) {
        hooked = !!v;
        if (hooked) cordOn = false;
        api2.apply();
      },
      ring(v = true) {
        ring4 = v === true ? 1 : +v || 0;
      },
      crank(k = 0) {
        ck = +k || 0;
        if (H2.crank) H2.crank.rotation.x = ck * TAU5;
      },
      pulse(T2 = 1) {
        if (!H2.pl) return Promise.resolve();
        H2.pl.visible = true;
        uPA.value = 1;
        return anim(T2, (k) => {
          uPH.value = k * 1.03;
        }, "pulse").then(() => {
          if (H2.cordM.emissive) {
            H2.cordM.emissive.setRGB(1, 0.42, 0.11);
            H2.cordM.emissiveIntensity = 0.24;
          }
          ;
        });
      },
      pulseOut(T2 = 1.4) {
        if (!H2.pl) return;
        const c = H2.cordM;
        anim(T2, (k) => {
          uPA.value = 1 - k;
          c.emissiveIntensity = (1 - k) * 0.24;
          if (k >= 1) {
            H2.pl.visible = false;
            c.emissive.setRGB(0, 0, 0);
            c.emissiveIntensity = 1;
          }
        }, "pulse2");
      },
      cord(v = true, p = null) {
        cordOn = !!v;
        if (p) hp = p;
      },
      get cordBase() {
        return base;
      },
      step(dt, t) {
        if (!H2.ph) return;
        const s = ring4 * (Math.sin(t * 2.2 * TAU5 * 0.5) > -2 ? 1 : 0);
        H2.ham.rotation.z = s ? Math.sin(t * TAU5 * 22) * 0.42 * s : 0;
        H2.ph.position.x = (mode === "hall" ? PHH : PHD)[0] + (s ? Math.sin(t * TAU5 * 22) * 5e-4 * s : 0);
        H2.cord.o.visible = cordOn && H2.ph.visible;
        if (H2.cord.o.visible) {
          const p = typeof hp === "function" ? hp() : hp;
          if (p) end.set(p.x ?? p[0], p.y ?? p[1], p.z ?? p[2]);
          else end.set(0.16, -0.3, -0.42).applyMatrix4(cam.matrixWorld);
          const d = base.distanceTo(end), slack = Math.max(0.1, 0.95 - d * 0.55), floor2 = (mode === "hall" ? PHH : PHD)[1] + 4e-3;
          const hl = mode === "hall", ke = hl ? Math.min(0.9, 0.3 / Math.max(0.31, d)) : end.z < D5.z0 ? Math.min(0.94, Math.max(0.06, (base.z - D5.z0) / (base.z - end.z))) : 1, L2 = Math.hypot(end.x - base.x, end.z - base.z) * (1 - ke), s2 = Math.max(0.08, 0.62 - L2 * 0.5 - Math.max(0, end.y - floor2) * 0.35);
          H2.cord.set((k, o) => {
            o.lerpVectors(base, end, k);
            if (k <= ke) {
              const q2 = k / ke;
              o.y = Math.max(ke < 1 ? floor2 + (base.y - floor2) * (1 - q2) - q2 * (1 - q2) * 0.12 : o.y - 4 * q2 * (1 - q2) * 0.12, floor2);
            } else {
              const q2 = (k - ke) / (1 - ke);
              o.y = Math.max(floor2 + (end.y - floor2) * q2 - 4 * q2 * (1 - q2) * s2, FH8 + 0.02);
            }
          });
        }
      }
    };
    return api2;
  })();
  const clock = (() => {
    let t = 8 * 3600 + 45 * 60, run = false, key = false, kk = 0, tk = 0, wd2 = 0;
    const api2 = {
      pos: new V7(...CLK),
      get t() {
        return t;
      },
      get h() {
        return Math.floor(t / 3600) % 12;
      },
      get m() {
        return Math.floor(t / 60) % 60;
      },
      get s() {
        return Math.floor(t) % 60;
      },
      get running() {
        return run;
      },
      onTick: null,
      set(h = 0, m = 0, s = 0) {
        t = (h % 12 * 3600 + m * 60 + (+s || 0) + 43200) % 43200;
        api2.pose();
      },
      run(v = true) {
        run = !!v;
        tk = 0;
      },
      key(v = true) {
        key = !!v;
      },
      wind(k = 0) {
        wd2 = +k || 0;
      },
      pose() {
        if (!H2.hh) return;
        const s = Math.floor(t);
        H2.hh.rotation.z = -(t / 43200) * TAU5;
        H2.hm.rotation.z = -(s % 3600) / 3600 * TAU5;
        H2.hs2.rotation.z = -(s % 60) / 60 * TAU5;
      },
      step(dt, T02) {
        if (run) {
          const a = Math.floor(t);
          t = (t + dt) % 43200;
          if (Math.floor(t) !== a) {
            tk = 0;
            api2.pose();
            bus.emit("c3", { t: "tick", s: Math.floor(t) % 60 });
            api2.onTick?.(Math.floor(t));
          }
          tk += dt;
          if (H2.hs2) H2.hs2.rotation.z = -(Math.floor(t) % 60 + 0.35 * Math.exp(-tk * 22) * Math.cos(tk * 70)) / 60 * TAU5;
        }
        if (H2.pend) H2.pend.rotation.z = run ? Math.sin(T02 * PI11) * 0.16 : 0;
        kk += ((key ? 1 : 0) - kk) * (1 - Math.exp(-dt * 7));
        if (H2.lid) {
          H2.lid.rotation.y = -1.9 * kk;
          H2.key.visible = kk > 0.6;
          H2.key.rotation.z = -wd2 * TAU5;
        }
      }
    };
    return api2;
  })();
  const lamp = { pos: lampPos, on(v = true) {
    lampOn = !!v;
  }, oil(k = 1) {
    oil = cl11(+k);
  }, get lit() {
    return lampOn;
  }, get k() {
    return lampV;
  } };
  const wick = (() => {
    let v = false, h = true;
    return { pos: new V7(14.458, FH8 + 0.4, 48.994), on(x = true) {
      v = !!x;
    }, hall(x = true) {
      h = !!x;
    }, get lit() {
      return v;
    }, get hallLit() {
      return h;
    } };
  })();
  let capW = false, wkk = 1;
  const caps = { c7: 0, hatch: 0, breach: 0, on: true, apply() {
    H2.sill?.set(caps.c7);
    if (H2.cap) for (const k in H2.cap) H2.cap[k].set(caps[k]);
  } };
  const DTOP = { glasses: 0.012, tape: 0.012, wireend: 4e-3, orange: 0, letter: 2e-3, hammer: 0.014, sandal: 0.012 };
  const DTOPZ = D5.z0 + 0.15;
  const desk = { cur: {}, set(o = {}) {
    if (H2.hammer && H2.glasses) {
      const n = !!(o.hammer && o.sandal);
      H2.hammer.position.set(n ? 22.96 : 23.04, DY2, n ? 52.1 : 52.06);
      H2.glasses.position.set(n ? 22.66 : 22.5, DY2, n ? 52.2 : 52.22);
      H2.sandal.position.set(n ? 22.32 : 22.36, DY2, n ? 52.08 : 52.04);
      H2.tape.position.set(n ? 23.22 : 22.66, DY2, n ? 52.42 : 52.02);
    }
    desk.cur = { glasses: true, tape: false, wireend: false, orange: false, letter: false, hammer: false, sandal: false, ...o };
    for (const k in desk.cur) if (DTOP[k] != null && H2[k]) H2[k].visible = !!desk.cur[k];
  }, at(k) {
    const o = DTOP[k] != null && H2[k];
    if (!o) return null;
    const p = o.getWorldPosition(new V7());
    return [p.x, p.y + DTOP[k], p.z];
  }, get glasses() {
    const p = desk.at("glasses");
    return p ? new V7(...p) : null;
  } };
  const win = { broken: false, smash() {
    if (win.broken) return Promise.resolve();
    win.broken = true;
    if (H2.pane) {
      H2.pane.visible = false;
      H2.shard.visible = true;
    }
    for (let i = 0; i < 34; i++) pt.emit(6, { x: R2(20.9, 23.1), y: FH8 + R2(1, 2.6), z: 53.75 }, cv.set(R2(-0.8, 0.8), R2(-0.5, 1.2), -R2(1.2, 4.5)), R2(0.5, 1.1), R2(4e-3, 0.012), 0, -9.8, 0.3, Math.random(), 0.25, 0.9);
    for (let i = 0; i < 5; i++) fx.dust({ x: R2(21, 23), y: FH8 + R2(1, 2), z: 53.4 }, { v: { x: 0, y: 0, z: -1.2 }, op: 0.2 });
    bus.emit("c3", { t: "glass" });
    return wait(0.9);
  }, reset() {
    win.broken = false;
    if (H2.pane) {
      H2.pane.visible = true;
      H2.shard.visible = false;
    }
  } };
  const WX0 = 18, WY2 = 0.952, WZ2 = 65.33, BRK = 59.7, wireAt = (x, o) => {
    const k = (x - 19.6) / 3.1, f = k - Math.floor(k), near = Math.abs(x - 38) < 1.5;
    let y = WY2 - 0.045 * 4 * f * (1 - f) * (x > 19.6 ? 1 : 0);
    if (Math.abs(x - 38) < 2.6 && !near) y = WY2 - 0.03;
    if (near) y = WY2 - 0.06 * (1 - ((x - 38) / 1.5) ** 2) - 0.03;
    o.set(x, y, WZ2);
    return o;
  };
  const wire2 = (() => {
    let vis = true, gap = true, near = false, ck = 0, ct = 0;
    const len = BRK - WX0;
    const show = () => {
      if (!H2.wire) return;
      H2.wire.visible = vis;
      H2.endsG.visible = gap && !near;
      H2.join.visible = !gap;
      H2.near.visible = gap && near;
    };
    const api2 = {
      len,
      x0: WX0,
      brk: new V7(60.3, 0.03, 65),
      get isGap() {
        return gap;
      },
      at(s) {
        const p = new V7(), a = new V7(), b = new V7(), x = WX0 + cl11(+s || 0, 0, len);
        wireAt(x, p);
        wireAt(Math.min(BRK, x + 0.05), b);
        wireAt(Math.max(WX0, x - 0.05), a);
        return { p, x: p.x, y: p.y, z: p.z, d: b.sub(a).normalize() };
      },
      sOf: (x) => cl11(x - WX0, 0, len),
      show(v = true) {
        vis = !!v;
        show();
      },
      gap(v = true) {
        gap = !!v;
        show();
      },
      near(v = true) {
        near = !!v;
        show();
      },
      cans(k = 0) {
        ck = cl11(+k || 0);
      },
      make() {
        const m = new MeshStandardNodeMaterial({ color: 1381135, roughness: 0.42 });
        m.name = "wire3";
        const g = H2.wire = grp(gQuay), W = (P3, n, r = 55e-4) => mesh2(wireTube(P3, r, 6), m, g, n), P2 = [], o = new V7();
        for (let x = WX0; x <= BRK + 1e-3; x += 0.45) P2.push(wireAt(Math.min(x, BRK), o).toArray());
        W([[22, FH8 + 0.86, 54.08], [21.6, FH8 + 0.3, 54.1], [19.6, 3, 54.12], [18.1, 1.7, 54.12], [17.85, 1, 54.13], [17.82, 0.35, 54.16], [17.8, 0.02, 54.5], [17.7, 0.012, 57], [17.9, 0.012, 60.4], [17.8, 0.012, 63.4], [17.85, 0.04, 65], [17.9, 0.6, 65.32], [18, WY2, WZ2]], "w0");
        W(P2, "w1");
        const P22 = [];
        for (let x = 61.45; x <= 69.6; x += 0.6) P22.push([x, WY2 - 0.03 * Math.sin((x - 61.45) * 2), WZ2]);
        P22.push([70, 1.3, 65.6], [70.4, 2.2, 66.2], [70.35, 2.72, 69], [70.35, 2.7, 90], [70.35, 2.72, 111]);
        W(P22, "w2");
        H2.endsG = grp(g);
        const cu = new MeshStandardNodeMaterial({ color: 11561524, metalness: 0.85, roughness: 0.36 });
        cu.name = "cu3";
        const ends = (p, A, B) => {
          mesh2(wireTube(A, 55e-4, 6), m, p, "e0");
          mesh2(wireTube(B, 55e-4, 6), m, p, "e1");
          for (const Q2 of [A, B]) {
            const a = Q2.at(-1), b = Q2.at(-2), d = new V7(a[0] - b[0], a[1] - b[1], a[2] - b[2]).normalize();
            for (const s of [-1, 0, 1]) mesh2(wireTube([a, [a[0] + d.x * 0.018, a[1] + d.y * 0.018 + 3e-3 * s, a[2] + d.z * 0.018 + 4e-3 * s], [a[0] + d.x * 0.04, a[1] + d.y * 0.04 + 0.012 * s + 4e-3, a[2] + d.z * 0.04 + 0.01 * s]], 11e-4, 4), cu, p, "cu", false);
          }
        };
        const j0 = wireAt(BRK, o).toArray(), j1 = [61.45, WY2, WZ2];
        ends(H2.endsG, [j0, [59.86, 0.8, 65.3], [59.98, 0.3, 65.18], [60.04, 0.03, 65.05], [60.14, 0.012, 64.9], [60.3, 0.014, 64.86]], [j1, [61.32, 0.82, 65.28], [61.22, 0.32, 65.14], [61.12, 0.03, 65.02], [60.98, 0.012, 64.84], [60.78, 0.014, 64.8]]);
        H2.near = grp(g);
        ends(H2.near, [j0, [59.95, 0.55, 65.22], [60.6, 0.06, 65.05], [61.5, 0.1, 65.08], [61.9, 0.62, 65.24], [62.08, 0.86, 65.28]], [j1, [61.7, 0.7, 65.3], [62.1, 0.5, 65.26], [62.45, 0.6, 65.25], [62.42, 0.82, 65.27], [62.3, 0.875, 65.28]]);
        H2.join = grp(g);
        mesh2(wireTube([j0, [60.2, 0.9, WZ2], [60.58, 0.885, WZ2], [61, 0.9, WZ2], j1], 55e-4, 6), m, H2.join, "j");
        const tp = new MeshStandardNodeMaterial({ color: 921101, roughness: 0.6 });
        mesh2(new CylinderGeometry(95e-4, 95e-4, 0.075, 12).rotateZ(PI11 / 2).translate(60.58, 0.885, WZ2), tp, H2.join, "jt");
        H2.cans = grp(g, 48, 0, WZ2 - 0.035);
        wireAt(48, o);
        H2.cans.position.y = o.y;
        const tm = tinMat(MACRO, false), lm = tinMat(MACRO, true), tg = tinGeo(), lg = lidGeo(), bg = wireTube([[-0.034, -0.01, 0], [-0.018, 0.03, 0], [0, 0.045, 0], [0.018, 0.03, 0], [0.034, -0.01, 0]], 11e-4, 5);
        H2.canL = [-0.21, -0.1, 0, 0.115, 0.22].map((x, i) => {
          const q = grp(H2.cans, x, 0, 0);
          const h = 0.13 + 0.05 * (i * 3 % 4);
          const c = mesh2(seeded(tg, i * 1.7 + 0.4), tm, q, "can");
          mesh2(seeded(lg, i * 2.3 + 0.9), lm, c, "can");
          mesh2(bg, m, c, "cstr", false);
          c.position.y = -h;
          c.rotation.y = i * 1.3;
          c.rotation.z = [0.05, -0.09, 0.12, -0.04, 0.07][i];
          mesh2(wireTube([[0, 0, 0], [2e-3, -h * 0.5, 0], [0, -h + 0.045, 0]], 12e-4, 4), m, q, "cstr", false);
          return q;
        });
        show();
      },
      step(dt, t) {
        if (!H2.canL) return;
        ct += dt * (2 + ck * 9);
        H2.canL.forEach((q, i) => {
          q.rotation.z = (0.02 + ck * 0.55) * Math.sin(ct * (1 + 0.13 * i) + i * 1.7);
          q.rotation.x = (0.015 + ck * 0.35) * Math.sin(ct * (1.2 - 0.07 * i) + i * 2.3);
        });
        H2.cans.rotation.z = ck * 0.04 * Math.sin(ct * 1.1);
      }
    };
    return api2;
  })();
  const uB = uniform(1);
  let britV = 1, britOn = true;
  const brit = { pos: new V7(...BRIT), lampPos: new V7(70.02, 2.97, 67.7), lamp(v = true) {
    britOn = !!v;
  }, get lit() {
    return britOn;
  } };
  const gun2 = (() => {
    let vis = false, k = 0, lv = 0, fl = 0, rc = 0;
    const [gx, gy, gz] = GUN3, GR2 = 0.64, GS = 1.45, pos = new V7(gx + 1.5 * GS, gy + 0.68 * GS, gz), mz = () => {
      const a = k * 52 * PI11 / 180;
      return pos.set(gx - lv + Math.cos(a) * 1.5 * GS, gy + (0.62 + GR2 * k + Math.sin(a) * 1.5) * GS, gz);
    };
    const api2 = {
      pos,
      crew: [[-0.46, -0.6], [-0.42, 0.62], [-1.02, -0.08], [-1.3, 0.52]].map(([x, z]) => new V7(gx + x, 0, gz + z)),
      get k() {
        return k;
      },
      get shown() {
        return vis;
      },
      make() {
        const g = H2.gun = grp(gGun, gx, gy, gz);
        g.scale.setScalar(GS);
        mesh2(geo4(gun3Base()), dyn, g, "gunbase");
        H2.gtip = grp(g, 0, 0.62, 0);
        H2.grec = grp(H2.gtip);
        mesh2(geo4(gun3Tip()), dyn, H2.grec, "guntip");
        H2.gshield = mesh2(geo4(gun3Shield()), dyn, H2.gtip, "shield");
        H2.gpost = mesh2(geo4(gun3Post()), dyn, g, "gunpost");
        H2.gpost.position.set(-0.04, 0.52, 0);
        {
          const kt = mesh2(geo4(gun3Kit(0, 0)), dyn, gGun, "gunkit");
          kt.position.set(gx, gy, gz);
          kt.scale.setScalar(1.25);
        }
        H2.gfl = makeFlames([{ p: [gx - 4.5, 0, gz - 2], h: 2.5, w: 1.3, b: 0.05 }, { p: [gx - 3.9, 0, gz + 0.2], h: 1.7, w: 1.5, b: 0.05 }, { p: [gx - 4.8, 0, gz + 2.1], h: 2.8, w: 1.3, b: 0.05 }], { per: 7 });
        gGun.add(H2.gfl);
        const mm = glowMat("muzzle3");
        H2.uM = uniform(0);
        mm.colorNode = Fn(() => {
          const p = uv$1().sub(0.5).mul(2).toVar(), d = p.length(), a = p.x.atan(p.y), s = sin(a.mul(5)).mul(0.18).add(sin(a.mul(11).add(1)).mul(0.1)).add(0.72);
          return vec4(vec3(1, 0.66, 0.3).mul(smoothstep(s, 0, d).pow(2).mul(9)).mul(H2.uM), 1);
        })();
        H2.mz = mesh2(new PlaneGeometry(3.6, 3.6), mm, gGun, "muzzle", false);
        H2.mz.renderOrder = 8;
        api2.elev(k);
      },
      show(v = true) {
        vis = !!v;
        lv = 0;
        gGun.visible = vis && on;
        api2.elev(k);
      },
      burn(v = 1) {
        api2.bk = v;
      },
      elev(x = 0) {
        k = cl11(+x || 0);
        mz();
        if (!H2.gtip) return;
        H2.gtip.rotation.z = k * 52 * PI11 / 180;
        H2.gtip.position.y = 0.62 + GR2 * k;
        H2.gshield.rotation.z = k * k * 26 * PI11 / 180;
        H2.gpost.scale.y = 0.1 + GR2 * k;
        H2.gun.position.x = gx - lv;
      },
      fire() {
        if (!vis) return Promise.resolve();
        fl = 1;
        rc = 1;
        mz();
        const p = pos.clone();
        fx.smoke?.(p, { s0: 0.4, s1: 2.4, life: 3, op: 0.5 });
        for (let i = 0; i < 4; i++) fx.smoke?.({ x: p.x + R2(0, 1), y: p.y + R2(-0.3, 0.3), z: p.z + R2(-0.6, 0.6) }, { s0: 0.3, s1: R2(1.4, 2.4), life: R2(2, 3.4), op: 0.35, v: { x: R2(0.5, 2.2), y: 0.2, z: R2(-0.4, 0.4) } });
        for (let i = 0; i < 8; i++) fx.dust?.({ x: gx + R2(-0.6, 1.6), y: 0.1, z: gz + R2(-1.2, 1.2) }, { s1: 1.6, op: 0.35 });
        bus.emit("c3", { t: "gun", p });
        return wait(0.5);
      },
      leave() {
        if (!vis) return Promise.resolve();
        return anim(5.5, (q) => {
          lv = q * q * 13;
          api2.elev(lerp7(k, 0, 0.06));
        }, "gunleave").then(() => {
          if (lv > 10) api2.show(false);
        });
      },
      step(dt, t) {
        gGun.visible = vis && on;
        if (!vis || !H2.gun) return;
        fl *= Math.exp(-dt * 9);
        rc *= Math.exp(-dt * 6);
        H2.grec.position.x = -0.34 * rc;
        H2.uM.value = fl > 0.02 ? fl : 0;
        H2.mz.visible = fl > 0.02;
        mz();
        H2.mz.position.copy(pos);
        face4(H2.mz, pos.x, pos.z);
        {
          const bk2 = api2.bk ?? 1;
          H2.gfl.visible = bk2 > 0.02;
          H2.gfl.scale.y = 0.12 + 0.88 * bk2;
          L3.gfire.k = (26 + 7 * Math.sin(t * 7.1) * Math.sin(t * 3.3)) * (0.3 + 0.7 * bk2) * Math.min(1, 0.1 + bk2 * 4.5);
        }
        L3.gflash.k = 900 * fl;
        L3.gfire.on = true;
        L3.gcrew.k = 7 * k * k * (0.92 + 0.08 * Math.sin(t * 9.3)) * Math.min(1, 0.1 + (api2.bk ?? 1) * 4.5);
        L3.gcrew.on = k > 0.05;
        L3.gflash.on = fl > 0.01;
      },
      reset() {
        vis = false;
        api2.bk = 1;
        k = lv = fl = rc = 0;
        for (const q of tw) if (q.tag === "gunleave") q.kill = true;
        api2.elev(0);
        gGun.visible = false;
      }
    };
    return api2;
  })();
  E.__wait = wait;
  const water = makeWater3(E, { gWater, mesh: mesh2, geo: geo4, prop, H: H2, L3, isOn: () => on, face: face4 });
  const cv4 = (n) => cameraViewMatrix.mul(vec4(n, 0)).xyz;
  const uRF = uniform(1);
  const marks = /* @__PURE__ */ (() => {
    const O3 = {};
    const AT = { hatch: [1, 0, 10, 1.5, 31], hall: [12.4, FH8, 37, 1.9, 32], quay: [22.6, 0, 62.6, 1.6, 33] };
    return { O: O3, make() {
      for (const k in AT) {
        const [x, y, z, r, s] = AT[k];
        O3[k] = [mesh2(geo4(markMesh(x, y, z, r, s, k === "hall" ? 110 : 80)), prop, k === "quay" ? gQuay : k === "hatch" ? gLow : gOff, "mark_" + k)];
      }
      O3.floor3 = [mesh2(geo4(floor3Mesh()), prop, gOff, "mark_floor3")];
      O3.berth = [mesh2(geo4(doorMesh(true)), prop, gOff, "mark_door"), mesh2(geo4(ruinMesh(capUV3)), prop, gOff, "mark_berth"), H2.rsm = smokeCards(time3, uRF)];
      gOff.add(H2.rsm);
      this.apply();
    }, set: /* @__PURE__ */ new Set(), apply() {
      for (const k in O3) for (const o of O3[k]) o.visible = this.set.has(k);
      const b = this.set.has("berth");
      if (H2.dr) H2.dr.visible = !b;
      if (H2.sW) {
        H2.sW.visible = !b;
        H2.plug?.forEach((o) => {
          o.visible = !b;
        });
      }
      if (this.set.has("tank")) water.hole(true);
    } };
  })();
  const hitSet = (w) => {
    marks.set.add(w);
    marks.apply();
    if (w === "berth") {
      lampOn = false;
      sacks.out.fill(1);
      phy("e3plug", false);
    }
  };
  const shell = (w = "hatch") => {
    const P2 = { hatch: [0.6, 0.4, 10], hall: [12.4, FH8 + 0.1, 37], berth: [18.7, FH8 + 0.3, 51.9], quay: [22.6, 0.1, 62.6] }[w];
    const dust = (n, x0, x1, z0, z1, y) => {
      for (let i = 0; i < n; i++) {
        const p = { x: R2(x0, x1), y, z: R2(z0, z1) };
        fx.dust(p, { life: R2(1.6, 3.4), s0: 0.1, s1: R2(0.6, 1.3), g: -0.6, op: R2(0.25, 0.45) });
        if (i % 2) pt.emit(6, p, cv.set(R2(-0.3, 0.3), R2(-0.6, 0), R2(-0.3, 0.3)), R2(0.7, 1.1), R2(4e-3, 0.01), 0, -8, 0.3, Math.random(), 0, 0.9);
      }
    };
    bus.emit("c3", { t: "shell", where: w, p: P2 });
    if (w === "floor3" || w === "tank") {
      const c = cam.position, y = (Math.floor((c.y - 0.2) / FH8) + 1) * FH8 - 0.42;
      dust(w === "tank" ? 10 : 26, c.x - 4, c.x + 4, c.z - 4, c.z + 4, y);
      if (w === "floor3") {
        for (let i = 0; i < 14; i++) fx.dust({ x: 4.5 + R2(-1.3, 1.3), y: 2 * FH8 - 0.5, z: 38.9 + R2(-1.1, 1.1) }, { life: R2(1.8, 3.8), s0: 0.14, s1: R2(0.8, 1.5), g: -0.8, op: R2(0.25, 0.45) });
      }
      hitSet(w);
      return wait(w === "tank" ? 0.7 : 1);
    }
    if (!P2) return Promise.resolve();
    fx.explode({ x: P2[0], y: P2[1], z: P2[2] }, w === "quay" ? 3.4 : w === "hatch" ? 2.6 : 3);
    if (w === "quay") {
      L3.gflash.p.set(23, 2.4, 60);
      quayF = 1;
    } else dust(16, P2[0] - 3, P2[0] + 3, P2[2] - 3, P2[2] + 3, P2[1] + 3.4);
    if (w !== "quay" && w !== "hatch") dust(12, cam.position.x - 3, cam.position.x + 3, cam.position.z - 3, cam.position.z + 3, FH8 + 3.9);
    hitSet(w);
    return wait(1.1);
  };
  let quayF = 0;
  const B3 = makeBank3(E, root, () => crowd()?.far), Q3 = makeQuay3(E, root, { ch: E.CHK }), Q = makeQueue(E, root), queue = Object.assign(Q, { attach() {
  } });
  let nw = null, flagV = true;
  const crowd = () => E.ctx.world?.crowd || E.crowd3;
  const dawn = { make() {
    nw = makeNW(E, root, mats);
    nw.flag(flagV);
    dawn.at = nw.at;
  }, night(v = true) {
    dawn.nt = !!v;
    if (v && !nw) dawn.make();
    if (nw) nw.uNt.value = v ? 1 : 0;
  }, nt: false, flag(v = true) {
    flagV = !!v;
    nw?.flag(flagV);
  }, crowd(m = "talk") {
    crowd()?.up3?.(m === "up" ? 1 : m === "talk" ? 0 : +m || 0);
  }, hats(k = 1) {
    crowd()?.hats3?.(cl11(+k || 0));
  } };
  const mother = (() => {
    const pos = new V7(4.6, 1.66, 112.55);
    const m = () => crowd()?.mother3;
    return { pos, show(v = true) {
      m()?.show(!!v);
    }, look(k = 1) {
      m()?.look(cl11(+k || 0));
    }, raise() {
      return m()?.raise() || Promise.resolve();
    }, blow() {
      return m()?.blow() || Promise.resolve();
    }, get lampPos() {
      return m()?.lampPos || pos;
    } };
  })();
  const door = { pos: new V7(20.22, FH8 + 1.05, 52.375), w: 1.25, h: 2.1 };
  function reset() {
    carryT = carryK = 0;
    stopAll();
    sacks.open(false);
    marks.set.clear();
    marks.apply();
    if (H2.pl) {
      H2.pl.visible = false;
      uPA.value = 0;
      H2.cordM.emissive?.setRGB(0, 0, 0);
    }
    phone.ring(0);
    phone.crank(0);
    phone.cord(false);
    phone.hook(true);
    phone.show("desk");
    clock.run(false);
    clock.key(false);
    clock.wind(0);
    clock.set(9, 20, 0);
    lampOn = true;
    lamp.oil(1);
    wick.on(false);
    wick.hall(true);
    caps.c7 = caps.hatch = caps.breach = 0;
    caps.on = true;
    caps.apply();
    desk.set({});
    win.reset();
    Q.reset();
    wire2.show(true);
    wire2.gap(true);
    wire2.near(false);
    wire2.cans(0);
    britOn = true;
    gun2.reset();
    water.reset();
    quayF = 0;
    dawn.flag(true);
    dawn.crowd("talk");
    dawn.hats(0);
    mother.show(false);
    mother.look(0);
  }
  const lerpK = (l, k, v = true) => {
    l.on = v && k > 3e-3;
    l.k = k * (l.tk ?? 1);
  };
  const api = {
    root,
    TOPK: 200,
    TOPR: 2.6,
    BF: 110,
    BY: 0.8,
    BA: 0.55,
    CK: { i: 11, cut: 3.3, red: 10, bnc: 0.5 },
    WK: { x: 19.2, a: 0.175, pen: 0.85, i: 3600 },
    build,
    reset,
    get built() {
      return built;
    },
    get progress() {
      return ji / JOBS.length;
    },
    get lift() {
      return lift;
    },
    /* 1=有人端着灯(念名册):窗光、底光收掉,带影子的主光跟着 v3.lampPos 走 */
    carry(k = 1) {
      carryT = cl11(+k || 0);
    },
    /* 扒开的洞里透出来的光:0–1,扒掉几包自己会亮到几分,叫 hole(1) 再亮一截 */
    hole(k = 1) {
      holeW = cl11(+k || 0);
    },
    sacks,
    get berthOpen() {
      return marks.set.has("berth");
    },
    door,
    phone,
    clock,
    lamp,
    wick,
    cap7(k = 0) {
      caps.c7 = cl11(+k || 0);
      caps.apply();
    },
    desk,
    window: win,
    queue: Q,
    wire: wire2,
    brit,
    lampcap2(k = 0, w = "hatch") {
      capW = w === "breach";
      caps[w === "breach" ? "breach" : "hatch"] = cl11(+k || 0);
      caps.apply();
    },
    lamps2(v = true) {
      caps.on = !!v;
    },
    gun: gun2,
    shell,
    hits(l = []) {
      marks.set.clear();
      marks.apply();
      for (const w of l || []) hitSet(w);
    },
    water,
    dawn,
    mother,
    lights: L3,
    H: H2,
    // 带影子的主光:world.js 的 keyStep 来问
    key(c, t) {
      if (cfg?.ch4) return null;
      if (name === "acct") {
        if (carryK > 0.35) {
          const y = oil;
          return { p: [CP.x, CP.y, CP.z], t: [lerp7(CP.x + CD.x * 1.05, 22.12, 0.6), lerp7(CP.y - 1, FH8 + 0.95, 0.6), lerp7(CP.z + CD.z * 1.05, 52.6, 0.6)], a: 1.15, pen: 0.55, c: [1, 0.5 + 0.08 * y, 0.17 + 0.08 * y], i: api.CK.i * 0.5 * fk * sm9(0.35, 1, carryK), cut: api.CK.cut, near: 0.1, far: 5, air: 0.35, airO: 0.12, sz: 0.05 };
        }
        if (marks.set.has("berth")) {
          const f = 0.8 + 0.13 * Math.sin(t * 7.3) * Math.sin(t * 2.9) + 0.1 * Math.sin(t * 17.1) * Math.sin(t * 5.3);
          uRF.value = f;
          return { p: [15.75, FH8 + api.BY + 0.02 * Math.sin(t * 9), 52.45 + 0.05 * Math.sin(t * 4.3)], t: [21.6, FH8 + 1.35, 52.15], a: 0.62, pen: 0.7, c: [1, 0.36, 0.1], i: api.BF * f, near: 0.35, far: 11, air: api.BA, airO: 0.12, sz: 0.16 };
        }
        if (kMix > 0.5) return winKey(cl11(kMix * 2 - 1));
        const v = lampV * fk * cl11(1 - kMix * 2);
        if (v < 0.01) return null;
        const o = oil * 0.35 + 0.65;
        return { p: [LAMP2[0], DY2 + 0.345, LAMP2[2]], t: [LAMP2[0] - 0.02, FH8, LAMP2[2] - 0.1], a: 1.26, pen: 0.55, c: [1, lerp7(0.4, 0.58, oil), lerp7(0.13, 0.25, oil)], i: 2.7 * v * o, near: 0.055, far: 4.2, air: 0.5, airO: 0.2, sz: 0.05 };
      }
      if (name === "wire") {
        const v = britV;
        if (v < 0.01) return null;
        const x = cl11(c.x, 14, 63), D0 = 13, az = 30 * PI11 / 180, el = 8.5 * PI11 / 180, tx = x + 0.6, ty = 1.05, tz = cl11(c.z + 0.85, 62.9, 65.35);
        return { p: [tx + D0 * Math.cos(az) * Math.cos(el), ty + D0 * Math.sin(el), tz + D0 * Math.sin(az) * Math.cos(el)], t: [tx, ty, tz], a: 0.185, pen: 0.8, c: [1, 0.46, 0.115], i: lerp7(420, 560, sm9(18, 60, x)) * v * (0.94 + 0.06 * Math.sin(t * 2.3)), near: 4, far: 30, air: 0.7, airO: 0.04, sz: 0.5 };
      }
      if (name === "low") {
        const a = caps.on ? caps.hatch : 0, b = caps.on ? caps.breach : 0;
        if (a < 0.02 && b < 0.02) return null;
        const k = a >= b ? "hatch" : "breach", [x, h, z] = LAMP3[k], q = Math.max(a, b);
        return { p: [x, h + 0.115, z], t: [x + 0.9, h + 0.02, z - 0.05], a: 1.05, pen: 0.7, c: [1, 0.55, 0.21], i: 7 * q * fk, near: 0.06, far: 9, air: 0.6, airO: 0.1, sz: 0.05 };
      }
      if (name === "sun") {
        if (c.x < -200 && nw) {
          const s = nw.sun, o = NW3;
          return { p: [o[0] + s.x * 40, FH8 + 1.6 + s.y * 40, o[2] + s.z * 40], t: [o[0], FH8 + 1.6, o[2]], a: 0.12, pen: 0.4, c: [1, 0.62, 0.34], i: 9e3, near: 24, far: 60, air: 0.2 };
        }
        if (c.z < 54.3 && c.y < 4.2 && c.x > -0.5 && c.x < 27) return { p: [21.3, 24.6, 114.8], t: [7.6, 0.7, 50.5], a: 0.3, pen: 0.5, c: [1, 0.62, 0.33], i: lerp7(46e3, 2e4, sm9(46, 50, c.z)), near: 58, far: 104, air: 0.3, airO: 0.06, sz: 1.2 };
        return { p: [118, 31, 104], t: [6, 2, 58], a: 0.33, pen: 0.6, c: [1, 0.6, 0.31], i: 62e3, near: 40, far: 190, air: 3.5, airO: 0.34 };
      }
      return void 0;
    }
  };
  function winKey(k) {
    const D0 = 60, az = 19 * PI11 / 180, el = 25 * PI11 / 180, t = [api.WK.x, FH8 + 0.9, 51.2];
    return { p: [t[0] - D0 * Math.sin(az) * Math.cos(el), t[1] + D0 * Math.sin(el), t[2] + D0 * Math.cos(az) * Math.cos(el)], t, a: api.WK.a, pen: api.WK.pen, c: [0.42, 0.64, 1], i: api.WK.i * k, near: 46, far: 74, air: 0.55, airO: 0.02, sz: 0.55 };
  }
  function gap3() {
    if (H2.gap3) return;
    const M = new Mesh3();
    stack3(M, 11.35, 52, 13, 53.3, 0, 1.65, 411, 1, { taper: 0.3, topMiss: 0.45 });
    stack3(M, 3.9, 51.9, 5.9, 53.2, 0, 1.25, 412, 1, { taper: 0.35, topMiss: 0.5 });
    stack3(M, 5.95, 53, 10.75, 53.5, 0, 0.74, 415, 1, { taper: 0.08, topMiss: 0.3 });
    loose3(M, [[5.75, 51.45, 0.7], [9.9, 52.75, 2.1, { k: 4 }], [7.1, 51.9, 1.2], [10.15, 51.5, 0.3]], 0, 414, 0);
    spill3(M, 7.35, 0, 52.35, 9);
    H2.gap3 = new Mesh(geo4(M), mats.prop);
    H2.gap3.name = "gap3";
    H2.gap3.castShadow = H2.gap3.receiveShadow = true;
    root.add(H2.gap3);
    const rm = (E.CHK || []).find((m) => m.name === "gap_rim"), P2 = rm?.geometry.attributes.position;
    if (P2 && !P2.isInterleavedBufferAttribute && P2.itemSize === 3) {
      const a = P2.array.slice(), b = P2.array.slice();
      for (let i = 0; i < b.length; i += 3) {
        const y = b[i + 1];
        if (y > 0.745 && y < 1.7 && b[i + 2] > 53 && b[i + 2] < 55) b[i + 1] = 0.745 + (y - 0.745) * lerp7(0.48, 1, sm9(0.8, 1.9, Math.abs(b[i] - 8)));
      }
      H2.rim = [P2, a, b, false];
    }
  }
  const rimLow = (v) => {
    const q = H2.rim;
    if (!q || q[3] === v) return;
    q[3] = v;
    q[0].array.set(v ? q[2] : q[1]);
    q[0].needsUpdate = true;
  };
  function state(s, c) {
    s = c.as3 || s;
    cull.clear();
    on = !!c.ch3;
    name = s;
    cfg = c;
    lift = c.lift && s === "acct" ? 1 : 0;
    capW = false;
    wkk = 1;
    kMix = 1;
    holeW = holeK = holeT = 0;
    if (on) ensure();
    root.visible = on;
    B3.on(on, s === "sun");
    if (on && s === "sun") {
      crowd()?.warp3?.(warp);
      gap3();
    }
    if (H2.gap3) H2.gap3.visible = on && s === "sun";
    rimLow(on && s === "sun");
    B3.uK.value = s === "wire" ? 1.55 : 1.15;
    Q3.on(on && s === "wire");
    for (const k in L3) L3[k].on = false;
    if (!on) {
      Q.show(false);
      if (nw) nw.g.visible = false;
      return;
    }
    reset();
    for (const l of H2.lw || []) if (l.box) l.box.visible = !c.ch4;
    Q.show(s === "acct" || s === "wire");
    if (s === "acct") wire2.show(true);
    if (nw) nw.g.visible = s === "sun";
    lampV = 1;
    britV = 1;
    if (s === "sun") {
      dawn.crowd("talk");
      lampOn = false;
      lampV = 0;
      wick.hall(false);
      caps.on = false;
      Q.show(false);
    }
  }
  function update(dt, t) {
    if (!on) return;
    T = t;
    time3.value = t;
    steps(dt);
    B3.update();
    Q3.update(dt, t);
    const c = cam.position, inn = c.x > -0.3 && c.x < 26.4 && c.z > -0.3 && c.z < 54.2 && c.y < 13.5, up = inn && c.y > FH8 - 0.3;
    fk += (0.95 + 0.05 * Math.sin(t * 9.1) * Math.sin(t * 3.7) + (0.03 + 0.16 * (1 - oil)) * Math.sin(t * (23 - 9 * (1 - oil))) * Math.sin(t * 1.3) - fk) * Math.min(1, dt * 14);
    lampV += ((lampOn ? 1 : 0) - lampV) * (1 - Math.exp(-dt * (lampOn ? 5 : 12)));
    if (lampV < 4e-3) lampV = 0;
    britV += ((britOn ? 1 : 0) - britV) * (1 - Math.exp(-dt * 6));
    uB.value = britV * (0.94 + 0.06 * Math.sin(t * 2.3) * Math.sin(t * 5.1));
    {
      const v = !((name === "acct" || name === "sun") && inn);
      if (H2.qsh !== v) {
        H2.qsh = v;
        gQuay.traverse((o2) => {
          if (o2.isMesh) {
            o2.userData.cs ??= o2.castShadow;
            o2.castShadow = v && o2.userData.cs;
          }
        });
      }
    }
    cull.step(c);
    phone.step(dt, t);
    clock.step(dt, t);
    wire2.step(dt, t);
    gun2.step(dt, t);
    water.step(dt, t, cam);
    Q.update(dt, t);
    if (nw) {
      nw.g.visible = (name === "sun" || dawn.nt) && c.x < -150;
    }
    if (nw?.g.visible) nw.update(dt, t);
    if (name === "sun") {
      const v = inn && c.y < 4.2;
      L3.dawnB.on = L3.dawnS.on = v;
      L3.dawnB.k = 5.5;
      L3.dawnS.k = 5;
      H2.gap2o ??= E.scene.getObjectByName("gap2open") || null;
      if (H2.gap2o) H2.gap2o.visible = false;
    }
    gOff.visible = name === "acct" || name === "wire" || !inn || c.y > 3;
    gQuay.visible = name !== "low" || !inn;
    gLow.visible = c.y < FH8 + 0.6 || name === "low";
    const o = 0.45 + 0.55 * oil, a = lampV * fk * o;
    uF.value = lampV * fk * (0.35 + 0.65 * oil);
    uO.value = oil;
    uG.value = a;
    if (H2.flame) {
      H2.flame.visible = H2.halo.visible = lampV > 0.01;
      H2.flame.scale.set(1, (0.55 + 0.45 * oil) * (0.92 + 0.16 * fk), 1);
      face4(H2.flame, LAMP2[0], LAMP2[2]);
      H2.halo.rotation.y = H2.flame.rotation.y;
    }
    const ac = name === "acct", s = ac || name === "wire";
    {
      const see = c.x > 14.6 && c.z > 46.8, inO = c.x > 20.15 && c.z > 48.1 && c.x < 26, want = name === "low" ? H2.hole?.visible ? 1 : 0 : !ac || !up ? 0 : carryT > 0.5 ? 0.06 : lampOn && inO ? 0 : lampOn && c.x > 17.4 && c.z > 48 ? 0.35 : wick.hallLit ? 1.5 : 1;
      lift += (want - lift) * (1 - Math.exp(-dt * (want < lift ? 3.2 : 2.2)));
      const kw = ac && (!lampOn || !(see && up)) ? 1 : 0;
      kMix += cl11(kw - kMix, -dt / 0.5, dt / 0.5);
      carryK += (carryT - carryK) * (1 - Math.exp(-dt * 5));
      {
        const v3 = ctx.play?.v3, lp2 = carryT > 0.5 && v3?.name === "lampcarry" ? v3.lampPos : null;
        if (lp2) {
          cam.getWorldDirection(CD);
          CD.y = 0;
          CD.normalize();
          CP.set(lp2[0] + CD.x * 0.1, lp2[1] + 0.14, lp2[2] + CD.z * 0.1);
        }
        if (carryK > 0.02) {
          uLP.value.set(CP.x, CP.y - 0.235, CP.z);
          for (const l of Lt.pool) if (l.pri === 10 && l.r > 2.4) l.r = 2.4;
        } else uLP.value.set(...LAMP2);
        uCy.value = carryK;
        uS.value = Math.max(a, carryK * 0.55 * fk);
        lerpK(L3.cred, api.CK.red * carryK * (0.88 + 0.12 * Math.sin(t * 2.1) * Math.sin(t * 0.9)), ac && up);
        L3.cbnc.p.set(CP.x + CD.x * 0.9, DY2 + 0.06, Math.max(DTOPZ, CP.z + CD.z * 0.9));
        lerpK(L3.cbnc, api.CK.bnc * carryK * fk, ac && up);
      }
      const q = cfg?.lift;
      if (q && (ac || name === "low")) {
        const m = (u, k) => {
          const a3 = cfg[k], b2 = q[k];
          u.setRGB(lerp7(a3[0], b2[0], lift), lerp7(a3[1], b2[1], lift), lerp7(a3[2], b2[2], lift));
        };
        m(Lt.fill.value, "fill");
        m(Lt.fill2.value, "fill2");
        m(Lt.nearC.value, "near");
        m(Lt.cold.value, "cold");
        m(Lt.rimC.value, "rim");
        if (carryK > 0.01) {
          const w = carryK;
          Lt.rimC.value.setRGB(lerp7(Lt.rimC.value.r, 0.105, w), lerp7(Lt.rimC.value.g, 0.026, w), lerp7(Lt.rimC.value.b, 0.014, w));
        }
        const a2 = cfg.flr, b = q.flr;
        Lt.flr.value.set(lerp7(a2[0], b[0], lift), lerp7(a2[1], b[1], lift), lerp7(a2[2], b[2], lift), a2[3]);
      }
      const nl = (ac && up ? (1 - lampV) * (1 - carryK) : 0) * (marks.set.has("berth") ? 0.42 : 1);
      uWn.value = nl;
      holeT = Math.max(sacks.out.reduce((s2, v) => s2 + (v ? 0.27 : 0), 0), sacks.isOpen ? 0.8 : 0) + 0.5 * holeW;
      holeK += (holeT - holeK) * (1 - Math.exp(-dt * 2.4));
      lerpK(L3.moon, 2.1 * (0.3 + 0.7 * holeK) * nl, nl > 0.01);
      if (H2.win) H2.win.castShadow = kMix > 0.5 && carryK < 0.35;
      lerpK(L3.nook, 6.2 * holeK * nl, nl > 0.01);
      lerpK(L3.wind, 6.5 * (0.35 + 0.65 * holeK) * nl, nl > 0.01);
      lerpK(L3.redW, 34 * lift * (0.88 + 0.12 * Math.sin(t * 2.3) * Math.sin(t * 1.1 + 1)), ac && up && lift > 0.02);
    }
    L3.main.c[1] = lerp7(0.42, 0.6, oil);
    L3.main.c[2] = lerp7(0.14, 0.27, oil);
    lerpK(L3.main, 1.55 * a, s && up);
    lerpK(L3.up, 0.34 * a, s && up);
    lerpK(L3.bnc, 0.95 * a, s && up);
    {
      const late = clock.h === 2;
      if (H2.half3) H2.half3.visible = late && !marks.set.has("berth");
      if (H2.bfl) H2.bfl.visible = marks.set.has("berth") && s && up;
      L3.door.p.y = FH8 + (late ? 1.02 : 1.3);
      lerpK(L3.door, sacks.isOpen || marks.set.has("berth") ? (late ? 5.2 : 1.9) * a : 0, s && up);
    }
    lerpK(L3.ruin, marks.set.has("berth") ? 1.5 * (0.9 + 0.1 * Math.sin(t * 3.1) * Math.sin(t * 7.7)) : 0, s && up);
    const wv = wick.lit ? fk : 0;
    lerpK(L3.wick, 5.2 * wv, up);
    H2.wickL.v = wv;
    const hv = wick.hallLit && name !== "sun" ? fk * 0.9 : 0;
    ["h0", "h1", "h2"].forEach((k, i) => {
      lerpK(L3[k], 3.6 * hv * (i ? 1 : 0.8), up);
      H2.hw[i].v = hv;
      H2.hw[i].face();
    });
    H2.wickL.face();
    const s7 = name === "sun" ? 0 : caps.c7 * fk;
    lerpK(L3.sill, 0.95 * s7, up);
    H2.sill.lg.v = name === "sun" ? 0 : fk;
    H2.sill.lg.face();
    lerpK(L3.horse, 5.5 * uB.value, name === "wire" || ac && !inn);
    lerpK(L3.slit, 1.5 * uB.value, name === "wire");
    const nr = (x, z) => {
      const d = cl11((Math.hypot(c.x - x, c.z - z) - 0.7) / 2.2, 0, 1);
      return d * d * (3 - 2 * d);
    };
    lerpK(L3.gate, name === "wire" ? 3.4 * nr(15.75, 57.9) : 0, c.x < 24 && c.z > 53);
    lerpK(L3.gate2, name === "wire" ? 1.5 * nr(18.5, 56.9) : 0, c.x < 24 && c.z > 53);
    H2.horse.v = name === "sun" ? 0 : uB.value;
    H2.horse.face();
    H2.slit.visible = name === "wire";
    const cd = name === "wire" ? 0.93 + 0.07 * Math.sin(t * 8.3) * Math.sin(t * 3.1) : 0;
    lerpK(L3.candle, 2.3 * cd, !inn);
    H2.candleF.v = cd;
    H2.candleF.face();
    L3.redQ.p.set(cl11(c.x + 8, 10, 57), 2.6, 75);
    L3.coolQ.p.set(c.x + (cam.matrixWorld.elements[8] < 0 ? 3.2 : -3.2), 6.2, 58.5);
    lerpK(L3.coolQ, name === "wire" ? 17 : 0, !inn);
    lerpK(L3.redQ, name === "wire" ? 5 : 0, !inn);
    lerpK(L3.fireE, name === "wire" ? 270 * (0.9 + 0.1 * Math.sin(t * 1.9) * Math.sin(t * 4.3 + 1) + 0.05 * Math.sin(t * 11.3)) : 0, !inn || c.z > 50);
    if (H2.hred) H2.hred.visible = name === "low";
    const lo = name === "low", w1 = (lo ? 0.92 + 0.08 * Math.sin(t * 7.7) * Math.sin(t * 2.9) : 0) * (wkk += ((capW ? caps.breach : 1) - wkk) * (1 - Math.exp(-dt * (capW && caps.breach < 0.5 ? 40 : 9))));
    ["w0", "w1", "w2"].forEach((k, i) => {
      lerpK(L3[k], 2.5 * w1 * (1 + 0.75 * water.k), inn);
      H2.lw[i].v = w1;
      H2.lw[i].face();
    });
    lerpK(L3.top, lo && H2.hole?.visible ? api.TOPK : 0, inn);
    lerpK(L3.topR, H2.hole?.visible ? api.TOPR : 0, inn && c.z < 46);
    for (const [k, l] of [["hatch", "a0"], ["breach", "a1"]]) {
      const q = caps.on && name !== "sun" ? caps[k] * fk : 0;
      lerpK(L3[l], 1.15 * q, true);
      H2.cap[k].lg.v = caps.on && name !== "sun" ? fk : 0;
      H2.cap[k].lg.face();
    }
    lerpK(L3.hatR, lo ? 1.5 * (0.85 + 0.15 * Math.sin(t * 2.1)) : 0, inn && !(H2.hole?.visible && c.z > 22));
    if (quayF > 0) {
      quayF *= Math.exp(-dt * 8);
      L3.gflash.k = 700 * quayF;
      L3.gflash.on = quayF > 0.02;
      if (quayF < 0.02) {
        quayF = 0;
        const [x, y, z] = GUN3;
        L3.gflash.p.set(x + 2.1, y + 1.2, z);
      }
    }
    if (!gun2.shown) {
      L3.gfire.on = L3.gcrew.on = false;
      if (!quayF) L3.gflash.on = false;
    }
    lerpK(L3.nw, 3.2, name === "sun" && c.x < -200);
    lerpK(L3.sunS, 5, name === "sun" && inn);
    if (cfg?.ch4) night4();
  }
  function night4() {
    for (const k of ["w0", "w1", "w2", "a0", "a1", "hatR", "top", "topR"]) L3[k].on = false;
    for (const l of H2.lw || []) {
      l.v = 0;
      if (l.box) l.box.visible = false;
    }
    for (const k in H2.cap || {}) {
      H2.cap[k].lg.v = 0;
    }
    const q = E.TH4?.()?.dawnK ?? 1;
    L3.dawnB.k *= 0.16 * q;
    L3.dawnS.k *= 0.75 * q;
    L3.sunS.k *= 0.1 * q;
  }
  return { api, state, update, key: api.key };
}

// src/props/ch4wall.js
var WX2 = WALL ?? 0.45;
var HOLE = [WX2, 0.86, 33.9];
var PILE4 = [5.75, 0, 36.95];
var CRATE4 = [6.45, 0, 33.75];
var { sm: sm10, cl: cl12, rnd: rnd5, geo: geo5 } = ch3geo_exports;
function makeWall4(E, K2) {
  const { root, mesh: mesh2, grp, prop, L4 } = K2, { ctx, fx } = E, H2 = {};
  const once = (n, f) => H2[n] || (H2[n] = f());
  const row = () => once("row", () => {
    const g = grp(root), M = new Mesh3();
    stack3(M, 7.78, 33.5, 8.45, 38.5, 0, 0.84, 811, 1, { taper: 0.06, topMiss: 0.1 });
    mesh2(geo5(M), prop, g, "row4");
    return g;
  });
  const gap = () => once("gap", () => {
    const g = grp(root), M = new Mesh3();
    stack3(M, 6.95, 50.95, 7.75, 51.62, 0, 0.42, 821, 1, { taper: 0, topMiss: 0 });
    stack3(M, 10.25, 51.75, 11.5, 52, 0, 0.02, 822, 1, {});
    stack3(M, 10.3, 51.72, 11.75, 53.4, 0, 0.62, 823, 1, { taper: 0.1, topMiss: 0.12 });
    mesh2(geo5(M), prop, g, "gap4");
    return g;
  });
  const inHole = (z, y, k = 1) => {
    const a = (z - HOLE[2]) / (0.74 * k), b = (y - 0.8) / (0.86 * k), n = 0.1 * Math.sin(z * 9.1 + y * 5) + 0.07 * Math.sin(y * 13 + z * 3);
    return a * a + b * b < 1 + n && y < 1.72;
  };
  const hashB = (a, b) => {
    const s = Math.sin(a * 127.1 + b * 311.7) * 43758.5453;
    return s - Math.floor(s);
  };
  const bricks = (M, pick, seed) => {
    const h = 0.077, x0 = WX2 - 0.02;
    for (let j = 0; j < 54; j++) {
      const y = j * h, r0 = rnd5(seed + j * 977), wob = 0.42 * fbm2(y * 1.15, 3.7, seed, 3) + 0.16 * r0();
      let z = 30.62 - j % 2 * 0.13 - 0.04 * r0(), i = 0;
      while (z < 36.75) {
        const r = rnd5(seed + j * 977 + ++i * 31), l = 0.2 + 0.075 * r() * (r() < 0.22 ? -1.4 : 1), zc = z + l / 2, yc = y + h / 2, ed = Math.min(edgeZ(yc) + (r0() - 0.5) * 0.16 - zc, zc - 30.62 - wob);
        const q = inHole(zc, yc);
        if (ed > 0 && pick(q, zc, yc, r)) {
          const rim = !q && inHole(zc, yc, 1.26), u = r(), t = 0.7 + 0.46 * r(), soot = 0.62 * Math.exp(-(((zc - HOLE[2] + 0.15) / (0.75 + 0.35 * Math.max(0, yc - 1.7))) ** 2)) * sm10(1.35, 2, yc) * (1 - sm10(2.5, 3.9, yc)) + 0.34 * sm10(0.6, 0.74, fbm2(zc * 0.9 + 5, yc * 0.8, seed, 3)), k = t * (1 - soot) * (rim ? 1.18 : 1), low = 1 - sm10(0.1, 1, yc);
          const base = u < 0.46 ? [0.33, 0.216, 0.166] : u < 0.8 ? [0.262, 0.24, 0.208] : u < 0.91 ? [0.15, 0.138, 0.13] : [0.36, 0.342, 0.31];
          M.mat({ a: "render", b: rim ? "broken" : "plaster", blend: rim ? 0.42 : u > 0.91 ? 0.55 : 0.1 + 0.34 * r() * r(), grime: 0.46 + 0.24 * r() + 0.3 * soot, dust: 0.22 + 0.35 * low + (rim ? 0.2 : 0), tint: base.map((c2) => c2 * k) });
          const o = 0.024 * (r() - 0.42) * (r() < 0.25 ? 1.6 : 0.8) + (rim ? 0.022 * (r() - 0.3) : 0), jt = rim ? 0.11 : r() < 0.18 ? 0.032 : 0.01, cx = x0 + 0.107, c = [cx, yc, zc], a = [-0.107, -h / 2 + 4e-3, -l / 2 + 5e-3], b = [0.108 + o, h / 2 - 6e-3, l / 2 - 7e-3];
          if (r() < (rim ? 0.5 : 0.08)) b[2] -= l * (0.12 + 0.22 * r());
          {
            const u0 = M.uv.n, du = hashB(j, i) * 3.7, dv = hashB(i + 9, j + 31) * 3.1;
            M.xf(TRS2(...c, (r() - 0.5) * jt, (r() - 0.5) * jt, (r() - 0.5) * jt * 0.6), () => M.box(a, b, { bev: 5e-3, skip: "x-" }));
            for (let q2 = u0; q2 < M.uv.n; q2 += 2) {
              M.uv.a[q2] += du;
              M.uv.a[q2 + 1] += dv;
            }
          }
        }
        z += l;
      }
    }
  };
  const edgeZ = (y) => 36.55 - 0.42 * fbm2(y * 0.9 + 2, 7.1, 31, 3) - 0.12 * fbm2(y * 4.1, 1.7, 32, 2);
  const mortX = (z, y) => {
    const a = fbm2(z * 0.85 + 3.1, y * 2.3, 21, 3), b = fbm2(z * 5.2, y * 9.5, 22, 3), sm22 = sm10(0.52, 0.7, a * 0.72 + b * 0.3);
    return WX2 - 0.02 + 0.198 + 0.012 * (b - 0.5) + 0.034 * sm22 * (0.45 + 0.75 * b);
  };
  const mortar = (M, on) => {
    const c = 0.062, z0 = 30.8, nz2 = Math.ceil((36.6 - z0) / c), ny = Math.ceil(4.12 / c), id = /* @__PURE__ */ new Map();
    M.mat({ a: "plaster", b: "dirt", blend: 0.46, grime: 0.66, dust: 0.1, tint: [0.27, 0.255, 0.226] });
    const V11 = (i, j) => {
      const k = j * 1e3 + i;
      let v = id.get(k);
      if (v === void 0) {
        const z = z0 + i * c + c * 0.6 * (fbm2(i * 0.9, j * 0.9, 23, 2) - 0.5), y = Math.max(0, j * c + c * 0.6 * (fbm2(i * 0.9, j * 0.9, 24, 2) - 0.5)), e = 0.03, x = mortX(z, y), gz = (mortX(z + e, y) - mortX(z - e, y)) / (2 * e), gy = (mortX(z, y + e) - mortX(z, y - e)) / (2 * e), t = 0.8 + 0.5 * fbm2(z * 2.1, y * 2.1, 25, 2) - 0.3 * (1 - sm10(0.1, 0.8, y));
        v = M.v(x, y, z, 1, -gy, -gz, -z, y, x < WX2 + 0.186 ? 0.55 : 0.95, { tint: [0.27, 0.255, 0.226].map((q) => q * t) });
        id.set(k, v);
      }
      return v;
    };
    for (let j = 0; j < ny; j++) for (let i = 0; i < nz2; i++) {
      const z = z0 + (i + 0.5) * c, y = (j + 0.5) * c;
      if (inHole(z, y, 1.02) !== on || z > edgeZ(y) - 0.1) continue;
      M.quad(V11(i, j), V11(i, j + 1), V11(i + 1, j + 1), V11(i + 1, j));
    }
  };
  const moundY = (x, z) => {
    const u = (x - WX2 - 0.75) / (x < WX2 + 0.75 ? 0.85 : 1.25), v = (z - HOLE[2] + 0.1) / 1.25, d = u * u + v * v, e = fbm2(x * 1.9 + 3, z * 1.9, 1, 3);
    return Math.max(-0.03, 0.205 * Math.exp(-d * 1.25) * (0.62 + 0.85 * e) - 0.03 + 0.03 * (fbm2(x * 6, z * 6, 4, 2) - 0.5));
  };
  const blobs = (L) => {
    const P2 = [], U = [], I = [];
    for (const [x, z, R2] of L) {
      const b = P2.length / 3, N = 3;
      for (let j = 0; j <= N; j++) for (let i = 0; i <= N; i++) {
        const px = x + (i / N * 2 - 1) * R2, pz = z + (j / N * 2 - 1) * R2;
        P2.push(px, Math.max(0, moundY(px, pz)) + 8e-3, pz);
        U.push(i / N, j / N);
      }
      for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {
        const q2 = b + j * (N + 1) + i;
        I.push(q2, q2 + N + 1, q2 + N + 2, q2, q2 + N + 2, q2 + 1);
      }
    }
    const q = new BufferGeometry();
    q.setAttribute("position", new Float32BufferAttribute(P2, 3));
    q.setAttribute("uv", new Float32BufferAttribute(U, 2));
    q.setIndex(I);
    q.computeVertexNormals();
    const m = new MeshBasicNodeMaterial({ transparent: true, depthWrite: false });
    m.name = "blob4";
    m.polygonOffset = true;
    m.polygonOffsetFactor = -2;
    m.colorNode = vec3(4e-3, 35e-4, 3e-3);
    m.opacityNode = smoothstep(1, 0.3, uv$1().sub(0.5).length().mul(2)).mul(0.62);
    const o = new Mesh(q, m);
    o.name = "c4_blob";
    o.renderOrder = 1;
    return o;
  };
  const patch = () => once("patch", () => {
    const g = grp(root), a = new Mesh3(), b = new Mesh3(), c = new Mesh3(), r = rnd5(77);
    bricks(a, (q) => !q, 501);
    bricks(b, (q) => q, 501);
    mortar(a, false);
    mortar(b, true);
    {
      const nx = 30, nz2 = 34, X0 = WX2 + 0.04, X1 = WX2 + 2.15, Z0 = HOLE[2] - 1.55, Z1 = HOLE[2] + 1.45, I = [];
      c.mat({ a: "dirt", b: "rubble", blend: 0.45, grime: 0.45, dust: 0.45, tint: [0.4, 0.385, 0.355] });
      for (let j = 0; j <= nz2; j++) for (let i = 0; i <= nx; i++) {
        const x = X0 + (X1 - X0) * i / nx, z = Z0 + (Z1 - Z0) * j / nz2, y = moundY(x, z), e = 0.05, gx = (moundY(x + e, z) - moundY(x - e, z)) / (2 * e), gz = (moundY(x, z + e) - moundY(x, z - e)) / (2 * e);
        I.push(y);
        c.v(x, y, z, -gx, 1, -gz, x, z, 1);
      }
      for (let j = 0; j < nz2; j++) for (let i = 0; i < nx; i++) {
        const q = j * (nx + 1) + i;
        if (Math.max(I[q], I[q + 1], I[q + nx + 1], I[q + nx + 2]) < -0.012) continue;
        c.quad(q, q + nx + 1, q + nx + 2, q + 1);
      }
      const SB = [], SR = { brick: 0.19, bat: 0.14, stone: 0.24, wall: 0.62, big: 0.52, flake: 0.13 }, on = (k, x, z, dy, o) => {
        if (SR[k]) SB.push([x, z, SR[k] * (o.s ?? 1)]);
        return put(c, k, x, Math.max(0, moundY(x, z)) + dy, z, r, o);
      }, near = (R2, p = 0.6) => {
        const a2 = r() * 6.283, d = Math.pow(r(), p) * R2;
        return [WX2 + 0.8 + Math.cos(a2) * d * (Math.cos(a2) < 0 ? 0.6 : 1.05), HOLE[2] - 0.05 + Math.sin(a2) * d];
      };
      on("wall", WX2 + 1.12, HOLE[2] - 0.62, 0.05, { s: 0.8, yaw: 0.5, rx: -1.3, rz: 0.12, c: 0.92 });
      on("wall", WX2 + 1.02, HOLE[2] + 0.72, 0.03, { s: 0.62, yaw: 2.2, rx: -1.45, rz: -0.1, c: 0.88 });
      on("big", WX2 + 0.62, HOLE[2] + 1.02, 0.03, { s: 0.7, c: 0.9 });
      for (let i = 0; i < 64; i++) {
        const [x, z] = near(1.12);
        on(r() < 0.42 ? "brick" : "bat", x, z, 2e-3 + 0.02 * r(), { s: 0.92 + 0.16 * r(), tilt: 0.34, c: 0.86 });
      }
      for (let i = 0; i < 30; i++) {
        const [x, z] = near(1.4, 0.75);
        on(r() < 0.8 ? "stone" : "flake", x, z, 4e-3, { s: 0.3 + 0.75 * r() * r(), tilt: 0.4, c: 0.92 });
      }
      for (let i = 0; i < 26; i++) {
        const [x, z] = near(1.55, 0.7);
        on("grit", x, z, 1e-3, { s: 0.7 + 0.5 * r(), tilt: 0.05, c: 0.92 });
      }
      g.add(blobs(SB));
    }
    g.userData = { a: mesh2(geo5(a), prop, g, "patch4"), b: mesh2(geo5(b), prop, g, "patch4b"), c: mesh2(geo5(c), prop, g, "rub4") };
    return g;
  });
  const uGl = uniform(1);
  const haze2 = () => once("haze", () => {
    const g = grp(root);
    [[-3.3, 3.4, 2.9, 0.86, 0], [-1.35, 2.7, 2.3, 0.42, 0.37]].forEach(([x, w, h, al, o], i) => {
      const m = new MeshBasicNodeMaterial({ transparent: true, depthWrite: false });
      m.name = "haze4" + i;
      m.fog = false;
      const u = uv$1(), p = u.sub(0.5).mul(2), n = texture(MACRO, u.mul(vec2(0.34, 0.26)).add(vec2(time.mul(0.011).add(o), time.mul(-7e-3)))).g, n2 = texture(MACRO, u.mul(vec2(0.9, 0.7)).add(vec2(time.mul(-0.021), o))).g;
      const f = smoothstep(1, 0.35, p.x.abs()).mul(smoothstep(1, 0.25, p.y.abs()));
      m.colorNode = vec3(0.5, 0.6, 0.73).mul(n.mul(0.55).add(n2.mul(0.35)).add(0.42)).mul(smoothstep(-1.1, 0.5, p.y).mul(0.65).add(0.35)).mul(uGl);
      m.opacityNode = f.mul(al).mul(smoothstep(0.18, 0.62, n.mul(0.65).add(n2.mul(0.35))).mul(0.45).add(0.55));
      const q = new Mesh(new PlaneGeometry(w, h), m);
      q.position.set(x, h / 2 - 0.35, HOLE[2]);
      q.rotation.y = Math.PI / 2;
      q.renderOrder = 2 + i;
      q.name = "c4_haze" + i;
      g.add(q);
    });
    return g;
  });
  const NL = 9;
  const sacks = () => once("sacks", () => {
    const g = grp(root), P2 = [];
    for (let i = 0; i < NL; i++) {
      const M = new Mesh3(), y = 0.02 + i * 0.165, w = [1.5, 1.55, 1.6, 1.58, 1.5, 1.4, 1.25, 1, 0.8][i];
      loose3(M, i % 2 ? [[WX2 + 0.42, HOLE[2] - w * 0.28, Math.PI / 2 + 0.04], [WX2 + 0.44, HOLE[2] + w * 0.28, Math.PI / 2 - 0.05]] : [[WX2 + 0.42, HOLE[2] - w * 0.44, Math.PI / 2 - 0.06, { L: 0.62 }], [WX2 + 0.45, HOLE[2] + 0.02, Math.PI / 2 + 0.03], [WX2 + 0.41, HOLE[2] + w * 0.44, Math.PI / 2 + 0.08, { L: 0.62 }]], y, 840 + i, 1, { L: i % 2 ? w * 0.6 : 0.66, W: 0.42, H: 0.18, load: 0.35 });
      P2.push(mesh2(geo5(M), prop, g, "lay4_" + i));
    }
    g.userData.P = P2;
    return g;
  });
  const pile2 = () => once("pile", () => {
    const g = grp(root), P2 = [];
    for (let i = 0; i < 9; i++) {
      const M2 = new Mesh3(), l = Math.floor(i / 3);
      loose3(M2, [[PILE4[0] + (l % 2 ? 0.06 : -0.04), PILE4[2] - 0.42 + i % 3 * 0.42, (l % 2 ? 0.1 : -0.07) + (i % 3 - 1) * 0.05]], l * 0.165, 870 + i, 1, { L: 0.8, W: 0.44, H: 0.18, load: 0.3 });
      P2.push(mesh2(geo5(M2), prop, g, "pil4_" + i));
    }
    const M = new Mesh3();
    crate3(M, CRATE4[0], 0, CRATE4[2], 0.62, 0.36, 0.4, 0.2, 0.34);
    {
      const st = { a: "paint", b: "rust", blend: 0.12, grime: 0.3, dust: 0.1, tint: [0.13, 0.135, 0.14] };
      M.mat(st);
      for (let i = 0; i < 5; i++) M.xf(TRS2(CRATE4[0] - 0.2 + i * 0.095, 0.335, CRATE4[2] + 0.02 * (i % 2), 0.2 + (i - 2) * 0.05, 0.1 * (i % 2 ? 1 : -1), (i - 2) * 0.05), () => M.box([-0.016, -0.02, -0.034], [0.016, 0.115, 0.034], { bev: 5e-3, seg: 0.05 }));
      M.xf(TRS2(CRATE4[0] - 0.38, 0.018, CRATE4[2] + 0.27, 0.7, 0, 0), () => M.box([-0.034, 0, -0.1], [0.034, 0.03, 0.1], { bev: 5e-3, seg: 0.05 }));
      M.xf(TRS2(CRATE4[0] - 0.47, 0.018, CRATE4[2] + 0.1, -0.4, 0, 0), () => M.box([-0.034, 0, -0.1], [0.034, 0.03, 0.1], { bev: 5e-3, seg: 0.05 }));
    }
    mesh2(geo5(M), prop, g, "crate4");
    g.userData.P = P2;
    return g;
  });
  const CUTC = uniform(new Vector3());
  let chalkM = null;
  const chalkMat = () => {
    if (chalkM) return chalkM;
    const W = 512, Hh = 64, cv = document.createElement("canvas");
    cv.width = W;
    cv.height = Hh;
    const q = cv.getContext("2d"), I = q.createImageData(W, Hh), r = rnd5(91), g = [];
    for (let i = 0; i < 90 * 14; i++) g.push(r());
    const nz2 = (x, y) => {
      const X2 = Math.floor(x), Y = Math.floor(y), a = x - X2, b = y - Y, h = (i, j) => g[(j % 14 + 14) % 14 * 90 + (i % 90 + 90) % 90];
      return (h(X2, Y) * (1 - a) + h(X2 + 1, Y) * a) * (1 - b) + (h(X2, Y + 1) * (1 - a) + h(X2 + 1, Y + 1) * a) * b;
    };
    for (let y = 0; y < Hh; y++) for (let x = 0; x < W; x++) {
      const v = (y + 0.5) / Hh * 2 - 1, e = 1 - Math.abs(v) ** 2.4, n = 0.5 * nz2(x * 0.17, y * 0.42) + 0.32 * nz2(x * 0.045, y * 0.85 + 5) + 0.3 * r(), a = cl12((n - 0.5 + (e - 1) * 0.62 + 0.12) * 5.5);
      const o = (y * W + x) * 4;
      I.data[o] = I.data[o + 1] = I.data[o + 2] = 255;
      I.data[o + 3] = 255 * a * Math.min(1, x / 14, (W - x) / 26);
    }
    q.putImageData(I, 0, 0);
    const t = new CanvasTexture(cv);
    t.anisotropy = 4;
    chalkM = new MeshStandardNodeMaterial({ color: 13617851, map: t, transparent: true, depthWrite: false, roughness: 1, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 });
    chalkM.name = "chalk4";
    chalkM.opacityNode = float(1).sub(step(positionWorld.z.sub(CUTC.x).div(0.128).abs(), 1).mul(step(positionWorld.y.sub(CUTC.y).div(0.046).abs(), 1)).mul(CUTC.z));
    return chalkM;
  };
  const crossG = (s) => {
    const P2 = [], U = [], Nn = [], X2 = [], r = rnd5(900 + s), one = (a, b) => {
      const n = 30, o = P2.length / 3, dz = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dz, dy), ph = r() * 6;
      for (let i = 0; i <= n; i++) {
        const t = i / n, w = 0.019 + 4e-3 * Math.sin(t * 5 + ph), bow = 0.01 * Math.sin(t * 3.14) + 3e-3 * Math.sin(t * 9 + ph), z = a[0] + dz * t - dy / l * bow, y = a[1] + dy * t + dz / l * bow;
        for (const k of [-1, 1]) {
          P2.push(0, y + dz / l * w * k, z - dy / l * w * k);
          U.push(t, (k + 1) / 2);
          Nn.push(1, 0, 0);
        }
        if (i < n) {
          const v = o + i * 2;
          X2.push(v, v + 1, v + 2, v + 1, v + 3, v + 2);
        }
      }
    };
    one([-0.17, 0.19], [0.16, -0.18]);
    one([0.18, 0.17], [-0.15, -0.2]);
    const g = new BufferGeometry();
    g.setAttribute("position", new Float32BufferAttribute(P2, 3));
    g.setAttribute("uv", new Float32BufferAttribute(U, 2));
    g.setAttribute("normal", new Float32BufferAttribute(Nn, 3));
    g.setIndex(X2);
    return g;
  };
  const cross4 = (i) => once("x" + i, () => {
    const g = grp(root), mt = chalkMat();
    mt.side = DoubleSide;
    const m = new Mesh(crossG(i), mt);
    m.name = "x4_" + i;
    m.receiveShadow = true;
    m.renderOrder = 3;
    g.add(m);
    g.userData.m = m;
    g.userData.n = m.geometry.index.count;
    return g;
  });
  const live = () => once("live", () => {
    const g = grp(root), b = grp(g), M = new Mesh3(), D7 = new Mesh3();
    M.mat({ a: "render", b: "plaster", blend: 0.12, grime: 0.5, dust: 0.25, tint: [0.34, 0.215, 0.16] });
    M.box([-0.24, -0.034, -0.115], [4e-3, 0.034, 0.115], { bev: 6e-3, seg: 0.5 });
    mesh2(geo5(M), prop, b, "live4");
    const r = rnd5(33), P2 = [];
    for (let i = 0; i <= 26; i++) {
      const a = i / 26 * 6.283;
      P2.push([Math.cos(a) * (0.145 + 0.018 * Math.sin(a * 5 + 1) + 0.01 * r()), Math.sin(a) * (0.058 + 0.01 * Math.sin(a * 4) + 8e-3 * r())]);
    }
    const dk = new MeshBasicNodeMaterial({ color: 131586 });
    dk.name = "dark4";
    const sh = new Shape(P2.map((p) => new Vector2(p[0], p[1]))), o = new Mesh(new ShapeGeometry(sh), dk);
    o.rotation.y = Math.PI / 2;
    o.position.x = 25e-4;
    g.add(o);
    g.userData = { b, o };
    return g;
  });
  const T = { s: "off", bulge: 0, n: 0, pn: 0 };
  const plugHide = (v) => {
    const P2 = ctx.world?.grp?.plug;
    if (P2) {
      for (const m of P2) if (m) m.visible = !v;
    }
  };
  let tg = null;
  const trim = (v) => {
    if (!tg) {
      if (!v) return;
      const m = E.scene?.getObjectByName?.("props1") || (() => {
        let r = root;
        while (r.parent) r = r.parent;
        return r.getObjectByName("props1");
      })();
      if (!m?.geometry?.index) return;
      const g0 = m.geometry, P2 = g0.attributes.position, I = g0.index, K3 = [];
      for (let i = 0; i < I.count; i += 3) {
        let x = 0, y = 0, z = 0;
        for (let j = 0; j < 3; j++) {
          const q = I.getX(i + j);
          x += P2.getX(q) / 3;
          y += P2.getY(q) / 3;
          z += P2.getZ(q) / 3;
        }
        if (x < 1.05 && y > 0.1 && y < 1.6 && z > 33.2 && z < 34.8) continue;
        K3.push(I.getX(i), I.getX(i + 1), I.getX(i + 2));
      }
      const g1 = new BufferGeometry();
      for (const k in g0.attributes) g1.setAttribute(k, g0.attributes[k]);
      g1.setIndex(K3);
      g1.boundingSphere = g0.boundingSphere;
      g1.boundingBox = g0.boundingBox;
      tg = { m, g0, g1 };
    }
    if (tg.m.geometry === tg.g0 || tg.m.geometry === tg.g1) tg.m.geometry = v ? tg.g1 : tg.g0;
  };
  const api = {
    H: H2,
    HOLE,
    WX: WX2,
    row(v = true) {
      if (v || H2.row) row().visible = v;
    },
    gap(v = true) {
      if (v || H2.gap) gap().visible = v;
    },
    // 'whole' 补得好好的 | 'hole' 倒了 | 'off'
    patch(s) {
      T.s = s;
      trim(s !== "off");
      if (s === "hole" || H2.haze) haze2().visible = s === "hole";
      {
        const off = s !== "off";
        if (off || T.pk) ctx.physics?.setGroup?.("plug", !off);
        T.pk = off;
      }
      if (s === "off") {
        if (H2.patch) H2.patch.visible = false;
        return;
      }
      const g = patch();
      g.visible = true;
      g.userData.a.visible = true;
      g.userData.b.visible = s === "whole";
      g.userData.b.position.set(0, 0, 0);
      g.userData.b.rotation.set(0, 0, 0);
      g.userData.b.rotation.z = 0;
      g.userData.c.visible = s === "hole";
      plugHide(true);
    },
    /* 往屋里倒:k 0→1 */
    topple(k) {
      if (H2.patch) {
        const b = H2.patch.userData.b;
        b.position.x = 0.16 + k * 0.95;
        b.position.y = -k * 0.62;
        b.rotation.z = -0.05 - k * 1.15;
      }
    },
    bulge(k) {
      if (H2.patch) {
        H2.patch.userData.b.position.x = k * 0.16;
        H2.patch.userData.b.rotation.z = -k * 0.05;
      }
    },
    sacks(n) {
      if (!n && !H2.sacks) return;
      T.n = n;
      sacks().visible = true;
      H2.sacks.userData.P.forEach((m, i) => m.visible = i < n);
    },
    get layers() {
      return T.n;
    },
    NL,
    get open() {
      return T.s === "hole" ? 1 - 0.082 * T.n : 0;
    },
    set glow(v) {
      uGl.value = v;
    },
    /* 罗三斤那挺机枪底下垫的两层粮包 */
    rest(on = true) {
      if (!on && !H2.rest) return;
      once("rest", () => {
        const g = grp(root), M = new Mesh3();
        stack3(M, 3.1, 33.66, 3.52, 34.42, 0.05, 0.36, 837, 1, { taper: 0.04, topMiss: 0 });
        mesh2(geo5(M), prop, g, "rest4");
        return g;
      }).visible = on;
    },
    pile(n) {
      if (n == null) {
        if (H2.pile) H2.pile.visible = false;
        return;
      }
      T.pn = n;
      pile2().visible = true;
      H2.pile.userData.P.forEach((m, i) => m.visible = i < n);
    },
    get piled() {
      return T.pn;
    },
    cross(i, z, y, k = 1, x = WX2) {
      if (k <= 0) {
        if (H2["x" + i]) H2["x" + i].visible = false;
        return;
      }
      const g = cross4(i);
      g.visible = true;
      g.position.set(x + 4e-3, y, z);
      g.userData.m.geometry.setDrawRange(0, Math.floor(g.userData.n * cl12(k) / 3) * 3);
    },
    live(z, y, k, x = WX2) {
      CUTC.value.set(z, y, k > 0.02 ? 1 : 0);
      if (k == null) {
        if (H2.live) H2.live.visible = false;
        return;
      }
      const g = live();
      g.visible = true;
      g.position.set(x, y, z);
      g.userData.b.position.x = k * 0.26;
      g.userData.b.rotation.y = k * 0.12 * Math.sin(k * 9);
      g.userData.o.visible = k > 0.02;
    },
    reset() {
      for (const k in H2) if (H2[k]?.isObject3D) H2[k].visible = false;
      T.s = "off";
      T.n = T.pn = 0;
    }
  };
  const hold = () => {
    const q = ctx.play?.v3?.T?.sack;
    if (!q || q.userData.c4) return;
    q.userData.c4 = true;
    q.geometry = heldSack3();
  };
  return { api, update() {
    hold();
    if (T.s !== "off") plugHide(true);
  } };
}

// src/props/ch4out.js
var V8 = Vector3;
var { PI: PI12, cl: cl13, sm: sm11, lerp: lerp8, geo: geo6, rnd: rnd6 } = ch3geo_exports;
var FH9 = FH;
var RAILZ = 112.42;
var MAN = [5.5, 0.7, 112.78];
var WEST4 = [42, 47.3, 51.3];
var SRCH = [-74, 10.5, 92];
var CHIM = [-33, 37.2];
var DIG = [-26.5, 46.6];
var FAR6 = [-51.6, 7.3, -28.2];
var SILL6 = [NW3[0] - 0.2, FH9 + 0.735, NW3[2] + 0.74];
function oldBrick(M, hx, hy, hz, q, { red = true, near = true } = {}) {
  const R2 = q(), sd = q() * 90, rd = Math.min(hx, hy, hz) * (0.18 + 0.2 * q()), H2 = [hx, hy, hz], u0 = 0.24 * (q() * 10 | 0), v0 = 0.27 * (q() * 8 | 0), t = 0.72 + 0.62 * q(), tint = (red ? [0.31, 0.209, 0.16] : [0.236, 0.214, 0.185]).map((v) => v * t), C2 = [];
  for (let i = 0, n = near ? 2 + (R2 * 2 | 0) : 1; i < n; i++) {
    const d = [0, 1, 2].map((k) => (q() < 0.5 ? -1 : 1) * (0.35 + q())), l = Math.hypot(...d), n2 = d.map((v) => v / l);
    C2.push([n2, (Math.abs(n2[0]) * hx + Math.abs(n2[1]) * hy + Math.abs(n2[2]) * hz) * (0.6 + 0.24 * q())]);
  }
  const P2 = (p) => {
    const c = p.map((v, k) => cl13(v, -H2[k] + rd, H2[k] - rd)), e = p.map((v, k) => v - c[k]), l = Math.hypot(...e);
    let o = l > 1e-6 ? c.map((v, k) => v + e[k] / l * rd) : p.slice(), cut = 0;
    const dn = 0.01 * (fbm2(o[0] * 22 + sd, o[1] * 22 + o[2] * 13, sd, 3) - 0.5) + 4e-3 * (fbm2(o[0] * 75, o[1] * 75 + o[2] * 50 + sd, sd + 3, 2) - 0.5);
    o = o.map((v, k) => v * (1 + dn / H2[k] * 0.8));
    for (const [n, d] of C2) {
      const a = o[0] * n[0] + o[1] * n[1] + o[2] * n[2] - d + 0.01 * (fbm2(o[0] * 40 + sd, o[1] * 40 + o[2] * 31, sd + 7, 2) - 0.5);
      if (a > 0) {
        o = o.map((v, k) => v - n[k] * a);
        cut = 1;
      }
    }
    return [o, cut];
  };
  M.mat({ a: "render", b: "broken", blend: 0, grime: 0.5, dust: 0.26, tint });
  for (let k = 0; k < 3; k++) for (const s of [-1, 1]) {
    const a = (k + 1) % 3, b = (k + 2) % 3, nu = near ? Math.max(3, Math.min(7, Math.round(H2[a] / 0.011))) : 2, nv = near ? Math.max(3, Math.min(6, Math.round(H2[b] / 0.011))) : 2, id = [];
    const at2 = (u, v) => {
      const p = [0, 0, 0];
      p[k] = s * H2[k];
      p[a] = u * H2[a];
      p[b] = v * H2[b];
      return P2(p);
    };
    for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) {
      const u = i / nu * 2 - 1, v = j / nv * 2 - 1, e = 0.12, [p, cut] = at2(u, v), A = at2(Math.min(1, u + e), v)[0], B = at2(Math.max(-1, u - e), v)[0], D7 = at2(u, Math.min(1, v + e))[0], E = at2(u, Math.max(-1, v - e))[0], x = A.map((q2, z) => q2 - B[z]), y = D7.map((q2, z) => q2 - E[z]);
      const n = [x[1] * y[2] - x[2] * y[1], x[2] * y[0] - x[0] * y[2], x[0] * y[1] - x[1] * y[0]].map((v2) => v2 * s), l = Math.hypot(...n) || 1, ed = Math.max(Math.abs(u), Math.abs(v));
      const lu = k === 0 ? v : k === 1 ? v : u, lv = k === 0 ? u : k === 1 ? u : v;
      id.push(M.v(p[0], p[1], p[2], n[0] / l + (ed > 0.9 ? p[0] / H2[0] * 0.35 : 0), n[1] / l + (ed > 0.9 ? p[1] / H2[1] * 0.35 : 0), n[2] / l + (ed > 0.9 ? p[2] / H2[2] * 0.35 : 0), u0 + k * 0.31 + lu * (k === 0 ? hz : hx) * 2.6, v0 + k * 0.17 + lv * (k === 1 ? hz : hy) * 2.6, cut ? 0.94 : 0.82, { blend: cut ? 0.8 : 0.16, tint: cut ? tint.map((q2) => q2 * 1.18) : tint }));
    }
    for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) {
      const o = j * (nu + 1) + i, Q = [id[o], id[o + 1], id[o + nu + 2], id[o + nu + 1]];
      s > 0 ? M.quad(...Q) : M.quad(Q[3], Q[2], Q[1], Q[0]);
    }
  }
}
function cutBoxes(g0, B) {
  const at2 = Object.entries(g0.attributes), ix = g0.index, n = ix ? ix.count : g0.attributes.position.count, out = at2.map(() => []), I = [];
  let nv = 0;
  const raw = at2.map(([, a]) => a.isInterleavedBufferAttribute ? [a.data.array, a.data.stride, a.offset] : [a.array, a.itemSize, 0]), vtx = (i) => at2.map(([, a], q) => {
    const [A, st, of] = raw[q], v = [];
    for (let k = 0; k < a.itemSize; k++) v.push(A[i * st + of + k]);
    return v;
  }), pi = at2.findIndex((q) => q[0] === "position"), emit = (v) => {
    v.forEach((q, k) => out[k].push(...q));
    return nv++;
  };
  const map = /* @__PURE__ */ new Map(), keep2 = (i) => {
    let j = map.get(i);
    if (j === void 0) {
      j = emit(vtx(i));
      map.set(i, j);
    }
    return j;
  }, mixv = (a, b, t) => a.map((q, k) => q.map((x, c) => x + (b[k][c] - x) * t)), P2 = g0.attributes.position;
  const split = (poly, ax, at0, sg) => {
    const inn = [], ou = [], m = poly.length;
    for (let i = 0; i < m; i++) {
      const a = poly[i], b = poly[(i + 1) % m], da = (a[pi][ax] - at0) * sg, db = (b[pi][ax] - at0) * sg;
      (da >= 0 ? inn : ou).push(a);
      if (da * db < 0) {
        const q = mixv(a, b, da / (da - db));
        inn.push(q);
        ou.push(q);
      }
    }
    return [inn, ou];
  };
  const fan = (p) => {
    if (p.length < 3) return;
    const j = p.map(emit);
    for (let i = 1; i < j.length - 1; i++) I.push(j[0], j[i], j[i + 1]);
  };
  for (let t = 0; t < n; t += 3) {
    const a = [0, 1, 2].map((k) => ix ? ix.getX(t + k) : t + k), ys = a.map((i) => P2.getY(i)), zs = a.map((i) => P2.getZ(i)), y0 = Math.min(...ys), y1 = Math.max(...ys), z0 = Math.min(...zs), z1 = Math.max(...zs);
    const b = B.find((q) => z0 < q.z1 && z1 > q.z0 && y0 < q.y1 && y1 > q.y0);
    if (!b) {
      I.push(...a.map(keep2));
      continue;
    }
    let p = a.map(vtx), o;
    for (const [ax, v, s] of [[2, b.z0, 1], [2, b.z1, -1], [1, b.y0, 1], [1, b.y1, -1]]) {
      [p, o] = split(p, ax, v, s);
      fan(o);
      if (p.length < 3) break;
    }
  }
  const g = new BufferGeometry();
  const IB = /* @__PURE__ */ new Map(), N = out[0].length / at2[0][1].itemSize;
  at2.forEach(([k, a], i) => {
    const [A, st, of] = raw[i], C2 = A.constructor, fl = /Float/.test(C2.name), v = fl ? out[i] : out[i].map(Math.round), n2 = a.itemSize;
    let b;
    if (a.isInterleavedBufferAttribute) {
      let d = IB.get(a.data);
      if (!d) {
        d = new InterleavedBuffer(new C2(N * st), st);
        IB.set(a.data, d);
      }
      for (let q = 0; q < N; q++) for (let c = 0; c < n2; c++) d.array[q * st + of + c] = v[q * n2 + c];
      b = new InterleavedBufferAttribute(d, n2, of, a.normalized);
    } else b = new BufferAttribute(C2.from(v), n2, a.normalized);
    if (a.gpuType != null) b.gpuType = a.gpuType;
    g.setAttribute(k, b);
  });
  g.setIndex(I);
  g.computeBoundingSphere();
  g.computeBoundingBox();
  return g;
}
function makeOut4(E, K2) {
  const { root, mesh: mesh2, grp, prop } = K2, { ctx, scene, light: Lt, fx } = E, LT = (o) => Lt.add({ k: 0, on: false, pri: 6, ...o }), cam = ctx.camera, r0 = rnd6(4001);
  const LK = (l, k, v = true) => {
    l.on = v && k > 3e-3;
    l.k = k;
  };
  const crowd = () => ctx.world?.crowd || E.crowd3 || null;
  let T = 0;
  const bank = (() => {
    const H2 = {}, uK2 = uniform(1), uB = uniform(0), uD = uniform(0), uT = uniform(0), st = { on: false, sleep: 0 };
    const build = () => {
      if (H2.g) return H2.g;
      const g = H2.g = grp(root);
      g.name = "bank4";
      const r = rnd6(77), LP2 = [], BD = [];
      for (let x = -52; x < 60; ) {
        x += 0.9 + r() * 2.1 + (r() < 0.18 ? 2.5 : 0);
        const far = r() < 0.45, z = RAILZ + (far ? 2 + r() * 2.6 : 0.55 + r() * 1.1), k = r() < 0.5 ? 0 : r() < 0.6 ? 1 : 2;
        if (Math.abs(x - MAN[0]) < 2.6) continue;
        const ly = 0.7 + (k === 0 ? 0.26 : k === 1 ? 0.52 : 0.95);
        LP2.push([x, ly, z, k, 0.7 + r() * 0.6]);
        const n = 1 + (r() * 3.2 | 0);
        for (let i = 0; i < n; i++) {
          const a = r() * 6.28, d = 0.42 + r() * 0.42;
          BD.push([x + Math.cos(a) * d, 0.7, z + Math.sin(a) * d * 0.8 + 0.1, r() * 3 | 0, 0.86 + r() * 0.26, LP2.length - 1, r()]);
        }
        if (r() < 0.5) BD.push([x + 1 + r(), 0.7, z + 0.5 + r() * 1.2, r() * 3 | 0, 0.86 + r() * 0.26, LP2.length - 1, r()]);
      }
      const shapes = [[[0.3, 0], [0.35, 0.1], [0.31, 0.34], [0.235, 0.6], [0.205, 0.73], [0.075, 0.79], [0.09, 0.86], [0.097, 0.94], [0.075, 1.02], [0, 1.05]], [[0.42, 0], [0.46, 0.12], [0.4, 0.4], [0.3, 0.66], [0.22, 0.8], [0.13, 0.88], [0.115, 0.96], [0.08, 1.05], [0, 1.08]], [[0.26, 0], [0.33, 0.08], [0.27, 0.42], [0.215, 0.66], [0.16, 0.75], [0.068, 0.8], [0.09, 0.87], [0.145, 0.93], [0.14, 0.955], [0.09, 0.97], [0.085, 1.05], [0, 1.07]]];
      const m = new MeshBasicNodeMaterial({ fog: false });
      m.name = "sit4";
      {
        const lw = varying(attribute("lw", "vec4")), sd = varying(attribute("sd", "vec2")), n = varying(normalGeometry), p = positionWorld;
        m.colorNode = Fn(() => {
          const d = lw.xyz.sub(p), q = dot(d, d), l = normalize(d), alb = mix(mix(vec3(0.3, 0.33, 0.42), vec3(0.46, 0.38, 0.28), smoothstep(0.3, 0.4, sd.x)), vec3(0.42, 0.2, 0.15), smoothstep(0.84, 0.86, sd.x)), sk2 = smoothstep(0.8, 0.84, p.y.sub(0.7).div(sd.y)).mul(smoothstep(1.02, 0.98, p.y.sub(0.7).div(sd.y)));
          const c = mix(alb, vec3(0.62, 0.42, 0.3), sk2), nite = c.mul(vec3(45e-4, 48e-4, 7e-3)).add(c.mul(vec3(1, 0.52, 0.2)).mul(lw.w).mul(dot(n, l).mul(0.65).add(0.4).max(0)).mul(0.06).div(q.add(0.05)).mul(uK2)), day = c.mul(vec3(0.17, 0.2, 0.25)).mul(n.y.mul(0.35).add(0.65));
          return vec4(mix(nite, day, uD), 1);
        })();
        const lf = attribute("sd", "vec2");
        m.positionNode = Fn(() => {
          const q = positionGeometry.toVar();
          q.y.addAssign(uB.mul(0.05).mul(sin(lf.x.mul(40).add(uT.mul(26)))));
          return q;
        })();
      }
      const M42 = new Matrix4(), Q = new Quaternion(), S3 = new V8(), P2 = new V8(), Eu = new Euler();
      H2.bd = shapes.map((s, k) => {
        const L1 = BD.filter((b) => b[3] === k), M = new Mesh3();
        M.mat({ a: "burlap", grime: 0.5, tint: [0.1, 0.1, 0.1] });
        M.lathe(s, 12);
        if (k < 2) M.lathe([[0, 0.05], [0.12, 0.08], [0.16, 0.2], [0.13, 0.34], [0, 0.4]], 8, { z: -0.26, x: 0.05 });
        const g1 = geo6(M), o = new InstancedMesh(g1, m, L1.length), lw = new Float32Array(L1.length * 4), sd = new Float32Array(L1.length * 2);
        L1.forEach((b, i) => {
          const l = LP2[b[5]];
          Eu.set((b[6] - 0.5) * 0.2, 0, (b[6] * 7 % 1 - 0.5) * 0.22);
          M42.compose(P2.set(b[0], b[1], b[2]), Q.setFromEuler(Eu), S3.set(b[4], b[4] * (0.9 + 0.2 * b[6]), b[4]));
          o.setMatrixAt(i, M42);
          lw.set([l[0], l[1] + 0.05, l[2], l[4]], i * 4);
          sd.set([b[6], b[4]], i * 2);
        });
        g1.setAttribute("lw", new InstancedBufferAttribute(lw, 4));
        g1.setAttribute("sd", new InstancedBufferAttribute(sd, 2));
        o.frustumCulled = false;
        o.castShadow = o.receiveShadow = false;
        o.layers.enable(2);
        o.name = "sit4_" + k;
        g.add(o);
        return o;
      });
      const lids = BD.filter((b) => b[6] < 0.55), N = LP2.length + lids.length, q0 = new PlaneGeometry(1, 1), lg = new InstancedBufferGeometry();
      lg.index = q0.index;
      lg.setAttribute("position", q0.attributes.position);
      lg.setAttribute("uv", q0.attributes.uv);
      const A = new Float32Array(N * 4), C2 = new Float32Array(N * 4);
      const COL = [[1, 0.55, 0.2], [1, 0.4, 0.12], [0.9, 0.93, 0.86]];
      LP2.forEach((l, i) => {
        A.set([l[0], l[1], l[2] - 0.15, [0.62, 0.95, 0.75][l[3]] * (0.8 + 0.4 * r())], i * 4);
        C2.set([...COL[l[3]].map((v) => v * l[4] * 1.25), 0], i * 4);
      });
      lids.forEach((b, i) => {
        const j = LP2.length + i;
        A.set([b[0], b[1] + 0.62, b[2] - 0.38, 0.46], j * 4);
        C2.set([1, 0.7, 0.4, 0.5 + b[6]], j * 4);
      });
      lg.setAttribute("la", new InstancedBufferAttribute(A, 4));
      lg.setAttribute("lb", new InstancedBufferAttribute(C2, 4));
      lg.instanceCount = N;
      const lm = glowMat("vigil4"), la = attribute("la", "vec4"), lb = attribute("lb", "vec4");
      lm.positionNode = Fn(() => {
        const c = la.xyz, f = normalize(cameraPosition.sub(c)), rt = normalize(cross(vec3(0, 1, 0), f)), up = cross(f, rt);
        return c.add(rt.mul(positionGeometry.x.mul(la.w))).add(up.mul(positionGeometry.y.mul(la.w)));
      })();
      const vb = varying(lb), vs = varying(la);
      lm.colorNode = Fn(() => {
        const d = uv$1().sub(0.5).length().mul(2), core = smoothstep(0.2, 0.05, d).mul(1.5), halo = smoothstep(1, 0, d).pow(3.2).mul(0.34), fl = sin(uT.mul(7.3).add(vs.x.mul(3.7))).mul(sin(uT.mul(3.1).add(vs.x))).mul(0.13).add(0.93), isL = smoothstep(0.2, 0.3, vb.w);
        return vec4(vb.xyz.mul(core.add(halo)).mul(mix(fl.mul(uK2), uB.mul(smoothstep(0, 0.35, uB.sub(fract(vs.x.mul(17.3)).mul(0.35)))).mul(1.3), isL)), 1);
      })();
      const lo = new Mesh(lg, lm);
      lo.frustumCulled = false;
      lo.layers.enable(2);
      lo.renderOrder = 6;
      lo.name = "vigil4";
      g.add(lo);
      H2.lamp = grp(g);
      {
        const dk = new MeshBasicNodeMaterial({ fog: false });
        dk.color.setRGB(0.03, 0.026, 0.022);
        for (const [a, h, y] of [[0.055, 0.05, -0.09], [0.048, 0.035, 0.085], [0.02, 0.03, 0.115]]) {
          const o = new Mesh(new CylinderGeometry(a * 0.8, a, h, 12), dk);
          o.position.y = y;
          H2.lamp.add(o);
        }
        const t = new Mesh(new TorusGeometry(0.062, 5e-3, 5, 18, PI12), dk);
        t.position.y = 0.08;
        H2.lamp.add(t);
        const gm = glowMat("manlamp4"), uL = H2.uL = uniform(1);
        gm.colorNode = Fn(() => {
          const d = uv$1().sub(0.5).length().mul(2);
          return vec4(vec3(1, 0.62, 0.26).mul(smoothstep(0.17, 0.03, d).mul(4.2).add(smoothstep(1, 0, d).pow(3).mul(0.85))).mul(uL), 1);
        })();
        const q = new Mesh(new PlaneGeometry(0.85, 0.85), gm);
        q.rotation.y = PI12;
        q.position.z = -0.03;
        q.renderOrder = 7;
        q.layers.enable(2);
        H2.lamp.add(q);
        H2.lamp.visible = false;
      }
      {
        const pm = new MeshBasicNodeMaterial({ side: DoubleSide, fog: false });
        pm.name = "paper4";
        const k = uv$1();
        pm.colorNode = Fn(() => vec4(vec3(0.5, 0.4, 0.26).mul(0.15).mul(sin(k.y.mul(150)).mul(0.12).add(0.88)).mul(smoothstep(0.02, 0.06, k.x).mul(0.3).add(0.7)), 1))();
        H2.paper = new Mesh(new PlaneGeometry(0.3, 0.4, 6, 8), pm);
        H2.paper.visible = false;
        g.add(H2.paper);
      }
      {
        const M = new Mesh3();
        M.mat({ a: "burlap", tint: [0.1, 0.1, 0.1] });
        M.tube([[0, 0, 0], [0.02, 0.3, -0.03], [-0.02, 0.62, -0.06]], (k) => 0.055 - 0.022 * k, 7);
        M.lathe([[0, 0.6], [0.045, 0.63], [0.05, 0.69], [0.03, 0.74], [0, 0.75]], 8, { z: -0.06, x: -0.02 });
        const am = new MeshBasicNodeMaterial({ fog: false });
        am.name = "arm4";
        const lp2 = H2.uP = uniform(new V8(...MAN));
        am.colorNode = Fn(() => {
          const d = lp2.sub(positionWorld), q = dot(d, d);
          return vec4(vec3(0.42, 0.32, 0.25).mul(vec3(6e-3, 6e-3, 9e-3).add(vec3(1, 0.55, 0.22).mul(0.075).div(q.add(0.1)).mul(dot(varying(normalGeometry), normalize(d)).mul(0.5).add(0.55)))), 1);
        })();
        H2.arm = new InstancedMesh(geo6(M), am, 16);
        H2.arm.frustumCulled = false;
        H2.arm.visible = false;
        g.add(H2.arm);
      }
      return g;
    };
    const ARM = [...Array(16)].map((_, i) => [(rnd6(i + 9)() - 0.5) * 2.6, 1.35 + 0.25 * rnd6(i + 31)(), 0.25 + 0.9 * rnd6(i + 57)(), rnd6(i + 3)()]);
    const M1 = new Matrix4(), Q1 = new Quaternion(), E1 = new Euler(), P1 = new V8(), S12 = new V8(1, 1, 1);
    let armK = 0, lampP = null, lampK = 0;
    const CJ = {}, CT = {}, CL = [];
    let cr = null;
    const cards0 = () => cr || (cr = (async () => {
      const get = (f) => ctx.net.get("assets/tex/crowd4/" + f, { p: 12 });
      Object.assign(CJ, JSON.parse(new TextDecoder().decode(await get("cards.json"))));
      await Promise.all(Object.keys(CJ).map(async (n) => {
        const b = await createImageBitmap(new Blob([await get(n + ".webp")]), { imageOrientation: "flipY", premultiplyAlpha: "none", colorSpaceConversion: "none" }), t = new Texture(b);
        t.flipY = false;
        t.colorSpace = SRGBColorSpace;
        t.generateMipmaps = true;
        t.minFilter = LinearMipmapLinearFilter;
        t.anisotropy = 4;
        t.needsUpdate = true;
        CT[n] = t;
      }));
    })().catch((e) => {
      cr = null;
      console.warn("[\u5BF9\u5CB8] \u4EBA\u50CF\u5361\u6CA1\u8F7D\u5165", e);
    }));
    const card = (i) => {
      let c = CL[i];
      if (c) return c;
      const m = new MeshBasicNodeMaterial({ transparent: true, depthWrite: false, fog: false });
      m.name = "card4_" + i;
      const tn = texture(new Texture()), uC = uniform(new Vector4(0, 1, 0, 1)), uA = uniform(1), uL = uniform(1), uW = uniform(0), uM = uniform(0.25);
      const q = uv$1(), w = vec2(mix(uC.x, uC.y, q.x), q.y);
      {
        const y2 = q.y.mul(q.y), hi = smoothstep(0.55, 0.95, q.y);
        tn.uvNode = vec2(w.x.add(sin(uT.mul(1.15).add(uW)).mul(35e-4).mul(y2)).add(uM.mul(sin(uT.mul(2.6).add(uW).add(w.x.mul(7))).mul(85e-4).mul(y2).add(sin(uT.mul(5.7).add(w.x.mul(29)).add(uW.mul(2))).mul(55e-4).mul(hi)))), w.y.add(uM.mul(sin(uT.mul(3.4).add(uW.mul(1.7)).add(w.x.mul(11))).mul(0.011).mul(q.y).add(sin(uT.mul(6.9).add(w.x.mul(37)).add(uW)).mul(0.017).mul(hi)))));
      }
      m.colorNode = Fn(() => vec4(tn.rgb.mul(uL).mul(sin(uT.mul(7.3).add(uW)).mul(sin(uT.mul(3.1))).mul(0.07).add(1)), 1))();
      m.opacityNode = smoothstep(0.1, 0.75, tn.a).mul(uA).mul(smoothstep(0, 0.015, q.x)).mul(smoothstep(1, 0.985, q.x));
      const o = new Mesh(new PlaneGeometry(1, 1), m);
      o.rotation.y = PI12;
      o.frustumCulled = false;
      o.layers.enable(2);
      o.visible = false;
      build().add(o);
      return CL[i] = { o, tn, uC, uA, uL, uW, uM, a: 0, to: 0 };
    };
    return {
      H: H2,
      MAN,
      RAILZ,
      get on() {
        return st.on;
      },
      show(v = true) {
        st.on = !!v;
        if (v) cards0();
        if (v || H2.g) build().visible = !!v;
        if (!v) {
          crowd()?.mob4?.set(null);
        }
      },
      bang(k = 1) {
        uB.value = Math.max(uB.value, k);
      },
      day(k) {
        uD.value = k;
      },
      dim(k) {
        uK2.value = k;
      },
      // 石栏边的一团人:L=[{k,x,z,yaw,act,h,s,lean,hat}] 站位相对 MAN
      mob(L1) {
        crowd()?.mob4?.set(L1 ? L1.map((o) => ({ ...o, x: MAN[0] + (o.x || 0), z: MAN[2] + (o.z || 0), y: 0.7 + (o.y || 0) })) : null);
      },
      arms(k) {
        armK = k;
        if (H2.arm) H2.arm.visible = k > 0.01;
      },
      lamp(p, k = 1) {
        lampP = p;
        lampK = p ? k : 0;
        if (!H2.g) build();
        H2.lamp.visible = !!p;
        if (p) {
          H2.lamp.position.set(MAN[0] + p[0], 0.7 + p[1], MAN[2] + p[2]);
          H2.uP.value.copy(H2.lamp.position);
          H2.uL.value = k;
        }
        crowd()?.mob4?.lamp(p ? H2.lamp.position : null, k);
      },
      get ready() {
        return cards0();
      },
      // L=[{n:'man_1',x,y,z,h:人高多少米(整张图的高),u:[左,右]只取一条,flip,k:亮度}];fade 秒内从旧的换到新的
      cards(L1, fade = 0) {
        crowd()?.clear4?.(L1 ? [MAN[0], 4.6] : null);
        const L2 = (L1 || []).filter((o) => CT[o.n]), n0 = CL.length;
        for (const c of CL) {
          c.to = 0;
          if (!fade) c.a = 0;
          c.sp = 1 / Math.max(1e-3, fade);
        }
        let j = 0;
        L2.forEach((o) => {
          while (CL[j] && CL[j].a > 0 && fade) j++;
          const c = card(j++), J = CJ[o.n], u = o.u || [0, 1], H1 = o.h, W = H1 * J.w / J.h, f = o.flip ? -1 : 1;
          c.tn.value = CT[o.n];
          c.uC.value.set(f > 0 ? u[0] : u[1], f > 0 ? u[1] : u[0], 0, 1);
          c.uL.value = o.k ?? 1;
          c.uW.value = (o.x || 0) * 3.1 + j;
          c.uM.value = o.m ?? 0.25;
          c.o.scale.set(W * (u[1] - u[0]), H1, 1);
          const mid = (u[0] + u[1]) / 2, ax = o.u ? mid : J.ax;
          c.o.position.set(MAN[0] + (o.x || 0) - f * (mid - ax) * W, 0.7 + (o.y || 0) + H1 / 2, MAN[2] + (o.z || 0));
          c.o.renderOrder = 5 - (o.z || 0) * 0.1;
          c.to = 1;
          c.sp = 1 / Math.max(1e-3, fade);
          if (!fade) c.a = 1;
          c.o.visible = true;
          c.uA.value = c.a;
        });
        for (const c of CL) if (!c.to && !c.a) c.o.visible = false;
      },
      // 灯只要光、不要灯的样子(卡上已经画着灯)
      bare(v = true) {
        build();
        H2.lamp.children.forEach((o, i, A) => {
          if (i < A.length - 1) o.visible = !v;
        });
      },
      paper(p) {
        if (!H2.g) build();
        H2.paper.visible = !!p;
        if (p) {
          H2.paper.position.set(MAN[0] + p[0], 0.7 + p[1], MAN[2] + p[2]);
          H2.paper.rotation.set(p[3] || 0, 0, p[4] || 0);
        }
      },
      reset() {
        if (H2.g) H2.g.visible = false;
        st.on = false;
        for (const c of CL) {
          c.a = c.to = 0;
          c.o.visible = false;
        }
        crowd()?.clear4?.(null);
        uB.value = 0;
        uD.value = 0;
        uK2.value = 1;
        armK = 0;
        if (H2.arm) H2.arm.visible = H2.lamp.visible = H2.paper.visible = false;
        crowd()?.mob4?.set(null);
      },
      update(dt, t) {
        if (!st.on) return;
        uT.value = t;
        if (H2.paper?.visible) H2.paper.scale.y = 1 + 0.1 * Math.sin(t * 3.3) + 0.06 * Math.sin(t * 7.9);
        for (const c of CL) if (c.a !== c.to) {
          c.a = c.to > c.a ? Math.min(c.to, c.a + dt * c.sp) : Math.max(c.to, c.a - dt * c.sp);
          c.uA.value = c.a * c.a * (3 - 2 * c.a);
          if (!c.a) c.o.visible = false;
        }
        uB.value *= Math.exp(-dt * 4.2);
        if (H2.paper.visible) {
          H2.paper.rotation.set(0.12 + 0.1 * Math.sin(t * 2.3) + 0.06 * Math.sin(t * 6.1), PI12, 0.1 + 0.05 * Math.sin(t * 1.7));
        }
        if (H2.arm.visible) {
          ARM.forEach((a, i) => {
            E1.set(-0.25 + 0.35 * Math.sin(t * (3.2 + a[3] * 2.5) + i * 2.1), 0, 0.55 * Math.sin(t * (2.6 + a[3] * 2) + i));
            const up = cl13(armK * 1.6 - a[3] * 0.6);
            M1.compose(P1.set(MAN[0] + a[0], 0.7 + a[1] - (1 - up) * 0.7, MAN[2] + a[2]), Q1.setFromEuler(E1), S12);
            H2.arm.setMatrixAt(i, M1);
          });
          H2.arm.instanceMatrix.needsUpdate = true;
        }
      }
    };
  })();
  const FARW = [-32, 5.7, 34];
  let farV = 0;
  const west = (() => {
    const H2 = {};
    let on = false, bz = null, bk2 = 0, wall3 = null, g0 = null, g1 = null, dig = 1, dt0 = 0, sB = 0, sq = 0;
    const WL = WEST4.map((z) => LT({ p: [0.62, FH9 + 1.75, z], c: [1, 0.99, 0.93], r: 8.5, dir: [1, 0.1, 0], cos: 0.2, pri: 10, air: 0.6, sk: 0 }));
    const wins = [1, 2].map((i) => ({ z0: WEST4[i] - 1.05, z1: WEST4[i] + 1.05, y0: FH9 + 0.9, y1: FH9 + 2.62 }));
    const build = () => {
      if (H2.g) return H2.g;
      const g = H2.g = grp(root);
      g.name = "west4";
      const M = new Mesh3(), r = rnd6(61);
      for (const w of wins) {
        M.mat({ a: "broken", b: "plaster", blend: 0.25, grime: 0.5, tint: [0.4, 0.35, 0.3] });
        const zc = (w.z0 + w.z1) / 2;
        M.box([0, w.y0, w.z0 - 0.09], [0.44, w.y1, w.z0 + 8e-3]);
        M.box([0, w.y0, w.z1 - 8e-3], [0.44, w.y1, w.z1 + 0.09]);
        for (const s of [-1, 1]) for (let y = w.y0; y < w.y1; y += 0.1) {
          const d = r() * 0.05, z = s < 0 ? w.z0 : w.z1;
          M.box([-0.02, y, s < 0 ? z - 0.1 : z - 0.02 - d], [0.46, y + 0.094, s < 0 ? z + 0.02 + d : z + 0.1], { bev: 6e-3 });
        }
        {
          const n = Math.round((w.z1 - w.z0 + 0.1) / 0.17), dz = (w.z1 - w.z0 + 0.1) / n;
          for (let i = 0; i < n; i++) {
            const z = w.z0 - 0.05 + i * dz, cut2 = r() < 0.3 ? 0.03 + 0.1 * r() : r() * 0.012;
            M.mat({ a: "board", b: "dirt", blend: 0.34 + 0.2 * r(), grime: 0.75, dust: 0.35, tint: [0.3 + 0.03 * r(), 0.275 + 0.03 * r(), 0.245] });
            M.box([-0.05, w.y0 - 0.12, z], [0.5 - cut2, w.y0 + 8e-3 + r() * 6e-3, z + dz - 5e-4], { bev: 5e-3 });
          }
          for (let i = 0; i < 46; i++) {
            const q = 6e-3 + 0.016 * r() * r(), x = 0.02 + 0.42 * r(), z = w.z0 + 0.05 + (w.z1 - w.z0 - 0.1) * r();
            M.mat({ a: r() < 0.5 ? "broken" : "redbrick", b: "dirt", blend: 0.4, grime: 0.5, dust: 0.4, tint: r() < 0.5 ? [0.3, 0.27, 0.24] : [0.26, 0.15, 0.1] });
            M.xf(TRS2(x, w.y0 + 0.012 + q * 0.5, z, r() * 3, r() * 3, r()), () => M.box([-q, -q * 0.6, -q * 0.8], [q, q * 0.6, q * 0.8], { bev: 2e-3 }));
          }
          M.mat({ a: "broken", b: "plaster", blend: 0.25, grime: 0.5, tint: [0.4, 0.35, 0.3] });
        }
        M.box([-0.03, w.y1 - 0.02, w.z0 - 0.05], [0.47, w.y1 + 0.12, w.z1 + 0.05], { bev: 0.012 });
        M.mat({ a: "timber", grime: 0.7, tint: [0.22, 0.18, 0.14] });
        M.box([0.17, w.y0, w.z0 + 0.03], [0.25, w.y1, w.z0 + 0.1]);
        M.box([0.17, w.y0 + 0.02, w.z1 - 0.1], [0.25, w.y0 + 1.1 + r() * 0.4, w.z1 - 0.03]);
        M.xf(TRS2(0.2, w.y1 - 0.06, zc - 0.3, 0, 0.25, 0), () => M.box([-0.03, -0.03, -0.65], [0.03, 0.03, 0.5]));
        stack3(M, 0.52, w.z0 - 0.25, 1.02, w.z1 - 0.75, FH9, 0.62, 900 + zc | 0, 1, { taper: 0.1, topMiss: 0.3 });
        loose3(M, [[0.26, w.z0 + 0.4, PI12 / 2]], w.y0, 950 + zc | 0, 1, { L: 0.72, W: 0.4, H: 0.16 });
      }
      mesh2(geo6(M), prop, g, "win4");
      {
        const C2 = new Mesh3();
        C2.mat({ a: "redbrick", b: "dirt", blend: 0.4, grime: 0.8, tint: [0.2, 0.13, 0.1] });
        C2.lathe([[1.25, -0.5], [1.15, 2], [0.98, 8], [0.9, 12.6], [1.04, 12.8], [1.04, 13.2], [0.86, 13.2], [0.8, 13]], 16);
        const o = mesh2(geo6(C2), prop, g, "chim4");
        o.position.set(CHIM[0], 0, CHIM[1]);
        C2.mat({ a: "redbrick", grime: 0.8, tint: [0.2, 0.13, 0.1] });
      }
      {
        const d = H2.dig = grp(g, DIG[0], 0, DIG[1], -0.35), B = new Mesh3(), D7 = { a: "paint", b: "rust", blend: 0.45, grime: 0.8, tint: [0.1, 0.105, 0.09] };
        B.mat(D7);
        for (const s of [-1, 1]) {
          B.box([-1.7, 0, s * 1 - 0.28], [1.7, 0.72, s * 1 + 0.28], { bev: 0.12 });
          for (let i = 0; i < 9; i++) B.box([-1.75 + i * 0.42, 0.7, s * 1 - 0.31], [-1.55 + i * 0.42, 0.77, s * 1 + 0.31], { bev: 0.01 });
        }
        B.box([-1.2, 0.55, -0.9], [1.2, 0.95, 0.9], { bev: 0.04 });
        mesh2(geo6(B), prop, d, "dig_b");
        const up2 = H2.digU = grp(d, 0, 0.95, 0), U = new Mesh3();
        U.mat(D7);
        U.box([-2.1, 0, -1.05], [0.7, 1.75, 1.05], { bev: 0.06 });
        U.box([-0.2, 1.75, -1], [0.72, 2, 0.1], { bev: 0.04 });
        U.box([0.7, 0.15, 0.15], [1.25, 1.65, 1.02], { bev: 0.04 });
        U.tube([[-1.5, 1.7, 0.4], [-1.5, 2.7, 0.4], [-1.65, 2.85, 0.4]], 0.07, 8);
        mesh2(geo6(U), prop, up2, "dig_u");
        const bm = H2.boom = grp(up2, 0.75, 0.55, 0), Bm = new Mesh3();
        Bm.mat(D7);
        for (const s of [-1, 1]) Bm.tube([[0, 0, s * 0.35], [2.4, 2.2, s * 0.22], [5, 4.4, s * 0.1]], 0.075, 6);
        for (let i = 0; i < 7; i++) {
          const k = (i + 0.5) / 7;
          Bm.tube([[5 * k, 4.4 * k, 0.33 - 0.22 * k], [5 * k + 0.35, 4.4 * k + 0.3, -0.33 + 0.22 * k]], 0.035, 5);
        }
        Bm.tube([[-1.6, 1.55, 0], [5, 4.45, 0]], 0.022, 5);
        mesh2(geo6(Bm), prop, bm, "dig_boom");
        const ar = H2.arm = grp(bm, 2.9, 2.55, 0), Ar = new Mesh3();
        Ar.mat(D7);
        Ar.tube([[-0.9, 0.9, 0], [1.7, -1.9, 0]], 0.085, 6);
        Ar.box([1.35, -2.75, -0.55], [2.35, -1.75, 0.55], { bev: 0.06 });
        for (let i = 0; i < 4; i++) Ar.box([2.25, -2.95, -0.48 + i * 0.28], [2.42, -2.7, -0.38 + i * 0.28], { bev: 0.01 });
        mesh2(geo6(Ar), prop, ar, "dig_arm");
      }
      {
        const D7 = new Mesh3();
        D7.mat({ a: "dirt", b: "rubble", blend: 0.3, grime: 0.7, tint: [0.17, 0.14, 0.11] });
        const q = rnd6(8);
        for (let i = 0; i < 46; i++) {
          const k = i / 46, x = lerp8(DIG[0] + 5, -3.2, k), z = lerp8(DIG[1] - 0.6, 45, k) + Math.sin(k * 9) * 0.4;
          for (const s of [-1, 1]) {
            const h = 0.35 + 0.45 * q();
            D7.lathe([[0.85 + q() * 0.4, -0.1], [0.55 + q() * 0.2, h * 0.6], [0.16, h], [0, h + 0.02]], 7, { x: x + (q() - 0.5) * 0.4, z: z + s * (1.15 + q() * 0.3) });
          }
        }
        mesh2(geo6(D7), prop, g, "spoil4");
        const tm = new MeshBasicNodeMaterial({ fog: false });
        tm.color.setRGB(16e-4, 16e-4, 2e-3);
        const tr = new Mesh(new PlaneGeometry(1, 1), tm);
        tr.rotation.x = -PI12 / 2;
        const x0 = DIG[0] + 5, x1 = -3.2, z0 = DIG[1] - 0.6, z1 = 45;
        tr.scale.set(Math.hypot(x1 - x0, z1 - z0), 1.5, 1);
        tr.rotation.z = -Math.atan2(z1 - z0, x1 - x0);
        tr.position.set((x0 + x1) / 2, 0.12, (z0 + z1) / 2);
        g.add(tr);
      }
      {
        const gm = glowMat("srch4"), u = H2.uS = uniform(0);
        gm.colorNode = Fn(() => {
          const d = uv$1().sub(0.5).length().mul(2);
          return vec4(vec3(1, 0.98, 0.9).mul(smoothstep(0.16, 0.02, d).mul(7).add(smoothstep(1, 0, d).pow(3).mul(1.6))).mul(u), 1);
        })();
        const q = H2.head = new Mesh(new PlaneGeometry(9, 9), gm);
        q.position.set(...SRCH);
        q.renderOrder = 6;
        g.add(q);
        {
          const fm = glowMat("far4"), fu = H2.uF = uniform(0);
          fm.colorNode = Fn(() => {
            const d = uv$1().sub(0.5).length().mul(2);
            return vec4(vec3(1, 0.62, 0.2).mul(smoothstep(0.15, 0.05, d).mul(2.6).add(smoothstep(1, 0, d).pow(3.4).mul(0.42))).mul(fu), 1);
          })();
          const f = H2.farL = new Mesh(new PlaneGeometry(2, 2), fm);
          f.position.set(...FARW);
          f.renderOrder = 8;
          f.visible = false;
          g.add(f);
        }
        const bm = glowMat("beam4");
        bm.colorNode = Fn(() => {
          const nv = abs(normalView.dot(positionViewDirection)), y = positionLocal.y.add(0.5);
          return vec4(vec3(0.93, 0.95, 0.92).mul(nv.pow(2.2)).mul(mix(float(0.055), float(0.24), y)).mul(smoothstep(0.02, 0.34, y)).mul(smoothstep(4, 26, positionView.z.negate())).mul(u), 1);
        })();
        const c = new CylinderGeometry(0.55, 3.4, 1, 48, 1, true);
        c.translate(0, 0, 0);
        H2.beam = new Mesh(c, bm);
        H2.beam.renderOrder = 5;
        H2.beam.frustumCulled = false;
        g.add(H2.beam);
      }
      return g;
    };
    const cut = (v) => {
      wall3 ??= scene.getObjectByName("west_a");
      if (!wall3) return;
      g0 ??= wall3.geometry;
      if (v && !g1) g1 = cutBoxes(g0, wins);
      wall3.geometry = v ? g1 : g0;
    };
    const a = new V8(), b = new V8(), up = new V8(0, 1, 0), dd = new V8();
    const FI = LT({ p: [-1.6, FH9 + 1.5, 46], c: [1, 0.36, 0.13], r: 9, dir: [1, 0.05, 0], cos: -0.2, pri: 6, air: 0.2, sk: 0 }), FL = LT({ p: [2.6, FH9 + 2.7, 46], c: [0.45, 0.58, 0.95], r: 7, pri: 6, air: 0, sk: 0 }), DG = LT({ p: [DIG[0] - 4, 3.4, DIG[1] - 2], c: [1, 0.4, 0.14], r: 13, pri: 5, air: 0 }), CH = LT({ p: [CHIM[0] + 4, 3.6, CHIM[1] - 3], c: [1, 0.45, 0.16], r: 9, pri: 5, air: 0 });
    let fz = 46;
    return {
      H: H2,
      WEST4,
      wins,
      prep() {
        build();
        wall3 ??= scene.getObjectByName("west_a");
        if (wall3 && !g1) {
          g0 ??= wall3.geometry;
          g1 = cutBoxes(g0, wins);
        }
      },
      show(v = true) {
        on = !!v;
        if (v || H2.g) build().visible = on;
        cut(on);
        if (ctx.world) ctx.world.west4 = on;
        if (!on) {
          bk2 = 0;
          for (const l of WL) l.on = false;
          FI.on = FL.on = DG.on = CH.on = false;
        }
      },
      at(z) {
        fz = z;
      },
      // 光柱照到墙上哪儿(z),多亮
      beam(z, k = 1) {
        bz = z;
        bk2 = k;
      },
      get z() {
        return bz;
      },
      digger(k, b2 = 0) {
        dig = k;
        sB = b2;
      },
      get cab() {
        return H2.digU;
      },
      /* 车棚顶上一点,跟着车身转 */
      roof(o, x, y, z) {
        return H2.digU ? H2.digU.localToWorld(o.set(x, y, z)) : null;
      },
      far(v) {
        farV = +v;
        if (H2.farL) H2.farL.visible = farV >= 0;
      },
      farPos: FARW,
      CHIM,
      DIG,
      reset() {
        farV = -1;
        sB = sq = 0;
        if (H2.farL) H2.farL.visible = false;
        if (on || wall3 && wall3.geometry === g1) this.show(false);
        on = false;
        dig = 1;
        bk2 = 0;
        bz = null;
      },
      update(dt, t) {
        if (!on) return;
        H2.uS.value += ((bk2 > 0 ? bk2 : 0) - H2.uS.value) * (1 - Math.exp(-dt * 8));
        const k = H2.uS.value;
        H2.head.quaternion.copy(cam.quaternion);
        if (H2.farL.visible) {
          H2.farL.quaternion.copy(cam.quaternion);
          H2.uF.value += (Math.max(0, farV) - H2.uF.value) * (1 - Math.exp(-dt * 16));
        }
        H2.beam.visible = H2.head.visible = k > 0.01;
        if (bz != null) {
          a.set(...SRCH);
          b.set(-0.2, FH9 + 1.7, bz);
          dd.copy(b).sub(a);
          const l = dd.length();
          H2.beam.position.copy(a).addScaledVector(dd, 0.5);
          H2.beam.scale.set(1, l, 1);
          H2.beam.quaternion.setFromUnitVectors(up, dd.normalize().negate());
        }
        WEST4.forEach((z, i) => {
          const d = bz == null ? 9 : Math.abs(bz - z);
          LK(WL[i], 34 * k * sm11(2.6, 0.3, d));
          WL[i].p.set?.(0.62, FH9 + 1.75, z);
        });
        dt0 += dt * dig;
        H2.boom.rotation.z = 0.1 * Math.sin(dt0 * 0.55);
        H2.arm.rotation.z = 0.42 * Math.sin(dt0 * 0.55 + 1.2);
        sq += (sB - sq) * (1 - Math.exp(-dt * 0.8));
        {
          const q = Math.sin(dt0 * 0.27);
          H2.digU.rotation.y = 0.35 * q * (1 - sq) + (-0.24 + 0.14 * q) * sq;
        }
        H2.digU.position.y = 0.95 + 6e-3 * Math.sin(t * 41) * dig;
        const f = 0.88 + 0.12 * Math.sin(t * 3.1) * Math.sin(t * 1.7 + 2);
        FI.p.set?.(-1.4, FH9 + 1.5, fz);
        FL.p.set?.(3, FH9 + 2.6, fz + 0.6);
        LK(FI, 5.2 * f);
        LK(FL, 1.5);
        LK(DG, 26 * f);
        LK(CH, 13 * f);
      }
    };
  })();
  const north = (() => {
    const H2 = {};
    let on = false, k = 0, kk = 0;
    const build = () => {
      if (H2.g) return H2.g;
      const g = H2.g = grp(scene);
      g.name = "north4";
      const gm = glowMat("lamp6"), u = H2.u = uniform(0);
      gm.colorNode = Fn(() => {
        const d = uv$1().sub(0.5).length().mul(2);
        return vec4(vec3(1, 0.56, 0.16).mul(smoothstep(0.2, 0.04, d).mul(1.7).add(smoothstep(1, 0, d).pow(3).mul(0.6))).mul(u), 1);
      })();
      const q = H2.q = new Mesh(new PlaneGeometry(1.5, 1.5), gm);
      q.position.set(NW3[0] + FAR6[0], FAR6[1], NW3[2] + FAR6[2]);
      q.renderOrder = 8;
      g.add(q);
      const bm = new MeshBasicNodeMaterial({ fog: false, side: DoubleSide });
      bm.name = "gable6";
      bm.colorNode = Fn(() => {
        const d = positionWorld.sub(vec3(...[NW3[0] + FAR6[0], FAR6[1], NW3[2] + FAR6[2]])).length();
        return vec4(vec3(6e-3, 66e-4, 95e-4).add(vec3(1, 0.6, 0.22).mul(0.03).div(d.mul(d).mul(2.2).add(0.55)).mul(smoothstep(2.3, 0.3, d)).mul(u)), 1);
      })();
      const S3 = new Shape([[-3.6, -9], [3.2, -9], [3.3, -1.5], [2.7, -1.2], [2.6, 1.6], [1.2, 3.6], [-0.4, 4.6], [-1.6, 3.2], [-2.4, 2.9], [-3.5, 0.6]].map((p) => new Vector2(...p)));
      S3.holes.push(new Path([[-0.55, -0.8], [-0.55, 0.85], [0.55, 0.85], [0.55, -0.8]].map((p) => new Vector2(...p))));
      const w = new Mesh(new ShapeGeometry(S3), bm);
      w.position.copy(q.position);
      w.rotation.y = 1.06;
      w.position.x -= 0.22;
      w.position.z -= 0.12;
      w.scale.set(0.62, 0.62, 1);
      g.add(w);
      {
        const M = new Mesh3();
        crate3(M, NW3[0] - 0.17, FH9, NW3[2] + 0.78, 0.54, 0.35, 0.4, 0.1, 0.34);
        crate3(M, NW3[0] - 0.19, FH9 + 0.362, NW3[2] + 0.76, 0.52, 0.35, 0.38, -0.07, 0.42);
        const b = mesh2(geo6(M), prop, g, "sill6b");
        b.castShadow = b.receiveShadow = true;
      }
      return g;
    };
    const prints = () => {
      if (H2.p) return H2.p;
      const g = H2.p = grp(root);
      const m = new MeshStandardNodeMaterial({ transparent: true, depthWrite: false, color: 328707, roughness: 0.24, metalness: 0 });
      m.name = "wet4";
      m.polygonOffset = true;
      m.polygonOffsetFactor = -2;
      const sole = Fn(() => {
        const p = uv$1().sub(0.5).mul(2), w = positionWorld.xz, X2 = p.x.mul(0.42), Y = p.y, n2 = sin(w.x.mul(83).add(w.y.mul(41))).mul(sin(w.y.mul(97).sub(w.x.mul(29)))).mul(0.02), a = vec2(X2.sub(0).div(0.32), Y.sub(0.36).div(0.56)).length().sub(1).mul(0.32), b = vec2(X2.sub(0.02).div(0.245), Y.add(0.62).div(0.3)).length().sub(1).mul(0.245), t = Y.add(0.52).div(0.62).clamp(0, 1), c = X2.sub(mix(float(0.035), float(0.075), t)).abs().sub(0.19).max(Y.add(0.55).negate()).max(Y.sub(0.15));
        return a.min(b).min(c).add(n2);
      });
      m.opacityNode = Fn(() => smoothstep(0.055, -0.045, sole()).mul(0.93))();
      const glint = (k2) => {
        const w = positionWorld.xz, d = w.sub(cameraPosition.xz).length(), q3 = sin(w.x.mul(21).add(sin(w.y.mul(13)).mul(1.7))).mul(sin(w.y.mul(17).add(sin(w.x.mul(11)).mul(1.3)))).mul(0.5).add(0.5);
        return vec3(1, 0.62, 0.3).mul(smoothstep(0.5, 0.92, q3)).mul(k2).mul(smoothstep(4.5, 1.2, d));
      };
      m.emissiveNode = Fn(() => glint(8e-3).mul(smoothstep(-0.015, -0.085, sole())))();
      const q = new PlaneGeometry(0.18, 0.42);
      q.rotateX(-PI12 / 2);
      const q2 = q.clone(), U = q2.attributes.uv;
      for (let i = 0; i < U.count; i++) U.setX(i, 1 - U.getX(i));
      const dm = m.clone();
      dm.opacityNode = Fn(() => {
        const p = uv$1().sub(0.5).mul(2), w = positionWorld.xz;
        return smoothstep(1, 0.62, p.length().add(sin(w.x.mul(61)).mul(sin(w.y.mul(53))).mul(0.12))).mul(0.9);
      })();
      dm.emissiveNode = Fn(() => glint(4e-3).mul(smoothstep(0.75, 0.3, uv$1().sub(0.5).length().mul(2))))();
      const dg = new PlaneGeometry(2, 2).rotateX(-PI12 / 2);
      const PT = [[12.6, 44.7], [11.2, 43.6], [9.6, 42.4], [8.2, 41], [7, 39.4], [5.9, 37.6], [4.9, 35.4], [4.2, 33.4], [3.9, 31], [3.7, 28.5], [3.6, 26]];
      const ray = new Raycaster(), FL = [];
      ray.layers.enableAll();
      ray.far = 2.6;
      scene.traverse((o) => {
        if (o.isMesh && /^(floor1|stair|slab_rim|rubble_in|fallen|props1)$/.test(o.name)) FL.push(o);
      });
      const C2 = new CatmullRomCurve3(PT.map((p) => new V8(p[0], 0, p[1]))), n = 52;
      for (let i = 0; i < n; i++) {
        const p = C2.getPointAt(i / (n - 1)), d = C2.getTangentAt(i / (n - 1)), s = i % 2 ? 1 : -1;
        const y = p.z < 33.2 ? lerp8(0.28, FH9 - 0.12, cl13((33.2 - p.z) / 9.2)) : 0;
        const o = new Mesh(s > 0 ? q : q2, m);
        o.position.set(p.x - d.z * s * 0.1, y + 0.015, p.z + d.x * s * 0.1);
        o.rotation.y = Math.atan2(-d.x, -d.z);
        {
          const h = [1, -1].map((k2) => {
            ray.set(new V8(o.position.x + d.x * 0.12 * k2, y + 1.1, o.position.z + d.z * 0.12 * k2), new V8(0, -1, 0));
            return ray.intersectObjects(FL, false)[0]?.point.y ?? y;
          });
          if (Math.abs(h[0] - h[1]) < 0.22) {
            o.rotation.order = "YXZ";
            o.position.y = (h[0] + h[1]) / 2 + 0.012;
            o.rotation.x = Math.atan2(h[0] - h[1], 0.24);
          } else o.position.y = Math.max(...h) + 0.012;
        }
        o.renderOrder = 2;
        o.receiveShadow = true;
        g.add(o);
        for (let k2 = 0, N = i % 3 ? 2 : 4; k2 < N; k2++) {
          const a = (i * 7 + k2 * 3) % 11 / 11 - 0.5, b = (i * 5 + k2 * 7) % 13 / 13, R2 = k2 === 0 && i % 3 === 0 ? 0.1 : 0.018 + 0.022 * ((i * 3 + k2 * 5) % 7 / 7), x = p.x - d.z * a * 0.55 + d.x * b * 0.42, z = p.z + d.x * a * 0.55 + d.z * b * 0.42;
          ray.set(new V8(x, y + 1.1, z), new V8(0, -1, 0));
          const e = new Mesh(dg, dm);
          e.position.set(x, (ray.intersectObjects(FL, false)[0]?.point.y ?? y) + 0.012, z);
          e.scale.set(R2 * (1 + 0.5 * b), 1, R2);
          e.rotation.y = i * 1.7 + k2;
          e.renderOrder = 2;
          g.add(e);
        }
      }
      const pd = new Mesh(new CircleGeometry(0.52, 28).rotateX(-PI12 / 2), m.clone());
      pd.material.emissiveNode = Fn(() => glint(4e-3).mul(smoothstep(0.48, 0.3, uv$1().sub(0.5).length())))();
      pd.material.opacityNode = Fn(() => smoothstep(0.5, 0.4, uv$1().sub(0.5).length()).mul(0.8))();
      pd.position.set(12.95, 0.016, 44.85);
      pd.scale.set(1.2, 1, 0.8);
      g.add(pd);
      return g;
    };
    const hat = () => {
      if (H2.hat) return H2.hat;
      const mt = ctx.play?.vm?.mats;
      if (!mt?.helm) return null;
      const g = H2.hat = grp(scene);
      g.name = "sill6";
      const h = H2.hm = makeHelmet(mt, "world");
      h.kind("cn7");
      g.add(h.g);
      h.g.traverse((m) => {
        if (m.isMesh) {
          m.castShadow = m.receiveShadow = true;
        }
      });
      const fm = glowMat("sill6g"), fu = H2.fu = uniform(0);
      fm.colorNode = Fn(() => {
        const d = uv$1().sub(0.5).length().mul(2);
        return vec4(vec3(1, 0.55, 0.18).mul(smoothstep(0.22, 0.05, d).mul(3).add(smoothstep(1, 0, d).pow(3).mul(0.6))).mul(fu), 1);
      })();
      const q = H2.fl = new Mesh(new PlaneGeometry(0.34, 0.34), fm);
      q.position.y = 0.07;
      q.renderOrder = 8;
      g.add(q);
      return g;
    };
    const RM = [LT({ p: [NW3[0] - 0.14, FH9 + 0.8, NW3[2] + 0.89], c: [1, 0.66, 0.34], r: 2.1, pri: 10, air: 0.3 }), LT({ p: [NW3[0] - 0.4, FH9 + 2.6, NW3[2] - 0.9], c: [0.42, 0.55, 0.95], r: 7, pri: 7, air: 0.1, sk: 0 })];
    let cap2 = 1, cv = 1;
    return {
      H: H2,
      show(v = true) {
        on = !!v;
        if (v || H2.g) build().visible = on;
        ctx.world?.props?.ch3?.dawn?.night?.(on);
        if (!on) {
          for (const l of RM) l.on = false;
          if (H2.hat) H2.hat.visible = false;
        }
      },
      prints(v = true) {
        if (v || H2.p) prints().visible = !!v;
      },
      lamp(v) {
        k = +v;
      },
      get k() {
        return kk;
      },
      cap(v) {
        cap2 = +v;
      },
      capPos: RM[0].p,
      reset() {
        if (on) this.show(false);
        if (H2.p) H2.p.visible = false;
        k = kk = 0;
        cap2 = cv = 1;
      },
      update(dt, t) {
        if (!on) return;
        kk += (k - kk) * (1 - Math.exp(-dt * 22));
        H2.u.value = kk;
        H2.q.quaternion.copy(cam.quaternion);
        cv += (cap2 - cv) * (1 - Math.exp(-dt * 9));
        LK(RM[0], (1.1 + 16 * (1 - cv)) * (0.94 + 0.06 * Math.sin(t * 9.1) * Math.sin(t * 3.7)));
        RM[0].r = 1.9 + 4 * (1 - cv);
        LK(RM[1], 1.5);
        const hh = hat();
        if (hh) {
          hh.visible = true;
          hh.position.set(...SILL6);
          const u6 = 1 - cv;
          H2.hm.g.position.set(0.05 * u6, 4e-3 + 0.2 * u6, 0.1 * u6);
          H2.hm.g.rotation.set(0.55 * u6, 0.5, 0.25 * u6);
          H2.fu.value = u6 * (0.94 + 0.06 * Math.sin(t * 9.1));
          H2.fl.quaternion.copy(cam.quaternion);
        }
      }
    };
  })();
  const hole = (() => {
    const H2 = {};
    let on = false, seam = 0;
    const [hx, hy, hz] = HOLE, HW = 0.215, HH = 0.15, fx2 = hx + 0.182;
    const LL = LT({ p: [0.3, hy - 0.155, hz - 0.24], c: [1, 0.56, 0.2], r: 1.35, dir: [-0.42, 0.3, 0.86], cos: 0.1, pri: 12, air: 0.3, sk: 0 }), LO = LT({ p: [0.62, hy, hz], c: [1, 0.55, 0.2], r: 1.5, dir: [1, 0, 0], cos: 0.3, pri: 9, air: 0.2, sk: 0 }), LF = LT({ p: [0.44, 0.62, 33.72], c: [1, 0.5, 0.17], r: 1.35, dir: [-0.7, 0.45, 0.2], cos: 0.4, pri: 11, air: 0, sk: 0 });
    const build = () => {
      if (H2.g) return H2.g;
      const g = H2.g = grp(root), M = new Mesh3(), r = rnd6(19), q9 = rng(23);
      M.mat({ a: "dirt", b: "broken", blend: 0.35, grime: 0.6, tint: [0.24, 0.2, 0.165] });
      const X0 = -1.9, X1 = 0.44;
      const wob = () => (r() - 0.5) * 0.05;
      const pan = (a, b, c, d, n) => {
      };
      M.box([X0, hy - 0.52, hz - 0.42], [X1 - 0.02, hy - 0.24, hz + 0.42], { bev: 0.02 });
      M.box([X0, hy + 0.26, hz - 0.42], [X1 - 0.02, hy + 0.52, hz + 0.42], { bev: 0.02 });
      M.box([X0, hy - 0.5, hz - 0.62], [X1 - 0.02, hy + 0.5, hz - 0.36], { bev: 0.02 });
      M.box([X0, hy - 0.5, hz + 0.36], [X1 - 0.02, hy + 0.5, hz + 0.62], { bev: 0.02 });
      M.box([X0 - 0.1, hy - 0.5, hz - 0.6], [X0, hy + 0.5, hz + 0.6], { bev: 0 });
      for (let i = 0; i < 110; i++) {
        const x = lerp8(-1.5, 0.3, r()), s = 0.03 + 0.05 * r(), k0 = r(), near = x > -1.3, k = near && k0 < 0.5 ? 0.86 + 0.14 * k0 : k0;
        const y = k < 0.5 ? hy - 0.24 : k < 0.7 ? hy + 0.25 : hy - 0.2 + 0.4 * r(), z = k < 0.7 ? hz - 0.34 + 0.68 * r() : r() < 0.5 ? hz - 0.35 : hz + 0.35;
        if (near && k < 0.7 && k0 >= 0.5) {
          r();
          r();
        }
        {
          const yw = r() * 3, rx = r() * 3, rz = r(), red = r() < 0.6;
          r();
          M.xf(TRS2(x, y, z, yw, rx, rz), () => oldBrick(M, s, s * 0.6, s * 0.8, q9, { red, near: x > -1.15 }));
        }
      }
      const M2 = new Mesh3();
      for (let i = 0; i < 34; i++) {
        const a = i / 34 * 2 * PI12, cz = Math.cos(a), sy = Math.sin(a), q = 1 / Math.max(Math.abs(cz) / HW, Math.abs(sy) / HH), s = 0.028 + 0.02 * r();
        M2.xf(TRS2(hx - 0.05 - r() * 0.09, hy + sy * q * 1.1, hz + cz * q * 1.1, (r() - 0.5) * 0.5, (r() - 0.5) * 0.5, (r() - 0.5) * 0.5), () => oldBrick(M2, 0.062, s * 0.7, s, q9, { red: i % 4 !== 1, near: true }));
      }
      M2.mat({ a: "broken", b: "plaster", blend: 0.35, grime: 0.6, tint: [0.25, 0.2, 0.165] });
      {
        const e = 0.045, xa = hx - 0.03, xb = fx2 - 0.032, m = 9e-3, c9 = rng(41), bk2 = (y0, y1, z0, z1) => {
          const t = 0.27 + 0.13 * c9();
          M2.mat({ a: "redbrick", b: c9() < 0.35 ? "plaster" : "broken", blend: 0.1 + 0.14 * c9(), grime: 0.5, dust: 0.2, tint: [t, t * (0.64 + 0.1 * c9()), t * (0.5 + 0.1 * c9())] });
          M2.box([xa - 0.02 * c9(), y0, z0], [xb - 0.03 * c9(), y1, z1], { bev: 5e-3 });
        };
        M2.mat({ a: "plaster", grime: 0.7, tint: [0.2, 0.18, 0.155] });
        M2.box([xa, hy - HH - e, hz - HW - e], [xb - 0.012, hy - HH - m, hz + HW + e], { bev: 2e-3 });
        M2.box([xa, hy + HH + m, hz - HW - e], [xb - 0.012, hy + HH + e, hz + HW + e], { bev: 2e-3 });
        M2.box([xa, hy - HH - m, hz - HW - e], [xb - 0.012, hy + HH + m, hz - HW - m], { bev: 2e-3 });
        M2.box([xa, hy - HH - m, hz + HW + m], [xb - 0.012, hy + HH + m, hz + HW + e], { bev: 2e-3 });
        for (const q of [-1, 1]) {
          let z = hz - HW - 0.03 * c9();
          while (z < hz + HW) {
            const w = c9() < 0.45 ? 0.052 : 0.108, z1 = Math.min(z + w, hz + HW + 0.03), d = 1e-3 + 7e-3 * c9();
            if (q < 0) bk2(hy - HH - e, hy - HH - d, z, z1);
            else bk2(hy + HH + d, hy + HH + e, z, z1);
            z = z1 + 7e-3;
          }
          for (let k = 0; k < 6; k++) {
            const y = hy - HH + k * 0.0505, d = 1e-3 + 8e-3 * c9();
            if (q < 0) bk2(y, y + 0.0445, hz - HW - e, hz - HW - d);
            else bk2(y, y + 0.0445, hz + HW + d, hz + HW + e);
          }
        }
      }
      mesh2(geo6(M), prop, g, "tunnel4");
      mesh2(geo6(M2), prop, g, "rim4");
      {
        const l = H2.lamp = grp(g, 0.24, hy - 0.235, hz - 0.29), B = new Mesh3();
        B.mat({ a: "paint", b: "rust", blend: 0.3, grime: 0.6, tint: [0.1, 0.09, 0.08] });
        B.lathe([[0, 0], [0.045, 0], [0.05, 0.03], [0.03, 0.05], [0.028, 0.055]], 14);
        B.mat({ a: "burlap", grime: 0.7, tint: [0.03, 0.028, 0.028] });
        B.lathe([[0.062, 0.045], [0.07, 0.07], [0.056, 0.13], [0.03, 0.165], [0, 0.17]], 14);
        mesh2(geo6(B), prop, l, "lamp7");
        const gm = glowMat("lamp7g"), u = H2.u = uniform(1);
        gm.colorNode = Fn(() => {
          const d = uv$1().sub(0.5).length().mul(2);
          return vec4(vec3(1, 0.55, 0.18).mul(smoothstep(1, 0, d).pow(2.6).mul(0.9)).mul(u), 1);
        })();
        const q = H2.gl = new Mesh(new PlaneGeometry(0.3, 0.3), gm);
        q.position.set(0.02, 0.05, -0.01);
        q.rotation.y = PI12 / 2;
        q.renderOrder = 5;
        l.add(q);
      }
      {
        const b = H2.b = grp(g, fx2, hy, hz), B = new Mesh3();
        let j = 0;
        for (const y of [-0.1, 0, 0.1]) {
          const o = j++ % 2 * 0.1;
          for (const [z0, z1] of o ? [[-HW, -0.11], [-0.105, 0.1], [0.105, HW]] : [[-HW, -5e-3], [5e-3, HW]]) {
            B.mat({ a: "redbrick", b: "plaster", blend: 0.12, grime: 0.4, dust: 0.25, tint: [0.31 + 0.09 * r(), 0.215, 0.165] });
            B.box([-0.26 + r() * 0.05, y - 0.046, z0 + 3e-3], [4e-3 + r() * 8e-3, y + 0.046, z1 - 3e-3], { bev: 6e-3 });
          }
        }
        B.mat({ a: "plaster", grime: 0.6, tint: [0.26, 0.24, 0.21] });
        B.box([-0.24, -HH + 6e-3, -HW + 6e-3], [-0.012, HH - 6e-3, HW - 6e-3], { bev: 0.01 });
        mesh2(geo6(B), prop, b, "live7");
      }
      {
        const sm1 = glowMat("seam7"), u = H2.us = uniform(0);
        sm1.colorNode = Fn(() => {
          const p = uv$1().sub(0.5).mul(2), d = p.x.abs().max(p.y.abs()), n = smoothstep(0.5, 0.86, sin(p.x.mul(5.3).add(p.y.mul(3.1)).add(0.8)).mul(sin(p.y.mul(6.7).sub(p.x.mul(2.3)).add(2.1))).mul(0.5).add(0.5)), w = sin(p.x.mul(31).add(p.y.mul(43))).mul(8e-3), e = smoothstep(float(0.985).sub(n.mul(0.035)), 0.985, d.add(w)).mul(smoothstep(1, 0.985, d));
          return vec4(vec3(1, 0.56, 0.17).mul(e.mul(0.8).mul(n).add(smoothstep(1, 0.4, d).mul(0.03))).mul(u), 1);
        })();
        H2.seam = new Mesh(new PlaneGeometry(HW * 2 * 1.035, HH * 2 * 1.05), sm1);
        H2.seam.rotation.y = PI12 / 2;
        H2.seam.position.set(fx2 + 0.014, hy, hz);
        H2.seam.renderOrder = 5;
        g.add(H2.seam);
      }
      return g;
    };
    let pg = null, cut = null, pm = null;
    const cutPatch = (v) => {
      const p = ctx.world?.props?.ch4?.wall?.H?.patch;
      if (!p) return;
      for (const m of [p.userData.a, p.userData.b]) {
        m.userData.g0 ??= m.geometry;
        if (v && !m.userData.g1) m.userData.g1 = cutBoxes(m.userData.g0, [{ z0: hz - HW, z1: hz + HW, y0: hy - HH, y1: hy + HH }]);
        m.geometry = v ? m.userData.g1 : m.userData.g0;
      }
    };
    H2.LL = LL;
    H2.LO = LO;
    H2.LF = LF;
    H2.lk = 3;
    H2.fk = 0;
    H2.gk = [0.04, 0.022, 0.012];
    const SV = [], SL = [];
    const back = () => {
      for (const l of SL) l.on = true;
      SL.length = 0;
      for (const [u, v] of SV) if (v.isColor) u.value.copy(v);
      else u.value = v;
      SV.length = 0;
    }, take = (u, v) => {
      if (!u) return;
      SV.push([u, u.value?.isColor ? u.value.clone() : u.value]);
      const q = u.value;
      if (q?.isColor) q.setRGB(q.r + (v[0] - q.r) * H2.w, q.g + (v[1] - q.g) * H2.w, q.b + (v[2] - q.b) * H2.w);
      else u.value = q + (v - q) * H2.w;
    };
    const warmIn = () => {
      const W = ctx.world, Q = W?.light;
      if (!Q || !W.P || !W.CH) return;
      const z = [0, 0, 0];
      take(Q.nearC, H2.gk);
      take(Q.fill, z);
      take(Q.fill2, z);
      take(Q.cold, z);
      take(Q.rimC, z);
      take(W.P.cool, 0);
      take(W.CH.k, 0);
      if (H2.w > 0.5) {
        for (const l of Q.pool) if (l.on && l.c?.[2] > l.c?.[0] && Math.hypot(l.p.x - hx, l.p.z - hz) < 5) {
          l.on = false;
          SL.push(l);
        }
      }
    };
    const L0 = [LL.p.clone(), LL.dir.clone(), LL.cos, H2.lk], face4 = (v) => {
      H2.shut = v ? 1 : 0;
      if (v) {
        LL.p.set(0.44, 0.64, 33.7);
        LL.dir.set(-0.7, 0.4, 0.16).normalize();
        LL.cos = 0.7;
        H2.lk = 1.25;
        H2.lo = 0.15;
        LF.p.set(0.5, 0.95, 33.7);
        LF.dir.set(-0.7, -0.1, 0.4).normalize();
        LF.cos = 0.2;
        H2.fk = 0.2;
      } else {
        LL.p.copy(L0[0]);
        LL.dir.copy(L0[1]);
        LL.cos = L0[2];
        H2.lk = L0[3];
        H2.fk = 0;
        H2.lo = void 0;
      }
    };
    return {
      H: H2,
      HW,
      HH,
      face: face4,
      show(v = true, o = {}) {
        on = !!v;
        if (v || H2.g) build().visible = on;
        cutPatch(on);
        if (!on) {
          LL.on = LO.on = LF.on = false;
          back();
          face4(false);
        }
        if (on) {
          H2.b.visible = true;
          H2.b.position.x = fx2;
          seam = o.seam ?? 1;
          H2.seam.visible = true;
          H2.lamp.visible = true;
        }
      },
      pull(k) {
        if (!H2.g) return;
        H2.b.position.x = fx2 + 0.3 * k;
        H2.b.visible = k < 0.985;
        H2.b.rotation.z = 0.05 * Math.sin(k * 7) * k;
        H2.seam.visible = k < 0.5;
        seam = 1 + k * 1.4;
        this.k = k;
      },
      k: 0,
      put(k) {
        this.pull(1 - k);
        if (H2.g) H2.b.visible = k > 0.02;
      },
      lampAt: [0.3, hy - 0.13, hz - 0.26],
      reset() {
        if (on) this.show(false);
        on = false;
        this.k = 0;
      },
      dark(v) {
        this.off = v;
      },
      off: false,
      update(dt, t) {
        if (SV.length) back();
        if (!on) return;
        const f = 0.95 + 0.05 * Math.sin(t * 8.3) * Math.sin(t * 3.1), d = this.off ? 0 : 1;
        LK(LF, H2.fk * f * d);
        if (H2.shut && Math.hypot(cam.position.x - hx, cam.position.z - hz) < 1.6 && (H2.w = Math.max(0, Math.min(1, (this.k - 0.2) / 0.6))) > 0) warmIn();
        H2.us.value = seam * f * 0.17 * d * Math.max(0.12, Math.min(1, (3.4 - Math.hypot(cam.position.x - hx, cam.position.z - hz)) / 2));
        H2.u.value = f * d;
        LK(LL, H2.lk * f * d);
        LK(LO, (0.25 + (H2.lo ?? 0.5) * this.k) * f * d);
        H2.lamp.visible = !this.off;
      }
    };
  })();
  const all = [bank, west, north, hole];
  return { bank, west, north, hole, reset() {
    for (const o of all) o.reset();
  }, update(dt, t) {
    T = t;
    for (const o of all) o.update(dt, t);
  } };
}

// src/props/ch4.js
var V9 = Vector3;
var { PI: PI13, cl: cl14, sm: sm12, lerp: lerp9, geo: geo7, rnd: rnd7 } = ch3geo_exports;
var FH10 = FH;
var D6 = DESK;
var TAU6 = PI13 * 2;
var T4 = [14.6, 0, 43.25];
var DH = D6.h;
var SX = 0.52;
var SZ = 0.84;
var LAMP4 = [14.55, DH, 43.3];
var CLK4 = [15.92, 1.7, 44.695];
var POT4 = [12.95, 0, 45.25];
var DRIP = 4;
var SEATS = { tao: [14.6, 42.06, 180], qin: [15.48, 42.8, 62], he: [15.1, 44.12, 18], feng: [14.04, 44.14, -14], luo: [13.72, 42.8, -62], gu: [14.7, 44.18, 0], cai: [15.78, 43.55, 66], ding: [13.38, 43.62, -66], heyao: [13.4, 44.72, -36], shi: [12.71, 44, -60], lu1: [15.62, 44.92, 30], lu2: [16.1, 44.55, 44] };
function makeCh4(E, { c3, tLetter }) {
  const { ctx, scene, mats, fx, pt, R: R2, light: Lt } = E, bus = ctx.bus, prop = mats.prop, dyn = mats.dyn, root = new Group();
  root.name = "ch4";
  root.visible = false;
  scene.add(root);
  let on = false, name = "", built = false, T = 0;
  const cam = ctx.camera, H2 = {}, cv = new V9();
  const mesh2 = (g, m, p, n = "", sh = true) => {
    const o = new Mesh(g, m);
    o.castShadow = sh;
    o.receiveShadow = true;
    o.name = "c4_" + n;
    p.add(o);
    return o;
  }, grp = (p, x = 0, y = 0, z = 0, ry = 0) => {
    const g = new Group();
    g.position.set(x, y, z);
    g.rotation.y = ry;
    p.add(g);
    return g;
  };
  const LT = (o) => Lt.add({ k: 0, on: false, pri: 5, ...o }), face4 = (o, px, pz) => {
    o.rotation.y = Math.atan2(cam.position.x - px, cam.position.z - pz);
  };
  const [lx, ly, lz] = LAMP4;
  const L4 = {
    main: LT({ p: [lx, ly + 0.235, lz], c: [1, 0.6, 0.27], r: 6.5, dir: [0, -1, 0], cos: -0.42, pri: 9, air: 0.5 }),
    up: LT({ p: [lx, ly + 0.5, lz], c: [0.16, 0.55, 0.24], r: 3.4, pri: 8, air: 0, sk: 0 }),
    bnc: LT({ p: [lx, ly + 0.05, lz], c: [1, 0.58, 0.28], r: 2.6, dir: [0, 1, 0], cos: 0.05, pri: 8, air: 0, sk: 0 }),
    hand: LT({ p: [1.6, 1.5, 40], c: [1, 0.55, 0.22], r: 5.4, pri: 9, air: 0.45 }),
    hbnc: LT({ p: [1, 0.4, 40], c: [1, 0.5, 0.22], r: 3, pri: 7, air: 0, sk: 0 }),
    clk: LT({ p: [16.1, 2.5, 43.7], c: [1, 0.62, 0.32], r: 1.9, dir: [-0.05, -0.45, 0.85], cos: 0.55, pri: 6, air: 0, sk: 0 }),
    room: LT({ p: [lx - 0.2, ly + 0.55, lz], c: [1, 0.62, 0.34], r: 12, pri: 6, air: 0.12, sk: 0 }),
    river: LT({ p: [8.4, 2.4, 53.2], c: [1, 0.22, 0.1], r: 14, dir: [0.45, -0.1, -0.86], cos: 0.25, pri: 5, air: 0.2, sk: 0 }),
    sky: LT({ p: [-0.4, 2.6, 31], c: [0.6, 0.76, 1.05], r: 13, dir: [1, -0.16, 0.05], cos: 0, pri: 9, air: 0.25, sk: 0 }),
    gap: LT({ p: [-1.75, 2.55, 33.9], c: [0.62, 0.78, 1.05], r: 9.5, dir: [1, -0.5, 0.02], cos: 0.84, pri: 10, air: 1, sk: 0.3 }),
    fl: LT({ p: [3, 1.2, 31], c: [1, 0.62, 0.28], r: 9, pri: 9, air: 0.5 }),
    hole: LT({ p: [0.1, 0.8, 31], c: [1, 0.55, 0.18], r: 1.6, pri: 7, air: 0, sk: 0 })
  };
  const uF = uniform(1), uO = uniform(0.55), uG = uniform(1), uWn = uniform(0), uD = uniform(1), uLP = uniform(new V9(...LAMP4)), SH2 = { LAMP: uLP, uG, uWn };
  let oil = 0.62, lampK = 1, lampV = 1, fk = 1;
  const lampPos = new V9(lx, ly + 0.235, lz);
  let wall3 = null;
  const JOBS = [
    () => {
      const t = H2.table = grp(root, ...T4), q = grp(t);
      q.scale.set(SX, 1, SZ);
      const s = grp(q, -(D6.x0 + D6.x1) / 2, -FH10, -(D6.z0 + D6.z1) / 2);
      mesh2(geo7(deskMesh()), prop, s, "desk");
      {
        const dm = deskMat();
        dm.name = "desk4top";
        if (dm.colorNode) dm.colorNode = dm.colorNode.mul(0.4);
        if (dm.roughnessNode) dm.roughnessNode = dm.roughnessNode.mul(0.7).add(0.34);
        mesh2(deskTop(), dm, s, "desktop");
      }
      const M = new Mesh3(), r = rnd7(41);
      for (const [k, w] of [["tao", 0.42], ["qin", 0.38], ["he", 0.4], ["feng", 0.38], ["luo", 0.42]]) {
        const [x, z, a] = SEATS[k];
        crate3(M, x, 0, z, w, 0.42, 0.34, a * PI13 / 180 + (r() - 0.5) * 0.3, 0.34 + 0.08 * r());
      }
      mesh2(geo7(M), prop, root, "seats");
    },
    () => {
      const g = H2.lamp = grp(H2.table, lx - T4[0], DH, lz - T4[2]), MT = shineMat("lbrass4", KINDS.lbrass, SH2);
      mesh2(lampParts(), MT, g, "lampbase", false);
      const sg = shadeG(), so = new MeshBasicNodeMaterial({ side: DoubleSide });
      so.name = "shade4";
      so.colorNode = Fn(() => {
        const y = positionLocal.y.sub(0.332).div(0.104).clamp(0, 1), nv = abs(normalView.dot(positionViewDirection)).clamp(0, 1), up = normalView.y, n = texture(MACRO, uv$1().mul(vec2(1.4, 0.5))).g.mul(0.24).add(0.86);
        const glow = smoothstep(1.05, 0, y).mul(0.62).add(smoothstep(0.42, 0.05, abs(y.sub(0.3))).mul(0.5)).add(0.1);
        const g1 = mix(vec3(3e-3, 0.085, 0.03), vec3(0.03, 0.33, 0.085), glow.mul(nv.mul(0.6).add(0.4))).mul(glow).mul(n.mul(n)).mul(texture(MACRO, vec2(uv$1().x.mul(9), uv$1().y.mul(0.7))).g.mul(0.5).add(0.72));
        const rim = vec3(0.1, 0.42, 0.2).mul(nv.oneMinus().pow(3)).mul(0.35), edge2 = vec3(0.95, 0.86, 0.5).mul(smoothstep(0.055, 0.03, y)).mul(0.62).add(vec3(0.35, 0.62, 0.24).mul(smoothstep(0.14, 0.05, y)).mul(0.1));
        return vec4(g1.mul(mix(vec3(1), vec3(1.15, 0.8, 0.45), uO.oneMinus())).mul(mix(float(1), float(0.42), y.pow(0.7))).add(edge2).mul(uG).mul(0.41).add(rim.mul(uG.mul(0.7).add(0.03))).add(vec3(1, 0.93, 0.78).mul(smoothstep(0.05, 0, abs(normalView.x.add(0.44).sub(normalView.y.mul(0.1)))).pow(1.6).mul(smoothstep(0.3, 0.1, abs(normalView.y.sub(0.5)))).mul(texture(MACRO, uv$1().mul(vec2(3, 2))).g.mul(1.1).add(0.1)).mul(0.15).add(smoothstep(0.022, 0, abs(normalView.x.add(0.34))).mul(smoothstep(0.22, 0.08, abs(normalView.y.sub(0.55)))).mul(0.045)).add(pow(max(normalView.dot(normalize(vec3(-0.3, 0.8, 0.52))), 0), 14).mul(0.03))).mul(uG.mul(0.8).add(0.05))).add(vec3(0.45, 0.62, 1).mul(pow(max(normalView.dot(normalize(vec3(0.7, 0.52, 0.49))), 0), 46)).mul(0.055)).add(vec3(22e-4, 52e-4, 34e-4)).add(vec3(0.02, 0.04, 0.05).mul(smoothstep(0.2, 0.9, up)).mul(0.02)), 1);
      })();
      mesh2(sg, so, g, "shade", false).receiveShadow = false;
      const si = new MeshBasicNodeMaterial({ side: BackSide });
      si.name = "shade_in4";
      si.colorNode = vec4(vec3(1, 0.86, 0.56).mul(smoothstep(0.45, 0.33, positionLocal.y)).mul(uG).mul(0.62).add(2e-3), 1);
      mesh2(sg.clone().scale(0.985, 1, 0.985).translate(0, -12e-4, 0), si, g, "shade_in", false).receiveShadow = false;
      const cm = glowMat("chimney4");
      cm.colorNode = Fn(() => {
        const nv = abs(normalView.dot(positionViewDirection)), y = positionLocal.y;
        return vec4(vec3(1, 0.62, 0.3).mul(nv.oneMinus().pow(2.2)).mul(smoothstep(0.55, 0.2, y).mul(0.34).add(0.02)).mul(uF).add(vec3(0.01, 0.013, 0.016).mul(nv.oneMinus().pow(3))), 1);
      })();
      const c = mesh2(chimG(), cm, g, "chimney", false);
      c.renderOrder = 6;
      c.receiveShadow = false;
      const [fm, hm] = flameMats(uF, uO);
      H2.flame = mesh2(new PlaneGeometry(0.026, 0.062), fm, g, "flame", false);
      H2.flame.position.y = 0.212;
      H2.halo = mesh2(new PlaneGeometry(0.56, 0.56), hm, g, "halo", false);
      H2.halo.position.y = 0.222;
      H2.flame.renderOrder = H2.halo.renderOrder = 5;
    },
    () => {
      const g = H2.clk = grp(root, ...CLK4, PI13);
      mesh2(geo7(clockMesh()), prop, g, "clock");
      const fm = new MeshStandardNodeMaterial({ map: dialTex(), roughness: 0.82 });
      fm.name = "dial4";
      fm.emissiveNode = Fn(() => texture(fm.map, uv$1()).rgb.mul(vec3(1, 0.7, 0.4)).mul(uD).mul(0.05))();
      const f = mesh2(new CircleGeometry(0.169, 48), fm, g, "dial", false);
      f.position.z = 0.012;
      const hm = new MeshStandardNodeMaterial({ color: 723465, roughness: 0.6 });
      hm.name = "hand4";
      const hand2 = (w, l, b, z, tip = 1) => {
        const s = new Shape();
        s.moveTo(-w, -b);
        s.lineTo(w, -b);
        s.lineTo(w * tip, l);
        s.lineTo(-w * tip, l);
        s.closePath();
        const o = mesh2(new ExtrudeGeometry(s, { depth: 16e-4, bevelEnabled: false }), hm, g, "hand");
        o.position.z = z;
        return o;
      };
      H2.hh = hand2(66e-4, 0.088, 0.02, 0.0165, 0.45);
      H2.hm = hand2(48e-4, 0.132, 0.024, 0.0195, 0.4);
      H2.hs = hand2(17e-4, 0.138, 0.036, 0.0225, 0.7);
      const br = new MeshStandardNodeMaterial({ color: 10122294, metalness: 0.8, roughness: 0.36 });
      br.name = "clkring4";
      mesh2(new TorusGeometry(0.173, 55e-4, 8, 48), br, g, "ring", false).position.z = 0.032;
      mesh2(new CylinderGeometry(75e-4, 75e-4, 0.01, 16).rotateX(PI13 / 2), br, g, "hub", false).position.z = 0.024;
      H2.pend = grp(g, 0, -0.19, -4e-3);
      mesh2(new CylinderGeometry(18e-4, 18e-4, 0.13, 8).translate(0, -0.065, 0.024), br, H2.pend, "rod", false);
      mesh2(new CylinderGeometry(0.026, 0.026, 6e-3, 28).rotateX(PI13 / 2).translate(0, -0.135, 0.026), br, H2.pend, "bob", false);
      clock.pose();
    },
    () => {
      const [x, , z] = POT4, M = new Mesh3();
      stack3(M, x - 0.95, z - 0.1, x + 0.62, z + 0.75, 0, 0.62, 771, 1, { taper: 0.12, topMiss: 0.12 });
      stack3(M, 10.6, 45.6, 12.2, 46.7, 0, 1.35, 772, 1, { taper: 0.25, topMiss: 0.4 });
      stack3(M, 16.6, 45.6, 18.4, 46.8, 0, 1.5, 773, 1, { taper: 0.25, topMiss: 0.35 });
      mesh2(geo7(M), prop, root, "sacks4");
      const F = new Mesh3();
      crate3(F, x - 0.02, 0, z - 0.33, 0.34, 0.66, 0.3, 0.12, 0.3);
      mesh2(geo7(F), prop, root, "tinbox");
      H2.pot = grp(root, x + 0.02, 1.18, z - 0.3, 0.35);
      mesh2(geo7(potMesh(false)), dyn, H2.pot, "pot");
      H2.potLid = mesh2(geo7(potMesh(true)), dyn, H2.pot, "potlid");
      const B = new Mesh3();
      B.mat({ a: "rust", b: "paint", blend: 0.1, grime: 0.6, tint: [0.2, 0.18, 0.16] });
      for (const s of [-1, 1]) for (const q of [-1, 1]) B.tube([[x + 0.02 + s * 0.23, 0.66, z - 0.3 + q * 0.2], [x + 0.02 + s * 0.1, 1.2, z - 0.3 + q * 0.07]], 85e-4, 7);
      B.tube([[x - 0.1, 1.185, z - 0.37], [x + 0.14, 1.185, z - 0.37]], 8e-3, 7);
      B.tube([[x - 0.1, 1.185, z - 0.23], [x + 0.14, 1.185, z - 0.23]], 8e-3, 7);
      mesh2(geo7(B), prop, root, "potrack");
      const tg = seeded(tinGeo(), 2.3);
      H2.can = mesh2(tg, tinMat(MACRO, false), root, "can");
      H2.can.scale.setScalar(1.45);
      H2.can.position.set(x + 0.02, 0.66 + 0.152, z - 0.3);
      const wm = new MeshStandardNodeMaterial({ color: 13620946, roughness: 0.08, metalness: 0.1 });
      wm.name = "drop4";
      wm.emissiveNode = vec3(0.1, 0.072, 0.042).mul(uG);
      H2.drop = mesh2(new SphereGeometry(52e-4, 10, 8), wm, root, "drop", false);
      H2.bead = mesh2(new SphereGeometry(52e-4, 10, 8), wm, root, "bead", false);
    },
    () => {
      const kt = keepTop(tLetter, prop), kids = [...kt.children], gi = kids.findIndex((o) => o.isGroup);
      H2.glasses = grp(H2.table, 14.42 - T4[0], DH, 42.94 - T4[2], 2.75);
      if (gi >= 0) {
        const q = kids[gi];
        q.position.x = q.position.z = 0;
        H2.glasses.add(q);
      }
      H2.letter = grp(H2.table, 14.52 - T4[0], DH + 1e-3, 43.72 - T4[2], PI13 + 0.25);
      kids[0].position.set(0, 2e-3, 0);
      H2.letter.add(kids[0]);
      H2.glasses.visible = H2.letter.visible = false;
    },
    () => {
      wall3 = H2.wall = makeWall4(E, { root, mesh: mesh2, geo: geo7, grp, prop, dyn, L4, T: () => T });
      api.wall = wall3.api;
    },
    () => {
      H2.out = api.out = makeOut4(E, { root, mesh: mesh2, grp, prop, dyn });
    }
  ];
  let ji = 0;
  const ensure = () => {
    while (ji < JOBS.length) JOBS[ji++]();
    built = true;
  };
  async function build(n = 1, each) {
    while (ji < JOBS.length) {
      JOBS[ji++]();
      each?.(ji / JOBS.length);
      if (ji % n === 0) await new Promise((r) => setTimeout(r));
    }
    built = true;
  }
  function potMesh(lid) {
    const M = new Mesh3(), ir = { a: "rust", b: "paint", blend: 0.3, grime: 0.55, tint: [0.115, 0.108, 0.104] };
    M.mat(ir);
    if (lid) {
      M.lathe([[0.186, 0.158], [0.187, 0.164], [0.17, 0.172], [0.12, 0.19], [0.06, 0.201], [0.018, 0.205], [0.012, 0.214], [0.02, 0.226], [0.016, 0.234], [0, 0.236]], 36);
      return M;
    }
    M.lathe([[0, 2e-3], [0.07, 2e-3], [0.118, 0.01], [0.152, 0.03], [0.168, 0.06], [0.174, 0.1], [0.176, 0.15], [0.186, 0.154], [0.186, 0.16], [0.17, 0.158], [0.168, 0.1], [0.15, 0.04], [0.1, 0.016], [0, 0.012]], 36);
    for (const s of [-1, 1]) M.tube([[s * 0.172, 0.118, -0.045], [s * 0.205, 0.128, -0.03], [s * 0.212, 0.13, 0], [s * 0.205, 0.128, 0.03], [s * 0.172, 0.118, 0.045]], 65e-4, 8);
    const pat = (a, y, w, h) => {
      const c = Math.cos(a), s = Math.sin(a);
      M.mat({ a: "rust", b: "rust", blend: 0.2, grime: 0.2, tint: [0.4, 0.35, 0.3] });
      M.xf(TRS2(c * 0.1755, y, s * 0.1755, 0, PI13 / 2 - a, 0), () => {
        M.box([-w / 2, -h / 2, -2e-3], [w / 2, h / 2, 35e-4], { bev: 15e-4 });
        for (const [i, j] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) M.tube([[i * (w / 2 - 7e-3), j * (h / 2 - 7e-3), 3e-3], [i * (w / 2 - 7e-3), j * (h / 2 - 7e-3), 62e-4]], 34e-4, 7);
      });
    };
    pat(-2, 0.095, 0.06, 0.044);
    pat(-1.15, 0.112, 0.04, 0.05);
    pat(0.6, 0.09, 0.052, 0.04);
    return M;
  }
  const clock = (() => {
    let t = 9 * 3600, run = false, tk = 0;
    const api2 = {
      pos: new V9(...CLK4),
      get t() {
        return t;
      },
      get h() {
        return Math.floor(t / 3600) % 12;
      },
      get m() {
        return Math.floor(t / 60) % 60;
      },
      get running() {
        return run;
      },
      set(h = 0, m = 0, s = 0) {
        t = (h % 12 * 3600 + m * 60 + (+s || 0) + 43200) % 43200;
        api2.pose();
      },
      run(v = true) {
        run = !!v;
      },
      pose() {
        if (!H2.hh) return;
        const s = Math.floor(t);
        H2.hh.rotation.z = -(t / 43200) * TAU6;
        H2.hm.rotation.z = -(s % 3600) / 3600 * TAU6;
        H2.hs.rotation.z = -(s % 60) / 60 * TAU6;
      },
      step(dt, T02) {
        if (run) {
          const a = Math.floor(t);
          t = (t + dt) % 43200;
          if (Math.floor(t) !== a) {
            tk = 0;
            api2.pose();
            bus.emit("c4", { t: "tick", s: Math.floor(t) % 60 });
          }
          tk += dt;
          if (H2.hs) H2.hs.rotation.z = -(Math.floor(t) % 60 + 0.35 * Math.exp(-tk * 22) * Math.cos(tk * 70)) / 60 * TAU6;
          if (H2.pend) H2.pend.rotation.z = Math.sin(T02 * PI13) * 0.16;
        }
      }
    };
    return api2;
  })();
  const drip = (() => {
    let on2 = true, t = 0, hit = false;
    const top = 1.18, bot = 0.66 + 0.075;
    const api2 = {
      get on() {
        return on2;
      },
      get t() {
        return t;
      },
      pos: new V9(POT4[0] + 0.02, 0.8, POT4[2] - 0.3),
      n: 0,
      set(v = true, t0) {
        on2 = !!v;
        if (t0 != null) t = t0;
        if (!on2) t = 0;
        hit = false;
      },
      step(dt) {
        const D0 = H2.drop, B0 = H2.bead;
        if (!D0) return;
        if (!on2) {
          D0.visible = B0.visible = false;
          return;
        }
        t += dt;
        const g = Math.sqrt((top - bot) * 2 / 9.8), q = t / (DRIP - g);
        B0.visible = q < 1;
        if (q < 1) {
          const s = 0.25 + 0.85 * q * q;
          B0.scale.set(s * 0.92, s * (1 + 0.35 * sm12(0.8, 1, q)), s * 0.92);
          B0.position.set(api2.pos.x, top - 2e-3 - 4e-3 * q, api2.pos.z);
          D0.visible = false;
        } else {
          const f = t - (DRIP - g);
          D0.visible = true;
          D0.scale.set(0.85, 1.35, 0.85);
          D0.position.set(api2.pos.x, top - 8e-3 - 4.9 * f * f, api2.pos.z);
        }
        if (t >= DRIP) {
          t -= DRIP;
          api2.n++;
          D0.visible = false;
          bus.emit("c4", { t: "drip", p: api2.pos });
        }
      }
    };
    return api2;
  })();
  const desk = { glasses(v = true) {
    if (H2.glasses) H2.glasses.visible = !!v;
  }, letter(v = true) {
    if (H2.letter) H2.letter.visible = !!v;
  }, tilt: 1, fixed: false, press(k) {
    desk.want = k;
  }, want: 0, k: 0, v: 0, get at() {
    return H2.glasses?.getWorldPosition(new V9()) || null;
  } };
  const lamp = { pos: lampPos, on(v = true) {
    lampK = v === true ? 1 : +v || 0;
  }, now(v) {
    lampV = lampK = +v;
  }, oil(k) {
    oil = cl14(+k);
  }, get k() {
    return lampV;
  } };
  const hand = { p: null, t: null, k: 0, v: 0, set(p, k = 1, t = null) {
    hand.p = p;
    hand.k = p ? k : 0;
    hand.t = t;
  } };
  function dream(v = true) {
    if (v) {
      drip.set(false);
      clock.run(false);
      desk.glasses(false);
    } else {
      drip.set(true, DRIP - 0.45);
      clock.run(true);
      desk.glasses(true);
    }
    api.dreaming = !!v;
  }
  let keyF = null;
  const api = {
    root,
    H: H2,
    build,
    get built() {
      return built;
    },
    lights: L4,
    clock,
    drip,
    desk,
    lamp,
    hand,
    dream,
    dreaming: false,
    wall: null,
    skyK: 1,
    dawnK: 1,
    riverK: 1,
    roomK: 1,
    out: null,
    SEATS,
    get fk() {
      return fk;
    },
    keyBy(f) {
      keyF = f;
    },
    reset,
    key(c, t) {
      if (!on) return void 0;
      if (keyF) {
        const o = keyF(c, t);
        if (o !== void 0) return o;
      }
      if (hand.v > 0.02 && hand.p) {
        const p = hand.p, q = hand.t || [p[0] - 1.2, p[1] - 0.75, p[2]];
        return { p: [p[0], p[1] + 0.02, p[2]], t: q, a: 1.22, pen: 0.7, c: [1, 0.5, 0.19], i: 3.6 * hand.v * fk, near: 0.07, far: 6, air: 0.4, airO: 0.1, sz: 0.05 };
      }
      if (name === "dawn4") return null;
      const v = lampV * fk * (0.62 + 0.38 * oil);
      if (v < 0.01) return null;
      return { p: [lx, ly + 0.345, lz], t: [lx - 0.02, 0, lz - 0.06], a: 1.26, pen: 0.55, c: [1, lerp9(0.4, 0.56, oil), lerp9(0.13, 0.22, oil)], i: 2.7 * v, near: 0.055, far: 4.2, air: 0.5, airO: 0.2, sz: 0.05 };
    }
  };
  function reset() {
    keyF = null;
    hand.set(null);
    hand.v = 0;
    oil = 0.62;
    lampK = lampV = 1;
    clock.run(false);
    clock.set(9, 0, 0);
    drip.set(true, 1.6);
    desk.glasses(false);
    desk.letter(false);
    desk.fixed = false;
    desk.want = desk.k = desk.v = 0;
    api.dreaming = false;
    api.skyK = api.dawnK = api.riverK = 1;
    H2.potLid && (H2.pot.visible = H2.potLid.visible = true);
    wall3?.api.reset();
    api.out?.reset();
  }
  function state(s, c) {
    on = !!c.ch4;
    name = s;
    if (on) ensure();
    root.visible = on;
    for (const k in L4) L4[k].on = false;
    if (!on) {
      api.out?.reset();
      return;
    }
    reset();
    if (s === "up4") lampK = lampV = 0;
    if (s === "dawn4") {
      lampK = lampV = 0;
    }
  }
  const LK = (l, k, v = true) => {
    l.on = v && k > 3e-3;
    l.k = k;
  };
  function update(dt, t) {
    if (!on) return;
    T = t;
    const c = cam.position;
    fk += (0.95 + 0.05 * Math.sin(t * 9.1) * Math.sin(t * 3.7) + (0.03 + 0.1 * (1 - oil)) * Math.sin(t * (23 - 9 * (1 - oil))) * Math.sin(t * 1.3) - fk) * Math.min(1, dt * 14);
    lampV += (lampK - lampV) * (1 - Math.exp(-dt * 6));
    if (lampV < 4e-3) lampV = 0;
    hand.v += (hand.k - hand.v) * (1 - Math.exp(-dt * 7));
    if (hand.v < 4e-3) hand.v = 0;
    const o = 0.45 + 0.55 * oil, a = lampV * fk * o;
    uF.value = lampV * fk * (0.35 + 0.65 * oil);
    uO.value = oil;
    uG.value = a;
    uD.value = Math.max(a * 0.9, name === "dawn4" ? 0.4 : 0.05);
    H2.flame.visible = H2.halo.visible = lampV > 0.01;
    H2.flame.scale.set(1, (0.55 + 0.45 * oil) * (0.92 + 0.16 * fk), 1);
    face4(H2.flame, lx, lz);
    H2.halo.rotation.y = H2.flame.rotation.y;
    {
      const d = desk, g = d.fixed ? 0 : 1;
      d.v += ((d.want - d.k) * 120 - d.v * 9) * dt;
      d.k += d.v * dt;
      H2.table.rotation.z = g * (0.013 + 0.011 * d.k);
      H2.table.rotation.x = g * 4e-3 * d.k;
    }
    LK(L4.main, 2.5 * a);
    LK(L4.up, 0.34 * a);
    LK(L4.bnc, 1.5 * a);
    LK(L4.clk, 0.55 * a);
    LK(L4.room, 1.3 * a * api.roomK);
    LK(L4.river, name === "desk4" ? api.riverK * 1.5 * (0.88 + 0.12 * Math.sin(t * 2.1) * Math.sin(t * 0.9)) : 0, c.y < 4.2);
    if (hand.p) {
      L4.hand.p.set(...hand.p);
      L4.hbnc.p.set(hand.p[0] - 0.3, 0.35, hand.p[2]);
    }
    LK(L4.hand, 1.5 * hand.v * fk);
    LK(L4.hbnc, 0.55 * hand.v * fk);
    {
      const op = wall3?.api.open || 0;
      LK(L4.sky, name === "dawn4" ? (op ? 1.6 : 7) * api.skyK : 0);
      LK(L4.gap, name === "dawn4" ? 58 * op * api.skyK : 0);
      if (op) wall3.api.glow = 0.25 + 0.75 * api.skyK;
    }
    clock.step(dt, t);
    drip.step(dt);
    wall3?.update(dt, t);
    api.out?.update(dt, t);
  }
  return { api, state, update, key: api.key };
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
var S2 = skin2();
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
  prism(M, [[-2.42, 1.03], [-0.86, 1.05], [-0.86, 1.6], [-1.06, 1.6], [-2.3, 1.28]], -0.72, 0.72, { f: S2 });
  const tp = (y) => 1 - 0.1 * Math.max(0, Math.min(1, (y - 1.27) / 0.57));
  prism(M, [[-1.06, 1.27], [1.02, 1.27], [1.02, 1.8], [0.92, 1.84], [-0.92, 1.84], [-1.06, 1.78]], -0.98, 0.98, { f: S2, taper: tp });
  prism(M, [[1, 1.26], [2.22, 1.26], [2.22, 1.42], [1, 1.7]], -0.76, 0.76, { f: S2 });
  for (const s of [-1, 1]) {
    for (let i = 0; i < 9; i++) {
      const z = 1.16 + i * 0.095, y = 1.655 - (z - 1) * 0.2295;
      M.xf(TRS2(s * 0.4, y + 0.02, z, 0, -0.55, 0), () => {
        M.mat({ a: PL, b: "rust", grime: 0.8, blend: 0.25, tint: [0.33, 0.33, 0.25] });
        M.box([-0.24, -6e-3, -0.035], [0.24, 6e-3, 0.035], { bev: 4e-3 });
      });
    }
    M.mat({ a: PL, b: "dirt", grime: 0.6, tint: TINT });
    const fy = 1.285, P2 = [[-2.62, 1.02], [-2.56, 1.15], [-2.42, 1.25], [-2.2, fy], [2.12, fy], [2.36, 1.22], [2.5, 1.1]];
    for (let i = 0; i < P2.length - 1; i++) {
      const [z0, y0] = P2[i], [z1, y1] = P2[i + 1], x0 = s > 0 ? 0.73 : -1.12, x1 = s > 0 ? 1.12 : -0.73;
      const nz2 = Math.max(1, Math.ceil((z1 - z0) / 0.14));
      const w = (z) => {
        const d = fbm2(z * 3 + s * 7, s * 3, 1, 3) - 0.5;
        return d * 0.03;
      };
      const up = (sx, t, p) => ({ ...S2(p), blend: Math.min(1, S2(p).blend + 0.25), d: 0, ao: 1 });
      M.patch([x0, y1 + w(z1), z1], [x1 - x0, 0, 0], [0, y0 + w(z0) - y1 - w(z1), z0 - z1], 4, nz2, up);
      M.patch([x0, y0 - 0.012, z0], [x1 - x0, 0, 0], [0, y1 - y0, z1 - z0], 3, nz2, (a2, b2, p) => ({ ...Smud(p), ao: 0.45 }));
      const xo2 = s > 0 ? 1.12 : -1.12;
      if (s > 0) M.patch([xo2, y0 - 0.045, z1], [0, 0, z0 - z1], [0, 0.045, 0], nz2, 1, (a2, b2, p) => S2(p));
      else M.patch([xo2, y0 - 0.045, z0], [0, 0, z1 - z0], [0, 0.045, 0], nz2, 1, (a2, b2, p) => S2(p));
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
    for (const y of [1.33, 1.78]) rivets(M, [s * X2(y), y, -1], [s * X2(y), y, 0.96], [s, 0.1, 0], 0.1, 0.0135, S2);
    for (const z of [-1, -0.36, 0.3, 0.96]) rivets(M, [s * X2(1.33), 1.33, z], [s * X2(1.78), 1.78, z], [s, 0.1, 0], 0.1, 0.0135, S2);
    M.mat({ a: "char", grime: 1, tint: [0.12, 0.12, 0.12] });
    M.box([s > 0 ? X2(1.63) - 4e-3 : -X2(1.63) - 4e-3, 1.622, -0.78], [s > 0 ? X2(1.63) + 6e-3 : -X2(1.63) + 6e-3, 1.634, -0.58], { bev: 0 });
    M.mat({ a: PL, b: "dirt", grime: 0.7, tint: TINT });
    M.box([s > 0 ? X2(1.66) : -X2(1.66) - 0.02, 1.6, -0.82], [s > 0 ? X2(1.66) + 0.02 : -X2(1.66), 1.655, -0.54], { bev: 6e-3 });
  }
  for (const x of [-0.7, -0.24, 0.24, 0.7]) rivets(M, [x, 1.075, -2.405], [x, 1.265, -2.305], [0, 0.3, -1], 0.1, 0.0135, Sd);
  rivets(M, [-0.66, 1.02, -2.44], [0.66, 1.02, -2.44], [0, 0, -1], 0.095, 0.0135, Sd);
  {
    const n = [0, 0.968, -0.25], A = (x, t) => [x, 1.28 + (1.6 - 1.28) * t + 2e-3, -2.3 + 1.24 * t];
    for (const x of [-0.69, 0.69]) rivets(M, A(x, 0.03), A(x, 0.97), n, 0.1, 0.0135, S2);
    rivets(M, A(-0.62, 0.05), A(0.62, 0.05), n, 0.1, 0.0135, S2);
    rivets(M, A(-0.62, 0.95), A(0.62, 0.95), n, 0.1, 0.0135, S2);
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
  prism(M, [[-1.12, 1.6], [-1.05, 1.6], [-1.05, 1.75], [-1.12, 1.72]], 0.1, 0.62, { f: S2, bev: 6e-3 });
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
    const P2 = [];
    for (let i = 0; i <= 26; i++) {
      const t = i / 26;
      P2.push([-0.66 + 0.02 * Math.sin(t * 9), 1.315 + 0.012 * Math.sin(t * 23), -2 + t * 0 + 0]);
    }
    const C2 = [];
    for (let i = 0; i <= 30; i++) {
      const t = i / 30;
      C2.push([-1 + 0.02 * Math.sin(t * 11), 1.312, -1.9 + 1.7 * t]);
    }
    M.tube(C2, 0.013, 7);
    const C22 = C2.map(([x, y, z]) => [x + 0.055 + 0.012 * Math.sin(z * 7), y + 2e-3, z + 0.04]);
    M.tube(C22, 0.013, 7);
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
    const C2 = [[2.2, 0.98], [2.46, 0.98], [2.74, 0.9], [2.95, 0.72], [3.05, 0.52]];
    for (let i = 0; i < C2.length - 1; i++) {
      const [z0, y0] = C2[i], [z1, y1] = C2[i + 1], a = Math.atan2(y1 - y0, z1 - z0), L = Math.hypot(z1 - z0, y1 - y0);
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
  const K2 = 40, C2 = [[0.7, 0], [0.692, 0.1], [0.676, 0.3], [0.66, 0.48], [0.645, 0.5]], base = M.nv;
  for (let j = 0; j < C2.length; j++) for (let i = 0; i <= K2; i++) {
    const a = i / K2 * 6.28318, r = C2[j][0], x = Math.cos(a) * r, z = Math.sin(a) * r, y = C2[j][1], n = fbm2(x * 1.7 + 3, y * 1.7 + 2, z * 1.7, 3), c = sm(0.47, 0.53, fbm2(x * 0.9 + 5, y, z * 0.9 + 1, 2));
    M.v(x, y, z, Math.cos(a), j === 4 ? 0.9 : 0.035, Math.sin(a), a * 0.68, y, j ? 1 : 0.6, { blend: 0.1 * n, grime: 0.4 + 0.5 * n, dust: 0.1, tint: [0, 1, 2].map((k) => T[k] + (B[k] - T[k]) * c) });
  }
  for (let j = 0; j < C2.length - 1; j++) for (let i = 0; i < K2; i++) {
    const a = base + j * (K2 + 1) + i;
    M.quad(a, a + K2 + 1, a + K2 + 2, a + 1);
  }
  {
    const c = M.v(0, 0.505, 0, 0, 1, 0, 0, 0), r = [];
    for (let i = 0; i <= K2; i++) {
      const a = i / K2 * 6.28318;
      r.push(M.v(Math.cos(a) * 0.645, 0.5, Math.sin(a) * 0.645, 0, 1, 0, Math.cos(a) * 0.645, Math.sin(a) * 0.645, 1, f([Math.cos(a), 2.3, Math.sin(a)])));
    }
    for (let i = 0; i < K2; i++) M.tri(c, r[i + 1], r[i]);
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
  const M = new Mesh3(), R2 = (spr ? SPR : IDL)[2];
  M.mat({ a: "rust", b: "dirt", blend: 0.5, grime: 0.8, tint: [0.26, 0.33, 0.31] });
  wheelX(M, [[R2 - 0.05, -0.12], [R2 - 0.012, -0.12], [R2 - 0.012, 0.12], [R2 - 0.05, 0.12], [R2 - 0.055, 0.03], [R2 - 0.055, -0.03], [R2 - 0.05, -0.12]], 30);
  wheelX(M, [[0.1, -0.12], [0.1, 0.1], [0.085, 0.13], [0.05, 0.15], [0, 0.15]], 18);
  const n = spr ? 0 : 8;
  for (let i = 0; i < n; i++) {
    const a = i / n * 6.28318;
    M.xf(TRS2(0, Math.sin(a) * (R2 * 0.5), Math.cos(a) * (R2 * 0.5), 0, -a), () => M.box([-0.03, -0.035, -R2 * 0.5 + 0.06], [0.03, 0.035, R2 * 0.5 - 0.03], { bev: 0.01 }));
  }
  if (spr) {
    wheelX(M, [[R2 - 0.05, 0], [0.09, 0.02], [0.09, 0.05], [R2 - 0.05, 0.05]], 30);
    wheelX(M, [[0.09, -0.04], [R2 - 0.05, -0.04]], 30);
    for (let i = 0; i < 8; i++) {
      const a = i / 8 * 6.283;
      rivet(M, [0.055, Math.sin(a) * 0.17, Math.cos(a) * 0.17], [1, 0, 0], 0.02);
      rivet(M, [-0.045, Math.sin(a) * 0.17, Math.cos(a) * 0.17], [-1, 0, 0], 0.02);
    }
    for (let i = 0; i < 17; i++) {
      const a = i / 17 * 6.28318;
      M.xf(TRS2(0, Math.sin(a) * (R2 + 0.012), Math.cos(a) * (R2 + 0.012), 0, -a), () => M.box([-0.028, -0.022, -0.045], [0.028, 0.022, 0.035], { bev: 0.01 }));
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
  const P2 = [], arc = (c, a0, a1, n) => {
    for (let i = 0; i <= n; i++) {
      const a = a0 + (a1 - a0) * i / n;
      P2.push([c[0] + Math.cos(a) * (c[2] + 0.012), c[1] + Math.sin(a) * (c[2] + 0.012)]);
    }
  };
  const y0 = 0.045;
  P2.push([WZ[0] - 0.02, y0], [0, y0], [WZ[8] + 0.02, y0]);
  arc(SPR, -1.05, 1.45, 12);
  const top = [SPR[0] + 0.04, SPR[1] + SPR[2] + 0.012];
  const R2 = [...RZ].reverse(), ry = 1.115;
  let prev = [P2[P2.length - 1][0], P2[P2.length - 1][1]];
  for (const z of [...R2, null]) {
    const q = z == null ? [IDL[0] + Math.cos(1.68) * (IDL[2] + 0.012), IDL[1] + Math.sin(1.68) * (IDL[2] + 0.012)] : [z, ry];
    for (let i = 1; i <= 5; i++) {
      const t = i / 5;
      P2.push([prev[0] + (q[0] - prev[0]) * t, prev[1] + (q[1] - prev[1]) * t - 0.028 * 4 * t * (1 - t)]);
    }
    prev = q;
  }
  P2.pop();
  arc(IDL, 1.68, 4.15, 12);
  P2.push(P2[0]);
  const D7 = [0];
  for (let i = 1; i < P2.length; i++) D7.push(D7[i - 1] + Math.hypot(P2[i][0] - P2[i - 1][0], P2[i][1] - P2[i - 1][1]));
  const L = D7[D7.length - 1];
  return { L, at(s) {
    s = (s % L + L) % L;
    let a = 0, b = D7.length - 1;
    while (b - a > 1) {
      const m = a + b >> 1;
      D7[m] <= s ? a = m : b = m;
    }
    const t = (s - D7[a]) / (D7[b] - D7[a] || 1);
    return [P2[a][0] + (P2[b][0] - P2[a][0]) * t, P2[a][1] + (P2[b][1] - P2[a][1]) * t];
  } };
}
function makeTank({ mat: mat2 }) {
  const root = new Group();
  root.name = "tank";
  const mk3 = (M, m2 = mat2) => {
    const o = new Mesh(meshGeo3(M), m2);
    o.castShadow = o.receiveShadow = true;
    return o;
  };
  root.add(mk3(hull2()));
  const tur = new Group();
  tur.position.set(0, 1.862, -0.18);
  tur.add(mk3(turret()));
  root.add(tur);
  const g = new Group();
  g.position.set(0, 0.255, -0.66);
  g.add(mk3(gun()));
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
  const put2 = (o, i, s, x, y, z, a) => {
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
      WZ.forEach((z, i) => put2(wh, k * 9 + i, s, s * TX, WR + 0.058, z, f * off / WR));
      RZ.forEach((z, i) => put2(ro, k * 5 + i, s, s * TX, 1.115 - 0.012 - 0.085 - 0, z, f * off / 0.085));
      put2(id, k, s, s * TX, IDL[1], IDL[0], f * off / IDL[2]);
      put2(sp, k, s, s * TX, SPR[1], SPR[0], f * off / SPR[2]);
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
var RED2 = [0.5, 0.12, 0.1];
var WH = [0.62, 0.6, 0.54];
var loft2 = (M, R2, f) => {
  const b = M.nv, k = R2[0].length - 1;
  R2.forEach((r, j) => r.forEach((p, i) => {
    const a = r[Math.max(0, i - 1)] || p, c = r[Math.min(k, i + 1)] || p, u = (R2[j - 1] || r)[i], d = (R2[j + 1] || r)[i], s = [c[0] - a[0], c[1] - a[1], c[2] - a[2]], t = [d[0] - u[0], d[1] - u[1], d[2] - u[2]];
    const n = [s[1] * t[2] - s[2] * t[1], s[2] * t[0] - s[0] * t[2], s[0] * t[1] - s[1] * t[0]];
    M.v(...p, ...n.map((v) => v * f), p[0] + i * 0.1, p[2], 1, mk2(p));
  }));
  for (let j = 0; j < R2.length - 1; j++) for (let i = 0; i < k; i++) {
    const a = b + j * (k + 1) + i;
    f > 0 ? M.quad(a, a + 1, a + k + 2, a + k + 1) : M.quad(a, a + k + 1, a + k + 2, a + 1);
  }
};
var disc = [];
var mk2 = (p) => {
  let t = G;
  for (const [x, z, r, ax] of disc) {
    const d = ax ? Math.hypot(p[2] - z, p[1] - x) : Math.hypot(p[0] - x, p[2] - z);
    if (d < r) t = RED2;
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
    const R2 = [], n = Math.round(half * 13);
    for (let i = 0; i <= n; i++) {
      const t = i / n, x = x0 + (half - x0) * t, e = Math.max(0, (x - (half - c * 0.52)) / (c * 0.52)), k = Math.sqrt(Math.max(4e-4, 1 - e * e));
      R2.push(af.map(([a, h]) => [s * x, y + dih * x + h * c * k, z + (0.5 + (a - 0.5) * k - 0.5) * c + 0 + c * 0 + (a >= 0 ? 0 : 0)]));
    }
    loft2(M, R2, s);
  }
}
function makePlane({ mat: mat2 }) {
  const M = new Mesh3();
  M.mat({ a: "floor", b: "rust", grime: 0.5 });
  const F = [[-3.05, 0, 0.4, 0.4], [-2.7, 0, 0.52, 0.53], [-2.2, 0, 0.53, 0.55], [-1.7, 0.02, 0.46, 0.55], [-1, 0.04, 0.42, 0.58], [0, 0.05, 0.4, 0.58], [1, 0.06, 0.35, 0.5], [2.4, 0.12, 0.24, 0.36], [3.8, 0.2, 0.12, 0.24], [4.5, 0.24, 0.03, 0.12]];
  disc = [[0.1, 2, 0.3, 1]];
  loft2(M, F.flatMap((s, i) => {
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
    const R2 = [];
    for (let i = 0; i <= 10; i++) {
      const t = i / 10, y = 0.2 + 1.15 * t, k = Math.sqrt(1 - Math.max(0, (t - 0.45) / 0.55) ** 2 + 5e-4), z0 = 3.55 + t * 0.55, z1 = 4.62 - 0.02 * t, m2 = (z0 + z1) / 2, h = (z1 - z0) / 2 * k;
      R2.push([[0, y, m2 + h], [0.035 * k, y, m2], [0, y, m2 - h], [-0.035 * k, y, m2], [0, y, m2 + h]]);
    }
    loft2(M, R2, -1);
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
  const P2 = new Mesh3();
  P2.mat({ a: "timber", tint: [0.42, 0.26, 0.2], grime: 0.4 });
  for (const s of [0, 1]) P2.xf(TRS2(0, 0, 0, 0, 0, s * Math.PI + 0.3), () => {
    for (let i = 0; i < 8; i++) {
      const a = 0.12 + i * 0.145, w = 0.09 * Math.sin(0.5 + i * 0.32) + 0.03;
      P2.xf(TRS2(a, 0, 0, 0, 0.75 - i * 0.075), () => P2.box([-0.075, -w, -0.014], [0.075, w, 0.014], { bev: 4e-3 }));
    }
  });
  P2.mat({ a: "rust", tint: [0.4, 0.38, 0.35] });
  P2.xf(TRS2(0, 0, 0.02, 0, -Math.PI / 2), () => P2.lathe([[0.11, 0], [0.11, 0.1], [0.08, 0.17], [0, 0.21]], 14));
  const prop = new Mesh(meshGeo4(P2), mat2);
  prop.position.set(0, 0, -3.13);
  root.add(prop);
  return { root, prop };
}

// src/props/stage.js
var CH2 = /* @__PURE__ */ new Set(["dusk", "lamp", "black", "rain", "acct", "wire", "low", "sun", "desk4", "dawn4", "up4"]);
var V10 = Vector3;
var FH11 = FH;
var M_ = MARK;
var cl15 = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
var sm13 = (a, b, x) => {
  const t = cl15((x - a) / (b - a));
  return t * t * (3 - 2 * t);
};
var lerp10 = (a, b, k) => a + (b - a) * k;
var geo8 = (M) => wind(meshGeo(M));
var rnd8 = (s) => {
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
function leafMesh(s, W, H2) {
  const M = new Mesh3(), X2 = (a, b) => s > 0 ? [a, b] : [-b, -a], bx = (x0, y0, z0, x1, y1, z1, o) => {
    const [a, b] = X2(x0, x1);
    M.box([a, y0, z0], [b, y1, z1], o);
  };
  const n = 7;
  for (let i = 0; i < n; i++) {
    const t = 0.36 + 0.05 * fbm2(i * 3.1, s * 7, 1, 2);
    M.mat({ a: "plank", grime: 0.6, tint: [t, t * 0.96, t * 0.9] });
    bx(0.012 + i * (W - 0.02) / n, 0.03, -0.045, 6e-3 + (i + 1) * (W - 0.02) / n, H2, 5e-3, { bev: 5e-3, seg: 0.6 });
  }
  for (let i = 0; i < 2; i++) for (let j = 0; j < 3; j++) {
    M.mat({ a: "rust", b: "paint", blend: 0.62, grime: 0.75, wet: j === 0 ? 0.25 : 0, tint: [0.33 + 0.03 * i, 0.35, 0.34 - 0.02 * j] });
    const x0 = 0.01 + i * (W - 0.02) / 2, x1 = 0.02 + (i + 1) * (W - 0.03) / 2, y0 = 0.03 + j * (H2 - 0.03) / 3, y1 = 0.04 + (j + 1) * (H2 - 0.04) / 3, z = 0.01 + 3e-3 * ((i + j) % 2);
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
    const P2 = [];
    for (let i = 0; i <= 18; i++) {
      const a = i / 18 * 6.283;
      P2.push([rx + Math.cos(a) * 0.075, 1.13 + Math.sin(a) * 0.075, 0.055]);
    }
    M.tube(P2, 0.01, 7, { cap: false });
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
    const P2 = [];
    for (let i = 0; i <= 24; i++) {
      const t = i / 24;
      P2.push([-0.42 - 0.9 * t, -0.1 - 1.5 * Math.pow(t, 0.6) + 0.06 * Math.sin(t * 12), 0.1 + 0.25 * Math.sin(t * 5)]);
    }
    M.tube(P2, 0.022, 7);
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
  const pg = new PlaneGeometry(0.17, 0.226, 16, 30), P2 = pg.attributes.position;
  for (let i = 0; i < P2.count; i++) {
    const x = P2.getX(i) / 0.085, q = P2.getY(i) / 0.113, f = Math.abs((q + 1) * 1.5 % 1 - 0.5) * 2;
    P2.setZ(i, 3e-3 + 2e-3 * (1 - f) * (1 - 0.4 * x * x) + 0.01 * Math.pow(cl15(x + q - 1.15), 2) * 3 + 16e-4 * Math.sin(x * 4 + q * 6));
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
  const pc = new Mesh(geo8(pencil), mat2);
  pc.castShadow = true;
  pc.position.set(-0.02, 0.0125, 0.118);
  pc.rotation.y = 0.5;
  top.add(pc);
  const gl = new Group(), fr = new MeshStandardNodeMaterial({ color: 7169628, metalness: 0.9, roughness: 0.36 }), tube2 = (pts, r) => {
    const m = new Mesh(new TubeGeometry(new CatmullRomCurve3(pts.map((p) => new V10(...p))), 24, r, 7), fr);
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
  tube2([[-0.0102, 4e-3, 0], [-4e-3, 85e-4, -2e-3], [4e-3, 85e-4, -2e-3], [0.0102, 4e-3, 0]], 11e-4);
  tube2([[-0.053, 4e-3, 0], [-0.056, 4e-3, -4e-3], [-0.054, 3e-3, -0.05], [-0.05, -1e-3, -0.105], [-0.049, -0.016, -0.128], [-0.05, -0.024, -0.13]], 9e-4);
  tube2([[0.053, 4e-3, 0], [0.056, 4e-3, -4e-3], [0.04, 3e-3, -0.03], [-0.02, 2e-3, -0.04], [-0.046, 0, -0.036]], 9e-4);
  const lens = new MeshPhysicalNodeMaterial({ color: 16777215, roughness: 0.06, metalness: 0, transparent: true, opacity: 0.16, specularIntensity: 1, side: DoubleSide, depthWrite: false });
  const L1 = new Mesh(new CircleGeometry(Rr, 36), lens);
  L1.position.x = -0.0315;
  gl.add(L1);
  const cr = new MeshStandardNodeMaterial({ color: 15265e3, roughness: 0.35, transparent: true, opacity: 0.75, side: DoubleSide, depthWrite: false }), c0 = [6e-3, 5e-3], N = 9, rr = rnd8(21);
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
  const { ctx, scene, mats, fx, R: R2 } = E, bus = ctx.bus, mat2 = mats.dyn, props = {}, Lt = E.light, A = "assets/props/";
  const tl = new TextureLoader(), tex = async (f) => {
    const t = await tl.loadAsync(A + f);
    t.colorSpace = SRGBColorSpace;
    t.anisotropy = 8;
    return t;
  };
  const paper = () => Promise.all(["board", "letter"].map((n) => texK("props/" + n, { p: 3, clamp: true, srgb: true })));
  const netOpen = E.ctx.net, [tBoard, tLetter] = netOpen.alley ? [new CompressedTexture(), new CompressedTexture()] : await paper();
  if (netOpen.alley) netOpen.paper = async () => {
    const maps = await paper();
    for (const [i, t] of [tBoard, tLetter].entries()) {
      t.dispose();
      t.copy(maps[i]);
      t.needsUpdate = true;
    }
  };
  const add = (g, m = mat2, p = scene) => {
    const o = new Mesh(g, m);
    o.castShadow = o.receiveShadow = true;
    p.add(o);
    return o;
  };
  const at2 = ctx.audio?.play ? (n, o) => ctx.audio.play(n, o) : () => {
  };
  const SG = sackGeos(20, 14), SGS = SG.map((g) => weld(g, 0.05)), SHM = new MeshBasicNodeMaterial(), Q = new Quaternion(), EU = new Euler(), MX = new Matrix4(), S12 = new V10(1, 1, 1), v = new V10(), w = new V10();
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
    }, put(h, p, q, s = S12) {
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
  const WS = sackSet(48, "winsacks"), WIN2 = Object.fromEntries(WINDOWS.w2.map((q, i) => ["w2" + "abc"[i], q])), fly = [];
  function layRow(q, l, slit) {
    const r = rnd8(q.z * 31 + l * 7), y = q.y0 - 0.012 + l * 0.212, o = [], odd = l % 2, z0 = q.a0, W = q.a1 - q.a0;
    const c = odd ? [0.5, 1.5, 2.5].map((v2) => v2 / 3) : [0.17, 0.5, 0.83];
    c.forEach((t, i) => {
      if (slit && i === 1) return;
      o.push({ p: new V10(0.27 + (r() - 0.5) * 0.05, y + (r() - 0.5) * 0.012, z0 + t * W + (r() - 0.5) * 0.03), e: [(r() - 0.5) * 0.1, Math.PI / 2 + (r() < 0.5 ? Math.PI : 0) + (r() - 0.5) * 0.2, (r() - 0.5) * 0.13], s: new V10(1.1 + r() * 0.08, 1.08 + r() * 0.12, 1.02 + r() * 0.1), k: Math.floor(r() * 4) });
    });
    return o;
  }
  function blockWin(id, now, kind = "full") {
    const q = WIN2[id];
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
    const q = WIN2[id];
    for (const [x, y, dz2, rx, ry, rz, sx, sy, sz, k] of CUT) {
      EU.set(rx, ry + (id === "w2a" && y < 0.1 ? 0.12 : 0), rz, "YXZ");
      WS.put(WS.add(k + (id === "w2a" ? 1 : 0)), v.set(x, FH11 + y, q.z + dz2), Q.setFromEuler(EU), w.set(sx, sy, sz));
    }
  }
  const railG = (f) => {
    const M = new Mesh3(), y = f * FH11, [x0, z0, x1, z1] = HOIST, t = RAIL.t, r = rnd8(40 + f);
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
      const C2 = [];
      for (let j = 0; j <= 10; j++) {
        const a = j / 10 * 6.283;
        C2.push([x + Math.cos(a) * 0.082, y + 0.82 + k * 0.026 + 8e-3 * Math.sin(a * 2), z + Math.sin(a) * 0.082]);
      }
      M.tube(C2, 0.011, 5, { cap: false });
    }
    return geo8(M);
  };
  const rail = [1, 2].map((f) => add(railG(f)));
  const PS = sackSet(8, "pilesacks"), band = [0, 1, 2, 3].map((k) => {
    const S3 = sackMesh(k + 1, 20, 14), w2 = 15, B = new Mesh3(), P2 = S3.pos.a, N = S3.nor.a;
    B.mat({ a: "plaster", grime: 0.18, tint: [0.98, 0.96, 0.9] });
    for (const [i, o2] of [[8.6, 2e-3], [8.8, 0.01], [10, 0.012], [11.2, 0.01], [11.4, 2e-3]]) for (let j = 0; j < w2; j++) {
      const a = Math.floor(i), u = i - a, A2 = a * w2 + j, C2 = A2 + w2, g = (q, d) => P2[A2 * 3 + d] * (1 - u) + P2[C2 * 3 + d] * u, n = [0, 1, 2].map((d) => (N[A2 * 4 + d] * (1 - u) + N[C2 * 4 + d] * u) / 127);
      B.v(g(0, 0) + n[0] * o2, g(0, 1) + n[1] * o2, g(0, 2) + n[2] * o2, ...n, i * 0.043, j * 0.1, 0.9);
    }
    for (let i = 0; i < 4; i++) for (let j = 0; j < w2 - 1; j++) {
      const a = i * w2 + j;
      B.quad(a, a + 1, a + w2 + 1, a + w2);
    }
    {
      const top = P2[(10 * w2 + 11) * 3 + 1];
      let ty2 = -9;
      for (let j = 0; j < w2; j++) ty2 = Math.max(ty2, P2[(10 * w2 + j) * 3 + 1]);
      B.box([-0.035, ty2 + 4e-3, 0.03], [0.035, ty2 + 0.04, 0.09], { bev: 0.012 });
      for (const s of [-1, 1]) B.xf(TRS2(s * 0.055, ty2 + 0.016, 0.1, 0.18, s * 0.55, s * 0.12), () => B.box([-0.022, -3e-3, 0], [0.022, 3e-3, 0.17], { bev: 1e-3 }));
    }
    const o = new InstancedMesh(geo8(B), mat2, 8);
    o.count = 0;
    o.castShadow = o.receiveShadow = true;
    o.frustumCulled = false;
    scene.add(o);
    return o;
  });
  const PL0 = (() => {
    const q = SACKPILE, r = rnd8(5), o = [], x = q.x0 + 0.24, z = (q.z0 + q.z1) / 2;
    [[0, 0, -0.43], [0, 0, 0.43], [0.44, 0, -0.42], [0.44, 0, 0.44], [0.1, 1, -0.36], [0.14, 1, 0.46], [0.1, 2, 0.06]].forEach(([dx, l, dz2], i) => o.push({ p: new V10(x + dx + (r() - 0.5) * 0.03, FH11 - 0.012 + l * 0.205, z + dz2), e: [(r() - 0.5) * 0.05, Math.PI / 2 + (r() - 0.5) * 0.16, (r() - 0.5) * 0.05], k: i % 4 }));
    return o;
  })();
  const pile2 = (n) => {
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
      b.setMatrixAt(b.count++, MX.compose(s.p, Q, S12));
      b.instanceMatrix.needsUpdate = true;
    });
    band.forEach((b) => {
      b.visible = b.count > 0;
    });
  };
  pile2(3);
  bus.on("pile", (e) => pile2(Math.min(e.n, 3)));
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
  let loose = null;
  bus.on("loose", (e) => {
    if (loose) {
      WS.hide(loose);
      loose = null;
    }
    if (e.at) {
      loose = WS.add(2);
      EU.set(0.05, e.yaw || 0, 0.04, "YXZ");
      WS.put(loose, v.set(...e.at), Q.setFromEuler(EU));
    }
  });
  bus.on("blocked", (e) => {
    blocked[e.w] = 1;
    blockWin(e.w, false, e.slit ? "slit" : "full");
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
        for (let j = 0; j < 3; j++) fx.dust(b.p, { life: R2(0.8, 1.6), s0: 0.08, s1: 0.55, op: 0.26 });
        if (b.l) at2("sack_down", { pos: b.p, vol: 0.5 });
      }
    }
  }
  const DS = sackSet(24, "dropsacks"), bundle = [], free = [];
  const D0 = new V10(9, 7.6, 32), D1 = new V10(1.2, 1.1, 33.6);
  let drT = -1, net = null;
  const netG = new Group();
  netG.visible = false;
  scene.add(netG);
  {
    const M = new Mesh3();
    M.mat({ a: "rope", grime: 0.4, tint: [0.46, 0.42, 0.36] });
    const P2 = (a, b) => [Math.cos(a) * Math.sin(b) * 1.36, -Math.cos(b) * 1.18 + 0.1, Math.sin(a) * Math.sin(b) * 1.36];
    for (let i = 0; i < 14; i++) for (const s of [-1, 1]) {
      const C2 = [];
      for (let j = 0; j <= 16; j++) {
        const t = j / 16;
        C2.push(P2(i / 14 * 6.283 + s * t * 1.7, 0.05 + t * 2.95));
      }
      M.tube(C2, 0.014, 4, { cap: false });
    }
    M.tube([[0, 1.2, 0], [0.05, 2.2, 0.02], [-0.04, 3.4, 0.05], [0.1, 4.6, 0]], 0.022, 6);
    net = add(geo8(M), mat2, netG);
    props.net = net;
  }
  {
    const r = rnd8(77);
    for (let i = 0; i < 44; i++) {
      let p;
      do
        p = [r() * 2 - 1, r() * 2 - 1, r() * 2 - 1];
      while (Math.hypot(...p) > 1);
      const l = Math.cbrt(Math.hypot(...p));
      bundle.push({ o: new V10(p[0] * l * 1.05, p[1] * l * 0.95, p[2] * l * 1.05), q: new Quaternion().setFromEuler(new Euler(r() * 3, r() * 6, r() * 3)), k: i, h: null });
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
    const r = rnd8(9);
    bundle.forEach((b, i) => {
      if (i >= 18) {
        DS.hide(b.h);
        return;
      }
      const a = (i / 18 - 0.5) * 4.6;
      free.push({ h: b.h, p: new V10(1.4 + Math.cos(a) * (0.8 + r() * 0.9), 1.3 + r() * 1.7, 33.6 + Math.sin(a) * (1.8 + r() * 1.2)), q: b.q.clone(), v: new V10(Math.cos(a) * (1.6 + r() * 3.4), r() * 2.8, Math.sin(a) * (1.4 + r() * 2.6)), w: new V10((r() - 0.5) * 7, (r() - 0.5) * 5, (r() - 0.5) * 7), on: true });
    });
    for (let i = 0; i < 46; i++) {
      const a = R2(0, 6.28), s = R2(0.5, 1);
      v.set(1.4 + Math.cos(a) * 2.2, R2(0.1, 1.6), 33.6 + Math.sin(a) * 3.2);
      fx.dust(v, { v: { x: Math.cos(a) * R2(1.5, 6), y: R2(0.4, 2.2), z: Math.sin(a) * R2(1.5, 5) }, life: R2(3, 7), s0: 0.5, s1: R2(2.2, 4.4), op: 0.5 * s, g: -0.05 });
    }
    for (let i = 0; i < 30; i++) fx.dust(v.set(R2(2.2, 3.6), R2(0.2, 3), 33.6 + R2(-3.2, 3.2)), { v: { x: R2(0.4, 1.8), y: R2(-0.2, 0.7), z: R2(-0.8, 0.8) }, life: R2(1.1, 2.2), s0: R2(1.3, 2), s1: R2(3, 4.4), op: 0.95 });
    fx.debris(new V10(1.6, 1, 33.6), 26, 0.07, 5);
  }
  function dropStep(dt) {
    if (drT >= 0) {
      drT += dt;
      const u = Math.min(1, drT / 1.1), fall = u * u;
      v.set(lerp10(D0.x, D1.x, Math.pow(u, 0.9)), lerp10(D0.y, D1.y, fall), lerp10(D0.z, D1.z, u));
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
    const o = add(geo8(leafMesh(s, DW - 8e-3, DOOR.h - 0.02)));
    o.position.set(s > 0 ? DOOR.x0 : DOOR.x1, 0.01, dz);
    return o;
  });
  props.door = leaf[0];
  let dK = 0, dA = 0, dB = 0, dT = 0, dU = 1;
  const OPEN = 1.72;
  const setDoor = (open2, t = 0.01) => {
    dA = dK;
    dB = open2 === true ? 1 : +open2 || 0;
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
    const k = dB > dA ? sm13(0, 1, dU) : Math.pow(dU, 1.7) * (1.7 - 0.7 * dU);
    dK = lerp10(dA, dB, k);
    if (dU >= 1 && dB < dA && dT > 0.5) for (let i = 0; i < 14; i++) fx.dust(new V10(R2(14, 17.5), R2(0.05, 3.2), 53.6), { v: { x: 0, y: 0, z: -R2(0.3, 1.2) }, life: R2(1.5, 3), s0: 0.12, s1: 0.9, op: 0.35 });
    doorPose();
  };
  const beam2 = props.beam = add(geo8(beamMesh())), BP = new V10(M_.beam[0] - 0.1, 0.47, M_.beam[2] + 0.35);
  beam2.visible = false;
  let bT = -1, bOn = false, bK = null, bL = 0;
  bus.on("beam", (e) => {
    bOn = e.on;
    if (e.k !== void 0) bK = e.k;
    if (e.on && !e.lift) {
      bT = 0;
      bL = 0;
      beam2.visible = true;
    }
    if (!e.on) bT = 0;
  });
  const beamStep = (dt, t) => {
    if (bT < 0) return;
    bT += dt;
    if (bOn) {
      const u = Math.min(1, bT / 0.42);
      beam2.position.set(BP.x + (1 - u) * 0.5, lerp10(4.6, BP.y, u * u) + (u >= 1 ? bL : 0), BP.z);
      if (u >= 1) {
        const k = bK ? bK() : 0;
        bL += (k * 0.4 - bL) * Math.min(1, dt * 9);
        const q = 1 - bL / 0.4;
        beam2.rotation.set(0.075 * q, 0.1, 0.18 * q + (k > 0.02 && k < 1 ? Math.sin(t * 37) * 4e-3 : 0));
      } else beam2.rotation.set(lerp10(0.55, 0.075, u), lerp10(0.5, 0.1, u), lerp10(1.1, 0.18, u));
      if (u >= 1 && !beam2.userData.hit) {
        beam2.userData.hit = true;
        for (let i = 0; i < 20; i++) fx.dust(new V10(BP.x + R2(-0.3, 0.3), 0.15, BP.z + R2(-2.2, 2.2)), { v: { x: R2(-1.6, 1.6), y: R2(0.1, 0.9), z: R2(-0.6, 0.6) }, life: R2(2, 4.5), s0: 0.2, s1: 1.7, op: 0.45 });
        fx.debris(new V10(BP.x, 1.2, BP.z), 16, 0.09, 2.4);
        for (let i = 0; i < 10; i++) E.pt.emit(3, new V10(BP.x, 0.5, BP.z + R2(-2, -0.6)), new V10(R2(-1.5, 1.5), R2(1, 3.4), R2(-1, 1)), R2(0.5, 1.1), 0.012, 8e-3, -5, 0.6, Math.random(), 1.3, 1);
      }
    } else {
      beam2.userData.hit = false;
      const u = Math.min(1, bT / 0.3), y0 = BP.y + bL;
      beam2.position.set(BP.x + 0.1 * u, lerp10(y0, 0.16, u * u), BP.z);
      beam2.rotation.set(-0.02 * u, 0.1, 0.34 * u);
      if (u >= 1) {
        if (!beam2.userData.off) {
          beam2.userData.off = true;
          for (let i = 0; i < 18; i++) fx.dust(new V10(BP.x + R2(-0.3, 0.3), 0.1, BP.z + R2(-2.2, 2.2)), { v: { x: R2(-1.2, 1.2), y: R2(0.1, 0.6), z: R2(-0.4, 0.4) }, life: R2(1.8, 3.2), s0: 0.15, s1: 1.3, op: 0.4 });
          for (let i = 0; i < 8; i++) E.pt.emit(3, new V10(BP.x, 0.4, BP.z + R2(-2, -0.6)), new V10(R2(-1.2, 1.2), R2(0.8, 2.6), R2(-0.8, 0.8)), R2(0.5, 1), 0.012, 8e-3, -5, 0.6, Math.random(), 1.3, 1);
        }
        if (bT > 0.5) {
          bT = -1;
          beam2.userData.off = false;
        }
      }
    }
    if (beam2.visible && bOn && Math.random() < dt * 7) fx.smoke(new V10(BP.x, 0.62, BP.z - 1.6 + R2(-0.5, 0.5)), { life: 2.2, s0: 0.06, s1: 0.7, op: 0.3 });
  };
  const board3 = new Group();
  add(geo8(boardMesh()), mat2, board3);
  {
    const m = new MeshStandardNodeMaterial({ map: tBoard, roughness: 0.86 }), p = new Mesh(new PlaneGeometry(1.35, 1), m);
    p.rotation.y = Math.PI;
    p.position.z = -6e-3;
    p.receiveShadow = true;
    board3.add(p);
  }
  board3.position.set(...M_.board);
  board3.visible = false;
  scene.add(board3);
  props.board = board3;
  let boT = -1;
  bus.on("board", (e) => {
    boT = e.on ? 0 : -1;
    board3.visible = e.on;
  });
  const boardStep = (dt, t) => {
    if (boT < 0) return;
    boT += dt;
    const u = sm13(0, 1.5, boT), k = 1 - u;
    board3.position.set(M_.board[0] + Math.sin(t * 0.9) * 0.03, M_.board[1] - k * 1.4 + Math.sin(t * 2.3) * 0.022 + Math.sin(t * 5.1) * 8e-3, M_.board[2]);
    board3.rotation.set(-0.05 + Math.sin(t * 1.7) * 0.018 - k * 0.5, Math.sin(t * 0.8 + 1) * 0.05 + 0.05, Math.sin(t * 1.25) * 0.03 + k * 0.25);
  };
  const keep2 = new Group();
  keep2.position.set(6.4, 0, 47.4);
  scene.add(keep2);
  {
    const r = rnd8(3);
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
        keep2.add(m);
      }
      y += 0.222;
    }
    const top = keepTop(tLetter, mat2);
    top.position.set(0, 0.905, 0);
    top.rotation.set(0.03, 2.45, -0.035);
    keep2.add(top);
    props.keepsake = keep2;
  }
  const kl = Lt.add({ p: [7.35, 1.75, 48.9], c: [0.86, 0.93, 1.06], r: 5, k: 0, pri: 9 }), kl2 = Lt.add({ p: [5.6, 1.5, 46.6], c: [1, 0.72, 0.45], r: 3, k: 0, pri: 8 });
  bus.on("keepsake", () => {
    kl.k = 2.2;
    kl2.k = 0.35;
  });
  const LP2 = new V10(...M_.lamp), lamp = new Group();
  lamp.position.copy(LP2);
  add(geo8(lampMesh2()), mat2, lamp);
  scene.add(lamp);
  const face4 = new Color(0, 0, 0), core = new Color(0, 0, 0), mf = new MeshBasicNodeMaterial({ color: face4 }), mc = new MeshBasicNodeMaterial({ color: core });
  mf.color = face4;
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
  const glow = Lt.add({ p: [LP2.x + 1.2, LP2.y, LP2.z], c: [0.86, 0.93, 1], r: 14, k: 0, pri: 1 });
  bus.on("lamp", (e) => {
    if (e.on) {
      lOn = 1;
      lDead = false;
      lT = -1;
    } else if (lOn || !lDead) {
      lOn = 0;
      lDead = true;
      lT = 0;
      for (let i = 0; i < 60; i++) E.pt.emit(3, new V10(LP2.x + 0.4, LP2.y + R2(-0.3, 0.3), LP2.z + R2(-0.3, 0.3)), new V10(R2(0, 9), R2(-1, 6), R2(-4, 4)), R2(0.6, 1.9), 0.03, 0.012, -9, 0.5, Math.random(), 1.6, 1);
      for (let i = 0; i < 5; i++) fx.smoke(new V10(LP2.x + 0.4, LP2.y, LP2.z), { life: R2(2, 4), s0: 0.3, s1: 2.4, op: 0.4 });
      E.flash(LP2, 900, 30, 9, [0.9, 0.95, 1]);
    }
  });
  bus.on("search", (e) => {
    sT = e.on ? e.t || 6 : 0.3;
  });
  const lampStep = (dt, t) => {
    sT -= dt;
    if (lT >= 0) lT += dt;
    const k = lOn || !lDead && sT > 0 ? 1 : 0, fl = 0.94 + 0.06 * Math.sin(t * 37) * Math.sin(t * 23);
    lamp.userData.k = lerp10(lamp.userData.k || 0, k, 1 - Math.exp(-dt * (k ? 9 : 30)));
    const q = lamp.userData.k * fl;
    face4.setRGB(26 * q, 28 * q, 31 * q);
    const em = lT >= 0 ? Math.exp(-lT * 1.5) * (lT < 2.6 ? 1 : 0) : 0;
    core.setRGB(60 * q + 5 * em, 60 * q + 1.1 * em, 60 * q + 0.12 * em);
    glow.k = q * 90 * (1 - 0.8 * (ctx.play?.weapons?.ads || 0));
  };
  const T = makeTank({ mat: mat2 });
  T.root.visible = false;
  scene.add(T.root);
  const hl = Lt.add({ p: [0, -50, 0], c: [1, 0.8, 0.5], r: 34, dir: [0, -0.12, 1], cos: 0.9, k: 0, pri: 3 }), hot = Lt.add({ p: [0, -50, 0], c: [1, 0.62, 0.3], r: 9, k: 0 });
  let tk = null, rec = 0, ty = 0, tyT = 0, tmr = 0, exh = 0;
  const mz = new V10(), fwd = new V10();
  const hp = new V10();
  let kq = 0;
  E.keyFn = (c, dt) => {
    const on = tk && T.root.visible && c.x < -57.6 && c.x > -75 && c.z < -4 && c.z > -21.5;
    kq = cl15(kq + (on ? dt : -dt) * 1.4);
    if (!on) return null;
    T.lamp.getWorldPosition(hp);
    return { p: [hp.x - 0.25, hp.y + 0.05, hp.z + 0.35], t: [-66.2, 0.75, -9.8], a: 0.52, pen: 0.55, c: [1, 0.86, 0.6], i: 2600 * kq * (0.95 + 0.05 * Math.sin(ctx.time * 47)), near: 0.6, far: 60, air: 0.6 };
  };
  bus.on("tank", (e) => {
    tk = { a: new V10(...e.a.slice(0, 3)), b: new V10(...e.b.slice(0, 3)), T: e.t, t: 0, gone: 0 };
    T.root.visible = true;
    T.root.position.copy(tk.a);
    const d = v.copy(tk.b).sub(tk.a);
    T.root.rotation.set(0, Math.atan2(-d.x, -d.z), 0);
    ty = tyT = 0;
  });
  bus.on("tankfire", (e) => {
    if (!tk) return;
    const P2 = T.root.position;
    if (e?.p) {
      const p = e.p;
      tyT = ty = Math.atan2(-(p[0] - P2.x), -(p[2] - P2.z)) - T.root.rotation.y;
      T.turret.rotation.y = ty;
      T.gun.rotation.x = cl15(Math.atan2(p[1] - 2.1, Math.hypot(p[0] - P2.x, p[2] - P2.z)), -0.1, 0.3);
    }
    rec = 1;
    T.root.updateMatrixWorld(true);
    mz.set(0, 0, -0.95);
    T.gun.localToWorld(mz);
    fwd.set(0, 0, -1).transformDirection(T.gun.matrixWorld);
    E.flash(mz, 900, 60, 12, [1, 0.68, 0.34]);
    for (let i = 0; i < 3; i++) E.pt.emit(4, mz, new V10(), 0.09, 0.8, 1.9, 0, 1, Math.random(), 1.3, 1);
    for (let i = 0; i < 9; i++) E.pt.emit(2, mz, new V10().copy(fwd).multiplyScalar(R2(4, 16)).add(new V10(R2(-1.6, 1.6), R2(-1, 1.6), R2(-1.6, 1.6))), R2(0.12, 0.3), 0.25, R2(0.7, 1.4), 1, 4, Math.random(), 1.2, 1);
    for (let i = 0; i < 16; i++) fx.smoke(v.copy(mz).addScaledVector(fwd, R2(0, 2.6)), { v: { x: fwd.x * R2(1, 5) + R2(-1, 1), y: R2(-0.1, 0.8), z: fwd.z * R2(1, 5) + R2(-1, 1) }, life: R2(2.5, 5), s0: 0.4, s1: R2(1.8, 3.6), op: 0.42 });
    for (let i = 0; i < 14; i++) {
      const a = R2(0, 6.28);
      fx.dust(new V10(P2.x + Math.cos(a) * 1.7, 0.1, P2.z - 1.4 + Math.sin(a) * 1.5), { v: { x: Math.cos(a) * 3, y: 0.5, z: Math.sin(a) * 3 }, life: R2(1.6, 3.2), s0: 0.3, s1: 2, op: 0.4 });
    }
  });
  const tankStep = (dt, t) => {
    if (!tk) return;
    tk.t += dt;
    const u = cl15(tk.t / tk.T), L0 = tk.a.distanceTo(tk.b), pos = (q) => {
      const a = 0.07;
      return q < a ? q * q / (2 * a) / (1 - a / 2 - 0.05) : Math.min(1, (q - a / 2) / (1 - a / 2 - 0.05) * 1);
    };
    const s = Math.min(1, pos(u)), ds = Math.max(0, s - (tk.s || 0)) * L0;
    tk.s = s;
    const sp = dt > 0 ? ds / dt : 0, go = cl15(sp / 2);
    T.root.position.lerpVectors(tk.a, tk.b, s);
    T.root.position.y = (fbm2(s * L0 * 1.1, 3, 1, 2) - 0.5) * 0.1 * go;
    tk.br = lerp10(tk.br || 0, s >= 1 && u < 1 ? 1 : 0, dt * 5);
    T.root.rotation.x = (fbm2(s * L0 * 0.9, 8, 2, 2) - 0.5) * 0.055 * go + Math.sin(t * 41) * 12e-4;
    T.root.rotation.z = (fbm2(s * L0 * 0.7, 1, 9, 2) - 0.5) * 0.045 * go;
    if (ds > 0) T.roll(ds);
    tmr -= dt;
    if (tmr < 0) {
      tmr = R2(2, 4.5);
      tyT = rec > 0 ? tyT : tk.t < tk.T * 0.95 ? R2(0.1, 1.15) : tyT;
    }
    ty += cl15(tyT - ty, -0.32 * dt, 0.32 * dt);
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
      fx.smoke(v, { v: { x: R2(-0.2, 0.2), y: 0.7, z: -1.1 * go }, life: R2(1.4, 2.8), s0: 0.14, s1: 1.5, op: 0.36 });
      if (go > 0.2) for (const x of [-0.95, 0.95]) {
        v.set(x + R2(-0.2, 0.2), 0.08, 2.5).applyMatrix4(T.root.matrixWorld);
        fx.dust(v, { v: { x: R2(-0.5, 0.5), y: R2(0.2, 0.9), z: -R2(0, 0.8) }, life: R2(1.6, 3.6), s0: 0.25, s1: R2(1.2, 2.6), op: 0.4 });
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
  const P0 = new V10(), VEL = 58;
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
    pl.k = 1500 * sm13(3.6, 1.4, Math.abs(q));
  };
  const pin = new Group();
  pin.visible = false;
  scene.add(pin);
  {
    const M = new Mesh3(), W = 0.46, H2 = 0.27, D7 = 0.31, r = rnd8(12);
    for (const s of [-1, 1]) {
      for (let i = 0; i < 4; i++) {
        const y0 = -H2 + i * (2 * H2) / 4 + 4e-3, y1 = -H2 + (i + 1) * (2 * H2) / 4 - 4e-3, t = 0.4 + 0.07 * r();
        if (s > 0 && i === 2) continue;
        M.mat({ a: "plank", grime: 0.6, tint: [t, t * 0.94, t * 0.86] });
        M.box([-W, y0, s * D7 - 0.011], [W, y1, s * D7 + 0.011], { bev: 3e-3 });
        M.box([s * W - 0.011, y0, -D7], [s * W + 0.011, y1, D7], { bev: 3e-3 });
      }
    }
    for (let i = 0; i < 4; i++) {
      const z0 = -D7 + i * (2 * D7) / 4 + 4e-3, z1 = -D7 + (i + 1) * (2 * D7) / 4 - 4e-3, t = 0.43 + 0.06 * r();
      M.mat({ a: "plank", grime: 0.55, tint: [t, t * 0.95, t * 0.87] });
      M.box([-W, -H2 - 0.011, z0], [W, -H2 + 0.011, z1], { bev: 3e-3 });
      if (i === 1) M.xf(TRS2(0.1, H2 + 0.03, (z0 + z1) / 2, 0.06, 0.1, 0.05), () => M.box([-W, -0.011, -0.074], [W * 0.7, 0.011, 0.074], { bev: 3e-3 }));
      else M.box([-W, H2 - 0.011, z0], [W, H2 + 0.011, z1], { bev: 3e-3 });
    }
    M.mat({ a: "timber", grime: 0.6, tint: [0.38, 0.34, 0.28] });
    for (const x of [-1, 1]) for (const z of [-1, 1]) M.box([x * (W - 0.05) - 0.035, -H2, z * (D7 + 0.022) - 0.012], [x * (W - 0.05) + 0.035, H2, z * (D7 + 0.022) + 0.012], { bev: 4e-3 });
    M.mat({ a: "rust", grime: 0.7, tint: [0.24, 0.23, 0.22] });
    for (const x of [-0.18, 0.18]) for (const z of [-1, 1]) M.box([x - 0.018, -H2, z * (D7 + 0.012) - 2e-3], [x + 0.018, H2, z * (D7 + 0.012) + 2e-3]);
    add(geo8(M), mat2, pin);
  }
  let pnT = -1;
  const PN = new V10(3.42, 0.3, 33.98);
  bus.on("pin", (e) => {
    if (e.on) {
      pin.visible = true;
      pin.position.copy(PN);
      pin.rotation.set(0.1, 1.32, -0.16);
      pnT = -1;
    } else {
      pnT = 0;
      for (let i = 0; i < 10; i++) fx.dust(new V10(PN.x + R2(-0.5, 0.5), R2(0.05, 0.4), PN.z + R2(-0.4, 0.4)), { life: R2(1.5, 3), s0: 0.2, s1: 1.1, op: 0.2 });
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
    props.crate = new Mesh(geo8(M), mat2);
    props.crate.castShadow = true;
  }
  const HF = FH || 4.4, LN = [[0.53, 2.02, 28.98, 0.26, 1], [0.53, 2.02, 38.98, 0.24, 1], [0.53, HF + 1.72, 27.2, 0.85, 1], [0.53, HF + 1.72, 37.3, 0.9, 1], [0.53, 2 * HF + 1.72, 29.3, 0.9, 0], [16, 1.8, 17.6, 1, 0], [16, HF + 1.8, 17.6, 0.8, 0], [16, 2 * HF + 1.8, 17.6, 0.8, 0], [22.5, HF / 2 + 1.72, 3.96, 0.62, 0], [22.5, HF * 1.5 + 1.72, 3.96, 0.62, 0]];
  const lnA = add(geo8(lanternMesh(LN.filter((l) => l[4])))), lnB = add(geo8(lanternMesh(LN.filter((l) => !l[4])))), lnF = new MeshBasicNodeMaterial({ color: new Color(9, 4.4, 1.5) }), lnS = new SphereGeometry(0.017, 10, 8).scale(1, 2, 1);
  const LNL = LN.map((l, i) => {
    const f = new Mesh(lnS, lnF);
    f.position.set(l[0], l[1] + 0.145, l[2]);
    scene.add(f);
    return { f, y: l[1], st: l[2] < 5, w: !!l[4], k: l[3], u: 0, s: i * 2.7, L: Lt.add({ p: [l[0] + (l[0] < 1 ? i < 2 ? 0.85 : 0.6 : 0), l[1] + 0.1, l[2] - (l[0] < 1 ? 0 : l[2] < 5 ? -0.45 : 0.4)], c: [4.7, 2.5, 0.93], r: i < 2 || l[2] < 5 ? 7 : 10, k: 0, pri: 1.4 }) };
  });
  let lnOn = 0, lnW = 0;
  const wall3 = await makeWall({ add, geo: geo8, mat: mat2, scene, tex });
  const spill = [20, 30, 40].map((z, i) => ({ z, L: Lt.add({ p: [0.78, 1.62, z], c: [2, 0.86, 0.3], r: 3.6, k: 0, pri: 1.1 }) }));
  const lnState = (s) => {
    wall3.state(s);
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
  const c3 = makeCh3(E, { tLetter, c2: c2.api });
  props.ch3 = c3.api;
  const c4 = makeCh4(E, { c3: c3.api, tLetter });
  props.ch4 = c4.api;
  E.TH4 = () => c4.api;
  let beat = "";
  bus.on("beat", (e) => {
    beat = e.id;
    if (beat === "b3") winB3();
    if (beat === "b2") {
      pile2(0);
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
    c3.state(s, c || {});
    c4.state(s, c || {});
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
    keep2.visible = s === "dawn";
    board3.visible = false;
    boT = -1;
    beam2.visible = false;
    bT = -1;
    bOn = false;
    beam2.userData.hit = false;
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
    const r = rnd8(19);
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
    c3.update(dt, t);
    c4.update(dt, t);
  } };
}

export {
  FH,
  WINDOWS,
  OFF,
  DESK,
  GUN3,
  PHONE3,
  JGAP,
  MARK,
  layout_exports,
  cl2 as cl,
  ss,
  hash4 as hash,
  grid,
  rbox,
  lathe,
  HA,
  HB,
  HT,
  helmP,
  letterTex,
  makeHelmet,
  poleHalf,
  makePole,
  makeLetter,
  makeBag,
  beanGeo,
  makeBand,
  BUCK,
  makeBuckle,
  makeStud,
  makeTab,
  makeRag,
  makeCandy,
  makeFoot,
  heldMats,
  makeScope,
  CH2,
  keepTop,
  PARTS,
  makeStage,
  WX2 as WX,
  HOLE,
  PILE4,
  CRATE4,
  LAMP4,
  SEATS
};
//# sourceMappingURL=chunk-URZLV3EW.js.map
