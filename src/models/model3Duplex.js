import * as THREE from 'three';

const H = 3.55;
const SLAB = 0.25;
const GF_Y = 0;
const FF_Y = H + SLAB; // 3.80m
const ROOF_Y = FF_Y + H; // 7.35m
const PLOT = { minX: -7.4, maxX: 7.4, minZ: -8.8, maxZ: 9.2 };

const ROOM_ZONES = [
  // Ground Floor
  { name: 'Car Parking Porch', floor: 0, minX: -6.2, maxX: -0.4, minZ: 4.0, maxZ: 7.6 },
  { name: 'Double-Height Living Hall', floor: 0, minX: -0.2, maxX: 6.2, minZ: -1.6, maxZ: 4.0 },
  { name: 'Dining & Kitchen', floor: 0, minX: 1.5, maxX: 6.2, minZ: -7.0, maxZ: -1.6 },
  { name: 'Staircase & Moon Garden', floor: 0, minX: -0.2, maxX: 1.45, minZ: -5.2, maxZ: -1.4 },
  { name: 'Hallway Corridor', floor: 0, minX: -1.7, maxX: -0.2, minZ: -7.0, maxZ: 4.0 },
  { name: 'Master Bedroom', floor: 0, minX: -6.2, maxX: -1.7, minZ: -0.4, maxZ: 4.0 },
  { name: 'Master Bathroom & Tub', floor: 0, minX: -6.2, maxX: -1.7, minZ: -3.0, maxZ: -0.4 },
  { name: 'Common Bathroom', floor: 0, minX: -6.2, maxX: -4.0, minZ: -4.6, maxZ: -3.0 },
  { name: 'Study / Workstation', floor: 0, minX: -4.0, maxX: -1.7, minZ: -4.6, maxZ: -3.0 },
  { name: 'Bedroom 2', floor: 0, minX: -6.2, maxX: -1.7, minZ: -7.0, maxZ: -4.6 },

  // First Floor
  { name: '1F Family Lounge', floor: 1, minX: -0.2, maxX: 2.3, minZ: -2.2, maxZ: 4.0 },
  { name: '1F Stair Gallery', floor: 1, minX: -0.2, maxX: 2.3, minZ: -6.2, maxZ: -2.2 },
  { name: 'Bedroom 3', floor: 1, minX: -6.2, maxX: -0.2, minZ: -0.6, maxZ: 4.0 },
  { name: 'Home Theatre / Media Room', floor: 1, minX: -6.2, maxX: -0.2, minZ: -5.6, maxZ: -0.6 },
  { name: 'Open Firepit Terrace', floor: 1, minX: 2.3, maxX: 6.2, minZ: -6.2, maxZ: -1.6 },
  { name: 'Front Balcony / Sit-out', floor: 1, minX: -6.2, maxX: 6.2, minZ: 4.0, maxZ: 6.0 }
];

export const model3Duplex = {
  id: 'model-3',
  code: 'Model 3',
  name: 'Modern Organic Architecture Villa',
  category: 'duplex',
  floorsLabel: 'G + 1 (Double-Height + Theatre)',
  plotSize: '6.2 Cents (48\' × 59\')',
  builtUp: '4.6 Cents (~2,150 sq.ft)',
  bedsBaths: '3 BHK · Theatre · Study · Lounge',
  tagline: 'Organic luxury duplex with double-height living void, first-floor family lounge, private home theatre, study, and firepit terrace.',
  highlights: [
    'Double-height Living Hall with 3-ring chandelier & 2-story glass wall',
    'Private Home Theatre / Media Room with starlight ceiling & cinema screen',
    'First-Floor Family Lounge mezzanine + Study / Workstation alcove',
    'Master Spa Tub + Common Bath + Pergola Firepit Open Terrace'
  ],
  hasFirstFloor: true,
  presets: [
    { id: 'exterior', label: 'Exterior Front', orbitPos: [12.0, 6.8, 17.5], orbitTarget: [0, 2.6, 0.5], fpsPos: [1.4, GF_Y, 11.4], fpsYaw: 0 },
    { id: 'living', label: 'Double Living', orbitPos: [5.0, 2.4, 3.0], orbitTarget: [2.0, 2.2, -0.4], fpsPos: [3.2, GF_Y, 2.8], fpsYaw: 0.25 },
    { id: 'kitchen', label: 'Dining & Kitchen', orbitPos: [4.8, 2.2, -2.6], orbitTarget: [3.8, 1.2, -5.6], fpsPos: [3.6, GF_Y, -2.3], fpsYaw: 0.05 },
    { id: 'master', label: 'Master Bedroom', orbitPos: [-2.4, 2.1, 2.6], orbitTarget: [-4.4, 1.1, 1.4], fpsPos: [-2.4, GF_Y, 2.4], fpsYaw: Math.PI * 0.42 },
    { id: 'bath', label: 'Master Bath & Tub', orbitPos: [-2.2, 2.0, -1.4], orbitTarget: [-4.5, 0.9, -1.7], fpsPos: [-2.4, GF_Y, -1.2], fpsYaw: Math.PI * 0.48 },
    { id: 'study', label: 'Study & Bed 2', orbitPos: [-2.2, 2.0, -3.7], orbitTarget: [-4.0, 1.1, -5.6], fpsPos: [-2.3, GF_Y, -3.8], fpsYaw: Math.PI * 0.35 },
    { id: 'lounge', label: '1F Family Lounge', orbitPos: [1.2, FF_Y + 2.0, 3.2], orbitTarget: [2.2, FF_Y + 1.0, -0.4], fpsPos: [1.0, FF_Y, 2.6], fpsYaw: -0.35 },
    { id: 'theatre', label: 'Home Theatre', orbitPos: [-1.0, FF_Y + 2.0, -1.4], orbitTarget: [-3.8, FF_Y + 1.3, -4.6], fpsPos: [-1.2, FF_Y, -1.6], fpsYaw: 0.35 },
    { id: 'bed3', label: 'Bedroom 3', orbitPos: [-1.2, FF_Y + 2.0, 2.8], orbitTarget: [-3.8, FF_Y + 1.1, 1.4], fpsPos: [-1.2, FF_Y, 2.4], fpsYaw: Math.PI * 0.45 },
    { id: 'terrace', label: 'Firepit Terrace', orbitPos: [4.2, FF_Y + 2.2, -2.0], orbitTarget: [4.2, FF_Y + 1.0, -4.6], fpsPos: [4.2, FF_Y, -2.2], fpsYaw: 0.1 },
    { id: 'balcony', label: 'Front Balcony', orbitPos: [-3.2, FF_Y + 1.9, 5.0], orbitTarget: [1.2, FF_Y + 1.1, 5.0], fpsPos: [0.8, FF_Y, 5.0], fpsYaw: Math.PI * 0.5 }
  ],
  detectRoom(pos) {
    const floor = pos.y >= FF_Y - 0.5 ? 1 : 0;
    for (const r of ROOM_ZONES) {
      if (r.floor === floor && pos.x >= r.minX && pos.x <= r.maxX && pos.z >= r.minZ && pos.z <= r.maxZ) {
        return r.name;
      }
    }
    if (pos.z > PLOT.maxZ) return 'Front Street / Gate';
    return 'Organic Garden Setback';
  },
  getSurfaceHeight(x, z, curFeetY, stairRamps) {
    for (const ramp of stairRamps) {
      if (x >= ramp.minX && x <= ramp.maxX && z >= ramp.minZ && z <= ramp.maxZ) {
        const t = Math.max(0, Math.min(1, (z - ramp.zStart) / (ramp.zEnd - ramp.zStart)));
        return ramp.yStart + (ramp.yEnd - ramp.yStart) * t;
      }
    }
    const inDoubleHeightVoid = x >= 2.3 && x <= 6.2 && z >= -1.6 && z <= 4.0;
    const inStairHole = x >= -0.2 && x <= 1.45 && z >= -4.4 && z <= -1.3;
    const onFF =
      ((x >= -6.2 && x <= 6.2 && z >= -6.2 && z <= 4.0) ||
        (x >= -6.2 && x <= 6.2 && z >= 4.0 && z <= 6.0)) &&
      !inDoubleHeightVoid &&
      !inStairHole;

    if (curFeetY >= FF_Y - 0.9 && onFF) return FF_Y;
    if (x >= -6.2 && x <= 6.2 && z >= -7.0 && z <= 4.0) return GF_Y;
    if (x >= -0.2 && x <= 3.0 && z >= 4.0 && z <= 5.65) return 0.14;
    return -0.02;
  },
  build(ctx, { exteriorGroup, groundFloorGroup, firstFloorGroup, roofGroup }) {
    buildOrganicExterior(ctx, { exteriorGroup, roofGroup });
    buildOrganicGroundFloor(ctx, groundFloorGroup);
    buildOrganicFirstFloor(ctx, firstFloorGroup);
  }
};

