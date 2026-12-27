import * as T from 'three'
const area=document.querySelector('#lab'),canvas=document.querySelector('canvas')
let renderer,scene,cam,anchors,angle=.4,pitch=.36,k=1,down
try{renderer=new T.WebGLRenderer({canvas,alpha:true,antialias:true});renderer.setPixelRatio(Math.min(devicePixelRatio,2))}catch{}
const blue=0x1677eb,ink=0x263b51,gray=0xb0c1cf,white=0xf0f6ff,teal=0x29efdd
function mesh(g,c,x,y,z){
 const o=new T.Mesh(g,new T.MeshStandardMaterial({color:c,roughness:.68}))
 o.position.set(x,y,z);scene.add(o);return o
}
function box(x,y,z,w,h,d,c){return mesh(new T.BoxGeometry(w,h,d),c,x,y,z)}
function line(arr,c,r=.025){
 const pts=arr.map(p=>new T.Vector3(...p))
 return mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts),36,r,8),c,0,0,0)
}
function foot(x,z,w,d){
 const m=new T.Mesh(new T.PlaneGeometry(w,d),new T.MeshBasicMaterial({transparent:true,opacity:.09,color:ink}))
 m.rotation.x=-Math.PI/2;m.position.set(x,.011,z);scene.add(m)
}
function unit(x,y,z,w,h,d,screen=true){
 box(x,y+h/2,z,w,h,d,white)
 const f=z+d/2
 box(x,y+h/2,f,w*.94,h*.9,.04,ink)
 for(let i=0;i<6;i++)box(x+w/2,y+h*.7,z-d*.28+i*d*.08,.02,h*.21,.024,ink)
 if(screen){
 box(x-w*.11,y+h*.51,f+.03,w*.62,h*.65,.035,0x102a42)
 for(let i=0;i<4;i++)box(x-w*.11,y+h*(.3+i*.14),f+.054,w*.55,.008,.01,0x275076)
 line(Array.from({length:44},(_,i)=>[x+w*(i/80-.38),y+h*(.47+.07*Math.sin(i*.45)+.21*Math.exp(-(((i-25)/2)**2))),f+.07]),teal,.014)
 }
 for(let i=0;i<3;i++)box(x+w*.33,y+h*(.27+i*.22),f+.04,w*.1,h*.086,.05,[blue,gray,teal][i])
}
export function build(id,b,config=null){
 if(!renderer){
 area.classList.add('flat')
 canvas.style.display='none'
 document.querySelector('#scheme').hidden=false
 draw();return
 }
 scene?.traverse(o=>{o.geometry?.dispose();o.material?.dispose()})
 scene=new T.Scene();cam=new T.OrthographicCamera()
 scene.add(new T.HemisphereLight(0xffffff,0xc2d5e8,1.85))
 const sun=new T.DirectionalLight(0xfff8f0,2.08);sun.position.set(4,9,6);scene.add(sun)
 box(0,-.08,0,8.9,.16,4.8,0xc9d7e6)
 for(let i=-4;i<=4;i++)box(i,.003,0,.011,.005,4.78,gray)
 for(let i=-2;i<=2;i++)box(0,.003,i,8.9,.005,.011,gray)
 const re=id==='RE',x=-1.85,z=.25
 foot(x,z,3.38,2)
 for(let dx of [-1.42,1.42])for(let dz of [-.79,.79]){
 box(x+dx,.68,z+dz,.12,1.36,.12,0xc99c6c);box(x+dx,.05,z+dz,.17,.1,.17,ink)}
 box(x,1.39,z,3.22,.15,1.96,0xe4b982)
 box(x,1.49,z,2.96,.045,1.77,gray)
 unit(x,1.53,z,1.52,1.06,1.22)
 box(x,2.61,z,1.36,.05,.98,0xd8e5f4)
 box(x-.66,2.06,.89,.056,.81,.03,blue)
 const rx=3.04
 foot(rx,.44,1.96,1.64)
 for(let i=0;i<2;i++){
 unit(rx,.12+i*.47,.44,1.68,.46,1.26,false)
 for(let j=0;j<7;j++)box(rx-.6+j*.1,.34+i*.47,1.1,.04,.21,.04,gray)
 }
 unit(rx,1.08,.44,1.8,.87,1.3)
 for(let a of [-.7,.7])box(rx+a,.065,.44,.18,.13,1.11,ink)
 let mid=[.4,1.3,.45]
 if(config){
  // Distinctive cues for each diagnostic bay. No dimensions or electrical connections are prescribed.
  const method=config.method,active=config.changed
  const linked=['core','turns','screen','choke'].includes(method)
  const roof=0xf5f9ff,orange=0xf28c37
  const power=['DIP','FLI','HAR'].includes(id)
  const magnetic=['PFMF','MAG'].includes(id)
  const rf=['RS','PROX'].includes(id)
  const e=id==='ESD'
  for(let i=0;i<4;i++)box(-2.4+i*.26,2.64,.25,.15,.015,.53,0xb7ccdc)
  box(-1.95,1.48,1.12,.62,.08,.04,0x4874a5)
  if(re||rf){
   if(id==='PROX'){
    const phone=box(-.15,1.97,.16,.48,.91,.12,ink);phone.rotation.z=-.14
    box(-.15,1.97,.24,.39,.74,.02,blue).rotation.z=-.14
    box(-.15,.78,.17,.07,1.52,.09,gray);box(-.15,.05,.17,.7,.08,.52,ink)
    mid=[-.13,1.99,.25]
   }else{
    foot(1.17,-1.25,1.5,1.15)
    box(1.17,.09,-1.25,1.25,.15,1.06,ink)
    box(1.17,1.56,-1.25,.105,3,.115,gray)
    box(1.17,2.15,-1.25,.28,.48,.29,blue)
    if(['RE3','RE4','RE7','RS1'].includes(config.id)){
     const horn=mesh(new T.CylinderGeometry(.18,.69,1.33,4,1,true,Math.PI/4),0x647d9b,.44,2.24,-1.25)
     horn.rotation.z=-Math.PI/2;horn.material.side=T.DoubleSide
     box(1.12,2.24,-1.25,.2,.29,.29,ink)
    }else{
     box(.49,2.24,-1.25,2.04,.07,.07,ink)
     for(let i=0;i<8;i++)box(-.43+i*.21,2.24,-1.25,.045,.055,.34+i*.24,0x42698e)
    }
    line([[1.42,2.15,-1.23],[1.73,1.57,-1.2],[1.74,.16,-1.13],[2.07,.05,-.91],[3,.84,-.2]],ink)
    mid=re?[.26,1.13,1.26]:[.55,2.17,-1.2]
   }
   line([[-1.09,1.8,.48],[-.35,1.64,.9],[.28,1.12,1.23],[.78,.16,1.37],[1.84,.05,1.08],[2.33,.32,.9]],blue,.047)
   if(active&&linked){
    const num=method==='turns'?2:1
    for(let i=0;i<num;i++){
     const body=mesh(new T.CylinderGeometry(.16,.16,.38,24),method==='screen'?0x62c9c7:ink,.28+i*.26,1.12-i*.33,1.23+i*.06)
     body.rotation.z=.66;body.rotation.x=-.2
     mesh(new T.TorusGeometry(.16,.015,6,24),teal,.28+i*.26,1.12-i*.33,1.23+i*.06).rotation.set(Math.PI/2-.2,.66,0)
    }
   }
  }else if(magnetic){
   if(id==='PFMF'){
    for(let j=0;j<2;j++){
     const pts=[[-3.54,.23,-.55+j*.14],[.21,.23,-.55+j*.14],[.21,3.57,-.55+j*.14],[-3.54,3.57,-.55+j*.14]]
     pts.forEach((p,i)=>{let next=pts[(i+1)%4];box((p[0]+next[0])/2,(p[1]+next[1])/2,p[2],Math.abs(next[0]-p[0])+.075,Math.abs(next[1]-p[1])+.075,.075,j?0x1478c6:0x244b72)})
    }
    for(let q of [-3.53,.22])box(q,.13,-.48,.47,.25,1,ink)
    mid=[.22,1.96,-.48]
   }else{
    for(let i=0;i<3;i++){
     const ring=mesh(new T.TorusGeometry(.59-i*.056,.023,10,56),i===2?blue:ink,-.55+i*.05,2.12,.38)
     ring.rotation.y=-.58
    }
    box(-.25,.81,.36,.066,1.52,.09,gray)
    box(-.25,.05,.36,.72,.09,.56,ink)
    mid=[-.43,1.9,.38]
   }
   line([id==='PFMF'?[.21,1.43,-.54]:[-.55,1.53,.38],[.46,.17,-.21],[1,.06,.34],[2.24,.37,.5]],blue,.034)
  }else if(e){
   if(config.id==='ESD3'){
    box(-.41,2.26,.1,.056,1.44,1.7,0x8fadc7)
    box(-.41,1.53,.1,.5,.06,1.76,ink)
   }
   box(-.03,2.15,.42,.94,.35,.42,blue)
   box(.27,1.81,.42,.28,.71,.31,ink).rotation.z=.27
   line([[-.5,2.15,.42],[-.74,2.15,.42],[-.97,2.15,.42]],ink,.05)
   line([[.38,1.55,.42],[.61,.24,.81],[1.3,.06,.86],[2.19,.52,.4]],ink,.043)
   mid=[.14,2.19,.42]
  }else{
   const y=power?1.21:.76
   unit(.65,.05,.3,power?1.66:1.34,y,.94,power)
   box(.65,y+.085,.3,power?1.58:1.28,.074,.86,id==='SUR'?orange:blue)
   if(!power){
    for(let j=0;j<2;j++)mesh(new T.CylinderGeometry(.075,.075,.13,16),j?orange:blue,.38+j*.36,.44,.83).rotation.x=Math.PI/2
    if(id==='EFT')box(.65,.96,.3,1.34,.16,.7,0x7691a8)
    if(id==='CE')for(let i=0;i<9;i++)box(.16+i*.125,.887,.31,.064,.02,.4,0x104b83)
   }
   line([[-1.09,1.86,.46],[-.36,1.63,.53],[.09,.6,.58],[.36,.42,.86]],blue,.044)
   line([[1.34,.44,.36],[1.84,.12,.56],[2.2,.68,.42]],ink,.038)
   if(id==='EFT'||method==='route'){
    const apart=active&&method==='route'
    line([[-1.1,2,.1],[-.13,1.75,.08],[.71,apart?.16:1.12,apart?1.85:.3],[2.29,.85,1.1]],orange,.035)
   }
   if(linked&&active)mesh(new T.CylinderGeometry(.145,.145,.4,20),ink,-.18,1.23,.59).rotation.z=.44
   mid=[.65,y+.13,.48]
  }
  if(active){
   // Coloured overlay identifies the design area, not a wiring instruction.
   if(['seam','bond','magshield','opening'].includes(method)){
    box(x,2.58,z,.03,.13,1.23,blue)
    box(x,2.59,z+.6,1.58,.08,.08,0x00ab96)
    for(let q of [-.77,.77])box(x+q,2.05,.83,.05,1.13,.1,0x00ab96)
   }else if(method==='vent'){
    for(let i=0;i<4;i++)for(let j=0;j<6;j++)box(x+.78,1.74+i*.105,z-.38+j*.148,.033,.079,.085,0x267eae)
   }else if(!linked){
    box(x,2.69,.2,1.24,.05,.83,0x197f76)
    box(x-.2,2.75,.26,.55,.08,.42,ink)
    for(let i=0;i<4;i++)box(x+.32,2.75,-.05+i*.17,.28,.08,.09,0xf6db8a)
   }
  }
 }else if(re){

 // log periodic antenna and mast
 foot(1.18,-1.17,1.44,1.23)
 box(1.18,.09,-1.17,1.25,.15,1.06,ink)
 box(1.18,1.53,-1.17,.105,3,.115,gray)
 box(1.18,2.05,-1.17,.28,.48,.29,blue)
 box(.51,2.14,-1.17,1.97,.07,.07,ink)
 for(let i=0;i<8;i++)box(-.37+i*.2,2.14,-1.17,.035,.044,.34+i*.24,0x42698e)
 line([[1.42,2.14,-1.17],[1.71,1.57,-1.2],[1.69,.16,-1.13],[2.07,.05,-.91],[3,.84,-.2]],ink)
 line([[-1.09,1.8,.48],[-.35,1.64,.9],[.28,1.12,1.23],[.78,.16,1.37],[1.84,.046,1.08]],blue,.047)
 if(b){let tor=mesh(new T.CylinderGeometry(.16,.16,.43,24),ink,.28,1.12,1.23);tor.rotation.z=.66}
 mid=[.28,1.12,1.23]
 }else if(id==='ESD'){
 box(-.29,2.11,.42,.94,.35,.42,blue)
 box(.03,1.81,.42,.28,.71,.31,ink).rotation.z=.27
 line([[-.75,2.11,.42],[-.87,2.11,.42],[-1.01,2.11,.42]],ink,.05)
 line([[.15,1.55,.42],[.44,.24,.81],[1.3,.06,.86],[2.19,.52,.4]],ink,.043)
 mid=[0,2.18,.42]
 }else{
 unit(.69,.05,.35,1.34,.74,.94,false)
 box(.69,.84,.35,1.27,.1,.86,blue)
 line([[-1.09,1.86,.46],[-.36,1.63,.53],[.09,.6,.58],[.36,.42,.86]],blue,.044)
 line([[1.34,.44,.36],[1.84,.12,.56],[2.2,.68,.42]],ink,.038)
 if(id==='EFT')line([[-1.1,2,.1],[-.13,1.75,.08],[.71,b?.98:.16,b?.3:1.85],[2.29,.85,1.1]],0xe48b2a,.035)
 mid=[.65,.85,.48]
 }
 if(!config&&b&&['ESD','CS','EFT'].includes(id)){
 const [u,v,w]=mid
 for(let i=1;i<4;i++){
 const ring=mesh(new T.TorusGeometry(.14*i,.019,8,36),0x007bff,u,v+.1,w+.4)
 ring.material.transparent=true;ring.material.opacity=1-i*.17
 }
 }
 if(!config&&id==='CE')box(x+.5,2.36,z+.68,.17,.08,.04,b?teal:0xffae32)
 anchors=[[x,2.64,z],mid,[rx,1.99,.44]]
 draw()
}
export function draw(){
 let w=area.clientWidth,h=area.clientHeight
 if(!w||!h)return
 let labels=[...area.querySelectorAll('.tag')]
 if(!renderer){labels.forEach((e,i)=>{e.style.left=[19,50,81][i]+'%';e.style.top=(i===1?77:24)+'%'});return}
 if(!cam)return
 if(canvas.width!==Math.floor(w*renderer.getPixelRatio())||canvas.height!==Math.floor(h*renderer.getPixelRatio()))renderer.setSize(w,h,false)
 let size=Math.max(10.65*h/w,6.35)/k
 cam.top=size/2;cam.bottom=-size/2;cam.right=size*w/h/2;cam.left=-cam.right
 cam.near=.1;cam.far=80
 cam.position.set(17*Math.sin(angle)*Math.cos(pitch),1.44+17*Math.sin(pitch),17*Math.cos(angle)*Math.cos(pitch))
 cam.lookAt(0,1.44,0);cam.updateProjectionMatrix()
 renderer.render(scene,cam)
 const used=[]
 labels.forEach((e,i)=>{
 const v=new T.Vector3(...anchors[i]).project(cam)
 const x=(1+v.x)*w/2,y=(1-v.y)*h/2
 let a=Math.min(w-e.offsetWidth/2-5,Math.max(e.offsetWidth/2+5,x))
 let t=Math.min(h-23,Math.max(22,y+(i===1?52:-48)))
 for(let j=0;j<5&&used.some(([u,l])=>Math.abs(a-u)<112&&Math.abs(t-l)<39);j++) t=t+45<h-22?t+45:Math.max(22,t-92)
 used.push([a,t]);e.style.left=a+'px';e.style.top=t+'px'
 let l=e.firstElementChild;l.style.width=Math.hypot(x-a,y-t)+'px';l.style.transform='rotate('+Math.atan2(y-t,x-a)+'rad)'
 })
}
canvas.onpointerdown=e=>{canvas.setPointerCapture(e.pointerId);down=[e.clientX,e.clientY,angle,pitch]}
canvas.onpointermove=e=>{if(down){angle=down[2]-(e.clientX-down[0])*.009;pitch=Math.max(.08,Math.min(1.44,down[3]+(e.clientY-down[1])*.008));draw()}}
canvas.onlostpointercapture=()=>down=null
export function view(v){if(v===0){angle=.4;pitch=.36;k=1}else if(v===2){pitch=1.4;angle=0}else k=Math.min(1.55,Math.max(.7,k+v*.12));draw()}
new ResizeObserver(draw).observe(area)


