import * as THREE from 'three';

const H = 3.45;
const SLAB = 0.25;
const FF_Y = H + SLAB; // 3.70m
const ROOF_Y = FF_Y + H; // 7.15m
const PLOT = { minX: -5.4, maxX: 5.4, minZ: -7.5, maxZ: 7.5 };

const ROOM_ZONES = [
  { name: 'Double-Height Living Hall', floor: 0, minX: -0.2, maxX: 4.4, minZ: -1.5, maxZ: 3.8 },
  { name: 'Kitchen & Dining Bar', floor: 0, minX: -0.2, maxX: 4.4, minZ: -5.4, maxZ: -1.5 },
  { name: 'Car Parking Bay', floor: 0, minX: -4.4, maxX: -0.2, minZ: 1.8, maxZ: 5.8 },
  { name: 'GF Guest Bedroom', floor: 0, minX: -4.4, maxX: -0.2, minZ: -3.2, maxZ: 1.8 },
  { name: 'GF Guest Bath', floor: 0, minX: -4.4, maxX: -0.2, minZ: -5.4, maxZ: -3.2 },
  { name: '1F Mezzanine Gallery', floor: 1, minX: -0.2, maxX: 2.2, minZ: -5.4, maxZ: 1.8 },
  { name: '1F Master Bedroom', floor: 1, minX: -4.4, maxX: -0.2, minZ: -2.2, maxZ: 3.8 },
  { name: '1F Master Bath & Tub', floor: 1, minX: -4.4, maxX: -0.2, minZ: -5.4, maxZ: -2.2 },
  { name: '1F Front Balcony', floor: 1, minX: -4.4, maxX: 4.4, minZ: 3.8, maxZ: 5.6 }
];