function buildOrganicExterior(ctx, { exteriorGroup, roofGroup }) {
  const { mats, addBox, addRoundedBox, addGate, addPlant, addPointLight } = ctx;

  // Lawn & Front Road
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(54, 54), mats.grass);
  ground.rotation.x = -Math.PI / 2;
  ground.position.y = -0.05;
  ground.receiveShadow = true;
  exteriorGroup.add(ground);

  addBox(exteriorGroup, 24, 0.06, 4.6, 0, -0.06, 11.95, mats.asphalt, { castShadow: false });
  addBox(exteriorGroup, 24, 0.1, 0.45, 0, -0.02, 9.48, mats.terraceTile, { castShadow: false });
  addBox(exteriorGroup, 5.8, 0.06, 5.4, -3.3, -0.02, 6.55, mats.drivewayPaver);
  addBox(exteriorGroup, 3.6, 0.06, 3.4, 1.3, -0.02, 7.6, mats.drivewayPaver);

  // Front-Right Lawn Stepping Stones (matching exterior image!)
  for (let i = 0; i < 4; i++) {
    addRoundedBox(exteriorGroup, 0.9, 0.05, 0.55, 3.8 + i * 0.85, -0.015, 7.6 - i * 0.45, mats.terraceTile, 0.015);
  }

  // 4 Staggered Floating Illuminated Steps leading up to Main Entrance
  const stepWidths = [2.4, 2.7, 3.0, 3.3];
  stepWidths.forEach((sw, idx) => {
    const sy = 0.24 - idx * 0.065;
    const sz = 4.5 + idx * 0.44;
    addRoundedBox(exteriorGroup, sw, 0.06, 0.5, 1.15, sy, sz, mats.terraceTile, 0.012);
    addBox(exteriorGroup, sw - 0.06, 0.02, 0.03, 1.15, sy - 0.035, sz + 0.23, mats.ledWarm, { castShadow: false });
  });
  addRoundedBox(exteriorGroup, 8.2, 0.1, 1.65, 2.0, 0.02, -7.8, mats.terraceTile, 0.02);

  // Carport Left Wall, Corner Dark Grey Pier & Wood-Slat Ceiling with Angled Linear LEDs
  addBox(exteriorGroup, 0.34, FF_Y, 4.1, -6.2, FF_Y / 2, 5.85, mats.blackMetal, { collide: true });
  addBox(exteriorGroup, 0.48, FF_Y, 0.48, -0.45, FF_Y / 2, 7.55, mats.exteriorWall, { collide: true });
  addBox(exteriorGroup, 6.2, 0.28, 4.15, -3.3, FF_Y - 0.14, 5.85, mats.blackMetal);
  addBox(exteriorGroup, 5.6, 0.04, 3.7, -3.3, FF_Y - 0.29, 5.85, mats.woodSlat, { castShadow: false });
  // Angled glowing linear LEDs & front rim LED on carport ceiling
  addBox(exteriorGroup, 5.8, 0.025, 0.03, -3.3, FF_Y - 0.29, 7.86, mats.ledWarm, { castShadow: false });
  [-4.4, -2.2].forEach((lx) => {
    const strip = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.022, 2.9), mats.ledBright);
    strip.position.set(lx, FF_Y - 0.31, 5.9);
    strip.rotation.y = lx < -3 ? 0.18 : -0.18;
    exteriorGroup.add(strip);
  });
  addPointLight(exteriorGroup, -3.3, FF_Y - 0.55, 5.85, 0xffca88, 1.5, 8.5);

  // Sleek Dark SUV parked in Carport
  addRoundedBox(exteriorGroup, 1.9, 0.56, 4.3, -3.35, 0.52, 5.85, mats.carPaint, 0.14);
  addRoundedBox(exteriorGroup, 1.62, 0.5, 2.25, -3.35, 1.04, 5.63, mats.smokedGlass, 0.12);
  addBox(exteriorGroup, 1.65, 0.05, 0.04, -3.35, 0.72, 8.0, mats.headlight, { castShadow: false });
  const tireGeo = new THREE.CylinderGeometry(0.36, 0.36, 0.25, 20);
  [[-4.27, 0.36, 7.2], [-2.43, 0.36, 7.2], [-4.27, 0.36, 4.5], [-2.43, 0.36, 4.5]].forEach(([wx, wy, wz]) => {
    const t = new THREE.Mesh(tireGeo, mats.blackMetal);
    t.rotation.z = Math.PI / 2;
    t.position.set(wx, wy, wz);
    exteriorGroup.add(t);
  });

  // Entrance Wood-Slat Feature Accent & Sculpted Bonsai Tree Planter Box
  addBox(exteriorGroup, 1.05, H, 0.08, 2.2, GF_Y + H / 2, 4.06, mats.woodSlat);
  addBox(exteriorGroup, 1.25, 0.48, 1.25, 2.25, 0.24, 5.05, mats.stoneCladding, { collide: true });
  buildBonsaiTree(exteriorGroup, 2.25, 0.48, 5.05);
  addPointLight(exteriorGroup, 2.25, 1.15, 5.2, 0xffca88, 1.1, 4.5);

  // Center-Right Tall Stone Tower rising into the Pitched Gable Peak (X: +2.65..+3.55)
  addBox(exteriorGroup, 0.95, ROOF_Y + 1.85, 0.85, 3.05, (ROOF_Y + 1.85) / 2, 3.85, mats.stoneCladding);
  addBox(exteriorGroup, 0.24, ROOF_Y + 0.6, 1.4, -6.32, (ROOF_Y + 0.6) / 2, -2.0, mats.stoneCladding);

  // Front-Right Low Illuminated Shrub Bed under Curtain Wall
  addBox(exteriorGroup, 3.1, 0.28, 0.95, 4.8, 0.14, 4.75, mats.stoneCladding, { collide: true });
  [3.9, 4.8, 5.7].forEach((px) => addPlant(exteriorGroup, px, 0.28, 4.75, 0.72));

  // Architectural Up/Down Wall Sconces
  [
    [0.05, 2.2, 4.12], [3.05, 5.2, 4.32], [3.05, 2.2, 4.32], [6.28, 2.1, 4.05]
  ].forEach(([sx, sy, sz]) => {
    addRoundedBox(exteriorGroup, 0.1, 0.24, 0.1, sx, sy, sz, mats.blackMetal, 0.015);
    addBox(exteriorGroup, 0.08, 0.04, 0.08, sx, sy + 0.13, sz, mats.ledWarm, { castShadow: false });
    addBox(exteriorGroup, 0.08, 0.04, 0.08, sx, sy - 0.13, sz, mats.ledWarm, { castShadow: false });
  });

  // 6.2-Cent Compound Wall & Interactive Gates
  const wallH = 1.65;
  const wallLenZ = PLOT.maxZ - PLOT.minZ;
  const midZ = (PLOT.maxZ + PLOT.minZ) / 2;
  addBox(exteriorGroup, 0.22, wallH, wallLenZ, PLOT.minX, wallH / 2, midZ, mats.exteriorWall, { collide: true });
  addBox(exteriorGroup, 0.22, wallH, wallLenZ, PLOT.maxX, wallH / 2, midZ, mats.exteriorWall, { collide: true });
  addBox(exteriorGroup, PLOT.maxX - PLOT.minX, wallH, 0.22, 0, wallH / 2, PLOT.minZ, mats.exteriorWall, { collide: true });

  addBox(exteriorGroup, 1.55, wallH, 0.22, -6.62, wallH / 2, PLOT.maxZ, mats.exteriorWall, { collide: true });
  addBox(exteriorGroup, 1.4, wallH, 0.22, -0.1, wallH / 2, PLOT.maxZ, mats.exteriorWall, { collide: true });
  addBox(exteriorGroup, 5.15, wallH, 0.22, 4.82, wallH / 2, PLOT.maxZ, mats.exteriorWall, { collide: true });

  [[-5.8, PLOT.maxZ], [-0.9, PLOT.maxZ], [0.6, PLOT.maxZ], [2.2, PLOT.maxZ]].forEach(([px, pz]) => {
    addBox(exteriorGroup, 0.42, wallH + 0.35, 0.42, px, (wallH + 0.35) / 2, pz, mats.stoneCladding, { collide: true });
    addBox(exteriorGroup, 0.26, 0.12, 0.26, px, wallH + 0.45, pz, mats.ledWarm, { castShadow: false });
  });

  addGate(exteriorGroup, { id: 'm3o_drive_gate', label: 'Main Driveway Gate', x: -3.35, z: PLOT.maxZ, width: 4.45, height: 1.65, type: 'sliding' });
  addGate(exteriorGroup, { id: 'm3o_ped_gate', label: 'Pedestrian Gate', x: 1.4, z: PLOT.maxZ, width: 1.25, height: 1.65, type: 'hinged' });

  // Landscaping Palms & Shrubs
  [[-6.7, 8.2], [6.6, 8.2], [6.7, 1.5], [-6.7, -8.0], [6.6, -8.0]].forEach(([px, pz]) => {
    addPlant(exteriorGroup, px, 0, pz, 1.45, mats.stoneCladding);
  });

  // ========================
  // ICONIC CURVED WHITE BALCONY RIBBON + PERGOLA LOUVERS (Left/Center Upper Floor)
  // ========================
  buildCurvedBalconyRibbon(roofGroup);

  // ========================
  // DRAMATIC ASYMMETRICAL PITCHED GABLE ROOF (Right-Center Living Wing)
  // ========================
  buildPitchedGableRoof(roofGroup);

  // Rear & Main Left Flat Roof Slabs
  addBox(roofGroup, 8.8, 0.28, 10.2, -2.0, ROOF_Y + 0.14, -1.1, mats.exteriorWall);
  addBox(roofGroup, 12.6, 0.22, 1.2, 0, FF_Y - 0.11, -6.5, mats.exteriorWall);

  function buildCurvedBalconyRibbon(target) {
    // Smooth C-shaped rounded corner ribbon sweeping from carport top up & across balcony
    const outer = new THREE.Shape();
    const xL = -6.35;
    const xR = 2.85;
    const yBot = FF_Y - 0.15;
    const yTop = ROOF_Y + 0.28;
    const rOut = 1.35;

    outer.moveTo(xL, yBot);
    outer.lineTo(xL, yTop - rOut);
    outer.quadraticCurveTo(xL, yTop, xL + rOut, yTop);
    outer.lineTo(xR, yTop);
    outer.lineTo(xR, yTop - 0.42);
    outer.lineTo(xL + rOut + 0.1, yTop - 0.42);
    outer.quadraticCurveTo(xL + 0.55, yTop - 0.42, xL + 0.55, yTop - rOut);
    outer.lineTo(xL + 0.55, yBot + 0.42);
    outer.lineTo(xR, yBot + 0.42);
    outer.lineTo(xR, yBot);
    outer.closePath();

    const ribbonGeo = new THREE.ExtrudeGeometry(outer, { depth: 2.05, bevelEnabled: false });
    const ribbon = new THREE.Mesh(ribbonGeo, mats.exteriorWall);
    ribbon.position.z = 4.02;
    ribbon.castShadow = true;
    ribbon.receiveShadow = true;
    target.add(ribbon);

    // Warm glowing LED strip along inner underside of curved ribbon
    addBox(target, 7.6, 0.03, 0.04, -1.1, yTop - 0.44, 5.95, mats.ledWarm, { castShadow: false });
    // Pergola louvers on left half of balcony canopy + wood soffit on right half
    for (let i = 0; i < 8; i++) {
      addBox(target, 0.14, 0.16, 1.85, -4.8 + i * 0.44, yTop - 0.22, 5.02, mats.darkWood);
    }
    addBox(target, 4.3, 0.04, 1.85, 0.65, yTop - 0.44, 5.02, mats.woodSlat, { castShadow: false });
    // Hanging green ivy accent on top-left corner of curved ribbon
    addPlant(target, -5.85, yTop - 0.15, 5.7, 0.9);
    addPointLight(target, -2.5, yTop - 0.7, 5.0, 0xffca88, 1.2, 8.0);
    addPointLight(target, 1.2, yTop - 0.7, 5.0, 0xffca88, 1.2, 8.0);
  }

  function buildPitchedGableRoof(target) {
    // Peak at X=+2.9, y=9.45m; slopes down left to X=-1.0, y=7.65m and right to X=+6.85, y=7.05m
    const roofShape = new THREE.Shape();
    roofShape.moveTo(-1.0, 7.65);
    roofShape.lineTo(2.9, 9.45);
    roofShape.lineTo(6.85, 7.05);
    roofShape.lineTo(6.75, 6.82);
    roofShape.lineTo(2.9, 9.18);
    roofShape.lineTo(-0.9, 7.42);
    roofShape.closePath();

    const roofGeo = new THREE.ExtrudeGeometry(roofShape, { depth: 6.4, bevelEnabled: false });
    const roofMesh = new THREE.Mesh(roofGeo, mats.blackMetal);
    roofMesh.position.z = -1.9;
    roofMesh.castShadow = true;
    target.add(roofMesh);

    // Warm wood-slat soffit panels under left & right gable slopes
    const leftLen = Math.hypot(3.9, 1.8);
    const leftSoffit = new THREE.Mesh(new THREE.BoxGeometry(leftLen, 0.04, 6.2), mats.woodSlat);
    leftSoffit.position.set(0.95, 8.32, 1.3);
    leftSoffit.rotation.z = Math.atan2(1.8, 3.9);
    target.add(leftSoffit);

    const rightLen = Math.hypot(3.95, 2.4);
    const rightSoffit = new THREE.Mesh(new THREE.BoxGeometry(rightLen, 0.04, 6.2), mats.woodSlat);
    rightSoffit.position.set(4.85, 8.0, 1.3);
    rightSoffit.rotation.z = -Math.atan2(2.4, 3.95);
    target.add(rightSoffit);

    // Glowing Amber V-Line LED tucked under gable apex (front face Z=+4.4)
    const ledL = new THREE.Mesh(new THREE.BoxGeometry(leftLen - 0.2, 0.035, 0.04), mats.ledWarm);
    ledL.position.set(0.95, 8.26, 4.35);
    ledL.rotation.z = Math.atan2(1.8, 3.9);
    target.add(ledL);

    const ledR = new THREE.Mesh(new THREE.BoxGeometry(rightLen - 0.2, 0.035, 0.04), mats.ledWarm);
    ledR.position.set(4.85, 7.94, 4.35);
    ledR.rotation.z = -Math.atan2(2.4, 3.95);
    target.add(ledR);

    // Gable end triangular stucco infill above stone tower
    const gableFill = new THREE.Shape();
    gableFill.moveTo(-0.5, 7.35);
    gableFill.lineTo(2.9, 9.15);
    gableFill.lineTo(2.9, 7.35);
    gableFill.closePath();
    const fillGeo = new THREE.ExtrudeGeometry(gableFill, { depth: 0.3, bevelEnabled: false });
    const fillMesh = new THREE.Mesh(fillGeo, mats.exteriorWall);
    fillMesh.position.z = 3.7;
    target.add(fillMesh);
  }

  function buildBonsaiTree(parent, x, y, z) {
    const g = new THREE.Group();
    g.position.set(x, y, z);
    parent.add(g);

    const trunkCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 0, 0),
      new THREE.Vector3(0.12, 0.5, 0.06),
      new THREE.Vector3(-0.08, 1.0, -0.05),
      new THREE.Vector3(0.05, 1.35, 0.02)
    ]);
    const trunk = new THREE.Mesh(new THREE.TubeGeometry(trunkCurve, 14, 0.09, 10, false), mats.darkWood);
    trunk.castShadow = true;
    g.add(trunk);

    [
      [0.05, 1.5, 0.02, 0.58, 0.26],
      [-0.42, 1.25, 0.15, 0.42, 0.2],
      [0.45, 1.18, -0.1, 0.4, 0.19]
    ].forEach(([cx, cy, cz, rx, ry]) => {
      const pad = new THREE.Mesh(new THREE.SphereGeometry(rx, 16, 12), mats.leafBright);
      pad.scale.set(1.1, ry / rx, 1.0);
      pad.position.set(cx, cy, cz);
      pad.castShadow = true;
      g.add(pad);
    });
  }
}

