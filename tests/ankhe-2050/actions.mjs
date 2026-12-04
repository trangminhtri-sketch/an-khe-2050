import assert from 'node:assert/strict';
import {api,step,el} from './fixtures.mjs';

const required=[
 ['walking','standing','falling','injured','receivingCare','beingCarried','assisting','carrying'],
 ['waiting','crossing','stoppedYielding'],
 ['waiting','boarding','pickingUp','driving'],
 ['fire','extinguishing','responding','leaving'],
 ['walking']
];
const reports=[];
for(const locale of ['en','vi']){
 if(api.get().locale!==locale)el('#language').onclick();
 for(let scene=1;scene<=5;scene++){
  api.go(scene);step(3.1);const actions=new Set();
  step(scene===1?49:scene===4?58:scene===3?55:26,s=>{
   for(const {el:box,b} of s.boxes){
    if(box.hidden)continue;
    const {label,action}=b.dataset;
    assert.ok(action,'Each visible bounding box describes an action');
    const name=locale==='vi'?label:(s.cfg.i18n[label]||label);
    assert.equal(b.textContent,name+' · '+s.trackActions[action][locale==='vi'?0:1]);
    actions.add(action);
    if(scene===5)assert.equal(action,'walking','Night scene keeps only walking actors');
   }
  });
  for(const action of required[scene-1])assert.ok(actions.has(action),locale+' scene '+scene+' shows '+action+'; saw '+[...actions]);
  reports.push({locale,scene,actions:[...actions].sort()});
 }
}
api.pause();const before=api.get().boxes.filter(({el})=>!el.hidden).map(({b})=>b.textContent);
el('#language').onclick();
const after=api.get().boxes.filter(({el})=>!el.hidden).map(({b})=>b.textContent);
assert.ok(before.length&&before.some((text,i)=>text!==after[i]),'Paused labels translate immediately');
api.pause();
console.log(JSON.stringify({boundingBoxActions:reports,pausedTranslation:true}));
