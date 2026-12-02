import { MEDIA_ASSETS } from './media';

export const BUSINESS_INFO = {
  brandName: 'DR. Q Cleaning & Fumigation Services',
  shortMark: 'DR. Q',
  spokenMotto: 'We deliver quality, nothing less.',
  phoneDisplay: '+234 813 736 1625',
  phoneLocal: '0813 736 1625',
  telHref: 'tel:+2348137361625',
  whatsappNumber: '2348137361625',
  whatsappBaseUrl: 'https://wa.me/2348137361625',
  address: '8 Imoje St, Isolo, Lagos 102214, Lagos, Nigeria',
  serviceArea: 'Isolo, Lekki, Victoria Island, Ikoyi, Ikeja & Greater Lagos',
  googleMapsUrl: 'https://maps.app.goo.gl/atUehbm6NWyz6FjVA',
} as const;

export const NAV_LINKS = [
  { label: 'Transformations', href: '#before-after' },
  { label: 'Sofa Care', href: '#sofa-cleaning' },
  { label: 'Residential', href: '#residential-cleaning' },
  { label: 'Move-In', href: '#move-in-cleaning' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'Contact', href: '#booking' },
] as const;

/* ---------------------------------------------------------------------------
 * Google Business Profile reviews.
 * Source: the DR. Q CLEANING SERVICES listing on Google Maps,
 * https://maps.app.goo.gl/pX8apuUJLZTB1XVw9 (8 Imoje St, Isolo, Lagos 102214).
 * Only reviews published on that listing are reproduced here, verbatim.
 * Five are visible publicly without signing in; the remaining 23 sit behind
 * the Google sign-in gate. Relative dates are as displayed at capture
 * (December 2026).
 * ------------------------------------------------------------------------- */
export const GOOGLE_REVIEW_SOURCE = {
  url: 'https://maps.app.goo.gl/pX8apuUJLZTB1XVw9',
  listingName: 'DR. Q CLEANING SERVICES',
  rating: 5.0,
  totalReviews: 28,
  capturedNote: 'As published on Google, December 2026',
} as const;

export interface GoogleReview {
  author: string;
  stars: number;
  when: string;
  text: string;
}

export const GOOGLE_REVIEWS: GoogleReview[] = [
  {
    author: 'William Noah',
    stars: 5,
    when: '2 months ago',
    text:
      "Awesome experience with the Cleaning Doctor's. They provide onsite Deep Cleaning at my home Yesterday. I'm very impressed with their work. Their professionalism and team work is outstanding. I highly recommend them!",
  },
  {
    author: 'Uche Hart',
    stars: 5,
    when: '3 months ago',
    text:
      'Very satisfied with the house cleaning service at Jakande Gate, ikotun. They did a thorough job and left the whole house looking clean and fresh. Professional service and highly recommended!',
  },
  {
    author: 'Abasiama Noah',
    stars: 5,
    when: '2 weeks ago',
    text:
      'Excellent services by the cleaning Doctors. They did deliver and I highly recommend them',
  },
  {
    author: 'Jelili Saka',
    stars: 5,
    when: '8 months ago',
    text:
      'Doctor Cleansing Services is the best cleaning company in lagos. Their cleaners are friendly and respectful and they also pay attention to details. You should try them out, Cause they always deliver.',
  },
  {
    author: 'monye Kelvin',
    stars: 5,
    when: '4 months ago',
    text:
      'They are fabulous and did a wonderful job. There customers service is top notch, I highly recommend them',
  },
];

export interface ServiceOption {
  id: string;
  index: string;
  title: string;
  whatsappTopic: string;
}

export const ALL_SERVICES: ServiceOption[] = [
  {
    id: 'before-after',
    index: '01',
    title: 'Before & After Transformations',
    whatsappTopic: 'Before & After Transformations',
  },
  {
    id: 'sofa-upholstery',
    index: '02',
    title: 'Sofa & Upholstery Cleaning',
    whatsappTopic: 'Sofa / Upholstery Cleaning',
  },
  {
    id: 'residential',
    index: '03',
    title: 'Residential Cleaning',
    whatsappTopic: 'Residential Cleaning',
  },
  {
    id: 'move-in',
    index: '04',
    title: 'Move-In Cleaning',
    whatsappTopic: 'Move-In Cleaning',
  },
  {
    id: 'fumigation-post-construction',
    index: '05',
    title: 'Post-Construction & Targeted Fumigation',
    whatsappTopic: 'Post-Construction & Targeted Fumigation',
  },
];

export const SERVICE_EXPERIENCE_COPY = {
  beforeAfter: {
    eyebrow: '01 · Restorative Proof',
    title: 'Before & After Transformations',
    description:
      'End-to-end restoration for weathered pools, post-construction kitchens, and tiled interiors—turning heavy buildup back into clean, inspection-ready spaces.',
    whatsappTopic: 'Before & After Transformations',
  },
  sofa: {
    eyebrow: '02 · Upholstery Extraction',
    title: 'Sofa & Upholstery Cleaning',
    description:
      'Commercial wet-dry extraction, gentle rotary brush agitation, and high-velocity air drying tailored for fabric sofas, armchairs, and woven area rugs.',
    whatsappTopic: 'Sofa / Upholstery Cleaning',
    highlights: [
      'Deep-fibre stain extraction for sectionals and velvet armchairs',
      'Rotary shampoo rinsing for textured living-room rugs',
      'High-velocity royal-blue air drying for faster room readiness',
    ],
  },
  residential: {
    eyebrow: '03 · Private Home Upkeep',
    title: 'Residential Cleaning',
    description:
      'Discreet, methodical care across Lagos living rooms, kitchens, bedrooms, and marble floors—delivering consistent domestic presentation without disruption.',
    whatsappTopic: 'Residential Cleaning',
  },
  moveIn: {
    eyebrow: '04 · Pre-Occupancy Handovers',
    title: 'Move-In Cleaning',
    description:
      'Top-to-bottom sanitization of kitchens, marble baths, glass balustrades, and wardrobes so your new home is immaculate before day-one arrival.',
    whatsappTopic: 'Move-In Cleaning',
    highlights: [
      'Kitchen waterfall islands, cabinetry, and porcelain walls degreased',
      'Primary bathrooms, soaking tubs, mirrors, and fittings sanitized',
      'Chandelier halls, staircases, and tall window frames detailed',
    ],
  },
  previewImage: MEDIA_ASSETS.moveInGallery[0].src,
} as const;

export const WHY_DRQ_PILLARS = [
  {
    index: '01',
    title: 'Commercial-Grade Equipment',
    description:
      'Industrial wet-dry extractors, rotary scrubbers, high-velocity dryers, and proper protective gear deployed directly to your site.',
  },
  {
    index: '02',
    title: 'Cleaning & Fumigation Unified',
    description:
      'Coordinate deep cleaning, upholstery restoration, post-construction finishing, and targeted pest control with one accountable crew.',
  },
  {
    index: '03',
    title: 'Documented Standards',
    description:
      'Every project is photographed truthfully at intake and handover—relying strictly on genuine results achieved by our Lagos team.',
  },
  {
    index: '04',
    title: 'Direct Isolo Dispatch',
    description:
      'Speak straight to our operations desk on +234 813 736 1625 by phone or WhatsApp for scheduling anywhere in Lagos.',
  },
] as const;
