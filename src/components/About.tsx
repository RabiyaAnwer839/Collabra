import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowUpRight, Sparkles } from 'lucide-react';
import { ABOUT_IMAGE, ABOUT_PILLARS } from '../data/content';
import { EditorialImage } from './EditorialImage';
import { PixelGridMotif, PixelSpark } from './PixelAccents';

const EASE_EDITORIAL = [0.16, 1, 0.3, 1] as const;

const DISCIPLINE_RIBBON = [
  'Where Brands Meet Influence',
  'Fashion & Apparel',
  'Creator Partnerships',
  'Campaign Direction',
  'Pakistan & International',
  'Social Storytelling',
  'Editorial Websites',
];

const PILLAR_THEMES = [
  {
    surface: 'bg-[#DBE8D8] text-[#111514] border-[#111514]/15',
    number: 'text-[#01757A]',
    body: 'text-[#2B3330]',
    spark: 'text-[#01949A]',
  },
  {
    surface: 'bg-[#01949A] text-[#F6F5F0] border-[#01757A]',
    number: 'text-[#DBE8D8]',
    body: 'text-[#F6F5F0]/90',
    spark: 'text-[#111514]',
  },
  {
    surface: 'bg-[#111514] text-[#F6F5F0] border-[#111514]',
    number: 'text-[#00A8B0]',
    body: 'text-[#DBE8D8]/85',
    spark: 'text-[#00A8B0]',
  },
] as const;

