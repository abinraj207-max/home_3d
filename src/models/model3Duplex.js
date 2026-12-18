import * as THREE from 'three';

const H = 3.55;
const SLAB = 0.25;
const GF_Y = 0;
const FF_Y = H + SLAB; // 3.80m
const ROOF_Y = FF_Y + H; // 7.35m
const PLOT = { minX: -7.4, maxX: 7.4, minZ: -8.8, maxZ: 9.2 };

const ROOM_ZONES = [
  // Ground Floor (redesigned around Model 3 exterior!)
  { name: 'Car Parking Porch', floor: 0, minX: -6.2, maxX: -0.4, minZ: 4.0, maxZ: 7.8 },
  { name: 'Sunlit Entrance Foyer', floor: 0, minX: -0.4, maxX: 2.8, minZ: 0.8, maxZ: 4.0 },
  { name: 'Double-Height Gable Living Hall', floor: 0, minX: 2.8, maxX: 6.2, minZ: -1.4, maxZ: 4.0 },
  { name: 'Dining & Organic Kitchen', floor: 0, minX: 2.2, maxX: 6.2, minZ: -7.0, maxZ: -1.4 },
  { name: 'Atrium Staircase & Moon Garden', floor: 0, minX: -0.4, maxX: 2.2, minZ: -3.4, maxZ: 0.8 },
  { name: 'Study / Workstation Lounge', floor: 0, minX: -6.2, maxX: -1.6, minZ: 0.2, maxZ: 4.0 },
  { name: 'Master Bedroom (Garden Wing)', floor: 0, minX: -6.2, maxX: -1.6, minZ: -3.4, maxZ: 0.2 },
  { name: 'Master Spa Bathroom & Tub', floor: 0, minX: -6.2, maxX: -1.6, minZ: -7.0, maxZ: -3.4 },
  { name: 'Common Powder Bath', floor: 0, minX: -1.6, maxX: 0.4, minZ: -3.4, maxZ: -1.4 },
  { name: 'Bedroom 2 (Rear Garden)', floor: 0, minX: -1.6, maxX: 2.2, minZ: -7.0, maxZ: -3.4 },

  // First Floor
  { name: '1F Family Lounge Mezzanine', floor: 1, minX: -0.6, maxX: 2.8, minZ: -1.4, maxZ: 4.0 },
  { name: '1F Atrium Gallery', floor: 1, minX: -0.6, maxX: 2.8, minZ: -5.2, maxZ: -1.4 },
  { name: 'Bedroom 3 (Balcony Suite)', floor: 1, minX: -6.2, maxX: -0.6, minZ: -0.2, maxZ: 4.0 },
  { name: 'Home Theatre / Media Room', floor: 1, minX: -6.2, maxX: -0.6, minZ: -5.6, maxZ: -0.2 },
  { name: 'Open Firepit Terrace', floor: 1, minX: 2.3, maxX: 6.2, minZ: -6.2, maxZ: -1.4 },
  { name: 'Curved Front Balcony', floor: 1, minX: -6.0, maxX: 2.85, minZ: 4.0, maxZ: 6.0 }
];

