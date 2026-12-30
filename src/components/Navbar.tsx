import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, Settings, X } from 'lucide-react';
import { useProfile } from '../context/ProfileContext';
import { NAV_ITEMS } from '../data/portfolio';
import { getInitials } from '../types/profile';

interface NavbarProps {
  onOpenAdmin?: () => void;
}

export function Navbar({ onOpenAdmin }: NavbarProps) {
  const { profile } = useProfile();
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState<string>('home');
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const sectionIds = NAV_ITEMS.map((item) => item.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (!elements.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: '-28% 0px -55% 0px',
        threshold: [0.1, 0.25, 0.5, 0.75],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleNavClick = (id: string) => {
    setMobileOpen(false);
    setActiveId(id);
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const initials = profile.initials || getInitials(profile.fullName);
  const brandLabel = profile.brandLabel || profile.fullName.toUpperCase();

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'border-b border-[#E3E9F2]/90 bg-white/85 shadow-nav backdrop-blur-md'
          : 'bg-transparent'
      }`}
    >
      <nav
        aria-label="Primary Navigation"
        className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 sm:px-8 lg:px-12"
      >
        {/* Brand */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('home');
          }}
          className="group flex items-center gap-3 focus:outline-none"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#142B49] font-heading text-xs font-bold tracking-wider text-white transition-transform duration-300 group-hover:scale-105">
            {initials}
          </span>
          <span className="font-heading text-sm font-bold tracking-[0.16em] text-[#142B49] sm:text-[0.95rem]">
            {brandLabel}
          </span>
        </a>

        {/* Desktop Links */}
        <div className="hidden items-center gap-1 lg:flex">
          {NAV_ITEMS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.id);
                }}
                className={`relative px-3.5 py-2 text-[0.875rem] font-medium transition-colors duration-200 ${
                  isActive ? 'text-[#142B49]' : 'text-[#697586] hover:text-[#142B49]'
                }`}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId="activeNavIndicator"
                    transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                    className="absolute bottom-0.5 left-3.5 right-3.5 h-[2px] rounded-full bg-[#4779A8]"
                  />
                )}
              </a>
            );
          })}

          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('contact');
            }}
            className="ml-4 inline-flex items-center justify-center rounded-lg bg-[#142B49] px-5 py-2.5 text-[0.875rem] font-medium text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#203F63] hover:shadow-md hover:shadow-[#142B49]/20 focus:outline-none focus:ring-2 focus:ring-[#4779A8] focus:ring-offset-2"
          >
            Let&apos;s Connect
          </a>

          {onOpenAdmin && (
            <button
              type="button"
              onClick={onOpenAdmin}
              aria-label="Open Admin Panel"
              title="Open Profile Admin Panel"
              className="ml-2 inline-flex h-10 items-center gap-1.5 rounded-lg border border-[#D8E5F2] bg-white/90 px-3 text-xs font-semibold text-[#142B49] transition-colors hover:border-[#4779A8] hover:bg-[#EEF3F9]"
            >
              <Settings className="h-3.5 w-3.5 text-[#4779A8]" />
              <span>Admin</span>
            </button>
          )}
        </div>

        {/* Mobile Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#E3E9F2] bg-white/90 text-[#142B49] transition-colors hover:bg-[#EEF3F9] lg:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-b border-[#E3E9F2] bg-white/98 backdrop-blur-md lg:hidden"
          >
            <div className="mx-auto flex max-w-7xl flex-col gap-1 px-6 py-5 sm:px-8">
              {NAV_ITEMS.map((item) => {
                const isActive = activeId === item.id;
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(item.id);
                    }}
                    className={`rounded-lg px-4 py-3 text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-[#EEF3F9] text-[#142B49]'
                        : 'text-[#697586] hover:bg-[#F7F9FC] hover:text-[#142B49]'
                    }`}
                  >
                    {item.label}
                  </a>
                );
              })}
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick('contact');
                }}
                className="mt-3 inline-flex items-center justify-center rounded-lg bg-[#142B49] px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-[#203F63]"
              >
                Let&apos;s Connect
              </a>
              {onOpenAdmin && (
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenAdmin();
                  }}
                  className="mt-2 inline-flex items-center justify-center gap-2 rounded-lg border border-[#D8E5F2] bg-[#F7F9FC] px-5 py-3 text-sm font-medium text-[#142B49] transition-colors hover:bg-[#EEF3F9]"
                >
                  <Settings className="h-4 w-4 text-[#4779A8]" />
                  <span>Admin Panel</span>
                </button>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
