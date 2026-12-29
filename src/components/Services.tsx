import React, { useRef, useState } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CalendarCheck2,
  Compass,
  Globe,
  Handshake,
  LayoutGrid,
  Megaphone,
  Users,
} from 'lucide-react';
import { ABOUT_IMAGE, HERO_IMAGE, SERVICES } from '../data/content';
import { EditorialImage } from './EditorialImage';
import { PixelSpark } from './PixelAccents';

const EASE_EDITORIAL = [0.16, 1, 0.3, 1] as const;

const SERVICE_ICONS = [
  Megaphone,
  Users,
  Handshake,
  LayoutGrid,
  Compass,
  CalendarCheck2,
  Globe,
] as const;

const REEL_CARDS = [
  {
    id: 'reel-fashion',
    src: HERO_IMAGE.src,
    alt: HERO_IMAGE.alt,
    label: 'Fashion Casting',
    meta: 'Editorial Direction',
  },
  {
    id: 'reel-creator',
    src: SERVICES[0].image || HERO_IMAGE.src,
    alt: SERVICES[0].imageAlt || 'Creator filming a campaign story',
    label: 'Creator Stories',
    meta: 'Influencer Marketing',
  },
  {
    id: 'reel-collab',
    src: SERVICES[1].image || ABOUT_IMAGE.src,
    alt: SERVICES[1].imageAlt || 'Fashion creatives collaborating over swatches',
    label: 'Brand Alignment',
    meta: 'Partnerships',
  },
  {
    id: 'reel-still',
    src: SERVICES[2].image || HERO_IMAGE.src,
    alt: SERVICES[2].imageAlt || 'Minimalist luxury folded sage silk and linen',
    label: 'Campaign Drops',
    meta: 'Apparel & Lifestyle',
  },
  {
    id: 'reel-bts',
    src: ABOUT_IMAGE.src,
    alt: ABOUT_IMAGE.alt,
    label: 'Studio Production',
    meta: 'Behind the Scenes',
  },
  {
    id: 'reel-social',
    src: SERVICES[3].image || HERO_IMAGE.src,
    alt: SERVICES[3].imageAlt || 'Film camera and polaroid frames',
    label: 'Visual Rhythm',
    meta: 'Social Management',
  },
];

