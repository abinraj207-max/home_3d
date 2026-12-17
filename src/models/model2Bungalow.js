import * as THREE from 'three';

const H = 3.65;
const PLOT = { minX: -7.2, maxX: 7.2, minZ: -8.0, maxZ: 8.0 };

const ROOM_ZONES = [
  { name: 'Central Sky Courtyard', minX: -1.4, maxX: 1.8, minZ: -1.6, maxZ: 1.6 },
  { name: 'Front Veranda Sit-out', minX: -0.6, maxX: 5.9, minZ: 4.2, maxZ: 5.9 },
  { name: 'Car Parking Porch', minX: -6.1, maxX: -0.6, minZ: 2.0, maxZ: 6.4 },
  { name: 'Living & Dining Pavilion', minX: 1.8, maxX: 6.1, minZ: -3.2, maxZ: 4.2 },
  { name: 'Island Kitchen', minX: 1.8, maxX: 6.1, minZ: -6.0, maxZ: -3.2 },
  { name: 'Master Bedroom', minX: -6.1, maxX: -1.6, minZ: -1.4, maxZ: 2.0 },
  { name: 'Master Attached Bath & Tub', minX: -6.1, maxX: -1.6, minZ: -3.6, maxZ: -1.4 },
  { name: 'Bedroom 2', minX: -6.1, maxX: -1.6, minZ: -6.0, maxZ: -3.6 },
  { name: 'Bedroom 3 / Study', minX: -1.6, maxX: 1.8, minZ: -6.0, maxZ: -2.2 }
];

