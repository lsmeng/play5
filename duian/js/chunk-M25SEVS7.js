import {
  AlwaysDepth,
  BoxGeometry,
  BufferAttribute,
  BufferGeometry,
  CanvasTexture,
  DynamicDrawUsage,
  Euler,
  Float32BufferAttribute,
  Fn,
  Group,
  InstancedMesh,
  Matrix4,
  Mesh,
  MeshBasicNodeMaterial,
  NoColorSpace,
  PlaneGeometry,
  Quaternion,
  SRGBColorSpace,
  SphereGeometry,
  TextureLoader,
  Vector2,
  Vector3,
  clamp,
  dot,
  exp,
  float,
  length,
  mix,
  normalView,
  normalize,
  pow,
  smoothstep,
  texture,
  uniform,
  uv$1,
  vec2,
  vec3
} from "./chunk-AUOKWQ6C.js";
import {
  __export
} from "./chunk-PZ5AY32C.js";

// src/level/layout.js
var layout_exports = {};
__export(layout_exports, {
  BOX: () => BOX,
  BREACH: () => BREACH,
  COLS: () => COLS,
  DOOR: () => DOOR,
  DRUM: () => DRUM,
  FALL: () => FALL,
  FH: () => FH,
  GAP2: () => GAP2,
  GATES: () => GATES,
  HATCH: () => HATCH,
  HOIST: () => HOIST,
  HOUSE: () => HOUSE,
  MARK: () => MARK,
  NAVX: () => NAVX,
  PLAY: () => PLAY,
  RAIL: () => RAIL,
  RAMP: () => RAMP,
  RICK: () => RICK,
  SACKPILE: () => SACKPILE,
  SGAP: () => SGAP,
  SLAB: () => SLAB,
  STACKS: () => STACKS,
  STAIR: () => STAIR,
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
var box = (id, x0, y0, z0, x1, y1, z1, surf = "concrete", g = "static", o = {}) => {
  if (x1 - x0 > 1e-3 && y1 - y0 > 1e-3 && z1 - z0 > 1e-3) BOX.push({ id, min: [x0, y0, z0], max: [x1, y1, z1], surf, g, ...o });
};
function wall(id, ax, at, t, a0, a1, y0, y1, holes = [], surf = "concrete", g = "static", cut = null) {
  const A = [.../* @__PURE__ */ new Set([a0, a1, ...holes.flatMap((h) => [h.a0, h.a1]), ...cut ? [cut.a0, cut.a1] : []])].filter((v) => v >= a0 && v <= a1).sort((p, q) => p - q);
  const Y = [.../* @__PURE__ */ new Set([y0, y1, ...holes.flatMap((h) => [h.y0, h.y1]), ...cut ? [cut.y0, cut.y1] : []])].filter((v) => v >= y0 && v <= y1).sort((p, q) => p - q);
  const inR = (r, a, y) => a > r.a0 && a < r.a1 && y > r.y0 && y < r.y1;
  for (let i = 0; i < A.length - 1; i++) {
    let run = null;
    const am = (A[i] + A[i + 1]) / 2;
    const flush = () => {
      if (!run) return;
      const n = id + "_" + BOX.length;
      ax === "x" ? box(n, at, run.y0, A[i], at + t, run.y1, A[i + 1], surf, run.g, { part: id }) : box(n, A[i], run.y0, at, A[i + 1], run.y1, at + t, surf, run.g, { part: id });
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
  const X = [.../* @__PURE__ */ new Set([r[0], r[2], ...holes.flatMap((h) => [h[0], h[2]]), ...cut ? [cut[0], cut[2]] : []])].sort((a, b) => a - b), Z = [.../* @__PURE__ */ new Set([r[1], r[3], ...holes.flatMap((h) => [h[1], h[3]]), ...cut ? [cut[1], cut[3]] : []])].sort((a, b) => a - b);
  const inn = (q, x, z) => x > q[0] && x < q[2] && z > q[1] && z < q[3];
  for (let i = 0; i < X.length - 1; i++) for (let j = 0; j < Z.length - 1; j++) {
    const x = (X[i] + X[i + 1]) / 2, z = (Z[j] + Z[j + 1]) / 2;
    if (holes.some((h) => inn(h, x, z))) continue;
    box(`${id}_${i}_${j}`, X[i], y - SLAB, Z[j], X[i + 1], y, Z[j + 1], "concrete", cut && inn(cut, x, z) ? "slab" : "static", { part: id });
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
box("quay", 7.4, -0.5, 65.4, 90, 1.05, 66, "concrete", "static", { part: "quay" });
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
wall("jt_e", "x", -9, 0.5, 6, 50, 0, 4.2, [{ a0: 12, a1: 18, y0: 0, y1: 4.2 }, { a0: 24, a1: 27, y0: 1, y1: 4.2 }, { a0: 30, a1: 37, y0: 0.7, y1: 4.2 }, { a0: 43, a1: 47, y0: 0, y1: 4.2 }], "brick");
wall("jt_w", "x", -34, 0.5, 4, 50, 0, 7, [{ a0: 20, a1: 26, y0: 0, y1: 7 }], "brick");
wall("jt_n", "z", 4, 0.5, -34, -8.5, 0, 6, [{ a0: -20, a1: -15, y0: 0, y1: 6 }], "brick");
wall("jt_s", "z", 49.5, 0.5, -34, -8.5, 0, 5, [{ a0: -26, a1: -22, y0: 0, y1: 5 }], "brick");
[[-6.5, 15.4, -4.6, 17.2, 0.9], [-5.8, 29, -4.2, 31.2, 0.8], [-6.8, 38, -4.8, 40.4, 1], [-16, 22, -13, 24, 1.1], [-20, 33, -17, 35.4, 1.2], [-15, 41, -12.6, 43, 1]].forEach((s, i) => box("rub" + i, s[0], 0, s[1], s[2], s[4], s[3], "brick", "static", { part: "rubble" }));
var R = (id, ax, at, a0, a1, h, holes = [], t = 0.4) => wall(id, ax, at, t, a0, a1, 0, h, holes, "brick", "ruin");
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
  d_sit: [7.4, 0, 52, 180]
};
var deg = (d) => d * Math.PI / 180;

// src/play/held2.js
var V = Vector3;
var PI = Math.PI;
var cl = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
var ss = (a, b, x) => {
  x = cl((x - a) / (b - a));
  return x * x * (3 - 2 * x);
};
var hash = (n) => {
  const s = Math.sin(n * 127.1) * 43758.5453;
  return s - Math.floor(s);
};
function geo(P, I, U, M) {
  const g = new BufferGeometry(), n = P.length / 3;
  g.setAttribute("position", new Float32BufferAttribute(P, 3));
  g.setAttribute("uv", new Float32BufferAttribute(U || new Float32Array(n * 2), 2));
  const m = new Uint8Array(n * 4);
  if (M) for (let i = 0; i < n * 4; i++) m[i] = cl(M[i], 0, 255);
  else for (let i = 0; i < n; i++) m[i * 4] = 255;
  g.setAttribute("mask", new BufferAttribute(m, 4, true));
  g.setIndex(I);
  g.computeVertexNormals();
  return g;
}
function grid(nu, nv, f, { closed = false, mask, uvf, flip = false } = {}) {
  const P = [], U = [], M = [], I = [], W = nu + 1;
  for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) {
    const u = i / nu, v = j / nv, p = f(closed && i === nu ? 0 : u, v);
    P.push(p[0], p[1], p[2]);
    const q = uvf ? uvf(u, v) : [u, v];
    U.push(q[0], q[1]);
    const m = mask ? mask(u, v, p) : [255, 0, 0, 0];
    M.push(m[0], m[1], m[2], m[3] || 0);
  }
  for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) {
    const a = j * W + i, b = a + 1, c = a + W, d = c + 1;
    flip ? I.push(a, c, b, b, c, d) : I.push(a, b, c, b, d, c);
  }
  const g = geo(P, I, U, M);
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
  const g0 = new BoxGeometry(w, h, d, n, n, n), p = g0.attributes.position, P = [], M = [], q = new V(), c = new V(), H = [w / 2 - r, h / 2 - r, d / 2 - r];
  for (let i = 0; i < p.count; i++) {
    q.fromBufferAttribute(p, i);
    c.set(cl(q.x, -H[0], H[0]), cl(q.y, -H[1], H[1]), cl(q.z, -H[2], H[2]));
    const e = q.clone().sub(c), k = (e.x ? 1 : 0) + (e.y ? 1 : 0) + (e.z ? 1 : 0);
    if (e.lengthSq() > 1e-14) q.copy(c).add(e.normalize().multiplyScalar(r));
    if (dent) dent(q);
    P.push(q.x, q.y, q.z);
    M.push(255, k > 1 ? 150 : 25, 0, 40);
  }
  const g = geo(P, [...g0.index.array], [...g0.attributes.uv.array], M);
  weld(g);
  return g;
}
function weld(g) {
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
  return [Math.sin(u * PI * 2) * r, y, Math.cos(u * PI * 2) * r];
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
    const t = v / 0.7 * PI / 2 * 0.985;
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
  const S = [[[52, 120], [128, 108], [206, 88]], [[120, 44], [118, 110], [122, 176], [150, 200], [196, 196], [206, 168]]];
  for (const L of S) for (let k = 0; k < 420; k++) {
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
  const g = new Group(), msk = (u, v) => [255 - 60 * ss(0.9, 1, v), 30 + 200 * ss(0.965, 1, v) + 60 * ss(0.2, 0, v), 90 * ss(0.7, 0.78, v) * ss(0.96, 0.85, v) + 40 * hash(Math.floor(u * 9)), 30];
  const out = grid(64, 34, (u, v) => helmP(u * PI * 2, v), { closed: true, mask: msk }), inn = grid(48, 22, (u, v) => helmP(u * PI * 2, v, -16e-4), { closed: true, flip: true, mask: (u, v) => [120 + 100 * v, 20, 60, 0] });
  const rim = grid(64, 8, (u, v) => {
    const a = u * PI * 2, p = helmP(a, 1), q = helmP(a, 0.97), t = v * PI * 2, ox = p[0] - q[0], oz = p[2] - q[2], l = Math.hypot(ox, oz) || 1, r = 21e-4;
    return [p[0] + ox / l * Math.cos(t) * r, p[1] + Math.sin(t) * r, p[2] + oz / l * Math.cos(t) * r];
  }, { closed: true, mask: () => [255, 175, 20, 60] });
  const S = {};
  for (const k of ["helm", "helmH"]) {
    S[k] = new Group();
    S[k].add(mesh(out, mats[k][kind], "shell"), mesh(inn, mats[k][kind], "inner"), mesh(rim, mats.helm[kind], "rim"));
    g.add(S[k]);
  }
  const band = grid(48, 3, (u, v) => {
    const a = u * PI * 2;
    return [Math.sin(a) * (HA - 0.011), 0.034 + 0.034 * v, -Math.cos(a) * (HB - 0.012)];
  }, { closed: true, mask: (u, v) => [200, 90 * (v < 0.1), 40, 120] }), tong = [];
  const L = new Group();
  L.add(mesh(band, mats.liner[kind], "band"));
  for (let i = 0; i < 8; i++) {
    const a0 = (i + 0.5) / 8 * PI * 2, t = grid(6, 8, (u, v) => {
      const w = (0.04 - 0.024 * v * v) * (u - 0.5) * 2, a = a0 + w / 0.12, k = Math.sin((1 - v * 0.78) * PI / 2), y = 0.062 + 0.075 * Math.sin(v * PI / 2 * 0.95);
      return [Math.sin(a) * (HA - 0.013) * k, y, -Math.cos(a) * (HB - 0.014) * k];
    }, { mask: (u, v) => [190 - 60 * v, 80 * (Math.abs(u - 0.5) > 0.4), 0, 60] });
    L.add(mesh(t, mats.liner[kind], "tongue"));
    tong.push(t);
  }
  g.add(L);
  const riv = lathe([[2e-4, 26e-4], [3e-3, 22e-4], [46e-4, 8e-4], [5e-3, 0]], 12, () => [255, 160, 40, 60]);
  for (const a of [-1.02, 1.02, PI]) {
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
      const a = PI + (u - 0.5) * -0.62, vv = 0.74 - 0.3 * (1 - v);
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
      const P = q.attributes.position, len = s < 0 ? 0.2 : 0.15;
      for (let j = 0; j <= NS; j++) {
        const v = j / NS, x0 = s * (HA - 8e-3), z0 = -0.012, y = 0.045 - len * v * (1 - 0.12 * Math.abs(sx)), k = v * v, x = x0 * (1 - 0.22 * k) + sx * 0.12 * k + s * 0.012 * Math.sin(v * PI), z = z0 + sz * 0.12 * k + 0.01 * Math.sin(v * 5 + s);
        for (let i = 0; i < 3; i++) {
          const w = (i - 1) * 85e-4, tw = v * 1.1 * s;
          P.setXYZ(j * 3 + i, x + Math.sin(tw) * w * 0.8, y + (i === 1 ? 6e-4 : 0), z + Math.cos(tw) * w);
        }
      }
      P.needsUpdate = true;
      q.computeVertexNormals();
      if (s < 0) {
        const e = NS * 3 + 1;
        buck.position.set(P.getX(e), P.getY(e) + 0.012, P.getZ(e));
        buck.rotation.set(sz, 1.1, sx);
      }
    }
  };
  bend(0, 0);
  if (kind === "vm" && mats.vm?.holes) {
    const a = helmP(0.26, 0.6), b = helmP(PI - 0.33, 0.63);
    mats.vm.holes[0].value.set(a[0], a[1], a[2], 72e-4);
    mats.vm.holes[1].value.set(b[0], b[1], b[2], 0.0125);
  }
  return { g, bend, kind(n) {
    S.helm.visible = n !== "cn_hole";
    S.helmH.visible = n === "cn_hole";
    if (seven) seven.visible = n === "cn7";
  } };
}
var poleHalf = (z) => {
  const u = cl(z / 1.55), k = 1 - 0.26 * Math.pow(Math.abs(u * 2 - 1), 2.2);
  return [0.0205 * k, 0.0118 * k];
};
function makePole(mats, kind = "vm") {
  const g = grid(20, 60, (u, v) => {
    const z = v * 1.55, [a, b] = poleHalf(z), t = u * PI * 2, c = Math.cos(t), s = Math.sin(t), n = v < 4e-3 || v > 0.996 ? 0.82 : 1, pw = (x) => Math.sign(x) * Math.pow(Math.abs(x), 0.72);
    return [pw(c) * a * n, pw(s) * b * n - 0.01 * Math.sin(v * PI) + 12e-4 * Math.sin(z * 9), z];
  }, { closed: true, mask: (u, v) => [255, 40 + 90 * Math.pow(Math.abs(Math.cos(u * PI * 2)), 4), 50 * hash(Math.floor(v * 40)), 150 * ss(0.25, 0.5, v) * ss(0.8, 0.6, v)] });
  const o = new Group();
  o.add(mesh(g, mats.wood[kind], "pole"));
  const cap = grid(20, 1, (u, v) => {
    const [a, b] = poleHalf(0), t = u * PI * 2;
    return [Math.cos(t) * a * 0.8 * v, Math.sin(t) * b * 0.8 * v, 0];
  }, { closed: true, flip: true, mask: () => [180, 0, 120, 0] });
  o.add(mesh(cap, mats.wood[kind], "end"));
  return o;
}
async function makeLetter(mats) {
  let T = null;
  try {
    T = await new TextureLoader().loadAsync(await globalThis.__g.net.blobURL("assets/props/letter.webp", "image/webp", { p: 3 }));
    T.colorSpace = SRGBColorSpace;
    T.anisotropy = 8;
  } catch {
  }
  const W = 0.185, H = 0.247, ph = grid(24, 32, (u, v) => {
    const x = (u - 0.5) * W, y = (0.5 - v) * H, f = Math.abs(v * 3 % 1 - 0.5) * 2;
    return [x, y, 0.01 * (1 - Math.pow(Math.abs(u - 0.5) * 2, 2)) + 35e-4 * f - 35e-4 + 0.012 * Math.pow(Math.max(0, v - 0.72) / 0.28, 2) * (1 - 2 * Math.abs(u - 0.5)) + 3e-3 * Math.sin(u * 7 + v * 5)];
  }, { flip: true, uvf: (u, v) => [u, 1 - v], mask: (u, v) => {
    const f = Math.abs((v * 3 + 0.5) % 1 - 0.5) * 2;
    return [255, 0, 120 * ss(0.1, 0, f), 0];
  } });
  const LC = uniform(new Vector2(0.5, 1)), LW = uniform(new V()), K = mats.kit, m = mats.mk("paper", (m2) => {
    const a = K.tri(K.tex.cloth, 12), b = K.tri(K.tex.metal, 3), c = T ? texture(T, uv$1()).rgb : vec3(0.72, 0.66, 0.52);
    m2.colorNode = c.mul(b.t.mul(0.22).add(0.84)).mul(K.cav.mul(0.22).oneMinus());
    m2.roughnessNode = float(0.92);
    m2.metalnessNode = float(0);
    m2.normalNode = K.bump(a.g.mul(0.4).add(b.g), 0.28);
    const q = uv$1().sub(LC).mul(vec2(0.75, 1));
    m2.emissiveNode = c.mul(mats.vm.fill.mul(0.6)).add(c.mul(c).mul(1.4).mul(LW).mul(exp(q.dot(q).mul(-5)).mul(0.85).add(0.22)));
    m2.side = 2;
  });
  const o = mesh(ph, m.vm, "letter");
  o.lampC = LC;
  o.lampW = LW;
  o.W = W;
  o.H = H;
  return o;
}
function makeBag(mats) {
  const NU = 60, NV = 48, hl = 0.27, o = new Group();
  let kk = -1;
  const P0 = new Float32Array((NU + 1) * (NV + 1) * 3);
  const f = (u, v, k) => {
    const x = (v - 0.5) * 2, ax = Math.abs(x), t = u * PI * 2, c = Math.cos(t), s = Math.sin(t), sl = Math.pow(1 - Math.pow(ax, 4.5), 0.5), full = 0.42 + 0.58 * k, sag = 1 - k, n = Math.sin(t * 3 + x * 4.1) * 0.5 + Math.sin(t * 2 - x * 7.3 + 1.2) * 0.35, wr = sag * (Math.sin(t * 9 + x * 6) * 0.5 + Math.sin(x * 23 + t * 3) * 0.5);
    const a = 0.165 * (1 + 0.1 * sag), b = 0.125 * full * sl * (1 + 0.08 * n) + 7e-3;
    let y = Math.sign(s) * Math.pow(Math.abs(s), 0.85) * b * (s > 0 ? 1 - 0.25 * sag * (1 - ax) : 1) + wr * 6e-3;
    return [x * hl + 0.01 * Math.pow(ax, 9) * Math.sign(x) * c, y - 0.05 * sag * (1 - ax * ax), Math.sign(c) * Math.pow(Math.abs(c), 0.78) * a + wr * 4e-3];
  };
  const g = grid(NU, NV, (u, v) => f(u, v, 1), { closed: true, flip: true, mask: (u, v) => [255 - Math.pow(Math.abs(v * 2 - 1), 9) * 70, 60, 60 * hash(Math.floor(v * 30)), 70] });
  g.attributes.position.setUsage(DynamicDrawUsage);
  const m = mesh(g, mats.sack.vm, "bag");
  o.add(m);
  const lip = new Group(), L = grid(28, 4, (u, v) => {
    const t = u * PI * 2, r = 1 + 0.16 * v + 0.05 * Math.sin(t * 5) * v;
    return [Math.cos(t) * 0.068 * r, 0.01 * Math.sin(v * PI * 0.9) + 4e-3 * Math.sin(t * 7) * v, Math.sin(t) * 0.034 * r];
  }, { closed: true, mask: (u, v) => [200, 200 * v, 0, 0] });
  lip.add(mesh(L, mats.sack.vm, "lip"));
  const bg = beanGeo(), N = 70, bi = new InstancedMesh(bg, mats.bean.vm, N), M = new Matrix4(), q = new Quaternion(), e = new Euler();
  bi.frustumCulled = false;
  for (let i = 0; i < N; i++) {
    const a = i * 2.39996, r = Math.sqrt((i + 0.5) / N);
    M.compose(new V(Math.cos(a) * r * 0.062, 1e-3 + 5e-3 * hash(i) - 4e-3 * r, Math.sin(a) * r * 0.03), q.setFromEuler(e.set(hash(i + 9) * 6, hash(i + 5) * 6, 0)), new V(1, 1, 1).multiplyScalar(0.9 + 0.3 * hash(i + 3)));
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
    weld(g);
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
function makeBand(mat, thick = 24e-4, NS = 56, fray = 0) {
  const NC = 14, g = grid(NC, NS, () => [0, 0, 0], { closed: false, uvf: (u) => [u < 0.5 ? u * 2 : 2 - u * 2, 0], mask: (u) => [255, 0, 0, 0] }), P = g.attributes.position, N = g.attributes.normal, U = g.attributes.uv, K = g.attributes.mask;
  P.setUsage(DynamicDrawUsage);
  N.setUsage(DynamicDrawUsage);
  const m = mesh(g, mat, "band"), T = new V(), n = new V(), w = new V(), c = new V(), pr = new V(), tm = new V();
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
    hg = geo(new Array(NH * 9).fill(0), I, new Array(NH * 6).fill(0).map((_, i) => i % 2 ? hash(i) * 0.3 : 0.98), null);
    hg.attributes.position.setUsage(DynamicDrawUsage);
    hg.attributes.normal.setUsage(DynamicDrawUsage);
    m.add(mesh(hg, mat, "fray"));
  }
  m.lay = (at) => {
    let L = 0;
    const R2 = [];
    for (let j = 0; j <= NS; j++) {
      const o = at(j / NS);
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
        P.setXYZ(q, c.x, c.y, c.z);
        U.setXY(q, x * 0.5 + 0.5, L);
        K.setXYZW(q, 1 - 0.55 * (o.dark || 0), Math.abs(x) > 0.99 ? 0.8 : 0.1 + 0.2 * (o.wear || 0), 0.1 + 0.62 * st * (0.55 + 0.45 * Math.sin(L * 60 + x * 2.2)), 0.2);
      }
    }
    P.needsUpdate = U.needsUpdate = K.needsUpdate = true;
    g.computeVertexNormals();
    weldBand(N, NC, NS);
    N.needsUpdate = true;
    m.L = L;
    if (NH) {
      const hp = hg.attributes.position, hn = hg.attributes.normal;
      for (let i = 0; i < NH; i++) {
        const f = hash(i * 1.7) * NS, j = Math.min(NS - 1, f | 0), A = R2[j], B = R2[j + 1], s = i % 2 ? 1 : -1, ln = 16e-4 + 42e-4 * Math.pow(hash(i + 3), 3), sl = (hash(i + 7) - 0.5) * 1.6, u = f - j;
        c.copy(A.p).lerp(B.p, u).addScaledVector(A.s, s * A.h * 0.97);
        n.copy(A.t).multiplyScalar(3e-4);
        hp.setXYZ(i * 3, c.x - n.x, c.y - n.y, c.z - n.z);
        hp.setXYZ(i * 3 + 1, c.x + n.x, c.y + n.y, c.z + n.z);
        c.addScaledVector(A.s, s * ln).addScaledVector(A.t, sl * ln).addScaledVector(A.n, (hash(i + 11) - 0.4) * ln);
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
  const o = new Group(), [W, H] = BUCK, t = 66e-4, d = 48e-4, m = mats.buckle.vm;
  for (const [w, h, x, y] of [[W, t, 0, H / 2 - t / 2], [W, t, 0, -H / 2 + t / 2], [t, H, -W / 2 + t / 2, 0], [t, H, W / 2 - t / 2, 0]]) {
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
    const a = i / 10 * PI / 2;
    pf.push([Math.sin(a) * R2 + 1e-4, Math.cos(a) * R2 * 0.6]);
  }
  pf.push([R2 * 1.01, -14e-4]);
  const g = lathe(pf, 36, (u, v) => [255 - 110 * ss(0.85, 1, v), 120, 70 * ss(0.86, 1, v), 200]);
  const d = mesh(g, mats.stud.vm, "stud");
  d.rotation.x = PI / 2;
  o.add(d);
  return o;
}
function makeTab(mats, W = 0.0136, H = 0.034, crown = 32e-4) {
  const o = new Group(), TH = 3e-3, per = [], out = (a) => {
    const t = a * PI * 2, c = Math.cos(t), s = Math.sin(t), y0 = H - W;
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
    const [x, y] = out(u), r = v < 0.75 ? v / 0.75 * 0.93 : 0.93 + 0.07 * Math.sin((v - 0.75) / 0.25 * PI / 2), z = v < 0.75 ? TH : TH * Math.cos((v - 0.75) / 0.25 * PI / 2);
    return [x * r, y * r, z + zc(x * r)];
  }, { closed: true, uvf: (u, v) => [0.5 + 0.5 * Math.min(1, v / 0.75 * 0.93 + 0.07 * ss(0.75, 1, v)), per[Math.round(u * 64)]], mask: (u, v) => [255 - 130 * ss(0.93, 1, v), 30 + 190 * ss(0.66, 0.8, v), 60 * ss(0.9, 1, v), 60] });
  o.add(mesh(top, mats.hide.vm, "tab"));
  return o;
}
function makeRag(mats) {
  const o = new Group(), cr = (a, b) => 1 + 0.17 * Math.sin(a * 3 + b * 5) + 0.11 * Math.sin(a * 5 - b * 9) + 0.06 * Math.sin(a * 9 + b * 14), kn = grid(26, 16, (u, v) => {
    const a = u * PI * 2, b = v * PI, n = cr(a, b * 1.3);
    return [3e-3 + Math.sin(b) * Math.cos(a) * 0.0112 * n, Math.cos(b) * 98e-4 * n, 82e-4 + Math.sin(b) * Math.sin(a) * 8e-3 * n];
  }, { closed: true, mask: (u, v) => [235 - 120 * Math.pow(Math.abs(Math.sin(u * 14 + v * 4)), 6), 0, 60 * Math.pow(Math.abs(Math.sin(u * 14 + v * 4)), 8), 0] });
  o.add(mesh(kn, mats.rag.vm, "knot"));
  for (const [y0, tl] of [[48e-4, 0.25], [-5e-3, -0.3]]) o.add(mesh(grid(5, 20, (u, v) => {
    const a = v * PI * 2;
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
      const P = g.attributes.position;
      for (let j = 0; j <= NS; j++) {
        const v = j / NS, l = v * len, w = w0 * (0.42 + 0.62 * ss(0, 0.45, v) - 0.1 * ss(0.6, 1, v) + 0.05 * Math.sin(v * 17 + s)), fan = (s > 0 ? 0.013 : -3e-3) * Math.sin(Math.min(1, v * 1.6) * PI / 2) + (s > 0 ? 0.01 : -2e-3) * v * v, cx = 4e-3 + fan + x * v * v * 0.05 + dn.x * l, cy = dn.y * l - 2e-3 - 4e-3 * v * s, cz = 0.0125 + 7e-3 * Math.sin(v * 2.6 + 0.4 * s) + (s > 0 ? 15e-4 : -2e-3) + z * v * v * 0.05 + dn.z * l, tw = s * (0.12 + 0.55 * v) + 0.25 * Math.sin(v * 5 + s);
        for (let i = 0; i <= NW; i++) {
          const q = (i / NW - 0.5) * 2, cu = 26e-4 * Math.cos(q * 3.4 + v * 5 + s) * (1 - 0.3 * v), e = v > 0.99 ? (hash(i * 3 + s) - 0.35) * 0.011 : 0;
          P.setXYZ(j * (NW + 1) + i, cx + Math.cos(tw) * w * q, cy + dn.y * e, cz + Math.sin(tw) * w * q + cu);
        }
      }
      P.needsUpdate = true;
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
  weld(g);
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
  const o = new Group(), L = 0.262, W0 = (v) => 0.0455 * Math.pow(Math.sin(PI * cl(0.12 + v * 0.86)), 0.42) * (1 + 0.1 * Math.sin(v * 3.2)), up = grid(64, 48, (u, v) => {
    const z = 0.074 - v * L, a = u * PI * 2, c = Math.cos(a), s = Math.sin(a), h = v < 0.42 ? 0.084 - 0.026 * ss(0.12, 0.42, v) : 0.058 - 0.026 * ss(0.42, 1, v);
    const e = v > 0.93 ? Math.sqrt(1 - Math.pow((v - 0.93) / 0.07, 2) * 0.96) : v < 0.06 ? Math.sqrt(1 - Math.pow((0.06 - v) / 0.06, 2) * 0.9) : 1, top = s > 0 ? 1 : 0, seam = top * Math.exp(-Math.pow(c / 0.07, 2)) * 22e-4 * ss(0.4, 0.46, v) * ss(0.99, 0.92, v), cr = top * 13e-4 * Math.sin(v * 95 + c * 3) * ss(0.52, 0.62, v) * ss(0.82, 0.7, v);
    return [(s < 0 ? Math.sign(c) * Math.pow(Math.abs(c), 0.38) : c) * W0(v) * e, Math.max(0.01, 0.012 + h / 2 + Math.sign(s) * Math.pow(Math.abs(s), s > 0 ? 1.15 : 0.75) * h / 2 * e) + seam + cr, z];
  }, { closed: true, flip: true, mask: (u, v) => {
    const a = u * PI * 2, c = Math.cos(a), s = Math.sin(a), q = Math.abs(Math.abs(c) - 0.1);
    return [255 - 90 * (s > 0 ? Math.exp(-q * q / 12e-4) : 0), 70 * ss(0.82, 1, v) + (s > 0 && Math.abs(c) < 0.07 ? 60 : 0), 60 * hash(Math.floor(v * 30)) + 110 * (s < 0.15), 0];
  } });
  o.add(mesh(up, mats.shoe.vm, "shoe"));
  const sole = grid(56, 18, (u, v) => {
    const a = u * PI * 2, sz = Math.sin(a), sx = Math.cos(a), z = 0.074 - L / 2 - sz * (L / 2 + 4e-3), vv = cl((0.074 - z) / L), w = W0(vv) + 35e-4, e = Math.pow(Math.max(0, 1 - sz * sz), 0.3), q = Math.round(v * 18), t = cl((q - 2) / 14), k = q < 3 || q > 15 ? 0 : 1, lay = 9e-4 * Math.sin(t * PI * 12), cap = q === 0 || q === 18 ? 0.02 : q === 1 || q === 17 ? 0.985 : 1;
    return [cap * Math.sign(sx) * (Math.min(w, Math.abs(sx) < 1e-4 ? 0 : w * e) + lay * k), 0.0165 * (1 - t), z + (sz > 0 ? -1 : 1) * lay * k * Math.abs(sz)];
  }, { closed: true, flip: true, mask: (u, v) => {
    const t = cl((v * 18 - 2) / 14);
    return [170 - 80 * (Math.sin(t * PI * 12) < -0.3), 40, 120 + 90 * ss(0.4, 1, t), 0];
  } });
  o.add(mesh(sole, mats.rag.vm, "sole"));
  const vz = (v) => 0.074 - v * L, th = (v) => 0.012 + (v < 0.42 ? 0.084 - 0.026 * ss(0.12, 0.42, v) : 0.058 - 0.026 * ss(0.42, 1, v));
  for (const [v0, sk] of [[0.5, 0.035], [0.57, -0.03]]) o.add(mesh(grid(28, 4, (u, w) => {
    const a = (u * 1.1 - 0.05) * PI, c = Math.cos(a), s = Math.sin(a), v = v0 + (w - 0.5) * 0.03 + sk * c, h = th(v) - 0.012;
    return [c * (W0(v) + 18e-4), Math.max(0.014, 0.012 + h / 2 + Math.sign(s) * Math.pow(Math.abs(s), 1.15) * h / 2) + 22e-4 * Math.sin(w * PI), vz(v)];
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
    const a = u * PI * 2, b = v * PI * 2, r = 36e-4;
    return [Math.cos(a) * (0.04 + Math.cos(b) * r), 0.08 - 0.014 * ss(0.1, -1, Math.sin(a)) + Math.sin(b) * r, 0.028 + Math.sin(a) * (0.046 + Math.cos(b) * r)];
  }, { closed: true, mask: () => [200, 140, 20, 0] });
  o.add(mesh(col, mats.shoe.vm, "collar"));
  const leg = grid(28, 60, (u, v) => {
    const a = u * PI * 2, y = 0.055 + v * 0.4, sp = (v * 9 + u) % 1, r = 0.043 + 0.022 * ss(0.1, 0.75, v) + 22e-4 * (1 - sp);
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
  const K = mats.kit, vm = mats.vm, GL = normalize(vec3(-0.38, 0.6, 0.74)), gl = (pw, a, wide = 0) => {
    const h = dot(normalView, GL).max(0);
    return vm.edge.mul(pow(h, pw).mul(a).add(pow(h, 4).mul(wide)));
  };
  mats.buckle = mats.mk("buckle", (m) => {
    const a = K.tri(K.tex.metal, 26), b = K.tri(K.tex.metal, 9), r = K.sat(b.t.sub(0.46).mul(3));
    m.colorNode = mix(vec3(0.3, 0.29, 0.275), vec3(0.115, 0.062, 0.036), r.mul(K.wear.mul(0.6).oneMinus()));
    m.metalnessNode = r.mul(-0.6).add(0.95);
    m.roughnessNode = r.mul(0.35).add(0.38);
    m.normalNode = K.bump(a.g, 0.3);
    m.aoNode = K.ao;
    m.emissiveNode = gl(22, 0.62, 0.1).mul(r.mul(-0.55).add(1)).mul(vec3(1, 0.97, 0.92));
  });
  mats.stud = mats.mk("stud", (m) => {
    const a = K.tri(K.tex.metal, 20), b = K.tri(K.tex.metal, 6);
    m.colorNode = mix(vec3(0.36, 0.225, 0.085), vec3(0.1, 0.06, 0.028), K.sat(K.cav.mul(1.1).add(b.t.sub(0.5).mul(0.8))));
    m.metalnessNode = float(0.95);
    m.roughnessNode = clamp(float(0.2).add(b.t.sub(0.5).mul(0.3)).add(K.cav.mul(0.4)), 0.12, 0.8);
    m.normalNode = K.bump(a.g, 0.08);
    m.aoNode = K.ao;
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

export {
  FH,
  HOIST,
  DOOR,
  WINDOWS,
  RAIL,
  SACKPILE,
  GAP2,
  STEPS,
  DRUM,
  RICK,
  MARK,
  layout_exports,
  cl,
  ss,
  hash,
  HA,
  HB,
  HT,
  helmP,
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
  makeScope
};
//# sourceMappingURL=chunk-M25SEVS7.js.map
