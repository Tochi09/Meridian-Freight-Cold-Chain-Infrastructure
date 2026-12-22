import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Plus } from 'lucide-react';
import {
  ArchitecturalReveal,
  HairlineRule,
  MaskedLineReveal,
  ParallaxFrame,
  SWISS_EASE,
  SWISS_SPRING,
} from '../components/MotionPrimitives';
import { CAPABILITY_SECTIONS } from '../data/freightData';

export function CapabilitiesPage() {
  const [activeSectionId, setActiveSectionId] = useState(CAPABILITY_SECTIONS[0].id);
  const [openAccordions, setOpenAccordions] = useState<Record<string, boolean>>({
    'reefer-fleet-0': true,
    'gdp-pharma-0': true,
    'bonded-customs-0': true,
  });
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveSectionId(visible[0].target.id);
        }
      },
      { rootMargin: '-20% 0px -55% 0px', threshold: [0.1, 0.4, 0.7] }
    );

    CAPABILITY_SECTIONS.forEach((sec) => {
      const el = document.getElementById(sec.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const toggleAccordion = (key: string) => {
    setOpenAccordions((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const scrollToSection = (id: string) => {
    setActiveSectionId(id);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div>
      {/* Page Header */}
      <section className="border-b border-[#111315] bg-[#F7F6F2]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-12 lg:py-16">
          <p className="font-mono text-xs text-[#E5481A] font-medium mb-3">
            02 / Infrastructure &amp; Compliance
          </p>
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
            <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-[-0.03em] text-[#111315] [text-wrap:balance] max-w-3xl">
              <MaskedLineReveal delay={0.04}>Engineered assets,</MaskedLineReveal>
              <MaskedLineReveal delay={0.12}>audited cold-chain governance.</MaskedLineReveal>
            </h1>
            <p className="text-sm text-[#57595E] max-w-md leading-relaxed">
              Every Meridian shipment is backed by documented hardware standards, NIST-traceable calibration protocols, and authorized economic operator clearance privileges.
            </p>
          </div>
        </div>
      </section>

      {/* Asymmetric Sticky Index Layout */}
      <section className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-12 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Sticky Left Column Index with Sliding layoutId Highlight */}
          <aside className="lg:col-span-4 lg:sticky lg:top-24">
            <div className="border border-[#111315] bg-white">
              <div className="px-5 py-3.5 border-b border-[#D8D6CE] bg-[#F7F6F2] font-mono text-xs font-semibold text-[#111315]">
                Technical Specification Index
              </div>
              <nav aria-label="Capabilities index" className="divide-y divide-[#D8D6CE]">
                {CAPABILITY_SECTIONS.map((sec) => {
                  const active = sec.id === activeSectionId;
                  return (
                    <button
                      key={sec.id}
                      type="button"
                      onClick={() => scrollToSection(sec.id)}
                      className={`relative w-full text-left px-5 py-4 flex items-start gap-4 transition-colors cursor-pointer ${
                        active
                          ? 'text-[#F7F6F2]'
                          : 'bg-white text-[#111315] hover:bg-[#F7F6F2]'
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="capabilities-active-index"
                          transition={SWISS_SPRING}
                          className="absolute inset-0 bg-[#111315] z-0"
                          aria-hidden="true"
                        />
                      )}
                      <span
                        className={`relative z-10 font-mono text-xs font-semibold shrink-0 tabular-nums pt-0.5 ${
                          active ? 'text-[#E5481A]' : 'text-[#57595E]'
                        }`}
                      >
                        {sec.number}
                      </span>
                      <span className="relative z-10 font-display text-sm font-semibold leading-snug">
                        {sec.title}
                      </span>
                    </button>
                  );
                })}
              </nav>
              <div className="p-5 bg-[#F7F6F2] border-t border-[#D8D6CE]">
                <p className="text-xs text-[#57595E] leading-relaxed">
                  Need full IQ/OQ/PQ lane validation dossiers or insurance certificates for procurement review?
                </p>
                <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.98 }}>
                  <Link
                    to="/dispatch"
                    className="group mt-4 w-full inline-flex items-center justify-center gap-2 bg-[#E5481A] hover:bg-[#CC3D14] text-white text-xs font-semibold px-4 py-3 rounded-[2px] border border-[#111315] transition-colors"
                  >
                    <span>Request Technical Dossier</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform duration-150 group-hover:translate-x-1" />
                  </Link>
                </motion.div>
              </div>
            </div>
          </aside>

          {/* Right Column: Parallax Photographic Plates, Spec Tables & Smooth Accordions */}
          <div className="lg:col-span-8 space-y-16 lg:space-y-24">
            {CAPABILITY_SECTIONS.map((sec) => (
              <article
                key={sec.id}
                id={sec.id}
                className="scroll-mt-24 pt-2"
              >
                <HairlineRule className="bg-[#111315]" />
                <ArchitecturalReveal className="pt-8">
                  <div className="flex items-baseline gap-3 mb-3">
                    <span className="font-mono text-sm font-semibold text-[#E5481A] tabular-nums">
                      {sec.number}
                    </span>
                    <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-[#111315]">
                      {sec.title}
                    </h2>
                  </div>
                  <p className="text-base text-[#57595E] leading-relaxed max-w-2xl">
                    {sec.subtitle}
                  </p>
                </ArchitecturalReveal>

                {/* Scroll-Linked Parallax Photographic Plate */}
                <ArchitecturalReveal delay={0.08}>
                  <figure className="mt-8 border border-[#111315] bg-white overflow-hidden">
                    <ParallaxFrame className="aspect-[16/9] bg-[#ECEAE2]" offsetPx={22}>
                      {!failedImages[sec.id] ? (
                        <img
                          src={sec.image}
                          alt={sec.imageAlt}
                          referrerPolicy="no-referrer"
                          onError={() =>
                            setFailedImages((prev) => ({ ...prev, [sec.id]: true }))
                          }
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center p-8 text-center font-mono text-xs text-[#57595E]">
                          {sec.imageCaption}
                        </div>
                      )}
                    </ParallaxFrame>
                    <figcaption className="px-5 py-3 border-t border-[#D8D6CE] bg-[#F7F6F2] font-mono text-[11px] text-[#57595E] flex items-center justify-between gap-4">
                      <span>{sec.imageCaption}</span>
                      <span className="text-[#111315] shrink-0">FIG. {sec.number}</span>
                    </figcaption>
                  </figure>
                </ArchitecturalReveal>

                {/* Architectural Specification Table */}
                <ArchitecturalReveal delay={0.12} className="mt-8 border border-[#111315] bg-white overflow-x-auto">
                  <table className="w-full border-collapse text-left min-w-[540px]">
                    <thead>
                      <tr className="bg-[#F7F6F2] border-b border-[#111315] font-mono text-[11px] font-semibold text-[#57595E]">
                        <th className="py-3 px-5">Parameter</th>
                        <th className="py-3 px-5">Operating Specification</th>
                        <th className="py-3 px-5 text-right">Audit Standard</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#D8D6CE] text-sm">
                      {sec.specs.map((spec) => (
                        <tr
                          key={spec.metric}
                          className="hover:bg-[#F7F6F2]/70 transition-colors"
                        >
                          <td className="py-4 px-5 font-medium text-[#111315]">
                            {spec.metric}
                          </td>
                          <td className="py-4 px-5 font-mono text-xs text-[#111315] tabular-nums">
                            {spec.value}
                          </td>
                          <td className="py-4 px-5 font-mono text-xs text-[#57595E] text-right whitespace-nowrap">
                            {spec.standard}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </ArchitecturalReveal>

                {/* Smooth Animated Technical Accordions */}
                <div className="mt-6 border border-[#D8D6CE] bg-white divide-y divide-[#D8D6CE]">
                  {sec.accordions.map((acc, idx) => {
                    const key = `${sec.id}-${idx}`;
                    const open = !!openAccordions[key];
                    return (
                      <div key={key}>
                        <button
                          type="button"
                          onClick={() => toggleAccordion(key)}
                          aria-expanded={open}
                          className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left hover:bg-[#F7F6F2] transition-colors cursor-pointer"
                        >
                          <span className="font-display text-sm font-semibold text-[#111315]">
                            {acc.title}
                          </span>
                          <motion.span
                            animate={{
                              rotate: open ? 45 : 0,
                              backgroundColor: open ? '#111315' : '#FFFFFF',
                              color: open ? '#F7F6F2' : '#111315',
                            }}
                            transition={{ duration: 0.22, ease: SWISS_EASE }}
                            className="w-6 h-6 inline-flex items-center justify-center border border-[#111315] shrink-0"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </motion.span>
                        </button>
                        <AnimatePresence initial={false}>
                          {open && (
                            <motion.div
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: 'auto' }}
                              exit={{ opacity: 0, height: 0 }}
                              transition={{ duration: 0.28, ease: SWISS_EASE }}
                              className="overflow-hidden"
                            >
                              <div className="px-5 pb-5 pt-3 text-sm text-[#57595E] leading-relaxed border-t border-[#E7E5DE] bg-[#F7F6F2]/60">
                                {acc.body}
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    );
                  })}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
