import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDownRight, ArrowUpRight, Handshake } from 'lucide-react';
import { PixelSpark } from './PixelAccents';

const EASE_EDITORIAL = [0.16, 1, 0.3, 1] as const;

const FOCUS_DOMAINS = [
  { label: 'Fashion & Apparel' },
  { label: 'Creator Partnerships' },
  { label: 'Campaign Direction' },
  { label: 'Pakistan & Global' },
];

export const Hero: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const headlineY = useTransform(scrollYProgress, [0, 1], [0, -40]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.35]);

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative bg-[#111514] pt-[84px] md:pt-[92px] pb-24 md:pb-32 overflow-hidden"
    >
      {/* Framed Atmospheric Charcoal-to-Teal Hero Stage */}
      <div className="max-w-[1440px] mx-auto px-3 sm:px-6 lg:px-8">
        <div
          className="relative min-h-[calc(100svh-120px)] md:min-h-[680px] rounded-[24px] md:rounded-[32px] overflow-hidden flex flex-col justify-center items-center text-center px-5 sm:px-10 lg:px-16 pt-16 pb-20 md:py-24"
          style={{
            background:
              'radial-gradient(120% 95% at 50% 108%, #01949A 0%, #016B70 34%, #0B2D30 62%, #111514 88%)',
          }}
        >
          {/* Subtle architectural pixel grid whisper */}
          <div
            aria-hidden="true"
            className="absolute inset-0 opacity-[0.045] pointer-events-none"
            style={{
              backgroundImage:
                'linear-gradient(to right, #DBE8D8 1px, transparent 1px), linear-gradient(to bottom, #DBE8D8 1px, transparent 1px)',
              backgroundSize: '64px 64px',
            }}
          />

          <motion.div
            style={{ y: headlineY, opacity: contentOpacity }}
            className="relative z-10 max-w-[1180px] w-full mx-auto flex flex-col items-center"
          >
            {/* Dominant 2-line Poster Headline with solid teal highlight block + circular megaphone stamp */}
            <h1 className="font-editorial text-[#F6F5F0] font-semibold tracking-[-0.03em] leading-[1.03] text-[clamp(2.85rem,7.2vw,6.8rem)]">
              <span className="flex flex-wrap items-center justify-center gap-x-4 md:gap-x-6 gap-y-2">
                <motion.span
                  initial={{ opacity: 0, y: 34 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.78, delay: 0.06, ease: EASE_EDITORIAL }}
                >
                  Where Brands
                </motion.span>

                {/* Teal-blue editorial emphasis on Meet (no background box) */}
                <motion.span
                  initial={{ opacity: 0, y: 34 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.78, delay: 0.16, ease: EASE_EDITORIAL }}
                  className="inline-block text-[#00A8B0] italic font-normal"
                >
                  Meet
                </motion.span>

                {/* Playful circular teal accent stamp with Handshake icon */}
                <motion.span
                  aria-hidden="true"
                  initial={{ opacity: 0, scale: 0, rotate: -35 }}
                  animate={{
                    opacity: 1,
                    scale: 1,
                    rotate: [-6, 6, -6],
                    y: [0, -5, 0],
                  }}
                  transition={{
                    opacity: { duration: 0.5, delay: 0.42 },
                    scale: { type: 'spring', stiffness: 260, damping: 18, delay: 0.42 },
                    rotate: { duration: 5.5, repeat: Infinity, ease: 'easeInOut', delay: 0.9 },
                    y: { duration: 4.2, repeat: Infinity, ease: 'easeInOut', delay: 0.9 },
                  }}
                  className="hidden sm:inline-flex items-center justify-center w-14 h-14 md:w-20 md:h-20 rounded-full bg-[#01949A] text-[#111514] border border-[#DBE8D8]/35 shrink-0"
                >
                  <Handshake className="w-7 h-7 md:w-9 md:h-9 stroke-[1.75]" />
                </motion.span>
              </span>

              <span className="block overflow-hidden mt-1 md:mt-2 pb-1">
                <motion.span
                  className="block text-[#F6F5F0]"
                  initial={{ y: '105%' }}
                  animate={{ y: '0%' }}
                  transition={{ duration: 0.88, delay: 0.28, ease: EASE_EDITORIAL }}
                >
                  <span className="text-[#DBE8D8] italic font-normal pr-3">Real</span>
                  Influence<span className="text-[#01949A]">.</span>
                </motion.span>
              </span>
            </h1>

            {/* Concise centered supporting copy */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.42, ease: EASE_EDITORIAL }}
              className="mt-8 md:mt-10 max-w-[660px] text-[16px] sm:text-[18px] md:text-[19px] leading-[1.68] text-[#DBE8D8]/90 font-normal"
            >
              COLLABRA connects ambitious fashion, clothing, and lifestyle brands with the right
              creators, campaigns, and digital experiences across Pakistan and international markets.
            </motion.p>

            {/* Balanced Dual CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.56, ease: EASE_EDITORIAL }}
              className="mt-9 md:mt-11 flex flex-wrap items-center justify-center gap-4"
            >
              <a
                href="#services"
                className="inline-flex items-center gap-2.5 bg-[#F6F5F0] text-[#111514] px-7 py-3.5 rounded-full text-[15px] font-semibold hover:bg-[#DBE8D8] transition-colors duration-200 whitespace-nowrap group"
              >
                <span>Explore Services</span>
                <ArrowDownRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2.5 border border-[#F6F5F0]/55 text-[#F6F5F0] px-7 py-3.5 rounded-full text-[15px] font-semibold hover:bg-[#01949A] hover:border-[#01949A] transition-colors duration-200 whitespace-nowrap group"
              >
                <span>Start a Collaboration</span>
                <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </motion.div>

            {/* Truthful Editorial Focus Row (no invented logos or awards) */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.7, ease: EASE_EDITORIAL }}
              className="mt-16 md:mt-20 w-full max-w-[960px]"
            >
              <div className="flex items-center justify-center gap-3 mb-7">
                <PixelSpark className="w-3.5 h-3.5 text-[#DBE8D8]" />
                <p className="font-condensed text-[18px] sm:text-[20px] tracking-[0.14em] uppercase text-[#F6F5F0]/90 font-semibold">
                  Influencer Agency · Editorial Focus
                </p>
                <PixelSpark className="w-3.5 h-3.5 text-[#DBE8D8]" />
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-x-6 gap-y-5 pt-6 border-t border-[#F6F5F0]/20">
                {FOCUS_DOMAINS.map((item) => (
                  <div
                    key={item.label}
                    className="font-editorial text-[20px] sm:text-[22px] text-[#F6F5F0]/92 tracking-[-0.01em] whitespace-nowrap"
                  >
                    {item.label}
                  </div>
                ))}
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
