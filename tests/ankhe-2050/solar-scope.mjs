import fs from 'node:fs';
import assert from 'node:assert/strict';
import * as T from '../../ak2050-web/dist/assets/three.module.js';
import {api} from './fixtures.mjs';
const s=api.get(),html=fs.readFileSync('index.html','utf8'),a=html.indexOf('const roofTriangles=[]'),b=html.indexOf('fittedRoofs.sort',a);
const roofs=new Function('env','cfg','T','V','inside',html.slice(a,b)+'return fittedRoofs;')(s.env,s.cfg,T,(x=0,y=0,z=0)=>new T.Vector3(x,y,z),s.inside);
roofs.sort((a,b)=>a.score-b.score);const selected=roofs.slice(0,Math.ceil(roofs.length*s.cfg.pvCoverage)),baseline=selected.flatMap(r=>r.panels),target=selected.filter(r=>r.center[0]>=9&&r.center[0]<=54&&Math.abs(r.center[1])<=24),targetPanels=new Set(target.flatMap(r=>r.panels));
assert.equal(s.cornerSolarRoofs.length,roofs.filter(r=>r.center[0]>=9&&r.center[0]<=54&&Math.abs(r.center[1])<=24).length,'All roofs in the requested row receive solar');
assert.equal(s.pvPanels.length,baseline.length,'Original module population is preserved');
let unchanged=0;
for(let i=0;i<baseline.length;i++){const p=baseline[i],q=s.pvPanels[i],requested=targetPanels.has(p);assert.equal(q[0],p[0]);assert.equal(q[2],p[2]);assert.ok(Math.abs(q[1]-p[1]-(requested?.52:0))<1e-8,'Only requested rooftops are raised');if(!requested)unchanged++}
const bus=s.extraSolarPanels.filter(p=>p[0]<0);assert.equal(bus.length,5);
for(const [x,y,z] of bus){assert.ok(x-1.08/2>=-22-6.1/2&&x+1.08/2<=-22+6.1/2);assert.ok(z-1.65/2>=7-2.1/2&&z+1.65/2<=7+2.1/2);assert.ok(y-.07/2>3.04)}
assert.ok(s.solarRetrofitStats.lowRoofModules>0,'The low roofs previously excluded by the height filter receive panels');
assert.ok(s.solarSupports.count>0);
console.log(JSON.stringify({...s.solarRetrofitStats,otherModulesUnchanged:unchanged}));
