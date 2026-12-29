import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl } from '../config/site';

export const WhatsAppButton: React.FC = () => {
  return (
    <motion.a
      href={buildWhatsAppUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with COLLABRA on WhatsApp"
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.8, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.96 }}
      className="fixed right-4 bottom-5 md:right-7 md:bottom-7 z-40 inline-flex items-center justify-center gap-2.5 bg-[#01949A] text-[#F6F5F0] w-[52px] h-[52px] md:w-auto md:h-auto md:px-5 md:py-3.5 border border-[#F6F5F0]/25 shadow-lg shadow-[#161B1A]/20 hover:bg-[#161B1A] transition-colors duration-200 rounded-full md:rounded-none group"
    >
      <MessageCircle className="w-5 h-5 shrink-0" />
      <span className="hidden md:inline-flex items-center gap-1.5 text-[14px] font-semibold whitespace-nowrap">
        <span>Chat with us</span>
        <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      </span>
    </motion.a>
  );
};
