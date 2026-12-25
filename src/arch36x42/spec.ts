export const FT = 0.3048; // Exact feet-to-meters conversion

export function ft(feet: number, inches = 0): number {
  return (feet + inches / 12) * FT;
}

export function formatFtIn(meters: number): string {
  const totalInches = Math.round((meters / FT) * 12);
  const f = Math.floor(totalInches / 12);
  const i = totalInches % 12;
  return `${f}'-${i}"`;
}

// Building Footprint in Corrected Orientation:
// Width along Front (GREEN) road: 42'-0" (YELLOW Left xFt=0 to RED Right xFt=42)
// Depth Front-to-Back: 36'-0" (BLUE Back zFt=0 to GREEN Front zFt=36)
export const HOUSE_W_FT = 42;
export const HOUSE_D_FT = 36;
export const HALF_W_FT = HOUSE_W_FT / 2; // 21 ft
export const HALF_D_FT = HOUSE_D_FT / 2; // 18 ft

// World Axes:
// -X = YELLOW (LEFT), +X = RED (RIGHT), -Z = BLUE (BACK), +Z = GREEN (FRONT)
export function px(xFt: number): number {
  return (xFt - HALF_W_FT) * FT;
}

export function pz(zFt: number): number {
  return (zFt - HALF_D_FT) * FT;
}

export const GF_H_FT = 11;
export const SLAB_T_FT = 0.75;
export const FF_Y_FT = GF_H_FT + SLAB_T_FT; // 11'-9"
export const FF_H_FT = 11;

export const GF_Y = 0;
export const FF_Y = ft(FF_Y_FT);
export const ROOF_Y = ft(FF_Y_FT + FF_H_FT);
export const WALL_T = ft(0.65);

