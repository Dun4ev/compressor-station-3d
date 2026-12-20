import * as T from 'three'
// Section overlays follow representative paths. They are intentionally visible through metal.
export function processViews(scene,vec){
 const turbine=new T.Group(),filter=new T.Group()
 scene.add(turbine,filter)
 const paths=[],unit=new T.Vector3(0,1,0),temp=new T.Object3D()
 function line(group,pts,color,r=.018,step=.76,rate=.68,drop=false){
  const curve=new T.CatmullRomCurve3(pts.map(vec)),length=curve.getLength()
  if(!drop){
   const tube=new T.Mesh(new T.TubeGeometry(curve,64,r,8,false),new T.MeshBasicMaterial({color,transparent:true,opacity:.86,depthTest:false,depthWrite:false,toneMapped:false}))
   tube.renderOrder=16;group.add(tube)
  }
  const n=Math.max(1,Math.round(length/step))
  const geometry=drop?new T.SphereGeometry(r,8,6):new T.ConeGeometry(r*3,r*7,10)
  const dots=new T.InstancedMesh(geometry,new T.MeshBasicMaterial({color:drop?color:0xffffff,transparent:true,depthTest:false,depthWrite:false,toneMapped:false}),n)
  dots.renderOrder=17;dots.frustumCulled=false;group.add(dots)
  paths.push({group,curve,dots,speed:rate/length})
 }
 for(const sign of [1,-1]){
  const z=2.2+sign*.64,h=2.2+sign*.71
  line(turbine,[[-6.49,0,z],[-5.75,-.12,z],[-4.15,-.12,z]],0x42dcff,.024,.55,1.1)
  line(turbine,[[-4.15,-.12,z],[-3.76,-.13,h],[-3.05,-.13,h],[-2.6,-.13,z],[-2.1,-.13,h]],0xff7826,.024,.56,1.4)
  line(turbine,[[-2.1,-.13,h],[-1.82,-.13,h],[-1.75,-.1,3.25]],0xffbb53,.019,1,1.3)
 }
 line(turbine,[[-1.75,-.1,3.25],[-1.75,0,5],[-1.75,0,7.68]],0xffbb53,.024,.75,1.24)
 // Two visible sections through the same annular combustion zone.
 const fire=[]
 const textureCanvas=document.createElement('canvas')
 textureCanvas.width=textureCanvas.height=96
 const context=textureCanvas.getContext('2d'),gradient=context.createRadialGradient(48,48,0,48,48,48)
 gradient.addColorStop(0,'#fff5ab');gradient.addColorStop(.32,'#ff8508bb');gradient.addColorStop(1,'#fc4a0000')
 context.fillStyle=gradient;context.fillRect(0,0,96,96)
 const map=new T.CanvasTexture(textureCanvas)
 for(const sign of [-1,1]){
  const source=new T.PointLight(0xff8d28,0,.96)
  source.position.copy(vec([-3.67,-.035,2.2+sign*.71]));scene.add(source)
  const plume=new T.Sprite(new T.SpriteMaterial({map,transparent:true,depthWrite:false,blending:T.AdditiveBlending,toneMapped:false}))
  plume.position.copy(source.position);plume.renderOrder=5;scene.add(plume)
  fire.push({source,plume,sign})
 }
 const flame=new T.PointLight(0xff6a0c,0,1.8);flame.position.copy(vec([-3.54,-.84,2.2]));scene.add(flame)
 for(const x of [-12.45,-9.55]){
  line(filter,[[x,1.03,3.32],[x,1.95,3.32],[x,2.25,3.32]],0xffb43c,.024,.46,.7)
  for(const side of [-1,1]){
   line(filter,[[x,2.25,3.32],[x+side*.47,2.12,3.43],[x+side*.76,2,3.98],[x+side*.76,2,4.55],[x+side*.48,2.2,4.55]],0xffbd44,.018,.59,.61)
   line(filter,[[x+side*.48,2.2,4.55],[x+side*.48,2.2,5.5],[x,2.18,5.82]],0x4eeeff,.021,.57,.69)
   for(let j=1;j<=3;j++){
    const a=x+side*j*.117
    line(filter,[[a,2.18,3.24],[a+.027,2.12,2.97],[a,2.1,2.51]],0x508cff,.034,.39,.38+j*.062,true)
   }
  }
  line(filter,[[x,2.25,3.32],[x,1.95,3.86],[x,1.94,4.32],[x,2.2,4.43]],0xffbd44,.017,.53,.62)
  line(filter,[[x,2.2,4.43],[x,2.2,5.82],[x,4,5.82],[x,4,5.26]],0x4eeeff,.021,.76,.75)
 }
 return (gasOpen,filterOpen,show,t)=>{
  for(const {source,plume,sign} of fire){
   const k=.95+.09*Math.sin(17*t+sign)+.07*Math.sin(11*t)
   source.intensity=gasOpen ? .49*k : 0
   plume.visible=gasOpen;plume.scale.set(.87*k,.39*k,1)
  }
  turbine.visible=gasOpen&&show;filter.visible=filterOpen&&show
  flame.intensity=gasOpen?1.65+.18*Math.sin(12*t)+.1*Math.sin(29*t):0
  for(const {group,curve,dots,speed} of paths){
   if(!group.visible)continue
   for(let i=0;i<dots.count;i++){
    const u=(i/dots.count+speed*t)%1
    temp.position.copy(curve.getPointAt(u));temp.quaternion.setFromUnitVectors(unit,curve.getTangentAt(u))
    temp.updateMatrix();dots.setMatrixAt(i,temp.matrix)
   }
   dots.instanceMatrix.needsUpdate=true
  }
 }
}
