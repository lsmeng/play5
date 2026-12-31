// 人物材质(TSL,WebGPU 和 forceWebGL 都能用)。用法:upgrade(gltf.scene, {quality}) 把 glb 里的 skin / cloth / gear 三种材质换掉。
// skin 的 ORM 图:R 遮蔽 G 粗糙 B 油汗;cloth/gear:R 遮蔽 G 粗糙 B 金属。
import * as THREE from 'three/webgpu';
import { length, texture, uv, vec2, vec3, float, mix, normalMap, normalView, positionViewDirection, clamp, smoothstep, materialRoughness, positionLocal, max, dot, pow, uniform, attribute, normalWorld, positionWorld, cameraPosition, fwidth, mrt, vec4, min } from 'three/tsl';

// 皮下散光:光照到背光边界时红光多走一段。按通道把漫反射往暗面"绕"过去
// 细处遮蔽也挡直射光:凹处(眼窝、鼻翼、褶子)在擦着照的光下先暗下去
const micro=(ao,nl)=>ao?mix(float(1),clamp(clamp(nl,0,1).mul(1.6).add(ao.mul(1.5)).sub(.35),0,1),.85):float(1);
class ClothModel extends THREE.PhysicalLightingModel {
  constructor(sheen,ao){ super(false,sheen,false,false,false,false); this.aoN=ao; }
  direct(input,builder){ super.direct({...input,lightColor:input.lightColor.mul(micro(this.aoN,dot(normalView,input.lightDirection)))},builder); }
}
class SkinModel extends THREE.PhysicalLightingModel {
  constructor(o){ super(o.clearcoat,false,false,false,false,false); this.wrap=o.wrap; this.tint=o.tint; this.aoN=o.ao; this.eye=o.eye; }
  direct(input,builder){
    const {lightDirection,reflectedLight}=input; const ms=micro(this.aoN,dot(normalView,lightDirection)), lightColor=input.lightColor.mul(ms);
    // 角膜上每盏灯的高光封顶(按那盏灯自己的强弱),不然灯一近眼睛就像发光
    const S0=this.eye?[reflectedLight.directSpecular,this.clearcoatSpecularDirect].map(x=>x&&[x,x.toVar()]):[]; super.direct({...input,lightColor},builder);
    for(const e of S0) if(e) e[0].assign(mix(e[0],e[1].add(min(e[0].sub(e[1]),input.lightColor.mul(TUNE.glint))),this.eye));
    const nl=dot(normalView,lightDirection); const w=this.wrap;                       // vec3 每通道绕多少
    const wrapped=clamp(nl.add(w).div(w.add(1)),0,1); const soft=wrapped.mul(wrapped).mul(float(1).add(w).div(1.0)); const add=max(soft.sub(clamp(nl,0,1)),0).mul(this.tint);
    // 眼神光:把灯往镜头这边拉一点再算高光,角膜上总有一个亮点,颜色、强弱、遮挡都跟着真灯走
    if(this.eye){ const L=lightDirection.add(positionViewDirection.mul(1.15)).add(vec3(0,.32,0)).normalize(), h=L.add(positionViewDirection).normalize(), g=pow(clamp(dot(normalView,h),0,1),700); reflectedLight.directSpecular.addAssign(input.lightColor.mul(g).mul(this.eye).mul(CATCH)); }
    reflectedLight.directDiffuse.addAssign(lightColor.mul(add).mul(THREE.TSL?.diffuseColor??diffuseC).mul(1/Math.PI));
  }
}
import { diffuseColor as diffuseC } from 'three/tsl';
const CATCH=uniform(.13);
export class SkinMaterial extends THREE.MeshPhysicalNodeMaterial {
  constructor(p){ super(p); this.skinWrap=uniform(new THREE.Vector3(.17,.075,.045)); this.skinTint=uniform(new THREE.Vector3(.80,.66,.56)); }
  setupLightingModel(){ return new SkinModel({clearcoat:true,wrap:this.skinWrap,tint:this.skinTint,ao:this.aoMicro,eye:this.eyeMask}); }
}
export class ClothMaterial extends THREE.MeshPhysicalNodeMaterial { setupLightingModel(){ return new ClothModel(this.useSheen,this.aoMicro); } }
// 12-26 10:30 灯修好后重定:贴图里布压到六成,这里再乘 .78(合起来约原来的一半),火光下脸和盔才跳得出来。总导演可微调
// eye:盔檐阴影里角膜上留一粒小亮点(灯照不到也有),0 = 关;glint:灯在角膜上的高光上限,越小越暗
const EYEDIR=vec3(-.16,.24,.957);
export const TUNE=globalThis.__tune={catch:CATCH,eye:uniform(.22),glint:uniform(.24),skin:uniform(.94),skinc:uniform(new THREE.Vector3(1.07,.93,.79)),oil:uniform(1.25),dry:uniform(.03),soot3:uniform(1),hand3:uniform(1),hdirt:uniform(1),pore:uniform(1.35),soot:uniform(.62),cloth:uniform(.78),crumple:uniform(.10),gear:uniform(.85),drab:uniform(.75),drabc:uniform(new THREE.Vector3(1.08,1,.84)),drabe:uniform(new THREE.Vector2(0,.1))}; // drab:中国兵的蓝布往灰里拉多少(史实灰蓝),drabc 灰的偏色(再暖就成土黄,像日兵),drabe 多蓝才算蓝布;只动偏蓝的布,绑腿、带子、日兵不动
const OURS=/^(he|feng|luo|cai|gu|qin|tao|ding|heyao|shi|lu1|lu2)$/;
export const FACEC=uniform(new THREE.Vector3(1,.97,.94));
const SKINK={}, CLOTHK={}, SOOT={he:.12,feng:.47,luo:.71,cai:.29,gu:.83,qin:.58,tao:.05,ding:.37,heyao:.66,shi:.21,lu1:.92,lu2:.76};
let poreT;
function noiseTex(n,f,rep=true){ const c=new Uint8Array(n*n*4); for(let y=0;y<n;y++)for(let x=0;x<n;x++){ const v=f(x,y); c.set([v[0],v[1],v[2],v[3]??255],(y*n+x)*4); } const t=new THREE.DataTexture(c,n,n); t.wrapS=t.wrapT=THREE.RepeatWrapping; t.minFilter=THREE.LinearMipmapLinearFilter; t.magFilter=THREE.LinearFilter; t.generateMipmaps=true; t.anisotropy=4; t.needsUpdate=true; return t; }
// 可无缝平铺的毛孔高度 → 法线
function poreMap(n=256){ if(poreT) return poreT; let s=7; const R=()=>{ s=(s*16807)%2147483647; return s/2147483647; }; const P=[]; const G=18; for(let j=0;j<G;j++)for(let i=0;i<G;i++) P.push([(i+R())*n/G,(j+R())*n/G,.5+.8*R()]); const H=new Float32Array(n*n);
  for(const [px,py,a] of P){ const r=3.4*a; for(let y=-9;y<=9;y++)for(let x=-9;x<=9;x++){ const X=(Math.round(px)+x+n)%n,Y=(Math.round(py)+y+n)%n,d=Math.hypot(x+Math.round(px)-px,y+Math.round(py)-py); H[Y*n+X]-=a*Math.exp(-(d*d)/(r*r)); } }
  for(let k=0;k<n*n;k++) H[k]+=(R()-.5)*.25; const oc=[4,9,19,40].map((q,i)=>{ const g=new Float32Array(q*q).map(()=>R()); return [q,[.5,.27,.15,.08][i],g]; }), sm=(x,y)=>{ let h=0; for(const [q,a,G] of oc){ const X=x/n*q,Y=y/n*q,i=Math.floor(X),j=Math.floor(Y),u=X-i,v=Y-j,U=u*u*(3-2*u),V=v*v*(3-2*v),c=(a,b)=>G[(b%q)*q+a%q]; h+=a*((c(i,j)*(1-U)+c(i+1,j)*U)*(1-V)+(c(i,j+1)*(1-U)+c(i+1,j+1)*U)*V); } return h; }; const g=(x,y)=>H[((y+n)%n)*n+(x+n)%n]; return poreT=noiseTex(n,(x,y)=>{ const dx=(g(x+1,y)-g(x-1,y))*.5,dy=(g(x,y+1)-g(x,y-1))*.5,l=1/Math.hypot(dx,dy,1); return [(-dx*l*.5+.5)*255,(-dy*l*.5+.5)*255,(H[y*n+x]*.35+.75)*255|0,sm(x,y)*255|0]; }); }
