import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import {
  FT,
  ft,
  px,
  pz,
  GF_Y,
  FF_Y,
  ROOF_Y,
  GF_H_FT,
  FF_H_FT,
  SLAB_T_FT,
  WALL_T,
  PLOT_BOUNDS,
  ROOMS_36X42,
  RoomSpec
} from './spec';
import {
  createMarbleTexture,
  createWoodSlatPair,
  createWoodGrainTexture,
  createStackedStonePair,
  createStuccoBumpTexture,
  createPaverTexture,
  createAsphaltTexture,
  createGrassTexture,
  createRugTexture,
  createArtworkTexture
} from '../textures.js';

export interface InteractiveDoor {
  id: string;
  label: string;
  isOpen: boolean;
  meshes: THREE.Object3D[];
  collider: ColliderBox;
  toggle: () => void;
  update: (dt: number) => void;
}

export interface ColliderBox {
  minX: number;
  maxX: number;
  minY: number;
  maxY: number;
  minZ: number;
  maxZ: number;
  enabled: boolean;
}

export interface StairRamp {
  minX: number;
  maxX: number;
  minZ: number;
  maxZ: number;
  zStart: number;
  zEnd: number;
  yStart: number;
  yEnd: number;
}

export interface House36x42BuildResult {
  rootGroup: THREE.Group;
  exteriorGroup: THREE.Group;
  groundFloorGroup: THREE.Group;
  firstFloorGroup: THREE.Group;
  roofGroup: THREE.Group;
  dimensionGroup: THREE.Group;
  wallGroups: Record<string, THREE.Group>;
  roomMeshes: Record<string, THREE.Mesh>;
  colliders: ColliderBox[];
  doors: InteractiveDoor[];
  stairRamps: StairRamp[];
  lights: THREE.PointLight[];
  ledMaterials: THREE.MeshStandardMaterial[];
  dispose: () => void;
}

