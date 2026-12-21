import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { WALL_THICKNESS } from './layout.js';

export function createBuildContext(mats) {
  const colliders = [];
  const doors = [];
  const stairRamps = [];
  const lights = [];
  const paintables = [];

  function registerPaintable(id, label, meshes, mat, defaultHex) {
    const entry = {
      id,
      label,
      meshes,
      mat,
      defaultHex: defaultHex || '#' + mat.color.getHexString(),
      currentHex: defaultHex || '#' + mat.color.getHexString(),
      setColor(hex) {
        this.currentHex = hex;
        this.mat.color.set(hex);
      },
      setHighlighted(active) {
        this.mat.emissive.setHex(active ? 0xf2b76b : 0x000000);
        this.mat.emissiveIntensity = active ? 0.14 : 0;
      }
    };
    meshes.forEach((m) => {
      m.userData.paintable = entry;
    });
    paintables.push(entry);
    return entry;
  }

  function addCollider(minX, maxX, minY, maxY, minZ, maxZ, enabled = true) {
    const col = {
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

  function addBox(parent, w, h, d, x, y, z, mat, opts = {}) {
    const geo = opts.rounded
      ? new RoundedBoxGeometry(w, h, d, opts.segments ?? 3, opts.radius ?? Math.min(w, h, d) * 0.16)
      : new THREE.BoxGeometry(w, h, d);
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.set(x, y, z);
    mesh.castShadow = opts.castShadow ?? true;
    mesh.receiveShadow = opts.receiveShadow ?? true;
    parent.add(mesh);
    if (opts.collide) {
      addCollider(x - w / 2, x + w / 2, y - h / 2, y + h / 2, z - d / 2, z + d / 2);
    }
    return mesh;
  }

  function addRoundedBox(parent, w, h, d, x, y, z, mat, radius = 0.04, opts = {}) {
    return addBox(parent, w, h, d, x, y, z, mat, { ...opts, rounded: true, radius, segments: 3 });
  }

  function addWall(parent, x1, z1, x2, z2, baseY, height, mat, openings = [], thickness = WALL_THICKNESS, collide = true) {
    const dx = x2 - x1;
    const dz = z2 - z1;
    const length = Math.hypot(dx, dz);
    const isHorizontal = Math.abs(dx) >= Math.abs(dz);
    const sorted = [...openings].sort((a, b) => a.offset - b.offset);
    const createdMeshes = [];

    const addSegment = (segStart, segEnd, yBot, yTop) => {
      const segLen = segEnd - segStart;
      const segH = yTop - yBot;
      if (segLen <= 0.01 || segH <= 0.01) return;

      const t = (segStart + segEnd) / 2 / length;
      const cx = x1 + dx * t;
      const cz = z1 + dz * t;
      const cy = baseY + yBot + segH / 2;

      const w = isHorizontal ? segLen : thickness;
      const d = isHorizontal ? thickness : segLen;
      createdMeshes.push(addBox(parent, w, segH, d, cx, cy, cz, mat, { collide: collide && yBot < 2.3 }));
    };

    let cursor = 0;
    for (const op of sorted) {
      const opStart = Math.max(0, op.offset - op.width / 2);
      const opEnd = Math.min(length, op.offset + op.width / 2);
      if (opStart > cursor) addSegment(cursor, opStart, 0, height);
      if (op.bottom > 0.01) addSegment(opStart, opEnd, 0, op.bottom);
      if (op.top < height - 0.01) addSegment(opStart, opEnd, op.top, height);
      cursor = Math.max(cursor, opEnd);
    }
    if (cursor < length) addSegment(cursor, length, 0, height);
    return createdMeshes;
  }

  function addHingedDoor(parent, {
    id,
    label = 'Door',
    x,
    z,
    baseY,
    width = 1.0,
    height = 2.35,
    axis = 'z',
    swingDir = 1,
    mat = mats.woodDoor,
    isDouble = false
  }) {
    const group = new THREE.Group();
    group.position.set(x, baseY, z);
    parent.add(group);

    const frameT = 0.06;
    const frameD = WALL_THICKNESS + 0.03;
    if (axis === 'x') {
      addBox(group, frameT, height, frameD, -width / 2 - frameT / 2, height / 2, 0, mats.darkWood);
      addBox(group, frameT, height, frameD, width / 2 + frameT / 2, height / 2, 0, mats.darkWood);
      addBox(group, width + frameT * 2, frameT, frameD, 0, height + frameT / 2, 0, mats.darkWood);
    } else {
      addBox(group, frameD, height, frameT, 0, height / 2, -width / 2 - frameT / 2, mats.darkWood);
      addBox(group, frameD, height, frameT, 0, height / 2, width / 2 + frameT / 2, mats.darkWood);
      addBox(group, frameD, frameT, width + frameT * 2, 0, height + frameT / 2, 0, mats.darkWood);
    }

    const pivot = new THREE.Group();
    const leafW = isDouble ? width * 0.65 : width;
    if (axis === 'x') pivot.position.set(-width / 2, 0, 0);
    else pivot.position.set(0, 0, -width / 2);
    group.add(pivot);

    const doorThick = 0.05;
    let leafMesh;
    if (axis === 'x') {
      leafMesh = addRoundedBox(pivot, leafW, height - 0.02, doorThick, leafW / 2, height / 2, 0, mat, 0.01);
      addRoundedBox(pivot, 0.03, 0.6, 0.09, leafW - 0.11, 1.08, 0, mats.blackMetal, 0.008);
      if (isDouble) {
        addBox(group, width - leafW - 0.02, height - 0.02, 0.025, width / 2 - (width - leafW) / 2, height / 2, 0, mats.glass, { castShadow: false });
      }
    } else {
      leafMesh = addRoundedBox(pivot, doorThick, height - 0.02, leafW, 0, height / 2, leafW / 2, mat, 0.01);
      addRoundedBox(pivot, 0.09, 0.16, 0.03, 0, 1.05, leafW - 0.11, mats.blackMetal, 0.008);
    }

    const col = axis === 'x'
      ? addCollider(x - width / 2, x + width / 2, baseY, baseY + height, z - 0.12, z + 0.12, true)
      : addCollider(x - 0.12, x + 0.12, baseY, baseY + height, z - width / 2, z + width / 2, true);

    const doorObj = {
      id,
      label,
      type: 'hinged',
      isOpen: false,
      progress: 0,
      target: 0,
      meshes: [leafMesh],
      collider: col,
      worldPos: new THREE.Vector3(x, baseY + 1.1, z),
      toggle() {
        this.isOpen = !this.isOpen;
        this.target = this.isOpen ? 1 : 0;
        this.collider.enabled = !this.isOpen;
      },
      update(dt) {
        this.progress += (this.target - this.progress) * Math.min(1, dt * 8);
        pivot.rotation.y = this.progress * (Math.PI * 0.52) * swingDir;
      }
    };

    leafMesh.userData.door = doorObj;
    doors.push(doorObj);
    return doorObj;
  }

  function addSlidingDoor(parent, {
    id,
    label = 'Sliding Glass Door',
    x,
    z,
    baseY,
    width = 2.8,
    height = 2.5,
    axis = 'x',
    slideDir = 1
  }) {
    const group = new THREE.Group();
    group.position.set(x, baseY, z);
    parent.add(group);

    const panelW = width / 2;
    const frame = 0.05;

    if (axis === 'x') {
      addBox(group, width + 0.06, frame, WALL_THICKNESS + 0.02, 0, height + frame / 2, 0, mats.blackMetal);
      addBox(group, frame, height, WALL_THICKNESS + 0.02, -width / 2, height / 2, 0, mats.blackMetal);
      addBox(group, frame, height, WALL_THICKNESS + 0.02, width / 2, height / 2, 0, mats.blackMetal);
    } else {
      addBox(group, WALL_THICKNESS + 0.02, frame, width + 0.06, 0, height + frame / 2, 0, mats.blackMetal);
      addBox(group, WALL_THICKNESS + 0.02, height, frame, 0, height / 2, -width / 2, mats.blackMetal);
      addBox(group, WALL_THICKNESS + 0.02, height, frame, 0, height / 2, width / 2, mats.blackMetal);
    }

    const fixedGroup = new THREE.Group();
    const movingGroup = new THREE.Group();
    group.add(fixedGroup);
    group.add(movingGroup);

    const makeGlassPanel = (targetGroup, pw, ph, isX) => {
      if (isX) {
        addBox(targetGroup, pw, frame, 0.04, 0, ph - frame / 2, 0, mats.blackMetal);
        addBox(targetGroup, pw, frame, 0.04, 0, frame / 2, 0, mats.blackMetal);
        addBox(targetGroup, frame, ph, 0.04, -pw / 2 + frame / 2, ph / 2, 0, mats.blackMetal);
        addBox(targetGroup, frame, ph, 0.04, pw / 2 - frame / 2, ph / 2, 0, mats.blackMetal);
        return addBox(targetGroup, pw - frame * 2, ph - frame * 2, 0.018, 0, ph / 2, 0, mats.glass, { castShadow: false });
      } else {
        addBox(targetGroup, 0.04, frame, pw, 0, ph - frame / 2, 0, mats.blackMetal);
        addBox(targetGroup, 0.04, frame, pw, 0, frame / 2, 0, mats.blackMetal);
        addBox(targetGroup, 0.04, ph, frame, 0, ph / 2, -pw / 2 + frame / 2, mats.blackMetal);
        addBox(targetGroup, 0.04, ph, frame, 0, ph / 2, pw / 2 - frame / 2, mats.blackMetal);
        return addBox(targetGroup, 0.018, ph - frame * 2, pw - frame * 2, 0, ph / 2, 0, mats.glass, { castShadow: false });
      }
    };

    const isX = axis === 'x';
    if (isX) {
      fixedGroup.position.set(-panelW / 2 * slideDir, 0, -0.025);
      movingGroup.position.set(panelW / 2 * slideDir, 0, 0.025);
    } else {
      fixedGroup.position.set(-0.025, 0, -panelW / 2 * slideDir);
      movingGroup.position.set(0.025, 0, panelW / 2 * slideDir);
    }

    const fixedGlass = makeGlassPanel(fixedGroup, panelW, height, isX);
    const movingGlass = makeGlassPanel(movingGroup, panelW, height, isX);

    if (isX) {
      addCollider(x - panelW / 2 * slideDir - panelW / 2, x - panelW / 2 * slideDir + panelW / 2, baseY, baseY + height, z - 0.1, z + 0.1, true);
    } else {
      addCollider(x - 0.1, x + 0.1, baseY, baseY + height, z - panelW / 2 * slideDir - panelW / 2, z - panelW / 2 * slideDir + panelW / 2, true);
    }

    const movingCol = isX
      ? addCollider(x + panelW / 2 * slideDir - panelW / 2, x + panelW / 2 * slideDir + panelW / 2, baseY, baseY + height, z - 0.1, z + 0.1, true)
      : addCollider(x - 0.1, x + 0.1, baseY, baseY + height, z + panelW / 2 * slideDir - panelW / 2, z + panelW / 2 * slideDir + panelW / 2, true);

    const startOffset = panelW / 2 * slideDir;
    const endOffset = -panelW / 2 * slideDir * 0.88;

    const doorObj = {
      id,
      label,
      type: 'sliding',
      isOpen: false,
      progress: 0,
      target: 0,
      meshes: [movingGlass, fixedGlass],
      collider: movingCol,
      worldPos: new THREE.Vector3(x, baseY + 1.2, z),
      toggle() {
        this.isOpen = !this.isOpen;
        this.target = this.isOpen ? 1 : 0;
        this.collider.enabled = !this.isOpen;
      },
      update(dt) {
        this.progress += (this.target - this.progress) * Math.min(1, dt * 7);
        const cur = startOffset + (endOffset - startOffset) * this.progress;
        if (isX) movingGroup.position.x = cur;
        else movingGroup.position.z = cur;
      }
    };

    movingGlass.userData.door = doorObj;
    fixedGlass.userData.door = doorObj;
    doors.push(doorObj);
    return doorObj;
  }

  function addGate(parent, { id, label, x, z, width = 4.6, height = 1.65, type = 'sliding' }) {
    const group = new THREE.Group();
    group.position.set(x, 0, z);
    parent.add(group);

    const leafGroup = new THREE.Group();
    if (type === 'hinged') leafGroup.position.set(-width / 2, 0, 0);
    group.add(leafGroup);

    const ox = type === 'hinged' ? width / 2 : 0;
    // Sleek black frame + horizontal teak wood slats
    const frameMesh = addBox(leafGroup, width, 0.07, 0.07, ox, height - 0.04, 0, mats.blackMetal);
    addBox(leafGroup, width, 0.07, 0.07, ox, 0.08, 0, mats.blackMetal);
    addBox(leafGroup, 0.07, height, 0.07, ox - width / 2 + 0.04, height / 2, 0, mats.blackMetal);
    addBox(leafGroup, 0.07, height, 0.07, ox + width / 2 - 0.04, height / 2, 0, mats.blackMetal);

    const slatMeshes = [];
    for (let i = 0; i < 8; i++) {
      const sy = 0.22 + i * 0.18;
      slatMeshes.push(addRoundedBox(leafGroup, width - 0.14, 0.11, 0.035, ox, sy, 0, mats.woodDoor, 0.008));
    }

    const col = addCollider(x - width / 2, x + width / 2, 0, height + 0.4, z - 0.14, z + 0.14, true);

    const gateObj = {
      id,
      label,
      type: 'gate',
      isOpen: false,
      progress: 0,
      target: 0,
      meshes: [frameMesh, ...slatMeshes],
      collider: col,
      worldPos: new THREE.Vector3(x, 1.0, z),
      toggle() {
        this.isOpen = !this.isOpen;
        this.target = this.isOpen ? 1 : 0;
        this.collider.enabled = !this.isOpen;
      },
      update(dt) {
        this.progress += (this.target - this.progress) * Math.min(1, dt * 5.5);
        if (type === 'sliding') {
          leafGroup.position.x = this.progress * (width * 0.92);
        } else {
          leafGroup.rotation.y = -this.progress * Math.PI * 0.52;
        }
      }
    };

    gateObj.meshes.forEach((m) => (m.userData.door = gateObj));
    doors.push(gateObj);
    return gateObj;
  }

  function addWindow(parent, { x, z, baseY, width, height, axis = 'x', withCanopy = false, curtains = false }) {
    const g = new THREE.Group();
    g.position.set(x, baseY, z);
    parent.add(g);

    const f = 0.05;
    const isX = axis === 'x';
    if (isX) {
      addBox(g, width, f, 0.14, 0, height - f / 2, 0, mats.blackMetal);
      addBox(g, width, f, 0.14, 0, f / 2, 0, mats.blackMetal);
      addBox(g, f, height, 0.14, -width / 2 + f / 2, height / 2, 0, mats.blackMetal);
      addBox(g, f, height, 0.14, width / 2 - f / 2, height / 2, 0, mats.blackMetal);
      if (width > 1.0) addBox(g, 0.035, height - f * 2, 0.08, 0, height / 2, 0, mats.blackMetal);
      addBox(g, width - f * 2, height - f * 2, 0.02, 0, height / 2, 0, mats.glass, { castShadow: false });
      if (withCanopy) addBox(g, width + 0.16, 0.06, 0.36, 0, height + 0.04, 0, mats.exteriorWall);
    } else {
      addBox(g, 0.14, f, width, 0, height - f / 2, 0, mats.blackMetal);
      addBox(g, 0.14, f, width, 0, f / 2, 0, mats.blackMetal);
      addBox(g, 0.14, height, f, 0, height / 2, -width / 2 + f / 2, mats.blackMetal);
      addBox(g, 0.14, height, f, 0, height / 2, width / 2 - f / 2, mats.blackMetal);
      if (width > 1.0) addBox(g, 0.08, height - f * 2, 0.035, 0, height / 2, 0, mats.blackMetal);
      addBox(g, 0.02, height - f * 2, width - f * 2, 0, height / 2, 0, mats.glass, { castShadow: false });
      if (withCanopy) addBox(g, 0.36, 0.06, width + 0.16, 0, height + 0.04, 0, mats.exteriorWall);
    }

    if (curtains) {
      [-width * 0.4, width * 0.4].forEach((offset) => {
        for (let p = -1; p <= 1; p++) {
          const pleat = new THREE.Mesh(
            new THREE.CylinderGeometry(0.055, 0.065, height + 0.55, 10),
            mats.beigeFabric
          );
          if (isX) pleat.position.set(offset + p * 0.08, height / 2 + 0.1, x > 0 ? -0.15 : 0.15);
          else pleat.position.set(x < 0 ? 0.18 : -0.18, height / 2 + 0.1, offset + p * 0.08);
          g.add(pleat);
        }
      });
    }
  }

  function addTrayCeiling(parent, { x, z, y, w, d, inset = 0.48, drop = 0.16 }) {
    const g = new THREE.Group();
    g.position.set(x, y, z);
    parent.add(g);

    const iw = w - inset * 2;
    const id = d - inset * 2;
    addBox(g, w, drop, inset, 0, -drop / 2, -d / 2 + inset / 2, mats.ceiling, { castShadow: false });
    addBox(g, w, drop, inset, 0, -drop / 2, d / 2 - inset / 2, mats.ceiling, { castShadow: false });
    addBox(g, inset, drop, id, -w / 2 + inset / 2, -drop / 2, 0, mats.ceiling, { castShadow: false });
    addBox(g, inset, drop, id, w / 2 - inset / 2, -drop / 2, 0, mats.ceiling, { castShadow: false });

    const ledT = 0.035;
    addBox(g, iw, ledT, ledT, 0, -drop + 0.03, -id / 2 + ledT / 2, mats.ledWarm, { castShadow: false });
    addBox(g, iw, ledT, ledT, 0, -drop + 0.03, id / 2 - ledT / 2, mats.ledWarm, { castShadow: false });
    addBox(g, ledT, ledT, id, -iw / 2 + ledT / 2, -drop + 0.03, 0, mats.ledWarm, { castShadow: false });
    addBox(g, ledT, ledT, id, iw / 2 - ledT / 2, -drop + 0.03, 0, mats.ledWarm, { castShadow: false });

    // Subtle recessed LED spot pucks at corners
    const spotGeo = new THREE.CylinderGeometry(0.055, 0.055, 0.015, 14);
    [[-w / 2 + 0.24, -d / 2 + 0.24], [w / 2 - 0.24, -d / 2 + 0.24], [-w / 2 + 0.24, d / 2 - 0.24], [w / 2 - 0.24, d / 2 - 0.24]].forEach(([sx, sz]) => {
      const puck = new THREE.Mesh(spotGeo, mats.ledBright);
      puck.position.set(sx, -drop - 0.004, sz);
      g.add(puck);
    });
  }

  function addPointLight(parent, x, y, z, color = 0xffcb8c, intensity = 1.8, distance = 10.5, castShadow = false) {
    const light = new THREE.PointLight(color, intensity, distance, 1.5);
    light.position.set(x, y, z);
    light.castShadow = castShadow;
    light.userData.baseIntensity = intensity;
    parent.add(light);
    lights.push(light);
    return light;
  }

  function addPlant(parent, x, y, z, scale = 1, potMat = mats.taupeCabinet) {
    const g = new THREE.Group();
    g.position.set(x, y, z);
    g.scale.setScalar(scale);
    parent.add(g);

    // Sculpted ceramic planter via LatheGeometry
    const potPts = [
      new THREE.Vector2(0, 0),
      new THREE.Vector2(0.14, 0),
      new THREE.Vector2(0.19, 0.2),
      new THREE.Vector2(0.18, 0.36),
      new THREE.Vector2(0.15, 0.36)
    ];
    const pot = new THREE.Mesh(new THREE.LatheGeometry(potPts, 20), potMat);
    pot.castShadow = true;
    g.add(pot);

    const soil = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.03, 14), mats.soil);
    soil.position.y = 0.34;
    g.add(soil);

    // Arching organic curved foliage blades
    const bladeShape = new THREE.Shape();
    bladeShape.moveTo(0, 0);
    bladeShape.quadraticCurveTo(0.06, 0.28, 0.01, 0.62);
    bladeShape.quadraticCurveTo(-0.05, 0.28, 0, 0);
    const bladeGeo = new THREE.ShapeGeometry(bladeShape, 8);

    for (let i = 0; i < 11; i++) {
      const ang = (i / 11) * Math.PI * 2 + (i % 3) * 0.18;
      const tilt = 0.35 + (i % 3) * 0.24;
      const stem = new THREE.Group();
      stem.position.set(Math.cos(ang) * 0.04, 0.34, Math.sin(ang) * 0.04);
      stem.rotation.y = ang;
      stem.rotation.x = tilt;
      const leaf = new THREE.Mesh(bladeGeo, i % 2 === 0 ? mats.leafGreen : mats.leafBright);
      leaf.scale.set(1.1, 0.85 + (i % 3) * 0.22, 1);
      leaf.castShadow = true;
      stem.add(leaf);
      g.add(stem);
    }
    return g;
  }

  function addFramedArt(parent, { x, y, z, w = 1.3, h = 0.9, rotY = 0, style = 'mountains' }) {
    const g = new THREE.Group();
    g.position.set(x, y, z);
    g.rotation.y = rotY;
    parent.add(g);

    addRoundedBox(g, w + 0.06, h + 0.06, 0.03, 0, 0, 0, mats.blackMetal, 0.008);
    const artMesh = new THREE.Mesh(
      new THREE.PlaneGeometry(w, h),
      style === 'mountains' ? mats.artMountains : mats.artBotanical
    );
    artMesh.position.z = 0.018;
    g.add(artMesh);

    addRoundedBox(g, 0.34, 0.024, 0.09, 0, h / 2 + 0.08, 0.04, mats.blackMetal, 0.006);
    addBox(g, 0.28, 0.012, 0.02, 0, h / 2 + 0.068, 0.065, mats.ledSoft, { castShadow: false });
  }

  function addBed(parent, { x, baseY, z, rotY = 0, throwMat = mats.brownThrow }) {
    const g = new THREE.Group();
    g.position.set(x, baseY, z);
    g.rotation.y = rotY;
    parent.add(g);

    addRoundedBox(g, 3.2, 0.018, 2.9, 0, 0.009, 0.25, mats.rug, 0.006, { castShadow: false });
    addRoundedBox(g, 2.08, 0.26, 2.24, 0, 0.14, 0.15, mats.beigeFabric, 0.06);
    addRoundedBox(g, 1.94, 0.26, 2.1, 0, 0.38, 0.15, mats.creamFabric, 0.07);
    addRoundedBox(g, 1.98, 0.05, 0.78, 0, 0.51, 0.76, throwMat, 0.02);
    // Cushioned headboard + plump rounded pillows
    addRoundedBox(g, 2.2, 1.18, 0.16, 0, 0.59, -0.96, mats.beigeFabric, 0.05);
    addRoundedBox(g, 0.76, 0.28, 0.22, -0.46, 0.58, -0.68, mats.creamFabric, 0.08);
    addRoundedBox(g, 0.76, 0.28, 0.22, 0.46, 0.58, -0.68, mats.creamFabric, 0.08);
    addRoundedBox(g, 0.4, 0.25, 0.14, -0.23, 0.58, -0.49, throwMat, 0.05);
    addRoundedBox(g, 0.4, 0.25, 0.14, 0.23, 0.58, -0.49, throwMat, 0.05);

    [-1.46, 1.46].forEach((nx) => {
      addRoundedBox(g, 0.64, 0.22, 0.48, nx, 0.44, -0.78, mats.taupeCabinet, 0.02);
      addBox(g, 0.58, 0.015, 0.4, nx, 0.325, -0.78, mats.ledSoft, { castShadow: false });
      const cord = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, 2.15, 8), mats.blackMetal);
      cord.position.set(nx, 2.42, -0.75);
      g.add(cord);
      const shade = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.05, 0.26, 16), mats.blackMetal);
      shade.position.set(nx, 1.34, -0.75);
      g.add(shade);
      const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.036, 14, 14), mats.ledBright);
      bulb.position.set(nx, 1.2, -0.75);
      g.add(bulb);
    });

    return g;
  }

  function addBedFeatureWall(parent, { x, baseY, z, rotY = 0, w = 4.0, h = 3.35 }) {
    const g = new THREE.Group();
    g.position.set(x, baseY, z);
    g.rotation.y = rotY;
    parent.add(g);

    addBox(g, 0.95, h, 0.04, -w / 2 + 0.48, h / 2, 0.02, mats.woodSlat);
    addBox(g, 0.95, h, 0.04, w / 2 - 0.48, h / 2, 0.02, mats.woodSlat);
    addBox(g, w - 1.95, h - 0.1, 0.03, 0, h / 2, 0.015, mats.marbleFeature);
    addBox(g, w - 0.2, 0.03, 0.02, 0, 1.2, 0.042, mats.ledWarm, { castShadow: false });
    addBox(g, 0.025, h - 0.2, 0.02, -w / 2 + 0.96, h / 2, 0.035, mats.ledWarm, { castShadow: false });
    addBox(g, 0.025, h - 0.2, 0.02, w / 2 - 0.96, h / 2, 0.035, mats.ledWarm, { castShadow: false });
  }

  function addTvWall(parent, { x, baseY, z, rotY = 0, width = 3.3 }) {
    const g = new THREE.Group();
    g.position.set(x, baseY, z);
    g.rotation.y = rotY;
    parent.add(g);

    addBox(g, 1.95, 3.15, 0.04, 0.05, 1.6, 0.02, mats.marbleFeature);
    addBox(g, 0.68, 3.15, 0.05, 1.36, 1.6, 0.025, mats.woodSlat);
    addBox(g, 0.54, 2.35, 0.24, -1.2, 1.65, 0.12, mats.darkWood);
    [0.9, 1.45, 2.0, 2.55].forEach((sy) => {
      addBox(g, 0.48, 0.03, 0.22, -1.2, sy, 0.13, mats.darkWood);
      addBox(g, 0.42, 0.015, 0.03, -1.2, sy - 0.02, 0.21, mats.ledWarm, { castShadow: false });
    });

    addRoundedBox(g, width, 0.26, 0.42, 0, 0.44, 0.21, mats.taupeCabinet, 0.02);
    addBox(g, width - 0.1, 0.02, 0.32, 0, 0.3, 0.21, mats.ledWarm, { castShadow: false });
    addBox(g, 1.9, 0.02, 0.03, 0.05, 0.58, 0.05, mats.ledWarm, { castShadow: false });

    addRoundedBox(g, 1.65, 0.94, 0.05, 0.05, 1.5, 0.065, mats.blackMetal, 0.012);
    addBox(g, 1.58, 0.88, 0.02, 0.05, 1.5, 0.086, mats.tvScreen, { castShadow: false });
  }

  function addVanity(parent, { x, baseY, z, rotY = 0 }) {
    const g = new THREE.Group();
    g.position.set(x, baseY, z);
    g.rotation.y = rotY;
    parent.add(g);

    addBox(g, 1.1, 3.15, 0.04, 0, 1.6, 0.02, mats.woodSlat);
    addRoundedBox(g, 1.1, 0.14, 0.44, 0, 0.78, 0.22, mats.taupeCabinet, 0.02);

    const glowRing = new THREE.Mesh(new THREE.TorusGeometry(0.43, 0.02, 12, 36), mats.ledWarm);
    glowRing.position.set(0, 1.54, 0.05);
    g.add(glowRing);

    const mirror = new THREE.Mesh(new THREE.CylinderGeometry(0.41, 0.41, 0.02, 36), mats.mirror);
    mirror.rotation.x = Math.PI / 2;
    mirror.position.set(0, 1.54, 0.055);
    g.add(mirror);

    const stool = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 0.44, 24), mats.beigeFabric);
    stool.position.set(0, 0.22, 0.36);
    stool.castShadow = true;
    g.add(stool);
  }

  function addCeilingFan(parent, x, y, z) {
    const g = new THREE.Group();
    g.position.set(x, y, z);
    parent.add(g);

    const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.32, 12), mats.blackMetal);
    rod.position.y = -0.16;
    g.add(rod);
    const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.08, 20), mats.darkWood);
    hub.position.y = -0.34;
    g.add(hub);

    for (let i = 0; i < 3; i++) {
      const ang = (i / 3) * Math.PI * 2;
      const blade = new THREE.Mesh(new RoundedBoxGeometry(0.72, 0.016, 0.13, 2, 0.007), mats.darkWood);
      blade.position.set(Math.cos(ang) * 0.42, -0.34, Math.sin(ang) * 0.42);
      blade.rotation.y = -ang;
      g.add(blade);
    }
  }

  function addStaircase(parent, { x, baseY, zStart, zEnd, width, targetHeight }) {
    const steps = 16;
    const totalRun = Math.abs(zEnd - zStart);
    const dir = zEnd > zStart ? 1 : -1;
    const stepD = totalRun / steps;
    const stepH = targetHeight / steps;

    for (let i = 0; i < steps; i++) {
      const sz = zStart + dir * (i + 0.5) * stepD;
      const sy = baseY + (i + 1) * stepH;
      addRoundedBox(parent, width, 0.08, stepD + 0.04, x, sy - 0.04, sz, mats.marbleFeature, 0.015);
      addBox(parent, width - 0.08, 0.022, 0.025, x, sy - 0.09, sz - dir * (stepD / 2 - 0.01), mats.ledWarm, { castShadow: false });
    }

    const slopeLen = Math.hypot(totalRun, targetHeight);
    const slopeAng = Math.atan2(targetHeight, totalRun);
    const midZ = (zStart + zEnd) / 2;
    const midY = baseY + targetHeight / 2;

    const railGroup = new THREE.Group();
    railGroup.position.set(x + width / 2 + 0.02, midY, midZ);
    railGroup.rotation.x = dir > 0 ? -slopeAng : slopeAng;
    parent.add(railGroup);

    addBox(railGroup, 0.025, 0.98, slopeLen, 0, 0.54, 0, mats.glass, { castShadow: false });
    addRoundedBox(railGroup, 0.048, 0.048, slopeLen + 0.1, 0, 1.03, 0, mats.blackMetal, 0.012);

    stairRamps.push({
      minX: x - width / 2,
      maxX: x + width / 2,
      minZ: Math.min(zStart, zEnd) - 0.15,
      maxZ: Math.max(zStart, zEnd) + 0.15,
      zStart,
      zEnd,
      yStart: baseY,
      yEnd: baseY + targetHeight
    });
  }

  function addHallDiningDivider(parent, { z = -1.6, xStart = 1.35, xEnd = 6.0, baseY = 0, height = 3.55 }) {
    // Wall with a walk-through portal (left-center) and a viewing pass-through hole (right-center)
    addWall(parent, xStart, z, xEnd, z, baseY, height, mats.interiorWall, [
      { offset: 1.6, width: 1.55, bottom: 0, top: 2.5 }, // Walk-through portal
      { offset: 3.45, width: 1.35, bottom: 0.95, top: 2.5 } // Viewing cutout hole to see dining from hall
    ]);

    // Sleek dark wood / black trim framing around the walk-through portal (X = xStart + 1.6 = 2.95)
    const portalX = xStart + 1.6;
    addBox(parent, 0.05, 2.5, 0.22, portalX - 0.775, baseY + 1.25, z, mats.darkWood);
    addBox(parent, 0.05, 2.5, 0.22, portalX + 0.775, baseY + 1.25, z, mats.darkWood);
    addBox(parent, 1.62, 0.05, 0.22, portalX, baseY + 2.52, z, mats.darkWood);

    // Viewing cutout sill shelf + framed trim + warm LED top glow (X = xStart + 3.45 = 4.80)
    const winX = xStart + 3.45;
    addRoundedBox(parent, 1.42, 0.05, 0.28, winX, baseY + 0.95, z, mats.marbleFeature, 0.012);
    addBox(parent, 0.04, 1.55, 0.21, winX - 0.675, baseY + 1.72, z, mats.darkWood);
    addBox(parent, 0.04, 1.55, 0.21, winX + 0.675, baseY + 1.72, z, mats.darkWood);
    addBox(parent, 1.42, 0.04, 0.21, winX, baseY + 2.52, z, mats.darkWood);
    addBox(parent, 1.3, 0.02, 0.03, winX, baseY + 2.48, z, mats.ledWarm, { castShadow: false });
  }

  return {
    mats,
    colliders,
    doors,
    stairRamps,
    lights,
    paintables,
    registerPaintable,
    addCollider,
    addBox,
    addRoundedBox,
    addWall,
    addHallDiningDivider,
    addHingedDoor,
    addSlidingDoor,
    addGate,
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
  };
}
