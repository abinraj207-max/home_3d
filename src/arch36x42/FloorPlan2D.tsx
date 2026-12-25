import React from 'react';
import { ROOMS_36X42, RoomSpec } from './spec';

interface FloorPlan2DProps {
  floor: 0 | 1;
  selectedRoomId: string | null;
  onSelectRoom: (room: RoomSpec) => void;
}

export const FloorPlan2D: React.FC<FloorPlan2DProps> = ({ floor, selectedRoomId, onSelectRoom }) => {
  const rooms = ROOMS_36X42.filter((r) => r.floor === floor);
  const scale = 7; // 36' * 7 = 252, 42' * 7 = 294
  const pad = 26;
  const w = 36 * scale;
  const h = 42 * scale;

  return (
    <div className="plan2d-box">
      <div className="plan2d-header">
        <span>{floor === 0 ? 'GROUND FLOOR (2D)' : 'FIRST FLOOR (2D)'}</span>
        <span className="plan2d-dims">36&apos;-0&quot; × 42&apos;-0&quot;</span>
      </div>
      <svg viewBox={`0 0 ${w + pad * 2} ${h + pad * 2}`} className="plan2d-svg">
        {/* Orientation Color Borders */}
        <line x1={pad} y1={pad - 8} x2={pad + w} y2={pad - 8} stroke="#ffd633" strokeWidth="4" />
        <text x={pad + w / 2} y={pad - 13} textAnchor="middle" fill="#ffd633" fontSize="8.5" fontWeight="700">
          YELLOW = BACK
        </text>

        <line x1={pad} y1={pad + h + 8} x2={pad + w} y2={pad + h + 8} stroke="#ff4b4b" strokeWidth="4" />
        <text x={pad + w / 2} y={pad + h + 20} textAnchor="middle" fill="#ff6b6b" fontSize="8.5" fontWeight="700">
          RED = FRONT
        </text>

        <line x1={pad - 8} y1={pad} x2={pad - 8} y2={pad + h} stroke="#2fd662" strokeWidth="4" />
        <text
          x={pad - 14}
          y={pad + h / 2}
          textAnchor="middle"
          fill="#2fd662"
          fontSize="8.5"
          fontWeight="700"
          transform={`rotate(-90 ${pad - 14} ${pad + h / 2})`}
        >
          GREEN = LEFT
        </text>

        <line x1={pad + w + 8} y1={pad} x2={pad + w + 8} y2={pad + h} stroke="#3b8bff" strokeWidth="4" />
        <text
          x={pad + w + 16}
          y={pad + h / 2}
          textAnchor="middle"
          fill="#5fa2ff"
          fontSize="8.5"
          fontWeight="700"
          transform={`rotate(90 ${pad + w + 16} ${pad + h / 2})`}
        >
          BLUE = RIGHT
        </text>

        {/* Rooms */}
        {rooms.map((r) => {
          const rx = pad + r.x1Ft * scale;
          const ry = pad + r.z1Ft * scale;
          const rw = (r.x2Ft - r.x1Ft) * scale;
          const rh = (r.z2Ft - r.z1Ft) * scale;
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
                fontSize="8.5"
                fontWeight="700"
              >
                {r.name.replace('Master Attached Bathroom', 'Bath (Att.)').replace('Bedroom 2 (Room)', 'Room').replace('Open Terrace & Balcony', 'Open Terrace')}
              </text>
              <text x={rx + rw / 2} y={ry + rh / 2 + 8} textAnchor="middle" fill="#ffdba8" fontSize="7.2">
                {r.dimLabel.split(' ')[0]}
              </text>
            </g>
          );
        })}

        {/* Staircase 2D Representation on BLUE side (X: 29.5'..35.5', Z: 17'..28') */}
        <g>
          <rect
            x={pad + 29.5 * scale}
            y={pad + 17 * scale}
            width={6 * scale}
            height={10.5 * scale}
            fill="rgba(242, 183, 107, 0.16)"
            stroke="#f2b76b"
            strokeWidth="1.2"
          />
          {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
            <line
              key={i}
              x1={pad + 29.5 * scale}
              y1={pad + (20.5 + i * 0.78) * scale}
              x2={pad + 35.5 * scale}
              y2={pad + (20.5 + i * 0.78) * scale}
              stroke="#ffdba8"
              strokeWidth="0.9"
            />
          ))}
          <text x={pad + 32.5 * scale} y={pad + 19.2 * scale} textAnchor="middle" fill="#ffdba8" fontSize="7" fontWeight="700">
            STAIRS {floor === 0 ? 'UP' : 'DN'}
          </text>
        </g>
      </svg>
    </div>
  );
};