export const model3Duplex = {
  id: 'model-3',
  code: 'Model 3',
  name: 'Compact Urban Duplex Villa',
  category: 'duplex',
  floorsLabel: 'G + 1 (Double-Height)',
  plotSize: '3.8 Cents (35\' × 49\')',
  builtUp: '3.2 Cents (~1,420 sq.ft)',
  bedsBaths: '3 BHK · 3 Baths · Mezzanine',
  tagline: 'Vertical modern city duplex featuring a soaring double-height living void, glass mezzanine, and upstairs master tub suite.',
  highlights: [
    'Soaring 7.1m double-height living hall with cascading chandelier',
    'First-floor glass mezzanine gallery overlooking living area',
    'Upstairs Master Suite with attached oval bathing tub & balcony',
    'Compact gated 3.8-cent urban plot with covered carport'
  ],
  hasFirstFloor: true,
  presets: [
    { id: 'exterior', label: 'Exterior Front', orbitPos: [9.8, 6.2, 14.5], orbitTarget: [0, 2.5, 0], fpsPos: [1.5, 0, 9.6], fpsYaw: 0 },
    { id: 'living', label: 'Double Living', orbitPos: [3.6, 2.0, 2.8], orbitTarget: [1.8, 2.4, -0.5], fpsPos: [2.2, 0, 2.6], fpsYaw: 0.2 },
    { id: 'kitchen', label: 'Kitchen & Bar', orbitPos: [3.4, 2.0, -2.0], orbitTarget: [2.0, 1.2, -4.6], fpsPos: [2.4, 0, -2.2], fpsYaw: 0.1 },
    { id: 'guest', label: 'GF Guest Suite', orbitPos: [-1.1, 2.0, 1.1], orbitTarget: [-2.8, 1.0, -0.5], fpsPos: [-1.2, 0, 0.8], fpsYaw: Math.PI * 0.45 },
    { id: 'mezzanine', label: '1F Mezzanine', orbitPos: [1.4, FF_Y + 1.9, -1.5], orbitTarget: [2.4, 2.5, 1.6], fpsPos: [1.0, FF_Y, -0.6], fpsYaw: Math.PI },
    { id: 'ff_master', label: '1F Master Suite', orbitPos: [-1.2, FF_Y + 2.0, 2.8], orbitTarget: [-2.6, FF_Y + 1.0, 0.4], fpsPos: [-1.1, FF_Y, 2.4], fpsYaw: Math.PI * 0.4 },
    { id: 'ff_bath', label: '1F Bath & Tub', orbitPos: [-1.2, FF_Y + 1.9, -2.8], orbitTarget: [-3.0, FF_Y + 0.8, -3.8], fpsPos: [-1.2, FF_Y, -2.9], fpsYaw: Math.PI * 0.45 },
    { id: 'balcony', label: 'Front Balcony', orbitPos: [-2.8, FF_Y + 1.8, 4.7], orbitTarget: [0.5, FF_Y + 1.1, 4.6], fpsPos: [-1.2, FF_Y, 4.6], fpsYaw: -Math.PI * 0.45 }
  ],
  detectRoom(pos) {
    const floor = pos.y >= FF_Y - 0.5 ? 1 : 0;
    for (const r of ROOM_ZONES) {
      if (r.floor === floor && pos.x >= r.minX && pos.x <= r.maxX && pos.z >= r.minZ && pos.z <= r.maxZ) {
        return r.name;
      }
    }
    if (pos.z > PLOT.maxZ) return 'Front Street / Gate';
    return 'Urban Setback Yard';
  },
  getSurfaceHeight(x, z, curFeetY, stairRamps) {
    for (const ramp of stairRamps) {
      if (x >= ramp.minX && x <= ramp.maxX && z >= ramp.minZ && z <= ramp.maxZ) {
        const t = Math.max(0, Math.min(1, (z - ramp.zStart) / (ramp.zEnd - ramp.zStart)));
        return ramp.yStart + (ramp.yEnd - ramp.yStart) * t;
      }
    }
    const inDoubleHeightVoid = x >= 2.2 && x <= 4.4 && z >= -1.6 && z <= 3.8;
    const inStairHole = x >= -0.2 && x <= 1.25 && z >= -4.8 && z <= -1.8;
    const onFF = x >= -4.4 && x <= 4.4 && z >= -5.4 && z <= 5.6 && !inDoubleHeightVoid && !inStairHole;
    if (curFeetY >= FF_Y - 0.9 && onFF) return FF_Y;
    if (x >= -4.4 && x <= 4.4 && z >= -5.4 && z <= 3.8) return 0;
    if (x >= 0.0 && x <= 2.8 && z >= 3.8 && z <= 5.2) return 0.14;
    return -0.02;
  },
  build(ctx, { exteriorGroup, groundFloorGroup, firstFloorGroup, roofGroup }) {
    const {
      mats, addBox, addRoundedBox, addWall, addHingedDoor, addSlidingDoor,
      addGate, addWindow, addTrayCeiling, addPointLight, addPlant,
      addBed, addBedFeatureWall, addTvWall, addStaircase
    } = ctx;

    // Ground, Road & Urban Plot
    const ground = new THREE.Mesh(new THREE.PlaneGeometry(46, 46), mats.grass);
    ground.rotation.x = -Math.PI / 2;
    ground.position.y = -0.05;
    ground.receiveShadow = true;
    exteriorGroup.add(ground);

    addBox(exteriorGroup, 20, 0.06, 4.4, 0, -0.06, 10.0, mats.asphalt, { castShadow: false });
    addBox(exteriorGroup, 20, 0.1, 0.45, 0, -0.02, 7.75, mats.terraceTile, { castShadow: false });
    addBox(exteriorGroup, 4.2, 0.06, 5.4, -2.3, -0.02, 4.8, mats.drivewayPaver);
    addBox(exteriorGroup, 2.4, 0.06, 2.6, 1.4, -0.02, 6.2, mats.drivewayPaver);
    addRoundedBox(exteriorGroup, 2.6, 0.16, 1.4, 1.4, 0.06, 4.5, mats.terraceTile, 0.02);

    // 3.8-Cent Perimeter Compound Wall & Interactive Gates
    const wallH = 1.6;
    const lenZ = PLOT.maxZ - PLOT.minZ;
    addBox(exteriorGroup, 0.2, wallH, lenZ, PLOT.minX, wallH / 2, 0, mats.exteriorWall, { collide: true });
    addBox(exteriorGroup, 0.2, wallH, lenZ, PLOT.maxX, wallH / 2, 0, mats.exteriorWall, { collide: true });
    addBox(exteriorGroup, PLOT.maxX - PLOT.minX, wallH, 0.2, 0, wallH / 2, PLOT.minZ, mats.exteriorWall, { collide: true });
    addBox(exteriorGroup, 1.1, wallH, 0.2, -4.85, wallH / 2, PLOT.maxZ, mats.exteriorWall, { collide: true });
    addBox(exteriorGroup, 0.8, wallH, 0.2, 0.1, wallH / 2, PLOT.maxZ, mats.exteriorWall, { collide: true });
    addBox(exteriorGroup, 3.2, wallH, 0.2, 3.8, wallH / 2, PLOT.maxZ, mats.exteriorWall, { collide: true });

    [[-4.2, 7.5], [-0.4, 7.5], [0.65, 7.5], [2.15, 7.5]].forEach(([px, pz]) => {
      addBox(exteriorGroup, 0.38, wallH + 0.3, 0.38, px, (wallH + 0.3) / 2, pz, mats.stoneCladding, { collide: true });
      addBox(exteriorGroup, 0.24, 0.12, 0.24, px, wallH + 0.4, pz, mats.ledWarm, { castShadow: false });
    });

    addGate(exteriorGroup, { id: 'm3_drive_gate', label: 'Main Sliding Gate', x: -2.3, z: PLOT.maxZ, width: 3.6, height: 1.6, type: 'sliding' });
    addGate(exteriorGroup, { id: 'm3_ped_gate', label: 'Front Entry Gate', x: 1.4, z: PLOT.maxZ, width: 1.25, height: 1.6, type: 'hinged' });

    // Carport Stone Pier & Car
    addBox(exteriorGroup, 0.4, FF_Y, 0.4, -4.2, FF_Y / 2, 5.4, mats.stoneCladding, { collide: true });
    addBox(exteriorGroup, 0.4, FF_Y, 0.4, -0.35, FF_Y / 2, 5.4, mats.stoneCladding, { collide: true });
    addRoundedBox(exteriorGroup, 1.8, 0.56, 3.9, -2.3, 0.48, 3.8, mats.carPaint, 0.14);
    addRoundedBox(exteriorGroup, 1.52, 0.46, 1.9, -2.3, 0.96, 3.7, mats.smokedGlass, 0.12);

    // Tall exterior stone tower
    addBox(exteriorGroup, 1.1, ROOF_Y + 0.7, 1.0, 3.95, (ROOF_Y + 0.7) / 2, 3.45, mats.stoneCladding);
    addPlant(exteriorGroup, 4.7, 0, 6.2, 1.1, mats.stoneCladding);
    addPlant(exteriorGroup, -4.8, 0, -6.5, 1.15, mats.stoneCladding);

    // ========================
    // GROUND FLOOR (X: -4.4..4.4, Z: -5.4..3.8)
    // ========================
    addBox(groundFloorGroup, 9.0, 0.2, 9.4, 0, -0.1, -0.8, mats.marbleFloor, { castShadow: false });
    ctx.addCollider(-4.6, 4.6, -0.5, 0.0, -5.6, 3.9, true);

    // Front GF Wall (Left Carport recess at Z=+1.8, Living at Z=+3.8)
    addWall(groundFloorGroup, -4.4, 1.8, -0.2, 1.8, 0, H, mats.exteriorWall, [
      { offset: 2.1, width: 1.6, bottom: 0.5, top: 2.5 }
    ]);
    addWindow(groundFloorGroup, { x: -2.3, z: 1.8, baseY: 0.5, width: 1.6, height: 2.0, axis: 'x', curtains: true });

    addWall(groundFloorGroup, -0.2, 3.8, 4.4, 3.8, 0, H, mats.exteriorWall, [
      { offset: 1.6, width: 1.5, bottom: 0, top: 2.55 },
      { offset: 3.3, width: 1.3, bottom: 0.2, top: 2.6 }
    ]);
    addHingedDoor(groundFloorGroup, { id: 'm3_main_door', label: 'Main Entrance Door', x: 1.4, z: 3.8, baseY: 0, width: 1.5, height: 2.55, axis: 'x', swingDir: -1, isDouble: true });
    addWindow(groundFloorGroup, { x: 3.1, z: 3.8, baseY: 0.2, width: 1.3, height: 2.4, axis: 'x', curtains: true });

    addWall(groundFloorGroup, -0.2, 1.8, -0.2, 3.8, 0, H, mats.interiorWall);

    // Rear GF Wall (Z=-5.4)
    addWall(groundFloorGroup, -4.4, -5.4, 4.4, -5.4, 0, H, mats.exteriorWall, [
      { offset: 1.5, width: 1.1, bottom: 1.5, top: 2.45 },
      { offset: 6.7, width: 2.4, bottom: 0, top: 2.5 }
    ]);
    addWindow(groundFloorGroup, { x: -2.9, z: -5.4, baseY: 1.5, width: 1.1, height: 0.95, axis: 'x' });
    addSlidingDoor(groundFloorGroup, { id: 'm3_rear_door', label: 'Rear Garden Door', x: 2.3, z: -5.4, baseY: 0, width: 2.4, height: 2.5, axis: 'x', slideDir: 1 });

    // East & West GF Walls
    addWall(groundFloorGroup, 4.4, -5.4, 4.4, 3.8, 0, H, mats.exteriorWall, [
      { offset: 2.0, width: 1.5, bottom: 1.0, top: 2.45 },
      { offset: 6.6, width: 2.6, bottom: 0.2, top: 3.2 } // Tall window for double-height living!
    ]);
    addWindow(groundFloorGroup, { x: 4.4, z: -3.4, baseY: 1.0, width: 1.5, height: 1.45, axis: 'z' });
    addWindow(groundFloorGroup, { x: 4.4, z: 1.2, baseY: 0.2, width: 2.6, height: 3.0, axis: 'z', curtains: true });

    addWall(groundFloorGroup, -4.4, -5.4, -4.4, 1.8, 0, H, mats.exteriorWall, [
      { offset: 3.8, width: 1.7, bottom: 0.5, top: 2.5 }
    ]);
    addWindow(groundFloorGroup, { x: -4.4, z: -1.6, baseY: 0.5, width: 1.7, height: 2.0, axis: 'z', curtains: true });

    // GF Interior Partitions: Guest Suite (Z=-3.2..1.8) + Guest Bath (Z=-5.4..-3.2)
    addWall(groundFloorGroup, -0.2, -5.4, -0.2, 1.8, 0, H, mats.interiorWall, [
      { offset: 5.5, width: 0.95, bottom: 0, top: 2.3 }
    ]);
    addHingedDoor(groundFloorGroup, { id: 'm3_gf_guest_door', label: 'Guest Bedroom Door', x: -0.2, z: 0.1, baseY: 0, width: 0.95, axis: 'z', swingDir: 1 });

    addWall(groundFloorGroup, -4.4, -3.2, -0.2, -3.2, 0, H, mats.interiorWall, [
      { offset: 3.1, width: 0.88, bottom: 0, top: 2.3 }
    ]);
    addHingedDoor(groundFloorGroup, { id: 'm3_gf_bath_door', label: 'Guest Bath Door', x: -1.3, z: -3.2, baseY: 0, width: 0.88, axis: 'x', swingDir: -1 });

    // Living Hall Furniture + Double-Height Chandelier
    addPointLight(groundFloorGroup, 2.2, H + 1.5, 1.2, 0xffcb8c, 2.5, 13.0);
    const ch = new THREE.Group();
    ch.position.set(2.8, ROOF_Y - 1.6, 1.2);
    groundFloorGroup.add(ch);
    ch.add(new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, 1.8, 8), mats.blackMetal).translateY(0.9));
    ch.add(new THREE.Mesh(new THREE.TorusGeometry(0.65, 0.025, 12, 42), mats.ledBright).rotateX(Math.PI / 2));
    ch.add(new THREE.Mesh(new THREE.TorusGeometry(0.42, 0.02, 12, 36), mats.ledBright).rotateX(Math.PI / 2).translateY(-0.45));

    addRoundedBox(groundFloorGroup, 3.0, 0.018, 2.5, 2.2, 0.009, 1.1, mats.rug, 0.008, { castShadow: false });
    addRoundedBox(groundFloorGroup, 0.92, 0.36, 2.6, 3.7, 0.22, 1.1, mats.creamFabric, 0.08, { collide: true });
    addRoundedBox(groundFloorGroup, 0.95, 0.07, 1.15, 2.2, 0.38, 1.1, mats.marbleFeature, 0.02);
    addTvWall(groundFloorGroup, { x: -0.06, baseY: 0, z: 2.3, rotY: Math.PI / 2, width: 2.3 });

    // Kitchen & Breakfast Bar
    addRoundedBox(groundFloorGroup, 1.9, 0.88, 0.82, 2.6, 0.44, -2.5, mats.woodSlat, 0.02, { collide: true });
    addRoundedBox(groundFloorGroup, 1.96, 0.06, 0.88, 2.6, 0.91, -2.5, mats.quartzCounter, 0.015);
    addBox(groundFloorGroup, 0.68, 0.88, 2.5, 3.95, 0.44, -3.9, mats.taupeCabinet, { collide: true });
    addBox(groundFloorGroup, 0.72, 0.05, 2.55, 3.94, 0.9, -3.9, mats.quartzCounter);
    addPointLight(groundFloorGroup, 2.5, H - 0.5, -3.6, 0xffcf92, 1.8, 9.0);

    // GF Guest Bed & Bath
    addBed(groundFloorGroup, { x: -2.4, baseY: 0, z: -0.6, rotY: Math.PI / 2, throwMat: mats.oliveFabric });
    addPointLight(groundFloorGroup, -2.3, H - 0.5, -0.6, 0xffcb8c, 1.5, 7.5);
    addRoundedBox(groundFloorGroup, 1.1, 0.35, 0.45, -2.5, 0.65, -5.05, mats.woodSlat, 0.015);
    addRoundedBox(groundFloorGroup, 0.38, 0.32, 0.52, -1.2, 0.34, -4.95, mats.ceramicWhite, 0.05);

    // Staircase from Z=-1.6 to Z=-4.8 (X=0.55)
    addStaircase(groundFloorGroup, { x: 0.55, baseY: 0, zStart: -1.6, zEnd: -4.8, width: 1.3, targetHeight: FF_Y });

    // ========================
    // FIRST FLOOR (Double-height void open at X: 2.2..4.4, Z: -1.6..3.8!)
    // ========================
    const slabY = FF_Y - SLAB_THICKNESS / 2;
    addBox(firstFloorGroup, 4.2, SLAB, 9.2, -2.3, slabY, -0.8, mats.marbleFloor, { collide: true, castShadow: false }); // Left wing
    addBox(firstFloorGroup, 2.4, SLAB, 3.8, 1.0, slabY, 0.1, mats.marbleFloor, { collide: true, castShadow: false }); // Mezzanine overlooking living
    addBox(firstFloorGroup, 3.1, SLAB, 1.2, 2.85, slabY, -4.8, mats.marbleFloor, { collide: true, castShadow: false }); // Stair landing
    addBox(firstFloorGroup, 2.4, SLAB, 3.0, 3.2, slabY, -3.1, mats.marbleFloor, { collide: true, castShadow: false }); // East gallery
    addBox(firstFloorGroup, 8.8, SLAB, 1.85, 0, slabY, 4.7, mats.terraceTile, { collide: true, castShadow: false }); // Front Balcony

    // Mezzanine Glass Railing overlooking Double-Height Living Void
    addBox(firstFloorGroup, 0.03, 0.98, 3.6, 2.18, FF_Y + 0.49, 0.1, mats.glass, { castShadow: false });
    addRoundedBox(firstFloorGroup, 0.05, 0.05, 3.65, 2.18, FF_Y + 0.99, 0.1, mats.blackMetal, 0.01, { collide: true });
    addBox(firstFloorGroup, 2.2, 0.98, 0.03, 3.3, FF_Y + 0.49, -1.6, mats.glass, { castShadow: false });
    addRoundedBox(firstFloorGroup, 2.25, 0.05, 0.05, 3.3, FF_Y + 0.99, -1.6, mats.blackMetal, 0.01, { collide: true });

    // Exterior 1F Walls
    addWall(firstFloorGroup, -4.4, 3.8, 2.2, 3.8, FF_Y, H, mats.exteriorWall, [
      { offset: 2.1, width: 2.3, bottom: 0, top: 2.55 },
      { offset: 5.4, width: 1.6, bottom: 0, top: 2.55 }
    ]);
    addSlidingDoor(firstFloorGroup, { id: 'm3_ff_balcony_door', label: 'Master Balcony Door', x: -2.3, z: 3.8, baseY: FF_Y, width: 2.3, height: 2.55, axis: 'x', slideDir: 1 });
    addSlidingDoor(firstFloorGroup, { id: 'm3_ff_mezz_balcony_door', label: 'Mezzanine Balcony Door', x: 1.0, z: 3.8, baseY: FF_Y, width: 1.6, height: 2.55, axis: 'x', slideDir: -1 });

    addWall(firstFloorGroup, 4.4, -5.4, 4.4, 3.8, FF_Y, H, mats.exteriorWall, [
      { offset: 6.6, width: 2.6, bottom: 0, top: 2.9 } // Upper half of tall living window!
    ]);
    addWindow(firstFloorGroup, { x: 4.4, z: 1.2, baseY: FF_Y, width: 2.6, height: 2.9, axis: 'z' });
    addWall(firstFloorGroup, 2.2, 1.9, 2.2, 3.8, FF_Y, H, mats.exteriorWall);
    addWall(firstFloorGroup, -4.4, -5.4, 4.4, -5.4, FF_Y, H, mats.exteriorWall, [
      { offset: 1.8, width: 1.3, bottom: 1.3, top: 2.45 }
    ]);
    addWindow(firstFloorGroup, { x: -2.6, z: -5.4, baseY: FF_Y + 1.3, width: 1.3, height: 1.15, axis: 'x' });
    addWall(firstFloorGroup, -4.4, -5.4, -4.4, 3.8, FF_Y, H, mats.exteriorWall, [
      { offset: 5.5, width: 2.0, bottom: 0.4, top: 2.5 }
    ]);
    addWindow(firstFloorGroup, { x: -4.4, z: 0.1, baseY: FF_Y + 0.4, width: 2.0, height: 2.1, axis: 'z', curtains: true });

    // 1F Interior Partitions: Master Bedroom (Z:-2.2..3.8) + Attached Bath (Z:-5.4..-2.2)
    addWall(firstFloorGroup, -0.2, -5.4, -0.2, 3.8, FF_Y, H, mats.interiorWall, [
      { offset: 7.4, width: 0.98, bottom: 0, top: 2.3 }
    ]);
    addHingedDoor(firstFloorGroup, { id: 'm3_ff_master_door', label: '1F Master Bedroom Door', x: -0.2, z: 2.0, baseY: FF_Y, width: 0.98, axis: 'z', swingDir: 1 });

    addWall(firstFloorGroup, -4.4, -2.2, -0.2, -2.2, FF_Y, H, mats.interiorWall, [
      { offset: 3.2, width: 0.92, bottom: 0, top: 2.3 }
    ]);
    addHingedDoor(firstFloorGroup, { id: 'm3_ff_bath_door', label: '1F Master Bath Door', x: -1.2, z: -2.2, baseY: FF_Y, width: 0.92, axis: 'x', swingDir: -1 });

    // 1F Master Bed & Tub Suite
    addTrayCeiling(firstFloorGroup, { x: -2.3, z: 0.8, y: FF_Y + H, w: 3.6, d: 4.8 });
    addPointLight(firstFloorGroup, -2.3, FF_Y + H - 0.55, 0.8, 0xffcb8c, 1.9, 9.0);
    addBedFeatureWall(firstFloorGroup, { x: -2.3, baseY: FF_Y, z: -2.08, rotY: 0, w: 3.4, h: 3.2 });
    addBed(firstFloorGroup, { x: -2.3, baseY: FF_Y, z: -0.95, rotY: 0, throwMat: mats.brownThrow });

    // 1F Attached Bath with Oval Tub
    addBox(firstFloorGroup, 3.9, 3.2, 0.03, -2.3, FF_Y + 1.6, -5.26, mats.bathMarble);
    addPointLight(firstFloorGroup, -2.3, FF_Y + 2.9, -3.8, 0xffcc88, 1.6, 7.0);
    const tubPts = [
      new THREE.Vector2(0, 0.04), new THREE.Vector2(0.36, 0.04),
      new THREE.Vector2(0.44, 0.24), new THREE.Vector2(0.46, 0.54),
      new THREE.Vector2(0.41, 0.56), new THREE.Vector2(0.38, 0.14), new THREE.Vector2(0, 0.14)
    ];
    const tubG = new THREE.Group();
    tubG.position.set(-2.9, FF_Y, -3.95);
    tubG.scale.set(1.55, 1, 0.9);
    firstFloorGroup.add(tubG);
    tubG.add(new THREE.Mesh(new THREE.LatheGeometry(tubPts, 32), mats.ceramicWhite));
    tubG.add(new THREE.Mesh(new THREE.CylinderGeometry(0.38, 0.34, 0.02, 28), mats.bathWater).translateY(0.4));
    tubG.add(new THREE.Mesh(new THREE.TorusGeometry(0.4, 0.018, 10, 32), mats.ledWarm).rotateX(Math.PI / 2).translateY(0.02));
    addRoundedBox(firstFloorGroup, 1.25, 0.35, 0.46, -1.5, FF_Y + 0.65, -2.5, mats.woodSlat, 0.015);
    addRoundedBox(firstFloorGroup, 0.95, 0.7, 0.03, -1.5, FF_Y + 1.55, -2.32, mats.mirror, 0.05);

    // Front Balcony Glass Balustrade
    addBox(firstFloorGroup, 8.7, 0.98, 0.03, 0, FF_Y + 0.51, 5.58, mats.glass, { castShadow: false });
    addRoundedBox(firstFloorGroup, 8.8, 0.05, 0.06, 0, FF_Y + 1.01, 5.58, mats.blackMetal, 0.01, { collide: true });
    addPlant(firstFloorGroup, -3.8, FF_Y, 5.1, 0.72);
    addPlant(firstFloorGroup, 3.6, FF_Y, 5.1, 0.72);

    // Roof Slabs
    addBox(roofGroup, 9.2, 0.28, 9.6, 0, ROOF_Y + 0.14, -0.8, mats.exteriorWall);
    addBox(roofGroup, 8.8, 0.22, 2.1, 0, ROOF_Y + 0.11, 4.6, mats.exteriorWall);
    addBox(roofGroup, 8.4, 0.04, 1.8, 0, ROOF_Y - 0.02, 4.6, mats.woodSlat, { castShadow: false });
  }
};
