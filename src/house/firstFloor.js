import * as THREE from 'three';
import { FF_Y, FLOOR_HEIGHT, SLAB_THICKNESS } from './layout.js';

export function buildFirstFloor(ctx, group) {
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
    addBed,
    addBedFeatureWall,
    addTvWall,
    addCeilingFan
  } = ctx;

  const slabY = FF_Y - SLAB_THICKNESS / 2;

  // ========================
  // FIRST FLOOR SLABS (open stairwell at X: -0.2..1.45, Z: -4.4..-1.3)
  // ========================
  // Left Wing slab (1F Bedroom + Walk-in + Bath): X -6.0..-0.2, Z -5.2..2.8
  addBox(group, 5.8, SLAB_THICKNESS, 8.0, -3.1, slabY, -1.2, mats.marbleFloor, { collide: true, castShadow: false });
  // Stair Upper Landing: X -0.2..2.3, Z -5.2..-4.4
  addBox(group, 2.5, SLAB_THICKNESS, 0.85, 1.05, slabY, -4.8, mats.marbleFloor, { collide: true, castShadow: false });
  // East Gallery beside stairwell: X 1.45..2.3, Z -4.4..-1.3
  addBox(group, 0.85, SLAB_THICKNESS, 3.1, 1.88, slabY, -2.85, mats.marbleFloor, { collide: true, castShadow: false });
  // Lobby slab: X -0.2..2.3, Z -1.3..2.8
  addBox(group, 2.5, SLAB_THICKNESS, 4.1, 1.05, slabY, 0.75, mats.marbleFloor, { collide: true, castShadow: false });
  // Open Terrace slab: X 2.3..6.0, Z -5.2..2.8
  addBox(group, 3.7, SLAB_THICKNESS, 8.0, 4.15, slabY, -1.2, mats.terraceTile, { collide: true, castShadow: false });
  // Front Balcony / Sit-out slab: X -6.0..6.0, Z 2.8..5.2
  addBox(group, 12.0, SLAB_THICKNESS, 2.4, 0, slabY, 4.0, mats.terraceTile, { collide: true, castShadow: false });

  // Stairwell guard glass railing
  addBox(group, 0.03, 0.98, 3.1, 1.44, FF_Y + 0.49, -2.85, mats.glass, { castShadow: false });
  addRoundedBox(group, 0.05, 0.05, 3.15, 1.44, FF_Y + 0.99, -2.85, mats.blackMetal, 0.01, { collide: true });
  addBox(group, 1.65, 0.98, 0.03, 0.62, FF_Y + 0.49, -1.3, mats.glass, { castShadow: false });
  addRoundedBox(group, 1.65, 0.05, 0.05, 0.62, FF_Y + 0.99, -1.3, mats.blackMetal, 0.01, { collide: true });

  // ========================
  // ENCLOSED STRUCTURE WALLS (X: -6.0..2.3, Z: -5.2..2.8)
  // ========================
  addWall(group, -6.0, 2.8, 2.3, 2.8, FF_Y, FLOOR_HEIGHT, mats.exteriorWall, [
    { offset: 3.0, width: 2.5, bottom: 0, top: 2.6 },
    { offset: 7.05, width: 2.1, bottom: 0, top: 2.6 }
  ]);
  addSlidingDoor(group, {
    id: 'ff_bed_balcony_door',
    label: '1F Bedroom Balcony Door',
    x: -3.0,
    z: 2.8,
    baseY: FF_Y,
    width: 2.5,
    height: 2.6,
    axis: 'x',
    slideDir: 1
  });
  addSlidingDoor(group, {
    id: 'ff_lobby_balcony_door',
    label: '1F Lobby Balcony Door',
    x: 1.05,
    z: 2.8,
    baseY: FF_Y,
    width: 2.1,
    height: 2.6,
    axis: 'x',
    slideDir: -1
  });

  // Rear Wall (Z = -5.2, X: -6.0..2.3, length 8.3m)
  addWall(group, -6.0, -5.2, 2.3, -5.2, FF_Y, FLOOR_HEIGHT, mats.exteriorWall, [
    { offset: 1.8, width: 1.6, bottom: 1.2, top: 2.5 },
    { offset: 7.0, width: 1.3, bottom: 0.45, top: 2.55 }
  ]);
  addWindow(group, { x: -4.2, z: -5.2, baseY: FF_Y + 1.2, width: 1.6, height: 1.3, axis: 'x', withCanopy: true });
  addWindow(group, { x: 1.0, z: -5.2, baseY: FF_Y + 0.45, width: 1.3, height: 2.1, axis: 'x', withCanopy: true });

  // West Exterior Wall (X = -6.0, Z: -5.2..2.8, length 8.0m)
  addWall(group, -6.0, -5.2, -6.0, 2.8, FF_Y, FLOOR_HEIGHT, mats.exteriorWall, [
    { offset: 1.4, width: 1.2, bottom: 1.5, top: 2.55 },
    { offset: 5.6, width: 2.5, bottom: 0.35, top: 2.6 }
  ]);
  addWindow(group, { x: -6.0, z: -3.8, baseY: FF_Y + 1.5, width: 1.2, height: 1.05, axis: 'z', withCanopy: true });
  addWindow(group, { x: -6.0, z: 0.4, baseY: FF_Y + 0.35, width: 2.5, height: 2.25, axis: 'z', withCanopy: true, curtains: true });

  // East Wall separating Lobby/Stairs from Open Terrace (X = +2.3, Z: -5.2..2.8)
  addWall(group, 2.3, -5.2, 2.3, 2.8, FF_Y, FLOOR_HEIGHT, mats.exteriorWall, [
    { offset: 6.3, width: 2.4, bottom: 0, top: 2.6 }
  ]);
  addSlidingDoor(group, {
    id: 'ff_terrace_door',
    label: 'Open Terrace Sliding Door',
    x: 2.3,
    z: 1.1,
    baseY: FF_Y,
    width: 2.4,
    height: 2.6,
    axis: 'z',
    slideDir: 1
  });

  // ========================
  // INTERIOR PARTITIONS (1F)
  // ========================
  addWall(group, -0.2, -5.2, -0.2, 2.8, FF_Y, FLOOR_HEIGHT, mats.interiorWall, [
    { offset: 6.8, width: 1.0, bottom: 0, top: 2.35 }
  ]);
  addHingedDoor(group, {
    id: 'ff_bed_door',
    label: '1F Bedroom Door',
    x: -0.2,
    z: 1.6,
    baseY: FF_Y,
    width: 1.0,
    axis: 'z',
    swingDir: 1
  });

  addWall(group, -6.0, -2.4, -0.2, -2.4, FF_Y, FLOOR_HEIGHT, mats.interiorWall, [
    { offset: 4.55, width: 1.1, bottom: 0, top: 2.35 }
  ]);
  addWall(group, -2.5, -5.2, -2.5, -2.4, FF_Y, FLOOR_HEIGHT, mats.interiorWall, [
    { offset: 1.35, width: 0.9, bottom: 0, top: 2.35 }
  ]);
  addHingedDoor(group, {
    id: 'ff_bath_door',
    label: '1F Bathroom Door',
    x: -2.5,
    z: -3.85,
    baseY: FF_Y,
    width: 0.9,
    axis: 'z',
    swingDir: -1
  });

  // ========================
  // 1F LOBBY (X: -0.2..2.3, Z: -1.3..2.8)
  // ========================
  addTrayCeiling(group, { x: 1.05, z: 0.75, y: FF_Y + FLOOR_HEIGHT, w: 2.2, d: 3.5, inset: 0.3 });
  addPointLight(group, 1.05, FF_Y + FLOOR_HEIGHT - 0.6, 0.75, 0xffcb8c, 1.8, 8.5);
  const lobbyRug = new THREE.Mesh(new THREE.CylinderGeometry(0.92, 0.92, 0.015, 32), mats.rug);
  lobbyRug.position.set(1.05, FF_Y + 0.01, 0.85);
  group.add(lobbyRug);
  const lobbyTable = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.38, 0.44, 24), mats.woodDoor);
  lobbyTable.position.set(1.05, FF_Y + 0.23, 0.85);
  lobbyTable.castShadow = true;
  group.add(lobbyTable);
  addPlant(group, 1.05, FF_Y + 0.45, 0.85, 0.48);
  addPlant(group, 0.2, FF_Y, -1.0, 0.88);
  addPlant(group, 0.2, FF_Y, -1.8, 0.78);

  // ========================
  // 1F BEDROOM (X: -6.0..-0.2, Z: -2.4..2.8) — SPACIOUS!
  // ========================
  addTrayCeiling(group, { x: -3.1, z: 0.2, y: FF_Y + FLOOR_HEIGHT, w: 5.1, d: 4.6 });
  addCeilingFan(group, -3.1, FF_Y + FLOOR_HEIGHT - 0.05, 0.2);
  addPointLight(group, -3.1, FF_Y + FLOOR_HEIGHT - 0.6, 0.2, 0xffcb8c, 2.0, 9.5);

  addBedFeatureWall(group, { x: -3.85, baseY: FF_Y, z: -2.28, rotY: 0, w: 3.9, h: 3.3 });
  addBed(group, { x: -3.85, baseY: FF_Y, z: -1.15, rotY: 0, throwMat: mats.oliveFabric });
  addTvWall(group, { x: -0.35, baseY: FF_Y, z: -0.45, rotY: -Math.PI / 2, width: 2.7 });

  // Cozy Reading Nook
  const nookRug = new THREE.Mesh(new THREE.CylinderGeometry(0.95, 0.95, 0.015, 28), mats.rug);
  nookRug.position.set(-4.85, FF_Y + 0.01, 1.7);
  group.add(nookRug);
  const nookTable = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.28, 0.45, 20), mats.darkWood);
  nookTable.position.set(-4.85, FF_Y + 0.23, 1.7);
  group.add(nookTable);
  [[-5.35, 1.15, 0.6], [-4.35, 2.2, -2.4]].forEach(([ax, az, ary]) => {
    const ag = new THREE.Group();
    ag.position.set(ax, FF_Y, az);
    ag.rotation.y = ary;
    group.add(ag);
    addRoundedBox(ag, 0.64, 0.36, 0.64, 0, 0.24, 0, mats.creamFabric, 0.08);
    addRoundedBox(ag, 0.64, 0.44, 0.16, 0, 0.54, -0.24, mats.creamFabric, 0.06);
  });

  // Walk-in Closet (X: -2.5..-0.2, Z: -5.2..-2.4)
  addBox(group, 1.95, 2.75, 0.48, -1.35, FF_Y + 1.38, -4.85, mats.darkWood);
  addBox(group, 1.85, 0.025, 0.35, -1.35, FF_Y + 2.45, -4.8, mats.ledWarm, { castShadow: false });
  addPointLight(group, -1.35, FF_Y + 2.9, -3.8, 0xffcb8c, 1.3, 5.5);

  // 1F Attached Bath (X: -6.0..-2.5, Z: -5.2..-2.4)
  addBox(group, 3.3, 3.25, 0.03, -4.25, FF_Y + 1.62, -5.06, mats.bathMarble);
  addBox(group, 0.03, 2.45, 1.25, -4.45, FF_Y + 1.22, -4.45, mats.glass, { castShadow: false });
  addRoundedBox(group, 1.25, 0.36, 0.48, -3.3, FF_Y + 0.68, -4.85, mats.woodSlat, 0.015);
  addRoundedBox(group, 1.0, 0.72, 0.03, -3.3, FF_Y + 1.56, -5.03, mats.mirror, 0.05);
  addRoundedBox(group, 0.38, 0.32, 0.54, -3.7, FF_Y + 0.35, -2.85, mats.ceramicWhite, 0.06);
  addPointLight(group, -4.25, FF_Y + 2.9, -3.8, 0xffcb8c, 1.4, 6.5);

  // ========================
  // OPEN TERRACE (X: 2.3..6.0, Z: -5.2..2.8)
  // ========================
  addBox(group, 3.7, 1.05, 0.18, 4.15, FF_Y + 0.52, -5.1, mats.exteriorWall, { collide: true });
  addBox(group, 0.18, 1.05, 8.0, 5.92, FF_Y + 0.52, -1.2, mats.exteriorWall, { collide: true });
  addWall(group, 2.3, 2.8, 6.0, 2.8, FF_Y, FLOOR_HEIGHT, mats.exteriorWall, [
    { offset: 1.85, width: 2.5, bottom: 0, top: 2.6 }
  ]);
  addSlidingDoor(group, {
    id: 'ff_terrace_balcony_door',
    label: 'Terrace to Balcony Door',
    x: 4.15,
    z: 2.8,
    baseY: FF_Y,
    width: 2.5,
    height: 2.6,
    axis: 'x',
    slideDir: 1
  });

  // Wooden Pergola
  const pergY = FF_Y + 3.05;
  addBox(group, 0.12, 3.05, 0.12, 2.6, FF_Y + 1.52, -2.4, mats.darkWood);
  addBox(group, 0.12, 3.05, 0.12, 5.7, FF_Y + 1.52, -2.4, mats.darkWood);
  addBox(group, 3.3, 0.14, 0.12, 4.15, pergY, -2.4, mats.darkWood);
  addBox(group, 3.3, 0.14, 0.12, 4.15, pergY, -4.9, mats.darkWood);
  for (let i = 0; i < 9; i++) {
    addBox(group, 3.4, 0.08, 0.1, 4.15, pergY + 0.08, -4.8 + i * 0.3, mats.woodDoor);
  }
  addPointLight(group, 4.15, pergY - 0.3, -3.6, 0xffcb8c, 1.5, 8.0);

  // Outdoor L-sofa + coffee table under Pergola
  addRoundedBox(group, 2.35, 0.36, 0.88, 4.4, FF_Y + 0.2, -4.4, mats.creamFabric, 0.08, { collide: true });
  addRoundedBox(group, 0.88, 0.36, 1.9, 5.15, FF_Y + 0.2, -3.55, mats.creamFabric, 0.08, { collide: true });
  addRoundedBox(group, 0.82, 0.35, 0.82, 3.9, FF_Y + 0.18, -3.3, mats.darkWood, 0.03);

  // Outdoor 6-seat Dining Table
  addRoundedBox(group, 1.75, 0.06, 1.04, 4.15, FF_Y + 0.76, -0.5, mats.woodDoor, 0.02, { collide: true });
  [[3.4, -0.9], [4.9, -0.9], [3.4, -0.1], [4.9, -0.1]].forEach(([lx, lz]) => {
    addBox(group, 0.08, 0.74, 0.08, lx, FF_Y + 0.37, lz, mats.darkWood);
  });
  [[3.65, -1.25], [4.65, -1.25], [3.65, 0.25], [4.65, 0.25]].forEach(([cx, cz]) => {
    addRoundedBox(group, 0.46, 0.44, 0.46, cx, FF_Y + 0.22, cz, mats.beigeFabric, 0.06);
  });

  // Illuminated Planter Boxes
  addBox(group, 0.46, 0.36, 6.2, 2.58, FF_Y + 0.18, -1.6, mats.stoneCladding);
  addBox(group, 0.46, 0.36, 6.2, 5.65, FF_Y + 0.18, -1.6, mats.stoneCladding);
  for (let pz = -4.2; pz <= 1.2; pz += 1.3) {
    addPlant(group, 2.58, FF_Y + 0.36, pz, 0.75);
    addPlant(group, 5.65, FF_Y + 0.36, pz, 0.75);
  }

  // ========================
  // FRONT BALCONY / SIT-OUT (X: -6.0..6.0, Z: 2.8..5.2)
  // ========================
  addBox(group, 11.9, 0.98, 0.03, 0, FF_Y + 0.51, 5.15, mats.glass, { castShadow: false });
  addRoundedBox(group, 12.0, 0.05, 0.06, 0, FF_Y + 1.01, 5.15, mats.blackMetal, 0.01, { collide: true });
  addBox(group, 0.03, 0.98, 2.35, -5.96, FF_Y + 0.51, 3.98, mats.glass, { castShadow: false });
  addRoundedBox(group, 0.06, 0.05, 2.4, -5.96, FF_Y + 1.01, 3.98, mats.blackMetal, 0.01, { collide: true });
  addBox(group, 0.03, 0.98, 2.35, 5.96, FF_Y + 0.51, 3.98, mats.glass, { castShadow: false });
  addRoundedBox(group, 0.06, 0.05, 2.4, 5.96, FF_Y + 1.01, 3.98, mats.blackMetal, 0.01, { collide: true });

  [-0.2, 1.9].forEach((bx) => {
    const lc = new THREE.Mesh(new THREE.CylinderGeometry(0.4, 0.36, 0.44, 20), mats.beigeFabric);
    lc.position.set(bx, FF_Y + 0.24, 4.05);
    lc.castShadow = true;
    group.add(lc);
    const back = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.42, 0.44, 20, 1, true, 0, Math.PI), mats.woodDoor);
    back.position.set(bx, FF_Y + 0.54, 4.05);
    back.rotation.y = Math.PI * 0.5;
    group.add(back);
  });
  const bTable = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.3, 0.44, 20), mats.darkWood);
  bTable.position.set(0.85, FF_Y + 0.22, 4.05);
  group.add(bTable);

  [-5.1, -4.0, -2.1, 3.6, 4.9].forEach((px) => addPlant(group, px, FF_Y, 4.7, 0.75));
}
