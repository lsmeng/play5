// 对岸看客(十种,两档,三个姿势同一拓扑)。接口和 src/world/dev/gen/people.js 一样:先 await ready,再 person(kind,lod,pose) → {p,n,s:[槽,遮蔽]…,i}
// lod 0 约 2700–3200 三角,1 约 650–740。pose 0 站着(各人不同)1 合掌 2 张掌。脸朝 -z,脚底 0,身高按 1.7245 做,眼睛在 y=1.611。槽:0 肤 1 发黑 2 衣A 3 衣B 4 白 5 鞋。
// 出自 tools/char/civ.py(身子、头、手和士兵同一套生成器,衣服裁片另外垂过)。
export const KINDS=['old','qipao','worker','girl','gown','mother','coolie','suit','nurse','boy'];
let J,B; const memo=new Map();
export const ready=(async()=>{ const [j,b]=await Promise.all([fetch('assets/char/model/civ.json').then(r=>r.json()),fetch('assets/char/model/civ.bin').then(r=>r.arrayBuffer())]); J=j; B=b; })();
export function person(kind,lod=0,pose=0){ if(!J) throw new Error('civ.js:先 await ready'); const key=kind+lod+pose; if(memo.has(key)) return memo.get(key); const L=J.kinds[kind][lod?1:0], q=Math.min(pose,2), n=L.n, P=new Uint16Array(B,L.p[q],n*3), N=new Int8Array(B,L.nn[q],n*3), S=new Uint8Array(B,L.s,n*2), p=new Array(n*3), nn=new Array(n*3), s=new Array(n*2);
  for(let i=0;i<n*3;i++){ p[i]=P[i]*J.scale+J.off[i%3]; nn[i]=N[i]/127; } for(let i=0;i<n;i++){ s[i*2]=S[i*2]; s[i*2+1]=S[i*2+1]/255; } const o={p,n:nn,s,i:Array.from(new Uint16Array(B,L.i,L.m))}; memo.set(key,o); return o; }