function buildOrganicGroundFloor(ctx, group) {
  const {
    mats, addBox, addRoundedBox, addWall, addHallDiningDivider, addHingedDoor, addSlidingDoor,
    addWindow, addTrayCeiling, addPointLight, addPlant, addFramedArt,
    addBed, addBedFeatureWall, addTvWall, addVanity, addCeilingFan, addStaircase
  } = ctx;

  // Polished Cream/Beige Marble Floor Slab
  addBox(group, 12.6, 0.2, 11.2, 0, -0.1, -1.5, mats.marbleFloor, { castShadow: false });
  ctx.addCollider(-6.4, 6.4, -0.5, 0.0, -7.2, 4.1, true);

  // Exterior Ground Floor Walls (X: -6.2..6.2, Z: -7.0..4.0)
  // Front wall (Z = +4.0, length 12.4m)
  addWall(group, -6.2, 4.0, 6.2, 4.0, GF_Y, H, mats.exteriorWall, [
    { offset: 2.1, width: 1.7, bottom: 0.75, top: 2.7 },
    { offset: 7.05, width: 1.65, bottom: 0, top: 2.65 },
    { offset: 11.0, width: 2.55, bottom: 0.25, top: 3.55 } // Open lower half of sloped double-height curtain wall!
  ]);
  addWindow(group, { x: -4.1, z: 4.0, baseY: GF_Y + 0.75, width: 1.7, height: 1.95, axis: 'x', curtains: true });
  addHingedDoor(group, { id: 'm3o_main_door', label: 'Main Entrance Door', x: 0.85, z: 4.0, baseY: GF_Y, width: 1.65, height: 2.65, axis: 'x', swingDir: -1, isDouble: true });

  // Rear wall (Z = -7.0, length 12.4m)
  addWall(group, -6.2, -7.0, 6.2, -7.0, GF_Y, H, mats.exteriorWall, [
    { offset: 2.2, width: 1.9, bottom: 0.75, top: 2.7 },
    { offset: 9.8, width: 3.2, bottom: 0, top: 2.7 }
  ]);
  addWindow(group, { x: -4.0, z: -7.0, baseY: GF_Y + 0.75, width: 1.9, height: 1.95, axis: 'x', curtains: true });
  addSlidingDoor(group, { id: 'm3o_rear_patio', label: 'Rear Garden Sliding Door', x: 3.6, z: -7.0, baseY: GF_Y, width: 3.2, height: 2.7, axis: 'x', slideDir: 1 });

  // East wall (X = +6.2, Z: -7.0..4.0, length 11.0m) -> Massive 2-story glass curtain window in Living Hall!
  addWall(group, 6.2, -7.0, 6.2, 4.0, GF_Y, H, mats.exteriorWall, [
    { offset: 2.4, width: 1.8, bottom: 1.0, top: 2.6 },
    { offset: 8.2, width: 4.4, bottom: 0.15, top: 3.55 }
  ]);
  addWindow(group, { x: 6.2, z: -4.6, baseY: GF_Y + 1.0, width: 1.8, height: 1.6, axis: 'z' });
  addWindow(group, { x: 6.2, z: 1.2, baseY: GF_Y + 0.15, width: 4.4, height: 3.4, axis: 'z', curtains: true });

  // West wall (X = -6.2, Z: -7.0..4.0, length 11.0m)
  addWall(group, -6.2, -7.0, -6.2, 4.0, GF_Y, H, mats.exteriorWall, [
    { offset: 1.2, width: 1.7, bottom: 0.45, top: 2.6 },
    { offset: 3.2, width: 1.1, bottom: 1.6, top: 2.55 },
    { offset: 5.3, width: 1.3, bottom: 1.6, top: 2.55 },
    { offset: 8.8, width: 2.2, bottom: 0.35, top: 2.65 }
  ]);
  addWindow(group, { x: -6.2, z: -5.8, baseY: GF_Y + 0.45, width: 1.7, height: 2.15, axis: 'z', curtains: true });
  addWindow(group, { x: -6.2, z: -3.8, baseY: GF_Y + 1.6, width: 1.1, height: 0.95, axis: 'z' });
  addWindow(group, { x: -6.2, z: -1.7, baseY: GF_Y + 1.6, width: 1.3, height: 0.95, axis: 'z' });
  addWindow(group, { x: -6.2, z: 1.8, baseY: GF_Y + 0.35, width: 2.2, height: 2.3, axis: 'z', curtains: true });

  // Interior Hallway Wall (X = -1.7, Z: -7.0..4.0, length 11.0m)
  addWall(group, -1.7, -7.0, -1.7, 4.0, GF_Y, H, mats.interiorWall, [
    { offset: 1.5, width: 1.0, bottom: 0, top: 2.35 }, // Bed 2 door at Z=-5.5
    { offset: 3.2, width: 1.1, bottom: 0, top: 2.4 },  // Open Study / Workstation entry at Z=-3.8
    { offset: 9.4, width: 1.0, bottom: 0, top: 2.35 }  // Master Bed door at Z=+2.4
  ]);
  addHingedDoor(group, { id: 'm3o_bed2_door', label: 'Bedroom 2 Door', x: -1.7, z: -5.5, baseY: GF_Y, width: 1.0, axis: 'z', swingDir: 1 });
  addHingedDoor(group, { id: 'm3o_master_door', label: 'Master Bedroom Door', x: -1.7, z: 2.4, baseY: GF_Y, width: 1.0, axis: 'z', swingDir: 1 });

  // Left Wing Room Dividers
  // Master Bed <-> Master Attached Bath (Z=-0.4)
  addWall(group, -6.2, -0.4, -1.7, -0.4, GF_Y, H, mats.interiorWall, [
    { offset: 3.6, width: 0.95, bottom: 0, top: 2.35 }
  ]);
  addHingedDoor(group, { id: 'm3o_master_bath_door', label: 'Master Bathroom Door', x: -2.6, z: -0.4, baseY: GF_Y, width: 0.95, axis: 'x', swingDir: -1 });

  // Master Bath <-> Study/Common Bath (Z=-3.0)
  addWall(group, -6.2, -3.0, -1.7, -3.0, GF_Y, H, mats.interiorWall);
  // Common Bath <-> Study (X=-4.0, Z:-4.6..-3.0)
  addWall(group, -4.0, -4.6, -4.0, -3.0, GF_Y, H, mats.interiorWall, [
    { offset: 0.8, width: 0.85, bottom: 0, top: 2.3 }
  ]);
  addHingedDoor(group, { id: 'm3o_common_bath_door', label: 'Common Bathroom Door', x: -4.0, z: -3.8, baseY: GF_Y, width: 0.85, axis: 'z', swingDir: -1 });
  // Study/Common Bath <-> Bedroom 2 (Z=-4.6)
  addWall(group, -6.2, -4.6, -1.7, -4.6, GF_Y, H, mats.interiorWall);

  // Living Hall TV partition & Staircase backing
  addWall(group, -0.2, 0.2, -0.2, 4.0, GF_Y, H, mats.interiorWall);
  addWall(group, -0.2, -5.2, -0.2, -1.5, GF_Y, H, mats.interiorWall);

  // Hall-to-Dining/Kitchen separation wall with walk-through portal & dining viewing hole!
  addHallDiningDivider(group, { z: -1.6, xStart: 1.35, xEnd: 6.2, baseY: GF_Y, height: H });

  // ========================
  // DOUBLE-HEIGHT LIVING HALL (X: -0.2..6.2, Z: -1.6..4.0)
  // ========================
  addPointLight(group, 3.6, ROOF_Y - 1.4, 1.2, 0xffcb8c, 2.6, 15.0);
  // 3 Cascading LED Chandelier Rings hanging from Roof down into Double-Height Void!
  const chG = new THREE.Group();
  chG.position.set(3.8, ROOF_Y - 1.1, 1.2);
  group.add(chG);
  chG.add(new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, 2.1, 8), mats.blackMetal).translateY(0.45));
  [0.72, 0.54, 0.36].forEach((r, idx) => {
    const ring = new THREE.Mesh(new THREE.TorusGeometry(r, 0.025, 14, 46), mats.ledBright);
    ring.rotation.x = Math.PI / 2 + (idx - 1) * 0.14;
    ring.position.y = -idx * 0.42;
    chG.add(ring);
  });

  // L-shaped Taupe/Olive Sofa + Round Marble/Wood Coffee Table
  addRoundedBox(group, 3.9, 0.018, 3.0, 3.5, 0.009, 1.2, mats.rug, 0.008, { castShadow: false });
  addRoundedBox(group, 1.0, 0.36, 3.2, 5.2, 0.22, 1.1, mats.creamFabric, 0.08, { collide: true });
  addRoundedBox(group, 2.4, 0.36, 1.0, 3.8, 0.22, 2.25, mats.creamFabric, 0.08, { collide: true });
  [0.3, 1.1, 1.9].forEach((cz) => addRoundedBox(group, 0.18, 0.34, 0.42, 5.3, 0.55, cz, mats.oliveFabric, 0.06));
  const livingTable = new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.48, 0.36, 28), mats.marbleFeature);
  livingTable.position.set(3.6, 0.18, 1.0);
  livingTable.castShadow = true;
  group.add(livingTable);
  // Double-height marble + wood slat TV feature wall at X=-0.08
  addTvWall(group, { x: -0.08, baseY: GF_Y, z: 2.0, rotY: Math.PI / 2, width: 3.3 });
  addBox(group, 0.04, H, 3.3, -0.08, FF_Y + H / 2, 2.0, mats.marbleFeature);
  addFramedArt(group, { x: 2.4, y: 1.9, z: 3.88, w: 1.2, h: 0.9, rotY: Math.PI, style: 'mountains' });

  // ========================
  // STAIRCASE & UNDER-STAIR MOON-ORB TREE GARDEN
  // ========================
  addStaircase(group, { x: 0.62, baseY: GF_Y, zStart: -1.4, zEnd: -5.0, width: 1.45, targetHeight: FF_Y });
  addBox(group, 0.04, 3.45, 3.6, -0.08, 1.72, -3.2, mats.woodSlat);
  addRoundedBox(group, 1.3, 0.2, 2.0, 0.62, 0.1, -3.9, mats.terraceTile, 0.02);
  addPlant(group, 0.62, 0.2, -4.1, 1.35, mats.taupeCabinet);
  // Signature Glowing Moon-Orb Floor Lamp next to indoor tree!
  const moonOrb = new THREE.Mesh(new THREE.SphereGeometry(0.18, 20, 20), mats.ledBright);
  moonOrb.position.set(0.95, 0.36, -3.25);
  group.add(moonOrb);
  addPointLight(group, 0.72, 2.2, -3.2, 0xffcb8c, 1.6, 8.0);

  // ========================
  // DINING & KITCHEN (Fluted Wood Island + Overhead Plant Rack + 3 Dome Pendants)
  // ========================
  addTrayCeiling(group, { x: 3.85, z: -4.3, y: H, w: 4.2, d: 4.9 });
  addPointLight(group, 3.85, H - 0.6, -4.3, 0xffcf92, 2.1, 10.5);

  // Marble Dining Table + 6 Chairs (Z=-2.65)
  addRoundedBox(group, 2.0, 0.06, 1.08, 3.7, 0.76, -2.65, mats.marbleFeature, 0.015, { collide: true });
  [[2.92, -3.03], [4.48, -3.03], [2.92, -2.27], [4.48, -2.27]].forEach(([lx, lz]) => addBox(group, 0.07, 0.74, 0.07, lx, 0.37, lz, mats.darkWood));
  // 3 Black Dome Pendants
  [3.1, 3.7, 4.3].forEach((px) => {
    addBox(group, 0.015, 1.15, 0.015, px, 2.95, -2.65, mats.blackMetal);
    const dome = new THREE.Mesh(new THREE.SphereGeometry(0.18, 20, 14, 0, Math.PI * 2, 0, Math.PI * 0.55), mats.blackMetal);
    dome.position.set(px, 2.38, -2.65);
    group.add(dome);
    const glow = new THREE.Mesh(new THREE.SphereGeometry(0.08, 12, 12), mats.ledBright);
    glow.position.set(px, 2.3, -2.65);
    group.add(glow);
  });

  // Fluted Wood Kitchen Island + Hanging Overhead Plant Rack
  addRoundedBox(group, 2.05, 0.88, 0.9, 3.6, 0.44, -4.65, mats.woodSlat, 0.02, { collide: true });
  addRoundedBox(group, 2.12, 0.06, 0.96, 3.6, 0.91, -4.65, mats.quartzCounter, 0.015);
  addBox(group, 1.95, 0.025, 0.03, 3.6, 0.05, -4.2, mats.ledWarm, { castShadow: false });
  // Overhead hanging metal/wood rack above island
  addBox(group, 1.95, 0.05, 0.55, 3.6, 2.55, -4.65, mats.darkWood);
  addBox(group, 0.03, 0.9, 0.03, 2.7, 3.0, -4.65, mats.blackMetal);
  addBox(group, 0.03, 0.9, 0.03, 4.5, 3.0, -4.65, mats.blackMetal);
  addPlant(group, 3.9, 2.58, -4.65, 0.55);

  // Dark Espresso Kitchen Cabinets along East wall (X=5.7)
  addBox(group, 0.72, 0.88, 2.8, 5.75, 0.44, -5.25, mats.darkWood, { collide: true });
  addBox(group, 0.75, 0.05, 2.85, 5.74, 0.9, -5.25, mats.quartzCounter);
  addBox(group, 0.45, 0.95, 2.75, 5.88, 2.6, -5.25, mats.darkWood);
  addBox(group, 0.03, 0.025, 2.6, 5.74, 2.1, -5.25, mats.ledWarm, { castShadow: false });
  addRoundedBox(group, 0.78, 2.25, 0.98, 5.65, 1.12, -6.38, mats.stainlessSteel, 0.02, { collide: true });

  // ========================
  // MASTER BEDROOM + MASTER ATTACHED BATHROOM
  // ========================
  addTrayCeiling(group, { x: -3.95, z: 1.8, y: H, w: 4.0, d: 4.0 });
  addCeilingFan(group, -3.95, H - 0.05, 1.8);
  addPointLight(group, -3.95, H - 0.6, 1.8, 0xffcb8c, 1.8, 8.5);
  addBedFeatureWall(group, { x: -4.15, baseY: GF_Y, z: -0.28, rotY: 0, w: 3.6, h: 3.3 });
  addBed(group, { x: -4.15, baseY: GF_Y, z: 0.82, rotY: 0, throwMat: mats.oliveFabric });
  addVanity(group, { x: -4.85, baseY: GF_Y, z: 3.88, rotY: Math.PI });

  // Master Bathroom (White Freestanding Oval Tub + Circular Backlit Mirror + Glass Shower)
  addBox(group, 4.3, 3.35, 0.03, -3.95, 1.68, -2.88, mats.bathMarble);
  addBox(group, 4.3, 3.35, 0.03, -3.95, 1.68, -0.52, mats.bathMarble);
  addPointLight(group, -3.95, 3.1, -1.7, 0xffcc88, 1.8, 7.5);
  const tubPts = [
    new THREE.Vector2(0, 0.04), new THREE.Vector2(0.38, 0.04),
    new THREE.Vector2(0.46, 0.24), new THREE.Vector2(0.48, 0.56),
    new THREE.Vector2(0.43, 0.58), new THREE.Vector2(0.4, 0.14), new THREE.Vector2(0, 0.14)
  ];
  const tubG = new THREE.Group();
  tubG.position.set(-3.85, 0, -2.25);
  tubG.scale.set(1.75, 1, 0.95);
  group.add(tubG);
  tubG.add(new THREE.Mesh(new THREE.LatheGeometry(tubPts, 36), mats.ceramicWhite));
  tubG.add(new THREE.Mesh(new THREE.CylinderGeometry(0.4, 0.36, 0.02, 30), mats.bathWater).translateY(0.42));
  tubG.add(new THREE.Mesh(new THREE.TorusGeometry(0.42, 0.018, 10, 36), mats.ledWarm).rotateX(Math.PI / 2).translateY(0.02));
  addBox(group, 0.03, 2.5, 2.3, -4.85, 1.25, -1.7, mats.glass, { castShadow: false });
  addRoundedBox(group, 1.4, 0.36, 0.48, -3.7, 0.68, -0.78, mats.woodDoor, 0.015);
  addRoundedBox(group, 1.44, 0.06, 0.5, -3.7, 0.88, -0.78, mats.quartzCounter, 0.015);
  const bathRing = new THREE.Mesh(new THREE.TorusGeometry(0.44, 0.022, 12, 36), mats.ledWarm);
  bathRing.position.set(-3.7, 1.65, -0.56);
  group.add(bathRing);
  const bathMirror = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.42, 0.02, 36), mats.mirror);
  bathMirror.rotation.x = Math.PI / 2;
  bathMirror.position.set(-3.7, 1.65, -0.57);
  group.add(bathMirror);

  // ========================
  // COMMON BATHROOM + STUDY / WORKSTATION + BEDROOM 2
  // ========================
  // Common Bathroom (X: -6.2..-4.0, Z: -4.6..-3.0)
  addBox(group, 2.0, 3.35, 0.03, -5.1, 1.68, -4.48, mats.bathMarble);
  addRoundedBox(group, 0.38, 0.32, 0.52, -4.55, 0.34, -4.15, mats.ceramicWhite, 0.05);
  addRoundedBox(group, 0.95, 0.35, 0.45, -5.3, 0.66, -3.3, mats.woodDoor, 0.015);
  addPointLight(group, -5.1, 3.0, -3.8, 0xffcc88, 1.2, 5.5);

  // Study / Workstation Alcove (X: -4.0..-1.7, Z: -4.6..-3.0)
  addBox(group, 2.1, 3.3, 0.04, -2.85, 1.65, -4.46, mats.woodSlat);
  addRoundedBox(group, 1.75, 0.06, 0.65, -2.85, 0.76, -4.12, mats.woodDoor, 0.015, { collide: true });
  addBox(group, 1.75, 0.04, 0.28, -2.85, 1.65, -4.32, mats.darkWood);
  addBox(group, 1.75, 0.04, 0.28, -2.85, 2.15, -4.32, mats.darkWood);
  addBox(group, 1.65, 0.02, 0.03, -2.85, 1.61, -4.25, mats.ledWarm, { castShadow: false });
  addBox(group, 1.65, 0.02, 0.03, -2.85, 2.11, -4.25, mats.ledWarm, { castShadow: false });
  // Monitor & Ergonomic Chair
  addRoundedBox(group, 0.72, 0.42, 0.03, -2.85, 1.08, -4.28, mats.blackMetal, 0.01);
  addRoundedBox(group, 0.48, 0.07, 0.48, -2.85, 0.48, -3.55, mats.blackMetal, 0.02);
  addRoundedBox(group, 0.46, 0.52, 0.07, -2.85, 0.82, -3.32, mats.blackMetal, 0.02);
  addPointLight(group, -2.85, 2.8, -3.8, 0xffcb8c, 1.3, 5.5);

  // Bedroom 2 (X: -6.2..-1.7, Z: -7.0..-4.6)
  addTrayCeiling(group, { x: -3.95, z: -5.8, y: H, w: 3.9, d: 2.1 });
  addPointLight(group, -3.95, H - 0.6, -5.8, 0xffcb8c, 1.6, 7.5);
  addBed(group, { x: -4.4, baseY: GF_Y, z: -5.8, rotY: Math.PI / 2, throwMat: mats.oliveFabric });
  addFramedArt(group, { x: -6.08, y: 1.85, z: -5.8, w: 1.0, h: 0.78, rotY: Math.PI / 2, style: 'botanical' });
}

