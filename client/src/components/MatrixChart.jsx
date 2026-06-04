import { useMemo } from 'react';
import { MATRIX, STATUS_META } from '../data/constants';
import { layoutMatrixLabels } from '../utils/matrixLabelLayout';

const M = MATRIX;
const plotW = M.w - M.l - M.r;
const plotH = M.h - M.t - M.b;

function px(v) {
  return M.l + (v / 100) * plotW;
}

function py(v) {
  return M.t + plotH - (v / 100) * plotH;
}

export default function MatrixChart({ technologies, midOnly, onSelect }) {
  const zx = M.l;
  const zy = M.t;
  const zw = px(78) - M.l;
  const zh = py(66) - M.t;

  const placements = useMemo(
    () => layoutMatrixLabels(technologies, px, py),
    [technologies]
  );

  const placementById = useMemo(
    () => Object.fromEntries(placements.map((p) => [p.id, p])),
    [placements]
  );

  return (
    <div className="mt-5 overflow-hidden rounded-[10px] border border-line bg-surface p-2 pb-0 shadow-card">
      <svg
        className="block h-auto w-full"
        viewBox={`0 0 ${M.w} ${M.h}`}
        preserveAspectRatio="xMidYMid meet"
        aria-label="Strategic value vs procurement readiness matrix"
      >
        <defs>
          <marker
            id="matrix-label-arrow"
            markerWidth="7"
            markerHeight="7"
            refX="6"
            refY="3.5"
            orient="auto"
            markerUnits="strokeWidth"
          >
            <path d="M0,0 L7,3.5 L0,7 Z" fill="#54514A" />
          </marker>
        </defs>

        <rect x={zx} y={zy} width={zw} height={zh} fill="#B85C38" opacity="0.07" rx={6} />
        <rect
          x={zx}
          y={zy}
          width={zw}
          height={zh}
          fill="none"
          stroke="#B85C38"
          strokeDasharray="3 4"
          strokeWidth={1}
          opacity="0.5"
          rx={6}
        />
        <text x={zx + 14} y={zy + 24} className="fill-terra font-serif text-[13px] italic">
          the missing middle
        </text>
        <text
          x={zx + 14}
          y={zy + 40}
          className="fill-terra font-mono text-[9.5px] opacity-85"
        >
          high value · not yet procurable
        </text>

        {[0, 25, 50, 75, 100].map((v) => (
          <g key={v}>
            <line
              x1={px(v)}
              y1={M.t}
              x2={px(v)}
              y2={M.t + plotH}
              stroke="#E2DDD1"
              strokeWidth={1}
            />
            <text
              x={px(v)}
              y={M.t + plotH + 18}
              textAnchor="middle"
              className="fill-ink-soft font-mono text-[9px]"
            >
              {v}
            </text>
            <line
              x1={M.l}
              y1={py(v)}
              x2={M.l + plotW}
              y2={py(v)}
              stroke="#E2DDD1"
              strokeWidth={1}
            />
            <text
              x={M.l - 10}
              y={py(v) + 3}
              textAnchor="end"
              className="fill-ink-soft font-mono text-[9px]"
            >
              {v}
            </text>
          </g>
        ))}

        <text
          x={M.l + plotW / 2}
          y={M.h - 12}
          textAnchor="middle"
          className="fill-ink-soft font-sans text-[11.5px] font-medium"
        >
          Procurement readiness · time-to-WHO-PQ →
        </text>
        <text
          x={18}
          y={M.t + plotH / 2}
          textAnchor="middle"
          transform={`rotate(-90 18 ${M.t + plotH / 2})`}
          className="fill-ink-soft font-sans text-[11.5px] font-medium"
        >
          Strategic value · impact × manufacturability × span →
        </text>

        {technologies.map((t) => {
          const p = placementById[t.id];
          const col = STATUS_META[t._status].raw;
          const dimmed = midOnly && t._status !== 'mid';

          return (
            <g
              key={t.id}
              className={`cursor-pointer transition-opacity duration-150 hover:[&_circle]:stroke-[2.4px] ${
                dimmed ? 'opacity-[0.16]' : ''
              }`}
              onClick={() => onSelect(t.id)}
            >
              <circle
                cx={p.cx}
                cy={p.cy}
                r={p.r}
                fill={col}
                fillOpacity="0.82"
                stroke={col}
                strokeWidth={1.2}
                className="transition-all duration-150"
              />
            </g>
          );
        })}

        <g className="pointer-events-none">
          {placements
            .filter((p) => p.leader)
            .map((p) => (
              <line
                key={`line-${p.id}`}
                x1={p.labelX}
                y1={p.labelY}
                x2={p.lineEndX}
                y2={p.lineEndY}
                stroke="#54514A"
                strokeWidth={1}
                strokeOpacity={0.65}
                markerEnd="url(#matrix-label-arrow)"
              />
            ))}
        </g>

        <g className="pointer-events-none">
          {placements.map((p) => (
            <text
              key={`label-${p.id}`}
              x={p.labelX}
              y={p.labelY}
              textAnchor={p.anchor}
              dominantBaseline={p.baseline === 'auto' ? undefined : p.baseline}
              className="fill-ink font-mono text-[9px]"
              style={p.leader ? { paintOrder: 'stroke fill', stroke: '#FBFAF6', strokeWidth: 3 } : undefined}
            >
              {p.short}
            </text>
          ))}
        </g>
      </svg>

      <div className="flex flex-wrap items-center gap-5 border-t border-line px-4 py-3.5 text-xs text-ink-soft">
        <span className="flex items-center">
          <span className="mr-1.5 inline-block h-[11px] w-[11px] rounded-full bg-terra" />
          Missing middle
        </span>
        <span className="flex items-center">
          <span className="mr-1.5 inline-block h-[11px] w-[11px] rounded-full bg-teal" />
          Procurement-ready
        </span>
        <span className="flex items-center">
          <span className="mr-1.5 inline-block h-[11px] w-[11px] rounded-full bg-slate-diag" />
          Early / research-stage
        </span>
        <span className="ml-2">Bubble size = portfolio span (diseases covered)</span>
        <span className="ml-auto font-mono text-[10.5px] tracking-wide">
          ▸ click any bubble for the full assessment
        </span>
      </div>
    </div>
  );
}
