import { PAINT_GROUPS } from './paintPalette.js';

export function createHud({
  modelDef,
  allModels,
  paintables = [],
  onBackToCatalog,
  onSwitchModel,
  onModeSelect,
  onCutawaySelect,
  onLightingSelect,
  onTeleport,
  onTouchMove,
  onDoorPromptClick,
  onPaintModeToggle,
  onToggleAllDoors
}) {
  const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
  const hasPaint = paintables.length > 0;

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

        ${hasPaint ? '<button class="hud-btn active" id="paint-toggle-btn" title="Click any wall and choose paint colors">🎨 Paint Walls</button>' : ''}
        <button class="hud-btn hud-btn-icon mobile-collapsible" id="toggle-doors-btn" title="Open or close all doors">Open All Doors</button>
        <button class="hud-btn hud-btn-icon mobile-collapsible" id="help-btn" title="Show keyboard & mouse controls">?</button>
      </div>
    </div>

    ${
      hasPaint
        ? `
      <aside class="hud-card paint-panel" id="paint-panel">
        <div class="paint-panel-header">
          <div>
            <h3>🎨 Room Wall Paint Studio</h3>
            <p class="paint-sub">Click any wall in 3D or pick below, then choose a color</p>
          </div>
          <button class="hud-btn paint-close-btn" id="paint-close-btn" title="Hide Paint Studio">✕</button>
        </div>

        <div class="paint-selected-bar">
          <span>Selected: <b id="paint-wall-label">South Accent Wall</b></span>
          <span class="paint-live-dot" id="paint-live-dot"></span>
        </div>

        <div class="paint-wall-chips" id="paint-wall-chips"></div>

        <div class="paint-swatches-wrap" id="paint-swatches-wrap">
          ${PAINT_GROUPS.map(
            (g) => `
            <div class="paint-group">
              <div class="paint-group-title">${g.name}</div>
              <div class="paint-swatch-grid">
                ${g.colors
                  .map(
                    (c) => `
                  <button class="paint-swatch-btn" data-hex="${c.hex}" data-cname="${c.name}" title="${c.name} (${c.hex})">
                    <span class="swatch-color" style="background:${c.hex}"></span>
                    <span class="swatch-name">${c.name}</span>
                  </button>`
                  )
                  .join('')}
              </div>
            </div>`
          ).join('')}
        </div>

        <div class="paint-actions-row">
          <label class="custom-color-label">
            Custom:
            <input type="color" id="custom-paint-input" value="#ece4dc" />
          </label>
          <button class="hud-btn hud-btn-icon" id="paint-all-walls-btn" title="Apply current color to all 4 main walls">Paint All 4 Walls</button>
          <button class="hud-btn hud-btn-icon" id="paint-reset-btn" title="Reset original room colors">Reset</button>
        </div>
      </aside>
    `
        : ''
    }

    <div class="fps-banner" id="fps-banner">
      ${isTouchDevice ? 'Use left thumbstick to walk · Drag screen to look · Tap walls/doors' : 'Click anywhere on the 3D view to lock mouse look · Press <b>ESC</b> to unlock cursor'}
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
      ${hasPaint ? '<div class="help-row"><span>Paint Wall</span><span class="help-key">Click Wall → Pick Color</span></div>' : ''}
      <div class="help-row"><span>Orbit Rotate / Zoom</span><span class="help-key">Drag / Pinch-Scroll</span></div>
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

  // Paint Studio Logic
  let activePaintable = paintables.find((p) => p.id === 'south_wall') || paintables[0] || null;
  let paintOpen = hasPaint;
  const paintPanelEl = root.querySelector('#paint-panel');
  const paintToggleBtn = root.querySelector('#paint-toggle-btn');
  const paintLabelEl = root.querySelector('#paint-wall-label');
  const paintDotEl = root.querySelector('#paint-live-dot');
  const paintChipsEl = root.querySelector('#paint-wall-chips');
  const customColorInput = root.querySelector('#custom-paint-input');

  function refreshPaintUI() {
    if (!hasPaint || !activePaintable) return;
    paintLabelEl.textContent = activePaintable.label;
    paintDotEl.style.background = activePaintable.currentHex;
    customColorInput.value = activePaintable.currentHex;

    paintables.forEach((p) => {
      p.setHighlighted(paintOpen && p.id === activePaintable.id);
    });

    paintChipsEl.querySelectorAll('.wall-chip').forEach((chip) => {
      const p = paintables.find((item) => item.id === chip.dataset.pid);
      chip.classList.toggle('active', p?.id === activePaintable.id);
      const dot = chip.querySelector('.wall-chip-dot');
      if (dot && p) dot.style.background = p.currentHex;
    });

    root.querySelectorAll('.paint-swatch-btn').forEach((sw) => {
      sw.classList.toggle('active', sw.dataset.hex.toLowerCase() === activePaintable.currentHex.toLowerCase());
    });
  }

  function setPaintPanelOpen(open) {
    if (!hasPaint) return;
    paintOpen = open;
    paintPanelEl.classList.toggle('hidden', !open);
    paintToggleBtn.classList.toggle('active', open);
    onPaintModeToggle?.(open);
    refreshPaintUI();
  }

  if (hasPaint) {
    paintables.forEach((p) => {
      const chip = document.createElement('button');
      chip.className = 'wall-chip';
      chip.dataset.pid = p.id;
      chip.innerHTML = `<span class="wall-chip-dot" style="background:${p.currentHex}"></span><span>${p.label.split(' (')[0]}</span>`;
      chip.addEventListener('click', () => {
        activePaintable = p;
        refreshPaintUI();
      });
      paintChipsEl.appendChild(chip);
    });

    paintToggleBtn.addEventListener('click', () => setPaintPanelOpen(!paintOpen));
    root.querySelector('#paint-close-btn').addEventListener('click', () => setPaintPanelOpen(false));

    root.querySelectorAll('.paint-swatch-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (!activePaintable) return;
        activePaintable.setColor(btn.dataset.hex);
        refreshPaintUI();
      });
    });

    customColorInput.addEventListener('input', (e) => {
      if (!activePaintable) return;
      activePaintable.setColor(e.target.value);
      refreshPaintUI();
    });

    root.querySelector('#paint-all-walls-btn').addEventListener('click', () => {
      if (!activePaintable) return;
      const hex = activePaintable.currentHex;
      paintables
        .filter((p) => ['north_wall', 'east_wall', 'south_wall', 'west_wall'].includes(p.id))
        .forEach((p) => p.setColor(hex));
      refreshPaintUI();
    });

    root.querySelector('#paint-reset-btn').addEventListener('click', () => {
      paintables.forEach((p) => p.setColor(p.defaultHex));
      refreshPaintUI();
    });

    refreshPaintUI();
  }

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
    setLightingUI(mode) {
      const btns = root.querySelectorAll('[data-group="lighting"] .hud-btn');
      btns.forEach((b) => b.classList.toggle('active', b.dataset.lighting === mode));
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
    selectPaintable(paintable) {
      if (!paintable) return;
      activePaintable = paintable;
      setPaintPanelOpen(true);
    },
    dispose() {
      document.removeEventListener('pointerlockchange', onPointerLockChange);
      root.remove();
    }
  };
}
