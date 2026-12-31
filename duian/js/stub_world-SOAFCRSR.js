import {
  BoxGeometry,
  BufferGeometry,
  Color,
  DirectionalLight,
  Float32BufferAttribute,
  FogExp2,
  Group,
  HemisphereLight,
  InstancedMesh,
  Matrix4,
  Mesh,
  MeshBasicNodeMaterial,
  MeshStandardNodeMaterial,
  PlaneGeometry,
  PointLight,
  Vector3
} from "./chunk-DOFNRHOP.js";
import "./chunk-PZ5AY32C.js";

// src/core/stub_world.js
var C = { concrete: 7828332, brick: 6245185, sack: 9074e3, wood: 5916210, metal: 3882304, dirt: 3814704 };
async function create(ctx) {
  const { scene, level: L } = ctx, grp = {};
  scene.background = new Color(724242);
  scene.fog = new FogExp2(1380879, 0.012);
  const mats = Object.fromEntries(Object.entries(C).map(([k, c]) => [k, new MeshStandardNodeMaterial({ color: c, roughness: 0.92 })])), unit = new BoxGeometry(1, 1, 1), by = {};
  for (const b of L.BOX) (by[b.g + "|" + b.surf] || (by[b.g + "|" + b.surf] = [])).push(b);
  for (const [k, l] of Object.entries(by)) {
    const [g, s] = k.split("|"), m = new InstancedMesh(unit, mats[s] || mats.concrete, l.length), M = new Matrix4();
    l.forEach((b, i) => {
      const c = b.min.map((v, j) => (v + b.max[j]) / 2), d = b.min.map((v, j) => b.max[j] - v);
      M.makeScale(...d).setPosition(...c);
      m.setMatrixAt(i, M);
    });
    m.castShadow = m.receiveShadow = true;
    m.frustumCulled = false;
    scene.add(m);
    (grp[g] || (grp[g] = [])).push(m);
  }
  for (const r of L.RAMP) {
    const f = (x, z) => r.axis === "x" ? r.yx0 + (r.yx1 - r.yx0) * (x - r.x0) / (r.x1 - r.x0) : r.yz0 + (r.yz1 - r.yz0) * (z - r.z0) / (r.z1 - r.z0), q = [[r.x0, r.z0], [r.x0, r.z1], [r.x1, r.z1], [r.x1, r.z0]].flatMap(([x, z]) => [x, f(x, z), z]);
    const g = new BufferGeometry();
    g.setAttribute("position", new Float32BufferAttribute(q, 3));
    g.setIndex([0, 1, 2, 0, 2, 3]);
    g.computeVertexNormals();
    const m = new Mesh(g, new MeshStandardNodeMaterial({ color: 7104351, side: 2 }));
    m.receiveShadow = true;
    scene.add(m);
    (grp[r.g || "static"] || (grp[r.g || "static"] = [])).push(m);
  }
  const w = new Mesh(new PlaneGeometry(300, 46), new MeshStandardNodeMaterial({ color: 329482, roughness: 0.12, metalness: 0.6 }));
  w.rotation.x = -Math.PI / 2;
  w.position.set(-10, -2.6, 89);
  scene.add(w);
  const far = new Group(), rng = ctx.rng;
  for (let x = -110; x < 110; ) {
    const wd = rng.range(9, 20), h = rng.range(10, 34), b = new Mesh(unit, new MeshStandardNodeMaterial({ color: 2762275, emissive: new Color().setHSL(rng.range(0.03, 0.13), 0.7, 0.5), emissiveIntensity: rng.range(0.08, 0.35) }));
    b.scale.set(wd, h, 14);
    b.position.set(x + wd / 2, h / 2, 131);
    far.add(b);
    x += wd + 1;
  }
  scene.add(far);
  const hemi = new HemisphereLight(5925510, 3811868, 1.1), key = new DirectionalLight(16752736, 2.2);
  key.position.set(-60, 40, -60);
  scene.add(hemi, key, key.target);
  const flare = new PointLight(14674175, 0, 140, 1.2);
  scene.add(flare);
  const lamp = new PointLight(16756838, 30, 18, 1.6);
  lamp.position.set(12, 2.2, 30);
  scene.add(lamp);
  const flash = new PointLight(16763024, 0, 14, 1.5);
  scene.add(flash);
  const parts = [];
  const puff = (p, c, s, n, sp, life) => {
    for (let i = 0; i < n; i++) {
      const m = new Mesh(unit, new MeshBasicNodeMaterial({ color: c, transparent: true, opacity: 0.8 }));
      m.scale.setScalar(s * rng.range(0.4, 1));
      m.position.copy(p);
      scene.add(m);
      parts.push({ m, v: new Vector3(rng.range(-1, 1), rng.range(0.2, 1.2), rng.range(-1, 1)).multiplyScalar(sp), t: life, l: life });
    }
  };
  const set = (g, v) => (grp[g] || []).forEach((m) => m.visible = v);
  set("plug", false);
  set("after", false);
  let fl = null, shk = 0;
  ctx.bus.on("shell", () => set("sgap", false));
  const api = {
    grp,
    state: "",
    setState(s) {
      api.state = s;
      if (s === "breach") {
        set("west", false);
        set("slab", false);
        set("after", true);
      }
      if (s === "plug") set("plug", true);
      if (s === "dawn") set("sgap", false);
      if (s === "street" || s === "night") {
        set("sgap", true);
        set("west", true);
        set("slab", true);
        set("after", false);
        set("plug", false);
      }
      hemi.intensity = s === "dawn" ? 3.4 : 1.1;
      hemi.color.set(s === "dawn" ? 11187910 : 5925510);
      scene.background.set(s === "dawn" ? 9279395 : 724242);
      scene.fog.color.set(s === "dawn" ? 10068136 : 1380879);
    },
    fx: { muzzle(p) {
      flash.position.copy(p);
      flash.intensity = 40;
    }, tracer() {
    }, impact(p, n, surf) {
      puff(new Vector3(p.x, p.y, p.z), C[surf] || 10064e3, 0.05, 4, 1.6, 0.35);
    }, explode(p, r = 4) {
      puff(new Vector3(p.x, p.y, p.z), 16752720, 0.5, 14, 7, 0.7);
      puff(new Vector3(p.x, p.y, p.z), 4866104, 0.9, 16, 3, 2.2);
      flash.position.set(p.x, p.y + 1, p.z);
      flash.intensity = 400;
      shk = 0.5;
    }, smoke() {
    }, fire() {
    }, dust() {
    }, debris() {
    }, flare(p, t = 7) {
      fl = { t, T: t, x: p.x, z: p.z };
    }, searchlight(o) {
      api.sl = o;
    } },
    collapse: { t: 0, on: false, start() {
      api.collapse.on = true;
      api.collapse.t = 0;
    } },
    crowd: { clap() {
    } },
    farbank: far,
    post: { set() {
    } },
    dusk() {
    },
    bank: { isDark: false, off() {
      api.bank.isDark = true;
      ctx.bus.emit("bankoff");
      return ctx.wait(28);
    }, dark() {
      api.bank.isDark = true;
    }, on() {
      api.bank.isDark = false;
    }, k() {
      return api.bank.isDark ? 0 : 1;
    }, blink() {
      return Promise.resolve();
    } },
    kid: { set() {
    }, adult() {
    }, neighbor() {
    }, pos: [-2.1, 10.4, 124] },
    props: { ch2: null },
    update(dt) {
      flash.intensity *= Math.exp(-dt * 22);
      if (fl) {
        fl.t -= dt;
        const k = Math.max(0, fl.t / fl.T);
        flare.position.set(fl.x, 12 + 34 * k, fl.z);
        flare.intensity = fl.t > 0 ? 900 * Math.min(1, k * 6) : 0;
        if (fl.t < 0) {
          fl = null;
          flare.intensity = 0;
        }
      }
      if (api.collapse.on) api.collapse.t += dt;
      for (let i = parts.length; i--; ) {
        const p = parts[i];
        p.t -= dt;
        p.v.y -= dt * 4;
        p.m.position.addScaledVector(p.v, dt);
        p.m.material.opacity = Math.max(0, p.t / p.l);
        if (p.t <= 0) {
          scene.remove(p.m);
          p.m.material.dispose();
          parts.splice(i, 1);
        }
      }
    }
  };
  return api;
}
export {
  create
};
//# sourceMappingURL=stub_world-SOAFCRSR.js.map
