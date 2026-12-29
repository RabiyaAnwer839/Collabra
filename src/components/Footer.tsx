import React from 'react';
import { ArrowUpRight, Globe } from 'lucide-react';
import { SITE_CONFIG, buildWhatsAppUrl } from '../config/site';
import { ABOUT_IMAGE, SERVICES } from '../data/content';
import { EditorialImage } from './EditorialImage';
import { PixelSpark } from './PixelAccents';

const MARQUEE_ROW_ONE = [
  {
    text: "Let's work together",
    italic: false,
    src: ABOUT_IMAGE.src,
    alt: ABOUT_IMAGE.alt,
  },
  {
    text: "Let's work together",
    italic: true,
    src: SERVICES[0].image || ABOUT_IMAGE.src,
    alt: SERVICES[0].imageAlt || 'Fashion creator filming campaign content',
  },
  {
    text: "Let's work together",
    italic: false,
    src: SERVICES[1].image || ABOUT_IMAGE.src,
    alt: SERVICES[1].imageAlt || 'Fashion creatives reviewing fabric swatches',
  },
];

const MARQUEE_ROW_TWO = [
  {
    text: 'Where Brands Meet Influence',
    italic: true,
    src: SERVICES[2].image || ABOUT_IMAGE.src,
    alt: SERVICES[2].imageAlt || 'Folded sage silk and ivory linen editorial still life',
  },
  {
    text: "Let's work together",
    italic: false,
    src: SERVICES[3].image || ABOUT_IMAGE.src,
    alt: SERVICES[3].imageAlt || 'Film camera and polaroid frames on sage plaster',
  },
  {
    text: 'Where Brands Meet Influence',
    italic: true,
    src: ABOUT_IMAGE.src,
    alt: ABOUT_IMAGE.alt,
  },
];