function buildOrganicFirstFloor(ctx, group) {
  const {
    mats, addBox, addRoundedBox, addWall, addHingedDoor, addSlidingDoor,
    addWindow, addTrayCeiling, addPointLight, addPlant, addFramedArt, addBed, addBedFeatureWall, addTvWall
  } = ctx;

  const slabY = FF_Y - SLAB / 2;

  // First Floor Slabs (Double-height Living void open at X: 2.3..6.2, Z: -1.6..4.0! Stairwell open at X: -0.2..1.45, Z: -4.4..-1.3!)
  addBox(group, 6.0, SLAB, 10.2, -3.2, slabY, -1.1, mats.marbleFloor, { collide: true, castShadow: false }); // Left Wing (Theatre + Bed 3)
  addBox(group, 2.5, SLAB, 5.4, 1.05, slabY, 1.3, mats.marbleFloor, { collide: true, castShadow: false }); // 1F Family Lounge Mezzanine
  addBox(group, 2.5, SLAB, 1.8, 1.05, slabY, -5.3, mats.marbleFloor, { collide: true, castShadow: false }); // Stair Upper Landing
  addBox(group, 0.85, SLAB, 3.1, 1.88, slabY, -2.85, mats.marbleFloor, { collide: true, castShadow: false }); // Gallery walkway
  addBox(group, 3.9, SLAB, 4.6, 4.25, slabY, -3.9, mats.terraceTile, { collide: true, castShadow: false }); // Open Firepit Terrace
  // Front Balcony stops at X=+2.85 (stone tower), leaving right side open for double-height sloped glass wall!
  addBox(group, 9.0, SLAB, 2.0, -1.65, slabY, 5.0, mats.terraceTile, { collide: true, castShadow: false });

  // Glass Mezzanine Railing overlooking Double-Height Living Hall!
  addBox(group, 0.03, 1.0, 5.5, 2.28, FF_Y + 0.5, 1.25, mats.glass, { castShadow: false });
  addRoundedBox(group, 0.05, 0.05, 5.55, 2.28, FF_Y + 1.02, 1.25, mats.blackMetal, 0.01, { collide: true });
  // Stairwell guard railing
  addBox(group, 0.03, 1.0, 3.1, 1.44, FF_Y + 0.5, -2.85, mats.glass, { castShadow: false });
  addRoundedBox(group, 0.05, 0.05, 3.15, 1.44, FF_Y + 1.02, -2.85, mats.blackMetal, 0.01, { collide: true });

  // Exterior 1F Walls
  addWall(group, -6.2, 4.0, 2.3, 4.0, FF_Y, H, mats.exteriorWall, [
    { offset: 3.1, width: 2.5, bottom: 0, top: 2.6 },
    { offset: 7.35, width: 2.0, bottom: 0, top: 2.6 }
  ]);
  addSlidingDoor(group, { id: 'm3o_bed3_balcony', label: 'Bedroom 3 Balcony Door', x: -3.1, z: 4.0, baseY: FF_Y, width: 2.5, height: 2.6, axis: 'x', slideDir: 1 });
  addSlidingDoor(group, { id: 'm3o_lounge_balcony', label: 'Family Lounge Balcony Door', x: 1.15, z: 4.0, baseY: FF_Y, width: 2.0, height: 2.6, axis: 'x', slideDir: -1 });

  // East 1F Double-Height Glass Curtain Extension above Living Hall (X=+6.2, Z:-1.6..4.0)
  addWall(group, 6.2, -1.6, 6.2, 4.0, FF_Y, H, mats.exteriorWall, [
    { offset: 2.8, width: 4.4, bottom: 0, top: 3.15 }
  ]);
  addWindow(group, { x: 6.2, z: 1.2, baseY: FF_Y, width: 4.4, height: 3.15, axis: 'z', curtains: true });

  // Trapezoidal Sloped-Top Double-Height Front Curtain Wall (X: +3.52..+6.12, Z=+4.0, rising to gable roof!)
  const curtainShape = new THREE.Shape();
  curtainShape.moveTo(3.52, 0.25);
  curtainShape.lineTo(6.12, 0.25);
  curtainShape.lineTo(6.12, 7.12);
  curtainShape.lineTo(3.52, 8.7);
  curtainShape.closePath();
  const curtainGlass = new THREE.Mesh(new THREE.ShapeGeometry(curtainShape), mats.glass);
  curtainGlass.position.z = 4.0;
  group.add(curtainGlass);

  // Black aluminum curtain-wall mullions (vertical + horizontal transoms)
  [3.55, 4.4, 5.25, 6.08].forEach((mx) => {
    const topY = 8.7 - ((mx - 3.52) / (6.12 - 3.52)) * (8.7 - 7.12);
    const mh = topY - 0.25;
    addBox(group, 0.055, mh, 0.1, mx, 0.25 + mh / 2, 4.0, mats.blackMetal);
  });
  [0.25, 2.2, 3.85, 5.65].forEach((my) => {
    addBox(group, 2.6, 0.05, 0.1, 4.82, my, 4.0, mats.blackMetal);
  });
  // Top sloped header mullion
  const topSlopeLen = Math.hypot(2.6, 8.7 - 7.12);
  const topMullion = new THREE.Mesh(new THREE.BoxGeometry(topSlopeLen, 0.08, 0.12), mats.blackMetal);
  topMullion.position.set(4.82, 7.91, 4.0);
  topMullion.rotation.z = -Math.atan2(8.7 - 7.12, 2.6);
  group.add(topMullion);

  // West & Rear 1F Walls
  addWall(group, -6.2, -6.2, 2.3, -6.2, FF_Y, H, mats.exteriorWall);
  addWall(group, -6.2, -6.2, -6.2, 4.0, FF_Y, H, mats.exteriorWall, [
    { offset: 7.8, width: 2.4, bottom: 0.4, top: 2.6 }
  ]);
  addWindow(group, { x: -6.2, z: 1.6, baseY: FF_Y + 0.4, width: 2.4, height: 2.2, axis: 'z', curtains: true });

  // East Wall separating Lounge/Gallery from Open Terrace (X=+2.3, Z:-6.2..-1.6)
  addWall(group, 2.3, -6.2, 2.3, -1.6, FF_Y, H, mats.exteriorWall, [
    { offset: 2.3, width: 2.4, bottom: 0, top: 2.6 }
  ]);
  addSlidingDoor(group, { id: 'm3o_terrace_door', label: 'Open Terrace Sliding Door', x: 2.3, z: -3.9, baseY: FF_Y, width: 2.4, height: 2.6, axis: 'z', slideDir: 1 });

  // 1F Interior Partitions (Bedroom 3 Z=-0.6..4.0, Home Theatre Z=-5.6..-0.6)
  addWall(group, -0.2, -6.2, -0.2, 4.0, FF_Y, H, mats.interiorWall, [
    { offset: 2.8, width: 1.0, bottom: 0, top: 2.35 }, // Home Theatre Door at Z=-3.4
    { offset: 8.2, width: 1.0, bottom: 0, top: 2.35 }  // Bedroom 3 Door at Z=+2.0
  ]);
  addHingedDoor(group, { id: 'm3o_theatre_door', label: 'Home Theatre Door', x: -0.2, z: -3.4, baseY: FF_Y, width: 1.0, axis: 'z', swingDir: 1 });
  addHingedDoor(group, { id: 'm3o_bed3_door', label: 'Bedroom 3 Door', x: -0.2, z: 2.0, baseY: FF_Y, width: 1.0, axis: 'z', swingDir: 1 });
  addWall(group, -6.2, -0.6, -0.2, -0.6, FF_Y, H, mats.interiorWall);

  // ========================
  // 1F FAMILY LOUNGE MEZZANINE (X: -0.2..2.3, Z: -1.6..4.0)
  // ========================
  addTrayCeiling(group, { x: 1.05, z: 1.2, y: FF_Y + H, w: 2.2, d: 4.8, inset: 0.28 });
  addPointLight(group, 1.05, FF_Y + H - 0.55, 1.2, 0xffcb8c, 1.8, 8.5);
  addRoundedBox(group, 1.6, 0.36, 2.2, 0.7, FF_Y + 0.2, 1.3, mats.creamFabric, 0.08, { collide: true });
  const loungeTable = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.36, 0.38, 20), mats.darkWood);
  loungeTable.position.set(1.65, FF_Y + 0.19, 1.3);
  group.add(loungeTable);
  addFramedArt(group, { x: -0.08, y: FF_Y + 1.85, z: 0.2, w: 1.0, h: 0.85, rotY: Math.PI / 2, style: 'botanical' });

  // ========================
  // HOME THEATRE / MEDIA ROOM (X: -6.2..-0.2, Z: -5.6..-0.6)
  // ========================
  // Dark acoustic wall panels
  addBox(group, 5.8, 3.2, 0.04, -3.2, FF_Y + 1.6, -5.45, mats.darkWood);
  addBox(group, 0.04, 3.2, 4.8, -6.05, FF_Y + 1.6, -3.1, mats.darkWood);
  addTrayCeiling(group, { x: -3.2, z: -3.1, y: FF_Y + H, w: 5.2, d: 4.4 });
  addPointLight(group, -3.2, FF_Y + H - 0.55, -3.1, 0xffbe7b, 1.4, 8.0);

  // Starlight ceiling dots inside tray!
  for (let i = 0; i < 24; i++) {
    const sx = -5.2 + ((i * 1.37) % 4.0);
    const sz = -4.8 + ((i * 0.91) % 3.4);
    const star = new THREE.Mesh(new THREE.SphereGeometry(0.018, 6, 6), mats.ledBright);
    star.position.set(sx, FF_Y + H - 0.05, sz);
    group.add(star);
  }

  // Huge Glowing Cinema Projection Screen on North Wall (Z=-5.38)
  addRoundedBox(group, 3.4, 1.85, 0.06, -3.2, FF_Y + 1.85, -5.38, mats.blackMetal, 0.02);
  const cinemaArt = new THREE.Mesh(new THREE.PlaneGeometry(3.25, 1.72), mats.artMountains);
  cinemaArt.position.set(-3.2, FF_Y + 1.85, -5.34);
  group.add(cinemaArt);

  // 2 Rows of Plush Cinema Lounge Sofas
  addRoundedBox(group, 3.4, 0.42, 0.95, -3.2, FF_Y + 0.24, -3.3, mats.beigeFabric, 0.09, { collide: true });
  addRoundedBox(group, 3.4, 0.48, 0.25, -3.2, FF_Y + 0.65, -2.92, mats.beigeFabric, 0.08);
  addRoundedBox(group, 3.4, 0.52, 0.95, -3.2, FF_Y + 0.34, -1.75, mats.beigeFabric, 0.09, { collide: true });
  addRoundedBox(group, 3.4, 0.48, 0.25, -3.2, FF_Y + 0.75, -1.37, mats.beigeFabric, 0.08);

  // ========================
  // BEDROOM 3 (X: -6.2..-0.2, Z: -0.6..4.0)
  // ========================
  addTrayCeiling(group, { x: -3.2, z: 1.7, y: FF_Y + H, w: 5.0, d: 4.0 });
  addPointLight(group, -3.2, FF_Y + H - 0.55, 1.7, 0xffcb8c, 1.8, 8.5);
  addBedFeatureWall(group, { x: -3.6, baseY: FF_Y, z: -0.46, rotY: 0, w: 3.6, h: 3.3 });
  addBed(group, { x: -3.6, baseY: FF_Y, z: 0.65, rotY: 0, throwMat: mats.oliveFabric });
  // Built-in Desk in Bedroom 3
  addRoundedBox(group, 1.4, 0.06, 0.58, -1.1, FF_Y + 0.76, 0.2, mats.woodDoor, 0.015);
  addTvWall(group, { x: -0.35, baseY: FF_Y, z: 2.3, rotY: -Math.PI / 2, width: 2.1 });

  // ========================
  // OPEN FIREPIT TERRACE (X: 2.3..6.2, Z: -6.2..-1.6)
  // ========================
  addBox(group, 3.9, 1.05, 0.18, 4.25, FF_Y + 0.52, -6.1, mats.exteriorWall, { collide: true });
  addBox(group, 0.18, 1.05, 4.6, 6.12, FF_Y + 0.52, -3.9, mats.exteriorWall, { collide: true });
  const pergY = FF_Y + 3.0;
  addBox(group, 0.12, 3.0, 0.12, 2.6, FF_Y + 1.5, -2.1, mats.blackMetal);
  addBox(group, 0.12, 3.0, 0.12, 5.8, FF_Y + 1.5, -2.1, mats.blackMetal);
  for (let i = 0; i < 10; i++) {
    addBox(group, 3.4, 0.08, 0.1, 4.2, pergY, -5.6 + i * 0.36, mats.darkWood);
  }
  addPointLight(group, 4.2, pergY - 0.3, -3.8, 0xffbe7b, 1.6, 8.5);
  // U-Shaped Outdoor Lounge + Glowing Base LED + Firepit Table!
  addRoundedBox(group, 2.6, 0.36, 0.85, 4.25, FF_Y + 0.2, -5.2, mats.creamFabric, 0.08, { collide: true });
  addRoundedBox(group, 0.85, 0.36, 1.8, 5.15, FF_Y + 0.2, -4.1, mats.creamFabric, 0.08, { collide: true });
  addRoundedBox(group, 0.85, 0.36, 1.8, 3.35, FF_Y + 0.2, -4.1, mats.creamFabric, 0.08, { collide: true });
  addBox(group, 2.5, 0.025, 0.03, 4.25, FF_Y + 0.04, -4.75, mats.ledWarm, { castShadow: false });
  addRoundedBox(group, 0.95, 0.34, 0.95, 4.25, FF_Y + 0.17, -4.0, mats.darkWood, 0.03);
  addBox(group, 0.42, 0.06, 0.42, 4.25, FF_Y + 0.36, -4.0, mats.ledBright, { castShadow: false });

  // ========================
  // FRONT BALCONY / SIT-OUT (X: -6.0..2.85, Z: 4.0..6.0)
  // ========================
  addBox(group, 8.75, 0.98, 0.03, -1.6, FF_Y + 0.51, 5.95, mats.glass, { castShadow: false });
  addRoundedBox(group, 8.85, 0.05, 0.06, -1.6, FF_Y + 1.01, 5.95, mats.blackMetal, 0.01, { collide: true });
  addBox(group, 0.03, 0.98, 1.95, 2.8, FF_Y + 0.51, 5.0, mats.glass, { castShadow: false });
  addRoundedBox(group, 0.06, 0.05, 2.0, 2.8, FF_Y + 1.01, 5.0, mats.blackMetal, 0.01, { collide: true });
  [-1.2, 0.8].forEach((bx) => {
    const lc = new THREE.Mesh(new THREE.CylinderGeometry(0.4, 0.36, 0.44, 20), mats.beigeFabric);
    lc.position.set(bx, FF_Y + 0.24, 5.0);
    group.add(lc);
  });
  const bTable = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.3, 0.44, 20), mats.darkWood);
  bTable.position.set(-0.2, FF_Y + 0.22, 5.0);
  group.add(bTable);
  [-5.2, -3.8, -2.4, 1.9, 2.4].forEach((px) => addPlant(group, px, FF_Y, 5.5, 0.78));
}
