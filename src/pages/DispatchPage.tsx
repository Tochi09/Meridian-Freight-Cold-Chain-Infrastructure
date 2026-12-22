import { useEffect, useState, type FormEvent } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, X } from 'lucide-react';
import {
  ArchitecturalReveal,
  MaskedLineReveal,
  SWISS_EASE,
} from '../components/MotionPrimitives';
import {
  CORRIDORS,
  formatUsd,
  type CargoMode,
  type DispatchSpecState,
  type SubmittedManifest,
} from '../data/freightData';

const STORAGE_KEY = 'meridian_submitted_manifests_v1';

const CARGO_MODES: CargoMode[] = [
  'Reefer Cold-Chain',
  'FCL Ocean',
  'Expedited Air',
];

const INCOTERMS = [
  'CIF (Cost, Insurance & Freight)',
  'FOB (Free On Board)',
  'DDP (Delivered Duty Paid)',
  'EXW (Ex Works)',
];

export function DispatchPage() {
  const location = useLocation();
  const incomingSpec = (location.state as DispatchSpecState | null) ?? null;

  const [specBanner, setSpecBanner] = useState<DispatchSpecState | null>(incomingSpec);
  const [corridorPair, setCorridorPair] = useState<string>(
    incomingSpec?.corridorPair ?? CORRIDORS[0].pair
  );
  const [mode, setMode] = useState<CargoMode>(
    incomingSpec?.mode ?? 'Reefer Cold-Chain'
  );
  const [volume, setVolume] = useState<number>(incomingSpec?.volume ?? 2);
  const [targetTemp, setTargetTemp] = useState<string>(
    incomingSpec?.tempRange ?? '-18.0°C (Deep Frozen)'
  );
  const [incoterms, setIncoterms] = useState<string>(INCOTERMS[0]);
  const [companyName, setCompanyName] = useState('');
  const [contactName, setContactName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [cargoDescription, setCargoDescription] = useState('');
  const [formError, setFormError] = useState<string | null>(null);
  const [confirmation, setConfirmation] = useState<SubmittedManifest | null>(null);
  const [recentManifests, setRecentManifests] = useState<SubmittedManifest[]>([]);

  // Load recent local submissions from localStorage
  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as SubmittedManifest[];
        if (Array.isArray(parsed)) setRecentManifests(parsed.slice(0, 5));
      }
    } catch {
      // Ignore storage access errors
    }
  }, []);

  // Re-sync if navigated with fresh router state
  useEffect(() => {
    if (incomingSpec) {
      setSpecBanner(incomingSpec);
      setCorridorPair(incomingSpec.corridorPair);
      setMode(incomingSpec.mode);
      setVolume(incomingSpec.volume);
      if (incomingSpec.tempRange) {
        setTargetTemp(incomingSpec.tempRange);
      }
      setConfirmation(null);
    }
  }, [incomingSpec]);

  const volumeUnit = mode === 'Expedited Air' ? 'Pallets' : 'Containers';

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFormError(null);

    if (!companyName.trim() || !contactName.trim()) {
      setFormError('Please enter both your company name and primary dispatch contact.');
      return;
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email.trim())) {
      setFormError('Please provide a valid business email address.');
      return;
    }
    if (phone.trim().length < 7) {
      setFormError('Please include a reachable operations phone number.');
      return;
    }

    const refSuffix = Math.floor(1000 + Math.random() * 9000);
    const record: SubmittedManifest = {
      reference: `MRD-2026-${refSuffix}`,
      submittedAt: new Date().toLocaleString('en-GB', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        hour12: false,
      }),
      companyName: companyName.trim(),
      contactName: contactName.trim(),
      email: email.trim(),
      phone: phone.trim(),
      corridorPair,
      mode,
      volumeLabel: `${volume} ${volume === 1 ? volumeUnit.slice(0, -1) : volumeUnit}`,
      targetTemp: targetTemp.trim() || 'Ambient Dry',
      cargoDescription: cargoDescription.trim() || 'General B2B commercial manifest',
      estimatedRateUsd:
        specBanner &&
        specBanner.corridorPair === corridorPair &&
        specBanner.mode === mode &&
        specBanner.volume === volume
          ? specBanner.estimatedRateUsd
          : null,
      incoterms,
    };

    setConfirmation(record);
    const updated = [record, ...recentManifests].slice(0, 5);
    setRecentManifests(updated);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    } catch {
      // Ignore storage write errors
    }
  };

  const resetForNewManifest = () => {
    setConfirmation(null);
    setCargoDescription('');
    setFormError(null);
  };

  return (
    <div>
      {/* Page Header */}
      <section className="border-b border-[#111315] bg-[#F7F6F2]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-12 lg:py-16">
          <p className="font-mono text-xs text-[#E5481A] font-medium mb-3">
            03 / Dispatch &amp; Quote Desk
          </p>
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
            <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-[-0.03em] text-[#111315] [text-wrap:balance] max-w-3xl">
              <MaskedLineReveal delay={0.04}>Manifest intake &amp;</MaskedLineReveal>
              <MaskedLineReveal delay={0.12}>vessel slot allocation.</MaskedLineReveal>
            </h1>
            <p className="text-sm text-[#57595E] max-w-md leading-relaxed">
              Submit your corridor specification below. Licensed Meridian dispatchers respond with confirmed vessel space, customs checklists, and binding tariff documentation within 2 business hours.
            </p>
          </div>
        </div>
      </section>

      <section className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-10 lg:py-14">
        {/* Animated Highlighted Pre-Loaded Corridor Spec Banner */}
        <AnimatePresence>
          {specBanner && (
            <motion.div
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, height: 0, marginBottom: 0 }}
              transition={{ duration: 0.35, ease: SWISS_EASE }}
              className="mb-8 border border-[#111315] bg-[#111315] text-[#F7F6F2] p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 overflow-hidden"
            >
              <div className="min-w-0">
                <div className="flex items-center gap-2.5 font-mono text-xs text-[#E5481A] font-semibold">
                  <motion.span
                    animate={{ opacity: [1, 0.35, 1] }}
                    transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
                    className="w-2 h-2 bg-[#E5481A] shrink-0"
                    aria-hidden="true"
                  />
                  <span>Pre-Loaded Corridor Spec</span>
                  <span className="text-[#7E8289]">·</span>
                  <span className="text-[#D8D6CE]">
                    {specBanner.source === 'estimator'
                      ? 'Transferred from Rate Estimator'
                      : 'Transferred from Trade Corridors'}
                  </span>
                </div>
                <div className="mt-2 font-mono text-xs sm:text-sm text-white flex flex-wrap items-center gap-x-3 gap-y-1 tabular-nums">
                  <span className="font-semibold">{specBanner.corridorPair}</span>
                  <span className="text-[#7E8289]">/</span>
                  <span>{specBanner.mode}</span>
                  <span className="text-[#7E8289]">/</span>
                  <span>
                    {specBanner.volume}{' '}
                    {specBanner.volume === 1
                      ? specBanner.volumeUnit.slice(0, -1)
                      : specBanner.volumeUnit}
                  </span>
                  <span className="text-[#7E8289]">/</span>
                  <span>{specBanner.transitDays}d transit</span>
                  <span className="text-[#7E8289]">/</span>
                  <span className="text-[#E5481A] font-semibold">
                    Est. {formatUsd(specBanner.estimatedRateUsd)}
                  </span>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setSpecBanner(null)}
                className="inline-flex items-center gap-1.5 font-mono text-xs text-[#D8D6CE] hover:text-white border border-[#3B3E44] px-3 py-1.5 rounded-[2px] shrink-0 self-start lg:self-center cursor-pointer transition-colors"
              >
                <X className="w-3.5 h-3.5" />
                <span>Dismiss</span>
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left 8 cols: Intake Form or Animated Instant Confirmation */}
          <div className="lg:col-span-8">
            <AnimatePresence mode="wait">
              {confirmation ? (
                <motion.div
                  key="dispatch-confirmation"
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.36, ease: SWISS_EASE }}
                  className="border border-[#111315] bg-white"
                >
                  <div className="px-6 sm:px-8 py-5 border-b border-[#111315] bg-[#111315] text-[#F7F6F2] flex items-center justify-between gap-4">
                    <div className="flex items-center gap-2.5">
                      <span className="w-5 h-5 bg-[#E5481A] text-white inline-flex items-center justify-center">
                        <svg viewBox="0 0 16 16" className="w-3.5 h-3.5" fill="none">
                          <motion.path
                            d="M3 8.5L6.5 12L13 4.5"
                            stroke="currentColor"
                            strokeWidth="2.2"
                            strokeLinecap="square"
                            initial={{ pathLength: 0 }}
                            animate={{ pathLength: 1 }}
                            transition={{ duration: 0.45, delay: 0.15, ease: SWISS_EASE }}
                          />
                        </svg>
                      </span>
                      <span className="font-mono text-xs font-semibold">
                        Manifest Logged &amp; Assigned to Dispatch Desk
                      </span>
                    </div>
                    <span className="font-mono text-xs font-semibold text-[#E5481A] tabular-nums">
                      {confirmation.reference}
                    </span>
                  </div>

                  <div className="p-6 sm:p-8 lg:p-10">
                    <h2 className="font-display text-3xl font-bold tracking-[-0.03em] text-[#111315]">
                      Dispatch request received.
                    </h2>
                    <p className="mt-2 text-sm text-[#57595E] leading-relaxed max-w-xl">
                      A regional operations lead has been assigned to <span className="text-[#111315] font-medium">{confirmation.corridorPair}</span>. Expect formal vessel space confirmation and customs filing instructions at <span className="font-mono text-[#111315]">{confirmation.email}</span> within 2 hours.
                    </p>

                    <dl className="mt-8 grid grid-cols-1 sm:grid-cols-2 border border-[#D8D6CE] divide-y sm:divide-y-0 divide-[#D8D6CE] bg-[#F7F6F2]">
                      {[
                        { label: 'Reference ID', value: confirmation.reference, mono: true, strong: true },
                        { label: 'Submitted', value: confirmation.submittedAt, mono: true },
                        { label: 'Corridor / Mode', value: `${confirmation.corridorPair} · ${confirmation.mode}` },
                        { label: 'Volume / Thermal', value: `${confirmation.volumeLabel} · ${confirmation.targetTemp}`, mono: true },
                        { label: 'Shipper Contact', value: `${confirmation.contactName} — ${confirmation.companyName}` },
                        {
                          label: 'Indicative Rate',
                          value: confirmation.estimatedRateUsd
                            ? formatUsd(confirmation.estimatedRateUsd)
                            : 'To be quoted by desk',
                          mono: true,
                          accent: true,
                        },
                      ].map((row, idx) => (
                        <motion.div
                          key={row.label}
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{
                            duration: 0.3,
                            delay: 0.14 + idx * 0.05,
                            ease: SWISS_EASE,
                          }}
                          className={`p-4 border-[#D8D6CE] ${
                            idx % 2 === 0 ? 'sm:border-r' : ''
                          } ${idx < 4 ? 'sm:border-b' : ''}`}
                        >
                          <dt className="font-mono text-[10px] text-[#57595E]">{row.label}</dt>
                          <dd
                            className={`mt-1 text-sm tabular-nums ${
                              row.mono ? 'font-mono' : ''
                            } ${
                              row.accent
                                ? 'text-[#E5481A] font-semibold'
                                : row.strong
                                  ? 'text-[#111315] font-semibold'
                                  : 'text-[#111315]'
                            }`}
                          >
                            {row.value}
                          </dd>
                        </motion.div>
                      ))}
                    </dl>

                    <div className="mt-8 flex flex-wrap items-center gap-4">
                      <motion.button
                        type="button"
                        whileHover={{ y: -2 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={resetForNewManifest}
                        className="inline-flex items-center gap-2 bg-[#E5481A] hover:bg-[#CC3D14] text-white text-sm font-semibold px-6 py-3 rounded-[2px] border border-[#111315] transition-colors cursor-pointer"
                      >
                        <span>Submit Another Manifest</span>
                      </motion.button>
                      <Link
                        to="/corridors"
                        className="inline-flex items-center gap-2 bg-white hover:bg-[#111315] text-[#111315] hover:text-white text-sm font-semibold px-6 py-3 rounded-[2px] border border-[#111315] transition-colors"
                      >
                        <span>Return to Trade Corridors</span>
                      </Link>
                    </div>
                  </div>
                </motion.div>
              ) : (
                <motion.form
                  key="dispatch-form"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.28, ease: SWISS_EASE }}
                  onSubmit={handleSubmit}
                  noValidate
                  className="border border-[#111315] bg-white"
                >
                  <div className="px-6 sm:px-8 py-4 border-b border-[#D8D6CE] bg-[#F7F6F2] flex items-center justify-between">
                    <span className="font-mono text-xs font-semibold text-[#111315]">
                      Shipment Manifest &amp; Booking Form
                    </span>
                    <span className="font-mono text-[11px] text-[#57595E]">
                      All fields required unless noted
                    </span>
                  </div>

                  <div className="p-6 sm:p-8 space-y-6">
                    <AnimatePresence>
                      {formError && (
                        <motion.div
                          initial={{ opacity: 0, y: -6 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -6 }}
                          role="alert"
                          className="border border-[#E5481A] bg-[#E5481A]/5 px-4 py-3 text-xs font-medium text-[#111315]"
                        >
                          <span className="font-mono font-semibold text-[#E5481A] mr-2">
                            Validation Error:
                          </span>
                          {formError}
                        </motion.div>
                      )}
                    </AnimatePresence>

                    {/* Corridor & Mode */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label
                          htmlFor="dispatch-corridor"
                          className="block font-mono text-xs font-medium text-[#111315] mb-2"
                        >
                          Trade Corridor
                        </label>
                        <select
                          id="dispatch-corridor"
                          value={corridorPair}
                          onChange={(e) => setCorridorPair(e.target.value)}
                          className="w-full px-3.5 py-2.5 text-sm bg-[#F7F6F2] border border-[#D8D6CE] focus:border-[#111315] focus:bg-white focus:outline-none rounded-[2px] text-[#111315] transition-colors"
                        >
                          {CORRIDORS.map((c) => (
                            <option key={c.id} value={c.pair}>
                              {c.pair} ({c.code})
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label
                          htmlFor="dispatch-mode"
                          className="block font-mono text-xs font-medium text-[#111315] mb-2"
                        >
                          Cargo Mode
                        </label>
                        <select
                          id="dispatch-mode"
                          value={mode}
                          onChange={(e) => setMode(e.target.value as CargoMode)}
                          className="w-full px-3.5 py-2.5 text-sm bg-[#F7F6F2] border border-[#D8D6CE] focus:border-[#111315] focus:bg-white focus:outline-none rounded-[2px] text-[#111315] transition-colors"
                        >
                          {CARGO_MODES.map((m) => (
                            <option key={m} value={m}>
                              {m}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    {/* Volume, Target Temp & Incoterms */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                      <div>
                        <label
                          htmlFor="dispatch-volume"
                          className="block font-mono text-xs font-medium text-[#111315] mb-2"
                        >
                          Volume ({volumeUnit})
                        </label>
                        <input
                          id="dispatch-volume"
                          type="number"
                          min={1}
                          max={200}
                          value={volume}
                          onChange={(e) => setVolume(Math.max(1, Number(e.target.value) || 1))}
                          className="w-full px-3.5 py-2.5 text-sm font-mono tabular-nums bg-[#F7F6F2] border border-[#D8D6CE] focus:border-[#111315] focus:bg-white focus:outline-none rounded-[2px] text-[#111315] transition-colors"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="dispatch-temp"
                          className="block font-mono text-xs font-medium text-[#111315] mb-2"
                        >
                          Thermal Band
                        </label>
                        <input
                          id="dispatch-temp"
                          type="text"
                          value={targetTemp}
                          onChange={(e) => setTargetTemp(e.target.value)}
                          placeholder="-18°C / +2°C to +8°C"
                          className="w-full px-3.5 py-2.5 text-sm font-mono bg-[#F7F6F2] border border-[#D8D6CE] focus:border-[#111315] focus:bg-white focus:outline-none rounded-[2px] text-[#111315] transition-colors"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="dispatch-incoterms"
                          className="block font-mono text-xs font-medium text-[#111315] mb-2"
                        >
                          Incoterms
                        </label>
                        <select
                          id="dispatch-incoterms"
                          value={incoterms}
                          onChange={(e) => setIncoterms(e.target.value)}
                          className="w-full px-3.5 py-2.5 text-sm bg-[#F7F6F2] border border-[#D8D6CE] focus:border-[#111315] focus:bg-white focus:outline-none rounded-[2px] text-[#111315] transition-colors"
                        >
                          {INCOTERMS.map((term) => (
                            <option key={term} value={term}>
                              {term}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    {/* Contact Details */}
                    <div className="pt-4 border-t border-[#D8D6CE] grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label
                          htmlFor="dispatch-company"
                          className="block font-mono text-xs font-medium text-[#111315] mb-2"
                        >
                          Company / Organization
                        </label>
                        <input
                          id="dispatch-company"
                          type="text"
                          required
                          value={companyName}
                          onChange={(e) => setCompanyName(e.target.value)}
                          placeholder="e.g. NordPharma Exports GmbH"
                          className="w-full px-3.5 py-2.5 text-sm bg-[#F7F6F2] border border-[#D8D6CE] focus:border-[#111315] focus:bg-white focus:outline-none rounded-[2px] text-[#111315] placeholder:text-[#7E8289] transition-colors"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="dispatch-contact"
                          className="block font-mono text-xs font-medium text-[#111315] mb-2"
                        >
                          Primary Contact Name
                        </label>
                        <input
                          id="dispatch-contact"
                          type="text"
                          required
                          value={contactName}
                          onChange={(e) => setContactName(e.target.value)}
                          placeholder="e.g. Adeola Okafor"
                          className="w-full px-3.5 py-2.5 text-sm bg-[#F7F6F2] border border-[#D8D6CE] focus:border-[#111315] focus:bg-white focus:outline-none rounded-[2px] text-[#111315] placeholder:text-[#7E8289] transition-colors"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="dispatch-email"
                          className="block font-mono text-xs font-medium text-[#111315] mb-2"
                        >
                          Business Email
                        </label>
                        <input
                          id="dispatch-email"
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="logistics@company.com"
                          className="w-full px-3.5 py-2.5 text-sm font-mono bg-[#F7F6F2] border border-[#D8D6CE] focus:border-[#111315] focus:bg-white focus:outline-none rounded-[2px] text-[#111315] placeholder:text-[#7E8289] transition-colors"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="dispatch-phone"
                          className="block font-mono text-xs font-medium text-[#111315] mb-2"
                        >
                          Operations Phone / WhatsApp
                        </label>
                        <input
                          id="dispatch-phone"
                          type="tel"
                          required
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="+234 800 000 0000"
                          className="w-full px-3.5 py-2.5 text-sm font-mono bg-[#F7F6F2] border border-[#D8D6CE] focus:border-[#111315] focus:bg-white focus:outline-none rounded-[2px] text-[#111315] placeholder:text-[#7E8289] transition-colors"
                        />
                      </div>
                    </div>

                    {/* Cargo Notes */}
                    <div>
                      <label
                        htmlFor="dispatch-notes"
                        className="block font-mono text-xs font-medium text-[#111315] mb-2"
                      >
                        Cargo Description &amp; Compliance Notes (Optional)
                      </label>
                      <textarea
                        id="dispatch-notes"
                        rows={3}
                        value={cargoDescription}
                        onChange={(e) => setCargoDescription(e.target.value)}
                        placeholder="HS code, packaging configuration, target loading window, or phytosanitary / GDP certificate notes..."
                        className="w-full px-3.5 py-2.5 text-sm bg-[#F7F6F2] border border-[#D8D6CE] focus:border-[#111315] focus:bg-white focus:outline-none rounded-[2px] text-[#111315] placeholder:text-[#7E8289] resize-y transition-colors"
                      />
                    </div>

                    <div className="pt-2 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                      <p className="text-xs text-[#57595E]">
                        Zero-obligation booking inquiry. Tariff locked only upon mutual signed dispatch confirmation.
                      </p>
                      <motion.button
                        type="submit"
                        whileHover={{ y: -2 }}
                        whileTap={{ scale: 0.98 }}
                        className="group inline-flex items-center justify-center gap-2 bg-[#E5481A] hover:bg-[#CC3D14] text-white text-sm font-semibold px-7 py-3.5 rounded-[2px] border border-[#111315] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                      >
                        <span>Submit Dispatch Manifest</span>
                        <ArrowRight className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-1" />
                      </motion.button>
                    </div>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </div>

          {/* Right 4 cols: Dispatch SLA Card + Animated Local Recent Manifests */}
          <ArchitecturalReveal delay={0.1} className="lg:col-span-4 space-y-6">
            <div className="border border-[#111315] bg-white">
              <div className="px-5 py-3.5 border-b border-[#D8D6CE] bg-[#F7F6F2] font-mono text-xs font-semibold text-[#111315]">
                Response SLA &amp; Desk Coverage
              </div>
              <dl className="divide-y divide-[#D8D6CE] text-xs">
                <div className="px-5 py-4 flex justify-between gap-4">
                  <dt className="text-[#57595E]">Quote &amp; Slot Turnaround</dt>
                  <dd className="font-mono font-semibold text-[#111315] tabular-nums">≤ 2 hrs</dd>
                </div>
                <div className="px-5 py-4 flex justify-between gap-4">
                  <dt className="text-[#57595E]">Pre-Arrival Customs Filing</dt>
                  <dd className="font-mono font-semibold text-[#111315] tabular-nums">48–72 hrs pre-berth</dd>
                </div>
                <div className="px-5 py-4 flex justify-between gap-4">
                  <dt className="text-[#57595E]">Emergency Cold-Chain Desk</dt>
                  <dd className="font-mono font-semibold text-[#E5481A] tabular-nums">24/7 Active</dd>
                </div>
                <div className="px-5 py-4">
                  <dt className="text-[#57595E] mb-1">Direct Line (Rotterdam Hub)</dt>
                  <dd className="font-mono font-semibold text-[#111315] tabular-nums">
                    +31 10 555 0194
                  </dd>
                </div>
              </dl>
            </div>

            {recentManifests.length > 0 && (
              <div className="border border-[#111315] bg-white">
                <div className="px-5 py-3.5 border-b border-[#D8D6CE] bg-[#F7F6F2] font-mono text-xs font-semibold text-[#111315]">
                  Recent Manifests (This Browser)
                </div>
                <ul className="divide-y divide-[#D8D6CE]">
                  <AnimatePresence initial={false}>
                    {recentManifests.map((m) => (
                      <motion.li
                        key={m.reference}
                        initial={{ opacity: 0, y: -8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.28, ease: SWISS_EASE }}
                        className="px-5 py-3.5 text-xs"
                      >
                        <div className="flex items-center justify-between gap-2 font-mono">
                          <span className="font-semibold text-[#111315] tabular-nums">
                            {m.reference}
                          </span>
                          <span className="text-[11px] text-[#E5481A]">Logged</span>
                        </div>
                        <div className="mt-1 text-[#111315] font-medium">
                          {m.corridorPair}
                        </div>
                        <div className="mt-0.5 font-mono text-[11px] text-[#57595E] tabular-nums">
                          {m.mode} · {m.volumeLabel}
                        </div>
                      </motion.li>
                    ))}
                  </AnimatePresence>
                </ul>
              </div>
            )}
          </ArchitecturalReveal>
        </div>
      </section>
    </div>
  );
}
