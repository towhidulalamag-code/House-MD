import * as T from './vendor/three.js'
import {OrbitControls} from './vendor/orbit.js'
import {RoundedBoxGeometry} from './vendor/round.js'
const host=document.getElementById('canvas'),renderer=new T.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true})
renderer.setPixelRatio(Math.min(devicePixelRatio,2))
renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap
host.append(renderer.domElement)
const scene=new T.Scene(), camera=new T.PerspectiveCamera(39,1,10,50000),ctrl=new OrbitControls(camera,renderer.domElement)
ctrl.minDistance=500;ctrl.maxDistance=17500;ctrl.maxPolarAngle=Math.PI*.49
const sky=new T.HemisphereLight(0xfff9ec,0xe9dccc,1.85),sun=new T.DirectionalLight(0xffedd1,2.1)
sun.position.set(-2200,5700,3800);sun.target.position.set(1500,0,1600);sun.castShadow=true
Object.assign(sun.shadow.camera,{left:-3900,right:3900,top:3900,bottom:-3900,near:20,far:15000})
sun.shadow.mapSize.set(2048,2048);sun.shadow.normalBias=3;sun.shadow.bias=-.00022;sun.shadow.camera.updateProjectionMatrix()
scene.add(sky,sun,sun.target)
const group=new T.Group();scene.add(group)
let P,wall=[],lights=[],doors=[],focus=[],evening=false,mode='Orbit'
const colors=new Map()
function texture(grain){
 let canvas=document.createElement('canvas');canvas.width=canvas.height=512
 let ctx=canvas.getContext('2d'),im=ctx.createImageData(512,512)
 for(let y=0;y<512;y++)for(let x=0;x<512;x++){
 let k=x+5*Math.sin(.013*y+x*.03)+2*Math.sin(.026*y+x*.08)
 let v=grain?222+9*Math.sin(k*.45)+7*Math.sin(k*1.7)+10*Math.sin(k*.11)+Math.random()*12:206+Math.random()*36+8*((x+y)%2)
 im.data.set([v,v,v,255],4*(y*512+x))}
 ctx.putImageData(im,0,0)
 let m=new T.CanvasTexture(canvas);m.wrapS=m.wrapT=T.RepeatWrapping;m.anisotropy=4;return m
}
const wood=texture(true),cloth=texture(false)
function mat(c,t){
 let key=c+t
 if(!colors.has(key))colors.set(key,new T.MeshStandardMaterial({color:c,map:t||null,roughness:t===wood?.55:.88}))
 return colors.get(key)
}
const white=mat('#fffdf7',cloth),ink=mat('#353934'),brass=mat('#bb8947'),glow=new T.MeshBasicMaterial({color:0xffdf9e})
function item(parent,geo,m,x,y,z){
 let q=new T.Mesh(geo,typeof m==='string'?mat(m):m);q.position.set(x,y,z);parent.add(q);q.castShadow=q.receiveShadow=true;return q
}
function box(parent,w,h,d,x,y,z,m,r=0){
 return item(parent,r?new RoundedBoxGeometry(w,h,d,2,r):new T.BoxGeometry(w,h,d),m,x,y,z)
}
function point(parent,x,y,z,power){
 let q=new T.PointLight(0xffc380,power,1650,2);parent.add(q);q.position.set(x,y,z);lights.push([q,power])
}
function shadow(parent,w,d,x,z,y=2){
 let c=document.createElement('canvas');c.width=c.height=128;let g=c.getContext('2d')
 g.filter='blur(9px)';g.fillStyle='#24170e77';g.fillRect(15,15,98,98)
 let o=item(parent,new T.PlaneGeometry(w*1.4,d*1.4),new T.MeshBasicMaterial({map:new T.CanvasTexture(c),transparent:true,depthWrite:false}),x,y,z)
 o.rotation.x=-Math.PI/2;o.castShadow=o.receiveShadow=false
}
function buildFurniture([x,z,w,d,side],i,timber,fabric,paint){
 let g=new T.Group();group.add(g);g.position.set(x+w/2,0,z+d/2)
 g.rotation.y={N:0,W:Math.PI/2,E:-Math.PI/2,S:Math.PI}[side]
 if('WE'.includes(side))[w,d]=[d,w]
 const B=(...args)=>box(g,...args),back=-d/2,front=d/2
 shadow(g,w,d,0,0)
 focus.push({g,w,d})
 if(i===0){
 B(w-100,100,d-100,0,50,0,ink)
 B(w,240,d,0,190,0,fabric,36)
 B(w,920,70,0,540,back+35,fabric,34)
 for(let j=0;j<8;j++)B(w/8-3,550,55,(j-3.5)*w/8,724,back+61,fabric,26)
 B(w-30,200,d-100,0,410,45,white,55)
 B(w-5,105,d*.67,0,539,front-d*.335-5,white,51)
 B(w-3,60,430,0,603,front-350,fabric,28)
 for(let j=0;j<6;j++)B(w-12,9,5,0,633,front-190-j*9,white)
 let count=w<1300?1:2
 for(let j=0;j<count;j++){
 let cx=(j-(count-1)/2)*w/count
 B(Math.min(720,w/count-28),184,433,cx,620,back+335,white,90).rotation.x=.24
 B(392,260,143,cx,708,back+503,mat('#dec5a7',cloth),69).rotation.x=-.26
 }
 }else if(i===1){
 B(w,25,d,0,727.5,0,timber,6)
 for(let sign of [-1,1])B(32,715,d-25,sign*(w/2-18),357.5,0,timber)
 B(w-65,95,21,0,642,back+28,timber)
 for(let y of [1450,1775])B(w,25,240,0,y+12.5,back+120,timber,4)
 B(w-36,6,9,0,1448,back+210,glow);point(g,0,1300,back+240,123000)
 let bays=Math.ceil(w/640)
 for(let n=0;n<=bays;n++)B(20,300,240,(w-20)*(n/bays-.5),1625,back+120,timber)
 for(let j=0;j<9;j++){
 let h=174+(j*41)%106;B(29,h,164,-w/2+44+j*35,1475+h/2,back+122,[paint,ink,'#cb9364',fabric][j%4],2)
 }
 for(let j=0;j<3;j++)B(220,27,156,w*.28,1490+j*28,back+136,[ink,white,fabric][j])
 B(500,292,25,0,1030,-71,ink,10);B(476,264,4,0,1030,-57,'#50665e')
 B(43,150,26,0,815,-78,ink);B(202,9,120,0,745,-75,ink)
 B(340,12,117,0,747,102,'#a5a5a0',5)
 B(57,24,90,241,753,104,ink,11)
 let lx=-w*.38
 B(138,14,138,lx,747,-75,brass,7);B(12,362,12,lx,930,-75,brass)
 item(g,new T.CylinderGeometry(47,93,110,32),paint,lx,1105,-75)
 point(g,lx,1030,-75,49000)
 let seat=front+265
 B(490,84,458,0,445,seat,fabric,40)
 B(490,375,65,0,618,seat+207,fabric,30).rotation.x=.09
 for(let a of [-1,1])for(let b of [-1,1])B(29,420,29,a*186,210,seat+b*170,timber,6)
 shadow(g,490,490,0,seat)
 }else{
 let bays=w>=1800?3:2,bw=w/bays
 B(w-40,50,d-40,0,25,0,ink)
 B(w,2150,16,0,1125,back+8,timber)
 for(let k=0;k<=bays;k++)B(16,2150,d-60,(w-16)*(k/bays-.5),1125,-30,timber)
 for(let h of [60,2190])B(w,20,d-60,0,h,-30,timber)
 for(let j=0;j<bays;j++){
 let cx=(j-(bays-1)/2)*bw
 B(bw-22,2080,6,cx,1120,front-56,'#725844')
 for(let h of [105,1820,2165])B(bw-20,23,435,cx,h,front-269,timber)
 if(j===bays-1){
 for(let h of [310,552,920,1270,1590])B(bw-25,h<600?225:23,410,cx,h,front-256,timber)
 for(let a=0;a<3;a++)B(bw*.65,64,318,cx,972+a*67,front-235,a===1?fabric:white,20)
 }else{
 for(let level of (j===1?[1710,900]:[1710])){
 B(bw,17,19,cx,level,front-260,brass)
 for(let n=0;n<5;n++)B(70,j===1?710:1250,350,cx+(n-2)*bw*.16,level-(j===1?363:636),front-261,[white,fabric,ink][n%3],31)
 }}

 let door=new T.Group();g.add(door);doors.push(door)
 box(door,bw-6,2138,37,cx,1125,front-19,j===1?paint:timber,5)
 box(door,12,756,5,cx+bw*.38,1060,front-2,brass)
 }
 }
}
export function build(p,[base,oak,accent]){
 P=p
 group.traverse(q=>{q.geometry?.dispose();if(q.material?.transparent){q.material.map.dispose();q.material.dispose()}})
 group.clear();wall=[];focus=[];doors=[];lights=[]
 let [W,D]=p.room, timber=mat(oak,wood),fabric=mat(accent,cloth),paint=mat(base)
 function floor(x,w,d){
 box(group,w,81,d,x+w/2,-45,d/2,'#8d765e')
 let n=Math.ceil(w/183)
 for(let j=0;j<n;j++)box(group,w/n-1,6,d,x+w/n*(j+.5),-3,d/2,mat(['#e0c4a5','#d5b795','#dcc3aa','#ddbd9b'][j%4],wood))
 }
 floor(0,W,D);if(p.extension)floor(-900,900,p.extension)
 for(let [x,z,X,Z] of p.walls){
 let hor=z===Z,sign=hor?(z===0?-1:1):(x===W?1:-1),g=new T.Group()
 group.add(g);g.position.set((x+X)/2+(hor?0:sign*40),0,(z+Z)/2+(hor?sign*40:0))
 let side=hor?(sign===1?'S':'N'):(sign===1?'E':'W')
 let m=side===p.furniture[0][4]?mat(accent):paint
 box(g,hor?X-x:80,2200,hor?80:Z-z,0,1100,0,m).castShadow=false
 box(g,hor?X-x:92,72,hor?92:Z-z,0,36,0,paint).castShadow=false
 wall.push({g,hor,sign})
 }
 for(let [x,z,w,d,c] of p.reserves)box(group,w,12,d,x+w/2,6,z+d/2,c)
 p.furniture.forEach((a,i)=>buildFurniture(a,i,timber,fabric,paint))
 light(evening)
}
export function light(n){
 evening=n;sky.intensity=n?.65:1.92;sun.intensity=n?.24:2.05
 lights.forEach(([q,v])=>q.intensity=v*(n?2.3:.6))
 host.style.background=n?'#373731':'transparent';draw()
}
function draw(){
 if(!P||!host.clientWidth)return
 for(let {g,hor,sign} of wall)g.visible=(hor?camera.position.z-g.position.z:camera.position.x-g.position.x)*sign<0
 renderer.render(scene,camera)
}
ctrl.addEventListener('change',draw)
export function view(v){
 mode=v
 let w=host.clientWidth,h=host.clientHeight;if(!w||!h||!P)return
 renderer.setSize(w,h);camera.aspect=w/h
 let [W,D]=P.room
 camera.fov=36;camera.updateProjectionMatrix()
 doors.forEach(o=>o.visible=v!=='Storage')
 if(v==='Orbit'){
 let r=Math.max(10200,10600/camera.aspect)
 ctrl.target.set((W-(P.extension?650:0))/2,820,D/2)
 camera.position.set(-.56,.93,.65).normalize().multiplyScalar(r).add(ctrl.target)
 }else{
 let j=['Bed','Desk','Storage'].indexOf(v),{g,w:fw,d}=focus[j]
 let dist=Math.max([3250,2670,4550][j],(fw+750)*1.95/camera.aspect)
 ctrl.target.copy(g.position);ctrl.target.y=[780,985,1100][j]
 camera.position.set(j===0?.24*dist:0,j===0?dist*.27:dist*.09,dist+d*.3).applyQuaternion(g.quaternion).add(ctrl.target)
 focus.forEach(({g},i)=>g.visible=i===j)
 }
 if(v==='Orbit')focus.forEach(({g})=>g.visible=true)
 ctrl.update();draw()
}
new ResizeObserver(()=>view(mode)).observe(host)