export const About: React.FC = () => {
  const imageWrapRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: imageWrapRef,
    offset: ['start end', 'end start'],
  });
  const imageScale = useTransform(scrollYProgress, [0, 0.5, 1], [1.08, 1.01, 1.06]);
  const imageY = useTransform(scrollYProgress, [0, 1], [-18, 20]);

  return (
    <section id="about" className="relative bg-[#F6F5F0] text-[#161B1A] overflow-x-clip">
      {/* Prominent Tilted Overlapping Tagline Ribbon bridging Hero into About */}
      <div className="relative z-20 -mt-14 md:-mt-20 pt-8 pb-10 md:pt-10 md:pb-14">
        <div
          aria-hidden="true"
          className="absolute inset-x-[-6%] top-1/2 -translate-y-1/2 h-[64px] md:h-[86px] bg-[#DBE8D8] rotate-[1.8deg] border-y border-[#161B1A]/15"
        />

        <div className="relative mx-[-6%] -rotate-[2.4deg] bg-[#01949A] text-[#F6F5F0] py-5 md:py-7 border-y-2 border-[#111514] shadow-xl shadow-[#111514]/20 overflow-hidden">
          <div className="flex w-max items-center gap-10 md:gap-14 animate-marquee-left">
            {[...DISCIPLINE_RIBBON, ...DISCIPLINE_RIBBON].map((item, idx) => (
              <div
                key={`${item}-${idx}`}
                className="flex items-center gap-10 md:gap-14 whitespace-nowrap"
              >
                <span className="font-editorial italic text-[30px] sm:text-[38px] md:text-[48px] font-medium leading-none tracking-[-0.01em] text-[#F6F5F0]">
                  {item}
                </span>
                <PixelSpark className="w-5 h-5 md:w-6 md:h-6 text-[#111514] shrink-0" />
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 pt-10 pb-20 md:pt-14 md:pb-28 lg:pb-32">
        {/* Section Folio Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, ease: EASE_EDITORIAL }}
          className="flex items-center justify-between border-b border-[#111514]/15 pb-5 mb-12 md:mb-16"
        >
          <div className="flex items-baseline gap-4">
            <span className="font-condensed text-[28px] md:text-[34px] font-semibold text-[#01949A] tabular-nums leading-none">
              01
            </span>
            <span className="text-[14px] font-semibold tracking-[0.04em] text-[#525E59]">
              About COLLABRA
            </span>
          </div>
          <PixelGridMotif className="hidden sm:block w-11 h-4 text-[#01949A]" />
        </motion.div>

        {/* Centered Bold Display Heading echoing Hero typography */}
        <div className="text-center max-w-[1040px] mx-auto mb-14 md:mb-20">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.85, ease: EASE_EDITORIAL }}
            className="font-editorial text-[clamp(2.7rem,6.2vw,5.6rem)] leading-[0.98] tracking-[-0.028em] text-[#111514]"
          >
            The right connection changes{' '}
            <em className="italic font-normal text-[#01949A]">everything.</em>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.75, delay: 0.12, ease: EASE_EDITORIAL }}
            className="mt-6 max-w-[680px] mx-auto text-[17px] md:text-[19px] leading-[1.68] text-[#424C48]"
          >
            Built for fashion, clothing, and modern lifestyle brands that care deeply about who
            represents their name—pairing agency clarity with editorial taste across Pakistan and
            international markets.
          </motion.p>
        </div>

        {/* Hero-matched Rounded Dark Manifesto Panel + BTS Campaign Photography */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-7 items-stretch">
          {/* Dark Atmospheric Statement Frame echoing Hero gradient */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-70px' }}
            transition={{ duration: 0.85, ease: EASE_EDITORIAL }}
            className="lg:col-span-5 relative rounded-[24px] md:rounded-[30px] overflow-hidden p-8 sm:p-10 md:p-12 flex flex-col justify-between min-h-[420px] lg:min-h-[520px] text-[#F6F5F0]"
            style={{
              background:
                'radial-gradient(115% 85% at 50% 108%, #01949A 0%, #01666B 36%, #0B2A2D 66%, #111514 92%)',
            }}
          >
            {/* Subtle architectural grid overlay */}
            <div
              aria-hidden="true"
              className="absolute inset-0 opacity-[0.05] pointer-events-none"
              style={{
                backgroundImage:
                  'linear-gradient(to right, #DBE8D8 1px, transparent 1px), linear-gradient(to bottom, #DBE8D8 1px, transparent 1px)',
                backgroundSize: '48px 48px',
              }}
            />

            <div className="relative z-10 flex items-center justify-between">
              <span className="font-condensed text-[16px] tracking-[0.12em] uppercase text-[#DBE8D8]">
                Agency Philosophy
              </span>
              <motion.span
                aria-hidden="true"
                animate={{ rotate: [0, 12, -12, 0] }}
                transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
                className="w-11 h-11 rounded-full bg-[#01949A] text-[#111514] inline-flex items-center justify-center border border-[#DBE8D8]/30"
              >
                <Sparkles className="w-5 h-5 stroke-[1.75]" />
              </motion.span>
            </div>

            <div className="relative z-10 my-10">
              <p className="font-editorial text-[clamp(2.4rem,4vw,3.6rem)] leading-[1.0] tracking-[-0.02em] text-[#F6F5F0]">
                Reach is easy.
              </p>
              <p className="font-editorial italic text-[clamp(2.4rem,4vw,3.6rem)] leading-[1.02] tracking-[-0.02em] text-[#00A8B0] mt-1">
                Relevance isn&apos;t.
              </p>

              <p className="mt-6 text-[16px] md:text-[17px] leading-[1.68] text-[#DBE8D8]/90 max-w-[38ch]">
                Rather than chasing inflated vanity numbers, we cultivate authentic creator
                relationships, deliberate casting, and seamless campaign execution that feels
                natural on every feed.
              </p>
            </div>

            <div className="relative z-10 pt-5 border-t border-[#F6F5F0]/20 flex items-center justify-between">
              <span className="text-[14px] text-[#DBE8D8]/85">Pakistan &amp; International</span>
              <a
                href="#services"
                className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#F6F5F0] hover:text-[#DBE8D8] transition-colors group"
              >
                <span>Our Services</span>
                <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>
          </motion.div>

          {/* Rounded Behind-the-Scenes Editorial Image Frame with Parallax */}
          <div className="lg:col-span-7" ref={imageWrapRef}>
            <motion.div
              initial={{ opacity: 0, clipPath: 'inset(6% 0% 0% 0% round 28px)' }}
              whileInView={{ opacity: 1, clipPath: 'inset(0% 0% 0% 0% round 28px)' }}
              viewport={{ once: true, margin: '-70px' }}
              transition={{ duration: 0.95, ease: EASE_EDITORIAL }}
              className="relative aspect-[4/3] lg:h-full lg:aspect-auto lg:min-h-[520px] rounded-[24px] md:rounded-[30px] overflow-hidden border border-[#111514]/15"
            >
              <motion.div style={{ scale: imageScale, y: imageY }} className="w-full h-full">
                <EditorialImage
                  src={ABOUT_IMAGE.src}
                  alt={ABOUT_IMAGE.alt}
                  className="w-full h-full"
                />
              </motion.div>

              {/* Soft editorial bottom scrim caption */}
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#111514]/82 via-[#111514]/25 to-transparent p-6 md:p-8 flex items-end justify-between text-[#F6F5F0]">
                <div>
                  <span className="font-condensed text-[15px] tracking-[0.12em] uppercase text-[#DBE8D8]">
                    Behind the Lens
                  </span>
                  <p className="font-editorial italic text-[24px] md:text-[28px] leading-tight mt-0.5">
                    Editorial direction meets creator culture
                  </p>
                </div>
                <PixelSpark className="w-5 h-5 text-[#00A8B0] shrink-0" />
              </div>
            </motion.div>
          </div>
        </div>

        {/* Bold Tri-Tone Editorial Pillars Strip echoing Hero Poster Rhythm */}
        <div className="mt-6 lg:mt-7 grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-7">
          {ABOUT_PILLARS.map((pillar, idx) => {
            const theme = PILLAR_THEMES[idx];
            return (
              <motion.article
                key={pillar.index}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.7, delay: idx * 0.08, ease: EASE_EDITORIAL }}
                whileHover={{ y: -4 }}
                className={`rounded-[22px] md:rounded-[26px] border p-7 md:p-9 flex flex-col justify-between min-h-[210px] transition-shadow duration-300 ${theme.surface}`}
              >
                <div className="flex items-center justify-between mb-6">
                  <span
                    className={`font-condensed text-[34px] font-semibold tabular-nums leading-none ${theme.number}`}
                  >
                    {pillar.index}
                  </span>
                  <PixelSpark className={`w-4 h-4 ${theme.spark}`} />
                </div>

                <div>
                  <h3 className="font-editorial text-[26px] md:text-[29px] leading-[1.08] tracking-[-0.015em]">
                    {pillar.title}
                  </h3>
                  <p className={`mt-2.5 text-[15px] md:text-[16px] leading-[1.62] ${theme.body}`}>
                    {pillar.detail}
                  </p>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
