import React from 'react';
import { ROOMS_36X42, RoomSpec } from './spec';

interface FloorPlan2DProps {
  floor: 0 | 1;
  selectedRoomId: string | null;
  onSelectRoom: (room: RoomSpec) => void;
}

export const FloorPlan2D: React.FC<FloorPlan2DProps> = ({ floor, selectedRoomId, onSelectRoom }) => {
  const rooms = ROOMS_36X42.filter((r) => r.floor === floor);
  const scale = 6.5; // 42' * 6.5 = 273, 36' * 6.5 = 234
  const pad = 26;
  const w = 42 * scale;
  const h = 36 * scale;

  return (
    <div className="plan2d-box">
      <div className="plan2d-header">
        <span>{floor === 0 ? 'GROUND FLOOR (2D)' : 'FIRST FLOOR (2D)'}</span>
        <span className="plan2d-dims">42&apos;-0&quot; × 36&apos;-0&quot;</span>
      </div>
      <svg viewBox={`0 0 ${w + pad * 2} ${h + pad * 2}`} className="plan2d-svg">
        {/* Orientation Color Borders: GREEN=FRONT (Bottom), RED=RIGHT, YELLOW=LEFT, BLUE=BACK (Top) */}
        <line x1={pad} y1={pad - 8} x2={pad + w} y2={pad - 8} stroke="#3b8bff" strokeWidth="4" />
        <text x={pad + w / 2} y={pad - 13} textAnchor="middle" fill="#5fa2ff" fontSize="8.5" fontWeight="700">
          BLUE = BACK
        </text>

        <line x1={pad} y1={pad + h + 8} x2={pad + w} y2={pad + h + 8} stroke="#2fd662" strokeWidth="4" />
        <text x={pad + w / 2} y={pad + h + 20} textAnchor="middle" fill="#2fd662" fontSize="8.5" fontWeight="700">
          GREEN = FRONT
        </text>

        <line x1={pad - 8} y1={pad} x2={pad - 8} y2={pad + h} stroke="#ffd633" strokeWidth="4" />
        <text
          x={pad - 14}
          y={pad + h / 2}
          textAnchor="middle"
          fill="#ffd633"
          fontSize="8.5"
          fontWeight="700"
          transform={`rotate(-90 ${pad - 14} ${pad + h / 2})`}
        >
          YELLOW = LEFT
        </text>

        <line x1={pad + w + 8} y1={pad} x2={pad + w + 8} y2={pad + h} stroke="#ff4b4b" strokeWidth="4" />
        <text
          x={pad + w + 16}
          y={pad + h / 2}
          textAnchor="middle"
          fill="#ff6b6b"
          fontSize="8.5"
          fontWeight="700"
          transform={`rotate(90 ${pad + w + 16} ${pad + h / 2})`}
        >
          RED = RIGHT
        </text>

        {/* Rooms */}
        {floor === 1 && (
          <g>
            {/* Connected Upper Stair Hall & Staircase Enclosure (xFt: 0..16 x 0..19 + xFt: 16..31 x 0..5.8) */}
            <polygon
              points={`${pad},${pad} ${pad + 31 * scale},${pad} ${pad + 31 * scale},${pad + 5.8 * scale} ${pad + 16 * scale},${pad + 5.8 * scale} ${pad + 16 * scale},${pad + 19 * scale} ${pad},${pad + 19 * scale}`}
              fill="rgba(255, 255, 255, 0.07)"
              stroke="#ffffff"
              strokeWidth="1.5"
            />
            <line
              x1={pad + 16 * scale}
              y1={pad + 9.6 * scale}
              x2={pad + 16 * scale}
              y2={pad + 13.4 * scale}
              stroke="#f2b76b"
              strokeWidth="2.6"
            />
            <text x={pad + 8 * scale} y={pad + 11.2 * scale} textAnchor="middle" fill="#f5f3ef" fontSize="7.4" fontWeight="700">
              UPPER STAIR HALL
            </text>
            <text x={pad + 8 * scale} y={pad + 12.6 * scale} textAnchor="middle" fill="#ffdba8" fontSize="6.2">
              16&apos;-0&quot; × 19&apos;-0&quot; (Connected)
            </text>
          </g>
        )}
        {rooms.map((r) => {
          const rx = pad + r.x1Ft * scale;
          const ry = pad + Math.min(r.z1Ft, 36) * scale;
          const rw = (r.x2Ft - r.x1Ft) * scale;
          const rh = (Math.min(r.z2Ft, 36) - Math.min(r.z1Ft, 36)) * scale;
          const active = r.id === selectedRoomId;
          return (
            <g key={r.id} onClick={() => onSelectRoom(r)} style={{ cursor: 'pointer' }}>
              <rect
                x={rx}
                y={ry}
                width={rw}
                height={rh}
                fill={active ? 'rgba(242, 183, 107, 0.28)' : 'rgba(255, 255, 255, 0.05)'}
                stroke={active ? '#f2b76b' : 'rgba(255, 255, 255, 0.45)'}
                strokeWidth={active ? 2 : 1.2}
              />
              <text
                x={rx + rw / 2}
                y={ry + rh / 2 - 3}
                textAnchor="middle"
                fill="#f5f3ef"
                fontSize="8.2"
                fontWeight="700"
              >
                {r.name.replace('Master Attached Bathroom', 'Bath (Att.)').replace('Bedroom 2 (Room)', 'Room').replace('Open Terrace & Balcony', 'Open Terrace')}
              </text>
              <text x={rx + rw / 2} y={ry + rh / 2 + 8} textAnchor="middle" fill="#ffdba8" fontSize="7">
                {r.dimLabel.split(' ')[0]}
              </text>
            </g>
          );
        })}

        {/* L-Shaped Quarter-Turn Staircase: 3 straight steps UP (-Z), Landing, then 90° LEFT (-X) */}
        <g>
          {/* Flight 1: 3 straight steps */}
          <rect
            x={pad + 26.5 * scale}
            y={pad + 4.75 * scale}
            width={4.1 * scale}
            height={2.4 * scale}
            fill="rgba(242, 183, 107, 0.18)"
            stroke="#f2b76b"
            strokeWidth="1.2"
          />
          {[5.55, 6.35].map((zLine) => (
            <line
              key={zLine}
              x1={pad + 26.5 * scale}
              y1={pad + zLine * scale}
              x2={pad + 30.6 * scale}
              y2={pad + zLine * scale}
              stroke="#ffdba8"
              strokeWidth="0.9"
            />
          ))}
          {/* Quarter-Turn Corner Landing */}
          <rect
            x={pad + 26.5 * scale}
            y={pad + 0.55 * scale}
            width={4.1 * scale}
            height={4.2 * scale}
            fill="rgba(242, 183, 107, 0.25)"
            stroke="#f2b76b"
            strokeWidth="1.2"
          />
          {/* Flight 2: Remaining 12 steps turning 90° LEFT (-X) */}
          <rect
            x={pad + 16.5 * scale}
            y={pad + 0.58 * scale}
            width={10.0 * scale}
            height={4.15 * scale}
            fill="rgba(242, 183, 107, 0.16)"
            stroke="#f2b76b"
            strokeWidth="1.2"
          />
          {Array.from({ length: 11 }, (_, i) => (
            <line
              key={i}
              x1={pad + (17.33 + i * (10.0 / 12)) * scale}
              y1={pad + 0.58 * scale}
              x2={pad + (17.33 + i * (10.0 / 12)) * scale}
              y2={pad + 4.73 * scale}
              stroke="#ffdba8"
              strokeWidth="0.9"
            />
          ))}
          <text x={pad + 21.5 * scale} y={pad + 3.0 * scale} textAnchor="middle" fill="#ffdba8" fontSize="6.0" fontWeight="700">
            {floor === 0 ? 'L-TURN UP ←' : 'DN → L-TURN'}
          </text>
        </g>
      </svg>
    </div>
  );
};
