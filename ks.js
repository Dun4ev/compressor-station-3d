import {processViews} from './process.js'
import {machinery} from './sound.js'
import {tutorial} from './tutorial.js'
import {createStageFlow} from './stage-flow.js'
import * as T from 'three'
import {OrbitControls} from 'three/addons/controls/OrbitControls.js'
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js'
import lines from './lines.json'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
async function start(){
const renderer=new T.WebGLRenderer({antialias:true}), c=renderer.domElement
const stage=document.querySelector('#stage');stage.append(c)
const scene=new T.Scene(), camera=new T.PerspectiveCamera(36,1,.1,160)
const stream=new Blob([Uint8Array.from(atob(document.querySelector('#data').textContent),x=>x.charCodeAt(0))]).stream().pipeThrough(new DecompressionStream('gzip'))
const {scene:root}=await new GLTFLoader().parseAsync(await new Response(stream).arrayBuffer(),'')
scene.add(root)
const $=q=>document.querySelector(q),vec=([x,y,z])=>new T.Vector3(x,z,-y),get=n=>root.getObjectByName(n),controls=new OrbitControls(camera,c)
controls.enablePan=false;controls.maxPolarAngle=Math.PI*.503;controls.minDistance=2;controls.maxDistance=65
renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFShadowMap
renderer.toneMapping=T.ACESFilmicToneMapping
renderer.localClippingEnabled=true
const pm=new T.PMREMGenerator(renderer)
scene.environment=pm.fromScene(new RoomEnvironment(),.035).texture;pm.dispose()
const field=document.createElement('canvas')
field.width=field.height=1024
const ink=field.getContext('2d')
ink.fillStyle='#aaa';ink.fillRect(0,0,1024,1024)
let seed=17
function rand(){seed=(seed*16807)%2147483647;return seed/2147483647}
for(let k=4;k<=1024;k*=2){
 const layer=document.createElement('canvas');layer.width=layer.height=k
 const q=layer.getContext('2d'),pic=q.createImageData(k,k)
 for(let i=0;i<pic.data.length;i+=4){pic.data[i]=pic.data[i+1]=pic.data[i+2]=rand()*255;pic.data[i+3]=255}
 q.putImageData(pic,0,0);ink.globalAlpha=k>256?.2:.12;ink.drawImage(layer,0,0,1024,1024)
}
const grit=new T.CanvasTexture(field);grit.wrapS=grit.wrapT=T.RepeatWrapping;grit.anisotropy=4
root.traverse(o=>{
 if(!o.isMesh||!['concrete','ground'].includes(o.material.name))return
 let p=o.geometry.attributes.position,uv=[]
 for(let i=0;i<p.count;i++)uv.push((p.getX(i)+.24*p.getY(i))/6,(p.getZ(i)+.41*p.getY(i))/6)
 o.geometry.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
 o.material.map=grit;o.material.roughnessMap=grit;o.material.roughness=.96
})
function contact(x,y,w,h,z,alpha){
 const cv=document.createElement('canvas');cv.width=cv.height=128
 const q=cv.getContext('2d');q.filter='blur(10px)';q.fillStyle='#020711';q.fillRect(20,20,88,88)
 const obj=new T.Mesh(new T.PlaneGeometry(w*1.45,h*1.45),new T.MeshBasicMaterial({map:new T.CanvasTexture(cv),transparent:true,opacity:alpha,depthWrite:false}))
 obj.position.copy(vec([x,y,z]));obj.rotation.x=-Math.PI/2;scene.add(obj)
}
contact(-1.13,0,11.5,4.45,.006,.86);contact(-1.13,0,10,2.9,.434,.95)
contact(-11,1.69,6.5,7.4,.008,.83);contact(0,11.7,13,5,.006,.68)
for(let x of [-9.55,-12.45])contact(x,1.95,2.6,3.2,.187,.7)
for(let [x,y] of [[-16,1],[-4,4],[3,4],[6,6],[1,7],[-3,7]])contact(x,y,4,1.9,.007,.36)

const clip=new T.Plane(new T.Vector3(1,0,0),4)
root.traverse(o=>{
 if(!o.isMesh)return
 o.castShadow=true;o.receiveShadow=true
 const m=o.material
 if(m.name==='silver')m.roughness=.32
 if(m.name==='glow'||m.name==='warm')m.emissiveIntensity=m.name==='glow'?6:1.6
})
for(const name of ['Shell','Plate'])get(name).traverse(o=>{
 if(!o.isMesh)return
 o.material=o.material.clone();o.material.clippingPlanes=[clip];o.material.clipShadows=true
})
function pivot(n,p){
 const g=new T.Group();g.position.copy(vec(p));scene.add(g);g.attach(get(n));return g
}
const rotor=pivot('Rotor',[0,0,2.2]),fans=[-4.1,0,4.1].map((x,i)=>pivot('Fan'+i,[x,11.85,4.93]))
const sun=new T.DirectionalLight(0xffd09a,3.7);sun.position.copy(vec([-18,-8,16]));scene.add(sun)
Object.assign(sun.shadow.camera,{top:19,bottom:-19,left:-22,right:22,near:.5,far:67});sun.shadow.camera.updateProjectionMatrix()
sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);sun.shadow.bias=-.00018;sun.shadow.normalBias=.017;sun.shadow.radius=2
const hemi=new T.HemisphereLight(0xc6e3ff,0x615049,1.1);scene.add(hemi)
const point=(p,col,power,d)=>{let o=new T.PointLight(col,power,d);o.position.copy(vec(p));scene.add(o);return o}
const focus=point([.8,-2,2.85],0xffe3bd,0,5)
const lamps=[[-8,7,8],[8,2,8],[-16,-2,8],[8,15,8],[-16,15,8],[-2,-5,6],[2,4,6]].map((p,i)=>point(p,i===6?0xff8c36:i===5?0xb1d9ff:0xffdd9e,0,18))
const canvas=document.createElement('canvas');canvas.width=canvas.height=128
let ctx=canvas.getContext('2d'),grad=ctx.createRadialGradient(64,64,0,64,64,64)
for(const [s,a] of [[0,1],[.06,.7],[.2,.23],[.55,.051],[1,0]])grad.addColorStop(s,'rgba(255,210,138,'+a+')')
ctx.fillStyle=grad;ctx.fillRect(0,0,128,128)
const flare=new T.SpriteMaterial({map:new T.CanvasTexture(canvas),blending:T.AdditiveBlending,transparent:true,depthWrite:false})
for(let lamp of lamps.slice(0,5))for(let side of [-1,1]){
 let s=new T.Sprite(flare);s.position.copy(lamp.position);s.position.x+=side*.78;s.position.y+=.2;s.scale.setScalar(3.4);scene.add(s)
}
scene.fog=new T.FogExp2(0xffdfc0,.009)
scene.background=new T.Color()
const flow=new T.Group();scene.add(flow)
const arrows=[]
function trace(pts,col){
 const path=new T.CurvePath()
 for(let i=1;i<pts.length;i++)path.add(new T.LineCurve3(vec(pts[i-1]),vec(pts[i])))
 let len=path.getLength()
 for(let k=0;k<2;k++){
 let o=new T.Mesh(new T.TubeGeometry(path,Math.ceil(len*8),k?.058:.17,8,false),new T.MeshBasicMaterial({color:col,depthTest:false,depthWrite:false,transparent:true,opacity:k?.92:.23,toneMapped:false}))
 o.renderOrder=10+k;flow.add(o)
 }
 let n=Math.max(2,Math.round(len/1.46)),a=new T.InstancedMesh(new T.ConeGeometry(.152,.39,10),new T.MeshBasicMaterial({color:0xffffff,depthTest:false,depthWrite:false,transparent:true,toneMapped:false}),n)
 a.renderOrder=14;a.frustumCulled=false;flow.add(a);arrows.push({path,len,n,a})
}
const cold=0x00d9ff,hot=0xff5e07
trace(lines[0],cold);trace(lines[1],cold);trace(lines[2],hot);trace(lines[3],0x00ff99)
for(let x of [-12.45,-9.55])trace([[-14,1,1.4],[x,1,1.4],[x,-.66,1.4],[x,-.66,3.32],[x,1.95,3.32],[x,1.95,5.82],[x,4,5.82],[x,4,1.4],[-8,4,1.4]],cold)
trace([[-.05,0,3.25],[-.05,0,2.2],[3,0,2.2],[3,0,3.25]],hot)
trace([[6,9,2],[6,11.48,2],[6,11.48,3.78],[-6,11.48,3.78],[-6,11.48,2],[-6,9,2]],hot)
const dummy=new T.Object3D(),up=new T.Vector3(0,1,0)
function drawFlow(t){
 for(let {path,len,n,a} of arrows){
  for(let i=0;i<n;i++){
   let u=(i/n+t*1.6/len)%1
   dummy.position.copy(path.getPoint(u));dummy.quaternion.setFromUnitVectors(up,path.getTangent(u));dummy.updateMatrix();a.setMatrixAt(i,dummy.matrix)
  }
  a.instanceMatrix.needsUpdate=true
 }
}
const views=[
 [[14,-25,15],[-3,4,2.4]],
 [[-5,-12,6],[-11,1.5,3.6]],
 [[8,-14,6.5],[-.94,.6,2.4]],
 [[-.68,-7.7,3.35],[1.38,0,2.17]],
 [[10,1,14],[0,11.85,3.5]],
 [[-4,-12,29],[-4,5,2]]
]
const btns=[...document.querySelectorAll('#views button')]
let mode=-1,t=0,run=!matchMedia('(prefers-reduced-motion: reduce)').matches,film=false,elapsed=0,move,cut=0,night=true,level=1,prev=performance.now()
const stageFlow=createStageFlow(scene),processFlow=processViews(scene,vec),audio=machinery()
const gasRotor=pivot('GasRotor',[0,0,2.2])
const electricParts=root.children.filter(o=>o.name==='Electric'||o.name.startsWith('MotorTag'))
const filterParts=root.children.filter(o=>o.name==='FilterShell'||o.name.startsWith('FilterTag'))
const query=new URLSearchParams(location.search)
let gas=query.get('drive')==='gas',opened=true
const section=()=>mode===1||(mode===2&&gas)
const poses={filter:[[-9.45,-9,4.85],[-11,1.94,4.33]],gas:[[-4.74,-7.4,3.29],[-3.8,0,2.48]]}
function pose(i){
 if(opened&&i===1)return poses.filter
 if(opened&&i===2&&gas)return poses.gas
 return views[i]
}
function syncParts(){
 const filterOpen=mode===1&&opened,gasOpen=mode===2&&gas&&opened
 electricParts.forEach(o=>o.visible=!gas)
 filterParts.forEach(o=>o.visible=!filterOpen)
 get('GasFixed').visible=gasRotor.visible=gas;get('GasShell').visible=gas&&!gasOpen
 gasRotor.rotation.x=rotor.rotation.x
 processFlow(gasOpen,filterOpen,streamOn,t)
 audio.mix(gas,mode,run)
}
document.addEventListener('visibilitychange',()=>audio.mix(gas,mode,run))
$('#sound').onclick=async()=>{await audio.toggle();audio.mix(gas,mode,run);lesson.update()}
function selectDrive(value){
 gas=value;opened=true;streamOn=true;go(2)
}
$('#electric').onclick=()=>selectDrive(false)
$('#gas').onclick=()=>selectDrive(true)
$('#casing').onclick=()=>{opened=!opened;go(mode)}

