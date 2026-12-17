export function createHud({
  modelDef,
  allModels,
  onBackToCatalog,
  onSwitchModel,
  onModeSelect,
  onCutawaySelect,
  onLightingSelect,
  onTeleport,
  onTouchMove,
  onDoorPromptClick,
  onToggleAllDoors
}) {
  const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0;

  const root = document.createElement('div');
  root.innerHTML = `
    <div class="hud-top-bar">
      <div class="hud-card brand-title">
        <div class="brand-top-row">
          <button class="hud-btn hud-btn-back" id="back-to-catalog">← Models</button>
          <div class="model-switcher-pills">
            ${allModels
              .map(
                (m) =>
                  `<button class="hud-btn pill-btn ${m.id === modelDef.id ? 'active' : ''}" data-model-id="${m.id}">${m.code}</button>`
              )
              .join('')}
          </div>
          <button class="hud-btn hud-btn-icon mobile-only-btn" id="mobile-menu-btn" title="Toggle options">⚙</button>
        </div>
        <h1>${modelDef.code}: ${modelDef.name}</h1>
        <div class="brand-subtitle">
          <span class="subtitle-meta">${modelDef.plotSize} · ${modelDef.bedsBaths}</span>
          <span class="room-badge"><span class="room-dot"></span><span id="room-name">Exterior Front</span></span>
        </div>
      </div>

      <div class="hud-card controls-cluster" id="controls-cluster">
        <div class="btn-group" data-group="mode">
          <button class="hud-btn active" data-mode="orbit">Orbit / Rotate</button>
          <button class="hud-btn" data-mode="fps">FPS Walk Inside</button>
        </div>

        <div class="btn-group mobile-collapsible" data-group="cutaway">
          <button class="hud-btn active" data-cutaway="full">Full House</button>
          ${modelDef.hasFirstFloor ? '<button class="hud-btn" data-cutaway="ff">1F Plan</button>' : ''}
          <button class="hud-btn" data-cutaway="gf">GF Plan</button>
        </div>

        <div class="btn-group mobile-collapsible" data-group="lighting">
          <button class="hud-btn active" data-lighting="dusk">Dusk</button>
          <button class="hud-btn" data-lighting="day">Day</button>
          <button class="hud-btn" data-lighting="night">Night</button>
        </div>

        <button class="hud-btn hud-btn-icon mobile-collapsible" id="toggle-doors-btn" title="Open or close all doors">Open All Doors</button>
        <button class="hud-btn hud-btn-icon mobile-collapsible" id="help-btn" title="Show keyboard & mouse controls">?</button>
      </div>
    </div>

    <div class="fps-banner" id="fps-banner">
      ${isTouchDevice ? 'Use left thumbstick to walk · Drag screen to look · Tap doors to open' : 'Click anywhere on the 3D view to lock mouse look · Press <b>ESC</b> to unlock cursor'}
    </div>

    <div class="crosshair" id="crosshair"></div>
    <button class="interaction-prompt" id="door-prompt" type="button"></button>

    <div class="mobile-joystick" id="mobile-joystick">
      <div class="joystick-ring">
        <div class="joystick-knob" id="joystick-knob"></div>
      </div>
      <span class="joystick-label">WALK</span>
    </div>

    <div class="hud-card help-panel hidden" id="help-panel">
      <h3>Controls</h3>
      <div class="help-row"><span>Walk (FPS)</span><span class="help-key">W A S D / Thumbstick</span></div>
      <div class="help-row"><span>Look Around</span><span class="help-key">Mouse / Drag Screen</span></div>
      <div class="help-row"><span>Sprint / Jump</span><span class="help-key">Shift / Space</span></div>
      <div class="help-row"><span>Open / Close Door</span><span class="help-key">E or Tap Door</span></div>
      <div class="help-row"><span>Orbit Rotate / Zoom</span><span class="help-key">Drag / Pinch-Scroll</span></div>
      <div class="help-row"><span>Climb Stairs</span><span class="help-key">Walk up / down</span></div>
    </div>

    <div class="hud-card hud-bottom-bar" id="teleport-bar"></div>
  `;
  document.body.appendChild(root);

  const roomNameEl = root.querySelector('#room-name');
  const crosshairEl = root.querySelector('#crosshair');
  const doorPromptEl = root.querySelector('#door-prompt');
  const fpsBannerEl = root.querySelector('#fps-banner');
  const helpPanelEl = root.querySelector('#help-panel');
  const teleportBarEl = root.querySelector('#teleport-bar');
  const toggleDoorsBtn = root.querySelector('#toggle-doors-btn');
  const controlsClusterEl = root.querySelector('#controls-cluster');
  const joystickEl = root.querySelector('#mobile-joystick');
  const joystickKnobEl = root.querySelector('#joystick-knob');

  root.querySelector('#back-to-catalog').addEventListener('click', () => onBackToCatalog?.());
  root.querySelector('#mobile-menu-btn').addEventListener('click', () => {
    controlsClusterEl.classList.toggle('mobile-expanded');
  });

  doorPromptEl.addEventListener('click', (e) => {
    e.stopPropagation();
    onDoorPromptClick?.();
  });

  root.querySelectorAll('[data-model-id]').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (btn.dataset.modelId !== modelDef.id) {
        onSwitchModel?.(btn.dataset.modelId);
      }
    });
  });

  let allDoorsOpen = false;
  toggleDoorsBtn.addEventListener('click', () => {
    allDoorsOpen = !allDoorsOpen;
    toggleDoorsBtn.textContent = allDoorsOpen ? 'Close All Doors' : 'Open All Doors';
    onToggleAllDoors?.(allDoorsOpen);
  });

  root.querySelector('#help-btn').addEventListener('click', () => {
    helpPanelEl.classList.toggle('hidden');
  });

  function setupGroup(groupName, attr, handler) {
    const btns = root.querySelectorAll(`[data-group="${groupName}"] .hud-btn`);
    btns.forEach((btn) => {
      btn.addEventListener('click', () => {
        btns.forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        handler?.(btn.dataset[attr]);
      });
    });
  }

  setupGroup('mode', 'mode', onModeSelect);
  setupGroup('cutaway', 'cutaway', onCutawaySelect);
  setupGroup('lighting', 'lighting', onLightingSelect);

  modelDef.presets.forEach((preset) => {
    const btn = document.createElement('button');
    btn.className = 'teleport-btn';
    btn.textContent = preset.label;
    btn.addEventListener('click', () => onTeleport?.(preset));
    teleportBarEl.appendChild(btn);
  });

  // Virtual Touch Joystick handling
  let joyTouchId = null;
  let joyCenter = { x: 0, y: 0 };
  const maxRadius = 34;

  function updateJoystick(clientX, clientY) {
    const dx = clientX - joyCenter.x;
    const dy = clientY - joyCenter.y;
    const dist = Math.hypot(dx, dy);
    const clamped = Math.min(dist, maxRadius);
    const ang = Math.atan2(dy, dx);
    const kx = Math.cos(ang) * clamped;
    const ky = Math.sin(ang) * clamped;
    joystickKnobEl.style.transform = `translate(${kx}px, ${ky}px)`;
    onTouchMove?.(kx / maxRadius, -ky / maxRadius);
  }

  joystickEl.addEventListener('touchstart', (e) => {
    e.stopPropagation();
    const t = e.changedTouches[0];
    joyTouchId = t.identifier;
    const rect = joystickEl.getBoundingClientRect();
    joyCenter = { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 };
    updateJoystick(t.clientX, t.clientY);
  }, { passive: true });

  joystickEl.addEventListener('touchmove', (e) => {
    e.stopPropagation();
    for (const t of e.changedTouches) {
      if (t.identifier === joyTouchId) {
        updateJoystick(t.clientX, t.clientY);
      }
    }
  }, { passive: true });

  const resetJoystick = (e) => {
    for (const t of e.changedTouches) {
      if (t.identifier === joyTouchId) {
        joyTouchId = null;
        joystickKnobEl.style.transform = 'translate(0px, 0px)';
        onTouchMove?.(0, 0);
      }
    }
  };
  joystickEl.addEventListener('touchend', resetJoystick, { passive: true });
  joystickEl.addEventListener('touchcancel', resetJoystick, { passive: true });

  let currentMode = 'orbit';
  const onPointerLockChange = () => {
    const locked = document.pointerLockElement !== null;
    fpsBannerEl.classList.toggle('visible', currentMode === 'fps' && !locked && !isTouchDevice);
  };
  document.addEventListener('pointerlockchange', onPointerLockChange);

  return {
    setModeUI(mode) {
      currentMode = mode;
      const btns = root.querySelectorAll('[data-group="mode"] .hud-btn');
      btns.forEach((b) => b.classList.toggle('active', b.dataset.mode === mode));
      crosshairEl.classList.toggle('visible', mode === 'fps');
      joystickEl.classList.toggle('visible', mode === 'fps' && (isTouchDevice || window.innerWidth <= 900));
      fpsBannerEl.classList.toggle('visible', mode === 'fps' && document.pointerLockElement === null);
    },
    setRoomName(name) {
      if (roomNameEl.textContent !== name) {
        roomNameEl.textContent = name;
      }
    },
    setHoveredDoor(door) {
      if (!door) {
        doorPromptEl.classList.remove('visible');
        crosshairEl.classList.remove('interactive');
        return;
      }
      const action = door.isOpen ? 'Close' : 'Open';
      doorPromptEl.innerHTML = isTouchDevice
        ? `Tap to ${action} <b>${door.label}</b>`
        : `Press <kbd>E</kbd> or Click to ${action} <b>${door.label}</b>`;
      doorPromptEl.classList.add('visible');
      crosshairEl.classList.add('interactive');
    },
    dispose() {
      document.removeEventListener('pointerlockchange', onPointerLockChange);
      root.remove();
    }
  };
}
