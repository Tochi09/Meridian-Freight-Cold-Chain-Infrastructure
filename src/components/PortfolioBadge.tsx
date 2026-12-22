import { motion } from 'framer-motion';
import { WHATSAPP_URL } from '../data/freightData';
import { SWISS_EASE } from './MotionPrimitives';

export function PortfolioBadge() {
  return (
    <motion.a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, delay: 0.45, ease: SWISS_EASE }}
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.98 }}
      aria-label="Built by Igwebuike Tochukwu Benjamin. Contact on WhatsApp to get a site like this."
      className="group fixed bottom-4 right-4 z-50 inline-flex items-center gap-2.5 bg-[#111315] text-[#F7F6F2] border border-[#2C2F33] px-3.5 py-2 rounded-[2px] text-[11px] sm:text-xs font-medium tracking-tight hover:border-[#E5481A] transition-colors duration-150 max-w-[calc(100vw-2rem)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E5481A]"
    >
      <span
        className="relative flex h-2 w-2 shrink-0"
        aria-hidden="true"
      >
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-60" />
        <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
      </span>
      <span className="truncate whitespace-nowrap inline-flex items-center">
        <span>Built by Igwebuike Tochukwu Benjamin</span>
        <span className="mx-1.5 text-[#7E8289]" aria-hidden="true">|</span>
        <span className="text-[#E5481A] font-semibold inline-flex items-center gap-1">
          Get a site like this
          <span className="inline-block transition-transform duration-150 group-hover:translate-x-0.5">
            →
          </span>
        </span>
      </span>
    </motion.a>
  );
}
