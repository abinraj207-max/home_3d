import * as THREE from 'three';

function createCanvas(w, h) {
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  return canvas;
}

function makeTexture(canvas, repeatX = 1, repeatY = 1, srgb = true) {
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(repeatX, repeatY);
  if (srgb) tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 16;
  return tex;
}

export function createMarbleTexture({
  base = '#ece5da',
  vein = '#c7bcb0',
  vein2 = '#dfd5c7',
  tiles = 2,
  repeat = 1
} = {}) {
  const size = 1024;
  const c = createCanvas(size, size);
  const ctx = c.getContext('2d');

  ctx.fillStyle = base;
  ctx.fillRect(0, 0, size, size);

  for (let i = 0; i < 70; i++) {
    const x = Math.random() * size;
    const y = Math.random() * size;
    const r = 60 + Math.random() * 200;
    const grad = ctx.createRadialGradient(x, y, 4, x, y, r);
    grad.addColorStop(0, vein2 + '38');
    grad.addColorStop(1, vein2 + '00');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
  }

  for (let v = 0; v < 22; v++) {
    ctx.beginPath();
    let x = Math.random() * size;
    let y = Math.random() * size;
    ctx.moveTo(x, y);
    for (let s = 0; s < 18; s++) {
      x += (Math.random() - 0.35) * 90;
      y += (Math.random() - 0.5) * 80;
      ctx.lineTo(x, y);
    }
    ctx.strokeStyle = v % 3 === 0 ? vein + 'aa' : vein + '40';
    ctx.lineWidth = v % 3 === 0 ? 2.4 : 1.1;
    ctx.stroke();
  }

  if (tiles > 1) {
    ctx.strokeStyle = 'rgba(90, 80, 70, 0.14)';
    ctx.lineWidth = 2;
    const step = size / tiles;
    for (let i = 0; i < tiles; i++) {
      ctx.beginPath();
      ctx.moveTo(i * step, 0);
      ctx.lineTo(i * step, size);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, i * step);
      ctx.lineTo(size, i * step);
      ctx.stroke();
    }
  }

  return makeTexture(c, repeat, repeat, true);
}

export function createWoodSlatPair({
  wood = '#82522d',
  dark = '#261409',
  highlight = '#a56d42',
  slats = 16,
  repeatX = 2,
  repeatY = 1
} = {}) {
  const size = 512;
  const c = createCanvas(size, size);
  const bump = createCanvas(size, size);
  const ctx = c.getContext('2d');
  const btx = bump.getContext('2d');
  const slatW = size / slats;

  ctx.fillStyle = dark;
  ctx.fillRect(0, 0, size, size);
  btx.fillStyle = '#181818';
  btx.fillRect(0, 0, size, size);

  for (let i = 0; i < slats; i++) {
    const x = i * slatW;
    const gap = Math.max(4, slatW * 0.25);
    const w = slatW - gap;
    const grad = ctx.createLinearGradient(x, 0, x + w, 0);
    grad.addColorStop(0, dark);
    grad.addColorStop(0.15, wood);
    grad.addColorStop(0.5, highlight);
    grad.addColorStop(0.85, wood);
    grad.addColorStop(1, dark);
    ctx.fillStyle = grad;
    ctx.fillRect(x + gap * 0.5, 0, w, size);

    const bgrad = btx.createLinearGradient(x, 0, x + w, 0);
    bgrad.addColorStop(0, '#555555');
    bgrad.addColorStop(0.2, '#e8e8e8');
    bgrad.addColorStop(0.8, '#e8e8e8');
    bgrad.addColorStop(1, '#555555');
    btx.fillStyle = bgrad;
    btx.fillRect(x + gap * 0.5, 0, w, size);

    ctx.strokeStyle = 'rgba(38, 18, 8, 0.16)';
    ctx.lineWidth = 1;
    for (let g = 0; g < 4; g++) {
      const gx = x + gap * 0.5 + (g + 0.5) * (w / 4);
      ctx.beginPath();
      ctx.moveTo(gx, 0);
      ctx.lineTo(gx + (Math.random() - 0.5) * 2, size);
      ctx.stroke();
    }
  }

  return {
    map: makeTexture(c, repeatX, repeatY, true),
    bumpMap: makeTexture(bump, repeatX, repeatY, false)
  };
}

export function createWoodGrainTexture({ base = '#8a5a36', dark = '#5a361b', repeat = 1 } = {}) {
  const size = 512;
  const c = createCanvas(size, size);
  const ctx = c.getContext('2d');
  ctx.fillStyle = base;
  ctx.fillRect(0, 0, size, size);

  for (let i = 0; i < 110; i++) {
    const y = (i / 110) * size;
    ctx.strokeStyle = i % 2 === 0 ? dark + '38' : '#b8855828';
    ctx.lineWidth = 1 + Math.random() * 2.5;
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.bezierCurveTo(size * 0.3, y + (Math.random() - 0.5) * 14, size * 0.7, y + (Math.random() - 0.5) * 14, size, y);
    ctx.stroke();
  }
  return makeTexture(c, repeat, repeat, true);
}

