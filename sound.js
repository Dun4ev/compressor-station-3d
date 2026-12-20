// Procedural machinery soundscape. All audio nodes are created after a user gesture.
export function machinery(){
 let ctx,master,buses,enabled=false,profile=''
 function init(){
  ctx=new AudioContext()
  master=ctx.createGain();master.gain.value=0
  master.connect(ctx.createDynamicsCompressor()).connect(ctx.destination)
  buses=Array.from({length:5},()=>{
   const bus=ctx.createGain();bus.gain.value=0;bus.connect(master);return bus
  })
  const buffer=ctx.createBuffer(1,ctx.sampleRate*5,ctx.sampleRate)
  const samples=buffer.getChannelData(0)
  for(let i=0;i<samples.length;i++)samples[i]=Math.random()*2-1
  function layer(bus,hz,gain,noise=false,rate=0,depth=.04){
   const amp=ctx.createGain();amp.gain.value=gain; amp.connect(buses[bus])
   if(rate){
    const lfo=ctx.createOscillator(),mod=ctx.createGain()
    lfo.frequency.value=rate;mod.gain.value=gain*depth;lfo.connect(mod).connect(amp.gain);lfo.start()
   }
   if(noise){
    const filter=ctx.createBiquadFilter(),src=ctx.createBufferSource()
    src.buffer=buffer;src.loop=true;filter.type='bandpass';filter.Q.value=.86;filter.frequency.value=hz
    src.connect(filter).connect(amp);src.start(0,Math.random()*4)
   }else{
    const o=ctx.createOscillator();o.frequency.value=hz
    o.connect(amp);o.start()
   }
  }
  layer(0,100,.095,false,1.2,.16);layer(0,50,.065);layer(0,201,.036);layer(0,380,.19,true)
  layer(1,116,.074,false,.8,.08);layer(1,260,.54,true,.57,.2);layer(1,870,.25,true,2.1,.14)
  layer(1,723,.022,false,1.4,.12);layer(1,1449,.01);layer(1,2640,.053,true)
  layer(2,2600,.16,true,.71,.17);layer(2,570,.19,true)
  layer(3,134,.54,true,4.4,.32);layer(3,414,.21,true,4.48,.22);layer(3,72,.079,false,4.4,.33)
  layer(4,210,.29,true,.27,.25);layer(4,1100,.067,true)
 }
 function mix(gas,mode,running){
  if(!ctx)return
  const key=[gas,mode,running,enabled,document.hidden].join()
  if(profile===key)return
  profile=key
  const fade=(node,v)=>node.gain.setTargetAtTime(v,ctx.currentTime,.14)
  const drive=[.41,.09,1,.68,.14,.27][mode]
  const levels=[gas?0:drive,gas?drive:0,mode===1 ? .89 : mode===3 ? .51 : .11,mode===4 ? .98 : .14,.4]
  levels.forEach((v,i)=>fade(buses[i],v))
  fade(master,enabled&&running&&!document.hidden ? .68 : 0)
 }
 return {mix,get enabled(){return enabled},async toggle(){
  if(!ctx)init()
  await ctx.resume()
  enabled=!enabled;profile=''
 }}
}
