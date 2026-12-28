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

export interface InteriorViewCam {
  label: string;
  pos: [number, number, number];
  target: [number, number, number];
}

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
  interiorViews: InteriorViewCam[];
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
    fpsYaw: Math.PI * 0.72,
    interiorViews: [
      { label: 'View 1 · Bed Wall', pos: [px(13.8), ft(5.0), pz(27.5)], target: [px(1.5), ft(4.2), pz(27.5)] },
      { label: 'View 2 · TV & Wardrobe', pos: [px(2.5), ft(5.0), pz(27.5)], target: [px(15.2), ft(4.5), pz(29.8)] },
      { label: 'View 3 · Front Curtains', pos: [px(8.0), ft(5.0), pz(21.2)], target: [px(8.0), ft(4.5), pz(35.5)] },
      { label: 'View 4 · Bath Entry', pos: [px(8.0), ft(5.0), pz(34.0)], target: [px(12.0), ft(4.2), pz(19.5)] }
    ]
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
    fpsYaw: Math.PI * 0.5,
    interiorViews: [
      { label: 'View 1 · LED Vanity', pos: [px(11.5), ft(5.0), pz(17.6)], target: [px(11.5), ft(4.4), pz(11.5)] },
      { label: 'View 2 · Glass Shower', pos: [px(12.2), ft(5.0), pz(15.0)], target: [px(2.2), ft(4.4), pz(15.0)] },
      { label: 'View 3 · Modern WC', pos: [px(7.4), ft(5.0), pz(17.6)], target: [px(7.4), ft(3.5), pz(11.8)] },
      { label: 'View 4 · Entry & Storage', pos: [px(4.5), ft(5.0), pz(15.0)], target: [px(13.5), ft(4.2), pz(18.5)] }
    ]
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
    fpsYaw: Math.PI * 0.6,
    interiorViews: [
      { label: 'View 1 · Bed & Fluting', pos: [px(10.6), ft(5.0), pz(5.5)], target: [px(1.5), ft(4.2), pz(5.5)] },
      { label: 'View 2 · Wardrobe', pos: [px(2.5), ft(5.0), pz(5.5)], target: [px(11.8), ft(4.4), pz(3.8)] },
      { label: 'View 3 · Study Desk', pos: [px(6.5), ft(5.0), pz(2.2)], target: [px(6.5), ft(3.8), pz(9.8)] },
      { label: 'View 4 · Blue Window', pos: [px(6.5), ft(5.0), pz(9.2)], target: [px(6.5), ft(4.5), pz(0.5)] }
    ]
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
    fpsYaw: 0,
    interiorViews: [
      { label: 'View 1 · Entry Front', pos: [px(23.5), ft(5.2), pz(41.5)], target: [px(23.5), ft(4.2), pz(30.5)] },
      { label: 'View 2 · Wooden Door', pos: [px(20.0), ft(5.0), pz(35.8)], target: [px(24.5), ft(4.4), pz(29.2)] },
      { label: 'View 3 · Stone Feature Wall', pos: [px(28.5), ft(5.0), pz(33.2)], target: [px(16.6), ft(4.8), pz(32.5)] },
      { label: 'View 4 · Towards Carport', pos: [px(18.0), ft(5.0), pz(33.0)], target: [px(34.0), ft(4.2), pz(32.5)] }
    ]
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
    fpsYaw: 0.15,
    interiorViews: [
      { label: 'View 1 · Living Overview', pos: [px(23.5), ft(5.4), pz(27.5)], target: [px(23.5), ft(4.5), pz(10.0)] },
      { label: 'View 2 · TV Feature Wall', pos: [px(28.5), ft(5.0), pz(15.0)], target: [px(16.5), ft(4.6), pz(15.0)] },
      { label: 'View 3 · Sofa & Foyer', pos: [px(18.0), ft(5.0), pz(11.0)], target: [px(26.5), ft(4.5), pz(25.5)] },
      { label: 'View 4 · Stairs & East Art', pos: [px(18.0), ft(5.0), pz(18.0)], target: [px(27.0), ft(4.8), pz(4.5)] }
    ]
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
    fpsYaw: 0,
    interiorViews: [
      { label: 'View 1 · Front Entry', pos: [px(36.5), ft(5.4), pz(43.5)], target: [px(36.5), ft(4.2), pz(29.0)] },
      { label: 'View 2 · Teak Ceiling', pos: [px(36.5), ft(4.8), pz(38.5)], target: [px(36.5), ft(9.0), pz(29.5)] },
      { label: 'View 3 · Sitout Side', pos: [px(40.5), ft(5.0), pz(32.0)], target: [px(24.0), ft(4.2), pz(32.0)] },
      { label: 'View 4 · Driveway Pier', pos: [px(31.8), ft(5.0), pz(26.0)], target: [px(41.0), ft(4.5), pz(35.5)] }
    ]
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
    fpsYaw: -Math.PI * 0.45,
    interiorViews: [
      { label: 'View 1 · Sink & Window', pos: [px(32.4), ft(5.0), pz(18.0)], target: [px(41.5), ft(4.2), pz(18.0)] },
      { label: 'View 2 · Chimney & Hob', pos: [px(36.2), ft(5.0), pz(22.0)], target: [px(36.2), ft(4.2), pz(13.0)] },
      { label: 'View 3 · Tall Pantry & Fridge', pos: [px(35.0), ft(5.0), pz(14.5)], target: [px(39.8), ft(4.2), pz(22.8)] },
      { label: 'View 4 · Dining Pass-Thru', pos: [px(39.0), ft(5.0), pz(19.5)], target: [px(34.0), ft(4.2), pz(12.2)] }
    ]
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
    fpsYaw: -Math.PI * 0.58,
    interiorViews: [
      { label: 'View 1 · 6-Seater Table', pos: [px(32.2), ft(5.0), pz(8.5)], target: [px(37.5), ft(3.8), pz(5.0)] },
      { label: 'View 2 · Crockery Unit', pos: [px(35.0), ft(5.0), pz(2.2)], target: [px(39.2), ft(4.8), pz(11.4)] },
      { label: 'View 3 · Towards Living Hall', pos: [px(40.2), ft(5.0), pz(6.5)], target: [px(24.0), ft(4.5), pz(12.0)] },
      { label: 'View 4 · Blue & Red Windows', pos: [px(33.0), ft(5.0), pz(9.5)], target: [px(40.5), ft(4.5), pz(2.0)] }
    ]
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
    fpsYaw: Math.PI * 0.72,
    interiorViews: [
      { label: 'View 1 · Headboard Wall', pos: [px(13.8), FF_Y + ft(5.0), pz(27.5)], target: [px(1.5), FF_Y + ft(4.2), pz(27.5)] },
      { label: 'View 2 · Glass Wardrobe', pos: [px(5.0), FF_Y + ft(5.0), pz(33.0)], target: [px(5.0), FF_Y + ft(4.5), pz(20.0)] },
      { label: 'View 3 · Terrace Slider', pos: [px(2.8), FF_Y + ft(5.0), pz(27.5)], target: [px(16.0), FF_Y + ft(4.2), pz(27.5)] },
      { label: 'View 4 · Front Curtains', pos: [px(8.0), FF_Y + ft(5.0), pz(22.0)], target: [px(8.5), FF_Y + ft(4.5), pz(35.2)] }
    ]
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
    fpsYaw: 0.25,
    interiorViews: [
      { label: 'View 1 · Balcony Lounge', pos: [px(21.0), FF_Y + ft(5.4), pz(34.0)], target: [px(30.0), FF_Y + ft(3.8), pz(25.5)] },
      { label: 'View 2 · Pergola Overhead', pos: [px(28.5), FF_Y + ft(5.0), pz(24.0)], target: [px(28.5), FF_Y + ft(9.5), pz(33.0)] },
      { label: 'View 3 · Upper Hall Door', pos: [px(26.0), FF_Y + ft(5.0), pz(14.0)], target: [px(16.0), FF_Y + ft(4.5), pz(11.5)] },
      { label: 'View 4 · Front Glass View', pos: [px(28.5), FF_Y + ft(5.0), pz(19.0)], target: [px(28.5), FF_Y + ft(3.5), pz(36.0)] }
    ]
  }
];

