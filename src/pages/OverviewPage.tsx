import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { TelemetryPanel } from '../components/TelemetryPanel';
import {
  AnimatedCurrency,
  AnimatedNumber,
  ArchitecturalReveal,
  CountUpMetric,
  HairlineRule,
  MaskedLineReveal,
  SWISS_EASE,
  SWISS_SPRING,
} from '../components/MotionPrimitives';
import {
  CORRIDORS,
  ESTIMATOR_CORRIDOR_IDS,
  KPI_METRICS,
  estimateShipment,
  formatUsd,
  type CargoMode,
  type DispatchSpecState,
} from '../data/freightData';

const ESTIMATOR_CORRIDORS = CORRIDORS.filter((c) =>
  ESTIMATOR_CORRIDOR_IDS.includes(c.id)
);

const CARGO_MODES: CargoMode[] = [
  'Reefer Cold-Chain',
  'FCL Ocean',
  'Expedited Air',
];

const EDITORIAL_INDEX = [
  {
    number: '01',
    title: 'Trade Corridors & Telemetry',
    description:
      'Inspect live sailing frequencies, customs clearance SLAs, temperature envelopes, and port dwell status across active maritime lanes.',
    meta: '8 Priority Lanes · Live Dwell & Thermal Curves',
    to: '/corridors',
    cta: 'View Corridors',
  },
  {
    number: '02',
    title: 'Infrastructure & Compliance',
    description:
      'Review our ISO 1496-2 reefer fleet engineering, EU GDP pharmaceutical validation standards, and pre-arrival bonded customs architecture.',
    meta: '6,840 Reefers · EU GDP & AEO-F Certified',
    to: '/capabilities',
    cta: 'Inspect Specs',
  },
  {
    number: '03',
    title: 'Dispatch & Quote Desk',
    description:
      'Submit a shipment manifest directly to our Rotterdam, Lagos, Los Angeles, or Jebel Ali operations desks for confirmed slot allocation.',
    meta: 'Same-Day Allocation · 24/7 Watch Desk',
    to: '/dispatch',
    cta: 'Open Dispatch',
  },
];

