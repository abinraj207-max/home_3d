import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';

import {
  ROOMS_36X42,
  STAIRCASE_SPEC,
  RoomSpec,
  InteriorViewCam,
  WALL_TOGGLE_GROUPS,
  QC_AUDIT_ITEMS,
  FF_Y,
  GF_Y,
  ROOF_Y,
  ft,
  px,
  pz,
  formatFtIn
} from './spec';
import { buildHouse36x42, House36x42BuildResult, InteractiveDoor } from './buildHouse36x42';
import { FloorPlan2D } from './FloorPlan2D';
import { BlueprintModal } from './BlueprintModal';

type ViewMode =
  | 'full'
  | 'all_floors_top'
  | 'foundation'
  | 'foundation_top'
  | 'top'
  | 'front_roof'
  | 'rear_roof'
  | 'side_roof'
  | 'tank_closeup'
  | 'pergola'
  | 'gf'
  | 'ff'
  | 'front'
  | 'rear'
  | 'left'
  | 'right'
  | 'roof'
  | 'cutaway'
  | 'exploded';

interface ArchStudioViewerProps {
  onBackToCatalog?: () => void;
}

export const ArchStudioViewer: React.FC<ArchStudioViewerProps> = ({ onBackToCatalog }) => {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const houseRef = useRef<House36x42BuildResult | null>(null);
  const pausedRef = useRef(false);

  const [navMode, setNavMode] = useState<'orbit' | 'fps'>('orbit');
  const [autoRotate, setAutoRotate] = useState(false);
  const [viewMode, setViewMode] = useState<ViewMode>('full');
  const [lighting, setLighting] = useState<'dusk' | 'day' | 'night'>('dusk');
  const [showRoof, setShowRoof] = useState(true);
  const [showMarkers, setShowMarkers] = useState(true);
  const [wallVisibility, setWallVisibility] = useState<Record<string, boolean>>(() =>
    Object.fromEntries(WALL_TOGGLE_GROUPS.map((w) => [w.id, true]))
  );
  const [selectedRoom, setSelectedRoom] = useState<RoomSpec | null>(ROOMS_36X42[4]); // Default Hall/Living
  const [activeFloor2D, setActiveFloor2D] = useState<0 | 1>(0);
  const [hoveredDoor, setHoveredDoor] = useState<InteractiveDoor | null>(null);
  const [currentRoomLabel, setCurrentRoomLabel] = useState('Exterior Front (GREEN)');
  const [showSidebar, setShowSidebar] = useState(() => (typeof window !== 'undefined' ? window.innerWidth > 860 : true));
  const [mobileControlsOpen, setMobileControlsOpen] = useState(false);
  const [joyKnob, setJoyKnob] = useState({ x: 0, y: 0 });
  const [showQCModal, setShowQCModal] = useState(false);
  const [showBlueprint, setShowBlueprint] = useState(false);
  const [cameraElevationFt, setCameraElevationFt] = useState("6'-6\"");

  const apiRef = useRef<{
    setNavMode: (m: 'orbit' | 'fps') => void;
    setAutoRotate: (v: boolean) => void;
    applyViewMode: (v: ViewMode) => void;
    applyLighting: (l: 'dusk' | 'day' | 'night') => void;
    focusRoom: (r: RoomSpec) => void;
    focusInteriorView: (r: RoomSpec, iv: InteriorViewCam) => void;
    walkStairs: () => void;
    setTouchMove: (x: number, y: number) => void;
    toggleDoor: () => void;
    refreshShadows: () => void;
  } | null>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFShadowMap;
    renderer.shadowMap.autoUpdate = false;
    renderer.shadowMap.needsUpdate = true;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x273044);
    scene.fog = new THREE.FogExp2(0x273044, 0.008);

    const pmrem = new THREE.PMREMGenerator(renderer);
    const envRT = pmrem.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = envRT.texture;
    scene.environmentIntensity = 0.56;

    const camera = new THREE.PerspectiveCamera(56, window.innerWidth / window.innerHeight, 0.1, 140);
    camera.position.set(10.5, 6.8, 16.5);

    const orbit = new OrbitControls(camera, renderer.domElement);
    orbit.enableDamping = true;
    orbit.dampingFactor = 0.08;
    orbit.maxPolarAngle = Math.PI * 0.495;
    orbit.minDistance = 0.45;
    orbit.maxDistance = 64;
    orbit.target.set(0, 2.3, 0.5);
    orbit.update();

    const composer = new EffectComposer(renderer);
    composer.addPass(new RenderPass(scene, camera));
    const bloomPass = new UnrealBloomPass(
      new THREE.Vector2(Math.max(256, Math.floor(window.innerWidth / 2)), Math.max(256, Math.floor(window.innerHeight / 2))),
      0.2,
      0.38,
      0.9
    );
    composer.addPass(bloomPass);
    composer.addPass(new OutputPass());

    const hemi = new THREE.HemisphereLight(0xb2ccff, 0x3b2f24, 0.78);
    scene.add(hemi);
    const sun = new THREE.DirectionalLight(0xffcf99, 1.45);
    sun.position.set(14, 17, 15);
    sun.castShadow = true;
    const shadowSize = (navigator.hardwareConcurrency || 4) <= 4 || window.innerWidth < 800 ? 1024 : 1536;
    sun.shadow.mapSize.set(shadowSize, shadowSize);
    sun.shadow.camera.near = 2;
    sun.shadow.camera.far = 52;
    sun.shadow.camera.left = -18;
    sun.shadow.camera.right = 18;
    sun.shadow.camera.top = 18;
    sun.shadow.camera.bottom = -18;
    sun.shadow.bias = -0.0004;
    scene.add(sun);

    const house = buildHouse36x42();
    houseRef.current = house;
    scene.add(house.rootGroup);

    // Pre-compile scene shaders smoothly on initial frame & mark shadows dirty on geometry changes
    let shadowRefreshFrames = 2;
    const refreshShadows = () => {
      shadowRefreshFrames = 2;
    };

    // FPS State
    let curNavMode: 'orbit' | 'fps' = 'orbit';
    let explodedTarget = 0;
    let explodedProgress = 0;
    let spreadTarget = 0;
    let spreadProgress = 0;
    const eyeHeight = 1.65;
    const playerRadius = 0.26;
    const fpsFeetPos = new THREE.Vector3(px(36), GF_Y, pz(41));
    let yaw = 0;
    let pitch = 0;
    let velY = 0;
    let grounded = true;
    const keys = new Set<string>();
    const touchMove = { x: 0, y: 0 };
    const raycaster = new THREE.Raycaster();
    const doorMeshes = house.doors.flatMap((d) => d.meshes);
    const roomHighlightMeshes = Object.values(house.roomMeshes);
    let localHoveredDoor: InteractiveDoor | null = null;
    let dragLook = false;
    let downPos = { x: 0, y: 0 };

    function getFloorY(x: number, z: number, curY: number): number {
      for (const ramp of house.stairRamps) {
        if (x >= ramp.minX && x <= ramp.maxX && z >= ramp.minZ && z <= ramp.maxZ) {
          if (ramp.axis === 'flat') return ramp.yStart;
          const coord = ramp.axis === 'x' ? x : z;
          const t = THREE.MathUtils.clamp((coord - ramp.start) / (ramp.end - ramp.start), 0, 1);
          return ramp.yStart + (ramp.yEnd - ramp.yStart) * t;
        }
      }
      const inStairHole = x >= px(16.5) && x <= px(30.8) && z >= pz(0.2) && z <= pz(5.6);
      const onFF = x >= px(0) && x <= px(42) && z >= pz(0) && z <= pz(36) && !inStairHole;
      if (curY >= FF_Y - 0.9 && onFF) return FF_Y;
      if (x >= px(0) && x <= px(42) && z >= pz(0) && z <= pz(36)) return GF_Y;
      return -0.02;
    }

    function collides(nx: number, ny: number, nz: number): boolean {
      const pMinY = ny + 0.38;
      const pMaxY = ny + 1.72;
      for (const c of house.colliders) {
        if (!c.enabled) continue;
        if (pMaxY <= c.minY || pMinY >= c.maxY) continue;
        if (nx + playerRadius > c.minX && nx - playerRadius < c.maxX && nz + playerRadius > c.minZ && nz - playerRadius < c.maxZ) {
          return true;
        }
      }
      return nx < -15 || nx > 15 || nz < -15 || nz > 18;
    }

    function applyFpsCam() {
      camera.position.set(fpsFeetPos.x, fpsFeetPos.y + eyeHeight, fpsFeetPos.z);
      camera.rotation.order = 'YXZ';
      camera.rotation.y = yaw;
      camera.rotation.x = pitch;
      camera.rotation.z = 0;
    }

    function updateDoorRay(ndc = { x: 0, y: 0 }) {
      raycaster.setFromCamera(new THREE.Vector2(ndc.x, ndc.y), camera);
      const hits = raycaster.intersectObjects(doorMeshes, false);
      const maxDist = curNavMode === 'fps' ? 4.2 : 34;
      if (hits.length > 0 && hits[0].distance <= maxDist) {
        const d = hits[0].object.userData.door as InteractiveDoor;
        if (d !== localHoveredDoor) {
          localHoveredDoor = d;
          setHoveredDoor(d);
        }
      } else if (localHoveredDoor) {
        localHoveredDoor = null;
        setHoveredDoor(null);
      }
    }

    function toggleDoor() {
      if (localHoveredDoor) {
        localHoveredDoor.toggle();
        setHoveredDoor({ ...localHoveredDoor });
        refreshShadows();
      }
    }

    function detectRoomLabel(pos: THREE.Vector3) {
      const fl = pos.y >= FF_Y - 0.5 ? 1 : 0;
      for (const r of ROOMS_36X42) {
        if (r.floor === fl && pos.x >= px(r.x1Ft) && pos.x <= px(r.x2Ft) && pos.z >= pz(r.z1Ft) && pos.z <= pz(r.z2Ft)) {
          return `${r.name} (${r.dimLabel})`;
        }
      }
      if (fl === 1 && pos.x >= px(0) && pos.x <= px(42) && pos.z >= pz(0) && pos.z <= pz(36)) {
        if (pos.x <= px(16) || pos.z <= pz(5.8)) {
          return `Upper Stair Hall & Landing (16'-0" × 19'-0" Connected)`;
        }
        return `Open Terrace & Balcony (26'-0" × 30'-2")`;
      }
      return pos.z > pz(36) ? 'Exterior Front (GREEN)' : 'Compound Setback';
    }

    function applyLighting(mode: 'dusk' | 'day' | 'night') {
      setLighting(mode);
      const scale = mode === 'day' ? 0.5 : mode === 'night' ? 1.35 : 1.0;
      house.lights.forEach((l) => (l.intensity = l.userData.baseIntensity * scale));
      house.ledMaterials.forEach((m) => (m.emissiveIntensity = m.userData.baseIntensity * Math.max(0.55, scale)));
      if (mode === 'day') {
        scene.background = new THREE.Color(0xa9cde8);
        scene.fog = new THREE.FogExp2(0xa9cde8, 0.005);
        scene.environmentIntensity = 0.72;
        hemi.intensity = 1.0;
        sun.color.setHex(0xfff6e5);
        sun.intensity = 2.15;
        sun.position.set(13, 22, 11);
        bloomPass.strength = 0.12;
      } else if (mode === 'night') {
        scene.background = new THREE.Color(0x0a0d16);
        scene.fog = new THREE.FogExp2(0x0a0d16, 0.012);
        scene.environmentIntensity = 0.25;
        hemi.intensity = 0.3;
        sun.color.setHex(0x6985b5);
        sun.intensity = 0.38;
        bloomPass.strength = 0.3;
      } else {
        scene.background = new THREE.Color(0x273044);
        scene.fog = new THREE.FogExp2(0x273044, 0.008);
        scene.environmentIntensity = 0.48;
        hemi.intensity = 0.65;
        sun.color.setHex(0xffbe7b);
        sun.intensity = 1.45;
        sun.position.set(14, 15, 14);
        bloomPass.strength = 0.22;
      }
      refreshShadows();
    }

    function applyViewMode(v: ViewMode) {
      refreshShadows();
      setViewMode(v);
      explodedTarget = v === 'exploded' ? 1 : 0;
      spreadTarget = v === 'all_floors_top' ? 1 : 0;

      const isSpread = v === 'all_floors_top';
      const isFoundation = v === 'foundation' || v === 'foundation_top';
      const isExploded = v === 'exploded';

      house.foundationGroup.visible = true;
      house.exteriorGroup.visible = !isSpread;
      house.pitCoverMesh.visible = !(isSpread || isFoundation || isExploded);
      house.exteriorPipesGroup.visible = !(isSpread || isFoundation || isExploded);
      house.spreadLabelsGroup.visible = isSpread;

      if (v === 'all_floors_top') {
        house.groundFloorGroup.visible = true;
        house.firstFloorGroup.visible = true;
        house.roofGroup.visible = true;
        setShowRoof(true);
        camera.position.set(0, 35.5, 8.0);
        orbit.target.set(0, 0.8, 0.4);
      } else if (v === 'foundation') {
        house.groundFloorGroup.visible = false;
        house.firstFloorGroup.visible = false;
        house.roofGroup.visible = false;
        setShowRoof(false);
        camera.position.set(11.5, 9.5, 14.5);
        orbit.target.set(0, -0.7, 0);
      } else if (v === 'foundation_top') {
        house.groundFloorGroup.visible = false;
        house.firstFloorGroup.visible = false;
        house.roofGroup.visible = false;
        setShowRoof(false);
        camera.position.set(0, 21.5, 1.8);
        orbit.target.set(0, -0.8, 0);
      } else if (v === 'gf') {
        house.groundFloorGroup.visible = true;
        house.firstFloorGroup.visible = false;
        house.roofGroup.visible = false;
        setShowRoof(false);
        setActiveFloor2D(0);
        camera.position.set(0, 15.5, 11.5);
        orbit.target.set(0, 0.8, 0.5);
      } else if (v === 'ff') {
        house.groundFloorGroup.visible = true;
        house.firstFloorGroup.visible = true;
        house.roofGroup.visible = false;
        setShowRoof(false);
        setActiveFloor2D(1);
        camera.position.set(0, 16.5, 11.5);
        orbit.target.set(0, FF_Y + 0.8, 0.5);
      } else if (v === 'cutaway') {
        house.groundFloorGroup.visible = true;
        house.firstFloorGroup.visible = true;
        house.roofGroup.visible = false;
        setShowRoof(false);
        camera.position.set(10.5, 12.0, 13.5);
        orbit.target.set(0, 2.0, 0);
      } else if (v === 'front') {
        house.groundFloorGroup.visible = true;
        house.firstFloorGroup.visible = true;
        house.roofGroup.visible = true;
        setShowRoof(true);
        camera.position.set(0, 4.2, 18.8);
        orbit.target.set(0, 3.1, 1.0);
      } else if (v === 'rear') {
        house.groundFloorGroup.visible = true;
        house.firstFloorGroup.visible = true;
        house.roofGroup.visible = true;
        setShowRoof(true);
        camera.position.set(0, 3.8, -17.5);
        orbit.target.set(0, 2.8, 0);
      } else if (v === 'left') {
        house.groundFloorGroup.visible = true;
        house.firstFloorGroup.visible = true;
        house.roofGroup.visible = true;
        setShowRoof(true);
        camera.position.set(-17.5, 3.8, 0);
        orbit.target.set(0, 2.8, 0);
      } else if (v === 'right') {
        house.groundFloorGroup.visible = true;
        house.firstFloorGroup.visible = true;
        house.roofGroup.visible = true;
        setShowRoof(true);
        camera.position.set(17.5, 3.8, 0);
        orbit.target.set(0, 2.8, 0);
      } else if (v === 'roof') {
        house.groundFloorGroup.visible = true;
        house.firstFloorGroup.visible = true;
        house.roofGroup.visible = true;
        setShowRoof(true);
        setActiveFloor2D(1);
        camera.position.set(8.5, 14.0, 13.5);
        orbit.target.set(0, FF_Y + 1.0, 1.5);
      } else if (v === 'top') {
        house.groundFloorGroup.visible = true;
        house.firstFloorGroup.visible = true;
        house.roofGroup.visible = true;
        setShowRoof(true);
        setActiveFloor2D(1);
        camera.position.set(0, 27.5, 2.5);
        orbit.target.set(0, ROOF_Y, 0);
      } else if (v === 'front_roof') {
        house.groundFloorGroup.visible = true;
        house.firstFloorGroup.visible = true;
        house.roofGroup.visible = true;
        setShowRoof(true);
        setActiveFloor2D(1);
        camera.position.set(0, ROOF_Y + ft(8.0), 17.5);
        orbit.target.set(0, ROOF_Y + ft(1.0), pz(28.0));
      } else if (v === 'rear_roof') {
        house.groundFloorGroup.visible = true;
        house.firstFloorGroup.visible = true;
        house.roofGroup.visible = true;
        setShowRoof(true);
        setActiveFloor2D(1);
        camera.position.set(px(-8.0), ROOF_Y + ft(12.5), pz(-18.0));
        orbit.target.set(px(6.0), ROOF_Y + ft(3.5), pz(5.0));
      } else if (v === 'side_roof') {
        house.groundFloorGroup.visible = true;
        house.firstFloorGroup.visible = true;
        house.roofGroup.visible = true;
        setShowRoof(true);
        setActiveFloor2D(1);
        camera.position.set(px(-22.0), ROOF_Y + ft(10.0), pz(18.0));
        orbit.target.set(px(8.0), ROOF_Y + ft(2.5), pz(14.0));
      } else if (v === 'tank_closeup') {
        house.groundFloorGroup.visible = true;
        house.firstFloorGroup.visible = true;
        house.roofGroup.visible = true;
        setShowRoof(true);
        setActiveFloor2D(1);
        camera.position.set(px(14.0), ROOF_Y + ft(8.5), pz(14.0));
        orbit.target.set(px(4.2), ROOF_Y + ft(4.5), pz(4.2));
      } else if (v === 'pergola') {
        house.groundFloorGroup.visible = true;
        house.firstFloorGroup.visible = true;
        house.roofGroup.visible = true;
        setShowRoof(true);
        setActiveFloor2D(1);
        camera.position.set(px(33.5), FF_Y + ft(9.2), pz(48.5));
        orbit.target.set(px(22.5), FF_Y + ft(6.8), pz(33.0));
      } else if (v === 'exploded') {
        house.groundFloorGroup.visible = true;
        house.firstFloorGroup.visible = true;
        house.roofGroup.visible = true;
        setShowRoof(true);
        camera.position.set(14.5, 13.0, 20.5);
        orbit.target.set(0, 4.8, 0);
      } else {
        house.groundFloorGroup.visible = true;
        house.firstFloorGroup.visible = true;
        house.roofGroup.visible = true;
        setShowRoof(true);
        camera.position.set(10.5, 6.8, 16.5);
        orbit.target.set(0, 2.3, 0.5);
      }
      if (curNavMode === 'fps') {
        setNavModeInternal('orbit');
      }
      orbit.update();
    }

    function setNavModeInternal(m: 'orbit' | 'fps') {
      curNavMode = m;
      setNavMode(m);
      if (m === 'fps') {
        orbit.enabled = false;
        applyFpsCam();
        renderer.domElement.requestPointerLock?.();
      } else {
        if (document.pointerLockElement === renderer.domElement) document.exitPointerLock?.();
        orbit.enabled = true;
        const fwd = new THREE.Vector3(0, 0, -1).applyEuler(new THREE.Euler(pitch, yaw, 0, 'YXZ'));
        orbit.target.copy(camera.position).addScaledVector(fwd, 3.0);
        orbit.update();
      }
    }

    function focusRoom(r: RoomSpec) {
      refreshShadows();
      explodedTarget = 0;
      spreadTarget = 0;
      house.exteriorGroup.visible = true;
      house.pitCoverMesh.visible = true;
      house.exteriorPipesGroup.visible = true;
      house.spreadLabelsGroup.visible = false;
      house.groundFloorGroup.visible = true;
      setSelectedRoom(r);
      setActiveFloor2D(r.floor);
      Object.entries(house.roomMeshes).forEach(([id, mesh]) => {
        (mesh.material as THREE.MeshBasicMaterial).opacity = id === r.id ? 0.34 : 0.0;
      });
      if (r.floor === 0) {
        house.firstFloorGroup.visible = false;
        house.roofGroup.visible = false;
        setShowRoof(false);
      } else if (r.floor === 1) {
        house.firstFloorGroup.visible = true;
        house.roofGroup.visible = false;
        setShowRoof(false);
      }
      if (curNavMode === 'orbit') {
        camera.position.set(...r.camOrbit);
        orbit.target.set(...r.camTarget);
        orbit.update();
      } else {
        fpsFeetPos.set(...r.fpsPos);
        yaw = r.fpsYaw;
        pitch = 0;
        applyFpsCam();
      }
    }

    function focusInteriorView(r: RoomSpec, iv: InteriorViewCam) {
      refreshShadows();
      explodedTarget = 0;
      spreadTarget = 0;
      house.exteriorGroup.visible = true;
      house.pitCoverMesh.visible = true;
      house.exteriorPipesGroup.visible = true;
      house.spreadLabelsGroup.visible = false;
      house.groundFloorGroup.visible = true;
      setSelectedRoom(r);
      setActiveFloor2D(r.floor);
      Object.entries(house.roomMeshes).forEach(([id, mesh]) => {
        (mesh.material as THREE.MeshBasicMaterial).opacity = id === r.id ? 0.0 : 0.0;
      });
      // Keep upper floor slabs & ceilings visible so recessed 3000K coves, chandeliers & pendants render enclosed!
      house.firstFloorGroup.visible = true;
      house.roofGroup.visible = true;
      setShowRoof(true);
      orbit.autoRotate = false;
      setAutoRotate(false);
      if (curNavMode === 'fps') setNavModeInternal('orbit');
      camera.position.set(...iv.pos);
      orbit.target.set(...iv.target);
      orbit.update();
    }

    function walkStairs() {
      refreshShadows();
      explodedTarget = 0;
      spreadTarget = 0;
      house.exteriorGroup.visible = true;
      house.pitCoverMesh.visible = true;
      house.exteriorPipesGroup.visible = true;
      house.spreadLabelsGroup.visible = false;
      house.groundFloorGroup.visible = true;
      house.firstFloorGroup.visible = true;
      house.roofGroup.visible = true;
      setShowRoof(true);
      setActiveFloor2D(0);
      fpsFeetPos.set(px(28.5), GF_Y, pz(9.5));
      velY = 0;
      grounded = true;
      yaw = 0;
      pitch = 0.08;
      setNavModeInternal('fps');
    }

    apiRef.current = {
      setNavMode: setNavModeInternal,
      setAutoRotate: (v: boolean) => {
        orbit.autoRotate = v;
        orbit.autoRotateSpeed = 1.4;
        setAutoRotate(v);
        if (v && curNavMode === 'fps') setNavModeInternal('orbit');
      },
      applyViewMode,
      applyLighting,
      focusRoom,
      focusInteriorView,
      walkStairs,
      setTouchMove: (x, y) => {
        touchMove.x = x;
        touchMove.y = y;
      },
      toggleDoor,
      refreshShadows
    };

    const onKeyDown = (e: KeyboardEvent) => {
      keys.add(e.code);
      if (e.code === 'KeyE') toggleDoor();
    };
    const onKeyUp = (e: KeyboardEvent) => keys.delete(e.code);

    const onMouseDown = (e: MouseEvent) => {
      downPos = { x: e.clientX, y: e.clientY };
      if (curNavMode === 'fps') {
        if (document.pointerLockElement !== renderer.domElement) {
          renderer.domElement.requestPointerLock?.();
          dragLook = true;
        } else if (e.button === 0) {
          toggleDoor();
        }
      }
    };

    const onMouseUp = (e: MouseEvent) => {
      dragLook = false;
      const dist = Math.hypot(e.clientX - downPos.x, e.clientY - downPos.y);
      if (curNavMode === 'orbit' && dist < 5 && e.button === 0) {
        const rect = renderer.domElement.getBoundingClientRect();
        const ndc = {
          x: ((e.clientX - rect.left) / rect.width) * 2 - 1,
          y: -((e.clientY - rect.top) / rect.height) * 2 + 1
        };
        updateDoorRay(ndc);
        if (localHoveredDoor) {
          toggleDoor();
        } else {
          raycaster.setFromCamera(new THREE.Vector2(ndc.x, ndc.y), camera);
          const roomHits = raycaster.intersectObjects(roomHighlightMeshes, false);
          if (roomHits.length > 0) {
            const rid = roomHits[0].object.userData.roomId as string;
            const found = ROOMS_36X42.find((rm) => rm.id === rid);
            if (found) {
              setSelectedRoom(found);
              Object.entries(house.roomMeshes).forEach(([id, mesh]) => {
                (mesh.material as THREE.MeshBasicMaterial).opacity = id === found.id ? 0.32 : 0.0;
              });
            }
          }
        }
      }
    };

    let isOrbitDragging = false;
    let pendingRayNdc: { x: number; y: number } | null = null;
    let lastRayTime = 0;
    let lastHudSyncTime = 0;
    let lastRoomText = 'Exterior Front (GREEN)';
    let lastElevText = "6'-6\"";

    const onOrbitStart = () => {
      isOrbitDragging = true;
    };
    const onOrbitEnd = () => {
      isOrbitDragging = false;
    };
    orbit.addEventListener('start', onOrbitStart);
    orbit.addEventListener('end', onOrbitEnd);

    const onMouseMove = (e: MouseEvent) => {
      if (curNavMode === 'fps') {
        if (document.pointerLockElement === renderer.domElement || dragLook) {
          yaw -= e.movementX * 0.0022;
          pitch = THREE.MathUtils.clamp(pitch - e.movementY * 0.0022, -Math.PI * 0.46, Math.PI * 0.46);
        }
      } else if (!isOrbitDragging) {
        const rect = renderer.domElement.getBoundingClientRect();
        pendingRayNdc = {
          x: ((e.clientX - rect.left) / rect.width) * 2 - 1,
          y: -((e.clientY - rect.top) / rect.height) * 2 + 1
        };
      }
    };

    const onResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
      composer.setSize(window.innerWidth, window.innerHeight);
      bloomPass.resolution.set(Math.max(256, Math.floor(window.innerWidth / 2)), Math.max(256, Math.floor(window.innerHeight / 2)));
    };

    // Touch-look handler for mobile Walkthrough (FPS) without interfering with OrbitControls pinch/rotate
    let fpsTouchId: number | null = null;
    let lastTouchPos = { x: 0, y: 0 };
    const onTouchStart = (e: TouchEvent) => {
      if (curNavMode !== 'fps' || fpsTouchId !== null || e.changedTouches.length === 0) return;
      const t = e.changedTouches[0];
      fpsTouchId = t.identifier;
      lastTouchPos = { x: t.clientX, y: t.clientY };
    };
    const onTouchMove = (e: TouchEvent) => {
      if (curNavMode !== 'fps' || fpsTouchId === null) return;
      for (let i = 0; i < e.changedTouches.length; i++) {
        const t = e.changedTouches[i];
        if (t.identifier === fpsTouchId) {
          const dx = t.clientX - lastTouchPos.x;
          const dy = t.clientY - lastTouchPos.y;
          lastTouchPos = { x: t.clientX, y: t.clientY };
          yaw -= dx * 0.0042;
          pitch = THREE.MathUtils.clamp(pitch - dy * 0.0038, -Math.PI * 0.46, Math.PI * 0.46);
          break;
        }
      }
    };
    const onTouchEnd = (e: TouchEvent) => {
      if (fpsTouchId === null) return;
      for (let i = 0; i < e.changedTouches.length; i++) {
        if (e.changedTouches[i].identifier === fpsTouchId) {
          fpsTouchId = null;
          break;
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    renderer.domElement.addEventListener('mousedown', onMouseDown);
    window.addEventListener('mouseup', onMouseUp);
    window.addEventListener('mousemove', onMouseMove, { passive: true });
    renderer.domElement.addEventListener('touchstart', onTouchStart, { passive: true });
    renderer.domElement.addEventListener('touchmove', onTouchMove, { passive: true });
    renderer.domElement.addEventListener('touchend', onTouchEnd, { passive: true });
    window.addEventListener('resize', onResize, { passive: true });

    const clock = new THREE.Clock();
    let rafId = 0;

    const animate = (now = 0) => {
      rafId = requestAnimationFrame(animate);
      if (document.hidden || pausedRef.current) {
        clock.getDelta();
        return;
      }

      const dt = Math.min(clock.getDelta(), 0.05);

      house.doors.forEach((d) => d.update(dt));
      const wasExploding = Math.abs(explodedTarget - explodedProgress) > 0.001 || Math.abs(spreadTarget - spreadProgress) > 0.001;
      explodedProgress += (explodedTarget - explodedProgress) * Math.min(1, dt * 6);
      spreadProgress += (spreadTarget - spreadProgress) * Math.min(1, dt * 6);
      if (wasExploding) {
        house.foundationGroup.position.set(spreadProgress * -8.2, spreadProgress * 1.65, spreadProgress * -7.4);
        house.groundFloorGroup.position.set(spreadProgress * 8.2, explodedProgress * 2.2, spreadProgress * -7.4);
        house.firstFloorGroup.position.set(
          spreadProgress * -8.2,
          explodedProgress * 4.2 - spreadProgress * FF_Y,
          spreadProgress * 7.4
        );
        house.roofGroup.position.set(
          spreadProgress * 8.2,
          explodedProgress * 6.2 - spreadProgress * ROOF_Y,
          spreadProgress * 7.4
        );
        shadowRefreshFrames = 1;
      }

      if (curNavMode === 'orbit') {
        orbit.update();
        if (pendingRayNdc && !isOrbitDragging && now - lastRayTime > 110) {
          lastRayTime = now;
          updateDoorRay(pendingRayNdc);
          pendingRayNdc = null;
        }
      } else {
        let mf = touchMove.y;
        let mr = touchMove.x;
        if (keys.has('KeyW') || keys.has('ArrowUp')) mf += 1;
        if (keys.has('KeyS') || keys.has('ArrowDown')) mf -= 1;
        if (keys.has('KeyD') || keys.has('ArrowRight')) mr += 1;
        if (keys.has('KeyA') || keys.has('ArrowLeft')) mr -= 1;

        const speed = keys.has('ShiftLeft') ? 5.6 : 3.4;
        if (Math.abs(mf) > 0.02 || Math.abs(mr) > 0.02) {
          const mag = Math.min(1, Math.hypot(mf, mr));
          const fwd = new THREE.Vector3(-Math.sin(yaw), 0, -Math.cos(yaw));
          const right = new THREE.Vector3(Math.cos(yaw), 0, -Math.sin(yaw));
          const mv = new THREE.Vector3().addScaledVector(fwd, mf).addScaledVector(right, mr).normalize().multiplyScalar(speed * mag * dt);
          if (!collides(fpsFeetPos.x + mv.x, fpsFeetPos.y, fpsFeetPos.z)) fpsFeetPos.x += mv.x;
          if (!collides(fpsFeetPos.x, fpsFeetPos.y, fpsFeetPos.z + mv.z)) fpsFeetPos.z += mv.z;
        }

        const gy = getFloorY(fpsFeetPos.x, fpsFeetPos.z, fpsFeetPos.y);
        if (keys.has('Space') && grounded) {
          velY = 4.6;
          grounded = false;
        }
        if (!grounded || fpsFeetPos.y > gy + 0.05) {
          velY -= 14.5 * dt;
          fpsFeetPos.y += velY * dt;
          if (fpsFeetPos.y <= gy) {
            fpsFeetPos.y = gy;
            velY = 0;
            grounded = true;
          }
        } else {
          fpsFeetPos.y += (gy - fpsFeetPos.y) * Math.min(1, dt * 16);
        }
        applyFpsCam();
        if (now - lastRayTime > 110) {
          lastRayTime = now;
          updateDoorRay({ x: 0, y: 0 });
        }
      }

      if (now - lastHudSyncTime > 140) {
        lastHudSyncTime = now;
        const nextRoom = detectRoomLabel(camera.position);
        if (nextRoom !== lastRoomText) {
          lastRoomText = nextRoom;
          setCurrentRoomLabel(nextRoom);
        }
        const nextElev = formatFtIn(Math.max(0, camera.position.y));
        if (nextElev !== lastElevText) {
          lastElevText = nextElev;
          setCameraElevationFt(nextElev);
        }
      }

      if (shadowRefreshFrames > 0) {
        renderer.shadowMap.needsUpdate = true;
        shadowRefreshFrames--;
      }
      composer.render();
    };
    animate();

    return () => {
      cancelAnimationFrame(rafId);
      if (document.pointerLockElement === renderer.domElement) document.exitPointerLock?.();
      orbit.removeEventListener('start', onOrbitStart);
      orbit.removeEventListener('end', onOrbitEnd);
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
      renderer.domElement.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mouseup', onMouseUp);
      window.removeEventListener('mousemove', onMouseMove);
      renderer.domElement.removeEventListener('touchstart', onTouchStart);
      renderer.domElement.removeEventListener('touchmove', onTouchMove);
      renderer.domElement.removeEventListener('touchend', onTouchEnd);
      window.removeEventListener('resize', onResize);
      orbit.dispose();
      house.dispose();
      composer.dispose();
      envRT.dispose();
      pmrem.dispose();
      renderer.dispose();
      container.innerHTML = '';
    };
  }, []);

  useEffect(() => {
    pausedRef.current = showBlueprint || showQCModal;
  }, [showBlueprint, showQCModal]);

  // Sync Roof, Markers & Individual Wall Visibility
  useEffect(() => {
    if (!houseRef.current) return;
    houseRef.current.roofGroup.visible = showRoof;
    apiRef.current?.refreshShadows();
  }, [showRoof]);

  useEffect(() => {
    if (!houseRef.current) return;
    houseRef.current.dimensionGroup.visible = showMarkers;
  }, [showMarkers]);

  useEffect(() => {
    if (!houseRef.current) return;
    Object.entries(wallVisibility).forEach(([id, vis]) => {
      const grp = houseRef.current?.wallGroups[id];
      if (grp) grp.visible = vis;
    });
    apiRef.current?.refreshShadows();
  }, [wallVisibility]);

  return (
    <div className="arch-studio-root">
      <div ref={mountRef} className="arch-canvas-mount" />

      {/* TOP BAR */}
      <div className="hud-top-bar">
        <div className="hud-card brand-title">
          <div className="brand-top-row">
            {onBackToCatalog && (
              <button className="hud-btn hud-btn-back" onClick={onBackToCatalog}>
                ← All Models
              </button>
            )}
            <span className="room-badge">
              <span className="room-dot" />
              {currentRoomLabel}
            </span>
            <span className="room-badge" style={{ background: 'rgba(255,255,255,0.08)', borderColor: 'rgba(255,255,255,0.2)', color: '#fff' }}>
              Elev: {cameraElevationFt}
            </span>
          </div>
          <h1>42&apos;-0&quot; (W) × 36&apos;-0&quot; (D) Modern Residence · Architectural 3D Studio</h1>
          <div className="brand-subtitle subtitle-meta">
            <span>GREEN=Front · RED=Right · YELLOW=Left · BLUE=Back</span>
          </div>
        </div>

        <div className={`hud-card controls-cluster ${mobileControlsOpen ? 'mobile-expanded' : ''}`}>
          <div className="btn-group">
            <button className={`hud-btn ${navMode === 'orbit' ? 'active' : ''}`} onClick={() => apiRef.current?.setNavMode('orbit')}>
              360° Orbit
            </button>
            <button className={`hud-btn mobile-collapsible ${autoRotate ? 'active' : ''}`} onClick={() => apiRef.current?.setAutoRotate(!autoRotate)}>
              {autoRotate ? '360° Auto: ON' : '360° Auto'}
            </button>
            <button className={`hud-btn ${navMode === 'fps' ? 'active' : ''}`} onClick={() => apiRef.current?.setNavMode('fps')}>
              Walk (FPS)
            </button>
          </div>

          <div className="btn-group mobile-collapsible">
            {(['dusk', 'day', 'night'] as const).map((l) => (
              <button key={l} className={`hud-btn ${lighting === l ? 'active' : ''}`} onClick={() => apiRef.current?.applyLighting(l)}>
                {l.charAt(0).toUpperCase() + l.slice(1)}
              </button>
            ))}
          </div>

          <button className={`hud-btn mobile-collapsible ${showRoof ? 'active' : 'hud-btn-icon'}`} onClick={() => setShowRoof(!showRoof)}>
            {showRoof ? 'Roof: ON' : 'Roof: OFF'}
          </button>
          <button
            className={`hud-btn mobile-collapsible ${wallVisibility.wall_compound ? 'active' : 'hud-btn-icon'}`}
            onClick={() => setWallVisibility((prev) => ({ ...prev, wall_compound: !prev.wall_compound }))}
          >
            {wallVisibility.wall_compound ? 'Compound: ON' : 'Compound: OFF'}
          </button>
          <button className={`hud-btn mobile-collapsible ${showMarkers ? 'active' : 'hud-btn-icon'}`} onClick={() => setShowMarkers(!showMarkers)}>
            4-Side Guides
          </button>
          <button className={`hud-btn ${showSidebar ? 'active' : 'hud-btn-icon'}`} onClick={() => setShowSidebar(!showSidebar)}>
            {showSidebar ? 'Hide Views' : 'Views & 2D'}
          </button>
          <button className="hud-btn active" onClick={() => setShowBlueprint(true)}>
            Blueprints
          </button>
          <button className="hud-btn hud-btn-icon mobile-collapsible" onClick={() => setShowQCModal(true)}>
            QC &amp; Audit
          </button>
          <button className="hud-btn hud-btn-icon mobile-only-btn" onClick={() => setMobileControlsOpen(!mobileControlsOpen)}>
            {mobileControlsOpen ? 'Less ▴' : 'More ▾'}
          </button>
        </div>
      </div>

      {/* RIGHT INSPECTOR SIDEBAR */}
      {showSidebar && (
        <aside className="hud-card arch-inspector">
          <div className="inspector-section">
            <h3>Views &amp; Elevations</h3>
            <div className="view-grid">
              {[
                ['full', 'Full House'],
                ['all_floors_top', 'All Floors Top'],
                ['exploded', 'Exploded + Found.'],
                ['foundation', 'Foundation 3D'],
                ['foundation_top', 'Foundation Top'],
                ['gf', 'Ground Floor'],
                ['ff', 'First Floor'],
                ['top', 'Top Aerial'],
                ['cutaway', 'Cutaway'],
                ['roof', 'Roof & Terrace'],
                ['front_roof', 'Front Rooftop'],
                ['rear_roof', 'Rear Roof + Tank'],
                ['side_roof', 'Side Rooftop'],
                ['tank_closeup', 'Tank & Parapet'],
                ['pergola', 'Balcony Pergola'],
                ['front', 'Front (GREEN)'],
                ['rear', 'Back (BLUE)'],
                ['left', 'Left (YELLOW)'],
                ['right', 'Right (RED)']
              ].map(([id, label]) => (
                <button
                  key={id}
                  className={`hud-btn ${viewMode === id ? 'active' : 'hud-btn-icon'}`}
                  onClick={() => apiRef.current?.applyViewMode(id as ViewMode)}
                >
                  {label}
                </button>
              ))}
              <button className="hud-btn hud-btn-icon" onClick={() => setShowBlueprint(true)}>
                Blueprints (S-101/A)
              </button>
              <button className="hud-btn hud-btn-icon" onClick={() => apiRef.current?.walkStairs()}>
                Walk Stairs (FPS)
              </button>
            </div>
          </div>

          <div className="inspector-section">
            <div className="section-row-head">
              <h3>2D Plan &amp; Rooms</h3>
              <div className="btn-group">
                <button className={`hud-btn ${activeFloor2D === 0 ? 'active' : ''}`} onClick={() => setActiveFloor2D(0)}>
                  GF
                </button>
                <button className={`hud-btn ${activeFloor2D === 1 ? 'active' : ''}`} onClick={() => setActiveFloor2D(1)}>
                  1F
                </button>
              </div>
            </div>
            <FloorPlan2D
              floor={activeFloor2D}
              selectedRoomId={selectedRoom?.id ?? null}
              onSelectRoom={(r) => apiRef.current?.focusRoom(r)}
            />
            <button
              className={`hud-btn ${selectedRoom?.id === STAIRCASE_SPEC.id ? 'active' : 'hud-btn-icon'}`}
              style={{ width: '100%', marginTop: '6px' }}
              onClick={() => apiRef.current?.focusRoom(STAIRCASE_SPEC)}
            >
              Staircase &amp; Gallery Wall (4 Views)
            </button>
          </div>

          {selectedRoom && (
            <div className="inspector-section selected-room-card">
              <div className="selected-room-title">
                <strong>{selectedRoom.name}</strong>
                <span>{selectedRoom.areaSqFt} sq.ft</span>
              </div>
              <div className="selected-room-dims">{selectedRoom.dimLabel}</div>
              <p className="selected-room-notes">{selectedRoom.notes}</p>
              {selectedRoom.interiorViews && selectedRoom.interiorViews.length > 0 && (
                <div className="view-grid" style={{ marginTop: '8px' }}>
                  {selectedRoom.interiorViews.map((iv) => (
                    <button
                      key={iv.label}
                      className="hud-btn hud-btn-icon"
                      onClick={() => apiRef.current?.focusInteriorView(selectedRoom, iv)}
                    >
                      {iv.label}
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}

          <div className="inspector-section">
            <h3>Individual Wall Visibility</h3>
            <div className="wall-toggles-list">
              {WALL_TOGGLE_GROUPS.map((w) => (
                <label key={w.id} className="wall-toggle-row">
                  <input
                    type="checkbox"
                    checked={wallVisibility[w.id]}
                    onChange={(e) => setWallVisibility((prev) => ({ ...prev, [w.id]: e.target.checked }))}
                  />
                  <span>{w.label}</span>
                </label>
              ))}
            </div>
          </div>
        </aside>
      )}

      {/* BOTTOM ROOM TELEPORT BAR */}
      <div className="hud-card hud-bottom-bar">
        {ROOMS_36X42.map((r) => (
          <button
            key={r.id}
            className={`teleport-btn ${selectedRoom?.id === r.id ? 'active-room-btn' : ''}`}
            onClick={() => apiRef.current?.focusRoom(r)}
          >
            {r.name} ({r.dimLabel.split(' ')[0]})
          </button>
        ))}
      </div>

      {/* CROSSHAIR, MOBILE WALK JOYSTICK & DOOR PROMPT */}
      {navMode === 'fps' && <div className={`crosshair visible ${hoveredDoor ? 'interactive' : ''}`} />}
      {navMode === 'fps' && (
        <div
          className="mobile-joystick visible"
          onTouchStart={(e) => {
            const rect = e.currentTarget.getBoundingClientRect();
            const t = e.touches[0];
            if (!t) return;
            const cx = rect.left + rect.width / 2;
            const cy = rect.top + 48;
            const maxR = 32;
            const dx = Math.max(-maxR, Math.min(maxR, t.clientX - cx));
            const dy = Math.max(-maxR, Math.min(maxR, t.clientY - cy));
            setJoyKnob({ x: dx, y: dy });
            apiRef.current?.setTouchMove(dx / maxR, -dy / maxR);
          }}
          onTouchMove={(e) => {
            const rect = e.currentTarget.getBoundingClientRect();
            const t = e.touches[0];
            if (!t) return;
            const cx = rect.left + rect.width / 2;
            const cy = rect.top + 48;
            const maxR = 32;
            const dx = Math.max(-maxR, Math.min(maxR, t.clientX - cx));
            const dy = Math.max(-maxR, Math.min(maxR, t.clientY - cy));
            setJoyKnob({ x: dx, y: dy });
            apiRef.current?.setTouchMove(dx / maxR, -dy / maxR);
          }}
          onTouchEnd={() => {
            setJoyKnob({ x: 0, y: 0 });
            apiRef.current?.setTouchMove(0, 0);
          }}
        >
          <div className="joystick-ring">
            <div className="joystick-knob" style={{ transform: `translate3d(${joyKnob.x}px, ${joyKnob.y}px, 0)` }} />
          </div>
          <span className="joystick-label">MOVE</span>
        </div>
      )}
      {hoveredDoor && (
        <button className="interaction-prompt visible" onClick={() => apiRef.current?.toggleDoor()}>
          Tap / Press <kbd>E</kbd> to {hoveredDoor.isOpen ? 'Close' : 'Open'} <b>{hoveredDoor.label}</b>
        </button>
      )}

      {/* QUALITY CONTROL & ENGINEERING DISCLAIMER MODAL */}
      {showQCModal && (
        <div className="qc-modal-backdrop" onClick={() => setShowQCModal(false)}>
          <div className="hud-card qc-modal" onClick={(e) => e.stopPropagation()}>
            <div className="paint-panel-header">
              <div>
                <h3>Architectural Quality Control &amp; Audit</h3>
                <p className="paint-sub">Plan reconciliation, clearances &amp; structural verification notes</p>
              </div>
              <button className="hud-btn paint-close-btn" onClick={() => setShowQCModal(false)}>
                ✕
              </button>
            </div>
            <div className="qc-list">
              {QC_AUDIT_ITEMS.map((item, idx) => (
                <div key={idx} className={`qc-item qc-${item.status}`}>
                  <div className="qc-badge">{item.status.toUpperCase()}</div>
                  <div>
                    <strong>{item.category}</strong>
                    <p>{item.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {showBlueprint && <BlueprintModal onClose={() => setShowBlueprint(false)} />}
    </div>
  );
};
