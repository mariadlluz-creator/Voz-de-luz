// The recorder receives one packet per ~43 ms at 48 kHz, with partial packets on pause/stop.
class Capture extends AudioWorkletProcessor {
 constructor(){
  super();this.buf=new Float32Array(2048);this.used=0;
  this.port.onmessage=e=>{if(e.data==='flush'){this.send();this.port.postMessage('flushed')}}
 }
 send(){
  if(!this.used)return;
  const samples=this.buf.subarray(0,this.used);
  this.port.postMessage(samples,[samples.buffer]);
  this.buf=new Float32Array(2048);this.used=0
 }
 process(inputs){
  const block=inputs[0]?.[0];if(!block)return true;
  let i=0;
  while(i<block.length){
   const n=Math.min(block.length-i,this.buf.length-this.used);
   this.buf.set(block.subarray(i,i+n),this.used);this.used+=n;i+=n;
   if(this.used===this.buf.length)this.send()
  }
  return true
 }
}
registerProcessor('vl-capture',Capture);
