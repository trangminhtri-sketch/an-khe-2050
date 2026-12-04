export class TestAudioContext{
 static instances=[];
 constructor(){this.currentTime=0;this.state='suspended';this.destination={};TestAudioContext.instances.push(this)}
 createOscillator(){return {frequency:{setTargetAtTime(){}},connect(node){return node},start(){}}}
 createGain(){return {gain:{value:0,setValueAtTime(){},setTargetAtTime(){}},connect(node){return node}}}
 resume(){this.state='running';return Promise.resolve()}
 suspend(){this.state='suspended';return Promise.resolve()}
}