export const model2Bungalow = {
  id: 'model-4',
  code: 'Model 4',
  name: 'Courtyard Contemporary Bungalow',
  category: 'single',
  floorsLabel: 'Single Floor (G)',
  plotSize: '5.5 Cents (47\' × 52.5\')',
  builtUp: '3.9 Cents (~1,720 sq.ft)',
  bedsBaths: '3 BHK · 2 Baths + Courtyard',
  tagline: 'Sprawling single-level modern bungalow wrapped around a sunlit open-to-sky tropical water courtyard.',
  highlights: [
    'Open-to-sky central courtyard with reflection pool & palm',
    'Zero-stair single-floor living with wide courtyard glass sliders',
    'Master Suite with attached oval bathing tub & walk-in shower',
    'Covered front veranda & side carport inside gated 5.5-cent plot'
  ],
  hasFirstFloor: false,
  presets: [
    { id: 'exterior', label: 'Exterior Front', orbitPos: [11.5, 5.8, 16.5], orbitTarget: [0, 1.8, 0], fpsPos: [1.8, 0, 10.2], fpsYaw: 0 },
    { id: 'courtyard', label: 'Sky Courtyard', orbitPos: [0.2, 6.4, 2.2], orbitTarget: [0.2, 0.8, 0], fpsPos: [0.2, 0, 1.1], fpsYaw: 0 },
    { id: 'living', label: 'Living & Dining', orbitPos: [5.0, 2.2, 3.2], orbitTarget: [3.2, 1.2, -1.0], fpsPos: [3.8, 0, 3.0], fpsYaw: 0.1 },
    { id: 'kitchen', label: 'Island Kitchen', orbitPos: [4.8, 2.2, -2.8], orbitTarget: [3.9, 1.2, -5.2], fpsPos: [3.8, 0, -3.2], fpsYaw: 0.05 },
    { id: 'master', label: 'Master Suite', orbitPos: [-2.2, 2.0, 1.5], orbitTarget: [-4.3, 1.0, 0.2], fpsPos: [-2.2, 0, 1.2], fpsYaw: Math.PI * 0.45 },
    { id: 'bath', label: 'Master Bath & Tub', orbitPos: [-2.1, 2.0, -2.2], orbitTarget: [-4.4, 0.8, -2.5], fpsPos: [-2.2, 0, -2.1], fpsYaw: Math.PI * 0.5 },
    { id: 'bed2', label: 'Bedroom 2', orbitPos: [-2.2, 2.0, -4.4], orbitTarget: [-4.3, 1.0, -5.0], fpsPos: [-2.3, 0, -4.5], fpsYaw: Math.PI * 0.4 },
    { id: 'bed3', label: 'Bedroom 3', orbitPos: [0.9, 2.0, -3.2], orbitTarget: [-0.2, 1.0, -5.0], fpsPos: [0.8, 0, -3.0], fpsYaw: 0.25 }
  ],
  detectRoom(pos) {
    for (const r of ROOM_ZONES) {
      if (pos.x >= r.minX && pos.x <= r.maxX && pos.z >= r.minZ && pos.z <= r.maxZ) {
        return r.name;
      }
    }
    if (pos.z > PLOT.maxZ) return 'Front Street / Gate';
    return 'Garden & Driveway';
  },
  getSurfaceHeight(x, z) {
    if (x >= -6.1 && x <= 6.1 && z >= -6.0 && z <= 4.2) return 0;
    if (x >= -0.6 && x <= 5.9 && z >= 4.2 && z <= 5.9) return 0.14;
    return -0.02;
  },
  build(ctx, { exteriorGroup, groundFloorGroup, roofGroup }) {
    const {
      mats, addBox, addRoundedBox, addWall, addHingedDoor, addSlidingDoor,
      addGate, addWindow, addTrayCeiling, addPointLight, addPlant, addFramedArt,
      addBed, addBedFeatureWall, addTvWall, addCeilingFan
    } = ctx;

    // Ground, Road & Courtyard Lawn
    const ground = new THREE.Mesh(new THREE.PlaneGeometry(52, 52), mats.grass);
    ground.rotation.x = -Math.PI / 2;
    ground.position.y = -0.05;
    ground.receiveShadow = true;
    exteriorGroup.add(ground);

    addBox(exteriorGroup, 24, 0.06, 4.6, 0, -0.06, 10.6, mats.asphalt, { castShadow: false });
    addBox(exteriorGroup, 24, 0.1, 0.45, 0, -0.02, 8.25, mats.terraceTile, { castShadow: false });

    addBox(exteriorGroup, 5.2, 0.06, 5.6, -3.4, -0.02, 5.2, mats.drivewayPaver);
    addBox(exteriorGroup, 2.8, 0.06, 2.4, 1.8, -0.02, 6.8, mats.drivewayPaver);

    // Front Veranda Terrace
    addRoundedBox(exteriorGroup, 6.5, 0.16, 1.75, 2.65, 0.06, 5.05, mats.terraceTile, 0.02);
    addBox(exteriorGroup, 6.3, 0.02, 0.03, 2.65, 0.12, 5.92, mats.ledWarm, { castShadow: false });

    // 5.5-Cent Compound Wall & Interactive Gates
    const wallH = 1.6;
    const lenZ = PLOT.maxZ - PLOT.minZ;
    addBox(exteriorGroup, 0.22, wallH, lenZ, PLOT.minX, wallH / 2, 0, mats.exteriorWall, { collide: true });
    addBox(exteriorGroup, 0.22, wallH, lenZ, PLOT.maxX, wallH / 2, 0, mats.exteriorWall, { collide: true });
    addBox(exteriorGroup, PLOT.maxX - PLOT.minX, wallH, 0.22, 0, wallH / 2, PLOT.minZ, mats.exteriorWall, { collide: true });

    addBox(exteriorGroup, 1.35, wallH, 0.22, -6.52, wallH / 2, PLOT.maxZ, mats.exteriorWall, { collide: true });
    addBox(exteriorGroup, 2.1, wallH, 0.22, 0.0, wallH / 2, PLOT.maxZ, mats.exteriorWall, { collide: true });
    addBox(exteriorGroup, 4.6, wallH, 0.22, 4.9, wallH / 2, PLOT.maxZ, mats.exteriorWall, { collide: true });

    [[-5.75, 8.0], [-1.1, 8.0], [1.05, 8.0], [2.55, 8.0]].forEach(([px, pz]) => {
      addBox(exteriorGroup, 0.42, wallH + 0.35, 0.42, px, (wallH + 0.35) / 2, pz, mats.stoneCladding, { collide: true });
      addBox(exteriorGroup, 0.26, 0.12, 0.26, px, wallH + 0.45, pz, mats.ledWarm, { castShadow: false });
    });

    addGate(exteriorGroup, { id: 'm2_drive_gate', label: 'Main Driveway Gate', x: -3.42, z: PLOT.maxZ, width: 4.35, height: 1.6, type: 'sliding' });
    addGate(exteriorGroup, { id: 'm2_ped_gate', label: 'Pedestrian Gate', x: 1.8, z: PLOT.maxZ, width: 1.25, height: 1.6, type: 'hinged' });

    // Carport Stone Columns + Car
    addBox(exteriorGroup, 0.45, H, 0.45, -5.85, H / 2, 6.0, mats.stoneCladding, { collide: true });
    addBox(exteriorGroup, 0.45, H, 0.45, -0.8, H / 2, 6.0, mats.stoneCladding, { collide: true });
    addBox(exteriorGroup, 0.32, H, 0.32, 5.85, H / 2, 5.7, mats.stoneCladding, { collide: true });

    // Simple sleek sedan in carport
    addRoundedBox(exteriorGroup, 1.85, 0.55, 4.2, -3.35, 0.48, 4.3, mats.carPaint, 0.14);
    addRoundedBox(exteriorGroup, 1.56, 0.48, 2.1, -3.35, 0.98, 4.15, mats.smokedGlass, 0.12);
    addBox(exteriorGroup, 1.4, 0.04, 0.04, -3.35, 0.65, 6.4, mats.headlight, { castShadow: false });

    // Courtyard & Garden Plants
    addPlant(exteriorGroup, -6.5, 0, 7.2, 1.2, mats.stoneCladding);
    addPlant(exteriorGroup, 6.5, 0, 7.2, 1.2, mats.stoneCladding);
    addPlant(exteriorGroup, 6.5, 0, -6.8, 1.25, mats.stoneCladding);
    addPlant(exteriorGroup, -6.5, 0, -6.8, 1.25, mats.stoneCladding);

    // ========================
    // FLOOR SLAB & CENTRAL SKY COURTYARD
    // ========================
    addBox(groundFloorGroup, 12.2, 0.2, 10.2, 0, -0.1, -0.9, mats.marbleFloor, { castShadow: false });
    ctx.addCollider(-6.2, 6.2, -0.5, 0.0, -6.1, 4.3, true);

    // Reflection pool + stepping pad + central tropical tree inside courtyard (X: -1.4..1.8, Z: -1.6..1.6)
    addBox(groundFloorGroup, 2.9, 0.06, 2.9, 0.2, 0.02, 0.0, mats.stoneCladding);
    addBox(groundFloorGroup, 2.55, 0.04, 2.55, 0.2, 0.05, 0.0, mats.bathWater, { castShadow: false });
    addRoundedBox(groundFloorGroup, 1.15, 0.08, 1.15, 0.2, 0.06, 0.0, mats.terraceTile, 0.02);
    addPlant(groundFloorGroup, 0.2, 0.1, 0.0, 1.45, mats.stoneCladding);
    addPointLight(groundFloorGroup, 0.2, 1.8, 0.0, 0xffcb8c, 1.6, 8.0);

    // ========================
    // EXTERIOR & COURTYARD WALLS
    // ========================
    // Front wall (Z=+4.2, X -6.1..6.1 -> wait: left wing stops at Z=+2.0 for carport! Right wing is Z=+4.2)
    addWall(groundFloorGroup, -6.1, 2.0, 0.0, 2.0, 0, H, mats.exteriorWall, [
      { offset: 2.2, width: 1.9, bottom: 0.45, top: 2.65 }
    ]);
    addWindow(groundFloorGroup, { x: -3.9, z: 2.0, baseY: 0.45, width: 1.9, height: 2.2, axis: 'x', curtains: true });

    // Living/Hall Front Wall (Z=+4.2, X 0.0..6.1)
    addWall(groundFloorGroup, 0.0, 4.2, 6.1, 4.2, 0, H, mats.exteriorWall, [
      { offset: 1.8, width: 1.7, bottom: 0, top: 2.6 },
      { offset: 4.3, width: 1.9, bottom: 0.25, top: 2.65 }
    ]);
    addHingedDoor(groundFloorGroup, { id: 'm2_main_door', label: 'Main Pivot Door', x: 1.8, z: 4.2, baseY: 0, width: 1.7, height: 2.6, axis: 'x', swingDir: -1, isDouble: true });
    addWindow(groundFloorGroup, { x: 4.3, z: 4.2, baseY: 0.25, width: 1.9, height: 2.4, axis: 'x', curtains: true });

    // West step wall (X=0.0, Z 2.0..4.2)
    addWall(groundFloorGroup, 0.0, 2.0, 0.0, 4.2, 0, H, mats.exteriorWall, [
      { offset: 1.1, width: 1.2, bottom: 0.25, top: 2.6 }
    ]);
    addWindow(groundFloorGroup, { x: 0.0, z: 3.1, baseY: 0.25, width: 1.2, height: 2.35, axis: 'z' });

    // Rear wall (Z=-6.0, X -6.1..6.1)
    addWall(groundFloorGroup, -6.1, -6.0, 6.1, -6.0, 0, H, mats.exteriorWall, [
      { offset: 2.2, width: 1.8, bottom: 0.65, top: 2.6 },
      { offset: 6.2, width: 1.6, bottom: 0.65, top: 2.6 },
      { offset: 10.2, width: 2.4, bottom: 0, top: 2.6 }
    ]);
    addWindow(groundFloorGroup, { x: -3.9, z: -6.0, baseY: 0.65, width: 1.8, height: 1.95, axis: 'x', curtains: true });
    addWindow(groundFloorGroup, { x: 0.1, z: -6.0, baseY: 0.65, width: 1.6, height: 1.95, axis: 'x', curtains: true });
    addSlidingDoor(groundFloorGroup, { id: 'm2_rear_kitchen_door', label: 'Rear Garden Door', x: 4.1, z: -6.0, baseY: 0, width: 2.4, height: 2.6, axis: 'x', slideDir: 1 });

    // East & West exterior walls
    addWall(groundFloorGroup, 6.1, -6.0, 6.1, 4.2, 0, H, mats.exteriorWall, [
      { offset: 1.8, width: 1.7, bottom: 1.0, top: 2.5 },
      { offset: 6.6, width: 2.8, bottom: 0.2, top: 2.65 }
    ]);
    addWindow(groundFloorGroup, { x: 6.1, z: -4.2, baseY: 1.0, width: 1.7, height: 1.5, axis: 'z' });
    addWindow(groundFloorGroup, { x: 6.1, z: 0.6, baseY: 0.2, width: 2.8, height: 2.45, axis: 'z', curtains: true });

    addWall(groundFloorGroup, -6.1, -6.0, -6.1, 2.0, 0, H, mats.exteriorWall, [
      { offset: 1.3, width: 1.5, bottom: 0.55, top: 2.5 },
      { offset: 3.5, width: 1.2, bottom: 1.6, top: 2.5 },
      { offset: 6.2, width: 2.0, bottom: 0.45, top: 2.55 }
    ]);
    addWindow(groundFloorGroup, { x: -6.1, z: -4.7, baseY: 0.55, width: 1.5, height: 1.95, axis: 'z', curtains: true });
    addWindow(groundFloorGroup, { x: -6.1, z: -2.5, baseY: 1.6, width: 1.2, height: 0.9, axis: 'z' });
    addWindow(groundFloorGroup, { x: -6.1, z: 0.2, baseY: 0.45, width: 2.0, height: 2.1, axis: 'z', curtains: true });

    // Courtyard Glass Enclosure Walls (surrounding X: -1.6..1.8, Z: -1.8..1.8)
    // West courtyard wall (X=-1.6, Z -1.8..2.0) -> Master Bedroom sliding glass door!
    addWall(groundFloorGroup, -1.6, -1.8, -1.6, 2.0, 0, H, mats.interiorWall, [
      { offset: 2.0, width: 2.4, bottom: 0, top: 2.6 }
    ]);
    addSlidingDoor(groundFloorGroup, { id: 'm2_master_courtyard_door', label: 'Master Courtyard Slider', x: -1.6, z: 0.2, baseY: 0, width: 2.4, height: 2.6, axis: 'z', slideDir: 1 });

    // East courtyard glass wall (X=+1.8, Z -1.8..1.8) -> Living & Dining slider!
    addWall(groundFloorGroup, 1.8, -1.8, 1.8, 1.8, 0, H, mats.interiorWall, [
      { offset: 1.8, width: 2.6, bottom: 0, top: 2.6 }
    ]);
    addSlidingDoor(groundFloorGroup, { id: 'm2_living_courtyard_door', label: 'Living Courtyard Slider', x: 1.8, z: 0.0, baseY: 0, width: 2.6, height: 2.6, axis: 'z', slideDir: -1 });

    // North courtyard wall (Z=-1.8, X -1.6..1.8) -> Corridor + Bedroom 3 access
    addWall(groundFloorGroup, -1.6, -1.8, 1.8, -1.8, 0, H, mats.interiorWall, [
      { offset: 1.7, width: 2.2, bottom: 0.2, top: 2.6 }
    ]);
    addWindow(groundFloorGroup, { x: 0.1, z: -1.8, baseY: 0.2, width: 2.2, height: 2.4, axis: 'x' });

    // ========================
    // INTERIOR ROOM DIVIDERS
    // ========================
    // Master Bedroom <-> Master Attached Bath (Z=-1.4, X -6.1..-1.6)
    addWall(groundFloorGroup, -6.1, -1.4, -1.6, -1.4, 0, H, mats.interiorWall, [
      { offset: 3.7, width: 0.95, bottom: 0, top: 2.35 }
    ]);
    addHingedDoor(groundFloorGroup, { id: 'm2_master_bath_door', label: 'Master Attached Bath Door', x: -2.4, z: -1.4, baseY: 0, width: 0.95, axis: 'x', swingDir: -1 });

    // Bath / Bed 2 divider (Z=-3.6)
    addWall(groundFloorGroup, -6.1, -3.6, -1.6, -3.6, 0, H, mats.interiorWall);

    // West Hallway divider (X=-1.6, Z -6.0..-1.8) with doors to Bed 2 & Master
    addWall(groundFloorGroup, -1.6, -6.0, -1.6, -1.8, 0, H, mats.interiorWall, [
      { offset: 1.3, width: 0.98, bottom: 0, top: 2.35 }
    ]);
    addHingedDoor(groundFloorGroup, { id: 'm2_bed2_door', label: 'Bedroom 2 Door', x: -1.6, z: -4.7, baseY: 0, width: 0.98, axis: 'z', swingDir: 1 });

    // Bed 3 divider (Z=-2.6, X -0.4..1.8) + Bed 3 door
    addWall(groundFloorGroup, -0.4, -2.6, 1.8, -2.6, 0, H, mats.interiorWall, [
      { offset: 0.7, width: 0.95, bottom: 0, top: 2.35 }
    ]);
    addHingedDoor(groundFloorGroup, { id: 'm2_bed3_door', label: 'Bedroom 3 Door', x: 0.3, z: -2.6, baseY: 0, width: 0.95, axis: 'x', swingDir: -1 });

    // ========================
    // FURNISHINGS
    // ========================
    // Living & Dining Pavilion (X: 1.8..6.1, Z: -3.2..4.2)
    addTrayCeiling(groundFloorGroup, { x: 3.95, z: 1.2, y: H, w: 3.8, d: 5.2 });
    addPointLight(groundFloorGroup, 3.95, H - 0.6, 1.5, 0xffcb8c, 2.2, 11.5);
    addPointLight(groundFloorGroup, 3.95, H - 0.6, -2.2, 0xffcb8c, 1.8, 9.5);

    addRoundedBox(groundFloorGroup, 3.1, 0.018, 2.7, 4.1, 0.009, 2.0, mats.rug, 0.008, { castShadow: false });
    addRoundedBox(groundFloorGroup, 0.95, 0.36, 2.8, 5.4, 0.22, 1.9, mats.creamFabric, 0.08, { collide: true });
    addRoundedBox(groundFloorGroup, 2.2, 0.36, 0.95, 4.2, 0.22, 3.05, mats.creamFabric, 0.08, { collide: true });
    addRoundedBox(groundFloorGroup, 1.0, 0.07, 1.25, 3.9, 0.38, 1.8, mats.marbleFeature, 0.02);
    addTvWall(groundFloorGroup, { x: 1.95, baseY: 0, z: 2.6, rotY: Math.PI / 2, width: 2.4 });
    addFramedArt(groundFloorGroup, { x: 5.98, y: 1.9, z: 2.1, w: 1.35, h: 0.9, rotY: -Math.PI / 2, style: 'mountains' });

    // Dining table overlooking courtyard (Z=-1.4, X=4.0)
    addRoundedBox(groundFloorGroup, 1.9, 0.06, 1.05, 4.0, 0.76, -1.4, mats.woodDoor, 0.015, { collide: true });
    [[3.25, -1.8], [4.75, -1.8], [3.25, -1.0], [4.75, -1.0]].forEach(([lx, lz]) => addBox(groundFloorGroup, 0.07, 0.74, 0.07, lx, 0.37, lz, mats.darkWood));

    // Island Kitchen (X: 1.8..6.1, Z: -6.0..-3.2)
    addRoundedBox(groundFloorGroup, 2.1, 0.88, 0.9, 3.7, 0.44, -3.7, mats.woodSlat, 0.02, { collide: true });
    addRoundedBox(groundFloorGroup, 2.18, 0.06, 0.96, 3.7, 0.91, -3.7, mats.quartzCounter, 0.015);
    addBox(groundFloorGroup, 0.72, 0.88, 2.4, 5.65, 0.44, -4.6, mats.taupeCabinet, { collide: true });
    addBox(groundFloorGroup, 0.74, 0.05, 2.45, 5.64, 0.9, -4.6, mats.quartzCounter);
    addRoundedBox(groundFloorGroup, 0.78, 2.2, 0.95, 2.25, 1.1, -5.45, mats.stainlessSteel, 0.02, { collide: true });
    addPointLight(groundFloorGroup, 3.95, H - 0.6, -4.6, 0xffcf92, 1.9, 9.0);

    // Master Bedroom (X: -6.1..-1.6, Z: -1.4..2.0)
    addTrayCeiling(groundFloorGroup, { x: -3.85, z: 0.3, y: H, w: 3.8, d: 3.0 });
    addCeilingFan(groundFloorGroup, -3.85, H - 0.05, 0.3);
    addPointLight(groundFloorGroup, -3.85, H - 0.6, 0.3, 0xffcb8c, 1.8, 8.5);
    addBedFeatureWall(groundFloorGroup, { x: -4.2, baseY: 0, z: -1.28, rotY: 0, w: 3.3, h: 3.3 });
    addBed(groundFloorGroup, { x: -4.2, baseY: 0, z: -0.25, rotY: 0, throwMat: mats.brownThrow });

    // Master Attached Bath & Oval Tub (X: -6.1..-1.6, Z: -3.6..-1.4)
    addBox(groundFloorGroup, 4.3, 3.4, 0.03, -3.85, 1.7, -3.48, mats.bathMarble);
    addBox(groundFloorGroup, 4.3, 3.4, 0.03, -3.85, 1.7, -1.52, mats.bathMarble);
    addPointLight(groundFloorGroup, -3.85, 3.1, -2.5, 0xffcc88, 1.7, 7.5);
    const tubPts = [
      new THREE.Vector2(0, 0.04), new THREE.Vector2(0.38, 0.04),
      new THREE.Vector2(0.46, 0.24), new THREE.Vector2(0.48, 0.56),
      new THREE.Vector2(0.43, 0.58), new THREE.Vector2(0.4, 0.14), new THREE.Vector2(0, 0.14)
    ];
    const tubGroup = new THREE.Group();
    tubGroup.position.set(-3.75, 0, -2.65);
    tubGroup.scale.set(1.7, 1, 0.92);
    groundFloorGroup.add(tubGroup);
    tubGroup.add(new THREE.Mesh(new THREE.LatheGeometry(tubPts, 36), mats.ceramicWhite));
    const water = new THREE.Mesh(new THREE.CylinderGeometry(0.4, 0.36, 0.02, 30), mats.bathWater);
    water.position.y = 0.42;
    tubGroup.add(water);
    const tubGlow = new THREE.Mesh(new THREE.TorusGeometry(0.42, 0.018, 10, 36), mats.ledWarm);
    tubGlow.rotation.x = Math.PI / 2;
    tubGlow.position.y = 0.02;
    tubGroup.add(tubGlow);
    addRoundedBox(groundFloorGroup, 1.35, 0.36, 0.48, -3.6, 0.68, -1.78, mats.woodSlat, 0.015);
    addRoundedBox(groundFloorGroup, 1.0, 0.72, 0.03, -3.6, 1.58, -1.56, mats.mirror, 0.05);

    // Bedroom 2 & Bedroom 3
    addBed(groundFloorGroup, { x: -4.1, baseY: 0, z: -4.8, rotY: Math.PI / 2, throwMat: mats.oliveFabric });
    addPointLight(groundFloorGroup, -3.85, H - 0.6, -4.8, 0xffcb8c, 1.5, 7.5);
    addBed(groundFloorGroup, { x: 0.2, baseY: 0, z: -4.5, rotY: 0, throwMat: mats.oliveFabric });
    addPointLight(groundFloorGroup, 0.2, H - 0.6, -4.2, 0xffcb8c, 1.5, 7.5);

    // Roof Slabs (leaving Central Courtyard X: -1.6..1.8, Z: -1.8..1.8 open to sky!)
    addBox(roofGroup, 4.6, 0.28, 8.3, -3.85, H + 0.14, -2.0, mats.exteriorWall); // West roof
    addBox(roofGroup, 4.6, 0.28, 10.6, 3.95, H + 0.14, -0.9, mats.exteriorWall); // East roof
    addBox(roofGroup, 3.8, 0.28, 4.4, 0.1, H + 0.14, -3.9, mats.exteriorWall); // North roof
    addBox(roofGroup, 6.9, 0.24, 4.6, 2.75, H + 0.12, 3.95, mats.exteriorWall); // Front Veranda roof
    addBox(roofGroup, 6.4, 0.04, 1.8, 2.75, H - 0.02, 5.05, mats.woodSlat, { castShadow: false });
    addBox(roofGroup, 5.6, 0.24, 4.5, -3.4, H + 0.12, 4.2, mats.exteriorWall); // Carport roof
    addBox(roofGroup, 5.1, 0.04, 4.0, -3.4, H - 0.02, 4.2, mats.woodSlat, { castShadow: false });
  }
};
