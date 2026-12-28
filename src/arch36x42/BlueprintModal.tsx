import React, { useRef, useState } from 'react';
import {
  ROOMS_36X42,
  STRUCTURAL_COLUMNS,
  PLINTH_BEAMS,
  FOUNDATION_DEPTH_FT,
  PLINTH_DEPTH_FT
} from './spec';

interface BlueprintModalProps {
  onClose: () => void;
}

type SheetId = 'gf' | 'ff' | 'foundation' | 'all';

interface Palette {
  bg: string;
  gridMinor: string;
  gridMajor: string;
  ink: string;
  inkMuted: string;
  accent: string;
  wallFill: string;
  wallStroke: string;
  dimColor: string;
  cadStroke: string;
  footingStroke: string;
  colFill: string;
}

const BLUEPRINT_THEME: Palette = {
  bg: '#0b2c5c',
  gridMinor: 'rgba(130, 195, 255, 0.08)',
  gridMajor: 'rgba(130, 195, 255, 0.2)',
  ink: '#eef6ff',
  inkMuted: '#99c6f7',
  accent: '#ffd47e',
  wallFill: 'rgba(238, 246, 255, 0.16)',
  wallStroke: '#eef6ff',
  dimColor: '#8ad4ff',
  cadStroke: 'rgba(182, 222, 255, 0.65)',
  footingStroke: '#7fd6ff',
  colFill: '#ffd47e'
};

const PRINT_THEME: Palette = {
  bg: '#ffffff',
  gridMinor: 'rgba(15, 23, 42, 0.05)',
  gridMajor: 'rgba(15, 23, 42, 0.12)',
  ink: '#0f172a',
  inkMuted: '#475569',
  accent: '#b45309',
  wallFill: 'rgba(15, 23, 42, 0.15)',
  wallStroke: '#0f172a',
  dimColor: '#0369a1',
  cadStroke: 'rgba(51, 65, 85, 0.6)',
  footingStroke: '#0284c7',
  colFill: '#1e293b'
};

const SCALE = 12; // 1 ft = 12 px
const OX = 96; // Footprint X origin inside SVG
const OY = 84; // Footprint Z origin inside SVG
const FW = 42 * SCALE; // 504
const FH = 36 * SCALE; // 432
const VB_W = 720;
const VB_H = 650;

const X_FT = (x: number) => OX + x * SCALE;
const Y_FT = (z: number) => OY + z * SCALE;

function DimLine({
  x1,
  y1,
  x2,
  y2,
  label,
  offset = 0,
  pal,
  vertical = false
}: {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  label: string;
  offset?: number;
  pal: Palette;
  vertical?: boolean;
}) {
  const lx1 = vertical ? x1 + offset : x1;
  const ly1 = vertical ? y1 : y1 + offset;
  const lx2 = vertical ? x2 + offset : x2;
  const ly2 = vertical ? y2 : y2 + offset;
  const mx = (lx1 + lx2) / 2;
  const my = (ly1 + ly2) / 2;
  return (
    <g stroke={pal.dimColor} fill={pal.dimColor} fontSize="9.5" fontWeight="600">
      <line x1={x1} y1={y1} x2={lx1} y2={ly1} strokeWidth="0.6" strokeDasharray="2 2" opacity="0.65" />
      <line x1={x2} y1={y2} x2={lx2} y2={ly2} strokeWidth="0.6" strokeDasharray="2 2" opacity="0.65" />
      <line x1={lx1} y1={ly1} x2={lx2} y2={ly2} strokeWidth="0.9" />
      <circle cx={lx1} cy={ly1} r="2" />
      <circle cx={lx2} cy={ly2} r="2" />
      <rect
        x={mx - 24}
        y={my - 7}
        width="48"
        height="14"
        fill={pal.bg}
        stroke="none"
        transform={vertical ? `rotate(-90 ${mx} ${my})` : undefined}
      />
      <text
        x={mx}
        y={my + 3}
        textAnchor="middle"
        stroke="none"
        transform={vertical ? `rotate(-90 ${mx} ${my})` : undefined}
      >
        {label}
      </text>
    </g>
  );
}

