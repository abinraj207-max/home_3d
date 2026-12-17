import * as THREE from 'three';
import { FF_Y, ROOF_Y, PLOT } from './layout.js';

export function buildExterior(ctx, { exteriorGroup, roofGroup }) {
  const { mats, addBox, addRoundedBox, addGate, addPlant, addPointLight } = ctx;

  // Main lawn / ground plane
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(52, 52), mats.grass);
  ground.rotation.x = -Math.PI / 2;
  ground.position.y = -0.05;
  ground.receiveShadow = true;
  exteriorGroup.add(ground);

  // Asphalt Road & Curb outside 6-Cent Front Compound Wall (Z: +9.0..+14.5)
  addBox(exteriorGroup, 24, 0.06, 4.6, 0, -0.06, 11.75, mats.asphalt, { castShadow: false });
  addBox(exteriorGroup, 24, 0.1, 0.45, 0, -0.02, 9.28, mats.terraceTile, { castShadow: false });

  // Paved Driveway & Front Entrance Walkway inside Plot
  addBox(exteriorGroup, 5.4, 0.06, 5.4, -3.2, -0.02, 6.35, mats.drivewayPaver);
  addBox(exteriorGroup, 3.0, 0.06, 3.2, 1.4, -0.02, 7.3, mats.drivewayPaver);

  // Stepping stones in front right lawn & side setbacks
  for (let i = 0; i < 4; i++) {
    addRoundedBox(exteriorGroup, 0.78, 0.05, 0.56, 3.5 + i * 0.92, -0.015, 6.1, mats.terraceTile, 0.015);
  }
  for (let i = 0; i < 10; i++) {
    addRoundedBox(exteriorGroup, 0.58, 0.04, 0.78, 6.6, -0.02, 4.8 - i * 1.32, mats.terraceTile, 0.015);
    addRoundedBox(exteriorGroup, 0.58, 0.04, 0.78, -6.6, -0.02, 4.0 - i * 1.32, mats.terraceTile, 0.015);
  }

  // Front Entrance Steps & Porch Landing
  addRoundedBox(exteriorGroup, 3.2, 0.16, 1.65, 1.4, 0.06, 4.62, mats.terraceTile, 0.02);
  addRoundedBox(exteriorGroup, 3.2, 0.08, 0.48, 1.4, 0.02, 5.6, mats.terraceTile, 0.015);
  addBox(exteriorGroup, 3.1, 0.02, 0.03, 1.4, 0.12, 5.43, mats.ledWarm, { castShadow: false });
  addBox(exteriorGroup, 3.1, 0.02, 0.03, 1.4, 0.05, 5.82, mats.ledWarm, { castShadow: false });

  // Rear Patio Slab (outside Kitchen/Dining sliding doors)
  addRoundedBox(exteriorGroup, 7.8, 0.1, 1.55, 2.0, 0.02, -7.58, mats.terraceTile, 0.02);
  addRoundedBox(exteriorGroup, 0.58, 0.45, 0.58, 1.0, 0.25, -7.45, mats.beigeFabric, 0.12);
  addRoundedBox(exteriorGroup, 0.58, 0.45, 0.58, 1.9, 0.25, -7.45, mats.beigeFabric, 0.12);

  // Carport Side Stone Wall & Front Corner Column (X: -6.0..-0.4, Z: +3.8..+7.5)
  addBox(exteriorGroup, 0.28, FF_Y, 3.8, -6.0, FF_Y / 2, 5.65, mats.stoneCladding, { collide: true });
  addBox(exteriorGroup, 0.46, FF_Y, 0.46, -0.45, FF_Y / 2, 7.3, mats.stoneCladding, { collide: true });
  // Carport Ceiling Slab & Recessed Linear LEDs
  addBox(exteriorGroup, 5.9, 0.28, 3.9, -3.2, FF_Y - 0.14, 5.65, mats.exteriorWall);
  addBox(exteriorGroup, 4.9, 0.03, 0.04, -3.2, FF_Y - 0.29, 4.85, mats.ledWarm, { castShadow: false });
  addBox(exteriorGroup, 4.9, 0.03, 0.04, -3.2, FF_Y - 0.29, 6.45, mats.ledWarm, { castShadow: false });
  addPointLight(exteriorGroup, -3.2, FF_Y - 0.55, 5.65, 0xffca88, 1.4, 8.5);

  // Sculpted Modern SUV parked in Carport
  buildSculptedSUV(exteriorGroup, -3.25, 0.02, 5.65);

  // Front-Right Architectural Stone Cladding Tower + Planter Box
  addBox(exteriorGroup, 1.35, ROOF_Y + 0.9, 1.2, 5.42, (ROOF_Y + 0.9) / 2, 3.45, mats.stoneCladding);
  addBox(exteriorGroup, 2.9, 0.48, 1.15, 4.55, 0.24, 4.6, mats.exteriorWall, { collide: true });
  addBox(exteriorGroup, 2.7, 0.08, 0.95, 4.55, 0.45, 4.6, mats.soil);
  addPlant(exteriorGroup, 3.6, 0.48, 4.6, 1.15);
  addPlant(exteriorGroup, 4.55, 0.48, 4.6, 1.35);
  addPlant(exteriorGroup, 5.45, 0.48, 4.6, 1.05);

  // Side Exterior Stone Accent Towers
  addBox(exteriorGroup, 0.24, ROOF_Y + 0.65, 1.4, 6.12, (ROOF_Y + 0.65) / 2, -2.5, mats.stoneCladding);
  addBox(exteriorGroup, 0.24, ROOF_Y + 0.65, 1.4, -6.12, (ROOF_Y + 0.65) / 2, -2.2, mats.stoneCladding);

  // Exterior Architectural Wall Sconces
  const sconcePositions = [
    [5.42, 2.3, 4.1],
    [5.42, 5.5, 4.1],
    [6.14, 2.3, 0.5],
    [6.14, 2.3, -4.8],
    [-6.14, 2.3, 0.5],
    [-6.14, 2.3, -4.8],
    [0.5, 2.3, -6.92],
    [5.2, 2.3, -6.92]
  ];
  sconcePositions.forEach(([sx, sy, sz]) => {
    addRoundedBox(exteriorGroup, 0.1, 0.24, 0.1, sx, sy, sz, mats.blackMetal, 0.015);
    addBox(exteriorGroup, 0.08, 0.04, 0.08, sx, sy + 0.13, sz, mats.ledWarm, { castShadow: false });
    addBox(exteriorGroup, 0.08, 0.04, 0.08, sx, sy - 0.13, sz, mats.ledWarm, { castShadow: false });
  });

  // ========================
  // 6.0-CENT COMPOUND WALL & INTERACTIVE GATES
  // ========================
  const wallH = 1.65;
  const wallLenZ = PLOT.maxZ - PLOT.minZ; // 17.6m
  const midZ = (PLOT.maxZ + PLOT.minZ) / 2;

  // Left, Right, Rear Compound Walls with stone coping cap
  addBox(exteriorGroup, 0.22, wallH, wallLenZ, PLOT.minX, wallH / 2, midZ, mats.exteriorWall, { collide: true });
  addBox(exteriorGroup, 0.28, 0.08, wallLenZ + 0.1, PLOT.minX, wallH + 0.04, midZ, mats.stoneCladding);

  addBox(exteriorGroup, 0.22, wallH, wallLenZ, PLOT.maxX, wallH / 2, midZ, mats.exteriorWall, { collide: true });
  addBox(exteriorGroup, 0.28, 0.08, wallLenZ + 0.1, PLOT.maxX, wallH + 0.04, midZ, mats.stoneCladding);

  addBox(exteriorGroup, PLOT.maxX - PLOT.minX, wallH, 0.22, 0, wallH / 2, PLOT.minZ, mats.exteriorWall, { collide: true });
  addBox(exteriorGroup, PLOT.maxX - PLOT.minX + 0.2, 0.08, 0.28, 0, wallH + 0.04, PLOT.minZ, mats.stoneCladding);

  // Front Compound Wall Segments (Z = PLOT.maxZ = +9.0):
  // Left corner pillar (-7.2..-5.85), Main Driveway Gate (-5.5..-0.9), Center Gate Pillar (-0.9..-0.3) ->Wait:
  // Driveway Gate: X = -3.25 (width 4.5 -> -5.5 to -1.0)
  // Center Stone Pier: X = -0.5 to +0.5? Let's make Pedestrian Gate at X = +1.4 (width 1.4 -> +0.7 to +2.1)
  // Right Front Wall: X = +2.35 to +7.2
  addBox(exteriorGroup, 1.45, wallH, 0.22, -6.48, wallH / 2, PLOT.maxZ, mats.exteriorWall, { collide: true });
  addBox(exteriorGroup, 1.4, wallH, 0.22, -0.1, wallH / 2, PLOT.maxZ, mats.exteriorWall, { collide: true });
  addBox(exteriorGroup, 4.95, wallH, 0.22, 4.72, wallH / 2, PLOT.maxZ, mats.exteriorWall, { collide: true });
  addBox(exteriorGroup, 5.0, 0.08, 0.28, 4.72, wallH + 0.04, PLOT.maxZ, mats.stoneCladding);

  // Architectural Stone Gate Pillars + Warm Pillar Lamps
  [
    [-5.65, PLOT.maxZ],
    [-0.9, PLOT.maxZ],
    [0.6, PLOT.maxZ],
    [2.2, PLOT.maxZ],
    [7.2, PLOT.maxZ],
    [-7.2, PLOT.maxZ]
  ].forEach(([px, pz]) => {
    addBox(exteriorGroup, 0.42, wallH + 0.35, 0.42, px, (wallH + 0.35) / 2, pz, mats.stoneCladding, { collide: true });
    addBox(exteriorGroup, 0.48, 0.08, 0.48, px, wallH + 0.39, pz, mats.blackMetal);
    addBox(exteriorGroup, 0.26, 0.14, 0.26, px, wallH + 0.5, pz, mats.ledWarm, { castShadow: false });
  });
  addPointLight(exteriorGroup, -0.15, 2.3, PLOT.maxZ, 0xffca88, 1.1, 7.0);

  // Interactive Main Driveway Sliding Gate & Pedestrian Front Gate
  addGate(exteriorGroup, {
    id: 'main_driveway_gate',
    label: 'Main Driveway Gate',
    x: -3.28,
    z: PLOT.maxZ,
    width: 4.35,
    height: 1.65,
    type: 'sliding'
  });
  addGate(exteriorGroup, {
    id: 'pedestrian_gate',
    label: 'Front Pedestrian Gate',
    x: 1.4,
    z: PLOT.maxZ,
    width: 1.25,
    height: 1.65,
    type: 'hinged'
  });

  // Tropical Palm Trees & Garden Landscaping (1.5 Cent Setback)
  const palmSpots = [
    [-6.6, 8.1, 1.15],
    [6.5, 8.1, 1.25],
    [6.6, 1.5, 1.05],
    [-6.6, -7.8, 1.2],
    [6.5, -7.8, 1.15],
    [-2.5, -7.9, 1.05]
  ];
  palmSpots.forEach(([px, pz, sc]) => buildOrganicPalmTree(exteriorGroup, px, 0, pz, sc));

  const shrubSpots = [
    [3.2, 8.3], [4.5, 8.3], [5.8, 8.3],
    [6.6, 3.8], [6.6, -1.2], [6.6, -5.4],
    [-6.6, 2.2], [-6.6, -1.5], [-6.6, -5.5],
    [-1.2, -7.8], [5.7, -7.8]
  ];
  shrubSpots.forEach(([sx, sz]) => addPlant(exteriorGroup, sx, -0.02, sz, 1.2, mats.stoneCladding));

  // Roof Structure (in roofGroup for Cutaway toggles)
  addBox(roofGroup, 12.4, 0.28, 8.2, 0, ROOF_Y + 0.14, -1.1, mats.exteriorWall);
  addBox(roofGroup, 12.4, 0.45, 0.2, 0, ROOF_Y + 0.5, -5.1, mats.exteriorWall);
  addBox(roofGroup, 0.2, 0.45, 8.2, -6.1, ROOF_Y + 0.5, -1.1, mats.exteriorWall);
  addBox(roofGroup, 0.2, 0.45, 8.2, 6.1, ROOF_Y + 0.5, -1.1, mats.exteriorWall);
  // Rear GF Roof Overhang (over Kitchen/Bed2 where First Floor doesn't extend)
  addBox(roofGroup, 12.2, 0.22, 1.9, 0, FF_Y - 0.11, -5.9, mats.exteriorWall);
  // Front Balcony Floating Canopy + Warm Wood-Slat Soffit
  addBox(roofGroup, 11.4, 0.22, 2.5, -0.35, ROOF_Y + 0.11, 4.05, mats.exteriorWall);
  addBox(roofGroup, 11.0, 0.04, 2.2, -0.35, ROOF_Y - 0.02, 4.05, mats.woodSlat, { castShadow: false });
  addPointLight(roofGroup, -2.0, ROOF_Y - 0.45, 4.05, 0xffca88, 1.2, 8.0);
  addPointLight(roofGroup, 2.2, ROOF_Y - 0.45, 4.05, 0xffca88, 1.2, 8.0);

  function buildSculptedSUV(parent, x, y, z) {
    const car = new THREE.Group();
    car.position.set(x, y, z);
    parent.add(car);

    // Side profile extruded for smooth automotive silhouette
    const shape = new THREE.Shape();
    shape.moveTo(-2.15, 0.28);
    shape.lineTo(2.15, 0.28);
    shape.quadraticCurveTo(2.26, 0.48, 2.16, 0.78);
    shape.lineTo(1.25, 0.92); // Hood
    shape.lineTo(0.45, 1.46); // Windshield slope
    shape.lineTo(-1.35, 1.46); // Roofline
    shape.quadraticCurveTo(-2.05, 1.38, -2.18, 0.88); // Rear hatch
    shape.lineTo(-2.22, 0.4);
    shape.closePath();

    const bodyGeo = new THREE.ExtrudeGeometry(shape, {
      depth: 1.78,
      bevelEnabled: true,
      bevelThickness: 0.1,
      bevelSize: 0.08,
      bevelSegments: 4
    });
    bodyGeo.translate(0, 0, -0.89);
    const body = new THREE.Mesh(bodyGeo, mats.carPaint);
    body.rotation.y = -Math.PI / 2;
    body.castShadow = true;
    car.add(body);

    // Tinted cabin windows
    const glass = new THREE.Mesh(new THREE.BoxGeometry(1.74, 0.44, 2.25), mats.smokedGlass);
    glass.position.set(0, 1.22, -0.22);
    car.add(glass);

    // Front grille & LED lightbar
    addRoundedBox(car, 1.2, 0.22, 0.08, 0, 0.56, 2.25, mats.blackMetal, 0.02);
    addBox(car, 1.65, 0.05, 0.04, 0, 0.76, 2.25, mats.headlight, { castShadow: false });

    // 4 Alloy Wheels
    const tireGeo = new THREE.CylinderGeometry(0.36, 0.36, 0.25, 24);
    const rimGeo = new THREE.CylinderGeometry(0.22, 0.22, 0.27, 16);
    [[-0.94, 0.36, 1.35], [0.94, 0.36, 1.35], [-0.94, 0.36, -1.35], [0.94, 0.36, -1.35]].forEach(([wx, wy, wz]) => {
      const tire = new THREE.Mesh(tireGeo, mats.blackMetal);
      tire.rotation.z = Math.PI / 2;
      tire.position.set(wx, wy, wz);
      tire.castShadow = true;
      car.add(tire);
      const rim = new THREE.Mesh(rimGeo, mats.chromeMetal);
      rim.rotation.z = Math.PI / 2;
      rim.position.set(wx, wy, wz);
      car.add(rim);
    });
  }

  function buildOrganicPalmTree(parent, x, y, z, scale) {
    const g = new THREE.Group();
    g.position.set(x, y, z);
    g.scale.setScalar(scale);
    parent.add(g);

    // Curved palm trunk via TubeGeometry
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 0, 0),
      new THREE.Vector3(0.08, 1.2, 0.05),
      new THREE.Vector3(0.18, 2.4, -0.04),
      new THREE.Vector3(0.1, 3.7, 0.02)
    ]);
    const trunk = new THREE.Mesh(new THREE.TubeGeometry(curve, 14, 0.11, 10, false), mats.darkWood);
    trunk.castShadow = true;
    g.add(trunk);

    const frondShape = new THREE.Shape();
    frondShape.moveTo(0, 0);
    frondShape.quadraticCurveTo(0.22, 0.9, 0.04, 1.85);
    frondShape.quadraticCurveTo(-0.18, 0.9, 0, 0);
    const frondGeo = new THREE.ShapeGeometry(frondShape, 10);

    for (let i = 0; i < 10; i++) {
      const ang = (i / 10) * Math.PI * 2;
      const frondGroup = new THREE.Group();
      frondGroup.position.set(0.1, 3.68, 0.02);
      frondGroup.rotation.y = ang;
      frondGroup.rotation.x = 0.85 + (i % 2) * 0.35;
      const frond = new THREE.Mesh(frondGeo, i % 2 === 0 ? mats.leafGreen : mats.leafBright);
      frond.castShadow = true;
      frondGroup.add(frond);
      g.add(frondGroup);
    }
  }
}