export function buildHouse36x42(): House36x42BuildResult {
  const rootGroup = new THREE.Group();
  const exteriorGroup = new THREE.Group();
  const groundFloorGroup = new THREE.Group();
  const firstFloorGroup = new THREE.Group();
  const roofGroup = new THREE.Group();
  const dimensionGroup = new THREE.Group();

  rootGroup.add(exteriorGroup, groundFloorGroup, firstFloorGroup, roofGroup, dimensionGroup);

  const wallGroups: Record<string, THREE.Group> = {
    wall_red_front: new THREE.Group(),
    wall_yellow_back: new THREE.Group(),
    wall_green_left: new THREE.Group(),
    wall_blue_right: new THREE.Group(),
    wall_gf_interior: new THREE.Group(),
    wall_ff_walls: new THREE.Group()
  };
  groundFloorGroup.add(
    wallGroups.wall_red_front,
    wallGroups.wall_yellow_back,
    wallGroups.wall_green_left,
    wallGroups.wall_blue_right,
    wallGroups.wall_gf_interior
  );
  firstFloorGroup.add(wallGroups.wall_ff_walls);

  const colliders: ColliderBox[] = [];
  const doors: InteractiveDoor[] = [];
  const stairRamps: StairRamp[] = [];
  const lights: THREE.PointLight[] = [];
  const ledMaterials: THREE.MeshStandardMaterial[] = [];
  const roomMeshes: Record<string, THREE.Mesh> = {};

  // ========================
  // PBR MATERIALS
  // ========================
  const stuccoBump = createStuccoBumpTexture(6);
  const stonePair = createStackedStonePair(1.5, 3);
  const walnutPair = createWoodSlatPair({ wood: '#6e4020', dark: '#211107', highlight: '#91582e', slats: 14, repeatX: 2, repeatY: 1 });
  const lightMarbleTex = createMarbleTexture({ base: '#efe8dd', vein: '#c7b8a6', vein2: '#dfd5c7', tiles: 3, repeat: 4 });
  const darkMarbleTex = createMarbleTexture({ base: '#28292d', vein: '#a6947e', vein2: '#3f4147', tiles: 2, repeat: 3 });
  const featureMarbleTex = createMarbleTexture({ base: '#34363b', vein: '#bba68c', vein2: '#484a50', tiles: 1, repeat: 1 });

  const makeLed = (color = 0xffc378, intensity = 1.65) => {
    const m = new THREE.MeshStandardMaterial({
      color: 0xfff4e0,
      emissive: new THREE.Color(color),
      emissiveIntensity: intensity,
      roughness: 0.25
    });
    m.userData.baseIntensity = intensity;
    ledMaterials.push(m);
    return m;
  };

  const mats = {
    whiteWall: new THREE.MeshStandardMaterial({ color: 0xf4efe7, bumpMap: stuccoBump, bumpScale: 0.007, roughness: 0.85, metalness: 0.02 }),
    beigeWall: new THREE.MeshStandardMaterial({ color: 0xe6ddd0, bumpMap: stuccoBump, bumpScale: 0.004, roughness: 0.82, metalness: 0.02 }),
    ceiling: new THREE.MeshStandardMaterial({ color: 0xf6f2eb, roughness: 0.88 }),
    charcoalStone: new THREE.MeshStandardMaterial({ map: stonePair.map, bumpMap: stonePair.bumpMap, bumpScale: 0.045, color: 0x525458, roughness: 0.88, metalness: 0.06 }),
    walnutSlat: new THREE.MeshStandardMaterial({ map: walnutPair.map, bumpMap: walnutPair.bumpMap, bumpScale: 0.035, roughness: 0.48, metalness: 0.05 }),
    walnutWood: new THREE.MeshStandardMaterial({ map: createWoodGrainTexture({ base: '#6e4223', dark: '#3d220e' }), roughness: 0.44, metalness: 0.06 }),
    darkWood: new THREE.MeshStandardMaterial({ map: createWoodGrainTexture({ base: '#462916', dark: '#241207' }), roughness: 0.46, metalness: 0.08 }),
    marbleFloor: new THREE.MeshPhysicalMaterial({ map: lightMarbleTex, roughness: 0.16, metalness: 0.04, clearcoat: 0.55, clearcoatRoughness: 0.14 }),
    darkMarble: new THREE.MeshPhysicalMaterial({ map: darkMarbleTex, roughness: 0.18, metalness: 0.05, clearcoat: 0.6, clearcoatRoughness: 0.12 }),
    featureMarble: new THREE.MeshPhysicalMaterial({ map: featureMarbleTex, roughness: 0.18, metalness: 0.05, clearcoat: 0.55, clearcoatRoughness: 0.14 }),
    terraceTile: new THREE.MeshStandardMaterial({ map: createMarbleTexture({ base: '#4d4c49', vein: '#696661', vein2: '#393836', tiles: 4, repeat: 4 }), roughness: 0.62, metalness: 0.05 }),
    charcoalMatte: new THREE.MeshPhysicalMaterial({ color: 0x323438, roughness: 0.36, metalness: 0.08, clearcoat: 0.25 }),
    blackMetal: new THREE.MeshStandardMaterial({ color: 0x1c1e22, roughness: 0.28, metalness: 0.85 }),
    chrome: new THREE.MeshStandardMaterial({ color: 0xe3e7ec, roughness: 0.15, metalness: 0.94 }),
    steel: new THREE.MeshStandardMaterial({ color: 0x8e959c, roughness: 0.25, metalness: 0.88 }),
    glass: new THREE.MeshPhysicalMaterial({ color: 0xd0e7f5, transparent: true, opacity: 0.28, roughness: 0.05, metalness: 0.08, clearcoat: 1.0, depthWrite: false }),
    smokedGlass: new THREE.MeshPhysicalMaterial({ color: 0x241e19, transparent: true, opacity: 0.5, roughness: 0.08, metalness: 0.1, depthWrite: false }),
    mirror: new THREE.MeshStandardMaterial({ color: 0xe5ecf2, roughness: 0.04, metalness: 0.96 }),
    creamFabric: new THREE.MeshStandardMaterial({ color: 0xded5c8, roughness: 0.92 }),
    taupeFabric: new THREE.MeshStandardMaterial({ color: 0x8e8378, roughness: 0.92 }),
    charcoalFabric: new THREE.MeshStandardMaterial({ color: 0x45464a, roughness: 0.92 }),
    ceramicWhite: new THREE.MeshPhysicalMaterial({ color: 0xf8f6f2, roughness: 0.12, clearcoat: 0.8 }),
    quartz: new THREE.MeshPhysicalMaterial({ color: 0xebe5dc, roughness: 0.16, clearcoat: 0.6 }),
    rug: new THREE.MeshStandardMaterial({ map: createRugTexture('#c8bfb0'), roughness: 0.96 }),
    tvScreen: new THREE.MeshPhysicalMaterial({ color: 0x0b0d11, roughness: 0.08, clearcoat: 0.95 }),
    artMountain: new THREE.MeshStandardMaterial({ map: createArtworkTexture('mountains'), roughness: 0.65 }),
    artBotanical: new THREE.MeshStandardMaterial({ map: createArtworkTexture('botanical'), roughness: 0.65 }),
    paver: new THREE.MeshStandardMaterial({ map: createPaverTexture(5, 5), roughness: 0.72 }),
    asphalt: new THREE.MeshStandardMaterial({ map: createAsphaltTexture(8, 2), roughness: 0.88 }),
    grass: new THREE.MeshStandardMaterial({ map: createGrassTexture(10), roughness: 0.95 }),
    leaf: new THREE.MeshStandardMaterial({ color: 0x427536, roughness: 0.62, side: THREE.DoubleSide }),
    carPaint: new THREE.MeshPhysicalMaterial({ color: 0x181c23, roughness: 0.14, metalness: 0.75, clearcoat: 1.0 }),
    ledWarm: makeLed(0xffbe72, 1.55),
    ledBright: makeLed(0xffe2ba, 2.0)
  };

  // ========================
  // GEOMETRY HELPERS
  // ========================
  function addCol(minX: number, maxX: number, minY: number, maxY: number, minZ: number, maxZ: number, enabled = true): ColliderBox {
    const col: ColliderBox = {
      minX: Math.min(minX, maxX),
      maxX: Math.max(minX, maxX),
      minY: Math.min(minY, maxY),
      maxY: Math.max(minY, maxY),
      minZ: Math.min(minZ, maxZ),
      maxZ: Math.max(minZ, maxZ),
      enabled
    };
    colliders.push(col);
    return col;
  }

  function addBox(
    parent: THREE.Object3D,
    w: number,
    h: number,
    d: number,
    x: number,
    y: number,
    z: number,
    mat: THREE.Material,
    opts: { collide?: boolean; castShadow?: boolean; rounded?: boolean; radius?: number } = {}
  ) {
    const geo = opts.rounded
      ? new RoundedBoxGeometry(w, h, d, 3, opts.radius ?? Math.min(w, h, d) * 0.14)
      : new THREE.BoxGeometry(w, h, d);
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.set(x, y, z);
    mesh.castShadow = opts.castShadow ?? true;
    mesh.receiveShadow = true;
    parent.add(mesh);
    if (opts.collide) {
      addCol(x - w / 2, x + w / 2, y - h / 2, y + h / 2, z - d / 2, z + d / 2);
    }
    return mesh;
  }

  interface Opening {
    offsetFt: number;
    widthFt: number;
    bottomFt: number;
    topFt: number;
  }

  function addWallFt(
    parent: THREE.Object3D,
    x1Ft: number,
    z1Ft: number,
    x2Ft: number,
    z2Ft: number,
    baseY: number,
    heightFt: number,
    mat: THREE.Material,
    openings: Opening[] = []
  ) {
    const x1 = px(x1Ft);
    const z1 = pz(z1Ft);
    const x2 = px(x2Ft);
    const z2 = pz(z2Ft);
    const dx = x2 - x1;
    const dz = z2 - z1;
    const len = Math.hypot(dx, dz);
    const isH = Math.abs(dx) >= Math.abs(dz);
    const sorted = [...openings].sort((a, b) => a.offsetFt - b.offsetFt);
    const h = ft(heightFt);

    const addSeg = (s0: number, s1: number, y0: number, y1: number) => {
      const segLen = s1 - s0;
      const segH = y1 - y0;
      if (segLen <= 0.02 || segH <= 0.02) return;
      const t = (s0 + s1) / 2 / len;
      const cx = x1 + dx * t;
      const cz = z1 + dz * t;
      const cy = baseY + y0 + segH / 2;
      addBox(parent, isH ? segLen : WALL_T, segH, isH ? WALL_T : segLen, cx, cy, cz, mat, {
        collide: y0 < ft(7)
      });
    };

    let cur = 0;
    for (const op of sorted) {
      const opS = Math.max(0, ft(op.offsetFt - op.widthFt / 2));
      const opE = Math.min(len, ft(op.offsetFt + op.widthFt / 2));
      const yB = ft(op.bottomFt);
      const yT = ft(op.topFt);
      if (opS > cur) addSeg(cur, opS, 0, h);
      if (yB > 0.02) addSeg(opS, opE, 0, yB);
      if (yT < h - 0.02) addSeg(opS, opE, yT, h);
      cur = Math.max(cur, opE);
    }
    if (cur < len) addSeg(cur, len, 0, h);
  }

  function addDoorFt(
    parent: THREE.Object3D,
    id: string,
    label: string,
    xFt: number,
    zFt: number,
    baseY: number,
    widthFt: number,
    axis: 'x' | 'z',
    swingDir = 1
  ) {
    const x = px(xFt);
    const z = pz(zFt);
    const w = ft(widthFt);
    const h = ft(7.5);
    const g = new THREE.Group();
    g.position.set(x, baseY, z);
    parent.add(g);

    const fT = 0.05;
    const fD = WALL_T + 0.03;
    if (axis === 'x') {
      addBox(g, fT, h, fD, -w / 2 - fT / 2, h / 2, 0, mats.darkWood);
      addBox(g, fT, h, fD, w / 2 + fT / 2, h / 2, 0, mats.darkWood);
      addBox(g, w + fT * 2, fT, fD, 0, h + fT / 2, 0, mats.darkWood);
    } else {
      addBox(g, fD, h, fT, 0, h / 2, -w / 2 - fT / 2, mats.darkWood);
      addBox(g, fD, h, fT, 0, h / 2, w / 2 + fT / 2, mats.darkWood);
      addBox(g, fD, fT, w + fT * 2, 0, h + fT / 2, 0, mats.darkWood);
    }

    const pivot = new THREE.Group();
    if (axis === 'x') pivot.position.set(-w / 2, 0, 0);
    else pivot.position.set(0, 0, -w / 2);
    g.add(pivot);

    const leaf =
      axis === 'x'
        ? addBox(pivot, w, h - 0.02, 0.045, w / 2, h / 2, 0, mats.walnutWood, { rounded: true, radius: 0.008 })
        : addBox(pivot, 0.045, h - 0.02, w, 0, h / 2, w / 2, mats.walnutWood, { rounded: true, radius: 0.008 });

    if (axis === 'x') addBox(pivot, 0.08, 0.16, 0.08, w - 0.1, 1.02, 0, mats.blackMetal);
    else addBox(pivot, 0.08, 0.16, 0.08, 0, 1.02, w - 0.1, mats.blackMetal);

    const col =
      axis === 'x'
        ? addCol(x - w / 2, x + w / 2, baseY, baseY + h, z - 0.12, z + 0.12, true)
        : addCol(x - 0.12, x + 0.12, baseY, baseY + h, z - w / 2, z + w / 2, true);

    const dObj: InteractiveDoor = {
      id,
      label,
      isOpen: false,
      meshes: [leaf],
      collider: col,
      toggle() {
        this.isOpen = !this.isOpen;
        this.collider.enabled = !this.isOpen;
      },
      update: (() => {
        let p = 0;
        return (dt: number) => {
          p += ((dObj.isOpen ? 1 : 0) - p) * Math.min(1, dt * 8);
          pivot.rotation.y = p * Math.PI * 0.52 * swingDir;
        };
      })()
    };
    leaf.userData.door = dObj;
    doors.push(dObj);
    return dObj;
  }

  function addSliderFt(
    parent: THREE.Object3D,
    id: string,
    label: string,
    xFt: number,
    zFt: number,
    baseY: number,
    widthFt: number,
    axis: 'x' | 'z'
  ) {
    const x = px(xFt);
    const z = pz(zFt);
    const w = ft(widthFt);
    const h = ft(8.0);
    const g = new THREE.Group();
    g.position.set(x, baseY, z);
    parent.add(g);

    const pW = w / 2;
    const isX = axis === 'x';
    const fixed = new THREE.Group();
    const moving = new THREE.Group();
    g.add(fixed, moving);

    const makePanel = (tg: THREE.Group) => {
      if (isX) {
        addBox(tg, pW, 0.045, 0.04, 0, h - 0.02, 0, mats.blackMetal);
        addBox(tg, pW, 0.045, 0.04, 0, 0.02, 0, mats.blackMetal);
        addBox(tg, 0.045, h, 0.04, -pW / 2 + 0.02, h / 2, 0, mats.blackMetal);
        addBox(tg, 0.045, h, 0.04, pW / 2 - 0.02, h / 2, 0, mats.blackMetal);
        return addBox(tg, pW - 0.09, h - 0.09, 0.018, 0, h / 2, 0, mats.glass, { castShadow: false });
      }
      addBox(tg, 0.04, 0.045, pW, 0, h - 0.02, 0, mats.blackMetal);
      addBox(tg, 0.04, 0.045, pW, 0, 0.02, 0, mats.blackMetal);
      addBox(tg, 0.04, h, 0.045, 0, h / 2, -pW / 2 + 0.02, mats.blackMetal);
      addBox(tg, 0.04, h, 0.045, 0, h / 2, pW / 2 - 0.02, mats.blackMetal);
      return addBox(tg, 0.018, h - 0.09, pW - 0.09, 0, h / 2, 0, mats.glass, { castShadow: false });
    };

    if (isX) {
      fixed.position.set(-pW / 2, 0, -0.02);
      moving.position.set(pW / 2, 0, 0.02);
    } else {
      fixed.position.set(-0.02, 0, -pW / 2);
      moving.position.set(0.02, 0, pW / 2);
    }

    const fg = makePanel(fixed);
    const mg = makePanel(moving);

    if (isX) addCol(x - pW, x, baseY, baseY + h, z - 0.1, z + 0.1, true);
    else addCol(x - 0.1, x + 0.1, baseY, baseY + h, z - pW, z, true);

    const mCol = isX
      ? addCol(x, x + pW, baseY, baseY + h, z - 0.1, z + 0.1, true)
      : addCol(x - 0.1, x + 0.1, baseY, baseY + h, z, z + pW, true);

    const dObj: InteractiveDoor = {
      id,
      label,
      isOpen: false,
      meshes: [mg, fg],
      collider: mCol,
      toggle() {
        this.isOpen = !this.isOpen;
        this.collider.enabled = !this.isOpen;
      },
      update: (() => {
        let p = 0;
        return (dt: number) => {
          p += ((dObj.isOpen ? 1 : 0) - p) * Math.min(1, dt * 7);
          const cur = pW / 2 - p * pW * 0.85;
          if (isX) moving.position.x = cur;
          else moving.position.z = cur;
        };
      })()
    };
    mg.userData.door = dObj;
    fg.userData.door = dObj;
    doors.push(dObj);
  }

  function addWindowFt(parent: THREE.Object3D, xFt: number, zFt: number, baseY: number, bottomFt: number, topFt: number, widthFt: number, axis: 'x' | 'z') {
    const x = px(xFt);
    const z = pz(zFt);
    const w = ft(widthFt);
    const h = ft(topFt - bottomFt);
    const g = new THREE.Group();
    g.position.set(x, baseY + ft(bottomFt), z);
    parent.add(g);

    const isX = axis === 'x';
    if (isX) {
      addBox(g, w, 0.045, 0.14, 0, h - 0.02, 0, mats.blackMetal);
      addBox(g, w, 0.045, 0.14, 0, 0.02, 0, mats.blackMetal);
      addBox(g, 0.045, h, 0.14, -w / 2 + 0.02, h / 2, 0, mats.blackMetal);
      addBox(g, 0.045, h, 0.14, w / 2 - 0.02, h / 2, 0, mats.blackMetal);
      addBox(g, 0.035, h - 0.08, 0.08, 0, h / 2, 0, mats.blackMetal);
      addBox(g, w - 0.08, h - 0.08, 0.018, 0, h / 2, 0, mats.glass, { castShadow: false });
    } else {
      addBox(g, 0.14, 0.045, w, 0, h - 0.02, 0, mats.blackMetal);
      addBox(g, 0.14, 0.045, w, 0, 0.02, 0, mats.blackMetal);
      addBox(g, 0.14, h, 0.045, 0, h / 2, -w / 2 + 0.02, mats.blackMetal);
      addBox(g, 0.14, h, 0.045, 0, h / 2, w / 2 - 0.02, mats.blackMetal);
      addBox(g, 0.08, h - 0.08, 0.035, 0, h / 2, 0, mats.blackMetal);
      addBox(g, 0.018, h - 0.08, w - 0.08, 0, h / 2, 0, mats.glass, { castShadow: false });
    }
  }

  function addPlant(parent: THREE.Object3D, x: number, y: number, z: number, scale = 1, potMat: THREE.Material = mats.charcoalMatte) {
    const g = new THREE.Group();
    g.position.set(x, y, z);
    g.scale.setScalar(scale);
    parent.add(g);
    const pot = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.14, 0.34, 16), potMat);
    pot.position.y = 0.17;
    pot.castShadow = true;
    g.add(pot);
    const bladeShape = new THREE.Shape();
    bladeShape.moveTo(0, 0);
    bladeShape.quadraticCurveTo(0.06, 0.28, 0.01, 0.58);
    bladeShape.quadraticCurveTo(-0.05, 0.28, 0, 0);
    const bladeGeo = new THREE.ShapeGeometry(bladeShape, 8);
    for (let i = 0; i < 9; i++) {
      const ang = (i / 9) * Math.PI * 2;
      const stem = new THREE.Group();
      stem.position.set(Math.cos(ang) * 0.04, 0.33, Math.sin(ang) * 0.04);
      stem.rotation.y = ang;
      stem.rotation.x = 0.4 + (i % 3) * 0.22;
      stem.add(new THREE.Mesh(bladeGeo, mats.leaf));
      g.add(stem);
    }
  }

  function addLight(parent: THREE.Object3D, x: number, y: number, z: number, intensity = 1.6, distance = 9) {
    const l = new THREE.PointLight(0xffca8a, intensity, distance, 1.5);
    l.position.set(x, y, z);
    l.userData.baseIntensity = intensity;
    parent.add(l);
    lights.push(l);
    return l;
  }

  // ========================
  // 1. EXTERIOR, COMPOUND WALL, SLIDING GATE & ORIENTATION MARKERS
  // ========================
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(54, 54), mats.grass);
  ground.rotation.x = -Math.PI / 2;
  ground.position.y = -0.06;
  ground.receiveShadow = true;
  exteriorGroup.add(ground);

  // Front Road outside RED Compound Wall
  addBox(exteriorGroup, 26, 0.06, ft(14), 0, -0.07, pz(57), mats.asphalt, { castShadow: false });
  // Driveway Pavers from Gate into Car Parking (X: 0..12, Z: 31..50)
  addBox(exteriorGroup, ft(13), 0.06, ft(20), px(6), -0.02, pz(41), mats.paver);
  // Sitout / Entrance Stepping Walkway
  addBox(exteriorGroup, ft(9), 0.06, ft(8), px(3.5), -0.02, pz(46), mats.paver);

  // Compound Wall around 44' x 54' plot
  const cwH = ft(5.4);
  const cwLenZ = PLOT_BOUNDS.maxZ - PLOT_BOUNDS.minZ;
  const cwMidZ = (PLOT_BOUNDS.maxZ + PLOT_BOUNDS.minZ) / 2;
  addBox(exteriorGroup, 0.2, cwH, cwLenZ, PLOT_BOUNDS.minX, cwH / 2, cwMidZ, mats.whiteWall, { collide: true }); // GREEN Left
  addBox(exteriorGroup, 0.2, cwH, cwLenZ, PLOT_BOUNDS.maxX, cwH / 2, cwMidZ, mats.whiteWall, { collide: true }); // BLUE Right
  addBox(exteriorGroup, PLOT_BOUNDS.maxX - PLOT_BOUNDS.minX, cwH, 0.2, 0, cwH / 2, PLOT_BOUNDS.minZ, mats.whiteWall, { collide: true }); // YELLOW Back

  // Front Compound Wall (RED, Z = pz(50)) with Carport Sliding Gate (X: 0..13) & "36" Stone Pillar
  addBox(exteriorGroup, ft(4), cwH, 0.2, px(-2), cwH / 2, pz(50), mats.whiteWall, { collide: true });
  addBox(exteriorGroup, ft(25), cwH, 0.22, px(27.5), cwH / 2, pz(50), mats.charcoalStone, { collide: true });
  addBox(exteriorGroup, ft(8), cwH + 0.1, 0.26, px(19.5), cwH / 2, pz(50), mats.walnutSlat, { collide: true });
  // House Number "36" Pillar at X=14.5'
  addBox(exteriorGroup, ft(2.2), cwH + ft(1.2), ft(1.2), px(14.5), (cwH + ft(1.2)) / 2, pz(50), mats.charcoalStone, { collide: true });
  addBox(exteriorGroup, ft(1.8), 0.04, 0.04, px(14.5), cwH + ft(1.2), pz(50.6), mats.ledWarm, { castShadow: false });

  // Interactive Walnut Sliding Gate (X: 0.5..12.5, Z = pz(50))
  const gateGroup = new THREE.Group();
  gateGroup.position.set(px(6.5), 0, pz(50));
  exteriorGroup.add(gateGroup);
  const gateLeaf = new THREE.Group();
  gateGroup.add(gateLeaf);
  const gateW = ft(12);
  addBox(gateLeaf, gateW, cwH, 0.06, 0, cwH / 2, 0, mats.blackMetal);
  const gateSlats: THREE.Mesh[] = [];
  for (let i = 0; i < 7; i++) {
    gateSlats.push(addBox(gateLeaf, gateW - 0.15, 0.11, 0.04, 0, 0.22 + i * 0.2, 0, mats.walnutWood));
  }
  const gateCol = addCol(px(0.5), px(12.5), 0, cwH + 0.3, pz(49.7), pz(50.3), true);
  const gateDoor: InteractiveDoor = {
    id: 'front_sliding_gate',
    label: 'Front Compound Sliding Gate',
    isOpen: false,
    meshes: gateSlats,
    collider: gateCol,
    toggle() {
      this.isOpen = !this.isOpen;
      this.collider.enabled = !this.isOpen;
    },
    update: (() => {
      let p = 0;
      return (dt: number) => {
        p += ((gateDoor.isOpen ? 1 : 0) - p) * Math.min(1, dt * 5);
        gateLeaf.position.x = p * gateW * 0.92;
      };
    })()
  };
  gateSlats.forEach((m) => (m.userData.door = gateDoor));
  doors.push(gateDoor);

  // Exterior Charcoal Stone Accent Towers & Walnut Louver Screens (per Image 8 & Image 10)
  // Front-Right (RED-BLUE) Stone Tower
  addBox(exteriorGroup, ft(3.2), ROOF_Y + ft(1.5), ft(2.2), px(34.5), (ROOF_Y + ft(1.5)) / 2, pz(39.8), mats.charcoalStone);
  addBox(exteriorGroup, 0.04, ROOF_Y, 0.04, px(34.5), ROOF_Y / 2, pz(41.0), mats.ledWarm, { castShadow: false });
  // Vertical walnut louvers on front & sides
  addBox(exteriorGroup, ft(4.5), ft(10), 0.12, px(15.5), ft(5.5), pz(42.2), mats.walnutSlat);
  addBox(exteriorGroup, 0.12, ROOF_Y, ft(4.2), px(-0.15), ROOF_Y / 2, pz(18), mats.walnutSlat); // GREEN side walnut band
  addBox(exteriorGroup, 0.12, ROOF_Y, ft(4.2), px(36.15), ROOF_Y / 2, pz(24), mats.walnutSlat); // BLUE side walnut band

  // Landscaping Palms around perimeter
  [[-2, 46], [38, 46], [38, 22], [-2, 12], [38, 2], [-2, 2]].forEach(([fx, fz]) => {
    addPlant(exteriorGroup, px(fx), 0, pz(fz), 1.4, mats.charcoalStone);
  });

  // ========================
  // 2. GROUND FLOOR SLAB & ROOM HIGHLIGHT PADS
  // ========================
  addBox(groundFloorGroup, ft(36.4), ft(0.75), ft(42.4), px(18), -ft(0.375), pz(21), mats.marbleFloor, { castShadow: false });
  addCol(px(-0.2), px(36.2), -0.5, 0, pz(-0.2), pz(42.2), true);

  ROOMS_36X42.forEach((r) => {
    const rw = ft(r.x2Ft - r.x1Ft);
    const rd = ft(r.z2Ft - r.z1Ft);
    const rMat = new THREE.MeshBasicMaterial({ color: 0xf2b76b, transparent: true, opacity: 0.0, depthWrite: false });
    const pad = new THREE.Mesh(new THREE.PlaneGeometry(rw - 0.15, rd - 0.15), rMat);
    pad.rotation.x = -Math.PI / 2;
    pad.position.set(px((r.x1Ft + r.x2Ft) / 2), (r.floor === 1 ? FF_Y : GF_Y) + 0.025, pz((r.z1Ft + r.z2Ft) / 2));
    pad.userData.roomId = r.id;
    (r.floor === 1 ? firstFloorGroup : groundFloorGroup).add(pad);
    roomMeshes[r.id] = pad;
  });

  // ========================
  // 3. GROUND FLOOR WALLS (GROUPED FOR INDIVIDUAL HIDE/SHOW!)
  // ========================
  // A. BACK WALL (YELLOW, Z = 0, X: 0..36): Master Window (X=8.5), Bath Frosted Window (X=21), Room 2 Window (X=30.5)
  addWallFt(wallGroups.wall_yellow_back, 0, 0, 36, 0, GF_Y, GF_H_FT, mats.whiteWall, [
    { offsetFt: 8.5, widthFt: 6.5, bottomFt: 1.5, topFt: 8.5 },
    { offsetFt: 21.0, widthFt: 4.0, bottomFt: 5.5, topFt: 8.5 },
    { offsetFt: 30.5, widthFt: 5.5, bottomFt: 2.0, topFt: 8.5 }
  ]);
  addWindowFt(wallGroups.wall_yellow_back, 8.5, 0, GF_Y, 1.5, 8.5, 6.5, 'x');
  addWindowFt(wallGroups.wall_yellow_back, 21.0, 0, GF_Y, 5.5, 8.5, 4.0, 'x');
  addWindowFt(wallGroups.wall_yellow_back, 30.5, 0, GF_Y, 2.0, 8.5, 5.5, 'x');

  // B. LEFT WALL (GREEN, X = 0, Z: 0..42): Master Window (Z=8), Sitout OPEN (Z: 16..31), Carport OPEN (Z: 31..42 with corner column)
  addWallFt(wallGroups.wall_green_left, 0, 0, 0, 16, GF_Y, GF_H_FT, mats.whiteWall, [
    { offsetFt: 8.0, widthFt: 6.5, bottomFt: 1.5, topFt: 8.5 }
  ]);
  addWindowFt(wallGroups.wall_green_left, 0, 8.0, GF_Y, 1.5, 8.5, 6.5, 'z');
  // Carport front-left structural pillar (keeps Left side open as in Image 7 View 3!)
  addBox(wallGroups.wall_green_left, ft(1.1), ft(GF_H_FT), ft(1.1), px(0.55), ft(GF_H_FT / 2), pz(41.45), mats.charcoalStone, { collide: true });

  // C. RIGHT WALL (BLUE, X = 36, Z: 0..42): Bed 2 Window (Z=6.5), Hall Stair Window (Z=23), Dining Window (Z=36.5)
  addWallFt(wallGroups.wall_blue_right, 36, 0, 36, 42, GF_Y, GF_H_FT, mats.whiteWall, [
    { offsetFt: 6.5, widthFt: 5.0, bottomFt: 2.0, topFt: 8.5 },
    { offsetFt: 23.0, widthFt: 5.0, bottomFt: 2.5, topFt: 9.0 },
    { offsetFt: 36.5, widthFt: 5.5, bottomFt: 2.5, topFt: 8.5 }
  ]);
  addWindowFt(wallGroups.wall_blue_right, 36, 6.5, GF_Y, 2.0, 8.5, 5.0, 'z');
  addWindowFt(wallGroups.wall_blue_right, 36, 23.0, GF_Y, 2.5, 9.0, 5.0, 'z');
  addWindowFt(wallGroups.wall_blue_right, 36, 36.5, GF_Y, 2.5, 8.5, 5.5, 'z');

  // D. FRONT WALL (RED, Z = 42, X: 0..36): Car Parking OPEN (X: 0..12), Kitchen Sink Window (X=18), Dining Window (X=30)
  addWallFt(wallGroups.wall_red_front, 12, 42, 36, 42, GF_Y, GF_H_FT, mats.whiteWall, [
    { offsetFt: 6.0, widthFt: 6.0, bottomFt: 3.5, topFt: 8.0 }, // Kitchen sink window at X=18
    { offsetFt: 18.0, widthFt: 6.0, bottomFt: 2.0, topFt: 8.5 } // Dining front window at X=30
  ]);
  addWindowFt(wallGroups.wall_red_front, 18.0, 42, GF_Y, 3.5, 8.0, 6.0, 'x');
  addWindowFt(wallGroups.wall_red_front, 30.0, 42, GF_Y, 2.0, 8.5, 6.0, 'x');

  // E. GROUND FLOOR INTERIOR PARTITIONS
  const gfInt = wallGroups.wall_gf_interior;
  // 1) Master Bedroom <-> Attached Bath (X = 17, Z: 0..16): ONE wooden door from Master at Z=13.5 (NO hall door!)
  addWallFt(gfInt, 17, 0, 17, 16, GF_Y, GF_H_FT, mats.beigeWall, [
    { offsetFt: 13.5, widthFt: 3.0, bottomFt: 0, topFt: 7.5 }
  ]);
  addDoorFt(gfInt, 'master_bath_door', 'Master Bathroom Door (Private)', 17, 13.5, GF_Y, 3.0, 'z', -1);

  // 2) Attached Bath <-> Bedroom 2 (X = 25, Z: 0..16): SOLID (NO hall door into Bath!)
  addWallFt(gfInt, 25, 0, 25, 16, GF_Y, GF_H_FT, mats.beigeWall);

  // 3) Back Row <-> Hall/Sitout Wall:
  // Master & Bath South wall (Z = 16, X: 0..25): Master Door at X=14 (NO door on X: 17..25!)
  addWallFt(gfInt, 0, 16, 25, 16, GF_Y, GF_H_FT, mats.beigeWall, [
    { offsetFt: 14.0, widthFt: 3.5, bottomFt: 0, topFt: 7.5 }
  ]);
  addDoorFt(gfInt, 'master_hall_door', 'Master Bedroom Door', 14.0, 16, GF_Y, 3.5, 'x', -1);

  // Bedroom 2 South wall (Z = 13, X: 25..36) — exact 11' x 13' interior, door at X=27.5
  addWallFt(gfInt, 25, 13, 36, 13, GF_Y, GF_H_FT, mats.beigeWall, [
    { offsetFt: 2.5, widthFt: 3.2, bottomFt: 0, topFt: 7.5 }
  ]);
  addDoorFt(gfInt, 'room2_door', 'Bedroom 2 Door', 27.5, 13, GF_Y, 3.2, 'x', -1);

  // 4) Sitout <-> Hall Solid Wall (X = 7, Z: 16..31) with ONE wooden door (Z=25.5), NO glass doors!
  addWallFt(gfInt, 7, 16, 7, 31, GF_Y, GF_H_FT, mats.beigeWall, [
    { offsetFt: 9.5, widthFt: 3.5, bottomFt: 0, topFt: 7.5 }
  ]);
  addDoorFt(gfInt, 'sitout_main_door', 'Sitout Wooden Entry Door', 7, 25.5, GF_Y, 3.5, 'z', 1);

  // 5) Hall <-> Front Row (Car Parking / Kitchen / Dining) Wall (Z = 31, X: 7..36)
  // Car Parking rear wall solid (X: 7..12), Kitchen Door at X=14.2, Dining Wide Arch at X=26.8
  addWallFt(gfInt, 7, 31, 36, 31, GF_Y, GF_H_FT, mats.beigeWall, [
    { offsetFt: 7.2, widthFt: 3.2, bottomFt: 0, topFt: 7.5 }, // Kitchen door
    { offsetFt: 19.8, widthFt: 5.5, bottomFt: 0, topFt: 8.2 } // Open Dining passage
  ]);
  addDoorFt(gfInt, 'kitchen_door', 'Kitchen Wooden Door', 14.2, 31, GF_Y, 3.2, 'x', 1);

  // 6) Car Parking <-> Kitchen Divider (X = 12, Z: 31..42): solid wall, NO invented doors
  addWallFt(gfInt, 12, 31, 12, 42, GF_Y, GF_H_FT, mats.charcoalMatte);
  // 7) Kitchen <-> Dining Divider (X = 24, Z: 31..42) with pass-through doorway (Image 4 View 4!)
  addWallFt(gfInt, 24, 31, 24, 42, GF_Y, GF_H_FT, mats.beigeWall, [
    { offsetFt: 4.5, widthFt: 3.4, bottomFt: 0, topFt: 7.8 }
  ]);

  // ========================
  // 4. GROUND FLOOR INTERIORS & STAIRCASE
  // ========================
  // MASTER BEDROOM (X: 0..17, Z: 0..16) — Image 6
  addLight(groundFloorGroup, px(8.5), ft(9.5), pz(8), 1.8, 9.5);
  addBox(groundFloorGroup, ft(11), ft(9.5), 0.04, px(8.5), ft(4.8), pz(0.42), mats.walnutSlat);
  addBox(groundFloorGroup, ft(6.5), ft(9.5), 0.06, px(8.5), ft(4.8), pz(0.46), mats.featureMarble);
  addBox(groundFloorGroup, ft(10), ft(7.2), 0.03, px(8.5), ft(3.8), pz(4.5), mats.rug, { castShadow: false });
  addBox(groundFloorGroup, ft(6.8), ft(1.4), ft(7.2), px(8.5), ft(0.7), pz(4.2), mats.creamFabric, { rounded: true, collide: true });
  addBox(groundFloorGroup, ft(6.4), ft(3.8), ft(0.45), px(8.5), ft(1.9), pz(0.75), mats.taupeFabric, { rounded: true });
  addBox(groundFloorGroup, ft(5.4), ft(1.4), ft(1.8), px(8.5), ft(0.7), pz(8.6), mats.taupeFabric, { rounded: true }); // Bench
  // TV & Wardrobe opposite (Z=15.4)
  addBox(groundFloorGroup, ft(6.2), ft(1.0), ft(1.4), px(6.5), ft(0.5), pz(15.1), mats.charcoalMatte);
  addBox(groundFloorGroup, ft(5.2), ft(2.9), 0.06, px(6.5), ft(4.8), pz(15.55), mats.tvScreen);
  addBox(groundFloorGroup, ft(5.0), ft(9.0), ft(1.9), px(2.8), ft(4.5), pz(14.8), mats.charcoalMatte, { collide: true });
  // Lounge chair near window (X=2.2, Z=8)
  addBox(groundFloorGroup, ft(2.4), ft(2.0), ft(2.4), px(2.2), ft(1.0), pz(7.8), mats.taupeFabric, { rounded: true });

  // ATTACHED BATHROOM (X: 17..25, Z: 0..16) — Image 5
  addLight(groundFloorGroup, px(21), ft(9.5), pz(8), 1.6, 7.5);
  addBox(groundFloorGroup, ft(7.4), ft(10.2), 0.03, px(21), ft(5.1), pz(0.4), mats.darkMarble);
  addBox(groundFloorGroup, 0.03, ft(8.2), ft(5.5), px(20.8), ft(4.1), pz(3.2), mats.glass, { castShadow: false }); // Shower glass
  addBox(groundFloorGroup, ft(5.0), ft(1.2), ft(1.7), px(24.0), ft(2.4), pz(11.5), mats.walnutSlat); // Floating vanity
  addBox(groundFloorGroup, ft(1.7), ft(0.5), ft(2.2), px(24.0), ft(3.2), pz(11.5), mats.ceramicWhite, { rounded: true });
  addBox(groundFloorGroup, 0.04, ft(2.8), ft(4.2), px(24.6), ft(5.4), pz(11.5), mats.mirror);
  addBox(groundFloorGroup, ft(1.7), ft(1.2), ft(1.3), px(23.8), ft(1.1), pz(7.2), mats.ceramicWhite, { rounded: true }); // Wall WC

  // BEDROOM 2 (X: 25..36, Z: 0..13) — Image 2
  addLight(groundFloorGroup, px(30.5), ft(9.5), pz(6.5), 1.5, 7.5);
  addBox(groundFloorGroup, ft(9.2), ft(9.5), 0.04, px(30.5), ft(4.8), pz(0.42), mats.walnutSlat);
  addBox(groundFloorGroup, ft(5.8), ft(1.3), ft(6.8), px(30.5), ft(0.65), pz(3.9), mats.charcoalFabric, { rounded: true, collide: true });
  addBox(groundFloorGroup, ft(6.5), ft(8.8), ft(1.8), px(32.2), ft(4.4), pz(11.8), mats.charcoalMatte, { collide: true }); // Wardrobe
  addBox(groundFloorGroup, ft(1.8), ft(2.4), ft(4.2), px(26.2), ft(1.2), pz(6.5), mats.walnutWood, { collide: true }); // Study desk

  // SITOUT (X: 0..7, Z: 16..34) — Image B (Walnut Slat Ceiling, Charcoal Stone Back, 2 Chairs, Lantern Table, Art + Door LED)
  addLight(groundFloorGroup, px(3.5), ft(9.6), pz(24.0), 1.6, 8.0);
  addBox(groundFloorGroup, ft(7.2), ft(0.4), ft(3.0), px(3.5), ft(0.15), pz(32.5), mats.terraceTile); // 3' front step porch
  // Walnut slat ceiling & glowing perimeter LED cove
  addBox(groundFloorGroup, ft(7.0), 0.05, ft(15.0), px(3.5), ft(10.6), pz(23.5), mats.walnutSlat, { castShadow: false });
  addBox(groundFloorGroup, ft(6.6), 0.025, 0.03, px(3.5), ft(10.56), pz(16.4), mats.ledWarm, { castShadow: false });
  addBox(groundFloorGroup, ft(6.6), 0.025, 0.03, px(3.5), ft(10.56), pz(30.8), mats.ledWarm, { castShadow: false });
  addBox(groundFloorGroup, 0.03, 0.025, ft(14.4), px(0.25), ft(10.56), pz(23.5), mats.ledWarm, { castShadow: false });
  addBox(groundFloorGroup, 0.03, 0.025, ft(14.4), px(6.75), ft(10.56), pz(23.5), mats.ledWarm, { castShadow: false });
  // Charcoal stone accent on Sitout Back wall (Z=16.35) + black sconces
  addBox(groundFloorGroup, ft(6.6), ft(10.4), 0.05, px(3.5), ft(5.2), pz(16.38), mats.charcoalStone);
  addBox(groundFloorGroup, 0.1, 0.22, 0.1, px(1.5), ft(6.0), pz(16.45), mats.blackMetal);
  addBox(groundFloorGroup, 0.08, 0.04, 0.08, px(1.5), ft(6.4), pz(16.45), mats.ledWarm, { castShadow: false });
  addBox(groundFloorGroup, 0.1, 0.22, 0.1, px(5.5), ft(6.0), pz(16.45), mats.blackMetal);
  addBox(groundFloorGroup, 0.08, 0.04, 0.08, px(5.5), ft(6.4), pz(16.45), mats.ledWarm, { castShadow: false });
  // Framed mountain art & LED trim next to wooden entrance door on Right solid wall (X=6.65)
  addBox(groundFloorGroup, 0.03, ft(2.6), ft(3.8), px(6.65), ft(5.5), pz(20.5), mats.artMountain);
  addBox(groundFloorGroup, 0.02, ft(7.5), 0.03, px(6.66), ft(3.75), pz(23.65), mats.ledWarm, { castShadow: false });
  // 2 Teak & Cream Lounge Chairs + Round Coffee Table with Lantern + 2 Plants
  addBox(groundFloorGroup, ft(2.3), ft(1.8), ft(2.3), px(3.5), ft(0.9), pz(19.2), mats.creamFabric, { rounded: true });
  addBox(groundFloorGroup, ft(2.3), ft(1.8), ft(2.3), px(3.5), ft(0.9), pz(27.8), mats.creamFabric, { rounded: true });
  const sitTable = new THREE.Mesh(new THREE.CylinderGeometry(ft(1.3), ft(1.3), ft(1.4), 22), mats.walnutWood);
  sitTable.position.set(px(3.5), ft(0.7), pz(23.5));
  groundFloorGroup.add(sitTable);
  const sitLantern = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.18, 12), mats.ledBright);
  sitLantern.position.set(px(3.5), ft(1.65), pz(23.5));
  groundFloorGroup.add(sitLantern);
  addPlant(groundFloorGroup, px(1.3), 0, pz(17.5), 0.9);
  addPlant(groundFloorGroup, px(1.3), 0, pz(29.8), 0.9);

  // HALL / LIVING (X: 7..36, Z: 16..31) — Image A (Dual-Ring Chandelier, Tray Cove, TV Feature Wall, Straight Stair + Pebble Planter)
  addLight(groundFloorGroup, px(16.5), ft(9.6), pz(23.5), 2.2, 12.0);
  // Tray ceiling perimeter warm LED cove
  addBox(groundFloorGroup, ft(20), 0.03, 0.04, px(18), ft(10.75), pz(17.2), mats.ledWarm, { castShadow: false });
  addBox(groundFloorGroup, ft(20), 0.03, 0.04, px(18), ft(10.75), pz(29.8), mats.ledWarm, { castShadow: false });
  addBox(groundFloorGroup, 0.04, 0.03, ft(12.6), px(8), ft(10.75), pz(23.5), mats.ledWarm, { castShadow: false });
  addBox(groundFloorGroup, 0.04, 0.03, ft(12.6), px(28), ft(10.75), pz(23.5), mats.ledWarm, { castShadow: false });
  // Dual-Ring LED Chandelier over Living Zone
  const hallCh = new THREE.Group();
  hallCh.position.set(px(16.5), ft(9.0), pz(23.5));
  groundFloorGroup.add(hallCh);
  hallCh.add(new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, ft(2.0), 8), mats.blackMetal).translateY(ft(1.0)));
  hallCh.add(new THREE.Mesh(new THREE.TorusGeometry(ft(2.2), 0.024, 12, 42), mats.ledBright).rotateX(Math.PI / 2));
  hallCh.add(new THREE.Mesh(new THREE.TorusGeometry(ft(1.5), 0.02, 12, 36), mats.ledBright).rotateX(Math.PI / 2).translateY(-0.18));

  // L-Sofa, Rug, Marble Coffee Table & Framed Mountain Art
  addBox(groundFloorGroup, ft(11.5), 0.02, ft(8.5), px(16.5), 0.01, pz(23.5), mats.rug, { castShadow: false });
  addBox(groundFloorGroup, ft(9.5), ft(1.3), ft(3.0), px(16.5), ft(0.65), pz(28.5), mats.creamFabric, { rounded: true, collide: true });
  addBox(groundFloorGroup, ft(3.0), ft(1.3), ft(7.5), px(11.2), ft(0.65), pz(24.8), mats.creamFabric, { rounded: true, collide: true });
  addBox(groundFloorGroup, ft(4.2), ft(1.1), ft(2.6), px(16.5), ft(0.55), pz(24.2), mats.featureMarble, { rounded: true });
  addBox(groundFloorGroup, ft(4.2), ft(2.8), 0.03, px(16.5), ft(5.6), pz(30.55), mats.artMountain);

  // TV Feature Wall on Z=16.4' (X: 16.5..25.5, backing onto Bathroom — View 2!)
  addBox(groundFloorGroup, ft(5.6), ft(9.6), 0.05, px(21.0), ft(4.8), pz(16.42), mats.featureMarble);
  addBox(groundFloorGroup, ft(1.8), ft(9.6), 0.05, px(17.2), ft(4.8), pz(16.42), mats.walnutSlat);
  addBox(groundFloorGroup, ft(1.8), ft(9.6), 0.05, px(24.8), ft(4.8), pz(16.42), mats.walnutSlat);
  addBox(groundFloorGroup, 0.03, ft(9.2), 0.03, px(18.15), ft(4.8), pz(16.46), mats.ledWarm, { castShadow: false });
  addBox(groundFloorGroup, 0.03, ft(9.2), 0.03, px(23.85), ft(4.8), pz(16.46), mats.ledWarm, { castShadow: false });
  addBox(groundFloorGroup, ft(9.2), ft(1.0), ft(1.4), px(21.0), ft(1.5), pz(17.0), mats.charcoalMatte);
  addBox(groundFloorGroup, ft(9.0), 0.02, 0.04, px(21.0), ft(0.98), pz(17.0), mats.ledWarm, { castShadow: false });
  addBox(groundFloorGroup, ft(5.6), ft(3.1), 0.06, px(21.0), ft(5.2), pz(16.52), mats.tvScreen);
  addPlant(groundFloorGroup, px(25.8), 0, pz(17.4), 0.9);

  // STRAIGHT STAIRCASE ON BLUE (RIGHT) SIDE + UNDER-STAIR PEBBLE GARDEN (Image A View 1 & View 4!)
  buildStraightHallStaircase();

  // CAR PARKING (X: 0..12, Z: 31..42) — Image 7
  addLight(groundFloorGroup, px(6), ft(9.8), pz(36.5), 1.6, 8.5);
  addBox(groundFloorGroup, ft(12), ft(0.25), ft(11), px(6), ft(10.8), pz(36.5), mats.ceiling);
  // Square LED rectangle on carport ceiling
  addBox(groundFloorGroup, ft(8), 0.03, 0.05, px(6), ft(10.65), pz(33.5), mats.ledWarm, { castShadow: false });
  addBox(groundFloorGroup, ft(8), 0.03, 0.05, px(6), ft(10.65), pz(39.5), mats.ledWarm, { castShadow: false });
  addBox(groundFloorGroup, 0.05, 0.03, ft(6), px(2), ft(10.65), pz(36.5), mats.ledWarm, { castShadow: false });
  addBox(groundFloorGroup, 0.05, 0.03, ft(6), px(10), ft(10.65), pz(36.5), mats.ledWarm, { castShadow: false });
  // SUV parked in bay
  addBox(groundFloorGroup, ft(6.2), ft(1.9), ft(13.8), px(6.0), ft(1.65), pz(37.2), mats.carPaint, { rounded: true, radius: 0.16 });
  addBox(groundFloorGroup, ft(5.3), ft(1.5), ft(7.2), px(6.0), ft(3.2), pz(36.5), mats.smokedGlass, { rounded: true, radius: 0.12 });
  addBox(groundFloorGroup, ft(5.4), ft(0.2), 0.04, px(6.0), ft(2.2), pz(44.1), mats.ledBright, { castShadow: false });

  // KITCHEN (X: 12..24, Z: 31..42) — Image 3
  addLight(groundFloorGroup, px(18), ft(9.5), pz(36.5), 1.7, 7.5);
  addBox(groundFloorGroup, ft(11.0), ft(2.9), ft(2.0), px(18.0), ft(1.45), pz(40.7), mats.charcoalMatte, { collide: true }); // Front sink base
  addBox(groundFloorGroup, ft(11.2), ft(0.15), ft(2.1), px(18.0), ft(2.95), pz(40.7), mats.quartz);
  addBox(groundFloorGroup, ft(2.0), ft(2.9), ft(8.5), px(22.7), ft(1.45), pz(36.2), mats.charcoalMatte, { collide: true }); // Cooktop run
  addBox(groundFloorGroup, ft(1.5), ft(2.8), ft(3.0), px(22.9), ft(8.4), pz(36.5), mats.blackMetal); // Chimney hood
  addBox(groundFloorGroup, ft(3.2), ft(7.2), ft(2.4), px(13.8), ft(3.6), pz(39.8), mats.steel, { collide: true }); // Fridge

  // DINING ROOM (X: 24..36, Z: 31..42) — Image 4
  addLight(groundFloorGroup, px(30), ft(9.5), pz(36.5), 1.8, 8.0);
  addBox(groundFloorGroup, ft(6.2), ft(0.2), ft(3.4), px(30), ft(2.5), pz(36.5), mats.quartz, { rounded: true, collide: true });
  const diningRing = new THREE.Mesh(new THREE.TorusGeometry(ft(2.1), 0.025, 12, 36), mats.ledBright);
  diningRing.rotation.x = Math.PI / 2;
  diningRing.position.set(px(30), ft(7.8), pz(36.5));
  groundFloorGroup.add(diningRing);
  addBox(groundFloorGroup, ft(8.0), ft(7.5), ft(1.5), px(31.5), ft(3.75), pz(40.9), mats.charcoalMatte); // Crockery unit

  // ========================
  // 5. FIRST FLOOR (1 BEDROOM 17x16 + OPEN TERRACE) — Image 9 & Image 10
  // ========================
  // FF Slabs leaving Straight Stairwell Opening (X: 30.6..35.8, Z: 16.5..29.5) open!
  addBox(firstFloorGroup, ft(30.6), ft(SLAB_T_FT), ft(42.4), px(15.3), FF_Y - ft(SLAB_T_FT / 2), pz(21), mats.terraceTile, { collide: true, castShadow: false });
  addBox(firstFloorGroup, ft(5.8), ft(SLAB_T_FT), ft(16.7), px(33.3), FF_Y - ft(SLAB_T_FT / 2), pz(8.15), mats.terraceTile, { collide: true, castShadow: false });
  addBox(firstFloorGroup, ft(5.8), ft(SLAB_T_FT), ft(12.9), px(33.3), FF_Y - ft(SLAB_T_FT / 2), pz(35.75), mats.terraceTile, { collide: true, castShadow: false });

  // Stairwell guard railing on First Floor around X: 30.6..35.8, Z: 16.5..29.5
  addBox(firstFloorGroup, 0.04, ft(3.2), ft(13.0), px(30.5), FF_Y + ft(1.6), pz(23.0), mats.glass, { castShadow: false });
  addBox(firstFloorGroup, 0.06, 0.06, ft(13.0), px(30.5), FF_Y + ft(3.25), pz(23.0), mats.blackMetal, { collide: true });
  addBox(firstFloorGroup, ft(5.4), ft(3.2), 0.04, px(33.2), FF_Y + ft(1.6), pz(29.5), mats.glass, { castShadow: false });
  addBox(firstFloorGroup, ft(5.4), 0.06, 0.06, px(33.2), FF_Y + ft(3.25), pz(29.5), mats.blackMetal, { collide: true });

  // First Floor Bedroom (X: 0..17, Z: 0..16 — aligned directly over GF Master Bedroom!)
  const ffWalls = wallGroups.wall_ff_walls;
  addWallFt(ffWalls, 0, 0, 17, 0, FF_Y, FF_H_FT, mats.whiteWall, [{ offsetFt: 8.5, widthFt: 6.0, bottomFt: 1.5, topFt: 8.5 }]);
  addWindowFt(ffWalls, 8.5, 0, FF_Y, 1.5, 8.5, 6.0, 'x');
  addWallFt(ffWalls, 0, 0, 0, 16, FF_Y, FF_H_FT, mats.whiteWall, [{ offsetFt: 8.0, widthFt: 6.0, bottomFt: 1.5, topFt: 8.5 }]);
  addWindowFt(ffWalls, 0, 8.0, FF_Y, 1.5, 8.5, 6.0, 'z');
  // East wall of 1F Bedroom (X=17, Z: 0..16) with door to Stair Landing / Open Terrace
  addWallFt(ffWalls, 17, 0, 17, 16, FF_Y, FF_H_FT, mats.beigeWall, [{ offsetFt: 12.0, widthFt: 3.5, bottomFt: 0, topFt: 7.5 }]);
  addDoorFt(ffWalls, 'ff_bed_door', '1F Bedroom Door', 17, 12.0, FF_Y, 3.5, 'z', -1);
  // South wall of 1F Bedroom (Z=16, X: 0..17) with wide Sliding Glass Terrace Door (Image 9 View 3!)
  addWallFt(ffWalls, 0, 16, 17, 16, FF_Y, FF_H_FT, mats.whiteWall, [{ offsetFt: 8.5, widthFt: 9.0, bottomFt: 0, topFt: 8.0 }]);
  addSliderFt(ffWalls, 'ff_terrace_slider', '1F Bedroom Terrace Slider', 8.5, 16, FF_Y, 9.0, 'x');

  // Stair Landing Roofed Head (X: 25..36, Z: 0..16) — matches Image 10 1F Plan
  addWallFt(ffWalls, 17, 0, 36, 0, FF_Y, FF_H_FT, mats.whiteWall, [{ offsetFt: 12, widthFt: 5.0, bottomFt: 2.0, topFt: 8.5 }]);
  addWindowFt(ffWalls, 29, 0, FF_Y, 2.0, 8.5, 5.0, 'x');
  addWallFt(ffWalls, 36, 0, 36, 16, FF_Y, FF_H_FT, mats.whiteWall);
  addWallFt(ffWalls, 17, 16, 36, 16, FF_Y, FF_H_FT, mats.whiteWall, [{ offsetFt: 6.5, widthFt: 8.0, bottomFt: 0, topFt: 8.0 }]);
  addSliderFt(ffWalls, 'ff_lobby_slider', 'Upper Hall to Terrace Door', 23.5, 16, FF_Y, 8.0, 'x');

  // 1F Bedroom Furnishings
  addLight(firstFloorGroup, px(8.5), FF_Y + ft(9.5), pz(8), 1.8, 9.5);
  addBox(firstFloorGroup, ft(10), ft(9.5), 0.04, px(8.5), FF_Y + ft(4.8), pz(0.42), mats.walnutSlat);
  addBox(firstFloorGroup, ft(6.8), ft(1.4), ft(7.0), px(8.5), FF_Y + ft(0.7), pz(4.2), mats.creamFabric, { rounded: true, collide: true });
  addBox(firstFloorGroup, ft(2.0), ft(9.0), ft(8.5), px(1.4), FF_Y + ft(4.5), pz(8.0), mats.smokedGlass);

  // Open Terrace Parapet & Frameless Glass Balustrade (Front RED Z=42, GREEN Left X=0, BLUE Right X=36)
  addBox(ffWalls, ft(36), ft(1.2), 0.16, px(18), FF_Y + ft(0.6), pz(41.9), mats.whiteWall, { collide: true });
  addBox(ffWalls, ft(36), ft(2.2), 0.03, px(18), FF_Y + ft(2.3), pz(41.9), mats.glass, { castShadow: false });
  addBox(ffWalls, ft(36), 0.05, 0.06, px(18), FF_Y + ft(3.4), pz(41.9), mats.blackMetal);
  addBox(ffWalls, 0.16, ft(3.3), ft(26), px(0.08), FF_Y + ft(1.65), pz(29), mats.whiteWall, { collide: true });
  addBox(ffWalls, 0.16, ft(3.3), ft(26), px(35.92), FF_Y + ft(1.65), pz(29), mats.whiteWall, { collide: true });

  // Open Terrace Outdoor Lounge Sofa + Coffee Table + Planters
  addBox(firstFloorGroup, ft(8.5), ft(1.3), ft(2.8), px(9.0), FF_Y + ft(0.65), pz(26.5), mats.creamFabric, { rounded: true, collide: true });
  addBox(firstFloorGroup, ft(2.8), ft(1.3), ft(6.5), px(11.8), FF_Y + ft(0.65), pz(29.8), mats.creamFabric, { rounded: true, collide: true });
  addBox(firstFloorGroup, ft(3.2), ft(1.1), ft(3.2), px(7.8), FF_Y + ft(0.55), pz(30.2), mats.walnutWood, { rounded: true });
  [3, 15, 27, 33].forEach((fx) => addPlant(firstFloorGroup, px(fx), FF_Y, pz(40.2), 0.9));

  // ========================
  // 6. ROOF GROUP (1F Roof + Walnut-Soffit Front Balcony Overhang)
  // ========================
  addBox(roofGroup, ft(36.6), ft(0.8), ft(16.6), px(18), ROOF_Y + ft(0.4), pz(8), mats.whiteWall);
  // Front Balcony Covered Canopy over Left-Center Terrace (X: 0..24, Z: 28..42 — matches Image 8/9/10!)
  addBox(roofGroup, ft(24.5), ft(0.75), ft(14.5), px(12.0), ROOF_Y + ft(0.35), pz(35.0), mats.whiteWall);
  addBox(roofGroup, ft(23.5), 0.04, ft(13.5), px(12.0), ROOF_Y - 0.02, pz(35.0), mats.walnutSlat, { castShadow: false });
  addBox(roofGroup, ft(23.5), 0.03, 0.04, px(12.0), ROOF_Y - 0.02, pz(41.9), mats.ledWarm, { castShadow: false });
  addLight(roofGroup, px(10), ROOF_Y - 0.45, pz(36), 1.4, 9.0);

  // ========================
  // 7. 3D ORIENTATION MARKERS & FOOT/INCH DIMENSION RULERS
  // ========================
  buildOrientationAndDimensions();

  function buildStraightHallStaircase() {
    // Straight single-flight staircase on BLUE (Right) side (X: 30.8'..35.4') rising from Z=29.5' (GF) North to Z=16.8' (FF_Y)!
    const steps = 16;
    const zStart = pz(29.5);
    const zEnd = pz(16.8);
    const run = Math.abs(zEnd - zStart);
    const stepD = run / steps;

    for (let i = 0; i < steps; i++) {
      const sz = zStart - (i + 0.5) * stepD;
      const sy = ((i + 1) / steps) * FF_Y;
      addBox(groundFloorGroup, ft(4.5), 0.08, stepD + 0.03, px(33.1), sy - 0.04, sz, mats.featureMarble, { rounded: true });
      addBox(groundFloorGroup, ft(4.3), 0.022, 0.025, px(33.1), sy - 0.085, sz + stepD / 2, mats.ledWarm, { castShadow: false });
    }

    // Sloped glass & black metal handrail along West side of stairs (X=30.8')
    const slopeLen = Math.hypot(run, FF_Y);
    const slopeAng = Math.atan2(FF_Y, run);
    const railGroup = new THREE.Group();
    railGroup.position.set(px(30.8), FF_Y / 2, (zStart + zEnd) / 2);
    railGroup.rotation.x = slopeAng;
    groundFloorGroup.add(railGroup);
    addBox(railGroup, 0.03, 0.95, slopeLen, 0, 0.52, 0, mats.glass, { castShadow: false });
    addBox(railGroup, 0.05, 0.05, slopeLen + 0.1, 0, 1.0, 0, mats.blackMetal);

    // Walnut slat vertical accent flanking stair start & end
    addBox(groundFloorGroup, 0.05, ft(10.5), ft(1.4), px(30.7), ft(5.25), pz(17.0), mats.walnutSlat);

    // Illuminated White-Pebble Planter Bed directly under the upper staircase (Image A View 1 & View 4!)
    addBox(groundFloorGroup, ft(4.4), ft(0.75), ft(6.2), px(33.1), ft(0.375), pz(20.0), mats.charcoalMatte, { collide: true });
    addBox(groundFloorGroup, ft(4.1), 0.04, ft(5.9), px(33.1), ft(0.76), pz(20.0), mats.quartz, { castShadow: false });
    addBox(groundFloorGroup, ft(4.3), 0.02, 0.03, px(33.1), 0.04, pz(23.1), mats.ledWarm, { castShadow: false });
    [18.2, 20.0, 21.8].forEach((pzFt) => addPlant(groundFloorGroup, px(33.1), ft(0.78), pz(pzFt), 0.72));

    // Register walkable straight stair ramp for FPS!
    stairRamps.push({
      minX: px(30.8),
      maxX: px(35.5),
      minZ: pz(16.5),
      maxZ: pz(29.8),
      zStart: pz(29.5),
      zEnd: pz(16.8),
      yStart: GF_Y,
      yEnd: FF_Y
    });
  }

  function buildOrientationAndDimensions() {
    // Fixed Orientation Color Strips along outer plot ground:
    // RED = FRONT (+Z), GREEN = LEFT (-X), BLUE = RIGHT (+X), YELLOW = BACK (-Z)
    const addStripe = (w: number, d: number, x: number, z: number, hex: number) => {
      const m = new THREE.Mesh(
        new THREE.BoxGeometry(w, 0.06, d),
        new THREE.MeshBasicMaterial({ color: hex })
      );
      m.position.set(x, 0.04, z);
      dimensionGroup.add(m);
    };
    addStripe(ft(36), 0.14, px(18), pz(43.2), 0xff3b3b); // RED = FRONT
    addStripe(ft(36), 0.14, px(18), pz(-1.2), 0xffd633); // YELLOW = BACK
    addStripe(0.14, ft(42), px(-1.2), pz(21), 0x2fd662); // GREEN = LEFT
    addStripe(0.14, ft(42), px(37.2), pz(21), 0x3b8bff); // BLUE = RIGHT
  }

  return {
    rootGroup,
    exteriorGroup,
    groundFloorGroup,
    firstFloorGroup,
    roofGroup,
    dimensionGroup,
    wallGroups,
    roomMeshes,
    colliders,
    doors,
    stairRamps,
    lights,
    ledMaterials,
    dispose() {
      rootGroup.traverse((obj) => {
        if ((obj as THREE.Mesh).isMesh) {
          const mesh = obj as THREE.Mesh;
          mesh.geometry.dispose();
          if (Array.isArray(mesh.material)) mesh.material.forEach((m) => m.dispose());
          else mesh.material.dispose();
        }
      });
    }
  };
}