let weaveT;
// 平纹布:经纬交织的法线 + 高度
function weaveMap(n=256){ if(weaveT) return weaveT; const N=32,c=n/N; let s=11; const R=()=>{ s=(s*16807)%2147483647; return s/2147483647; }; const jw=[...Array(N)].map(()=>[.75+.5*R(),(R()-.5)*1.6]),jh=[...Array(N)].map(()=>[.75+.5*R(),(R()-.5)*1.6]); const H=new Float32Array(n*n);
  for(let y=0;y<n;y++)for(let x=0;x<n;x++){ const i=Math.floor(x/c)%N,j=Math.floor(y/c)%N,u=(x%c)/c-.5,v=(y%c)/c-.5,up=(i+j)&1; const a=Math.cos(u*Math.PI)*jw[i][0],b=Math.cos(v*Math.PI)*jh[j][0]; H[y*n+x]=up?a*(.55+.45*Math.cos(v*Math.PI)):b*(.55+.45*Math.cos(u*Math.PI)); H[y*n+x]=H[y*n+x]*2.2+(R()-.5)*.35; }
  const g=(x,y)=>H[((y+n)%n)*n+(x+n)%n]; return weaveT=noiseTex(n,(x,y)=>{ const dx=(g(x+1,y)-g(x-1,y))*.5,dy=(g(x,y+1)-g(x,y-1))*.5,l=1/Math.hypot(dx,dy,1); return [(-dx*l*.5+.5)*255,(-dy*l*.5+.5)*255,Math.min(255,H[y*n+x]*90+40)]; }); }
