import * as T from 'three'
import {RoomEnvironment} from 'three/examples/jsm/environments/RoomEnvironment.js'

const tau=Math.PI*2
const point=(a,r)=>[Math.cos(a)*r,Math.sin(a)*r]
function ring(outer,inner,depth,teeth=0,holes=0){
 const shape=new T.Shape()
 if(teeth){
 // Shared module 0.1. Approximate flanks narrow towards the addendum.
 for(let i=0;i<teeth;i++){
 for(const [fraction,offset] of [[-.5,-.125],[-.33,-.125],[-.25,0],[-.16,.1],[.16,.1],[.25,0],[.33,-.125]]){
 const xy=point((i+fraction)*tau/teeth,outer+offset)
 if(!i&&fraction===-.5)shape.moveTo(...xy)
 else shape.lineTo(...xy)
 }
 }
 shape.closePath()
 }else shape.absarc(0,0,outer,0,tau,false)
 function cut(x,y,r){
 const path=new T.Path()
 path.absarc(x,y,r,0,tau,true)
 shape.holes.push(path)
 }
 cut(0,0,inner)
 for(let i=0;i<holes;i++)cut(...point(i*tau/holes,outer*.615),outer*.145)
 const geometry=new T.ExtrudeGeometry(shape,{depth,curveSegments:24,bevelThickness:.014,bevelSize:.012,bevelSegments:2})
 return geometry.translate(0,0,-depth/2)
}

