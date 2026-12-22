import { Fragment, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, ChevronDown, Search } from 'lucide-react';
import { ThermalChart } from '../components/ThermalChart';
import {
  ArchitecturalReveal,
  MaskedLineReveal,
  SWISS_EASE,
  SWISS_SPRING,
} from '../components/MotionPrimitives';
import {
  CORRIDORS,
  formatUsd,
  type Corridor,
  type CorridorRegion,
  type DispatchSpecState,
} from '../data/freightData';

const REGIONS: CorridorRegion[] = [
  'All',
  'Europe–West Africa',
  'Trans-Pacific',
  'Americas–Europe',
  'MENA–East Africa',
  'Intra-Asia',
];

type SortKey = 'pair' | 'transit' | 'customs' | 'rate';

export function CorridorsPage() {
  const navigate = useNavigate();
  const [regionFilter, setRegionFilter] = useState<CorridorRegion>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortKey, setSortKey] = useState<SortKey>('transit');
  const [expandedId, setExpandedId] = useState<string | null>(CORRIDORS[0].id);

  const filteredCorridors = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = CORRIDORS.filter((c) => {
      const matchesRegion = regionFilter === 'All' || c.region === regionFilter;
      const matchesQuery =
        !q ||
        c.pair.toLowerCase().includes(q) ||
        c.code.toLowerCase().includes(q) ||
        c.originPort.toLowerCase().includes(q) ||
        c.destinationPort.toLowerCase().includes(q) ||
        c.primaryCargo.toLowerCase().includes(q);
      return matchesRegion && matchesQuery;
    });

    return [...list].sort((a, b) => {
      if (sortKey === 'pair') return a.pair.localeCompare(b.pair);
      if (sortKey === 'transit')
        return a.transitDays['Reefer Cold-Chain'] - b.transitDays['Reefer Cold-Chain'];
      if (sortKey === 'customs') return a.customsSlaHours - b.customsSlaHours;
      return a.baseRateUsd['Reefer Cold-Chain'] - b.baseRateUsd['Reefer Cold-Chain'];
    });
  }, [regionFilter, searchQuery, sortKey]);

  const handleBookCorridor = (corridor: Corridor) => {
    const spec: DispatchSpecState = {
      corridorId: corridor.id,
      corridorPair: corridor.pair,
      mode: 'Reefer Cold-Chain',
      volume: 2,
      volumeUnit: 'Containers',
      estimatedRateUsd: corridor.baseRateUsd['Reefer Cold-Chain'] * 2 + 280 * 2 + 420,
      transitDays: corridor.transitDays['Reefer Cold-Chain'],
      customsSlaLabel: corridor.customsSlaLabel,
      tempRange: corridor.tempRange,
      source: 'corridors',
    };
    navigate('/dispatch', { state: spec });
  };

  return (
    <div className="min-h-[calc(100vh-4rem)]">
      {/* Page Header */}
      <section className="border-b border-[#111315] bg-[#F7F6F2]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-12 lg:py-16">
          <p className="font-mono text-xs text-[#E5481A] font-medium mb-3">
            01 / Active Trade Corridors
          </p>
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
            <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-[-0.03em] text-[#111315] [text-wrap:balance] max-w-3xl">
              <MaskedLineReveal delay={0.04}>Scheduled port pairs,</MaskedLineReveal>
              <MaskedLineReveal delay={0.12}>customs SLAs &amp; live telemetry.</MaskedLineReveal>
            </h1>
            <p className="text-sm text-[#57595E] max-w-md leading-relaxed">
              Select any corridor row to expand the inline specification drawer with 24-hour temperature stability logs, customs checkpoints, and instant dispatch booking.
            </p>
          </div>
        </div>
      </section>

      {/* Filter & Search Toolbar */}
      <section className="border-b border-[#D8D6CE] bg-white">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-5 flex flex-col xl:flex-row xl:items-center xl:justify-between gap-4">
          {/* Region Filter Segmented Buttons with Shared layoutId Highlight */}
          <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Filter corridors by region">
            {REGIONS.map((region) => {
              const active = region === regionFilter;
              return (
                <button
                  key={region}
                  type="button"
                  onClick={() => setRegionFilter(region)}
                  className={`relative px-3.5 py-2 text-xs font-medium border rounded-[2px] transition-colors cursor-pointer whitespace-nowrap ${
                    active
                      ? 'text-[#F7F6F2] border-[#111315]'
                      : 'bg-[#F7F6F2] text-[#111315] border-[#D8D6CE] hover:border-[#111315]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="corridor-region-filter"
                      transition={SWISS_SPRING}
                      className="absolute inset-0 bg-[#111315] z-0"
                      aria-hidden="true"
                    />
                  )}
                  <span className="relative z-10">{region}</span>
                </button>
              );
            })}
          </div>

          {/* Search & Sort */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <div className="relative flex-1 sm:w-64">
              <Search className="w-4 h-4 text-[#57595E] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search port, code, or cargo..."
                aria-label="Search trade corridors"
                className="w-full pl-9 pr-3 py-2 text-xs font-mono bg-[#F7F6F2] border border-[#D8D6CE] focus:border-[#111315] focus:outline-none rounded-[2px] text-[#111315] placeholder:text-[#7E8289] transition-colors"
              />
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <label htmlFor="sort-corridors" className="font-mono text-xs text-[#57595E] whitespace-nowrap">
                Sort:
              </label>
              <select
                id="sort-corridors"
                value={sortKey}
                onChange={(e) => setSortKey(e.target.value as SortKey)}
                className="px-3 py-2 text-xs font-mono bg-white border border-[#D8D6CE] focus:border-[#111315] focus:outline-none rounded-[2px] text-[#111315]"
              >
                <option value="transit">Fastest Transit</option>
                <option value="customs">Lowest Customs SLA</option>
                <option value="rate">Lowest Base Rate</option>
                <option value="pair">Port Pair (A–Z)</option>
              </select>
            </div>
          </div>
        </div>
      </section>

      {/* Swiss Tabular Matrix + Animated Inline Expandable Spec & Telemetry Drawer */}
      <ArchitecturalReveal className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-10 lg:py-14">
        <div className="flex items-center justify-between mb-4 font-mono text-xs text-[#57595E]">
          <span className="tabular-nums">
            Showing {filteredCorridors.length} of {CORRIDORS.length} scheduled corridors
          </span>
          <span>Click any row to inspect telemetry &amp; book</span>
        </div>

        <div className="border border-[#111315] bg-white overflow-x-auto">
          <table className="w-full border-collapse text-left min-w-[820px]">
            <thead>
              <tr className="bg-[#F7F6F2] border-b border-[#111315] font-mono text-[11px] font-semibold text-[#57595E]">
                <th className="py-3.5 px-5">Port Pair / Code</th>
                <th className="py-3.5 px-4">Transit Days</th>
                <th className="py-3.5 px-4">Customs SLA</th>
                <th className="py-3.5 px-4">Temperature Range</th>
                <th className="py-3.5 px-4">Vessel Frequency</th>
                <th className="py-3.5 px-4">Port Dwell</th>
                <th className="py-3.5 px-5 text-right">Spec</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#D8D6CE]">
              {filteredCorridors.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-12 px-5 text-center text-sm text-[#57595E]">
                    No corridors match your current filter criteria.{' '}
                    <button
                      type="button"
                      onClick={() => {
                        setRegionFilter('All');
                        setSearchQuery('');
                      }}
                      className="text-[#E5481A] underline underline-offset-4 font-medium cursor-pointer"
                    >
                      Reset filters
                    </button>
                  </td>
                </tr>
              ) : (
                filteredCorridors.map((corridor) => {
                  const isOpen = expandedId === corridor.id;
                  return (
                    <Fragment key={corridor.id}>
                      <tr
                        onClick={() =>
                          setExpandedId((prev) =>
                            prev === corridor.id ? null : corridor.id
                          )
                        }
                        className={`group cursor-pointer transition-colors duration-150 ${
                          isOpen
                            ? 'bg-[#F7F6F2]'
                            : 'hover:bg-[#F7F6F2]/75'
                        }`}
                      >
                        <td className="py-4 px-5">
                          <div className="font-display text-sm font-bold text-[#111315] group-hover:text-[#E5481A] transition-colors">
                            {corridor.pair}
                          </div>
                          <div className="font-mono text-[11px] text-[#57595E] mt-0.5">
                            {corridor.code} · {corridor.region}
                          </div>
                        </td>
                        <td className="py-4 px-4 font-mono text-sm font-semibold text-[#111315] tabular-nums">
                          {corridor.transitDays['Reefer Cold-Chain']} days
                          <div className="text-[11px] font-normal text-[#57595E]">
                            Air: {corridor.transitDays['Expedited Air']}d
                          </div>
                        </td>
                        <td className="py-4 px-4 font-mono text-sm text-[#111315] tabular-nums">
                          {corridor.customsSlaLabel}
                        </td>
                        <td className="py-4 px-4 font-mono text-xs text-[#111315] tabular-nums">
                          {corridor.tempRange}
                        </td>
                        <td className="py-4 px-4 text-xs text-[#111315]">
                          {corridor.vesselFrequency}
                        </td>
                        <td className="py-4 px-4 font-mono text-xs tabular-nums">
                          <span
                            className={
                              corridor.portDwell === 'Low Dwell' ||
                              corridor.portDwell === 'Optimal'
                                ? 'text-[#111315] font-medium'
                                : 'text-[#E5481A] font-semibold'
                            }
                          >
                            {corridor.portDwell}
                          </span>
                          <span className="text-[#57595E] ml-1.5">
                            ({corridor.portDwellHours}h avg)
                          </span>
                        </td>
                        <td className="py-4 px-5 text-right">
                          <button
                            type="button"
                            aria-expanded={isOpen}
                            aria-label={`${isOpen ? 'Collapse' : 'Expand'} specification for ${corridor.pair}`}
                            className="inline-flex items-center gap-1 font-mono text-xs font-medium text-[#111315] group-hover:text-[#E5481A] cursor-pointer"
                          >
                            <span>{isOpen ? 'Close' : 'Inspect'}</span>
                            <motion.span
                              animate={{ rotate: isOpen ? 180 : 0 }}
                              transition={{ duration: 0.24, ease: SWISS_EASE }}
                              className="inline-flex"
                            >
                              <ChevronDown className="w-4 h-4" />
                            </motion.span>
                          </button>
                        </td>
                      </tr>

                      {/* Inline Corridor Spec & Telemetry Drawer */}
                      {isOpen && (
                        <tr className="bg-white">
                          <td colSpan={7} className="p-0 border-t border-[#D8D6CE]">
                            <motion.div
                              key={`drawer-${corridor.id}`}
                              initial={{ opacity: 0, y: -6 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{ duration: 0.26, ease: SWISS_EASE }}
                              className="overflow-hidden"
                            >
                                <div className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-[#D8D6CE]">
                                  {/* Left: Lane Spec & Staggered Customs Checkpoints */}
                                  <div className="lg:col-span-5 p-6 bg-[#FFFFFF]">
                                    <div className="flex items-center justify-between gap-4 pb-3 border-b border-[#D8D6CE]">
                                      <span className="font-mono text-xs font-semibold text-[#E5481A]">
                                        Corridor Spec Drawer · {corridor.code}
                                      </span>
                                      <span className="font-mono text-[11px] text-[#57595E]">
                                        {corridor.carrierAlliance}
                                      </span>
                                    </div>

                                    <dl className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                                      <div>
                                        <dt className="font-mono text-[10px] text-[#57595E]">Origin Terminal</dt>
                                        <dd className="mt-1 font-medium text-[#111315]">{corridor.originPort}</dd>
                                      </div>
                                      <div>
                                        <dt className="font-mono text-[10px] text-[#57595E]">Destination Terminal</dt>
                                        <dd className="mt-1 font-medium text-[#111315]">{corridor.destinationPort}</dd>
                                      </div>
                                      <div className="sm:col-span-2">
                                        <dt className="font-mono text-[10px] text-[#57595E]">Primary Cargo Profile</dt>
                                        <dd className="mt-1 text-[#111315]">{corridor.primaryCargo}</dd>
                                      </div>
                                    </dl>

                                    <div className="mt-5 pt-4 border-t border-[#D8D6CE]">
                                      <div className="font-mono text-[11px] font-semibold text-[#111315] mb-2.5">
                                        Pre-Arrival Customs Checkpoints
                                      </div>
                                      <ol className="space-y-2 text-xs text-[#57595E]">
                                        {corridor.customsCheckpoints.map((cp, idx) => (
                                          <motion.li
                                            key={cp}
                                            initial={{ opacity: 0, x: -8 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            transition={{
                                              duration: 0.3,
                                              delay: 0.08 + idx * 0.06,
                                              ease: SWISS_EASE,
                                            }}
                                            className="flex items-start gap-2.5"
                                          >
                                            <span className="font-mono text-[11px] text-[#E5481A] font-semibold shrink-0 tabular-nums">
                                              0{idx + 1}
                                            </span>
                                            <span className="text-[#111315]">{cp}</span>
                                          </motion.li>
                                        ))}
                                      </ol>
                                    </div>
                                  </div>

                                  {/* Center: Interactive 24-Hour Temperature Stability Readout */}
                                  <div className="lg:col-span-4 p-6 bg-[#F7F6F2]">
                                    <div className="flex items-baseline justify-between gap-2 pb-3 border-b border-[#D8D6CE]">
                                      <span className="font-mono text-xs font-semibold text-[#111315]">
                                        Temperature Stability (scrub curve)
                                      </span>
                                      <span className="font-mono text-[11px] text-[#57595E] tabular-nums">
                                        Target {corridor.targetTempC > 0 ? '+' : ''}
                                        {corridor.targetTempC.toFixed(1)}°C
                                      </span>
                                    </div>

                                    <div className="mt-4">
                                      <ThermalChart
                                        values={corridor.thermalSeries.map((pt) => pt.temp)}
                                        labels={corridor.thermalSeries.map((pt) => pt.hour)}
                                        setPoint={corridor.targetTempC}
                                        height={128}
                                        animationKey={corridor.id}
                                      />
                                    </div>

                                    <div className="mt-4 grid grid-cols-3 border border-[#D8D6CE] bg-white divide-x divide-[#D8D6CE] text-center font-mono">
                                      <div className="py-2.5 px-2">
                                        <div className="text-[10px] text-[#57595E]">Min</div>
                                        <div className="text-xs font-semibold text-[#111315] tabular-nums">
                                          {Math.min(...corridor.thermalSeries.map((d) => d.temp)).toFixed(1)}°C
                                        </div>
                                      </div>
                                      <div className="py-2.5 px-2">
                                        <div className="text-[10px] text-[#57595E]">Max</div>
                                        <div className="text-xs font-semibold text-[#111315] tabular-nums">
                                          {Math.max(...corridor.thermalSeries.map((d) => d.temp)).toFixed(1)}°C
                                        </div>
                                      </div>
                                      <div className="py-2.5 px-2">
                                        <div className="text-[10px] text-[#57595E]">Avg RH</div>
                                        <div className="text-xs font-semibold text-[#111315] tabular-nums">
                                          {Math.round(
                                            corridor.thermalSeries.reduce((s, d) => s + d.humidity, 0) /
                                              corridor.thermalSeries.length
                                          )}
                                          %
                                        </div>
                                      </div>
                                    </div>
                                  </div>

                                  {/* Right: Rate Snapshot & Book Corridor Action */}
                                  <div className="lg:col-span-3 p-6 bg-white flex flex-col justify-between">
                                    <div>
                                      <div className="font-mono text-xs text-[#57595E] pb-3 border-b border-[#D8D6CE]">
                                        Indicative Base Tariff
                                      </div>
                                      <div className="mt-4 space-y-2.5 font-mono text-xs tabular-nums">
                                        <div className="flex justify-between">
                                          <span className="text-[#57595E]">Reefer 40’ HC</span>
                                          <span className="font-semibold text-[#111315]">
                                            {formatUsd(corridor.baseRateUsd['Reefer Cold-Chain'])}
                                          </span>
                                        </div>
                                        <div className="flex justify-between">
                                          <span className="text-[#57595E]">FCL Dry 40’</span>
                                          <span className="font-semibold text-[#111315]">
                                            {formatUsd(corridor.baseRateUsd['FCL Ocean'])}
                                          </span>
                                        </div>
                                        <div className="flex justify-between">
                                          <span className="text-[#57595E]">Air / Pallet</span>
                                          <span className="font-semibold text-[#111315]">
                                            {formatUsd(corridor.baseRateUsd['Expedited Air'])}
                                          </span>
                                        </div>
                                      </div>
                                    </div>

                                    <div className="mt-6">
                                      <motion.button
                                        type="button"
                                        whileHover={{ y: -2 }}
                                        whileTap={{ scale: 0.98 }}
                                        onClick={(e) => {
                                          e.stopPropagation();
                                          handleBookCorridor(corridor);
                                        }}
                                        className="group/btn w-full inline-flex items-center justify-center gap-2 bg-[#E5481A] hover:bg-[#CC3D14] text-white text-xs font-semibold px-4 py-3.5 rounded-[2px] border border-[#111315] transition-colors cursor-pointer whitespace-nowrap"
                                      >
                                        <span>Book This Corridor</span>
                                        <ArrowRight className="w-3.5 h-3.5 transition-transform duration-150 group-hover/btn:translate-x-1" />
                                      </motion.button>
                                      <p className="mt-2 font-mono text-[10px] text-[#57595E] text-center">
                                        Transfers lane directly to Dispatch Desk
                                      </p>
                                    </div>
                                  </div>
                                </div>
                              </motion.div>
                            </td>
                        </tr>
                      )}
                    </Fragment>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </ArchitecturalReveal>
    </div>
  );
}