export function OverviewPage() {
  const navigate = useNavigate();
  const [corridorId, setCorridorId] = useState<string>(ESTIMATOR_CORRIDORS[0].id);
  const [mode, setMode] = useState<CargoMode>('Reefer Cold-Chain');
  const [volume, setVolume] = useState<number>(4);

  const selectedCorridor =
    ESTIMATOR_CORRIDORS.find((c) => c.id === corridorId) ?? ESTIMATOR_CORRIDORS[0];
  const estimate = estimateShipment(selectedCorridor, mode, volume);

  const handleTransferToDispatch = () => {
    const spec: DispatchSpecState = {
      corridorId: selectedCorridor.id,
      corridorPair: selectedCorridor.pair,
      mode,
      volume,
      volumeUnit: estimate.unitLabel,
      estimatedRateUsd: estimate.totalRateUsd,
      transitDays: estimate.transitDays,
      customsSlaLabel: selectedCorridor.customsSlaLabel,
      tempRange: mode === 'Reefer Cold-Chain' ? selectedCorridor.tempRange : 'Ambient Dry',
      source: 'estimator',
    };
    navigate('/dispatch', { state: spec });
  };

  return (
    <div>
      {/* Section 1: 7/5 Asymmetric Split Hero */}
      <section className="border-b border-[#111315]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-10 lg:py-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
            {/* Left 7 columns */}
            <div className="lg:col-span-7 flex flex-col justify-between">
              <div>
                <motion.p
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.04, ease: SWISS_EASE }}
                  className="font-mono text-xs text-[#57595E] tracking-tight mb-6"
                >
                  Meridian Cold-Chain Network <span className="mx-2 text-[#D8D6CE]">/</span> Europe · West Africa · Americas · Asia
                </motion.p>

                <h1 className="font-display font-bold text-[#111315] tracking-[-0.03em] leading-[1.03] text-[clamp(2.5rem,4.7vw,4.35rem)] [text-wrap:balance] max-w-3xl">
                  <MaskedLineReveal delay={0.08}>Temperature-controlled</MaskedLineReveal>
                  <MaskedLineReveal delay={0.16}>global freight,</MaskedLineReveal>
                  <MaskedLineReveal delay={0.24}>
                    engineered to the{' '}
                    <span className="text-[#E5481A]">hour.</span>
                  </MaskedLineReveal>
                </h1>

                <motion.p
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.34, ease: SWISS_EASE }}
                  className="mt-6 text-base sm:text-lg text-[#57595E] leading-relaxed max-w-xl"
                >
                  Direct deep-sea reefer sailings, dual-sensor satellite monitoring, and pre-arrival customs clearance designed for pharmaceuticals, perishables, and high-value industrial cargo.
                </motion.p>

                <motion.div
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.44, ease: SWISS_EASE }}
                  className="mt-9 flex flex-wrap items-center gap-4"
                >
                  <motion.button
                    type="button"
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={handleTransferToDispatch}
                    className="group inline-flex items-center gap-2 bg-[#E5481A] hover:bg-[#CC3D14] text-white text-sm font-semibold px-6 py-3.5 rounded-[2px] border border-[#111315] transition-colors duration-150 cursor-pointer whitespace-nowrap"
                  >
                    <span>Book Priority Dispatch</span>
                    <ArrowRight className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-1" />
                  </motion.button>
                  <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.98 }}>
                    <Link
                      to="/corridors"
                      className="inline-flex items-center gap-2 bg-white hover:bg-[#111315] text-[#111315] hover:text-[#F7F6F2] text-sm font-semibold px-6 py-3.5 rounded-[2px] border border-[#111315] transition-colors duration-150 whitespace-nowrap"
                    >
                      <span>Browse Trade Corridors</span>
                    </Link>
                  </motion.div>
                </motion.div>
              </div>

              {/* Quiet structural metadata footer inside hero left column */}
              <div className="mt-12">
                <HairlineRule className="bg-[#D8D6CE]" delay={0.38} />
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.55, delay: 0.52, ease: SWISS_EASE }}
                  className="pt-6 grid grid-cols-1 sm:grid-cols-3 gap-6 text-xs"
                >
                  <div>
                    <div className="font-mono text-[#57595E]">Thermal Precision</div>
                    <div className="mt-1 font-medium text-[#111315]">
                      -35°C to +30°C (±0.2°C hold)
                    </div>
                  </div>
                  <div>
                    <div className="font-mono text-[#57595E]">Compliance Regime</div>
                    <div className="mt-1 font-medium text-[#111315]">
                      EU GDP · CEIV Pharma · AEO-F
                    </div>
                  </div>
                  <div>
                    <div className="font-mono text-[#57595E]">Operations Desk</div>
                    <div className="mt-1 font-medium text-[#111315]">
                      Rotterdam · Lagos · Los Angeles
                    </div>
                  </div>
                </motion.div>
              </div>
            </div>

            {/* Right 5 columns: Live Active Cold-Chain Telemetry Panel */}
            <div className="lg:col-span-5">
              <TelemetryPanel />
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Full-Bleed 4-Column KPI Strip with Count-Up Animations */}
      <section className="bg-white border-b border-[#111315]">
        <div className="max-w-[1440px] mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[#D8D6CE]">
          {KPI_METRICS.map((kpi, idx) => (
            <ArchitecturalReveal
              key={kpi.label}
              delay={idx * 0.08}
              className={`px-6 sm:px-8 lg:px-10 py-8 lg:py-10 ${
                idx >= 2 ? 'sm:border-t lg:border-t-0 border-[#D8D6CE]' : ''
              }`}
            >
              <div className="font-mono text-3xl sm:text-4xl font-semibold text-[#111315] tracking-tight tabular-nums">
                <CountUpMetric value={kpi.value} />
              </div>
              <div className="mt-2 font-display text-sm font-semibold text-[#111315]">
                {kpi.label}
              </div>
              <p className="mt-1.5 text-xs text-[#57595E] leading-relaxed">
                {kpi.detail}
              </p>
            </ArchitecturalReveal>
          ))}
        </div>
      </section>

      {/* Section 3: Interactive Freight Lane & Rate Estimator */}
      <section id="estimator" className="border-b border-[#111315]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-16 lg:py-20">
          <ArchitecturalReveal className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 pb-8">
            <div>
              <p className="font-mono text-xs text-[#E5481A] font-medium mb-2">
                Indicative Lane Pricing
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-[#111315]">
                Freight Lane &amp; Rate Estimator
              </h2>
            </div>
            <p className="text-sm text-[#57595E] max-w-md">
              Calculate estimated transit time and landed port-to-port cost, then transfer the exact specification directly into the Dispatch Desk.
            </p>
          </ArchitecturalReveal>
          <HairlineRule className="bg-[#D8D6CE]" />

          <ArchitecturalReveal delay={0.08} className="mt-8 grid grid-cols-1 lg:grid-cols-12 border border-[#111315] bg-white">
            {/* Estimator Controls (Left 7 cols) */}
            <div className="lg:col-span-7 p-6 sm:p-8 lg:p-10 border-b lg:border-b-0 lg:border-r border-[#111315] space-y-8">
              {/* Origin / Destination Corridor */}
              <div>
                <div className="flex items-baseline justify-between mb-3">
                  <label className="font-mono text-xs font-medium text-[#111315]">
                    01. Trade Corridor (Origin ↔ Destination)
                  </label>
                  <span className="font-mono text-[11px] text-[#57595E]">
                    {selectedCorridor.code}
                  </span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {ESTIMATOR_CORRIDORS.map((lane) => {
                    const active = lane.id === corridorId;
                    return (
                      <motion.button
                        key={lane.id}
                        type="button"
                        whileTap={{ scale: 0.985 }}
                        onClick={() => setCorridorId(lane.id)}
                        className={`relative text-left px-4 py-3.5 border rounded-[2px] transition-colors cursor-pointer overflow-hidden ${
                          active
                            ? 'text-[#F7F6F2] border-[#111315]'
                            : 'bg-[#F7F6F2] text-[#111315] border-[#D8D6CE] hover:border-[#111315]'
                        }`}
                      >
                        {active && (
                          <motion.span
                            layoutId="estimator-active-corridor"
                            transition={SWISS_SPRING}
                            className="absolute inset-0 bg-[#111315] z-0"
                            aria-hidden="true"
                          />
                        )}
                        <div className="relative z-10 font-display text-sm font-semibold">
                          {lane.pair}
                        </div>
                        <div
                          className={`relative z-10 mt-1 font-mono text-[11px] tabular-nums ${
                            active ? 'text-[#D8D6CE]' : 'text-[#57595E]'
                          }`}
                        >
                          SLA {lane.customsSlaLabel} · {lane.tempRange}
                        </div>
                      </motion.button>
                    );
                  })}
                </div>
              </div>

              {/* Cargo Mode with Sliding layoutId Highlight */}
              <div>
                <label className="block font-mono text-xs font-medium text-[#111315] mb-3">
                  02. Cargo Mode
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-3 border border-[#111315] divide-y sm:divide-y-0 sm:divide-x divide-[#111315]">
                  {CARGO_MODES.map((item) => {
                    const active = item === mode;
                    return (
                      <button
                        key={item}
                        type="button"
                        onClick={() => setMode(item)}
                        className={`relative px-4 py-3 text-xs sm:text-sm font-medium transition-colors cursor-pointer whitespace-nowrap ${
                          active
                            ? 'text-white font-semibold'
                            : 'bg-white text-[#111315] hover:bg-[#F7F6F2]'
                        }`}
                      >
                        {active && (
                          <motion.span
                            layoutId="estimator-active-mode"
                            transition={SWISS_SPRING}
                            className="absolute inset-0 bg-[#E5481A] z-0"
                            aria-hidden="true"
                          />
                        )}
                        <span className="relative z-10">{item}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Container / Pallet Volume Slider */}
              <div>
                <div className="flex items-baseline justify-between mb-4">
                  <label
                    htmlFor="volume-slider"
                    className="font-mono text-xs font-medium text-[#111315]"
                  >
                    03. Shipment Volume ({estimate.unitLabel})
                  </label>
                  <motion.span
                    key={`${volume}-${estimate.unitLabel}`}
                    initial={{ opacity: 0.4, y: -3 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.18, ease: SWISS_EASE }}
                    className="font-mono text-lg font-semibold text-[#111315] tabular-nums"
                  >
                    {volume} {volume === 1 ? estimate.unitLabel.slice(0, -1) : estimate.unitLabel}
                  </motion.span>
                </div>
                <input
                  id="volume-slider"
                  type="range"
                  min={1}
                  max={24}
                  step={1}
                  value={volume}
                  onChange={(e) => setVolume(Number(e.target.value))}
                  className="swiss-slider"
                />
                <div className="mt-2 flex items-center justify-between font-mono text-[11px] text-[#57595E] tabular-nums">
                  <span>1</span>
                  <span className={volume >= 5 && volume < 10 ? 'text-[#E5481A] font-semibold' : ''}>
                    6 (6% tier)
                  </span>
                  <span className={volume >= 10 && volume < 16 ? 'text-[#E5481A] font-semibold' : ''}>
                    12 (10% tier)
                  </span>
                  <span className={volume >= 16 ? 'text-[#E5481A] font-semibold' : ''}>
                    18 (14% tier)
                  </span>
                  <span>24</span>
                </div>
              </div>
            </div>

            {/* Calculation Readout (Right 5 cols) with Live Rolling Numbers */}
            <div className="lg:col-span-5 bg-[#F7F6F2] p-6 sm:p-8 lg:p-10 flex flex-col justify-between">
              <div>
                <div className="font-mono text-xs text-[#57595E] pb-4 border-b border-[#D8D6CE] flex items-center justify-between">
                  <span>Estimated Landed Rate</span>
                  <span className="text-[#111315] font-medium">{selectedCorridor.pair}</span>
                </div>

                <div className="mt-6">
                  <div className="font-mono text-4xl sm:text-5xl font-semibold text-[#111315] tracking-tight tabular-nums leading-none">
                    <AnimatedCurrency amount={estimate.totalRateUsd} />
                  </div>
                  <p className="mt-2 font-mono text-xs text-[#57595E] tabular-nums">
                    USD indicative all-in port-to-port · {mode}
                  </p>
                </div>

                {/* Key Metrics Row */}
                <div className="mt-6 grid grid-cols-2 border border-[#D8D6CE] bg-white divide-x divide-[#D8D6CE]">
                  <div className="px-4 py-3.5">
                    <div className="font-mono text-[10px] text-[#57595E]">Transit Window</div>
                    <div className="mt-1 font-mono text-xl font-semibold text-[#111315] tabular-nums">
                      <AnimatedNumber value={estimate.transitDays} suffix=" days" />
                    </div>
                  </div>
                  <div className="px-4 py-3.5">
                    <div className="font-mono text-[10px] text-[#57595E]">Customs SLA</div>
                    <div className="mt-1 font-mono text-xl font-semibold text-[#111315] tabular-nums">
                      {selectedCorridor.customsSlaLabel}
                    </div>
                  </div>
                </div>

                {/* Transparent Line-Item Breakdown */}
                <dl className="mt-6 space-y-2.5 text-xs font-mono tabular-nums">
                  <div className="flex items-center justify-between">
                    <dt className="text-[#57595E]">
                      Base freight ({volume} × {formatUsd(estimate.baseUnitRate)})
                      {estimate.discountPct > 0 && (
                        <span className="text-[#E5481A] font-semibold">
                          {' '}−{estimate.discountPct}%
                        </span>
                      )}
                    </dt>
                    <dd className="text-[#111315] font-medium">
                      <AnimatedCurrency amount={estimate.freightSubtotal} />
                    </dd>
                  </div>
                  <div className="flex items-center justify-between">
                    <dt className="text-[#57595E]">Telemetry &amp; cargo security</dt>
                    <dd className="text-[#111315] font-medium">
                      <AnimatedCurrency amount={estimate.securityAndTelemetryFee} />
                    </dd>
                  </div>
                  <div className="flex items-center justify-between pb-3 border-b border-[#D8D6CE]">
                    <dt className="text-[#57595E]">Pre-arrival customs clearance</dt>
                    <dd className="text-[#111315] font-medium">
                      <AnimatedCurrency amount={estimate.customsClearanceFee} />
                    </dd>
                  </div>
                  <div className="flex items-center justify-between text-[#111315] font-semibold">
                    <dt>Total estimated landed cost</dt>
                    <dd>
                      <AnimatedCurrency amount={estimate.totalRateUsd} />
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="mt-8">
                <motion.button
                  type="button"
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.985 }}
                  onClick={handleTransferToDispatch}
                  className="group w-full inline-flex items-center justify-center gap-2 bg-[#E5481A] hover:bg-[#CC3D14] text-white text-sm font-semibold px-6 py-4 rounded-[2px] border border-[#111315] transition-colors duration-150 cursor-pointer"
                >
                  <span>Transfer Spec to Dispatch</span>
                  <span className="inline-block transition-transform duration-150 group-hover:translate-x-1">
                    →
                  </span>
                </motion.button>
                <p className="mt-2.5 text-[11px] text-[#57595E] text-center">
                  Locks lane, mode, and volume into the manifest intake form. Final invoice issued upon slot confirmation.
                </p>
              </div>
            </div>
          </ArchitecturalReveal>
        </div>
      </section>

      {/* Section 4: Editorial Route Index (01 / 02 / 03) with Hover Rule Sweep */}
      <section className="bg-white">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-16 lg:py-20">
          <ArchitecturalReveal className="pb-6 flex items-baseline justify-between">
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-[-0.03em] text-[#111315]">
              Network Index
            </h2>
            <span className="font-mono text-xs text-[#57595E]">01 — 03</span>
          </ArchitecturalReveal>
          <HairlineRule className="bg-[#111315]" />

          <div className="divide-y divide-[#D8D6CE] border-b border-[#D8D6CE]">
            {EDITORIAL_INDEX.map((row, idx) => (
              <ArchitecturalReveal key={row.number} delay={idx * 0.06}>
                <Link
                  to={row.to}
                  className="group relative grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 py-8 md:py-10 items-baseline hover:bg-[#F7F6F2] transition-colors duration-200 -mx-4 px-4 sm:-mx-6 sm:px-6 overflow-hidden"
                >
                  {/* Sweeping architectural top accent line on hover */}
                  <span
                    aria-hidden="true"
                    className="absolute left-0 right-0 top-0 h-[2px] bg-[#E5481A] origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]"
                  />
                  <div className="md:col-span-1 font-mono text-sm font-semibold text-[#E5481A] tabular-nums transition-transform duration-200 group-hover:translate-x-1">
                    {row.number}
                  </div>
                  <div className="md:col-span-4">
                    <h3 className="font-display text-2xl font-bold tracking-[-0.02em] text-[#111315] group-hover:text-[#E5481A] transition-colors duration-200">
                      {row.title}
                    </h3>
                  </div>
                  <div className="md:col-span-5">
                    <p className="text-sm text-[#57595E] leading-relaxed">
                      {row.description}
                    </p>
                    <p className="mt-2 font-mono text-[11px] text-[#111315]">
                      {row.meta}
                    </p>
                  </div>
                  <div className="md:col-span-2 md:text-right">
                    <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[#111315] group-hover:text-[#E5481A] transition-colors whitespace-nowrap">
                      {row.cta}
                      <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1 group-hover:-translate-y-1" />
                    </span>
                  </div>
                </Link>
              </ArchitecturalReveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