export function createStackedStonePair(repeatX = 1.5, repeatY = 3) {
  const size = 512;
  const c = createCanvas(size, size);
  const bump = createCanvas(size, size);
  const ctx = c.getContext('2d');
  const btx = bump.getContext('2d');

  ctx.fillStyle = '#403f3d';
  ctx.fillRect(0, 0, size, size);
  btx.fillStyle = '#202020';
  btx.fillRect(0, 0, size, size);

  const rows = 14;
  const rowH = size / rows;
  const shades = ['#6d6c68', '#7e7c77', '#5a5956', '#8d8b85', '#63625e'];

  for (let r = 0; r < rows; r++) {
    let x = (r % 2) * -35;
    while (x < size) {
      const w = 50 + Math.random() * 80;
      const shadeIdx = Math.floor(Math.random() * shades.length);
      ctx.fillStyle = shades[shadeIdx];
      ctx.fillRect(x + 2, r * rowH + 2, w - 4, rowH - 4);
      ctx.fillStyle = 'rgba(255,255,255,0.09)';
      ctx.fillRect(x + 2, r * rowH + 2, w - 4, 3);
      ctx.fillStyle = 'rgba(0,0,0,0.24)';
      ctx.fillRect(x + 2, (r + 1) * rowH - 4, w - 4, 2);

      const heightVal = 145 + shadeIdx * 20;
      btx.fillStyle = `rgb(${heightVal},${heightVal},${heightVal})`;
      btx.fillRect(x + 2, r * rowH + 2, w - 4, rowH - 4);
      x += w;
    }
  }
  return {
    map: makeTexture(c, repeatX, repeatY, true),
    bumpMap: makeTexture(bump, repeatX, repeatY, false)
  };
}

export function createStuccoBumpTexture(repeat = 6) {
  const size = 256;
  const c = createCanvas(size, size);
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#808080';
  ctx.fillRect(0, 0, size, size);
  for (let i = 0; i < 4000; i++) {
    const v = 110 + Math.floor(Math.random() * 36);
    ctx.fillStyle = `rgb(${v},${v},${v})`;
    ctx.fillRect(Math.random() * size, Math.random() * size, 2, 2);
  }
  return makeTexture(c, repeat, repeat, false);
}

export function createPaverTexture(repeatX = 5, repeatY = 5) {
  const size = 512;
  const c = createCanvas(size, size);
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#252930';
  ctx.fillRect(0, 0, size, size);

  const cols = 4;
  const rows = 4;
  const w = size / cols;
  const h = size / rows;
  for (let r = 0; r < rows; r++) {
    for (let col = 0; col < cols; col++) {
      const shade = 54 + Math.floor(Math.random() * 18);
      ctx.fillStyle = `rgb(${shade}, ${shade + 4}, ${shade + 10})`;
      ctx.fillRect(col * w + 3, r * h + 3, w - 6, h - 6);
    }
  }
  return makeTexture(c, repeatX, repeatY, true);
}

export function createAsphaltTexture(repeatX = 8, repeatY = 2) {
  const size = 256;
  const c = createCanvas(size, size);
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#22252b';
  ctx.fillRect(0, 0, size, size);
  for (let i = 0; i < 3500; i++) {
    const v = 26 + Math.floor(Math.random() * 24);
    ctx.fillStyle = `rgb(${v},${v + 2},${v + 5})`;
    ctx.fillRect(Math.random() * size, Math.random() * size, 2, 2);
  }
  return makeTexture(c, repeatX, repeatY, true);
}

export function createGrassTexture(repeat = 10) {
  const size = 512;
  const c = createCanvas(size, size);
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#294c24';
  ctx.fillRect(0, 0, size, size);

  for (let i = 0; i < 6000; i++) {
    const x = Math.random() * size;
    const y = Math.random() * size;
    ctx.fillStyle = i % 3 === 0 ? '#3b6a2f' : i % 3 === 1 ? '#1f3e1b' : '#4a7a38';
    ctx.fillRect(x, y, 2, 6);
  }
  return makeTexture(c, repeat, repeat, true);
}

export function createRugTexture(base = '#cfc6b8') {
  const size = 512;
  const c = createCanvas(size, size);
  const ctx = c.getContext('2d');
  ctx.fillStyle = base;
  ctx.fillRect(0, 0, size, size);

  for (let y = 0; y < size; y += 3) {
    ctx.fillStyle = y % 6 === 0 ? 'rgba(255,255,255,0.08)' : 'rgba(60,50,40,0.06)';
    ctx.fillRect(0, y, size, 1.5);
  }
  for (let x = 0; x < size; x += 4) {
    ctx.fillStyle = 'rgba(80,70,55,0.05)';
    ctx.fillRect(x, 0, 1.5, size);
  }
  ctx.strokeStyle = 'rgba(110, 95, 78, 0.25)';
  ctx.lineWidth = 10;
  ctx.strokeRect(18, 18, size - 36, size - 36);
  return makeTexture(c, 1, 1, true);
}

