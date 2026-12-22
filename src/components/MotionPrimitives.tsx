import { useEffect, useRef, useState, type ReactNode } from 'react';
import {
  animate,
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';

export const SWISS_EASE = [0.16, 1, 0.3, 1] as const;

export const SWISS_SPRING = {
  type: 'spring' as const,
  stiffness: 420,
  damping: 36,
  mass: 0.9,
};

/**
 * Reliable viewport visibility hook that checks bounds synchronously on mount,
 * scroll, and resize—preventing elements from ever getting stuck invisible after
 * React Router page switches or on tall containers.
 */
function useReliableReveal<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (visible) return;
    const node = ref.current;
    if (!node) return;

    const checkBounds = () => {
      const rect = node.getBoundingClientRect();
      const viewH = window.innerHeight || document.documentElement.clientHeight;
      if (rect.top <= viewH + 80 && rect.bottom >= -80) {
        setVisible(true);
        return true;
      }
      return false;
    };

    if (checkBounds()) return;

    // Fallback safety timer in case an observer misses a fast route swap
    const rafId = window.requestAnimationFrame(checkBounds);

    let observer: IntersectionObserver | null = null;
    if (typeof IntersectionObserver !== 'undefined') {
      observer = new IntersectionObserver(
        (entries) => {
          if (entries.some((e) => e.isIntersecting)) {
            setVisible(true);
            observer?.disconnect();
          }
        },
        { threshold: 0, rootMargin: '80px 0px 80px 0px' }
      );
      observer.observe(node);
    }

    const onScroll = () => {
      if (checkBounds()) {
        observer?.disconnect();
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      window.cancelAnimationFrame(rafId);
      observer?.disconnect();
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [visible]);

  return { ref, visible };
}

/**
 * Razor-thin 2px scroll progress rule anchored to the bottom of the sticky header.
 */
export function ScrollProgressRule() {
  const { scrollYProgress } = useScroll();
  const smoothScale = useSpring(scrollYProgress, {
    stiffness: 280,
    damping: 34,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX: smoothScale, transformOrigin: '0% 50%' }}
      className="h-[2px] w-full bg-[#E5481A] pointer-events-none"
    />
  );
}

/**
 * Crisp horizontal architectural hairline that draws left-to-right when revealed.
 */
export function HairlineRule({
  className = 'bg-[#D8D6CE]',
  delay = 0,
}: {
  className?: string;
  delay?: number;
}) {
  const { ref, visible } = useReliableReveal<HTMLDivElement>();

  return (
    <motion.div
      ref={ref}
      aria-hidden="true"
      initial={{ scaleX: 0 }}
      animate={{ scaleX: visible ? 1 : 0 }}
      transition={{ duration: 0.65, delay, ease: SWISS_EASE }}
      style={{ transformOrigin: '0% 50%' }}
      className={`h-px w-full ${className}`}
    />
  );
}

/**
 * Masked line reveal for crisp editorial headlines.
 */
export function MaskedLineReveal({
  children,
  delay = 0,
  className = '',
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <span className={`block overflow-hidden pb-[0.06em] -mb-[0.06em] ${className}`}>
      <motion.span
        className="block will-change-transform"
        initial={{ y: '100%', opacity: 0.25 }}
        animate={{ y: '0%', opacity: 1 }}
        transition={{ duration: 0.62, delay, ease: SWISS_EASE }}
      >
        {children}
      </motion.span>
    </span>
  );
}

/**
 * Precision vertical glide reveal triggered reliably on mount or scroll.
 */
export function ArchitecturalReveal({
  children,
  delay = 0,
  y = 16,
  className = '',
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}) {
  const { ref, visible } = useReliableReveal<HTMLDivElement>();

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y }}
      animate={{ opacity: visible ? 1 : 0, y: visible ? 0 : y }}
      transition={{ duration: 0.52, delay, ease: SWISS_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * Tabular counter rollup for formatted KPI strings (e.g. "99.4%", "< 14 hrs", "42", "$2.4B").
 */
export function CountUpMetric({ value, className = '' }: { value: string; className?: string }) {
  const { ref, visible } = useReliableReveal<HTMLSpanElement>();
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    if (!visible) return;

    const match = value.match(/^([^0-9]*)([0-9]+(?:\.[0-9]+)?)(.*)$/);
    if (!match) {
      setDisplay(value);
      return;
    }

    const [, prefix, numStr, suffix] = match;
    const target = parseFloat(numStr);
    const decimals = numStr.includes('.') ? numStr.split('.')[1].length : 0;

    const controls = animate(0, target, {
      duration: 0.95,
      ease: SWISS_EASE,
      onUpdate: (latest) => {
        setDisplay(`${prefix}${latest.toFixed(decimals)}${suffix}`);
      },
      onComplete: () => {
        setDisplay(value);
      },
    });

    return () => controls.stop();
  }, [visible, value]);

  return (
    <span ref={ref} className={`tabular-nums ${className}`}>
      {display}
    </span>
  );
}

/**
 * Smoothly animated USD figure for live freight estimator changes.
 */
export function AnimatedCurrency({
  amount,
  className = '',
}: {
  amount: number;
  className?: string;
}) {
  const motionVal = useMotionValue(amount);
  const [formatted, setFormatted] = useState(() =>
    new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 0,
    }).format(amount)
  );

  useEffect(() => {
    const controls = animate(motionVal, amount, {
      duration: 0.42,
      ease: SWISS_EASE,
      onUpdate: (latest) => {
        setFormatted(
          new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: 'USD',
            maximumFractionDigits: 0,
          }).format(Math.round(latest))
        );
      },
    });
    return () => controls.stop();
  }, [amount, motionVal]);

  return <span className={`tabular-nums ${className}`}>{formatted}</span>;
}

/**
 * Smoothly animated integer readout (e.g. transit days).
 */
export function AnimatedNumber({
  value,
  suffix = '',
  className = '',
}: {
  value: number;
  suffix?: string;
  className?: string;
}) {
  const motionVal = useMotionValue(value);
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    const controls = animate(motionVal, value, {
      duration: 0.36,
      ease: SWISS_EASE,
      onUpdate: (latest) => setDisplay(Math.round(latest)),
    });
    return () => controls.stop();
  }, [value, motionVal]);

  return (
    <span className={`tabular-nums ${className}`}>
      {display}
      {suffix}
    </span>
  );
}

/**
 * Subtle scroll-linked parallax image frame for architectural documentary plates.
 */
export function ParallaxFrame({
  children,
  className = '',
  offsetPx = 22,
}: {
  children: ReactNode;
  className?: string;
  offsetPx?: number;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], [-offsetPx, offsetPx]);

  return (
    <div ref={containerRef} className={`relative overflow-hidden ${className}`}>
      <motion.div
        style={{ y, scale: 1.09 }}
        className="w-full h-full will-change-transform"
      >
        {children}
      </motion.div>
    </div>
  );
}
