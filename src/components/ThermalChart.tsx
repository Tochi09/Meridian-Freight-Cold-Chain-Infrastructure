import { useState, type MouseEvent } from 'react';
import { motion } from 'framer-motion';
import { SWISS_EASE } from './MotionPrimitives';

interface ThermalChartProps {
  values: number[];
  labels?: string[];
  setPoint: number;
  height?: number;
  strokeColor?: string;
  animationKey?: string | number;
}

export function ThermalChart({
  values,
  labels,
  setPoint,
  height = 104,
  strokeColor = '#E5481A',
  animationKey,
}: ThermalChartProps) {
  const [hoverIdx, setHoverIdx] = useState<number | null>(null);

  const width = 440;
  const padX = 12;
  const padTop = 18;
  const padBottom = labels ? 24 : 12;

  const minVal = Math.min(...values, setPoint) - 0.5;
  const maxVal = Math.max(...values, setPoint) + 0.5;
  const span = Math.max(maxVal - minVal, 1);

  const getX = (idx: number) =>
    padX + (idx / Math.max(values.length - 1, 1)) * (width - padX * 2);
  const getY = (val: number) =>
    padTop + ((maxVal - val) / span) * (height - padTop - padBottom);

  const linePath = values
    .map((v, idx) => `${idx === 0 ? 'M' : 'L'} ${getX(idx).toFixed(1)} ${getY(v).toFixed(1)}`)
    .join(' ');

  const areaPath = [
    `M ${getX(0).toFixed(1)} ${(height - padBottom).toFixed(1)}`,
    ...values.map((v, idx) => `L ${getX(idx).toFixed(1)} ${getY(v).toFixed(1)}`),
    `L ${getX(values.length - 1).toFixed(1)} ${(height - padBottom).toFixed(1)}`,
    'Z',
  ].join(' ');

  const setPointY = getY(setPoint);
  const lastX = getX(values.length - 1);
  const lastY = getY(values[values.length - 1]);

  const handleMouseMove = (e: MouseEvent<SVGSVGElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    if (!rect.width) return;
    const relX = ((e.clientX - rect.left) / rect.width) * width;
    const clamped = Math.max(padX, Math.min(width - padX, relX));
    const ratio = (clamped - padX) / (width - padX * 2);
    const nearest = Math.round(ratio * Math.max(values.length - 1, 1));
    setHoverIdx(nearest);
  };

  const activeIdx = hoverIdx;
  const activeVal = activeIdx !== null ? values[activeIdx] : null;
  const activeX = activeIdx !== null ? getX(activeIdx) : 0;
  const activeY = activeIdx !== null && activeVal !== null ? getY(activeVal) : 0;
  const activeLabel =
    activeIdx !== null && labels && labels[activeIdx]
      ? labels[activeIdx]
      : activeIdx !== null
        ? `-${(values.length - 1 - activeIdx) * 2}h`
        : '';

  const formatTemp = (v: number) => `${v > 0 ? '+' : ''}${v.toFixed(1)}°C`;

  return (
    <div className="w-full overflow-hidden relative select-none">
      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="w-full h-auto block cursor-crosshair"
        role="img"
        aria-label={`Temperature trace hovering near ${setPoint.toFixed(1)} degrees Celsius`}
        onMouseMove={handleMouseMove}
        onMouseLeave={() => setHoverIdx(null)}
      >
        {/* Horizontal architectural hairlines */}
        <line
          x1={padX}
          y1={padTop}
          x2={width - padX}
          y2={padTop}
          stroke="#E7E5DE"
          strokeWidth="1"
        />
        <line
          x1={padX}
          y1={height - padBottom}
          x2={width - padX}
          y2={height - padBottom}
          stroke="#D8D6CE"
          strokeWidth="1"
        />

        {/* Target set-point dashed reference line */}
        <line
          x1={padX}
          y1={setPointY}
          x2={width - padX}
          y2={setPointY}
          stroke="#111315"
          strokeWidth="1"
          strokeDasharray="4 4"
          opacity="0.4"
        />

        {/* Flat fill area under curve */}
        <motion.path
          key={`area-${animationKey ?? 'default'}`}
          d={areaPath}
          fill={strokeColor}
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.08 }}
          transition={{ duration: 0.55, delay: 0.15, ease: SWISS_EASE }}
        />

        {/* Animated Telemetry Path Draw */}
        <motion.path
          key={`line-${animationKey ?? 'default'}`}
          d={linePath}
          fill="none"
          stroke={strokeColor}
          strokeWidth="2"
          strokeLinecap="square"
          initial={{ pathLength: 0, opacity: 0.4 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 0.72, ease: SWISS_EASE }}
        />

        {/* Terminal live point */}
        <motion.rect
          key={`dot-${animationKey ?? 'default'}`}
          x={lastX - 3.5}
          y={lastY - 3.5}
          width="7"
          height="7"
          fill={strokeColor}
          stroke="#111315"
          strokeWidth="1"
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.25, delay: 0.62, ease: SWISS_EASE }}
        />

        {/* Interactive Scrub Crosshair */}
        {activeIdx !== null && activeVal !== null && (
          <g>
            <line
              x1={activeX}
              y1={padTop - 4}
              x2={activeX}
              y2={height - padBottom}
              stroke="#111315"
              strokeWidth="1"
              opacity="0.7"
            />
            <rect
              x={activeX - 4}
              y={activeY - 4}
              width="8"
              height="8"
              fill="#111315"
              stroke="#FFFFFF"
              strokeWidth="1.5"
            />
            {/* Crisp Inline Readout Box */}
            <g
              transform={`translate(${Math.min(Math.max(activeX - 44, padX), width - padX - 88)}, 2)`}
            >
              <rect
                width="88"
                height="16"
                fill="#111315"
              />
              <text
                x="44"
                y="11"
                textAnchor="middle"
                fill="#F7F6F2"
                fontSize="9.5"
                fontWeight="600"
                fontFamily="IBM Plex Mono, monospace"
              >
                {activeLabel} · {formatTemp(activeVal)}
              </text>
            </g>
          </g>
        )}

        {/* Axis labels */}
        {labels &&
          labels.map((lbl, idx) => (
            <text
              key={`${lbl}-${idx}`}
              x={getX(idx)}
              y={height - 6}
              textAnchor={
                idx === 0 ? 'start' : idx === labels.length - 1 ? 'end' : 'middle'
              }
              fill={hoverIdx === idx ? '#111315' : '#57595E'}
              fontWeight={hoverIdx === idx ? '600' : '400'}
              fontSize="10"
              fontFamily="IBM Plex Mono, monospace"
            >
              {lbl}
            </text>
          ))}
      </svg>
    </div>
  );
}
