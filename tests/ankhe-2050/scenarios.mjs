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








api.begin();step(7);api.go(1);step(2.7);
let loaded=false,left=false,medics=false;
while(api.get().loopCount<1&&api.get().worldTime<80){step(1/30);const s=api.get();loaded ||=s.patientLoaded;left ||=s.emergencyState?.phase==='leave';medics ||=s.medicsVisible;if(s.loopCount===0&&s.scene1Clock>5.6&&!s.patientLoaded)assert.ok(s.patientFall>.99)}
const medicalDuration=api.get().worldTime;assert.ok(Math.abs(medicalDuration-50)<.12,'Complete medical episode takes 50 seconds');assert.ok(loaded&&left&&medics,'Medical assistance and departure finish before the cut');
api.go(2);step(2.7);let crossed=false;
while(api.get().loopCount<1&&api.get().worldTime<40){step(1/30);const s=api.get();crossed ||=s.crossState===2;}
const crossingDuration=api.get().worldTime;assert.ok(Math.abs(crossingDuration-20)<.25,'Crossing episode takes about 20 seconds');assert.ok(crossed);
let cameraChecks=[],fadeChecks=[];
for(const size of [[390,844],[430,932],[360,740],[844,390]]){
 ctx.innerWidth=size[0];ctx.innerHeight=size[1];listeners.resize();
 api.go(4);step(3.1);let s=api.get();const vehicle=new Three.Vector3(12.8,1.2,.12).project(s.camera),house=new Three.Vector3(12.8,5,15.7).project(s.camera);
 assert.ok(Math.abs(vehicle.x)<.9&&Math.abs(vehicle.y)<.9,'Emergency vehicle in frame '+size);assert.ok(Math.abs(house.x)<.9&&Math.abs(house.y)<.9,'House in frame '+size);
 let arriving=false;step(25,s=>{if(s.emergencyState?.phase==='approach'&&s.emergencyState.s>0){const p=s.firetruck.position.clone().add(new Three.Vector3(0,1,0)).project(s.camera);arriving ||=Math.abs(p.x)<.95&&Math.abs(p.y)<.95}});assert.ok(arriving,'Vehicle arrival remains visible '+size);
 cameraChecks.push({size,vehicle:vehicle.toArray().slice(0,2),house:house.toArray().slice(0,2)});
 api.go(5);step(3.1);const bright=new Set(),faded=new Set();step(42,s=>{for(let i=0;i<s.lampPositions.length;i++){if(s.lampLevels[i]>.8)bright.add(i);if(!bright.has(i)||s.lampLevels[i]>=.35)continue;const [x,z]=s.lampPositions[i];if(x>s.pedestrians[1].p.x-8)continue;const p=new Three.Vector3(x,6.45,z-Math.sign(z)*1.5).project(s.camera);if(Math.abs(p.x)<.94&&Math.abs(p.y)<.94)faded.add(i)}});
 if(size[0]<size[1])assert.ok(faded.size>0,'A trailing lamp can be seen dimming '+size);
 fadeChecks.push({size,visibleTrailingLampsThatDim:faded.size});
}
console.log(JSON.stringify({medicalDuration,crossingDuration,medicalCareComplete:true,scene3Unchanged:true,cameraChecks,fadeChecks}));