let crumT;
// 揉皱的棉布:细折的脊线(可平铺)→ 法线 + 高度。烘进贴图的褶子每毫米不到一个像素,近看靠它撑住清楚的边
function crumpleMap(n=512){ if(crumT) return crumT; let s=23; const R=()=>{ s=(s*16807)%2147483647; return s/2147483647; }; const N1=(f)=>{ const g=new Float32Array(f*f*2); for(let i=0;i<f*f;i++){ const a=R()*6.2832; g[i*2]=Math.cos(a); g[i*2+1]=Math.sin(a); } const q=t=>t*t*t*(t*(t*6-15)+10); return (x,y)=>{ x=((x%f)+f)%f; y=((y%f)+f)%f; const i=Math.floor(x),j=Math.floor(y),u=x-i,v=y-j,i1=(i+1)%f,j1=(j+1)%f,d=(a,b,p,r)=>g[(b*f+a)*2]*p+g[(b*f+a)*2+1]*r; const A=d(i,j,u,v),B=d(i1,j,u-1,v),C=d(i,j1,u,v-1),D=d(i1,j1,u-1,v-1),U=q(u),V=q(v); return A+(B-A)*U+(C-A)*V+(A-B-C+D)*U*V; }; };
  const w1=N1(5),w2=N1(5),o=[[7,1.],[13,.6],[23,.34],[41,.16]].map(([f,a])=>[f,a,N1(f)]), m=N1(4), sx=N1(128), H=new Float32Array(n*n); for(let y=0;y<n;y++)for(let x=0;x<n;x++){ const u=x/n,v=y/n,du=.035*w1(u*5,v*5),dv=.035*w2(u*5,v*5); let h=0; for(const [f,a,N] of o){ const e=1-Math.min(1,Math.abs(N((u+du)*f,(v+dv)*f))*2.6); h+=a*e*e*e; } H[y*n+x]=h*(.55+.9*Math.max(0,.35+m(u*4,v*4)))*6+(R()-.5)*.22; }
  const g=(x,y)=>H[((y+n)%n)*n+(x+n)%n]; return crumT=noiseTex(n,(x,y)=>{ const dx=(g(x+1,y)-g(x-1,y))*.5,dy=(g(x,y+1)-g(x,y-1))*.5,l=1/Math.hypot(dx,dy,1); return [(-dx*l*.5+.5)*255,(-dy*l*.5+.5)*255,Math.max(0,Math.min(255,H[y*n+x]*20+70))]; }); }
