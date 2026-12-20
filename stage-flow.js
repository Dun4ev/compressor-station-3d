import * as T from 'three'
// A teaching overlay in the exposed half of K-101. Radii match the four open wheels.
export function createStageFlow(scene){
 const group=new T.Group()
 scene.add(group)
 const pts=[],colors=[0x24dfff,0x46ceff,0xffcd59,0xff8837,0xff5414].map(c=>new T.Color(c))
 const add=(x,r,phi)=>pts.push(new T.Vector3(x,2.2+r*Math.sin(phi),r*Math.cos(phi)))
 add(-.05,1.91,Math.PI/2);add(-.05,1.2,1.56);add(-.16,.76,1.1);add(-.15,.42,.35)
 for(let i=0;i<4;i++){
  const x=.22+.66*i,R=.93-.032*i
  add(x-.28,.355,.05)
  add(x-.18,.45,.21)
  add(x-.1,.7,.53)
  add(x-.05,R,.81)
  add(x+.05,1.005,.93)
  if(i!==3){
   add(x+.19,1.003,.96);add(x+.27,.83,.8);add(x+.3,.57,.45)
  }
 }
 add(2.63,1,1.14);add(2.94,1.02,1.45);add(3,1.27,1.57);add(3,1.91,1.57)
 const curve=new T.CatmullRomCurve3(pts)
 curve.arcLengthDivisions=900
 const color=u=>{let f=Math.max(0,Math.min(3.999,(u-.15)*5.7)),i=Math.floor(f);return colors[i].clone().lerp(colors[i+1],f-i)}
 for(const [radius,opacity] of [[.065,.22],[.018,.95]]){
  const g=new T.TubeGeometry(curve,420,radius,10,false),rgb=[]
  for(let i=0;i<=420;i++)for(let j=0;j<=10;j++)rgb.push(...color(i/420).toArray())
  g.setAttribute('color',new T.Float32BufferAttribute(rgb,3))
  const tube=new T.Mesh(g,new T.MeshBasicMaterial({vertexColors:true,transparent:true,opacity,depthTest:false,depthWrite:false,toneMapped:false}))
  tube.renderOrder=20;group.add(tube)
 }
 const arrow=new T.InstancedMesh(new T.ConeGeometry(.057,.144,12),new T.MeshBasicMaterial({color:0xffffff,transparent:true,depthTest:false,depthWrite:false,toneMapped:false}),12)
 arrow.renderOrder=21;arrow.frustumCulled=false;group.add(arrow)
 const obj=new T.Object3D(),up=new T.Vector3(0,1,0)
 return (visible,t)=>{
  group.visible=visible
  if(!visible)return
  for(let i=0;i<arrow.count;i++){
   const u=(t*.084+i/arrow.count)%1
   obj.position.copy(curve.getPointAt(u))
   obj.quaternion.setFromUnitVectors(up,curve.getTangentAt(u))
   obj.updateMatrix();arrow.setMatrixAt(i,obj.matrix)
  }
  arrow.instanceMatrix.needsUpdate=true
 }
}
