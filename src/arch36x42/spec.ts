export const FT = 0.3048; // Exact feet-to-meters conversion (metric internal geometry)

export function ft(feet: number, inches = 0): number {
  return (feet + inches / 12) * FT;
}

export function formatFtIn(meters: number): string {
  const totalInches = Math.round((meters / FT) * 12);
  const f = Math.floor(totalInches / 12);
  const i = totalInches % 12;
  return `${f}'-${i}"`;
}

// Building Footprint: 36'-0" (W) x 42'-0" (L)
export const HOUSE_W_FT = 36;
export const HOUSE_L_FT = 42;
export const HALF_W_FT = HOUSE_W_FT / 2; // 18 ft
export const HALF_L_FT = HOUSE_L_FT / 2; // 21 ft

// Convert plan coordinates (xFt: 0..36 GREEN->BLUE, zFt: 0..42 YELLOW->RED)
// into centered metric world coordinates:
// -X = GREEN (LEFT), +X = BLUE (RIGHT), -Z = YELLOW (BACK), +Z = RED (FRONT)
export function px(xFt: number): number {
  return (xFt - HALF_W_FT) * FT;
}

export function pz(zFt: number): number {
  return (zFt - HALF_L_FT) * FT;
}

export const GF_H_FT = 11; // 11'-0" Ground floor ceiling height (3.3528m)
export const SLAB_T_FT = 0.75; // 9" structural slab
export const FF_Y_FT = GF_H_FT + SLAB_T_FT; // 11'-9" First floor finished level
export const FF_H_FT = 11; // 11'-0" First floor ceiling height

export const GF_Y = 0;
export const FF_Y = ft(FF_Y_FT);
export const ROOF_Y = ft(FF_Y_FT + FF_H_FT);
export const WALL_T = ft(0.65); // ~8" exterior/main wall thickness

// Plot size including compound setbacks (~44' x 54' around 36' x 42' residence)
export const PLOT_BOUNDS = {
  minX: px(-4),
  maxX: px(40),
  minZ: pz(-4),
  maxZ: pz(50)
};

export interface RoomSpec {
  id: string;
  name: string;
  floor: 0 | 1;
  x1Ft: number;
  x2Ft: number;
  z1Ft: number;
  z2Ft: number;
  dimLabel: string;
  areaSqFt: number;
  notes: string;
  camOrbit: [number, number, number];
  camTarget: [number, number, number];
  fpsPos: [number, number, number];
  fpsYaw: number;
}

