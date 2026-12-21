import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';

import { createMaterials } from '../materials.js';
import { createBuildContext } from '../house/builders.js';
import { createPlayerController } from '../controls/playerController.js';
import { createHud } from '../ui/hud.js';

export function mountViewer(container, { modelDef, allModels, onBackToCatalog, onSwitchModel }) {
  container.innerHTML = '';

  const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.06;
  container.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x283044);
  scene.fog = new THREE.FogExp2(0x283044, 0.009);

  const pmrem = new THREE.PMREMGenerator(renderer);
  const envRT = pmrem.fromScene(new RoomEnvironment(), 0.04);
  scene.environment = envRT.texture;
  scene.environmentIntensity = 0.48;

  const camera = new THREE.PerspectiveCamera(58, window.innerWidth / window.innerHeight, 0.1, 140);

  const composer = new EffectComposer(renderer);
  composer.addPass(new RenderPass(scene, camera));
  const bloomPass = new UnrealBloomPass(
    new THREE.Vector2(window.innerWidth, window.innerHeight),
    0.24,
    0.42,
    0.88
  );
  composer.addPass(bloomPass);
  composer.addPass(new OutputPass());

  const hemiLight = new THREE.HemisphereLight(0xb2ccff, 0x3b2f24, 0.65);
  scene.add(hemiLight);

  const sunLight = new THREE.DirectionalLight(0xffcf99, 1.45);
  sunLight.position.set(14, 16, 14);
  sunLight.castShadow = true;
  sunLight.shadow.mapSize.set(2048, 2048);
  sunLight.shadow.camera.near = 2;
  sunLight.shadow.camera.far = 52;
  sunLight.shadow.camera.left = -18;
  sunLight.shadow.camera.right = 18;
  sunLight.shadow.camera.top = 18;
  sunLight.shadow.camera.bottom = -18;
  sunLight.shadow.bias = -0.0004;
  scene.add(sunLight);

  const mats = modelDef.createMaterials ? modelDef.createMaterials() : createMaterials();
  const buildCtx = createBuildContext(mats);

  const exteriorGroup = new THREE.Group();
  const groundFloorGroup = new THREE.Group();
  const firstFloorGroup = new THREE.Group();
  const roofGroup = new THREE.Group();

  scene.add(exteriorGroup);
  scene.add(groundFloorGroup);
  scene.add(firstFloorGroup);
  scene.add(roofGroup);

  modelDef.build(buildCtx, { exteriorGroup, groundFloorGroup, firstFloorGroup, roofGroup });

  function setInteriorLightsScale(scale) {
    for (const light of buildCtx.lights) {
      light.intensity = light.userData.baseIntensity * scale;
    }
    for (const mat of mats.ledMaterials) {
      mat.emissiveIntensity = mat.userData.baseIntensity * Math.max(0.55, scale);
    }
  }

  function applyLightingMode(mode) {
    if (mode === 'dusk') {
      scene.background.setHex(0x283044);
      scene.fog.color.setHex(0x283044);
      scene.fog.density = 0.009;
      scene.environmentIntensity = 0.48;
      hemiLight.color.setHex(0xb2ccff);
      hemiLight.groundColor.setHex(0x473526);
      hemiLight.intensity = 0.65;
      sunLight.color.setHex(0xffbe7b);
      sunLight.intensity = 1.4;
      sunLight.position.set(14, 11, 15);
      renderer.toneMappingExposure = 1.06;
      bloomPass.strength = 0.24;
      setInteriorLightsScale(1.0);
    } else if (mode === 'day') {
      scene.background.setHex(0xa6cce8);
      scene.fog.color.setHex(0xa6cce8);
      scene.fog.density = 0.005;
      scene.environmentIntensity = 0.72;
      hemiLight.color.setHex(0xeaf4ff);
      hemiLight.groundColor.setHex(0x6e6253);
      hemiLight.intensity = 1.0;
      sunLight.color.setHex(0xfff6e5);
      sunLight.intensity = 2.15;
      sunLight.position.set(13, 22, 11);
      renderer.toneMappingExposure = 0.98;
      bloomPass.strength = 0.12;
      setInteriorLightsScale(0.55);
    } else {
      scene.background.setHex(0x0a0d16);
      scene.fog.color.setHex(0x0a0d16);
      scene.fog.density = 0.013;
      scene.environmentIntensity = 0.25;
      hemiLight.color.setHex(0x405478);
      hemiLight.groundColor.setHex(0x1f1914);
      hemiLight.intensity = 0.3;
      sunLight.color.setHex(0x6985b5);
      sunLight.intensity = 0.38;
      sunLight.position.set(-10, 18, -12);
      renderer.toneMappingExposure = 1.14;
      bloomPass.strength = 0.32;
      setInteriorLightsScale(1.35);
    }
  }

  function applyCutaway(view) {
    if (view === 'full') {
      firstFloorGroup.visible = true;
      roofGroup.visible = true;
    } else if (view === 'ff') {
      firstFloorGroup.visible = true;
      roofGroup.visible = false;
    } else {
      firstFloorGroup.visible = false;
      roofGroup.visible = false;
    }
  }

  let hud;
  const controller = createPlayerController({
    camera,
    domElement: renderer.domElement,
    buildCtx,
    modelDef,
    onModeChange: (mode) => hud.setModeUI(mode),
    onHoverDoor: (door) => hud.setHoveredDoor(door),
    onSelectPaintable: (paintable) => hud.selectPaintable(paintable)
  });

  hud = createHud({
    modelDef,
    allModels,
    paintables: buildCtx.paintables,
    onBackToCatalog,
    onSwitchModel,
    onModeSelect: (mode) => controller.setMode(mode),
    onCutawaySelect: (view) => applyCutaway(view),
    onLightingSelect: (mode) => applyLightingMode(mode),
    onTeleport: (preset) => controller.teleport(preset),
    onTouchMove: (x, y) => controller.setTouchMove(x, y),
    onDoorPromptClick: () => controller.interactDoor(),
    onPaintModeToggle: (enabled) => controller.setPaintMode(enabled),
    onToggleAllDoors: (open) => {
      for (const d of buildCtx.doors) {
        if (d.isOpen !== open) d.toggle();
      }
    }
  });

  applyLightingMode(modelDef.isPaintStudio ? 'day' : 'dusk');
  if (modelDef.isPaintStudio) {
    hud.setLightingUI('day');
  }

  const onResize = () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
    composer.setSize(window.innerWidth, window.innerHeight);
  };
  window.addEventListener('resize', onResize);

  const clock = new THREE.Clock();
  let rafId = 0;
  let disposed = false;

  function animate() {
    if (disposed) return;
    rafId = requestAnimationFrame(animate);
    const dt = Math.min(clock.getDelta(), 0.05);
    controller.update(dt);
    hud.setRoomName(modelDef.detectRoom(controller.getPlayerPosition()));
    composer.render();
  }
  animate();

  return {
    dispose() {
      disposed = true;
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', onResize);
      controller.dispose();
      hud.dispose();
      composer.dispose();
      envRT.dispose();
      pmrem.dispose();
      renderer.dispose();
      container.innerHTML = '';
    }
  };
}
