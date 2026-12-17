import * as THREE from 'three';
import { createDarkMaterials } from '../materials.js';
import { GF_Y, FF_Y, FLOOR_HEIGHT, ROOF_Y, SLAB_THICKNESS, PLOT, CAMERA_PRESETS, detectRoom } from '../house/layout.js';

export const model2DarkVilla = {
  id: 'model-2',
  code: 'Model 2',
  name: 'Obsidian Dark Luxury Villa',
  category: 'duplex',
  floorsLabel: 'G + 1 (2 Floors)',
  plotSize: '6.0 Cents (46\' × 56.8\')',
  builtUp: '4.5 Cents (~1,960 sq.ft)',
  bedsBaths: '3 BHK · Dark Marble & Walnut',
  tagline: 'Signature obsidian-charcoal luxury villa with Nero Marquina black marble, walnut louvers, glowing fascia LEDs, and matte-black spa tub.',
  highlights: [
    'Obsidian charcoal stucco, volcanic stone & walnut louver facade',
    '360° glowing amber LED fascia outlines & illuminated step decks',
    'Black-marble living, matte-black kitchen & indoor stair tree garden',
    'Master attached bath with matte-black oval tub + pergola sky terrace'
  ],
  hasFirstFloor: true,
  createMaterials: createDarkMaterials,
  presets: CAMERA_PRESETS,
  detectRoom,
  getSurfaceHeight(x, z, curFeetY, stairRamps) {
    for (const ramp of stairRamps) {
      if (x >= ramp.minX && x <= ramp.maxX && z >= ramp.minZ && z <= ramp.maxZ) {
        const t = Math.max(0, Math.min(1, (z - ramp.zStart) / (ramp.zEnd - ramp.zStart)));
        return ramp.yStart + (ramp.yEnd - ramp.yStart) * t;
      }
    }
    const inStairHole = x >= -0.2 && x <= 1.45 && z >= -4.4 && z <= -1.3;
    const onFF =
      ((x >= -6.0 && x <= 6.0 && z >= -5.2 && z <= 2.8) ||
        (x >= -6.0 && x <= 6.0 && z >= 2.8 && z <= 5.2)) &&
      !inStairHole;

    if (curFeetY >= FF_Y - 0.9 && onFF) return FF_Y;
    if (x >= -6.0 && x <= 6.0 && z >= -6.8 && z <= 3.8) return GF_Y;
    if (x >= -0.2 && x <= 3.0 && z >= 3.8 && z <= 5.45) return 0.14;
    return -0.02;
  },
  build(ctx, { exteriorGroup, groundFloorGroup, firstFloorGroup, roofGroup }) {
    buildDarkExterior(ctx, { exteriorGroup, roofGroup });
    buildDarkGroundFloor(ctx, groundFloorGroup);
    buildDarkFirstFloor(ctx, firstFloorGroup);
  }
};