export const STAIRCASE_SPEC: RoomSpec = {
  id: 'gf_staircase',
  name: 'L-Shaped Quarter-Turn Staircase',
  floor: 0,
  x1Ft: 16.5,
  x2Ft: 30.8,
  z1Ft: 0,
  z2Ft: 7.4,
  dimLabel: `3 straight + landing + 90° LEFT (12 steps)`,
  areaSqFt: 84,
  notes: '3 straight dark-granite entry steps (-Z) to 4\'-1"×4\'-2" corner landing, turning 90° LEFT (-X) up 12 steps to FF_Y. Step LEDs, glass railing, wooden handrails, illuminated niches, photo gallery, chandelier & pebble garden.',
  camOrbit: [px(26.5), ft(5.8), pz(13.5)],
  camTarget: [px(23.5), ft(5.0), pz(3.5)],
  fpsPos: [px(28.5), GF_Y, pz(9.5)],
  fpsYaw: 0,
  interiorViews: [
    { label: 'View 1 · Front (3-Step & Turn)', pos: [px(28.5), ft(4.8), pz(12.2)], target: [px(28.5), ft(4.0), pz(2.6)] },
    { label: 'View 2 · Side (Gallery & Niches)', pos: [px(21.5), ft(6.2), pz(11.0)], target: [px(23.5), ft(6.2), pz(1.5)] },
    { label: 'View 3 · Top (Stairwell Plan)', pos: [px(23.5), ROOF_Y - ft(0.8), pz(3.2)], target: [px(24.0), ft(2.5), pz(3.2)] },
    { label: 'View 4 · Upper Arrival (1F)', pos: [px(13.0), FF_Y + ft(5.0), pz(2.9)], target: [px(28.0), ft(4.0), pz(2.6)] }
  ]
};