function BlueprintFrame({
  pal,
  sheetCode,
  sheetTitle,
  subtitle,
  children,
  svgRef
}: {
  pal: Palette;
  sheetCode: string;
  sheetTitle: string;
  subtitle: string;
  children: React.ReactNode;
  svgRef?: React.RefObject<SVGSVGElement | null>;
}) {
  return (
    <svg
      ref={svgRef}
      xmlns="http://www.w3.org/2000/svg"
      viewBox={`0 0 ${VB_W} ${VB_H}`}
      className="blueprint-svg"
      style={{ background: pal.bg }}
    >
      <defs>
        <pattern id={`bp-grid-${sheetCode}`} width={SCALE * 2} height={SCALE * 2} patternUnits="userSpaceOnUse">
          <path d={`M ${SCALE * 2} 0 L 0 0 0 ${SCALE * 2}`} fill="none" stroke={pal.gridMinor} strokeWidth="0.7" />
        </pattern>
        <pattern id={`bp-grid-maj-${sheetCode}`} width={SCALE * 10} height={SCALE * 10} patternUnits="userSpaceOnUse">
          <rect width={SCALE * 10} height={SCALE * 10} fill={`url(#bp-grid-${sheetCode})`} />
          <path d={`M ${SCALE * 10} 0 L 0 0 0 ${SCALE * 10}`} fill="none" stroke={pal.gridMajor} strokeWidth="1" />
        </pattern>
      </defs>

      <rect width={VB_W} height={VB_H} fill={pal.bg} />
      <rect x="14" y="14" width={VB_W - 28} height={VB_H - 28} fill={`url(#bp-grid-maj-${sheetCode})`} stroke={pal.ink} strokeWidth="1.8" />
      <rect x="19" y="19" width={VB_W - 38} height={VB_H - 38} fill="none" stroke={pal.inkMuted} strokeWidth="0.6" />

      {/* Orientation Color Strips around Building Perimeter */}
      <line x1={OX} y1={OY - 14} x2={OX + FW} y2={OY - 14} stroke="#3b8bff" strokeWidth="3.5" />
      <text x={OX + FW / 2} y={OY - 21} textAnchor="middle" fill="#68adff" fontSize="9.5" fontWeight="700">
        BLUE = BACK (-Z)
      </text>
      <line x1={OX} y1={OY + FH + 46} x2={OX + FW} y2={OY + FH + 46} stroke="#2fd662" strokeWidth="3.5" />
      <text x={OX + FW / 2} y={OY + FH + 59} textAnchor="middle" fill="#2fd662" fontSize="9.5" fontWeight="700">
        GREEN = FRONT ROAD SIDE (+Z)
      </text>
      <line x1={OX - 16} y1={OY} x2={OX - 16} y2={OY + FH} stroke="#ffd633" strokeWidth="3.5" />
      <text
        x={OX - 24}
        y={OY + FH / 2}
        textAnchor="middle"
        fill="#ffd633"
        fontSize="9.5"
        fontWeight="700"
        transform={`rotate(-90 ${OX - 24} ${OY + FH / 2})`}
      >
        YELLOW = LEFT (-X)
      </text>
      <line x1={OX + FW + 16} y1={OY} x2={OX + FW + 16} y2={OY + FH} stroke="#ff4b4b" strokeWidth="3.5" />
      <text
        x={OX + FW + 25}
        y={OY + FH / 2}
        textAnchor="middle"
        fill="#ff6b6b"
        fontSize="9.5"
        fontWeight="700"
        transform={`rotate(90 ${OX + FW + 25} ${OY + FH / 2})`}
      >
        RED = RIGHT (+X)
      </text>

      {children}

      {/* Architectural Title Block Footer */}
      <g transform={`translate(22, ${VB_H - 72})`}>
        <rect width={VB_W - 44} height="48" fill={pal.bg} stroke={pal.ink} strokeWidth="1.2" />
        <line x1="155" y1="0" x2="155" y2="48" stroke={pal.inkMuted} strokeWidth="0.8" />
        <line x1="500" y1="0" x2="500" y2="48" stroke={pal.inkMuted} strokeWidth="0.8" />
        <line x1="600" y1="0" x2="600" y2="48" stroke={pal.inkMuted} strokeWidth="0.8" />

        <text x="12" y="20" fill={pal.accent} fontSize="11.5" fontWeight="800">
          JN BUILDERS
        </text>
        <text x="12" y="34" fill={pal.inkMuted} fontSize="8">
          3D Architectural Studio · +91 93857 63586
        </text>

        <text x="168" y="19" fill={pal.ink} fontSize="11.5" fontWeight="700">
          {sheetTitle}
        </text>
        <text x="168" y="34" fill={pal.inkMuted} fontSize="8.2">
          {subtitle}
        </text>

        <text x="510" y="18" fill={pal.inkMuted} fontSize="7.5">
          UNITS / FOOTPRINT
        </text>
        <text x="510" y="34" fill={pal.ink} fontSize="9.5" fontWeight="700">
          FT-IN · 42&apos;×36&apos;
        </text>

        <text x="610" y="18" fill={pal.inkMuted} fontSize="7.5">
          SHEET NO.
        </text>
        <text x="610" y="35" fill={pal.accent} fontSize="12" fontWeight="800">
          {sheetCode}
        </text>
      </g>
    </svg>
  );
}

function ColumnOverlay({ pal }: { pal: Palette }) {
  return (
    <g>
      {STRUCTURAL_COLUMNS.map((c) => (
        <rect
          key={c.id}
          x={X_FT(c.xFt - c.colWFt / 2)}
          y={Y_FT(c.zFt - c.colDFt / 2)}
          width={c.colWFt * SCALE}
          height={c.colDFt * SCALE}
          fill={pal.colFill}
          opacity="0.88"
        />
      ))}
    </g>
  );
}

