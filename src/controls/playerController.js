import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';

export function createPlayerController({ camera, domElement, buildCtx, modelDef, onModeChange, onHoverDoor, onSelectPaintable }) {
  const orbit = new OrbitControls(camera, domElement);
  orbit.enableDamping = true;
  orbit.dampingFactor = 0.07;
  orbit.maxPolarAngle = Math.PI * 0.495;
  orbit.minDistance = 0.7;
  orbit.maxDistance = 38;

  const initialPreset = modelDef.presets[0];
  camera.position.set(...initialPreset.orbitPos);
  orbit.target.set(...initialPreset.orbitTarget);
  orbit.update();

  let mode = 'orbit';
  const eyeHeight = 1.65;
  const playerRadius = 0.28;

  const fpsFeetPos = new THREE.Vector3(...initialPreset.fpsPos);
  let yaw = initialPreset.fpsYaw ?? 0;
  let pitch = 0;
  let velocityY = 0;
  let isGrounded = true;

  const keys = new Set();
  const raycaster = new THREE.Raycaster();
  const doorMeshes = buildCtx.doors.flatMap((d) => d.meshes);
  const paintableMeshes = (buildCtx.paintables || []).flatMap((p) => p.meshes);
  let hoveredDoor = null;
  let paintModeEnabled = paintableMeshes.length > 0;

  let isDraggingLook = false;
  let pointerDownPos = { x: 0, y: 0 };
  let touchLookId = null;
  let touchLast = { x: 0, y: 0 };
  let touchStartPos = { x: 0, y: 0 };
  const touchMoveVec = { x: 0, y: 0 }; // x = strafe (-1..1), y = forward (-1..1)

  function getSurfaceHeight(x, z, curFeetY) {
    return modelDef.getSurfaceHeight(x, z, curFeetY, buildCtx.stairRamps);
  }

  function setMode(nextMode) {
    if (mode === nextMode) return;
    mode = nextMode;

    if (mode === 'fps') {
      orbit.enabled = false;
      const curY = camera.position.y;
      if (curY > 0.5 && curY < 8.5 && Math.abs(camera.position.x) < 12 && Math.abs(camera.position.z) < 12) {
        const floorY = getSurfaceHeight(camera.position.x, camera.position.z, curY - eyeHeight);
        fpsFeetPos.set(camera.position.x, floorY, camera.position.z);
        const dir = new THREE.Vector3();
        camera.getWorldDirection(dir);
        yaw = Math.atan2(-dir.x, -dir.z);
        pitch = Math.asin(THREE.MathUtils.clamp(dir.y, -0.95, 0.95));
      }
      applyFpsCamera();
      tryPointerLock();
    } else {
      if (document.pointerLockElement === domElement) {
        document.exitPointerLock();
      }
      orbit.enabled = true;
      const forward = new THREE.Vector3(0, 0, -1).applyEuler(new THREE.Euler(pitch, yaw, 0, 'YXZ'));
      orbit.target.copy(camera.position).addScaledVector(forward, 3.0);
      orbit.update();
    }
    onModeChange?.(mode);
  }

  function tryPointerLock() {
    if (mode === 'fps' && document.pointerLockElement !== domElement) {
      domElement.requestPointerLock?.();
    }
  }

  function teleport(preset) {
    if (mode === 'orbit') {
      camera.position.set(...preset.orbitPos);
      orbit.target.set(...preset.orbitTarget);
      orbit.update();
    } else {
      fpsFeetPos.set(...preset.fpsPos);
      yaw = preset.fpsYaw ?? 0;
      pitch = 0;
      velocityY = 0;
      isGrounded = true;
      applyFpsCamera();
    }
  }

  function applyFpsCamera() {
    camera.position.set(fpsFeetPos.x, fpsFeetPos.y + eyeHeight, fpsFeetPos.z);
    camera.rotation.order = 'YXZ';
    camera.rotation.y = yaw;
    camera.rotation.x = pitch;
    camera.rotation.z = 0;
  }

  function collidesAt(nx, ny, nz) {
    const pMinY = ny + 0.38;
    const pMaxY = ny + 1.72;
    for (const c of buildCtx.colliders) {
      if (!c.enabled) continue;
      if (pMaxY <= c.minY || pMinY >= c.maxY) continue;
      if (
        nx + playerRadius > c.minX &&
        nx - playerRadius < c.maxX &&
        nz + playerRadius > c.minZ &&
        nz - playerRadius < c.maxZ
      ) {
        return true;
      }
    }
    if (nx < -16 || nx > 16 || nz < -16 || nz > 16) return true;
    return false;
  }

  function updateHoveredDoor(pointerNdc = { x: 0, y: 0 }) {
    raycaster.setFromCamera(pointerNdc, camera);
    const hits = raycaster.intersectObjects(doorMeshes, false);
    const maxDist = mode === 'fps' ? 4.4 : 32.0;
    if (hits.length > 0 && hits[0].distance <= maxDist) {
      const door = hits[0].object.userData.door;
      if (door !== hoveredDoor) {
        hoveredDoor = door;
        onHoverDoor?.(hoveredDoor);
      }
    } else if (hoveredDoor !== null) {
      hoveredDoor = null;
      onHoverDoor?.(null);
    }
  }

  function trySelectPaintable(pointerNdc = { x: 0, y: 0 }) {
    if (!paintModeEnabled || paintableMeshes.length === 0) return false;
    raycaster.setFromCamera(pointerNdc, camera);
    const hits = raycaster.intersectObjects([...doorMeshes, ...paintableMeshes], false);
    if (hits.length > 0 && hits[0].object.userData.paintable) {
      onSelectPaintable?.(hits[0].object.userData.paintable);
      return true;
    }
    return false;
  }

  function interactDoor() {
    if (hoveredDoor) {
      hoveredDoor.toggle();
      onHoverDoor?.(hoveredDoor);
      return true;
    }
    return false;
  }

  function onKeyDown(e) {
    keys.add(e.code);
    if (e.code === 'KeyE') interactDoor();
  }

  function onKeyUp(e) {
    keys.delete(e.code);
  }

  function onMouseDown(e) {
    pointerDownPos = { x: e.clientX, y: e.clientY };
    if (mode === 'fps') {
      if (document.pointerLockElement !== domElement) {
        tryPointerLock();
        isDraggingLook = true;
      } else if (e.button === 0) {
        if (!interactDoor()) trySelectPaintable({ x: 0, y: 0 });
      }
    }
  }

  function onMouseUp(e) {
    isDraggingLook = false;
    const dist = Math.hypot(e.clientX - pointerDownPos.x, e.clientY - pointerDownPos.y);
    if (mode === 'orbit' && dist < 5 && e.button === 0) {
      const rect = domElement.getBoundingClientRect();
      const ndc = {
        x: ((e.clientX - rect.left) / rect.width) * 2 - 1,
        y: -((e.clientY - rect.top) / rect.height) * 2 + 1
      };
      updateHoveredDoor(ndc);
      if (hoveredDoor) {
        interactDoor();
      } else {
        trySelectPaintable(ndc);
      }
    }
  }

  function onMouseMove(e) {
    if (mode === 'fps') {
      if (document.pointerLockElement === domElement || isDraggingLook) {
        yaw -= e.movementX * 0.0022;
        pitch -= e.movementY * 0.0022;
        pitch = THREE.MathUtils.clamp(pitch, -Math.PI * 0.46, Math.PI * 0.46);
      }
    } else {
      const rect = domElement.getBoundingClientRect();
      const ndc = {
        x: ((e.clientX - rect.left) / rect.width) * 2 - 1,
        y: -((e.clientY - rect.top) / rect.height) * 2 + 1
      };
      updateHoveredDoor(ndc);
    }
  }

  function onTouchStart(e) {
    if (e.touches.length === 1) {
      const t = e.touches[0];
      touchStartPos = { x: t.clientX, y: t.clientY };
      if (mode === 'fps' && touchLookId === null) {
        touchLookId = t.identifier;
        touchLast = { x: t.clientX, y: t.clientY };
      }
    }
  }

  function onTouchMove(e) {
    if (mode !== 'fps') return;
    for (const t of e.changedTouches) {
      if (t.identifier === touchLookId) {
        const dx = t.clientX - touchLast.x;
        const dy = t.clientY - touchLast.y;
        touchLast = { x: t.clientX, y: t.clientY };
        yaw -= dx * 0.0045;
        pitch -= dy * 0.0045;
        pitch = THREE.MathUtils.clamp(pitch, -Math.PI * 0.46, Math.PI * 0.46);
      }
    }
  }

  function onTouchEnd(e) {
    for (const t of e.changedTouches) {
      const dist = Math.hypot(t.clientX - touchStartPos.x, t.clientY - touchStartPos.y);
      if (dist < 10) {
        const rect = domElement.getBoundingClientRect();
        const ndc = {
          x: ((t.clientX - rect.left) / rect.width) * 2 - 1,
          y: -((t.clientY - rect.top) / rect.height) * 2 + 1
        };
        updateHoveredDoor(ndc);
        if (hoveredDoor) interactDoor();
        else trySelectPaintable(ndc);
      }
      if (t.identifier === touchLookId) {
        touchLookId = null;
      }
    }
  }

  window.addEventListener('keydown', onKeyDown);
  window.addEventListener('keyup', onKeyUp);
  domElement.addEventListener('mousedown', onMouseDown);
  window.addEventListener('mouseup', onMouseUp);
  window.addEventListener('mousemove', onMouseMove);
  domElement.addEventListener('touchstart', onTouchStart, { passive: true });
  domElement.addEventListener('touchmove', onTouchMove, { passive: true });
  domElement.addEventListener('touchend', onTouchEnd, { passive: true });

  function update(dt) {
    for (const d of buildCtx.doors) {
      d.update(dt);
    }

    if (mode === 'orbit') {
      orbit.update();
      return;
    }

    let moveForward = touchMoveVec.y;
    let moveRight = touchMoveVec.x;
    if (keys.has('KeyW') || keys.has('ArrowUp')) moveForward += 1;
    if (keys.has('KeyS') || keys.has('ArrowDown')) moveForward -= 1;
    if (keys.has('KeyD') || keys.has('ArrowRight')) moveRight += 1;
    if (keys.has('KeyA') || keys.has('ArrowLeft')) moveRight -= 1;

    const speed = keys.has('ShiftLeft') || keys.has('ShiftRight') ? 5.8 : 3.5;

    if (Math.abs(moveForward) > 0.02 || Math.abs(moveRight) > 0.02) {
      const mag = Math.min(1, Math.hypot(moveForward, moveRight));
      const forwardVec = new THREE.Vector3(-Math.sin(yaw), 0, -Math.cos(yaw));
      const rightVec = new THREE.Vector3(Math.cos(yaw), 0, -Math.sin(yaw));
      const moveVec = new THREE.Vector3()
        .addScaledVector(forwardVec, moveForward)
        .addScaledVector(rightVec, moveRight)
        .normalize()
        .multiplyScalar(speed * mag * dt);

      const targetX = fpsFeetPos.x + moveVec.x;
      if (!collidesAt(targetX, fpsFeetPos.y, fpsFeetPos.z)) {
        fpsFeetPos.x = targetX;
      }

      const targetZ = fpsFeetPos.z + moveVec.z;
      if (!collidesAt(fpsFeetPos.x, fpsFeetPos.y, targetZ)) {
        fpsFeetPos.z = targetZ;
      }
    }

    const groundY = getSurfaceHeight(fpsFeetPos.x, fpsFeetPos.z, fpsFeetPos.y);

    if (keys.has('Space') && isGrounded) {
      velocityY = 4.6;
      isGrounded = false;
    }

    if (!isGrounded || fpsFeetPos.y > groundY + 0.05) {
      velocityY -= 14.5 * dt;
      fpsFeetPos.y += velocityY * dt;
      if (fpsFeetPos.y <= groundY) {
        fpsFeetPos.y = groundY;
        velocityY = 0;
        isGrounded = true;
      }
    } else {
      fpsFeetPos.y += (groundY - fpsFeetPos.y) * Math.min(1, dt * 16);
      isGrounded = true;
    }

    applyFpsCamera();
    updateHoveredDoor({ x: 0, y: 0 });
  }

  function dispose() {
    if (document.pointerLockElement === domElement) {
      document.exitPointerLock?.();
    }
    window.removeEventListener('keydown', onKeyDown);
    window.removeEventListener('keyup', onKeyUp);
    domElement.removeEventListener('mousedown', onMouseDown);
    window.removeEventListener('mouseup', onMouseUp);
    window.removeEventListener('mousemove', onMouseMove);
    domElement.removeEventListener('touchstart', onTouchStart);
    domElement.removeEventListener('touchmove', onTouchMove);
    domElement.removeEventListener('touchend', onTouchEnd);
    orbit.dispose();
  }

  return {
    getMode: () => mode,
    setMode,
    teleport,
    update,
    interactDoor,
    setTouchMove(x, y) {
      touchMoveVec.x = x;
      touchMoveVec.y = y;
    },
    setPaintMode(enabled) {
      paintModeEnabled = enabled;
    },
    getPlayerPosition: () => camera.position,
    dispose
  };
}