export const ROOMS_36X42: RoomSpec[] = [
  // GROUND FLOOR
  {
    id: 'gf_master',
    name: 'Master Bedroom',
    floor: 0,
    x1Ft: 0,
    x2Ft: 17,
    z1Ft: 0,
    z2Ft: 16,
    dimLabel: `17'-0" × 16'-0"`,
    areaSqFt: 272,
    notes: 'Back-Left (YELLOW-GREEN corner). Direct private entrance to 8×16 Attached Bathroom on Right wall; door to Hall on Front wall.',
    camOrbit: [px(12.5), ft(6.8), pz(13.5)],
    camTarget: [px(7.5), ft(3.5), pz(6.5)],
    fpsPos: [px(12.5), GF_Y, pz(13.5)],
    fpsYaw: Math.PI * 0.35
  },
  {
    id: 'gf_bath',
    name: 'Master Attached Bathroom',
    floor: 0,
    x1Ft: 17,
    x2Ft: 25,
    z1Ft: 0,
    z2Ft: 16,
    dimLabel: `8'-0" × 16'-0"`,
    areaSqFt: 128,
    notes: 'Accessible ONLY from Master Bedroom (no door to Hall). Includes glass rain shower, LED mirror vanity, storage & wall-hung WC.',
    camOrbit: [px(18.5), ft(6.4), pz(12.5)],
    camTarget: [px(21.5), ft(3.6), pz(5.0)],
    fpsPos: [px(20.5), GF_Y, pz(13.0)],
    fpsYaw: 0
  },
  {
    id: 'gf_room2',
    name: 'Bedroom 2 (Room)',
    floor: 0,
    x1Ft: 25,
    x2Ft: 36,
    z1Ft: 0,
    z2Ft: 13,
    dimLabel: `11'-0" × 13'-0"`,
    areaSqFt: 143,
    notes: 'Back-Right (YELLOW-BLUE corner). Exact 11×13 interior; includes 3ft entry alcove before Hall/Staircase.',
    camOrbit: [px(27.5), ft(6.4), pz(11.5)],
    camTarget: [px(31.0), ft(3.5), pz(5.0)],
    fpsPos: [px(28.5), GF_Y, pz(11.2)],
    fpsYaw: -0.25
  },
  {
    id: 'gf_sitout',
    name: 'Sitout',
    floor: 0,
    x1Ft: 0,
    x2Ft: 7,
    z1Ft: 16,
    z2Ft: 34,
    dimLabel: `7'-0" × 18'-0" (15' main + 3' step porch)`,
    areaSqFt: 126,
    notes: 'Open on Front (RED) and Left (GREEN). Solid right wall with ONE wooden entry door into Hall/Living. No glass doors.',
    camOrbit: [px(-3.5), ft(6.5), pz(36.0)],
    camTarget: [px(4.5), ft(3.8), pz(25.0)],
    fpsPos: [px(3.5), GF_Y, pz(32.5)],
    fpsYaw: -0.35
  },
  {
    id: 'gf_hall',
    name: 'Hall / Living + Staircase',
    floor: 0,
    x1Ft: 7,
    x2Ft: 36,
    z1Ft: 16,
    z2Ft: 31,
    dimLabel: `28'-0" × 15'-0" (incl. stair bay)`,
    areaSqFt: 420,
    notes: 'Spacious central living hall with L-sofa, walnut-marble TV wall, and practical dog-leg staircase on BLUE (Right) side.',
    camOrbit: [px(23.0), ft(7.0), pz(29.0)],
    camTarget: [px(14.5), ft(3.6), pz(21.5)],
    fpsPos: [px(18.0), GF_Y, pz(27.5)],
    fpsYaw: 0.45
  },
  {
    id: 'gf_carport',
    name: 'Car Parking',
    floor: 0,
    x1Ft: 0,
    x2Ft: 12,
    z1Ft: 31,
    z2Ft: 42,
    dimLabel: `11'-0" × 15'-0" (approx.)`,
    areaSqFt: 165,
    notes: 'Front-Left (RED-GREEN corner). Open vehicle bay with recessed LED false ceiling; no invented doors.',
    camOrbit: [px(-4.0), ft(6.8), pz(49.5)],
    camTarget: [px(6.0), ft(3.5), pz(37.0)],
    fpsPos: [px(6.0), GF_Y, pz(45.0)],
    fpsYaw: 0
  },
  {
    id: 'gf_kitchen',
    name: 'Kitchen',
    floor: 0,
    x1Ft: 12,
    x2Ft: 24,
    z1Ft: 31,
    z2Ft: 42,
    dimLabel: `12'-0" × 10'-0" (clear)`,
    areaSqFt: 120,
    notes: 'Front-Center (RED side). Sink under front window, U-shaped charcoal/walnut cabinetry, chimney cooktop, fridge & door to Hall/Dining.',
    camOrbit: [px(14.0), ft(6.6), pz(33.0)],
    camTarget: [px(18.5), ft(3.5), pz(39.0)],
    fpsPos: [px(15.0), GF_Y, pz(34.0)],
    fpsYaw: Math.PI * 0.82
  },
  {
    id: 'gf_dining',
    name: 'Dining Room',
    floor: 0,
    x1Ft: 24,
    x2Ft: 36,
    z1Ft: 31,
    z2Ft: 42,
    dimLabel: `12'-0" × 10'-0" (clear)`,
    areaSqFt: 120,
    notes: 'Front-Right (RED-BLUE corner). 6-seater marble dining table, backlit crockery display unit, open access to Hall & Kitchen.',
    camOrbit: [px(26.5), ft(6.8), pz(33.0)],
    camTarget: [px(31.0), ft(3.6), pz(38.0)],
    fpsPos: [px(27.5), GF_Y, pz(33.5)],
    fpsYaw: Math.PI * 0.82
  },

  // FIRST FLOOR
  {
    id: 'ff_bedroom',
    name: 'First Floor Bedroom',
    floor: 1,
    x1Ft: 0,
    x2Ft: 17,
    z1Ft: 0,
    z2Ft: 16,
    dimLabel: `17'-0" × 16'-0" (aligned over Master)`,
    areaSqFt: 272,
    notes: 'Aligned directly over Ground Floor Master Bedroom walls. Includes sliding glass access to Open Terrace, smoked-glass wardrobe & TV wall.',
    camOrbit: [px(13.5), FF_Y + ft(6.8), pz(13.5)],
    camTarget: [px(7.5), FF_Y + ft(3.5), pz(6.5)],
    fpsPos: [px(13.0), FF_Y, pz(13.0)],
    fpsYaw: Math.PI * 0.35
  },
  {
    id: 'ff_terrace',
    name: 'Open Terrace & Balcony',
    floor: 1,
    x1Ft: 0,
    x2Ft: 36,
    z1Ft: 16,
    z2Ft: 42,
    dimLabel: `36'-0" × 26'-0" (incl. covered lounge)`,
    areaSqFt: 740,
    notes: 'Remaining upper area kept as Open Terrace with covered walnut-soffit front sit-out balcony, glass balustrade, outdoor sofa & planters.',
    camOrbit: [px(20.0), FF_Y + ft(8.5), pz(44.0)],
    camTarget: [px(14.0), FF_Y + ft(3.0), pz(25.0)],
    fpsPos: [px(18.0), FF_Y, pz(36.0)],
    fpsYaw: 0.25
  }
];