export const model3Duplex = {
  id: 'model-3',
  code: 'Model 3',
  name: 'Modern Organic Architecture Villa',
  category: 'duplex',
  floorsLabel: 'G + 1 (Gable + Curved Ribbon)',
  plotSize: '6.2 Cents (48\' × 59\')',
  builtUp: '4.6 Cents (~2,150 sq.ft)',
  bedsBaths: '3 BHK · Theatre · Study · Gable Living',
  tagline: 'Organic signature villa with curved balcony ribbon, sloped gable double-height living, atrium stair, front study, spa tub & home theatre.',
  highlights: [
    'Pitched wood-slat gable living hall behind sloped 2-story glass wall',
    'Front Study / Workstation lounge + Garden-wing Master Suite & Spa Tub',
    'Atrium floating stairs with moon-orb tree + 1F Family Lounge mezzanine',
    'Private Starlight Home Theatre + Curved Pergola Balcony & Firepit Terrace'
  ],
  hasFirstFloor: true,
  presets: [
    { id: 'exterior', label: 'Exterior Front', orbitPos: [12.0, 6.8, 17.5], orbitTarget: [0, 2.8, 0.5], fpsPos: [1.1, GF_Y, 11.4], fpsYaw: 0 },
    { id: 'foyer', label: 'Entrance Foyer', orbitPos: [1.1, 2.1, 3.2], orbitTarget: [2.2, 1.5, -0.5], fpsPos: [1.0, GF_Y, 2.8], fpsYaw: -0.2 },
    { id: 'living', label: 'Gable Living', orbitPos: [5.2, 2.5, 3.1], orbitTarget: [3.2, 2.5, 0.2], fpsPos: [4.2, GF_Y, 2.6], fpsYaw: 0.35 },
    { id: 'kitchen', label: 'Dining & Kitchen', orbitPos: [5.2, 2.2, -2.5], orbitTarget: [4.0, 1.2, -5.6], fpsPos: [4.0, GF_Y, -2.4], fpsYaw: 0.05 },
    { id: 'study', label: 'Study Lounge', orbitPos: [-2.4, 2.1, 3.0], orbitTarget: [-4.4, 1.1, 1.4], fpsPos: [-2.4, GF_Y, 2.6], fpsYaw: Math.PI * 0.42 },
    { id: 'master', label: 'Master Bedroom', orbitPos: [-2.2, 2.1, -0.8], orbitTarget: [-4.5, 1.1, -1.8], fpsPos: [-2.2, GF_Y, -1.0], fpsYaw: Math.PI * 0.45 },
    { id: 'bath', label: 'Master Spa Tub', orbitPos: [-2.2, 2.0, -4.4], orbitTarget: [-4.5, 0.9, -5.5], fpsPos: [-2.3, GF_Y, -4.2], fpsYaw: Math.PI * 0.42 },
    { id: 'bed2', label: 'Bedroom 2', orbitPos: [1.2, 2.0, -4.4], orbitTarget: [0.0, 1.0, -5.8], fpsPos: [1.1, GF_Y, -4.4], fpsYaw: 0.3 },
    { id: 'lounge', label: '1F Family Lounge', orbitPos: [1.1, FF_Y + 2.0, 3.2], orbitTarget: [3.5, FF_Y + 1.1, 0.5], fpsPos: [1.1, FF_Y, 2.6], fpsYaw: -0.45 },
    { id: 'theatre', label: 'Home Theatre', orbitPos: [-1.2, FF_Y + 2.0, -1.2], orbitTarget: [-3.8, FF_Y + 1.2, -4.6], fpsPos: [-1.4, FF_Y, -1.4], fpsYaw: 0.35 },
    { id: 'bed3', label: 'Bedroom 3', orbitPos: [-1.4, FF_Y + 2.0, 2.8], orbitTarget: [-3.8, FF_Y + 1.1, 1.6], fpsPos: [-1.4, FF_Y, 2.5], fpsYaw: Math.PI * 0.42 },
    { id: 'terrace', label: 'Firepit Terrace', orbitPos: [4.2, FF_Y + 2.2, -2.0], orbitTarget: [4.2, FF_Y + 1.0, -4.6], fpsPos: [4.2, FF_Y, -2.2], fpsYaw: 0.1 },
    { id: 'balcony', label: 'Curved Balcony', orbitPos: [-4.4, FF_Y + 1.9, 5.0], orbitTarget: [0.8, FF_Y + 1.1, 5.0], fpsPos: [-0.8, FF_Y, 5.0], fpsYaw: Math.PI * 0.5 }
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
    const inDoubleHeightVoid = x >= 2.8 && x <= 6.2 && z >= -1.4 && z <= 4.0;
    const inStairHole = x >= -0.05 && x <= 1.25 && z >= -3.2 && z <= 0.6;
    const onFF =
      ((x >= -6.2 && x <= 6.2 && z >= -6.2 && z <= 4.0) ||
        (x >= -6.0 && x <= 2.85 && z >= 4.0 && z <= 6.0)) &&
      !inDoubleHeightVoid &&
      !inStairHole;

    if (curFeetY >= FF_Y - 0.9 && onFF) return FF_Y;
    if (x >= -6.2 && x <= 6.2 && z >= -7.0 && z <= 4.0) return GF_Y;
    if (x >= -0.4 && x <= 2.8 && z >= 4.0 && z <= 5.85) return 0.16;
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

  for (let i = 0; i < 4; i++) {
    addRoundedBox(exteriorGroup, 0.9, 0.05, 0.55, 3.8 + i * 0.85, -0.015, 7.6 - i * 0.45, mats.terraceTile, 0.015);
  }

  // 4 Staggered Floating Illuminated Steps
  const stepWidths = [2.4, 2.7, 3.0, 3.3];
  stepWidths.forEach((sw, idx) => {
    const sy = 0.24 - idx * 0.065;
    const sz = 4.5 + idx * 0.44;
    addRoundedBox(exteriorGroup, sw, 0.06, 0.5, 1.05, sy, sz, mats.terraceTile, 0.012);
    addBox(exteriorGroup, sw - 0.06, 0.02, 0.03, 1.05, sy - 0.035, sz + 0.23, mats.ledWarm, { castShadow: false });
  });
  addRoundedBox(exteriorGroup, 8.2, 0.1, 1.65, 2.0, 0.02, -7.8, mats.terraceTile, 0.02);

  // Carport Left Wall, Corner Dark Grey Pier & Wood-Slat Ceiling with Angled Linear LEDs
  addBox(exteriorGroup, 0.34, FF_Y, 4.1, -6.2, FF_Y / 2, 5.85, mats.blackMetal, { collide: true });
  addBox(exteriorGroup, 0.48, FF_Y, 0.48, -0.45, FF_Y / 2, 7.55, mats.exteriorWall, { collide: true });
  addBox(exteriorGroup, 6.2, 0.28, 4.15, -3.3, FF_Y - 0.14, 5.85, mats.blackMetal);
  addBox(exteriorGroup, 5.6, 0.04, 3.7, -3.3, FF_Y - 0.29, 5.85, mats.woodSlat, { castShadow: false });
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

  // Center-Right Tall Stone Tower rising into the Pitched Gable Peak
  addBox(exteriorGroup, 0.95, ROOF_Y + 1.85, 0.85, 3.05, (ROOF_Y + 1.85) / 2, 3.85, mats.stoneCladding);
  addBox(exteriorGroup, 0.24, ROOF_Y + 0.6, 1.4, -6.32, (ROOF_Y + 0.6) / 2, -2.0, mats.stoneCladding);

  // Front-Right Low Illuminated Shrub Bed under Curtain Wall
  addBox(exteriorGroup, 3.1, 0.28, 0.95, 4.8, 0.14, 4.75, mats.stoneCladding, { collide: true });
  [3.9, 4.8, 5.7].forEach((px) => addPlant(exteriorGroup, px, 0.28, 4.75, 0.72));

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

  [[-6.7, 8.2], [6.6, 8.2], [6.7, 1.5], [-6.7, -8.0], [6.6, -8.0]].forEach(([px, pz]) => {
    addPlant(exteriorGroup, px, 0, pz, 1.45, mats.stoneCladding);
  });

  // Curved White Balcony Ribbon + Pitched Gable Roof + Flat Rear Roof
  buildCurvedBalconyRibbon(roofGroup);
  buildPitchedGableRoof(roofGroup);
  addBox(roofGroup, 8.8, 0.28, 10.2, -2.0, ROOF_Y + 0.14, -1.1, mats.exteriorWall);
  addBox(roofGroup, 12.6, 0.22, 1.2, 0, FF_Y - 0.11, -6.5, mats.exteriorWall);

  function buildCurvedBalconyRibbon(target) {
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

    addBox(target, 7.6, 0.03, 0.04, -1.1, yTop - 0.44, 5.95, mats.ledWarm, { castShadow: false });
    for (let i = 0; i < 8; i++) {
      addBox(target, 0.14, 0.16, 1.85, -4.8 + i * 0.44, yTop - 0.22, 5.02, mats.darkWood);
    }
    addBox(target, 4.3, 0.04, 1.85, 0.65, yTop - 0.44, 5.02, mats.woodSlat, { castShadow: false });
    addPlant(target, -5.85, yTop - 0.15, 5.7, 0.9);
    addPointLight(target, -2.5, yTop - 0.7, 5.0, 0xffca88, 1.2, 8.0);
    addPointLight(target, 1.2, yTop - 0.7, 5.0, 0xffca88, 1.2, 8.0);
  }

  function buildPitchedGableRoof(target) {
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

    const ledL = new THREE.Mesh(new THREE.BoxGeometry(leftLen - 0.2, 0.035, 0.04), mats.ledWarm);
    ledL.position.set(0.95, 8.26, 4.35);
    ledL.rotation.z = Math.atan2(1.8, 3.9);
    target.add(ledL);

    const ledR = new THREE.Mesh(new THREE.BoxGeometry(rightLen - 0.2, 0.035, 0.04), mats.ledWarm);
    ledR.position.set(4.85, 7.94, 4.35);
    ledR.rotation.z = -Math.atan2(2.4, 3.95);
    target.add(ledR);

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
    addBed, addBedFeatureWall, addTvWall, addCeilingFan, addStaircase
  } = ctx;

  // Ground Floor Marble Slab
  addBox(group, 12.6, 0.2, 11.2, 0, -0.1, -1.5, mats.marbleFloor, { castShadow: false });
  ctx.addCollider(-6.4, 6.4, -0.5, 0.0, -7.2, 4.1, true);

  // ========================
  // EXTERIOR GROUND FLOOR WALLS (X: -6.2..6.2, Z: -7.0..4.0)
  // ========================
  // Front wall (Z = +4.0) -> Study front window (X=-4.1), Pivot Door (X=+0.85), Sloped Curtain Wall (X=+3.5..6.15)
  addWall(group, -6.2, 4.0, 6.2, 4.0, GF_Y, H, mats.exteriorWall, [
    { offset: 2.1, width: 1.7, bottom: 0.75, top: 2.7 },
    { offset: 7.05, width: 1.65, bottom: 0, top: 2.65 },
    { offset: 11.0, width: 2.55, bottom: 0.25, top: 3.55 }
  ]);
  addWindow(group, { x: -4.1, z: 4.0, baseY: GF_Y + 0.75, width: 1.7, height: 1.95, axis: 'x', curtains: true });
  addHingedDoor(group, { id: 'm3o_main_door', label: 'Main Entrance Door', x: 0.85, z: 4.0, baseY: GF_Y, width: 1.65, height: 2.65, axis: 'x', swingDir: -1, isDouble: true });

  // Rear wall (Z = -7.0) -> Master Spa Bath frosted window (X=-4.0), Bed 2 window (X=+0.4), Dining/Kitchen garden sliders (X=+4.1)
  addWall(group, -6.2, -7.0, 6.2, -7.0, GF_Y, H, mats.exteriorWall, [
    { offset: 2.2, width: 1.6, bottom: 1.45, top: 2.6 },
    { offset: 6.6, width: 1.6, bottom: 0.65, top: 2.65 },
    { offset: 10.3, width: 3.1, bottom: 0, top: 2.7 }
  ]);
  addWindow(group, { x: -4.0, z: -7.0, baseY: GF_Y + 1.45, width: 1.6, height: 1.15, axis: 'x' });
  addWindow(group, { x: 0.4, z: -7.0, baseY: GF_Y + 0.65, width: 1.6, height: 2.0, axis: 'x', curtains: true });
  addSlidingDoor(group, { id: 'm3o_rear_patio', label: 'Rear Garden Sliding Door', x: 4.1, z: -7.0, baseY: GF_Y, width: 3.1, height: 2.7, axis: 'x', slideDir: 1 });

  // East wall (X = +6.2, Z: -7.0..4.0) -> Kitchen window (Z=-4.8) + Double-Height Living Curtain Wall (Z=-1.2..+4.0)
  addWall(group, 6.2, -7.0, 6.2, 4.0, GF_Y, H, mats.exteriorWall, [
    { offset: 2.2, width: 1.8, bottom: 1.0, top: 2.6 },
    { offset: 8.3, width: 4.6, bottom: 0.15, top: 3.55 }
  ]);
  addWindow(group, { x: 6.2, z: -4.8, baseY: GF_Y + 1.0, width: 1.8, height: 1.6, axis: 'z' });
  addWindow(group, { x: 6.2, z: 1.3, baseY: GF_Y + 0.15, width: 4.6, height: 3.4, axis: 'z', curtains: true });

  // West wall (X = -6.2, Z: -7.0..4.0) -> Master Spa (Z=-5.2), Garden-Wing Master Bed (Z=-1.6), Study Lounge (Z=+2.1)
  addWall(group, -6.2, -7.0, -6.2, 4.0, GF_Y, H, mats.exteriorWall, [
    { offset: 1.8, width: 1.5, bottom: 1.5, top: 2.6 },
    { offset: 5.4, width: 2.2, bottom: 0.4, top: 2.65 },
    { offset: 9.1, width: 2.0, bottom: 0.45, top: 2.65 }
  ]);
  addWindow(group, { x: -6.2, z: -5.2, baseY: GF_Y + 1.5, width: 1.5, height: 1.1, axis: 'z' });
  addWindow(group, { x: -6.2, z: -1.6, baseY: GF_Y + 0.4, width: 2.2, height: 2.25, axis: 'z', curtains: true });
  addWindow(group, { x: -6.2, z: 2.1, baseY: GF_Y + 0.45, width: 2.0, height: 2.2, axis: 'z', curtains: true });

  // ========================
  // UNIQUE MODEL 3 INTERIOR PARTITIONS (Tailored to Exterior!)
  // ========================
  // West-Wing Divider (X = -1.6, Z: -7.0..4.0, length 11.0m)
  // Study door at Z=+2.1 (offset 9.1), Master Bed Door at Z=-0.6 (offset 6.4)
  addWall(group, -1.6, -7.0, -1.6, 4.0, GF_Y, H, mats.interiorWall, [
    { offset: 6.4, width: 1.0, bottom: 0, top: 2.35 },
    { offset: 9.1, width: 1.15, bottom: 0, top: 2.45 }
  ]);
  addHingedDoor(group, { id: 'm3o_master_door', label: 'Master Bedroom Door', x: -1.6, z: -0.6, baseY: GF_Y, width: 1.0, axis: 'z', swingDir: 1 });
  addHingedDoor(group, { id: 'm3o_study_door', label: 'Study Lounge Door', x: -1.6, z: 2.1, baseY: GF_Y, width: 1.15, axis: 'z', swingDir: 1 });

  // Study Lounge / Master Bedroom Divider (Z = +0.2, X: -6.2..-1.6)
  addWall(group, -6.2, 0.2, -1.6, 0.2, GF_Y, H, mats.interiorWall);

  // Master Bedroom / Master Spa Bathroom Divider (Z = -3.4, X: -6.2..-1.6) with direct Attached Door!
  addWall(group, -6.2, -3.4, -1.6, -3.4, GF_Y, H, mats.interiorWall, [
    { offset: 3.5, width: 0.95, bottom: 0, top: 2.35 }
  ]);
  addHingedDoor(group, { id: 'm3o_master_bath_door', label: 'Master Spa Bathroom Door', x: -2.7, z: -3.4, baseY: GF_Y, width: 0.95, axis: 'x', swingDir: -1 });

  // Rear-Center Bedroom 2 & Common Powder Bath Dividers (X: -1.6..+2.2)
  addWall(group, -1.6, -3.4, 2.2, -3.4, GF_Y, H, mats.interiorWall, [
    { offset: 2.9, width: 0.95, bottom: 0, top: 2.35 } // Door into Bedroom 2 at X=+1.3
  ]);
  addHingedDoor(group, { id: 'm3o_bed2_door', label: 'Bedroom 2 Door', x: 1.3, z: -3.4, baseY: GF_Y, width: 0.95, axis: 'x', swingDir: -1 });

  // Common Powder Bath enclosure (X: -1.6..0.2, Z: -3.4..-1.4)
  addWall(group, 0.2, -3.4, 0.2, -1.4, GF_Y, H, mats.interiorWall, [
    { offset: 1.0, width: 0.85, bottom: 0, top: 2.3 }
  ]);
  addHingedDoor(group, { id: 'm3o_common_bath_door', label: 'Common Bathroom Door', x: 0.2, z: -2.4, baseY: GF_Y, width: 0.85, axis: 'z', swingDir: 1 });
  addWall(group, -1.6, -1.4, 0.2, -1.4, GF_Y, H, mats.interiorWall);

  // Dining / Kitchen West Divider (X = +2.2, Z: -7.0..-1.4)
  addWall(group, 2.2, -7.0, 2.2, -1.4, GF_Y, H, mats.interiorWall, [
    { offset: 4.5, width: 1.3, bottom: 0, top: 2.45 } // Open passage from Atrium Stairs to Dining!
  ]);

  // Living Hall / Foyer TV Hearth Partition (X = +2.75, Z: +0.6..+3.85 — aligns with Center Stone Tower!)
  // Leaves wide front foyer passage (Z=+0.6..+1.8? Wait: put TV wall at Z=+1.5..+3.9 and open foyer walk at Z=-1.4..+1.5!)
  addWall(group, 2.75, 1.5, 2.75, 3.9, GF_Y, H, mats.interiorWall);

  // Hall-to-Dining/Kitchen Separation Wall at Z = -1.4 (X: +2.2..+6.2) with Walk-Through Portal + Viewing Cutout!
  addHallDiningDivider(group, { z: -1.4, xStart: 2.2, xEnd: 6.2, baseY: GF_Y, height: H });

  // ========================
  // SUNLIT ENTRANCE FOYER & ATRIUM STAIRCASE (X: -0.4..2.75, Z: -3.2..+4.0)
  // ========================
  // Walnut slat foyer accent behind front door + backlit round mirror console
  addBox(group, 1.15, 3.2, 0.05, -0.95, 1.6, 3.85, mats.woodSlat);
  addRoundedBox(group, 1.0, 0.16, 0.36, -0.95, 0.82, 3.65, mats.darkWood, 0.02);
  const foyerRing = new THREE.Mesh(new THREE.TorusGeometry(0.42, 0.022, 12, 36), mats.ledWarm);
  foyerRing.position.set(-0.95, 1.65, 3.8);
  group.add(foyerRing);
  const foyerMirror = new THREE.Mesh(new THREE.CylinderGeometry(0.4, 0.4, 0.02, 36), mats.mirror);
  foyerMirror.rotation.x = Math.PI / 2;
  foyerMirror.position.set(-0.95, 1.65, 3.79);
  group.add(foyerMirror);

  // Floating Atrium Marble Staircase (X = +0.6, rising from Z=+0.6 up to Z=-3.2!)
  addStaircase(group, { x: 0.6, baseY: GF_Y, zStart: 0.6, zEnd: -3.2, width: 1.3, targetHeight: FF_Y });
  // Under-stair white stone & Moon-Orb Olive Tree Garden!
  addRoundedBox(group, 1.25, 0.2, 1.9, 0.6, 0.1, -2.0, mats.terraceTile, 0.02);
  addPlant(group, 0.6, 0.2, -2.25, 1.35, mats.taupeCabinet);
  const moonOrb = new THREE.Mesh(new THREE.SphereGeometry(0.18, 20, 20), mats.ledBright);
  moonOrb.position.set(0.95, 0.36, -1.4);
  group.add(moonOrb);
  addPointLight(group, 0.7, 2.3, -1.2, 0xffcb8c, 1.8, 9.0);

  // ========================
  // DOUBLE-HEIGHT GABLE LIVING HALL (X: 2.75..6.2, Z: -1.4..4.0)
  // ========================
  addPointLight(group, 4.5, ROOF_Y - 1.2, 1.4, 0xffcb8c, 2.7, 15.0);
  // 3 Cascading LED Chandelier Rings centered in Double-Height Sloped Void
  const chG = new THREE.Group();
  chG.position.set(4.55, ROOF_Y - 0.85, 1.4);
  group.add(chG);
  chG.add(new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, 2.3, 8), mats.blackMetal).translateY(0.55));
  [0.74, 0.56, 0.38].forEach((r, idx) => {
    const ring = new THREE.Mesh(new THREE.TorusGeometry(r, 0.025, 14, 46), mats.ledBright);
    ring.rotation.x = Math.PI / 2 + (idx - 1) * 0.14;
    ring.position.y = -idx * 0.44;
    chG.add(ring);
  });

  // L-shaped Sofa facing West TV Wall & Front Sloped Curtain Window (visible from outside!)
  addRoundedBox(group, 3.0, 0.018, 3.1, 4.45, 0.009, 1.3, mats.rug, 0.008, { castShadow: false });
  addRoundedBox(group, 0.95, 0.36, 3.0, 5.48, 0.22, 1.35, mats.creamFabric, 0.08, { collide: true });
  addRoundedBox(group, 2.1, 0.36, 0.95, 4.4, 0.22, 2.4, mats.creamFabric, 0.08, { collide: true });
  [0.45, 1.25, 2.05].forEach((cz) => addRoundedBox(group, 0.18, 0.34, 0.42, 5.58, 0.55, cz, mats.oliveFabric, 0.06));
  const livingTable = new THREE.Mesh(new THREE.CylinderGeometry(0.58, 0.45, 0.36, 28), mats.marbleFeature);
  livingTable.position.set(4.15, 0.18, 1.2);
  livingTable.castShadow = true;
  group.add(livingTable);
  // Double-height marble & walnut slat TV wall on West partition (X=2.88, Z=2.7)
  addTvWall(group, { x: 2.88, baseY: GF_Y, z: 2.65, rotY: Math.PI / 2, width: 2.25 });
  addBox(group, 0.04, H, 2.3, 2.88, FF_Y + H / 2, 2.65, mats.marbleFeature);
  addFramedArt(group, { x: 5.95, y: 1.9, z: -1.25, w: 1.15, h: 0.88, rotY: Math.PI, style: 'mountains' });

  // ========================
  // DINING & ORGANIC KITCHEN (X: 2.2..6.2, Z: -7.0..-1.4)
  // ========================
  addTrayCeiling(group, { x: 4.2, z: -4.2, y: H, w: 3.7, d: 5.0 });
  addPointLight(group, 4.2, H - 0.6, -4.2, 0xffcf92, 2.1, 10.5);

  // Marble Dining Table + 3 Dome Pendants (Z=-2.65, X=4.1)
  addRoundedBox(group, 1.95, 0.06, 1.05, 4.1, 0.76, -2.65, mats.marbleFeature, 0.015, { collide: true });
  [[3.35, -3.0], [4.85, -3.0], [3.35, -2.3], [4.85, -2.3]].forEach(([lx, lz]) => addBox(group, 0.07, 0.74, 0.07, lx, 0.37, lz, mats.darkWood));
  [3.5, 4.1, 4.7].forEach((px) => {
    addBox(group, 0.015, 1.15, 0.015, px, 2.95, -2.65, mats.blackMetal);
    const dome = new THREE.Mesh(new THREE.SphereGeometry(0.17, 20, 14, 0, Math.PI * 2, 0, Math.PI * 0.55), mats.blackMetal);
    dome.position.set(px, 2.38, -2.65);
    group.add(dome);
    group.add(new THREE.Mesh(new THREE.SphereGeometry(0.08, 12, 12), mats.ledBright).translateX(px).translateY(2.3).translateZ(-2.65));
  });

  // Fluted Wood Kitchen Island + Hanging Overhead Plant Rack
  addRoundedBox(group, 2.0, 0.88, 0.88, 4.0, 0.44, -4.65, mats.woodSlat, 0.02, { collide: true });
  addRoundedBox(group, 2.08, 0.06, 0.94, 4.0, 0.91, -4.65, mats.quartzCounter, 0.015);
  addBox(group, 1.9, 0.025, 0.03, 4.0, 0.05, -4.2, mats.ledWarm, { castShadow: false });
  addBox(group, 1.9, 0.05, 0.52, 4.0, 2.55, -4.65, mats.darkWood);
  addBox(group, 0.03, 0.9, 0.03, 3.1, 3.0, -4.65, mats.blackMetal);
  addBox(group, 0.03, 0.9, 0.03, 4.9, 3.0, -4.65, mats.blackMetal);
  addPlant(group, 4.35, 2.58, -4.65, 0.55);

  // Espresso Cabinets along East Wall (X=5.8)
  addBox(group, 0.7, 0.88, 2.8, 5.8, 0.44, -5.25, mats.darkWood, { collide: true });
  addBox(group, 0.74, 0.05, 2.85, 5.79, 0.9, -5.25, mats.quartzCounter);
  addBox(group, 0.45, 0.95, 2.75, 5.92, 2.6, -5.25, mats.darkWood);
  addBox(group, 0.03, 0.025, 2.6, 5.79, 2.1, -5.25, mats.ledWarm, { castShadow: false });
  addRoundedBox(group, 0.75, 2.25, 0.95, 5.7, 1.12, -6.4, mats.stainlessSteel, 0.02, { collide: true });

  // ========================
  // FRONT-LEFT: STUDY / WORKSTATION LOUNGE (X: -6.2..-1.6, Z: +0.2..+4.0)
  // ========================
  addTrayCeiling(group, { x: -3.9, z: 2.1, y: H, w: 4.0, d: 3.3 });
  addPointLight(group, -3.9, H - 0.6, 2.1, 0xffcb8c, 1.7, 8.0);
  // Fluted wood workstation wall on South divider (Z=0.35)
  addBox(group, 3.6, 3.3, 0.04, -3.9, 1.65, 0.34, mats.woodSlat);
  addRoundedBox(group, 2.3, 0.06, 0.72, -3.9, 0.76, 0.72, mats.woodDoor, 0.015, { collide: true });
  addBox(group, 2.3, 0.04, 0.3, -3.9, 1.68, 0.48, mats.darkWood);
  addBox(group, 2.3, 0.04, 0.3, -3.9, 2.2, 0.48, mats.darkWood);
  addBox(group, 2.2, 0.02, 0.03, -3.9, 1.64, 0.56, mats.ledWarm, { castShadow: false });
  addBox(group, 2.2, 0.02, 0.03, -3.9, 2.16, 0.56, mats.ledWarm, { castShadow: false });
  addRoundedBox(group, 0.78, 0.45, 0.03, -3.9, 1.08, 0.55, mats.blackMetal, 0.01);
  addRoundedBox(group, 0.5, 0.07, 0.5, -3.9, 0.48, 1.32, mats.blackMetal, 0.02);
  // Cozy window reading daybed along West window
  addRoundedBox(group, 0.95, 0.38, 1.9, -5.4, 0.22, 2.35, mats.creamFabric, 0.08, { collide: true });
  addPlant(group, -5.5, 0, 3.55, 0.85);

  // ========================
  // MIDDLE-LEFT: GARDEN-WING MASTER BEDROOM (X: -6.2..-1.6, Z: -3.4..+0.2)
  // ========================
  addTrayCeiling(group, { x: -3.9, z: -1.6, y: H, w: 4.0, d: 3.1 });
  addCeilingFan(group, -3.9, H - 0.05, -1.6);
  addPointLight(group, -3.9, H - 0.6, -1.6, 0xffcb8c, 1.8, 8.5);
  addBedFeatureWall(group, { x: -3.95, baseY: GF_Y, z: 0.06, rotY: Math.PI, w: 3.7, h: 3.3 });
  addBed(group, { x: -3.95, baseY: GF_Y, z: -1.05, rotY: Math.PI, throwMat: mats.oliveFabric });

  // ========================
  // REAR-LEFT: MASTER ATTACHED SPA BATHROOM WITH TUB (X: -6.2..-1.6, Z: -7.0..-3.4)
  // ========================
  addBox(group, 4.4, 3.35, 0.03, -3.9, 1.68, -6.88, mats.bathMarble);
  addBox(group, 4.4, 3.35, 0.03, -3.9, 1.68, -3.52, mats.bathMarble);
  addPointLight(group, -3.9, 3.1, -5.2, 0xffcc88, 1.9, 8.0);
  const tubPts = [
    new THREE.Vector2(0, 0.04), new THREE.Vector2(0.38, 0.04),
    new THREE.Vector2(0.46, 0.24), new THREE.Vector2(0.48, 0.56),
    new THREE.Vector2(0.43, 0.58), new THREE.Vector2(0.4, 0.14), new THREE.Vector2(0, 0.14)
  ];
  const tubG = new THREE.Group();
  tubG.position.set(-4.1, 0, -5.85);
  tubG.scale.set(1.8, 1, 0.96);
  group.add(tubG);
  tubG.add(new THREE.Mesh(new THREE.LatheGeometry(tubPts, 36), mats.ceramicWhite));
  tubG.add(new THREE.Mesh(new THREE.CylinderGeometry(0.4, 0.36, 0.02, 30), mats.bathWater).translateY(0.42));
  tubG.add(new THREE.Mesh(new THREE.TorusGeometry(0.42, 0.018, 10, 36), mats.ledWarm).rotateX(Math.PI / 2).translateY(0.02));
  addBox(group, 0.03, 2.5, 2.8, -5.05, 1.25, -5.2, mats.glass, { castShadow: false });
  addRoundedBox(group, 1.6, 0.36, 0.5, -3.6, 0.68, -3.82, mats.woodDoor, 0.015);
  addRoundedBox(group, 1.64, 0.06, 0.52, -3.6, 0.88, -3.82, mats.quartzCounter, 0.015);
  const bathRing = new THREE.Mesh(new THREE.TorusGeometry(0.46, 0.022, 12, 36), mats.ledWarm);
  bathRing.position.set(-3.6, 1.65, -3.56);
  group.add(bathRing);
  const bathMirror = new THREE.Mesh(new THREE.CylinderGeometry(0.44, 0.44, 0.02, 36), mats.mirror);
  bathMirror.rotation.x = Math.PI / 2;
  bathMirror.position.set(-3.6, 1.65, -3.57);
  group.add(bathMirror);

  // ========================
  // COMMON BATH & BEDROOM 2 (REAR-CENTER)
  // ========================
  addBox(group, 1.6, 3.35, 0.03, -0.7, 1.68, -3.28, mats.bathMarble);
  addRoundedBox(group, 0.38, 0.32, 0.52, -1.1, 0.34, -2.95, mats.ceramicWhite, 0.05);
  addRoundedBox(group, 0.85, 0.35, 0.42, -0.7, 0.66, -1.7, mats.woodDoor, 0.015);
  addPointLight(group, -0.7, 3.0, -2.4, 0xffcc88, 1.2, 5.5);

  addTrayCeiling(group, { x: 0.3, z: -5.2, y: H, w: 3.3, d: 3.1 });
  addPointLight(group, 0.3, H - 0.6, -5.2, 0xffcb8c, 1.6, 7.5);
  addBed(group, { x: 0.25, baseY: GF_Y, z: -5.65, rotY: 0, throwMat: mats.oliveFabric });
}

