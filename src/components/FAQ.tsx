import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, MessageCircle, Plus } from 'lucide-react';
import { FAQ_ITEMS } from '../data/content';
import { buildWhatsAppUrl } from '../config/site';
import { PixelSpark } from './PixelAccents';

const EASE_EDITORIAL = [0.16, 1, 0.3, 1] as const;

export const FAQ: React.FC = () => {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);

  const toggle = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="faq"
      className="relative bg-[#F6F5F0] text-[#111514] py-20 md:py-28 lg:py-36 overflow-x-clip border-t border-[#111514]/10"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Left Sticky Editorial Intro + Hero-matched Rounded Charcoal-to-Teal CTA Card */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 self-start">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.78, ease: EASE_EDITORIAL }}
            >
              <div className="flex items-baseline gap-4 mb-5">
                <span className="font-condensed text-[28px] md:text-[34px] font-semibold text-[#01949A] tabular-nums leading-none">
                  03
                </span>
                <span className="text-[14px] font-semibold tracking-[0.04em] text-[#525E59]">
                  Frequently Asked
                </span>
              </div>

              <h2 className="font-editorial text-[clamp(2.8rem,4.9vw,4.5rem)] leading-[0.95] tracking-[-0.028em] text-[#111514]">
                Clarity before{' '}
                <em className="italic font-normal text-[#01949A]">we begin.</em>
              </h2>

              <p className="mt-6 text-[16px] md:text-[18px] leading-[1.68] text-[#424C48] max-w-[42ch]">
                Straight answers on how COLLABRA partners with fashion labels, emerging brands, and
                creators across Pakistan and international markets.
              </p>

              {/* Companion Dark Atmospheric Callout Card echoing Hero & About */}
              <div
                className="mt-10 relative rounded-[24px] p-7 sm:p-8 text-[#F6F5F0] overflow-hidden border border-[#111514]"
                style={{
                  background:
                    'radial-gradient(120% 95% at 88% 108%, #01949A 0%, #01666B 38%, #0B2A2D 66%, #111514 94%)',
                }}
              >
                <div className="relative z-10 flex items-center justify-between mb-5">
                  <span className="font-condensed text-[15px] tracking-[0.12em] uppercase text-[#DBE8D8]">
                    Still wondering?
                  </span>
                  <motion.span
                    aria-hidden="true"
                    animate={{ rotate: [0, 90, 90, 180, 180, 270, 270, 360] }}
                    transition={{ duration: 16, repeat: Infinity, ease: 'linear' }}
                  >
                    <PixelSpark className="w-5 h-5 text-[#00A8B0]" />
                  </motion.span>
                </div>

                <p className="relative z-10 font-editorial text-[24px] sm:text-[27px] leading-[1.16] text-[#F6F5F0]">
                  Have a specific brief or creator inquiry?{' '}
                  <em className="italic font-normal text-[#00A8B0]">Let&apos;s talk.</em>
                </p>

                <div className="relative z-10 mt-6 flex flex-wrap items-center gap-3">
                  <a
                    href="#contact"
                    className="inline-flex items-center gap-2 bg-[#01949A] text-[#F6F5F0] px-5 py-3 rounded-full text-[14px] font-semibold hover:bg-[#DBE8D8] hover:text-[#111514] transition-colors duration-200 whitespace-nowrap group"
                  >
                    <span>Send an Inquiry</span>
                    <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                  <a
                    href={buildWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 border border-[#F6F5F0]/35 text-[#F6F5F0] px-5 py-3 rounded-full text-[14px] font-semibold hover:border-[#DBE8D8] hover:text-[#DBE8D8] transition-colors duration-200 whitespace-nowrap"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>WhatsApp</span>
                  </a>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right Rounded Card Accordion Stack */}
          <div className="lg:col-span-7 space-y-4">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openId === item.id;
              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.6, delay: idx * 0.04, ease: EASE_EDITORIAL }}
                  className={`rounded-[22px] border transition-colors duration-300 overflow-hidden ${
                    isOpen
                      ? 'bg-[#111514] text-[#F6F5F0] border-[#111514]'
                      : 'bg-[#DBE8D8]/45 text-[#111514] border-[#111514]/12 hover:border-[#01949A]/50 hover:bg-[#DBE8D8]/75'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => toggle(item.id)}
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${item.id}`}
                    className="w-full p-6 sm:p-7 flex items-center justify-between gap-5 text-left group cursor-pointer"
                  >
                    <div className="flex items-baseline gap-4 sm:gap-5">
                      <span
                        className={`font-condensed text-[20px] sm:text-[22px] font-semibold tabular-nums shrink-0 ${
                          isOpen ? 'text-[#00A8B0]' : 'text-[#01949A]'
                        }`}
                      >
                        0{idx + 1}
                      </span>
                      <span
                        className={`font-editorial text-[22px] sm:text-[26px] md:text-[28px] leading-[1.18] transition-colors duration-200 ${
                          isOpen
                            ? 'text-[#F6F5F0]'
                            : 'text-[#111514] group-hover:text-[#01757A]'
                        }`}
                      >
                        {item.question}
                      </span>
                    </div>

                    <motion.span
                      animate={{ rotate: isOpen ? 45 : 0 }}
                      transition={{ duration: 0.28, ease: EASE_EDITORIAL }}
                      className={`w-10 h-10 rounded-full shrink-0 flex items-center justify-center border transition-colors ${
                        isOpen
                          ? 'bg-[#01949A] border-[#01949A] text-[#F6F5F0]'
                          : 'bg-[#F6F5F0] border-[#111514]/15 text-[#111514] group-hover:border-[#01949A] group-hover:text-[#01949A]'
                      }`}
                    >
                      <Plus className="w-4 h-4" />
                    </motion.span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={`faq-panel-${item.id}`}
                        role="region"
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.36, ease: EASE_EDITORIAL }}
                        className="overflow-hidden"
                      >
                        <div className="px-6 sm:px-7 pb-7 sm:pb-8 pl-14 sm:pl-16 pr-8 sm:pr-14">
                          <div className="h-px w-full bg-[#F6F5F0]/15 mb-5" />
                          <p className="text-[16px] md:text-[17px] leading-[1.72] text-[#DBE8D8]/90 max-w-[62ch]">
                            {item.answer}
                          </p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