export interface ColumnSpec {
  id: string;
  xFt: number;
  zFt: number;
  gridX: string;
  gridZ: string;
  colWFt: number;
  colDFt: number;
  padSizeFt: number;
  pccSizeFt: number;
  supports1F: boolean;
}

export interface PlinthBeamSpec {
  id: string;
  x1Ft: number;
  z1Ft: number;
  x2Ft: number;
  z2Ft: number;
  label: string;
}

export const FOUNDATION_DEPTH_FT = 5.5;
export const PLINTH_DEPTH_FT = 1.25;

// 22 Isolated Stepped RCC Pad Footings + Columns aligned strictly to the 42' x 36' plan load-bearing axes
export const STRUCTURAL_COLUMNS: ColumnSpec[] = [
  // Grid 1 (BLUE Back zFt = 0)
  { id: 'C1', xFt: 0, zFt: 0, gridX: 'A', gridZ: '1', colWFt: 0.75, colDFt: 1.25, padSizeFt: 4.5, pccSizeFt: 5.0, supports1F: true },
  { id: 'C2', xFt: 13, zFt: 0, gridX: 'B', gridZ: '1', colWFt: 0.75, colDFt: 1.0, padSizeFt: 4.0, pccSizeFt: 4.5, supports1F: true },
  { id: 'C3', xFt: 16, zFt: 0, gridX: 'C', gridZ: '1', colWFt: 0.75, colDFt: 1.25, padSizeFt: 4.5, pccSizeFt: 5.0, supports1F: true },
  { id: 'C4', xFt: 31, zFt: 0, gridX: 'D', gridZ: '1', colWFt: 0.75, colDFt: 1.25, padSizeFt: 4.5, pccSizeFt: 5.0, supports1F: true },
  { id: 'C5', xFt: 42, zFt: 0, gridX: 'E', gridZ: '1', colWFt: 0.75, colDFt: 1.0, padSizeFt: 4.0, pccSizeFt: 4.5, supports1F: false },

  // Grid 2 (Staircase Enclosure Front zFt = 5.8)
  { id: 'C6', xFt: 16, zFt: 5.8, gridX: 'C', gridZ: '2', colWFt: 0.75, colDFt: 1.25, padSizeFt: 4.5, pccSizeFt: 5.0, supports1F: true },
  { id: 'C7', xFt: 31, zFt: 5.8, gridX: 'D', gridZ: '2', colWFt: 0.75, colDFt: 1.25, padSizeFt: 4.5, pccSizeFt: 5.0, supports1F: true },

  // Grid 3 (Bath/Bed2 zFt = 11 & Dining/Kitchen zFt = 12)
  { id: 'C8', xFt: 0, zFt: 11, gridX: 'A', gridZ: '3', colWFt: 0.75, colDFt: 1.25, padSizeFt: 4.5, pccSizeFt: 5.0, supports1F: true },
  { id: 'C9', xFt: 13, zFt: 11, gridX: 'B', gridZ: '3', colWFt: 0.75, colDFt: 1.0, padSizeFt: 4.0, pccSizeFt: 4.5, supports1F: false },
  { id: 'C10', xFt: 16, zFt: 11, gridX: 'C', gridZ: '3', colWFt: 0.75, colDFt: 1.25, padSizeFt: 4.5, pccSizeFt: 5.0, supports1F: true },
  { id: 'C11', xFt: 31, zFt: 12, gridX: 'D', gridZ: '3', colWFt: 0.75, colDFt: 1.0, padSizeFt: 4.0, pccSizeFt: 4.5, supports1F: false },
  { id: 'C12', xFt: 42, zFt: 12, gridX: 'E', gridZ: '3', colWFt: 0.75, colDFt: 1.0, padSizeFt: 4.0, pccSizeFt: 4.5, supports1F: false },

  // Grid 4 (Master / Bath & 1F Bedroom South zFt = 19)
  { id: 'C13', xFt: 0, zFt: 19, gridX: 'A', gridZ: '4', colWFt: 0.75, colDFt: 1.25, padSizeFt: 4.5, pccSizeFt: 5.0, supports1F: true },
  { id: 'C14', xFt: 16, zFt: 19, gridX: 'C', gridZ: '4', colWFt: 0.75, colDFt: 1.25, padSizeFt: 4.5, pccSizeFt: 5.0, supports1F: true },

  // Grid 5 (Carport / Kitchen Divider zFt = 24)
  { id: 'C15', xFt: 31, zFt: 24, gridX: 'D', gridZ: '5', colWFt: 0.75, colDFt: 1.0, padSizeFt: 4.0, pccSizeFt: 4.5, supports1F: false },
  { id: 'C16', xFt: 42, zFt: 24, gridX: 'E', gridZ: '5', colWFt: 0.75, colDFt: 1.0, padSizeFt: 4.0, pccSizeFt: 4.5, supports1F: false },

  // Grid 6 (Sitout / Hall Wall zFt = 29)
  { id: 'C17', xFt: 16, zFt: 29, gridX: 'C', gridZ: '6', colWFt: 0.75, colDFt: 1.25, padSizeFt: 4.5, pccSizeFt: 5.0, supports1F: true },
  { id: 'C18', xFt: 31, zFt: 29, gridX: 'D', gridZ: '6', colWFt: 0.75, colDFt: 1.0, padSizeFt: 4.0, pccSizeFt: 4.5, supports1F: false },

  // Grid 7 (GREEN Front zFt = 36)
  { id: 'C19', xFt: 0, zFt: 36, gridX: 'A', gridZ: '7', colWFt: 0.75, colDFt: 1.25, padSizeFt: 4.5, pccSizeFt: 5.0, supports1F: true },
  { id: 'C20', xFt: 16, zFt: 36, gridX: 'C', gridZ: '7', colWFt: 0.75, colDFt: 1.25, padSizeFt: 4.5, pccSizeFt: 5.0, supports1F: true },
  { id: 'C21', xFt: 31, zFt: 36, gridX: 'D', gridZ: '7', colWFt: 0.75, colDFt: 1.0, padSizeFt: 4.0, pccSizeFt: 4.5, supports1F: true },
  { id: 'C22', xFt: 41.72, zFt: 35.62, gridX: 'E', gridZ: '7', colWFt: 1.0, colDFt: 1.25, padSizeFt: 4.5, pccSizeFt: 5.0, supports1F: true }
];

