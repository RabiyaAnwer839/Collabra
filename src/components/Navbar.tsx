import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { SITE_CONFIG } from '../config/site';
import { PixelSpark } from './PixelAccents';

export const Navbar: React.FC = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('#home');

  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 32,
    restDelta: 0.001,
  });

  useEffect(() => {
    const sectionIds = SITE_CONFIG.navLinks.map((l) => l.href.slice(1));
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveSection(`#${visible[0].target.id}`);
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0.1, 0.25, 0.5, 0.75],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 bg-[#111514]/92 backdrop-blur-md border-b border-[#F6F5F0]/12">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-14 h-[74px] md:h-[82px] flex items-center justify-between gap-8">
          {/* Zone 1: Single clean wordmark */}
          <a
            href="#home"
            className="font-editorial text-[24px] md:text-[28px] font-bold tracking-[0.04em] text-[#F6F5F0] whitespace-nowrap shrink-0 leading-none"
          >
            {SITE_CONFIG.brandName}
          </a>

          {/* Zone 2: 5 concise single-line navigation links */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-7 lg:gap-9 text-[14px] font-medium tracking-[0.01em] px-6 py-2.5 rounded-full bg-[#191F1E] border border-[#F6F5F0]/18"
          >
            {SITE_CONFIG.navLinks.map((link) => {
              const isActive = activeSection === link.href;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  className={`relative py-1 whitespace-nowrap shrink-0 transition-colors duration-200 group ${
                    isActive
                      ? 'text-[#00C2CB]'
                      : 'text-[#F6F5F0]/85 hover:text-[#F6F5F0]'
                  }`}
                >
                  {link.label}
                  <span
                    className={`absolute left-0 bottom-0 h-[1.5px] bg-[#01949A] transition-transform duration-300 origin-left ${
                      isActive ? 'w-full scale-x-100' : 'w-full scale-x-0 group-hover:scale-x-100'
                    }`}
                  />
                </a>
              );
            })}
          </nav>

          {/* Zone 3: Primary action + mobile toggle */}
          <div className="flex items-center gap-4 shrink-0">
            <a
              href="#contact"
              className="hidden md:inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-[13px] font-semibold tracking-[0.02em] bg-[#01949A] text-[#F6F5F0] hover:bg-[#DBE8D8] hover:text-[#111514] transition-colors duration-200 whitespace-nowrap shrink-0 group"
            >
              <span>Let&apos;s Collaborate</span>
              <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="md:hidden w-11 h-11 flex items-center justify-center border border-[#F6F5F0]/25 text-[#F6F5F0] hover:border-[#01949A] hover:text-[#00C2CB] transition-colors"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Minimal teal reading-progress hairline */}
        <motion.div
          style={{ scaleX: smoothProgress }}
          className="h-[2px] bg-[#01949A] origin-left w-full"
          aria-hidden="true"
        />
      </header>

      {/* Editorial Mobile Navigation Overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -18 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-40 bg-[#DBE8D8] pt-[96px] pb-10 px-6 flex flex-col justify-between md:hidden overflow-y-auto"
          >
            <nav aria-label="Mobile navigation" className="flex flex-col border-t border-[#161B1A]/15">
              {SITE_CONFIG.navLinks.map((link, idx) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  onClick={handleLinkClick}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 * idx, duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                  className="flex items-baseline justify-between py-5 border-b border-[#161B1A]/15 group"
                >
                  <span className="font-editorial text-[42px] leading-none text-[#161B1A] group-hover:italic group-hover:text-[#01949A] transition-colors">
                    {link.label}
                  </span>
                  <span className="font-condensed text-[18px] text-[#01949A] tabular-nums">
                    0{idx + 1}
                  </span>
                </motion.a>
              ))}
            </nav>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3, duration: 0.4 }}
              className="mt-10 flex flex-col gap-5"
            >
              <a
                href="#contact"
                onClick={handleLinkClick}
                className="w-full inline-flex items-center justify-center gap-2 bg-[#161B1A] text-[#F6F5F0] py-4 px-6 text-[15px] font-semibold hover:bg-[#01949A] transition-colors"
              >
                <span>Let&apos;s Collaborate</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
              <div className="flex items-center justify-between text-[13px] text-[#525E59]">
                <span>{SITE_CONFIG.tagline}</span>
                <PixelSpark className="w-4 h-4 text-[#01949A]" />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
