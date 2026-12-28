import './style.css';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';

const cars = [
  { id:'f90', name:'BMW M5 F90', tag:'THE V8 ICON', years:'2017—2023', engine:'4.4L V8 BITURBO', power:'600 hp', torque:'750 Nm', zero:'3.4 s', vmax:'250 km/h', drive:'M xDrive', model:'/models/bmw-m5-f90.glb', accent:'#df2636' },
  { id:'g90', name:'BMW M5 G90', tag:'THE NEW ERA', years:'2024—', engine:'4.4L V8 + PHEV', power:'727 hp', torque:'1 000 Nm', zero:'3.5 s', vmax:'250 km/h', drive:'M xDrive', model:'/models/bmw-m5-g90.glb', accent:'#df2636' },
  { id:'g30', name:'BMW 540i G30', tag:'THE DAILY LEGEND', years:'2017—2023', engine:'3.0L INLINE-6', power:'340 hp', torque:'450 Nm', zero:'5.1 s', vmax:'250 km/h', drive:'xDrive / RWD', model:'/models/bmw-540i-g30.glb', accent:'#df2636' }
];

const app = document.querySelector('#app');
app.innerHTML = `
<header class="topbar"><a class="brand" href="#home"><span class="m-logo">M</span><span>M5 LEGACY<small>BMW PERFORMANCE GARAGE</small></span></a><nav><a href="#generations">ПОКОЛЕНИЯ</a><a href="#showroom">3D SHOWROOM</a></nav><div class="m-stripes"><i></i><i></i><i></i></div></header>
<main id="home">
<section class="hero"><div class="hero-copy"><div class="eyebrow">/// THE ART OF ENGINEERING</div><h1>BUILT<br>IN <em>MOTION.</em></h1><p>Три поколения. Одна легенда. Выбери BMW и наблюдай, как каждая деталь собирает автомобиль воедино.</p><a class="hero-cta" href="#generations">ВЫБРАТЬ АВТОМОБИЛЬ <b>↗</b></a><div class="hero-foot">M POWER <span>·</span> PRECISION <span>·</span> LEGACY</div></div><div class="hero-visual"><div class="hero-ring"></div><div class="hero-word">M5</div><img src="https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=1300&q=85" alt="BMW в тёмной студии"><div class="hero-caption">THE LEGEND NEVER STANDS STILL</div></div></section>
<section class="generation-section" id="generations"><div class="section-title"><div><div class="eyebrow">CHOOSE YOUR MACHINE</div><h2>THREE GENERATIONS<span>.</span></h2></div><p>Выбери модель. Запусти кинематографичную сборку и рассмотри автомобиль в настоящей 3D-сцене.</p></div><div class="car-grid" id="carGrid"></div></section>
<section class="showroom" id="showroom"><div class="showroom-heading"><div><div class="eyebrow">/// INTERACTIVE 3D EXPERIENCE</div><h2 id="activeName">BMW M5 F90</h2><p id="activeYears">2017—2023 · THE V8 ICON</p></div><div class="status"><i></i><span id="statusText">ОЖИДАНИЕ МОДЕЛИ</span></div></div>
<div class="workspace"><div class="stage-column"><div class="stage" id="stage"><div class="stage-grid"></div><div class="stage-empty" id="stageEmpty"><div class="loader-ring"></div><b>ВЫБЕРИ ПОКОЛЕНИЕ</b><span>3D-СЦЕНА ОЖИДАЕТ АВТОМОБИЛЬ</span></div><div class="stage-hud top-left">M5 LEGACY <small>EXPLODED VIEW SYSTEM</small></div><div class="stage-hud top-right" id="stageCounter">01 / 03</div><div class="stage-hud bottom-left" id="stageHint">DRAG TO ORBIT · SCROLL TO ZOOM</div><div class="stage-hud bottom-right" id="lightState">LIGHTS: OFF</div></div>
<div class="control-row"><button class="control primary" id="assembleBtn" disabled>↻ ПОВТОРИТЬ СБОРКУ</button><button class="control" id="explodeBtn" disabled>✳ РАЗОБРАТЬ</button><button class="control" id="wheelBtn" disabled>◉ КОЛЁСА</button><button class="control" id="orbitBtn" disabled>◎ АВТООБЛЁТ</button></div><div class="progress-wrap"><div class="progress-label"><span id="phaseLabel">ОЖИДАНИЕ</span><span id="progressPct">0%</span></div><div class="progress"><i id="progressBar"></i></div></div></div>
<aside class="specs"><div class="spec-header"><span>TECHNICAL DATA</span><b>/// M</b></div><h3 id="specName">BMW M5 F90</h3><div class="spec-list"><div><small>ДВИГАТЕЛЬ</small><strong id="specEngine">4.4L V8 BITURBO</strong></div><div><small>МОЩНОСТЬ</small><strong id="specPower">600 hp</strong></div><div><small>КРУТЯЩИЙ МОМЕНТ</small><strong id="specTorque">750 Nm</strong></div><div><small>0–100 KM/H</small><strong id="specZero">3.4 s</strong></div><div><small>МАКС. СКОРОСТЬ</small><strong id="specVmax">250 km/h</strong></div><div><small>ПРИВОД</small><strong id="specDrive">M xDrive</strong></div></div><div class="assembly-legend"><span><i class="dot blue"></i> ДЕТАЛИ КУЗОВА</span><span><i class="dot red"></i> СВЕТОТЕХНИКА</span><span><i class="dot white"></i> КОЛЁСА / ШАССИ</span></div><div class="spec-note">Показатели ориентировочные и зависят от года, рынка и комплектации. Фанатский проект, не связанный с BMW AG.</div></aside></div>
</section>
</main><footer><b>M5 LEGACY</b><span>UNOFFICIAL BMW FAN PROJECT · 2026</span><span>/// THE POWER OF THREE</span></footer>`;

