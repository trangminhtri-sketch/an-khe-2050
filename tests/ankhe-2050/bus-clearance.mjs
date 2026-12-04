import assert from 'node:assert/strict';
import * as T from '../../ak2050-web/dist/assets/three.module.js';
import {api,step} from './fixtures.mjs';
api.go(3);step(3);
let stoppedFrames=0,maxSide=-Infinity,minSide=Infinity;
step(100,()=>{const s=api.get();if(s.busHold&&s.bus.visible){s.bus.updateMatrixWorld(true);const b=new T.Box3().setFromObject(s.bus);maxSide=Math.max(maxSide,b.max.z);minSide=Math.min(minSide,b.min.z);stoppedFrames++;assert.ok(b.max.z<5.2,'Stopped bus stays clear of pavement at z=5.2');}});
assert.ok(stoppedFrames>30,'Bus reaches its stop and boards passengers');
console.log(JSON.stringify({stoppedFrames,minSide,maxSide,pavementEdge:5.2,minimumClearance:5.2-maxSide}));