let streamOn=true,slow=false,lesson
function info(i){
 if(mode===i)return
 mode=i;lesson.show(i);flow.visible=i===5
}
function go(i,instant=false){
 stop()
 if(mode===i)lesson.show(i)
 else info(i)
 move={a:camera.position.clone(),b:controls.target.clone(),p:vec(pose(i)[0]),q:vec(pose(i)[1]),u:instant?1:0}
}
function stop(){move=null;film=false;lesson.update();$('#bar').style.width='0'}
controls.addEventListener('start',stop)
btns.forEach((b,i)=>b.onclick=()=>go(i))
const shots=[
 [0,[18,-31,19],[-3,4,2],0],[4,[6,-23,12],[-4,3,2.65],0],
 [8,[-6,-13,6.8],[-10.6,1,3.45],1],[11,[-8,-10,4.4],[-6.4,0,2.7],1],
 [15,[-4,-12,3.6],[-1,0,2.4],2],[18,[1,-10,3.7],[.9,0,2.3],2],
 [21,[1.9,-7.3,2.9],[1.4,0,2.16],3],[25,[-.91,-5.7,3.4],[1.2,0,2.24],3],
 [28,[-.25,-8.7,4.9],[1.37,0,2.27],3],[32,[7,-10,12],[.8,4,2.3],2],
 [36,[10,2,14],[0,11.7,3.55],4],[40,[3,6,16],[0,11.7,3.6],4],
 [45,[-4,-12,29],[-4,5,2],5],[50,[-4,-12,29],[-4,5,2],5]]