const grid = document.querySelector('#carGrid');
for (const car of cars) {
  const card = document.createElement('button'); card.className = 'car-card'; card.dataset.id = car.id;
  card.innerHTML = `<span class="card-index">0${cars.indexOf(car)+1} / GENERATION</span><div class="card-art"><div class="car-silhouette"><span></span><i></i><b></b></div><div class="card-glow"></div></div><span class="card-tag">${car.tag}</span><strong>${car.name}</strong><small>${car.years}　·　${car.power}</small><span class="card-open">OPEN 3D EXPERIENCE ↗</span>`;
  card.addEventListener('click', () => openCar(car)); grid.append(card);
}

let renderer, scene, camera, controls, raf, modelRoot, mixer, wheelNodes=[], partNodes=[], headlightNodes=[], spinWheels=false, autoOrbit=true, activeCar=null, resizeObserver, animationToken=0;
const stage = document.querySelector('#stage');
const loader = new GLTFLoader();
const $ = id => document.getElementById(id);

function setStatus(text){ $('statusText').textContent = text; }
function setProgress(p,label){ $('progressBar').style.width = `${Math.max(0,Math.min(100,p))}%`; $('progressPct').textContent = `${Math.round(p)}%`; $('phaseLabel').textContent = label; }
function disposeScene(){ animationToken++; if(raf) cancelAnimationFrame(raf); if(resizeObserver) resizeObserver.disconnect(); if(controls) controls.dispose(); if(renderer){renderer.dispose();renderer.domElement.remove();} renderer=scene=camera=controls=modelRoot=mixer=null; wheelNodes=[];partNodes=[];headlightNodes=[];spinWheels=false; }
function setupScene(){
 const w=stage.clientWidth||900,h=stage.clientHeight||560;
 scene=new THREE.Scene(); scene.background=new THREE.Color(0x080a0e); scene.fog=new THREE.Fog(0x080a0e,20,48);
 camera=new THREE.PerspectiveCamera(36,w/h,.1,100); camera.position.set(7,4.1,8);
 renderer=new THREE.WebGLRenderer({antialias:true,alpha:false}); renderer.setSize(w,h); renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)); renderer.shadowMap.enabled=true; renderer.shadowMap.type=THREE.PCFSoftShadowMap; renderer.outputColorSpace=THREE.SRGBColorSpace; renderer.toneMapping=THREE.ACESFilmicToneMapping; renderer.toneMappingExposure=1.2; stage.appendChild(renderer.domElement);
 scene.add(new THREE.HemisphereLight(0xdce6ff,0x141824,2.0));
 const key=new THREE.DirectionalLight(0xffffff,3.2); key.position.set(5,9,7); key.castShadow=true; scene.add(key);
 const rim=new THREE.DirectionalLight(0x356baf,2.4); rim.position.set(-7,5,-5); scene.add(rim);
 const red=new THREE.PointLight(0x9e1825,22,15); red.position.set(0,2,-5); scene.add(red);
 const floor=new THREE.Mesh(new THREE.PlaneGeometry(100,100),new THREE.MeshStandardMaterial({color:0x090b10,roughness:.72,metalness:.25})); floor.rotation.x=-Math.PI/2; floor.position.y=-.025; floor.receiveShadow=true; scene.add(floor);
 const gridHelper=new THREE.GridHelper(50,100,0x272d38,0x171c25); gridHelper.position.y=-.018; scene.add(gridHelper);
 const ring=new THREE.Mesh(new THREE.RingGeometry(4.7,4.74,120),new THREE.MeshBasicMaterial({color:0x9d1e2a,transparent:true,opacity:.55,side:THREE.DoubleSide})); ring.rotation.x=-Math.PI/2; ring.position.y=.005; scene.add(ring);
 controls=new OrbitControls(camera,renderer.domElement); controls.enableDamping=true; controls.dampingFactor=.06; controls.minDistance=3; controls.maxDistance=19; controls.maxPolarAngle=Math.PI*.49; controls.target.set(0,1,0); controls.autoRotate=false;
 resizeObserver=new ResizeObserver(()=>{if(!renderer||!camera)return;const nw=stage.clientWidth,nh=stage.clientHeight;camera.aspect=nw/nh;camera.updateProjectionMatrix();renderer.setSize(nw,nh);}); resizeObserver.observe(stage);
}
function findParts(root){
 const meshes=[]; root.traverse(o=>{ if(o.isMesh){o.castShadow=true;o.receiveShadow=true;meshes.push(o);if(/wheel|tire|tyre|rim|колес|диск/i.test(o.name))wheelNodes.push(o);if(/head.?light|headlamp|lamp|light.?front|фара/i.test(o.name))headlightNodes.push(o);} });
 const box=new THREE.Box3().setFromObject(root), center=box.getCenter(new THREE.Vector3());
 // Animate the individually exported mesh pieces. Keep their exact home transforms.
 for(const mesh of meshes){
   mesh.updateWorldMatrix(true,false); const worldPos=mesh.getWorldPosition(new THREE.Vector3());
   let dir=worldPos.clone().sub(center); if(dir.length()<.12){dir.set((Math.random()-.5)*.5,1,(Math.random()-.5)*.5);} dir.normalize();
   const parent=mesh.parent; const worldQuat=new THREE.Quaternion(); parent.getWorldQuaternion(worldQuat);
   const localDir=dir.applyQuaternion(worldQuat.invert()).normalize();
   const distance=1.4 + Math.random()*1.5;
   mesh.userData.homePosition=mesh.position.clone(); mesh.userData.explodedPosition=mesh.position.clone().add(localDir.multiplyScalar(distance)); mesh.userData.homeQuaternion=mesh.quaternion.clone(); mesh.userData.explodedQuaternion=mesh.quaternion.clone();
   partNodes.push(mesh);
 }
 return {box,center,meshCount:meshes.length};
}
function setHeadlights(on){
 for(const node of headlightNodes){node.traverse?.(()=>{}); const mats=Array.isArray(node.material)?node.material:[node.material]; for(const m of mats){if(!m)continue;if('emissive' in m){m.emissive.set(on?0xd9edff:0x000000);m.emissiveIntensity=on?3.2:0;} if('emissiveIntensity' in m && !('emissive' in m))m.emissiveIntensity=on?2:0; m.needsUpdate=true;}}
 $('lightState').textContent=on?'LIGHTS: ON':'LIGHTS: OFF';
}
function tweenParts(exploded,duration=1800,then=()=>{}){
 const token=++animationToken; const start=performance.now(); const from=partNodes.map(n=>n.position.clone()); const to=partNodes.map(n=>exploded?n.userData.explodedPosition.clone():n.userData.homePosition.clone());
 const ease=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;
 function frame(now){if(token!==animationToken)return;const t=Math.min(1,(now-start)/duration),e=ease(t);partNodes.forEach((n,i)=>n.position.lerpVectors(from[i],to[i],e));setProgress(t*100,exploded?'РАЗБОРКА ДЕТАЛЕЙ':'СБОРКА АВТОМОБИЛЯ');if(t<1)requestAnimationFrame(frame);else then();}
 requestAnimationFrame(frame);
}
function runAssembly(){
 if(!modelRoot||!partNodes.length)return; setHeadlights(false); setStatus('ИДЁТ СБОРКА'); $('stageEmpty').style.display='none'; tweenParts(false,3600,()=>{setHeadlights(true);setStatus('АВТОМОБИЛЬ СОБРАН');setProgress(100,'ГОТОВО · ФАРЫ ВКЛЮЧЕНЫ');});
}
function runExplosion(){if(!modelRoot||!partNodes.length)return;setHeadlights(false);setStatus('ДЕТАЛИ РАЗОБРАНЫ');tweenParts(true,1900,()=>setProgress(100,'ВЗРЫВ-СХЕМА · ДЕТАЛИ РАЗДЕЛЕНЫ'));}
function openCar(car){
 activeCar=car; document.querySelectorAll('.car-card').forEach(c=>c.classList.toggle('selected',c.dataset.id===car.id));
 $('activeName').textContent=car.name; $('activeYears').textContent=`${car.years} · ${car.tag}`; $('specName').textContent=car.name; $('specEngine').textContent=car.engine; $('specPower').textContent=car.power; $('specTorque').textContent=car.torque; $('specZero').textContent=car.zero; $('specVmax').textContent=car.vmax; $('specDrive').textContent=car.drive; $('stageCounter').textContent=`0${cars.indexOf(car)+1} / 03`;
 $('stageEmpty').style.display='flex'; $('stageEmpty').innerHTML='<div class="loader-ring"></div><b>ЗАГРУЗКА 3D-МОДЕЛИ</b><span>ПОДГОТАВЛИВАЕМ ДЕТАЛИ К СБОРКЕ</span>';
 ['assembleBtn','explodeBtn','wheelBtn','orbitBtn'].forEach(id=>$(id).disabled=true);setStatus('ЗАГРУЗКА МОДЕЛИ');setProgress(0,'ЗАГРУЗКА');disposeScene();setupScene();
 const thisToken=animationToken;
 loader.load(car.model,gltf=>{
   if(activeCar!==car)return; modelRoot=gltf.scene; scene.add(modelRoot); const info=findParts(modelRoot);
   const size=info.box.getSize(new THREE.Vector3()); const maxDim=Math.max(size.x,size.y,size.z); if(maxDim>10)modelRoot.scale.setScalar(8/maxDim);
   const scaledBox=new THREE.Box3().setFromObject(modelRoot); const center=scaledBox.getCenter(new THREE.Vector3()); modelRoot.position.x-=center.x;modelRoot.position.z-=center.z;modelRoot.position.y-=scaledBox.min.y;
   // Recalculate exploded offsets after centering/scaling to avoid a first-frame jump.
   modelRoot.updateWorldMatrix(true,true); const newBox=new THREE.Box3().setFromObject(modelRoot); const newCenter=newBox.getCenter(new THREE.Vector3());
   for(const n of partNodes){n.updateWorldMatrix(true,false);const wp=n.getWorldPosition(new THREE.Vector3());let d=wp.sub(newCenter);if(d.length()<.1)d.set(.2,1,.3);d.normalize();const q=new THREE.Quaternion();n.parent.getWorldQuaternion(q);d.applyQuaternion(q.invert()).normalize();n.userData.homePosition=n.position.clone();n.userData.explodedPosition=n.position.clone().add(d.multiplyScalar(1.5+Math.random()*1.2));}
   controls.target.set(0,newBox.getSize(new THREE.Vector3()).y*.48,0);camera.position.set(6.5,Math.max(2.6,size.y*.75),8);controls.update();
   if(partNodes.length<2){$('stageEmpty').style.display='flex';$('stageEmpty').innerHTML='<b>МОДЕЛЬ НЕ РАЗДЕЛЕНА НА ДЕТАЛИ</b><span>НУЖЕН GLB С ОТДЕЛЬНЫМИ MESH ДЛЯ КАПОТА, ДВЕРЕЙ, КОЛЁС И КУЗОВА</span>';setStatus('НУЖНА РАЗДЕЛЬНАЯ GLB-МОДЕЛЬ');setProgress(0,'НЕТ ОТДЕЛЬНЫХ ДЕТАЛЕЙ');return;}
   $('stageEmpty').style.display='none';['assembleBtn','explodeBtn','wheelBtn','orbitBtn'].forEach(id=>$(id).disabled=false);
   // Start with separated components, then assemble, then switch on the headlights.
   partNodes.forEach(n=>n.position.copy(n.userData.explodedPosition));setHeadlights(false);setStatus('EXPLODED VIEW');
   setTimeout(()=>{if(activeCar===car)runAssembly();},650);
   if(headlightNodes.length===0){$('lightState').textContent='LIGHTS: NO NAMED HEADLIGHT MESH';}
   if(wheelNodes.length===0){$('wheelBtn').textContent='◉ КОЛЁСА НЕ НАЙДЕНЫ';$('wheelBtn').disabled=true;}else{$('wheelBtn').textContent='◉ КОЛЁСА';}
   $('stageHint').textContent=`${partNodes.length} MESH PARTS · DRAG TO ORBIT · SCROLL TO ZOOM`;
 },undefined,error=>{
   if(activeCar!==car)return; $('stageEmpty').style.display='flex'; $('stageEmpty').innerHTML=`<b>3D-ФАЙЛ НЕ НАЙДЕН</b><span>Добавь файл <strong>${car.model}</strong> в папку public/models/</span><span>Инструкция есть в README.txt</span>`;setStatus('ОЖИДАЕТСЯ GLB-ФАЙЛ');setProgress(0,'НЕТ ФАЙЛА МОДЕЛИ');console.error(error);
 });
 $('showroom').scrollIntoView({behavior:'smooth',block:'start'});
}
$('assembleBtn').addEventListener('click',runAssembly);$('explodeBtn').addEventListener('click',runExplosion);
$('wheelBtn').addEventListener('click',()=>{spinWheels=!spinWheels;$('wheelBtn').classList.toggle('active',spinWheels);});
$('orbitBtn').addEventListener('click',()=>{autoOrbit=!autoOrbit;controls.autoRotate=autoOrbit;$('orbitBtn').classList.toggle('active',autoOrbit);});
function animate(){raf=requestAnimationFrame(animate);if(!renderer)return;const dt=Math.min(.05,clockDelta());if(controls){controls.autoRotate=autoOrbit;controls.update();}if(spinWheels)wheelNodes.forEach(n=>n.rotateX(dt*8));renderer.render(scene,camera);}
let lastFrame=performance.now();function clockDelta(){const now=performance.now(),dt=(now-lastFrame)/1000;lastFrame=now;return dt;}
// Start the render loop only after scene creation.
const originalSetup=setupScene; setupScene=function(){originalSetup();lastFrame=performance.now();animate();};
