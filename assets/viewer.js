const imgs=["assets/previews/moon.webp", "assets/previews/milkyway.webp", "assets/previews/lagoon.webp", "assets/previews/sun.webp", "assets/previews/lunar.webp", "photos/planets/2023-10-30_AS3___-0.10_____100_______-100.png"]
const fullImgs=["photos/moon/2.1__3556x5429___100___-Topaz_DeNoise_AI.jpg", "photos/starfield/20240802__2.1-DeNoiseAI-severe-noise.jpg", "photos/deep-space/M8____83-DeNoiseAI-severe-noise1.jpg", "photos/sun/2024-10-05-0801_0-CapObj_Surface_50_Sharp100_B1.0_C1.0_S1_N1_SUN-DeNoiseAI.png", "photos/moon/2025-02-09-1638_8-CapObj_Surface_50_Sharp50_B1.0_C1.0_S1_N1___-DeNoiseAI-severe-noise__2.jpg", "photos/planets/2023-10-30_AS3___-0.10_____100_______-100.png"]
const photos=[['月球特写','Lunar close-up',2,''],['银河','Milky Way',1,'2024.08.02'],['M8 礁湖星云','M8 Lagoon Nebula',3,'M8'],['太阳黑子','Sunspots',2,'2024.10.05'],['月球','Moon',2,'2025.02.09'],['木星','Jupiter',2,'2023.10.30']]