function buildDarkExterior(ctx, { exteriorGroup, roofGroup }) {
  const { mats, addBox, addRoundedBox, addGate, addPlant, addPointLight } = ctx;

  // Lawn & Asphalt Road
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(52, 52), mats.grass);
  ground.rotation.x = -Math.PI / 2;
  ground.position.y = -0.05;
  ground.receiveShadow = true;
  exteriorGroup.add(ground);

  addBox(exteriorGroup, 24, 0.06, 4.6, 0, -0.06, 11.75, mats.asphalt, { castShadow: false });
  addBox(exteriorGroup, 24, 0.1, 0.45, 0, -0.02, 9.28, mats.terraceTile, { castShadow: false });

  // Dark slate driveway & front courtyard
  addBox(exteriorGroup, 5.4, 0.06, 5.4, -3.2, -0.02, 6.35, mats.drivewayPaver);
  addBox(exteriorGroup, 9.2, 0.06, 3.2, 1.4, -0.02, 7.3, mats.drivewayPaver);

  // Illuminated 3-Step Front Entrance Landing
  addRoundedBox(exteriorGroup, 3.2, 0.18, 1.65, 1.4, 0.07, 4.62, mats.terraceTile, 0.02);
  addRoundedBox(exteriorGroup, 3.2, 0.1, 0.48, 1.4, 0.03, 5.6, mats.terraceTile, 0.015);
  addBox(exteriorGroup, 3.15, 0.025, 0.03, 1.4, 0.14, 5.44, mats.ledWarm, { castShadow: false });
  addBox(exteriorGroup, 3.15, 0.025, 0.03, 1.4, 0.06, 5.83, mats.ledWarm, { castShadow: false });

  // Illuminated 4-Step Wide Rear Patio Deck (matches Back Elevation!)
  addRoundedBox(exteriorGroup, 9.6, 0.16, 1.75, 1.2, 0.06, -7.65, mats.terraceTile, 0.02);
  addBox(exteriorGroup, 9.5, 0.022, 0.03, 1.2, 0.13, -8.52, mats.ledWarm, { castShadow: false });
  addBox(exteriorGroup, 9.5, 0.022, 0.03, 1.2, 0.05, -8.78, mats.ledWarm, { castShadow: false });

  // Carport Left Wall, Corner Stone Pier & Dark Soffit
  addBox(exteriorGroup, 0.3, FF_Y, 3.8, -6.0, FF_Y / 2, 5.65, mats.exteriorWall, { collide: true });
  addBox(exteriorGroup, 0.48, FF_Y, 0.48, -0.45, FF_Y / 2, 7.3, mats.stoneCladding, { collide: true });
  addBox(exteriorGroup, 5.9, 0.28, 3.9, -3.2, FF_Y - 0.14, 5.65, mats.exteriorWall);
  // Carport glowing LED outline & spotlights
  addBox(exteriorGroup, 5.85, 0.028, 0.03, -3.2, FF_Y - 0.27, 7.58, mats.ledWarm, { castShadow: false });
  addPointLight(exteriorGroup, -3.2, FF_Y - 0.55, 5.65, 0xffca88, 1.5, 8.5);

  // Sleek Dark SUV inside Carport
  buildDarkSUV(exteriorGroup, -3.25, 0.02, 5.65);

  // Signature Dark Volcanic Stone Towers (Front-Left beside Carport, Front-Right, Back-Left)
  addBox(exteriorGroup, 1.25, ROOF_Y + 0.35, 1.2, -3.65, (ROOF_Y + 0.35) / 2, 3.45, mats.stoneCladding);
  addBox(exteriorGroup, 1.35, ROOF_Y + 0.35, 1.25, 5.42, (ROOF_Y + 0.35) / 2, 3.45, mats.stoneCladding);
  addBox(exteriorGroup, 1.35, ROOF_Y + 0.2, 1.2, -5.42, (ROOF_Y + 0.2) / 2, -6.35, mats.stoneCladding);

  // Front-Right Low Illuminated Planter Bed
  addBox(exteriorGroup, 4.3, 0.38, 1.1, 3.95, 0.19, 4.55, mats.exteriorWall, { collide: true });
  addBox(exteriorGroup, 4.25, 0.022, 0.03, 3.95, 0.05, 5.1, mats.ledWarm, { castShadow: false });
  [2.5, 3.4, 4.3, 5.2].forEach((px) => addPlant(exteriorGroup, px, 0.38, 4.55, 0.85, mats.taupeCabinet));

  // Upper Front Left & Right Walnut Louver Accent Screens (matches Front Elevation!)
  addBox(exteriorGroup, 2.25, 2.75, 0.12, -4.85, FF_Y + 1.5, 4.95, mats.woodSlat);
  addBox(exteriorGroup, 1.85, 2.75, 0.12, 4.95, FF_Y + 1.5, 4.95, mats.woodSlat);

  // Right Elevation Projected Cantilever Window Box (X=+6.2, Z=-1.5)
  addBox(exteriorGroup, 0.55, 2.3, 2.6, 6.22, FF_Y + 1.5, -1.2, mats.exteriorWall);
  addBox(exteriorGroup, 0.45, 2.1, 0.9, 6.26, FF_Y + 1.5, -2.0, mats.woodSlat);
  addBox(exteriorGroup, 0.52, 0.025, 2.58, 6.22, FF_Y + 0.35, -1.2, mats.ledWarm, { castShadow: false });

  // Continuous Glowing LED Fascia Line wrapping First-Floor Slab Perimeter!
  addBox(exteriorGroup, 12.1, 0.028, 0.03, 0, FF_Y - 0.12, 5.22, mats.ledWarm, { castShadow: false });
  addBox(exteriorGroup, 0.03, 0.028, 10.6, -6.05, FF_Y - 0.12, -1.5, mats.ledWarm, { castShadow: false });
  addBox(exteriorGroup, 0.03, 0.028, 10.6, 6.05, FF_Y - 0.12, -1.5, mats.ledWarm, { castShadow: false });

  // Architectural Up/Down Wall Sconces
  [
    [0.35, 2.3, 3.92], [2.45, 2.3, 3.92], [5.42, 2.3, 4.1],
    [6.1, 2.2, -3.5], [6.1, 2.2, 1.2], [-6.1, 2.2, -3.5], [-6.1, 2.2, 1.2]
  ].forEach(([sx, sy, sz]) => {
    addRoundedBox(exteriorGroup, 0.1, 0.24, 0.1, sx, sy, sz, mats.blackMetal, 0.015);
    addBox(exteriorGroup, 0.08, 0.04, 0.08, sx, sy + 0.13, sz, mats.ledWarm, { castShadow: false });
    addBox(exteriorGroup, 0.08, 0.04, 0.08, sx, sy - 0.13, sz, mats.ledWarm, { castShadow: false });
  });

  // 6.0-Cent Dark Compound Wall & Interactive Gates
  const wallH = 1.65;
  const wallLenZ = PLOT.maxZ - PLOT.minZ;
  const midZ = (PLOT.maxZ + PLOT.minZ) / 2;
  addBox(exteriorGroup, 0.22, wallH, wallLenZ, PLOT.minX, wallH / 2, midZ, mats.exteriorWall, { collide: true });
  addBox(exteriorGroup, 0.22, wallH, wallLenZ, PLOT.maxX, wallH / 2, midZ, mats.exteriorWall, { collide: true });
  addBox(exteriorGroup, PLOT.maxX - PLOT.minX, wallH, 0.22, 0, wallH / 2, PLOT.minZ, mats.exteriorWall, { collide: true });

  addBox(exteriorGroup, 1.45, wallH, 0.22, -6.48, wallH / 2, PLOT.maxZ, mats.exteriorWall, { collide: true });
  addBox(exteriorGroup, 1.4, wallH, 0.22, -0.1, wallH / 2, PLOT.maxZ, mats.exteriorWall, { collide: true });
  addBox(exteriorGroup, 4.95, wallH, 0.22, 4.72, wallH / 2, PLOT.maxZ, mats.exteriorWall, { collide: true });

  [[-5.65, PLOT.maxZ], [-0.9, PLOT.maxZ], [0.6, PLOT.maxZ], [2.2, PLOT.maxZ]].forEach(([px, pz]) => {
    addBox(exteriorGroup, 0.44, wallH + 0.35, 0.44, px, (wallH + 0.35) / 2, pz, mats.stoneCladding, { collide: true });
    addBox(exteriorGroup, 0.26, 0.12, 0.26, px, wallH + 0.45, pz, mats.ledWarm, { castShadow: false });
  });

  addGate(exteriorGroup, { id: 'm2d_drive_gate', label: 'Main Driveway Gate', x: -3.28, z: PLOT.maxZ, width: 4.35, height: 1.65, type: 'sliding' });
  addGate(exteriorGroup, { id: 'm2d_ped_gate', label: 'Front Pedestrian Gate', x: 1.4, z: PLOT.maxZ, width: 1.25, height: 1.65, type: 'hinged' });

  // Landscaping Palms & Shrubs
  [[-6.6, 8.1], [6.5, 8.1], [6.6, 1.5], [-6.6, -7.8], [6.5, -7.8]].forEach(([px, pz]) => {
    addPlant(exteriorGroup, px, 0, pz, 1.45, mats.stoneCladding);
  });

  // Dramatic Cantilevered Dark Roof + Glowing Perimeter LED + Walnut Soffit
  addBox(roofGroup, 12.4, 0.28, 8.4, 0, ROOF_Y + 0.14, -1.1, mats.exteriorWall);
  addBox(roofGroup, 12.2, 0.24, 2.7, 0, ROOF_Y + 0.12, 4.1, mats.exteriorWall);
  addBox(roofGroup, 11.6, 0.04, 2.3, 0, ROOF_Y - 0.02, 4.1, mats.woodSlat, { castShadow: false });
  addBox(roofGroup, 12.1, 0.03, 0.03, 0, ROOF_Y - 0.02, 5.44, mats.ledWarm, { castShadow: false });
  addBox(roofGroup, 12.2, 0.22, 1.9, 0, FF_Y - 0.11, -5.9, mats.exteriorWall);
  addPointLight(roofGroup, -2.0, ROOF_Y - 0.45, 4.1, 0xffca88, 1.3, 8.5);
  addPointLight(roofGroup, 2.2, ROOF_Y - 0.45, 4.1, 0xffca88, 1.3, 8.5);

  function buildDarkSUV(parent, x, y, z) {
    const car = new THREE.Group();
    car.position.set(x, y, z);
    parent.add(car);
    addRoundedBox(car, 1.9, 0.56, 4.3, 0, 0.52, 0, mats.carPaint, 0.14);
    addRoundedBox(car, 1.62, 0.5, 2.25, 0, 1.04, -0.22, mats.smokedGlass, 0.12);
    addBox(car, 1.65, 0.05, 0.04, 0, 0.72, 2.15, mats.headlight, { castShadow: false });
    const tireGeo = new THREE.CylinderGeometry(0.36, 0.36, 0.25, 22);
    [[-0.92, 0.36, 1.35], [0.92, 0.36, 1.35], [-0.92, 0.36, -1.35], [0.92, 0.36, -1.35]].forEach(([wx, wy, wz]) => {
      const t = new THREE.Mesh(tireGeo, mats.blackMetal);
      t.rotation.z = Math.PI / 2;
      t.position.set(wx, wy, wz);
      car.add(t);
    });
  }
}

