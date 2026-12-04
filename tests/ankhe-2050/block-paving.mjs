import assert from 'node:assert/strict';
import * as T from '../../ak2050-web/dist/assets/three.module.js';
import {api} from './fixtures.mjs';
const s=api.get(),ground=s.staticMeshes.find(m=>m.name==='Building block paving');
assert.ok(ground,'Building infill is rendered');
assert.ok(ground.geometry.index.count>0,'Building infill contains real geometry');
assert.equal(ground.material.userData.posterBaseColor,'#efefea');
const ray=new T.Raycaster(),points=[[12,8.65],[12,-8.65],[-22,8.65],[-22,-8.65]];
ground.updateMatrixWorld(true);
for(const [x,z] of points){ray.set(new T.Vector3(x,2,z),new T.Vector3(0,-1,0));assert.ok(ray.intersectObject(ground).length>0,'Paving joins frontage at '+[x,z])}
const roadPoints=[];for(let x=-120;x<=60;x+=6)for(const z of [-4,0,4])roadPoints.push([x,z]);for(let z=-120;z<=138;z+=6)for(const x of [-4,0,4])roadPoints.push([x,z]);
for(const [x,z] of roadPoints){ray.set(new T.Vector3(x,2,z),new T.Vector3(0,-1,0));assert.equal(ray.intersectObject(ground).length,0,'Paving leaves the carriageway clear at '+[x,z])}
console.log(JSON.stringify({frontagePoints:points.length,roadPointsClear:roadPoints.length,triangles:ground.geometry.index.count/3}));