export const Footer: React.FC = () => {
  return (
    <footer className="relative bg-[#DBE8D8] text-[#111514] overflow-x-clip">
      {/* Top Dual-Row Photographic Kinetic Marquee echoing the reference composition */}
      <a
        href="#contact"
        aria-label="Go to Contact section to work with COLLABRA"
        className="block py-14 md:py-20 space-y-5 md:space-y-7 overflow-hidden group cursor-pointer"
      >
        {/* Row 1 — Drifting Left */}
        <div className="flex w-max items-center gap-8 md:gap-12 animate-marquee-left-slow">
          {[...MARQUEE_ROW_ONE, ...MARQUEE_ROW_ONE].map((item, idx) => (
            <div
              key={`row1-${idx}`}
              className="flex items-center gap-8 md:gap-12 whitespace-nowrap shrink-0"
            >
              <span
                className={`font-editorial text-[clamp(2.8rem,6.6vw,5.8rem)] leading-none tracking-[-0.025em] text-[#111514] group-hover:text-[#01757A] transition-colors duration-300 ${
                  item.italic ? 'italic font-normal text-[#01949A]' : 'font-medium'
                }`}
              >
                {item.text}
              </span>
              <div className="w-[116px] sm:w-[148px] md:w-[186px] aspect-[16/9] rounded-[12px] overflow-hidden border border-[#111514]/15 shrink-0">
                <EditorialImage
                  src={item.src}
                  alt={item.alt}
                  className="w-full h-full"
                  imgClassName="transition-transform duration-500 group-hover:scale-105"
                />
              </div>
            </div>
          ))}
        </div>

        {/* Row 2 — Drifting Right */}
        <div className="flex w-max items-center gap-8 md:gap-12 animate-marquee-right-slow">
          {[...MARQUEE_ROW_TWO, ...MARQUEE_ROW_TWO].map((item, idx) => (
            <div
              key={`row2-${idx}`}
              className="flex items-center gap-8 md:gap-12 whitespace-nowrap shrink-0"
            >
              <div className="w-[116px] sm:w-[148px] md:w-[186px] aspect-[16/9] rounded-[12px] overflow-hidden border border-[#111514]/15 shrink-0">
                <EditorialImage
                  src={item.src}
                  alt={item.alt}
                  className="w-full h-full"
                  imgClassName="transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <span
                className={`font-editorial text-[clamp(2.8rem,6.6vw,5.8rem)] leading-none tracking-[-0.025em] text-[#111514] group-hover:text-[#01757A] transition-colors duration-300 ${
                  item.italic ? 'italic font-normal text-[#01949A]' : 'font-medium'
                }`}
              >
                {item.text}
              </span>
            </div>
          ))}
        </div>
      </a>

      {/* Full-Width Top-Rounded Dark Atmospheric Footer Slab matching Hero */}
      <div
        className="relative rounded-t-[32px] md:rounded-t-[44px] text-[#F6F5F0] overflow-hidden"
        style={{
          background:
            'radial-gradient(120% 95% at 50% 108%, #01949A 0%, #016B70 34%, #0B2D30 62%, #111514 88%)',
        }}
      >
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-14 pt-14 md:pt-20 pb-10 md:pb-12">
          {/* Structured Multi-Column Directory with Outlined Label Headers */}
          <div className="grid grid-cols-2 lg:grid-cols-12 gap-y-12 gap-x-8 pb-14 border-b border-[#F6F5F0]/14">
            {/* Navigate */}
            <div className="lg:col-span-2">
              <span className="inline-block border border-[#F6F5F0]/35 rounded-full px-4 py-1 text-[13px] font-medium text-[#F6F5F0] mb-6">
                Navigate
              </span>
              <nav aria-label="Footer navigation" className="flex flex-col gap-3 text-[15px]">
                {SITE_CONFIG.navLinks.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    className="text-[#DBE8D8]/85 hover:text-[#01949A] transition-colors w-fit"
                  >
                    {link.label}
                  </a>
                ))}
              </nav>
            </div>

            {/* Services */}
            <div className="lg:col-span-3">
              <span className="inline-block border border-[#F6F5F0]/35 rounded-full px-4 py-1 text-[13px] font-medium text-[#F6F5F0] mb-6">
                Services
              </span>
              <div className="flex flex-col gap-3 text-[15px]">
                {SERVICES.map((service) => (
                  <a
                    key={service.id}
                    href="#services"
                    className="text-[#DBE8D8]/85 hover:text-[#01949A] transition-colors w-fit"
                  >
                    {service.title}
                  </a>
                ))}
              </div>
            </div>

            {/* Connect */}
            <div className="lg:col-span-2">
              <span className="inline-block border border-[#F6F5F0]/35 rounded-full px-4 py-1 text-[13px] font-medium text-[#F6F5F0] mb-6">
                Connect
              </span>
              <div className="flex flex-col gap-3 text-[15px]">
                {SITE_CONFIG.socials.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-[#DBE8D8]/85 hover:text-[#01949A] transition-colors w-fit group"
                  >
                    <span>{social.label}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-[#01949A] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                ))}
              </div>
            </div>

            {/* Direct */}
            <div className="lg:col-span-3">
              <span className="inline-block border border-[#F6F5F0]/35 rounded-full px-4 py-1 text-[13px] font-medium text-[#F6F5F0] mb-6">
                Direct
              </span>
              <div className="flex flex-col gap-3 text-[15px]">
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="text-[#DBE8D8]/85 hover:text-[#01949A] transition-colors w-fit"
                >
                  {SITE_CONFIG.email}
                </a>
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#DBE8D8]/85 hover:text-[#01949A] transition-colors w-fit tabular-nums"
                >
                  {SITE_CONFIG.whatsappDisplay}
                </a>
                <a
                  href="#contact"
                  className="inline-flex items-center gap-1.5 text-[#01949A] hover:text-[#DBE8D8] transition-colors w-fit mt-1 font-medium group"
                >
                  <span>Start a Collaboration</span>
                  <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </div>
            </div>

            {/* Markets Anchor echoing the right-side bordered badge in the reference */}
            <div className="col-span-2 lg:col-span-2 lg:flex lg:justify-end lg:items-start">
              <div className="inline-flex items-center gap-2.5 border border-[#F6F5F0]/28 rounded-full px-4 py-2.5 text-[14px] text-[#F6F5F0] whitespace-nowrap">
                <Globe className="w-4 h-4 text-[#01949A] shrink-0" />
                <span>PK · Global</span>
              </div>
            </div>
          </div>

          {/* Bottom Brand Signature & Copyright */}
          <div className="pt-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <a
                href="#home"
                className="font-editorial text-[clamp(2.4rem,5vw,4rem)] leading-none font-semibold tracking-[0.03em] text-[#F6F5F0] hover:text-[#01949A] transition-colors inline-block"
              >
                {SITE_CONFIG.brandName}
              </a>
              <p className="mt-2 font-editorial italic text-[20px] md:text-[22px] text-[#01949A]">
                {SITE_CONFIG.tagline}
              </p>
            </div>

            <div className="flex items-center gap-3 text-[13px] text-[#DBE8D8]/70">
              <PixelSpark className="w-3.5 h-3.5 text-[#01949A]" />
              <span>© 2026 COLLABRA. All rights reserved.</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