const track=[1,2].map(j=>new T.CatmullRomCurve3(shots.map(k=>vec(k[j])),false,'catmullrom',.42))
function fly(s){
 let i=0;while(i<shots.length-2&&s>=shots[i+1][0])i++
 const u=(i+(s-shots[i][0])/(shots[i+1][0]-shots[i][0]))/(shots.length-1)
 track[0].getPoint(u,camera.position);track[1].getPoint(u,controls.target)
 if(s>=5&&s<14){
  const w=T.MathUtils.smoothstep(s,5,8)*(1-T.MathUtils.smoothstep(s,11,14))
  camera.position.lerp(vec(poses.filter[0]),w);controls.target.lerp(vec(poses.filter[1]),w)
 }
 if(gas&&s>=11&&s<20){
  const w=T.MathUtils.smoothstep(s,11,15)*(1-T.MathUtils.smoothstep(s,17,20))
  camera.position.lerp(vec(poses.gas[0]),w);controls.target.lerp(vec(poses.gas[1]),w)
 }
 info(s>=6&&s<12?1:s>=12&&s<19?2:s>=19&&s<29?3:s>=42?5:shots[i][3])
 $('#bar').style.width=(s*2)+'%'
}
function setRun(v){run=v;audio.mix(gas,mode,run);lesson.update()}
$('#film').onclick=()=>{if(film)return stop();move=null;film=true;elapsed=0;opened=true;streamOn=true;info(0);setRun(true)}
$('#time').onclick=()=>setRun(!run)
$('#light').onclick=()=>{night=!night;lesson.update()}
$('#slow').onclick=()=>{slow=!slow;lesson.update()}
$('#show').onclick=()=>{streamOn=!streamOn;lesson.update()}
$('#full').onclick=()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen()
onkeydown=e=>{if(e.target.tagName==='BUTTON')return;if(e.code==='Space'){e.preventDefault();setRun(!run)}if(+e.key>=1&&+e.key<=6)go(+e.key-1)}
onresize=()=>{
 const {clientWidth:w,clientHeight:h}=stage;const a=camera.aspect=w/h
 camera.fov=Math.min(92,2*Math.atan(Math.max(.325,.55/a))*180/Math.PI)
 camera.updateProjectionMatrix();renderer.setPixelRatio(Math.min(devicePixelRatio,1.65,2304/w));renderer.setSize(w,h)
}
lesson=tutorial(go,onresize,{get gas(){return gas},get open(){return opened},get audio(){return audio.enabled},get run(){return run},get film(){return film},get night(){return night},get stream(){return streamOn},get slow(){return slow},stop})
const firstStep=Number(new URLSearchParams(location.search).get('step'))
onresize();go(Number.isInteger(firstStep)&&firstStep>=1&&firstStep<=6?firstStep-1:gas?2:0,true)
function render(now){
 const dt=Math.max(0,Math.min(.13,(now-prev)*.001));prev=Math.max(prev,now)
 if(run)t+=dt*((mode===3||section()) && slow ? .27 : 1)
 if(film){if(run)elapsed+=dt;fly(Math.min(50,elapsed));if(elapsed>=50)stop()}
 if(move){
  move.u=Math.min(1,move.u+dt*.68)
  let u=move.u*move.u*(3-2*move.u)
  camera.position.lerpVectors(move.a,move.p,u);controls.target.lerpVectors(move.b,move.q,u)
  if(move.u===1)move=null
 }
 controls.update()
 const clamp=T.MathUtils.clamp
 cut+=clamp((mode===3?1:0)-cut,-dt*.77,dt*.77)
 clip.constant=1.4-5.7*cut
 focus.intensity=cut*10
 level+=clamp((night?1:0)-level,-dt,dt)
 const dim=1-.96*level
 scene.environmentIntensity=.68*dim;sun.intensity=3.2*dim;hemi.intensity=1.05*dim
 flare.opacity=.28+.72*level
 lamps.forEach((l,i)=>l.intensity=(i<5?105:155)*level+2)
 scene.fog.color.set(0x98b0ca).lerp(new T.Color(0x142441),level)
 scene.background.copy(scene.fog.color)
 renderer.toneMappingExposure=(.94+.22*level)*(mode===5 ? .45 : 1)
 rotor.rotation.x=-t*1.3;fans.forEach(g=>g.rotation.y=-t*2.3)
 stageFlow(mode===3&&streamOn&&cut>.96,t)
 syncParts();if(flow.visible)drawFlow(t)
 renderer.render(scene,camera)
 requestAnimationFrame(render)
}
render(prev);requestAnimationFrame(()=>requestAnimationFrame(()=>$('main').remove()))
}
start().catch(e=>{console.error(e);document.querySelector('main').textContent='Для сцены нужен WebGL 2. This scene requires WebGL 2.'})
