function startTour(globe,ringImage){
  const canvas = document.getElementById("saturn3d");
  const zone = canvas.parentElement;
  function fallback(msg){
    const d = document.createElement("div");
    d.className = "saturn-fallback";
    d.textContent = msg;
    canvas.replaceWith(d);
  }
  if(!window.THREE){fallback("3D unavailable");return;}
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({canvas, antialias:true, alpha:true});
  } catch(e) { fallback("当前浏览器不支持 WebGL，无法显示立体天体。"); return; }
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 1.5));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.autoUpdate = false;  // 阴影隔帧更新，见 frame()
  renderer.shadowMap.type = THREE.PCFShadowMap;
  renderer.outputEncoding = THREE.sRGBEncoding;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.15;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 100);
  camera.position.set(0, 1.55, 7.4);
  camera.lookAt(0, 0, 0);

  /* 光照：暖色主光（投阴影）+ 环境光 + 青色轮廓光 */
  scene.add(new THREE.AmbientLight(0x8899bb, 0.32));
  const sun = new THREE.DirectionalLight(0xfff1d6, 1.75);
  sun.position.set(5, 3.2, 4);
  sun.castShadow = true;
  sun.shadow.mapSize.set(1024, 1024);
  sun.shadow.camera.left = -4; sun.shadow.camera.right = 4;
  sun.shadow.camera.top = 4; sun.shadow.camera.bottom = -4;
  sun.shadow.camera.near = 1; sun.shadow.camera.far = 20;
  sun.shadow.bias = -0.0004;
  scene.add(sun);
  const rim = new THREE.PointLight(0x38bdf8, 0.55, 30);
  rim.position.set(-6, -1.5, -4);
  scene.add(rim);

  const system = new THREE.Group();          // 拖动旋转层
  const tilt = new THREE.Group();            // 轴倾角层
  tilt.rotation.z = 0.24;                    // 约 14° 视觉倾斜（真实轴倾角 26.7°）
  tilt.rotation.x = 0.06;
  system.add(tilt);
  scene.add(system);

  const loader = new THREE.TextureLoader();
  const maxAniso = Math.min(renderer.capabilities.getMaxAnisotropy(), 4);

  /* 天体轮播数据：纹理全部本地化 */
  const bodies = [
    {id:"saturn", en:"SATURN", name:"土星", tex:"assets/2k_saturn.jpg", ring:true, scale:1, tilt:.24, distanceLabel:"SATURN / 距日", distance:"9.58 AU", rotation:"10.7 h", thirdLabel:"MOONS / 已知卫星", third:"274"},
    {id:"jupiter", en:"JUPITER", name:"木星", tex:"assets/2k_jupiter.jpg", scale:1.08, tilt:.05, distanceLabel:"JUPITER / 距日", distance:"5.20 AU", rotation:"9.9 h", thirdLabel:"MOONS / 已知卫星", third:"95"},
    {id:"mars", en:"MARS", name:"火星", tex:"assets/2k_mars.jpg", scale:.88, tilt:.44, distanceLabel:"MARS / 距日", distance:"1.52 AU", rotation:"24.6 h", thirdLabel:"MOONS / 已知卫星", third:"2"},
    {id:"venus", en:"VENUS", name:"金星", tex:"assets/2k_venus_atmosphere.jpg", scale:.94, tilt:.05, distanceLabel:"VENUS / 距日", distance:"0.72 AU", rotation:"243 天 · 逆行", thirdLabel:"TEMP / 表面温度", third:"462°C"},
    {id:"mercury", en:"MERCURY", name:"水星", tex:"assets/2k_mercury.jpg", scale:.8, tilt:.001, distanceLabel:"MERCURY / 距日", distance:"0.39 AU", rotation:"58.6 天", thirdLabel:"YEAR / 公转", third:"88 天"},
    {id:"earth", en:"EARTH", name:"地球", tex:"assets/2k_earth_daymap.jpg", scale:.96, tilt:.41, distanceLabel:"EARTH / 距日", distance:"1.00 AU", rotation:"23.9 h", thirdLabel:"MOONS / 已知卫星", third:"1"},
    {id:"moon", en:"MOON", name:"月球", tex:"assets/2k_moon.jpg", scale:.84, tilt:.12, distanceLabel:"MOON / 距地", distance:"38.4 万 km", rotation:"27.3 天", thirdLabel:"DIAMETER / 直径", third:"3,474 km"}
  ];


 const surfaces=new Map()
 function map(image){
  if(!image)return null
  if(!surfaces.has(image)){
   const tex=new THREE.Texture(image);tex.encoding=THREE.sRGBEncoding;tex.anisotropy=maxAniso;tex.needsUpdate=true;surfaces.set(image,tex)
  }
  return surfaces.get(image)
 }
 let ticket=0
 async function surface(i){
   const id=++ticket,path=bodies[i].tex
   let shown=false
   const apply=img=>{if(id!==ticket)return;planet.material.map=map(img);planet.material.needsUpdate=true;canvas.style.visibility='visible';shown=true;$('progress').hidden=true}
   if(!i)apply(globe)
   else{
     canvas.style.visibility='hidden'
     $('progressText').textContent=en?'Loading surface…':'加载天体表面…';$('progress').hidden=false
     loadMap(lowPath(path)).then(img=>{if(!shown)apply(img)}).catch(()=>{})
   }
   try{apply(await loadMap(path))}catch{if(id===ticket&&!shown)$('progressText').textContent=en?'Switch to retry':'切换天体后重试'}
 }
  const planet = new THREE.Mesh(
    new THREE.SphereGeometry(1.35, 64, 48),
    new THREE.MeshStandardMaterial({map: map(globe), color: 0xffffff, roughness: 0.92, metalness: 0.0})
  );
  planet.castShadow = true;
  planet.receiveShadow = true;               // 接收光环投下的阴影
  tilt.add(planet);

  /* 光环：径向 UV 映射 alpha 纹理 */
  const R_IN = 1.58, R_OUT = 3.0;
  const ringGeo = new THREE.RingGeometry(R_IN, R_OUT, 128, 1);
  {
    const pos = ringGeo.attributes.position, uv = ringGeo.attributes.uv;
    const v = new THREE.Vector3();
    for (let i = 0; i < pos.count; i++) {
      v.fromBufferAttribute(pos, i);
      uv.setXY(i, (v.length() - R_IN) / (R_OUT - R_IN), 0.5);
    }
  }

