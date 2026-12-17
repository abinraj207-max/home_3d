import * as THREE from 'three';
import { GF_Y, FF_Y, FLOOR_HEIGHT } from './layout.js';

export function buildGroundFloor(ctx, group) {
  const {
    mats,
    addBox,
    addRoundedBox,
    addWall,
    addHingedDoor,
    addSlidingDoor,
    addWindow,
    addTrayCeiling,
    addPointLight,
    addPlant,
    addFramedArt,
    addBed,
    addBedFeatureWall,
    addTvWall,
    addVanity,
    addCeilingFan,
    addStaircase
  } = ctx;

  // Ground Floor Marble Slab (12.2m x 10.8m)
  addBox(group, 12.2, 0.2, 10.8, 0, -0.1, -1.5, mats.marbleFloor, { castShadow: false });
  ctx.addCollider(-6.2, 6.2, -0.5, 0.0, -7.0, 3.9, true);

  // ========================
  // EXTERIOR WALLS (GF: X -6.0..+6.0, Z -6.8..+3.8)
  // ========================
  // Front wall (Z = +3.8, length 12.0m)
  addWall(group, -6.0, 3.8, 6.0, 3.8, GF_Y, FLOOR_HEIGHT, mats.exteriorWall, [
    { offset: 2.1, width: 1.7, bottom: 0.75, top: 2.7 },
    { offset: 6.2, width: 0.7, bottom: 0.15, top: 2.6 },
    { offset: 7.4, width: 1.7, bottom: 0.0, top: 2.6 },
    { offset: 8.6, width: 0.7, bottom: 0.15, top: 2.6 }
  ]);
  addWindow(group, { x: -3.9, z: 3.8, baseY: GF_Y + 0.75, width: 1.7, height: 1.95, axis: 'x', withCanopy: true, curtains: true });
  addWindow(group, { x: 0.2, z: 3.8, baseY: GF_Y + 0.15, width: 0.7, height: 2.45, axis: 'x' });
  addWindow(group, { x: 2.6, z: 3.8, baseY: GF_Y + 0.15, width: 0.7, height: 2.45, axis: 'x' });

  addHingedDoor(group, {
    id: 'main_door',
    label: 'Main Entrance Door',
    x: 1.4,
    z: 3.8,
    baseY: GF_Y,
    width: 1.7,
    height: 2.6,
    axis: 'x',
    swingDir: -1,
    isDouble: true
  });

  // Rear wall (Z = -6.8, length 12.0m)
  addWall(group, -6.0, -6.8, 6.0, -6.8, GF_Y, FLOOR_HEIGHT, mats.exteriorWall, [
    { offset: 2.1, width: 1.9, bottom: 0.75, top: 2.7 },
    { offset: 9.7, width: 3.2, bottom: 0.0, top: 2.65 }
  ]);
  addWindow(group, { x: -3.9, z: -6.8, baseY: GF_Y + 0.75, width: 1.9, height: 1.95, axis: 'x', withCanopy: true, curtains: true });
  addSlidingDoor(group, {
    id: 'rear_patio_door',
    label: 'Rear Patio Sliding Glass Door',
    x: 3.7,
    z: -6.8,
    baseY: GF_Y,
    width: 3.2,
    height: 2.65,
    axis: 'x',
    slideDir: 1
  });

  // East wall (X = +6.0, Z -6.8..+3.8, length 10.6m)
  addWall(group, 6.0, -6.8, 6.0, 3.8, GF_Y, FLOOR_HEIGHT, mats.exteriorWall, [
    { offset: 2.3, width: 1.8, bottom: 1.1, top: 2.6 },
    { offset: 8.0, width: 3.0, bottom: 0.15, top: 2.75 }
  ]);
  addWindow(group, { x: 6.0, z: -4.5, baseY: GF_Y + 1.1, width: 1.8, height: 1.5, axis: 'z', withCanopy: true });
  addWindow(group, { x: 6.0, z: 1.2, baseY: GF_Y + 0.15, width: 3.0, height: 2.6, axis: 'z', withCanopy: true, curtains: true });

  // West wall (X = -6.0, Z -6.8..+3.8, length 10.6m)
  addWall(group, -6.0, -6.8, -6.0, 3.8, GF_Y, FLOOR_HEIGHT, mats.exteriorWall, [
    { offset: 1.8, width: 1.8, bottom: 0.45, top: 2.6 },
    { offset: 4.9, width: 1.4, bottom: 1.65, top: 2.6 },
    { offset: 8.4, width: 2.2, bottom: 0.35, top: 2.65 }
  ]);
  addWindow(group, { x: -6.0, z: -5.0, baseY: GF_Y + 0.45, width: 1.8, height: 2.15, axis: 'z', withCanopy: true, curtains: true });
  addWindow(group, { x: -6.0, z: -1.9, baseY: GF_Y + 1.65, width: 1.4, height: 0.95, axis: 'z', withCanopy: true });
  addWindow(group, { x: -6.0, z: 1.6, baseY: GF_Y + 0.35, width: 2.2, height: 2.3, axis: 'z', withCanopy: true, curtains: true });

  // ========================
  // INTERIOR PARTITIONS (GF)
  // ========================
  // Corridor West Wall (X = -1.7, Z -6.8..+3.8, length 10.6m)
  addWall(group, -1.7, -6.8, -1.7, 3.8, GF_Y, FLOOR_HEIGHT, mats.interiorWall, [
    { offset: 2.6, width: 1.0, bottom: 0, top: 2.35 }, // Bed 2 door at Z=-4.2
    { offset: 4.7, width: 0.92, bottom: 0, top: 2.35 }, // Hallway door to Bath at Z=-2.1
    { offset: 9.2, width: 1.0, bottom: 0, top: 2.35 } // Master Bed door at Z=+2.4
  ]);
  addHingedDoor(group, { id: 'bed2_door', label: 'Bedroom 2 Door', x: -1.7, z: -4.2, baseY: GF_Y, width: 1.0, axis: 'z', swingDir: 1 });
  addHingedDoor(group, { id: 'gf_bath_hall_door', label: 'Bathroom Hallway Door', x: -1.7, z: -2.1, baseY: GF_Y, width: 0.92, axis: 'z', swingDir: -1 });
  addHingedDoor(group, { id: 'master_door', label: 'Master Bedroom Door', x: -1.7, z: 2.4, baseY: GF_Y, width: 1.0, axis: 'z', swingDir: 1 });

  // Bath / Bed 2 divider (Z = -3.2)
  addWall(group, -6.0, -3.2, -1.7, -3.2, GF_Y, FLOOR_HEIGHT, mats.interiorWall);

  // Master Bedroom <-> Attached Luxury Bathroom divider (Z = -0.6, X -6.0..-1.7, length 4.3m)
  // Direct Attached Bathroom Door at X = -2.45 (offset 3.55)
  addWall(group, -6.0, -0.6, -1.7, -0.6, GF_Y, FLOOR_HEIGHT, mats.interiorWall, [
    { offset: 3.55, width: 0.95, bottom: 0, top: 2.35 }
  ]);
  addHingedDoor(group, {
    id: 'master_attached_bath_door',
    label: 'Master Attached Bathroom Door',
    x: -2.45,
    z: -0.6,
    baseY: GF_Y,
    width: 0.95,
    axis: 'x',
    swingDir: -1
  });

  // Living / Hall TV Wall Partition (X = -0.2, Z +0.2..+3.8)
  addWall(group, -0.2, 0.2, -0.2, 3.8, GF_Y, FLOOR_HEIGHT, mats.interiorWall);
  // Staircase backing divider wall (X = -0.2, Z -5.2..-1.5)
  addWall(group, -0.2, -5.2, -0.2, -1.5, GF_Y, FLOOR_HEIGHT, mats.interiorWall);
  // Hall-to-Dining/Kitchen separation wall with walk-through portal & dining viewing cutout
  ctx.addHallDiningDivider(group, { z: -1.6, xStart: 1.35, xEnd: 6.0, baseY: GF_Y, height: FLOOR_HEIGHT });

  // ========================
  // LIVING / HALL (X: -0.2..6.0, Z: -1.6..3.8) — SPACIOUS!
  // ========================
  addTrayCeiling(group, { x: 2.9, z: 1.1, y: FLOOR_HEIGHT, w: 5.7, d: 4.9 });
  addPointLight(group, 2.9, FLOOR_HEIGHT - 0.6, 1.1, 0xffcb8c, 2.2, 11.5);

  // Interlocking dual-ring LED chandelier
  const chGroup = new THREE.Group();
  chGroup.position.set(2.9, FLOOR_HEIGHT - 0.5, 1.1);
  group.add(chGroup);
  const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, 0.52, 10), mats.blackMetal);
  rod.position.y = 0.26;
  chGroup.add(rod);
  const ring1 = new THREE.Mesh(new THREE.TorusGeometry(0.62, 0.024, 14, 48), mats.ledBright);
  ring1.rotation.x = Math.PI / 2 - 0.14;
  chGroup.add(ring1);
  const ring2 = new THREE.Mesh(new THREE.TorusGeometry(0.42, 0.022, 14, 42), mats.ledBright);
  ring2.rotation.x = Math.PI / 2 + 0.16;
  ring2.position.y = -0.07;
  chGroup.add(ring2);

  // Plush Rounded L-shaped Cream Sectional Sofa (wide 2.4m walk space to TV!)
  addRoundedBox(group, 3.8, 0.018, 2.9, 3.2, 0.009, 1.0, mats.rug, 0.008, { castShadow: false });
  addRoundedBox(group, 1.0, 0.36, 3.3, 5.15, 0.22, 0.95, mats.creamFabric, 0.08, { collide: true });
  addRoundedBox(group, 0.24, 0.72, 3.3, 5.56, 0.42, 0.95, mats.creamFabric, 0.07);
  addRoundedBox(group, 2.4, 0.36, 1.0, 3.55, 0.22, 2.15, mats.creamFabric, 0.08, { collide: true });
  addRoundedBox(group, 2.4, 0.72, 0.24, 3.55, 0.42, 2.56, mats.creamFabric, 0.07);
  [0.15, 0.95, 1.75].forEach((cz) => addRoundedBox(group, 0.18, 0.36, 0.45, 5.28, 0.56, cz, mats.brownThrow, 0.06));

  // Marble coffee table
  addRoundedBox(group, 1.05, 0.07, 1.35, 3.25, 0.38, 0.8, mats.marbleFeature, 0.02);
  addRoundedBox(group, 0.72, 0.33, 0.92, 3.25, 0.17, 0.8, mats.darkWood, 0.02);
  addPlant(group, 3.25, 0.42, 0.9, 0.48);

  // Living TV Wall on West partition (X=-0.08, Z=2.0)
  addTvWall(group, { x: -0.08, baseY: GF_Y, z: 2.0, rotY: Math.PI / 2, width: 3.3 });

  // Framed Mountain Art & Foyer Console + Backlit Mirror (Z=3.65)
  addFramedArt(group, { x: 5.88, y: 1.85, z: -0.8, w: 1.45, h: 0.95, rotY: -Math.PI / 2, style: 'mountains' });
  addRoundedBox(group, 1.05, 0.16, 0.38, 3.75, 0.8, 3.56, mats.taupeCabinet, 0.02);
  addBox(group, 0.96, 0.02, 0.3, 3.75, 0.71, 3.56, mats.ledSoft, { castShadow: false });
  const foyerRing = new THREE.Mesh(new THREE.TorusGeometry(0.45, 0.022, 12, 36), mats.ledWarm);
  foyerRing.position.set(3.75, 1.58, 3.68);
  group.add(foyerRing);
  const foyerMirror = new THREE.Mesh(new THREE.CylinderGeometry(0.43, 0.43, 0.02, 36), mats.mirror);
  foyerMirror.rotation.x = Math.PI / 2;
  foyerMirror.position.set(3.75, 1.58, 3.67);
  group.add(foyerMirror);

  // ========================
  // STAIRCASE & UNDER-STAIR GARDEN (X: -0.2..1.45, Z: -1.4..-5.0)
  // ========================
  addStaircase(group, {
    x: 0.62,
    baseY: GF_Y,
    zStart: -1.4,
    zEnd: -5.0,
    width: 1.45,
    targetHeight: FF_Y
  });
  addBox(group, 0.04, 3.45, 3.6, -0.08, 1.72, -3.2, mats.woodSlat);
  addRoundedBox(group, 1.25, 0.22, 1.95, 0.62, 0.11, -3.9, mats.terraceTile, 0.02);
  addPlant(group, 0.62, 0.22, -4.3, 0.85);
  addPlant(group, 0.62, 0.22, -3.5, 0.75);
  addPointLight(group, 0.62, 2.4, -3.1, 0xffcb8c, 1.4, 7.5);

  // ========================
  // KITCHEN & DINING (X: 1.6..6.0, Z: -6.8..-1.6) — SPACIOUS!
  // ========================
  addTrayCeiling(group, { x: 3.8, z: -4.2, y: FLOOR_HEIGHT, w: 4.1, d: 4.7 });
  addPointLight(group, 3.8, FLOOR_HEIGHT - 0.6, -4.2, 0xffcf92, 2.1, 10.0);

  // Dining Table + 6 Chairs (Z = -2.65, X = 3.7)
  addRoundedBox(group, 2.0, 0.06, 1.08, 3.7, 0.76, -2.65, mats.woodDoor, 0.015, { collide: true });
  [[-0.78, -0.38], [0.78, -0.38], [-0.78, 0.38], [0.78, 0.38]].forEach(([lx, lz]) => {
    addBox(group, 0.07, 0.74, 0.07, 3.7 + lx, 0.37, -2.65 + lz, mats.darkWood);
  });
  const chairSpots = [
    [3.15, -3.35, 0], [4.25, -3.35, 0],
    [3.15, -1.95, Math.PI], [4.25, -1.95, Math.PI],
    [2.45, -2.65, Math.PI / 2], [4.95, -2.65, -Math.PI / 2]
  ];
  chairSpots.forEach(([cx, cz, ry]) => {
    const cg = new THREE.Group();
    cg.position.set(cx, 0, cz);
    cg.rotation.y = ry;
    group.add(cg);
    addRoundedBox(cg, 0.46, 0.08, 0.46, 0, 0.46, 0, mats.beigeFabric, 0.025);
    addRoundedBox(cg, 0.46, 0.44, 0.08, 0, 0.69, -0.19, mats.beigeFabric, 0.03);
    [[-0.18, -0.18], [0.18, -0.18], [-0.18, 0.18], [0.18, 0.18]].forEach(([lx, lz]) => {
      addBox(cg, 0.04, 0.44, 0.04, lx, 0.22, lz, mats.darkWood);
    });
  });

  // Linear dining pendant light bar
  addRoundedBox(group, 1.65, 0.045, 0.07, 3.7, 2.4, -2.65, mats.blackMetal, 0.01);
  addBox(group, 1.58, 0.02, 0.05, 3.7, 2.37, -2.65, mats.ledBright, { castShadow: false });
  addBox(group, 0.015, 1.1, 0.015, 3.1, 2.95, -2.65, mats.blackMetal);
  addBox(group, 0.015, 1.1, 0.015, 4.3, 2.95, -2.65, mats.blackMetal);

  // Kitchen Island + 2 Bar Stools (Z = -4.4, X = 3.55)
  addRoundedBox(group, 1.95, 0.88, 0.88, 3.55, 0.44, -4.45, mats.woodSlat, 0.02, { collide: true });
  addRoundedBox(group, 2.02, 0.06, 0.94, 3.55, 0.91, -4.45, mats.quartzCounter, 0.015);
  addBox(group, 1.85, 0.02, 0.03, 3.55, 0.86, -4.0, mats.ledWarm, { castShadow: false });
  [3.05, 4.05].forEach((sx) => {
    const seat = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.18, 0.07, 20), mats.beigeFabric);
    seat.position.set(sx, 0.66, -3.82);
    group.add(seat);
    addBox(group, 0.04, 0.64, 0.04, sx - 0.12, 0.32, -3.82, mats.blackMetal);
    addBox(group, 0.04, 0.64, 0.04, sx + 0.12, 0.32, -3.82, mats.blackMetal);
  });

  // Kitchen Counters & Cabinets along East wall (X = 5.55)
  addBox(group, 0.7, 0.88, 2.65, 5.55, 0.44, -5.2, mats.taupeCabinet, { collide: true });
  addBox(group, 0.74, 0.05, 2.7, 5.54, 0.9, -5.2, mats.quartzCounter);
  addRoundedBox(group, 0.52, 0.03, 0.8, 5.52, 0.94, -5.3, mats.blackMetal, 0.01);
  addBox(group, 0.44, 0.95, 0.95, 5.66, 2.6, -5.3, mats.blackMetal);
  addBox(group, 0.44, 0.95, 1.7, 5.68, 2.6, -4.05, mats.taupeCabinet);
  addBox(group, 0.03, 0.025, 2.5, 5.54, 2.1, -5.0, mats.ledWarm, { castShadow: false });
  addRoundedBox(group, 0.78, 2.25, 0.98, 5.48, 1.12, -6.22, mats.stainlessSteel, 0.02, { collide: true });
  addBox(group, 0.68, 2.35, 0.78, 2.05, 1.18, -6.32, mats.taupeCabinet, { collide: true });
  addBox(group, 0.04, 0.5, 0.6, 2.4, 1.4, -6.32, mats.blackMetal);
  addBox(group, 0.04, 0.42, 0.6, 2.4, 1.92, -6.32, mats.blackMetal);
  addFramedArt(group, { x: 5.88, y: 1.85, z: -2.4, w: 0.95, h: 1.15, rotY: -Math.PI / 2, style: 'botanical' });

  // ========================
  // MASTER BEDROOM (X: -6.0..-1.7, Z: -0.6..+3.8) — SPACIOUS!
  // ========================
  addTrayCeiling(group, { x: -3.85, z: 1.6, y: FLOOR_HEIGHT, w: 3.9, d: 4.0 });
  addCeilingFan(group, -3.85, FLOOR_HEIGHT - 0.05, 1.6);
  addPointLight(group, -3.85, FLOOR_HEIGHT - 0.6, 1.6, 0xffcb8c, 1.8, 8.5);

  // Bed against North divider wall (Z = -0.48) facing South (+Z)
  addBedFeatureWall(group, { x: -4.1, baseY: GF_Y, z: -0.48, rotY: 0, w: 3.4, h: 3.3 });
  addBed(group, { x: -4.1, baseY: GF_Y, z: 0.62, rotY: 0, throwMat: mats.brownThrow });

  // Smoked-glass backlit Wardrobe + Vanity on South wall (Z = +3.45)
  addBox(group, 1.95, 2.85, 0.62, -2.85, 1.42, 3.38, mats.darkWood, { collide: true });
  addBox(group, 1.9, 2.75, 0.03, -2.85, 1.42, 3.06, mats.smokedGlass, { castShadow: false });
  addBox(group, 1.8, 0.03, 0.45, -2.85, 2.5, 3.25, mats.ledWarm, { castShadow: false });
  addVanity(group, { x: -4.85, baseY: GF_Y, z: 3.68, rotY: Math.PI });
  addFramedArt(group, { x: -1.82, y: 1.85, z: 0.9, w: 1.2, h: 0.88, rotY: -Math.PI / 2, style: 'mountains' });

  // ========================
  // MASTER ATTACHED LUXURY BATHROOM WITH BATHING TUB (X: -6.0..-1.7, Z: -3.2..-0.6)
  // ========================
  addBox(group, 4.1, 3.35, 0.03, -3.85, 1.68, -3.08, mats.bathMarble);
  addBox(group, 4.1, 3.35, 0.03, -3.85, 1.68, -0.72, mats.bathMarble);
  addPointLight(group, -3.85, 3.1, -1.9, 0xffcc88, 1.8, 7.5);

  // Sculpted Hollow Oval Freestanding Bathing Tub (LatheGeometry!)
  const tubPts = [
    new THREE.Vector2(0.0, 0.04),
    new THREE.Vector2(0.38, 0.04),
    new THREE.Vector2(0.46, 0.24),
    new THREE.Vector2(0.48, 0.56),
    new THREE.Vector2(0.43, 0.58),
    new THREE.Vector2(0.4, 0.14),
    new THREE.Vector2(0.0, 0.14)
  ];
  const tubGroup = new THREE.Group();
  tubGroup.position.set(-3.75, 0, -2.42);
  tubGroup.scale.set(1.75, 1, 0.95);
  group.add(tubGroup);

  const tubShell = new THREE.Mesh(new THREE.LatheGeometry(tubPts, 36), mats.ceramicWhite);
  tubShell.castShadow = true;
  tubShell.receiveShadow = true;
  tubGroup.add(tubShell);

  const tubWater = new THREE.Mesh(new THREE.CylinderGeometry(0.4, 0.36, 0.02, 32), mats.bathWater);
  tubWater.position.y = 0.42;
  tubGroup.add(tubWater);

  const tubGlow = new THREE.Mesh(new THREE.TorusGeometry(0.42, 0.018, 10, 36), mats.ledWarm);
  tubGlow.rotation.x = Math.PI / 2;
  tubGlow.position.y = 0.02;
  tubGroup.add(tubGlow);

  // Black floor-standing tub faucet
  addBox(group, 0.04, 0.88, 0.04, -2.75, 0.44, -2.42, mats.blackMetal);
  addBox(group, 0.24, 0.04, 0.04, -2.86, 0.86, -2.42, mats.blackMetal);

  // Walk-in Glass Rain Shower (West end, X=-5.88..-4.65)
  addBox(group, 0.03, 2.5, 2.4, -4.65, 1.25, -1.9, mats.glass, { castShadow: false });
  addBox(group, 0.05, 2.5, 0.05, -4.65, 1.25, -0.75, mats.blackMetal);
  addBox(group, 0.05, 2.5, 0.05, -4.65, 1.25, -3.05, mats.blackMetal);
  const rainHead = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, 0.03, 22), mats.blackMetal);
  rainHead.position.set(-5.3, 2.6, -1.9);
  group.add(rainHead);

  // Floating Vanity + Backlit Mirror + Wall-hung Toilet
  addRoundedBox(group, 1.45, 0.36, 0.48, -3.65, 0.68, -0.98, mats.woodSlat, 0.015);
  addRoundedBox(group, 1.48, 0.06, 0.5, -3.65, 0.88, -0.98, mats.quartzCounter, 0.015);
  addRoundedBox(group, 0.58, 0.14, 0.38, -3.65, 0.98, -0.98, mats.ceramicWhite, 0.04);
  addBox(group, 1.35, 0.02, 0.35, -3.65, 0.48, -0.98, mats.ledWarm, { castShadow: false });
  addRoundedBox(group, 1.1, 0.75, 0.03, -3.65, 1.62, -0.76, mats.mirror, 0.06);
  addRoundedBox(group, 1.16, 0.81, 0.02, -3.65, 1.62, -0.77, mats.ledWarm, 0.06, { castShadow: false });
  addRoundedBox(group, 0.38, 0.32, 0.54, -2.05, 0.35, -2.75, mats.ceramicWhite, 0.06);

  // ========================
  // BEDROOM 2 (X: -6.0..-1.7, Z: -6.8..-3.2) — SPACIOUS!
  // ========================
  addTrayCeiling(group, { x: -3.85, z: -5.0, y: FLOOR_HEIGHT, w: 3.9, d: 3.3 });
  addCeilingFan(group, -3.85, FLOOR_HEIGHT - 0.05, -5.0);
  addPointLight(group, -3.85, FLOOR_HEIGHT - 0.6, -5.0, 0xffcb8c, 1.7, 8.0);

  addBedFeatureWall(group, { x: -3.85, baseY: GF_Y, z: -3.32, rotY: Math.PI, w: 3.9, h: 3.3 });
  addBed(group, { x: -3.85, baseY: GF_Y, z: -4.4, rotY: Math.PI, throwMat: mats.oliveFabric });

  addBox(group, 1.65, 2.85, 0.58, -2.6, 1.42, -6.42, mats.taupeCabinet, { collide: true });
  addVanity(group, { x: -4.95, baseY: GF_Y, z: -6.68, rotY: 0 });
  addFramedArt(group, { x: -1.82, y: 1.85, z: -5.4, w: 1.15, h: 0.88, rotY: -Math.PI / 2, style: 'botanical' });
}
