// 人物 glb 的贴图是 KTX2(显存只占四分之一)。glbLoader(renderer) → 配好转码器的 GLTFLoader;renderer 要先 init 过。整个游戏共用一个转码器
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'; import {KTX2Loader} from 'three/addons/loaders/KTX2Loader.js';
let K; export function ktx2(renderer,path='assets/char/model/basis/'){ return K||=new KTX2Loader().setTranscoderPath(path).setWorkerLimit(3).detectSupport(renderer); }
export const glbLoader=(renderer,path)=>new GLTFLoader().setKTX2Loader(ktx2(renderer,path));
export const ktxDone=()=>{ K?.dispose(); K=null; };   // 人都载完了可以放掉转码线程
