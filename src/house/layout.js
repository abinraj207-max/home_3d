export const FLOOR_HEIGHT = 3.55;
export const SLAB_THICKNESS = 0.25;
export const GF_Y = 0; // Ground floor finished floor level
export const FF_Y = FLOOR_HEIGHT + SLAB_THICKNESS; // 3.80m First floor finished floor level
export const ROOF_Y = FF_Y + FLOOR_HEIGHT; // 7.35m First floor ceiling / roof bottom
export const WALL_THICKNESS = 0.18;

// 6.00 Cents Plot (46 ft x 56.8 ft ≈ 14.4m x 17.6m)
export const PLOT = {
  minX: -7.2,
  maxX: 7.2,
  minZ: -8.6,
  maxZ: 9.0
};

export const ROOM_ZONES = [
  // Ground Floor
  { name: 'Car Parking Porch', floor: 0, minX: -6.0, maxX: -0.4, minZ: 3.8, maxZ: 7.6 },
  { name: 'Front Entrance Porch', floor: 0, minX: -0.4, maxX: 3.0, minZ: 3.8, maxZ: 6.0 },
  { name: 'Living / Hall', floor: 0, minX: -0.2, maxX: 6.0, minZ: -1.6, maxZ: 3.8 },
  { name: 'Hallway Corridor', floor: 0, minX: -1.7, maxX: -0.2, minZ: -5.2, maxZ: 3.8 },
  { name: 'Kitchen & Dining', floor: 0, minX: 1.6, maxX: 6.0, minZ: -6.8, maxZ: -1.6 },
  { name: 'Staircase', floor: 0, minX: -0.2, maxX: 1.45, minZ: -5.2, maxZ: -1.4 },
  { name: 'Master Bedroom', floor: 0, minX: -6.0, maxX: -1.7, minZ: -0.6, maxZ: 3.8 },
  { name: 'Master Attached Bathroom', floor: 0, minX: -6.0, maxX: -1.7, minZ: -3.2, maxZ: -0.6 },
  { name: 'Bedroom 2', floor: 0, minX: -6.0, maxX: -1.7, minZ: -6.8, maxZ: -3.2 },

  // First Floor
  { name: 'First Floor Lobby', floor: 1, minX: -0.2, maxX: 2.3, minZ: -1.3, maxZ: 2.8 },
  { name: 'Upper Stair Gallery', floor: 1, minX: -0.2, maxX: 2.3, minZ: -5.2, maxZ: -1.3 },
  { name: 'First Floor Bedroom', floor: 1, minX: -6.0, maxX: -0.2, minZ: -2.4, maxZ: 2.8 },
  { name: 'Walk-in Closet', floor: 1, minX: -2.5, maxX: -0.2, minZ: -5.2, maxZ: -2.4 },
  { name: 'First Floor Bath', floor: 1, minX: -6.0, maxX: -2.5, minZ: -5.2, maxZ: -2.4 },
  { name: 'Open Terrace', floor: 1, minX: 2.3, maxX: 6.0, minZ: -5.2, maxZ: 2.8 },
  { name: 'Front Balcony / Sit-out', floor: 1, minX: -6.0, maxX: 6.0, minZ: 2.8, maxZ: 5.2 }
];

export function detectRoom(pos) {
  const isFirstFloor = pos.y >= FF_Y - 0.5;
  const floor = isFirstFloor ? 1 : 0;
  for (const r of ROOM_ZONES) {
    if (
      r.floor === floor &&
      pos.x >= r.minX &&
      pos.x <= r.maxX &&
      pos.z >= r.minZ &&
      pos.z <= r.maxZ
    ) {
      return r.name;
    }
  }
  if (pos.z > PLOT.maxZ) return 'Front Street / Gate';
  return pos.z > 3.8 ? 'Front Garden & Driveway (6 Cent Plot)' : 'Setback Garden';
}

export const CAMERA_PRESETS = [
  {
    id: 'exterior',
    label: 'Exterior Front',
    orbitPos: [11.5, 6.8, 17.5],
    orbitTarget: [0, 2.6, 0.5],
    fpsPos: [1.4, GF_Y, 11.2],
    fpsYaw: 0
  },
  {
    id: 'living',
    label: 'Living Hall',
    orbitPos: [4.8, 2.3, 2.8],
    orbitTarget: [1.8, 1.5, -0.4],
    fpsPos: [2.6, GF_Y, 2.5],
    fpsYaw: 0.22
  },
  {
    id: 'kitchen',
    label: 'Kitchen & Dining',
    orbitPos: [4.8, 2.2, -2.5],
    orbitTarget: [3.6, 1.3, -5.4],
    fpsPos: [3.6, GF_Y, -2.2],
    fpsYaw: 0.05
  },
  {
    id: 'master',
    label: 'Master Bedroom',
    orbitPos: [-2.4, 2.1, 2.6],
    orbitTarget: [-4.2, 1.1, 1.1],
    fpsPos: [-2.4, GF_Y, 2.4],
    fpsYaw: Math.PI * 0.42
  },
  {
    id: 'bath',
    label: 'Master Bath & Tub',
    orbitPos: [-2.2, 2.0, -1.6],
    orbitTarget: [-4.4, 0.9, -1.9],
    fpsPos: [-2.4, GF_Y, -1.4],
    fpsYaw: Math.PI * 0.5
  },
  {
    id: 'bedroom2',
    label: 'Bedroom 2',
    orbitPos: [-2.4, 2.1, -3.9],
    orbitTarget: [-4.2, 1.1, -5.4],
    fpsPos: [-2.4, GF_Y, -4.0],
    fpsYaw: Math.PI * 0.35
  },
  {
    id: 'ff_lobby',
    label: '1F Lobby',
    orbitPos: [1.4, FF_Y + 2.0, 2.0],
    orbitTarget: [1.0, FF_Y + 1.1, -1.0],
    fpsPos: [1.0, FF_Y, 1.4],
    fpsYaw: Math.PI
  },
  {
    id: 'ff_bedroom',
    label: '1F Bedroom',
    orbitPos: [-1.2, FF_Y + 2.1, 2.0],
    orbitTarget: [-3.8, FF_Y + 1.1, 0.2],
    fpsPos: [-1.2, FF_Y, 1.2],
    fpsYaw: Math.PI * 0.45
  },
  {
    id: 'terrace',
    label: 'Open Terrace',
    orbitPos: [4.2, FF_Y + 2.3, 2.2],
    orbitTarget: [4.1, FF_Y + 1.0, -2.5],
    fpsPos: [4.1, FF_Y, 1.6],
    fpsYaw: 0
  },
  {
    id: 'balcony',
    label: 'Front Balcony',
    orbitPos: [-3.4, FF_Y + 2.0, 4.1],
    orbitTarget: [1.0, FF_Y + 1.2, 3.9],
    fpsPos: [0.8, FF_Y, 4.0],
    fpsYaw: Math.PI * 0.5
  }
];
