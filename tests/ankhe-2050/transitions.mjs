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
const ctx={console,Blob,Response,DecompressionStream,Uint8Array,Float32Array,Math,JSON,performance,atob,T:{...Three,WebGLRenderer:Renderer},innerWidth:1440,innerHeight:900,devicePixelRatio:1,location:{hash:'',href:'https://trangminhtri-sketch.github.io/an-khe-2050/?v=19'},history:{replaceState(){}},document:{documentElement:{lang:''},body:{classList:{add(){},remove(){}}},hidden:false,querySelector:el,querySelectorAll:()=>[],createElement:tag=>new Element(tag),createTextNode:t=>({textContent:t}),addEventListener:(n,f)=>listeners[n]=f},matchMedia:()=>({matches:process.env.REDUCED==='1'}),requestAnimationFrame:()=>1,cancelAnimationFrame(){},addEventListener:(n,f)=>listeners[n]=f,setTimeout(){},Image:class{set src(v){this.onerror?.()}},URL,AudioContext:TestAudioContext};
ctx.window=ctx;ctx.globalThis=ctx;vm.createContext(ctx);
for(const m of scripts){if(/importmap|application\//.test(m[1]))continue;let s=m[2];if(/type="module"/.test(m[1])){s=s.replace(/^import .*;$/gm,'');s+='\nglobalThis.test={frame,go,begin:()=>$("#begin").onclick(),pause:togglePause,tickLamps:updateLamps,advance:requestAdvance,pose:(p,yaw,phase,walking=true,fall=0)=>{humanCount=0;poseHuman(p,yaw,phase,walking,fall,0)},get:()=>({sceneBlend,introAdvanceQueued,locale,pendingAdvance,advanceRate,sceneEndCount,pvStats,stretcher,medicPositions,patientLoaded,medicsVisible,signals,carFront,busFront,stopBarEdge,stopMargin,stopDistance,humanParts,patientFall,patientRecovery,otherPerson,lampLevels,lampHold,lampLights,homeEye,homeAim,cityNorth,cityMap,cityPoint,cityPixel,groupWorld,removedSurfaceFaces,renderer,camera,aim,cameraFlight,introActive,introElapsed,contextMap,contextReady,staticMeshes,env,routes,walkRoutes,pedestrians,lampPositions,overlap,activeCar,trafficGreen,bus,ambulance,firetruck,patient,crossingPerson,carSource,selected,cycle,worldTime,scene1Clock,fireClock,emergencyState:emergencyState&&{...emergencyState},crossState,crossings,busS,busBay,busHold,busDwell,boarded,waiting,activeLamps,fullLamps,loopCount,traffic,nightMix,carCount,humanCount,inside,uniforms,chapters,validPolygon,cfg}),set:(key,value)=>{if(key==="playing")playing=value},shader:()=>{const m=material("white"),s={uniforms:{},vertexShader:T.ShaderLib.standard.vertexShader,fragmentShader:T.ShaderLib.standard.fragmentShader};m.onBeforeCompile(s);return s}}';await vm.runInContext('(async()=>{'+s+'})()',ctx)}else vm.runInContext(m[2],ctx)}
const api=ctx.test;let now=performance.now();function step(seconds,inspect){for(let i=0;i<seconds*30;i++){now+=1000/30;api.frame(now);inspect?.(api.get())}}









const reduced=process.env.REDUCED==='1';
const swipe=()=>{listeners.touchstart({touches:[{clientY:650}]});listeners.touchend({target:{closest:()=>null},changedTouches:[{clientY:150}]})};
api.begin();step(.1);swipe();assert.ok(api.get().introActive,'Early swipe keeps intro animation');
assert.equal(api.get().selected,-1);step(7);assert.equal(api.get().selected,0,'Queued swipe enters scene 1');step(3);
const results=[];
for(const size of [[390,844],[430,932],[360,740],[844,390],[1440,900]]){
ctx.innerWidth=size[0];ctx.innerHeight=size[1];listeners.resize();
for(const index of [1,2,3,4,5,1,5,4,0,1]){
 const before=api.get(),from=before.camera.position.clone(),fov=before.camera.fov;
 api.go(index);if(!api.get().cameraFlight)continue;
 const duration=api.get().cameraFlight.duration;api.frame(now);
 if(!reduced){assert.ok(api.get().camera.position.distanceTo(from)<1e-8,'No position snap');assert.ok(Math.abs(api.get().camera.fov-fov)<1e-8,'No FOV snap')}
 else {assert.equal(api.get().sceneBlend.hidden,false);assert.equal(api.get().sceneBlend.style.opacity,'1')}
 swipe();assert.equal(api.get().pendingAdvance,false,'Swipe during flight does not fast-forward destination');
 step(.3);assert.ok(api.get().cameraFlight,'Transition stays visible');
 if(reduced){const alpha=Number(api.get().sceneBlend.style.opacity);assert.ok(alpha>0&&alpha<1,'Crossfade has intermediate frames')}
 const at=api.get().cameraFlight.time;api.pause();step(.3);assert.equal(api.get().cameraFlight.time,at,'Pause freezes transition');api.pause();
 step(duration);assert.equal(api.get().cameraFlight,null);assert.equal(api.get().sceneBlend.hidden,true);assert.ok(api.get().cycle<1,'Scene clock waits for transition');
 results.push({size,index,duration});
}
}
api.go(1);step(3);swipe();assert.equal(api.get().pendingAdvance,true);let elapsed=0;while(api.get().selected===0&&elapsed<14){step(.1);elapsed+=.1}assert.equal(api.get().selected,1,'Swipe finishes story before next scene');assert.ok(api.get().cameraFlight,'Automatic next scene animates');
assert.equal(api.get().cfg.version,24);assert.equal(api.get().chapters[0][3],50);assert.equal(api.get().chapters[1][3],20);
console.log(JSON.stringify({reduced,transitions:results.length,earlySwipe:true,autoAdvance:true,pause:true,continuousFov:true}));