export const Services: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const railRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start 70%', 'end 80%'],
  });

  const lineScale = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 30,
    restDelta: 0.001,
  });

  const updateScrollButtons = () => {
    const el = railRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 12);
    setCanScrollRight(el.scrollLeft < el.scrollWidth - el.clientWidth - 12);
  };

  const scrollRail = (direction: 'prev' | 'next') => {
    const el = railRef.current;
    if (!el) return;
    const distance = Math.min(el.clientWidth * 0.75, 360);
    el.scrollBy({
      left: direction === 'next' ? distance : -distance,
      behavior: 'smooth',
    });
  };

  return (
    <section
      id="services"
      ref={sectionRef}
      aria-label="Services showcase"
      className="relative bg-[#DBE8D8] text-[#111514] py-20 md:py-28 lg:py-36 overflow-x-clip border-t border-[#111514]/10"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-14">
        {/* Sticky 2-Column Editorial Layout matching the scrolling video rhythm */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-0 items-start">
          {/* LEFT STICKY COLUMN */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 lg:pr-12 xl:pr-16 self-start">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.8, ease: EASE_EDITORIAL }}
            >
              <div className="flex items-baseline gap-4 mb-6">
                <span className="font-condensed text-[28px] md:text-[34px] font-semibold text-[#01949A] tabular-nums leading-none">
                  02
                </span>
                <span className="text-[14px] font-semibold tracking-[0.04em] text-[#525E59]">
                  Our Services
                </span>
              </div>

              <h2 className="font-editorial text-[clamp(3.3rem,6.2vw,5.8rem)] leading-[0.94] tracking-[-0.03em] text-[#111514]">
                <span className="block">End-to-end</span>
                <span className="block italic font-normal text-[#01949A]">creator</span>
                <span className="block">marketing</span>
                <span className="block">services.</span>
              </h2>

              <p className="mt-7 text-[18px] md:text-[20px] leading-[1.68] text-[#2B3330] max-w-[44ch]">
                The COLLABRA way connects strategy, talent casting, creative coordination, and
                digital destinations—guiding your campaign from first brief through lasting brand
                momentum.
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-4">
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2.5 bg-[#01949A] text-[#F6F5F0] px-7 py-4 rounded-full text-[16px] font-semibold hover:bg-[#111514] transition-colors duration-200 whitespace-nowrap group"
                >
                  <span>Start a Collaboration</span>
                  <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </div>
            </motion.div>
          </div>

          {/* RIGHT SCROLLING COLUMN with vertical progress line */}
          <div className="lg:col-span-7 relative lg:pl-12 xl:pl-16">
            {/* Vertical divider + animated teal scroll indicator */}
            <div
              aria-hidden="true"
              className="hidden lg:block absolute left-0 top-0 bottom-0 w-[2px] rounded-full bg-[#111514]/15 overflow-hidden"
            >
              <motion.div
                style={{ scaleY: lineScale }}
                className="w-full h-full bg-[#01949A] origin-top rounded-full will-change-transform"
              />
            </div>

            {/* Top Horizontal Vertical-Card Showcase Strip (rounded creator reels feel) */}
            <div className="mb-14 md:mb-20">
              <div className="flex items-center justify-between mb-5">
                <div className="flex items-center gap-2.5 text-[13px] font-medium text-[#525E59]">
                  <PixelSpark className="w-3.5 h-3.5 text-[#01949A]" />
                  <span>Selected Visual Direction</span>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => scrollRail('prev')}
                    disabled={!canScrollLeft}
                    aria-label="Scroll showcase left"
                    className="w-10 h-10 rounded-full border border-[#111514]/20 flex items-center justify-center text-[#111514] hover:bg-[#111514] hover:text-[#F6F5F0] disabled:opacity-35 disabled:hover:bg-transparent disabled:hover:text-[#111514] transition-colors cursor-pointer"
                  >
                    <ArrowLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => scrollRail('next')}
                    disabled={!canScrollRight}
                    aria-label="Scroll showcase right"
                    className="w-10 h-10 rounded-full border border-[#111514]/20 flex items-center justify-center text-[#111514] hover:bg-[#111514] hover:text-[#F6F5F0] disabled:opacity-35 disabled:hover:bg-transparent disabled:hover:text-[#111514] transition-colors cursor-pointer"
                  >
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div
                ref={railRef}
                onScroll={updateScrollButtons}
                className="flex gap-4 sm:gap-5 overflow-x-auto no-scrollbar snap-x snap-mandatory pb-2 -mx-5 px-5 sm:mx-0 sm:px-0"
              >
                {REEL_CARDS.map((card, idx) => (
                  <motion.div
                    key={card.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-40px' }}
                    transition={{ duration: 0.65, delay: idx * 0.06, ease: EASE_EDITORIAL }}
                    className="snap-start shrink-0 w-[220px] sm:w-[250px] md:w-[265px] aspect-[3/4] rounded-[22px] overflow-hidden relative border border-[#111514]/15 group bg-[#C9DAC5]"
                  >
                    <EditorialImage
                      src={card.src}
                      alt={card.alt}
                      className="w-full h-full"
                      imgClassName="transition-transform duration-700 ease-out group-hover:scale-105 object-top"
                      fallbackLabel={card.label}
                    />
                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#111514]/82 via-[#111514]/25 to-transparent p-4 text-[#F6F5F0]">
                      <p className="font-condensed text-[13px] tracking-[0.1em] uppercase text-[#DBE8D8]">
                        {card.meta}
                      </p>
                      <p className="font-editorial italic text-[20px] leading-tight mt-0.5">
                        {card.label}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Vertical Scrolling Numbered Editorial Service List (01 – 07) */}
            <div className="border-t border-[#111514]/15 divide-y divide-[#111514]/15">
              {SERVICES.map((service, idx) => {
                const Icon = SERVICE_ICONS[idx];
                const isWeb = service.id === 'web-development';

                return (
                  <motion.article
                    key={service.id}
                    initial={{ opacity: 0, y: 26 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-60px' }}
                    transition={{ duration: 0.68, ease: EASE_EDITORIAL }}
                    className="py-10 md:py-12 group"
                  >
                    <div className="flex items-start gap-5 md:gap-7">
                      {/* Crisp icon + editorial index */}
                      <div className="flex flex-col items-center shrink-0 pt-1">
                        <span className="w-11 h-11 rounded-full bg-[#F6F5F0] border border-[#01949A]/35 text-[#01949A] flex items-center justify-center group-hover:bg-[#01949A] group-hover:text-[#F6F5F0] transition-colors duration-250">
                          <Icon className="w-5 h-5 stroke-[1.7]" />
                        </span>
                        <span className="mt-2 font-condensed text-[16px] font-semibold text-[#525E59] tabular-nums">
                          {service.number}
                        </span>
                      </div>

                      {/* Service title, copy & clean unboxed focus metadata */}
                      <div className="flex-1 min-w-0">
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <h3 className="font-editorial text-[34px] sm:text-[40px] md:text-[46px] leading-[1.06] tracking-[-0.02em] text-[#111514] group-hover:text-[#01949A] transition-colors duration-200">
                            {service.title}
                          </h3>
                          <span className="text-[14px] md:text-[15px] font-medium text-[#525E59]">
                            {service.category}
                          </span>
                        </div>

                        {isWeb && service.accentNote && (
                          <p className="mt-3 font-editorial italic text-[26px] md:text-[28px] text-[#01949A]">
                            {service.accentNote}
                          </p>
                        )}

                        <p className="mt-4 text-[18px] md:text-[19px] leading-[1.68] text-[#2B3330] max-w-[60ch]">
                          {service.description}
                        </p>

                        <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-[15px] md:text-[16px] text-[#525E59]">
                          {service.focusPoints.map((point, pIdx) => (
                            <React.Fragment key={point}>
                              <span>{point}</span>
                              {pIdx < service.focusPoints.length - 1 && (
                                <span aria-hidden="true" className="text-[#01949A]">
                                  ·
                                </span>
                              )}
                            </React.Fragment>
                          ))}
                        </div>

                        <div className="mt-6">
                          <a
                            href="#contact"
                            className="inline-flex items-center gap-1.5 text-[15px] md:text-[16px] font-semibold text-[#111514] border-b border-[#01949A]/60 pb-0.5 hover:text-[#01949A] transition-colors group/link"
                          >
                            <span>Inquire about {service.title}</span>
                            <ArrowUpRight className="w-4 h-4 text-[#01949A] transition-transform duration-200 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
                          </a>
                        </div>
                      </div>
                    </div>
                  </motion.article>
                );
              })}
            </div>
          </div>
        </div>

        {/* Centered Editorial Closing Statement echoing the bottom of the video */}
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.85, ease: EASE_EDITORIAL }}
          className="mt-20 md:mt-28 pt-16 md:pt-20 border-t border-[#111514]/15 text-center max-w-[900px] mx-auto"
        >
          <p className="font-editorial text-[clamp(2.5rem,5.4vw,4.8rem)] leading-[0.98] tracking-[-0.025em] text-[#111514]">
            Bespoke campaigns,
            <br />
            <em className="italic font-normal text-[#01949A]">real relevance.</em>
          </p>
          <p className="mt-5 text-[17px] md:text-[19px] leading-[1.68] text-[#424C48] max-w-[580px] mx-auto">
            Every collaboration is shaped around your collection, audience, and goals—never forced
            into a generic package.
          </p>
        </motion.div>
      </div>
    </section>
  );
};
