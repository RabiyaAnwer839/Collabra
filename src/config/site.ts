/**
 * Central site configuration for COLLABRA.
 * Replace placeholder contact details before launching to production.
 */
export const SITE_CONFIG = {
  brandName: 'COLLABRA',
  tagline: 'Where Brands Meet Influence.',
  email: 'hello@collabra.agency',
  // Replace with the client's international WhatsApp number (digits only, no + or spaces)
  whatsappNumber: '923000000000',
  whatsappDisplay: '+92 300 000 0000',
  whatsappDefaultMessage:
    "Hi COLLABRA, I'd love to discuss an influencer collaboration or brand campaign.",
  // Optional: set VITE_INQUIRY_ENDPOINT in .env to wire direct POST JSON submissions
  inquiryEndpoint: import.meta.env.VITE_INQUIRY_ENDPOINT || '',
  socials: [
    { label: 'Instagram', href: 'https://instagram.com' },
    { label: 'TikTok', href: 'https://tiktok.com' },
    { label: 'LinkedIn', href: 'https://linkedin.com' },
  ],
  navLinks: [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Services', href: '#services' },
    { label: 'FAQ', href: '#faq' },
    { label: 'Contact', href: '#contact' },
  ],
} as const;

export function buildWhatsAppUrl(message?: string): string {
  const text = encodeURIComponent(message || SITE_CONFIG.whatsappDefaultMessage);
  return `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${text}`;
}