function buildDarkGroundFloor(ctx, group) {
  const {
    mats, addBox, addRoundedBox, addWall, addHingedDoor, addSlidingDoor,
    addWindow, addTrayCeiling, addPointLight, addPlant, addFramedArt,
    addBed, addBedFeatureWall, addTvWall, addVanity, addCeilingFan, addStaircase
  } = ctx;

  // Dark Marble Floor Slab
  addBox(group, 12.2, 0.2, 10.8, 0, -0.1, -1.5, mats.marbleFloor, { castShadow: false });
  ctx.addCollider(-6.2, 6.2, -0.5, 0.0, -7.0, 3.9, true);

  // Front Wall (Z=+3.8) — wide corner window into Living Hall + Walnut Main Door with LED frame!
  addWall(group, -6.0, 3.8, 6.0, 3.8, GF_Y, FLOOR_HEIGHT, mats.exteriorWall, [
    { offset: 2.1, width: 1.7, bottom: 0.75, top: 2.7 },
    { offset: 7.4, width: 1.75, bottom: 0, top: 2.65 },
    { offset: 10.1, width: 2.4, bottom: 0.2, top: 2.85 } // Large Living Hall showcase window!
  ]);
  addWindow(group, { x: -3.9, z: 3.8, baseY: GF_Y + 0.75, width: 1.7, height: 1.95, axis: 'x', curtains: true });
  addWindow(group, { x: 4.1, z: 3.8, baseY: GF_Y + 0.2, width: 2.4, height: 2.65, axis: 'x', curtains: true });
  // Glowing LED frame around front entrance door
  addBox(group, 1.85, 0.03, 0.03, 1.4, 2.72, 3.92, mats.ledWarm, { castShadow: false });
  addHingedDoor(group, { id: 'm2d_main_door', label: 'Main Walnut Pivot Door', x: 1.4, z: 3.8, baseY: GF_Y, width: 1.75, height: 2.65, axis: 'x', swingDir: -1, isDouble: true });

  // Rear Wall (Z=-6.8) — TWO huge sliding glass patio doors (Back Elevation!)
  addWall(group, -6.0, -6.8, 6.0, -6.8, GF_Y, FLOOR_HEIGHT, mats.exteriorWall, [
    { offset: 2.1, width: 1.9, bottom: 0.75, top: 2.7 },
    { offset: 6.2, width: 2.7, bottom: 0, top: 2.7 },
    { offset: 9.8, width: 2.8, bottom: 0, top: 2.7 }
  ]);
  addWindow(group, { x: -3.9, z: -6.8, baseY: GF_Y + 0.75, width: 1.9, height: 1.95, axis: 'x', curtains: true });
  addSlidingDoor(group, { id: 'm2d_rear_dining_door', label: 'Rear Dining Patio Door', x: 0.2, z: -6.8, baseY: GF_Y, width: 2.7, height: 2.7, axis: 'x', slideDir: 1 });
  addSlidingDoor(group, { id: 'm2d_rear_kitchen_door', label: 'Rear Living Patio Door', x: 3.8, z: -6.8, baseY: GF_Y, width: 2.8, height: 2.7, axis: 'x', slideDir: -1 });

  // East & West Walls
  addWall(group, 6.0, -6.8, 6.0, 3.8, GF_Y, FLOOR_HEIGHT, mats.exteriorWall, [
    { offset: 2.3, width: 1.8, bottom: 1.1, top: 2.6 },
    { offset: 8.0, width: 3.0, bottom: 0.15, top: 2.75 }
  ]);
  addWindow(group, { x: 6.0, z: -4.5, baseY: GF_Y + 1.1, width: 1.8, height: 1.5, axis: 'z' });
  addWindow(group, { x: 6.0, z: 1.2, baseY: GF_Y + 0.15, width: 3.0, height: 2.6, axis: 'z', curtains: true });

  addWall(group, -6.0, -6.8, -6.0, 3.8, GF_Y, FLOOR_HEIGHT, mats.exteriorWall, [
    { offset: 1.8, width: 1.8, bottom: 0.45, top: 2.6 },
    { offset: 4.9, width: 1.4, bottom: 1.65, top: 2.6 },
    { offset: 8.4, width: 2.2, bottom: 0.35, top: 2.65 }
  ]);
  addWindow(group, { x: -6.0, z: -5.0, baseY: GF_Y + 0.45, width: 1.8, height: 2.15, axis: 'z', curtains: true });
  addWindow(group, { x: -6.0, z: -1.9, baseY: GF_Y + 1.65, width: 1.4, height: 0.95, axis: 'z' });
  addWindow(group, { x: -6.0, z: 1.6, baseY: GF_Y + 0.35, width: 2.2, height: 2.3, axis: 'z', curtains: true });

  // Interior Partitions + Interactive Doors
  addWall(group, -1.7, -6.8, -1.7, 3.8, GF_Y, FLOOR_HEIGHT, mats.interiorWall, [
    { offset: 2.6, width: 1.0, bottom: 0, top: 2.35 },
    { offset: 4.7, width: 0.92, bottom: 0, top: 2.35 },
    { offset: 9.2, width: 1.0, bottom: 0, top: 2.35 }
  ]);
  addHingedDoor(group, { id: 'm2d_bed2_door', label: 'Second Bedroom Door', x: -1.7, z: -4.2, baseY: GF_Y, width: 1.0, axis: 'z', swingDir: 1 });
  addHingedDoor(group, { id: 'm2d_bath_hall_door', label: 'Bathroom Hallway Door', x: -1.7, z: -2.1, baseY: GF_Y, width: 0.92, axis: 'z', swingDir: -1 });
  addHingedDoor(group, { id: 'm2d_master_door', label: 'Master Bedroom Door', x: -1.7, z: 2.4, baseY: GF_Y, width: 1.0, axis: 'z', swingDir: 1 });

  addWall(group, -6.0, -3.2, -1.7, -3.2, GF_Y, FLOOR_HEIGHT, mats.interiorWall);
  addWall(group, -6.0, -0.6, -1.7, -0.6, GF_Y, FLOOR_HEIGHT, mats.interiorWall, [
    { offset: 3.55, width: 0.95, bottom: 0, top: 2.35 }
  ]);
  addHingedDoor(group, { id: 'm2d_master_bath_door', label: 'Master Attached Bath Door', x: -2.45, z: -0.6, baseY: GF_Y, width: 0.95, axis: 'x', swingDir: -1 });

  addWall(group, -0.2, 0.2, -0.2, 3.8, GF_Y, FLOOR_HEIGHT, mats.interiorWall);
  addWall(group, -0.2, -5.2, -0.2, -1.5, GF_Y, FLOOR_HEIGHT, mats.interiorWall);
  // Hall-to-Dining/Kitchen separation wall with walk-through portal & dining viewing cutout
  ctx.addHallDiningDivider(group, { z: -1.6, xStart: 1.35, xEnd: 6.0, baseY: GF_Y, height: FLOOR_HEIGHT });

  // LIVING HALL (Dark Nero Marquina Marble + Charcoal Sofa + 3-Ring Chandelier!)
  addTrayCeiling(group, { x: 2.9, z: 1.1, y: FLOOR_HEIGHT, w: 5.7, d: 4.9 });
  addPointLight(group, 2.9, FLOOR_HEIGHT - 0.6, 1.1, 0xffcb8c, 2.4, 12.0);
  const chGroup = new THREE.Group();
  chGroup.position.set(2.9, FLOOR_HEIGHT - 0.55, 1.1);
  group.add(chGroup);
  chGroup.add(new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, 0.55, 10), mats.blackMetal).translateY(0.27));
  [0.65, 0.48, 0.32].forEach((r, idx) => {
    const ring = new THREE.Mesh(new THREE.TorusGeometry(r, 0.022, 12, 42), mats.ledBright);
    ring.rotation.x = Math.PI / 2 + (idx - 1) * 0.16;
    ring.position.y = -idx * 0.08;
    chGroup.add(ring);
  });

  addRoundedBox(group, 3.8, 0.018, 2.9, 3.2, 0.009, 1.0, mats.rug, 0.008, { castShadow: false });
  addRoundedBox(group, 1.0, 0.36, 3.3, 5.15, 0.22, 0.95, mats.creamFabric, 0.08, { collide: true });
  addRoundedBox(group, 0.24, 0.72, 3.3, 5.56, 0.42, 0.95, mats.creamFabric, 0.07);
  addRoundedBox(group, 2.4, 0.36, 1.0, 3.55, 0.22, 2.15, mats.creamFabric, 0.08, { collide: true });
  addRoundedBox(group, 2.4, 0.72, 0.24, 3.55, 0.42, 2.56, mats.creamFabric, 0.07);
  addRoundedBox(group, 1.05, 0.07, 1.35, 3.25, 0.38, 0.8, mats.marbleFeature, 0.02);
  addTvWall(group, { x: -0.08, baseY: GF_Y, z: 2.0, rotY: Math.PI / 2, width: 3.3 });

  // STAIRCASE & SCULPTED INDOOR TREE GARDEN (matches center of interior collage!)
  addStaircase(group, { x: 0.62, baseY: GF_Y, zStart: -1.4, zEnd: -5.0, width: 1.45, targetHeight: FF_Y });
  addBox(group, 0.04, 3.45, 3.6, -0.08, 1.72, -3.2, mats.woodSlat);
  addRoundedBox(group, 1.35, 0.24, 2.1, 0.62, 0.12, -3.9, mats.stoneCladding, 0.02);
  addBox(group, 1.32, 0.02, 2.05, 0.62, 0.03, -3.9, mats.ledWarm, { castShadow: false });
  addPlant(group, 0.62, 0.24, -3.9, 1.45, mats.taupeCabinet);
  addPointLight(group, 0.62, 2.5, -3.1, 0xffcb8c, 1.6, 8.0);

  // DINING & MATTE-BLACK KITCHEN (with glowing LED toe-kick!)
  addTrayCeiling(group, { x: 3.8, z: -4.2, y: FLOOR_HEIGHT, w: 4.1, d: 4.7 });
  addPointLight(group, 3.8, FLOOR_HEIGHT - 0.6, -4.2, 0xffcf92, 2.1, 10.0);
  addRoundedBox(group, 2.0, 0.06, 1.08, 3.7, 0.76, -2.65, mats.marbleFeature, 0.015, { collide: true });
  [[2.92, -3.03], [4.48, -3.03], [2.92, -2.27], [4.48, -2.27]].forEach(([lx, lz]) => addBox(group, 0.07, 0.74, 0.07, lx, 0.37, lz, mats.blackMetal));
  addRoundedBox(group, 1.65, 0.045, 0.07, 3.7, 2.4, -2.65, mats.blackMetal, 0.01);
  addBox(group, 1.58, 0.02, 0.05, 3.7, 2.37, -2.65, mats.ledBright, { castShadow: false });

  addBox(group, 0.7, 0.88, 2.8, 5.55, 0.44, -5.1, mats.taupeCabinet, { collide: true });
  addBox(group, 0.74, 0.05, 2.85, 5.54, 0.9, -5.1, mats.quartzCounter);
  addBox(group, 0.03, 0.025, 2.7, 5.18, 0.06, -5.1, mats.ledWarm, { castShadow: false }); // Glowing toe-kick LED!
  addBox(group, 0.03, 0.025, 2.6, 5.54, 2.1, -5.0, mats.ledWarm, { castShadow: false });
  addBox(group, 0.44, 0.95, 2.7, 5.66, 2.6, -5.0, mats.taupeCabinet);
  addRoundedBox(group, 0.78, 2.25, 0.98, 5.48, 1.12, -6.22, mats.blackMetal, 0.02, { collide: true });

  // MASTER BEDROOM (Dark Marble Headboard + Charcoal Bed)
  addTrayCeiling(group, { x: -3.85, z: 1.6, y: FLOOR_HEIGHT, w: 3.9, d: 4.0 });
  addCeilingFan(group, -3.85, FLOOR_HEIGHT - 0.05, 1.6);
  addPointLight(group, -3.85, FLOOR_HEIGHT - 0.6, 1.6, 0xffcb8c, 1.8, 8.5);
  addBedFeatureWall(group, { x: -4.1, baseY: GF_Y, z: -0.48, rotY: 0, w: 3.4, h: 3.3 });
  addBed(group, { x: -4.1, baseY: GF_Y, z: 0.62, rotY: 0, throwMat: mats.brownThrow });
  addVanity(group, { x: -4.85, baseY: GF_Y, z: 3.68, rotY: Math.PI });

  // MASTER ATTACHED BATHROOM WITH MATTE-BLACK BATHTUB!
  addBox(group, 4.1, 3.35, 0.03, -3.85, 1.68, -3.08, mats.bathMarble);
  addBox(group, 4.1, 3.35, 0.03, -3.85, 1.68, -0.72, mats.bathMarble);
  addPointLight(group, -3.85, 3.1, -1.9, 0xffcc88, 1.9, 7.5);
  const tubPts = [
    new THREE.Vector2(0, 0.04), new THREE.Vector2(0.38, 0.04),
    new THREE.Vector2(0.46, 0.24), new THREE.Vector2(0.48, 0.56),
    new THREE.Vector2(0.43, 0.58), new THREE.Vector2(0.4, 0.14), new THREE.Vector2(0, 0.14)
  ];
  const tubG = new THREE.Group();
  tubG.position.set(-3.75, 0, -2.42);
  tubG.scale.set(1.75, 1, 0.95);
  group.add(tubG);
  tubG.add(new THREE.Mesh(new THREE.LatheGeometry(tubPts, 36), mats.ceramicWhite)); // Matte black in DarkMaterials!
  tubG.add(new THREE.Mesh(new THREE.CylinderGeometry(0.4, 0.36, 0.02, 32), mats.bathWater).translateY(0.42));
  tubG.add(new THREE.Mesh(new THREE.TorusGeometry(0.42, 0.018, 10, 36), mats.ledWarm).rotateX(Math.PI / 2).translateY(0.02));
  // Glass rain shower
  addBox(group, 0.03, 2.5, 2.4, -4.65, 1.25, -1.9, mats.glass, { castShadow: false });
  addBox(group, 0.05, 2.5, 0.05, -4.65, 1.25, -0.75, mats.blackMetal);
  // White quartz counter + matte-black vessel sink!
  addRoundedBox(group, 1.45, 0.36, 0.48, -3.65, 0.68, -0.98, mats.taupeCabinet, 0.015);
  addRoundedBox(group, 1.48, 0.06, 0.5, -3.65, 0.88, -0.98, mats.whiteQuartz, 0.015);
  addRoundedBox(group, 0.56, 0.14, 0.38, -3.65, 0.98, -0.98, mats.ceramicWhite, 0.04);
  addRoundedBox(group, 1.1, 0.75, 0.03, -3.65, 1.62, -0.76, mats.mirror, 0.05);
  addRoundedBox(group, 1.16, 0.81, 0.02, -3.65, 1.62, -0.77, mats.ledWarm, 0.05, { castShadow: false });

  // SECOND BEDROOM
  addTrayCeiling(group, { x: -3.85, z: -5.0, y: FLOOR_HEIGHT, w: 3.9, d: 3.3 });
  addCeilingFan(group, -3.85, FLOOR_HEIGHT - 0.05, -5.0);
  addPointLight(group, -3.85, FLOOR_HEIGHT - 0.6, -5.0, 0xffcb8c, 1.7, 8.0);
  addBedFeatureWall(group, { x: -3.85, baseY: GF_Y, z: -3.32, rotY: Math.PI, w: 3.9, h: 3.3 });
  addBed(group, { x: -3.85, baseY: GF_Y, z: -4.4, rotY: Math.PI, throwMat: mats.brownThrow });
  addVanity(group, { x: -4.95, baseY: GF_Y, z: -6.68, rotY: 0 });
  addFramedArt(group, { x: -1.82, y: 1.85, z: -5.4, w: 1.15, h: 0.88, rotY: -Math.PI / 2, style: 'mountains' });
}