export function mount(el,select,failed,onFirstFrame){
 const canvas=document.createElement('canvas')
 const context=canvas.getContext('webgl2',{antialias:true,alpha:true})
 if(!context)throw Error('WebGL unavailable')
 const renderer=new T.WebGLRenderer({canvas,context,alpha:true,antialias:true})
 renderer.setPixelRatio(Math.min(devicePixelRatio,1.65))
 renderer.outputEncoding=T.sRGBEncoding
 renderer.toneMapping=T.ACESFilmicToneMapping
 renderer.toneMappingExposure=.78
 el.append(canvas)
 const scene=new T.Scene(), assembly=new T.Group(), camera=new T.OrthographicCamera(-3,3,3,-3,.1,50)
 camera.position.z=12
 scene.add(assembly)
 const studio=new RoomEnvironment(), pmrem=new T.PMREMGenerator(renderer)
 const env=pmrem.fromScene(studio,.025)
 scene.environment=env.texture
 pmrem.dispose()
 studio.traverse(o=>{o.geometry?.dispose();o.material?.dispose()})
 function light(color,power,...pos){
 const l=new T.DirectionalLight(color,power)
 l.position.set(...pos);scene.add(l)
 }
 light(0xffffff,1.8,3,6,5)
 light(0xffa452,2,4,-3,-2)
 light(0xffe5c1,1,1,4,-3)
 const steel=0xb7b8b6,gun=0x2d2c29,brass=0xd57d32
 // Concentric lathe marks and radial reflections on the machined end faces.
 function brushed(shader){
 const varying='varying vec3 localPoint; varying float axial;\n'
 shader.vertexShader=varying+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nlocalPoint = position; axial = abs(normal.z);')
 shader.fragmentShader=varying+shader.fragmentShader.replace('#include <color_fragment>',`
 #include <color_fragment>
 float radius = length(localPoint.xy);
 float angle = atan(localPoint.y,localPoint.x);
 float grain = sin(radius * 265.0) * .035 + sin(radius * 83.0) * .02;
 float sheen = pow(abs(cos(angle * 2.0 + .6)), 5.0);
 float glint = pow(abs(sin(angle + .7)), 18.0);
 float face = smoothstep(.6,.98,axial);
 diffuseColor.rgb *= mix(.22, .24 + .65 * sheen + .4 * glint + grain, face);
 `)
 }
 function wheel(n,id,x,y){
 const r=n*.05,g=new T.Group()
 assembly.add(g);g.position.set(x,y,0)
 function add(geometry,color,z,part=id,roughness=.27){
 const material=new T.MeshStandardMaterial({color,roughness,metalness:.94,envMapIntensity:color===brass?1.2:.56})
 if(color===steel)material.onBeforeCompile=brushed
 const m=new T.Mesh(geometry,material)
 m.position.z=z;m.userData.part=part;g.add(m)
 return m
 }
 add(ring(r,r*.31,.32,n,n===36?8:6),steel,0)
 add(ring(r*.33,r*.174,.64),gun,0,4)
 for(const side of [-1,1]){
 add(ring(r*.345,r*.205,.095),steel,.29*side,4,.18)
 add(ring(r*.31,r*.23,.04),brass,.36*side,4)
 add(ring(r*.225,r*.171,.075),steel,.36*side,4,.17)
 if(n===36){
 add(ring(1.57,1.425,.055),gun,.175*side)
 add(ring(1.56,1.532,.025),brass,.218*side)
 add(ring(.76,.595,.06),steel,.18*side)
 const screw=ring(.048,.019,.03)
 for(let i=0;i<8;i++){
 const bolt=add(screw,gun,.23*side)
 const [x,y]=point(tau*i/8,.68);bolt.position.set(x,y,bolt.position.z)
 }
 }
 }
 return g
 }
 const x=-.81,y=-.32
 const output=wheel(36,1,x,y)
 const satellites=[]
 function satellite(n,id,a){
 const [dx,dy]=point(a,(36+n)*.05)
 const gear=wheel(n,id,x+dx,y+dy)
 satellites.push(gear)
 // At the line of centers, a tooth meets the opposite wheel's gap.
 return t=>gear.rotation.z=a+Math.PI+(36*(a-t)+Math.PI)/n
 }
 const input=satellite(18,2,.83),aux=satellite(24,3,-.39)
 let pitch=.48,yaw=-.42,time=0,drag=null,active=null,visible=false,paused=true,frame=0,last=0
 assembly.position.set(-.15,.14,0)
 const ray=new T.Raycaster(),mouse=new T.Vector2()
 function draw(){
 assembly.rotation.set(pitch+mouse.y*.065,yaw+mouse.x*.08,.09)
 const t=time+(paused?0:scrollY*.00055)
 output.rotation.z=t;input(t);aux(t)
 renderer.render(scene,camera)
 }
 function tick(now){
 frame=0
 if(!visible||paused||document.hidden)return
 if(now-last>=1000/30){time+=Math.min(now-last,50)*.000105;last=now;draw()}
 frame=requestAnimationFrame(tick)
 }
 function resume(){if(!frame&&visible&&!paused&&!document.hidden)frame=requestAnimationFrame(tick)}
 const observer=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;resume()})
 observer.observe(el)
 let rendered=false
 const resize=new ResizeObserver(()=>{
 if(!el.clientWidth||!el.clientHeight)return
 const ratio=el.clientWidth/el.clientHeight
 const h=Math.max(2.95,3.19/ratio)
 Object.assign(camera,{left:-h*ratio,right:h*ratio,top:h,bottom:-h})
 camera.updateProjectionMatrix();renderer.setSize(el.clientWidth,el.clientHeight);draw()
 if(!rendered){rendered=true;onFirstFrame()}
 })
 resize.observe(el)
 function highlight(m){
 if(m===active)return
 if(active)active.material.emissive.setHex(0)
 active=m
 if(m)m.material.emissive.setHex(0x763008)
 select(m?.userData.part||0);draw()
 }
 function move(e){
 if(drag){
 yaw+=(e.clientX-drag.x)*.009;pitch+=(e.clientY-drag.y)*.009
 drag={x:e.clientX,y:e.clientY};draw();return
 }
 const b=canvas.getBoundingClientRect()
 const pos=new T.Vector2((e.clientX-b.left)*2/b.width-1,1-(e.clientY-b.top)*2/b.height)
 if(!paused){mouse.copy(pos);if(!visible)draw()}
 ray.setFromCamera(pos,camera)
 highlight(ray.intersectObject(assembly,true)[0]?.object)
 }
 canvas.onpointerdown=e=>{move(e);canvas.setPointerCapture(e.pointerId);drag={x:e.clientX,y:e.clientY}}
 canvas.onpointermove=move
 canvas.onlostpointercapture=()=>drag=null
 canvas.onpointerleave=e=>{if(!drag&&e.pointerType==='mouse')highlight(null)}
 canvas.addEventListener('webglcontextlost',failed)
 document.addEventListener('visibilitychange',resume)
 return {
 explode(value){satellites[0].position.z=value?1.15:0; satellites[1].position.z=value?-1.15:0;draw()},
 pause(value){paused=value;resume()},
 reset(){pitch=.48;yaw=-.42;mouse.set(0,0);time=0;highlight(null);draw()},
 dispose(){
 cancelAnimationFrame(frame);observer.disconnect();resize.disconnect()
 document.removeEventListener('visibilitychange',resume)
 canvas.removeEventListener('webglcontextlost',failed)
 assembly.traverse(o=>{o.geometry?.dispose();o.material?.dispose()})
 env.dispose();renderer.dispose();canvas.remove()
 }
 }
}
