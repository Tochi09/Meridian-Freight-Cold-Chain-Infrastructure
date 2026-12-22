import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, RefreshCw } from 'lucide-react';
import { LIVE_TELEMETRY_UNITS, MEDIA_ASSETS } from '../data/freightData';
import { ThermalChart } from './ThermalChart';
import { SWISS_EASE, SWISS_SPRING } from './MotionPrimitives';

export function TelemetryPanel() {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [tickOffset, setTickOffset] = useState(0);
  const [spinCount, setSpinCount] = useState(0);
  const [imgFailed, setImgFailed] = useState(false);

  const unit = LIVE_TELEMETRY_UNITS[selectedIdx];

  // Subtle realistic telemetry variance tied to a deterministic oscillation
  useEffect(() => {
    const id = window.setInterval(() => {
      setTickOffset((prev) => (prev + 1) % 6);
    }, 3500);
    return () => window.clearInterval(id);
  }, []);

  const deltaSteps = [0, 0.1, 0, -0.1, 0, 0.1];
  const liveDelta = deltaSteps[tickOffset];
  const liveTemp = +(unit.currentTempC + liveDelta).toFixed(1);
  const dynamicSeries = [...unit.series.slice(1), liveTemp];
  const formatTemp = (v: number) => `${v > 0 ? '+' : ''}${v.toFixed(1)}°C`;

  const handlePollNow = () => {
    setTickOffset((prev) => (prev + 1) % 6);
    setSpinCount((prev) => prev + 1);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.72, delay: 0.22, ease: SWISS_EASE }}
      className="h-full flex flex-col bg-white border border-[#111315] rounded-none"
    >
      {/* Header strip */}
      <div className="px-5 py-3.5 border-b border-[#D8D6CE] flex items-center justify-between gap-4 bg-[#F7F6F2]">
        <div className="flex items-center gap-2.5 min-w-0">
          <motion.span
            animate={{ opacity: [1, 0.35, 1] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
            className="w-2 h-2 bg-[#E5481A] shrink-0"
            aria-hidden="true"
          />
          <span className="font-mono text-xs font-semibold text-[#111315] tracking-tight truncate">
            Active Cold-Chain Telemetry
          </span>
        </div>
        <button
          type="button"
          onClick={handlePollNow}
          title="Poll latest sensor reading"
          className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[#57595E] hover:text-[#111315] transition-colors shrink-0 cursor-pointer"
        >
          <motion.span
            animate={{ rotate: spinCount * 180 }}
            transition={{ duration: 0.45, ease: SWISS_EASE }}
            className="inline-flex"
          >
            <RefreshCw className="w-3 h-3" />
          </motion.span>
          <span className="tabular-nums">LIVE · 180s</span>
        </button>
      </div>

      {/* Unit Selector Tabs with Sliding layoutId Highlight */}
      <div className="grid grid-cols-3 border-b border-[#D8D6CE] divide-x divide-[#D8D6CE] relative">
        {LIVE_TELEMETRY_UNITS.map((u, idx) => {
          const active = idx === selectedIdx;
          return (
            <button
              key={u.containerId}
              type="button"
              onClick={() => setSelectedIdx(idx)}
              className={`relative px-3 py-2.5 text-left font-mono text-[11px] transition-colors cursor-pointer whitespace-nowrap truncate ${
                active
                  ? 'text-[#F7F6F2] font-medium'
                  : 'bg-white text-[#57595E] hover:bg-[#F7F6F2] hover:text-[#111315]'
              }`}
            >
              {active && (
                <motion.span
                  layoutId="telemetry-active-tab"
                  transition={SWISS_SPRING}
                  className="absolute inset-0 bg-[#111315] z-0"
                  aria-hidden="true"
                />
              )}
              <span className="relative z-10">{u.containerId}</span>
            </button>
          );
        })}
      </div>

      {/* Primary Live Readout with Animated Swap */}
      <div className="px-5 py-5 border-b border-[#D8D6CE]">
        <AnimatePresence mode="wait">
          <motion.div
            key={unit.containerId}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.22, ease: SWISS_EASE }}
          >
            <div className="font-mono text-xs text-[#57595E] flex flex-wrap items-center gap-x-2 gap-y-1">
              <span className="text-[#111315] font-semibold">{unit.containerId}</span>
              <span aria-hidden="true">•</span>
              <span className="text-[#E5481A] font-semibold tabular-nums">{formatTemp(liveTemp)}</span>
              <span aria-hidden="true">•</span>
              <span>{unit.positionLabel}</span>
            </div>

            <div className="mt-4 flex items-end justify-between gap-4">
              <div>
                <motion.p
                  key={`${unit.containerId}-${liveTemp}`}
                  initial={{ opacity: 0.55, y: 3 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.28, ease: SWISS_EASE }}
                  className="font-mono text-4xl sm:text-5xl font-semibold tracking-tight text-[#111315] tabular-nums leading-none"
                >
                  {formatTemp(liveTemp)}
                </motion.p>
                <p className="mt-2 text-xs text-[#57595E]">
                  Set-point <span className="font-mono text-[#111315] tabular-nums">{formatTemp(unit.setPointC)}</span>
                  <span className="mx-2 text-[#D8D6CE]" aria-hidden="true">/</span>
                  Humidity <span className="font-mono text-[#111315] tabular-nums">{unit.humidityPct}%</span>
                </p>
              </div>
              <div className="text-right font-mono text-[11px] text-[#57595E] tabular-nums">
                <div className="text-[#111315] font-medium">{unit.vesselName}</div>
                <div>{unit.coordinates}</div>
                <div className="mt-1 text-[#E5481A] font-medium">{unit.customsStatus}</div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Interactive Thermal Trace */}
        <div className="mt-4 pt-3 border-t border-[#E7E5DE]">
          <div className="flex items-center justify-between text-[11px] font-mono text-[#57595E] mb-1">
            <span>24h Supply Air Trace (scrub to inspect)</span>
            <span className="tabular-nums">Band ±0.2°C</span>
          </div>
          <ThermalChart
            values={dynamicSeries}
            setPoint={unit.setPointC}
            height={88}
            animationKey={unit.containerId}
          />
        </div>
      </div>

      {/* Spec Grid */}
      <div className="grid grid-cols-2 border-b border-[#D8D6CE] divide-x divide-[#D8D6CE] text-xs">
        <div className="px-5 py-3 overflow-hidden">
          <div className="font-mono text-[10px] text-[#57595E]">Corridor</div>
          <AnimatePresence mode="wait">
            <motion.div
              key={unit.corridorPair}
              initial={{ opacity: 0, x: 6 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -6 }}
              transition={{ duration: 0.2, ease: SWISS_EASE }}
              className="mt-0.5 font-medium text-[#111315] truncate"
            >
              {unit.corridorPair}
            </motion.div>
          </AnimatePresence>
        </div>
        <div className="px-5 py-3 overflow-hidden">
          <div className="font-mono text-[10px] text-[#57595E]">ETA / Berth</div>
          <AnimatePresence mode="wait">
            <motion.div
              key={unit.etaUtc}
              initial={{ opacity: 0, x: 6 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -6 }}
              transition={{ duration: 0.2, ease: SWISS_EASE }}
              className="mt-0.5 font-mono text-[#111315] tabular-nums truncate"
            >
              {unit.etaUtc}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Architectural Visual Plate with Subtle Motion Settle */}
      <div className="relative flex-1 min-h-[140px] bg-[#ECEAE2] overflow-hidden group">
        {!imgFailed ? (
          <motion.img
            src={MEDIA_ASSETS.heroTerminal}
            alt="Refrigerated reefer containers aligned along a deepwater terminal quay"
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
            initial={{ scale: 1.08 }}
            animate={{ scale: 1.01 }}
            transition={{ duration: 1.4, ease: SWISS_EASE }}
            className="w-full h-full object-cover object-center grayscale-[15%] contrast-[1.04] transition-transform duration-700 ease-out group-hover:scale-105"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center p-6 text-center font-mono text-xs text-[#57595E]">
            Reefer Terminal Yard · Shore Power Grid
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-[#111315]/85 via-[#111315]/25 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 px-5 py-3 flex items-center justify-between gap-3">
          <span className="font-mono text-[11px] text-[#F7F6F2] truncate">
            {unit.compressorState}
          </span>
          <Link
            to="/corridors"
            className="group/link inline-flex items-center gap-1 font-mono text-[11px] font-medium text-white hover:text-[#E5481A] transition-colors whitespace-nowrap shrink-0"
          >
            All corridors{' '}
            <ArrowRight className="w-3.5 h-3.5 transition-transform duration-150 group-hover/link:translate-x-1" />
          </Link>
        </div>
      </div>
    </motion.div>
  );
}
