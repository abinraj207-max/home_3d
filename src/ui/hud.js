export function createHud({
  modelDef,
  allModels,
  onBackToCatalog,
  onSwitchModel,
  onModeSelect,
  onCutawaySelect,
  onLightingSelect,
  onTeleport,
  onToggleAllDoors
}) {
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
        </div>
        <h1>${modelDef.code}: ${modelDef.name}</h1>
        <div class="brand-subtitle">
          <span>${modelDef.plotSize} · ${modelDef.bedsBaths}</span>
          <span class="room-badge"><span class="room-dot"></span><span id="room-name">Exterior Front</span></span>
        </div>
      </div>

      <div class="hud-card controls-cluster">
        <div class="btn-group" data-group="mode">
          <button class="hud-btn active" data-mode="orbit">Orbit / Rotate</button>
          <button class="hud-btn" data-mode="fps">FPS Walk Inside</button>
        </div>

        <div class="btn-group" data-group="cutaway">
          <button class="hud-btn active" data-cutaway="full">Full House</button>
          ${modelDef.hasFirstFloor ? '<button class="hud-btn" data-cutaway="ff">1F Plan</button>' : ''}
          <button class="hud-btn" data-cutaway="gf">GF Plan</button>
        </div>

        <div class="btn-group" data-group="lighting">
          <button class="hud-btn active" data-lighting="dusk">Dusk</button>
          <button class="hud-btn" data-lighting="day">Day</button>
          <button class="hud-btn" data-lighting="night">Night</button>
        </div>

        <button class="hud-btn hud-btn-icon" id="toggle-doors-btn" title="Open or close all doors">Open All Doors</button>
        <button class="hud-btn hud-btn-icon" id="help-btn" title="Show keyboard & mouse controls">?</button>
      </div>
    </div>

    <div class="fps-banner" id="fps-banner">
      Click anywhere on the 3D view to lock mouse look · Press <b>ESC</b> to unlock cursor
    </div>

    <div class="crosshair" id="crosshair"></div>
    <div class="interaction-prompt" id="door-prompt"></div>

    <div class="hud-card help-panel hidden" id="help-panel">
      <h3>Controls</h3>
      <div class="help-row"><span>Walk (FPS)</span><span class="help-key">W A S D / Arrows</span></div>
      <div class="help-row"><span>Look Around</span><span class="help-key">Mouse (Click View)</span></div>
      <div class="help-row"><span>Sprint / Jump</span><span class="help-key">Shift / Space</span></div>
      <div class="help-row"><span>Open / Close Door/Gate</span><span class="help-key">E or Left Click</span></div>
      <div class="help-row"><span>Orbit Rotate / Zoom</span><span class="help-key">Drag / Scroll</span></div>
      <div class="help-row"><span>Orbit Pan</span><span class="help-key">Right-Drag</span></div>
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

  root.querySelector('#back-to-catalog').addEventListener('click', () => onBackToCatalog?.());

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

  let currentMode = 'orbit';
  const onPointerLockChange = () => {
    const locked = document.pointerLockElement !== null;
    fpsBannerEl.classList.toggle('visible', currentMode === 'fps' && !locked);
  };
  document.addEventListener('pointerlockchange', onPointerLockChange);

  return {
    setModeUI(mode) {
      currentMode = mode;
      const btns = root.querySelectorAll('[data-group="mode"] .hud-btn');
      btns.forEach((b) => b.classList.toggle('active', b.dataset.mode === mode));
      crosshairEl.classList.toggle('visible', mode === 'fps');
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
      doorPromptEl.innerHTML = `Press <kbd>E</kbd> or Click to ${action} <b>${door.label}</b>`;
      doorPromptEl.classList.add('visible');
      crosshairEl.classList.add('interactive');
    },
    dispose() {
      document.removeEventListener('pointerlockchange', onPointerLockChange);
      root.remove();
    }
  };
}
