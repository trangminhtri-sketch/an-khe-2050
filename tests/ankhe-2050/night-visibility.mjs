import {TestAudioContext} from "./audio-stub.mjs";
import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';
import * as Three from '../../ak2050-web/dist/assets/three.module.js';
class Element{
 constructor(tag='div'){this.tagName=tag.toUpperCase();this.hidden=false;this.disabled=false;this.open=false;this.width=400;this.height=436;this.children=[];this.style={};this.dataset={};this.value='';this.classList={toggle(){}};this.ctx=new Proxy({createRadialGradient(){return {addColorStop(){}}},createLinearGradient(){return {addColorStop(){}}}},{get:(o,k)=>o[k]||(()=>{})})}
 append(...v){this.children.push(...v)}replaceChildren(...v){this.children=v}setAttribute(){}getContext(){return this.ctx}addEventListener(){}showModal(){this.open=true}close(){this.open=false}getBoundingClientRect(){return {left:0,top:0,width:400,height:436}}click(){this.onclick?.()}toDataURL(){return 'data:image/webp;base64,abc'}
}
const html=fs.readFileSync('index.html','utf8'),scripts=[...html.matchAll(/<script([^>]*)>([\s\S]*?)<\/script>/g)],elements=new Map(),listeners={};
const el=id=>{if(!elements.has(id))elements.set(id,new Element());return elements.get(id)};el('#settings').textContent=scripts.find(m=>/id="settings"/.test(m[1]))[2];el('#model').textContent=scripts.find(m=>/id="model"/.test(m[1]))[2];
let rendered=0;
class Renderer{constructor(){this.domElement=new Element('canvas')}setPixelRatio(){}setClearColor(){}setSize(){}render(){rendered++}}
const ctx={console,Blob,Response,DecompressionStream,Uint8Array,Float32Array,Math,JSON,performance,atob,T:{...Three,WebGLRenderer:Renderer},innerWidth:1440,innerHeight:900,devicePixelRatio:1,location:{hash:'',href:'https://trangminhtri-sketch.github.io/an-khe-2050/?v=19'},history:{replaceState(){}},document:{documentElement:{lang:''},body:{classList:{add(){},remove(){}}},hidden:false,querySelector:el,querySelectorAll:()=>[],createElement:tag=>new Element(tag),createTextNode:t=>({textContent:t}),addEventListener:(n,f)=>listeners[n]=f},matchMedia:()=>({matches:false}),requestAnimationFrame:()=>1,cancelAnimationFrame(){},addEventListener:(n,f)=>listeners[n]=f,setTimeout(){},Image:class{set src(v){this.onerror?.()}},URL,AudioContext:TestAudioContext};
ctx.window=ctx;ctx.globalThis=ctx;vm.createContext(ctx);
for(const m of scripts){if(/importmap|application\//.test(m[1]))continue;let s=m[2];if(/type="module"/.test(m[1])){s=s.replace(/^import .*;$/gm,'');s+='\nglobalThis.test={frame,go,begin:()=>$("#begin").onclick(),pause:togglePause,tickLamps:updateLamps,advance:requestAdvance,pose:(p,yaw,phase,walking=true,fall=0)=>{humanCount=0;poseHuman(p,yaw,phase,walking,fall,0)},get:()=>({locale,pendingAdvance,advanceRate,sceneEndCount,pvStats,stretcher,medicPositions,patientLoaded,medicsVisible,signals,carFront,busFront,stopBarEdge,stopMargin,stopDistance,humanParts,patientFall,patientRecovery,otherPerson,lampLevels,lampHold,lampLights,homeEye,homeAim,cityNorth,cityMap,cityPoint,cityPixel,groupWorld,removedSurfaceFaces,renderer,camera,aim,cameraFlight,introActive,introElapsed,contextMap,contextReady,staticMeshes,env,routes,walkRoutes,pedestrians,lampPositions,overlap,activeCar,trafficGreen,bus,ambulance,firetruck,patient,crossingPerson,carSource,selected,cycle,worldTime,scene1Clock,fireClock,emergencyState:emergencyState&&{...emergencyState},crossState,crossings,busS,busBay,busHold,busDwell,boarded,waiting,activeLamps,fullLamps,loopCount,traffic,nightMix,carCount,humanCount,inside,uniforms,chapters,validPolygon,cfg}),set:(key,value)=>{if(key==="playing")playing=value},shader:()=>{const m=material("white"),s={uniforms:{},vertexShader:T.ShaderLib.standard.vertexShader,fragmentShader:T.ShaderLib.standard.fragmentShader};m.onBeforeCompile(s);return s}}';await vm.runInContext('(async()=>{'+s+'})()',ctx)}else vm.runInContext(m[2],ctx)}
const api=ctx.test;let now=performance.now();function step(seconds,inspect){for(let i=0;i<seconds*30;i++){now+=1000/30;api.frame(now);inspect?.(api.get())}}








api.begin();step(7);let results=[];
for(const size of [[390,844],[430,932],[360,740],[844,390],[1440,900]]){
 ctx.innerWidth=size[0];ctx.innerHeight=size[1];listeners.resize();api.go(4);step(3.1);api.go(5);
 let nearBlocked=[],occluded=[],clipped=[],bright=new Set(),faded=new Set(),sidewalkMissing=[];
 for(let i=0;i<82;i++){step(1/30);const s=api.get(),d=s.aim.clone().sub(s.camera.position),len=d.length(),ray=new Three.Raycaster(s.camera.position,d.normalize(),s.camera.near,Math.min(len-.2,3)),hits=ray.intersectObjects(s.staticMeshes,false);if(hits.length)nearBlocked.push({t:i/30,name:hits[0].object.name,d:hits[0].distance})}
 for(let i=0;i<=256;i++){
  const s=api.get(),p=s.pedestrians[1].p;let n=0,blockedNames=[];
  for(const offset of [[0,.25,0],[0,1,0],[0,1.7,0],[0,1,.22],[0,1,-.22]]){const q=p.clone().add(new Three.Vector3(...offset)),d=q.clone().sub(s.camera.position),len=d.length(),ray=new Three.Raycaster(s.camera.position,d.normalize(),s.camera.near,len-.2),hits=ray.intersectObjects(s.staticMeshes,false);if(hits.length){n++;blockedNames.push(hits[0].object.name)}}
  if(n>=2)occluded.push({t:i/4,blockedNames});
  const person=p.clone().add(new Three.Vector3(0,1,0)).project(s.camera);if(Math.abs(person.x)>.9||Math.abs(person.y)>.9)clipped.push(i/4);
  if(i%16===0){const groundRay=new Three.Raycaster(p.clone().add(new Three.Vector3(0,2,0)),new Three.Vector3(0,-1,0),0,3);if(!groundRay.intersectObjects(s.staticMeshes.filter(m=>m.name==='Pavement'),false).length)sidewalkMissing.push(i/4)}
  for(let j=0;j<s.lampPositions.length;j++){if(s.lampLevels[j]>.8)bright.add(j);if(!bright.has(j)||s.lampLevels[j]>=.35)continue;const [x,z]=s.lampPositions[j];if(x>p.x-8)continue;const q=new Three.Vector3(x,6.45,z-Math.sign(z)*1.5),ndc=q.clone().project(s.camera),d=q.clone().sub(s.camera.position),length=d.length(),ray=new Three.Raycaster(s.camera.position,d.normalize(),s.camera.near,length-.3);if(Math.abs(ndc.x)<.94&&Math.abs(ndc.y)<.94&&!ray.intersectObjects(s.staticMeshes,false).length)faded.add(j)}
  step(.25);
 }
 results.push({size,nearBlocked,occluded,clipped,sidewalkMissing,visibleFaded:faded.size});
}
console.log(JSON.stringify(results));
for(const r of results){assert.equal(r.nearBlocked.length,0,'Transition clears nearby structures '+r.size);assert.equal(r.occluded.length,0,'Walker clear from start to end '+r.size);assert.equal(r.clipped.length,0,'Walker remains in frame '+r.size);assert.equal(r.sidewalkMissing.length,0,'Walker stays on existing pavement '+r.size);assert.ok(r.visibleFaded>0,'Trailing lamp dimming remains visible '+r.size)}