function buildOrganicFirstFloor(ctx, group) {
  const {
    mats, addBox, addRoundedBox, addWall, addHingedDoor, addSlidingDoor,
    addWindow, addTrayCeiling, addPointLight, addPlant, addFramedArt, addBed, addBedFeatureWall, addTvWall
  } = ctx;

  const slabY = FF_Y - SLAB / 2;

  // First Floor Slabs:
  // - Left Wing (Home Theatre + Bed 3): X -6.2..-0.6, Z -6.2..+4.0
  // - 1F Family Lounge Mezzanine: X -0.6..+2.8, Z -1.4..+4.0 (overlooks Gable Living Hall!)
  // - Stair Upper Landing: X -0.6..+2.3, Z -5.2..-3.2
  // - East Gallery beside stairwell (X +1.85..+2.8, Z -3.2..-1.4) + West Gallery (X -0.6..+0.35, Z -3.2..-1.4)
  // - Open Firepit Terrace: X +2.3..+6.2, Z -6.2..-1.4
  // - Curved Balcony: X -6.0..+2.85, Z +4.0..+6.0
  addBox(group, 5.6, SLAB, 10.2, -3.4, slabY, -1.1, mats.marbleFloor, { collide: true, castShadow: false });
  addBox(group, 3.4, SLAB, 3.4, 1.1, slabY, 2.3, mats.marbleFloor, { collide: true, castShadow: false });
  addBox(group, 2.9, SLAB, 2.0, 0.85, slabY, -4.2, mats.marbleFloor, { collide: true, castShadow: false });
  addBox(group, 1.55, SLAB, 3.8, 2.02, slabY, -1.3, mats.marbleFloor, { collide: true, castShadow: false });
  addBox(group, 0.55, SLAB, 3.8, -0.32, slabY, -1.3, mats.marbleFloor, { collide: true, castShadow: false });
  addBox(group, 3.9, SLAB, 4.8, 4.25, slabY, -3.8, mats.terraceTile, { collide: true, castShadow: false });
  addBox(group, 9.0, SLAB, 2.0, -1.65, slabY, 5.0, mats.terraceTile, { collide: true, castShadow: false });

  // Glass Mezzanine Railing overlooking Double-Height Gable Living Hall (X=+2.78, Z=-1.4..+2.7)!
  addBox(group, 0.03, 1.0, 4.2, 2.78, FF_Y + 0.5, 0.65, mats.glass, { castShadow: false });
  addRoundedBox(group, 0.05, 0.05, 4.25, 2.78, FF_Y + 1.02, 0.65, mats.blackMetal, 0.01, { collide: true });
  // Stairwell guard railings
  addBox(group, 0.03, 1.0, 3.8, 1.25, FF_Y + 0.5, -1.3, mats.glass, { castShadow: false });
  addRoundedBox(group, 0.05, 0.05, 3.85, 1.25, FF_Y + 1.02, -1.3, mats.blackMetal, 0.01, { collide: true });
  addBox(group, 1.3, 1.0, 0.03, 0.6, FF_Y + 0.5, 0.6, mats.glass, { castShadow: false });
  addRoundedBox(group, 1.35, 0.05, 0.05, 0.6, FF_Y + 1.02, 0.6, mats.blackMetal, 0.01, { collide: true });

  // Exterior 1F Walls
  addWall(group, -6.2, 4.0, 2.8, 4.0, FF_Y, H, mats.exteriorWall, [
    { offset: 2.8, width: 2.5, bottom: 0, top: 2.6 },
    { offset: 7.35, width: 2.0, bottom: 0, top: 2.6 }
  ]);
  addSlidingDoor(group, { id: 'm3o_bed3_balcony', label: 'Bedroom 3 Balcony Door', x: -3.4, z: 4.0, baseY: FF_Y, width: 2.5, height: 2.6, axis: 'x', slideDir: 1 });
  addSlidingDoor(group, { id: 'm3o_lounge_balcony', label: 'Family Lounge Balcony Door', x: 1.15, z: 4.0, baseY: FF_Y, width: 2.0, height: 2.6, axis: 'x', slideDir: -1 });

  // East 1F Double-Height Glass Curtain Extension above Living Hall (X=+6.2, Z:-1.4..4.0)
  addWall(group, 6.2, -1.4, 6.2, 4.0, FF_Y, H, mats.exteriorWall, [
    { offset: 2.7, width: 4.4, bottom: 0, top: 3.15 }
  ]);
  addWindow(group, { x: 6.2, z: 1.3, baseY: FF_Y, width: 4.4, height: 3.15, axis: 'z', curtains: true });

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

  [3.55, 4.4, 5.25, 6.08].forEach((mx) => {
    const topY = 8.7 - ((mx - 3.52) / (6.12 - 3.52)) * (8.7 - 7.12);
    const mh = topY - 0.25;
    addBox(group, 0.055, mh, 0.1, mx, 0.25 + mh / 2, 4.0, mats.blackMetal);
  });
  [0.25, 2.2, 3.85, 5.65].forEach((my) => {
    addBox(group, 2.6, 0.05, 0.1, 4.82, my, 4.0, mats.blackMetal);
  });
  const topSlopeLen = Math.hypot(2.6, 8.7 - 7.12);
  const topMullion = new THREE.Mesh(new THREE.BoxGeometry(topSlopeLen, 0.08, 0.12), mats.blackMetal);
  topMullion.position.set(4.82, 7.91, 4.0);
  topMullion.rotation.z = -Math.atan2(8.7 - 7.12, 2.6);
  group.add(topMullion);

  // West & Rear 1F Walls
  addWall(group, -6.2, -6.2, 2.3, -6.2, FF_Y, H, mats.exteriorWall);
  addWall(group, -6.2, -6.2, -6.2, 4.0, FF_Y, H, mats.exteriorWall, [
    { offset: 8.0, width: 2.4, bottom: 0.4, top: 2.6 }
  ]);
  addWindow(group, { x: -6.2, z: 1.8, baseY: FF_Y + 0.4, width: 2.4, height: 2.2, axis: 'z', curtains: true });

  // East Wall separating Gallery from Open Firepit Terrace (X=+2.3, Z:-6.2..-1.4)
  addWall(group, 2.3, -6.2, 2.3, -1.4, FF_Y, H, mats.exteriorWall, [
    { offset: 2.4, width: 2.4, bottom: 0, top: 2.6 }
  ]);
  addSlidingDoor(group, { id: 'm3o_terrace_door', label: 'Open Terrace Sliding Door', x: 2.3, z: -3.8, baseY: FF_Y, width: 2.4, height: 2.6, axis: 'z', slideDir: 1 });

  // 1F Interior Partitions (X = -0.6, Bedroom 3 Z=-0.2..4.0, Home Theatre Z=-5.6..-0.2)
  addWall(group, -0.6, -6.2, -0.6, 4.0, FF_Y, H, mats.interiorWall, [
    { offset: 3.4, width: 1.0, bottom: 0, top: 2.35 }, // Home Theatre Door at Z=-2.8
    { offset: 8.2, width: 1.0, bottom: 0, top: 2.35 }  // Bedroom 3 Door at Z=+2.0
  ]);
  addHingedDoor(group, { id: 'm3o_theatre_door', label: 'Home Theatre Door', x: -0.6, z: -2.8, baseY: FF_Y, width: 1.0, axis: 'z', swingDir: 1 });
  addHingedDoor(group, { id: 'm3o_bed3_door', label: 'Bedroom 3 Door', x: -0.6, z: 2.0, baseY: FF_Y, width: 1.0, axis: 'z', swingDir: 1 });
  addWall(group, -6.2, -0.2, -0.6, -0.2, FF_Y, H, mats.interiorWall);

  // ========================
  // 1F FAMILY LOUNGE MEZZANINE (X: -0.6..2.8, Z: -1.4..4.0)
  // ========================
  addTrayCeiling(group, { x: 1.1, z: 1.5, y: FF_Y + H, w: 2.9, d: 4.4, inset: 0.3 });
  addPointLight(group, 1.1, FF_Y + H - 0.55, 1.5, 0xffcb8c, 1.8, 8.5);
  addRoundedBox(group, 1.75, 0.36, 2.2, 0.65, FF_Y + 0.2, 1.8, mats.creamFabric, 0.08, { collide: true });
  const loungeTable = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.36, 0.38, 22), mats.darkWood);
  loungeTable.position.set(1.9, FF_Y + 0.19, 1.8);
  group.add(loungeTable);
  addFramedArt(group, { x: -0.48, y: FF_Y + 1.85, z: 0.6, w: 1.0, h: 0.85, rotY: Math.PI / 2, style: 'botanical' });

  // ========================
  // HOME THEATRE / MEDIA ROOM (X: -6.2..-0.6, Z: -5.6..-0.2)
  // ========================
  addBox(group, 5.4, 3.2, 0.04, -3.4, FF_Y + 1.6, -5.45, mats.darkWood);
  addBox(group, 0.04, 3.2, 5.0, -6.05, FF_Y + 1.6, -2.9, mats.darkWood);
  addTrayCeiling(group, { x: -3.4, z: -2.9, y: FF_Y + H, w: 4.8, d: 4.6 });
  addPointLight(group, -3.4, FF_Y + H - 0.55, -2.9, 0xffbe7b, 1.4, 8.0);

  for (let i = 0; i < 26; i++) {
    const sx = -5.4 + ((i * 1.37) % 4.0);
    const sz = -4.9 + ((i * 0.91) % 3.6);
    const star = new THREE.Mesh(new THREE.SphereGeometry(0.018, 6, 6), mats.ledBright);
    star.position.set(sx, FF_Y + H - 0.05, sz);
    group.add(star);
  }

  addRoundedBox(group, 3.4, 1.85, 0.06, -3.4, FF_Y + 1.85, -5.38, mats.blackMetal, 0.02);
  const cinemaArt = new THREE.Mesh(new THREE.PlaneGeometry(3.25, 1.72), mats.artMountains);
  cinemaArt.position.set(-3.4, FF_Y + 1.85, -5.34);
  group.add(cinemaArt);

  addRoundedBox(group, 3.4, 0.42, 0.95, -3.4, FF_Y + 0.24, -3.3, mats.beigeFabric, 0.09, { collide: true });
  addRoundedBox(group, 3.4, 0.48, 0.25, -3.4, FF_Y + 0.65, -2.92, mats.beigeFabric, 0.08);
  addRoundedBox(group, 3.4, 0.52, 0.95, -3.4, FF_Y + 0.34, -1.7, mats.beigeFabric, 0.09, { collide: true });
  addRoundedBox(group, 3.4, 0.48, 0.25, -3.4, FF_Y + 0.75, -1.32, mats.beigeFabric, 0.08);

  // ========================
  // BEDROOM 3 (BALCONY SUITE: X: -6.2..-0.6, Z: -0.2..+4.0)
  // ========================
  addTrayCeiling(group, { x: -3.4, z: 1.9, y: FF_Y + H, w: 4.8, d: 3.6 });
  addPointLight(group, -3.4, FF_Y + H - 0.55, 1.9, 0xffcb8c, 1.8, 8.5);
  addBedFeatureWall(group, { x: -3.8, baseY: FF_Y, z: -0.06, rotY: 0, w: 3.6, h: 3.3 });
  addBed(group, { x: -3.8, baseY: FF_Y, z: 1.05, rotY: 0, throwMat: mats.oliveFabric });
  addRoundedBox(group, 1.35, 0.06, 0.58, -1.4, FF_Y + 0.76, 0.3, mats.woodDoor, 0.015);
  addTvWall(group, { x: -0.75, baseY: FF_Y, z: 2.3, rotY: -Math.PI / 2, width: 2.1 });

  // ========================
  // OPEN FIREPIT TERRACE (X: 2.3..6.2, Z: -6.2..-1.4)
  // ========================
  addBox(group, 3.9, 1.05, 0.18, 4.25, FF_Y + 0.52, -6.1, mats.exteriorWall, { collide: true });
  addBox(group, 0.18, 1.05, 4.8, 6.12, FF_Y + 0.52, -3.8, mats.exteriorWall, { collide: true });
  const pergY = FF_Y + 3.0;
  addBox(group, 0.12, 3.0, 0.12, 2.6, FF_Y + 1.5, -2.0, mats.blackMetal);
  addBox(group, 0.12, 3.0, 0.12, 5.8, FF_Y + 1.5, -2.0, mats.blackMetal);
  for (let i = 0; i < 10; i++) {
    addBox(group, 3.4, 0.08, 0.1, 4.2, pergY, -5.6 + i * 0.36, mats.darkWood);
  }
  addPointLight(group, 4.2, pergY - 0.3, -3.8, 0xffbe7b, 1.6, 8.5);
  addRoundedBox(group, 2.6, 0.36, 0.85, 4.25, FF_Y + 0.2, -5.2, mats.creamFabric, 0.08, { collide: true });
  addRoundedBox(group, 0.85, 0.36, 1.8, 5.15, FF_Y + 0.2, -4.1, mats.creamFabric, 0.08, { collide: true });
  addRoundedBox(group, 0.85, 0.36, 1.8, 3.35, FF_Y + 0.2, -4.1, mats.creamFabric, 0.08, { collide: true });
  addBox(group, 2.5, 0.025, 0.03, 4.25, FF_Y + 0.04, -4.75, mats.ledWarm, { castShadow: false });
  addRoundedBox(group, 0.95, 0.34, 0.95, 4.25, FF_Y + 0.17, -4.0, mats.darkWood, 0.03);
  addBox(group, 0.42, 0.06, 0.42, 4.25, FF_Y + 0.36, -4.0, mats.ledBright, { castShadow: false });

  // ========================
  // CURVED FRONT BALCONY / SIT-OUT (X: -6.0..2.85, Z: 4.0..6.0)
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