// Plot compound bounds around the 42' x 36' house
export const PLOT_BOUNDS = {
  minX: px(-4),
  maxX: px(46),
  minZ: pz(-4),
  maxZ: pz(45)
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
    x2Ft: 16,
    z1Ft: 19,
    z2Ft: 36,
    dimLabel: `17'-0" × 16'-0"`,
    areaSqFt: 272,
    notes: 'Front-Left (GREEN-YELLOW corner). Direct private entrance to 8×16 Attached Bathroom on Back wall; door to Hall on Right wall.',
    camOrbit: [px(12.5), ft(6.8), pz(22.5)],
    camTarget: [px(6.5), ft(3.5), pz(28.5)],
    fpsPos: [px(12.5), GF_Y, pz(23.5)],
    fpsYaw: Math.PI * 0.72
  },
  {
    id: 'gf_bath',
    name: 'Master Attached Bathroom',
    floor: 0,
    x1Ft: 0,
    x2Ft: 16,
    z1Ft: 11,
    z2Ft: 19,
    dimLabel: `8'-0" × 16'-0"`,
    areaSqFt: 128,
    notes: 'Middle-Left (YELLOW side). Accessible ONLY from Master Bedroom (no door to Hall). Includes glass rain shower, LED vanity & WC.',
    camOrbit: [px(12.5), ft(6.4), pz(15.0)],
    camTarget: [px(5.0), ft(3.6), pz(15.0)],
    fpsPos: [px(13.0), GF_Y, pz(15.5)],
    fpsYaw: Math.PI * 0.5
  },
  {
    id: 'gf_room2',
    name: 'Bedroom 2 (Room)',
    floor: 0,
    x1Ft: 0,
    x2Ft: 13,
    z1Ft: 0,
    z2Ft: 11,
    dimLabel: `11'-0" × 13'-0"`,
    areaSqFt: 143,
    notes: 'Back-Left (YELLOW-BLUE corner). Exact 11×13 interior; includes 3ft entry alcove before Hall/Staircase.',
    camOrbit: [px(10.5), ft(6.4), pz(8.5)],
    camTarget: [px(5.0), ft(3.5), pz(5.5)],
    fpsPos: [px(10.5), GF_Y, pz(8.5)],
    fpsYaw: Math.PI * 0.6
  },
  {
    id: 'gf_sitout',
    name: 'Sitout',
    floor: 0,
    x1Ft: 16,
    x2Ft: 31,
    z1Ft: 29,
    z2Ft: 39,
    dimLabel: `7'-0" × 18'-0" (15' main + 3' step porch)`,
    areaSqFt: 126,
    notes: 'Front-Center (GREEN side). Open on Front (GREEN) and Right (RED toward Carport). Solid back wall with ONE wooden door entering Hall. No glass doors.',
    camOrbit: [px(24.0), ft(6.5), pz(43.5)],
    camTarget: [px(23.5), ft(3.8), pz(31.5)],
    fpsPos: [px(23.5), GF_Y, pz(37.5)],
    fpsYaw: 0
  },
  {
    id: 'gf_hall',
    name: 'Hall / Living + Staircase',
    floor: 0,
    x1Ft: 16,
    x2Ft: 31,
    z1Ft: 0,
    z2Ft: 29,
    dimLabel: `28'-0" × 15'-0" (incl. stair bay)`,
    areaSqFt: 420,
    notes: 'Central living hall with L-sofa, walnut-marble TV wall, dual-ring chandelier, and straight staircase with pebble garden along BLUE (Back) wall.',
    camOrbit: [px(25.0), ft(7.0), pz(25.0)],
    camTarget: [px(22.0), ft(3.6), pz(12.0)],
    fpsPos: [px(24.5), GF_Y, pz(22.0)],
    fpsYaw: 0.15
  },
  {
    id: 'gf_carport',
    name: 'Car Parking',
    floor: 0,
    x1Ft: 31,
    x2Ft: 42,
    z1Ft: 24,
    z2Ft: 36,
    dimLabel: `11'-0" × 15'-0" (approx.)`,
    areaSqFt: 165,
    notes: 'Front-Right (GREEN-RED corner). Open vehicle bay facing GREEN front gate with recessed LED ceiling; no invented doors.',
    camOrbit: [px(36.5), ft(6.8), pz(45.5)],
    camTarget: [px(36.5), ft(3.5), pz(30.0)],
    fpsPos: [px(36.5), GF_Y, pz(41.0)],
    fpsYaw: 0
  },
  {
    id: 'gf_kitchen',
    name: 'Kitchen',
    floor: 0,
    x1Ft: 31,
    x2Ft: 42,
    z1Ft: 12,
    z2Ft: 24,
    dimLabel: `12'-0" × 10'-0" (clear)`,
    areaSqFt: 120,
    notes: 'Middle-Right (RED side). Sink under RED window, U-shaped charcoal cabinetry, chimney cooktop, fridge & door to Hall/Dining.',
    camOrbit: [px(33.5), ft(6.6), pz(18.0)],
    camTarget: [px(39.0), ft(3.5), pz(18.0)],
    fpsPos: [px(34.0), GF_Y, pz(20.5)],
    fpsYaw: -Math.PI * 0.45
  },
  {
    id: 'gf_dining',
    name: 'Dining Room',
    floor: 0,
    x1Ft: 31,
    x2Ft: 42,
    z1Ft: 0,
    z2Ft: 12,
    dimLabel: `12'-0" × 10'-0" (clear)`,
    areaSqFt: 120,
    notes: 'Back-Right (RED-BLUE corner). 6-seater marble dining table, backlit crockery display unit, open access to Hall & Kitchen.',
    camOrbit: [px(33.5), ft(6.8), pz(7.5)],
    camTarget: [px(38.0), ft(3.6), pz(5.5)],
    fpsPos: [px(33.5), GF_Y, pz(9.5)],
    fpsYaw: -Math.PI * 0.58
  },

  // FIRST FLOOR
  {
    id: 'ff_bedroom',
    name: 'First Floor Bedroom',
    floor: 1,
    x1Ft: 0,
    x2Ft: 16,
    z1Ft: 19,
    z2Ft: 36,
    dimLabel: `17'-0" × 16'-0" (aligned over Master)`,
    areaSqFt: 272,
    notes: 'Front-Left (GREEN-YELLOW). Aligned directly over Ground Floor Master Bedroom walls; sliding glass access to Open Terrace.',
    camOrbit: [px(12.5), FF_Y + ft(6.8), pz(23.0)],
    camTarget: [px(6.5), FF_Y + ft(3.5), pz(28.5)],
    fpsPos: [px(12.5), FF_Y, pz(23.5)],
    fpsYaw: Math.PI * 0.72
  },
  {
    id: 'ff_terrace',
    name: 'Open Terrace & Balcony',
    floor: 1,
    x1Ft: 16,
    x2Ft: 42,
    z1Ft: 6,
    z2Ft: 36,
    dimLabel: `26'-0" × 30'-2" + 11'-0" × 5'-8" rear`,
    areaSqFt: 846,
    notes: 'Continuous Open Terrace wrapped directly around the connected L-shaped 1F Building (1F Bedroom + Upper Stair Hall), with covered walnut-soffit front balcony.',
    camOrbit: [px(32.0), FF_Y + ft(8.5), pz(42.0)],
    camTarget: [px(26.0), FF_Y + ft(3.0), pz(20.0)],
    fpsPos: [px(28.0), FF_Y, pz(30.0)],
    fpsYaw: 0.25
  }
];