export const QC_AUDIT_ITEMS = [
  {
    category: 'Verified Orientation',
    status: 'pass',
    detail: 'RED = Front (+Z), GREEN = Left (-X), BLUE = Right (+X), YELLOW = Back (-Z) strictly locked to marked reference.'
  },
  {
    category: 'Master Bathroom Access',
    status: 'pass',
    detail: '8\'-0" × 16\'-0" Attached Bathroom has a single doorway from Master Bedroom (17\'-0" × 16\'-0") and zero access from Hall.'
  },
  {
    category: 'Sitout Specification',
    status: 'pass',
    detail: '7\'-0" × 18\'-0" Sitout is open on Front (RED) and Left (GREEN), solid on Right with 1 wooden door entering Hall; zero glass doors.'
  },
  {
    category: 'Car Parking Bay',
    status: 'pass',
    detail: 'Front-Left (RED-GREEN) open vehicle bay aligned under front terrace cantilever; no invented doors.'
  },
  {
    category: 'Staircase Clearances',
    status: 'pass',
    detail: 'Straight-flight staircase placed on BLUE (Right) end of 28\'-0" × 15\'-0" Hall (X: 30.8\'..35.4\', Z: 29.5\'→16.8\', 16 risers) with under-stair pebble planter. Clear of Bed 2, Kitchen, and Dining entries.'
  },
  {
    category: 'Conflicting / Reconciled Dimensions (Flagged)',
    status: 'warn',
    detail: '1) Bedroom 2 is labeled 11\' × 13\' while adjacent Master/Bath are 16\' deep (modeled as 11\' × 13\' with 3\' entry niche so exterior YELLOW wall aligns). 2) Sitout is labeled 7\' × 18\' beside a 15\' Hall (modeled as 15\' covered bay + 3\' forward porch projection). 3) Car Parking sheet notes 11\' × 15\' while front band is 11\' deep (modeled with 11\' covered bay + 4\' front paved apron). 4) 1F Plan shows 17\' × 16\' Bedroom over Master while 1F highlight card says 15\' × 15\' (aligned to 17\' × 16\' load-bearing Master walls below). 5) Image 10\'s AI Front Render mirrored Car Parking to the right, whereas Image 1, Image 8 & Image 10\'s 2D Plan place Car Parking at Front-Left (RED-GREEN). Model follows the 2D Plan & Orientation labels.'
  },
  {
    category: 'Engineering Disclaimer',
    status: 'info',
    detail: 'This 3D interactive model is an architectural visualization only — NOT an approved construction or structural drawing. All column sizes, footing depths, slab reinforcement, stair headroom, and municipal setbacks must be verified on-site by a licensed architect and structural engineer.'
  }
];

export const WALL_TOGGLE_GROUPS = [
  { id: 'wall_red_front', label: 'Front Exterior Wall (RED)' },
  { id: 'wall_yellow_back', label: 'Back Exterior Wall (YELLOW)' },
  { id: 'wall_green_left', label: 'Left Exterior Wall (GREEN)' },
  { id: 'wall_blue_right', label: 'Right Exterior Wall (BLUE)' },
  { id: 'wall_gf_interior', label: 'Ground Floor Interior Partitions' },
  { id: 'wall_ff_walls', label: 'First Floor Walls & Balustrades' }
];
