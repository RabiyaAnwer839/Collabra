export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  category: string;
  description: string;
  focusPoints: string[];
  image?: string;
  imageAlt?: string;
  accentNote?: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const HERO_IMAGE = {
  src: '/src/assets/images/hero_fashion_editorial_1798562377075.jpg',
  alt: 'Editorial fashion portrait in an oversized ivory linen trench coat over sage green tailoring',
};

export const ABOUT_IMAGE = {
  src: '/src/assets/images/about_campaign_bts_1798562377020.jpg',
  alt: 'Behind-the-scenes fashion campaign photoshoot in a sunlit minimalist studio loft',
};

export const SERVICES: ServiceItem[] = [
  {
    id: 'influencer-marketing',
    number: '01',
    title: 'Influencer Marketing',
    category: 'Campaign Strategy',
    description:
      'Editorial-minded creator campaigns built for fashion, apparel, and lifestyle brands seeking cultural resonance instead of noisy ad placements.',
    focusPoints: ['Campaign concept & angle', 'Creator fit curation', 'Launch pacing & reporting'],
    image: '/src/assets/images/service_influencer_marketing_1798562380082.jpg',
    imageAlt: 'Fashion content creator filming a campaign story on a sandstone rooftop at golden hour',
  },
  {
    id: 'creator-partnerships',
    number: '02',
    title: 'Creator Partnerships',
    category: 'Talent Alignment',
    description:
      'Long-term relationships connecting distinctive voices with labels that share their visual language, values, and audience taste.',
    focusPoints: ['Ambassador alignment', 'Creative direction pairing', 'Ongoing relationship care'],
    image: '/src/assets/images/service_creator_partnerships_1798562378813.jpg',
    imageAlt: 'Two fashion creatives collaborating over fabric swatches and moodboards in daylight',
  },
  {
    id: 'brand-collaborations',
    number: '03',
    title: 'Brand Collaborations',
    category: 'Paid Co-Creation',
    description:
      'Capsule drops, seasonal lookbooks, and paid storytelling tailored to keep both brand equity and creator authenticity intact.',
    focusPoints: ['Briefing & creative scope', 'Usage & deliverable alignment', 'Editorial rollout plan'],
    image: '/src/assets/images/service_brand_collaborations_1798562378704.jpg',
    imageAlt: 'Folded sage silk and ivory linen garments beside a ceramic vessel and teal ribbon',
  },
  {
    id: 'social-media-management',
    number: '04',
    title: 'Social Media Management',
    category: 'Brand Presence',
    description:
      'Cohesive visual curation, editorial calendars, and audience-first storytelling across Instagram and TikTok for fashion-forward houses.',
    focusPoints: ['Content pillars & grid rhythm', 'Copywriting & community tone', 'Creator content integration'],
    image: '/src/assets/images/service_social_media_1798562378419.jpg',
    imageAlt: 'Minimalist film camera, blank instant frames, and teal ceramic tray on sage plaster',
  },
  {
    id: 'influencer-outreach',
    number: '05',
    title: 'Influencer Outreach',
    category: 'Discovery & Casting',
    description:
      'Thoughtful, human-led outreach across Pakistan and international creator circles—shortlisting genuine fit before a single brief is sent.',
    focusPoints: ['Audience quality screening', 'Personalized outreach', 'Rate & timeline alignment'],
  },
  {
    id: 'campaign-coordination',
    number: '06',
    title: 'Campaign Coordination',
    category: 'End-to-End Execution',
    description:
      'Calm, detail-oriented production from gifting dispatch and approvals through live publishing schedules, keeping every moving piece on cue.',
    focusPoints: ['Briefs & draft reviews', 'Product seeding logistics', 'Publish schedule tracking'],
  },
  {
    id: 'web-development',
    number: '07',
    title: 'Web Development',
    category: 'Digital Destinations',
    accentNote: 'Attention deserves somewhere to land.',
    description:
      'An additional studio discipline crafted to convert campaign momentum into lasting brand homes: editorial websites, fashion storefronts, landing pages, and launch microsites.',
    focusPoints: [
      'Brand & fashion websites',
      'Campaign microsites & landing pages',
      'Mobile-first e-commerce experiences',
    ],
  },
];

export const ABOUT_PILLARS = [
  {
    index: '01',
    title: 'Cultural Fit First',
    detail: 'We cast creators whose aesthetic and audience genuinely mirror the world your brand is building.',
  },
  {
    index: '02',
    title: 'Pakistan & Global Reach',
    detail: 'Bridging local taste-makers in Lahore, Karachi, and Islamabad with international fashion and lifestyle voices.',
  },
  {
    index: '03',
    title: 'Editorial Execution',
    detail: 'From first outreach message to final publish date, every touchpoint is handled with agency rigor and creative restraint.',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'what-does-collabra-do',
    question: 'What does COLLABRA do?',
    answer:
      'COLLABRA is an influencer marketing agency specializing in fashion, clothing, and modern lifestyle brands. We connect ambitious businesses with relevant content creators through paid collaborations, creator partnerships, outreach, campaign coordination, social media management, and supporting digital experiences.',
  },
  {
    id: 'fashion-and-clothing',
    question: 'Do you work with fashion and clothing brands?',
    answer:
      'Yes. Fashion and clothing form our primary creative focus—from emerging contemporary labels and festive collections to established apparel brands looking for sharper, more cohesive creator storytelling.',
  },
  {
    id: 'international-brands',
    question: 'Do you work with international brands?',
    answer:
      'Yes. While we hold deep familiarity with Pakistan’s creator landscape, we collaborate with brands and talent across international markets, helping global labels enter the region and regional labels connect with overseas audiences.',
  },
  {
    id: 'how-brands-start',
    question: 'How do brands start a collaboration?',
    answer:
      'Share your goals, collection timeline, and preferred service through the contact form or WhatsApp. We review the brief, discuss scope and creative direction, and outline a focused creator approach before moving into casting and execution.',
  },
  {
    id: 'how-creators-work',
    question: 'How can creators and influencers work with COLLABRA?',
    answer:
      'Creators can reach out using the inquiry form or WhatsApp with links to their primary channels, audience niche, and location. We keep a curated network for upcoming fashion and lifestyle briefs that match each creator’s natural style.',
  },
  {
    id: 'manage-complete-campaigns',
    question: 'Do you manage complete influencer campaigns?',
    answer:
      'Yes. We handle discovery, outreach, creator alignment, creative briefing, draft review coordination, and publishing schedules so internal brand teams can focus on product and strategy while the campaign runs smoothly.',
  },
  {
    id: 'website-development',
    question: 'Do you offer website development?',
    answer:
      'Yes—as an additional service alongside our core influencer work. When campaign attention arrives, it deserves somewhere intentional to land, so we build responsive brand websites, clothing storefronts, landing pages, and campaign microsites.',
  },
];

export const INTEREST_OPTIONS = [
  'Influencer Marketing',
  'Creator Partnerships',
  'Brand Collaboration',
  'Social Media Management',
  'Influencer Outreach',
  'Campaign Coordination',
  'Web Development',
  'Other',
] as const;