export const QC_AUDIT_ITEMS = [
  {
    category: 'Verified Orientation',
    status: 'pass',
    detail: 'GREEN = Front (+Z), RED = Right (+X), YELLOW = Left (-X), BLUE = Back (-Z) strictly locked to your corrected orientation.'
  },
  {
    category: 'Master Bathroom Access',
    status: 'pass',
    detail: '8\'-0" × 16\'-0" Attached Bathroom (YELLOW side) has a single private doorway from Master Bedroom and zero access from Hall.'
  },
  {
    category: 'Sitout Specification',
    status: 'pass',
    detail: '7\'-0" × 18\'-0" Sitout faces Front (GREEN) and opens to Right (RED) toward Carport, with a solid back wall and 1 wooden door entering Hall; zero glass doors.'
  },
  {
    category: 'Car Parking Bay',
    status: 'pass',
    detail: 'Front-Right (GREEN-RED) open vehicle bay aligned behind the sliding front driveway gate; no invented doors.'
  },
  {
    category: 'Staircase Clearances',
    status: 'pass',
    detail: 'Straight-flight staircase along BLUE (Back) wall (X: 29.5\'→16.5\', Z: 0.65\'..5.15\', 16 risers) rises directly into the connected Upper Stair Hall (X: 0..16\', Z: 0..19\') linking the 1F Bedroom and Open Terrace inside one unified 11\'-0" roofed two-storey wing.'
  },
  {
    category: 'Conflicting / Reconciled Dimensions (Flagged)',
    status: 'warn',
    detail: '1) Bedroom 2 is labeled 11\' × 13\' while adjacent Master/Bath are 16\' deep (modeled as 11\' × 13\' with 3\' entry alcove so exterior YELLOW wall aligns). 2) Sitout is labeled 7\' × 18\' beside a 15\' Hall (modeled as 15\' covered bay + 3\' forward porch step). 3) Car Parking notes 11\' × 15\' while right bay is 11\' deep (modeled with 11\' covered bay + 4\' front paved apron). 4) 1F Plan shows 17\' × 16\' Bedroom over Master while 1F highlight card says 15\' × 15\' (aligned to 17\' × 16\' Master walls below).'
  },
  {
    category: 'Tamil Nadu Sun-Shading & Ventilation',
    status: 'pass',
    detail: 'Added 2\'-4" to 3\'-2" deep horizontal chajjas, angled dark-teak aluminium vertical window fins across all 4 elevations, 18 tilted adjustable-look balcony pergola louver blades, extended 4\'-4" dark-teak Carport & Sitout canopy, and concealed 3000K warm white LEDs while leaving all rooms and openings unchanged.'
  },
  {
    category: 'Rooftop Parapet & Overhead Water Tank',
    status: 'pass',
    detail: 'Added elastomeric rooftop waterproofing, rainwater sumps & vertical downpipes, a continuous 3\'-0" off-white parapet half-wall with charcoal stone accents & coping caps, a cat-ladder maintenance access from 1F terrace, and a concealed matte-black ribbed cylindrical water tank on an elevated RCC platform at the Rear-Left (BLUE-YELLOW) corner.'
  },
  {
    category: 'Engineering Disclaimer',
    status: 'info',
    detail: 'This 3D interactive model is an architectural visualization only — NOT an approved construction or structural drawing. All structural members, slab thickness, stair headroom, and setbacks must be verified on-site by a licensed architect and structural engineer.'
  }
];

export const WALL_TOGGLE_GROUPS = [
  { id: 'wall_green_front', label: 'Front Exterior Wall (GREEN)' },
  { id: 'wall_blue_back', label: 'Back Exterior Wall (BLUE)' },
  { id: 'wall_yellow_left', label: 'Left Exterior Wall (YELLOW)' },
  { id: 'wall_red_right', label: 'Right Exterior Wall (RED)' },
  { id: 'wall_gf_interior', label: 'Ground Floor Interior Partitions' },
  { id: 'wall_ff_walls', label: 'First Floor Walls & Balustrades' }
];
