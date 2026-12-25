const $=id=>document.getElementById(id),all=sel=>document.querySelectorAll(sel)
let en=false,filter=0
const cats=[['全部','星野','太阳系','深空'],['All','Starfield','Solar System','Deep sky']]
try{en=localStorage.getItem('ypm-lang')==='en'}catch{}
let seed=537
function rand(){seed=(Math.imul(1664525,seed)+1013904223)>>>0;return seed/4294967296}
$('stars').innerHTML=Array.from({length:300},(_,i)=>'<circle r="'+(rand()**4*1.1+.28)+'" cx="'+rand()*100+'%" cy="'+rand()*100+'%" fill="'+(i%4?'#d6e3ff':'#ffdfb0')+'" opacity="'+(rand()**2*.76+.1)+'" stroke="none"/>').join('')
const buttons=[...all('#filters button')]
const reduced=matchMedia('(prefers-reduced-motion:reduce)')
function mark(){
 const btn=buttons[filter]
 $('rail').style.transform='translateX('+btn.offsetLeft+'px) scaleX('+btn.offsetWidth+')'
}
new ResizeObserver(mark).observe($('filters'))
buttons.forEach((btn,i)=>btn.onclick=()=>{
 if(filter===i)return
 const dir=i>filter?1:-1
 filter=i;render(dir)
})
function render(dir=0){
 const labels=cats[+en]
 buttons.forEach((btn,i)=>{btn.textContent=labels[i];btn.setAttribute('aria-pressed',filter===i)})
 mark()
 const grid=$('gallery')
 document.querySelector('.outgoing')?.remove()
 if(dir&&!reduced.matches&&grid.animate){
   const box=grid.getBoundingClientRect(),old=grid.cloneNode(true)
   old.removeAttribute('id');old.className='outgoing';old.inert=true;old.setAttribute('aria-hidden','true')
   old.style.top=grid.offsetTop+'px'
   Array.from(grid.children).forEach((child,i)=>{
     const r=child.getBoundingClientRect()
     old.children[i].style.cssText='position:absolute;animation:none;top:'+(r.top-box.top)+'px;left:'+(r.left-box.left)+'px;width:'+r.width+'px'
   })
   grid.after(old)
   old.animate([{opacity:1},{opacity:0,transform:'translateX('+(-dir*18)+'px)'}],{duration:200,fill:'forwards'}).onfinish=()=>old.remove()
   $('count').animate([{opacity:0},{opacity:1}],{duration:340})
 }
 grid.style.setProperty('--from',dir*22+'px')
 let ids=[1,2,3,0,4,5].filter(i=>!filter||photos[i][2]===filter)
 $('count').textContent=String(ids.length).padStart(2,'0')
 $('gallery').replaceChildren()
 ids.forEach(i=>{
 let b=document.createElement('button'),p=photos[i]
 b.className='work';b.dataset.i=i
 b.innerHTML='<span class="frame"><img draggable="false" alt=""></span><span class="caption">'+p[+en]+'<small>'+(p[3]||labels[p[2]])+'</small></span>'
 const img=b.querySelector('img');img.loading='lazy';img.src=preview(i)
 b.style.setProperty('--order',ids.indexOf(i))
 b.onclick=()=>openPhoto(i,ids);$('gallery').append(b)
 })
}
function translate(){
 document.documentElement.lang=en?'en':'zh-CN'
 all('[data-en]').forEach(e=>{if(!e.dataset.zh)e.dataset.zh=e.innerHTML;e.innerHTML=en?e.dataset.en:e.dataset.zh})
 $('lang').textContent=en?'中文':'EN'
 const hints={'#prev,#bodyPrev':['上一幅','Previous'],'#next,#bodyNext':['下一幅','Next'],'.close':['关闭','Close'],'#plus':['放大','Zoom in'],'#minus':['缩小','Zoom out'],'#pixel':['按图像尺寸查看','Actual size']}
 for(let [s,t] of Object.entries(hints))all(s).forEach(b=>b.setAttribute('aria-label',t[+en]))
 $('lang').setAttribute('aria-label',en?'切换到中文':'Switch to English')
 render()
}
let plate=0,requested=0,stopIndex=0
const skyNames=['LUNA','MILKY WAY','MESSIER 8','SOL','LUNA','JUPITER']
function updatePlate(){
 $('plate').textContent=photos[plate][+en]
 $('latin').textContent=skyNames[plate]
 $('position').textContent='0'+(plate+1)
 document.querySelector('.track i').style.transform='scaleX('+((plate+1)/6)+')'
 $('backPlate').ariaLabel=en?'Previous photograph':'上一幅封面'
 $('forwardPlate').ariaLabel=en?'Next photograph':'下一幅封面'
}
async function changePlate(delta){
 const i=requested=(requested+delta+6)%6
 const image=new Image()
 image.src=preview(i);image.alt='';image.draggable=false
 try{await image.decode()}catch{requested=plate;return}
 if(i!==requested)return
 const old=$('art'),next=old.cloneNode(false)
 old.removeAttribute('id');old.className='departing';old.querySelector('img').removeAttribute('id')
 next.dataset.photo=i
 if(i===0){
   next.innerHTML='<source media="(max-width:740px)" srcset="assets/previews/moon-small.webp">'
   image.src=imgs[0]
 }
 image.id='luna';next.append(image);old.after(next)
 setTimeout(()=>old.remove(),reduced.matches?0:550)
 plate=i;updatePlate()
}
$('backPlate').onclick=()=>changePlate(-1)
$('forwardPlate').onclick=()=>changePlate(1)
const stops=[
 [0,'1.28','秒','seconds','月光从月面反射到地球，平均只用约 1.28 秒。沿着照片左侧的明暗交界线看，低角度的阳光把环形山的影子拉得很长。','Reflected sunlight takes about 1.28 seconds to reach Earth from the Moon. Along the boundary on the left, low sunlight casts long shadows across crater floors.'],
 [3,'500','秒','seconds','此刻看到的阳光，约八分二十秒前离开太阳表面。照片里黑子中心较暗的区域叫本影，外围较浅、带有纹理的部分叫半影。','The light left the Sun about eight minutes and twenty seconds ago. Look for the dark umbra of each sunspot, surrounded by a lighter, textured penumbra.'],
 [2,'4,000','年','years','从礁湖星云到镜头，光大约走了四千年。找一找粉红色辉光中那道弯曲的暗带，那里有尘埃挡住了身后的可见光。','The light travelled for roughly four thousand years. In the pink glow of the Lagoon Nebula, a curved lane of dust blocks visible light from behind it.']
]
const stopButtons=[...all('.stops button')]
function setStory(i){
 stopIndex=i
 const [photo,time,u,v,zh,english]=stops[i]
 stopButtons.forEach((btn,j)=>btn.setAttribute('aria-pressed',i===j))
 $('travel').textContent=time;$('unit').textContent=en?v:u
 $('observation').textContent=en?english:zh
 $('lightImage').src=preview(photo);$('lightImage').alt=photos[photo][+en]
 $('inspect').onclick=$('lightPhoto').onclick=()=>openPhoto(photo,stops.map(s=>s[0]))
}
stopButtons.forEach((button,i)=>button.onclick=()=>{
 setStory(i)
 if(!reduced.matches&&button.animate)for(const el of [$('story'),$('lightImage')])el.animate([{opacity:0,transform:'translateY(7px)'},{opacity:1,transform:'none'}],{duration:450,easing:'ease-out'})
})
function refresh(){translate();updatePlate();setStory(stopIndex)}
$('lang').onclick=()=>{en=!en;try{localStorage.setItem('ypm-lang',en?'en':'zh')}catch{}refresh()}
refresh()
$('about').onclick=()=>$('info').showModal()
all('.close').forEach(b=>b.onclick=()=>b.closest('dialog').close())
let start,swipe
$('feature').onpointerdown=e=>{start=[e.clientX,e.clientY];swipe=false}
$('feature').onpointerup=e=>{
 if(!start)return
 const dx=e.clientX-start[0]
 swipe=Math.abs(dx)>50&&Math.abs(dx)>1.5*Math.abs(e.clientY-start[1])
 if(swipe)changePlate(dx<0?1:-1)
 start=null
}
$('feature').onclick=e=>{if(!swipe||!e.detail)openPhoto(plate,[0,1,2,3,4,5])}
$('feature').onkeydown=e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft')changePlate(e.key==='ArrowRight'?1:-1)}
const conserve=navigator.connection?.saveData||/2g$/.test(navigator.connection?.effectiveType)
const cache=new Map()
function loadMap(path){
 if(!cache.has(path)){
  const img=new Image();img.src=path
  cache.set(path,img.decode().then(()=>img).catch(e=>{cache.delete(path);throw e}))
 }
 return cache.get(path)
}
function script(path){
 if(!cache.has(path))cache.set(path,new Promise((resolve,reject)=>{
   const tag=document.createElement('script')
   tag.src=path;tag.onload=resolve
   tag.onerror=()=>{tag.remove();cache.delete(path);reject(new Error(path))}
   document.head.append(tag)
 }))
 return cache.get(path)
}
const lowPath=path=>path.replace('assets/2k_', 'assets/tour/').replace('.jpg','.webp')
let syncTour,warmup
function prepare(){
 if(warmup)return warmup
 const tasks=[script('assets/three.min.js'),script('assets/tour.js'),loadMap('assets/tour/saturn.webp').catch(()=>loadMap('assets/2k_saturn.jpg')),loadMap('assets/2k_saturn_ring_alpha.png').catch(()=>null)]
 let done=0
 warmup=Promise.all(tasks.map(p=>p.then(v=>{$('progress').style.setProperty('--done',++done/4);return v}))).catch(e=>{warmup=null;throw e})
 return warmup
}
function prefetch(){if(!conserve&&!document.hidden)prepare().catch(()=>{})}
window.addEventListener('load',()=>setTimeout(()=>window.requestIdleCallback?requestIdleCallback(prefetch,{timeout:2500}):prefetch(),1800),{once:true})
async function enter(){
 const modal=$('space')
 if(!modal.open)modal.showModal()
 if(syncTour){syncTour();return}
 $('progress').hidden=false;$('tourRetry').hidden=true
 $('bodyPrev').disabled=$('bodyNext').disabled=true
 $('progressText').textContent=en?'Preparing Saturn and its rings…':'正在准备土星和光环…'
 try{
   const [,,globe,ring]=await prepare()
   if(!modal.open)return
   if(!syncTour){syncTour=()=>{};startTour(globe,ring)}
   $('bodyPrev').disabled=$('bodyNext').disabled=false
   syncTour();$('progress').hidden=true
 }catch{
   syncTour=null
   $('progressText').textContent=en?'Unable to load tour':'漫游资源未加载完成'
   $('tourRetry').hidden=false
 }
}
$('tourRetry').onclick=enter
all('.tour').forEach(btn=>{
 for(const name of ['pointerenter','focus','touchstart'])btn.addEventListener(name,prefetch,{passive:true})
 btn.onclick=enter
})
