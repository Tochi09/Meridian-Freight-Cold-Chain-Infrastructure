import { useLayoutEffect, useState } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { PortfolioBadge } from './PortfolioBadge';
import { ScrollProgressRule, SWISS_EASE, SWISS_SPRING } from './MotionPrimitives';
import { WHATSAPP_URL } from '../data/freightData';

const NAV_LINKS = [
  { to: '/', label: 'Overview', end: true },
  { to: '/corridors', label: 'Corridors', end: false },
  { to: '/capabilities', label: 'Capabilities', end: false },
  { to: '/dispatch', label: 'Dispatch', end: false },
];

export function Layout() {
  const { pathname } = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Instant scroll-to-top before paint on route change
  useLayoutEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
    setMobileMenuOpen(false);
  }, [pathname]);

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F6F2] text-[#111315]">
      {/* Persistent 3-Zone Swiss Architectural Top Navigation */}
      <header className="sticky top-0 z-40 bg-[#F7F6F2]/95 backdrop-blur-sm border-b border-[#D8D6CE]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Clean single-line brand wordmark */}
          <Link
            to="/"
            className="group font-display text-lg font-bold tracking-[-0.03em] text-[#111315] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E5481A] inline-flex items-center gap-2"
          >
            <span className="transition-colors duration-150 group-hover:text-[#E5481A]">
              Meridian Freight
            </span>
          </Link>

          {/* Zone 2: 4 concise single-line text links with shared layoutId sliding underline */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-8 text-sm font-medium h-full"
          >
            {NAV_LINKS.map((item) => {
              const isActive = item.end
                ? pathname === item.to
                : pathname.startsWith(item.to);
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.end}
                  className={`relative h-full inline-flex items-center whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E5481A] ${
                    isActive
                      ? 'text-[#111315] font-semibold'
                      : 'text-[#57595E] hover:text-[#111315]'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-rule"
                      transition={SWISS_SPRING}
                      className="absolute left-0 right-0 bottom-0 h-[2px] bg-[#E5481A]"
                    />
                  )}
                </NavLink>
              );
            })}
          </nav>

          {/* Zone 3: 1 primary action CTA (+ mobile menu trigger) */}
          <div className="flex items-center gap-3 shrink-0">
            <motion.div whileHover={{ y: -1 }} whileTap={{ scale: 0.97 }}>
              <Link
                to="/dispatch"
                className="hidden sm:inline-flex items-center justify-center bg-[#E5481A] hover:bg-[#CC3D14] text-white text-xs font-semibold tracking-wide px-5 py-2.5 rounded-[2px] border border-[#111315] whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111315]"
              >
                Request Dispatch
              </Link>
            </motion.div>
            <button
              type="button"
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="md:hidden inline-flex items-center justify-center w-10 h-10 border border-[#111315] bg-white text-[#111315] rounded-[2px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E5481A]"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Hairline Scroll Progress Bar */}
        <ScrollProgressRule />

        {/* Animated Mobile dropdown navigation */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.24, ease: SWISS_EASE }}
              className="md:hidden overflow-hidden border-t border-[#D8D6CE] bg-white"
            >
              <nav aria-label="Mobile navigation" className="flex flex-col divide-y divide-[#D8D6CE]">
                {NAV_LINKS.map((item) => (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    end={item.end}
                    className={({ isActive }) =>
                      `px-5 py-3.5 text-sm font-medium flex items-center justify-between ${
                        isActive ? 'bg-[#F7F6F2] text-[#E5481A] font-semibold' : 'text-[#111315]'
                      }`
                    }
                  >
                    <span>{item.label}</span>
                    <span className="font-mono text-xs text-[#57595E]">→</span>
                  </NavLink>
                ))}
                <div className="p-4 bg-[#F7F6F2]">
                  <Link
                    to="/dispatch"
                    className="w-full inline-flex items-center justify-center bg-[#E5481A] text-white text-sm font-semibold py-3 rounded-[2px] border border-[#111315]"
                  >
                    Request Dispatch
                  </Link>
                </div>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Main Route Outlet with Instant Non-Blocking Glide Entrance */}
      <main className="flex-1">
        <motion.div
          key={pathname}
          initial={{ opacity: 0.96, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, ease: SWISS_EASE }}
        >
          <Outlet />
        </motion.div>
      </main>

      {/* Persistent Architectural Footer */}
      <footer className="border-t border-[#111315] bg-[#FFFFFF] pb-20 sm:pb-12">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 pt-14 pb-10">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-[#D8D6CE]">
            <div className="md:col-span-5">
              <Link
                to="/"
                className="font-display text-2xl font-bold tracking-[-0.03em] text-[#111315]"
              >
                Meridian Freight
              </Link>
              <p className="mt-3 text-sm text-[#57595E] max-w-sm leading-relaxed">
                Enterprise temperature-controlled freight forwarding, weekly deep-sea reefer corridors, and bonded pre-arrival customs clearance across 42 global gateways.
              </p>
              <p className="mt-4 font-mono text-xs text-[#57595E] tabular-nums">
                ISO 9001 · EU GDP 2013/C 343/01 · AEO-F · C-TPAT Certified
              </p>
            </div>

            <div className="md:col-span-2">
              <h3 className="font-mono text-xs font-medium text-[#57595E] tracking-wide mb-4">
                Navigation
              </h3>
              <ul className="space-y-2.5 text-sm">
                {NAV_LINKS.map((item) => (
                  <li key={item.to}>
                    <Link
                      to={item.to}
                      className="text-[#111315] hover:text-[#E5481A] transition-colors"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="md:col-span-3">
              <h3 className="font-mono text-xs font-medium text-[#57595E] tracking-wide mb-4">
                Regional Dispatch Desks
              </h3>
              <ul className="space-y-2.5 text-sm text-[#111315]">
                <li>Rotterdam · Maasvlakte II, Berth 4B</li>
                <li>Lagos · Lekki Deep Sea Reefer Zone</li>
                <li>Los Angeles · San Pedro Pier 400</li>
                <li>Jebel Ali · DP World Terminal 3</li>
              </ul>
            </div>

            <div className="md:col-span-2">
              <h3 className="font-mono text-xs font-medium text-[#57595E] tracking-wide mb-4">
                Direct Operations
              </h3>
              <p className="font-mono text-xs text-[#111315] tabular-nums leading-relaxed">
                dispatch@meridian-logistics.example
                <br />
                +31 10 555 0194
                <br />
                24/7 Thermal Watch Desk
              </p>
            </div>
          </div>

          {/* Bottom Legal & Required Developer Attribution */}
          <div className="pt-8 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 text-xs text-[#57595E]">
            <p className="font-mono tabular-nums">
              © {new Date().getFullYear()} Meridian Freight &amp; Cold-Chain Infrastructure. All rights reserved.
            </p>
            <p className="leading-relaxed">
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-1 text-[#111315] hover:text-[#E5481A] underline underline-offset-4 decoration-[#D8D6CE] hover:decoration-[#E5481A] transition-colors font-medium"
              >
                <span>
                  Designed &amp; built by Igwebuike Tochukwu Benjamin — Want a high-converting site like this? Let&apos;s chat.
                </span>
                <ArrowUpRight className="w-3.5 h-3.5 shrink-0 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </p>
          </div>
        </div>
      </footer>

      {/* Permanent Floating Bottom-Right Attribution Badge */}
      <PortfolioBadge />
    </div>
  );
}