function StairCAD({ pal, label }: { pal: Palette; label: string }) {
  return (
    <g>
      {/* Flight 1: 3 steps up */}
      <rect x={X_FT(26.5)} y={Y_FT(4.75)} width={4.1 * SCALE} height={2.4 * SCALE} fill="none" stroke={pal.accent} strokeWidth="1.2" />
      {[5.55, 6.35].map((z) => (
        <line key={z} x1={X_FT(26.5)} y1={Y_FT(z)} x2={X_FT(30.6)} y2={Y_FT(z)} stroke={pal.accent} strokeWidth="0.9" />
      ))}
      {/* Corner Landing */}
      <rect x={X_FT(26.5)} y={Y_FT(0.55)} width={4.1 * SCALE} height={4.2 * SCALE} fill="rgba(255,212,126,0.12)" stroke={pal.accent} strokeWidth="1.2" />
      {/* Flight 2: 12 steps turning 90 deg LEFT */}
      <rect x={X_FT(16.5)} y={Y_FT(0.58)} width={10.0 * SCALE} height={4.15 * SCALE} fill="none" stroke={pal.accent} strokeWidth="1.2" />
      {Array.from({ length: 11 }, (_, i) => {
        const x = X_FT(17.33 + i * (10.0 / 12));
        return <line key={i} x1={x} y1={Y_FT(0.58)} x2={x} y2={Y_FT(4.73)} stroke={pal.accent} strokeWidth="0.8" />;
      })}
      {/* Direction path arrow */}
      <polyline
        points={`${X_FT(28.5)},${Y_FT(7.0)} ${X_FT(28.5)},${Y_FT(2.65)} ${X_FT(17.2)},${Y_FT(2.65)}`}
        fill="none"
        stroke={pal.accent}
        strokeWidth="1.3"
      />
      <polygon
        points={`${X_FT(17.2)},${Y_FT(2.65)} ${X_FT(18.0)},${Y_FT(2.25)} ${X_FT(18.0)},${Y_FT(3.05)}`}
        fill={pal.accent}
      />
      <text x={X_FT(21.5)} y={Y_FT(2.2)} textAnchor="middle" fill={pal.accent} fontSize="7.2" fontWeight="700">
        {label}
      </text>
    </g>
  );
}