function preview(i){return i===0&&matchMedia('(max-width:740px)').matches?'assets/previews/moon-small.webp':imgs[i]}
function createViewer(){
 const $=id=>document.getElementById(id)
const v=$('viewer'),stage=$('stage'),pic=$('full'),points=new Map()
let z=1,x=0,y=0,base=1,mode='fit',lastTap=0,origin=null
function draw(){
 const dx=Math.max(0,(pic.naturalWidth*z-stage.clientWidth)/2),dy=Math.max(0,(pic.naturalHeight*z-stage.clientHeight)/2)
 x=Math.min(dx,Math.max(-dx,x));y=Math.min(dy,Math.max(-dy,y))
 pic.style.width=(pic.naturalWidth*z)+'px';pic.style.transform='translate(-50%,-50%) translate('+x+'px,'+y+'px)'
 $('percentage').textContent=Math.round(z*100)+'%'
}
function fit(){
 if(!pic.naturalWidth||!v.open)return
 base=Math.min(1,stage.clientWidth/pic.naturalWidth,stage.clientHeight/pic.naturalHeight)
 mode='fit';x=y=0;z=base;draw()
}
let seq=0,selected,group,en
// Animate the complete, letterboxed photo between the originating frame and the viewer.
// The preview stays in front while the full file decodes behind it.
const motion=matchMedia('(prefers-reduced-motion: no-preference)')
const ease='cubic-bezier(.22,.76,.18,1)'
const bars=[v.querySelector('.bar,.viewer-bar'),v.querySelector('.tools')]
let source,first,flight,closing=false,slide
function contain(rect,image,limit=Infinity){
 const scale=Math.min(rect.width/image.naturalWidth,rect.height/image.naturalHeight,limit)
 const w=image.naturalWidth*scale,h=image.naturalHeight*scale
 return {x:rect.left+(rect.width-w)/2,y:rect.top+(rect.height-h)/2,w,h}
}
function finishFlight(){
 if(!flight)return
 const current=flight
 flight=null
 for(const a of current.anims)a.cancel()
 current.img.remove()
 current.veil.remove()
 current.target.style.visibility=''
 v.classList.remove('flying')
 if(closing&&v.open)v.close()
 closing=false
}
function fly(target,back=false){
 if(!motion.matches||!v.animate||!target?.naturalWidth)return false
 const box=target.getBoundingClientRect()
 if(!box.width||box.bottom<=0||box.top>=innerHeight)return false
 const start=contain(box,target)
 const end=contain(stage.getBoundingClientRect(),target,selected===5?1:Infinity)
 const img=new Image(),veil=document.createElement('div')
 img.className='flying-photo';img.alt='';img.src=target.currentSrc||target.src
 img.style.width=end.w+'px';img.style.height=end.h+'px'
 veil.className='veil'
 target.style.visibility='hidden'
 v.classList.add('flying')
 v.append(veil,img)
 const timing={duration:back?420:620,easing:back?'cubic-bezier(.72,0,.78,.24)':ease,direction:back?'reverse':'normal',fill:'both'}
 const transform=r=>'translate3d('+r.x+'px,'+r.y+'px,0) scale('+(r.w/end.w)+')'
 const move=img.animate([{transform:transform(start)},{transform:transform(end)}],timing)
 const anims=[move,veil.animate([{opacity:0},{opacity:1}],timing)]
 bars.forEach((bar,i)=>anims.push(bar.animate([
   {opacity:0,transform:'translateY('+(i?32:-32)+'px)',offset:0},
   {opacity:0,offset:.38},{opacity:1,transform:'none'}
 ],timing)))
 flight={anims,target,img,veil}
 move.onfinish=()=>{if(flight?.img===img)finishFlight()}
 return true
}
function dismiss(){
 if(closing||!v.open)return
 finishFlight()
 slide?.cancel()
 const target=selected===first?source:document.querySelector('.work[data-i="'+selected+'"] img,.photo-card[data-photo="'+selected+'"] img')
 if((mode==='fit'||pic.style.visibility==='hidden')&&fly(target,true)){closing=true;return}
 if(!motion.matches||!v.animate){v.close();return}
 closing=true
 const a=v.animate([{opacity:1},{opacity:0}],{duration:240,easing:'ease-out'})
 a.onfinish=()=>{v.close();closing=false}
}
v.querySelector('.close').onclick=dismiss
v.oncancel=e=>{e.preventDefault();dismiss()}
v.onclose=()=>{
 if(v.open)return
 finishFlight();closing=false;seq++;pic.removeAttribute('src');points.clear()
}
window.addEventListener('resize',finishFlight)
$('retry').onclick=()=>openPhoto(selected,group)
async function openPhoto(i,ids,from,direction=0){
 if(closing)return
 finishFlight()
 slide?.cancel()
 const opening=!v.open
 if(opening){source=from;first=i}
 en=document.documentElement.lang==='en'
 const ticket=++seq
 const quick=$('quick')
 quick.src=preview(i);quick.hidden=false;$('retry').hidden=true
 quick.style.objectFit=i===5?'scale-down':'contain'
 $('percentage').textContent='…'
 selected=i;group=ids;points.clear();origin=null;lastTap=0;mode='fit'
 $('title').textContent=photos[i][+en]
 pic.alt=photos[i][+en];pic.style.visibility='hidden';pic.src=fullImgs[i]
 $('size').textContent='';$('prev').disabled=$('next').disabled=group.length===1
 $('prev').style.visibility=$('next').style.visibility=group.length===1?'hidden':'visible'
 if(opening){
   v.showModal()
   fly(source)
 }else if(direction&&motion.matches&&stage.animate){
   slide=stage.animate([{transform:'translateX('+direction*7+'%)',opacity:0},{transform:'none',opacity:1}],{duration:420,easing:ease})
 }
 try{await pic.decode()}catch{if(ticket===seq)$('retry').hidden=false;return}
 if(ticket!==seq||selected!==i||!v.open)return
 quick.hidden=true
 $('size').textContent=pic.naturalWidth+' × '+pic.naturalHeight+' px  ·  '+(en?'Web version':'网页版本')
 fit();pic.style.visibility='visible'
}
function step(n){if(group.length>1)openPhoto(group[(group.indexOf(selected)+n+group.length)%group.length],group,null,n)}
function zoom(f,a=0,b=0){
 if(closing||!pic.naturalWidth||pic.style.visibility==='hidden')return
 finishFlight()
 let nz=Math.min(4,Math.max(base,z*f))
 x=a-(a-x)*nz/z;y=b-(b-y)*nz/z;z=nz;mode=z===base?'fit':'zoom';draw()
}
$('fit').onclick=fit;$('pixel').onclick=()=>zoom(1/z)
$('plus').onclick=()=>zoom(1.4);$('minus').onclick=()=>zoom(1/1.4)
$('prev').onclick=()=>step(-1);$('next').onclick=()=>step(1)
v.onkeydown=e=>{if(e.key==='ArrowRight')step(1);if(e.key==='ArrowLeft')step(-1);if(e.key==='+')zoom(1.4);if(e.key==='-')zoom(1/1.4)}
function point(e){let r=stage.getBoundingClientRect();return [e.clientX-r.x-r.width/2,e.clientY-r.y-r.height/2]}
stage.onwheel=e=>{e.preventDefault();zoom(e.deltaY<0?1.2:1/1.2,...point(e))}
function track(){
 let [a,b]=points.values()
 return b?[(a[0]+b[0])/2,(a[1]+b[1])/2,Math.hypot(a[0]-b[0],a[1]-b[1])]:a
}
stage.onpointerdown=e=>{
 if(closing||e.button!==0||e.target.closest('button'))return
 finishFlight()
 stage.setPointerCapture(e.pointerId);points.set(e.pointerId,point(e));origin=points.size===1?point(e):null
}
stage.onpointermove=e=>{
 if(!points.has(e.pointerId))return
 const [a,b,d]=track();points.set(e.pointerId,point(e));const [c,h,t]=track()
 x+=c-a;y+=h-b;if(d)zoom(t/d,c,h);else draw()
}
stage.onpointerup=e=>{
 points.delete(e.pointerId)
 if(!origin)return
 let [a,b]=point(e),dx=a-origin[0],dy=b-origin[1];origin=null
 if(mode==='fit'&&Math.abs(dx)>60&&Math.abs(dx)>Math.abs(dy)*1.4&&group.length>1)step(dx>0?-1:1)
 else if(Math.hypot(dx,dy)<8){let now=Date.now();if(now-lastTap<350){mode==='fit'?zoom(2.5,a,b):fit();lastTap=0}else lastTap=now}
}
stage.onpointercancel=e=>{points.delete(e.pointerId);origin=null}
new ResizeObserver(()=>{if(!v.open||!pic.naturalWidth)return;if(mode==='fit')fit();else{base=Math.min(1,stage.clientWidth/pic.naturalWidth,stage.clientHeight/pic.naturalHeight);zoom(1)}}).observe(stage)

return openPhoto
}
const openPhoto=createViewer()
const cards=[...document.querySelectorAll('.photo-card')]
cards.forEach(el=>{
 el.tabIndex=0;el.setAttribute('role','button')
 el.onclick=()=>openPhoto(Number(el.dataset.photo),cards.map(c=>Number(c.dataset.photo)),el.querySelector('img'))
 el.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();el.click()}}
})