const ringTex=map(ringImage)
  const ring = new THREE.Mesh(ringGeo, new THREE.MeshStandardMaterial({
    map: ringTex, color: ringTex?0xffffff:0xcbb98f, transparent: true, opacity: 0.92, alphaTest: 0.02, emissive: 0x332a18,
    side: THREE.DoubleSide, roughness: 0.85, metalness: 0.0,
    depthWrite: false
  }));
  ring.rotation.x = -Math.PI / 2;            // 躺平到赤道面
  ring.receiveShadow = true;                 // 接收行星投下的阴影
  ring.castShadow = true;
  ring.customDepthMaterial = new THREE.MeshDepthMaterial({
    depthPacking: THREE.RGBADepthPacking, map: ringTex, alphaTest: 0.35
  });
  tilt.add(ring);

  /* 轮播切换：箭头 / 圆点 / 左右快速滑动，数据同步更新 */
  let bodyIndex = 0, switchAnim = 0;

 surface(0)
 async function warm(){
   if(conserve)return
   for(const i of [1,6,2,5,3,4]){
     if(!$('space').open||document.hidden)return
     await loadMap(lowPath(bodies[i].tex)).catch(()=>{})
   }
 }
 syncTour=()=>{
   resize();setRunning(!document.hidden);warm()
   const m=bodies[bodyIndex]
   $('bodyFacts').textContent=(bodyIndex===6?(en?'Earth distance 384,400 km':'平均距地 384,400 km'):(en?'Sun distance ':'平均距日 ')+m.distance)+(en?'   ·   Rotation ':'   ·   自转周期 ')+(en&&bodyIndex===3?'243 d':m.rotation)

   const b=bodies[bodyIndex];
   $("bodyName").textContent=(en?b.en:b.name)+"  ·  "+(bodyIndex+1)+" / "+bodies.length;
   canvas.setAttribute("aria-label",en?b.en+" 3D":b.name+"立体模型")
 }
 function showBody(next){
   bodyIndex=(next+bodies.length)%bodies.length;
   const body=bodies[bodyIndex];surface(bodyIndex);ring.visible=!!body.ring;
   tilt.rotation.z=body.tilt;rotX=0;rotY=-.35;velY=0;velX=0;switchAnim=reduced?0:1;fitCamera();syncTour()
 }
  document.getElementById("bodyPrev").addEventListener("click", () => showBody(bodyIndex - 1));
  document.getElementById("bodyNext").addEventListener("click", () => showBody(bodyIndex + 1));

  /* 尺寸自适应：按当前天体包围半径算相机距离，任何窗口比例都不裁切；
     resize 用 rAF 合并节流，尺寸没变不重设画布（重设会重分配显存，是卡顿主因） */
  const camDir = new THREE.Vector3(0, 1.55, 7.4).normalize();
  let lastW = 0, lastH = 0, resizeRaf = null;
  function fitCamera(){
    const body = bodies[bodyIndex];
    const tanV = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
    const rW = (body.ring ? 3.0 : 1.35 * body.scale) * 1.10;  // 横向包围半径 + 10% 边距（光环外径 3.0）
    const rH = (body.ring ? 2.05 : 1.35 * body.scale) * 1.10;  // 纵向 + 10% 边距（光环倾斜后投影更矮）
    // 包围球贴近相机时透视会放大近缘，须用 sin 而非 tan，否则光环边缘被画布裁切
    const sinV = Math.sin(Math.atan(tanV));
    const sinH = Math.sin(Math.atan(tanV * camera.aspect));
    const dist = Math.max(7.56 * 1.10, rW / sinH, rH / sinV);
    camera.position.copy(camDir).multiplyScalar(dist);
    camera.lookAt(0, 0, 0);
    camera.updateProjectionMatrix();
  }
  function resize(){
    resizeRaf = null;
    const w = canvas.clientWidth, h = canvas.clientHeight;
    if (!w || !h || (w === lastW && h === lastH)) return;
    lastW = w; lastH = h;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    fitCamera();
  }
  /* 拖动期间绝不 setSize（每帧重分配 WebGL 显存是越拖越卡的主因）：
     只在停稳 200ms 后执行一次；渲染暂停见下方 page-resize-start */
  let resizeTimer = null, resizePaused = false;
  function queueResize(){
    if (resizePaused) return;
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => { resizeTimer = null; resize(); }, 200);
  }
  resize();
  if (window.ResizeObserver) new ResizeObserver(queueResize).observe(zone);
  addEventListener("resize", queueResize, {passive:true});

  /* 拖动旋转（带惯性）+ 键盘方向键 */
  let dragging = false, px = 0, py = 0, startX = 0, startY = 0, startT = 0;
  let velY = 0, velX = 0, rotY = -0.35, rotX = 0;
  canvas.addEventListener("pointerdown", e => {
    dragging = true; px = startX = e.clientX; py = startY = e.clientY; startT = performance.now();
    velY = velX = 0;
    canvas.setPointerCapture(e.pointerId);
  });
  canvas.addEventListener("pointermove", e => {
    if (!dragging) return;
    const dx = e.clientX - px, dy = e.clientY - py;
    px = e.clientX; py = e.clientY;
    rotY += dx * 0.008;
    rotX = Math.max(-0.65, Math.min(0.65, rotX + dy * 0.005));
    velY = dx * 0.008; velX = dy * 0.005;
  });
  const endDrag = e => {
    if (dragging && e && typeof e.clientX === "number") {
      const dx = e.clientX - startX, dy = e.clientY - startY;
      if (Math.abs(dx) > 82 && Math.abs(dx) > Math.abs(dy) * 1.35 && performance.now() - startT < 520)
        showBody(bodyIndex + (dx < 0 ? 1 : -1));
    }
    dragging = false;
  };
  canvas.addEventListener("pointerup", endDrag);
  canvas.addEventListener("pointercancel", endDrag);
  canvas.addEventListener("keydown", e => {
    if (e.key === "ArrowLeft")  { showBody(bodyIndex - 1); e.preventDefault(); }
    if (e.key === "ArrowRight") { showBody(bodyIndex + 1); e.preventDefault(); }
    if (e.key === "ArrowUp")    { rotX = Math.max(-0.65, rotX - 0.1); e.preventDefault(); }
    if (e.key === "ArrowDown")  { rotX = Math.min( 0.65, rotX + 0.1); e.preventDefault(); }
  });

  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let last = performance.now(), visible = true, rafId = null;
  $('space').addEventListener('close',()=>setRunning(false))
 function setRunning(on){on=on&&$('space').open;
    if (on && rafId === null) { last = performance.now(); rafId = requestAnimationFrame(frame); }
    if (!on && rafId !== null) { cancelAnimationFrame(rafId); rafId = null; }
  }
  if (window.IntersectionObserver)
    new IntersectionObserver(en => { visible = en[0].isIntersecting; setRunning(visible && !document.hidden && !resizePaused); }).observe(canvas);
  document.addEventListener("visibilitychange", () => setRunning(visible && !document.hidden && !resizePaused));
  addEventListener("page-resize-start", () => {
    resizePaused = true;
    clearTimeout(resizeTimer); resizeTimer = null;
    if (resizeRaf) { cancelAnimationFrame(resizeRaf); resizeRaf = null; }
    setRunning(false);
  });
  addEventListener("page-resize-end", () => {
    resizePaused = false;
    lastW = 0; lastH = 0;   // 强制按最终尺寸只 setSize 一次
    resize();
    setRunning(visible && !document.hidden);
  });

  let frameCount = 0;
  function frame(now){
    if (resizePaused) { rafId = null; return; }
    if ((frameCount++ & 1) === 0) renderer.shadowMap.needsUpdate = true;
    rafId = requestAnimationFrame(frame);
    const dt = Math.min((now - last) / 1000, 0.05);
    last = now;
    if (!reduced) planet.rotation.y += dt * 0.14;      // 自转
    if (!dragging) {                                    // 惯性衰减
      rotY += velY; rotX = Math.max(-0.65, Math.min(0.65, rotX + velX));
      velY *= 0.94; velX *= 0.94;
    }
    system.rotation.y = rotY;
    system.rotation.x = rotX;
    system.position.y = reduced ? 0 : Math.sin(now * 0.0006) * 0.045;  // 缓慢浮动
    if (switchAnim > 0) switchAnim = Math.max(0, switchAnim - dt * 2.4);
    const targetScale = bodies[bodyIndex].scale * (1 - Math.sin(switchAnim * Math.PI) * 0.12);
    planet.scale.setScalar(targetScale);
    ring.scale.setScalar(bodies[bodyIndex].scale);
    renderer.render(scene, camera);
  }
  setRunning(true);

}