export function createArtworkTexture(style = 'mountains') {
  const c = createCanvas(512, 384);
  const ctx = c.getContext('2d');

  const bg = ctx.createLinearGradient(0, 0, 0, 384);
  bg.addColorStop(0, '#efe7da');
  bg.addColorStop(1, '#ddd0be');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 512, 384);

  if (style === 'mountains') {
    const layers = [
      { y: 185, amp: 50, color: '#bfa98e' },
      { y: 230, amp: 45, color: '#9c8366' },
      { y: 280, amp: 38, color: '#6b553d' },
      { y: 325, amp: 24, color: '#453425' }
    ];
    layers.forEach((layer, idx) => {
      ctx.beginPath();
      ctx.moveTo(0, 384);
      for (let x = 0; x <= 512; x += 16) {
        const y = layer.y - Math.sin(x * 0.012 + idx * 1.7) * layer.amp - Math.cos(x * 0.028 + idx) * 18;
        ctx.lineTo(x, y);
      }
      ctx.lineTo(512, 384);
      ctx.closePath();
      ctx.fillStyle = layer.color;
      ctx.fill();
    });
  } else {
    ctx.strokeStyle = '#5f6b4e';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(256, 360);
    ctx.quadraticCurveTo(240, 200, 265, 55);
    ctx.stroke();

    const leaves = [
      [255, 290, -0.7], [250, 235, 0.75], [252, 180, -0.65], [256, 130, 0.6], [262, 85, -0.4]
    ];
    leaves.forEach(([x, y, ang]) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(ang);
      ctx.fillStyle = '#6f7e58';
      ctx.beginPath();
      ctx.ellipse(38, 0, 42, 18, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    });
  }

  return makeTexture(c, 1, 1, true);
}

export function createStriatedGraniteTexture(repeatX = 3, repeatY = 3) {
  const size = 512;
  const c = createCanvas(size, size);
  const ctx = c.getContext('2d');

  ctx.fillStyle = '#aeb3b8';
  ctx.fillRect(0, 0, size, size);

  // Horizontal wavy mineral striations matching user's granite floor tiles
  for (let y = 0; y < size; y += 2) {
    const wave = Math.sin(y * 0.08) * 18 + Math.cos(y * 0.21) * 9;
    const tone = 115 + Math.floor((Math.sin(y * 0.14) * 0.5 + 0.5) * 95);
    ctx.strokeStyle = `rgba(${tone}, ${tone + 3}, ${tone + 6}, 0.72)`;
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    for (let x = 0; x <= size; x += 16) {
      const yy = y + Math.sin(x * 0.025 + wave * 0.1) * 4.5;
      if (x === 0) ctx.moveTo(x, yy);
      else ctx.lineTo(x, yy);
    }
    ctx.stroke();
  }

  // Fine mineral speckle
  for (let i = 0; i < 4500; i++) {
    const v = 70 + Math.floor(Math.random() * 165);
    ctx.fillStyle = `rgba(${v},${v},${v},0.32)`;
    ctx.fillRect(Math.random() * size, Math.random() * size, 2, 1.5);
  }

  // Tile grout lines (2x2 large slabs per tile)
  ctx.strokeStyle = 'rgba(65, 70, 75, 0.35)';
  ctx.lineWidth = 2;
  ctx.strokeRect(0, 0, size, size);
  ctx.beginPath();
  ctx.moveTo(size / 2, 0);
  ctx.lineTo(size / 2, size);
  ctx.moveTo(0, size / 2);
  ctx.lineTo(size, size / 2);
  ctx.stroke();

  return makeTexture(c, repeatX, repeatY, true);
}

export function createScenicTileTexture() {
  const c = createCanvas(256, 160);
  const ctx = c.getContext('2d');
  const sky = ctx.createLinearGradient(0, 0, 0, 100);
  sky.addColorStop(0, '#7294b5');
  sky.addColorStop(1, '#c5d6e3');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, 256, 160);

  ctx.fillStyle = '#4e664a';
  ctx.fillRect(0, 102, 256, 58);

  // Small cottage & trees
  ctx.fillStyle = '#b79e82';
  ctx.fillRect(160, 86, 62, 40);
  ctx.fillStyle = '#4c4036';
  ctx.beginPath();
  ctx.moveTo(152, 86);
  ctx.lineTo(192, 62);
  ctx.lineTo(232, 86);
  ctx.fill();

  ctx.fillStyle = '#2d4728';
  ctx.beginPath();
  ctx.arc(70, 78, 28, 0, Math.PI * 2);
  ctx.arc(124, 82, 20, 0, Math.PI * 2);
  ctx.fill();

  return makeTexture(c, 1, 1, true);
}