function buildDarkFirstFloor(ctx, group) {
  const {
    mats, addBox, addRoundedBox, addWall, addHingedDoor, addSlidingDoor,
    addWindow, addTrayCeiling, addPointLight, addPlant, addBed, addBedFeatureWall, addTvWall, addCeilingFan
  } = ctx;

  const slabY = FF_Y - SLAB_THICKNESS / 2;
  addBox(group, 5.8, SLAB_THICKNESS, 8.0, -3.1, slabY, -1.2, mats.marbleFloor, { collide: true, castShadow: false });
  addBox(group, 2.5, SLAB_THICKNESS, 0.85, 1.05, slabY, -4.8, mats.marbleFloor, { collide: true, castShadow: false });
  addBox(group, 0.85, SLAB_THICKNESS, 3.1, 1.88, slabY, -2.85, mats.marbleFloor, { collide: true, castShadow: false });
  addBox(group, 2.5, SLAB_THICKNESS, 4.1, 1.05, slabY, 0.75, mats.marbleFloor, { collide: true, castShadow: false });
  addBox(group, 3.7, SLAB_THICKNESS, 8.0, 4.15, slabY, -1.2, mats.terraceTile, { collide: true, castShadow: false });
  addBox(group, 12.0, SLAB_THICKNESS, 2.4, 0, slabY, 4.0, mats.terraceTile, { collide: true, castShadow: false });

  addBox(group, 0.03, 0.98, 3.1, 1.44, FF_Y + 0.49, -2.85, mats.glass, { castShadow: false });
  addRoundedBox(group, 0.05, 0.05, 3.15, 1.44, FF_Y + 0.99, -2.85, mats.blackMetal, 0.01, { collide: true });

  addWall(group, -6.0, 2.8, 2.3, 2.8, FF_Y, FLOOR_HEIGHT, mats.exteriorWall, [
    { offset: 3.0, width: 2.5, bottom: 0, top: 2.6 },
    { offset: 7.05, width: 2.1, bottom: 0, top: 2.6 }
  ]);
  addSlidingDoor(group, { id: 'm2d_ff_bed_balcony', label: '1F Bedroom Balcony Door', x: -3.0, z: 2.8, baseY: FF_Y, width: 2.5, height: 2.6, axis: 'x', slideDir: 1 });
  addSlidingDoor(group, { id: 'm2d_ff_lobby_balcony', label: '1F Lobby Balcony Door', x: 1.05, z: 2.8, baseY: FF_Y, width: 2.1, height: 2.6, axis: 'x', slideDir: -1 });

  addWall(group, -6.0, -5.2, 2.3, -5.2, FF_Y, FLOOR_HEIGHT, mats.exteriorWall, [
    { offset: 1.8, width: 1.6, bottom: 1.2, top: 2.5 },
    { offset: 7.0, width: 1.3, bottom: 0.45, top: 2.55 }
  ]);
  addWindow(group, { x: -4.2, z: -5.2, baseY: FF_Y + 1.2, width: 1.6, height: 1.3, axis: 'x' });
  addWindow(group, { x: 1.0, z: -5.2, baseY: FF_Y + 0.45, width: 1.3, height: 2.1, axis: 'x' });

  addWall(group, -6.0, -5.2, -6.0, 2.8, FF_Y, FLOOR_HEIGHT, mats.exteriorWall, [
    { offset: 5.6, width: 2.5, bottom: 0.35, top: 2.6 }
  ]);
  addWindow(group, { x: -6.0, z: 0.4, baseY: FF_Y + 0.35, width: 2.5, height: 2.25, axis: 'z', curtains: true });

  addWall(group, 2.3, -5.2, 2.3, 2.8, FF_Y, FLOOR_HEIGHT, mats.exteriorWall, [
    { offset: 6.3, width: 2.4, bottom: 0, top: 2.6 }
  ]);
  addSlidingDoor(group, { id: 'm2d_ff_terrace_door', label: 'Open Terrace Sliding Door', x: 2.3, z: 1.1, baseY: FF_Y, width: 2.4, height: 2.6, axis: 'z', slideDir: 1 });

  addWall(group, -0.2, -5.2, -0.2, 2.8, FF_Y, FLOOR_HEIGHT, mats.interiorWall, [
    { offset: 6.8, width: 1.0, bottom: 0, top: 2.35 }
  ]);
  addHingedDoor(group, { id: 'm2d_ff_bed_door', label: '1F Bedroom Door', x: -0.2, z: 1.6, baseY: FF_Y, width: 1.0, axis: 'z', swingDir: 1 });
  addWall(group, -6.0, -2.4, -0.2, -2.4, FF_Y, FLOOR_HEIGHT, mats.interiorWall, [{ offset: 4.55, width: 1.1, bottom: 0, top: 2.35 }]);
  addWall(group, -2.5, -5.2, -2.5, -2.4, FF_Y, FLOOR_HEIGHT, mats.interiorWall, [{ offset: 1.35, width: 0.9, bottom: 0, top: 2.35 }]);
  addHingedDoor(group, { id: 'm2d_ff_bath_door', label: '1F Bathroom Door', x: -2.5, z: -3.85, baseY: FF_Y, width: 0.9, axis: 'z', swingDir: -1 });

  // 1F Bedroom (Only One Room)
  addTrayCeiling(group, { x: -3.1, z: 0.2, y: FF_Y + FLOOR_HEIGHT, w: 5.1, d: 4.6 });
  addCeilingFan(group, -3.1, FF_Y + FLOOR_HEIGHT - 0.05, 0.2);
  addPointLight(group, -3.1, FF_Y + FLOOR_HEIGHT - 0.6, 0.2, 0xffcb8c, 2.0, 9.5);
  addBedFeatureWall(group, { x: -3.85, baseY: FF_Y, z: -2.28, rotY: 0, w: 3.9, h: 3.3 });
  addBed(group, { x: -3.85, baseY: FF_Y, z: -1.15, rotY: 0, throwMat: mats.brownThrow });
  addTvWall(group, { x: -0.35, baseY: FF_Y, z: -0.45, rotY: -Math.PI / 2, width: 2.7 });

  // OPEN TERRACE (Dark Steel & LED Pergola + Square Chandelier + Illuminated Planter Edges!)
  addBox(group, 3.7, 1.05, 0.18, 4.15, FF_Y + 0.52, -5.1, mats.exteriorWall, { collide: true });
  addBox(group, 0.18, 1.05, 8.0, 5.92, FF_Y + 0.52, -1.2, mats.exteriorWall, { collide: true });
  addWall(group, 2.3, 2.8, 6.0, 2.8, FF_Y, FLOOR_HEIGHT, mats.exteriorWall, [{ offset: 1.85, width: 2.5, bottom: 0, top: 2.6 }]);
  addSlidingDoor(group, { id: 'm2d_terrace_balcony', label: 'Terrace Balcony Door', x: 4.15, z: 2.8, baseY: FF_Y, width: 2.5, height: 2.6, axis: 'x', slideDir: 1 });

  const pergY = FF_Y + 3.05;
  addBox(group, 0.12, 3.05, 0.12, 2.6, FF_Y + 1.52, -2.4, mats.blackMetal);
  addBox(group, 0.12, 3.05, 0.12, 5.7, FF_Y + 1.52, -2.4, mats.blackMetal);
  addBox(group, 3.3, 0.14, 0.12, 4.15, pergY, -2.4, mats.blackMetal);
  addBox(group, 3.3, 0.14, 0.12, 4.15, pergY, -4.9, mats.blackMetal);
  addBox(group, 3.1, 0.025, 0.03, 4.15, pergY - 0.08, -2.4, mats.ledWarm, { castShadow: false });
  addBox(group, 0.03, 0.025, 2.4, 2.65, pergY - 0.08, -3.65, mats.ledWarm, { castShadow: false });
  addBox(group, 0.03, 0.025, 2.4, 5.65, pergY - 0.08, -3.65, mats.ledWarm, { castShadow: false });
  addPointLight(group, 4.15, pergY - 0.3, -3.6, 0xffcb8c, 1.8, 9.0);

  // Outdoor L-sofa + Firepit Table + 6-Seat Dining
  addRoundedBox(group, 2.35, 0.36, 0.88, 4.4, FF_Y + 0.2, -4.4, mats.creamFabric, 0.08, { collide: true });
  addRoundedBox(group, 0.88, 0.36, 1.9, 5.15, FF_Y + 0.2, -3.55, mats.creamFabric, 0.08, { collide: true });
  addRoundedBox(group, 0.82, 0.35, 0.82, 3.9, FF_Y + 0.18, -3.3, mats.taupeCabinet, 0.03);
  addRoundedBox(group, 1.75, 0.06, 1.04, 4.15, FF_Y + 0.76, -0.5, mats.taupeCabinet, 0.02, { collide: true });

  // Illuminated Perimeter Planter Boxes on Open Terrace
  addBox(group, 0.46, 0.36, 6.2, 2.58, FF_Y + 0.18, -1.6, mats.taupeCabinet);
  addBox(group, 0.025, 0.025, 6.1, 2.82, FF_Y + 0.03, -1.6, mats.ledWarm, { castShadow: false });
  addBox(group, 0.46, 0.36, 6.2, 5.65, FF_Y + 0.18, -1.6, mats.taupeCabinet);
  addBox(group, 0.025, 0.025, 6.1, 5.4, FF_Y + 0.03, -1.6, mats.ledWarm, { castShadow: false });
  for (let pz = -4.2; pz <= 1.2; pz += 1.3) {
    addPlant(group, 2.58, FF_Y + 0.36, pz, 0.78);
    addPlant(group, 5.65, FF_Y + 0.36, pz, 0.78);
  }

  // FRONT BALCONY / SIT-OUT (Glass Railing + Warm Floor LED Strip + Lounge Chairs + Lantern)
  addBox(group, 11.9, 0.98, 0.03, 0, FF_Y + 0.51, 5.15, mats.glass, { castShadow: false });
  addRoundedBox(group, 12.0, 0.05, 0.06, 0, FF_Y + 1.01, 5.15, mats.blackMetal, 0.01, { collide: true });
  addBox(group, 11.8, 0.022, 0.03, 0, FF_Y + 0.03, 5.1, mats.ledWarm, { castShadow: false });
  [-0.2, 1.9].forEach((bx) => {
    const lc = new THREE.Mesh(new THREE.CylinderGeometry(0.4, 0.36, 0.44, 20), mats.creamFabric);
    lc.position.set(bx, FF_Y + 0.24, 4.05);
    group.add(lc);
  });
  const bTable = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.32, 0.42, 20), mats.taupeCabinet);
  bTable.position.set(0.85, FF_Y + 0.21, 4.05);
  group.add(bTable);
  const lantern = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.16, 12), mats.ledBright);
  lantern.position.set(0.85, FF_Y + 0.5, 4.05);
  group.add(lantern);
  addPointLight(group, 0.85, FF_Y + 0.8, 4.05, 0xffcb8c, 1.2, 5.5);
}
