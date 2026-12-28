import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import {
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
  STRUCTURAL_COLUMNS,
  PLINTH_BEAMS,
  FOUNDATION_DEPTH_FT,
  PLINTH_DEPTH_FT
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
  axis: 'x' | 'z' | 'flat';
  start: number;
  end: number;
  yStart: number;
  yEnd: number;
}

export interface House36x42BuildResult {
  rootGroup: THREE.Group;
  exteriorGroup: THREE.Group;
  exteriorPipesGroup: THREE.Group;
  foundationGroup: THREE.Group;
  groundFloorGroup: THREE.Group;
  firstFloorGroup: THREE.Group;
  roofGroup: THREE.Group;
  dimensionGroup: THREE.Group;
  spreadLabelsGroup: THREE.Group;
  pitCoverMesh: THREE.Mesh;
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
  const exteriorPipesGroup = new THREE.Group();
  const foundationGroup = new THREE.Group();
  const groundFloorGroup = new THREE.Group();
  const firstFloorGroup = new THREE.Group();
  const roofGroup = new THREE.Group();
  const dimensionGroup = new THREE.Group();
  const spreadLabelsGroup = new THREE.Group();
  spreadLabelsGroup.visible = false;

  rootGroup.add(
    exteriorGroup,
    exteriorPipesGroup,
    foundationGroup,
    groundFloorGroup,
    firstFloorGroup,
    roofGroup,
    dimensionGroup,
    spreadLabelsGroup
  );

  const wallGroups: Record<string, THREE.Group> = {
    wall_green_front: new THREE.Group(),
    wall_blue_back: new THREE.Group(),
    wall_yellow_left: new THREE.Group(),
    wall_red_right: new THREE.Group(),
    wall_gf_interior: new THREE.Group(),
    wall_ff_walls: new THREE.Group(),
    wall_compound: new THREE.Group()
  };
  exteriorGroup.add(wallGroups.wall_compound);
  groundFloorGroup.add(
    wallGroups.wall_green_front,
    wallGroups.wall_blue_back,
    wallGroups.wall_yellow_left,
    wallGroups.wall_red_right,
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
    darkTeak: new THREE.MeshStandardMaterial({ map: createWoodGrainTexture({ base: '#57331a', dark: '#2a1507' }), roughness: 0.42, metalness: 0.08 }),
    walnutWood: new THREE.MeshStandardMaterial({ map: createWoodGrainTexture({ base: '#6e4223', dark: '#3d220e' }), roughness: 0.44, metalness: 0.06 }),
    darkWood: new THREE.MeshStandardMaterial({ map: createWoodGrainTexture({ base: '#462916', dark: '#241207' }), roughness: 0.46, metalness: 0.08 }),
    marbleFloor: new THREE.MeshPhysicalMaterial({ map: lightMarbleTex, roughness: 0.16, metalness: 0.04, clearcoat: 0.55, clearcoatRoughness: 0.14 }),
    darkMarble: new THREE.MeshPhysicalMaterial({ map: darkMarbleTex, roughness: 0.18, metalness: 0.05, clearcoat: 0.6, clearcoatRoughness: 0.12 }),
    darkGranite: new THREE.MeshPhysicalMaterial({ map: darkMarbleTex, color: 0x3b3e44, roughness: 0.14, metalness: 0.08, clearcoat: 0.72, clearcoatRoughness: 0.1 }),
    featureMarble: new THREE.MeshPhysicalMaterial({ map: featureMarbleTex, roughness: 0.18, metalness: 0.05, clearcoat: 0.55, clearcoatRoughness: 0.14 }),
    terraceTile: new THREE.MeshStandardMaterial({ map: createMarbleTexture({ base: '#4d4c49', vein: '#696661', vein2: '#393836', tiles: 4, repeat: 4 }), roughness: 0.62, metalness: 0.05 }),
    charcoalMatte: new THREE.MeshPhysicalMaterial({ color: 0x323438, roughness: 0.36, metalness: 0.08, clearcoat: 0.25 }),
    blackMetal: new THREE.MeshStandardMaterial({ color: 0x1c1e22, roughness: 0.28, metalness: 0.85 }),
    steel: new THREE.MeshStandardMaterial({ color: 0x8e959c, roughness: 0.25, metalness: 0.88 }),
    glass: new THREE.MeshPhysicalMaterial({ color: 0xd0e7f5, transparent: true, opacity: 0.28, roughness: 0.05, metalness: 0.08, clearcoat: 1.0, depthWrite: false }),
    smokedGlass: new THREE.MeshPhysicalMaterial({ color: 0x241e19, transparent: true, opacity: 0.5, roughness: 0.08, metalness: 0.1, depthWrite: false }),
    mirror: new THREE.MeshStandardMaterial({ color: 0xe5ecf2, roughness: 0.04, metalness: 0.96 }),
    creamFabric: new THREE.MeshStandardMaterial({ color: 0xded5c8, roughness: 0.92 }),
    taupeFabric: new THREE.MeshStandardMaterial({ color: 0x8e8378, roughness: 0.92 }),
    charcoalFabric: new THREE.MeshStandardMaterial({ color: 0x45464a, roughness: 0.92 }),
    ceramicWhite: new THREE.MeshPhysicalMaterial({ color: 0xf8f6f2, roughness: 0.12, clearcoat: 0.8 }),
    roofWaterproof: new THREE.MeshStandardMaterial({ color: 0xe3dfd6, roughness: 0.72, metalness: 0.02 }),
    concrete: new THREE.MeshStandardMaterial({ color: 0xa4a7ad, roughness: 0.9, metalness: 0.04 }),
    valveRed: new THREE.MeshStandardMaterial({ color: 0xc22b2b, roughness: 0.35, metalness: 0.4 }),
    quartz: new THREE.MeshPhysicalMaterial({ color: 0xebe5dc, roughness: 0.16, clearcoat: 0.6 }),
    rug: new THREE.MeshStandardMaterial({ map: createRugTexture('#c8bfb0'), roughness: 0.96 }),
    tvScreen: new THREE.MeshPhysicalMaterial({ color: 0x0b0d11, roughness: 0.08, clearcoat: 0.95 }),
    artMountain: new THREE.MeshStandardMaterial({ map: createArtworkTexture('mountains'), roughness: 0.65 }),
    artBotanical: new THREE.MeshStandardMaterial({ map: createArtworkTexture('botanical'), roughness: 0.65 }),
    brass: new THREE.MeshStandardMaterial({ color: 0xd4ad6a, roughness: 0.25, metalness: 0.85 }),
    sheerCurtain: new THREE.MeshPhysicalMaterial({ color: 0xf6f1e7, transparent: true, opacity: 0.46, roughness: 0.85, side: THREE.DoubleSide }),
    paver: new THREE.MeshStandardMaterial({ map: createPaverTexture(5, 5), roughness: 0.72 }),
    asphalt: new THREE.MeshStandardMaterial({ map: createAsphaltTexture(8, 2), roughness: 0.88 }),
    grass: new THREE.MeshStandardMaterial({ map: createGrassTexture(10), roughness: 0.95 }),
    leaf: new THREE.MeshStandardMaterial({ color: 0x427536, roughness: 0.62, side: THREE.DoubleSide }),
    carPaint: new THREE.MeshPhysicalMaterial({ color: 0x181c23, roughness: 0.14, metalness: 0.75, clearcoat: 1.0 }),
    ledWarm: makeLed(0xffbe72, 1.55),
    ledBright: makeLed(0xffe2ba, 2.0)
  };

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