export const BlueprintModal: React.FC<BlueprintModalProps> = ({ onClose }) => {
  const [sheet, setSheet] = useState<SheetId>('gf');
  const [theme, setTheme] = useState<'blue' | 'print'>('blue');
  const [showDims, setShowDims] = useState(true);
  const [showCad, setShowCad] = useState(true);
  const [showCols, setShowCols] = useState(true);

  const gfSvgRef = useRef<SVGSVGElement | null>(null);
  const ffSvgRef = useRef<SVGSVGElement | null>(null);
  const fdSvgRef = useRef<SVGSVGElement | null>(null);

  const pal = theme === 'blue' ? BLUEPRINT_THEME : PRINT_THEME;

  const downloadSvg = (ref: React.RefObject<SVGSVGElement | null>, filename: string) => {
    if (!ref.current) return;
    const xml = new XMLSerializer().serializeToString(ref.current);
    const blob = new Blob([xml], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
  };

  const renderGroundFloor = (ref?: React.RefObject<SVGSVGElement | null>) => {
    const rooms = ROOMS_36X42.filter((r) => r.floor === 0);
    return (
      <BlueprintFrame
        svgRef={ref}
        pal={pal}
        sheetCode="A-101"
        sheetTitle="GROUND FLOOR ARCHITECTURAL BLUEPRINT"
        subtitle="Master 17'×16' · Att. Bath 8'×16' · Bed 2 11'×13' · Hall 28'×15' · Sitout 7'×18' · Kitchen · Dining · Carport"
      >
        {/* Sitout front step projection + Front Canopy dashed overhang */}
        <rect x={X_FT(16)} y={Y_FT(36)} width={15 * SCALE} height={3.2 * SCALE} fill="none" stroke={pal.cadStroke} strokeDasharray="4 3" strokeWidth="1" />
        <rect x={X_FT(16)} y={Y_FT(36)} width={26 * SCALE} height={4.5 * SCALE} fill="none" stroke={pal.dimColor} strokeDasharray="2 3" strokeWidth="0.9" />

        {/* Rooms */}
        {rooms.map((r) => {
          const rx = X_FT(r.x1Ft);
          const ry = Y_FT(Math.min(r.z1Ft, 36));
          const rw = (r.x2Ft - r.x1Ft) * SCALE;
          const rh = (Math.min(r.z2Ft, 36) - r.z1Ft) * SCALE;
          return (
            <g key={r.id}>
              <rect x={rx} y={ry} width={rw} height={rh} fill={pal.wallFill} stroke={pal.wallStroke} strokeWidth="2.2" />
              <text x={rx + rw / 2} y={ry + rh / 2 - 4} textAnchor="middle" fill={pal.ink} fontSize="10" fontWeight="700">
                {r.name.replace('Master Attached Bathroom', 'BATH (ATT.)').replace('Bedroom 2 (Room)', 'BEDROOM 2').replace('Hall / Living + Staircase', 'HALL / LIVING').toUpperCase()}
              </text>
              <text x={rx + rw / 2} y={ry + rh / 2 + 10} textAnchor="middle" fill={pal.accent} fontSize="8.8" fontWeight="600">
                {r.dimLabel.split(' ')[0]} · {r.areaSqFt} sq.ft
              </text>
            </g>
          );
        })}

        {/* Double-line outer perimeter walls */}
        <rect x={OX - 3} y={OY - 3} width={FW + 6} height={FH + 6} fill="none" stroke={pal.wallStroke} strokeWidth="1.2" />

        {/* CAD Furniture & Fixture Symbols */}
        {showCad && (
          <g stroke={pal.cadStroke} fill="none" strokeWidth="1">
            {/* Master Bed */}
            <rect x={X_FT(0.8)} y={Y_FT(24.0)} width={7.0 * SCALE} height={6.8 * SCALE} rx="3" />
            <rect x={X_FT(1.2)} y={Y_FT(25.2)} width={1.3 * SCALE} height={2.0 * SCALE} rx="2" />
            <rect x={X_FT(1.2)} y={Y_FT(27.8)} width={1.3 * SCALE} height={2.0 * SCALE} rx="2" />
            {/* Bath fixtures: shower glass, vanity, WC */}
            <line x1={X_FT(5.8)} y1={Y_FT(11.3)} x2={X_FT(5.8)} y2={Y_FT(18.7)} strokeDasharray="3 2" />
            <rect x={X_FT(9.0)} y={Y_FT(11.4)} width={5.0 * SCALE} height={1.8 * SCALE} />
            <ellipse cx={X_FT(7.4)} cy={Y_FT(12.2)} rx={0.7 * SCALE} ry={0.9 * SCALE} />
            {/* Bed 2 Bed + Wardrobe */}
            <rect x={X_FT(0.7)} y={Y_FT(2.7)} width={6.8 * SCALE} height={5.6 * SCALE} rx="3" />
            <rect x={X_FT(11.0)} y={Y_FT(0.6)} width={1.8 * SCALE} height={5.2 * SCALE} />
            {/* Living L-Sofa + Coffee table */}
            <rect x={X_FT(26.8)} y={Y_FT(14.5)} width={3.0 * SCALE} height={9.2 * SCALE} rx="3" />
            <rect x={X_FT(21.0)} y={Y_FT(23.0)} width={7.5 * SCALE} height={3.0 * SCALE} rx="3" />
            <rect x={X_FT(22.6)} y={Y_FT(17.2)} width={2.8 * SCALE} height={4.4 * SCALE} rx="2" />
            {/* Dining 6-seater */}
            <rect x={X_FT(34.6)} y={Y_FT(2.6)} width={3.5 * SCALE} height={6.4 * SCALE} rx="2" />
            {/* Kitchen L counter */}
            <rect x={X_FT(39.7)} y={Y_FT(12.5)} width={2.0 * SCALE} height={11.0 * SCALE} />
            <rect x={X_FT(32.0)} y={Y_FT(12.3)} width={8.5 * SCALE} height={2.0 * SCALE} />
            {/* Car outline in Parking */}
            <rect x={X_FT(33.4)} y={Y_FT(24.8)} width={6.2 * SCALE} height={11.0 * SCALE} rx="8" strokeDasharray="4 2" />
            {/* Door Swing Arcs */}
            <path d={`M ${X_FT(25.5)} ${Y_FT(29)} A ${3.5 * SCALE} ${3.5 * SCALE} 0 0 0 ${X_FT(22)} ${Y_FT(25.5)}`} stroke={pal.accent} />
            <path d={`M ${X_FT(16)} ${Y_FT(22)} A ${3.2 * SCALE} ${3.2 * SCALE} 0 0 1 ${X_FT(12.8)} ${Y_FT(25.2)}`} stroke={pal.accent} />
            <path d={`M ${X_FT(13.5)} ${Y_FT(19)} A ${2.8 * SCALE} ${2.8 * SCALE} 0 0 0 ${X_FT(10.7)} ${Y_FT(16.2)}`} stroke={pal.accent} />
            <path d={`M ${X_FT(13)} ${Y_FT(8.5)} A ${3.0 * SCALE} ${3.0 * SCALE} 0 0 1 ${X_FT(10)} ${Y_FT(11.5)}`} stroke={pal.accent} />
          </g>
        )}

        <StairCAD pal={pal} label="UP 17R · L-TURN" />
        {showCols && <ColumnOverlay pal={pal} />}

        {/* Outer Dimension Chains */}
        {showDims && (
          <g>
            {/* Top horizontal bays */}
            <DimLine x1={X_FT(0)} y1={OY} x2={X_FT(16)} y2={OY} offset={-38} label={`16'-0"`} pal={pal} />
            <DimLine x1={X_FT(16)} y1={OY} x2={X_FT(31)} y2={OY} offset={-38} label={`15'-0"`} pal={pal} />
            <DimLine x1={X_FT(31)} y1={OY} x2={X_FT(42)} y2={OY} offset={-38} label={`11'-0"`} pal={pal} />
            <DimLine x1={X_FT(0)} y1={OY} x2={X_FT(42)} y2={OY} offset={-56} label={`42'-0" OVERALL WIDTH`} pal={pal} />

            {/* Bottom horizontal */}
            <DimLine x1={X_FT(0)} y1={OY + FH} x2={X_FT(42)} y2={OY + FH} offset={24} label={`42'-0" FRONT`} pal={pal} />

            {/* Left vertical */}
            <DimLine x1={OX} y1={Y_FT(0)} x2={OX} y2={Y_FT(11)} offset={-42} label={`11'-0"`} pal={pal} vertical />
            <DimLine x1={OX} y1={Y_FT(11)} x2={OX} y2={Y_FT(19)} offset={-42} label={`8'-0"`} pal={pal} vertical />
            <DimLine x1={OX} y1={Y_FT(19)} x2={OX} y2={Y_FT(36)} offset={-42} label={`17'-0"`} pal={pal} vertical />
            <DimLine x1={OX} y1={Y_FT(0)} x2={OX} y2={Y_FT(36)} offset={-64} label={`36'-0" DEPTH`} pal={pal} vertical />

            {/* Right vertical */}
            <DimLine x1={OX + FW} y1={Y_FT(0)} x2={OX + FW} y2={Y_FT(12)} offset={42} label={`12'-0"`} pal={pal} vertical />
            <DimLine x1={OX + FW} y1={Y_FT(12)} x2={OX + FW} y2={Y_FT(24)} offset={42} label={`12'-0"`} pal={pal} vertical />
            <DimLine x1={OX + FW} y1={Y_FT(24)} x2={OX + FW} y2={Y_FT(36)} offset={42} label={`12'-0"`} pal={pal} vertical />
          </g>
        )}
      </BlueprintFrame>
    );
  };

  const renderFirstFloor = (ref?: React.RefObject<SVGSVGElement | null>) => {
    return (
      <BlueprintFrame
        svgRef={ref}
        pal={pal}
        sheetCode="A-102"
        sheetTitle="FIRST FLOOR, OPEN TERRACE & ROOFTOP PLAN"
        subtitle={`1F Bedroom 17'×16' · Upper Stair Hall 16'×19' · Open Terrace · Balcony Pergola · 3'-0" Parapet & Water Tank`}
      >
        {/* Open Terrace L-Deck */}
        <polygon
          points={`${X_FT(16)},${Y_FT(5.8)} ${X_FT(31)},${Y_FT(5.8)} ${X_FT(31)},${Y_FT(0)} ${X_FT(42)},${Y_FT(0)} ${X_FT(42)},${Y_FT(36)} ${X_FT(16)},${Y_FT(36)}`}
          fill="rgba(126, 200, 255, 0.06)"
          stroke={pal.wallStroke}
          strokeWidth="2"
        />
        {/* Connected L-Shaped 1F Indoor Building: Upper Stair Hall + Stairwell + 1F Bedroom */}
        <polygon
          points={`${X_FT(0)},${Y_FT(0)} ${X_FT(31)},${Y_FT(0)} ${X_FT(31)},${Y_FT(5.8)} ${X_FT(16)},${Y_FT(5.8)} ${X_FT(16)},${Y_FT(19)} ${X_FT(0)},${Y_FT(19)}`}
          fill={pal.wallFill}
          stroke={pal.wallStroke}
          strokeWidth="2.2"
        />
        <rect x={X_FT(0)} y={Y_FT(19)} width={16 * SCALE} height={17 * SCALE} fill={pal.wallFill} stroke={pal.wallStroke} strokeWidth="2.4" />

        {/* Room Labels */}
        <text x={X_FT(8)} y={Y_FT(10.5)} textAnchor="middle" fill={pal.ink} fontSize="10" fontWeight="700">
          UPPER STAIR HALL
        </text>
        <text x={X_FT(8)} y={Y_FT(11.9)} textAnchor="middle" fill={pal.accent} fontSize="8.5" fontWeight="600">
          16&apos;-0&quot; × 19&apos;-0&quot; · Connected Landing
        </text>

        <text x={X_FT(8)} y={Y_FT(27.0)} textAnchor="middle" fill={pal.ink} fontSize="10.5" fontWeight="700">
          FIRST FLOOR BEDROOM
        </text>
        <text x={X_FT(8)} y={Y_FT(28.4)} textAnchor="middle" fill={pal.accent} fontSize="8.8" fontWeight="600">
          17&apos;-0&quot; × 16&apos;-0&quot; · 272 sq.ft
        </text>

        <text x={X_FT(29)} y={Y_FT(16.5)} textAnchor="middle" fill={pal.ink} fontSize="11" fontWeight="700">
          OPEN TERRACE &amp; BALCONY
        </text>
        <text x={X_FT(29)} y={Y_FT(18.0)} textAnchor="middle" fill={pal.accent} fontSize="8.8" fontWeight="600">
          Continuous Slab · 846 sq.ft
        </text>

        {/* Balcony Pergola Louvers Overlay */}
        <rect x={X_FT(18.2)} y={Y_FT(25.2)} width={20.8 * SCALE} height={10.1 * SCALE} fill="none" stroke={pal.dimColor} strokeDasharray="4 3" strokeWidth="1.2" />
        {Array.from({ length: 18 }, (_, i) => {
          const lx = X_FT(18.8 + i * 1.15);
          return <line key={i} x1={lx} y1={Y_FT(25.4)} x2={lx} y2={Y_FT(35.1)} stroke={pal.dimColor} strokeDasharray="2 2" strokeWidth="0.9" />;
        })}
        <text x={X_FT(28.6)} y={Y_FT(30.4)} textAnchor="middle" fill={pal.dimColor} fontSize="8.5" fontWeight="700">
          ADJUSTABLE PERGOLA LOUVERS (ABOVE)
        </text>

        {/* Roof-Level Overhead Water Tank Footprint & Concealment Screen (Rear BLUE-YELLOW Corner) */}
        <rect x={X_FT(1.4)} y={Y_FT(1.4)} width={5.5 * SCALE} height={5.5 * SCALE} fill="none" stroke={pal.accent} strokeDasharray="3 2" strokeWidth="1.2" />
        <circle cx={X_FT(4.15)} cy={Y_FT(4.15)} r={2.1 * SCALE} fill="rgba(255, 212, 126, 0.14)" stroke={pal.accent} strokeWidth="1.4" />
        <text x={X_FT(4.15)} y={Y_FT(4.0)} textAnchor="middle" fill={pal.accent} fontSize="7.4" fontWeight="700">
          O.H. WATER
        </text>
        <text x={X_FT(4.15)} y={Y_FT(5.1)} textAnchor="middle" fill={pal.accent} fontSize="7.2" fontWeight="700">
          TANK (ROOF)
        </text>

        {/* Slider & Upper Hall Door */}
        <line x1={X_FT(16)} y1={Y_FT(23)} x2={X_FT(16)} y2={Y_FT(32)} stroke={pal.accent} strokeWidth="3" />
        <line x1={X_FT(16)} y1={Y_FT(9.6)} x2={X_FT(16)} y2={Y_FT(13.4)} stroke={pal.accent} strokeWidth="3" />

        {showCad && (
          <g stroke={pal.cadStroke} fill="none" strokeWidth="1">
            <rect x={X_FT(0.8)} y={Y_FT(24.1)} width={7.0 * SCALE} height={6.8 * SCALE} rx="3" />
            <rect x={X_FT(1.5)} y={Y_FT(19.3)} width={7.0 * SCALE} height={1.9 * SCALE} />
            <rect x={X_FT(25.1)} y={Y_FT(22.8)} width={2.8 * SCALE} height={8.5 * SCALE} rx="3" />
          </g>
        )}

        <StairCAD pal={pal} label="DN · STAIRWELL" />
        {showCols && <ColumnOverlay pal={pal} />}

        {showDims && (
          <g>
            <DimLine x1={X_FT(0)} y1={OY} x2={X_FT(16)} y2={OY} offset={-38} label={`16'-0"`} pal={pal} />
            <DimLine x1={X_FT(16)} y1={OY} x2={X_FT(31)} y2={OY} offset={-38} label={`15'-0"`} pal={pal} />
            <DimLine x1={X_FT(31)} y1={OY} x2={X_FT(42)} y2={OY} offset={-38} label={`11'-0"`} pal={pal} />
            <DimLine x1={OX} y1={Y_FT(0)} x2={OX} y2={Y_FT(19)} offset={-42} label={`19'-0"`} pal={pal} vertical />
            <DimLine x1={OX} y1={Y_FT(19)} x2={OX} y2={Y_FT(36)} offset={-42} label={`17'-0"`} pal={pal} vertical />
          </g>
        )}
      </BlueprintFrame>
    );
  };

  const renderFoundation = (ref?: React.RefObject<SVGSVGElement | null>) => {
    const gridX = [
      { label: 'A', x: 0 },
      { label: 'B', x: 13 },
      { label: 'C', x: 16 },
      { label: 'D', x: 31 },
      { label: 'E', x: 42 }
    ];
    const gridZ = [
      { label: '1', z: 0 },
      { label: '2', z: 5.8 },
      { label: '3', z: 11.3 },
      { label: '4', z: 19 },
      { label: '5', z: 24 },
      { label: '6', z: 29 },
      { label: '7', z: 36 }
    ];

    return (
      <BlueprintFrame
        svgRef={ref}
        pal={pal}
        sheetCode="S-101"
        sheetTitle="FOUNDATION, COLUMN & PLINTH BEAM BLUEPRINT (SCHEMATIC)"
        subtitle={`22 Isolated Stepped RCC Pad Footings · Excavation Depth -${FOUNDATION_DEPTH_FT}'-6" · Plinth Beams PB1–PB13 (-${PLINTH_DEPTH_FT}'-3")`}
      >
        {/* Structural Grid Centerlines & Bubbles */}
        <g stroke={pal.gridMajor} strokeDasharray="6 3 1.5 3" strokeWidth="0.9">
          {gridX.map((gx) => (
            <g key={gx.label}>
              <line x1={X_FT(gx.x)} y1={OY - 36} x2={X_FT(gx.x)} y2={OY + FH + 26} />
              <circle cx={X_FT(gx.x)} cy={OY - 44} r="8" fill={pal.bg} stroke={pal.dimColor} strokeWidth="1" strokeDasharray="none" />
              <text x={X_FT(gx.x)} y={OY - 41} textAnchor="middle" fill={pal.dimColor} fontSize="8.5" fontWeight="700" stroke="none">
                {gx.label}
              </text>
            </g>
          ))}
          {gridZ.map((gz) => (
            <g key={gz.label}>
              <line x1={OX - 36} y1={Y_FT(gz.z)} x2={OX + FW + 30} y2={Y_FT(gz.z)} />
              <circle cx={OX - 44} cy={Y_FT(gz.z)} r="8" fill={pal.bg} stroke={pal.dimColor} strokeWidth="1" strokeDasharray="none" />
              <text x={OX - 44} y={Y_FT(gz.z) + 3} textAnchor="middle" fill={pal.dimColor} fontSize="8.5" fontWeight="700" stroke="none">
                {gz.label}
              </text>
            </g>
          ))}
        </g>

        {/* Continuous RCC Plinth Beams (PB1..PB13) */}
        <g stroke={pal.wallStroke} strokeWidth="1.2" fill="rgba(255,255,255,0.06)">
          {PLINTH_BEAMS.map((pb) => {
            const isH = Math.abs(pb.x2Ft - pb.x1Ft) >= Math.abs(pb.z2Ft - pb.z1Ft);
            const x1 = Math.min(pb.x1Ft, pb.x2Ft);
            const z1 = Math.min(pb.z1Ft, pb.z2Ft);
            const len = Math.hypot(pb.x2Ft - pb.x1Ft, pb.z2Ft - pb.z1Ft);
            return (
              <rect
                key={pb.id}
                x={X_FT(x1) - (isH ? 4 : 4.5)}
                y={Y_FT(z1) - (isH ? 4.5 : 4)}
                width={isH ? len * SCALE + 8 : 9}
                height={isH ? 9 : len * SCALE + 8}
              />
            );
          })}
        </g>

        {/* Isolated Pad Footings (PCC + Stepped Pad + Column Core C1..C22) */}
        {STRUCTURAL_COLUMNS.map((c) => {
          const cx = X_FT(c.xFt);
          const cy = Y_FT(c.zFt);
          const pccS = c.pccSizeFt * SCALE;
          const padS = c.padSizeFt * SCALE;
          const colW = c.colWFt * SCALE;
          const colD = c.colDFt * SCALE;
          return (
            <g key={c.id}>
              {/* PCC Lean Concrete Outer Line */}
              <rect
                x={cx - pccS / 2}
                y={cy - pccS / 2}
                width={pccS}
                height={pccS}
                fill="none"
                stroke={pal.cadStroke}
                strokeDasharray="2 2"
                strokeWidth="0.7"
              />
              {/* RCC Pad Footing */}
              <rect
                x={cx - padS / 2}
                y={cy - padS / 2}
                width={padS}
                height={padS}
                fill="rgba(127, 214, 255, 0.1)"
                stroke={pal.footingStroke}
                strokeWidth="1.2"
              />
              {/* Stepped Haunch Diagonal Lines */}
              <line x1={cx - padS / 2} y1={cy - padS / 2} x2={cx - colW / 2} y2={cy - colD / 2} stroke={pal.footingStroke} strokeWidth="0.6" opacity="0.6" />
              <line x1={cx + padS / 2} y1={cy - padS / 2} x2={cx + colW / 2} y2={cy - colD / 2} stroke={pal.footingStroke} strokeWidth="0.6" opacity="0.6" />
              <line x1={cx - padS / 2} y1={cy + padS / 2} x2={cx - colW / 2} y2={cy + colD / 2} stroke={pal.footingStroke} strokeWidth="0.6" opacity="0.6" />
              <line x1={cx + padS / 2} y1={cy + padS / 2} x2={cx + colW / 2} y2={cy + colD / 2} stroke={pal.footingStroke} strokeWidth="0.6" opacity="0.6" />
              {/* RCC Column Core */}
              <rect x={cx - colW / 2} y={cy - colD / 2} width={colW} height={colD} fill={pal.colFill} stroke={pal.ink} strokeWidth="0.7" />
              <text x={cx + padS * 0.34} y={cy - padS * 0.25} fill={pal.accent} fontSize="7.4" fontWeight="700">
                {c.id}
              </text>
            </g>
          );
        })}

        {/* Footing Schedule Legend Strip */}
        <g transform={`translate(${OX}, ${OY + FH + 12})`}>
          <text x="0" y="12" fill={pal.ink} fontSize="8.3" fontWeight="700">
            SCHEMATIC NOTES: F1 (1F Load): 4&apos;-6&quot;×4&apos;-6&quot; Pad / 5&apos;-0&quot; PCC · F2 (GF Load): 4&apos;-0&quot;×4&apos;-0&quot; Pad · Depth: -5&apos;-6&quot; · Verify with Licensed Structural Engineer.
          </text>
        </g>

        {showDims && (
          <g>
            <DimLine x1={X_FT(0)} y1={OY} x2={X_FT(42)} y2={OY} offset={-64} label={`42'-0" GRID A TO E`} pal={pal} />
            <DimLine x1={OX + FW} y1={Y_FT(0)} x2={OX + FW} y2={Y_FT(36)} offset={42} label={`36'-0" GRID 1 TO 7`} pal={pal} vertical />
          </g>
        )}
      </BlueprintFrame>
    );
  };

  return (
    <div className="qc-modal-backdrop blueprint-backdrop" onClick={onClose}>
      <div className="hud-card blueprint-modal" onClick={(e) => e.stopPropagation()}>
        <div className="blueprint-toolbar">
          <div>
            <h3>Architectural &amp; Structural Blueprints (36&apos; × 42&apos;)</h3>
            <p className="paint-sub">Synced 1:1 with the 3D House &amp; Structural Foundation Geometry</p>
          </div>

          <div className="blueprint-actions">
            <div className="btn-group">
              {(
                [
                  ['gf', 'Ground Floor (A-101)'],
                  ['ff', 'First Floor & Roof (A-102)'],
                  ['foundation', 'Foundation (S-101)'],
                  ['all', 'All 3 Sheets']
                ] as const
              ).map(([id, label]) => (
                <button key={id} className={`hud-btn ${sheet === id ? 'active' : ''}`} onClick={() => setSheet(id)}>
                  {label}
                </button>
              ))}
            </div>

            <div className="btn-group">
              <button className={`hud-btn ${theme === 'blue' ? 'active' : ''}`} onClick={() => setTheme('blue')}>
                Blueprint Blue
              </button>
              <button className={`hud-btn ${theme === 'print' ? 'active' : ''}`} onClick={() => setTheme('print')}>
                White Paper
              </button>
            </div>

            <div className="btn-group">
              <button className={`hud-btn ${showDims ? 'active' : 'hud-btn-icon'}`} onClick={() => setShowDims(!showDims)}>
                Dims
              </button>
              <button className={`hud-btn ${showCad ? 'active' : 'hud-btn-icon'}`} onClick={() => setShowCad(!showCad)}>
                CAD Furniture
              </button>
              <button className={`hud-btn ${showCols ? 'active' : 'hud-btn-icon'}`} onClick={() => setShowCols(!showCols)}>
                Columns
              </button>
            </div>

            {sheet !== 'all' && (
              <button
                className="hud-btn hud-btn-icon"
                onClick={() =>
                  downloadSvg(
                    sheet === 'gf' ? gfSvgRef : sheet === 'ff' ? ffSvgRef : fdSvgRef,
                    `JN-Builders-36x42-${sheet}.svg`
                  )
                }
              >
                Download SVG
              </button>
            )}
            <button className="hud-btn hud-btn-icon" onClick={() => window.print()}>
              Print / PDF
            </button>
            <button className="hud-btn paint-close-btn" onClick={onClose}>
              ✕
            </button>
          </div>
        </div>

        <div className={`blueprint-canvas-scroll ${sheet === 'all' ? 'multi-sheet' : ''}`}>
          {(sheet === 'gf' || sheet === 'all') && renderGroundFloor(gfSvgRef)}
          {(sheet === 'ff' || sheet === 'all') && renderFirstFloor(ffSvgRef)}
          {(sheet === 'foundation' || sheet === 'all') && renderFoundation(fdSvgRef)}
        </div>
      </div>
    </div>
  );
};
