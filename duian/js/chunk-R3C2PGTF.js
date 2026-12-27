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

export {
  FH,
  HOIST,
  DOOR,
  WINDOWS,
  RAIL,
  SACKPILE,
  MARK,
  layout_exports
};
//# sourceMappingURL=chunk-R3C2PGTF.js.map