const nm=(t,uvN,k)=>{ const c=texture(t,uvN).xyz.mul(2).sub(1); return vec3(c.xy.mul(k),c.z); };
const blendN=(a,b)=>vec3(a.xy.add(b.xy),a.z).normalize();
export function skinMaterial(src,{detail=1,who}={}){
  const m=new SkinMaterial(); m.name='skin'; const U=uv(), a=src.map, n=src.normalMap, r=src.roughnessMap||src.aoMap; const orm=texture(r,U); const base=nm(n,U,float(1));
  // 眼珠(油=1 且很光)和牙不要毛孔
  const eye=smoothstep(.93,.99,orm.b).mul(smoothstep(.09,.13,orm.g).oneMinus()); m.eyeMask=eye;
  const hx=U.mul(2048), hair=smoothstep(1500,1503,hx.x).mul(smoothstep(1663,1666,hx.x).oneMinus()).mul(smoothstep(1916,1919,hx.y)).mul(smoothstep(1985,1988,hx.y).oneMinus()); m.hairMask=hair; const ear=smoothstep(1662,1665,hx.x).mul(smoothstep(1536,1539,hx.y)).mul(smoothstep(1918,1921,hx.y).oneMinus());
  const fv=pow(clamp(dot(normalView,positionViewDirection),0,1).oneMinus(),2.2); const ne=vec3(eye.oneMinus(),eye.oneMinus(),1), NP=k=>blendN(base,vec3(nm(poreMap(),U.mul(vec2(34,34)),float(k)).xy.add(nm(poreMap(),U.mul(vec2(15.3,14.1)).add(.37),float(k).mul(1.25)).xy),1).mul(ne)); const N=detail?NP(.55*detail):base, Nc=detail?NP(TUNE.pore):base;
  /* 眼珠贴图上直接点:上方一粒窗光、斜下一抹散光,虹膜提亮看得出褐色和瞳孔;跟着受光走,黑处不自己发亮 */ const ed=U.sub(vec2(.75,.8125)).mul(16), er=length(ed), ir=smoothstep(.62,.57,er).mul(eye).toVar(), pu=smoothstep(.21,.26,er), c1=smoothstep(.135,.075,length(ed.sub(vec2(-.17,-.23)).mul(vec2(1,.85)))).mul(eye).toVar(), c2=smoothstep(.17,.03,length(ed.sub(vec2(.22,.25)))).mul(eye).mul(.16);
  const raw0=texture(a,U).rgb, rawB=texture(a,U).bias(2.6).rgb, skn=max(eye,hair).oneMinus(); /* 深色毛发往周围肤色里化开一些:眉边不像贴上去的,胡茬不像墨点 */ const raw=raw0.add(max(rawB.sub(raw0),vec3(0)).mul(skn).mul(.46)).toVar(), rl=dot(raw,vec3(.3,.59,.11)), brow=smoothstep(.085,.030,rl).mul(max(eye,hair).oneMinus()).toVar(); /* 眉毛胡茬:不许有油光,压成褐黑,别像墨画的 */
  /* 内眼角的坑:别在那儿亮成一滴泪(十张脸贴图展开一样,位置写死) */ const cq=vec2(hx.x.sub(1024).abs().sub(99).div(27),hx.y.sub(614).div(24)), canth=smoothstep(1,.35,length(cq)).toVar(); /* 烟灰:颧骨、额头、下巴上几片,每人不一样 */ const so1=texture(poreMap(),U.mul(vec2(1.9,1.7)).add(SOOT[who]??.31)).a, so2=texture(poreMap(),U.mul(vec2(7.3,6.7)).add(.6)).a, soot=smoothstep(.50,.72,so1.mul(.72).add(so2.mul(.28))).mul(skn).mul(TUNE.soot).toVar(), pz=texture(poreMap(),U.mul(vec2(15.3,14.1)).add(.37)).z.div(.70);
  const skc=raw.mul(mix(float(1),clamp(pz,.6,1.12),float(.42).mul(skn))).mul(mix(vec3(1),vec3(.50,.47,.45),soot)).mul(mix(vec3(SKINK[who]||1).mul(TUNE.skin).mul(TUNE.skinc),vec3(1),max(eye,hair))).max(vec3(.070,.051,.038).mul(brow)).toVar();
  m.colorNode=mix(skc.mul(ir.mul(pu).mul(1.5).add(1)).add(vec3(.020,.011,.006).mul(ir).mul(pu)),vec3(.86,.83,.78),max(c1,c2)).min(.86); m.normalNode=normalMap(N.mul(.5).add(.5)); m.clearcoatNormalNode=normalMap(Nc.mul(.5).add(.5)); m.roughnessNode=clamp(orm.g.add(soot.mul(.16)),.05,1); m.metalnessNode=float(0); m.aoNode=orm.r.mul(eye.mul(.5).oneMinus()); m.aoMicro=orm.r; const so=max(smoothstep(.10,.55,orm.r).mul(ear.mul(.8).oneMinus()),eye); m.clearcoatNode=mix(clamp(orm.b.mul(TUNE.oil).add(TUNE.dry),0,.40),float(1),eye).mul(hair.oneMinus()).mul(brow.mul(.94).oneMinus()).mul(canth.mul(.9).oneMinus()).mul(soot.mul(.6).oneMinus()).mul(so).mul(mix(float(1),float(.30),fv.mul(eye.oneMinus()))); m.clearcoatRoughnessNode=mix(mix(float(.48),float(.35),smoothstep(.06,.42,orm.b)),float(.05),eye); m.specularIntensityNode=mix(float(.75),float(.14),max(hair,brow)).mul(canth.mul(.85).oneMinus()).mul(so).mul(mix(float(1),float(.45),fv.mul(eye.oneMinus()))); m.emissiveNode=vec3(1,.86,.70).mul(pow(clamp(dot(normalView,EYEDIR),0,1),1400)).mul(eye).mul(TUNE.eye).add(vec3(1,.92,.82).mul(c1).mul(TUNE.eye).mul(.16)); m.ior=1.42; m.side=THREE.DoubleSide; m.shadowSide=THREE.BackSide; return m;
}
// 新的中档、远档头(art/face 的 mid.glb):颜色一张,另一张 = 法线 xy、粗糙、凹处。眼珠在图的一格里(中心 .75,.625),牙在 .917,.875
export function headMaterial(src,{detail=1,who}={}){
  const m=new SkinMaterial(); m.name='face'; const U=uv(), t=texture(src.normalMap,U), raw0=texture(src.map,U).rgb, box=(a,b,c,d)=>smoothstep(a-.002,a+.002,U.x).mul(smoothstep(b-.002,b+.002,U.x).oneMinus()).mul(smoothstep(c-.002,c+.002,U.y)).mul(smoothstep(d-.002,d+.002,U.y).oneMinus()), eye=box(.670,.830,.508,.742).toVar(), mouth=box(.664,1.01,.747,1.01).toVar(); m.eyeMask=eye;
  const skn=max(eye,mouth).oneMinus(), rl=dot(raw0,vec3(.3,.59,.11)), hair=smoothstep(.075,.028,rl).mul(skn).toVar(), base=vec3(t.xy.mul(2).sub(1).mul(detail?.95:.8).mul(eye.oneMinus()),1), p1=texture(poreMap(),U.mul(vec2(38,38))), N=detail?blendN(base,vec3(p1.xyz.mul(2).sub(1).xy.mul(.42).mul(skn).mul(hair.oneMinus()),1)):base;
  const so1=texture(poreMap(),U.mul(vec2(1.9,1.7)).add(SOOT[who]??.31)).a, so2=texture(poreMap(),U.mul(vec2(7.3,6.7)).add(.6)).a, soot=smoothstep(.50,.72,so1.mul(.72).add(so2.mul(.28))).mul(skn).mul(TUNE.soot).mul(TUNE.soot3).mul(.8).toVar();
  const ed=U.sub(vec2(.75,.625)).mul(vec2(38,38)), c1=smoothstep(.34,.16,length(ed.sub(vec2(-.30,-.36)).mul(vec2(1.25,.85)))).mul(eye).toVar(), fv=pow(clamp(dot(normalView,positionViewDirection),0,1).oneMinus(),2.2);
  m.colorNode=mix(raw0.mul(mix(vec3(1),vec3(.50,.46,.43),soot)).mul(mix(FACEC.mul(.90),vec3(1),max(eye,mouth))).mul(mix(float(1),float(.36),mouth)).mul(mix(float(1),t.a,.35)),vec3(.62,.60,.56),c1.mul(.24)).min(.86); m.normalNode=normalMap(N.mul(.5).add(.5)); m.clearcoatNormalNode=m.normalNode; const oil=smoothstep(.52,.36,t.b);
  m.roughnessNode=mix(clamp(t.b.add(soot.mul(.16)),.30,1),float(.10),eye); m.metalnessNode=float(0); m.aoNode=t.a.mul(mix(float(1),float(.35),mouth)); m.aoMicro=mix(t.a,float(1),eye); m.clearcoatNode=mix(oil.mul(.15).add(.03).mul(soot.mul(.6).oneMinus()).mul(hair.oneMinus()).mul(mix(float(1),float(.30),fv)),float(.32),eye).mul(mouth.mul(.6).oneMinus()); m.clearcoatRoughnessNode=mix(float(.40),float(.05),eye); m.specularIntensityNode=mix(float(.72),float(.14),hair).mul(smoothstep(.10,.55,t.a)).mul(mix(float(1),float(.45),fv.mul(eye.oneMinus())));
  m.emissiveNode=vec3(1,.92,.82).mul(c1).mul(TUNE.eye).mul(.03); m.ior=1.42; m.side=THREE.DoubleSide; m.shadowSide=THREE.BackSide; return m;
}
export function clothMaterial(src,{detail=1,name='cloth',who}={}){
  const m=new ClothMaterial(); m.name=name; m.mapT=src.map; const U=uv(), orm=texture(src.roughnessMap,U), base=nm(src.normalMap,U,float(1)); const w=texture(weaveMap(),U.mul(56)); const fw=max(fwidth(U.x),fwidth(U.y)).mul(56*32); const k=smoothstep(.55,.72,orm.g).mul(smoothstep(.35,.95,fw).oneMinus());           // 只有布(粗糙)才有布纹,皮和铁没有
  const cr=texture(crumpleMap(),U.mul(vec2(9,9))), kc=smoothstep(.55,.72,orm.g).mul(TUNE.crumple); const N=detail&&name==='cloth'?blendN(base,vec3(w.xy.mul(2).sub(1).mul(k).mul(.42*detail).add(cr.xy.mul(2).sub(1).mul(kc)),1)):base; const c0=texture(src.map,U).rgb.mul(name==='cloth'?TUNE.cloth.mul(CLOTHK[who]||1):TUNE.gear).min(.8); const c=name==='cloth'&&OURS.test(who||'')?mix(c0,vec3(dot(c0,vec3(.30,.59,.11))).mul(TUNE.drabc),smoothstep(TUNE.drabe.x,TUNE.drabe.y,c0.b.sub(c0.r).div(max(c0.b,.001))).mul(TUNE.drab)):c0;
  m.colorNode=name==='cloth'?c.mul(mix(float(1),w.z.mul(.26).add(.82),k)).mul(cr.z.sub(.36).mul(kc).mul(.7).add(1)):c; m.normalNode=normalMap(N.mul(.5).add(.5)); m.roughnessNode=orm.g; m.metalnessNode=orm.b; m.aoNode=orm.r; m.aoMicro=orm.r; m.side=THREE.DoubleSide; m.specularIntensityNode=float(name==='cloth'?.42:1);
  if(name==='cloth'){ m.sheen=1; m.sheenNode=vec3(.05,.052,.055).mul(k); m.sheenRoughnessNode=float(.55); }
  return m;
}
// 眼镜片:黑底、相加,只留下反光
export function lensMaterial(){ const m=new THREE.MeshPhysicalNodeMaterial({color:0x000000,roughness:.07,metalness:0,ior:1.52,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,side:THREE.FrontSide}); m.name='lens'; m.mrtNode=mrt({normal:vec4(0)}); return m; }
export function upgrade(root,o={}){ const done=new Map(); root.traverse(x=>{ if(!x.isMesh) return; const s=x.material; if(!done.has(s)) done.set(s,s.name==='skin'?skinMaterial(s,o):s.name==='lens'?lensMaterial():clothMaterial(s,{...o,name:s.name})); x.material=done.get(s); x.castShadow=x.receiveShadow=s.name!=='lens'; x.frustumCulled=false; }); return done; }
// —— 战友的手和小臂(六个人;脸有自己的材质,skin 这一套只剩手)。贴图在胳膊上拉得长,毛孔一放大就成了豹纹斑:毛孔和烟灰压掉,换成褶子里的泥、大片深浅、指节的血色;肤色按人调
const HANDK={he:[1,.98,.95],feng:[.98,.95,.92],luo:[.90,.86,.82],cai:[.86,.80,.74],gu:[1.06,1.05,1.04],qin:[1.03,1.0,.97],ding:[1.0,.96,.96],heyao:[.86,.76,.68],shi:[.86,.80,.76],lu1:[1.04,1.0,.98],lu2:[1.10,1.08,1.06]};
export function handMaterial(src,o={}){ const m=skinMaterial(src,o), U=uv(), orm=texture(src.roughnessMap||src.aoMap,U), a=texture(src.map,U).rgb, b=texture(src.map,U).bias(2.6).rgb, n1=texture(poreMap(),U.mul(vec2(2.3,2.1)).add(SOOT[o.who]??.31)).a, n2=texture(poreMap(),U.mul(vec2(7.1,6.3)).add(.2)).a;
  const crease=smoothstep(.50,.92,orm.r).oneMinus().toVar(), dirt=smoothstep(.48,.78,n1).mul(.45), c=mix(a,b,.36), fine=dot(a,vec3(.3,.59,.11)).div(dot(b,vec3(.3,.59,.11)).max(.004)).clamp(.55,1.30), wn=normalWorld.y.mul(.5).add(.5);
  const knk=smoothstep(.40,.66,texture(poreMap(),U.mul(vec2(4.3,3.9)).add(.53)).a).mul(crease.oneMinus()), rag=dot(b,vec3(1,-1.15,-.35)).mul(5).clamp(0,1); m.colorNode=c.mul(mix(float(1),fine,.85)).mul(mix(vec3(1),vec3(1.13,.88,.82),knk.mul(.55).add(rag.mul(.35)).clamp(0,1))).mul(vec3(...(HANDK[o.who]||[1,1,1]))).mul(TUNE.skin).mul(TUNE.hand3).mul(TUNE.skinc).mul(mix(vec3(1),vec3(.30,.20,.15),crease.mul(1.0).mul(TUNE.hdirt))).mul(mix(vec3(1),vec3(.70,.64,.57),dirt.mul(TUNE.hdirt))).mul(n2.mul(.22).add(.89)).mul(mix(vec3(1.02,.97,.95),vec3(1),wn)).mul(vec3(.78,1.12,1.40)) /* 原来偏橘红(红比绿 3.8 倍),按脸的平均肤色和第一人称的手对齐 */.min(.8);
  m.normalNode=normalMap(blendN(nm(src.normalMap,U,float(1.7)),vec3(nm(poreMap(),U.mul(vec2(34,34)),float(.42)).xy.add(nm(poreMap(),U.mul(vec2(13.1,11.7)).add(.21),float(.34)).xy),1)).mul(.5).add(.5)); m.clearcoatNormalNode=m.normalNode; m.roughnessNode=clamp(orm.g.mul(.5).add(.42).add(dirt.mul(.15)),.5,.95); m.clearcoatNode=float(.03).mul(crease.oneMinus()); m.specularIntensityNode=float(.55).mul(crease.mul(.7).oneMinus()); return m; }