// Continuous RCC Plinth Beams linking all columns along exterior & interior walls
export const PLINTH_BEAMS: PlinthBeamSpec[] = [
  { id: 'PB1', x1Ft: 0, z1Ft: 0, x2Ft: 42, z2Ft: 0, label: 'BLUE Back Plinth' },
  { id: 'PB2', x1Ft: 0, z1Ft: 36, x2Ft: 41.72, z2Ft: 36, label: 'GREEN Front Plinth' },
  { id: 'PB3', x1Ft: 0, z1Ft: 0, x2Ft: 0, z2Ft: 36, label: 'YELLOW Left Plinth' },
  { id: 'PB4', x1Ft: 42, z1Ft: 0, x2Ft: 42, z2Ft: 35.62, label: 'RED Right Plinth' },
  { id: 'PB5', x1Ft: 13, z1Ft: 0, x2Ft: 13, z2Ft: 11, label: 'Bed 2 East Beam' },
  { id: 'PB6', x1Ft: 16, z1Ft: 0, x2Ft: 16, z2Ft: 36, label: 'Center-Left Spine' },
  { id: 'PB7', x1Ft: 31, z1Ft: 0, x2Ft: 31, z2Ft: 36, label: 'Center-Right Spine' },
  { id: 'PB8', x1Ft: 16, z1Ft: 5.8, x2Ft: 31, z2Ft: 5.8, label: 'Stairwell Front Beam' },
  { id: 'PB9', x1Ft: 0, z1Ft: 11, x2Ft: 16, z2Ft: 11, label: 'Bath / Bed 2 Beam' },
  { id: 'PB10', x1Ft: 31, z1Ft: 12, x2Ft: 42, z2Ft: 12, label: 'Dining / Kitchen Beam' },
  { id: 'PB11', x1Ft: 0, z1Ft: 19, x2Ft: 16, z2Ft: 19, label: 'Master / Bath Beam' },
  { id: 'PB12', x1Ft: 31, z1Ft: 24, x2Ft: 42, z2Ft: 24, label: 'Carport / Kitchen Beam' },
  { id: 'PB13', x1Ft: 16, z1Ft: 29, x2Ft: 31, z2Ft: 29, label: 'Sitout / Hall Beam' }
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
    detail: 'L-shaped quarter-turn staircase: 3 straight dark-granite entry steps (-Z, Z: 7.15\'→4.75\') rising to a 4\'-1"×4\'-2" corner landing (4/17*FF_Y), turning 90° LEFT (-X) across 12 treads (10.0" tread, 8.29" rise) directly onto Upper Stair Hall (X: 16.5\', FF_Y). Clear of Dining Arch (4\'-10" clear), Bed 2, Kitchen & Hall.'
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
    category: 'Luxury Interior Design & 4-View Renders',
    status: 'pass',
    detail: 'Upgraded all 9 spaces (Living Hall, Master Bedroom, Attached Bath, Bedroom 2, Kitchen, Dining, Sitout, 1F Bedroom, Staircase) with 40% warm off-white, 30% natural teak/walnut, 15% charcoal, 10% beige, 5% black accents & 3000K false-ceiling LEDs, keeping every door/window clear (moved Dining crockery & 1F wardrobe onto solid walls). Added 4 dedicated interior camera angles per room.'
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
  { id: 'wall_ff_walls', label: 'First Floor Walls & Balustrades' },
  { id: 'wall_compound', label: 'Compound Wall & Gate' }
];