  const unitBoxGeo = new THREE.BoxGeometry(1, 1, 1);
  const plantPotGeo = new THREE.CylinderGeometry(0.18, 0.14, 0.34, 12);
  const bladeShape = new THREE.Shape();
  bladeShape.moveTo(0, 0);
  bladeShape.quadraticCurveTo(0.06, 0.28, 0.01, 0.58);
  bladeShape.quadraticCurveTo(-0.05, 0.28, 0, 0);
  const plantBladeGeo = new THREE.ShapeGeometry(bladeShape, 5);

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
      ? new RoundedBoxGeometry(w, h, d, 2, opts.radius ?? Math.min(w, h, d) * 0.14)
      : unitBoxGeo;
    const mesh = new THREE.Mesh(geo, mat);
    if (!opts.rounded) mesh.scale.set(w, h, d);
    mesh.position.set(x, y, z);
    mesh.castShadow = opts.castShadow ?? Math.max(w, h, d) >= 0.35;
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
    const pot = new THREE.Mesh(plantPotGeo, potMat);
    pot.position.y = 0.17;
    pot.castShadow = scale >= 0.9;
    g.add(pot);
    for (let i = 0; i < 7; i++) {
      const ang = (i / 7) * Math.PI * 2;
      const stem = new THREE.Group();
      stem.position.set(Math.cos(ang) * 0.04, 0.33, Math.sin(ang) * 0.04);
      stem.rotation.y = ang;
      stem.rotation.x = 0.4 + (i % 3) * 0.22;
      stem.add(new THREE.Mesh(plantBladeGeo, mats.leaf));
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
  // 1. EXTERIOR, GREEN FRONT ROAD, COMPOUND WALL & SLIDING GATE (Matches Image 10 Front View!)
  // ========================
  // Outer lawn strips frame the excavated house pit (-2..44 x -2..38); pitCoverMesh hides pit when viewing full/normal modes!
  const pitMinX = px(-2);
  const pitMaxX = px(44);
  const pitMinZ = pz(-2);
  const pitMaxZ = pz(38);
  const lawnExtent = 27;
  const addLawnStrip = (w: number, d: number, cx: number, cz: number) => {
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, 0.04, d), mats.grass);
    m.position.set(cx, -0.08, cz);
    m.receiveShadow = true;
    exteriorGroup.add(m);
  };
  addLawnStrip(lawnExtent * 2, pitMinZ + lawnExtent, 0, (-lawnExtent + pitMinZ) / 2); // North (-Z)
  addLawnStrip(lawnExtent * 2, lawnExtent - pitMaxZ, 0, (pitMaxZ + lawnExtent) / 2); // South (+Z)
  addLawnStrip(pitMinX + lawnExtent, pitMaxZ - pitMinZ, (-lawnExtent + pitMinX) / 2, (pitMinZ + pitMaxZ) / 2); // West (-X)
  addLawnStrip(lawnExtent - pitMaxX, pitMaxZ - pitMinZ, (pitMaxX + lawnExtent) / 2, (pitMinZ + pitMaxZ) / 2); // East (+X)

  const pitCoverMesh = new THREE.Mesh(new THREE.BoxGeometry(pitMaxX - pitMinX, 0.04, pitMaxZ - pitMinZ), mats.grass);
  pitCoverMesh.position.set((pitMinX + pitMaxX) / 2, -0.08, (pitMinZ + pitMaxZ) / 2);
  pitCoverMesh.receiveShadow = true;
  exteriorGroup.add(pitCoverMesh);

  // Front Road outside GREEN Compound Wall (+Z = pz(52))
  addBox(exteriorGroup, 26, 0.06, ft(14), 0, -0.07, pz(52), mats.asphalt, { castShadow: false });
  // Driveway Pavers outside Car Parking (xFt: 30..42, zFt: 36..46) + inside Car Parking moved to groundFloorGroup so Foundation pit opens cleanly!
  addBox(exteriorGroup, ft(13), 0.06, ft(10), px(36.5), -0.02, pz(41.0), mats.paver);
  addBox(groundFloorGroup, ft(13), 0.06, ft(12), px(36.5), -0.02, pz(30.0), mats.paver);
  // Sitout Front Entry Walkway (xFt: 16..30, zFt: 36..45)
  addBox(exteriorGroup, ft(13), 0.06, ft(9), px(23.5), -0.02, pz(40.5), mats.paver);

  // Compound Wall around 50' x 49' plot (toggled via wall_compound)
  const compWall = wallGroups.wall_compound;
  const cwH = ft(5.4);
  const cwLenZ = PLOT_BOUNDS.maxZ - PLOT_BOUNDS.minZ;
  const cwMidZ = (PLOT_BOUNDS.maxZ + PLOT_BOUNDS.minZ) / 2;
  addBox(compWall, 0.2, cwH, cwLenZ, PLOT_BOUNDS.minX, cwH / 2, cwMidZ, mats.whiteWall, { collide: true }); // YELLOW Left
  addBox(compWall, 0.2, cwH, cwLenZ, PLOT_BOUNDS.maxX, cwH / 2, cwMidZ, mats.whiteWall, { collide: true }); // RED Right
  addBox(compWall, PLOT_BOUNDS.maxX - PLOT_BOUNDS.minX, cwH, 0.2, 0, cwH / 2, PLOT_BOUNDS.minZ, mats.whiteWall, { collide: true }); // BLUE Back

  // Front Compound Wall (GREEN, zFt = 45): Walnut Louvers + Backlit Charcoal Stone Panel + Pier "36" + Pedestrian Gate + Sliding Gate
  const numCanvas = document.createElement('canvas');
  numCanvas.width = 256;
  numCanvas.height = 192;
  const nctx = numCanvas.getContext('2d')!;
  nctx.fillStyle = '#1f2126';
  nctx.fillRect(0, 0, 256, 192);
  nctx.strokeStyle = '#ffca82';
  nctx.lineWidth = 6;
  nctx.strokeRect(12, 12, 232, 168);
  nctx.fillStyle = '#ffd59a';
  nctx.font = '700 96px "Segoe UI", sans-serif';
  nctx.textAlign = 'center';
  nctx.textBaseline = 'middle';
  nctx.fillText('36', 128, 98);
  const plaqueTex = new THREE.CanvasTexture(numCanvas);
  plaqueTex.colorSpace = THREE.SRGBColorSpace;
  const plaqueMat = new THREE.MeshStandardMaterial({
    map: plaqueTex,
    emissive: 0xffb866,
    emissiveMap: plaqueTex,
    emissiveIntensity: 0.45,
    roughness: 0.35
  });

  // Left Designer Compound Wall (xFt: -4..19, zFt=45)
  addBox(compWall, ft(23), cwH, 0.24, px(7.5), cwH / 2, pz(45), mats.whiteWall, { collide: true });
  addBox(compWall, ft(23.4), 0.14, 0.38, px(7.5), cwH + 0.07, pz(45), mats.whiteWall); // White coping
  addBox(compWall, ft(6.8), cwH - 0.1, 0.3, px(1.9), cwH / 2, pz(45.02), mats.walnutSlat); // Walnut louver bay
  addBox(compWall, ft(13.0), cwH - 0.35, 0.28, px(12.0), cwH / 2, pz(45.04), mats.charcoalStone); // Stone panel
  addBox(compWall, ft(12.6), 0.04, 0.04, px(12.0), cwH - 0.16, pz(45.22), mats.ledWarm, { castShadow: false });
  // Street-front landscaped planter bed outside Left compound wall (xFt: -3.5..18.5, zFt=46.2)
  addBox(compWall, ft(22), ft(0.9), ft(2.0), px(7.5), ft(0.45), pz(46.2), mats.charcoalStone);
  [-1.5, 4.0, 9.5, 15.0].forEach((fx) => {
    addPlant(compWall, px(fx), ft(0.85), pz(46.2), 0.72);
    addBox(compWall, 0.09, 0.06, 0.09, px(fx + 2.2), ft(0.92), pz(46.3), mats.ledWarm, { castShadow: false });
  });

  // House Number "36" Signature Stone Pillar (xFt: 19..22, zFt=45)
  addBox(compWall, ft(3.0), cwH + ft(1.4), ft(1.4), px(20.5), (cwH + ft(1.4)) / 2, pz(45), mats.charcoalStone, { collide: true });
  addBox(compWall, ft(2.4), 0.05, 0.05, px(20.5), cwH + ft(1.4), pz(45.7), mats.ledWarm, { castShadow: false });
  addBox(compWall, ft(2.1), ft(1.55), 0.06, px(20.5), ft(4.1), pz(45.72), plaqueMat, { castShadow: false });

  // Matching Pedestrian Wicket Gate (xFt: 22..28.4) + Mid Stone Pier (xFt: 28.4..29.8)
  addBox(compWall, ft(6.4), cwH, 0.08, px(25.2), cwH / 2, pz(45), mats.blackMetal, { collide: true });
  for (let i = 0; i < 8; i++) {
    addBox(compWall, ft(6.0), 0.11, 0.12, px(25.2), 0.22 + i * 0.18, pz(45), mats.walnutWood);
  }
  addBox(compWall, ft(1.4), cwH + ft(0.8), ft(1.2), px(29.1), (cwH + ft(0.8)) / 2, pz(45), mats.charcoalStone, { collide: true });
  addBox(compWall, 0.1, 0.22, 0.08, px(29.1), ft(4.2), pz(45.62), mats.blackMetal);
  addBox(compWall, 0.08, 0.06, 0.06, px(29.1), ft(4.0), pz(45.62), mats.ledWarm, { castShadow: false });

  // Right Driveway End Pier (xFt: 42.6..46.0)
  addBox(compWall, ft(3.4), cwH + ft(0.8), ft(1.2), px(44.3), (cwH + ft(0.8)) / 2, pz(45), mats.charcoalStone, { collide: true });
  addBox(compWall, 0.1, 0.22, 0.08, px(43.2), ft(4.2), pz(45.62), mats.blackMetal);
  addBox(compWall, 0.08, 0.06, 0.06, px(43.2), ft(4.0), pz(45.62), mats.ledWarm, { castShadow: false });

  // Interactive Walnut & Steel Sliding Driveway Gate (xFt: 29.8..42.6, zFt=45)
  const gateGroup = new THREE.Group();
  gateGroup.position.set(px(36.2), 0, pz(45));
  compWall.add(gateGroup);
  const gateLeaf = new THREE.Group();
  gateGroup.add(gateLeaf);
  const gateW = ft(12.8);
  addBox(gateLeaf, gateW, cwH, 0.07, 0, cwH / 2, 0, mats.blackMetal);
  const gateSlats: THREE.Mesh[] = [];
  for (let i = 0; i < 8; i++) {
    gateSlats.push(addBox(gateLeaf, gateW - ft(2.8), 0.11, 0.09, ft(1.2), 0.22 + i * 0.18, 0, mats.walnutWood));
  }
  // Laser-cut modern vertical grille accent bay on left side of sliding gate
  for (let j = 0; j < 5; j++) {
    gateSlats.push(addBox(gateLeaf, 0.04, cwH - 0.16, 0.09, -gateW / 2 + ft(0.45 + j * 0.45), cwH / 2, 0, mats.blackMetal));
  }
  const gateCol = addCol(px(29.8), px(42.6), 0, cwH + 0.3, pz(44.7), pz(45.3), true);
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
        gateLeaf.position.x = -p * gateW * 0.92;
      };
    })()
  };
  gateSlats.forEach((m) => (m.userData.door = gateDoor));
  doors.push(gateDoor);

  // Exterior Charcoal Stone Tower split cleanly per floor level so Exploded / All-Floors-Top never leaves vertical spikes!
  addBox(groundFloorGroup, ft(3.6), FF_Y, ft(2.8), px(1.8), FF_Y / 2, pz(35.3), mats.charcoalStone);
  addBox(groundFloorGroup, 0.045, FF_Y, 0.045, px(1.8), FF_Y / 2, pz(36.74), mats.ledWarm, { castShadow: false });
  addBox(firstFloorGroup, ft(3.6), ROOF_Y - FF_Y, ft(2.8), px(1.8), (FF_Y + ROOF_Y) / 2, pz(35.3), mats.charcoalStone);
  addBox(firstFloorGroup, 0.045, ROOF_Y - FF_Y, 0.045, px(1.8), (FF_Y + ROOF_Y) / 2, pz(36.74), mats.ledWarm, { castShadow: false });
  addBox(roofGroup, ft(3.6), ft(2.4), ft(2.8), px(1.8), ROOF_Y + ft(1.2), pz(35.3), mats.charcoalStone);
  addBox(roofGroup, 0.045, ft(2.0), 0.045, px(1.8), ROOF_Y + ft(1.0), pz(36.74), mats.ledWarm, { castShadow: false });
  // Hollow 4-sided Dark Charcoal Window Projection Frames on Front (GREEN) keeping glass 100% transparent!
  const addWindowHood = (parent: THREE.Object3D, cxFt: number, baseY: number, wFt: number, bFt: number, tFt: number, depthFt = 0.65) => {
    const midY = baseY + ft((bFt + tFt) / 2);
    const hFt = tFt - bFt;
    const fT = 0.36;
    const zPos = pz(36.44);
    addBox(parent, ft(wFt + fT * 2), ft(fT), ft(depthFt), px(cxFt), baseY + ft(tFt + fT / 2), zPos, mats.charcoalMatte);
    addBox(parent, ft(wFt + fT * 2), ft(fT), ft(depthFt), px(cxFt), baseY + ft(bFt - fT / 2), zPos, mats.charcoalMatte);
    addBox(parent, ft(fT), ft(hFt + fT * 2), ft(depthFt), px(cxFt - (wFt + fT) / 2), midY, zPos, mats.charcoalMatte);
    addBox(parent, ft(fT), ft(hFt + fT * 2), ft(depthFt), px(cxFt + (wFt + fT) / 2), midY, zPos, mats.charcoalMatte);
  };
  addWindowHood(wallGroups.wall_green_front, 8.0, GF_Y, 6.5, 1.5, 8.5, 0.65);
  addWindowHood(wallGroups.wall_ff_walls, 8.0, FF_Y, 6.0, 1.5, 8.5, 0.68);
  addBox(wallGroups.wall_green_front, ft(4.0), ft(GF_H_FT), 0.14, px(13.8), ft(GF_H_FT / 2), pz(36.42), mats.darkTeak); // GF Dark Teak Feature Louver Panel

  // Reusable Tropical Sun-Shading Builder: Floating Off-White/Black-Alu Chajja + Concealed 3000K LED + Angled Dark Teak Vertical Fins
  const addWindowSunshade = (
    parent: THREE.Object3D,
    centerFt: number,
    wallFt: number,
    baseY: number,
    wFt: number,
    bFt: number,
    tFt: number,
    axis: 'x' | 'z',
    sideSign: 1 | -1,
    projFt = 2.4,
    finCount = 2
  ) => {
    const chajjaY = baseY + ft(tFt + 0.55);
    const finH = ft(tFt - bFt + 0.85);
    const finMidY = baseY + ft((bFt + tFt) / 2);
    const chOff = wallFt + sideSign * (0.36 + projFt / 2);
    const finPosFt = wallFt + sideSign * 0.85;

    if (axis === 'x') {
      // Floating horizontal chajja + matte black aluminium trim + teak soffit louvers + concealed 3000K LED
      addBox(parent, ft(wFt + 1.5), ft(0.18), ft(projFt), px(centerFt), chajjaY, pz(chOff), mats.whiteWall);
      addBox(parent, ft(wFt + 1.54), ft(0.2), 0.04, px(centerFt), chajjaY, pz(wallFt + sideSign * (0.36 + projFt)), mats.blackMetal);
      addBox(parent, ft(wFt + 1.2), 0.04, ft(projFt * 0.72), px(centerFt), chajjaY - ft(0.1), pz(chOff), mats.darkTeak);
      addBox(parent, ft(wFt + 1.1), 0.025, 0.03, px(centerFt), chajjaY - ft(0.11), pz(wallFt + sideSign * 0.48), mats.ledWarm, { castShadow: false });
      for (const dir of [-1, 1] as const) {
        for (let k = 0; k < finCount; k++) {
          const fx = px(centerFt + dir * (wFt / 2 + 0.52 + k * 0.42));
          const fin = addBox(parent, 0.07, finH, ft(1.05), fx, finMidY, pz(finPosFt), mats.darkTeak);
          fin.rotation.y = sideSign * dir * 0.48;
          addBox(parent, 0.08, 0.03, ft(1.06), fx, finMidY + finH / 2, pz(finPosFt), mats.blackMetal);
        }
      }
    } else {
      addBox(parent, ft(projFt), ft(0.18), ft(wFt + 1.5), px(chOff), chajjaY, pz(centerFt), mats.whiteWall);
      addBox(parent, 0.04, ft(0.2), ft(wFt + 1.54), px(wallFt + sideSign * (0.36 + projFt)), chajjaY, pz(centerFt), mats.blackMetal);
      addBox(parent, ft(projFt * 0.72), 0.04, ft(wFt + 1.2), px(chOff), chajjaY - ft(0.1), pz(centerFt), mats.darkTeak);
      addBox(parent, 0.03, 0.025, ft(wFt + 1.1), px(wallFt + sideSign * 0.48), chajjaY - ft(0.11), pz(centerFt), mats.ledWarm, { castShadow: false });
      for (const dir of [-1, 1] as const) {
        for (let k = 0; k < finCount; k++) {
          const fz = pz(centerFt + dir * (wFt / 2 + 0.52 + k * 0.42));
          const fin = addBox(parent, ft(1.05), finH, 0.07, px(finPosFt), finMidY, fz, mats.darkTeak);
          fin.rotation.y = -sideSign * dir * 0.48;
          addBox(parent, ft(1.06), 0.03, 0.08, px(finPosFt), finMidY + finH / 2, fz, mats.blackMetal);
        }
      }
    }
  };
  // Front Raised White Lawn Planter Box in front of Master Bedroom (GREEN Front xFt: 3.8..15.8, zFt=37.4)
  addBox(exteriorGroup, ft(12.2), ft(1.1), ft(2.0), px(9.8), ft(0.55), pz(37.5), mats.whiteWall, { collide: true });
  addBox(exteriorGroup, ft(11.6), 0.04, 0.04, px(9.8), ft(1.12), pz(38.5), mats.ledWarm, { castShadow: false });
  [5.2, 8.2, 11.2, 14.2].forEach((fx) => addPlant(exteriorGroup, px(fx), ft(1.05), pz(37.5), 0.68));
  // Side Louvers split per floor level for clean Exploded & All-Floors-Top separation
  addBox(groundFloorGroup, 0.12, FF_Y, ft(4.2), px(-0.38), FF_Y / 2, pz(20.5), mats.walnutSlat); // YELLOW Left GF
  addBox(firstFloorGroup, 0.12, ROOF_Y - FF_Y, ft(4.2), px(-0.38), (FF_Y + ROOF_Y) / 2, pz(20.5), mats.walnutSlat); // YELLOW Left 1F
  addBox(groundFloorGroup, 0.12, ft(GF_H_FT), ft(4.2), px(42.38), ft(GF_H_FT / 2), pz(18), mats.walnutSlat); // RED Right GF kitchen accent
  addBox(groundFloorGroup, 0.12, FF_Y, ft(2.4), px(42.38), FF_Y / 2, pz(35.0), mats.walnutSlat); // RED Right GF Pier
  addBox(firstFloorGroup, 0.12, ROOF_Y - FF_Y, ft(2.4), px(42.38), (FF_Y + ROOF_Y) / 2, pz(35.0), mats.walnutSlat); // RED Right Balcony Portal accent

  // Landscaping Palms around perimeter
  [[-2, 40], [44, 40], [44, 18], [-2, 12], [44, 2], [-2, 2]].forEach(([fx, fz]) => {
    addPlant(exteriorGroup, px(fx), 0, pz(fz), 1.4, mats.charcoalStone);
  });

  // ========================
  // 2. GROUND FLOOR SLAB & ROOM HIGHLIGHT PADS
  // ========================
  addBox(groundFloorGroup, ft(42.4), ft(0.75), ft(36.4), px(21), -ft(0.375), pz(18), mats.marbleFloor, { castShadow: false });
  addCol(px(-0.2), px(42.2), -0.5, 0, pz(-0.2), pz(36.2), true);

  ROOMS_36X42.forEach((r) => {
    const rw = ft(r.x2Ft - r.x1Ft);
    const rd = ft(Math.min(r.z2Ft, 36) - r.z1Ft);
    const rMat = new THREE.MeshBasicMaterial({ color: 0xf2b76b, transparent: true, opacity: 0.0, depthWrite: false });
    const pad = new THREE.Mesh(new THREE.PlaneGeometry(rw - 0.15, rd - 0.15), rMat);
    pad.rotation.x = -Math.PI / 2;
    pad.position.set(px((r.x1Ft + r.x2Ft) / 2), (r.floor === 1 ? FF_Y : GF_Y) + 0.025, pz((r.z1Ft + Math.min(r.z2Ft, 36)) / 2));
    pad.userData.roomId = r.id;
    (r.floor === 1 ? firstFloorGroup : groundFloorGroup).add(pad);
    roomMeshes[r.id] = pad;
  });

  // ========================
  // 3. GROUND FLOOR WALLS (GREEN=Front, BLUE=Back, YELLOW=Left, RED=Right)
  // ========================
  // A. FRONT WALL (GREEN, zFt = 36, xFt: 0..42):
  //    Master Bed Front Window (xFt=8), Sitout OPEN (xFt: 16..31), Car Parking OPEN (xFt: 31..42 with corner pillar)
  addWallFt(wallGroups.wall_green_front, 0, 36, 16, 36, GF_Y, GF_H_FT, mats.whiteWall, [
    { offsetFt: 8.0, widthFt: 6.5, bottomFt: 1.5, topFt: 8.5 }
  ]);
  addWindowFt(wallGroups.wall_green_front, 8.0, 36, GF_Y, 1.5, 8.5, 6.5, 'x');
  addWindowSunshade(wallGroups.wall_green_front, 8.0, 36, GF_Y, 6.5, 1.5, 8.5, 'x', 1, 2.8, 2);
  // Carport front-right structural pier aligned flush with RED & GREEN outer walls (supports 1F portal column above!)
  addBox(wallGroups.wall_green_front, ft(1.2), ft(GF_H_FT), ft(1.4), px(41.72), ft(GF_H_FT / 2), pz(35.62), mats.charcoalStone, { collide: true });

  // B. LEFT WALL (YELLOW, xFt = 0, zFt: 0..36):
  //    Room 2 Window (zFt=5.5), Bath Frosted Window (zFt=15), Master Bed Window (zFt=27.5)
  addWallFt(wallGroups.wall_yellow_left, 0, 0, 0, 36, GF_Y, GF_H_FT, mats.whiteWall, [
    { offsetFt: 5.5, widthFt: 5.5, bottomFt: 2.0, topFt: 8.5 },
    { offsetFt: 15.0, widthFt: 4.0, bottomFt: 5.5, topFt: 8.5 },
    { offsetFt: 27.5, widthFt: 6.5, bottomFt: 1.5, topFt: 8.5 }
  ]);
  addWindowFt(wallGroups.wall_yellow_left, 0, 5.5, GF_Y, 2.0, 8.5, 5.5, 'z');
  addWindowFt(wallGroups.wall_yellow_left, 0, 15.0, GF_Y, 5.5, 8.5, 4.0, 'z');
  addWindowFt(wallGroups.wall_yellow_left, 0, 27.5, GF_Y, 1.5, 8.5, 6.5, 'z');
  addWindowSunshade(wallGroups.wall_yellow_left, 5.5, 0, GF_Y, 5.5, 2.0, 8.5, 'z', -1, 2.3, 2);
  addWindowSunshade(wallGroups.wall_yellow_left, 15.0, 0, GF_Y, 4.0, 5.5, 8.5, 'z', -1, 2.0, 1);
  addWindowSunshade(wallGroups.wall_yellow_left, 27.5, 0, GF_Y, 6.5, 1.5, 8.5, 'z', -1, 2.5, 2);

  // C. BACK WALL (BLUE, zFt = 0, xFt: 0..42):
  //    Room 2 Window (xFt=6.5), Hall Stair Window (xFt=23), Dining Window (xFt=36.5)
  addWallFt(wallGroups.wall_blue_back, 0, 0, 42, 0, GF_Y, GF_H_FT, mats.whiteWall, [
    { offsetFt: 6.5, widthFt: 5.0, bottomFt: 2.0, topFt: 8.5 },
    { offsetFt: 23.0, widthFt: 5.0, bottomFt: 2.5, topFt: 9.0 },
    { offsetFt: 36.5, widthFt: 5.5, bottomFt: 2.5, topFt: 8.5 }
  ]);
  addWindowFt(wallGroups.wall_blue_back, 6.5, 0, GF_Y, 2.0, 8.5, 5.0, 'x');
  addWindowFt(wallGroups.wall_blue_back, 23.0, 0, GF_Y, 2.5, 9.0, 5.0, 'x');
  addWindowFt(wallGroups.wall_blue_back, 36.5, 0, GF_Y, 2.5, 8.5, 5.5, 'x');
  addWindowSunshade(wallGroups.wall_blue_back, 6.5, 0, GF_Y, 5.0, 2.0, 8.5, 'x', -1, 2.3, 2);
  addWindowSunshade(wallGroups.wall_blue_back, 23.0, 0, GF_Y, 5.0, 2.5, 9.0, 'x', -1, 2.4, 2);
  addWindowSunshade(wallGroups.wall_blue_back, 36.5, 0, GF_Y, 5.5, 2.5, 8.5, 'x', -1, 2.3, 2);

  // D. RIGHT WALL (RED, xFt = 42, zFt: 0..36):
  //    Dining Window (zFt=6), Kitchen Sink Window (zFt=18), Car Parking OPEN (zFt: 24..36)
  addWallFt(wallGroups.wall_red_right, 42, 0, 42, 24, GF_Y, GF_H_FT, mats.whiteWall, [
    { offsetFt: 6.0, widthFt: 6.0, bottomFt: 2.0, topFt: 8.5 },
    { offsetFt: 18.0, widthFt: 6.0, bottomFt: 3.5, topFt: 8.0 }
  ]);
  addWindowFt(wallGroups.wall_red_right, 42, 6.0, GF_Y, 2.0, 8.5, 6.0, 'z');
  addWindowFt(wallGroups.wall_red_right, 42, 18.0, GF_Y, 3.5, 8.0, 6.0, 'z');
  addWindowSunshade(wallGroups.wall_red_right, 6.0, 42, GF_Y, 6.0, 2.0, 8.5, 'z', 1, 2.4, 2);
  addWindowSunshade(wallGroups.wall_red_right, 18.0, 42, GF_Y, 6.0, 3.5, 8.0, 'z', 1, 2.4, 2);

  // E. GROUND FLOOR INTERIOR PARTITIONS
  const gfInt = wallGroups.wall_gf_interior;
  // 1) Master Bedroom <-> Attached Bath (zFt = 19, xFt: 0..16): ONE wooden door from Master at xFt=13.5 (NO hall door!)
  addWallFt(gfInt, 0, 19, 16, 19, GF_Y, GF_H_FT, mats.beigeWall, [
    { offsetFt: 13.5, widthFt: 3.0, bottomFt: 0, topFt: 7.5 }
  ]);
  addDoorFt(gfInt, 'master_bath_door', 'Master Bathroom Door (Private)', 13.5, 19, GF_Y, 3.0, 'x', 1);

  // 2) Attached Bath <-> Bedroom 2 (zFt = 11, xFt: 0..16): SOLID (NO hall door into Bath!)
  addWallFt(gfInt, 0, 11, 16, 11, GF_Y, GF_H_FT, mats.beigeWall);

  // 3) Left Wing <-> Hall/Sitout Wall:
  // Master & Bath East wall (xFt = 16, zFt: 11..36): Master Door at zFt=22 (NO door on zFt: 11..19!)
  addWallFt(gfInt, 16, 11, 16, 36, GF_Y, GF_H_FT, mats.beigeWall, [
    { offsetFt: 11.0, widthFt: 3.5, bottomFt: 0, topFt: 7.5 }
  ]);
  addDoorFt(gfInt, 'master_hall_door', 'Master Bedroom Door', 16, 22.0, GF_Y, 3.5, 'z', 1);

  // Bedroom 2 East wall (xFt = 13, zFt: 0..11) — exact 11' x 13' interior, door at zFt=8.5
  addWallFt(gfInt, 13, 0, 13, 11, GF_Y, GF_H_FT, mats.beigeWall, [
    { offsetFt: 8.5, widthFt: 3.2, bottomFt: 0, topFt: 7.5 }
  ]);
  addDoorFt(gfInt, 'room2_door', 'Bedroom 2 Door', 13, 8.5, GF_Y, 3.2, 'z', 1);

  // 4) Sitout <-> Hall Solid Back Wall (zFt = 29, xFt: 16..31) with ONE wooden door (xFt=25.5), NO glass doors!
  addWallFt(gfInt, 16, 29, 31, 29, GF_Y, GF_H_FT, mats.beigeWall, [
    { offsetFt: 9.5, widthFt: 3.5, bottomFt: 0, topFt: 7.5 }
  ]);
  addDoorFt(gfInt, 'sitout_main_door', 'Sitout Wooden Entry Door', 25.5, 29, GF_Y, 3.5, 'x', -1);

  // 5) Hall <-> Right Wing (Car Parking / Kitchen / Dining) Wall (xFt = 31, zFt: 0..29)
  // Dining Open Arch at zFt=9.2, Kitchen Door at zFt=21.8, Car Parking solid wall (zFt: 24..29)
  addWallFt(gfInt, 31, 0, 31, 29, GF_Y, GF_H_FT, mats.beigeWall, [
    { offsetFt: 9.2, widthFt: 5.5, bottomFt: 0, topFt: 8.2 }, // Open Dining passage
    { offsetFt: 21.8, widthFt: 3.2, bottomFt: 0, topFt: 7.5 } // Kitchen door
  ]);
  addDoorFt(gfInt, 'kitchen_door', 'Kitchen Wooden Door', 31, 21.8, GF_Y, 3.2, 'z', -1);

  // 6) Car Parking <-> Kitchen Divider (zFt = 24, xFt: 31..42): solid wall, NO invented doors
  addWallFt(gfInt, 31, 24, 42, 24, GF_Y, GF_H_FT, mats.charcoalMatte);
  // 7) Kitchen <-> Dining Divider (zFt = 12, xFt: 31..42) with pass-through doorway
  addWallFt(gfInt, 31, 12, 42, 12, GF_Y, GF_H_FT, mats.beigeWall, [
    { offsetFt: 4.5, widthFt: 3.4, bottomFt: 0, topFt: 7.8 }
  ]);

  // Interior Luxury Texture Builders & Helpers (False Ceiling Coves, Curtains, Artwork, Sconces, Backlit Mirrors)
  const makeClockMat = () => {
    const c = document.createElement('canvas');
    c.width = 256;
    c.height = 256;
    const ctx = c.getContext('2d')!;
    ctx.fillStyle = '#1b1d22';
    ctx.fillRect(0, 0, 256, 256);
    ctx.strokeStyle = '#d4ad6a';
    ctx.lineWidth = 10;
    ctx.beginPath();
    ctx.arc(128, 128, 114, 0, Math.PI * 2);
    ctx.stroke();
    ctx.strokeStyle = '#f2ede3';
    ctx.lineWidth = 5;
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      ctx.beginPath();
      ctx.moveTo(128 + Math.cos(a) * 90, 128 + Math.sin(a) * 90);
      ctx.lineTo(128 + Math.cos(a) * 104, 128 + Math.sin(a) * 104);
      ctx.stroke();
    }
    ctx.beginPath();
    ctx.moveTo(128, 128);
    ctx.lineTo(128, 52);
    ctx.moveTo(128, 128);
    ctx.lineTo(176, 152);
    ctx.stroke();
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    return new THREE.MeshStandardMaterial({ map: tex, roughness: 0.35 });
  };
  const makePhotoMat = (bg: string, tint: string) => {
    const c = document.createElement('canvas');
    c.width = 160;
    c.height = 200;
    const ctx = c.getContext('2d')!;
    ctx.fillStyle = '#f2ede4';
    ctx.fillRect(0, 0, 160, 200);
    ctx.fillStyle = bg;
    ctx.fillRect(18, 18, 124, 164);
    ctx.fillStyle = tint;
    ctx.beginPath();
    ctx.arc(80, 74, 24, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(80, 148, 42, 36, 0, 0, Math.PI * 2);
    ctx.fill();
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    return new THREE.MeshStandardMaterial({ map: tex, roughness: 0.55 });
  };
  const clockMat = makeClockMat();
  const photoMats = [
    makePhotoMat('#6a5847', '#cbb39b'),
    makePhotoMat('#4c5259', '#b8c0c8'),
    makePhotoMat('#7b6248', '#dfc5a8')
  ];

  const addFalseCeilingCove = (parent: THREE.Object3D, cxFt: number, czFt: number, wFt: number, dFt: number, ceilFt = GF_H_FT, baseY = GF_Y) => {
    const yC = baseY + ft(ceilFt - 0.14);
    const yL = baseY + ft(ceilFt - 0.24);
    const cx = px(cxFt);
    const cz = pz(czFt);
    // Floating off-white false ceiling tray + 3000K recessed perimeter LED + 4 recessed spots
    addBox(parent, ft(wFt), ft(0.18), ft(0.65), cx, yC, pz(czFt - dFt / 2 + 0.32), mats.ceiling, { castShadow: false });
    addBox(parent, ft(wFt), ft(0.18), ft(0.65), cx, yC, pz(czFt + dFt / 2 - 0.32), mats.ceiling, { castShadow: false });
    addBox(parent, ft(0.65), ft(0.18), ft(dFt), px(cxFt - wFt / 2 + 0.32), yC, cz, mats.ceiling, { castShadow: false });
    addBox(parent, ft(0.65), ft(0.18), ft(dFt), px(cxFt + wFt / 2 - 0.32), yC, cz, mats.ceiling, { castShadow: false });
    addBox(parent, ft(wFt - 0.8), 0.025, 0.03, cx, yL, pz(czFt - dFt / 2 + 0.55), mats.ledWarm, { castShadow: false });
    addBox(parent, ft(wFt - 0.8), 0.025, 0.03, cx, yL, pz(czFt + dFt / 2 - 0.55), mats.ledWarm, { castShadow: false });
    addBox(parent, 0.03, 0.025, ft(dFt - 0.8), px(cxFt - wFt / 2 + 0.55), yL, cz, mats.ledWarm, { castShadow: false });
    addBox(parent, 0.03, 0.025, ft(dFt - 0.8), px(cxFt + wFt / 2 - 0.55), yL, cz, mats.ledWarm, { castShadow: false });
  };

  const addCurtains = (parent: THREE.Object3D, cxFt: number, wallFt: number, baseY: number, wFt: number, axis: 'x' | 'z', sideIn: 1 | -1) => {
    const h = ft(9.0);
    const y = baseY + ft(4.55);
    const offFt = wallFt + sideIn * 0.55;
    if (axis === 'x') {
      addBox(parent, ft(wFt + 2.4), 0.035, 0.035, px(cxFt), baseY + ft(9.2), pz(offFt), mats.blackMetal);
      addBox(parent, ft(wFt), h, 0.02, px(cxFt), y, pz(offFt), mats.sheerCurtain, { castShadow: false });
      addBox(parent, ft(1.3), h, 0.14, px(cxFt - wFt / 2 - 0.55), y, pz(offFt), mats.taupeFabric, { rounded: true });
      addBox(parent, ft(1.3), h, 0.14, px(cxFt + wFt / 2 + 0.55), y, pz(offFt), mats.taupeFabric, { rounded: true });
    } else {
      addBox(parent, 0.035, 0.035, ft(wFt + 2.4), px(offFt), baseY + ft(9.2), pz(cxFt), mats.blackMetal);
      addBox(parent, 0.02, h, ft(wFt), px(offFt), y, pz(cxFt), mats.sheerCurtain, { castShadow: false });
      addBox(parent, 0.14, h, ft(1.3), px(offFt), y, pz(cxFt - wFt / 2 - 0.55), mats.taupeFabric, { rounded: true });
      addBox(parent, 0.14, h, ft(1.3), px(offFt), y, pz(cxFt + wFt / 2 + 0.55), mats.taupeFabric, { rounded: true });
    }
  };

  const addFramedArt = (parent: THREE.Object3D, x: number, y: number, z: number, wFt: number, hFt: number, axis: 'x' | 'z', mat: THREE.Material) => {
    const fw = ft(wFt);
    const fh = ft(hFt);
    if (axis === 'x') {
      addBox(parent, fw + 0.07, fh + 0.07, 0.035, x, y, z, mats.blackMetal);
      addBox(parent, fw, fh, 0.042, x, y, z, mat);
    } else {
      addBox(parent, 0.035, fh + 0.07, fw + 0.07, x, y, z, mats.blackMetal);
      addBox(parent, 0.042, fh, fw, x, y, z, mat);
    }
  };

  const addWallSconce = (parent: THREE.Object3D, x: number, y: number, z: number) => {
    addBox(parent, 0.09, 0.24, 0.09, x, y, z, mats.blackMetal);
    addBox(parent, 0.07, 0.04, 0.07, x, y + 0.13, z, mats.ledWarm, { castShadow: false });
    addBox(parent, 0.07, 0.04, 0.07, x, y - 0.13, z, mats.ledWarm, { castShadow: false });
  };

  // ========================
  // 4. GROUND FLOOR INTERIORS & STAIRCASE
  // ========================
  // 1) MASTER BEDROOM (xFt: 0..16, zFt: 19..36 — clearances kept open at door (16,22) & bath (13.5,19)!)
  addLight(groundFloorGroup, px(8), ft(9.5), pz(27.5), 1.8, 9.5);
  addFalseCeilingCove(groundFloorGroup, 8.0, 27.5, 13.5, 14.5, GF_H_FT, GF_Y);
  // Headboard feature wall (wooden fluting + book-matched dark marble + sconce pendants)
  addBox(groundFloorGroup, 0.04, ft(9.8), ft(11.6), px(0.4), ft(4.9), pz(27.5), mats.walnutSlat);
  addBox(groundFloorGroup, 0.06, ft(9.8), ft(6.8), px(0.44), ft(4.9), pz(27.5), mats.featureMarble);
  addBox(groundFloorGroup, 0.03, ft(9.4), 0.03, px(0.47), ft(4.8), pz(24.0), mats.ledWarm, { castShadow: false });
  addBox(groundFloorGroup, 0.03, ft(9.4), 0.03, px(0.47), ft(4.8), pz(31.0), mats.ledWarm, { castShadow: false });
  addCurtains(groundFloorGroup, 27.5, 0, GF_Y, 6.5, 'z', 1);
  addCurtains(groundFloorGroup, 8.0, 36, GF_Y, 6.5, 'x', -1);
  // King bed, upholstered headboard, cushions, footstool bench & floating bedside tables + pendant lamps
  addBox(groundFloorGroup, ft(7.6), 0.025, ft(10.4), px(4.6), 0.012, pz(27.5), mats.rug, { castShadow: false });
  addBox(groundFloorGroup, ft(7.2), ft(1.4), ft(6.8), px(4.2), ft(0.7), pz(27.5), mats.creamFabric, { rounded: true, collide: true });
  addBox(groundFloorGroup, ft(0.45), ft(4.2), ft(7.4), px(0.75), ft(2.1), pz(27.5), mats.taupeFabric, { rounded: true });
  [26.2, 28.8].forEach((cz) => addBox(groundFloorGroup, ft(0.7), ft(0.8), ft(1.8), px(1.35), ft(1.75), pz(cz), mats.charcoalFabric, { rounded: true }));
  addBox(groundFloorGroup, ft(1.8), ft(1.35), ft(5.4), px(8.8), ft(0.68), pz(27.5), mats.taupeFabric, { rounded: true });
  [22.8, 32.2].forEach((bz) => {
    addBox(groundFloorGroup, ft(1.5), ft(0.8), ft(2.0), px(1.2), ft(1.8), pz(bz), mats.walnutWood, { rounded: true });
    addBox(groundFloorGroup, 0.02, ft(4.2), 0.02, px(1.2), ft(6.5), pz(bz), mats.blackMetal);
    const globe = new THREE.Mesh(new THREE.SphereGeometry(0.11, 14, 14), mats.ledBright);
    globe.position.set(px(1.2), ft(4.3), pz(bz));
    groundFloorGroup.add(globe);
  });
  // Opposite TV console & Mirror-Panel Wardrobe (shifted to zFt: 25.5..35.3 so Hall door at zFt=22 stays wide clear!)
  addBox(groundFloorGroup, ft(1.3), ft(1.1), ft(5.6), px(15.05), ft(0.55), pz(27.2), mats.charcoalMatte);
  addBox(groundFloorGroup, 0.06, ft(2.9), ft(4.8), px(15.52), ft(4.6), pz(27.2), mats.tvScreen);
  addBox(groundFloorGroup, ft(1.9), ft(9.0), ft(4.8), px(14.75), ft(4.5), pz(33.0), mats.charcoalMatte, { collide: true });
  addBox(groundFloorGroup, 0.04, ft(8.2), ft(2.0), px(13.78), ft(4.5), pz(33.0), mats.mirror); // Mirror door panel
  addFramedArt(groundFloorGroup, px(6.5), ft(5.4), pz(19.45), 3.6, 2.4, 'x', mats.artBotanical);
  addPlant(groundFloorGroup, px(13.8), 0, pz(29.8), 0.78);

  // 2) ATTACHED BATHROOM (xFt: 0..16, zFt: 11..19 — private door at (13.5, 19) clear!)
  addLight(groundFloorGroup, px(7.5), ft(9.5), pz(10.5), 1.9, 10.5); // Shared Bath + Bed 2 warm fill
  addFalseCeilingCove(groundFloorGroup, 8.0, 15.0, 14.0, 6.2, GF_H_FT, GF_Y);
  // Premium dark marble wet wall tiles & glass shower partition
  addBox(groundFloorGroup, 0.03, ft(10.2), ft(7.4), px(0.4), ft(5.1), pz(15), mats.darkMarble);
  addBox(groundFloorGroup, ft(5.6), ft(10.2), 0.03, px(3.2), ft(5.1), pz(11.4), mats.darkMarble);
  addBox(groundFloorGroup, ft(5.6), ft(10.2), 0.03, px(3.2), ft(5.1), pz(18.6), mats.darkMarble);
  // Recessed backlit shower storage niche & matte-black rain shower column
  addBox(groundFloorGroup, 0.14, ft(1.4), ft(2.4), px(0.48), ft(4.2), pz(15.0), mats.charcoalMatte);
  addBox(groundFloorGroup, 0.04, 0.025, ft(2.2), px(0.5), ft(4.85), pz(15.0), mats.ledWarm, { castShadow: false });
  addBox(groundFloorGroup, 0.04, ft(7.0), 0.04, px(0.55), ft(5.0), pz(13.2), mats.blackMetal);
  addBox(groundFloorGroup, ft(0.9), 0.04, ft(0.9), px(0.95), ft(8.2), pz(13.2), mats.blackMetal); // Overhead rain shower
  addBox(groundFloorGroup, 0.03, ft(8.2), ft(7.4), px(5.8), ft(4.1), pz(15.0), mats.glass, { castShadow: false });
  addBox(groundFloorGroup, 0.05, ft(8.2), 0.05, px(5.8), ft(4.1), pz(11.4), mats.blackMetal);
  addBox(groundFloorGroup, 0.05, ft(8.2), 0.05, px(5.8), ft(4.1), pz(18.6), mats.blackMetal);
  // Modern floating walnut vanity + quartz top + vessel washbasin + large 3000K backlit mirror + floating WC
  addBox(groundFloorGroup, ft(5.0), ft(1.2), ft(1.7), px(11.5), ft(2.4), pz(12.2), mats.walnutSlat);
  addBox(groundFloorGroup, ft(5.1), ft(0.14), ft(1.8), px(11.5), ft(3.05), pz(12.2), mats.quartz);
  addBox(groundFloorGroup, ft(2.1), ft(0.45), ft(1.4), px(11.5), ft(3.32), pz(12.2), mats.ceramicWhite, { rounded: true });
  addBox(groundFloorGroup, 0.04, ft(0.55), 0.04, px(11.5), ft(3.35), pz(11.55), mats.blackMetal); // Black basin tap
  addBox(groundFloorGroup, ft(4.8), ft(3.0), 0.04, px(11.5), ft(5.3), pz(11.4), mats.mirror);
  addBox(groundFloorGroup, ft(4.9), ft(3.1), 0.02, px(11.5), ft(5.3), pz(11.36), mats.ledWarm, { castShadow: false }); // Backlit mirror glow
  addBox(groundFloorGroup, ft(1.4), ft(1.15), ft(1.8), px(7.4), ft(1.05), pz(12.2), mats.ceramicWhite, { rounded: true });
  addBox(groundFloorGroup, ft(2.2), ft(4.0), ft(0.45), px(7.4), ft(2.0), pz(11.55), mats.charcoalStone); // Cistern ledge & niche
  addBox(groundFloorGroup, ft(1.8), 0.03, 0.03, px(7.4), ft(4.05), pz(11.75), mats.ledWarm, { castShadow: false });
  addPlant(groundFloorGroup, px(14.5), 0, pz(12.0), 0.6);

  // 3) OTHER BEDROOM / BEDROOM 2 (xFt: 0..13, zFt: 0..11 — East door at (13, 8.5) clear!)
  addFalseCeilingCove(groundFloorGroup, 6.5, 5.5, 11.0, 9.2, GF_H_FT, GF_Y);
  addBox(groundFloorGroup, 0.04, ft(9.6), ft(9.2), px(0.4), ft(4.8), pz(5.5), mats.walnutSlat);
  addBox(groundFloorGroup, 0.06, ft(5.0), ft(6.6), px(0.45), ft(2.5), pz(5.5), mats.beigeWall);
  addBox(groundFloorGroup, ft(7.0), 0.025, ft(8.2), px(4.2), 0.012, pz(5.5), mats.rug, { castShadow: false });
  addBox(groundFloorGroup, ft(6.8), ft(1.3), ft(5.6), px(3.9), ft(0.65), pz(5.5), mats.charcoalFabric, { rounded: true, collide: true });
  addBox(groundFloorGroup, ft(0.4), ft(3.6), ft(5.8), px(0.7), ft(1.8), pz(5.5), mats.taupeFabric, { rounded: true });
  [2.2, 8.8].forEach((bz) => {
    addBox(groundFloorGroup, ft(1.3), ft(0.7), ft(1.6), px(1.1), ft(1.6), pz(bz), mats.walnutWood, { rounded: true });
    addWallSconce(groundFloorGroup, px(0.48), ft(3.8), pz(bz));
  });
  addCurtains(groundFloorGroup, 5.5, 0, GF_Y, 5.5, 'z', 1);
  addCurtains(groundFloorGroup, 6.5, 0, GF_Y, 5.0, 'x', 1);
  // Modern wardrobe (xFt=11.8, zFt: 0.6..6.0) + floating study desk & shelves (xFt=6.5, zFt=9.8) clear of door!
  addBox(groundFloorGroup, ft(1.8), ft(8.8), ft(5.2), px(11.8), ft(4.4), pz(3.2), mats.charcoalMatte, { collide: true });
  addBox(groundFloorGroup, 0.04, ft(7.8), ft(1.6), px(10.88), ft(4.4), pz(3.2), mats.walnutWood);
  addBox(groundFloorGroup, ft(4.6), ft(0.18), ft(1.8), px(6.5), ft(2.5), pz(9.8), mats.walnutWood, { collide: true });
  addBox(groundFloorGroup, ft(1.7), ft(1.6), ft(1.7), px(6.5), ft(1.3), pz(8.4), mats.charcoalFabric, { rounded: true }); // Study chair
  addBox(groundFloorGroup, ft(4.2), 0.06, ft(0.8), px(6.5), ft(5.2), pz(10.2), mats.walnutWood); // Study floating shelf
  addBox(groundFloorGroup, ft(4.0), 0.025, 0.03, px(6.5), ft(5.15), pz(10.2), mats.ledWarm, { castShadow: false });
  addFramedArt(groundFloorGroup, px(3.0), ft(5.4), pz(10.6), 2.4, 2.0, 'x', mats.artBotanical);

  // 4) SITOUT (xFt: 16..31, zFt: 29..39 — Open GREEN & RED, Sitout door (25.5, 29) clear!)
  addBox(groundFloorGroup, ft(14.6), ft(0.18), ft(3.2), px(23.5), ft(0.09), pz(37.6), mats.terraceTile);
  addBox(groundFloorGroup, ft(14.2), 0.025, 0.03, px(23.5), ft(0.02), pz(39.22), mats.ledWarm, { castShadow: false });
  addBox(groundFloorGroup, ft(13.8), ft(0.16), ft(2.0), px(23.5), ft(0.25), pz(37.0), mats.marbleFloor);
  addBox(groundFloorGroup, ft(13.4), 0.025, 0.03, px(23.5), ft(0.18), pz(38.02), mats.ledWarm, { castShadow: false });
  addBox(groundFloorGroup, ft(15.0), 0.05, ft(7.0), px(23.5), ft(10.6), pz(32.5), mats.walnutSlat, { castShadow: false });
  addBox(groundFloorGroup, ft(14.4), 0.025, 0.03, px(23.5), ft(10.56), pz(29.3), mats.ledWarm, { castShadow: false });
  addBox(groundFloorGroup, ft(14.4), 0.025, 0.03, px(23.5), ft(10.56), pz(35.8), mats.ledWarm, { castShadow: false });
  // Charcoal stone feature wall (xFt=16.38) + sconces + modern outdoor clock
  addBox(groundFloorGroup, 0.05, ft(10.4), ft(6.6), px(16.38), ft(5.2), pz(32.5), mats.charcoalStone);
  addWallSconce(groundFloorGroup, px(16.45), ft(6.0), pz(30.5));
  addWallSconce(groundFloorGroup, px(16.45), ft(6.0), pz(34.5));
  addBox(groundFloorGroup, 0.04, ft(1.8), ft(1.8), px(16.44), ft(6.2), pz(32.5), clockMat);
  addFramedArt(groundFloorGroup, px(20.5), ft(5.5), pz(29.35), 3.8, 2.6, 'x', mats.artMountain);
  addBox(groundFloorGroup, 0.03, ft(7.5), 0.02, px(23.65), ft(3.75), pz(29.36), mats.ledWarm, { castShadow: false });
  // Weather-resistant outdoor seating, woven rug, lantern coffee table & brass pot planters
  addBox(groundFloorGroup, ft(9.6), 0.02, ft(4.8), px(23.5), 0.015, pz(32.8), mats.rug, { castShadow: false });
  addBox(groundFloorGroup, ft(2.6), ft(1.8), ft(2.6), px(19.0), ft(0.9), pz(32.5), mats.creamFabric, { rounded: true });
  addBox(groundFloorGroup, ft(2.6), ft(1.8), ft(2.6), px(28.0), ft(0.9), pz(32.5), mats.creamFabric, { rounded: true });
  addBox(groundFloorGroup, ft(4.2), ft(1.6), ft(2.3), px(19.8), ft(0.8), pz(30.3), mats.taupeFabric, { rounded: true }); // Compact 2-seater teak lounge left of door
  const sitTable = new THREE.Mesh(new THREE.CylinderGeometry(ft(1.3), ft(1.3), ft(1.4), 22), mats.walnutWood);
  sitTable.position.set(px(23.5), ft(0.7), pz(32.8));
  groundFloorGroup.add(sitTable);
  const sitLantern = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.18, 12), mats.ledBright);
  sitLantern.position.set(px(23.5), ft(1.65), pz(32.8));
  groundFloorGroup.add(sitLantern);
  addPlant(groundFloorGroup, px(17.5), 0, pz(35.0), 0.95, mats.brass);
  addPlant(groundFloorGroup, px(29.8), 0, pz(35.0), 0.95, mats.brass);

  // 5) LIVING HALL (xFt: 16..31, zFt: 0..29) + STAIRCASE (16.5..29.5, 0.65..5.15)
  addLight(groundFloorGroup, px(23.5), ft(9.6), pz(19.5), 2.2, 12.0);
  addFalseCeilingCove(groundFloorGroup, 23.5, 17.9, 13.0, 20.2, GF_H_FT, GF_Y);
  const hallCh = new THREE.Group();
  hallCh.position.set(px(23.5), ft(9.0), pz(19.5));
  groundFloorGroup.add(hallCh);
  hallCh.add(new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, ft(2.0), 8), mats.blackMetal).translateY(ft(1.0)));
  hallCh.add(new THREE.Mesh(new THREE.TorusGeometry(ft(2.2), 0.024, 12, 42), mats.ledBright).rotateX(Math.PI / 2));
  hallCh.add(new THREE.Mesh(new THREE.TorusGeometry(ft(1.5), 0.02, 12, 36), mats.ledBright).rotateX(Math.PI / 2).translateY(-0.18));

  // Luxury carpet, L-shaped sofa with charcoal cushions, two-tier marble & walnut coffee table, brass floor lamp
  addBox(groundFloorGroup, ft(8.8), 0.02, ft(11.8), px(23.5), 0.01, pz(19.5), mats.rug, { castShadow: false });
  addBox(groundFloorGroup, ft(3.0), ft(1.3), ft(9.2), px(28.4), ft(0.65), pz(19.0), mats.creamFabric, { rounded: true, collide: true });
  addBox(groundFloorGroup, ft(7.5), ft(1.3), ft(3.0), px(24.8), ft(0.65), pz(24.4), mats.creamFabric, { rounded: true, collide: true });
  [16.0, 19.0, 22.0].forEach((sz) => addBox(groundFloorGroup, ft(0.8), ft(0.75), ft(1.2), px(27.5), ft(1.6), pz(sz), mats.charcoalFabric, { rounded: true }));
  addBox(groundFloorGroup, ft(2.8), ft(0.45), ft(4.4), px(24.0), ft(0.95), pz(19.2), mats.featureMarble, { rounded: true });
  addBox(groundFloorGroup, ft(2.4), ft(0.45), ft(3.8), px(24.0), ft(0.35), pz(19.2), mats.walnutWood, { rounded: true });
  addBox(groundFloorGroup, 0.05, ft(5.4), 0.05, px(29.3), ft(2.7), pz(25.2), mats.blackMetal);
  const floorShade = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.22, 0.22, 16), mats.ledBright);
  floorShade.position.set(px(29.3), ft(5.4), pz(25.2));
  groundFloorGroup.add(floorShade);

  // Living East Wall Decor: Vertical Fluting + Wall Paintings + Floating Shelves + Designer Wall Clock + Backlit Foyer Mirror
  addBox(groundFloorGroup, 0.04, ft(9.5), ft(5.4), px(30.58), ft(4.75), pz(16.5), mats.walnutSlat);
  addFramedArt(groundFloorGroup, px(30.54), ft(5.8), pz(16.5), 4.0, 2.6, 'z', mats.artMountain);
  addBox(groundFloorGroup, ft(0.75), 0.05, ft(4.2), px(30.25), ft(3.6), pz(16.5), mats.walnutWood); // Floating shelf
  addBox(groundFloorGroup, 0.04, ft(1.6), ft(1.6), px(30.56), ft(6.4), pz(25.4), clockMat); // Designer Hall Clock
  addBox(groundFloorGroup, ft(3.2), ft(5.8), 0.04, px(20.5), ft(4.8), pz(28.58), mats.mirror); // Entry Foyer Mirror
  addBox(groundFloorGroup, ft(3.35), ft(5.95), 0.02, px(20.5), ft(4.8), pz(28.62), mats.ledWarm, { castShadow: false });

  // Living Hall TV Feature Wall on West (xFt = 16.42, backing onto Bathroom!)
  addBox(groundFloorGroup, 0.05, ft(9.6), ft(5.8), px(16.42), ft(4.8), pz(15.0), mats.featureMarble);
  addBox(groundFloorGroup, 0.05, ft(9.6), ft(2.0), px(16.42), ft(4.8), pz(11.1), mats.walnutSlat);
  addBox(groundFloorGroup, 0.05, ft(9.6), ft(2.0), px(16.42), ft(4.8), pz(18.9), mats.walnutSlat);
  addBox(groundFloorGroup, 0.03, ft(9.2), 0.03, px(16.46), ft(4.8), pz(12.15), mats.ledWarm, { castShadow: false });
  addBox(groundFloorGroup, 0.03, ft(9.2), 0.03, px(16.46), ft(4.8), pz(17.85), mats.ledWarm, { castShadow: false });
  addWallSconce(groundFloorGroup, px(16.48), ft(5.8), pz(11.1));
  addWallSconce(groundFloorGroup, px(16.48), ft(5.8), pz(18.9));
  addBox(groundFloorGroup, ft(1.4), ft(1.0), ft(9.4), px(17.0), ft(1.5), pz(15.0), mats.charcoalMatte);
  addBox(groundFloorGroup, 0.04, 0.02, ft(9.2), px(17.0), ft(0.98), pz(15.0), mats.ledWarm, { castShadow: false });
  addBox(groundFloorGroup, 0.06, ft(3.2), ft(5.8), px(16.52), ft(5.2), pz(15.0), mats.tvScreen);
  addPlant(groundFloorGroup, px(17.4), 0, pz(10.0), 0.9, mats.brass);
  addPlant(groundFloorGroup, px(17.4), 0, pz(27.5), 0.85, mats.brass);

  // Structural transfer beam in GF Hall along xFt=16 (zFt: 0..11) supporting Upper Stair Hall East wall directly to Bed 2/Bath corner column
  addBox(groundFloorGroup, WALL_T, ft(0.75), ft(11.0), px(16.0), ft(GF_H_FT - 0.375), pz(5.5), mats.whiteWall);

  buildStraightHallStaircase();

  // CAR PARKING + EXTENDED ENTRANCE CANOPY (xFt: 16..42.35, zFt: 24..40.5 — full vehicle + sitout sun & rain protection!)
  addLight(groundFloorGroup, px(30.5), ft(9.8), pz(34.0), 1.9, 13.0); // Unified Sitout + Carport + Canopy warm fill
  addBox(groundFloorGroup, ft(11), ft(0.18), ft(12), px(36.5), ft(10.85), pz(30.0), mats.darkTeak, { castShadow: false });
  addBox(groundFloorGroup, ft(26.35), ft(0.65), ft(4.5), px(29.175), FF_Y - ft(0.35), pz(38.25), mats.whiteWall);
  addBox(groundFloorGroup, ft(25.8), ft(0.08), ft(4.1), px(29.175), FF_Y - ft(0.71), pz(38.25), mats.darkTeak, { castShadow: false });
  addBox(groundFloorGroup, ft(26.4), ft(0.68), 0.05, px(29.175), FF_Y - ft(0.35), pz(40.52), mats.blackMetal);
  addBox(groundFloorGroup, ft(25.6), 0.03, 0.04, px(29.175), FF_Y - ft(0.72), pz(40.38), mats.ledWarm, { castShadow: false });
  addBox(groundFloorGroup, ft(6.6), 0.03, 0.05, px(36.5), ft(10.74), pz(25.8), mats.ledWarm, { castShadow: false });
  addBox(groundFloorGroup, ft(6.6), 0.03, 0.05, px(36.5), ft(10.74), pz(38.8), mats.ledWarm, { castShadow: false });
  addBox(groundFloorGroup, 0.05, 0.03, ft(13.0), px(33.2), ft(10.74), pz(32.3), mats.ledWarm, { castShadow: false });
  addBox(groundFloorGroup, 0.05, 0.03, ft(13.0), px(39.8), ft(10.74), pz(32.3), mats.ledWarm, { castShadow: false });
  [33.8, 36.5, 39.2].forEach((cx) => {
    addBox(groundFloorGroup, 0.16, 0.03, 0.16, px(cx), ft(10.74), pz(32.3), mats.ledBright, { castShadow: false });
    addBox(groundFloorGroup, 0.16, 0.03, 0.16, px(cx), FF_Y - ft(0.73), pz(38.2), mats.ledBright, { castShadow: false });
  });
  addBox(groundFloorGroup, ft(6.2), ft(1.9), ft(13.8), px(36.5), ft(1.65), pz(30.8), mats.carPaint, { rounded: true, radius: 0.16 });
  addBox(groundFloorGroup, ft(5.3), ft(1.5), ft(7.2), px(36.5), ft(3.2), pz(30.1), mats.smokedGlass, { rounded: true, radius: 0.12 });
  addBox(groundFloorGroup, ft(5.4), ft(0.2), 0.04, px(36.5), ft(2.2), pz(37.7), mats.ledBright, { castShadow: false });

  // 6) KITCHEN (xFt: 31..42, zFt: 12..24 — RED Sink Window (18), Hall Door (31,21.8), Dining Pass-thru (35.5,12) clear!)
  addLight(groundFloorGroup, px(36.5), ft(9.5), pz(12.0), 2.1, 13.5); // Shared Kitchen + Dining warm lighting
  addFalseCeilingCove(groundFloorGroup, 36.5, 18.0, 9.2, 10.2, GF_H_FT, GF_Y);
  // East base cabinets & quartz counter + undermount sink & black gooseneck faucet under RED window
  addBox(groundFloorGroup, ft(2.0), ft(2.9), ft(11.0), px(40.7), ft(1.45), pz(18.0), mats.charcoalMatte, { collide: true });
  addBox(groundFloorGroup, ft(2.1), ft(0.15), ft(11.2), px(40.7), ft(2.95), pz(18.0), mats.quartz);
  addBox(groundFloorGroup, ft(1.2), 0.06, ft(2.2), px(40.7), ft(3.04), pz(18.0), mats.blackMetal); // Undermount sink
  addBox(groundFloorGroup, 0.04, ft(0.9), 0.04, px(41.2), ft(3.48), pz(18.0), mats.blackMetal); // Sink tap
  // Overhead modular matte cabinets along South & East flanking RED window + 3000K under-cabinet LEDs
  addBox(groundFloorGroup, ft(1.4), ft(3.2), ft(2.8), px(41.0), ft(7.6), pz(13.6), mats.charcoalMatte);
  addBox(groundFloorGroup, ft(1.4), ft(3.2), ft(2.6), px(41.0), ft(7.6), pz(22.2), mats.charcoalMatte);
  addBox(groundFloorGroup, ft(8.5), ft(2.9), ft(2.0), px(36.2), ft(1.45), pz(13.3), mats.charcoalMatte, { collide: true });
  addBox(groundFloorGroup, ft(8.6), ft(0.15), ft(2.1), px(36.2), ft(2.95), pz(13.3), mats.quartz);
  addBox(groundFloorGroup, ft(8.5), ft(3.2), 0.05, px(36.2), ft(4.6), pz(12.38), mats.featureMarble); // Quartz/Marble Backsplash
  addBox(groundFloorGroup, ft(2.6), 0.06, ft(1.8), px(36.5), ft(3.06), pz(13.3), mats.tvScreen); // 4-burner glass cooktop
  addBox(groundFloorGroup, ft(8.2), 0.025, 0.03, px(36.2), ft(5.88), pz(13.0), mats.ledWarm, { castShadow: false }); // Under-cabinet LED
  addBox(groundFloorGroup, 0.03, 0.025, ft(10.6), px(40.4), ft(5.88), pz(18.0), mats.ledWarm, { castShadow: false });
  addBox(groundFloorGroup, ft(3.0), ft(2.8), ft(1.5), px(36.5), ft(8.4), pz(13.1), mats.blackMetal); // Modern chimney hood
  // Tall appliance/pantry unit + double-door steel refrigerator tucked cleanly away from window & doors
  addBox(groundFloorGroup, ft(2.4), ft(7.2), ft(3.0), px(39.8), ft(3.6), pz(22.0), mats.steel, { collide: true });
  addBox(groundFloorGroup, ft(2.4), ft(8.8), ft(2.2), px(37.2), ft(4.4), pz(22.4), mats.charcoalMatte, { collide: true });
  addBox(groundFloorGroup, ft(2.1), ft(1.4), 0.1, px(37.2), ft(4.8), pz(21.25), mats.tvScreen); // Built-in oven/microwave display

  // 7) DINING ROOM (xFt: 31..42, zFt: 0..12 — BLUE & RED windows 100% OPEN with pleated curtains!)
  addFalseCeilingCove(groundFloorGroup, 36.5, 6.0, 9.2, 10.2, GF_H_FT, GF_Y);
  addCurtains(groundFloorGroup, 6.0, 42, GF_Y, 6.0, 'z', -1);
  addCurtains(groundFloorGroup, 36.5, 0, GF_Y, 5.5, 'x', 1);
  // 6-Seater Quartz & Walnut Dining Table + 6 Upholstered Beige Chairs (3 per side)
  addBox(groundFloorGroup, ft(3.5), ft(0.18), ft(6.4), px(36.4), ft(2.5), pz(5.8), mats.quartz, { rounded: true, collide: true });
  addBox(groundFloorGroup, ft(1.4), ft(2.4), ft(3.2), px(36.4), ft(1.2), pz(5.8), mats.walnutWood, { rounded: true });
  [3.6, 5.8, 8.0].forEach((dz) => {
    addBox(groundFloorGroup, ft(1.45), ft(1.5), ft(1.45), px(34.2), ft(0.75), pz(dz), mats.creamFabric, { rounded: true });
    addBox(groundFloorGroup, ft(1.45), ft(1.5), ft(1.45), px(38.6), ft(0.75), pz(dz), mats.creamFabric, { rounded: true });
    addBox(groundFloorGroup, 0.08, ft(1.4), ft(1.45), px(33.55), ft(2.15), pz(dz), mats.taupeFabric, { rounded: true });
    addBox(groundFloorGroup, 0.08, ft(1.4), ft(1.45), px(39.25), ft(2.15), pz(dz), mats.taupeFabric, { rounded: true });
  });
  // Statement Dining Ring Pendant + Illuminated Crockery Cabinet on Solid Partition Wall (zFt=11.1, clear of windows!)
  const diningRing = new THREE.Mesh(new THREE.TorusGeometry(ft(2.1), 0.025, 12, 36), mats.ledBright);
  diningRing.rotation.x = Math.PI / 2;
  diningRing.position.set(px(36.4), ft(7.6), pz(5.8));
  groundFloorGroup.add(diningRing);
  addBox(groundFloorGroup, ft(4.0), ft(8.2), ft(1.4), px(39.5), ft(4.1), pz(10.9), mats.charcoalMatte, { collide: true }); // Glass Crockery Bar
  addBox(groundFloorGroup, ft(3.6), ft(7.0), 0.04, px(39.5), ft(4.3), pz(10.18), mats.glass, { castShadow: false });
  addBox(groundFloorGroup, ft(3.4), 0.03, 0.03, px(39.5), ft(7.4), pz(10.4), mats.ledWarm, { castShadow: false });
  // Circular backlit mirror & botanical art on corner wall pier + indoor fiddle plant
  addBox(groundFloorGroup, 0.04, ft(3.8), ft(3.8), px(41.55), ft(5.2), pz(1.5), mats.mirror);
  addBox(groundFloorGroup, 0.02, ft(3.95), ft(3.95), px(41.6), ft(5.2), pz(1.5), mats.ledWarm, { castShadow: false });
  addFramedArt(groundFloorGroup, px(41.55), ft(5.4), pz(10.4), 2.0, 2.6, 'z', mats.artBotanical);
  addPlant(groundFloorGroup, px(32.2), 0, pz(1.4), 0.85, mats.brass);

  // ========================
  // 5. FIRST FLOOR (ONE UNIFIED CONNECTED BUILDING: 1F BEDROOM + UPPER STAIR HALL + STAIR ENCLOSURE + OPEN TERRACE)
  // ========================
  // A) Unified First-Floor Structural Slab (mats.whiteWall, flush with GF walls: -0.325..42.325 x -0.325..36.325)
  //    Strictly leaves ONLY the L-stairwell upper opening (xFt: 16.5..30.8, zFt: 0.3..5.6) cut out!
  const ffSlabCoreH = ft(SLAB_T_FT - 0.06);
  const ffSlabCoreY = ft(GF_H_FT) + ffSlabCoreH / 2;
  addBox(firstFloorGroup, ft(42.65), ffSlabCoreH, ft(30.725), px(21.0), ffSlabCoreY, pz(20.9625), mats.whiteWall, { collide: true, castShadow: false });
  addBox(firstFloorGroup, ft(16.825), ffSlabCoreH, ft(5.925), px(8.0875), ffSlabCoreY, pz(2.6375), mats.whiteWall, { collide: true, castShadow: false });
  addBox(firstFloorGroup, ft(11.525), ffSlabCoreH, ft(5.925), px(36.5625), ffSlabCoreY, pz(2.6375), mats.whiteWall, { collide: true, castShadow: false });

  // B) Finished Top Floor Surfaces laid continuously at FF_Y (0.06ft wear layer, zero gaps or Z-fighting)
  const ffTopH = ft(0.06);
  const ffTopY = FF_Y - ffTopH / 2;
  // Open Terrace dark patterned stone tile across Front/Right Balcony (xFt: 16..42, zFt: 5.8..36) & Back-Right Terrace (xFt: 31..42, zFt: 0..5.8)
  addBox(firstFloorGroup, ft(26.0), ffTopH, ft(30.2), px(29.0), ffTopY, pz(20.9), mats.terraceTile, { castShadow: false });
  addBox(firstFloorGroup, ft(11.0), ffTopH, ft(5.8), px(36.5), ffTopY, pz(2.9), mats.terraceTile, { castShadow: false });
  // Connected Indoor Marble Floor spanning UNINTERRUPTED through both 1F Bedroom (zFt: 19..36) AND Upper Stair Hall (zFt: 0..19)
  addBox(firstFloorGroup, ft(16.0), ffTopH, ft(36.0), px(8.0), ffTopY, pz(18.0), mats.marbleFloor, { castShadow: false });

  // C) UNIFIED FIRST FLOOR ARCHITECTURAL WALLS (ONE CONNECTED L-SHAPED TWO-STOREY BUILDING!)
  //    Aligned 100% directly above GF load-bearing walls: YELLOW xFt=0, BLUE zFt=0, GREEN zFt=36, Div zFt=19, East xFt=16, StairEnd xFt=31.0
  const ffWalls = wallGroups.wall_ff_walls;
  // 1) Continuous 36'-0" Left Exterior Wall (YELLOW, xFt=0, zFt: 0..36) — ZERO gap between Upper Stair Hall & 1F Bedroom!
  addWallFt(ffWalls, 0, 0, 0, 36, FF_Y, FF_H_FT, mats.whiteWall, [
    { offsetFt: 7.5, widthFt: 5.5, bottomFt: 2.0, topFt: 8.5 },
    { offsetFt: 27.5, widthFt: 6.0, bottomFt: 1.5, topFt: 8.5 }
  ]);
  addWindowFt(ffWalls, 0, 7.5, FF_Y, 2.0, 8.5, 5.5, 'z');
  addWindowFt(ffWalls, 0, 27.5, FF_Y, 1.5, 8.5, 6.0, 'z');
  addWindowSunshade(ffWalls, 7.5, 0, FF_Y, 5.5, 2.0, 8.5, 'z', -1, 2.4, 2);
  addWindowSunshade(ffWalls, 27.5, 0, FF_Y, 6.0, 1.5, 8.5, 'z', -1, 2.6, 2);

  // 2) Front Wall of 1F Bedroom (GREEN, zFt=36, xFt: 0..16)
  addWallFt(ffWalls, 0, 36, 16, 36, FF_Y, FF_H_FT, mats.whiteWall, [{ offsetFt: 8.0, widthFt: 6.0, bottomFt: 1.5, topFt: 8.5 }]);
  addWindowFt(ffWalls, 8.0, 36, FF_Y, 1.5, 8.5, 6.0, 'x');
  addWindowSunshade(ffWalls, 8.0, 36, FF_Y, 6.0, 1.5, 8.5, 'x', 1, 2.8, 2);

  // 3) Interior Partition between 1F Bedroom & Connected Upper Stair Hall (zFt=19, xFt: 0..16, aligned over GF Master/Bath wall)
  addWallFt(ffWalls, 0, 19, 16, 19, FF_Y, FF_H_FT, mats.beigeWall, [{ offsetFt: 12.0, widthFt: 3.5, bottomFt: 0, topFt: 7.5 }]);
  addDoorFt(ffWalls, 'ff_bed_door', '1F Bedroom Door', 12.0, 19, FF_Y, 3.5, 'x', 1);

  // 4) Continuous 30'-2" East Terrace Wall (xFt=16, zFt: 5.8..36) — connects Staircase Enclosure corner seamlessly to 1F Bedroom!
  //    Contains BOTH the Upper Stair Hall Entrance Door (zFt=11.5 -> offset 5.7) AND Bedroom Terrace Slider (zFt=27.5 -> offset 21.7)
  addWallFt(ffWalls, 16, 5.8, 16, 36, FF_Y, FF_H_FT, mats.whiteWall, [
    { offsetFt: 5.7, widthFt: 3.8, bottomFt: 0, topFt: 8.0 },
    { offsetFt: 21.7, widthFt: 9.0, bottomFt: 0, topFt: 8.0 }
  ]);
  addDoorFt(ffWalls, 'ff_stair_door', 'Upper Hall Terrace Door', 16, 11.5, FF_Y, 3.8, 'z', 1);
  addSliderFt(ffWalls, 'ff_terrace_slider', '1F Bedroom Terrace Slider', 16, 27.5, FF_Y, 9.0, 'z');
  // Dark aluminium threshold sills linking Bedroom & Upper Hall doors cleanly onto Open Terrace
  addBox(firstFloorGroup, ft(0.75), 0.02, ft(4.0), px(16.0), FF_Y + 0.01, pz(11.5), mats.blackMetal);
  addBox(firstFloorGroup, ft(0.75), 0.02, ft(9.1), px(16.0), FF_Y + 0.01, pz(27.5), mats.blackMetal);

  // 5) Continuous 31'-0" Back Exterior Wall (BLUE, zFt=0, xFt: 0..31.0) spanning Upper Hall + Staircase Enclosure solidly!
  addWallFt(ffWalls, 0, 0, 31.0, 0, FF_Y, FF_H_FT, mats.whiteWall, [
    { offsetFt: 6.5, widthFt: 5.0, bottomFt: 2.0, topFt: 8.5 },
    { offsetFt: 23.0, widthFt: 5.5, bottomFt: 1.8, topFt: 8.5 }
  ]);
  addWindowFt(ffWalls, 6.5, 0, FF_Y, 2.0, 8.5, 5.0, 'x');
  addWindowFt(ffWalls, 23.0, 0, FF_Y, 1.8, 8.5, 5.5, 'x');
  addWindowSunshade(ffWalls, 6.5, 0, FF_Y, 5.0, 2.0, 8.5, 'x', -1, 2.3, 2);
  addWindowSunshade(ffWalls, 23.0, 0, FF_Y, 5.5, 1.8, 8.5, 'x', -1, 2.4, 2);

  // 6) Staircase Enclosure East End Wall (RED side, xFt=31.0, zFt: 0..5.8) aligned strictly over GF Hall/Dining partition wall (xFt=31)!
  addWallFt(ffWalls, 31.0, 0, 31.0, 5.8, FF_Y, FF_H_FT, mats.whiteWall, [{ offsetFt: 2.9, widthFt: 3.2, bottomFt: 5.5, topFt: 8.8 }]);
  addWindowFt(ffWalls, 31.0, 2.9, FF_Y, 5.5, 8.8, 3.2, 'z');
  addWindowSunshade(ffWalls, 2.9, 31.0, FF_Y, 3.2, 5.5, 8.8, 'z', 1, 2.0, 1);

  // 7) Staircase Enclosure Front Terrace Wall (zFt=5.8, xFt: 16.0..31.0) meeting East Terrace Wall seamlessly at (16.0, 5.8)!
  addWallFt(ffWalls, 16.0, 5.8, 31.0, 5.8, FF_Y, FF_H_FT, mats.whiteWall, [
    { offsetFt: 7.5, widthFt: 9.0, bottomFt: 2.8, topFt: 8.5 }
  ]);
  addWindowFt(ffWalls, 23.5, 5.8, FF_Y, 2.8, 8.5, 9.0, 'x');
  addWindowSunshade(ffWalls, 23.5, 5.8, FF_Y, 9.0, 2.8, 8.5, 'x', 1, 2.5, 2);

  // Bridge return handrail between Flight 2 Top Post (16.5, 4.75) & Enclosure Wall Corner (16.0, 5.45)
  addBox(firstFloorGroup, ft(0.55), ft(3.2), 0.03, px(16.25), FF_Y + ft(1.6), pz(4.75), mats.glass, { castShadow: false });
  addBox(firstFloorGroup, ft(0.58), 0.055, 0.065, px(16.25), FF_Y + ft(3.25), pz(4.75), mats.darkTeak);
  addBox(firstFloorGroup, 0.04, ft(3.2), ft(0.75), px(16.0), FF_Y + ft(1.6), pz(5.12), mats.glass, { castShadow: false });
  addBox(firstFloorGroup, 0.065, 0.055, ft(0.78), px(16.0), FF_Y + ft(3.25), pz(5.12), mats.darkTeak);
  // Stylish False Ceiling, Concealed 3000K LEDs, Coffered Wooden Trim & Cascading Chandelier over L-Stairwell Shaft
  addFalseCeilingCove(firstFloorGroup, 23.5, 2.9, 13.6, 4.8, FF_H_FT, FF_Y);
  addBox(firstFloorGroup, ft(10.0), 0.04, ft(2.6), px(23.5), ROOF_Y - ft(0.08), pz(2.9), mats.darkTeak, { castShadow: false });
  [18.5, 22.0, 25.5, 28.8].forEach((lx) => {
    addBox(firstFloorGroup, 0.16, 0.03, 0.16, px(lx), ROOF_Y - ft(0.1), pz(2.9), mats.ledBright, { castShadow: false });
  });
  // Cascading 3-globe chandelier hanging cleanly into the Quarter-Turn Landing stairwell void
  [
    { dx: -0.45, dz: -0.35, drop: 4.5 },
    { dx: 0.35, dz: 0.25, drop: 6.2 },
    { dx: -0.1, dz: 0.5, drop: 7.8 }
  ].forEach((g) => {
    addBox(firstFloorGroup, 0.015, ft(g.drop), 0.015, px(28.5) + g.dx, ROOF_Y - ft(g.drop / 2), pz(2.65) + g.dz, mats.blackMetal);
    const orb = new THREE.Mesh(new THREE.SphereGeometry(0.13, 14, 14), mats.ledBright);
    orb.position.set(px(28.5) + g.dx, ROOF_Y - ft(g.drop), pz(2.65) + g.dz);
    firstFloorGroup.add(orb);
  });

  // Structural Front-Right Balcony Portal Pier (xFt: 41.72, zFt: 33.8..36.325)
  // Physically connects Continuous FF Slab + RED Terrace Parapet up to Unified Front Roof Canopy!
  addBox(ffWalls, ft(1.2), ft(FF_H_FT), ft(2.5), px(41.72), FF_Y + ft(FF_H_FT / 2), pz(35.075), mats.whiteWall, { collide: true });

  // Modern Exterior Cladding & Warm Lighting on Stair Wing & Terrace Wall (white + charcoal stone + walnut fins)
  addBox(ffWalls, ft(1.4), ft(FF_H_FT), ft(1.2), px(30.8), FF_Y + ft(FF_H_FT / 2), pz(5.7), mats.charcoalStone);
  addBox(ffWalls, ft(2.2), ft(FF_H_FT - 0.3), 0.1, px(17.5), FF_Y + ft(FF_H_FT / 2), pz(6.22), mats.walnutSlat);
  addBox(ffWalls, 0.1, ft(FF_H_FT - 0.3), ft(2.4), px(16.38), FF_Y + ft(FF_H_FT / 2), pz(15.2), mats.walnutSlat);
  addBox(ffWalls, ft(2.4), ft(FF_H_FT - 0.3), 0.1, px(13.0), FF_Y + ft(FF_H_FT / 2), pz(-0.36), mats.walnutSlat);
  addBox(ffWalls, 0.04, 0.04, ft(4.2), px(16.4), FF_Y + 0.03, pz(11.5), mats.ledWarm, { castShadow: false });
  addBox(ffWalls, 0.12, 0.28, 0.1, px(16.38), FF_Y + ft(5.4), pz(9.0), mats.blackMetal);
  addBox(ffWalls, 0.08, 0.08, 0.08, px(16.38), FF_Y + ft(5.6), pz(9.0), mats.ledWarm, { castShadow: false });
  addBox(ffWalls, 0.12, 0.28, 0.1, px(16.38), FF_Y + ft(5.4), pz(13.8), mats.blackMetal);
  addBox(ffWalls, 0.08, 0.08, 0.08, px(16.38), FF_Y + ft(5.6), pz(13.8), mats.ledWarm, { castShadow: false });

  // Upper Stair Hall / Gallery Interior Furnishings & Lighting
  addLight(firstFloorGroup, px(12.0), FF_Y + ft(9.6), pz(9.0), 1.9, 13.5); // Unified Upper Hall + Stairwell fill
  addBox(firstFloorGroup, ft(8.5), 0.02, ft(6.5), px(8.5), FF_Y + 0.015, pz(11.5), mats.rug, { castShadow: false });
  addBox(firstFloorGroup, ft(5.5), ft(2.6), ft(1.4), px(7.0), FF_Y + ft(1.3), pz(18.0), mats.walnutWood, { collide: true });
  addBox(firstFloorGroup, ft(3.2), ft(2.2), 0.03, px(7.0), FF_Y + ft(5.8), pz(18.62), mats.artMountain);
  addBox(firstFloorGroup, ft(2.6), ft(1.5), ft(2.6), px(2.5), FF_Y + ft(0.75), pz(16.2), mats.creamFabric, { rounded: true, collide: true });
  addBox(firstFloorGroup, ft(8.0), 0.03, 0.04, px(8.5), FF_Y + ft(10.75), pz(6.0), mats.ledWarm, { castShadow: false });
  addBox(firstFloorGroup, ft(8.0), 0.03, 0.04, px(8.5), FF_Y + ft(10.75), pz(17.0), mats.ledWarm, { castShadow: false });
  addPlant(firstFloorGroup, px(14.5), FF_Y, pz(17.4), 0.85);

  // 1F Bedroom Furnishings (King bed, marble+fluted feature wall, floating nightstands + pendants, glass wardrobe on interior South wall, clear Front window!)
  addLight(firstFloorGroup, px(8), FF_Y + ft(9.5), pz(27.5), 1.8, 9.5);
  addFalseCeilingCove(firstFloorGroup, 8.0, 27.5, 13.5, 14.5, FF_H_FT, FF_Y);
  addBox(firstFloorGroup, 0.04, ft(9.8), ft(11.4), px(0.4), FF_Y + ft(4.9), pz(27.5), mats.walnutSlat);
  addBox(firstFloorGroup, 0.06, ft(9.8), ft(6.6), px(0.44), FF_Y + ft(4.9), pz(27.5), mats.featureMarble);
  addBox(firstFloorGroup, ft(7.4), 0.025, ft(10.2), px(4.5), FF_Y + 0.012, pz(27.5), mats.rug, { castShadow: false });
  addBox(firstFloorGroup, ft(7.0), ft(1.4), ft(6.8), px(4.2), FF_Y + ft(0.7), pz(27.5), mats.creamFabric, { rounded: true, collide: true });
  addBox(firstFloorGroup, ft(0.45), ft(4.1), ft(7.2), px(0.75), FF_Y + ft(2.05), pz(27.5), mats.taupeFabric, { rounded: true });
  addBox(firstFloorGroup, ft(1.7), ft(1.35), ft(5.2), px(8.6), FF_Y + ft(0.68), pz(27.5), mats.taupeFabric, { rounded: true });
  [22.8, 32.2].forEach((bz) => {
    addBox(firstFloorGroup, ft(1.4), ft(0.8), ft(1.8), px(1.1), FF_Y + ft(1.8), pz(bz), mats.walnutWood, { rounded: true });
    addBox(firstFloorGroup, 0.02, ft(4.2), 0.02, px(1.1), FF_Y + ft(6.5), pz(bz), mats.blackMetal);
    const gl = new THREE.Mesh(new THREE.SphereGeometry(0.11, 14, 14), mats.ledBright);
    gl.position.set(px(1.1), FF_Y + ft(4.3), pz(bz));
    firstFloorGroup.add(gl);
  });
  addCurtains(firstFloorGroup, 27.5, 0, FF_Y, 6.0, 'z', 1);
  addCurtains(firstFloorGroup, 8.0, 36, FF_Y, 6.0, 'x', -1);
  // Smoked-glass illuminated wardrobe placed along solid interior South wall (xFt: 1.5..8.5, zFt=20.2, keeping ff_bed_door at xFt=12 wide open!)
  addBox(firstFloorGroup, ft(7.0), ft(9.0), ft(1.9), px(5.0), FF_Y + ft(4.5), pz(20.2), mats.charcoalMatte, { collide: true });
  addBox(firstFloorGroup, ft(6.6), ft(8.2), 0.04, px(5.0), FF_Y + ft(4.5), pz(21.18), mats.smokedGlass, { castShadow: false });
  addBox(firstFloorGroup, ft(6.4), 0.03, 0.03, px(5.0), FF_Y + ft(8.4), pz(20.9), mats.ledWarm, { castShadow: false });
  // Compact floating vanity / study table on Front-Right pier (xFt=13.5, zFt=34.6, clear of Front window xFt: 5..11!)
  addBox(firstFloorGroup, ft(3.8), ft(0.18), ft(1.8), px(13.6), FF_Y + ft(2.5), pz(34.6), mats.walnutWood, { collide: true });
  addBox(firstFloorGroup, ft(2.8), ft(3.2), 0.04, px(13.6), FF_Y + ft(4.8), pz(35.58), mats.mirror);
  addFramedArt(firstFloorGroup, px(3.2), FF_Y + ft(5.4), pz(35.58), 2.2, 2.6, 'x', mats.artMountain);
  addFramedArt(firstFloorGroup, px(15.56), FF_Y + ft(5.4), pz(21.0), 2.4, 2.6, 'z', mats.artBotanical);
  addPlant(firstFloorGroup, px(14.5), FF_Y, pz(22.2), 0.78, mats.brass);

  // Open Terrace Parapet & Frameless Glass Balustrade aligned strictly FLUSH with Ground Floor & Upper Building Wall Planes
  addBox(ffWalls, ft(25.2), ft(1.2), WALL_T, px(28.6), FF_Y + ft(0.6), pz(36.0), mats.whiteWall, { collide: true });
  addBox(ffWalls, ft(25.2), ft(2.2), 0.03, px(28.6), FF_Y + ft(2.3), pz(36.0), mats.glass, { castShadow: false });
  addBox(ffWalls, ft(25.2), 0.05, 0.06, px(28.6), FF_Y + ft(3.4), pz(36.0), mats.blackMetal);
  addBox(ffWalls, WALL_T, ft(3.3), ft(34.125), px(42.0), FF_Y + ft(1.65), pz(16.7375), mats.whiteWall, { collide: true }); // RED Right parapet flush into Portal Pier
  addBox(ffWalls, ft(11.325), ft(3.3), WALL_T, px(36.6625), FF_Y + ft(1.65), pz(0.0), mats.whiteWall, { collide: true }); // BLUE Back parapet Right (xFt: 31..42)
  // Stylish charcoal coping stone caps & accent stone on Open Terrace parapets + rainwater downpipe
  addBox(ffWalls, ft(0.84), ft(0.18), ft(34.2), px(42.0), FF_Y + ft(3.39), pz(16.74), mats.charcoalMatte);
  addBox(ffWalls, ft(11.4), ft(0.18), ft(0.84), px(36.66), FF_Y + ft(3.39), pz(0.0), mats.charcoalMatte);
  addBox(ffWalls, 0.08, ft(3.1), ft(8.2), px(42.34), FF_Y + ft(1.65), pz(15.0), mats.charcoalStone);
  addBox(exteriorPipesGroup, 0.1, ROOF_Y, 0.1, px(42.36), ROOF_Y / 2, pz(0.45), mats.blackMetal); // Vertical rainwater downpipe (BLUE-RED corner)
  addBox(firstFloorGroup, 0.14, 0.1, 0.25, px(42.36), FF_Y + 0.15, pz(0.55), mats.blackMetal); // 1F Terrace rainwater scupper spout

  // Front Balcony Portal Outer Trim, Privacy Adjustable-Look Louver Screens & Front Facade Accent Lighting
  addBox(ffWalls, ft(25.2), 0.04, 0.04, px(28.6), FF_Y - 0.06, pz(36.36), mats.ledWarm, { castShadow: false }); // Front slab under-glow
  addBox(ffWalls, ft(25.4), ft(0.18), 0.14, px(28.7), ROOF_Y - ft(0.09), pz(36.12), mats.charcoalMatte); // Upper dark portal reveal trim
  // Adjustable-look horizontal WPC dark teak louvered sliding shutter frames at Balcony ends (preserving glass railing!)
  [17.8, 39.2].forEach((bxFt) => {
    addBox(ffWalls, ft(2.6), ft(FF_H_FT - 0.3), 0.06, px(bxFt), FF_Y + ft(FF_H_FT / 2), pz(35.5), mats.blackMetal);
    for (let s = 0; s < 13; s++) {
      const slat = addBox(ffWalls, ft(2.4), 0.04, 0.16, px(bxFt), FF_Y + ft(1.4 + s * 0.7), pz(35.5), mats.darkTeak);
      slat.rotation.x = 0.42;
    }
  });
  // Open Terrace Outdoor Lounge Sofa + Coffee Table + Planters
  addBox(firstFloorGroup, ft(2.8), ft(1.3), ft(8.5), px(26.5), FF_Y + ft(0.65), pz(27.0), mats.creamFabric, { rounded: true, collide: true });
  addBox(firstFloorGroup, ft(6.5), ft(1.3), ft(2.8), px(29.8), FF_Y + ft(0.65), pz(24.2), mats.creamFabric, { rounded: true, collide: true });
  addBox(firstFloorGroup, ft(3.2), ft(1.1), ft(3.2), px(30.2), FF_Y + ft(0.55), pz(28.2), mats.walnutWood, { rounded: true });
  [18, 24, 30, 39].forEach((fx) => addPlant(firstFloorGroup, px(fx), FF_Y, pz(34.2), 0.9));
  addPlant(firstFloorGroup, px(39.8), FF_Y, pz(2.5), 0.9);
  addPlant(firstFloorGroup, px(18.0), FF_Y, pz(16.5), 0.85);

  // ========================
  // 6. ROOF GROUP (MONOLITHIC ROOF DATUM + TAMIL NADU DEEP CHAJJAS & ADJUSTABLE BALCONY PERGOLA!)
  // ========================
  // 1) Continuous Left Wing Roof Slab spanning FULL depth from BLUE Back (-0.35) to extended GREEN Front Chajja (39.5)
  addBox(roofGroup, ft(16.7), ft(0.8), ft(39.85), px(8.0), ROOF_Y + ft(0.4), pz(19.575), mats.whiteWall);
  addBox(roofGroup, ft(16.4), 0.04, ft(3.0), px(8.0), ROOF_Y - 0.02, pz(37.9), mats.darkTeak, { castShadow: false });
  addBox(roofGroup, ft(16.2), 0.035, 0.04, px(8.0), ROOF_Y - 0.02, pz(39.3), mats.ledWarm, { castShadow: false }); // Concealed 3000K Front Roof Chajja LED

  // 2) Connected Front Balcony Portal Roof & Open Adjustable Pergola Bay (xFt: 16.0..42.35, zFt: 22.0..39.5)
  // Perimeter framing around Pergola Opening (xFt: 18.2..39.0, zFt: 25.2..35.4)
  addBox(roofGroup, ft(2.4), ft(0.8), ft(17.5), px(17.0), ROOF_Y + ft(0.4), pz(30.75), mats.whiteWall); // Left edge link to Bedroom
  addBox(roofGroup, ft(3.4), ft(0.8), ft(17.5), px(40.65), ROOF_Y + ft(0.4), pz(30.75), mats.whiteWall); // Right Portal Pier Roof
  addBox(roofGroup, ft(21.0), ft(0.8), ft(3.2), px(28.6), ROOF_Y + ft(0.4), pz(23.6), mats.whiteWall); // Rear Balcony Roof Beam
  addBox(roofGroup, ft(26.4), ft(0.82), ft(4.1), px(29.15), ROOF_Y + ft(0.41), pz(37.45), mats.whiteWall); // Large 3'-2" Cantilevered Front Balcony Chajja!
  addBox(roofGroup, ft(25.6), 0.04, ft(3.6), px(29.15), ROOF_Y - 0.02, pz(37.3), mats.darkTeak, { castShadow: false });
  addBox(roofGroup, ft(25.4), 0.03, 0.04, px(29.15), ROOF_Y - 0.02, pz(39.35), mats.ledWarm, { castShadow: false }); // Concealed 3000K Front Chajja Strip
  // 4-sided Matte Black Aluminium Pergola Inner Frame (keeps sky opening transparent between angled louvers!)
  addBox(roofGroup, ft(20.9), ft(0.32), ft(0.18), px(28.6), ROOF_Y + ft(0.28), pz(25.28), mats.blackMetal);
  addBox(roofGroup, ft(20.9), ft(0.32), ft(0.18), px(28.6), ROOF_Y + ft(0.28), pz(35.32), mats.blackMetal);
  addBox(roofGroup, ft(0.18), ft(0.32), ft(10.1), px(18.25), ROOF_Y + ft(0.28), pz(30.3), mats.blackMetal);
  addBox(roofGroup, ft(0.18), ft(0.32), ft(10.1), px(38.95), ROOF_Y + ft(0.28), pz(30.3), mats.blackMetal);
  // Concealed 3000K Warm LED Strips tucked inside Pergola Front & Back Beams
  addBox(roofGroup, ft(20.4), 0.025, 0.03, px(28.6), ROOF_Y + ft(0.14), pz(25.4), mats.ledWarm, { castShadow: false });
  addBox(roofGroup, ft(20.4), 0.025, 0.03, px(28.6), ROOF_Y + ft(0.14), pz(35.2), mats.ledWarm, { castShadow: false });
  // Cross runner ribs & adjustable-looking pivot actuator linkage bar
  addBox(roofGroup, ft(20.6), ft(0.16), 0.07, px(28.6), ROOF_Y + ft(0.45), pz(28.2), mats.blackMetal);
  addBox(roofGroup, ft(20.6), ft(0.16), 0.07, px(28.6), ROOF_Y + ft(0.45), pz(32.4), mats.blackMetal);
  addBox(roofGroup, ft(20.2), 0.035, 0.035, px(28.6), ROOF_Y + ft(0.56), pz(30.3), mats.steel); // Motorized actuator link rod
  // 18 Horizontal Adjustable-Look Dark Teak WPC / Aluminium Louver Blades (28° tropical tilt)
  for (let b = 0; b < 18; b++) {
    const bx = px(18.8 + b * 1.15);
    const blade = addBox(roofGroup, ft(0.55), 0.035, ft(9.9), bx, ROOF_Y + ft(0.3), pz(30.3), mats.darkTeak);
    blade.rotation.z = 0.48; // Tilted 28 deg to block harsh Tamil Nadu overhead sun & shed rain!
    addBox(roofGroup, 0.03, ft(0.18), 0.03, bx, ROOF_Y + ft(0.42), pz(30.3), mats.blackMetal); // Pivot bracket stem
  }
  // Recessed 3000K downlight spots around Balcony Soffit Border
  [17.0, 22.5, 28.5, 34.5, 40.5].forEach((fx) => {
    addBox(roofGroup, 0.16, 0.03, 0.16, px(fx), ROOF_Y - 0.02, pz(37.4), mats.ledBright, { castShadow: false });
  });
  // Signature Front-Left Double Crown Overhang (Dark Teak Louver Parapet + Floating Extended White Crown Chajja + 3000K Cove)
  addBox(roofGroup, ft(12.6), ft(1.4), ft(3.8), px(9.9), ROOF_Y + ft(1.5), pz(35.3), mats.darkTeak);
  addBox(roofGroup, ft(17.4), ft(0.48), ft(5.8), px(8.2), ROOF_Y + ft(2.4), pz(36.3), mats.whiteWall);
  addBox(roofGroup, ft(17.44), ft(0.5), 0.05, px(8.2), ROOF_Y + ft(2.4), pz(39.22), mats.blackMetal);
  addBox(roofGroup, ft(16.6), 0.035, 0.045, px(8.2), ROOF_Y + ft(2.14), pz(39.05), mats.ledWarm, { castShadow: false });
  // 3) Connected Staircase Enclosure Roof Slab (xFt: 16.0..31.4, zFt: -0.35..6.8) welded seamlessly onto Left Wing Roof at xFt=16.0!
  addBox(roofGroup, ft(15.4), ft(0.8), ft(7.15), px(23.7), ROOF_Y + ft(0.4), pz(3.225), mats.whiteWall);
  addBox(roofGroup, ft(14.8), 0.04, ft(6.4), px(23.4), ROOF_Y - 0.02, pz(3.4), mats.walnutSlat, { castShadow: false });
  addBox(roofGroup, ft(14.8), 0.03, 0.04, px(23.4), ROOF_Y - 0.02, pz(6.6), mats.ledWarm, { castShadow: false });

  // 4) ROOFTOP WATERPROOFING, CONTINUOUS 3'-0" HALF-WALL PARAPET & ELEVATED WATER TANK (Rear BLUE-YELLOW Corner)
  const ROOF_TOP_Y = ROOF_Y + ft(0.8);
  const paraH = ft(3.0); // Uniform 3'-0" rooftop half-wall
  const paraCopeH = ft(0.18);
  const addRooftopParapet = (x1: number, z1: number, x2: number, z2: number) => {
    const dx = x2 - x1;
    const dz = z2 - z1;
    const len = Math.hypot(dx, dz);
    const cx = px((x1 + x2) / 2);
    const cz = pz((z1 + z2) / 2);
    const horizontal = Math.abs(dx) >= Math.abs(dz);
    const w = horizontal ? ft(len) + WALL_T : WALL_T;
    const d = horizontal ? WALL_T : ft(len) + WALL_T;
    const copeW = horizontal ? ft(len) + WALL_T + 0.06 : WALL_T + 0.06;
    const copeD = horizontal ? WALL_T + 0.06 : ft(len) + WALL_T + 0.06;
    addBox(roofGroup, w, paraH, d, cx, ROOF_TOP_Y + paraH / 2, cz, mats.whiteWall, { collide: true });
    addBox(roofGroup, copeW, paraCopeH, copeD, cx, ROOF_TOP_Y + paraH + paraCopeH / 2, cz, mats.charcoalMatte);
  };

  // Waterproof elastomeric cool-roof membrane over Left Wing & Stair Head rooftop decks + drainage scuppers
  addBox(roofGroup, ft(15.6), 0.04, ft(33.2), px(8.0), ROOF_TOP_Y + 0.02, pz(16.9), mats.roofWaterproof, { castShadow: false });
  addBox(roofGroup, ft(14.8), 0.04, ft(5.8), px(23.4), ROOF_TOP_Y + 0.02, pz(3.1), mats.roofWaterproof, { castShadow: false });
  // Waterproof chamfered perimeter skirting fillet & matte-black rainwater drainage downpipes on BLUE Back wall
  addBox(roofGroup, ft(15.4), 0.08, 0.1, px(8.0), ROOF_TOP_Y + 0.04, pz(0.38), mats.charcoalMatte);
  addBox(exteriorPipesGroup, 0.1, ROOF_Y + ft(0.8), 0.1, px(10.5), (ROOF_Y + ft(0.8)) / 2, pz(-0.38), mats.blackMetal);
  addBox(roofGroup, 0.16, 0.12, 0.28, px(10.5), ROOF_TOP_Y + 0.08, pz(-0.18), mats.blackMetal); // Sump scupper
  addBox(exteriorPipesGroup, 0.1, ROOF_Y + ft(0.8), 0.1, px(29.8), (ROOF_Y + ft(0.8)) / 2, pz(-0.38), mats.blackMetal);
  addBox(roofGroup, 0.16, 0.12, 0.28, px(29.8), ROOF_TOP_Y + 0.08, pz(-0.18), mats.blackMetal);

  // Continuous 3'-0" Rooftop Half-Wall around open rooftop edges (kept behind zFt=33.8 so Front Crown stays clean!)
  addRooftopParapet(0, 0, 0, 33.8);       // YELLOW Left rooftop edge
  addRooftopParapet(0, 0, 30.8, 0);       // BLUE Back rooftop edge
  addRooftopParapet(30.8, 0, 30.8, 6.2);  // Stair Head East edge
  addRooftopParapet(16.0, 6.2, 30.8, 6.2); // Stair Head Terrace-facing parapet
  addRooftopParapet(16.0, 6.2, 16.0, 33.8); // Left Wing Inner parapet overlooking Open Terrace
  // Charcoal stone accent sections along rooftop half-wall outer faces
  addBox(roofGroup, 0.08, paraH - 0.15, ft(7.5), px(-0.35), ROOF_TOP_Y + paraH / 2, pz(15.5), mats.charcoalStone);
  addBox(roofGroup, ft(8.5), paraH - 0.15, 0.08, px(15.0), ROOF_TOP_Y + paraH / 2, pz(-0.35), mats.charcoalStone);
  addBox(roofGroup, 0.08, paraH - 0.15, ft(6.5), px(16.35), ROOF_TOP_Y + paraH / 2, pz(19.0), mats.charcoalStone);

  // Wall-mounted matte black steel maintenance access ladder from 1F Open Terrace up to Rooftop (xFt=16.4, zFt=8.2)
  addBox(firstFloorGroup, 0.04, ft(14.0), 0.04, px(16.5), FF_Y + ft(7.0), pz(7.5), mats.blackMetal);
  addBox(firstFloorGroup, 0.04, ft(14.0), 0.04, px(16.5), FF_Y + ft(7.0), pz(9.0), mats.blackMetal);
  for (let r = 0; r < 12; r++) {
    addBox(firstFloorGroup, 0.035, 0.035, ft(1.5), px(16.5), FF_Y + ft(1.1 + r * 1.15), pz(8.25), mats.blackMetal);
  }

  // Elevated RCC Water Tank Platform at Rear-Left Corner (BLUE-YELLOW, xFt: 1.5..6.8, zFt: 1.5..6.8, completely concealed from Front!)
  const tankCx = px(4.15);
  const tankCz = pz(4.15);
  const rccPierH = ft(2.5);
  const rccSlabT = ft(0.5);
  const tankBaseY = ROOF_TOP_Y + rccPierH + rccSlabT;
  [1.9, 6.4].forEach((tx) => {
    [1.9, 6.4].forEach((tz) => {
      addBox(roofGroup, ft(0.6), rccPierH, ft(0.6), px(tx), ROOF_TOP_Y + rccPierH / 2, pz(tz), mats.concrete, { collide: true });
    });
  });
  addBox(roofGroup, ft(5.6), rccSlabT, ft(5.6), tankCx, ROOF_TOP_Y + rccPierH + rccSlabT / 2, tankCz, mats.concrete, { collide: true });
  // Waterproof step block on maintenance side (+Z facing zFt=7.4 walkway)
  addBox(roofGroup, ft(2.4), ft(0.8), ft(1.2), tankCx, ROOF_TOP_Y + ft(0.4), pz(7.3), mats.concrete);

  // Dark-Grey / Matte-Black Cylindrical Triple-Layer Water Tank (diameter 4'-2", height 4'-10" + ribbed rings & manhole lid)
  const tankR = ft(2.1);
  const tankH = ft(4.8);
  const tankBody = new THREE.Mesh(new THREE.CylinderGeometry(tankR, tankR, tankH, 32), mats.charcoalMatte);
  tankBody.position.set(tankCx, tankBaseY + tankH / 2, tankCz);
  tankBody.castShadow = true;
  tankBody.receiveShadow = true;
  roofGroup.add(tankBody);
  const tankCap = new THREE.Mesh(new THREE.CylinderGeometry(tankR * 0.88, tankR, ft(0.32), 32), mats.charcoalMatte);
  tankCap.position.set(tankCx, tankBaseY + tankH + ft(0.16), tankCz);
  roofGroup.add(tankCap);
  const tankLid = new THREE.Mesh(new THREE.CylinderGeometry(ft(0.75), ft(0.75), ft(0.22), 20), mats.blackMetal);
  tankLid.position.set(tankCx, tankBaseY + tankH + ft(0.38), tankCz + ft(0.55)); // Accessible towards front walkway
  roofGroup.add(tankLid);
  // 5 Horizontal structural reinforcement ribs around cylinder
  [0.65, 1.45, 2.35, 3.25, 4.15].forEach((ry) => {
    const rib = new THREE.Mesh(new THREE.TorusGeometry(tankR + 0.015, 0.025, 8, 32), mats.blackMetal);
    rib.rotation.x = Math.PI / 2;
    rib.position.set(tankCx, tankBaseY + ft(ry), tankCz);
    roofGroup.add(rib);
  });

  // Modern Architectural Louver Concealment Screen (Front +Z & Terrace-Facing +X) shielding tank cleanly from Front/Terrace!
  const scrH = ft(7.6);
  const addPipe = (w: number, h: number, d: number, x: number, y: number, z: number, mat: THREE.Material = mats.steel) =>
    addBox(roofGroup, w, h, d, x, y, z, mat);
  // Screen corner posts & upper frame
  addBox(roofGroup, ft(0.24), scrH, ft(0.24), px(7.6), ROOF_TOP_Y + scrH / 2, pz(7.6), mats.blackMetal);
  addBox(roofGroup, ft(0.24), scrH, ft(0.24), px(7.6), ROOF_TOP_Y + scrH / 2, pz(0.45), mats.blackMetal);
  addBox(roofGroup, ft(0.24), scrH, ft(0.24), px(0.45), ROOF_TOP_Y + scrH / 2, pz(7.6), mats.blackMetal);
  // East-facing louver screen (xFt=7.6, zFt: 0.45..7.6) + Front-facing half screen leaving 2'-8" maintenance entry gap (xFt: 0.45..4.8)
  for (let s = 0; s < 10; s++) {
    const ly = ROOF_TOP_Y + ft(0.9 + s * 0.72);
    addBox(roofGroup, 0.05, ft(0.14), ft(7.0), px(7.6), ly, pz(4.025), mats.darkTeak);
    addBox(roofGroup, ft(4.3), ft(0.14), 0.05, px(2.6), ly, pz(7.6), mats.darkTeak); // Leaves xFt: 4.8..7.6 clear access!
  }

  // Plumbing Connections, Red Gate Valves & Overflow Drainage
  // 1) Inlet Supply Riser climbing BLUE back chase into top of tank + red shutoff valve (vertical chase in exteriorPipesGroup)
  addBox(exteriorPipesGroup, 0.06, ROOF_TOP_Y - GF_Y, 0.06, px(6.7), (ROOF_TOP_Y + GF_Y) / 2, pz(-0.36), mats.steel);
  addPipe(0.06, tankBaseY + ft(4.4) - ROOF_TOP_Y, 0.06, px(6.7), (tankBaseY + ft(4.4) + ROOF_TOP_Y) / 2, pz(-0.36), mats.steel);
  addPipe(0.06, 0.06, pz(4.15) - pz(-0.36), px(6.7), tankBaseY + ft(4.35), (pz(4.15) + pz(-0.36)) / 2, mats.steel);
  addPipe(ft(2.6), 0.06, 0.06, px(5.4), tankBaseY + ft(4.35), pz(4.15), mats.steel);
  addBox(roofGroup, 0.14, 0.14, 0.08, px(6.4), tankBaseY + ft(4.35), pz(3.5), mats.valveRed); // Inlet shutoff valve
  // 2) Main Outlet Supply Line dropping into BLUE wet-wall chase + red isolation gate valve (vertical chase in exteriorPipesGroup)
  addPipe(ft(1.8), 0.075, 0.075, px(6.5), tankBaseY + ft(0.35), pz(4.15), mats.blackMetal);
  addPipe(0.075, 0.075, pz(4.15) - pz(-0.36), px(7.4), tankBaseY + ft(0.35), (pz(4.15) + pz(-0.36)) / 2, mats.blackMetal);
  addPipe(0.075, tankBaseY + ft(0.35) - ROOF_TOP_Y, 0.075, px(7.4), (tankBaseY + ft(0.35) + ROOF_TOP_Y) / 2, pz(-0.36), mats.blackMetal);
  addBox(exteriorPipesGroup, 0.075, ROOF_TOP_Y - ft(3.0), 0.075, px(7.4), (ROOF_TOP_Y + ft(3.0)) / 2, pz(-0.36), mats.blackMetal);
  addBox(roofGroup, 0.14, 0.14, 0.08, px(6.6), tankBaseY + ft(0.35), pz(4.15), mats.valveRed); // Outlet gate valve
  // 3) Overflow & Air Vent Pipe draining cleanly toward BLUE parapet rainwater sump
  addPipe(0.055, 0.055, ft(3.2), px(2.7), tankBaseY + ft(4.2), pz(2.3), mats.steel);
  addPipe(0.055, tankBaseY + ft(4.2) - (ROOF_TOP_Y + 0.12), 0.055, px(2.7), (tankBaseY + ft(4.2) + ROOF_TOP_Y + 0.12) / 2, pz(0.75), mats.steel);

  // ========================
  // 7. FOUNDATION, SPREAD LABELS & 3D ORIENTATION STRIPS
  // ========================
  buildFoundation();
  buildOrientationStripes();
  buildSpreadLabels();

  function buildStraightHallStaircase() {
    // EXACT L-SHAPED QUARTER-TURN STAIRCASE (17 Equal 8.29" Risers Total):
    // 1) Flight 1: Exactly 3 straight granite steps going North/Back (-Z: zFt=7.15 -> 4.75 along xFt: 26.5..30.5)
    // 2) Quarter-Turn Landing: 4'-1" x 4'-2" platform at Back-Right corner (xFt: 26.5..30.6, zFt: 0.55..4.75) at 4/17*FF_Y
    // 3) 90° LEFT Turn -> Flight 2: All 12 remaining steps climb Leftward (-X: xFt=26.5 -> 16.5 along zFt: 0.58..4.72) to FF_Y!
    const totalRisers = 17;
    const f1W = ft(4.0);
    const f1Cx = px(28.5);
    const f1Depth = ft(0.8);

    // Flight 1 — Exactly 3 Straight Granite Steps + Warm 3000K Step LEDs
    for (let i = 0; i < 3; i++) {
      const sz = pz(7.15 - (i + 0.5) * 0.8);
      const sy = ((i + 1) / totalRisers) * FF_Y;
      addBox(groundFloorGroup, f1W, 0.085, f1Depth + 0.03, f1Cx, sy - 0.042, sz, mats.darkGranite, { rounded: true });
      addBox(groundFloorGroup, f1W - 0.06, 0.024, 0.026, f1Cx, sy - 0.09, sz + f1Depth / 2, mats.ledWarm, { castShadow: false });
      // Solid riser skirt under each step
      addBox(groundFloorGroup, f1W - 0.04, FF_Y / totalRisers - 0.02, 0.04, f1Cx, sy - FF_Y / (totalRisers * 2), sz + f1Depth / 2 - 0.04, mats.beigeWall);
    }

    // Quarter-Turn Corner Landing (xFt: 26.5..30.6, zFt: 0.55..4.75, elevation 4/17 * FF_Y)
    const landY = (4 / totalRisers) * FF_Y;
    addBox(groundFloorGroup, ft(4.15), 0.14, ft(4.2), px(28.55), landY - 0.07, pz(2.65), mats.darkGranite, { rounded: true });
    addBox(groundFloorGroup, 0.026, 0.024, ft(4.0), px(26.52), landY - 0.14, pz(2.65), mats.ledWarm, { castShadow: false });
    addBox(groundFloorGroup, ft(4.05), landY - 0.14, ft(4.1), px(28.55), (landY - 0.14) / 2, pz(2.65), mats.beigeWall, { collide: true });

    // Flight 2 — 90° LEFT Turn: 12 Steps continuing Leftward (-X from xFt=26.5 to flush top at xFt=16.5)
    const f2Steps = 12;
    const f2XStart = px(26.5);
    const f2XEnd = px(16.5);
    const f2Run = Math.abs(f2XStart - f2XEnd);
    const f2StepW = f2Run / f2Steps;
    for (let j = 0; j < f2Steps; j++) {
      const sx = f2XStart - (j + 0.5) * f2StepW;
      const sy = ((j + 5) / totalRisers) * FF_Y;
      addBox(groundFloorGroup, f2StepW + 0.03, 0.085, ft(4.15), sx, sy - 0.042, pz(2.65), mats.darkGranite, { rounded: true });
      addBox(groundFloorGroup, 0.026, 0.024, ft(3.95), sx + f2StepW / 2, sy - 0.09, pz(2.65), mats.ledWarm, { castShadow: false });
    }

    // Premium Glass Railings + Black Metal Supports + Natural Teak Wooden Handrails
    // A) Flight 1 Left Glass Balustrade (xFt = 26.5, zFt: 4.75 -> 7.15) + Entry Posts
    const f1Run = pz(7.15) - pz(4.75);
    const f1Rise = landY;
    const f1Len = Math.hypot(f1Run, f1Rise);
    const f1Ang = Math.atan2(f1Rise, f1Run);
    const railF1 = new THREE.Group();
    railF1.position.set(px(26.5), f1Rise / 2, (pz(7.15) + pz(4.75)) / 2);
    railF1.rotation.x = f1Ang;
    groundFloorGroup.add(railF1);
    addBox(railF1, 0.03, 0.92, f1Len, 0, 0.5, 0, mats.glass, { castShadow: false });
    addBox(railF1, 0.065, 0.055, f1Len + 0.04, 0, 0.98, 0, mats.darkTeak);
    addBox(groundFloorGroup, 0.06, ft(3.2), 0.06, px(26.5), ft(1.6), pz(7.15), mats.blackMetal);
    addBox(groundFloorGroup, 0.06, ft(3.2), 0.06, px(30.52), ft(1.6), pz(7.15), mats.blackMetal);
    addBox(groundFloorGroup, 0.06, ft(3.2), 0.06, px(26.5), landY + ft(1.6), pz(4.75), mats.blackMetal);

    // B) Flight 2 Inner Hall Glass Balustrade (zFt = 4.75, xFt: 26.5 -> 16.5) + Top Post
    const f2Rise = FF_Y - landY;
    const f2Len = Math.hypot(f2Run, f2Rise);
    const f2Ang = Math.atan2(f2Rise, f2Run);
    const railF2 = new THREE.Group();
    railF2.position.set((f2XStart + f2XEnd) / 2, (landY + FF_Y) / 2, pz(4.75));
    railF2.rotation.z = -f2Ang;
    groundFloorGroup.add(railF2);
    addBox(railF2, f2Len, 0.94, 0.03, 0, 0.52, 0, mats.glass, { castShadow: false });
    addBox(railF2, f2Len, 0.055, 0.065, 0, 1.0, 0, mats.darkTeak);
    addBox(railF2, f2Len, 0.03, 0.04, 0, 0.08, 0, mats.blackMetal);
    addBox(groundFloorGroup, 0.06, ft(3.3), 0.06, f2XEnd, FF_Y + ft(1.65), pz(4.75), mats.blackMetal);

    // C) Wall-Mounted Natural Wooden Grab Handrails (BLUE Back wall + RED Landing side)
    const wallRailF2 = new THREE.Group();
    wallRailF2.position.set((f2XStart + f2XEnd) / 2, (landY + FF_Y) / 2, pz(0.5));
    wallRailF2.rotation.z = -f2Ang;
    groundFloorGroup.add(wallRailF2);
    addBox(wallRailF2, f2Len, 0.05, 0.05, 0, 0.95, 0, mats.darkTeak);
    addBox(groundFloorGroup, 0.05, 0.05, ft(4.1), px(30.52), landY + ft(3.0), pz(2.65), mats.darkTeak);

    // D) Cream Walls, Wooden Vertical Slat Panels, Illuminated Decorative Niches, Photo Frames, Sconces & Plants!
    // Tall vertical teak wood slat accents at Landing Corner & Top Flight arrival
    addBox(groundFloorGroup, ft(4.0), ft(10.5), 0.05, px(28.5), ft(5.25), pz(0.42), mats.walnutSlat);
    addBox(groundFloorGroup, ft(1.4), ft(10.5), 0.05, px(16.8), ft(5.25), pz(4.9), mats.walnutSlat);
    // Recessed Illuminated Decorative Wall Niche 1 (Landing East Wall xFt=30.58) with golden vase
    addBox(groundFloorGroup, 0.14, ft(2.8), ft(2.4), px(30.56), landY + ft(4.8), pz(2.65), mats.charcoalMatte);
    addBox(groundFloorGroup, 0.04, 0.025, ft(2.2), px(30.54), landY + ft(6.15), pz(2.65), mats.ledWarm, { castShadow: false });
    const nVase = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.13, 0.36, 14), mats.brass);
    nVase.position.set(px(30.52), landY + ft(3.9), pz(2.65));
    groundFloorGroup.add(nVase);
    // Recessed Illuminated Decorative Wall Niche 2 (Mid-Flight North BLUE Wall xFt=21.0)
    addBox(groundFloorGroup, ft(2.8), ft(2.2), 0.14, px(21.0), ft(10.2), pz(0.44), mats.charcoalMatte);
    addBox(groundFloorGroup, ft(2.6), 0.025, 0.04, px(21.0), ft(11.25), pz(0.48), mats.ledWarm, { castShadow: false });
    // Staggered Family Photo Frames & Modern Warm Wall Sconces along staircase wall
    for (let p = 0; p < 5; p++) {
      const fx = f2XStart - (p + 0.7) * (f2Run / 5.5);
      const fy = landY + ((p + 0.7) / 5.5) * f2Rise + ft(4.2);
      addFramedArt(groundFloorGroup, fx, fy, pz(0.42), 1.35, 1.7, 'x', photoMats[p % photoMats.length]);
    }
    addFramedArt(groundFloorGroup, px(28.5), landY + ft(5.4), pz(0.46), 2.2, 2.8, 'x', mats.artMountain);
    [29.5, 25.2, 21.5, 18.0].forEach((sx, idx) => {
      const ly = idx === 0 ? landY + ft(5.4) : landY + (idx / 3) * f2Rise + ft(3.0);
      addWallSconce(groundFloorGroup, px(sx), ly, pz(0.46));
    });

    // Under-Stair Illuminated Marble Pebble Garden + Indoor Plants (under Flight 2, clear of Flight 1 & Dining!)
    addBox(groundFloorGroup, ft(7.6), ft(0.75), ft(3.9), px(21.0), ft(0.375), pz(2.65), mats.charcoalMatte, { collide: true });
    addBox(groundFloorGroup, ft(7.3), 0.04, ft(3.6), px(21.0), ft(0.76), pz(2.65), mats.quartz, { castShadow: false });
    addBox(groundFloorGroup, 0.03, 0.02, ft(3.8), px(24.85), 0.04, pz(2.65), mats.ledWarm, { castShadow: false });
    [18.2, 21.0, 23.8].forEach((pxFt) => addPlant(groundFloorGroup, px(pxFt), ft(0.78), pz(2.65), 0.72));
    addPlant(groundFloorGroup, px(25.4), 0, pz(7.0), 0.92, mats.brass); // Entry accent indoor palm beside Step 1

    // Register 2-flight + Quarter-Turn Landing FPS traversal ramps!
    stairRamps.push(
      {
        minX: px(26.5),
        maxX: px(30.8),
        minZ: pz(4.75),
        maxZ: pz(7.35),
        axis: 'z',
        start: pz(7.15),
        end: pz(4.75),
        yStart: GF_Y,
        yEnd: (3 / totalRisers) * FF_Y
      },
      {
        minX: px(26.5),
        maxX: px(30.8),
        minZ: pz(0.4),
        maxZ: pz(4.75),
        axis: 'flat',
        start: 0,
        end: 1,
        yStart: landY,
        yEnd: landY
      },
      {
        minX: px(16.3),
        maxX: px(26.5),
        minZ: pz(0.4),
        maxZ: pz(4.85),
        axis: 'x',
        start: f2XStart,
        end: f2XEnd,
        yStart: landY,
        yEnd: FF_Y
      }
    );
  }

  function buildFoundation() {
    const soilMat = new THREE.MeshStandardMaterial({ color: 0x5c4634, roughness: 0.96, metalness: 0.01 });
    const pitWallMat = new THREE.MeshStandardMaterial({ color: 0x4a3829, roughness: 0.96, metalness: 0.01 });
    const pccMat = new THREE.MeshStandardMaterial({ color: 0xb7b2a6, roughness: 0.92, metalness: 0.02 });
    const footingMat = new THREE.MeshStandardMaterial({ color: 0x8d9299, roughness: 0.86, metalness: 0.04 });
    const masonryStemMat = new THREE.MeshStandardMaterial({ color: 0x6c655c, roughness: 0.92, metalness: 0.02 });
    const colHighlightMat = new THREE.MeshStandardMaterial({ color: 0xe3a857, roughness: 0.5, metalness: 0.15 });

    const depthM = ft(FOUNDATION_DEPTH_FT);
    const pMinX = px(-1.8);
    const pMaxX = px(43.8);
    const pMinZ = pz(-1.8);
    const pMaxZ = pz(37.8);
    const pW = pMaxX - pMinX;
    const pD = pMaxZ - pMinZ;
    const pCx = (pMinX + pMaxX) / 2;
    const pCz = (pMinZ + pMaxZ) / 2;

    // Excavated Soil Pit Floor & Retaining Earth Sides (-5'-6" below GL)
    addBox(foundationGroup, pW, 0.18, pD, pCx, -depthM - 0.09, pCz, soilMat, { castShadow: false });
    addBox(foundationGroup, pW + 0.16, depthM, 0.12, pCx, -depthM / 2, pMinZ, pitWallMat);
    addBox(foundationGroup, pW + 0.16, depthM, 0.12, pCx, -depthM / 2, pMaxZ, pitWallMat);
    addBox(foundationGroup, 0.12, depthM, pD, pMinX, -depthM / 2, pCz, pitWallMat);
    addBox(foundationGroup, 0.12, depthM, pD, pMaxX, -depthM / 2, pCz, pitWallMat);

    const pccH = ft(0.5);
    const pad1H = ft(0.95);
    const pad2H = ft(0.7);
    const plinthH = ft(PLINTH_DEPTH_FT);

    STRUCTURAL_COLUMNS.forEach((col) => {
      const cx = px(col.xFt);
      const cz = pz(col.zFt);
      const pccW = ft(col.pccSizeFt);
      const pad1W = ft(col.padSizeFt);
      const pad2W = ft(col.padSizeFt * 0.56);

      // 1) Compacted M10 Lean Concrete PCC Bed
      addBox(foundationGroup, pccW, pccH, pccW, cx, -depthM + pccH / 2, cz, pccMat, { castShadow: false });
      // 2) Bottom RCC Pad Footing
      const yPad1 = -depthM + pccH + pad1H / 2;
      addBox(foundationGroup, pad1W, pad1H, pad1W, cx, yPad1, cz, footingMat);
      // 3) Upper Stepped Haunch / Pedestal Footing
      const yPad2 = -depthM + pccH + pad1H + pad2H / 2;
      addBox(foundationGroup, pad2W, pad2H, pad2W, cx, yPad2, cz, footingMat);
      // 4) RCC Column Shaft rising cleanly up to Plinth / GF Level (0'-0")
      const colBottomY = -depthM + pccH + pad1H;
      const colH = -colBottomY;
      addBox(foundationGroup, ft(col.colWFt), colH, ft(col.colDFt), cx, colBottomY + colH / 2, cz, mats.concrete);
      addBox(
        foundationGroup,
        ft(col.colWFt + 0.14),
        ft(0.18),
        ft(col.colDFt + 0.14),
        cx,
        -0.02,
        cz,
        col.supports1F ? colHighlightMat : mats.blackMetal,
        { castShadow: false }
      );
    });

    // Continuous RCC Plinth Beams (PB1..PB13) + Under-Beam Masonry Trench Stem Walls
    const stemH = ft(1.4);
    const stemY = -plinthH - stemH / 2;
    const beamY = -plinthH / 2;
    PLINTH_BEAMS.forEach((pb) => {
      const x1 = px(pb.x1Ft);
      const z1 = pz(pb.z1Ft);
      const x2 = px(pb.x2Ft);
      const z2 = pz(pb.z2Ft);
      const dx = x2 - x1;
      const dz = z2 - z1;
      const isH = Math.abs(dx) >= Math.abs(dz);
      const len = Math.hypot(dx, dz) + ft(0.75);
      const bx = (x1 + x2) / 2;
      const bz = (z1 + z2) / 2;

      addBox(foundationGroup, isH ? len : ft(1.1), stemH, isH ? ft(1.1) : len, bx, stemY, bz, masonryStemMat);
      addBox(foundationGroup, isH ? len : ft(0.8), plinthH, isH ? ft(0.8) : len, bx, beamY, bz, footingMat);
      addBox(foundationGroup, isH ? len : ft(0.82), 0.04, isH ? ft(0.82) : len, bx, -0.01, bz, mats.charcoalMatte, { castShadow: false });
    });

    // Sitout Front Entry Steps Strip Foundation (xFt: 16..31, zFt: 36..39.2)
    addBox(foundationGroup, ft(15.2), ft(2.2), ft(3.2), px(23.5), -ft(1.1), pz(37.6), masonryStemMat);
    addBox(foundationGroup, ft(15.4), ft(0.5), ft(3.4), px(23.5), -ft(2.35), pz(37.6), pccMat, { castShadow: false });
  }

  function buildOrientationStripes() {
    const addStripe = (w: number, d: number, x: number, z: number, hex: number) => {
      const m = new THREE.Mesh(new THREE.BoxGeometry(w, 0.06, d), new THREE.MeshBasicMaterial({ color: hex }));
      m.position.set(x, 0.04, z);
      dimensionGroup.add(m);
    };
    addStripe(ft(42), 0.14, px(21), pz(37.2), 0x2fd662); // GREEN = FRONT (+Z)
    addStripe(ft(42), 0.14, px(21), pz(-1.2), 0x3b8bff); // BLUE = BACK (-Z)
    addStripe(0.14, ft(36), px(-1.2), pz(18), 0xffd633); // YELLOW = LEFT (-X)
    addStripe(0.14, ft(36), px(43.2), pz(18), 0xff3b3b); // RED = RIGHT (+X)
  }

  function buildSpreadLabels() {
    const bays: { title: string; sub: string; x: number; z: number; accent: string }[] = [
      { title: '01 · FOUNDATION & FOOTINGS', sub: "22 RCC Pad Footings · Plinth Beams · -5'-6\"", x: -8.2, z: -14.8, accent: '#e3a857' },
      { title: '02 · GROUND FLOOR PLAN', sub: "42'-0\" × 36'-0\" · Master, Bath, Hall, Kitchen, Dining", x: 8.2, z: -14.8, accent: '#6be585' },
      { title: '03 · FIRST FLOOR & TERRACE', sub: 'Upper Stair Hall + 1F Bedroom + Open Terrace', x: -8.2, z: 15.8, accent: '#7ec8ff' },
      { title: '04 · ROOF, PERGOLA & TANK', sub: "3'-0\" Parapet + Louver Pergola + Overhead Tank", x: 8.2, z: 15.8, accent: '#f2b76b' }
    ];
    bays.forEach((b) => {
      const c = document.createElement('canvas');
      c.width = 640;
      c.height = 140;
      const ctx = c.getContext('2d')!;
      ctx.fillStyle = '#0e131e';
      ctx.fillRect(0, 0, 640, 140);
      ctx.strokeStyle = b.accent;
      ctx.lineWidth = 6;
      ctx.strokeRect(4, 4, 632, 132);
      ctx.fillStyle = b.accent;
      ctx.font = '700 34px "Segoe UI", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(b.title, 320, 60);
      ctx.fillStyle = '#d7dde8';
      ctx.font = '500 22px "Segoe UI", sans-serif';
      ctx.fillText(b.sub, 320, 104);
      const tex = new THREE.CanvasTexture(c);
      tex.colorSpace = THREE.SRGBColorSpace;
      const mat = new THREE.MeshBasicMaterial({ map: tex });
      const plaque = new THREE.Mesh(new THREE.PlaneGeometry(8.6, 1.9), mat);
      plaque.rotation.x = -Math.PI / 2;
      plaque.position.set(b.x, 0.25, b.z);
      spreadLabelsGroup.add(plaque);
    });
  }

  return {
    rootGroup,
    exteriorGroup,
    exteriorPipesGroup,
    foundationGroup,
    groundFloorGroup,
    firstFloorGroup,
    roofGroup,
    dimensionGroup,
    spreadLabelsGroup,
    pitCoverMesh,
    wallGroups,
    roomMeshes,
    colliders,
    doors,
    stairRamps,
    lights,
    ledMaterials,
    dispose() {
      const disposedGeos = new Set<THREE.BufferGeometry>();
      const disposedMats = new Set<THREE.Material>();
      rootGroup.traverse((obj) => {
        if ((obj as THREE.Mesh).isMesh) {
          const mesh = obj as THREE.Mesh;
          if (mesh.geometry && !disposedGeos.has(mesh.geometry)) {
            disposedGeos.add(mesh.geometry);
            mesh.geometry.dispose();
          }
          const mList = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
          mList.forEach((m) => {
            if (m && !disposedMats.has(m)) {
              disposedMats.add(m);
              m.dispose();
            }
          });
        }
      });
    }
  };
}
