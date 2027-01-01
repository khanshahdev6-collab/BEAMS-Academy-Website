import { useEffect, useState, type ReactNode } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { GraduationCap, Menu, MessageCircle, Phone, X } from 'lucide-react';
import {
  ACADEMY_CONFIG,
  buildWhatsAppUrl,
  DEFAULT_WHATSAPP_MESSAGE,
  type PageRoute,
} from '../config/academy';
import { LUXURY_EASE } from './MotionPrimitives';

const NAV_ITEMS: { route: PageRoute; label: string }[] = [
  { route: 'home', label: 'Home' },
  { route: 'classes', label: 'Classes' },
  { route: 'teachers', label: 'Teachers' },
  { route: 'admissions', label: 'Admissions' },
  { route: 'contact', label: 'Contact' },
];

interface LayoutProps {
  currentRoute: PageRoute;
  onNavigate: (route: PageRoute) => void;
  children: ReactNode;
}

export function Layout({ currentRoute, onNavigate, children }: LayoutProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (route: PageRoute) => {
    setMobileMenuOpen(false);
    onNavigate(route);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#040A18] text-[#F5F3EE] relative">
      {/* Subtle architectural ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
      >
        <div className="absolute -top-48 left-1/2 h-[540px] w-[900px] -translate-x-1/2 rounded-full bg-[#10295B]/35 blur-[130px]" />
        <div className="absolute top-[42%] -right-44 h-[420px] w-[420px] rounded-full bg-[#D4AF37]/8 blur-[120px]" />
        <div className="absolute bottom-0 -left-36 h-[420px] w-[420px] rounded-full bg-[#0E224B]/40 blur-[120px]" />
      </div>

      {/* Top Bar Contract: Zone 1 Brand | Zone 2 Nav Links | Zone 3 1 Primary CTA */}
      <header
        className={`fixed top-0 inset-x-0 z-50 h-14 md:h-[72px] transition-all duration-300 ${
          scrolled
            ? 'bg-[#040A18]/88 backdrop-blur-xl border-b border-[#D4AF37]/20 shadow-[0_8px_32px_-12px_rgba(0,0,0,0.8)]'
            : 'bg-[#040A18]/50 backdrop-blur-md border-b border-white/[0.06]'
        }`}
      >
        <div className="mx-auto flex h-full max-w-[1200px] items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
          {/* Zone 1: Single-line Brand wordmark */}
          <button
            type="button"
            onClick={() => handleNavClick('home')}
            className="font-display text-lg sm:text-xl font-semibold tracking-tight text-[#F5F3EE] hover:text-[#F5E199] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E8C96A] rounded"
          >
            {ACADEMY_CONFIG.shortName}
          </button>

          {/* Zone 2: 5 concise single-line text links */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-7 text-sm font-medium"
          >
            {NAV_ITEMS.map((item) => {
              const active = currentRoute === item.route;
              return (
                <button
                  key={item.route}
                  type="button"
                  onClick={() => handleNavClick(item.route)}
                  className={`relative py-1 whitespace-nowrap shrink-0 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E8C96A] rounded ${
                    active ? 'text-[#F5E199]' : 'text-[#A9B6CA] hover:text-[#F5F3EE]'
                  }`}
                >
                  {item.label}
                  {active && (
                    <motion.span
                      layoutId="nav-underline"
                      transition={{ duration: 0.3, ease: LUXURY_EASE }}
                      className="absolute inset-x-0 -bottom-0.5 h-px bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent"
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: 1 primary action (desktop) + mobile menu toggle */}
          <div className="flex items-center gap-3 shrink-0">
            <a
              href={buildWhatsAppUrl(DEFAULT_WHATSAPP_MESSAGE)}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden md:inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-[#E8C96A] to-[#D4AF37] px-4 py-2 text-xs font-semibold text-[#040A18] hover:brightness-110 transition-all whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5E199]"
            >
              <MessageCircle className="h-3.5 w-3.5" strokeWidth={2.2} />
              <span>WhatsApp</span>
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
              className="md:hidden inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#D4AF37]/25 bg-[#0A1733]/80 text-[#F5E199] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E8C96A]"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile slide-down drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.22, ease: LUXURY_EASE }}
            className="fixed top-14 inset-x-0 z-40 border-b border-[#D4AF37]/25 bg-[#061024]/98 backdrop-blur-xl px-4 py-5 md:hidden shadow-2xl"
          >
            <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
              {NAV_ITEMS.map((item) => {
                const active = currentRoute === item.route;
                return (
                  <button
                    key={item.route}
                    type="button"
                    onClick={() => handleNavClick(item.route)}
                    className={`flex items-center justify-between rounded-lg px-4 py-3 text-left text-base font-medium transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#D4AF37]/12 text-[#F5E199]'
                        : 'text-[#CBD5E1] hover:bg-white/[0.04] hover:text-white'
                    }`}
                  >
                    <span>{item.label}</span>
                    {active && <span className="h-1.5 w-1.5 rounded-full bg-[#D4AF37]" aria-hidden="true" />}
                  </button>
                );
              })}
            </nav>
            <div className="mt-4 pt-4 border-t border-white/[0.08] flex items-center justify-between gap-3 text-xs text-[#A9B6CA]">
              <span className="tabular-nums">{ACADEMY_CONFIG.timing}</span>
              <span>{ACADEMY_CONFIG.girlsNote}</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <main className="flex-1 pt-14 md:pt-[72px] pb-16 md:pb-0">{children}</main>

      {/* Quiet Luxury Footer */}
      <footer className="border-t border-[#D4AF37]/15 bg-[#030712] pb-20 md:pb-0">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
            <div className="md:col-span-5 space-y-4">
              <div className="font-display text-2xl font-semibold text-[#F5F3EE]">
                {ACADEMY_CONFIG.name}
              </div>
              <p className="text-sm text-[#A9B6CA] leading-relaxed max-w-sm">
                {ACADEMY_CONFIG.subtitle}. {ACADEMY_CONFIG.tagline}.
              </p>
              <div className="pt-2 space-y-1.5 text-sm text-[#CBD5E1]">
                <p>{ACADEMY_CONFIG.location}</p>
                <p className="tabular-nums">
                  {ACADEMY_CONFIG.timing} · {ACADEMY_CONFIG.girlsNote}
                </p>
              </div>
            </div>

            <div className="md:col-span-3 space-y-4">
              <h3 className="font-sans text-sm font-semibold text-[#F5E199]">Explore</h3>
              <ul className="space-y-2.5 text-sm text-[#A9B6CA]">
                {NAV_ITEMS.map((item) => (
                  <li key={item.route}>
                    <button
                      type="button"
                      onClick={() => handleNavClick(item.route)}
                      className="hover:text-[#F5E199] transition-colors cursor-pointer"
                    >
                      {item.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div className="md:col-span-4 space-y-4">
              <h3 className="font-sans text-sm font-semibold text-[#F5E199]">Direct Contact</h3>
              <p className="text-sm text-[#A9B6CA]">
                Reach our admission desk for class schedules, crash courses, and campus visits.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 pt-1">
                <a
                  href={buildWhatsAppUrl(DEFAULT_WHATSAPP_MESSAGE)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-[#E8C96A] to-[#D4AF37] px-4 py-2.5 text-sm font-semibold text-[#040A18] hover:brightness-110 transition-all whitespace-nowrap shrink-0"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>WhatsApp</span>
                </a>
                <a
                  href={ACADEMY_CONFIG.telHref}
                  className="inline-flex items-center justify-center gap-2 rounded-lg border border-[#D4AF37]/35 bg-[#081329] px-4 py-2.5 text-sm font-medium text-[#F5F3EE] hover:border-[#E8C96A] transition-colors whitespace-nowrap shrink-0 tabular-nums"
                >
                  <Phone className="h-4 w-4 text-[#E8C96A]" />
                  <span>{ACADEMY_CONFIG.whatsappDisplay}</span>
                </a>
              </div>
            </div>
          </div>

          <div className="mt-12 h-px gold-hairline" />
          <div className="mt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#8D9DB5]">
            <p>
              © {new Date().getFullYear()} {ACADEMY_CONFIG.name}. All rights reserved.
            </p>
            <p>{ACADEMY_CONFIG.location}</p>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Pulse Button (desktop & tablet; mobile uses sticky bottom bar) */}
      <a
        href={buildWhatsAppUrl(DEFAULT_WHATSAPP_MESSAGE)}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Chat on WhatsApp ${ACADEMY_CONFIG.whatsappDisplay}`}
        className="hidden md:flex fixed bottom-6 right-6 z-40 h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-[#25D366] to-[#128C7E] text-white shadow-[0_14px_30px_-8px_rgba(37,211,102,0.55)] hover:scale-105 transition-transform focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5E199]"
      >
        <span
          aria-hidden="true"
          className="animate-wa-ring absolute inset-0 rounded-full border-2 border-[#25D366]/70"
        />
        <MessageCircle className="h-6 w-6 relative z-10" strokeWidth={2.1} />
      </a>

      {/* Sticky Mobile Bottom Bar: Call / WhatsApp / Admissions (56px height keeps total sticky < 15% of viewport) */}
      <nav
        aria-label="Quick actions"
        className="md:hidden fixed bottom-0 inset-x-0 z-40 h-14 bg-[#040A18]/94 backdrop-blur-xl border-t border-[#D4AF37]/25 grid grid-cols-3 divide-x divide-white/[0.08]"
      >
        <a
          href={ACADEMY_CONFIG.telHref}
          className="flex items-center justify-center gap-1.5 text-xs font-medium text-[#F5F3EE] active:bg-white/[0.06] transition-colors"
        >
          <Phone className="h-4 w-4 text-[#E8C96A]" />
          <span>Call</span>
        </a>
        <a
          href={buildWhatsAppUrl(DEFAULT_WHATSAPP_MESSAGE)}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-1.5 text-xs font-semibold text-[#040A18] bg-gradient-to-r from-[#E8C96A] to-[#D4AF37] active:brightness-95 transition-all"
        >
          <MessageCircle className="h-4 w-4" strokeWidth={2.2} />
          <span>WhatsApp</span>
        </a>
        <button
          type="button"
          onClick={() => handleNavClick('admissions')}
          className="flex items-center justify-center gap-1.5 text-xs font-medium text-[#F5F3EE] active:bg-white/[0.06] transition-colors cursor-pointer"
        >
          <GraduationCap className="h-4 w-4 text-[#E8C96A]" />
          <span>Admissions</span>
        </button>
      </nav>
    </div>
  );
}
