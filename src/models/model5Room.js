import * as THREE from 'three';
import { createStriatedGraniteTexture, createScenicTileTexture, createWoodGrainTexture, createStuccoBumpTexture } from '../textures.js';

const H = 3.25;
const WALL_T = 0.16;

const ROOM_ZONES = [
  { name: 'Main Room (Paint Studio)', minX: -2.2, maxX: 2.2, minZ: -2.5, maxZ: 2.5 },
  { name: 'Washbasin Alcove', minX: -2.2, maxX: -1.0, minZ: 2.5, maxZ: 4.15 },
  { name: 'Attached Bathroom', minX: -1.0, maxX: 0.8, minZ: 2.5, maxZ: 4.35 },
  { name: 'Outside Room Door', minX: -3.0, maxX: 3.0, minZ: -4.2, maxZ: -2.5 }
];

export const model5Room = {
  id: 'model-5',
  code: 'Model 5',
  name: 'My Room — Live Paint & Interior Studio',
  category: 'single',
  floorsLabel: 'Single Room · Paint Studio',
  plotSize: '14.5\' × 16.5\' Room + Wash Alcove',
  builtUp: '~265 sq.ft (Recreated from Photos)',
  bedsBaths: 'Room · PC Setup · Shelf · Wash Alcove',
  tagline: 'Photoreal 3D recreation of your room with striated granite flooring, built-in shelf, PC desk, grilled windows, and click-to-paint walls.',
  highlights: [
    'Click any wall + choose Paint to preview 24+ designer colors live',
    'Recreated from your photos: striated granite floor, mauve wall & washbasin',
    'Interactive main wooden door, grey PVC bathroom door & grilled windows',
    'Test paint shades under Daylight Sun, Warm Dusk, or Night lighting'
  ],
  hasFirstFloor: false,
  isPaintStudio: true,
  presets: [
    { id: 'overview', label: 'Room Center', orbitPos: [1.6, 1.9, -1.6], orbitTarget: [-0.2, 1.3, 1.8], fpsPos: [1.3, 0, -1.4], fpsYaw: 0.45 },
    { id: 'south_mauve', label: 'Accent & Alcove Wall', orbitPos: [0.3, 1.65, -1.2], orbitTarget: [0.0, 1.4, 2.5], fpsPos: [0.2, 0, -1.0], fpsYaw: Math.PI },
    { id: 'east_shelf', label: 'Shelf & Window Wall', orbitPos: [-1.4, 1.65, 0.2], orbitTarget: [2.1, 1.35, -0.4], fpsPos: [-1.2, 0, 0.2], fpsYaw: -Math.PI / 2 },
    { id: 'north_desk', label: 'Door & PC Desk Wall', orbitPos: [0.3, 1.65, 1.6], orbitTarget: [-0.2, 1.3, -2.4], fpsPos: [0.3, 0, 1.4], fpsYaw: 0 },
    { id: 'west_window', label: 'West Grilled Window', orbitPos: [1.4, 1.65, 0.4], orbitTarget: [-2.1, 1.4, 0.6], fpsPos: [1.2, 0, 0.5], fpsYaw: Math.PI / 2 },
    { id: 'alcove', label: 'Washbasin Alcove', orbitPos: [-1.6, 1.55, 1.4], orbitTarget: [-1.6, 1.2, 4.0], fpsPos: [-1.6, 0, 1.8], fpsYaw: Math.PI },
    { id: 'dollhouse', label: 'Top-Down View', orbitPos: [0.1, 7.6, 2.4], orbitTarget: [0, 0.6, 0.4], fpsPos: [0, 0, 0], fpsYaw: 0 }
  ],
  detectRoom(pos) {
    for (const r of ROOM_ZONES) {
      if (pos.x >= r.minX && pos.x <= r.maxX && pos.z >= r.minZ && pos.z <= r.maxZ) {
        return r.name;
      }
    }
    return 'Room Exterior';
  },
  getSurfaceHeight(x, z) {
    if (x >= -2.2 && x <= 2.2 && z >= -2.5 && z <= 2.5) return 0;
    if (x >= -2.2 && x <= 0.8 && z >= 2.5 && z <= 4.35) return 0;
    return -0.02;
  },
  build(ctx, { exteriorGroup, groundFloorGroup, roofGroup }) {
    const {
      mats, addBox, addRoundedBox, addWall, addHingedDoor,
      addPointLight, addPlant, registerPaintable
    } = ctx;

    const stuccoBump = createStuccoBumpTexture(5);
    const makeWallMat = (hex) =>
      new THREE.MeshStandardMaterial({
        color: new THREE.Color(hex),
        bumpMap: stuccoBump,
        bumpScale: 0.005,
        roughness: 0.78,
        metalness: 0.02
      });

    // Dedicated Floor Material matching User's Striated Grey/White Granite Tiles
    const graniteTex = createStriatedGraniteTexture(3.2, 3.6);
    const graniteMat = new THREE.MeshPhysicalMaterial({
      map: graniteTex,
      roughness: 0.14,
      metalness: 0.05,
      clearcoat: 0.72,
      clearcoatRoughness: 0.1,
      envMapIntensity: 1.0
    });

    const scenicMat = new THREE.MeshStandardMaterial({
      map: createScenicTileTexture(),
      roughness: 0.35,
      metalness: 0.05
    });

    const brownDoorMat = new THREE.MeshStandardMaterial({
      map: createWoodGrainTexture({ base: '#6f4230', dark: '#46261a', repeat: 1 }),
      roughness: 0.42,
      metalness: 0.05
    });

    const greyDoorMat = new THREE.MeshStandardMaterial({
      map: createWoodGrainTexture({ base: '#9e9c99', dark: '#6d6b68', repeat: 1 }),
      roughness: 0.38,
      metalness: 0.06
    });

    const tealCurtainMat = new THREE.MeshStandardMaterial({
      color: 0x2a7a8c,
      roughness: 0.85,
      metalness: 0.0,
      transparent: true,
      opacity: 0.88
    });

    // Exterior Lawn & Sunlit Garden outside East & West windows
    const ground = new THREE.Mesh(new THREE.PlaneGeometry(36, 36), mats.grass);
    ground.rotation.x = -Math.PI / 2;
    ground.position.y = -0.06;
    ground.receiveShadow = true;
    exteriorGroup.add(ground);

    // Outer foyer landing outside main door
    addBox(exteriorGroup, 4.6, 0.08, 2.2, 0, -0.04, -3.6, mats.terraceTile, { castShadow: false });
    // Lush Banana/Palm garden plants visible outside East Window!
    addPlant(exteriorGroup, 3.0, -0.04, 0.6, 1.5, mats.stoneCladding);
    addPlant(exteriorGroup, 3.3, -0.04, 1.6, 1.7, mats.stoneCladding);
    addPlant(exteriorGroup, 3.1, -0.04, -0.4, 1.35, mats.stoneCladding);

    // ========================
    // STRIATED GRANITE FLOOR + 10cm GRANITE BASEBOARD SKIRTING
    // ========================
    addBox(groundFloorGroup, 4.6, 0.2, 5.2, 0, -0.1, 0, graniteMat, { castShadow: false });
    addBox(groundFloorGroup, 3.2, 0.2, 2.0, -0.7, -0.1, 3.45, graniteMat, { castShadow: false });
    ctx.addCollider(-2.4, 2.4, -0.5, 0.0, -2.7, 4.5, true);

    // Granite Skirting Baseboards
    const skirtH = 0.1;
    addBox(groundFloorGroup, 4.4, skirtH, 0.025, 0, skirtH / 2, -2.41, graniteMat);
    addBox(groundFloorGroup, 0.025, skirtH, 5.0, 2.11, skirtH / 2, 0, graniteMat);
    addBox(groundFloorGroup, 0.025, skirtH, 5.0, -2.11, skirtH / 2, 0, graniteMat);
    addBox(groundFloorGroup, 3.1, skirtH, 0.025, 0.65, skirtH / 2, 2.41, graniteMat);

    // ========================
    // PAINTABLE WALLS (8 Independent Paint Zones!)
    // ========================
    const northMat = makeWallMat('#ece4dc');
    const eastMat = makeWallMat('#ece4dc');
    const southMat = makeWallMat('#8a6c70'); // Signature Dusty Mauve accent wall!
    const westMat = makeWallMat('#ece4dc');
    const alcoveBackMat = makeWallMat('#8a6c70'); // Matching Dusty Mauve sink wall!
    const alcoveSideMat = makeWallMat('#ece4dc');
    const shelfMat = makeWallMat('#f0ebe4');
    const ceilingMat = makeWallMat('#f7f5f0');

    // 1. NORTH WALL (Z = -2.5, X: -2.2..+2.2) — Brown Main Door (X=-1.2) + PC Desk
    const northMeshes = addWall(groundFloorGroup, -2.2, -2.5, 2.2, -2.5, 0, H, northMat, [
      { offset: 1.0, width: 1.02, bottom: 0, top: 2.25 }
    ], WALL_T);
    registerPaintable('north_wall', 'North Wall (Door & PC Desk)', northMeshes, northMat, '#ece4dc');

    addHingedDoor(groundFloorGroup, {
      id: 'm5_main_door',
      label: 'Main Room Door',
      x: -1.2,
      z: -2.5,
      baseY: 0,
      width: 1.02,
      height: 2.25,
      axis: 'x',
      swingDir: 1,
      mat: brownDoorMat
    });

    // 2. EAST WALL (X = +2.2, Z: -2.5..+2.5) — Built-in Shelf + Garden Window with Grille & Teal Curtains
    const eastMeshes = addWall(groundFloorGroup, 2.2, -2.5, 2.2, 2.5, 0, H, eastMat, [
      { offset: 3.3, width: 1.55, bottom: 0.9, top: 2.35 } // Window at Z=+0.8
    ], WALL_T);
    registerPaintable('east_wall', 'East Wall (Shelf & Window)', eastMeshes, eastMat, '#ece4dc');

    buildGrilledWindow(groundFloorGroup, {
      x: 2.2, z: 0.8, baseY: 0.9, width: 1.55, height: 1.45, axis: 'z', hasCurtain: true
    });

    // 3. SOUTH ACCENT WALL (Z = +2.5, X: -2.2..+2.2) — Tube Light + Switchboard + Alcove Opening (X=-2.1..-1.0)
    const southMeshes = addWall(groundFloorGroup, -2.2, 2.5, 2.2, 2.5, 0, H, southMat, [
      { offset: 0.65, width: 1.1, bottom: 0, top: 2.3 } // Open doorway into Wash Alcove
    ], WALL_T);
    registerPaintable('south_wall', 'South Accent Wall (Mauve)', southMeshes, southMat, '#8a6c70');

    // 4. WEST WALL (X = -2.2, Z: -2.5..+2.5) — Frosted Grilled Window + Switchboards
    const westMeshes = addWall(groundFloorGroup, -2.2, -2.5, -2.2, 2.5, 0, H, westMat, [
      { offset: 3.1, width: 1.15, bottom: 0.95, top: 2.35 } // Frosted window at Z=+0.6
    ], WALL_T);
    registerPaintable('west_wall', 'West Wall (Frosted Window)', westMeshes, westMat, '#ece4dc');

    buildGrilledWindow(groundFloorGroup, {
      x: -2.2, z: 0.6, baseY: 0.95, width: 1.15, height: 1.4, axis: 'z', hasCurtain: false, frosted: true
    });

    // 5. WASH ALCOVE BACK WALL (Z = +4.2, X: -2.2..-0.95) & 6. ALCOVE SIDE WALLS
    const alcoveBackMeshes = addWall(groundFloorGroup, -2.2, 4.2, -0.95, 4.2, 0, H, alcoveBackMat, [], WALL_T);
    registerPaintable('alcove_back', 'Wash Alcove Wall (Sink)', alcoveBackMeshes, alcoveBackMat, '#8a6c70');

    const alcoveLeftMeshes = addWall(groundFloorGroup, -2.2, 2.5, -2.2, 4.2, 0, H, alcoveSideMat, [], WALL_T);
    const alcoveRightMeshes = addWall(groundFloorGroup, -1.0, 2.5, -1.0, 4.2, 0, H, alcoveSideMat, [
      { offset: 0.85, width: 0.85, bottom: 0, top: 2.15 } // Attached Bathroom Door at Z=+3.35
    ], WALL_T);
    registerPaintable('alcove_sides', 'Wash Alcove Side Walls', [...alcoveLeftMeshes, ...alcoveRightMeshes], alcoveSideMat, '#ece4dc');

    // Grey Wood-Grain Attached Bathroom Door (Image 2!)
    addHingedDoor(groundFloorGroup, {
      id: 'm5_bath_door',
      label: 'Attached Bathroom Door',
      x: -1.0,
      z: 3.35,
      baseY: 0,
      width: 0.85,
      height: 2.15,
      axis: 'z',
      swingDir: -1,
      mat: greyDoorMat
    });

    // Attached Bathroom Enclosure behind Grey Door (X: -1.0..+0.8, Z: 2.5..4.35)
    addBox(groundFloorGroup, 1.8, H, 0.14, -0.1, H / 2, 4.28, mats.bathMarble, { collide: true });
    addBox(groundFloorGroup, 0.14, H, 1.85, 0.78, H / 2, 3.35, mats.bathMarble, { collide: true });
    addRoundedBox(groundFloorGroup, 0.36, 0.32, 0.5, 0.35, 0.35, 3.85, mats.ceramicWhite, 0.05);
    addPointLight(groundFloorGroup, -0.1, 2.9, 3.4, 0xfff0dd, 1.1, 4.5);

    // ========================
    // BUILT-IN 2-BAY WALL SHELF UNIT (East Wall North Half, X: +1.7..+2.1, Z: -2.4..-0.4)
    // ========================
    const shelfMeshes = [];
    const addShelfPart = (w, h, d, x, y, z, collide = false) => {
      const m = addBox(groundFloorGroup, w, h, d, x, y, z, shelfMat, { collide });
      shelfMeshes.push(m);
      return m;
    };
    // Plinth, side cheeks, center divider, 3 horizontal shelves, top cap
    addShelfPart(0.46, 0.14, 1.95, 1.88, 0.07, -1.42, true);
    addShelfPart(0.46, 2.1, 0.08, 1.88, 1.12, -2.36);
    addShelfPart(0.46, 2.1, 0.08, 1.88, 1.12, -1.42);
    addShelfPart(0.46, 2.1, 0.08, 1.88, 1.12, -0.48);
    [0.72, 1.38, 2.12].forEach((sy) => addShelfPart(0.46, 0.06, 1.95, 1.88, sy, -1.42));
    registerPaintable('shelf_unit', 'Built-in Shelf Unit', shelfMeshes, shelfMat, '#f0ebe4');

    // Premium styled decor inside shelves (storage bins, books, small plant)
    addRoundedBox(groundFloorGroup, 0.32, 0.24, 0.38, 1.86, 0.87, -1.9, mats.beigeFabric, 0.02);
    addRoundedBox(groundFloorGroup, 0.32, 0.24, 0.38, 1.86, 0.87, -0.95, mats.taupeCabinet, 0.02);
    addRoundedBox(groundFloorGroup, 0.24, 0.28, 0.18, 1.86, 1.55, -1.95, mats.darkWood, 0.01);
    addRoundedBox(groundFloorGroup, 0.24, 0.24, 0.16, 1.86, 1.53, -1.72, mats.oliveFabric, 0.01);
    addPlant(groundFloorGroup, 1.86, 1.41, -0.9, 0.55);

    // ========================
    // PC SETUP DESK + CHAIR + WALL HOOKS (North Wall, X = +0.55, Z = -2.05)
    // ========================
    // Desk top, legs & slide-out keyboard tray
    addRoundedBox(groundFloorGroup, 1.05, 0.04, 0.62, 0.55, 0.76, -2.08, mats.darkWood, 0.01, { collide: true });
    addRoundedBox(groundFloorGroup, 0.62, 0.025, 0.32, 0.55, 0.66, -1.85, mats.woodDoor, 0.008);
    [[0.08, -2.32], [1.02, -2.32], [0.08, -1.84], [1.02, -1.84]].forEach(([lx, lz]) => {
      addBox(groundFloorGroup, 0.04, 0.75, 0.04, lx, 0.375, lz, mats.blackMetal);
    });
    // Lower PC shelves
    addBox(groundFloorGroup, 0.42, 0.025, 0.48, 0.28, 0.22, -2.08, mats.woodDoor);
    addBox(groundFloorGroup, 0.42, 0.025, 0.48, 0.28, 0.46, -2.08, mats.woodDoor);

    // Gaming Laptop with Glowing RGB Keyboard + External Blue RGB Keyboard
    addBox(groundFloorGroup, 0.38, 0.02, 0.26, 0.55, 0.79, -2.1, mats.blackMetal);
    const laptopScreen = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.25, 0.016), mats.tvScreen);
    laptopScreen.position.set(0.55, 0.91, -2.23);
    laptopScreen.rotation.x = -0.18;
    groundFloorGroup.add(laptopScreen);
    // Glowing purple/magenta laptop keyboard strip & blue tray keyboard!
    const rgbPurple = new THREE.MeshStandardMaterial({ color: 0xaa44ff, emissive: 0xaa44ff, emissiveIntensity: 1.8 });
    const rgbBlue = new THREE.MeshStandardMaterial({ color: 0x2288ff, emissive: 0x2288ff, emissiveIntensity: 1.8 });
    addBox(groundFloorGroup, 0.32, 0.008, 0.12, 0.55, 0.805, -2.08, rgbPurple, { castShadow: false });
    addBox(groundFloorGroup, 0.44, 0.016, 0.16, 0.55, 0.68, -1.82, rgbBlue, { castShadow: false });

    // Chair next to desk
    addRoundedBox(groundFloorGroup, 0.46, 0.05, 0.46, 0.55, 0.46, -1.35, mats.darkWood, 0.02);
    addRoundedBox(groundFloorGroup, 0.44, 0.44, 0.05, 0.55, 0.69, -1.14, mats.darkWood, 0.02);
    [[0.36, -1.54], [0.74, -1.54], [0.36, -1.16], [0.74, -1.16]].forEach(([cx, cz]) => {
      addBox(groundFloorGroup, 0.035, 0.45, 0.035, cx, 0.225, cz, mats.darkWood);
    });

    // Wall coat hook rack on North wall (X=+1.45, Z=-2.4)
    addBox(groundFloorGroup, 0.55, 0.04, 0.03, 1.45, 1.55, -2.4, mats.blackMetal);
    addRoundedBox(groundFloorGroup, 0.24, 0.55, 0.06, 1.55, 1.24, -2.37, mats.beigeFabric, 0.02);

    // ========================
    // PEDESTAL WASHBASIN, SCENIC TILE & TOWEL RING (Alcove Back Wall Z = +4.1)
    // ========================
    addRoundedBox(groundFloorGroup, 0.54, 0.14, 0.42, -1.6, 0.82, 3.88, mats.ceramicWhite, 0.03);
    addRoundedBox(groundFloorGroup, 0.22, 0.42, 0.2, -1.6, 0.56, 3.94, mats.ceramicWhite, 0.03);
    addBox(groundFloorGroup, 0.03, 0.14, 0.08, -1.6, 0.94, 4.02, mats.chromeMetal); // Faucet
    addBox(groundFloorGroup, 0.64, 0.4, 0.02, -1.6, 1.12, 4.1, scenicMat); // Scenic tile backsplash
    const towelRing = new THREE.Mesh(new THREE.TorusGeometry(0.09, 0.012, 10, 24), mats.chromeMetal);
    towelRing.position.set(-1.18, 1.32, 4.09);
    groundFloorGroup.add(towelRing);

    // ========================
    // SWITCHBOARDS & LED TUBE LIGHTS (Premium Clean Finish)
    // ========================
    const addSwitchboard = (x, y, z, w, h, rotY = 0) => {
      const sb = new THREE.Mesh(new THREE.BoxGeometry(w, h, 0.025), mats.ceramicWhite);
      sb.position.set(x, y, z);
      sb.rotation.y = rotY;
      groundFloorGroup.add(sb);
    };
    addSwitchboard(-1.92, 1.35, -2.4, 0.26, 0.1); // Left of main door
    addSwitchboard(-2.1, 1.35, -1.2, 0.28, 0.1, Math.PI / 2); // West wall large switchboard
    addSwitchboard(-0.35, 1.25, 2.4, 0.26, 0.1); // South mauve wall switchboard

    // LED Tube Lights (South Mauve Wall + East Window Wall)
    addRoundedBox(groundFloorGroup, 1.15, 0.04, 0.04, -0.05, 2.68, 2.38, mats.ledBright, 0.01, { castShadow: false });
    addRoundedBox(groundFloorGroup, 0.04, 0.04, 1.15, 2.08, 2.68, 0.8, mats.ledBright, 0.01, { castShadow: false });

    // ========================
    // CEILING + RECESSED PREMIUM LIGHTING + CEILING FAN
    // ========================
    const ceilingMesh = addBox(roofGroup, 4.6, 0.18, 5.2, 0, H + 0.09, 0, ceilingMat, { castShadow: false });
    const alcoveCeilMesh = addBox(roofGroup, 3.2, 0.18, 2.0, -0.7, H + 0.09, 3.45, ceilingMat, { castShadow: false });
    registerPaintable('ceiling', 'Room Ceiling', [ceilingMesh, alcoveCeilMesh], ceilingMat, '#f7f5f0');

    // Subtle premium perimeter LED cove glow in ceiling (makes paint colors shine evenly!)
    addBox(roofGroup, 4.0, 0.02, 0.03, 0, H - 0.02, -2.15, mats.ledSoft, { castShadow: false });
    addBox(roofGroup, 4.0, 0.02, 0.03, 0, H - 0.02, 2.15, mats.ledSoft, { castShadow: false });
    addBox(roofGroup, 0.03, 0.02, 4.3, -1.98, H - 0.02, 0, mats.ledSoft, { castShadow: false });
    addBox(roofGroup, 0.03, 0.02, 4.3, 1.98, H - 0.02, 0, mats.ledSoft, { castShadow: false });

    // Dark Brown 3-Blade Ceiling Fan (centered)
    const fanGroup = new THREE.Group();
    fanGroup.position.set(0, H, 0);
    roofGroup.add(fanGroup);
    fanGroup.add(new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.34, 10), mats.darkWood).translateY(-0.17));
    fanGroup.add(new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.07, 18), mats.darkWood).translateY(-0.36));
    for (let i = 0; i < 3; i++) {
      const ang = (i / 3) * Math.PI * 2;
      const blade = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.014, 0.12), mats.darkWood);
      blade.position.set(Math.cos(ang) * 0.4, -0.36, Math.sin(ang) * 0.4);
      blade.rotation.y = -ang;
      fanGroup.add(blade);
    }

    // Balanced Room Lighting so paint colors show true & vibrant
    addPointLight(groundFloorGroup, 0, H - 0.45, 0, 0xfff3e0, 2.3, 11.0);
    addPointLight(groundFloorGroup, -1.6, 2.8, 3.4, 0xffeed8, 1.2, 5.0);

    function buildGrilledWindow(parent, { x, z, baseY, width, height, axis, hasCurtain, frosted }) {
      const wg = new THREE.Group();
      wg.position.set(x, baseY, z);
      parent.add(wg);

      // Frame
      addBox(wg, 0.15, 0.05, width, 0, height - 0.025, 0, mats.ceramicWhite);
      addBox(wg, 0.15, 0.05, width, 0, 0.025, 0, mats.ceramicWhite);
      addBox(wg, 0.15, height, 0.05, 0, height / 2, -width / 2 + 0.025, mats.ceramicWhite);
      addBox(wg, 0.15, height, 0.05, 0, height / 2, width / 2 - 0.025, mats.ceramicWhite);
      addBox(wg, 0.12, height, 0.05, 0, height / 2, 0, mats.ceramicWhite);

      // White security grille bars (matching Image 4, 6, 8!)
      for (let gz = -width / 2 + 0.2; gz < width / 2 - 0.1; gz += 0.2) {
        addBox(wg, 0.02, height - 0.1, 0.02, 0, height / 2, gz, mats.ceramicWhite);
      }
      for (let gy = 0.28; gy < height - 0.1; gy += 0.28) {
        addBox(wg, 0.02, 0.02, width - 0.1, 0, gy, 0, mats.ceramicWhite);
      }

      // Glass pane
      addBox(wg, 0.015, height - 0.1, width - 0.1, 0, height / 2, 0, frosted ? mats.smokedGlass : mats.glass, { castShadow: false });

      if (hasCurtain) {
        for (let p = -2; p <= 2; p++) {
          const pleat = new THREE.Mesh(
            new THREE.CylinderGeometry(0.045, 0.055, height + 0.25, 10),
            tealCurtainMat
          );
          pleat.position.set(-0.14, height / 2 + 0.05, -0.35 + p * 0.085);
          wg.add(pleat);
        }
      }
    }
  }
};
