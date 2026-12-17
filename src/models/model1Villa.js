import { buildExterior } from '../house/exterior.js';
import { buildGroundFloor } from '../house/groundFloor.js';
import { buildFirstFloor } from '../house/firstFloor.js';
import { CAMERA_PRESETS, detectRoom, FF_Y, GF_Y } from '../house/layout.js';

export const model1Villa = {
  id: 'model-1',
  code: 'Model 1',
  name: 'Modern Minimal Luxury Villa',
  category: 'duplex',
  floorsLabel: 'G + 1 (2 Floors)',
  plotSize: '6.0 Cents (46\' × 56.8\')',
  builtUp: '4.5 Cents (~1,960 sq.ft)',
  bedsBaths: '3 BHK · 3 Baths',
  tagline: 'Double-story tropical contemporary villa with carport, central courtyard stair, master tub suite, and pergola terrace.',
  highlights: [
    'Master Bedroom with attached oval bathing tub & rain shower',
    '6-cent perimeter compound wall with sliding & wicket gates',
    'Open First Floor Terrace with wooden pergola & lounge',
    'Floating marble staircase with LED step strips'
  ],
  hasFirstFloor: true,
  presets: CAMERA_PRESETS,
  detectRoom,
  getSurfaceHeight(x, z, curFeetY, stairRamps) {
    for (const ramp of stairRamps) {
      if (x >= ramp.minX && x <= ramp.maxX && z >= ramp.minZ && z <= ramp.maxZ) {
        const t = Math.max(0, Math.min(1, (z - ramp.zStart) / (ramp.zEnd - ramp.zStart)));
        return ramp.yStart + (ramp.yEnd - ramp.yStart) * t;
      }
    }
    const inStairHole = x >= -0.2 && x <= 1.45 && z >= -4.4 && z <= -1.3;
    const onFF =
      ((x >= -6.0 && x <= 6.0 && z >= -5.2 && z <= 2.8) ||
        (x >= -6.0 && x <= 6.0 && z >= 2.8 && z <= 5.2)) &&
      !inStairHole;

    if (curFeetY >= FF_Y - 0.9 && onFF) return FF_Y;
    if (x >= -6.0 && x <= 6.0 && z >= -6.8 && z <= 3.8) return GF_Y;
    if (x >= -0.2 && x <= 3.0 && z >= 3.8 && z <= 5.45) return 0.14;
    return -0.02;
  },
  build(ctx, groups) {
    buildExterior(ctx, groups);
    buildGroundFloor(ctx, groups.groundFloorGroup);
    buildFirstFloor(ctx, groups.firstFloorGroup);
  }
};
